/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var pE=Object.defineProperty;var Qf=(n,e)=>{for(var t in e)pE(n,t,{get:e[t],enumerable:!0})};var ug={};Qf(ug,{CUTTER:()=>Os,HATCH:()=>mE,LADDER:()=>gE,LOOKOUT:()=>fg,WHEEL:()=>lg,boardingPlan:()=>yE,deckStep:()=>xE,deckSurface:()=>Wh,holdPlan:()=>vE,lookoutStep:()=>bE,lookoutSurface:()=>cg});var Os=Object.freeze({scale:2.8409090909090904,stern:8.6,bow:9}),lg=Object.freeze({x:0,z:-6.15}),mE=Object.freeze({x:-1.55,z:2.7}),gE=Object.freeze({x:0,z:-1.1}),fg=Object.freeze({x:0,z:-1.1,y:16.62});function cg(n,e){let t=Math.hypot(n,e);return Number.isFinite(t)&&t>=.67&&t<=1.47?fg.y:null}function bE(n,e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return n;let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.12)),o=n.x,r=n.z;for(let s=0;s<i;s++){let a=o+e/i,c=r+t/i;cg(a,r)!=null&&(o=a),cg(o,c)!=null&&(r=c)}return{x:o,z:r,y:fg.y}}function Wh(n,e){if(!Number.isFinite(n)||!Number.isFinite(e))return null;if(e>=-8.03&&e<=-3.84&&Math.abs(n)<=2.05)return 5.62;if(e>=-4.05&&e<=-1.04&&n>=.74&&n<=1.84)return Math.min(5.62,2.35+(-1.04-e)*1.12);if(e<-1.15||e>6.1)return null;let t=e<2.9?2.65:2.65-(e-2.9)*.43;return Math.abs(n)>t||Math.abs(n)<.61&&Math.abs(e)<.63?null:e<=-1?1.9:e<=2.9?1.85+(e+1)*.028:1.96+(e-2.9)*.165}function xE(n,e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return n;let i=Math.max(1,Math.ceil(Math.hypot(e,t)/.16)),o=n.x,r=n.z;for(let s=0;s<i;s++){let a=o+e/i,c=r+t/i;Wh(a,r)!=null&&(o=a),Wh(o,c)!=null&&(r=c)}return{x:o,z:r,y:Wh(o,r)}}function vE(){let e=["#####","#...#","#...#","##.##","#...#","#...#","##.##","#...#","#...#","#...#","#####"],t=(s,a)=>({x:s*4.3,z:a*4.3}),i=[{...t(1,1.62),kind:"shipbunk",w:2.25,d:4.9,tint:"#e9d6b1",rot:0},{...t(3,1.1),kind:"shipdesk",w:2.1,d:1.6,tint:"#b47b42",rot:0},{...t(3,2.05),kind:"chest",w:1.8,d:1.2,tint:"#e9be68",rot:0},{...t(1,4.55),kind:"shipbunk",w:2.25,d:4.9,tint:"#7a9caa",rot:0},{...t(3,4.55),kind:"shipbunk",w:2.25,d:4.9,tint:"#be976c",rot:0},{...t(1,7.3),kind:"crate",w:1.8,d:1.8,tint:"#b98148",rot:0},{...t(3,7.5),kind:"barrel",w:1.8,d:1.8,tint:"#d5b980",rot:0},{...t(1,8.7),kind:"rope",w:2,d:1.8,tint:"#d4a96c",rot:0},{...t(3,9.05),kind:"crate",w:1.8,d:1.8,tint:"#99633b",rot:0}],o=[{...t(2,1),d:0,name:"Captain\u2019s cabin"},{...t(2,4.5),d:1,name:"Crew quarters"},{...t(2,8.5),d:2,name:"Cargo hold"}],r=[t(1.5,2.2),t(2,5.8),t(2,9.25)];return{cell:4.3,map:e,rooms:o,fixtures:i,lamps:r,cutaway:!0,radius:1.12,exit:{...t(2,1)}}}function yE(n="company"){let t=["#########","##.....##","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","#.......#","##.....##","###...###","####.####","#########"],i=(a,c)=>({x:a*5,z:c*5}),o=[{...i(1.35,2.65),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:-Math.PI/2},{...i(6.65,2.65),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:Math.PI/2},{...i(1.35,6.2),kind:"deckbarrels",w:2.65,d:2.1,tint:"#9a653e"},{...i(6.65,6.2),kind:"deckbarrels",w:2.65,d:2.1,tint:"#9a653e"},{...i(4,6.7),kind:"deckmast",w:1.65,d:1.65,tint:"#e2e4db"},{...i(1.35,9.1),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:-Math.PI/2},{...i(6.65,9.1),kind:"deckcannon",w:2,d:3.6,tint:"#b6c9d0",rot:Math.PI/2},{...i(4,1.18),kind:"deckwheel",w:2.4,d:.8,tint:"#c49050"}],r=[{...i(4,2),d:0,name:"Afterdeck"},{...i(4,3),d:1,name:"Quarterdeck"},{...i(4,4.9),d:2,name:"Main deck"},{...i(2.1,8),d:3,name:"Port manifest table"},{...i(5.9,8),d:4,name:"Starboard manifest table"},{...i(4,11.3),d:5,name:"Foredeck"}],s=[i(1.1,4.2),i(6.9,7.7)];return{cell:5,map:t,fixtures:o,rooms:r,lamps:s,cutaway:!0,boarding:!0,flag:n,radius:1.12,exit:r[0]}}var en={};Qf(en,{ACESFilmicToneMapping:()=>Zv,AddEquation:()=>Ba,AddOperation:()=>qv,AdditiveAnimationBlendMode:()=>D8,AdditiveBlending:()=>qi,AgXToneMapping:()=>Kv,AlphaFormat:()=>_8,AlwaysCompare:()=>gy,AlwaysDepth:()=>Fp,AlwaysStencilFunc:()=>i6,AmbientLight:()=>Y3,AnimationAction:()=>r5,AnimationClip:()=>J1,AnimationLoader:()=>R6,AnimationMixer:()=>Q6,AnimationObjectGroup:()=>j6,AnimationUtils:()=>nI,ArcCurve:()=>P3,ArrayCamera:()=>A3,ArrowHelper:()=>g8,AttachedBindMode:()=>n6,Audio:()=>i5,AudioAnalyser:()=>W6,AudioContext:()=>cd,AudioListener:()=>V6,AudioLoader:()=>H6,AxesHelper:()=>b8,BackSide:()=>tr,BasicDepthPacking:()=>ay,BasicShadowMap:()=>_E,BatchedMesh:()=>_3,Bone:()=>ma,BooleanKeyframeTrack:()=>Lc,Box2:()=>i8,Box3:()=>xo,Box3Helper:()=>p8,BoxGeometry:()=>qn,BoxHelper:()=>h8,BufferAttribute:()=>Ze,BufferGeometry:()=>Ve,BufferGeometryLoader:()=>t5,ByteType:()=>A8,Cache:()=>Ac,Camera:()=>Ga,CameraHelper:()=>d8,CanvasTexture:()=>lo,CapsuleGeometry:()=>I3,CatmullRomCurve3:()=>E0,CineonToneMapping:()=>Yv,CircleGeometry:()=>Jn,ClampToEdgeWrapping:()=>Gs,Clock:()=>n5,Color:()=>be,ColorKeyframeTrack:()=>od,ColorManagement:()=>_n,CompressedArrayTexture:()=>S6,CompressedCubeTexture:()=>E6,CompressedTexture:()=>_0,CompressedTextureLoader:()=>L6,ConeGeometry:()=>ei,ConstantAlphaFactor:()=>Vv,ConstantColorFactor:()=>Hv,Controls:()=>v8,CubeCamera:()=>y3,CubeReflectionMapping:()=>Ec,CubeRefractionMapping:()=>bl,CubeTexture:()=>G1,CubeTextureLoader:()=>I6,CubeUVReflectionMapping:()=>k0,CubicBezierCurve:()=>Q2,CubicBezierCurve3:()=>k3,CubicInterpolant:()=>W3,CullFaceBack:()=>$g,CullFaceFront:()=>Pv,CullFaceFrontBack:()=>TE,CullFaceNone:()=>Cv,Curve:()=>bs,CurvePath:()=>L3,CustomBlending:()=>qa,CustomToneMapping:()=>Jv,CylinderGeometry:()=>zt,Cylindrical:()=>t8,Data3DTexture:()=>G2,DataArrayTexture:()=>xl,DataTexture:()=>vo,DataTextureLoader:()=>z6,DataUtils:()=>LC,DecrementStencilOp:()=>BE,DecrementWrapStencilOp:()=>UE,DefaultLoadingManager:()=>Iy,DepthFormat:()=>N1,DepthStencilFormat:()=>H1,DepthTexture:()=>Pc,DetachedBindMode:()=>ey,DirectionalLight:()=>Bc,DirectionalLightHelper:()=>u8,DiscreteInterpolant:()=>q3,DodecahedronGeometry:()=>Dc,DoubleSide:()=>st,DstAlphaFactor:()=>Bv,DstColorFactor:()=>Uv,DynamicCopyUsage:()=>KE,DynamicDrawUsage:()=>Wt,DynamicReadUsage:()=>YE,EdgesGeometry:()=>z3,EllipseCurve:()=>S0,EqualCompare:()=>dy,EqualDepth:()=>Hp,EqualStencilFunc:()=>GE,EquirectangularReflectionMapping:()=>I2,EquirectangularRefractionMapping:()=>z2,Euler:()=>ui,EventDispatcher:()=>Vs,ExtrudeGeometry:()=>Al,FileLoader:()=>ga,Float16BufferAttribute:()=>d6,Float32BufferAttribute:()=>ze,FloatType:()=>jr,Fog:()=>M3,FogExp2:()=>M0,FramebufferTexture:()=>_6,FrontSide:()=>Sc,Frustum:()=>V1,GLBufferAttribute:()=>K6,GLSL1:()=>eC,GLSL3:()=>o6,GreaterCompare:()=>hy,GreaterDepth:()=>Vp,GreaterEqualCompare:()=>my,GreaterEqualDepth:()=>Gp,GreaterEqualStencilFunc:()=>qE,GreaterStencilFunc:()=>XE,GridHelper:()=>l8,Group:()=>ve,HalfFloatType:()=>D0,HemisphereLight:()=>zc,HemisphereLightHelper:()=>c8,IcosahedronGeometry:()=>gn,ImageBitmapLoader:()=>O6,ImageLoader:()=>K1,ImageUtils:()=>x3,IncrementStencilOp:()=>zE,IncrementWrapStencilOp:()=>NE,InstancedBufferAttribute:()=>Zr,InstancedBufferGeometry:()=>e5,InstancedInterleavedBuffer:()=>J6,InstancedMesh:()=>co,Int16BufferAttribute:()=>f6,Int32BufferAttribute:()=>u6,Int8BufferAttribute:()=>a6,IntType:()=>c5,InterleavedBuffer:()=>X1,InterleavedBufferAttribute:()=>yl,Interpolant:()=>j1,InterpolateDiscrete:()=>N2,InterpolateLinear:()=>b3,InterpolateSmooth:()=>Np,InvertStencilOp:()=>FE,KeepStencilOp:()=>D1,KeyframeTrack:()=>xs,LOD:()=>T0,LatheGeometry:()=>$2,Layers:()=>w0,LessCompare:()=>uy,LessDepth:()=>Op,LessEqualCompare:()=>R8,LessEqualDepth:()=>F1,LessEqualStencilFunc:()=>VE,LessStencilFunc:()=>HE,Light:()=>Wa,LightProbe:()=>K3,Line:()=>Va,Line3:()=>o8,LineBasicMaterial:()=>ji,LineCurve:()=>Y2,LineCurve3:()=>D3,LineDashedMaterial:()=>X3,LineLoop:()=>C3,LineSegments:()=>Oo,LinearFilter:()=>gi,LinearInterpolant:()=>id,LinearMipMapLinearFilter:()=>PE,LinearMipMapNearestFilter:()=>CE,LinearMipmapLinearFilter:()=>No,LinearMipmapNearestFilter:()=>T2,LinearSRGBColorSpace:()=>Nc,LinearToneMapping:()=>jv,LinearTransfer:()=>dd,Loader:()=>fr,LoaderUtils:()=>ad,LoadingManager:()=>rd,LoopOnce:()=>ty,LoopPingPong:()=>iy,LoopRepeat:()=>ny,LuminanceAlphaFormat:()=>C8,LuminanceFormat:()=>E8,MOUSE:()=>AE,Material:()=>Fo,MaterialLoader:()=>$3,MathUtils:()=>bC,Matrix2:()=>n8,Matrix3:()=>sn,Matrix4:()=>Ct,MaxEquation:()=>Lv,Mesh:()=>Me,MeshBasicMaterial:()=>vt,MeshDepthMaterial:()=>W2,MeshDistanceMaterial:()=>q2,MeshLambertMaterial:()=>Bt,MeshMatcapMaterial:()=>V3,MeshNormalMaterial:()=>G3,MeshPhongMaterial:()=>Ml,MeshPhysicalMaterial:()=>O3,MeshStandardMaterial:()=>Mn,MeshToonMaterial:()=>H3,MinEquation:()=>Rv,MirroredRepeatWrapping:()=>B2,MixOperation:()=>Wv,MultiplyBlending:()=>t6,MultiplyOperation:()=>fd,NearestFilter:()=>ao,NearestMipMapLinearFilter:()=>EE,NearestMipMapNearestFilter:()=>SE,NearestMipmapLinearFilter:()=>h0,NearestMipmapNearestFilter:()=>w8,NeutralToneMapping:()=>$v,NeverCompare:()=>fy,NeverDepth:()=>Up,NeverStencilFunc:()=>OE,NoBlending:()=>Mc,NoColorSpace:()=>ds,NoToneMapping:()=>Tc,NormalAnimationBlendMode:()=>p5,NormalBlending:()=>_r,NotEqualCompare:()=>py,NotEqualDepth:()=>Xp,NotEqualStencilFunc:()=>WE,NumberKeyframeTrack:()=>Q1,Object3D:()=>hn,ObjectLoader:()=>F6,ObjectSpaceNormalMap:()=>ly,OctahedronGeometry:()=>Xs,OneFactor:()=>P0,OneMinusConstantAlphaFactor:()=>Xv,OneMinusConstantColorFactor:()=>Gv,OneMinusDstAlphaFactor:()=>Nv,OneMinusDstColorFactor:()=>Fv,OneMinusSrcAlphaFactor:()=>ps,OneMinusSrcColorFactor:()=>zv,OrthographicCamera:()=>Cc,PCFShadowMap:()=>ld,PCFSoftShadowMap:()=>s5,PMREMGenerator:()=>X2,Path:()=>W1,PerspectiveCamera:()=>Bi,Plane:()=>za,PlaneGeometry:()=>Sn,PlaneHelper:()=>m8,PointLight:()=>fo,PointLightHelper:()=>a8,Points:()=>Jr,PointsMaterial:()=>Sr,PolarGridHelper:()=>f8,PolyhedronGeometry:()=>wl,PositionalAudio:()=>X6,PropertyBinding:()=>Zn,PropertyMixer:()=>o5,QuadraticBezierCurve:()=>Z2,QuadraticBezierCurve3:()=>J2,Quaternion:()=>At,QuaternionKeyframeTrack:()=>Y1,QuaternionLinearInterpolant:()=>j3,RED_GREEN_RGTC2_Format:()=>m3,RED_RGTC1_Format:()=>k8,REVISION:()=>wE,RGBADepthPacking:()=>cy,RGBAFormat:()=>Tr,RGBAIntegerFormat:()=>h5,RGBA_ASTC_10x10_Format:()=>l3,RGBA_ASTC_10x5_Format:()=>s3,RGBA_ASTC_10x6_Format:()=>a3,RGBA_ASTC_10x8_Format:()=>c3,RGBA_ASTC_12x10_Format:()=>f3,RGBA_ASTC_12x12_Format:()=>u3,RGBA_ASTC_4x4_Format:()=>Kp,RGBA_ASTC_5x4_Format:()=>$p,RGBA_ASTC_5x5_Format:()=>e3,RGBA_ASTC_6x5_Format:()=>t3,RGBA_ASTC_6x6_Format:()=>n3,RGBA_ASTC_8x5_Format:()=>i3,RGBA_ASTC_8x6_Format:()=>o3,RGBA_ASTC_8x8_Format:()=>r3,RGBA_BPTC_Format:()=>P2,RGBA_ETC2_EAC_Format:()=>Jp,RGBA_PVRTC_2BPPV1_Format:()=>Qp,RGBA_PVRTC_4BPPV1_Format:()=>jp,RGBA_S3TC_DXT1_Format:()=>S2,RGBA_S3TC_DXT3_Format:()=>E2,RGBA_S3TC_DXT5_Format:()=>C2,RGBDepthPacking:()=>DE,RGBFormat:()=>S8,RGBIntegerFormat:()=>kE,RGB_BPTC_SIGNED_Format:()=>d3,RGB_BPTC_UNSIGNED_Format:()=>h3,RGB_ETC1_Format:()=>Yp,RGB_ETC2_Format:()=>Zp,RGB_PVRTC_2BPPV1_Format:()=>qp,RGB_PVRTC_4BPPV1_Format:()=>Wp,RGB_S3TC_DXT1_Format:()=>_2,RGDepthPacking:()=>RE,RGFormat:()=>P8,RGIntegerFormat:()=>d5,RawShaderMaterial:()=>F3,Ray:()=>vl,Raycaster:()=>Tl,RectAreaLight:()=>Z3,RedFormat:()=>u5,RedIntegerFormat:()=>ud,ReinhardToneMapping:()=>Qv,RenderTarget:()=>v3,RepeatWrapping:()=>cr,ReplaceStencilOp:()=>IE,ReverseSubtractEquation:()=>Dv,RingGeometry:()=>di,SIGNED_RED_GREEN_RGTC2_Format:()=>g3,SIGNED_RED_RGTC1_Format:()=>p3,SRGBColorSpace:()=>fi,SRGBTransfer:()=>Yn,Scene:()=>Yr,ShaderChunk:()=>nn,ShaderLib:()=>Ar,ShaderMaterial:()=>Zt,ShadowMaterial:()=>U3,Shape:()=>yo,ShapeGeometry:()=>Xa,ShapePath:()=>x8,ShapeUtils:()=>Fa,ShortType:()=>M8,Skeleton:()=>gs,SkeletonHelper:()=>s8,SkinnedMesh:()=>lr,Source:()=>wc,Sphere:()=>Ni,SphereGeometry:()=>Kn,Spherical:()=>e8,SphericalHarmonics3:()=>J3,SplineCurve:()=>K2,SpotLight:()=>Q3,SpotLightHelper:()=>r8,Sprite:()=>T3,SpriteMaterial:()=>j2,SrcAlphaFactor:()=>Oa,SrcAlphaSaturateFactor:()=>Ov,SrcColorFactor:()=>Iv,StaticCopyUsage:()=>JE,StaticDrawUsage:()=>F2,StaticReadUsage:()=>QE,StereoCamera:()=>G6,StreamCopyUsage:()=>$E,StreamDrawUsage:()=>jE,StreamReadUsage:()=>ZE,StringKeyframeTrack:()=>Ic,SubtractEquation:()=>kv,SubtractiveBlending:()=>e6,TOUCH:()=>ME,TangentSpaceNormalMap:()=>_l,TetrahedronGeometry:()=>Rc,Texture:()=>Ui,TextureLoader:()=>$1,TextureUtils:()=>uL,TorusGeometry:()=>Dn,TorusKnotGeometry:()=>B3,Triangle:()=>Na,TriangleFanDrawMode:()=>sy,TriangleStripDrawMode:()=>ry,TrianglesDrawMode:()=>oy,TubeGeometry:()=>C0,UVMapping:()=>a5,Uint16BufferAttribute:()=>Qr,Uint32BufferAttribute:()=>V2,Uint8BufferAttribute:()=>c6,Uint8ClampedBufferAttribute:()=>l6,Uniform:()=>Y6,UniformsGroup:()=>Z6,UniformsLib:()=>xt,UniformsUtils:()=>wy,UnsignedByteType:()=>Ha,UnsignedInt248Type:()=>O1,UnsignedInt5999Type:()=>T8,UnsignedIntType:()=>ms,UnsignedShort4444Type:()=>l5,UnsignedShort5551Type:()=>f5,UnsignedShortType:()=>v0,VSMShadowMap:()=>Ia,Vector2:()=>Qe,Vector3:()=>Y,Vector4:()=>Ln,VectorKeyframeTrack:()=>Z1,VideoTexture:()=>T6,WebGL3DRenderTarget:()=>s6,WebGLArrayRenderTarget:()=>r6,WebGLCoordinateSystem:()=>Ua,WebGLCubeRenderTarget:()=>w3,WebGLMultipleRenderTargets:()=>y8,WebGLRenderTarget:()=>Uo,WebGLRenderer:()=>kc,WebGLUtils:()=>Ey,WebGPUCoordinateSystem:()=>O2,WireframeGeometry:()=>N3,WrapAroundEnding:()=>U2,ZeroCurvatureEnding:()=>I1,ZeroFactor:()=>Ws,ZeroSlopeEnding:()=>z1,ZeroStencilOp:()=>LE,createCanvasElement:()=>xy});var wE="170",AE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ME={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cv=0,$g=1,Pv=2,TE=3,_E=0,ld=1,s5=2,Ia=3,Sc=0,tr=1,st=2,Mc=0,_r=1,qi=2,e6=3,t6=4,qa=5,Ba=100,kv=101,Dv=102,Rv=103,Lv=104,Ws=200,P0=201,Iv=202,zv=203,Oa=204,ps=205,Bv=206,Nv=207,Uv=208,Fv=209,Ov=210,Hv=211,Gv=212,Vv=213,Xv=214,Up=0,Fp=1,Op=2,F1=3,Hp=4,Gp=5,Vp=6,Xp=7,fd=0,Wv=1,qv=2,Tc=0,jv=1,Qv=2,Yv=3,Zv=4,Jv=5,Kv=6,$v=7,n6="attached",ey="detached",a5=300,Ec=301,bl=302,I2=303,z2=304,k0=306,cr=1e3,Gs=1001,B2=1002,ao=1003,w8=1004,SE=1004,h0=1005,EE=1005,gi=1006,T2=1007,CE=1007,No=1008,PE=1008,Ha=1009,A8=1010,M8=1011,v0=1012,c5=1013,ms=1014,jr=1015,D0=1016,l5=1017,f5=1018,O1=1020,T8=35902,_8=1021,S8=1022,Tr=1023,E8=1024,C8=1025,N1=1026,H1=1027,u5=1028,ud=1029,P8=1030,d5=1031,kE=1032,h5=1033,_2=33776,S2=33777,E2=33778,C2=33779,Wp=35840,qp=35841,jp=35842,Qp=35843,Yp=36196,Zp=37492,Jp=37496,Kp=37808,$p=37809,e3=37810,t3=37811,n3=37812,i3=37813,o3=37814,r3=37815,s3=37816,a3=37817,c3=37818,l3=37819,f3=37820,u3=37821,P2=36492,d3=36494,h3=36495,k8=36283,p3=36284,m3=36285,g3=36286,ty=2200,ny=2201,iy=2202,N2=2300,b3=2301,Np=2302,I1=2400,z1=2401,U2=2402,p5=2500,D8=2501,oy=0,ry=1,sy=2,ay=3200,cy=3201,DE=3202,RE=3203,_l=0,ly=1,ds="",fi="srgb",Nc="srgb-linear",dd="linear",Yn="srgb",LE=0,D1=7680,IE=7681,zE=7682,BE=7683,NE=34055,UE=34056,FE=5386,OE=512,HE=513,GE=514,VE=515,XE=516,WE=517,qE=518,i6=519,fy=512,uy=513,dy=514,R8=515,hy=516,py=517,my=518,gy=519,F2=35044,Wt=35048,jE=35040,QE=35045,YE=35049,ZE=35041,JE=35046,KE=35050,$E=35042,eC="100",o6="300 es",Ua=2e3,O2=2001,Vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let o=this._listeners[e];if(o!==void 0){let r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}},rr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qb=1234567,U1=Math.PI/180,y0=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rr[n&255]+rr[n>>8&255]+rr[n>>16&255]+rr[n>>24&255]+"-"+rr[e&255]+rr[e>>8&255]+"-"+rr[e>>16&15|64]+rr[e>>24&255]+"-"+rr[t&63|128]+rr[t>>8&255]+"-"+rr[t>>16&255]+rr[t>>24&255]+rr[i&255]+rr[i>>8&255]+rr[i>>16&255]+rr[i>>24&255]).toLowerCase()}function zi(n,e,t){return Math.max(e,Math.min(t,n))}function L8(n,e){return(n%e+e)%e}function tC(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function nC(n,e,t){return n!==e?(t-n)/(e-n):0}function k2(n,e,t){return(1-t)*n+t*e}function iC(n,e,t,i){return k2(n,e,1-Math.exp(-t*i))}function oC(n,e=1){return e-Math.abs(L8(n,e*2)-e)}function rC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function aC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cC(n,e){return n+Math.random()*(e-n)}function lC(n){return n*(.5-Math.random())}function fC(n){n!==void 0&&(Qb=n);let e=Qb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uC(n){return n*U1}function dC(n){return n*y0}function hC(n){return(n&n-1)===0&&n!==0}function pC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mC(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gC(n,e,t,i,o){let r=Math.cos,s=Math.sin,a=r(t/2),c=s(t/2),l=r((e+i)/2),h=s((e+i)/2),d=r((e-i)/2),f=s((e-i)/2),u=r((i-e)/2),p=s((i-e)/2);switch(o){case"XYX":n.set(a*h,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Mr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bC={DEG2RAD:U1,RAD2DEG:y0,generateUUID:hs,clamp:zi,euclideanModulo:L8,mapLinear:tC,inverseLerp:nC,lerp:k2,damp:iC,pingpong:oC,smoothstep:rC,smootherstep:sC,randInt:aC,randFloat:cC,randFloatSpread:lC,seededRandom:fC,degToRad:uC,radToDeg:dC,isPowerOfTwo:hC,ceilPowerOfTwo:pC,floorPowerOfTwo:mC,setQuaternionFromProperEuler:gC,normalize:dn,denormalize:Mr},Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class n{constructor(e,t,i,o,r,s,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l)}set(e,t,i,o,r,s,a,c,l){let h=this.elements;return h[0]=e,h[1]=o,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],g=o[0],m=o[3],b=o[6],x=o[1],y=o[4],v=o[7],w=o[2],M=o[5],S=o[8];return r[0]=s*g+a*x+c*w,r[3]=s*m+a*y+c*M,r[6]=s*b+a*v+c*S,r[1]=l*g+h*x+d*w,r[4]=l*m+h*y+d*M,r[7]=l*b+h*v+d*S,r[2]=f*g+u*x+p*w,r[5]=f*m+u*y+p*M,r[8]=f*b+u*v+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*a*l-i*r*h+i*a*c+o*r*l-o*s*c}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*s-a*l,f=a*c-h*r,u=l*r-s*c,p=t*d+i*f+o*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(o*l-h*i)*g,e[2]=(a*i-o*s)*g,e[3]=f*g,e[4]=(h*t-o*c)*g,e[5]=(o*r-a*t)*g,e[6]=u*g,e[7]=(i*c-l*t)*g,e[8]=(s*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-o*l,o*c,-o*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dg.makeScale(e,t)),this}rotate(e){return this.premultiply(dg.makeRotation(-e)),this}translate(e,t){return this.premultiply(dg.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dg=new sn;function by(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var xC={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function p0(n,e){return new xC[n](e)}function H2(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xy(){let n=H2("canvas");return n.style.display="block",n}var Yb={};function w2(n){n in Yb||(Yb[n]=!0,console.warn(n))}function vC(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yC(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wC(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _n={enabled:!0,workingColorSpace:Nc,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yn&&(n.r=_c(n.r),n.g=_c(n.g),n.b=_c(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yn&&(n.r=b0(n.r),n.g=b0(n.g),n.b=b0(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ds?dd:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function _c(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function b0(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zb=[.64,.33,.3,.6,.15,.06],Jb=[.2126,.7152,.0722],Kb=[.3127,.329],$b=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ex=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_n.define({[Nc]:{primaries:Zb,whitePoint:Kb,transfer:dd,toXYZ:$b,fromXYZ:ex,luminanceCoefficients:Jb,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:Zb,whitePoint:Kb,transfer:Yn,toXYZ:$b,fromXYZ:ex,luminanceCoefficients:Jb,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});var Yf,x3=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yf===void 0&&(Yf=H2("canvas")),Yf.width=e.width,Yf.height=e.height;let i=Yf.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yf}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=H2("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=_c(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_c(t[i]/255)*255):t[i]=_c(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},AC=0,wc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AC++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(hg(o[s].image)):r.push(hg(o[s]))}else r=hg(o);i.url=r}return t||(e.images[this.uuid]=i),i}};function hg(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?x3.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var MC=0,Ui=class n extends Vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gs,o=Gs,r=gi,s=No,a=Tr,c=Ha,l=n.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MC++}),this.uuid=hs(),this.name="",this.source=new wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==a5)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case B2:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case B2:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ui.DEFAULT_IMAGE=null;Ui.DEFAULT_MAPPING=a5;Ui.DEFAULT_ANISOTROPY=1;var Ln=class n{constructor(e=0,t=0,i=0,o=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],p=c[9],g=c[2],m=c[6],b=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(u+1)/2,w=(b+1)/2,M=(h+f)/4,S=(d+g)/4,P=(p+m)/4;return y>v&&y>w?y<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(y),o=M/i,r=S/i):v>w?v<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(v),i=M/o,r=P/o):w<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(w),i=S/r,o=P/r),this.set(i,o,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-g)/x,this.z=(f-h)/x,this.w=Math.acos((l+u+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},v3=class extends Vs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ln(0,0,e,t),this.scissorTest=!1,this.viewport=new Ln(0,0,e,t);let o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ui(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=class extends v3{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xl=class extends Ui{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=ao,this.minFilter=ao,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r6=class extends Uo{constructor(e=1,t=1,i=1,o={}){super(e,t,o),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new xl(null,e,t,i),this.texture.isRenderTargetTexture=!0}},G2=class extends Ui{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=ao,this.minFilter=ao,this.wrapR=Gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s6=class extends Uo{constructor(e=1,t=1,i=1,o={}){super(e,t,o),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new G2(null,e,t,i),this.texture.isRenderTargetTexture=!0}},At=class{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let c=i[o+0],l=i[o+1],h=i[o+2],d=i[o+3],f=r[s+0],u=r[s+1],p=r[s+2],g=r[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(d!==g||c!==f||l!==u||h!==p){let m=1-a,b=c*f+l*u+h*p+d*g,x=b>=0?1:-1,y=1-b*b;if(y>Number.EPSILON){let w=Math.sqrt(y),M=Math.atan2(w,b*x);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}let v=a*x;if(c=c*m+f*v,l=l*m+u*v,h=h*m+p*v,d=d*m+g*v,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,o,r,s){let a=i[o],c=i[o+1],l=i[o+2],h=i[o+3],d=r[s],f=r[s+1],u=r[s+2],p=r[s+3];return e[t]=a*p+h*d+c*u-l*f,e[t+1]=c*p+h*f+l*d-a*u,e[t+2]=l*p+h*u+a*f-c*d,e[t+3]=h*p-a*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(o/2),d=a(r/2),f=c(i/2),u=c(o/2),p=c(r/2);switch(s){case"XYZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d+f*u*p;break;case"YZX":this._x=f*h*d+l*u*p,this._y=l*u*d+f*h*p,this._z=l*h*p-f*u*d,this._w=l*h*d-f*u*p;break;case"XZY":this._x=f*h*d-l*u*p,this._y=l*u*d-f*h*p,this._z=l*h*p+f*u*d,this._w=l*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(s-o)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(o+s)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(o+s)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(s-o)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*a+o*l-r*c,this._y=o*h+s*c+r*a-i*l,this._z=r*h+s*l+i*c-o*a,this._w=s*h-i*a-o*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,o=this._y,r=this._z,s=this._w,a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*s+t*this._w,this._x=u*i+t*this._x,this._y=u*o+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*d+this._w*f,this._x=i*d+this._x*f,this._y=o*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*o-a*i),h=2*(a*t-r*o),d=2*(r*i-s*t);return this.x=t+c*l+s*d-a*h,this.y=i+c*h+a*l-r*d,this.z=o+c*d+r*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,c=t.z;return this.x=o*c-r*a,this.y=r*s-i*c,this.z=i*a-o*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pg.copy(this).projectOnVector(e),this.sub(pg)}reflect(e){return this.sub(pg.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pg=new Y,tx=new At,xo=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,da):da.fromBufferAttribute(r,s),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qh.copy(i.boundingBox)),qh.applyMatrix4(e.matrixWorld),this.union(qh)}let o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(l2),jh.subVectors(this.max,l2),Zf.subVectors(e.a,l2),Jf.subVectors(e.b,l2),Kf.subVectors(e.c,l2),fl.subVectors(Jf,Zf),ul.subVectors(Kf,Jf),x1.subVectors(Zf,Kf);let t=[0,-fl.z,fl.y,0,-ul.z,ul.y,0,-x1.z,x1.y,fl.z,0,-fl.x,ul.z,0,-ul.x,x1.z,0,-x1.x,-fl.y,fl.x,0,-ul.y,ul.x,0,-x1.y,x1.x,0];return!mg(t,Zf,Jf,Kf,jh)||(t=[1,0,0,0,1,0,0,0,1],!mg(t,Zf,Jf,Kf,jh))?!1:(Qh.crossVectors(fl,ul),t=[Qh.x,Qh.y,Qh.z],mg(t,Zf,Jf,Kf,jh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pc),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pc=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],da=new Y,qh=new xo,Zf=new Y,Jf=new Y,Kf=new Y,fl=new Y,ul=new Y,x1=new Y,l2=new Y,jh=new Y,Qh=new Y,v1=new Y;function mg(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){v1.fromArray(n,r);let a=o.x*Math.abs(v1.x)+o.y*Math.abs(v1.y)+o.z*Math.abs(v1.z),c=e.dot(v1),l=t.dot(v1),h=i.dot(v1);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var TC=new xo,f2=new Y,gg=new Y,Ni=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):TC.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;f2.subVectors(e,this.center);let t=f2.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(f2,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(f2.copy(e.center).add(gg)),this.expandByPoint(f2.copy(e.center).sub(gg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mc=new Y,bg=new Y,Yh=new Y,dl=new Y,xg=new Y,Zh=new Y,vg=new Y,vl=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mc.copy(this.origin).addScaledVector(this.direction,t),mc.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){bg.copy(e).add(t).multiplyScalar(.5),Yh.copy(t).sub(e).normalize(),dl.copy(this.origin).sub(bg);let r=e.distanceTo(t)*.5,s=-this.direction.dot(Yh),a=dl.dot(this.direction),c=-dl.dot(Yh),l=dl.lengthSq(),h=Math.abs(1-s*s),d,f,u,p;if(h>0)if(d=s*c-a,f=s*a-c,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+s*f+2*a)+f*(s*d+f+2*c)+l}else f=r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-s*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(s*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=s>0?-r:r,d=Math.max(0,-(s*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),o&&o.copy(bg).addScaledVector(Yh,f),u}intersectSphere(e,t){mc.subVectors(e.center,this.origin);let i=mc.dot(this.direction),o=mc.dot(mc)-i*i,r=e.radius*e.radius;if(o>r)return null;let s=Math.sqrt(r-o),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,o=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,o=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,mc)!==null}intersectTriangle(e,t,i,o,r){xg.subVectors(t,e),Zh.subVectors(i,e),vg.crossVectors(xg,Zh);let s=this.direction.dot(vg),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;dl.subVectors(this.origin,e);let c=a*this.direction.dot(Zh.crossVectors(dl,Zh));if(c<0)return null;let l=a*this.direction.dot(xg.cross(dl));if(l<0||c+l>s)return null;let h=-a*dl.dot(vg);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,o,r,s,a,c,l,h,d,f,u,p,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l,h,d,f,u,p,g,m)}set(e,t,i,o,r,s,a,c,l,h,d,f,u,p,g,m){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=o,b[1]=r,b[5]=s,b[9]=a,b[13]=c,b[2]=l,b[6]=h,b[10]=d,b[14]=f,b[3]=u,b[7]=p,b[11]=g,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,o=1/$f.setFromMatrixColumn(e,0).length(),r=1/$f.setFromMatrixColumn(e,1).length(),s=1/$f.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=s*h,u=s*d,p=a*h,g=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+p*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=p+u*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,p=l*h,g=l*d;t[0]=f+g*a,t[4]=p*a-u,t[8]=s*l,t[1]=s*d,t[5]=s*h,t[9]=-a,t[2]=u*a-p,t[6]=g+f*a,t[10]=s*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,p=l*h,g=l*d;t[0]=f-g*a,t[4]=-s*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=s*h,t[9]=g-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let f=s*h,u=s*d,p=a*h,g=a*d;t[0]=c*h,t[4]=p*l-u,t[8]=f*l+g,t[1]=c*d,t[5]=g*l+f,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,u=s*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-f*d,t[8]=p*d+u,t[1]=d,t[5]=s*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*d+p,t[10]=f-g*d}else if(e.order==="XZY"){let f=s*c,u=s*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+g,t[5]=s*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_C,e,SC)}lookAt(e,t,i){let o=this.elements;return fs.subVectors(e,t),fs.lengthSq()===0&&(fs.z=1),fs.normalize(),hl.crossVectors(i,fs),hl.lengthSq()===0&&(Math.abs(i.z)===1?fs.x+=1e-4:fs.z+=1e-4,fs.normalize(),hl.crossVectors(i,fs)),hl.normalize(),Jh.crossVectors(fs,hl),o[0]=hl.x,o[4]=Jh.x,o[8]=fs.x,o[1]=hl.y,o[5]=Jh.y,o[9]=fs.y,o[2]=hl.z,o[6]=Jh.z,o[10]=fs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],g=i[6],m=i[10],b=i[14],x=i[3],y=i[7],v=i[11],w=i[15],M=o[0],S=o[4],P=o[8],A=o[12],_=o[1],E=o[5],k=o[9],T=o[13],C=o[2],D=o[6],z=o[10],I=o[14],R=o[3],B=o[7],L=o[11],U=o[15];return r[0]=s*M+a*_+c*C+l*R,r[4]=s*S+a*E+c*D+l*B,r[8]=s*P+a*k+c*z+l*L,r[12]=s*A+a*T+c*I+l*U,r[1]=h*M+d*_+f*C+u*R,r[5]=h*S+d*E+f*D+u*B,r[9]=h*P+d*k+f*z+u*L,r[13]=h*A+d*T+f*I+u*U,r[2]=p*M+g*_+m*C+b*R,r[6]=p*S+g*E+m*D+b*B,r[10]=p*P+g*k+m*z+b*L,r[14]=p*A+g*T+m*I+b*U,r[3]=x*M+y*_+v*C+w*R,r[7]=x*S+y*E+v*D+w*B,r[11]=x*P+y*k+v*z+w*L,r[15]=x*A+y*T+v*I+w*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],g=e[7],m=e[11],b=e[15];return p*(+r*c*d-o*l*d-r*a*f+i*l*f+o*a*u-i*c*u)+g*(+t*c*u-t*l*f+r*s*f-o*s*u+o*l*h-r*c*h)+m*(+t*l*d-t*a*u-r*s*d+i*s*u+r*a*h-i*l*h)+b*(-o*a*h-t*c*d+t*a*f+o*s*d-i*s*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],g=e[13],m=e[14],b=e[15],x=d*m*l-g*f*l+g*c*u-a*m*u-d*c*b+a*f*b,y=p*f*l-h*m*l-p*c*u+s*m*u+h*c*b-s*f*b,v=h*g*l-p*d*l+p*a*u-s*g*u-h*a*b+s*d*b,w=p*d*c-h*g*c-p*a*f+s*g*f+h*a*m-s*d*m,M=t*x+i*y+o*v+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=x*S,e[1]=(g*f*r-d*m*r-g*o*u+i*m*u+d*o*b-i*f*b)*S,e[2]=(a*m*r-g*c*r+g*o*l-i*m*l-a*o*b+i*c*b)*S,e[3]=(d*c*r-a*f*r-d*o*l+i*f*l+a*o*u-i*c*u)*S,e[4]=y*S,e[5]=(h*m*r-p*f*r+p*o*u-t*m*u-h*o*b+t*f*b)*S,e[6]=(p*c*r-s*m*r-p*o*l+t*m*l+s*o*b-t*c*b)*S,e[7]=(s*f*r-h*c*r+h*o*l-t*f*l-s*o*u+t*c*u)*S,e[8]=v*S,e[9]=(p*d*r-h*g*r-p*i*u+t*g*u+h*i*b-t*d*b)*S,e[10]=(s*g*r-p*a*r+p*i*l-t*g*l-s*i*b+t*a*b)*S,e[11]=(h*a*r-s*d*r-h*i*l+t*d*l+s*i*u-t*a*u)*S,e[12]=w*S,e[13]=(h*g*o-p*d*o+p*i*f-t*g*f-h*i*m+t*d*m)*S,e[14]=(p*a*o-s*g*o-p*i*c+t*g*c+s*i*m-t*a*m)*S,e[15]=(s*d*o-h*a*o+h*i*c-t*d*c-s*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,c=e.z,l=r*s,h=r*a;return this.set(l*s+i,l*a-o*c,l*c+o*a,0,l*a+o*c,h*a+i,h*c-o*s,0,l*c-o*a,h*c+o*s,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){let o=this.elements,r=t._x,s=t._y,a=t._z,c=t._w,l=r+r,h=s+s,d=a+a,f=r*l,u=r*h,p=r*d,g=s*h,m=s*d,b=a*d,x=c*l,y=c*h,v=c*d,w=i.x,M=i.y,S=i.z;return o[0]=(1-(g+b))*w,o[1]=(u+v)*w,o[2]=(p-y)*w,o[3]=0,o[4]=(u-v)*M,o[5]=(1-(f+b))*M,o[6]=(m+x)*M,o[7]=0,o[8]=(p+y)*S,o[9]=(m-x)*S,o[10]=(1-(f+g))*S,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){let o=this.elements,r=$f.set(o[0],o[1],o[2]).length(),s=$f.set(o[4],o[5],o[6]).length(),a=$f.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],ha.copy(this);let l=1/r,h=1/s,d=1/a;return ha.elements[0]*=l,ha.elements[1]*=l,ha.elements[2]*=l,ha.elements[4]*=h,ha.elements[5]*=h,ha.elements[6]*=h,ha.elements[8]*=d,ha.elements[9]*=d,ha.elements[10]*=d,t.setFromRotationMatrix(ha),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=Ua){let c=this.elements,l=2*r/(t-e),h=2*r/(i-o),d=(t+e)/(t-e),f=(i+o)/(i-o),u,p;if(a===Ua)u=-(s+r)/(s-r),p=-2*s*r/(s-r);else if(a===O2)u=-s/(s-r),p=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=Ua){let c=this.elements,l=1/(t-e),h=1/(i-o),d=1/(s-r),f=(t+e)*l,u=(i+o)*h,p,g;if(a===Ua)p=(s+r)*d,g=-2*d;else if(a===O2)p=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$f=new Y,ha=new Ct,_C=new Y(0,0,0),SC=new Y(1,1,1),hl=new Y,Jh=new Y,fs=new Y,nx=new Ct,ix=new At,ui=class n{constructor(e=0,t=0,i=0,o=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let o=e.elements,r=o[0],s=o[4],a=o[8],c=o[1],l=o[5],h=o[9],d=o[2],f=o[6],u=o[10];switch(t){case"XYZ":this._y=Math.asin(zi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(zi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-zi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ix.setFromEuler(this),this.setFromQuaternion(ix,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var w0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},EC=0,ox=new Y,e0=new At,gc=new Ct,Kh=new Y,u2=new Y,CC=new Y,PC=new At,rx=new Y(1,0,0),sx=new Y(0,1,0),ax=new Y(0,0,1),cx={type:"added"},kC={type:"removed"},t0={type:"childadded",child:null},yg={type:"childremoved",child:null},hn=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EC++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new ui,i=new At,o=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ct},normalMatrix:{value:new sn}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new w0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return e0.setFromAxisAngle(e,t),this.quaternion.multiply(e0),this}rotateOnWorldAxis(e,t){return e0.setFromAxisAngle(e,t),this.quaternion.premultiply(e0),this}rotateX(e){return this.rotateOnAxis(rx,e)}rotateY(e){return this.rotateOnAxis(sx,e)}rotateZ(e){return this.rotateOnAxis(ax,e)}translateOnAxis(e,t){return ox.copy(e).applyQuaternion(this.quaternion),this.position.add(ox.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rx,e)}translateY(e){return this.translateOnAxis(sx,e)}translateZ(e){return this.translateOnAxis(ax,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gc.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Kh.copy(e):Kh.set(e,t,i);let o=this.parent;this.updateWorldMatrix(!0,!1),u2.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gc.lookAt(u2,Kh,this.up):gc.lookAt(Kh,u2,this.up),this.quaternion.setFromRotationMatrix(gc),o&&(gc.extractRotation(o.matrixWorld),e0.setFromRotationMatrix(gc),this.quaternion.premultiply(e0.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cx),t0.child=e,this.dispatchEvent(t0),t0.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kC),yg.child=e,this.dispatchEvent(yg),yg.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gc.multiply(e.parent.matrixWorld)),e.applyMatrix4(gc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cx),t0.child=e,this.dispatchEvent(t0),t0.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(u2,e,CC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(u2,PC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];o.animations.push(r(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),d=s(e.shapes),f=s(e.skeletons),u=s(e.animations),p=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=o,i;function s(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let o=e.children[i];this.add(o.clone())}return this}};hn.DEFAULT_UP=new Y(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pa=new Y,bc=new Y,wg=new Y,xc=new Y,n0=new Y,i0=new Y,lx=new Y,Ag=new Y,Mg=new Y,Tg=new Y,_g=new Ln,Sg=new Ln,Eg=new Ln,Na=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),pa.subVectors(e,t),o.cross(pa);let r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){pa.subVectors(o,t),bc.subVectors(i,t),wg.subVectors(e,t);let s=pa.dot(pa),a=pa.dot(bc),c=pa.dot(wg),l=bc.dot(bc),h=bc.dot(wg),d=s*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,p=(s*h-a*c)*f;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,xc)===null?!1:xc.x>=0&&xc.y>=0&&xc.x+xc.y<=1}static getInterpolation(e,t,i,o,r,s,a,c){return this.getBarycoord(e,t,i,o,xc)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xc.x),c.addScaledVector(s,xc.y),c.addScaledVector(a,xc.z),c)}static getInterpolatedAttribute(e,t,i,o,r,s){return _g.setScalar(0),Sg.setScalar(0),Eg.setScalar(0),_g.fromBufferAttribute(e,t),Sg.fromBufferAttribute(e,i),Eg.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(_g,r.x),s.addScaledVector(Sg,r.y),s.addScaledVector(Eg,r.z),s}static isFrontFacing(e,t,i,o){return pa.subVectors(i,t),bc.subVectors(e,t),pa.cross(bc).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pa.subVectors(this.c,this.b),bc.subVectors(this.a,this.b),pa.cross(bc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,o=this.b,r=this.c,s,a;n0.subVectors(o,i),i0.subVectors(r,i),Ag.subVectors(e,i);let c=n0.dot(Ag),l=i0.dot(Ag);if(c<=0&&l<=0)return t.copy(i);Mg.subVectors(e,o);let h=n0.dot(Mg),d=i0.dot(Mg);if(h>=0&&d<=h)return t.copy(o);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(n0,s);Tg.subVectors(e,r);let u=n0.dot(Tg),p=i0.dot(Tg);if(p>=0&&u<=p)return t.copy(r);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(i0,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return lx.subVectors(r,o),a=(d-h)/(d-h+(u-p)),t.copy(o).addScaledVector(lx,a);let b=1/(m+g+f);return s=g*b,a=f*b,t.copy(i).addScaledVector(n0,s).addScaledVector(i0,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pl={h:0,s:0,l:0},$h={h:0,s:0,l:0};function Cg(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=_n.workingColorSpace){return this.r=e,this.g=t,this.b=i,_n.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=_n.workingColorSpace){if(e=L8(e,1),t=zi(t,0,1),i=zi(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Cg(s,r,e+1/3),this.g=Cg(s,r,e),this.b=Cg(s,r,e-1/3)}return _n.toWorkingColorSpace(this,o),this}setStyle(e,t=fi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fi){let i=vy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_c(e.r),this.g=_c(e.g),this.b=_c(e.b),this}copyLinearToSRGB(e){return this.r=b0(e.r),this.g=b0(e.g),this.b=b0(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fi){return _n.fromWorkingColorSpace(sr.copy(this),e),Math.round(zi(sr.r*255,0,255))*65536+Math.round(zi(sr.g*255,0,255))*256+Math.round(zi(sr.b*255,0,255))}getHexString(e=fi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.fromWorkingColorSpace(sr.copy(this),t);let i=sr.r,o=sr.g,r=sr.b,s=Math.max(i,o,r),a=Math.min(i,o,r),c,l,h=(a+s)/2;if(a===s)c=0,l=0;else{let d=s-a;switch(l=h<=.5?d/(s+a):d/(2-s-a),s){case i:c=(o-r)/d+(o<r?6:0);break;case o:c=(r-i)/d+2;break;case r:c=(i-o)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_n.workingColorSpace){return _n.fromWorkingColorSpace(sr.copy(this),t),e.r=sr.r,e.g=sr.g,e.b=sr.b,e}getStyle(e=fi){_n.fromWorkingColorSpace(sr.copy(this),e);let t=sr.r,i=sr.g,o=sr.b;return e!==fi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(pl),this.setHSL(pl.h+e,pl.s+t,pl.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pl),e.getHSL($h);let i=k2(pl.h,$h.h,t),o=k2(pl.s,$h.s,t),r=k2(pl.l,$h.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sr=new be;be.NAMES=vy;var DC=0,Fo=class extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DC++}),this.uuid=hs(),this.name="",this.blending=_r,this.side=Sc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=ps,this.blendEquation=Ba,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=F1,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i6,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=D1,this.stencilZFail=D1,this.stencilZPass=D1,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==Sc&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oa&&(i.blendSrc=this.blendSrc),this.blendDst!==ps&&(i.blendDst=this.blendDst),this.blendEquation!==Ba&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==F1&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==i6&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==D1&&(i.stencilFail=this.stencilFail),this.stencilZFail!==D1&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==D1&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){let s=[];for(let a in r){let c=r[a];delete c.metadata,s.push(c)}return s}if(t){let r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vt=class extends Fo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yc=RC();function RC(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,o[c]=24,o[c|256]=24):(i[c]=31744,i[c|256]=64512,o[c]=13,o[c|256]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:o,mantissaTable:r,exponentTable:s,offsetTable:a}}function qr(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=zi(n,-65504,65504),yc.floatView[0]=n;let e=yc.uint32View[0],t=e>>23&511;return yc.baseTable[t]+((e&8388607)>>yc.shiftTable[t])}function A2(n){let e=n>>10;return yc.uint32View[0]=yc.mantissaTable[yc.offsetTable[e]+(n&1023)]+yc.exponentTable[e],yc.floatView[0]}var LC={toHalfFloat:qr,fromHalfFloat:A2},so=new Y,ep=new Qe,Ze=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=F2,this.updateRanges=[],this.gpuType=jr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ep.fromBufferAttribute(this,t),ep.applyMatrix3(e),this.setXY(t,ep.x,ep.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==F2&&(e.usage=this.usage),e}},a6=class extends Ze{constructor(e,t,i){super(new Int8Array(e),t,i)}},c6=class extends Ze{constructor(e,t,i){super(new Uint8Array(e),t,i)}},l6=class extends Ze{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},f6=class extends Ze{constructor(e,t,i){super(new Int16Array(e),t,i)}},Qr=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i)}},u6=class extends Ze{constructor(e,t,i){super(new Int32Array(e),t,i)}},V2=class extends Ze{constructor(e,t,i){super(new Uint32Array(e),t,i)}},d6=class extends Ze{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=A2(this.array[e*this.itemSize]);return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=qr(t),this}getY(e){let t=A2(this.array[e*this.itemSize+1]);return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=qr(t),this}getZ(e){let t=A2(this.array[e*this.itemSize+2]);return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=qr(t),this}getW(e){let t=A2(this.array[e*this.itemSize+3]);return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=qr(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(i),this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(i),this.array[e+2]=qr(o),this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),o=dn(o,this.array),r=dn(r,this.array)),this.array[e+0]=qr(t),this.array[e+1]=qr(i),this.array[e+2]=qr(o),this.array[e+3]=qr(r),this}},ze=class extends Ze{constructor(e,t,i){super(new Float32Array(e),t,i)}},IC=0,Hs=new Ct,Pg=new hn,o0=new Y,us=new xo,d2=new xo,Bo=new Y,Ve=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(by(e)?V2:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new sn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hs.makeRotationFromQuaternion(e),this.applyMatrix4(Hs),this}rotateX(e){return Hs.makeRotationX(e),this.applyMatrix4(Hs),this}rotateY(e){return Hs.makeRotationY(e),this.applyMatrix4(Hs),this}rotateZ(e){return Hs.makeRotationZ(e),this.applyMatrix4(Hs),this}translate(e,t,i){return Hs.makeTranslation(e,t,i),this.applyMatrix4(Hs),this}scale(e,t,i){return Hs.makeScale(e,t,i),this.applyMatrix4(Hs),this}lookAt(e){return Pg.lookAt(e),Pg.updateMatrix(),this.applyMatrix4(Pg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(o0).negate(),this.translate(o0.x,o0.y,o0.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let o=0,r=e.length;o<r;o++){let s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ze(i,3))}else{for(let i=0,o=t.count;i<o;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){let r=t[i];us.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,us.min),this.boundingBox.expandByPoint(Bo),Bo.addVectors(this.boundingBox.max,us.max),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(us.min),this.boundingBox.expandByPoint(us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(us.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let a=t[r];d2.setFromBufferAttribute(a),this.morphTargetsRelative?(Bo.addVectors(us.min,d2.min),us.expandByPoint(Bo),Bo.addVectors(us.max,d2.max),us.expandByPoint(Bo)):(us.expandByPoint(d2.min),us.expandByPoint(d2.max))}us.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)Bo.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(Bo));if(t)for(let r=0,s=t.length;r<s;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bo.fromBufferAttribute(a,l),c&&(o0.fromBufferAttribute(e,l),Bo.add(o0)),o=Math.max(o,i.distanceToSquared(Bo))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new Y,c[P]=new Y;let l=new Y,h=new Y,d=new Y,f=new Qe,u=new Qe,p=new Qe,g=new Y,m=new Y;function b(P,A,_){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,_),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,_),h.sub(l),d.sub(l),u.sub(f),p.sub(f);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(E),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(E),a[P].add(g),a[A].add(g),a[_].add(g),c[P].add(m),c[A].add(m),c[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,A=x.length;P<A;++P){let _=x[P],E=_.start,k=_.count;for(let T=E,C=E+k;T<C;T+=3)b(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new Y,v=new Y,w=new Y,M=new Y;function S(P){w.fromBufferAttribute(o,P),M.copy(w);let A=a[P];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(M,A);let E=v.dot(c[P])<0?-1:1;s.setXYZW(P,y.x,y.y,y.z,E)}for(let P=0,A=x.length;P<A;++P){let _=x[P],E=_.start,k=_.count;for(let T=E,C=E+k;T<C;T+=3)S(e.getX(T+0)),S(e.getX(T+1)),S(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let o=new Y,r=new Y,s=new Y,a=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),h.subVectors(s,r),d.subVectors(o,r),h.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)o.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,r),d.subVectors(o,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bo.fromBufferAttribute(e,t),Bo.normalize(),e.setXYZ(t,Bo.x,Bo.y,Bo.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let b=0;b<h;b++)f[p++]=l[u++]}return new Ze(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,o=this.attributes;for(let a in o){let c=o[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let o={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(o[c]=h,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let o=e.attributes;for(let l in o){let h=o[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,h=s.length;l<h;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fx=new Ct,y1=new vl,tp=new Ni,ux=new Y,np=new Y,ip=new Y,op=new Y,kg=new Y,rp=new Y,dx=new Y,sp=new Y,Me=class extends hn{constructor(e=new Ve,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){let a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);let a=this.morphTargetInfluences;if(r&&a){rp.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(kg.fromBufferAttribute(d,e),s?rp.addScaledVector(kg,h):rp.addScaledVector(kg.sub(t),h))}t.add(rp)}return t}raycast(e,t){let i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tp.copy(i.boundingSphere),tp.applyMatrix4(r),y1.copy(e.ray).recast(e.near),!(tp.containsPoint(y1.origin)===!1&&(y1.intersectSphere(tp,ux)===null||y1.origin.distanceToSquared(ux)>(e.far-e.near)**2))&&(fx.copy(r).invert(),y1.copy(e.ray).applyMatrix4(fx),!(i.boundingBox!==null&&y1.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,y1)))}_computeIntersections(e,t,i){let o,r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,g=f.length;p<g;p++){let m=f[p],b=s[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,w=y;v<w;v+=3){let M=a.getX(v),S=a.getX(v+1),P=a.getX(v+2);o=ap(this,b,e,i,l,h,d,M,S,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,b=g;m<b;m+=3){let x=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);o=ap(this,s,e,i,l,h,d,x,y,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,g=f.length;p<g;p++){let m=f[p],b=s[m.materialIndex],x=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,w=y;v<w;v+=3){let M=v,S=v+1,P=v+2;o=ap(this,b,e,i,l,h,d,M,S,P),o&&(o.faceIndex=Math.floor(v/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=p,b=g;m<b;m+=3){let x=m,y=m+1,v=m+2;o=ap(this,s,e,i,l,h,d,x,y,v),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}};function zC(n,e,t,i,o,r,s,a){let c;if(e.side===tr?c=i.intersectTriangle(s,r,o,!0,a):c=i.intersectTriangle(o,r,s,e.side===Sc,a),c===null)return null;sp.copy(a),sp.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sp);return l<t.near||l>t.far?null:{distance:l,point:sp.clone(),object:n}}function ap(n,e,t,i,o,r,s,a,c,l){n.getVertexPosition(a,np),n.getVertexPosition(c,ip),n.getVertexPosition(l,op);let h=zC(n,e,t,i,np,ip,op,dx);if(h){let d=new Y;Na.getBarycoord(dx,np,ip,op,d),o&&(h.uv=Na.getInterpolatedAttribute(o,a,c,l,d,new Qe)),r&&(h.uv1=Na.getInterpolatedAttribute(r,a,c,l,d,new Qe)),s&&(h.normal=Na.getInterpolatedAttribute(s,a,c,l,d,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new Y,materialIndex:0};Na.getNormal(np,ip,op,f.normal),h.face=f,h.barycoord=d}return h}var qn=class n extends Ve{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};let a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,t,e,s,r,0),p("z","y","x",1,-1,i,t,-e,s,r,1),p("x","z","y",1,1,e,i,t,o,s,2),p("x","z","y",1,-1,e,i,-t,o,s,3),p("x","y","z",1,-1,e,t,i,o,r,4),p("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function p(g,m,b,x,y,v,w,M,S,P,A){let _=v/S,E=w/P,k=v/2,T=w/2,C=M/2,D=S+1,z=P+1,I=0,R=0,B=new Y;for(let L=0;L<z;L++){let U=L*E-T;for(let N=0;N<D;N++){let H=N*_-k;B[g]=H*x,B[m]=U*y,B[b]=C,l.push(B.x,B.y,B.z),B[g]=0,B[m]=0,B[b]=M>0?1:-1,h.push(B.x,B.y,B.z),d.push(N/S),d.push(1-L/P),I+=1}}for(let L=0;L<P;L++)for(let U=0;U<S;U++){let N=f+U+D*L,H=f+U+D*(L+1),F=f+(U+1)+D*(L+1),G=f+(U+1)+D*L;c.push(N,H,G),c.push(H,F,G),R+=6}a.addGroup(u,R,A),u+=R,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function A0(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function wr(n){let e={};for(let t=0;t<n.length;t++){let i=A0(n[t]);for(let o in i)e[o]=i[o]}return e}function BC(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yy(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_n.workingColorSpace}var wy={clone:A0,merge:wr},NC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Fo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NC,this.fragmentShader=UC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=A0(e.uniforms),this.uniformsGroups=BC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ga=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Ua}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ml=new Y,hx=new Qe,px=new Qe,Bi=class extends Ga{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=y0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(U1*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return y0*2*Math.atan(Math.tan(U1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ml.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ml.x,ml.y).multiplyScalar(-e/ml.z),ml.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ml.x,ml.y).multiplyScalar(-e/ml.z)}getViewSize(e,t){return this.getViewBounds(e,hx,px),t.subVectors(px,hx)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(U1*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*o/c,t-=s.offsetY*i/l,o*=s.width/c,i*=s.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},r0=-90,s0=1,y3=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new Bi(r0,s0,e,t);o.layers=this.layers,this.add(o);let r=new Bi(r0,s0,e,t);r.layers=this.layers,this.add(r);let s=new Bi(r0,s0,e,t);s.layers=this.layers,this.add(s);let a=new Bi(r0,s0,e,t);a.layers=this.layers,this.add(a);let c=new Bi(r0,s0,e,t);c.layers=this.layers,this.add(c);let l=new Bi(r0,s0,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,c]=t;for(let l of t)this.remove(l);if(e===Ua)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===O2)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,c),e.setRenderTarget(i,4,o),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},G1=class extends Ui{constructor(e,t,i,o,r,s,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ec,super(e,t,i,o,r,s,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},w3=class extends Uo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new G1(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new qn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:A0(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tr,blending:Mc});r.uniforms.tEquirect.value=t;let s=new Me(o,r),a=t.minFilter;return t.minFilter===No&&(t.minFilter=gi),new y3(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,o){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}},Dg=new Y,FC=new Y,OC=new sn,za=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let o=Dg.subVectors(i,t).cross(FC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Dg),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||OC.getNormalMatrix(e),o=this.coplanarPoint(Dg).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},w1=new Ni,cp=new Y,V1=class{constructor(e=new za,t=new za,i=new za,o=new za,r=new za,s=new za){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ua){let i=this.planes,o=e.elements,r=o[0],s=o[1],a=o[2],c=o[3],l=o[4],h=o[5],d=o[6],f=o[7],u=o[8],p=o[9],g=o[10],m=o[11],b=o[12],x=o[13],y=o[14],v=o[15];if(i[0].setComponents(c-r,f-l,m-u,v-b).normalize(),i[1].setComponents(c+r,f+l,m+u,v+b).normalize(),i[2].setComponents(c+s,f+h,m+p,v+x).normalize(),i[3].setComponents(c-s,f-h,m-p,v-x).normalize(),i[4].setComponents(c-a,f-d,m-g,v-y).normalize(),t===Ua)i[5].setComponents(c+a,f+d,m+g,v+y).normalize();else if(t===O2)i[5].setComponents(a,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),w1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),w1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(w1)}intersectsSprite(e){return w1.center.set(0,0,0),w1.radius=.7071067811865476,w1.applyMatrix4(e.matrixWorld),this.intersectsSphere(w1)}intersectsSphere(e){let t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let o=t[i];if(cp.x=o.normal.x>0?e.max.x:e.min.x,cp.y=o.normal.y>0?e.max.y:e.min.y,cp.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(cp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ay(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function HC(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:r,update:s}}var Sn=class n extends Ve{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};let r=e/2,s=t/2,a=Math.floor(i),c=Math.floor(o),l=a+1,h=c+1,d=e/a,f=t/c,u=[],p=[],g=[],m=[];for(let b=0;b<h;b++){let x=b*f-s;for(let y=0;y<l;y++){let v=y*d-r;p.push(v,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-b/c)}}for(let b=0;b<c;b++)for(let x=0;x<a;x++){let y=x+l*b,v=x+l*(b+1),w=x+1+l*(b+1),M=x+1+l*b;u.push(y,v,M),u.push(v,w,M)}this.setIndex(u),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},GC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,VC=`#ifdef USE_ALPHAHASH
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
#endif`,XC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QC=`#ifdef USE_AOMAP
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
#endif`,YC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZC=`#ifdef USE_BATCHING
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
#endif`,JC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$C=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eP=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tP=`#ifdef USE_IRIDESCENCE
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
#endif`,nP=`#ifdef USE_BUMPMAP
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
#endif`,iP=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aP=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fP=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uP=`#define PI 3.141592653589793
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
} // validated`,dP=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hP=`vec3 transformedNormal = objectNormal;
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
#endif`,pP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xP="gl_FragColor = linearToOutputTexel( gl_FragColor );",vP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yP=`#ifdef USE_ENVMAP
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
#endif`,wP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,AP=`#ifdef USE_ENVMAP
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
#endif`,MP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TP=`#ifdef USE_ENVMAP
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
#endif`,_P=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EP=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PP=`#ifdef USE_GRADIENTMAP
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
}`,kP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LP=`uniform bool receiveShadow;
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
#endif`,IP=`#ifdef USE_ENVMAP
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
#endif`,zP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FP=`PhysicalMaterial material;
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
#endif`,OP=`struct PhysicalMaterial {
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
}`,HP=`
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
#endif`,GP=`#if defined( RE_IndirectDiffuse )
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
#endif`,VP=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XP=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WP=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qP=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jP=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JP=`#if defined( USE_POINTS_UV )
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
#endif`,KP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$P=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ek=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tk=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nk=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ik=`#ifdef USE_MORPHTARGETS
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
#endif`,ok=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rk=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sk=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ak=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ck=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lk=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fk=`#ifdef USE_NORMALMAP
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
#endif`,uk=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dk=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hk=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pk=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mk=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gk=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bk=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xk=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vk=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yk=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wk=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ak=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mk=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tk=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_k=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sk=`float getShadowMask() {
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
}`,Ek=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ck=`#ifdef USE_SKINNING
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
#endif`,Pk=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kk=`#ifdef USE_SKINNING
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
#endif`,Dk=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rk=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lk=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ik=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zk=`#ifdef USE_TRANSMISSION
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
#endif`,Bk=`#ifdef USE_TRANSMISSION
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
#endif`,Nk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ok=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hk=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gk=`uniform sampler2D t2D;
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
}`,Vk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xk=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qk=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jk=`#include <common>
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
}`,Qk=`#if DEPTH_PACKING == 3200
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
}`,Yk=`#define DISTANCE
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
}`,Zk=`#define DISTANCE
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
}`,Jk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kk=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$k=`uniform float scale;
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
}`,eD=`uniform vec3 diffuse;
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
}`,tD=`#include <common>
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
}`,nD=`uniform vec3 diffuse;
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
}`,iD=`#define LAMBERT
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
}`,oD=`#define LAMBERT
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
}`,rD=`#define MATCAP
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
}`,sD=`#define MATCAP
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
}`,aD=`#define NORMAL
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
}`,cD=`#define NORMAL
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
}`,lD=`#define PHONG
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
}`,fD=`#define PHONG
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
}`,uD=`#define STANDARD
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
}`,dD=`#define STANDARD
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
}`,hD=`#define TOON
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
}`,pD=`#define TOON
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
}`,mD=`uniform float size;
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
}`,gD=`uniform vec3 diffuse;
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
}`,bD=`#include <common>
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
}`,xD=`uniform vec3 color;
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
}`,vD=`uniform float rotation;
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
}`,yD=`uniform vec3 diffuse;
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
}`,nn={alphahash_fragment:GC,alphahash_pars_fragment:VC,alphamap_fragment:XC,alphamap_pars_fragment:WC,alphatest_fragment:qC,alphatest_pars_fragment:jC,aomap_fragment:QC,aomap_pars_fragment:YC,batching_pars_vertex:ZC,batching_vertex:JC,begin_vertex:KC,beginnormal_vertex:$C,bsdfs:eP,iridescence_fragment:tP,bumpmap_pars_fragment:nP,clipping_planes_fragment:iP,clipping_planes_pars_fragment:oP,clipping_planes_pars_vertex:rP,clipping_planes_vertex:sP,color_fragment:aP,color_pars_fragment:cP,color_pars_vertex:lP,color_vertex:fP,common:uP,cube_uv_reflection_fragment:dP,defaultnormal_vertex:hP,displacementmap_pars_vertex:pP,displacementmap_vertex:mP,emissivemap_fragment:gP,emissivemap_pars_fragment:bP,colorspace_fragment:xP,colorspace_pars_fragment:vP,envmap_fragment:yP,envmap_common_pars_fragment:wP,envmap_pars_fragment:AP,envmap_pars_vertex:MP,envmap_physical_pars_fragment:IP,envmap_vertex:TP,fog_vertex:_P,fog_pars_vertex:SP,fog_fragment:EP,fog_pars_fragment:CP,gradientmap_pars_fragment:PP,lightmap_pars_fragment:kP,lights_lambert_fragment:DP,lights_lambert_pars_fragment:RP,lights_pars_begin:LP,lights_toon_fragment:zP,lights_toon_pars_fragment:BP,lights_phong_fragment:NP,lights_phong_pars_fragment:UP,lights_physical_fragment:FP,lights_physical_pars_fragment:OP,lights_fragment_begin:HP,lights_fragment_maps:GP,lights_fragment_end:VP,logdepthbuf_fragment:XP,logdepthbuf_pars_fragment:WP,logdepthbuf_pars_vertex:qP,logdepthbuf_vertex:jP,map_fragment:QP,map_pars_fragment:YP,map_particle_fragment:ZP,map_particle_pars_fragment:JP,metalnessmap_fragment:KP,metalnessmap_pars_fragment:$P,morphinstance_vertex:ek,morphcolor_vertex:tk,morphnormal_vertex:nk,morphtarget_pars_vertex:ik,morphtarget_vertex:ok,normal_fragment_begin:rk,normal_fragment_maps:sk,normal_pars_fragment:ak,normal_pars_vertex:ck,normal_vertex:lk,normalmap_pars_fragment:fk,clearcoat_normal_fragment_begin:uk,clearcoat_normal_fragment_maps:dk,clearcoat_pars_fragment:hk,iridescence_pars_fragment:pk,opaque_fragment:mk,packing:gk,premultiplied_alpha_fragment:bk,project_vertex:xk,dithering_fragment:vk,dithering_pars_fragment:yk,roughnessmap_fragment:wk,roughnessmap_pars_fragment:Ak,shadowmap_pars_fragment:Mk,shadowmap_pars_vertex:Tk,shadowmap_vertex:_k,shadowmask_pars_fragment:Sk,skinbase_vertex:Ek,skinning_pars_vertex:Ck,skinning_vertex:Pk,skinnormal_vertex:kk,specularmap_fragment:Dk,specularmap_pars_fragment:Rk,tonemapping_fragment:Lk,tonemapping_pars_fragment:Ik,transmission_fragment:zk,transmission_pars_fragment:Bk,uv_pars_fragment:Nk,uv_pars_vertex:Uk,uv_vertex:Fk,worldpos_vertex:Ok,background_vert:Hk,background_frag:Gk,backgroundCube_vert:Vk,backgroundCube_frag:Xk,cube_vert:Wk,cube_frag:qk,depth_vert:jk,depth_frag:Qk,distanceRGBA_vert:Yk,distanceRGBA_frag:Zk,equirect_vert:Jk,equirect_frag:Kk,linedashed_vert:$k,linedashed_frag:eD,meshbasic_vert:tD,meshbasic_frag:nD,meshlambert_vert:iD,meshlambert_frag:oD,meshmatcap_vert:rD,meshmatcap_frag:sD,meshnormal_vert:aD,meshnormal_frag:cD,meshphong_vert:lD,meshphong_frag:fD,meshphysical_vert:uD,meshphysical_frag:dD,meshtoon_vert:hD,meshtoon_frag:pD,points_vert:mD,points_frag:gD,shadow_vert:bD,shadow_frag:xD,sprite_vert:vD,sprite_frag:yD},xt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},Ar={basic:{uniforms:wr([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:nn.meshbasic_vert,fragmentShader:nn.meshbasic_frag},lambert:{uniforms:wr([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new be(0)}}]),vertexShader:nn.meshlambert_vert,fragmentShader:nn.meshlambert_frag},phong:{uniforms:wr([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:nn.meshphong_vert,fragmentShader:nn.meshphong_frag},standard:{uniforms:wr([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nn.meshphysical_vert,fragmentShader:nn.meshphysical_frag},toon:{uniforms:wr([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new be(0)}}]),vertexShader:nn.meshtoon_vert,fragmentShader:nn.meshtoon_frag},matcap:{uniforms:wr([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:nn.meshmatcap_vert,fragmentShader:nn.meshmatcap_frag},points:{uniforms:wr([xt.points,xt.fog]),vertexShader:nn.points_vert,fragmentShader:nn.points_frag},dashed:{uniforms:wr([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nn.linedashed_vert,fragmentShader:nn.linedashed_frag},depth:{uniforms:wr([xt.common,xt.displacementmap]),vertexShader:nn.depth_vert,fragmentShader:nn.depth_frag},normal:{uniforms:wr([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:nn.meshnormal_vert,fragmentShader:nn.meshnormal_frag},sprite:{uniforms:wr([xt.sprite,xt.fog]),vertexShader:nn.sprite_vert,fragmentShader:nn.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nn.background_vert,fragmentShader:nn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:nn.backgroundCube_vert,fragmentShader:nn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nn.cube_vert,fragmentShader:nn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nn.equirect_vert,fragmentShader:nn.equirect_frag},distanceRGBA:{uniforms:wr([xt.common,xt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nn.distanceRGBA_vert,fragmentShader:nn.distanceRGBA_frag},shadow:{uniforms:wr([xt.lights,xt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:nn.shadow_vert,fragmentShader:nn.shadow_frag}};Ar.physical={uniforms:wr([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:nn.meshphysical_vert,fragmentShader:nn.meshphysical_frag};var lp={r:0,b:0,g:0},A1=new ui,wD=new Ct;function AD(n,e,t,i,o,r,s){let a=new be(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function g(x){let y=!1,v=p(x);v===null?b(a,c):v&&v.isColor&&(b(v,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===k0)?(h===void 0&&(h=new Me(new qn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:A0(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),A1.copy(y.backgroundRotation),A1.x*=-1,A1.y*=-1,A1.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(A1.y*=-1,A1.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wD.makeRotationFromEuler(A1)),h.material.toneMapped=_n.getTransfer(v.colorSpace)!==Yn,(d!==v||f!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,u=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Me(new Sn(2,2),new Zt({name:"BackgroundMaterial",uniforms:A0(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:Sc,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_n.getTransfer(v.colorSpace)!==Yn,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function b(x,y){x.getRGB(lp,yy(n)),i.buffers.color.setClear(lp.r,lp.g,lp.b,y,s)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,b(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,b(a,c)},render:g,addToRenderList:m}}function MD(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null),r=o,s=!1;function a(_,E,k,T,C){let D=!1,z=d(T,k,E);r!==z&&(r=z,l(r.object)),D=u(_,T,k,C),D&&p(_,T,k,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,v(_,E,k,T),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function d(_,E,k){let T=k.wireframe===!0,C=i[_.id];C===void 0&&(C={},i[_.id]=C);let D=C[E.id];D===void 0&&(D={},C[E.id]=D);let z=D[T];return z===void 0&&(z=f(c()),D[T]=z),z}function f(_){let E=[],k=[],T=[];for(let C=0;C<t;C++)E[C]=0,k[C]=0,T[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:k,attributeDivisors:T,object:_,attributes:{},index:null}}function u(_,E,k,T){let C=r.attributes,D=E.attributes,z=0,I=k.getAttributes();for(let R in I)if(I[R].location>=0){let L=C[R],U=D[R];if(U===void 0&&(R==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),R==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),L===void 0||L.attribute!==U||U&&L.data!==U.data)return!0;z++}return r.attributesNum!==z||r.index!==T}function p(_,E,k,T){let C={},D=E.attributes,z=0,I=k.getAttributes();for(let R in I)if(I[R].location>=0){let L=D[R];L===void 0&&(R==="instanceMatrix"&&_.instanceMatrix&&(L=_.instanceMatrix),R==="instanceColor"&&_.instanceColor&&(L=_.instanceColor));let U={};U.attribute=L,L&&L.data&&(U.data=L.data),C[R]=U,z++}r.attributes=C,r.attributesNum=z,r.index=T}function g(){let _=r.newAttributes;for(let E=0,k=_.length;E<k;E++)_[E]=0}function m(_){b(_,0)}function b(_,E){let k=r.newAttributes,T=r.enabledAttributes,C=r.attributeDivisors;k[_]=1,T[_]===0&&(n.enableVertexAttribArray(_),T[_]=1),C[_]!==E&&(n.vertexAttribDivisor(_,E),C[_]=E)}function x(){let _=r.newAttributes,E=r.enabledAttributes;for(let k=0,T=E.length;k<T;k++)E[k]!==_[k]&&(n.disableVertexAttribArray(k),E[k]=0)}function y(_,E,k,T,C,D,z){z===!0?n.vertexAttribIPointer(_,E,k,C,D):n.vertexAttribPointer(_,E,k,T,C,D)}function v(_,E,k,T){g();let C=T.attributes,D=k.getAttributes(),z=E.defaultAttributeValues;for(let I in D){let R=D[I];if(R.location>=0){let B=C[I];if(B===void 0&&(I==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),I==="instanceColor"&&_.instanceColor&&(B=_.instanceColor)),B!==void 0){let L=B.normalized,U=B.itemSize,N=e.get(B);if(N===void 0)continue;let H=N.buffer,F=N.type,G=N.bytesPerElement,O=F===n.INT||F===n.UNSIGNED_INT||B.gpuType===c5;if(B.isInterleavedBufferAttribute){let W=B.data,j=W.stride,Z=B.offset;if(W.isInstancedInterleavedBuffer){for(let V=0;V<R.locationSize;V++)b(R.location+V,W.meshPerAttribute);_.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let V=0;V<R.locationSize;V++)m(R.location+V);n.bindBuffer(n.ARRAY_BUFFER,H);for(let V=0;V<R.locationSize;V++)y(R.location+V,U/R.locationSize,F,L,j*G,(Z+U/R.locationSize*V)*G,O)}else{if(B.isInstancedBufferAttribute){for(let W=0;W<R.locationSize;W++)b(R.location+W,B.meshPerAttribute);_.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let W=0;W<R.locationSize;W++)m(R.location+W);n.bindBuffer(n.ARRAY_BUFFER,H);for(let W=0;W<R.locationSize;W++)y(R.location+W,U/R.locationSize,F,L,U*G,U/R.locationSize*W*G,O)}}else if(z!==void 0){let L=z[I];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(R.location,L);break;case 3:n.vertexAttrib3fv(R.location,L);break;case 4:n.vertexAttrib4fv(R.location,L);break;default:n.vertexAttrib1fv(R.location,L)}}}}x()}function w(){P();for(let _ in i){let E=i[_];for(let k in E){let T=E[k];for(let C in T)h(T[C].object),delete T[C];delete E[k]}delete i[_]}}function M(_){if(i[_.id]===void 0)return;let E=i[_.id];for(let k in E){let T=E[k];for(let C in T)h(T[C].object),delete T[C];delete E[k]}delete i[_.id]}function S(_){for(let E in i){let k=i[E];if(k[_.id]===void 0)continue;let T=k[_.id];for(let C in T)h(T[C].object),delete T[C];delete k[_.id]}}function P(){A(),s=!0,r!==o&&(r=o,l(r.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function TD(n,e,t){let i;function o(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function s(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),t.update(h,i,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];t.update(u,i,1)}function c(l,h,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)s(l[p],h[p],f[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g]*f[g];t.update(p,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _D(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(S){return!(S!==Tr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===D0&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ha&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==jr&&!P)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),b=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:b,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:M}}function SD(n){let e=this,t=null,i=0,o=!1,r=!1,s=new za,a=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||o;return o=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,b=n.get(d);if(!o||p===null||p.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,y=x*4,v=b.clippingState||null;c.value=v,v=h(p,f,y,u);for(let w=0;w!==y;++w)v[w]=t[w];b.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let b=u+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<b)&&(m=new Float32Array(b));for(let y=0,v=u;y!==g;++y,v+=4)s.copy(d[y]).applyMatrix4(x,a),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function ED(n){let e=new WeakMap;function t(s,a){return a===I2?s.mapping=Ec:a===z2&&(s.mapping=bl),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===I2||a===z2)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new w3(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",o),t(l.texture,s.mapping)}else return null}}return s}function o(s){let a=s.target;a.removeEventListener("dispose",o);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Cc=class extends Ga{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2,r=i-e,s=i+e,a=o+t,c=o-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},m0=4,mx=[.125,.215,.35,.446,.526,.582],L1=20,Rg=new Cc,gx=new be,Lg=null,Ig=0,zg=0,Bg=!1,R1=(1+Math.sqrt(5))/2,a0=1/R1,bx=[new Y(-R1,a0,0),new Y(R1,a0,0),new Y(-a0,0,R1),new Y(a0,0,R1),new Y(0,R1,-a0),new Y(0,R1,a0),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],X2=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100){Lg=this._renderer.getRenderTarget(),Ig=this._renderer.getActiveCubeFace(),zg=this._renderer.getActiveMipmapLevel(),Bg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,o,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lg,Ig,zg),this._renderer.xr.enabled=Bg,e.scissorTest=!1,fp(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ec||e.mapping===bl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lg=this._renderer.getRenderTarget(),Ig=this._renderer.getActiveCubeFace(),zg=this._renderer.getActiveMipmapLevel(),Bg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:D0,format:Tr,colorSpace:Nc,depthBuffer:!1},o=xx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xx(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CD(r)),this._blurMaterial=PD(r,e,t)}return o}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Rg)}_sceneToCubeUV(e,t,i,o){let a=new Bi(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(gx),h.toneMapping=Tc,h.autoClear=!1;let u=new vt({name:"PMREM.Background",side:tr,depthWrite:!1,depthTest:!1}),p=new Me(new qn,u),g=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(gx),g=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(a.up.set(0,c[b],0),a.lookAt(l[b],0,0)):x===1?(a.up.set(0,0,c[b]),a.lookAt(0,l[b],0)):(a.up.set(0,c[b],0),a.lookAt(0,0,l[b]));let y=this._cubeSize;fp(o,x*y,b>2?y:0,y,y),h.setRenderTarget(o),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,o=e.mapping===Ec||e.mapping===bl;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=yx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vx());let r=o?this._cubemapMaterial:this._equirectMaterial,s=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fp(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,Rg)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let o=this._lodPlanes.length;for(let r=1;r<o;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bx[(o-r-1)%bx.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Me(this._lodPlanes[o],l),f=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*L1-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):L1;m>L1&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${L1}`);let b=[],x=0;for(let S=0;S<L1;++S){let P=S/g,A=Math.exp(-P*P/2);b.push(A),S===0?x+=A:S<m&&(x+=2*A)}for(let S=0;S<b.length;S++)b[S]=b[S]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=b,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;let v=this._sizeLods[o],w=3*v*(o>y-m0?o-y+m0:0),M=4*(this._cubeSize-v);fp(t,w,M,3*v,2*v),c.setRenderTarget(t),c.render(d,Rg)}};function CD(n){let e=[],t=[],i=[],o=n,r=n-m0+1+mx.length;for(let s=0;s<r;s++){let a=Math.pow(2,o);t.push(a);let c=1/a;s>n-m0?c=mx[s-n+m0-1]:s===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,p=6,g=3,m=2,b=1,x=new Float32Array(g*p*u),y=new Float32Array(m*p*u),v=new Float32Array(b*p*u);for(let M=0;M<u;M++){let S=M%3*2/3-1,P=M>2?0:-1,A=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];x.set(A,g*p*M),y.set(f,m*p*M);let _=[M,M,M,M,M,M];v.set(_,b*p*M)}let w=new Ve;w.setAttribute("position",new Ze(x,g)),w.setAttribute("uv",new Ze(y,m)),w.setAttribute("faceIndex",new Ze(v,b)),e.push(w),o>m0&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xx(n,e,t){let i=new Uo(n,e,t);return i.texture.mapping=k0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fp(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function PD(n,e,t){let i=new Float32Array(L1),o=new Y(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:L1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:I8(),fragmentShader:`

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
		`,blending:Mc,depthTest:!1,depthWrite:!1})}function vx(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:I8(),fragmentShader:`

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
		`,blending:Mc,depthTest:!1,depthWrite:!1})}function yx(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:I8(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mc,depthTest:!1,depthWrite:!1})}function I8(){return`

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
	`}function kD(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===I2||c===z2,h=c===Ec||c===bl;if(l||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new X2(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&o(u)?(t===null&&(t=new X2(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function o(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function DD(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let o=t(i);return o===null&&w2("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function RD(n,e,t,i){let o={},r=new WeakMap;function s(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let m=0,b=g.length;m<b;m++)e.remove(g[m])}f.removeEventListener("dispose",s),delete o[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return o[f.id]===!0||(f.addEventListener("dispose",s),o[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let p in u){let g=u[p];for(let m=0,b=g.length;m<b;m++)e.update(g[m],n.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,p=d.attributes.position,g=0;if(u!==null){let x=u.array;g=u.version;for(let y=0,v=x.length;y<v;y+=3){let w=x[y+0],M=x[y+1],S=x[y+2];f.push(w,M,M,S,S,w)}}else if(p!==void 0){let x=p.array;g=p.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let w=y+0,M=y+1,S=y+2;f.push(w,M,M,S,S,w)}}else return;let m=new(by(f)?V2:Qr)(f,1);m.version=g;let b=r.get(d);b&&e.remove(b),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function LD(n,e,t){let i;function o(f){i=f}let r,s;function a(f){r=f.type,s=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*s),t.update(u,i,1)}function l(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*s,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let m=0;for(let b=0;b<p;b++)m+=u[b];t.update(m,i,1)}function d(f,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<f.length;b++)l(f[b]/s,u[b],g[b]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,g,0,p);let b=0;for(let x=0;x<p;x++)b+=u[x]*g[x];t.update(b,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ID(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function zD(n,e,t){let i=new WeakMap,o=new Ln;function r(s,a,c){let l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*w*4*d),S=new xl(M,v,w,d);S.type=jr,S.needsUpdate=!0;let P=y*4;for(let _=0;_<d;_++){let E=m[_],k=b[_],T=x[_],C=v*w*4*_;for(let D=0;D<E.count;D++){let z=D*P;u===!0&&(o.fromBufferAttribute(E,D),M[C+z+0]=o.x,M[C+z+1]=o.y,M[C+z+2]=o.z,M[C+z+3]=0),p===!0&&(o.fromBufferAttribute(k,D),M[C+z+4]=o.x,M[C+z+5]=o.y,M[C+z+6]=o.z,M[C+z+7]=0),g===!0&&(o.fromBufferAttribute(T,D),M[C+z+8]=o.x,M[C+z+9]=o.y,M[C+z+10]=o.z,M[C+z+11]=T.itemSize===4?o.w:1)}}f={count:d,texture:S,size:new Qe(v,w)},i.set(a,f),a.addEventListener("dispose",A)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function BD(n,e,t,i){let o=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(o.get(d)!==l&&(e.update(d),o.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;o.get(f)!==l&&(f.update(),o.set(f,l))}return d}function s(){o=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var Pc=class extends Ui{constructor(e,t,i,o,r,s,a,c,l,h=N1){if(h!==N1&&h!==H1)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===N1&&(i=ms),i===void 0&&h===H1&&(i=O1),super(null,o,r,s,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ao,this.minFilter=c!==void 0?c:ao,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},My=new Ui,wx=new Pc(1,1),Ty=new xl,_y=new G2,Sy=new G1,Ax=[],Mx=[],Tx=new Float32Array(16),_x=new Float32Array(9),Sx=new Float32Array(4);function R0(n,e,t){let i=n[0];if(i<=0||i>0)return n;let o=e*t,r=Ax[o];if(r===void 0&&(r=new Float32Array(o),Ax[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function wo(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ao(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function m5(n,e){let t=Mx[e];t===void 0&&(t=new Int32Array(e),Mx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ND(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function UD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wo(t,e))return;n.uniform2fv(this.addr,e),Ao(t,e)}}function FD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wo(t,e))return;n.uniform3fv(this.addr,e),Ao(t,e)}}function OD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wo(t,e))return;n.uniform4fv(this.addr,e),Ao(t,e)}}function HD(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wo(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ao(t,e)}else{if(wo(t,i))return;Sx.set(i),n.uniformMatrix2fv(this.addr,!1,Sx),Ao(t,i)}}function GD(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wo(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ao(t,e)}else{if(wo(t,i))return;_x.set(i),n.uniformMatrix3fv(this.addr,!1,_x),Ao(t,i)}}function VD(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wo(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ao(t,e)}else{if(wo(t,i))return;Tx.set(i),n.uniformMatrix4fv(this.addr,!1,Tx),Ao(t,i)}}function XD(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function WD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wo(t,e))return;n.uniform2iv(this.addr,e),Ao(t,e)}}function qD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wo(t,e))return;n.uniform3iv(this.addr,e),Ao(t,e)}}function jD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wo(t,e))return;n.uniform4iv(this.addr,e),Ao(t,e)}}function QD(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wo(t,e))return;n.uniform2uiv(this.addr,e),Ao(t,e)}}function ZD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wo(t,e))return;n.uniform3uiv(this.addr,e),Ao(t,e)}}function JD(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wo(t,e))return;n.uniform4uiv(this.addr,e),Ao(t,e)}}function KD(n,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(wx.compareFunction=R8,r=wx):r=My,t.setTexture2D(e||r,o)}function $D(n,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||_y,o)}function eR(n,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||Sy,o)}function tR(n,e,t){let i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Ty,o)}function nR(n){switch(n){case 5126:return ND;case 35664:return UD;case 35665:return FD;case 35666:return OD;case 35674:return HD;case 35675:return GD;case 35676:return VD;case 5124:case 35670:return XD;case 35667:case 35671:return WD;case 35668:case 35672:return qD;case 35669:case 35673:return jD;case 5125:return QD;case 36294:return YD;case 36295:return ZD;case 36296:return JD;case 35678:case 36198:case 36298:case 36306:case 35682:return KD;case 35679:case 36299:case 36307:return $D;case 35680:case 36300:case 36308:case 36293:return eR;case 36289:case 36303:case 36311:case 36292:return tR}}function iR(n,e){n.uniform1fv(this.addr,e)}function oR(n,e){let t=R0(e,this.size,2);n.uniform2fv(this.addr,t)}function rR(n,e){let t=R0(e,this.size,3);n.uniform3fv(this.addr,t)}function sR(n,e){let t=R0(e,this.size,4);n.uniform4fv(this.addr,t)}function aR(n,e){let t=R0(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cR(n,e){let t=R0(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lR(n,e){let t=R0(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fR(n,e){n.uniform1iv(this.addr,e)}function uR(n,e){n.uniform2iv(this.addr,e)}function dR(n,e){n.uniform3iv(this.addr,e)}function hR(n,e){n.uniform4iv(this.addr,e)}function pR(n,e){n.uniform1uiv(this.addr,e)}function mR(n,e){n.uniform2uiv(this.addr,e)}function gR(n,e){n.uniform3uiv(this.addr,e)}function bR(n,e){n.uniform4uiv(this.addr,e)}function xR(n,e,t){let i=this.cache,o=e.length,r=m5(t,o);wo(i,r)||(n.uniform1iv(this.addr,r),Ao(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||My,r[s])}function vR(n,e,t){let i=this.cache,o=e.length,r=m5(t,o);wo(i,r)||(n.uniform1iv(this.addr,r),Ao(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||_y,r[s])}function yR(n,e,t){let i=this.cache,o=e.length,r=m5(t,o);wo(i,r)||(n.uniform1iv(this.addr,r),Ao(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||Sy,r[s])}function wR(n,e,t){let i=this.cache,o=e.length,r=m5(t,o);wo(i,r)||(n.uniform1iv(this.addr,r),Ao(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||Ty,r[s])}function AR(n){switch(n){case 5126:return iR;case 35664:return oR;case 35665:return rR;case 35666:return sR;case 35674:return aR;case 35675:return cR;case 35676:return lR;case 5124:case 35670:return fR;case 35667:case 35671:return uR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return bR;case 35678:case 36198:case 36298:case 36306:case 35682:return xR;case 35679:case 36299:case 36307:return vR;case 35680:case 36300:case 36308:case 36293:return yR;case 36289:case 36303:case 36311:case 36292:return wR}}var h6=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nR(t.type)}},p6=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AR(t.type)}},m6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let o=this.seq;for(let r=0,s=o.length;r!==s;++r){let a=o[r];a.setValue(e,t[a.id],i)}}},Ng=/(\w+)(\])?(\[|\.)?/g;function Ex(n,e){n.seq.push(e),n.map[e.id]=e}function MR(n,e,t){let i=n.name,o=i.length;for(Ng.lastIndex=0;;){let r=Ng.exec(i),s=Ng.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===o){Ex(t,l===void 0?new h6(a,n,e):new p6(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new m6(a),Ex(t,d)),t=d}}}var x0=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);MR(r,s,this)}}setValue(e,t,i,o){let r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){let o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,o)}}static seqWithValue(e,t){let i=[];for(let o=0,r=e.length;o!==r;++o){let s=e[o];s.id in t&&i.push(s)}return i}};function Cx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var TR=37297,_R=0;function SR(n,e){let t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Px=new sn;function ER(n){_n._getMatrix(Px,_n.workingColorSpace,n);let e=`mat3( ${Px.elements.map(t=>t.toFixed(4))} )`;switch(_n.getTransfer(n)){case dd:return[e,"LinearTransferOETF"];case Yn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+SR(n.getShaderSource(e),s)}else return o}function CR(n,e){let t=ER(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function PR(n,e){let t;switch(e){case jv:t="Linear";break;case Qv:t="Reinhard";break;case Yv:t="Cineon";break;case Zv:t="ACESFilmic";break;case Kv:t="AgX";break;case $v:t="Neutral";break;case Jv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var up=new Y;function kR(){_n.getLuminanceCoefficients(up);let n=up.x.toFixed(4),e=up.y.toFixed(4),t=up.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(M2).join(`
`)}function RR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function LR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){let r=n.getActiveAttrib(e,o),s=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function M2(n){return n!==""}function Dx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IR=/^[ \t]*#include +<([\w\d./]+)>/gm;function g6(n){return n.replace(IR,BR)}var zR=new Map;function BR(n,e){let t=nn[e];if(t===void 0){let i=zR.get(e);if(i!==void 0)t=nn[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return g6(t)}var NR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lx(n){return n.replace(NR,UR)}function UR(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Ix(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function FR(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ld?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===s5?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ia&&(e="SHADOWMAP_TYPE_VSM"),e}function OR(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ec:case bl:e="ENVMAP_TYPE_CUBE";break;case k0:e="ENVMAP_TYPE_CUBE_UV";break}return e}function HR(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bl:e="ENVMAP_MODE_REFRACTION";break}return e}function GR(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case Wv:e="ENVMAP_BLENDING_MIX";break;case qv:e="ENVMAP_BLENDING_ADD";break}return e}function VR(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function XR(n,e,t,i){let o=n.getContext(),r=t.defines,s=t.vertexShader,a=t.fragmentShader,c=FR(t),l=OR(t),h=HR(t),d=GR(t),f=VR(t),u=DR(t),p=RR(r),g=o.createProgram(),m,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(M2).join(`
`),m.length>0&&(m+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(M2).join(`
`),b.length>0&&(b+=`
`)):(m=[Ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(M2).join(`
`),b=[Ix(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tc?"#define TONE_MAPPING":"",t.toneMapping!==Tc?nn.tonemapping_pars_fragment:"",t.toneMapping!==Tc?PR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nn.colorspace_pars_fragment,CR("linearToOutputTexel",t.outputColorSpace),kR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(M2).join(`
`)),s=g6(s),s=Dx(s,t),s=Rx(s,t),a=g6(a),a=Dx(a,t),a=Rx(a,t),s=Lx(s),a=Lx(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["#define varying in",t.glslVersion===o6?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===o6?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let y=x+m+s,v=x+b+a,w=Cx(o,o.VERTEX_SHADER,y),M=Cx(o,o.FRAGMENT_SHADER,v);o.attachShader(g,w),o.attachShader(g,M),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function S(E){if(n.debug.checkShaderErrors){let k=o.getProgramInfoLog(g).trim(),T=o.getShaderInfoLog(w).trim(),C=o.getShaderInfoLog(M).trim(),D=!0,z=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,w,M);else{let I=kx(o,w,"vertex"),R=kx(o,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+I+`
`+R)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(T===""||C==="")&&(z=!1);z&&(E.diagnostics={runnable:D,programLog:k,vertexShader:{log:T,prefix:m},fragmentShader:{log:C,prefix:b}})}o.deleteShader(w),o.deleteShader(M),P=new x0(o,g),A=LR(o,g)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(g,TR)),_},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_R++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=M,this}var WR=0,b6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new x6(e),t.set(e,i)),i}},x6=class{constructor(e){this.id=WR++,this.code=e,this.usedTimes=0}};function qR(n,e,t,i,o,r,s){let a=new w0,c=new b6,l=new Set,h=[],d=o.logarithmicDepthBuffer,f=o.vertexTextures,u=o.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,_,E,k,T){let C=k.fog,D=T.geometry,z=A.isMeshStandardMaterial?k.environment:null,I=(A.isMeshStandardMaterial?t:e).get(A.envMap||z),R=I&&I.mapping===k0?I.image.height:null,B=p[A.type];A.precision!==null&&(u=o.getMaxPrecision(A.precision),u!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",u,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,U=L!==void 0?L.length:0,N=0;D.morphAttributes.position!==void 0&&(N=1),D.morphAttributes.normal!==void 0&&(N=2),D.morphAttributes.color!==void 0&&(N=3);let H,F,G,O;if(B){let et=Ar[B];H=et.vertexShader,F=et.fragmentShader}else H=A.vertexShader,F=A.fragmentShader,c.update(A),G=c.getVertexShaderID(A),O=c.getFragmentShaderID(A);let W=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Z=T.isInstancedMesh===!0,V=T.isBatchedMesh===!0,Q=!!A.map,J=!!A.matcap,q=!!I,X=!!A.aoMap,ne=!!A.lightMap,ie=!!A.bumpMap,fe=!!A.normalMap,le=!!A.displacementMap,me=!!A.emissiveMap,xe=!!A.metalnessMap,ee=!!A.roughnessMap,K=A.anisotropy>0,pe=A.clearcoat>0,de=A.dispersion>0,_e=A.iridescence>0,Ie=A.sheen>0,tt=A.transmission>0,je=K&&!!A.anisotropyMap,nt=pe&&!!A.clearcoatMap,at=pe&&!!A.clearcoatNormalMap,Je=pe&&!!A.clearcoatRoughnessMap,ct=_e&&!!A.iridescenceMap,De=_e&&!!A.iridescenceThicknessMap,Le=Ie&&!!A.sheenColorMap,Xe=Ie&&!!A.sheenRoughnessMap,ce=!!A.specularMap,ae=!!A.specularColorMap,ge=!!A.specularIntensityMap,$=tt&&!!A.transmissionMap,we=tt&&!!A.thicknessMap,te=!!A.gradientMap,ue=!!A.alphaMap,se=A.alphaTest>0,re=!!A.alphaHash,ye=!!A.extensions,Te=Tc;A.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Te=n.toneMapping);let He={shaderID:B,shaderType:A.type,shaderName:A.name,vertexShader:H,fragmentShader:F,defines:A.defines,customVertexShaderID:G,customFragmentShaderID:O,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:u,batching:V,batchingColor:V&&T._colorsTexture!==null,instancing:Z,instancingColor:Z&&T.instanceColor!==null,instancingMorph:Z&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Nc,alphaToCoverage:!!A.alphaToCoverage,map:Q,matcap:J,envMap:q,envMapMode:q&&I.mapping,envMapCubeUVHeight:R,aoMap:X,lightMap:ne,bumpMap:ie,normalMap:fe,displacementMap:f&&le,emissiveMap:me,normalMapObjectSpace:fe&&A.normalMapType===ly,normalMapTangentSpace:fe&&A.normalMapType===_l,metalnessMap:xe,roughnessMap:ee,anisotropy:K,anisotropyMap:je,clearcoat:pe,clearcoatMap:nt,clearcoatNormalMap:at,clearcoatRoughnessMap:Je,dispersion:de,iridescence:_e,iridescenceMap:ct,iridescenceThicknessMap:De,sheen:Ie,sheenColorMap:Le,sheenRoughnessMap:Xe,specularMap:ce,specularColorMap:ae,specularIntensityMap:ge,transmission:tt,transmissionMap:$,thicknessMap:we,gradientMap:te,opaque:A.transparent===!1&&A.blending===_r&&A.alphaToCoverage===!1,alphaMap:ue,alphaTest:se,alphaHash:re,combine:A.combine,mapUv:Q&&g(A.map.channel),aoMapUv:X&&g(A.aoMap.channel),lightMapUv:ne&&g(A.lightMap.channel),bumpMapUv:ie&&g(A.bumpMap.channel),normalMapUv:fe&&g(A.normalMap.channel),displacementMapUv:le&&g(A.displacementMap.channel),emissiveMapUv:me&&g(A.emissiveMap.channel),metalnessMapUv:xe&&g(A.metalnessMap.channel),roughnessMapUv:ee&&g(A.roughnessMap.channel),anisotropyMapUv:je&&g(A.anisotropyMap.channel),clearcoatMapUv:nt&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Je&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:De&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&g(A.sheenRoughnessMap.channel),specularMapUv:ce&&g(A.specularMap.channel),specularColorMapUv:ae&&g(A.specularColorMap.channel),specularIntensityMapUv:ge&&g(A.specularIntensityMap.channel),transmissionMapUv:$&&g(A.transmissionMap.channel),thicknessMapUv:we&&g(A.thicknessMap.channel),alphaMapUv:ue&&g(A.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(fe||K),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(Q||ue),fog:!!C,useFog:A.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:j,skinning:T.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:N,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:Q&&A.map.isVideoTexture===!0&&_n.getTransfer(A.map.colorSpace)===Yn,decodeVideoTextureEmissive:me&&A.emissiveMap.isVideoTexture===!0&&_n.getTransfer(A.emissiveMap.colorSpace)===Yn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===st,flipSided:A.side===tr,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ye&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&A.extensions.multiDraw===!0||V)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function b(A){let _=[];if(A.shaderID?_.push(A.shaderID):(_.push(A.customVertexShaderID),_.push(A.customFragmentShaderID)),A.defines!==void 0)for(let E in A.defines)_.push(E),_.push(A.defines[E]);return A.isRawShaderMaterial===!1&&(x(_,A),y(_,A),_.push(n.outputColorSpace)),_.push(A.customProgramCacheKey),_.join()}function x(A,_){A.push(_.precision),A.push(_.outputColorSpace),A.push(_.envMapMode),A.push(_.envMapCubeUVHeight),A.push(_.mapUv),A.push(_.alphaMapUv),A.push(_.lightMapUv),A.push(_.aoMapUv),A.push(_.bumpMapUv),A.push(_.normalMapUv),A.push(_.displacementMapUv),A.push(_.emissiveMapUv),A.push(_.metalnessMapUv),A.push(_.roughnessMapUv),A.push(_.anisotropyMapUv),A.push(_.clearcoatMapUv),A.push(_.clearcoatNormalMapUv),A.push(_.clearcoatRoughnessMapUv),A.push(_.iridescenceMapUv),A.push(_.iridescenceThicknessMapUv),A.push(_.sheenColorMapUv),A.push(_.sheenRoughnessMapUv),A.push(_.specularMapUv),A.push(_.specularColorMapUv),A.push(_.specularIntensityMapUv),A.push(_.transmissionMapUv),A.push(_.thicknessMapUv),A.push(_.combine),A.push(_.fogExp2),A.push(_.sizeAttenuation),A.push(_.morphTargetsCount),A.push(_.morphAttributeCount),A.push(_.numDirLights),A.push(_.numPointLights),A.push(_.numSpotLights),A.push(_.numSpotLightMaps),A.push(_.numHemiLights),A.push(_.numRectAreaLights),A.push(_.numDirLightShadows),A.push(_.numPointLightShadows),A.push(_.numSpotLightShadows),A.push(_.numSpotLightShadowsWithMaps),A.push(_.numLightProbes),A.push(_.shadowMapType),A.push(_.toneMapping),A.push(_.numClippingPlanes),A.push(_.numClipIntersection),A.push(_.depthPacking)}function y(A,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){let _=p[A.type],E;if(_){let k=Ar[_];E=wy.clone(k.uniforms)}else E=A.uniforms;return E}function w(A,_){let E;for(let k=0,T=h.length;k<T;k++){let C=h[k];if(C.cacheKey===_){E=C,++E.usedTimes;break}}return E===void 0&&(E=new XR(n,_,A,r),h.push(E)),E}function M(A){if(--A.usedTimes===0){let _=h.indexOf(A);h[_]=h[h.length-1],h.pop(),A.destroy()}}function S(A){c.remove(A)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:P}}function jR(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function QR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bx(){let n=[],e=0,t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(d,f,u,p,g,m){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:u,groupOrder:p,renderOrder:d.renderOrder,z:g,group:m},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=u,b.groupOrder=p,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function a(d,f,u,p,g,m){let b=s(d,f,u,p,g,m);u.transmission>0?i.push(b):u.transparent===!0?o.push(b):t.push(b)}function c(d,f,u,p,g,m){let b=s(d,f,u,p,g,m);u.transmission>0?i.unshift(b):u.transparent===!0?o.unshift(b):t.unshift(b)}function l(d,f){t.length>1&&t.sort(d||QR),i.length>1&&i.sort(f||zx),o.length>1&&o.sort(f||zx)}function h(){for(let d=e,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:c,finish:h,sort:l}}function YR(){let n=new WeakMap;function e(i,o){let r=n.get(i),s;return r===void 0?(s=new Bx,n.set(i,[s])):o>=r.length?(s=new Bx,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function ZR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new be};break;case"SpotLight":t={position:new Y,direction:new Y,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function JR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KR=0;function $R(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eL(n){let e=new ZR,t=JR(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);let o=new Y,r=new Ct,s=new Ct;function a(l){let h=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,p=0,g=0,m=0,b=0,x=0,y=0,v=0,w=0,M=0,S=0;l.sort($R);for(let A=0,_=l.length;A<_;A++){let E=l[A],k=E.color,T=E.intensity,C=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=k.r*T,d+=k.g*T,f+=k.b*T;else if(E.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(E.sh.coefficients[z],T);S++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let I=E.shadow,R=t.get(E);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.directionalShadow[u]=R,i.directionalShadowMap[u]=D,i.directionalShadowMatrix[u]=E.shadow.matrix,x++}i.directional[u]=z,u++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(k).multiplyScalar(T),z.distance=C,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[g]=z;let I=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,I.updateMatrices(E),E.castShadow&&M++),i.spotLightMatrix[g]=I.matrix,E.castShadow){let R=t.get(E);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,i.spotShadow[g]=R,i.spotShadowMap[g]=D,v++}g++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(k).multiplyScalar(T),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=z,m++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let I=E.shadow,R=t.get(E);R.shadowIntensity=I.intensity,R.shadowBias=I.bias,R.shadowNormalBias=I.normalBias,R.shadowRadius=I.radius,R.shadowMapSize=I.mapSize,R.shadowCameraNear=I.camera.near,R.shadowCameraFar=I.camera.far,i.pointShadow[p]=R,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=E.shadow.matrix,y++}i.point[p]=z,p++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(T),z.groundColor.copy(E.groundColor).multiplyScalar(T),i.hemi[b]=z,b++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==u||P.pointLength!==p||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==b||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==S)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=m,i.point.length=p,i.hemi.length=b,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,P.directionalLength=u,P.pointLength=p,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=b,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=S,i.version=KR++)}function c(l,h){let d=0,f=0,u=0,p=0,g=0,m=h.matrixWorldInverse;for(let b=0,x=l.length;b<x;b++){let y=l[b];if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),d++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),o.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(o),v.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(y.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),p++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function Nx(n){let e=new eL(n),t=[],i=[];function o(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function s(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:s}}function tL(n){let e=new WeakMap;function t(o,r=0){let s=e.get(o),a;return s===void 0?(a=new Nx(n),e.set(o,[a])):r>=s.length?(a=new Nx(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var W2=class extends Fo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ay,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},q2=class extends Fo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},nL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iL=`uniform sampler2D shadow_pass;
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
}`;function oL(n,e,t){let i=new V1,o=new Qe,r=new Qe,s=new Ln,a=new W2({depthPacking:cy}),c=new q2,l={},h=t.maxTextureSize,d={[Sc]:tr,[tr]:Sc,[st]:st},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:nL,fragmentShader:iL}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Me(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let b=this.type;this.render=function(M,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let A=n.getRenderTarget(),_=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Mc),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let T=b!==Ia&&this.type===Ia,C=b===Ia&&this.type!==Ia;for(let D=0,z=M.length;D<z;D++){let I=M[D],R=I.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;o.copy(R.mapSize);let B=R.getFrameExtents();if(o.multiply(B),r.copy(R.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(r.x=Math.floor(h/B.x),o.x=r.x*B.x,R.mapSize.x=r.x),o.y>h&&(r.y=Math.floor(h/B.y),o.y=r.y*B.y,R.mapSize.y=r.y)),R.map===null||T===!0||C===!0){let U=this.type!==Ia?{minFilter:ao,magFilter:ao}:{};R.map!==null&&R.map.dispose(),R.map=new Uo(o.x,o.y,U),R.map.texture.name=I.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();let L=R.getViewportCount();for(let U=0;U<L;U++){let N=R.getViewport(U);s.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),k.viewport(s),R.updateMatrices(I,U),i=R.getFrustum(),v(S,P,R.camera,I,this.type)}R.isPointLightShadow!==!0&&this.type===Ia&&x(R,P),R.needsUpdate=!1}b=this.type,m.needsUpdate=!1,n.setRenderTarget(A,_,E)};function x(M,S){let P=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Uo(o.x,o.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,P,f,g,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,P,u,g,null)}function y(M,S,P,A){let _=null,E=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)_=E;else if(_=P.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let k=_.uuid,T=S.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let D=C[T];D===void 0&&(D=_.clone(),C[T]=D,S.addEventListener("dispose",w)),_=D}if(_.visible=S.visible,_.wireframe=S.wireframe,A===Ia?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:d[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=P}return _}function v(M,S,P,A,_){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===Ia)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let T=e.update(M),C=M.material;if(Array.isArray(C)){let D=T.groups;for(let z=0,I=D.length;z<I;z++){let R=D[z],B=C[R.materialIndex];if(B&&B.visible){let L=y(M,B,A,_);M.onBeforeShadow(n,M,S,P,T,L,R),n.renderBufferDirect(P,null,T,L,M,R),M.onAfterShadow(n,M,S,P,T,L,R)}}}else if(C.visible){let D=y(M,C,A,_);M.onBeforeShadow(n,M,S,P,T,D,null),n.renderBufferDirect(P,null,T,D,M,null),M.onAfterShadow(n,M,S,P,T,D,null)}}let k=M.children;for(let T=0,C=k.length;T<C;T++)v(k[T],S,P,A,_)}function w(M){M.target.removeEventListener("dispose",w);for(let P in l){let A=l[P],_=M.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}var rL={[Up]:Fp,[Op]:Vp,[Hp]:Xp,[F1]:Gp,[Fp]:Up,[Vp]:Op,[Xp]:Hp,[Gp]:F1};function sL(n,e){function t(){let $=!1,we=new Ln,te=null,ue=new Ln(0,0,0,0);return{setMask:function(se){te!==se&&!$&&(n.colorMask(se,se,se,se),te=se)},setLocked:function(se){$=se},setClear:function(se,re,ye,Te,He){He===!0&&(se*=Te,re*=Te,ye*=Te),we.set(se,re,ye,Te),ue.equals(we)===!1&&(n.clearColor(se,re,ye,Te),ue.copy(we))},reset:function(){$=!1,te=null,ue.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,te=null,ue=null,se=null;return{setReversed:function(re){if(we!==re){let ye=e.get("EXT_clip_control");we?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT);let Te=se;se=null,this.setClear(Te)}we=re},getReversed:function(){return we},setTest:function(re){re?W(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(re){te!==re&&!$&&(n.depthMask(re),te=re)},setFunc:function(re){if(we&&(re=rL[re]),ue!==re){switch(re){case Up:n.depthFunc(n.NEVER);break;case Fp:n.depthFunc(n.ALWAYS);break;case Op:n.depthFunc(n.LESS);break;case F1:n.depthFunc(n.LEQUAL);break;case Hp:n.depthFunc(n.EQUAL);break;case Gp:n.depthFunc(n.GEQUAL);break;case Vp:n.depthFunc(n.GREATER);break;case Xp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=re}},setLocked:function(re){$=re},setClear:function(re){se!==re&&(we&&(re=1-re),n.clearDepth(re),se=re)},reset:function(){$=!1,te=null,ue=null,se=null,we=!1}}}function o(){let $=!1,we=null,te=null,ue=null,se=null,re=null,ye=null,Te=null,He=null;return{setTest:function(et){$||(et?W(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){we!==et&&!$&&(n.stencilMask(et),we=et)},setFunc:function(et,Mt,Be){(te!==et||ue!==Mt||se!==Be)&&(n.stencilFunc(et,Mt,Be),te=et,ue=Mt,se=Be)},setOp:function(et,Mt,Be){(re!==et||ye!==Mt||Te!==Be)&&(n.stencilOp(et,Mt,Be),re=et,ye=Mt,Te=Be)},setLocked:function(et){$=et},setClear:function(et){He!==et&&(n.clearStencil(et),He=et)},reset:function(){$=!1,we=null,te=null,ue=null,se=null,re=null,ye=null,Te=null,He=null}}}let r=new t,s=new i,a=new o,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],p=null,g=!1,m=null,b=null,x=null,y=null,v=null,w=null,M=null,S=new be(0,0,0),P=0,A=!1,_=null,E=null,k=null,T=null,C=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,I=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=I>=1):R.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=I>=2);let B=null,L={},U=n.getParameter(n.SCISSOR_BOX),N=n.getParameter(n.VIEWPORT),H=new Ln().fromArray(U),F=new Ln().fromArray(N);function G($,we,te,ue){let se=new Uint8Array(4),re=n.createTexture();n.bindTexture($,re),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<te;ye++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(we+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return re}let O={};O[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),W(n.DEPTH_TEST),s.setFunc(F1),ie(!1),fe($g),W(n.CULL_FACE),X(Mc);function W($){h[$]!==!0&&(n.enable($),h[$]=!0)}function j($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Z($,we){return d[$]!==we?(n.bindFramebuffer($,we),d[$]=we,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=we),!0):!1}function V($,we){let te=u,ue=!1;if($){te=f.get(we),te===void 0&&(te=[],f.set(we,te));let se=$.textures;if(te.length!==se.length||te[0]!==n.COLOR_ATTACHMENT0){for(let re=0,ye=se.length;re<ye;re++)te[re]=n.COLOR_ATTACHMENT0+re;te.length=se.length,ue=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ue=!0);ue&&n.drawBuffers(te)}function Q($){return p!==$?(n.useProgram($),p=$,!0):!1}let J={[Ba]:n.FUNC_ADD,[kv]:n.FUNC_SUBTRACT,[Dv]:n.FUNC_REVERSE_SUBTRACT};J[Rv]=n.MIN,J[Lv]=n.MAX;let q={[Ws]:n.ZERO,[P0]:n.ONE,[Iv]:n.SRC_COLOR,[Oa]:n.SRC_ALPHA,[Ov]:n.SRC_ALPHA_SATURATE,[Uv]:n.DST_COLOR,[Bv]:n.DST_ALPHA,[zv]:n.ONE_MINUS_SRC_COLOR,[ps]:n.ONE_MINUS_SRC_ALPHA,[Fv]:n.ONE_MINUS_DST_COLOR,[Nv]:n.ONE_MINUS_DST_ALPHA,[Hv]:n.CONSTANT_COLOR,[Gv]:n.ONE_MINUS_CONSTANT_COLOR,[Vv]:n.CONSTANT_ALPHA,[Xv]:n.ONE_MINUS_CONSTANT_ALPHA};function X($,we,te,ue,se,re,ye,Te,He,et){if($===Mc){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(W(n.BLEND),g=!0),$!==qa){if($!==m||et!==A){if((b!==Ba||v!==Ba)&&(n.blendEquation(n.FUNC_ADD),b=Ba,v=Ba),et)switch($){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qi:n.blendFunc(n.ONE,n.ONE);break;case e6:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case t6:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case e6:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case t6:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}x=null,y=null,w=null,M=null,S.set(0,0,0),P=0,m=$,A=et}return}se=se||we,re=re||te,ye=ye||ue,(we!==b||se!==v)&&(n.blendEquationSeparate(J[we],J[se]),b=we,v=se),(te!==x||ue!==y||re!==w||ye!==M)&&(n.blendFuncSeparate(q[te],q[ue],q[re],q[ye]),x=te,y=ue,w=re,M=ye),(Te.equals(S)===!1||He!==P)&&(n.blendColor(Te.r,Te.g,Te.b,He),S.copy(Te),P=He),m=$,A=!1}function ne($,we){$.side===st?j(n.CULL_FACE):W(n.CULL_FACE);let te=$.side===tr;we&&(te=!te),ie(te),$.blending===_r&&$.transparent===!1?X(Mc):X($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),s.setFunc($.depthFunc),s.setTest($.depthTest),s.setMask($.depthWrite),r.setMask($.colorWrite);let ue=$.stencilWrite;a.setTest(ue),ue&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),me($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie($){_!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),_=$)}function fe($){$!==Cv?(W(n.CULL_FACE),$!==E&&($===$g?n.cullFace(n.BACK):$===Pv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),E=$}function le($){$!==k&&(z&&n.lineWidth($),k=$)}function me($,we,te){$?(W(n.POLYGON_OFFSET_FILL),(T!==we||C!==te)&&(n.polygonOffset(we,te),T=we,C=te)):j(n.POLYGON_OFFSET_FILL)}function xe($){$?W(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ee($){$===void 0&&($=n.TEXTURE0+D-1),B!==$&&(n.activeTexture($),B=$)}function K($,we,te){te===void 0&&(B===null?te=n.TEXTURE0+D-1:te=B);let ue=L[te];ue===void 0&&(ue={type:void 0,texture:void 0},L[te]=ue),(ue.type!==$||ue.texture!==we)&&(B!==te&&(n.activeTexture(te),B=te),n.bindTexture($,we||O[$]),ue.type=$,ue.texture=we)}function pe(){let $=L[B];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ie(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function je(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Je(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function De(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Le($){H.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),H.copy($))}function Xe($){F.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),F.copy($))}function ce($,we){let te=l.get(we);te===void 0&&(te=new WeakMap,l.set(we,te));let ue=te.get($);ue===void 0&&(ue=n.getUniformBlockIndex(we,$.name),te.set($,ue))}function ae($,we){let ue=l.get(we).get($);c.get(we)!==ue&&(n.uniformBlockBinding(we,ue,$.__bindingPointIndex),c.set(we,ue))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},B=null,L={},d={},f=new WeakMap,u=[],p=null,g=!1,m=null,b=null,x=null,y=null,v=null,w=null,M=null,S=new be(0,0,0),P=0,A=!1,_=null,E=null,k=null,T=null,C=null,H.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:W,disable:j,bindFramebuffer:Z,drawBuffers:V,useProgram:Q,setBlending:X,setMaterial:ne,setFlipSided:ie,setCullFace:fe,setLineWidth:le,setPolygonOffset:me,setScissorTest:xe,activeTexture:ee,bindTexture:K,unbindTexture:pe,compressedTexImage2D:de,compressedTexImage3D:_e,texImage2D:ct,texImage3D:De,updateUBOMapping:ce,uniformBlockBinding:ae,texStorage2D:at,texStorage3D:Je,texSubImage2D:Ie,texSubImage3D:tt,compressedTexSubImage2D:je,compressedTexSubImage3D:nt,scissor:Le,viewport:Xe,reset:ge}}function aL(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2):(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0),n}function cL(n,e){let t=n.image&&n.image.width?n.image.width/n.image.height:1;return t>e?(n.repeat.x=e/t,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0):(n.repeat.x=1,n.repeat.y=t/e,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2),n}function lL(n){return n.repeat.x=1,n.repeat.y=1,n.offset.x=0,n.offset.y=0,n}function v6(n,e,t,i){let o=fL(i);switch(t){case _8:return n*e;case E8:return n*e;case C8:return n*e*2;case u5:return n*e/o.components*o.byteLength;case ud:return n*e/o.components*o.byteLength;case P8:return n*e*2/o.components*o.byteLength;case d5:return n*e*2/o.components*o.byteLength;case S8:return n*e*3/o.components*o.byteLength;case Tr:return n*e*4/o.components*o.byteLength;case h5:return n*e*4/o.components*o.byteLength;case _2:case S2:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case E2:case C2:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qp:case Qp:return Math.max(n,16)*Math.max(e,8)/4;case Wp:case jp:return Math.max(n,8)*Math.max(e,8)/2;case Yp:case Zp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $p:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case e3:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case t3:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case n3:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case i3:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case o3:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case r3:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case s3:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case a3:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case c3:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case l3:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case f3:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case u3:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case P2:case d3:case h3:return Math.ceil(n/4)*Math.ceil(e/4)*16;case k8:case p3:return Math.ceil(n/4)*Math.ceil(e/4)*8;case m3:case g3:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fL(n){switch(n){case Ha:case A8:return{byteLength:1,components:1};case v0:case M8:case D0:return{byteLength:2,components:1};case l5:case f5:return{byteLength:2,components:4};case ms:case c5:case jr:return{byteLength:4,components:1};case T8:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var uL={contain:aL,cover:cL,fill:lL,getByteLength:v6};function dL(n,e,t,i,o,r,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(ee,K){return u?new OffscreenCanvas(ee,K):H2("canvas")}function g(ee,K,pe){let de=1,_e=xe(ee);if((_e.width>pe||_e.height>pe)&&(de=pe/Math.max(_e.width,_e.height)),de<1)if(typeof HTMLImageElement<"u"&&ee instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ee instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ee instanceof ImageBitmap||typeof VideoFrame<"u"&&ee instanceof VideoFrame){let Ie=Math.floor(de*_e.width),tt=Math.floor(de*_e.height);d===void 0&&(d=p(Ie,tt));let je=K?p(Ie,tt):d;return je.width=Ie,je.height=tt,je.getContext("2d").drawImage(ee,0,0,Ie,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ie+"x"+tt+")."),je}else return"data"in ee&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),ee;return ee}function m(ee){return ee.generateMipmaps}function b(ee){n.generateMipmap(ee)}function x(ee){return ee.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:ee.isWebGL3DRenderTarget?n.TEXTURE_3D:ee.isWebGLArrayRenderTarget||ee.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(ee,K,pe,de,_e=!1){if(ee!==null){if(n[ee]!==void 0)return n[ee];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+ee×m{÷NÊ×¬¢h­µçZœÜ\
Z
KQJ‘JJNÐÛŠKILÏÝN‘JKJKÚÊ™
ÊJ‹ŽKJÑJ‹ŽKÊÝ
ÊJ‹ŽWKÌ‹ŒMJšÊ™
ÊKJÌ‹ŒMJ‘K‹ŒMJšÊÝ
ÊWKŒLÊ_Y›ÜŠ]HÙ–ËLKWJ[Kœ\
˜˜[‹J‹KŒKŽMKŒNKŒ‹ŒM
KKœ\
˜˜[‹ˆÙ™™ˆ‹J‹
ËŒ‹KŒÍKKŒËŒ‹ŒËŒ
NÙË\Ù\‘]KšÜL_Y[ÙHYŠ˜™[
^ÑÝ
KÖÌKŒKKÌŒMKKÌËKÌKŒ‹KÌKKWKÌKŒKK‹KŒKËŒ—K
KÊOOOOÝN™
ÊÊO‹ŒÙŽ‘J‹ˆÙ™™™™™ˆ‹
KM
KKœ\
œ›Ý[™‹KK‹JNÙ›ÜŠ]OLÐOMÐJÊÊ[Kœ\
˜˜[‹ILÜKKŒÌŠÝ
JšÛËÌM
KKŒÌŠ™
JšÛËÌM
KŒLËŒM‹ŒLÊNÙ›ÜŠ]OLÐOÎÐJÊÊSJÝ
J‹ŽJJ‹Ž
J‹ŽJJ‹ŽÏO‘Ý
ËÖÌŒKKËŒM‹KËŒWKËKŒMLKKKËŒKL‹ŒWWKÐILËŒMŽ‹ŒILËŒM‹ŒËŒËŒMWKILÙŽKJJNÙË\Ù\‘]K™›OY™›_Y[ÙHYŠ›Ü˜Š^Û]O[™]ÈYJ™]ÈÛŠŒ‹JK™]È
ØÛÛÜŽ™ŸJJNÙË˜Y
JNÛ]Ï[™]ÈYJ™]ÈÛŠKŒKJKJKŒÍJJNÙË˜Y
ÊKË\Ù\‘]K™›OY™›_Y[ÙHYŠ™š[Š^ÛKšJÌ—KÌKLWKÌL—KŠKKšJËKÌKLWKÌL—KJKKœ\
œ›Ý[™‹‹LKKËK‹JKKšJÌM—KÌ‹MË—KÌM×KJNÙ›ÜŠ]HÙ–ËLKWJ[Kœ\
˜˜[‹˜ÖÌ—KJŒKKKËËŒ‹Œ‹ŒŠ_Y[ÙHYŠš[\
^Û]OY˜šYÏÌŽŒKÏJKÊOO™
ÊOKOÞ™
ÊO‹ÌÞN‘ILÙŽNÙ›ÜŠ]OLÑOš[\ÑJÊÊSJQJÊKÏOžÛ]JKÍKKŒŠ‘JJKÏV×KV×NÙ›ÜŠ]LÞNÞŠÊÊ^Û]O^‹Î
“œŽÐËœ\Ú
Ì
L‹ŒŠÍŠÝ
JJŠKKŒÊ‘JJJK
JJŒËŒJWJKœ\Ú
Õ
ŒKŒWJ_QÝ
ËËËJNÙ›ÜŠ]LNÞÞŠÊÊ^Û]O^‹Î
“œ‹JL‹ŒŠÍŠÝ
JJŠKKŒÊ‘JJJKY
JJŒËŒJKU
‹ŽNÚËšJÌŠÓ
Ý
JKŠÓ
™
JJËJWKÌŠÓ
Ý
JKŠÓ
™
JKKJWKÌŠÊ
ÌKJJJÝ
JKŠÊ
ÌKŒŠJJ™
JKKJWK‰LÜ‘JKJJ_Y˜šYÉ‰‘OOOLI‰ŠË˜˜\ŠˆÍ˜LÍ‹Ë‹ËŒ‹KÌ‹‹L‹LKWK
KË˜˜\ŠˆÍ˜LÍ‹ËKKŒ‹LK—KÍ‹Œ‹K—KŒŒŠKËšJËKLKWKÍŒ‹ŒKK×KÌ‹‹K—KˆØÙ˜ÍNŠJ_JNÓJŠKOOžÛ]ÏV×KV×NÙ›ÜŠ]ÏLÐÏNÐÊÊÊ^Û]PËÎÚËœ\Ú
Ì
LÊÌLKŒŠ‘
JK
LË
ÌË
Ý

Œ‹ŠJËŠ‘
JJ‹ŽWJKœ\Ú
ÊKŽMKKÊ‘
JK
KŽMKKÊ‘
JWJ_QÝ
KËËL
NÙ›ÜŠ]ÏLNÐÏÐÊÊÊ^Û]PËÎJLÊÌLKŒŠ‘
JKOJLË
ÌË
Ý

Œ‹ŠJËŠ‘
JJ‹ŽKJKŽKÊ‘
JNÑKšJÌ‹KÊKJËŒ—KÌŠËÊKJËŒ—KÌŠËÊKKLKÊWKÉLÜ‘JKJJ_QÝ
KÖÌŒJKLK
WKÌŽJKKŒŠWKÌJKKŠWKÌJKË
WKÌŒJKŽJWWKÖÌKŒJKJWKÌŠKKJWKÌKÍJKKŒJWKÌKŒMJKÊWKËMJKŒÍJWWK
Ë
OO™

O‹OÝN™‹L
KÝ
KÖÌËÊKKŠWKÌ‹ÊKKŠWKÌ‹ŒÍJKËŒŠWKÌ‹
K
WWKÖÌK
KÊWKÌKŒÍJKŠWKËŽMJKŒÌŠWKËŒÍJKŒN
WWK
Ë
OO™

O‹ŒÈˆÎŒ˜ÌØHŽžJNÙ›ÜŠ]ÈÙ–ËLKWJ^ÚYŠÊKËKJKKJKKJK
JK˜šYÊY›ÜŠ]Þ‹K—[Ù–ÖÌK‹KŒKKÌKŒKKŒ‹‹—WJQKœ\
˜˜[‹ÊžŠKJKŠKŒŠKŒ
KŒ
JNÙ›ÜŠ]LÞŽÞŠÊÊ^Û]OJKÊËLŠžŠJKPÊŠKŒÍKKŒMÊžŠJNÐÛŠK‹Ô‹ŒMJKWKÔŠ‹ŽM‹
OOMÍ‹ŽËJJKJËŒJWKŒMÊJKÛŠK‹ÔŠ‹Ž‹JKKKŒŠWKÔŠ‹Ž‹ËŒÊKKKŒMJWKŒLÊJ_[]VÐÊŒKŒJKL
KKŒÊWNÙ›ÜŠ]Þ‹K‹—[Ù–ÖÌK‹LKŒ‹LKŒKŒÍ—KÌKŽKL‹LKŒWJ^Û]VÐÊžŠKJKŠWNÑK˜˜\Š˜šYÏÝŽœŠJKSPÛŠK˜šYÏÝŽœÐÊŒKÊKLËŠKLJWKŒ
JNÙ›ÜŠ]LÞÞŠÊÊQKšJÐÊŒKŒÊK
KŒ‹KMJžŠJKKŒÊWKÐÊŒKŒŠK
‹KMJžŠJKKJWKÐÊŠËŽKKŒÍJžŠJK
LŒ‹LKŒMJžŠJKLKÊWK‰LÜ‘J‹ŒÍJJNÙ˜šYßÝ
KÖÐÊ‹JKŒŠKÊWKÐÊŒKÊKË
KK
WKÐÊŒ‹ŒÊKKŽ
KJWWKËŒLŠKŒ
KŒ—KJ_Y˜šYÉ‰ŠK˜˜\ŠKÌLŒJK
WKÌLŠKËŒŠWKŒLJJKK˜˜\ŠKÌLŠKËŒŠWKÌLJKK
WKŒJJKKœ\
˜˜[‹ˆÙ™™NXN‹LÊKKŠKJKMJKJJJ_J_Y[ÙHYŠ˜\›\Ê^Ù›ÜŠ]OLÐO˜\›\ÎÐJÊÊSJÝ
JšÛËÙ˜\›\ÊJŽ
JšÛËÙ˜\›\ÊJŽÏOžÛ]OV×KÏV×KPJšÛËÙ˜\›\ËÏK]Ý

KKY

NÙ›ÜŠ]LÞLLNÞŠÊÊ^Û]O^‹ÌLKRO‹ÊKKŠJŒ‹NŒÑKœ\Ú
ÌKŠÝ
Š‹MJÐJJÐÊ”Š”ŠŒËŒ‹LÊÌMËJ’KTŠ”Š”ŠŒËŽMŠ™
Š‹MJÐJJÑ
”Š”ŠŒËŒ—JKËœ\Ú
KŒÍJŠKRJJŠ‹Ž
ËŒJ_QÝ
ËKË
‹JOOž‰LÏOOLÝN™‹
NÙ›ÜŠ]LNÞLÞŠÊÊY›ÜŠ]HÙ–ËLKWJ^Û]QVÞ—KZÖÞ—N×Ëœ\
˜Þ[[™\ˆ‹–ÌJÐÊŠ‹ŽJÑ
’JŠ‹‹–ÌWK–Ì—JÑ
Š‹ŽKPÊ’JŠ‹‹Š‹ŒÌ‹Š‹ŒÌ‹Š‹ŒÌŠ__JNÑÝ
KÖÌMKÌLKKÌ‹Œ‹K—KÌKŒ‹LKŽKÌËLËŒ—WKÍKŒ‹KŒ‹ŒË‹‹K
KÊOO™
ÊJÐJO‹ÝN™‹LŠNÙ›ÜŠ]HÙ–ËLKWJTÊKK‹ŒË‹Ë‹KŒJKK˜˜\ŠKÐJ‹Œ‹KŽWKÐJŒKŒËŒ‹×KŒŠNÐÛŠKˆÌ˜ŒŒŽ‹ÌŽKŒ—KÌKËK×KÍJ_Y[ÙHYŠÚ[J^ÑÝ
KÖÌ‹LL×KÌNKWKÌŒKMKÌ—KÌŒKËWKÌKŒ‹LKWKÌKKLËŒ—WKÖË‹—KÌ‹KŽKÍËŒ×KÍKŒKËŽKÍËËWKÌËŒK‹KÌKŽWWK
KÊOO™
ÊOKŒOÝÝ
ÊŒŒŠOŒÝN‘JK‹ŒJN™‹N
KJLL‹OOžÙ›ÜŠ]ÈÙ–ËLKWJPKšJÌ—K×Ê‹KMWKÌL‹ŽKŠKKšJÌ—K×ÊŒË‹KLKK×Ê‹KMWKJ‹KŒMJJ_JNÙ›ÜŠ]HÙ–ËLKWJ[Kœ\
˜˜[‹ˆÙNYYŒˆ‹JŒÍKŒË‹‹ŠKKœ\
˜˜[‹ˆÌLLH‹JMKŒËKŒËŒÌ‹ŒÌŠKKšJÐJŒ‹LKWKÐJŽKKLËWKÐJŒKLK‹KKŠKÝ
KÖÐJK‹WKÐJŒËŒËKŽKLKKÌLKŒKLËŒWWKËŒL‹ŒMŒL—KJ‹ˆÌLŒÈ‹
KJNÙ›ÜŠ]OLÐOLÎÐJÊÊ[Kœ\
˜ÛÛ™H‹ˆÙNYM™H‹ËŒŠÝ
JŒ‹ŒJKËŒJËJ™
JŒKÊK‹KPJ‹ŽKŒÍKŒÍJNÛKšJÌËŒ‹LËKÌ‹‹M‹—KÌKM‹Œ—KJ_Y[ÙHYŠ›X]Ê^Ù›ÜŠ]ÏL×ÏN×ÊÊÊ^Û]OL‹WÊKÏ[™]ÈYJ™]ÈJKL‹‹KKÛÊ‹ŽŠKJÉLÜˆˆÍ™™™XH‹ŒÍJJNÚËœ›Ý][Û‹žKSœ‹Ì‹ËœÜÚ][Û‹žOKKKŒJ—ËË˜Y
ÊK‹œ\Ú
Ê_[]O[™]ÈYJ™]È›ŠÌ
K™]È
ØÛÛÜŽ_JJNÐKœ›Ý][Û‹žKSœ‹Ì‹KœÜÚ][Û‹žOKŒÍKË˜Y
JKË\Ù\‘]KœÜ[L_ZYŠOOH™\ÝÝ[™Š^Ù›ÜŠ]HÙ–ËLKWJY›ÜŠ]ÏL×ÏN×ÊÊÊ^Û]OKKŽ
ËŒÍ
—ÎÛK˜˜\ŠˆÙXYXNH‹ÐJ‹‹KWKÐJ‹ÌË‹ŒNKKŒKŒÊ_[Kœ\
œ›Ý[™‹ˆÙNXÎNLˆ‹‹ŽKKŒMŽKËJ_Y[ÙHYŠOOH˜ÛY™˜Ü›ÝÈŠ[Kœ\
œ›Ý[™‹ˆÙNYMÙ‹Œ‹ŽK‹ŒÎ
KKœ\
˜˜[‹ˆÙMØ™ŒH‹KŒŒËKŒËŒMŒL‹ŒM
NÙ[ÙHYŠOOHœÜÜ™XØ\ŠY›ÜŠ]OLÐOLÎÐJÊÊ^Û]ÏPJšÛËÌLÎÛKœ\
˜˜[‹ˆÙY˜N‹ŽJÝ
ÊKKÍJËŒ
ŠILÊKŽJ™
ÊKŒM‹ŒL‹ŒMŠ_ZYŠKœ›[™Ý
^Û]O[K™š[š\Ú
JNÙË˜Y
JKË\Ù\‘]K˜›ÙOP_Y[˜Ý[Ûˆ
KÊ^Ù›ÜŠ]HÙˆË˜Ú[™[ŠJK›X]\šX[OOZ_K›X]\šX[OO[ßK›X]\šX[OO\ŠI‰ŠK›X]\šX[POÛÎšJNÚYŠI‰Š
™ÛÛ[_™ÚÜÝ
I‰Š–ÌK›X]\šX[\‹ÏOOHœÛ[H‰‰Š–Ì—K›X]\šX[\ŠJK˜Û]ÜÊJY›ÜŠ]HÙˆ‹œÛXÙJLŠJQK›X]\šX[\Ÿ\™]\›žÙÜ›Ý\™Ë[Ýš[™Î˜‹Î™Ø\›Ž”__NÝ˜\ˆOVÈˆÎMÍ‹ˆÎMMŒLØˆ‹ˆØL˜Í‹ˆÍÍM™H‹ˆØXÍÎÈ‹ˆÎMŒÍ—NÙ[˜Ý[ÛˆÕ
‹J^Û]YK˜Ù[OYK›X\ÏZVÌK›[™ÝZK›[™ÝÏJËLJJÌ‹O]
‹JËŒMKÏJËLKJJKŒMK]
‹JËŒMKJ‹LKJJKŒMK[™]È™KV×KOV×KV×KÏ[™]È‹O[™]È‹JË‹K‹‹
OO•œ\
˜›Þ‹Ë‹K‹‹
KJË‹JOO•˜˜\ŠË‹JKO[™]È
Ý[šY›Ü›\ÎžØÛØÚÎžÝ˜[YNŒ_K˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›[™[™ÎœZK™\^ÚY\Žˆ˜\žZ[™È™XÌˆNÈ˜\žZ[™È›Ø]\ÙNÈ›ÚYXZ[Š
^ÜO]]ŠŒ‹‹LKŽÜ\ÙO[[Ù[X]š^Ì×KžŠ‹ŒÍÎÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßH‹œ˜YÛY[ÚY\Žˆ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]\ÙNÝ[šY›Ü›H›Ø]ÛØÚÎÝ›ÚYXZ[Š
^Ý™XÌˆ\JÝ™XÌŠŒMÊœÚ[ŠÛØÚÊŒKŠÜ\ÙJKŒLŠ˜ÛÜÊÛØÚÊŒKŒŠÜ\ÙJJNÙ›Ø]YÝ

NÙ›Ø]ÛÙJK‹\Û[ÛÝÝ\
ŒŒ‹K‹ŠJJŠŽ
ËŒŠœÚ[ŠÛØÚÊŒKŒÊÜ\ÙJJNÙ›Ø][™\ÏKŽ
ËŒÌŠœÚ[ŠžJŒLËŠØÛØÚÊŒ‹ŒÊÜ\ÙJNÙÛÑœ˜YÐÛÛÜ]™XÍ
ŒÌËËŽMÛÙ
›[™\Ê‹ÊNßHŸJK[™]È
Ý[šY›Ü›\ÎžØÛØÚÎžÝ˜[YNŒ_KÚYNœÝ™\^ÚY\Žˆ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]\ÙNÝ›ÚYXZ[Š
^ÜO]]ŠŒ‹‹LKŽÜ\ÙO[[Ù[X]š^Ì×KžŠ‹ŒNNÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßH‹œ˜YÛY[ÚY\Žˆ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]\ÙNÝ[šY›Ü›H›Ø]ÛØÚÎÝ›ÚYXZ[Š
^Ù›Ø]O\KžJËŒL
œÚ[ŠKž
KŠØÛØÚÊŒKJÜ\ÙJNÝ™XÌÈZ\]™XÌÊŒÍËÌŽJNÝ™XÌÈÙXO]™XÌÊŒËŒÌ
NÙ›Ø]O\Û[ÛÝÝ\
KŒŒ‹JNÙ›Ø]š\OKŒÍJœÚ[ŠKž
ŒMKŠÜKžJŒLKŠØÛØÚÊŒ‹ŠÜ\ÙJNÙÛÑœ˜YÐÛÛÜ]™XÍ
Z^
ÙXJÜš\KZ\‹JKKŠNßHŸJKÏ[™]È[ŠØÛÛÜŽˆˆØÎMˆ‹Y][™\ÜÎ‹L‹›ÝYÚ™\ÜÎ‹ŸJKO[™]È[ŠØÛÛÜŽˆˆÌÙLÌˆ‹›ÝYÚ™\ÜÎ‹ŽJKÏ[™]ÈÙ]
ÞK‹ËWJNÙ[˜Ý[Ûˆ
ËŠ^Û]OKUUŒËSX]”KÌŽ“X]”KÌ‹MŒËPÊÒJ‹ŒKO[™]ÈYJ™]ÈŠŽ‹ŒL‹ÌŠKÊNÕKœ›Ý][Û‹žOT‹KœÜÚ][Û‹œÙ]
‹
K‹˜Y
JNÛ][™]ÈYJ™]ÈŠŽŒK‹
KJNÓ‹œ›Ý][Û‹žOT‹‹œÜÚ][Û‹œÙ]

ÒJ‹ŒMK‹
K‹˜Y
ŠNÛ][™]ÈYJ™]È›ŠËÌŠKŠNÒœ›Ý][Û‹žOT‹œÜÚ][Û‹œÙ]

ÒJ‹ŒK‹
K‹˜Y

NÛ][™]ÈYJ™]ÈÛŠ‹ÊKJNÑ‹œ›Ý][Û‹žKSX]”KÌ‹‹œÜÚ][Û‹œÙ]
ÊÒJŒ‹ËŒMK
ËŒJK‹œ™[™\“Ü™\LË˜Y
ŠKœ\Ú
ÜÛÛ‘‹ÚYN•\ÙN‘
‹ŒŽK‘‹œÜÚ][Û‹žŽ‘‹œÜÚ][Û‹žŸJ_Y›ÜŠ]Ù–ËLKWJ^Û]ÏUØN˜Ë[™]È™K[™]ÈŽÙ›ÜŠ]OLNÒO‹LNÒJÊÊ^Û]RJÙ›ÜŠ]LÐÐŠÊÊXŠ‹VÊJÐŠIUK›[™ÝKËKŒ
ÐŠ‹ŽJËŒÍK‹ŒÍËKŒJNÚYŠŠ‹ˆÍÌL‹ÊÕ
‹ŒL‹MK‹KKŒK
KŠ‹ˆÎXÍ‹ÊÕ
‹ŒK‹Œ‹‹ŽŒË
KŠ‹ˆÍY™H‹ÊÕ
‹‹KŒÌ‹‹ŽËŒK
KILOOL
Y›ÜŠ]Ð‹[Ù–ÖÖÐËYLJ
J‹Œ‹ŒÍK—KÐËYLJ
J‹Œ‹ËË—WKÖÐËYLJ
J‹Œ‹ËË—KÐËYLJ
J‹Œ‹KŒË—WKÖÐËYLJ
J‹Œ‹KŒË—KÐÊÙLJ
JŒKK‹Ë—WKÖÐÊÙLJ
JŒKK‹Ë—KÐÊÙLJ
JŒ‹Ž‹ŽK—WWJ^
‹ˆÍLLÍŒˆ‹‹ŒÊNÒILOOLI‰’HOOLI‰”
Ë‹
_Q˜Y
‹™š[š\Ú

JK‹œ\Ú
ÜÚYN•\ÜÙ[X›N‘JK˜Y

_Y›ÜŠ]Ù–ÌË‹‹LWJ^Û]ÏUOOLÛ•OO\‹LOÚ•
[™]È™K[™]È‹OUOOLOO\‹LNÙ›ÜŠ]LNÔËLNÔŠÊÊ^ÚYŠRI‰šVÕVÔ—HOOHˆÈŠXÛÛ[YNÛ]TŠÙ›ÜŠ]LÓÓ
ÊÊXŠ‹VÊŠÓ
Õ
IUK›[™ÝK‹KŒ
Ó
‹ŽJËŒÍKËKŒËŒÌÊNØŠ‹ˆÍNÎŒˆ‹‹‹Œ‹ËŒÎMÊ_ZYŠRJ^Ù›ÜŠ]ˆÙ–ÜË]Ì‹KŒNÊÝÌŠËŒNJXŠ‹ˆÍŒÌŒˆ‹‹ËËË‹‹ŒËŒÊNØŠ‹ˆÍŒÌŒˆ‹Ë‹KË
ËK‹Ê_Q˜Y
‹™š[š\Ú

JK˜Y

KKœ\Ú
ÞŽË\ÜÙ[X›N‘J_Y›ÜŠ]Ù–ÌKË‹WJXŠKˆÍNLØŒŽH‹Ë‹ŽK
ËXJËŒŽŒÌ‹ÊNÛ]O[K™š[š\Ú

NÙ˜Y
JNÙ›ÜŠ]LNÕ‹LNÕ
ÊÊY›ÜŠ]ÏLÐÏÎÐÊÊÊXŠËVÊÊÕ
IUK›[™ÝKJÊÊËJJŠËXJKÍËËŒL‹

ËXJKÍËKŒKŒŒ‹KŒJNÛ]ÏYË™š[š\Ú

N×Ëš\ÚX›OHLK˜Y
ÊNÙ[˜Ý[ÛˆJË
^Û]UžÏÌN‹LNÙ›ÜŠ]ÜÚYN’K\ÜÙ[X›N”Ÿ[ÙˆŠT‹š\ÚX›OPßOOO^ŽÙ›ÜŠ]ÞŽ’K\ÜÙ[X›N”Ÿ[ÙˆJT‹š\ÚX›OPßX]˜XœÊKUžŠOŽI‰Šž™K™^]žŠÝ
ŒËOÒOžŽ’O•žŠN×Ëš\ÚX›OHHPËKš\ÚX›OHLK[šY›Ü›\Ë˜ÛØÚË˜[YOQ‹[šY›Ü›\Ë˜ÛØÚË˜[YOQÙ›ÜŠ]ÜÛÛ’K\ÙN”‹‹Ž“[Ùˆ
RKœÜÚ][Û‹žPŠËŒŒÊ“X]œÚ[Š
ŒKLŠÔŠKKœÜÚ][Û‹žS
ËŒÌŠ“X]˜ÛÜÊ
ŒKŒŠÔŠ_Y[˜Ý[ÛˆÊ
^Ù›ÜŠ]ÙˆÊU™\ÜÜÙJ
_\™]\›žÙÜ›Ý\™šY]Î‘K\ÜÜÙNšËÚY\Î™‹[ÚXYÎKYÚÎœÙZ[[™Î—Ë™X[\Î__]˜\ˆLO[O‹[ŽÝ˜\žÜÚ[ŽKÛÜÎ›ÛKNžŽKZ[Ž™ÕKX^UOSX]ÝOMUYÛØ˜[\Ë›X]ÚYYXOËŠŠ™Y™\œË\™YXÙY[[Ý[ÛŽˆ™YXÙJHŠKYJ‹OLJOO›™]È
ØÛÛÜŽ›‹ÜXÚ]N™K˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›ÙÎˆL_JNÙ[˜Ý[ÛˆÙŠ‹KJ^Û]Ï[™]È›Ø]Ì\œ˜^JJŽJK[™]È™KÏ[™]È™JËÊKœÙ]\ØYÙJÝ
NÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹ÊNÛ]O[™]ÈYJ‹
NÜ™]\›ˆK™œ\Ý[PÝ[YHLKKœ™[™\“Ü™\ZK‹˜Y
JKÙ]N›ËÜÚ][ÛœÎœËN_Y[˜Ý[ÛˆÝJ‹KKËŠ^Û‹œÙ]
JK‹œÙ]
KJÌÊK‹œÙ]
ËJÍŠK‹œÙ]
JÎJK‹œÙ]
ËJÌLŠK‹œÙ]
‹JÌMJ_Y[˜Ý[Ûˆ•JŠ^Û]OPÙŠ‹L‹YŠˆÌMÌ™ŒÙˆ‹ŽŠK
KPÙŠ‹L‹YŠˆØÍÙ˜™™ˆŠKJNÙ[˜Ý[ÛˆJË‹ËJ^Û]Ï\‹œÜ[ŠŠKKŒÍŠœ‹œ\ÙJK\‹œÜ[Š‹KKMŠØKLÙ›ÜŠ]ˆÙ–ËLKWJ^Û]OYŠ˜Ë]KYŠœ‹œÜ[Š‹ÏKM‹O[
Œ‹ŽÔÝJË™]KÝK\ËËKÝJÜËËKÝJÜËKKÝK\ËKJK
ÏLNÙ›ÜŠ]ˆÙ–ÙËWJTÝJË™]KÝK‹\ËKÜ‹\ËKÜŠÜËKÝKŠÜËJK
ÏLN[ËœÜÚ][ÛœË›™YYÕ\]OHL\™]\›ˆÏOžÛ]SX]›X^
ŒLËËœÜ[Š‹ŒLJNÚJKËŠŒKK
KJË‹ŒM
__Y[˜Ý[ÛˆJŠ^Û]OPÙŠ‹MŒYŠˆÌ˜ÌYŠKÊKÏPÙŠ‹MŒYŠˆÙ™™LØXÈŠK
NÜ™]\›Š‹ÊOOžÛ]OJ
OOœÊ‹ž
Û‹žŠÚ
K\‹žKÏYÕJKŒJÜ‹œ\ÙJŒ‹ŽJNÚK›K›ÜXÚ]OKŽM
ŠK\‹œ\ÙJŠŒÊKË›K›ÜXÚ]OKŽJŠK\‹œ\ÙJJŠŒKNÙ›ÜŠ]LÛNÛ
ÊÊ^Û]LLÙ›ÜŠ]LÙÙŠÊÊ^Û]O[
žŽJŒ‹ÍJÝJ
ŒJÙŠËÊJ‹ŒMËJŠÌJJœ‹œ˜Y]\Ê˜Ê‹ŒNÏ[ÛJJJœO]JJJœKŒKŒÊ™‹]JJJ˜‹OK[ÛJJJ˜ŽÙ›ÜŠ]LÝÝŠÊÊ^Û]Ï]‹ÍOJŠÌJKÍÏJ


ÙŠJ
ÝŠJŒNZ
ÊËZ
JËOY
ÊKY
JËÏZ
ÊËZ
J“KOY
ÊKY
J“KÏXJJKXJËJNÚYŠX]˜XœÊËU
OŒKJ^ÚK™]K™š[
ËÊÌN
KË™]K™š[
ËÊÌN
NØÛÛ[Y_[]ÏVÔ^J^K^JJËŒL‹K^WKVÔ
ÞJ
ÞJÞJJËŒL‹JÞWKV×ÊÞJÊÞJÞJJËŒL‹JÞWKOV×Ë^JË^K^JJËŒL‹K^WNÚYŠX]˜XœÊÖÌWKQÌWJOŒKŒM_X]˜XœÊ–ÌWKRVÌWJOŒKŒMJ^ÚK™]K™š[
ËÊÌN
KË™]K™š[
ËÊÌN
NØÛÛ[Y_TÝJK™]KËË‹JKÝJË™]KËÔ
Þ
‹J
Þ
‹JÞJ‹
JËŒLÎKJÞJ‹KÑÌKÌWJËŒNKÌ—WKÞ–ÌK–ÌWJËŒNK–Ì—WK×ÊÞ
‹JÊÞ
‹JÞJ‹
JËŒLÎKJÞJ‹J_ZYË[__ZKœÜÚ][ÛœË›™YYÕ\]O[ËœÜÚ][ÛœË›™YYÕ\]OHL_Y[˜Ý[Ûˆ•J‹J^Û]PÙŠ‹ÝJŒ‹YŠOÈˆØØYNLHŽˆˆÙØÍXMŠKÊKOPÙŠ‹ÝJŒ‹YŠˆÙ™™˜ØˆŠK
KÏYOÛ[ÙŠ‹ÝKYŠˆØLXÍÈŠKŠNÜ™]\›Š‹ÊOOžÛ]O\‹œ\ÙKÏYOËLŽ“X]œÝÊKXKKŠKJŠOOœÊ‹ž
Ù‹žŠÙŠK\‹žKYOÜ‹œ˜Y]\ÊŠKK
˜JNŒŠÜ‹œ˜Y]\ÊŠKJKXJJŠŒŠNÝ›K›ÜXÚ]OKŽ
˜ËK›K›ÜXÚ]OKŽ
˜ËÉ‰ŠË›K›ÜXÚ]O\‹™›ÛÜOOH›[™‰‰ˆSUË›X]Ú\ÏËLŠ˜ÎŒ
NÙ›ÜŠ]LÙÝNÙ
ÊÊ^Û]Y×ÝJžŽJŒ‹OJ
ÌJK×ÝJžŽJŒ‹YOÙ	N™	LLOON_	LLOOLLÏ]JŠKO[ÛJŠK]JJK[ÛJJKOSUË›X]Ú\ÏÌJ
Œ‹ŒJØJ
J‹ŒÍKZ
ÞKÏYOËŒ‹MŠØJŒKŒŽOYÊ‹Ï[J‹XŠ‹O^
‹Ï[
KÊJÊOÌKŒN‹ŒMŠKO[
JJÊOÌKŒN‹ŒMŠKÏ\ËŒN™OËM‹MJËŒŠŠKXJJÐU
J
Œ‹ŽJJJ‹ËY
ŒNÚYŠÝJ™]KÓKË×KÔKWKÔXŠËJÚËK^
×KÓKYÊËÊÚËË[J×JKÝJK™]KÓKÊËŒ×KÔJËŒWKÔXŠÊ‹ŒŽJÚÊ‹ŒËK^
Ê‹ŒŽKÓKYÊÊ‹ŒŽÊÚÊ‹ŒËË[JÊ‹ŒŽJKÊ^Û]ÏSKYÊ‹Ž‹TË[J‹Ž‹[
Ë
KO\ŠÜ‹žOŒMOÌ‹MŠÐU
J
ŒËŒLŽJJJ‹LŽÛË™]KœÙ]
ÐË^
‹ŒL‹‹
ØŠ‹ŒL‹ÊÞ
‹ŒL‹‹XŠ‹ŒL‹ÊÙÊ‹ŽKŠÒK
ÛJ‹ŽWK
ŽJ__]œÜÚ][ÛœË›™YYÕ\]OZKœÜÚ][ÛœË›™YYÕ\]OHLÉ‰ŠËœÜÚ][ÛœË›™YYÕ\]OHL
__Y[˜Ý[Ûˆ
Š^Û]O[™]È™K[OOHšÙY[[\Ý[ˆØ•JJN›OOHšÙY[XÜ˜XÚÈÞJJN•JKOOHšÙY[Z[š[HŠNÜ™]\›žÙÜ›Ý\™KÙY[ŠKËŠOO
Ë‹‹šKN›ßKŠ__]˜\žÜÚ[Ž™[ÛÜÎ—ÕNœ›_OSX]ÏJ‹O^ßJOO›™]È
ØÛÛÜŽ›‹›]ÚY[™ÎˆLÚYNœÝ‹‹™_JKÚOJ‹KLOLÏLLKÏ\‹O\ŠOOžÛ]Ï[™]ÈYJ‹JNÜ™]\›ˆËœÜÚ][Û‹œÙ]
KÊKËœØØ[KœÙ]
‹ËJKË˜Ø\ÝÚYÝÏHLßKœ[™]ÈÛŠKJNÙ[˜Ý[ÛˆU
Š^Û]O[™]È[ÎÜ™]\›ˆÊK›[Ý™UÊ
KK˜™^šY\Ý\™UÊKŒ‹‹‹Œ‹ËK‹JKK˜™^šY\Ý\™UÊKŒKKŒ‹Ë‹KŒ‹KŒÍJJNŠK›[Ý™UÊ
KK˜™^šY\Ý\™UÊ‹ŒKË‹K‹ËŒËL‹ŒŠKK˜™^šY\Ý\™UÊ‹‹LËŒ‹ŽKL‹Œ‹KJJK™]ÈJK
_]˜\ˆUOQU
JKÕOQU

KÕ[™]ÈJŒŽKN
K[™]È›ŠŒŽMŠNÙ[˜Ý[ÛˆÕ

^Û][™]È™KOQÊˆØLXÙˆŠKQÊˆÎ™˜YHŠKO[™]È
ØÛÛÜŽˆˆØM™ØÌˆ‹ÚYNœÝJKÏ[™]È
ØÛÛÜŽˆˆÌ˜ŒŒÍˆ‹ÚYNœÝJKV×KÏV×NÙ›ÜŠ]HÙ–ËLKWJ^Û]Ï[™]È™NÙ›ÜŠ]Û—[Ù–ÖÞUKK‹ŽKKWKÝÕK‹LKŒ×WJ^ØË˜Y
ÚJ
JNÙ›ÜŠ]HÙ–ËŒËKŒ×J^Û]]ÚJÕK‹KK
KÏ]ÚJË‹JŒKK
NÜ˜Ø\ÝÚYÝÏYË˜Ø\ÝÚYÝÏHLKË˜Y
ÊKËœ\Ú
Ê__XËœØØ[KžXK‹˜Y
ÊK‹œ\Ú
ØËWJ_\™]\›žÙÎ›‹XÚÊKÊ^Û]XK™›\Œ‹Y[
ÊŠJÎJ›
JJŠŒJËÍJ›
NÙ›ÜŠ]Ù—[ÙˆŠYœ›Ý][Û‹žOYŠŠŒÍJÚ
‹Ž
NÙ›ÜŠ]ÙˆÊYœØØ[KœÙ]ØØ[\ŠK
ŠJËŽJŠK˜›[šß
JJ___]˜\ˆÕ^È™›Ý\‹[[Ý]Ú[™ÜÈŠ
^Û]TÕ

KO[™]È™NÛ‹™ËœÜÚ][Û‹œÙ]
KJK‹™ËœØØ[KœÙ]ØØ[\ŠÎ
KK˜Y
‹™ÊNÛ]QÊˆÙY™L™HŠNÙ›ÜŠ]HÙ–ËLKWJ^Û]Ï]ÚJ™]ÈZJŒKKŒËJKJ‹ŒË‹ËŒMJNÛËœ›Ý][Û‹œÙ]
KZJ‹JKK˜Y
Ê_\™]\›ˆK˜Y
ÚJœ‹KKŒKŒ‹ŒÍJJKÙÜ›Ý\™KXÚÎ›‹XÚß_K™›Ý\‹[[ÝŠ
^Û]TÕ

KO[™]È™KQÊˆÙXÍÙMˆŠKOQÊˆÎXNØŒŠKÏ[™]È™NÛ‹™ËœÜÚ][Û‹œÙ]
K
K‹™Ëœ›Ý][Û‹žK\›KÌŠËŒKË˜Y
ÚJœ‹ŒËŽKŽKÍKŽJKÚJœ‹KŒKKË‹MKKJKÚJœ‹MKKÍKJK‹™ÊNÙ›ÜŠ]ˆÙ–ËLKWJ^ÛË˜Y
ÚJœ‹ÊˆÌ˜ŒŒÍˆŠKŠ‹ŒÌ‹Ž‹ŒŠJNÛ]Ï]ÚJ™]ÈZJŒLËKKJKŠ‹‹KŒK‹ŒŠNÜËœ›Ý][Û‹œÙ]
K\Š‹ŠKË˜Y
Ê_\™]\›ˆËœÜÚ][Û‹žOLK‹K˜Y
ÊKÙÜ›Ý\™KXÚÊ‹Ê^Û‹XÚÊ‹ÊKËœÜÚ][Û‹žOLKŠËŒLŠ™[
ÊŒÊKËœ›Ý][Û‹ž\‹[__K™›Ý\‹Y^YHŠ
^Û][™]È™KO]ÚJÕ™]È
ØÛÛÜŽˆˆØM™ØÌˆ‹ÚYNœÝ˜[œÜ\™[ˆLÜXÚ]N‹Ž_JKKŠK]ÚJ™]È
ØÛÛÜŽˆˆÍL™ŒÈ‹ÚYNœÝJKKŒŠNÜ™]\›ˆK˜Ø\ÝÚYÝÏ]˜Ø\ÝÚYÝÏHLK‹˜Y
K
KÙÜ›Ý\›‹XÚÊ
^ß__K™›Ý\‹\Ú[Š
^Û][™]È™KOQÊˆÌ™ŽYMˆŠKQÊˆÌXÌ˜ŒÌÈŠKOQÊˆÙÌÙˆŠKÏV×NÙ›ÜŠ]LÜŽÜŠÊÊ^Û]Ï]ÚJœ‹‰LÙNKKŒŠœ‹KŒ‹KŒLÊ™[
ŠKKŒKKŒÊœ‹‹JNÛËœ\Ú
ÊK‹˜Y
Ê_[‹˜Y
ÚJœ‹KKŽMKKŒ‹Î‹ÊJNÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]ÏLÜÏÜÊÊÊ^Û]O]ÚJ™]ÈZJŒKŽK
KKŠŠKŒKKŒŠœÊKËKŒŠœËKŒÊNØKœ›Ý][Û‹ž\ŠŠ›KÌŠË
K‹˜Y
J_\™]\›žÙÜ›Ý\›‹XÚÊ‹Ê^ÛË™›Ü‘XXÚ

KÊOO˜KœÜÚ][Û‹žKKŒ‹KŒLÊ™[
ÊÜÊŒŠJ___K™›Ý\‹]š[Øš]HŠ
^Û][™]È™KOQÊˆÌÍXXXLˆŠKQÊˆÌXÌ˜ŒÌÈŠKOQÊˆÙÌÙˆŠKÏV×KV×KÏ]ÚJœ‹KŽKKÍKKÍKËKŒJNÛ‹˜Y
ÊNÙ›ÜŠ]HÙ–ËLKWJ[‹˜Y
ÚJœ‹ÊˆÙ™™NHŠKJ‹ŽKŒÍKKŽMKŒÊJNÙ›ÜŠ]OLØOØJÊÊ^Û]ÏLKËKŒM
˜K]ÚJœ‹ILÙNŽKKŒŠ˜KŽMKKJ˜KËŒ‹KŒÊ˜K
NÛËœ\Ú
ÛœÜÚ][Û‹žKœÜÚ][Û‹ž—JK‹˜Y

NÙ›ÜŠ]Ù–ËLKWJ^Û]]ÚJ™]ÈZJŒKK
KK
˜ËŽMKKJ˜JNÙœ›Ý][Û‹žZ
Š›KÌŠËŠK‹˜Y

K‹œ\Ú
ÙKJ__Y›ÜŠ]HÙ–ËLKWJ^Û]Ï]ÚJ™]ÈZJŒË‹Œ‹
KKJ‹MKKŒKËŒŠNØËœ›Ý][Û‹œÙ]
›KÌ‹KŒËXJ‹ŒÊK‹˜Y
Ê_\™]\›žÙÜ›Ý\›‹XÚÊKÊ^Û]XK˜Ý\›Ù›ÜŠ]Ú—[ÙˆŠZœ›Ý][Û‹žOKJ™[
ÊŠŠÌŠŠKœ[Ÿ
JJÙ
ŒKŒJJŠKœ[ÌN‹ŒJJ™ŽÛË™›Ü‘XXÚ

Ú—KJOOžÛ][
ŠJÌJJ‹ŽÚœÜÚ][Û‹žOY
ÊÌKJŠKWÕ

JNŒ
KœÜÚ][Û‹ž[ËŽMKLKŠ™[

J‹ŽN™ŸJ___K™›Ý\‹[[Ý[™ŠŠ^Û]O[™]È™KQÊ‹™X\ÈˆØNNŒˆŽˆˆØÌ˜MHŠKOQÊ‹™X\ÈˆÎÌHŽˆˆØMMØHŠNÜ™]\›ˆK˜Y
ÚJœ‹ŒKKKKŒKKJKÚJœ‹KÍKŒMKKŽŽ‹Ž
KÚJœ‹KKŽŒKKËKŽJJKÙÜ›Ý\™KXÚÊËŠ^ÙK˜Ú[™[–ÌKœØØ[KžOLKŒJËŒM
™[
ŠŽJ___K™›Ý\‹X˜[šÈŠ
^Û][™]È™KOVÑÊˆØÌ˜MHŠKÊˆÙNŠKÊˆØMMØHŠWNÙ›ÜŠ]LÝLÎÝ
ÊÊ^Û]OJMŠJŒKŒLŽÛ‹˜Y
ÚJœ‹VÝ	L×KKŽ
ËJ—Õ
J‹ŒŒŠK	LŠ‹KSX]˜XœÊJJ‹ŒL‹KŒMK‹ŒJËŠ™[

Œ‹ŒJKSX]˜XœÊJJ‹ŒL‹KŒJJ_\™]\›žÙÜ›Ý\›‹XÚÊJ^Û‹˜Ú[™[‹™›Ü‘XXÚ

ËŠOO›ËœÜÚ][Û‹žOKŽ
ËŒJ™[
JŽ
ÜŠJ___K™›Ý\‹[[\Š
^Û][™]È™NÜ™]\›ˆ‹˜Y
ÚJœ‹ÊˆØÌ˜MHŠKKŽŽMJJKÙÜ›Ý\›‹XÚÊ
^ß___NÝ˜\ˆŽONM‹•[™]ÈÛŠK
NÔ•\Ù\‘]KšÙY\HLÝ˜\ˆX™›Ø]Ú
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
˜J˜JËŒLJ˜ŽßB˜Ù[˜Ý[Ûˆ
^ßJ^Û]O[‹™\šË[™]È™KO^Ý˜[YNŒKÏ[™]È
ØÛÛÜŽˆˆÙ™™™™™ˆ‹›[™[™ÎœXK›[™Ü˜Î”›[™Ý•ÜË›[™Ü˜Ð[N•ÜË›[™Ý[N•ÜßJK\ÞÛYÚˆˆÙM™XÙŒH‹ÚYNˆˆØMØXÌˆ‹YÙN‹ŒËš[N‹ŒKÛÝÎ‹Œ[N‹‹œ˜^NŒ_NžÛYÚˆˆÙÙXÙH‹ÚYNˆˆÍ™˜M˜Í‹YÙN‹ŒËš[N‹ŽKÛÝÎ‹ŒË[N‹ŸNÙI‰Š‹›YÚ\ÈˆÍXXMXÈŽˆˆÍXMMMŒÈ‹‹œÚYO\ÈˆÌYXÌYˆŽˆˆÌŒLY˜ˆ‹‹œš[JKŒL‹‹™ÛÝÊKJKË›Û™Y›Ü™PÛÛ\[OZOžÓØš™XÝ˜\ÜÚYÛŠ[šY›Ü›\ËÝUšKSžÝ˜[YN›™]È™J‹›YÚ
_KTÎžÝ˜[YN›™]È™J‹œÚYJ__JK™\^ÚY\H˜]šX]H™XÌˆY™ŽÝ[šY›Ü›H›Ø]UÝ˜\žZ[™È™XÌÈ“Œ‹”ŽÝ˜\žZ[™È™XÌˆ”Y™ŽÝ˜\žZ[™È™XÌÈ‘^YNÈŠÑ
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
K™œ˜YÛY[ÚY\H[šY›Ü›H›Ø]UÝ[šY›Ü›H™XÌÈSTÎÝ˜\žZ[™È™XÌÈ“Œ‹”‹‘^YNÝ˜\žZ[™È™XÌˆ”Y™ŽÈŠÑ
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
_KË˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÛ[ÚÙHŠÜ
ÈHYNÛ]ÏT•˜ÛÛ™J
KO[™]ÈœŠ™]È›Ø]Ì\œ˜^JŽJŒŠKŠNØKœÙ]\ØYÙJÝ
KËœÙ]]šX]JœY™ˆ‹JNÛ]Ï[™]ÈÛÊËËŽJNØËš[œÝ[˜ÙSX]š^œÙ]\ØYÙJÝ
KË™œ\Ý[PÝ[YHLKË˜Ø\ÝÚYÝÏH\Ëœ™XÙZ]™TÚYÝÏHLK˜Y
ÊNÛ][™]ÈÝÜ™]\›žÙÜ›Ý\XÚÊ
^ÚK˜[YOYÛ]ZœY™œËOSX]›Z[ŠŽK‹›[™Ý
KY–ÌOË–Ì_ÏY–ÌOË–Ì—_ØËœÜÚ][Û‹œÙ]
ÊNÛ]OLÙ›ÜŠ]LØNØŠÊÊ^Û]ÞK‹ËOLÏLOY–Ø—NÝÏŒßÏL_
›XZÙTØØ[JËÊ‹ŽMÊKœÙ]ÜÚ][ÛŠ\K‹YÊKËœÙ]X]š^]
K
KKœÙ]JJÊËKÊJ_XË˜ÛÝ[[KËš\ÚX›O[OŒËš[œÝ[˜ÙSX]š^›™YYÕ\]OXK›™YYÕ\]OHL__]˜\žÜÚ[Ž‘]KÛÜÎ˜ÚN“Ž_OSX]J‹JOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[ˆLÜXÚ]N™K\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JKU^ÈœÜ[ØÚÈŠ
^Û][™]È™KO[™]È™NÙ›ÜŠ]ÚKË‹×[Ù–ÖËÍËKŒLËˆÌN˜ŒÌH‹KËŽKŒ‹ˆÙ™™LXÈ‹WWJ^Û]O[™]ÈJKËNKKŒÌKŒŠNÙ›ÜŠ]ÏLØÏØÊÊÊ^Û][™]ÈYJK
‹ŽMÊJNÛœ›Ý][Û‹žXÊ“ŽKÌ‹œ™[™\“Ü™\\ËK˜Y

__YKœ›Ý][Û‹žKSŽKÌ‹KœÜÚ][Û‹žOKŒÍK‹˜Y
JNÛ][™]È™NÙ›ÜŠ]ÚKË—[Ù–ÖËŒˆÌN˜ŒÌH‹LKËŒMKˆÙ™™LXÈ‹LWWJ^Û]Ï[™]ÈYJ™]ÈÊJK
ËJJNÜËœ™[™\“Ü™\\‹˜Y
Ê_\™]\›ˆ‹˜Y

KÙÜ›Ý\›‹XÚÊKÊ^ÝœÜÚ][Û‹žOLËŒJËŒŠ‘]JÊŒÊKœ›Ý][Û‹žO[Ê‹___KœÜXZ[HŠŠ^Û]O[™]È™KÏ[™]ÈÛŠKKŽ
K[Ë˜]šX]\ËœÜÚ][Û‹Ï[™]È™KO[™]È™KÏ[™]È›Ø]Ì\œ˜^JŒMŒ
K[™]È›Ø]Ì\œ˜^JË›[™Ý
K[™]ÈYJË
‹[ˆÙ™™LH‹‹œÚ\OOOHœš[™ÈÌ‹ŒLÊJNÚœ™[™\“Ü™\MË™œ\Ý[PÝ[YHLKËœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊKœÙ]\ØYÙJÝ
JKKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÊKœÙ]\ØYÙJÝ
JNÛ][™]ÈYJK
ˆÌML˜LÌˆ‹ŽLŠJNÙœ™[™\“Ü™\N™œ\Ý[PÝ[YHLNÛ][™]ÈYJË
‹[ˆÙ™™LH‹‹œÚ\OOOHœš[™ÈËN‹ŽJJNÜ™]\›ˆ‹œ™[™\“Ü™\NK‹™œ\Ý[PÝ[YHLKK˜Y
ŠKÙÜ›Ý\šKXÚÊKËJ^Û]]Kœ™XXÚ]KÚYO]KØ^_]KœÚ\KÏYßO]OOHœÜÝŸOOHœš[™È‹ÏJËJOOžÛ]ËÚYŠJ^Û]QJŒŠ“ŽKXŠŠÊÌJKÌŽÚÏQ]J
Jž‹KXÚ

JžŸY[ÙHYŠOOH˜ÛÛ™HŠ^Û]^J×ÊžLKJÊ‹LKJJ‘NÚÏQ]J
Jž‹KXÚ

JžŸY[Ù^Û]LKJÊ‹LKJJ‘KWÊžÌŽÚÏQ]JJJ‘
ØÚ
JJž‹KXÚ
JJ‘
Ñ]JJJžŸ[]Ï[OÛJKž
ÚËKžŠÕ
NÎÜ™]\›–ÚËX]›X^
[X™\‹š\Ñš[š]JÊOÐÎÊK]ÊËŒË_NÙ›ÜŠ]ÏL×ÏLŽ×ÊÊÊY›ÜŠ]OLÑONÑJÊÊ^Û]ÏTÊKÎ
Œ‹LKËÌŽ
NÜ‹œÙ]VŠÊŽJÑKÖÌKÖÌWKÖÌ—J_\‹›™YYÕ\]OHLÛ]V×NÚYŠJY›ÜŠ]ÏL×ÏLŽ×ÊÊÊTœ\Ú
ÊKËÌŽ
JNÙ[Ù^Ù›ÜŠ]ÏL×ÏLŽ×ÊÊÊTœ\Ú
ÊLKËÌŽ
JNÙ›ÜŠ]ÏLN×ÏN×ÊÊÊTœ\Ú
ÊËÎ
Œ‹LKJJNÙ›ÜŠ]ÏLÎ×ÏL×ËKJTœ\Ú
ÊKËÌŽ
JNÔœ\Ú
ÊLK
J_[]OJËKË
OOžÛ]ÏLJKŠOOžÛ][OÛJKž
ÒKKžŠÔŠNÎ×ÖÐÊÊ×ORKÖÐÊÊ×OSX]›X^
[X™\‹š\Ñš[š]JŠOÐŽÊK]ÊËŒÊÕÖÐÊÊ×OTŸKJKŠOOžÛ]SX]š\Ý
–ÌKRVÌK–Ì—KRVÌ—JNÚYŠŒ_ÊÌN—Ë›[™Ý
\™]\›ŽÛ]KJ–Ì—KRVÌ—JKÐŠšËOJ–ÌKRVÌJKÐŠšÎÙ›ÜŠ]Ó‹[Ù–ÖÒKWKÒKLWKÔ‹WKÔ‹WKÒKLWKÔ‹LWWJQ
–ÌJÓ
’–Ì—JÕJ’
_NÙ›ÜŠ]OLÒO›[™ÝLNÒJÊÊ^ŠÒWKÒJÌWJNÚYŠOOHœÜÝŠ^Û]OSX]›Z[ŠKŒKŠ‹ŒN
KVÖÌRWKÒKKÌWKËRKKÌRWWNÙ›ÜŠ]LÐÐŠÊÊ^Š–Ð—K–ÐŠÌWJ_Y[ÙHYŠOOH›[™HŸOOH˜ÛÛ™HŠ^Û]OTÊŽ
KTÊÌÊKXÚ
JJ‹Q]JJJ‹ÞŠÔ–ÌJÐ‹–Ì—JÓKJKŠÔ–ÌKP‹–Ì—KSKJ_QKœÙ]˜]Ô˜[™ÙJËÌÊKK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLNÐJKŒŽKŒ
KJËËŒLËŒÊ____NÝ˜\ˆHˆÙ™™Žˆ‹ŒOJ‹KHLJOO›™]È
ØÛÛÜŽ›‹ÜXÚ]N™K˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›[™[™ÎÜZN—Ü‹Û™SX\YˆL_JNÙ[˜Ý[ÛˆUJŠ^Û]O[™]È™K[‹œ˜Z[ÎŒŒO[‹œ˜Z[ÌNŒÎÙK›˜[YO[‹šYÛ]ÏVÖÈˆØYMÙ™ˆ‹ŒNKŒNKÈˆÙ™˜ÌŽLˆ‹M‹ŽKÔ‹ŽNKŽWK›X\

Ü‹ËWJOOžÛ]Ï[™]È™K[™]È™J™]È›Ø]Ì\œ˜^J
šJŒN
KÊKœÙ]\ØYÙJÝ
NØËœÙ]]šX]JœÜÚ][Ûˆ‹
NÛ][™]ÈYJËŒJ‹ËHOOKŽ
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
‹ÊËŒŠ“X]œÚ[ŠÊÊÝJJJJ_NÙ›ÜŠ]ÝKÛY\Úœ]šX]N™ËÜXÚ]N›KÚY˜ŸW[ÙˆË™[šY\Ê
J^Ü›X]\šX[›ÜXÚ]O[JŠ‹™˜YOÏÌJKHOOL‰‰œ›X]\šX[˜ÛÛÜ‹œÙ]
OÜ‹[ˆÙ™™MˆŽˆˆØ™LY™ˆŠNÛ]LÙ›ÜŠ]O\‹œ˜Z[Ì‹LNÞOJ‹œ˜Z[ÌŒJNÞJÊÊY›ÜŠ]LÝÝŠÊÊ^Û]Ï]‹ÝOJŠÌJKÝÏYŠËJKYŠKJKO]ÊŒ‹ŠÜÊŒKŒÍJÞJŒKËÏZ˜ÛÛ™J
K›][\TØØ[\ŠX]˜ÛÜÊJJK˜YØØ[Y™XÝÜŠX]œÚ[ŠJJKO^OŠ‹ÚYJJ˜ŠŠŒLÊËŽÊ“X]œÚ[ŠX]”JžŠJŠ‹ŠJŠOOOLÌN‹ŒJKÏTË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËJÊJKTË˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËQJÊJKÏT˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËJJJKT˜ÛÛ™J
K˜YØØ[Y™XÝÜŠËQJJJNÙ›ÜŠ]ˆÙ–ÚËËËJYËœÙ]VŠ
ÊË‹ž‹žK‹žŠ_YË›™YYÕ\]OHL___Y[˜Ý[ÛˆUJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ][™]ÈYJ™]ÈÛŠJKŒJ‹ŽMËL
JKO[™]È™NÙK˜Y
JNÙ›ÜŠ]LÜNÜŠÊÊ^Û]Ï[™]ÈJŽ
ÜŠ‹ŒËÍ
ÜŠ‹ŒËŠKO[™]ÈYJËŒJ‰LÛ‹[”‹L‹L
JNØKœ›Ý][Û‹œÙ]
Š‹Š‹ŽLKŠ‹ŒÍJKK˜Y
J_[]Ï[™]È›Ê‹œÜÝÈˆÙ™™™ÈŽ›‹[‹œÜÝÌÍÎN‹œÜÝÌLÎŒM‹ŠNÜ™]\›ˆ‹œ˜Z[ŸK˜Y
ÊKÙÜ›Ý\™KXÚÊ‹Ê^ÙKœØØ[KœÙ]ØØ[\Š‹œÚ^™_JKœ›Ý][Û‹žO\ÊËKœ›Ý][Û‹œÙ]
ÊŒËËÊK
NÛ]O\‹™˜YOÏÌNÛËš[[œÚ]OJ‹œÜÝÌÍÎN
J˜K›X]\šX[›ÜXÚ]OKŽJ˜NÙ›ÜŠ]ÈÙˆK˜Ú[™[ŠXË›X]\šX[›ÜXÚ]OKŒŠ˜___Y[˜Ý[ÛˆJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ][™]ÈYJ™]ÈJÎKŽ
KŒJ‹[‹ŽL
JKO[™]ÈYJ™]È›ŠŽKŽ
KŒJ‹NL
JNÜ™]\›ˆœ›Ý][Û‹žZKœ›Ý][Û‹žKSX]”KÌ‹œÜÚ][Û‹žOKŒKKœÜÚ][Û‹žOKŒK˜Y
JKÙÜ›Ý\™KXÚÊÊ^Û]KŒÊÛË˜YÙJŒËNÝœØØ[KœÙ]ØØ[\ŠŠKKœØØ[KœÙ]ØØ[\ŠŠ‹Í
K›X]\šX[›ÜXÚ]O[Ë™˜YJ‹ËK›X]\šX[›ÜXÚ]O[Ë™˜YJ‹ŒÍ___Y[˜Ý[ÛˆÕJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ][™]ÈYJ™]È
ŒËKŒÍKŠK™]È
ØÛÛÜŽˆˆÍ˜ÍYÍÈŸJJKO[™]ÈYJ™]ÈŠNKŒË‹ŠK™]È
ØÛÛÜŽˆˆØÙXMÍYŸJJKÏ[™]ÈYJ™]ÈÊK
KŒJ‹[‹ŽÊJNÜ™]\›ˆœÜÚ][Û‹žOKK‹ËœØØ[KœÙ]
KKŒÎLŠKK˜Y
KÊKÙÜ›Ý\™KXÚÊ‹Ê^ÛËœ›Ý][Û‹žO\ÊŒKŒËKœ›Ý][Û‹žKŒŠ“X]œÚ[ŠÊŒŠ___Y[˜Ý[ÛˆÕJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÙ[˜Ý[Ûˆ
Ë‹Ê^Û]O[™]ÈJ‹‹›ÊKÏ[™]ÈJ‹‹œŠKXË˜ÛÛ™J
KœÝXŠJK[™]ÈYJ™]È
Ê‹ŽË›[™Ý

KŠKŒJ‹[L
JNÚœÜÚ][Û‹˜ÛÜJJK›\œ
ËJKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
K››Ü›X[^™J
JKK˜Y

_[]O[™]ÈYJ™]ÈÛŠKJKŒJ‹ÍKL
JNÚKœÜÚ][Û‹žOMK˜Y
JK
Ì‹KKÌËŽMKKJNÙ›ÜŠ]ÈÙ–ËLKWJ]
ÛÊ‹ËŒËKÛÊŒKŒËŒNWKŒN
K
ÛÊŒKŒËŒNWKÛÊŒKŒÌËËŒ‹Ž—KŒM
K
ÛÊ‹ŒK‹KKÛÊ‹MËKŒMKÊ‹ŒŽKŒJK
ÛÊ‹MËKŒMKÊ‹ŒŽKÛÊ‹ÎŒKÊ‹WKŒMÊNÜ™]\›žÙÜ›Ý\™KXÚÊÊ^Ù›ÜŠ]ˆÙˆK˜Ú[™[Š\‹›X]\šX[›ÜXÚ]OJË™˜YOÏÌJJŠOOZOËÍŽ‹N
___]˜\ˆ•^È™^[XÙK\šX˜›ÛˆŽUK™^[XÙKY›\™HŽ“UK™^[XÙK\Ü\ÚŽ•K™^[XÙK\š\ÛHŽ—ÕK™^[XÙKZ[XYÙHŽ”Õ_NÝ˜\žÜÚ[Ž”šKÛÜÎšLKNÝ_OSX]ÙPÝJŒ‹š[O“X]›X^
X]›Z[ŠKŠJK•[™]È™JˆÙØÍXLHŠK•[™]È™JˆÎŽHŠKUO[™]È™JˆÙŒXLŠKÕO[™]È™JˆØNMÈŠKZ[OžÛ]OTšJŠŒLËŒJÍKŒMÊJÍÍNMLÎÜ™]\›ˆKSX]™›ÛÜŠJ_NÙ[˜Ý[Ûˆ
‹KLÍKOHLJ^Û]ÏYJ
‹[™]È™KÏ[™]È™J™]È›Ø]Ì\œ˜^JÊŒÊKÊKœÙ]\ØYÙJÝ
KO[™]È™J™]È›Ø]Ì\œ˜^JÊŒŠKŠKÏ[™]È™J™]È›Ø]Ì\œ˜^JÊŒÊKÊK[™]È™K[™]È™JˆÙØÌÈŠKLÙ›ÜŠ]LÜNÜ
ÊÊY›ÜŠ]ÏLÙÏÙÊÊÊ^Û]OYËÝJÊÌJKÝÙ›ÜŠ]ÞW[Ù–ÖÛKKÛKWKØ‹KØ‹KÛKWKØ‹WWJXKœÙ]JJKOÛ˜ÛÜJ	LÐ•“•
K›\œ
	LÓ••ŒŒŠËŒJZ

L
ÙÊJN›˜ÛÜJ
K›\œ
	LÏOOLÐÕN‘UKŒÌŠËŒN
Z

L
JKËœÙ]VŠ
ÊËœ‹™Ë˜Š_\‹œÙ]]šX]JœÜÚ][Ûˆ‹ÊK‹œÙ]]šX]J]ˆ‹JK‹œÙ]]šX]JÛ™H‹ÊNÛ][™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝÛYÛÛ“Ù™œÙ]šKÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹LK[šY›Ü›\ÎžÛÜXÚ]NžÝ˜[YNŒ_KÚ[™žÝ˜[YNŒ_K™\^ÚY\Ž˜ˆ]šX]H™XÌÈÛ™NÂˆ˜\žZ[™È™XÌˆÈ˜\žZ[™È™XÌÈÎÂˆ›ÚYXZ[Š
^Ü]]ŽØÏ]Û™NÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßBˆœ˜YÛY[ÚY\Ž˜ˆ˜\žZ[™È™XÌˆÈ˜\žZ[™È™XÌÈÎÂˆ[šY›Ü›H›Ø]ÜXÚ]KÚ[™Âˆ›Ø]Üš]
™XÌˆŠ^Ü™]\›ˆœ˜XÝ
Ú[ŠÝ
‹™XÌŠL‹ŽLËKÌŠJJJÍÍNMLÊNßBˆ›ÚYXZ[Š
^Âˆ	ÚOØˆ›Ø]ÜXÚÜÏYÜš]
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
ÊŠŽJËŒLŠœÝ™XZÊËŒMJ™Ü˜Z[ŠK[JNÂˆBˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ˆBˆJKO[™]ÈYJ‹ŠNÜ™]\›ˆK™œ\Ý[PÝ[YHLKKœ™[™\“Ü™\ZOÍŽ‹˜Y
JK
ËJOOžÛ]LÙ›ÜŠ]LÞNÞ
ÊÊY›ÜŠ]OLÞOÞJÊÊ^Û]^KÝÏJJÌJKÝO\
‹LJKÏ\
‹JK\
ËLJKO\
ËJNÙ›ÜŠ]ÈÙ–ÓKËËWJ\ËœÙ]VŠŠÊË‹‹—Ê_\Ë›™YYÕ\]OHL‹[šY›Ü›\Ë›ÜXÚ]K˜[YO[K‹[šY›Ü›\ËÚ[™˜[YOYÊ‹ŒN_Y[˜Ý[ÛˆJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ][‹œ[OÍŽKO]
KLŠKÏ[‹œ[OÛ[›™]È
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
NÂˆBˆJNÚYŠÊ^Û]O[™]ÈYJ™]È
KK‹L‹ŽÌLL
KÊNØKœÜÚ][Û‹œÙ]
KŒË‹KKŠKKœ™[™\“Ü™\M‹K˜Y
J_[][‹œ[OÛ[
KKÌŠKÏ[‹œ[OÖ×N\œ˜^K™œ›ÛJÛ[™ÝŒMŸK
KÊOOžÛ][™]ÈYJ™]ÈÛŠŒŒJÝZ
ÊJ‹ŒŒ‹ŒMJÝZ
ÊÍ
J‹ŒM
K™]È
ØÛÛÜŽ˜ÉLÏÈˆØ™MHŽˆˆÍÍÎH‹ÚYNœÝ˜[œÜ\™[ˆL\Üš]NˆL_JJNÜ™]\›ˆœ™[™\“Ü™\NK˜Y

KJNÜ™]\›žÙÜ›Ý\™KXÚÊKÊ^Û]XK˜YÙ_XK™˜YOÏÌNÚJ
‹JOOžÛ]YÊLJKÏXKœ[OÍŒ‹JÙ
‹ËOYš

Ê‹K
JŠKœ[OËŒMÎ‹ŒÍŠJKXÊ™ÊÙ
Œ‹ŽŠÙŠšÙŠŠKœ[OËŽLNŒKŒLÊKKŒLŠÛJŠKœ[OÌLŒL‹ŠKOJŠÍKŽ
›JŠŒKŒMŠJŠŽLŠËŒJ”šJŠŒ‹Y
JJÝJ‹ŒL‹XKœ[OÌ›JŒ‹KÏJKœ[OËMŒK
J”šJÝJ™ŠJŠ‹LÎÜ™]\›–ÚLJŠJžJÝŠ™š

ŒÊKX]›X^
ŒË
ÝJÊKšJŠJžKKM
—_KË
KÉ‰ŠË[šY›Ü›\Ë™˜YK˜[YOZË[šY›Ü›\Ë˜ÛØÚË˜[YOXÊKËŠ
‹JOOžÛ]XÊŒ‹Ž
Ù
ŒKŽ
ÙŠËÏKÍJÙŠŒËŠÝJ‹LNÜ™]\›–ÚLJ
J™ËŒLJÙŠ‹JÝJ‹ŒNšJ
J™×_KË
‹M
NÙ›ÜŠ]LÙË›[™ÝÙ
ÊÊ^Û]\ÖÙKOJ
‹ÊÝZ

Í
JILKXÊŠ‹Ž
Ù
‹ŒÊJÙ
Œ‹ŒËÏKŒŽJÍJNÙ‹œÜÚ][Û‹œÙ]
LJ
J™ÊÝJŒKŽKŒJÎŽ
JKšJ
J™ÊK‹œ›Ý][Û‹œÙ]
Ê
ÙÊŒ‹Y
K‹›X]\šX[›ÜXÚ]OZ
™š
JŒL
J™š

K]JJ
J‹Í____Y[˜Ý[ÛˆÕJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ][‹›Ü˜š]ÎNËO]
KÎ
NÜ™]\›žÙÜ›Ý\™KXÚÊËŠ^ÚJ
ËKÊOOžÚYŠË›Ü˜š]
^Û]O\ŠŠKJÜÊ‹ŒÊJÜÊŒKŽLÊØJšÙŠ‹Ì‹LKŒJËŒÌJ”šJÊ‹ŽJJËŒŒŠ”šJJŒ‹ŒJÜÊKÏKŽ
ÜÊ‹JØJ‹ŽJØÊ‹ŒÌJ”šJÝJ˜JNÜ™]\›–ÔšJJJœËLJJJœ_[]TšJÝJ˜JKJËLÊJ‹KJMJÌKŒÍŠ›
JŠK\Ê‹ŒŠKKŒM
”šJŠŒ‹JØJ‹JÜÊ‹ŽÊNÜ™]\›–Ú
ØÊ™
ËŒÌÊ”šJJÝJŒKŒŽ
ÜÊ‹
KŒŠÛ
ŠŽMK\Ê‹Œ
JÙ‹‹ŒMKXJ‹MJÜÊ‹ŒL—_K‹Ë™˜YOÏÌJ___Y[˜Ý[ÛˆJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ]]
KŽJNÜ™]\›žÙÜ›Ý\™KXÚÊKÊ^Ý

‹ËJOOžÛ]Ï\ŠŒKJÜÊšÙŠ‹Í
ÛÊKŒ‹KJÜŠ‹ŒJÜÊ‹ŒŒJØJ‹ŒÍNÜ™]\›–ÔšJÊJ›LJÊJ›
‹LŠJ‹ŒMKKÊœÊœÊØJ‹ŒMW_KËK™˜YOÏÌJ___Y[˜Ý[Ûˆ•JŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ]]
K‹JKO]
K‹ÌŠNÜ™]\›žÙÜ›Ý\™KXÚÊËŠ^Û]ÏYš

Ë˜YÙKKŒŠJŒLJKO[Ë™˜YOÏÌNÝ

Ë
OOžÛ][
Š‹Ž‹KŒÍJ”šJ
ŒËŒJKOJKY
JŠ‹ÊŠÏOOLÌKŽMÎŒKŒÎJNÜ™]\›–Ú
JÙ‹MJ™
œË
ËKJJ‹ŒŠÙ
™
ŒËJÚ
‹ŒŒW_K‹JKJ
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
Š‹ŒŠØÊ‹ÊW_K‹J‹ÍJ___Y[˜Ý[ÛˆJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ]]
KËNKL
NÜ™]\›žÙÜ›Ý\™KXÚÊKË‹Ê^Û]OZKšXY[™ËÏVÔšJJKZLJJWKVÚLJJKšJJWNÝ

ŠOOžÛ]OJKJJKŽKJLJJ‹JÙŠ‹ŒÌŠ”šJÝJ™
KÏXÖÌJJÛÌJœOXÖÌWJJÛÌWJœ\ÊKž
ÙËKžŠÛJK\ŽÜ™]\›–ÙËŠÊŒJÚ
‹ŒMŠKW_K
K™˜YOÏÌJJ‹ÍÊ___Y[˜Ý[ÛˆUJŠ^Û]O[™]È™NÙK›˜[YO[‹šYÛ]]
KLËLËL
KO]
KL‹ŒL
KÏM[™]È
Ý˜[œÜ\™[ˆLÜXÚ]NŒ\Üš]NˆLKÚYNœÝÛÛÜŽˆˆÎN™M‹ÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹L_JKÏ[™]È™KO[™]È™J™]È›Ø]Ì\œ˜^JÊ
ŽJKÊKœÙ]\ØYÙJÝ
NÜËœÙ]]šX]JœÜÚ][Ûˆ‹JNÛ]Ï[™]ÈYJËŠNÜ™]\›ˆËœ™[™\“Ü™\LËË™œ\Ý[PÝ[YHLKK˜Y
ÊKÙÜ›Ý\™KXÚÊŠ^Û]O[œš[™Ê›œÜ™XY[™˜YOÏÌKÏJ‹JOOžÛ]TšJŠJžÏZLJŠJžÜ™]\›–Ý‹Šž
Ý‹žŠÝÊKY
ÞK×_KOLÙ›ÜŠ]LØÎØŠÊÊY›ÜŠ]LÞŽÞ
ÊÊ^Û]OX‹ÛÊšÙ‹JŠÌJKÛÊšÙ‹Ï]Jž
‹KO]JŠ
ÌJJ‹KÏYÊKËŒ
KYÊ‹ËŒ
KOYÊKKŒ
KÏYÊ‹KŒ
NÙ›ÜŠ]HÙ–ÔËKK×JXKœÙ]VŠJÊË‹‹‘J_XK›™YYÕ\]OHL‹›ÜXÚ]O\
‹NKJ
‹JOOžÛ]XŠšÙ‹ÌLŠÔšJ
ŒLJØŠJ‹ŒJÊ‰LÏOOLÔšJ
ŒÊJ‹ŒŒ
NÜ™]\›ˆÊŠÞJ‹ŒKJŠŒLÊÞ
ŠŽŠËŒŠ”šJŠJJKŒ
_K
‹ŽJK

‹JOOžÛ][šXY[™ÊØŠŒ‹
Þ
šÙŠ‹ŽMZ
Š‰LÏOOLËŽ‹ŠKÏ]JŠŒMŠØŠ‹ŒŠÞJŠ‰LÏOOLËŒÎ‹ŒLŠJÔšJŠŒÊØŠJ‹ŒJNÜ™]\›ˆÊ‹ËŒLJØŠ‹ŒJ_K
‹ŽŠ___]˜\ˆU^ÈœØ[™Y[›™[Ž”KœØ[™\Ý™X[HŽšÕKœØ[™[\Ž‘KœØ[™ZÛšY™HŽ”•KœØ[™\ØØ\ˆŽ“KœØ[™YšY[Ž’U_NÝ˜\žÜÚ[Ž›ÜËÛÜÎ˜XËN‘\ËX^”KZ[Ž•NKXœÎ“Î_OSX]^Ø›[™[™ÎœXK›[™\]X][ÛŽ˜K›[™Ü˜Î“ØK›[™Ü˜Ð[N•ÜË›[™Ý[NœßKJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[ˆLÜXÚ]N™K\Üš]NˆLK‹‹’›[™Ý”›ÙÎˆLKÚYNœÝJKŽOJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[™OKÜXÚ]N™K›ÙÎˆLÚYNœÝJKÜÏJ‹OLJOO›™]È
ØÛÛÜŽ›‹˜[œÜ\™[™OKÜXÚ]N™K›]ÚY[™ÎˆLÚYNœÝJK\ÏJ‹OLJOO“ÎJÜÊŠŒLËŒJÙJŒÌLKÊJÍÍNMLÊILNÝ˜\ˆ•O\•X›Ø]Ê™XÌÈ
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
KŠJŒËŠJNßX•OVÈˆØŽYL‹ˆÙ™˜LM‹ˆÙ™˜ÌŒØH‹ˆÙ™™ØÙˆ—KÛO[O›™]È™J
KœÙ]Ý[J‹˜ÊKJ‹KP•KO^ßJOO›™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ‹‹’›[™ÝœË[šY›Ü›\ÎžÝžÝ˜[YNŒK˜YNžÝ˜[YNŒ_K™X[žÝ˜[YNž•OÌNŒKNžÝ˜[YNœÛJÌJ_KŽžÝ˜[YNœÛJÌWJ_KÎžÝ˜[YNœÛJÌ—J_KžÝ˜[YNœÛJÌ×J_K‹‹š_K™\^ÚY\Žˆ[šY›Ü›H›Ø]Ý˜\žZ[™È™XÌÈœ›‹ŽÝ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]œÎÈŠÑ•
È›ÚYXZ[Š
^Ý™XÌÈ\ÜÚ][ÛŽÝO]]ŽÝ™XÍÏ[[Ù[X]š^
™XÍ
‹‹‹KŠNÝœÏYœ˜XÝ
Ëž
‹ŒLÊÛËžŠ‹ŒŽJJŽKŽÈŠÛŠÈœ\Ý™XÍÏ[[Ù[šY]ÓX]š^
™XÍ
KŠNÝ›[›Ü›X[X]š^
››Ü›X[ÝK]Ëž^ŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
ÎßH‹œ˜YÛY[ÚY\Žˆ[šY›Ü›H›Ø]˜YK™X[Ý[šY›Ü›H™XÌÈK‹ËÝ˜\žZ[™È™XÌÈœ›‹ŽÝ˜\žZ[™È™XÌˆNÝ˜\žZ[™È›Ø]œÎÈŠÑ•
È›ÚYXZ[Š
^Ù›Ø]OLKŽÝ™XÌÈÎÈŠÙJÈšYŠJ™˜YOŒŠY\ØØ\™ÚYŠ™X[‹JXÏ\ÝÊË™XÌÊ‹ŒŠJNÙÛÑœ˜YÐÛÛÜ]™XÍ
ËJ™˜YJNßHŸJK[O[™]ÈÛŠKJNØ[K\Ù\‘]KšÙY\HLÝ˜\ˆÛO[™]ÈÛŠKKKŠNØÛK˜[œÛ]JK
NØÛK\Ù\‘]KšÙY\HLÝ˜\ˆÕ[O™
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
NÈ‹ŠKÕ^Ë‹‹•^K‹‹ž•‹‹’ÞK‹‹šÕÛ[ÚÙN“‹‹’U‹‹–^K‹‹•U‹‹™]ËœÜYš\™HŠŠ^Û]O[™]È™KH™›Ø]Y˜›J
ŒKÊÝ™XÌÊœË]
Œ‹
‹ÊJNÜ
LKŠÊ‹KJJ‹MNÜžJÏ[X^
‹žJJŠŠ‹ÍJNÈ‹OY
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
NÈŠKÏY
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
NÈŠK[™]ÈYJ[KJKÏ[™]ÈYJ[KÊNÜ™]\›ˆ‹œØØ[KœÙ]ØØ[\ŠKŒLŠKËœØØ[KœÙ]ØØ[\ŠŽ
K‹œ™[™\“Ü™\LËËœ™[™\“Ü™\MK˜Y
‹ÊKÙÜ›Ý\™KXÚÊKÊ^ÚK[šY›Ü›\Ë˜[YO[Ë[šY›Ü›\Ë˜[YOXËK[šY›Ü›\Ë™˜YK˜[YO[Ë[šY›Ü›\Ë™˜YK˜[YOXK™˜YOÏÌ___KœÜXÛÝYŠŠ^Û]O[™]È™KY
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
NÈ‹‹˜ÛÛßÈˆÌLLˆ‹ˆÌMÌMÌØH‹ˆÌ˜Ì˜MXÈ‹ˆÍŽL—JKO[™]ÈYJ[K
NÜ™]\›ˆKœ™[™\“Ü™\LËK˜Y
JKÙÜ›Ý\™KXÚÊËŠ^Ý[šY›Ü›\Ë˜[YO\‹[šY›Ü›\Ë™˜YK˜[YO[Ë™˜YOÏÌ___KœÜX\›HŠŠ^Û]O[™]È
KKKL‹Œ‹L
KÏZK˜]šX]\ËœÜÚ][Û‹[™]È›Ø]Ì\œ˜^JË˜ÛÝ[
ŒÊKÏVÛ™]È™JˆÍÙLÎŠK™]È™JˆØMŒÙÈŠWKO[™]È™JˆÙMØŒØMŠKÏ[™]È™NÙ›ÜŠ]LÝLŒŽÝŠÊÊY›ÜŠ]ÏLÝÏLLŽÝÊÊÊ^Û]O]ËÌLŠ‘\ÊŒ‹ÏXXÊJNØË˜ÛÜJÖÌJK›\œ
ÖÌWKJËJ›ÜÊŠŒKŽJÝÊŒ‹ŒÊJKÏ‹I‰˜Ë›\œ
KÍJK‹œÙ]
ØËœ‹Ë™ËË˜—K
ŠŒLÊÝÊJŒÊ_ZKœÙ]]šX]J˜ÛÛÜˆ‹™]È™J‹ÊJNÛ][™]È
Ý™\^ÛÛÜœÎˆLJK[™]ÈYJK
K[™]È™NÚ™œ\Ý[PÝ[YHLK˜Ø\ÝÚYÝÏHL˜Y

NÛ][™]È
KŒ‹ŒËJKOPÜÊˆÙŒØÙ˜ÌŠKV×NÙ›ÜŠ]LÝŒŽÝŠÊÊ^Û]Ï[™]ÈYJ‹JNÙ˜Y
ÊKœ\Ú
Ê_[]Ï[™]ÈKO[™]ÈK[™]ÈJK
K[™]È]O[™]È]Ü™]\›žÙÜ›Ý\™XÚÊ‹Ê^Û]O]‹\ÏÌKÏ]‹˜™[™LÍOQOOžÛ]ÏJŒÍJÌŠ”ÊJ‘J‘KTJKKŒŠJŒËÜ™]\›–ÛÜÊÊŒKÊÑJ
Ê‹œÙYY
JJŒ‹ŒJ‘JŠKKŠ”ÊKMJÓJ”
ŠKKŠ”Ê‘J‘JJŠKKŒLŠšÊKU
•
ŒKŽJ”Ë
‹ŠšÊ‘JÕ
•
ŠKŒÊÌŠ”ÊJŠÏ‹ŒOÌN‹KJW_KÏQOOŠ‹ŒÍJŠKQJJŠ‹Ž
ËŒMŠJŠJËŒLŠŠ‹š\
JNÙ›ÜŠ]OLÑOLŒŽÑJÊÊ^Û]ÏLKQKÌŒ‹PJÊKÏPJNJKÊËŒŠJKPJJËKŒŠJNÛKœÙ]
ÖÌKQÌKÖÌWKQÌWKÖÌ—KQÌ—JK››Ü›X[^™J
KœÙ]œ›ÛU[š]™XÝÜœÊ‹JNÛ]WÊÊNÙ›ÜŠ]OLÒOLLŽÒJÊÊ^Û]RKÌLŠ‘\ÊŒŽÙËœÙ]
ÜÊŠJž‹XÊŠJžŠK˜\T]X]\›š[ÛŠ
KËœÙ]VŠJŒLÊÒKÌJÙËžÌWJÙËžKÌ—JÙËžŠ__[Ë›™YYÕ\]OHLK˜ÛÛ\]U™\^›Ü›X[Ê
K™[Z\ÜÚ]™KœÙ]‘ÐŠJŠ‹š\
KŒMŠŠ‹š\
KŒJŠ‹š\
JK™›Ü‘XXÚ

KÊOOžÛ]KŒMŠËÍŠ“X]™›ÛÜŠËÌŠKÌLKÏPJ
KPJ
ËŒŠKWÊ
KOZÉLÌN‹LNÛKœÙ]
ÌKPÖÌKÌWKPÖÌWKÌ—KPÖÌ—JK››Ü›X[^™J
KœÙ]œ›ÛU[š]™XÝÜœÊ‹JKËœÙ]
JžŠ‹‹Š‹ŽJK˜\T]X]\›š[ÛŠ
KKœÜÚ][Û‹œÙ]
ÖÌJÙËžÖÌWJÙËžKÖÌ—JÙËžŠKKœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\ËÌŠKKœ]X]\›š[Û‹˜ÛÜJ
K›][\JJKKœØØ[KœÙ]
Š‹Œ‹KŠ‹ŒŠ_J___KœÜYÛÝÈŠŠ^Û]O[™]È™K[‹[ˆÍ™™˜ÍŽÚYŠ‹œÚYJ^Û]O[™]ÈYJ™]È›Š‹œÚYKÌË
KŽJˆÌÌMYˆ‹ŠJNÚK›X]\šX[™\Üš]OHLKKœ›Ý][Û‹žKQ\ËÌ‹KœÜÚ][Û‹žOKKŒ‹Kœ™[™\“Ü™\L‹K˜Y
J_Y›ÜŠ]ÚK×[Ù–ÖËŒÍKWKËÍKKÌKKŒM—WJ^Û][™]ÈYJ™]È›ŠKŒ
KŠÊJNÜ‹œ›Ý][Û‹žKQ\ËÌ‹‹œÜÚ][Û‹žOKŒŠšK‹œ™[™\“Ü™\LËK˜Y
Š_\™]\›žÙÜ›Ý\™KXÚÊ
^ß__KœÜ\ÛXˆŠŠ^Û]O[™]È™KPÜÊˆÍ˜MÎXHŠKOPÜÊˆÙNÌˆŠKÏ[™]ÈYJ™]È[Š‹KŽJK
NÛËœÜÚ][Û‹žOKKK˜Y
ÊNÙ›ÜŠ]LÜÎÜŠÊÊ^Û]Ï[™]ÈYJ™]È[ŠËŒKŽMJKJNÜËœÜÚ][Û‹žOKŒŒŠËŒŽ
œ‹K˜Y
Ê_\™]\›žÙÜ›Ý\™KXÚÊŠ^ÙKœØØ[KžOSX]›X^
Œ‹
‹šYÚŠJŠ‹™Ü›ÝÛÏÌJJ___KœÜY›[Y\ÈŠŠ^Û]O[™]È™K[‹›ŸŒ‹OV×KÏSÕ

NÙ›ÜŠ]LÜÜŠÊÊ^Û]Ï[™]È™KO[™]ÈYJÛKÊNØKœØØ[KœÙ]
KË‹ŽKJKKœ™[™\“Ü™\LËË˜Y
JKK˜Y
ÊKKœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÛË[šY›Ü›\Ë˜[YO\ËË[šY›Ü›\Ë™˜YK˜[YO\‹™˜YOÏÌNÛ]O\‹œš[™ÏÏÌKÏ\‹šYÚNÚK™›Ü‘XXÚ


OOžÛ]ZÝ
‘\ÊŒŠÊ‹œÜ[Ÿ
JœËXJŠŽŠËŒŠš\Ê
JNÛœÜÚ][Û‹œÙ]
ÜÊ
J™‹
‹˜Û[XŸ
JŠ
ÊŒKŒÊÚ\ÊÊJILJKXÊ
J™ŠKœ›Ý][Û‹œÙ]
KŒL‹
Ñ\Ê‹JŠ	LŠK
NÛ]OJMJËMJ“ÎJÜÊÊŠÊÌÊš\Ê
JJÚ
Œ‹ŒÊJJJ˜ÎÛœØØ[KœÙ]
‹ÚY_KKJ_J___KœÜX›ÛŠŠ^Û]O[™]È™KLMOJË
OOžÛ][™]È™NÙœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^J

ŒN
KÊKœÙ]\ØYÙJÝ
JNÛ][™]ÈYJŠË
JNÜ™]\›ˆ‹™œ\Ý[PÝ[YHLK‹\Ù\‘]KÏZK˜Y
ŠKŸKÏ[‹š[šÏOOH˜ÛÜ\ˆÖÚJˆÙLYˆ‹KŽ
KJˆÙ™˜˜Îˆ‹Ž‹ŒÌŠKJˆÙ™™ÙNH‹KŒLÊWN–ÚJˆÌÙŽ™ˆ‹ŒÎÊKJˆÎY™Ù™ˆ‹ÍKŒÊKJˆÙ™™™™™ˆ‹KŒJWKKLKÏV×KOJË
OOžÛ]XË™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹Z˜\œ˜^KLOXË\Ù\‘]KÎÙ›ÜŠ]Ùˆ
Y›ÜŠ]ÏLNÙÏ›[™ÝÙÊÊÊ^Û]ÛK—OVÜÙËLWKÙ×WKX‹˜ÛÛ™J
KœÝXŠJKO[™]ÈJ^ž‹ž
K››Ü›X[^™J
K›][\TØØ[\ŠJœÊK[™]ÈJJœË
NÙ›ÜŠ]ÈÙ–ÞK—JY›ÜŠ]HÙ–ÛK˜ÛÛ™J
K˜Y
ÊKK˜ÛÛ™J
KœÝXŠÊK‹˜ÛÛ™J
K˜Y
ÊK‹˜ÛÛ™J
K˜Y
ÊKK˜ÛÛ™J
KœÝXŠÊK‹˜ÛÛ™J
KœÝXŠÊWJ^ÚYŠY›[™Ý
\™]\›ŽÙÙŠÊ×OSKžÙŠÊ×OSKžKÙŠÊ×OSKžŸ_XË™Ù[ÛY]žKœÙ]˜]Ô˜[™ÙJ‹ÌÊK›™YYÕ\]OHLNÜ™]\›žÙÜ›Ý\™KXÚÊË
^ÙKœ›Ý][Û‹œÙ]

KKœØØ[KœÙ]
KKJNÛ]XË™˜YOÏÌNÚYŠÖÌK›X]\šX[›ÜXÚ]OKŒÎ
™‹ÖÌWK›X]\šX[›ÜXÚ]OKŽJ™‹ÖÌ—K›X]\šX[›ÜXÚ]OY‹X]™›ÛÜŠ
ŒŠOOO\Š\™]\›ŽÜSX]™›ÛÜŠ
ŒŠNÛ]O[™]ÈJËž‹XËž
ËžLÏÚ
KZËžŒ‹XËžŠK]K›[™Ý

_KÏJËš˜YÏÏËŒJJœOJK‹ËKÊOOžÛ]VÞWNÙ›ÜŠ]OLNÐOÎÐJÊÊ^Û]Ï^K˜ÛÛ™J
K›\œ
‹KÝÊN×Ëž
ÏJX]œ˜[™ÛJ
KKJJ“KËžJÏJX]œ˜[™ÛJ
KKJJ“KËžŠÏJX]œ˜[™ÛJ
KKJJ“Kœ\Ú
Ê_\™]\›ˆœ\Ú
ŠKÏTËK[J™]ÈKKLËËËœÚ^™_JKVØ—NÙ›ÜŠ]OLÞO
Ë™›ÜšÜÏÏÌÊNÞJÊÊ^Û]X–ÌŠÓX]™›ÛÜŠX]œ˜[™ÛJ
JŠ‹›[™ÝLÊJWKÏ]‹˜ÛÛ™J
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
‹ŒÍJJNÞœ\Ú
J‹ËÊ‹‹
ËœÚ^™_JJ‹JJ_Y›ÜŠ]HÙˆÊXJK
___KœÜ\Ú\™ŠŠ^Û]O[™]È™K[™]ÈYJ™]ÈZJŒÍ‹ËJKÜÊˆØ™™XY™ˆ‹ŽLŠJKO[™]ÈYJ™]ÈZJŒMË‹ŒK
KŽJˆÙ™™™™™ˆŠJKÏ[™]ÈYJ™]ÈZJ‹ËŒËJKŠˆÍNŽ™ˆ‹ŒŽ
JNÙ›ÜŠ]ˆÙ–ÝK×J\‹œ›Ý][Û‹žQ\ËÌ‹K˜Y
ŠNÜ™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÙKœ›Ý][Û‹ž\Êß__KœÜXØ\ÙHŠŠ^Û]O[™]È™NÙ›ÜŠ]OLÚONÚJÊÊ^Û]ÏL‹ŒŠÌ‹Ž
š\ÊJK[™]ÈYJ™]ÈZJŒŠËŒÊš\ÊKŠKËJKÜÊILÏÈˆØNYY˜HŽˆˆÙNY˜™™ˆ‹ÌŠJKÏZJ‹ÎÜ‹œÜÚ][Û‹œÙ]
ÜÊÊJ‹ŽMKÊ‹‹XÊÊJ‹ŽMJK‹œ›Ý][Û‹œÙ]
XÊÊJ‹ŒŒ‹[ÜÊÊJ‹ŒŒŠKK˜Y
Š_[][™]ÈYJ™]È
KŒMKKÊKÜÊˆÎ™™ˆ‹ŒÍŠJNÜ™]\›ˆœÜÚ][Û‹žOL‹ŒKK˜Y

KÙÜ›Ý\™KXÚÊ
^ß__KœÜYœ›ÜÝŠŠ^Û]O[™]È™K[™]ÈYJ™]È›ŠK
KŠˆÎY™Ù™ˆ‹ŒÍ
JKO[™]ÈYJ™]ÈJŽKK
KŠˆÙ™™™™™ˆ‹ŠJNÙ›ÜŠ]HÙ–ÝWJXKœ›Ý][Û‹žKQ\ËÌ‹KœÜÚ][Û‹žOKŒŒ‹Kœ™[™\“Ü™\L‹K˜Y
JNÛ]ÏV×KPÜÊˆØÙYY™ˆŠKÏPÜÊˆÙ™™™™™ˆŠNÜ‹™[Z\ÜÚ]™KœÙ]
ˆÍŽ˜NŠKË™[Z\ÜÚ]™KœÙ]
ˆÍÙ˜Œ˜ØÈŠNÙ›ÜŠ]OLØOMØJÊÊ^Û]Ï[™]ÈYJ™]ÈZJŒËK
KILÏÜŽœÊNÙK˜Y
ÊKËœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊKË
^Û]XKœš[™ÎÝœØØ[KœÙ]
JKKœØØ[KœÙ]
JKË™›Ü‘XXÚ

‹JOOžÛ]]JŒ‹ÏY
“X]œÜ\

JËJKÍM
KOJJÌKŽJš\ÊJJJŠKšYÚÏÌJJ•NJKJ
K™Ü›ÝÛÏÌJJŒK‹YËÙ
‹ŠJK[ÜÊ
J™ËXXÊ
J™ÎÙ‹œÜÚ][Û‹œÙ]
‹
Kž
Ø‹KžŠÞ
K[
ÛJ‹‹
K‹œØØ[KœÙ]
JËJš\ÊK
KJŒKJKJËJš\ÊKJJK‹œ›Ý][Û‹œÙ]
ÜÊJJ‹ŒËKXÊJJ‹ŒÊ_J___KœÜ]Ø]™HŠŠ^Û]O[™]È™KLÍOV×KÏ[‹[ŸˆÙ™™™™™ˆ‹SÕ
Û‹[ˆÙ™™™™™ˆ‹‹[ˆÙ™™™™™ˆ‹Ë×JNÙ›ÜŠ]ÏLÜÏÜÊÊÊ^Û]O[™]È™KÏ[™]ÈYJÛKŠNØËœØØ[KœÙ]
‹ŒKËŒ‹JKËœ™[™\“Ü™\LËK˜Y
ÊKK˜Y
JKKœ\Ú
J_\™]\›žÙÜ›Ý\™KXÚÊËKË
^Ü‹[šY›Ü›\Ë˜[YOXK‹[šY›Ü›\Ë™˜YK˜[YO\Ë™˜YOÏÌKK™›Ü‘XXÚ


OOžÛ]YÝ
‘\ÊŒ‹O[ÜÊŠJœËœš[™ËXXÊŠJœËœš[™ÎÚœÜÚ][Û‹œÙ]
KJM‹NJ‹
Ëž
ÝKËžŠÜ
KXÊJK
Kœ›Ý][Û‹œÙ]
ŒÍK‹
KœØØ[KœÙ]
J‹Ëœš[™Ê‹ŒMÊK
ËšYÚJJŠÊËJ“ÎJÜÊJŒLÊÙ
ŒKÊJJKJ_J___KœÜX›YHŠŠ^Û]O[™]È™KVÐÜÊˆÙM˜ÌØHŠKÜÊˆØŽNMŠKŠˆÙ™™ŒŽ‹
WNÙ›ÜŠ]LÜÎÜŠÊÊ^Û]Ï[™]È[ËOMKKŒŠœ‹ÏL‹ËKŒN
œŽÜË›[Ý™UÊXË
KËœ]XY˜]XÐÝ\™UÊXÊ‹J‹ŒÍKÊ‹MKJKËœ]XY˜]XÐÝ\™UÊÊ‹ÍKJ‹Ë
NÛ][™]ÈYJ™]ÈJËŠKÜ‰L—JNÛœ›Ý][Û‹žOKQ\ËÌ‹œÜÚ][Û‹œÙ]

‹LÊJ‹ŒMËKŒË\Š‹ÍJKK˜Y

_[]O[™]ÈYJ™]ÈÛŠŒ‹JKÌ—JNÚKœÜÚ][Û‹œÙ]
‹KJKK˜Y
JNÛ]ÏV×NÙ›ÜŠ]LÜŽÜŠÊÊ^Û]Ï[™]ÈYJ™]È˜ÊŒMŠËŒMŠš\ÊŠJKÜ‰L—JNÙK˜Y
ÊKËœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÛË™›Ü‘XXÚ

KÊOOžÛ]JÊŒKÊÚ\ÊÊJILNØKœÜÚ][Û‹œÙ]

\ÊËŠKKJJŠŠÍJ›
KŒÊÍ
›
ŠK[
JŒÊš\ÊËÊKLKMÊ›
_J___KœÜ]Ú\Ý\ˆŠŠ^Û]O[™]È™KV×KOVÛ‹[ŸˆÍÙXL˜È‹‹[ŸˆØNØŒÙH‹‹[ˆÙXŽ‹ˆÙ™™ŒÙˆ—NÙ›ÜŠ]ÜËK×[Ù–ÖÍKŽKWKÌËŽKKK×WJ^Û]Y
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
NÈ‹JK[™]È
ËKLËÌNL
NÚ˜[œÛ]J‹K
NÛ][™]ÈYJ
NÙœ™[™\“Ü™\LËK˜Y

Kœ\Ú

_[]ÏV×KPÜÊ‹[ˆÙXŽŠNÙ›ÜŠ]ÏLÜÏÍÜÊÊÊ^Û]O[™]ÈYJ™]È˜ÊŒMŠËŒ
š\ÊÊJKŠNÙK˜Y
JKËœ\Ú
J_\™]\›žÙÜ›Ý\™KXÚÊËJ^Ù›ÜŠ]ÈÙˆ
XË[šY›Ü›\Ë˜[YOXNÛË™›Ü‘XXÚ

Ë
OOžÛ]JJ‹Ž
Ú\Ê
JILKXJÊÛ
Œ‹ŒKLKŠÍKŒŠšØËœÜÚ][Û‹œÙ]
ÜÊ
J™‹LÊšXÊ
J™ŠKËœ›Ý][Û‹œÙ]

ŒKŒË
_J___KœÜ\]ŠŠ^Û]O[™]È™KV×KOPÜÊˆØØXLXH‹ŽJKÏPÜÊˆÎ˜LÍÈ‹ŽJK[™]ÈYJ™]È›ŠK
KŽJˆØMMÙH‹ÌŠJNÜ‹œ›Ý][Û‹žKQ\ËÌ‹‹œÜÚ][Û‹žOKŒM‹K˜Y
ŠNÙ›ÜŠ]ÏLÜÏŒŽÜÊÊÊ^Û]O[™]ÈYJ™]ÈŠŒLŠËŒÍŠœËŒLËËM‹ŒJKÉLÚN›ÊNØKœ›Ý][Û‹žKQ\ËÌŽÛ]Ï[™]È™NØË˜Y
JKËœÜÚ][Û‹žOKŒŠËŒLŠœËK˜Y
ÊKœ\Ú
Ê_\™]\›žÙÜ›Ý\™KXÚÊËJ^Û]Ï\Ëœš[™ÎÙKœØØ[KœÙ]
ËKÊK™›Ü‘XXÚ


OO›œ›Ý][Û‹žOXJŠ‹‹KŒJš
JÚ
ŒKŒÊ___KœÜ\Ü\šÜÈŠŠ^Û]O[™]È™KQŠ‹[ˆØÙYY™ˆ‹ŽMJKOV×NÙ›ÜŠ]LÜMŽÜŠÊÊ^Û]Ï[™]ÈYJ™]È[ŠŒËŒËJK
NÙK˜Y
ÊKKœ\Ú
Ê_[]ÏKLNÜ™]\›žÙÜ›Ý\™KXÚÊ‹Ê^ÚYŠX]™›ÛÜŠÊŒŒŠOOO[Ê\™]\›ŽÛÏSX]™›ÛÜŠÊŒŒŠNÛ]O\‹œš[™ßKŒÎÙ›ÜŠ]ÈÙˆJ^Û]SX]œ˜[™ÛJ
JËSX]œ˜[™ÛJ
JKŽØËœÜÚ][Û‹œÙ]
ÜÊ
J˜J“X]œ˜[™ÛJ
KXÊ
J˜J“X]œ˜[™ÛJ
JKËœ›Ý][Û‹œÙ]
X]œ˜[™ÛJ
JËX]œ˜[™ÛJ
JË
KËœØØ[KžKJÓX]œ˜[™ÛJ
JŒKß____K•[OˆHQÕÛ—NÙ[˜Ý[Ûˆ
Š^Û]OQÕÛ‹šÚ[™JŠKYK™Ü›Ý\Ü™]\›žÙÜ›Ý\Ü[™KXÚËYŠ
OO˜]™\œÙJOOžÚK™Ù[ÛY]žI‰ˆZK™Ù[ÛY]žK\Ù\‘]KšÙY\	‰šK™Ù[ÛY]žK™\ÜÜÙJ
KK›X]\šX[Ë™\ÜÜÙJ
_J__]˜\ˆ•OVÖËM‹Í‹NŽKKŒ—KËLËŽKKŽKŒÌ‹ŽMK×KËL‹‹Œ‹ŒKŒL‹K×KËKMK‹ŒKŒKKŒN‹ŒÎWKÌKŒŒKKŽŒÌKKŒ‹‹Œ×KÌ‹ËKŒN‹KŒÍ‹KÌWKÍ‹ŒNÎKKÌ‹KŽL×WNÙ[˜Ý[ÛˆUJÛ‹KK×J^Ü™]\›–ÖËYJ‹Ì‹—KÙJ‹Ì‹—KÙKJ‹Ž—KÙJ‹ËK—KÌË—KËYJ‹ËK—KËYKJ‹Ž—W_Y[˜Ý[Ûˆ•J
^Û]S•K›X\
UJKOV×KV×KOVÈˆÌÍMNÈ‹ˆÍŽMXØH‹ˆØL™™Œ‹ˆØ™YY™ˆ‹ˆÎØÍYH‹ˆÍM˜ÍH‹ˆÌÍMNÈ—K›X\
ÏO›™]È™JÊJNÙ[˜Ý[ÛˆÊËKË
^ÙKœ\Ú
‹‹œË‹‹˜K‹‹˜ÊNÙ›ÜŠ]LÚÎÚ
ÊÊ]œ\Ú
œ‹™Ë˜Š_Y›ÜŠ]ÏLNÜÏ‹›[™ÝÜÊÊÊ^Û]O[–ÜËLWKÏ[–Ü×NÙ›ÜŠ]LÛK›[™ÝÛ
ÊÊ^Û]J
ÌJIXK›[™ÝZVÛNÛÊVÛKVÚKÖÚK
KÊVÛKÖÚKÖÛK
__Y›ÜŠ]ÈÙ–Û–ÌK‹˜]
LJWJ^Û]OVÌŽÖÌVÌ—WNÙ›ÜŠ]ÏLØÏË›[™ÝØÊÊÊ[ÊKÖØ×KÖÊÊÌJI\Ë›[™ÝKVÊÊÌJIZK›[™ÝJ_[][™]È™NÜ™]\›ˆ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJK‹˜ÛÛ\]U™\^›Ü›X[Ê
KÙÎœ‹š[™ÜÎ›Ÿ_Y[˜Ý[ÛˆÕ

^Û][™]È™KÙÎ™Kš[™ÜÎOQ•J
KO[™]ÈYJK™]È[
Ý™\^ÛÛÜœÎˆL[Z\ÜÚ]™NˆˆÌMÌÍˆ‹Ú[š[™\ÜÎ‹›]ÚY[™ÎˆL˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆLKÚYNœÝJJNÚKœ™[™\“Ü™\LÎÛ]ÏV×NÙ›ÜŠ]HÙ–ÌK‹WJY›ÜŠ]ÈÙ–ÖÍ‹WKÍKKÍ×KÌË—WJ^Û]]ØWVØÖÌWK]ØWVØÖÌWWNÛËœ\Ú
ÌKÌWJËŒÍKÌ—KÌKÌWJËŒÍKÌ—J_Y›ÜŠ]HÙ–ËLKWJ^Û]ÏXJŒKLŽÛËœ\Ú
ËKLËŽKËKKMKËKKMKJ‹ŽŒ‹‹ŽJ_[][™]È™NÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJNÛ]Ï[™]ÈÛÊ‹™]ÈšJØÛÛÜŽˆˆÙY™™™ˆ‹˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÜ™]\›ˆËœ™[™\“Ü™\M‹˜Y
KÊKÙÜ›Ý\›‹š[YNˆL_]˜\ˆÕOSX]”JŒ‹UVÖÈ™›Ü™X\›JÈ‹ŒKLWKÈš[™
È‹ŒŒËŒKÈ\\ŠÈ‹ŒÌ‹ŒWKÈ˜Ú\Ý‹KŽKÈšXY‹ËMKÈ\\‹H‹ŒÌ‹NWKÈ™›Ü™X\›KH‹ŒKKÈYÚ
È‹ŒÎÍKÈYÚH‹ŒÎÍKÈœÚ[ŠÈ‹ŒŽKŒ×KÈœÚ[‹H‹ŒŽKŒ×WKO^ØÚ\Ý‹ŒKXY‹ŒMßKO[™]ÈÛŠK
NÛK\Ù\‘]KšÙY\HLÙ[˜Ý[Ûˆ•
‹KJ^Û]Ï[™]ÈYJKŠNÜ™]\›ˆËœ™[™\“Ü™\LLKËœ›Ý][Û‹žOZKËœØØ[KœÙ]
KJ‹Î
KßY[˜Ý[ÛˆU
Š^Û]O[‹\Ù\‘]K˜›Û™\Ë[™]È
ØÛÛÜŽˆˆØNÙ™HŸJKOV×NÛ‹˜]™\œÙJOžÙš\ÔÚÚ[›™YY\Ú	‰šKœ\Ú
Ü\™ÜšYÚ[˜[™›X]\šX[J_JNÛ]Ï[™]È
ØÛÛÜŽˆˆÙY˜™™ˆ‹˜[œÜ\™[ˆL\Üš]NˆLKÜXÚ]N‹ŽMJK[™]È[
ØÛÛÜŽˆˆÍŒXÎYH‹[Z\ÜÚ]™NˆˆÌNMÌˆ‹Ú[š[™\ÜÎN›]ÚY[™ÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŒK\Üš]NˆL_JKÏ[™]È
ØÛÛÜŽˆˆÙ˜™™ˆ‹˜[œÜ\™[ˆLÜXÚ]N‹Ž‹\Üš]NˆL_JKO[™]È
ØÛÛÜŽˆˆÙYÙMÌˆ‹˜[œÜ\™[ˆLÜXÚ]N‹ŽLË\Üš]NˆL_JKÏV×KV×KV×NÙ›ÜŠ]LÙU›[™ÝÙ
ÊÊ^Û]Ù‹KO\UÙKÏYVÙ—NÚYŠYÊXÛÛ[YNÛ]ORVÙ—OÏË\
‹MËZ•
‹JŠOOLÌËNŒK
K
ŠOOLÌ‹ŒNŒKÊKÊÙ
NØ‹œÜÚ][Û‹œÙ]
OOLËŒŒÎŒKOOLËŒŽŒ
K‹š\ÚX›OHLKË˜Y
ŠKœ\Ú
ÚN™Y\Ú˜ŸJNÛ]V×NÙ›ÜŠ]LÝŽÝŠÊÊ^Û]ÏJŠËŒÊ™
J“ÕKÍ‹OZ•
	LÜÎ›ËŒŒJÝ‰LÊ‹ŒÌËŒMÊÊ
ÝŠIM
‹ŒÊNÓKœÜÚ][Û‹œÙ]
X]˜ÛÜÊÊJKJËŒLÊ“X]œÚ[Š
ÝŠŒ‹ŒJKX]œÚ[ŠÊJJKKœ›Ý][Û‹žSX]œÚ[ŠÊJ‹ŽK\]SX]š^

Kœ\Ú
K˜ÛÛ™J
K˜\SX]š^
K›X]š^
J_[]O[™]ÈYJJ
K	LÜÎ›ÊNÞKœ™[™\“Ü™\LLKKš\ÚX›OHLKË˜Y
JKËœ\Ú
ÚN™Y\Úž_JNÙ›ÜŠ]ˆÙˆ
]‹™\ÜÜÙJ
NÚYŠJŒŠJY›ÜŠ]LÝÎÝŠÊÊ^Û]Ï[™]ÈYJKJNÝËœÜÚ][Û‹œÙ]
ŒJÊ‹LJJJŒKŒKJÜ
ŠMKKŽJŠKJŒ‹ŽN
KËœØØ[KœÙ]
ŒLK
‹ËŒŠKËœ›Ý][Û‹žKŠŠ‰LËLNŒJKËœ™[™\“Ü™\LL‹Ëš\ÚX›OHLKË˜Y
ÊKœ\Ú
Ê__\™]\›žÜÚÝÊL
^Ù›ÜŠ]ÚNKY\Úœ[ÙˆÊ\š\ÚX›OYŒ	‰ŠOOL_OßLÊNÙ›ÜŠ]ÚNKY\Úœ[Ùˆ
\š\ÚX›OYOOLßOOL‰‰OOOLÙ›ÜŠ]Ü\KÜšYÚ[˜[œ[ÙˆJ]K›X]\šX[YOOLÏÝœØK›ÜXÚ]OKŽ
™ŽÙ›ÜŠ]HÙˆ
]Kš\ÚX›OYOOL‰‰™ŒKÛÝ[Ê
^Ü™]\›žÙœ›ÜÝ˜Ë™š[\ŠO™›Y\Úš\ÚX›JK›[™ÝÚ[›™š[\ŠO™›Y\Úš\ÚX›JK›[™ÝÜ˜XÚÜÎš™š[\ŠO™š\ÚX›JK›[™Ý_K\ÜÜÙJ
^Ù›ÜŠ]ÛY\Ú™[ÙˆÊYœ™[[Ý™Qœ›ÛT\™[

K™Ù[ÛY]žK™\ÜÜÙJ
NÙ›ÜŠ]ÛY\Ú™[Ùˆ
Yœ™[[Ý™Qœ›ÛT\™[

NÙ›ÜŠ]Ùˆ
Yœ™[[Ý™Qœ›ÛT\™[

NÙ›ÜŠ]Ü\™ÜšYÚ[˜[™Ÿ[ÙˆJY›X]\šX[YŽÙ›ÜŠ]Ù–ÛË‹ËKJY™\ÜÜÙJ
___Y[˜Ý[ÛˆU
‹J^Û][™]È™KOHˆÙXYNØˆ‹ÏHˆÌØL‹HˆÍNŽ‹ÏHˆØ˜ŽN‹OV×NÚYŠYJ^Û][™]ÈŽÚœ\
œ›Ý[™‹KKM‹KŒÍ‹KŒM‹ŽK‹ŒJKœ\
œ›Ý[™‹Ë‹ŒËKÍKŽKKM
Kœ\
˜˜[‹K‹LËKŒÍËŽŽKÌŠKœ\
œ›Ý[™‹‹‹ŒL‹KNNKŒÍKJKœ\
˜ÛÛ™H‹Ë‹‹‹ŒLËŒÌ‹KŒL‹ŒÍKX]”KÌŠNÙ›ÜŠ]Ù–ËLKWJZœ\
˜˜[‹ˆÌYŒÌÌˆ‹
‹LË‹KKŒKŒLËŒLÊNÙ›ÜŠ]LÙÎÙ
ÊÊZ˜˜\ŠËÌKŒKLKM—KÊLÊJ‹ŒKKŒÎKLËŒJËŒŠ“X]˜XœÊLÊWKŒLÊNÝ˜Y
™š[š\Ú

JNÙ›ÜŠ]Ù–ËLKWJ^Û][™]È™KO[™]ÈŽÙ‹œÜÚ][Û‹œÙ]

‹MKŒ‹ŒN
KK˜˜\ŠËÌKÌKŒMKŒLŠKKšJËKŒŽKKŒKËŒËKŒKËŒKKŽKŽ—KÊNÙ›ÜŠ]Ù–ËKŒŒËŒJ]K˜˜\ŠËÌKŒËŒL—KÜKŽÌ—KŒLŠNÙ‹˜Y
K™š[š\Ú

JK˜Y
ŠKKœ\Ú
Š__[]ÏV×NÙ›ÜŠ]Ù–ËLKWJ^Û][™]È‹[™]È‹OJ‹JOO–Ú
˜‹WKJ‹JOO–Ú
Š‹LÊKKŒŒËKKŽNÙšJJKJKJËŒŒËŽ
KJËKŒKL‹ŒŠKJKšJJKJKJËKŒKL‹ŒŠKJKŒNKKŽJKJK‹šJ
ËŒŒËŽ
K
ËËŒLŠK
ŒÍKÌJKÊK‹šJ
ËŒŒËŽ
K
ŒÍKÌJK
ËKŒKL‹ŒŠKÊNÙ›ÜŠ]LØLNØŠÊÊ^Û]X‹ÌLOL‹ŒŠÍKŒJžKLKŽN
Þ
‹ŽËÏ^OLËO]ÏÙŽ™Ï]ÏÜKKŒJÞ
‹Œ‹OKŒ
Þ
‹Œ‹Ï]‹LKŒJÞ
‹OTÊKKŒŒ‹KŒMKŠËŒMÊKÏTÊJËLËKÊKXÚN˜‰LÏOOLÜŽ›ÎÓKšJKÊJËŒÌK
ËŒ‹ŠËŒ
KË
KKšJKËÊJËŒÎKKKŒKÊËŒJK
_[]Ï[™]È™NÙËœÜÚ][Û‹œÙ]

ŠOËŽ‹
KOÌËŽMNŒKŽMËOËK‹KŒLŠNÛ]O[™]È™NÛKœÜÚ][Û‹œÙ]

ŒËŒŒËŽ
KK˜Y
‹™š[š\Ú

JKË˜Y
™š[š\Ú

KJK˜Y
ÊKËœ\Ú
ÙËKJ_\™]\›žÙÜ›Ý\ÛÝYš\™Š‹JOOžÛ]YËšÚ[™ÏYËœ\ÙOÏÌOHHY˜Z\˜›Ü›™K\OOHœ›ÛØ›ŠËŒŒ‹ŒŒÊNŒ\OOH›[™Ø›ŠËŒNKN
NŒO\OOHš[\ÓX]œÚ[ŠÊ“X]”JNŒ\OOHš\Ø›ŠËŒLKMJNŒÏ\OOH˜Ú[™ÙHÌKU›ÊÊNŒO\OOHœÝšZÙT]ZXÚÈØ›ŠËŒÍËŒÍÊNŒÏ\OOHœÝšZÙRX]žHØ›ŠËL‹ŒÍ
NŒ\OOH™ÝX\™ÌNŒO\OOHœ[ˆ‹ÏP_OOHØ[È‹OZ
ŠOÌLÎÊNÙ›ÜŠ]ÚË×[ÙˆÊ^Û][OËŒŠËJ“X]œÚ[Š
ËŽJËŒLŠÊN‹ŒŽJÓX]œÚ[Š
ŒËŒJJ‹ŒK[OËŒLÊ“X]œÚ[Š
ËŽJËŽ
N‹Ž
ÌKÊ˜ŠËJ”KJžK
”ÎÕœ›Ý][Û‹œÙ]
Êž‹ÊŠOËŒN
“X]œÚ[Š
ËŽKKŽ
N‹KŒŠ˜ŠJKËœ›Ý][Û‹œÙ]
KŒJž
ËŠ”ÊŠOËŒŒKŒŠJÐÊŠ
˜ŠËŒÌJ”KŒJžKŒÍŠžKKM
”ËKŒÌŠÊKÊŠKM
˜‹KŠ”
ËÌJž
ËŒÍJžJËÊ”ÊËŒŽJÊJÊÏŒËŠ“N‹ŒNJ“JJËŒ
Š_ZYŠK™›Ü‘XXÚ

Ë
OOžÛ]ÏWÏËÎ
“X]œÚ[ŠJÕ
“X]”JNŒÚËœ›Ý][Û‹žPËLKŒMÊŠOÌNŒ
KKÍÊ˜‹KŠžJËMŠžJKYJ^ÚYŠOOHœ›ÛŠ^Ü™Š‹JNÜ™]\›Ÿ]œ›Ý]V

ÏÓX]œÚ[ŠJJ‹ŒKKŒLNŒ
JËŒJžKŒÌÊ“JË
”ËKŒN
žJËŒMÊŠKœ›Ý]VŠŒ
ŠÊÏËŒÌŠ“X]œÚ[ŠJ‹JNŒ
JK_
œÜÚ][Û‹žJÏWÏËŒŠ“X]˜XœÊX]œÚ[ŠJJN‹ŒÊ“X]œÚ[Š
Œ‹JJ____]˜\žÜÚ[ŽšËÛÜÎ’KN™›KX^œZ[Ž‘ÎKXœÎ[K^‘Õ_OSX]O[Oœ
ÎJKŠJK•O[OŠYJŠKŠ›ŠŠËLŠ›ŠJKŽO^ØÚ\Ýˆš\È‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™X\›HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™X\›HŠÙWKÈYÚŠÙKš\È—KÈœÚ[ˆŠÙKYÚŠÙWKÈ™›ÛÝŠÙKœÚ[ˆŠÙWWJJ_KÝOJ‹JOO–ÛŠ™VÌKVÌWKVÌ—WKJ‹K
OO›‹›X\

KÊOOšJÊVÛ×KZJJ
NÙ[˜Ý[ÛˆJ‹K
^Û]OVÚ]
š\È‹›Ýß˜ÛÝ‹‹š\ËKš\Ë
KYJ˜Ú\Ý‹˜ÛÝ‹‹š\Ë‹˜Ú\ÝKØZ\ÝK˜Ú\ÝJK]
˜Ú\Ý‹˜ÛÝ‹‹˜Ú\ÝKš[\JKYJ˜Ú\Ý‹œÚÚ[ˆ‹
‹˜Ú\Ý‹šXYŒÍJK
‹˜Ú\Ý‹šXYŽ
KK›™XÚÊŒKŒMKK›™XÚËŒJWKÏ^Ú\Î›‹š\ËÚ\Ýš
‹š\Ë‹˜Ú\ÝŒÍJKXYš
‹˜Ú\Ý‹šXYÌŠ_NÙ›ÜŠ]Ü‹×[Ù–ÖËLK‹H—KÌKŠÈ—WJ^Û]OZÝJ‹‹œÚÝ[\ŠKÏZÝJ‹‹™[›ÝÊKZÝJ‹‹Üš\Ý
KZÝJ‹‹YÚ
KZÝJ‹‹šÛ™YJKZÝJ‹‹˜[šÛJKOZ
ËœÛY]™JNÚKœ\Ú
]
\\ˆŠÜË˜ÛÝ‹KÙK˜\›JŒKŒKK˜\›JŒKŒKK˜\›JŒKŒWKŒÊKYJ\\ˆŠÜË˜ÛÝ‹KËK˜\›KK˜\›J‹ŽKŒŠKYJ™›Ü™X\›HŠÜË˜ÛÝ‹ËKK˜\›J‹ŽK˜\›J‹ŽMKŒLŠKYJ™›Ü™X\›HŠÜËœÚÚ[ˆ‹KK™›Ü™KK™›Ü™J‹Ì‹ŒJK]
š[™ŠÜËœÚÚ[ˆ‹ÛÌKÌWKYKš[™
‹ŽÌ—JÙKš[™
‹Œ—KÙKš[™
‹Œ‹Kš[™Kš[™
‹Ì—KŒLŠJNÙ›ÜŠ]LÜÜ
ÊÊZKœ\Ú
YJš[™ŠÜËœÚÚ[ˆ‹ÛÌJÜŠŠLKJJ™Kš[™
‹ŒÌ‹ÌWKYKš[™
ŒKŒËÌ—JÙKš[™
‹Œ×KÛÌJÜŠŠLKJJ™Kš[™
‹KÌWKYKš[™
ŒKŒË]™š[™Ù\ŠŠKKŒLŠ[JLKJJKÌ—JÙKš[™
‹ŠÝ™š[™Ù\Š‹ŒWKKš[™
‹Œ‹Kš[™
‹ŒL‹ŒJJNÚKœ\Ú
YJš[™ŠÜËœÚÚ[ˆ‹ÛÌK\Š™Kš[™
‹ÌWKYKš[™
‹‹Ì—JÙKš[™
‹KÛÌK\Š™Kš[™
‹ŽKÌWKYKš[™
ŒKKÌ—JÙKš[™
ŒKŒWKKš[™
‹Œ‹Kš[™
‹ŒLËŒJKYJYÚŠÜË›Ýß˜ÛÝ‹K›YÊŒKŒMKK›YÊ‹ŽŒÊKYJœÚ[ˆŠÜËœÚ[Ÿ˜ÛÝ‹‹K›YÊ‹ÎK›YÊ‹MKŒMJKYJ™›ÛÝŠÜË˜›ÛÝ‹Ù–ÌKŒ‹–Ì—WKÙ–ÌJÜŠ‹ŒŒMË–Ì—JÛ‹ÙWKŒŒNKŒLŠJKÖÈ\\ˆŠÜ×OXKÖÈ™›Ü™X\›HŠÜ×OXËÖÈš[™ŠÜ×O[ÖÈYÚŠÜ×OZÖÈœÚ[ˆŠÜ×OYÖÈ™›ÛÝŠÜ×OYŸ\™]\›žÙ›Ü›\ÎšK›Ú[Î›ß_]˜\ˆÎOJ‹K^ßJOO–Ú]
šXY‹œÚÚ[ˆ‹‹ËJ™KŒŠ™KMŠ™WKŒŠKYJšXY‹œÚÚ[ˆ‹Û–ÌK–ÌWKKŒÊ™K–Ì—JËŒŠ™WKÛ–ÌK–ÌWKJÌŠÊš˜]ß
JJ™K–Ì—JËŒ
™WKŒÍ
™KŒJ™KŒŠK‹‹–]
OO–Ú]
šXY‹šÛH‹Û–ÌJÚJ‹ŒŠ™K–ÌWJËŒŠ™K–Ì—JËLŠ™WKËŒLÍJ™KŒMJ™KŒLŠ™WKŒJK]
šXY‹œÚÚ[ˆ‹Û–ÌJÚJ‹J™K–ÌWKKŒŠ™K–Ì—KKŒŠ™WKËŒJ™KŒŠ™KŒLŠ™WKŒŠWJK]
šXY‹šÛH‹Û–ÌK–ÌWKJMŠÊš˜]ß
J‹ŠJ™K–Ì—JËJ™WKËŒLÊ™K
ŒMJÊš˜]ß
J‹ŒÍJJ™KŒJ™WKŒJKYJšXY‹œÚÚ[ˆ‹Û–ÌK–ÌWJËŒJ™K–Ì—JËM
™WKÛ–ÌK–ÌWKKŒMÊ™K–Ì—JËŒŠ™WKŒŠ™KŒ
™KŒ
WKNOJ‹‹›ŠOOŠKKË‹ÊOOžÚYŠ[‹š[˜ÛY\Ê‹˜ÛÛ
J\™]\›ˆ[Û]OKJËŒJšÊJŒËŒJÚÊ
Œ‹ŒÊJŒŠJËŒJšÊJŒËÊÝ
ŒKŽJNÜ™]\›žØÛÛœÖÜ‹˜ÛÛK˜ÛÛ™J
K›\œ
ËœÝZ[‹ŒŠ™J
‹‹]
ØJŒK
KÌÊJËŒN
™JKKŠJK›][\TØØ[\ŠÎ
ËŒÊ˜JK\‹ŒJŠKK
__NÞÛ]^Ú\Î–ÌËKK—KÚ\Ý–ÌKMKŒWKXY–ÌKKŽMWKÚÝ[\Ž–ËÌ‹KKWK[›ÝÎ–ÌKÍKËÍKMWKÜš\Ý–Ì‹KKÍKŽKYÚ–ËŒÎËŒKKMWKÛ™YN–ËKKŽMKŒMWK[šÛN–ËKŒÍKKWKÙN‹ÌŸKOVJ‹Ú\Î–ËŒ‹MKL—KØZ\Ý‹‹Ú\Ý‹Œ‹[\–ËŽ‹Œ‹Œ—K™XÚÎ‹Œ‹\›N‹ŒŒ‹›Ü™N‹ŒMK[™‹ŒËYÎ‹ŒßKÜÛY]™N‹ŒŽš[™Ù\Ž‹Œ‹ÝÎˆ˜ÛÝ‹Ú[ŽˆœÚÚ[ˆŸJNÑÛËœÝÛÜÛ™Ï^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËLËŒKKŒKLKŽWKÌËŒK‹‹×WKÙ[‹ŒLMK\ŽžÜÚÚ[ŽˆˆØNXMÎXÈ‹ÛNˆˆÌÌŒL‹ÛÝˆˆÍÙ˜MŽXˆ‹š[NˆˆÙÙÍˆ‹Z\ŽˆˆÌØŒ™Œ˜H‹›ÛÝˆˆÌ˜LŒˆ‹ÝZ[ŽˆˆÌØÌØLÍ‹YÚˆˆØŽX˜XH‹[ˆˆØNXMÎXÈŸK›Ü›\Î–Ë‹‹™K™›Ü›\Ë‹‹–ÌK‹ËK›X\
O•YJš\È‹˜ÛÝ‹ÚÊ
ŒKŒMÊJ‹ŒËËKKJÒJ
ŒKŒMÊJ‹Œ×KÚÊ
ŒKŒMÊJ‹ÎKÍKKJÒJ
ŒKŒMÊJ‹ÍKŒÎŒËŒÍJJKYJš\È‹š[H‹ÌËËKÌ‹—KŒÍ‹ŒLŠKYJ˜Ú\Ý‹š[H‹Ì‹—KÌËËŒWKŒËŒÌ‹ŒJK‹‹•ÎJÌÍKKŽMWKKÚ˜]Î‹Œ_JK]
šXY‹šZ\ˆ‹ÌKŒKK×KËL‹‹MWKŒMJK‹‹–]
O–ÕYJšXY‹šZ\ˆ‹Ý
‹‹KK×KÝ
‹MKË‹KÍWKŒM‹Œ‹ŒMJKYJšXY‹šZ\ˆ‹Ý
‹Œ‹KŒËKKÝ
‹ŒËËŽKKŒ—KŒNŒËŒMJWJK]
šXY‹š[H‹ÌKMKKÍWKË‹ŒMËŒÍKŒŠWK›Ú[Î™Kš›Ú[ËX›Ý™N•ŽKÛ]ÜÎ–×KYÎ–×K™\ÜÎœNJ˜ÛÝ‹š[HŠ__^Û]^Ú\Î–Ì‹ÍKKŽKÚ\Ý–ÌŒÍKŒWKXY–ÌMKKÍWKÚÝ[\Ž–ÌKKMKŒÍWK[›ÝÎ–Ì‹KËWKÜš\Ý–ÌËŒKK‹ŽMWKYÚ–ËŒ‹‹KKÍWKÛ™YN–ËŽ‹KKKŒ—K[šÛN–ËŽ‹ŒÍKKWKÙN‹Í_KOVJ‹Ú\Î–ÌKŒKŽKŽWKØZ\ÝŒKÚ\ÝŒKŒ‹[\–ÌKKKŒMKKŒMWK™XÚÎ‹K\›N‹K›Ü™N‹‹[™‹Œ‹YÎ‹ŸKÜÛY]™N‹ŒKš[™Ù\Ž‹KÝÎˆ™\šÈŸJNÑÛËœÝÛÜX]žO^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËMŒKKŒKL‹Œ×KÍŒK‹‹×WKÙ[‹ŒMK\ŽžÜÚÚ[ŽˆˆØŒÎYÈ‹ÛNˆˆÌŒH‹ÛÝˆˆÍÙŽNNH‹š[NˆˆÙY˜ˆ‹\šÎˆˆÌÙLØÍ‹Z\ŽˆˆÍXMLØÈ‹›ÛÝˆˆÌ˜ŒŒÌŒ‹ÝZ[ŽˆˆÍ˜XMH‹YÚˆˆØÌ˜YXˆ‹[ˆˆØŒÎYÈŸK›Ü›\Î–Ë‹‹™K™›Ü›\ËYJ˜Ú\Ý‹š[H‹ÌKŽMWKÌËŒ‹MWKŒ‹ÎŒMJKYJš\È‹š[H‹ÌËŒKŒWKÌKŒÍKŒL—KÌ‹Œ‹ŒMJK‹‹–]
O–ÕYJ˜Ú\Ý‹š[H‹Ý
‹KKŒKŽKÝ
‹ÍKKKKŒWKŒLËŒLËŒJWJK‹‹•ÎJÌ‹KŽWKŽL‹Ú˜]Î‹Œ_JK]
šXY‹š[H‹ÌKŒËK—KËKŒ‹—KŒJK]
šXY‹š[H‹ËŒKKŒ‹KWKËŒ‹ŒÍ‹M—KŒMJWK›Ú[Î™Kš›Ú[ËX›Ý™N•ŽKÛ]ÜÎ–×KYÎ–×K™\ÜÎœNJ˜ÛÝ‹š[H‹™\šÈŠ__^Û]^Ú\Î–ÌËŒÍKKÚ\Ý–ÌK—KXY–ÌKŽMKÍWKÚÝ[\Ž–ËŽKŒMKK[›ÝÎ–ÌKËËËÍWKÜš\Ý–Ì‹ŒÍK‹ŒËŒÍWKYÚ–Ë‹ËŒMKKÛ™YN–ËKKŽKŒ×K[šÛN–ËKŒÍKŒWKÙN‹L_KOVJ‹Ú\Î–ËŒ‹L‹WKØZ\Ý‹KÚ\Ý‹Œ‹[\–ËŽ‹‹L—K™XÚÎ‹Œ\›N‹ŒË›Ü™N‹ŒMË[™‹ŒËYÎ‹ŒßKÜÛY]™N‹Ì‹š[™Ù\Ž‹KÝÎˆ™\šÈŸJNÑÛËœÝÛÜ˜XÚÏ^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\ÜMK›Þ–ÖËLËKŒKLK×KÌËË‹—WKÙ[‹ŒLMK\ŽžÜÚÚ[ŽˆˆÎY˜LØM‹ÛNˆˆÌŒŒL‹ÛÝˆˆÌ™LØMMH‹š[NˆˆØÎXMXH‹\šÎˆˆÌŒÌŒ™ˆ‹Z\ŽˆˆÌLŒÌ˜H‹›ÛÝˆˆÌXÌNLXˆ‹ÝZ[ŽˆˆÌMÌNYˆ‹YÚˆˆØŒ‹[ˆˆÎY˜LØMŸK›Ü›\Î–Ë‹‹™K™›Ü›\Ë‹‹–ËLKKKKWK›X\
O•YJš\È‹˜ÛÝ‹Ý
‹KËKŒL‹KŒŠ[J
WKÝ
‹Ì‹K‹ŒÌ‹KŒÍJ[J
WKŒÌ‹ŒŒJJK‹‹–ÌK‹×K›X\
Oš]
˜Ú\Ý‹š[H‹ËKŒM‹KKŠKŒKŒLJŠŒJKKŒŠKËŒKŒKŒ×KŒŠJKYJ˜Ú\Ý‹š[H‹ËK‹KMKŒÍWKË‹KMKŒÍWKŒKŒKŒŠKYJ˜Ú\Ý‹™\šÈ‹ËKL‹ËÍKŒ—KËL‹ËÍKŒ—KKKŒJK‹‹•ÎJÌ‹Œ‹ŽKKÚ˜]Î‹ŒŸJK]
šXY‹™\šÈ‹Ì‹Ì‹Œ—KË‹Œ—KŒŠKYJšXY‹™\šÈ‹ËKŒË‹MKKŒ—KËŒË‹MKKŒ—KŒKŒKŒŠK]
šXY‹š[H‹Ì‹Í‹KŒM—KËŒKŒKŒWKŒŠWK›Ú[Î™Kš›Ú[ËX›Ý™N•ŽKÛ]ÜÎ–×KYÎ–×K™\ÜÎœNJ˜ÛÝ‹™\šÈŠ__]˜\ˆ•VÈœÝÛÜÛ™È‹œÝÛÜX]žH‹œÝÛÜ˜XÚÈ—K•[™]ÈÛŠŒ‹JNÒ•\Ù\‘]KšÙY\HLÙ[˜Ý[ÛˆÕ
‹J^Û]U˜Ê‹KßJKO[™]È
ØÛÛÜŽˆˆØÌØÙ˜ˆ‹›ÙÎˆLJKÏQÛÖÛ—K[Ë™›Ü›\Ë™š[\ŠÏO˜Ë˜ÛÛOOHšÛHŠKœÛXÙJŠKÏ[Ëš›Ú[ËšXYO[OOHœÝÛÜÛ™ÈÖÌÍKKŽMKWN›OOHœÝÛÜX]žHÖÌ‹KŽKŽL—N–Ì‹Œ‹ŽWNÝšÚ[™[‹œ›ÛÝ›˜[YO[‹™^Y\ÏV×NÙ›ÜŠ]ÈÙ–ËLKWJ^Û][™]ÈYJ•JNÛœÜÚ][Û‹œÙ]
Ê‹ŒŠ˜VÌ×K\ÖÌKVÌWJËŒJ˜VÌ×K\ÖÌWKVÌ—JËŠ˜VÌ×K\ÖÌ—JK˜›Û™\ËšXY˜Y

K™^Y\Ëœ\Ú

_\™]\›ˆ›\Ý[[˜ÞXÛOSX]œ˜[™ÛJ
J‹™ÛÏL\Lš]LØ\ÏLœÙYYSX]œ˜[™ÛJ
JŽK™œ™YOJ
OOšÛ
JKY[˜Ý[Ûˆ	
‹K
^Û]O[‹˜›Û™\ËÏ[‹šÚ[™[‹›\ÝOO[[Ìœ
ÎJŒK[‹›\Ý
JNÛ‹›\Ý]Û]ÏJKŠOOž
ÊK^
JŠKQÕJ\ŠŠJKOYKÚ[™Û‹Ø\Ï‹MI‰˜OŒI‰Š‹š]LJK‹Ø\ÏXK‹š]\
‹š]\ŠŠÏOOHœÝÛÜX]žHÌ‹ŒŽŒËŒŠJNÛ]Ï[ÏOOHœÝÛÜ˜XÚÈ‹YJK›[Ý™_
NÛ‹™ÛÏXÏÛ‹ŒOÌNŒœÊ‹™ÛËÊK‹\\Ê‹\•JJKLŠNÛ][‹™ÛË[‹\ZÊ‹š]
™›JKO]
Û‹œÙYYÚ‹Œ‰‰Š‹˜ÞXÛJÏ\Šš
ŠÏOOHœÝÛÜX]žHÍKŒŽ˜ÏÌMÎË
JNÛ][‹˜ÞXÛKÏSX]™›ÛÜŠJ‹ÊKOJÊÊŽLKÊO‹ŒÍOÌNŒ
JšÊÎJK
J‹ËYÊJÊJ™›JJŠÏËŒNŒJNÙ›ÜŠ][ˆJZVÞKœ›Ý][Û‹œÙ]

NÛ]XÏÌšÊJŒKŒJNÛ‹˜›ÙKœÜÚ][Û‹žOJÏOOHœÝÛÜX]žHËŒLŽ‹ŒJJ[JÊ
JJš
ËŒÍJ™
ŠÏOOHœÝÛÜX]žHËŽŒKJKKŒÍJ™‹‹˜›ÙKœ›Ý][Û‹žKŒJšÊ
Jš
ŠÏËŒK
KKš\Ëœ›Ý][Û‹žKŒŠ˜‹KŒJ™
ËŒLŠ™‹K˜Ú\Ýœ›Ý][Û‹žKŒ
˜ŠËŒJšÊ
ŒŠJšJÏOOHœÝÛÜÛ™ÈËÍN‹ŠJ™
ËJ™ŠËŒLŠ›KK˜Ú\Ýœ›Ý][Û‹žOKŒLŠšÊ
JšKšXYœ›Ý][Û‹žJÏOOHœÝÛÜÛ™ÈËMN‹ŒÊJ™K
™ŠËŒJ˜‹KšXYœ›Ý][Û‹žOXÏËŒJšÊJ‹ŒÊJËJ›N‹ŒŒŠšÊJ‹ŒÊJŠKZ
JË
›KKšXYœ›Ý][Û‹žKŒN
šÊJ‹JÌJJŠÏËŽŒJJËŒÍJ›NÙ›ÜŠ]ÞW[Ù–ÖÈ‹H‹LWKÈŠÈ‹WWJ^Û]ZÊ
ÊOŒÌ™›JJKÏ[ÏOOHœÝÛÜX]žHÌN‹ŽKO[ÏOOHœÝÛÜÛ™ÈËŒÎ›ÏOOHœÝÛÜX]žHËŒMŽ‹ŒÌŽÚVÈ\\ˆŠÞKœ›Ý][Û‹œÙ]

ÏËN‹ŒÍ
JŠš
‹LK]ÊŒ‹ŒJ™
ËŽMJ™ŠËŒ
˜‹^JŠKKJ™
JKVÈ™›Ü™X\›HŠÞKœ›Ý][Û‹œÙ]
JÏOOHœÝÛÜX]žHËŒMN‹ŒJKKJ™KŒÊœ
]ŠJš
ËŒJšÊJŒKÊÞJK^J‹ŒJKVÈš[™ŠÞKœ›Ý][Û‹œÙ]
ŒJËJ™KJ™‹J‹ŒLŠšÊJŒ‹ŒÊÞJŒŠJNÛ]ÏXÏË]ŽŽÚVÈYÚŠÞKœ›Ý][Û‹žJÏËŽ‹
J”ÊšKŒLŠ™VÈœÚ[ˆŠÞKœ›Ý][Û‹žJÏËLNŒJJŠŒŠœ
J
ÊOŒÌ™›JJJŠÏËLNŒJJJJš
ËŒJ™VÈ™›ÛÝŠÞKœ›Ý][Û‹žKKŒÊ”ÊšYKš\	‰ŠK˜Ú\Ýœ›Ý][Û‹žKŒJ™Kš\
šÊ
ŒÌ
KKšXYœ›Ý][Û‹žŠÏKŒÊ™Kš\
KK›Ü[Œ	‰ˆY	‰ˆY‰‰ŠK˜Ú\Ýœ›Ý][Û‹ž
ÏKŒNKšXYœ›Ý][Û‹ž
ÏKŒŠ_]˜\ˆŽO^ßNÔYŠŽKÔÕÓÔŠ
OO‰Kš[š\ÚÝÛÜYŠ
OO”UKÝ\ÝÛÜYŠ
OOœUKÝÛÜYÚ]SÒÎŠ
OOËXÚÔÝÛÜYŠ
OOš•_JNÝ˜\ˆ	OSØš™XÝ™œ™Y^™JÙš\œÝÝ\ŽŒÍŒX^XÝ]™NŒ‹ÚXÚÔÙXÛÛ™ÎŒKY\‘[˜ÛÝ[\ŽŒLŒÚ[˜Y]\ÎK]ÝÛ”˜Y]\ÎŒ[\˜Y]\ÎŒNZ[‘\Ý[˜ÙNŒNKX^\Ý[˜ÙNN\šÛ™\ÜÎ‹ÍKÚ[˜ÙN‹Œ_JKWÏVÈœÝÛÜÛ™È‹œÝÛÜX]žH‹œÝÛÜ˜XÚÈ—KO[O\[ÙˆOHœÝš[™È‰‰›‹›[™ÝŒ	‰›‹›[™ÝN›J‹JOOŠ[X™\‹š\Ñš[š]JŠ_OOLKÌ
I‰›YKO[O“[X™\‹š\Ñš[š]JŠOÓX]›X^
X]›Z[ŠKS[X™\‹‘TÒSÓ‹ŠJNŒKS[X™\‹‘TÒSÓ‹ÕO[OˆH[‰‰“[X™\‹š\Ñš[š]J‹›ÞXYÙTÙXÛÛ™ÊI‰›‹›ÞXYÙTÙXÛÛ™ÏIK™š\œÝÝ\‰‰›‹™\šÏOOHL	‰›‹›Û“[™OOHL	‰›‹š[“]ÝÛOOHLI‰›‹œØY™OOOHLI‰››
‹˜Ú[\Ý[˜ÙK	K˜Ú[˜Y]\ÊI‰››
‹›]ÝÛ‘\Ý[˜ÙK	K›]ÝÛ”˜Y]\ÊI‰››
‹›[\\Ý[˜ÙK	K›[\˜Y]\ÊNÙ[˜Ý[ÛˆÊŠ^Ü™]\›ˆH[‰‰–J‹šY
I‰“[X™\‹š\Ñš[š]J‹ž
I‰“[X™\‹š\Ñš[š]J‹žŠI‰“[X™\‹š\Ñš[š]J‹™\Ý[˜ÙJI‰›‹™\Ý[˜ÙOIK›Z[‘\Ý[˜ÙI‰›‹™\Ý[˜ÙOIK›X^\Ý[˜ÙI‰›‹›[™OOHL	‰›‹˜ÛX\OOHL	‰›‹š[“]ÝÛOOHLI‰“[X™\‹š\Ñš[š]J‹™\šÛ™\ÜÊI‰›‹™\šÛ™\ÜÏIK™\šÛ™\ÜÉ‰››
‹˜Ú[\Ý[˜ÙK	K˜Ú[˜Y]\ÊI‰››
‹›]ÝÛ‘\Ý[˜ÙK	K›]ÝÛ”˜Y]\ÊI‰››
‹›[\\Ý[˜ÙK	K›[\˜Y]\Ê_Y[˜Ý[ÛˆUJ
^Ü™]\›žÝ™\œÚ[ÛŽŒKÚ[™ˆœÝÛÜYXÙ[Y[‹ØZ]‰K˜ÚXÚÔÙXÛÛ™ËXÝ]™N–×KÙ\šX[Œ_Y[˜Ý[Ûˆ•J‹KOV×KÏV×J^ÚYŠ[Š\™]\›–×NÛ]V×KÏS[X™\‹š\Ñš[š]JJI‰™OŒÓX]›Z[ŠKŒ
NŒÚYŠUÕJ
J\™]\›ˆ‹˜XÝ]™K›[™Ý	‰œ‹œ\Ú
Ý\Nˆ›X]™H‹YÎ›‹˜XÝ]™K›X\
OššY
_JK‹˜XÝ]™OV×K‹ØZ]SX]›X^
‹ØZ]	K˜ÚXÚÔÙXÛÛ™ÊKŽÚYŠ‹˜XÝ]™K›[™Ý
^Û]P\œ˜^Kš\Ð\œ˜^J˜XÝ]™JOÝ˜XÝ]™N–×K]OOžÛ]Z™š[™
ÏO™ËšYOO]KšY
NÜ™]\›ˆ	‰œœ™\Ù[OOHL	‰œ™\šÏOOHL	‰œš[“]ÝÛOOHLI‰››
˜Ú[\Ý[˜ÙK	K˜Ú[˜Y]\ÊI‰››
›]ÝÛ‘\Ý[˜ÙK	K›]ÝÛ”˜Y]\ÊI‰››
›[\\Ý[˜ÙK	K›[\˜Y]\Ê_K[‹˜XÝ]™K™š[\ŠOOˆY
JJK›X\
OOKšY
NÚYŠ‹›[™Ý	‰œ‹œ\Ú
Ý\Nˆ›X]™H‹YÎ™ŸJK‹˜XÝ]™O[‹˜XÝ]™K™š[\Š
K‹ØZ]IK˜Y\‘[˜ÛÝ[\‹‹˜XÝ]™K›[™Ý‹›[™Ý
\™]\›ˆŸZYŠ‹ØZ]SX]›X^
‹ØZ]\ÊK‹ØZ]Œ
‹ØZ]IK˜ÚXÚÔÙXÛÛ™ËJÖÌJOIK˜Ú[˜Ù_P\œ˜^Kš\Ð\œ˜^JJJJ\™]\›ˆŽÛ]O[™]ÈX\Ù›ÜŠ]ÙˆJ]Ê
I‰ˆXKš\ÊšY
I‰˜KœÙ]
šY
NÛ]ÏVË‹‹˜K˜[Y\Ê
WKœÛÜ


OOššY›ØØ[PÛÛ\\™JšY
JNÚYŠXË›[™Ý
\™]\›ˆŽÛ]ZJÖÌWJOŒOÌŽŒNÙ›ÜŠ]LÚ	‰˜Ë›[™ÝÚ
ÊÊ^Û]XËœÜXÙJX]™›ÛÜŠJÖÌŠÚJJ˜Ë›[™Ý
KJVÌK^ÚYˆœÝÛÜYHŠÈ
ÊÛ‹œÙ\šX[Ú[™™WÖÓX]™›ÛÜŠJÖÍ
ÚJJ™WË›[™Ý
WK™žŽ™ž‹Ú]N™šYNÛ‹˜XÝ]™Kœ\Ú
ŠK‹œ\Ú
Ý\NˆœÜ]Ûˆ‹XÝÜŽžË‹‹™Ÿ_JNÙ›ÜŠ]OXË›[™ÝÝKKNÊSX]š\Ý
ÖÝWKžYžÖÝWKž‹YžŠO	‰˜ËœÜXÙJKJ_\™]\›ˆ‹ØZ]IK˜Y\‘[˜ÛÝ[\‹ŸY[˜Ý[ÛˆUJ‹J^ÚYŠ[Š\™]\›ˆLNÛ][‹˜XÝ]™K›[™ÝÜ™]\›ˆ‹˜XÝ]™O[‹˜XÝ]™K™š[\ŠOOšKšYOOYJK‹˜XÝ]™K›[™ÝÊ‹ØZ]IK˜Y\‘[˜ÛÝ[\‹L
NˆL_]˜\ˆŽO^ßNÔYŠŽKÕS“UŠ
OO‘K\šÔ›ØYÎŠ
OO™Úš[šÕ[›]Š
OO™Q‹™[YÚ[›]Š
OO‹Ý\[›]Š
OO’•KÝšZÙU[›]Š
OOšQ‹XÚÕ[›]Š
OO›‘‹[›]ÝYNŠ
OO›Ñ‹[›]Y[ŽŠ
OO’ÕKØ[Õ[›]Š
OO‰_JNÝ˜\ˆOSØš™XÝ™œ™Y^™JÝØ[ÔÙXÛÛ™ÎŒKŒMKš[šÔÙXÛÛ™ÎŒKŒ‹[\ŒßJKNO[O\[ÙˆOHœÝš[™È‰‰›‹›[™ÝŒ	‰›‹›[™ÝNUO[O“[X™\‹š\Ñš[š]JŠI‰›ŒÓX]›Z[ŠLŒŠNŒ•O[O“X]›X^
X]›Z[ŠKŠJKÏJ‹JOO›‹š[˜ÛY\ÊJNÙ[˜Ý[ÛˆNJ‹J^Û][™]ÈÙ]
ÙWJKOVÙWNÙ›ÜŠ]ÏLÛÏK›[™ÝÛÊÊÊY›ÜŠ]ˆÙˆ‹™YÙ\ÖÚVÛ×WJ]š\ÊŠ_
˜Y
ŠKKœ\Ú
ŠJNÜ™]\›ˆ_Y[˜Ý[Ûˆ—ÊŠ^Ü™]\›ˆ‹™YÙ\ÖÛ‹˜]_]˜\ˆÚ[O›‰‰ˆ[‹œ™\Ý[	‰ˆ\Ê‹›]‹˜]
OÛ—ÊŠK™š[\ŠOOˆ\Ê‹›]JJN–×KO[O™Ú
ŠK›[™ÝOOLÙ[˜Ý[ÛˆZ
Š^Û‹›[Ý™O[[‹œ\ÙU[YOL‹œÝ]OTJŠOÈ˜Ø]YÚŽˆØ[ÈŸY[˜Ý[ÛˆWÊ‹J^Û][‹œYÙ\ÖÙWNÝ	‰ˆ\Ê‹›ÜÝ
I‰›‹›ÜÝœ\Ú

_Y[˜Ý[Ûˆ•JÛ[\Î›‹[šÜÎ™KÝ\[š]X[\šÎšOV×_O^ßJ^ÚYŠP\œ˜^Kš\Ð\œ˜^JŠ_‹›[™Ýß‹›[™ÝŒLŽP\œ˜^Kš\Ð\œ˜^JJ_P\œ˜^Kš\Ð\œ˜^JJJ\™]\›ˆ[Û]Ï[‹›X\
O™ËšY
NÚYŠ[Ë™]™\žJNJ_™]ÈÙ]
ÊKœÚ^™HOO[Ë›[™Ý\ÊË
_ËœÛÛYJO–È—×Ü›Ý××È‹œ›ÝÝ\H‹˜ÛÛœÝXÝÜˆ—Kš[˜ÛY\Ê
JJ\™]\›ˆ[Û]SØš™XÝ™œ›ÛQ[šY\ÊË›X\
O–Ù×WJJKÏSØš™XÝ™œ›ÛQ[šY\Ê‹›X\
O–ÙšYNJœYÙJOÙœYÙN›[JJKOSØš™XÝ™œ›ÛQ[šY\Ê‹›X\
O–ÙšY›ØØÝ\[ÏÏÖ×WJJKÏ[™]ÈÙ]Ù›ÜŠ]ÙˆØš™XÝ˜[Y\ÊJJ^ÚYŠP\œ˜^Kš\Ð\œ˜^J
_Y™]™\žJNJJ\™]\›ˆ[Ù›ÜŠ]ˆÙˆ
^ÚYŠËš\ÊŠJ\™]\›ˆ[ØË˜Y
Š__Y›ÜŠ]ÙˆÊXVÙOVË‹‹˜VÙWNÙ›ÜŠ]ÙˆJ^ÚYŠP\œ˜^Kš\Ð\œ˜^J
_›[™ÝOOLŸY™]™\žJOœÊË
J_ÌOOOYÌWJ\™]\›ˆ[Û]Ù‹WOYÜÊ–Ù—KJ_
–Ù—Kœ\Ú
JK–ÝWKœ\Ú
ŠJ_[]VË‹‹›™]ÈÙ]
Ý‹‹šWJWNÚYŠ[™]™\žJOœÊË
JJ\™]\›ˆ[Û]^Ý™\œÚ[ÛŽŒKÚ[™ˆ[›]‹YÎ›ËYÙ\Îœ‹YÙ\ÎœËØØÝ\[Î˜K]›Ë™š[\ŠOˆ\Ê
JK][Ý™N›[\ÙU[YNŒÝ]NˆØ[È‹ÜÝ–×K™\ÝÜ™Y–×K‘K›[\™\Ý[›[NÜ™]\›ˆËœÛÛYJOˆVNJ
KœÛÛYJOœÊ›]ŠJJOÛ[Š™›Ü‘XXÚ
OšWÊ
JKZ

K
_Y[˜Ý[ÛˆÕJŠ^Ü™]\›ˆ[Ÿ‹œ™\Ý[Ö×N›‹šYË™š[\ŠOOˆ\Ê‹›]JJK™›]X\
OO›‹›ØØÝ\[ÏË–ÙW_×J_Y[˜Ý[Ûˆ	J‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹›[Ý™_\ÊÚ
ŠKJOÈLNŠ‹›[Ý™O^Ùœ›ÛN›‹˜]Î™_K‹œ\ÙU[YOL‹œÝ]OHØ[È‹L
_Y[˜Ý[ÛˆQŠ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹›[Ý™_JŠ_\Ê—ÊŠKJ_\Ê‹›]J_NJ‹JK™š[\ŠOœÊ‹›]
JK›[™ÝLOÈLNŠ‹›[Ý™O^Ùœ›ÛN›‹˜]Î™_K‹œ\ÙU[YOL‹œÝ]OH™š[šÈ‹L
_Y[˜Ý[ÛˆŠ‹J^ÚYŠ[Ÿ‹œ™\Ý[\Ê‹šYËJ_Ê‹›]J_[‹™YÙ\ÖÙWKœÛÛYJOOœÊ‹›]JJJ\™]\›ˆLNÛ]YOOO[‹˜]ÙÚ
ŠVÌN›[Ü™]\›ˆ‹›]œ\Ú
JKÊ‹˜]]Z
ŠKL
NŠ‹›[Ý™I‰ŠOOO[‹˜]‹œÝ]OOOHØ[È‰‰™OOO[‹›[Ý™KÊ_JŠOÛZ
ŠN›‹›[Ý™_Z
ŠKL
_Y[˜Ý[Ûˆ‘Š‹J^ÚYŠ[Ÿ‹œ™\Ý[[‹›[Ý™J\™]\›–×NÛ][‹œÝ]OOOH™š[šÈÑK™š[šÔÙXÛÛ™Î‘KØ[ÔÙXÛÛ™ÎÚYŠ‹œ\ÙU[YOSX]›Z[Š‹œ\ÙU[YJÖUJJJK‹œ\ÙU[YOLYKN
\™]\›–×NÛ]ÝÎš_O[‹›[Ý™KÏV×NÜ™]\›ˆ‹œÝ]OOOH™š[šÈ‰‰ˆTJŠI‰œÊ‹›]JI‰–NJ‹JK™š[\ŠOœÊ‹›]ŠJK›[™ÝŒOÊ‹›][‹›]™š[\ŠOœˆOOZJKWÊ‹JKËœ\Ú
Ý\Nˆ™[šÈ‹YšKYÙN›‹œYÙ\ÖÚWKY[Ž–Ë‹‹›‹›ØØÝ\[ÏË–ÚW_×W_JJN›‹œÝ]OOOHØ[È‰‰œÊÚ
ŠKJI‰Š‹˜]ZKËœ\Ú
Ý\Nˆ˜\œš]˜[‹Yš_JJKZ
ŠKßY[˜Ý[ÛˆQŠ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[TJŠ_S[X™\‹š\Ñš[š]JJ_OLÞÚ]ˆL_NŠ‹šSX]›X^
‹šYJK‹šÞÚ]ˆLœ›ÚÙ[ŽˆL_NŠ‹œ™\Ý[H›[\œ›ÚÙ[ˆ‹‹œÝ]OH˜Ø]YÚ‹‹›[Ý™O[[‹œ\ÙU[YOL‹›]VË‹‹›‹šY×K‹œ™\ÝÜ™YVË‹‹›‹›ÜÝK‹›ÜÝV×KÚ]ˆLœ›ÚÙ[ŽˆL™\ÝÜ™N–Ë‹‹›‹œ™\ÝÜ™Y_JJ_Y[˜Ý[ÛˆÑŠŠ^Û]O[ËœÝ]_˜Ø]YÚ‹YOOOH™š[šÈÑK™š[šÔÙXÛÛ™Î‘KØ[ÔÙXÛÛ™ÎÜ™]\›žÚÚ[™™K\ÙN›Ë›[Ý™OÖ•J‹œ\ÙU[YKÝ
NŒ[\Î›Û‹›]›[™ÝÛ‹šYË›[™ÝŒKœ›ÛN›Ë˜]ÏÛ[Î›Ë›[Ý™OËÏÏÛ[[™\˜X›NˆH[‰‰ˆ[‹œ™\Ý[	‰”JŠ__]˜\žÜÚ[Ž“Ü‹ÛÜÎ˜šN›×ËX^œ‘‹Z[ŽœÑ‹XœÎœK\Ý’ÕË^‰ßOSX]Q[Oœ‘ŠÑŠKŠJNÝ˜\ˆŽOJ‹K
OO‹JËŒJ“ÜŠŠŒ‹ŒJÓÜŠJŒKŒÊÝ
JŒKÊJËŒJ“ÜŠ
Œ‹ÊÓÜŠJ‹ŽK[ŠJŒ‹ŒJÌKŒÊKÑJ‹KOH™™\ÜÈŠOO•YJœÚÚ\‹KÓÜŠŠJ‹‹‹Œ‹š
ŠJ‹ŒÍKÓÜŠŠJŒKŒL‹KÍKš
ŠJŒKŒ—KKŒÊNÑÛËšÛÝÏ^ÜØØ[NŒK™[ˆLKÜš\ÜMK›Þ–ÖËLËŒË‹L‹ŒWKÌËŒËLKK‹ŒWWKÙ[‹ŒLMK\ŽžÜ[ˆˆÎŽŽN‹™\ÜÎˆˆÎŽŽN‹YÚˆˆØNXY‹\šÎˆˆÍMXMˆ‹™[NˆˆØNXY‹›ÜÙNˆˆÌMÌMŒY‹X\ŽˆˆØÌØÌ˜ˆ‹ÙXŽˆˆÌMÌMŒY‹Z\ŽˆˆÌYXÌˆ‹X[™NˆˆÌYXÌˆ‹ÝZ[ŽˆˆÌÍÌÌØÈŸK›Ü›\Î–ÕYJœÚÚ\‹™™\ÜÈ‹Ì‹ŒËKŒ—KÌ‹ŒKKŒWKKKŒ‹
K‹‹–ÌK‹ËK—K›X\
O˜ÑŠŠ‹ŽMÍŠËŒËŒ‹ŒÍŠËŒ
Š‰LÊK‰LÏOOLOÈ™\šÈŽˆ™™\ÜÈŠJKYJ˜Ú\Ý‹™™\ÜÈ‹Ì‹ŒËKÌKŒKKŒ‹
K]
˜Ú\Ý‹™™\ÜÈ‹ÌŒÍKKŒWKËŽN‹—KŒÍJKYJ˜Ú\Ý‹™\šÈ‹ÌŒÍKŒÌ—KÌ‹—KŒKŒ‹ŒMJKYJ›™XÚÈ‹™X\ˆ‹ÌKKŒ—KÌKÍKŒÍKŒŒ‹ŒMJK]
šXY‹™X\ˆ‹ÌLŒKWKËË‹L—KŒŠK]
šXY‹šZ\ˆ‹ÌLMKŒŒ—KË‹Œ‹Œ—KŒJK‹‹–]
O–ÕYJšXY‹šZ\ˆ‹ÛŠ‹L‹KÛŠ‹Œ‹ŽK—KŒŒ‹ŒJKYJšZ\ˆ‹šZ\ˆ‹ÛŠ‹‹KŒKŒ×KÛŠ‹Î‹ŒKŒÍKŒ‹ŒËŒJKYJšZ\ˆ‹šZ\ˆ‹ÛŠ‹ŒÍKK‹KŒMWKÛŠ‹KKŒ‹KWKŒÍŒKŒÍJWJKYJšZ\ˆ‹šZ\ˆ‹ÌLŒKKŒ—KÌ‹KŒ—K‹ŒL‹
K‹‹–]

‹JOO–Ú]
\\ˆŠÙK™™\ÜÈ‹ÛŠ‹ŽNŒ‹KŒKËŒËŒÍŒ×KŒJKYJ\\ˆŠÙK™™\ÜÈ‹ÛŠŒKŒKŒKKŒ—KÛŠŒKŽMKKÍKKŒKŒŒËŒŒ‹ŒLŠKYJ™›Ü™X\›HŠÙK™™\ÜÈ‹ÛŠŒKŽMKKËKŒKÛŠŒ‹KŒKŒKŒŒËŒÌËŒJKYJ™›Ü™X\›HŠÙK™X\ˆ‹ÛŠŒ‹‹ŒËŒWKÛŠŒ‹Ì‹ËŒKŒ—KŒMŒLKŒŠK]
š[™ŠÙK™X\ˆ‹ÛŠŒ‹Ž‹Ì‹ŒKËŒMKŒËŒ—KŒ
K‹‹–ËKŒLËKŒKŒKŒL×K›X\

JOO•YJš[™ŠÙK™X\ˆ‹ÛŠŒ‹ŽË‹NŒ
Ý
ŒKŒ×KÛŠŠ‹ŽNKŒJšJKKJËŒM
œJKLK
KŒÍ
Ý
Œ‹ŒWKŒ‹ŒÍ‹ŒÊJKYJš[™ŠÙK™X\ˆ‹ÛŠŒ‹Ì‹‹Ì‹ŒÎKÛŠŒ‹Œ‹‹ŒK—KŒ‹ŒÍ‹ŒÊWJWK›Ú[ÎžØÚ\Ý–Ì‹ŒËKÚÚ\–Ì‹Œ‹K™XÚÎ–ÌKKŒ—KXY–ÌKÍKŒÍKZ\Ž–ÌKËKŒWKØØ\™Ž–ÌKŒWK\–ÌËKŒ×K‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙKÛŠ‹ŽNŒ‹KŒWKÈ™›Ü™X\›HŠÙKÛŠŒKŽMKKÌ‹KŒWKÈš[™ŠÙKÛŠŒ‹Í‹ŽNŒ—WWJJ_KX›Ý™NžÜÚÚ\ˆ˜Ú\Ý‹™XÚÎˆ˜Ú\Ý‹XYˆ›™XÚÈ‹Z\ŽˆšXY‹ØØ\™Žˆ˜Ú\Ý‹\ˆœØØ\™ˆ‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™X\›HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™X\›HŠÙWWJJ_KÛ]ÜÎ–×KYÎ–×K™\ÜÎŠ‹KKËŠOOžÚYŠKÙ™\Üß\šËË\Ý
Ë˜ÛÛ
J\™]\›ˆ[Û]ÏRŽJ‹K
KOXQŠ
‹YJÜÊŒKŠKÌËŠKÏ\–ÛË˜ÛÛK˜ÛÛ™J
K›\œ
‹œÝZ[‹ÌŠ˜JNÜ™]\›ˆÏ‹Œ‰‰˜Ë›][\TØØ[\ŠŽŠKØÛÛ˜Ë›][\TØØ[\ŠŽ
ËŒŠ’ŽJŠŒËŒKJ‹MK
ŒËŒJJK\‹ŒJ’ŽJŠJ‹Ë

___NÙ[˜Ý[Ûˆ[J‹KKË‹ÏLJ^Û]OV×KÏV×KV×KV×KV×NÙ›ÜŠ]ÏLÙÏNÙÊÊÊ^Û]OYËÙJŒŠ›×ÊËŒLÊ“ÜŠÊËŒJœÊK]
›×ËÙJŠKŒJËJœJÜŠÊŒËŒÊJJKZJŠJËMJœJÜŠÊŒL‹ŽNN
œÊJËÉLJJKO[™]È™J–ÙÉ\‹›[™ÝJK›][\TØØ[\ŠŽ
ËŒJœJÜŠÊKŒJJJNÙ›ÜŠ]ÏLÝÏLÎÝÊÊÊY›ÜŠ]HÙ–ËLKWJ^Û]Ï]ËÌËXŠŠKKÍJ”Ê”ÊNÙœ\Ú
ÛKJ”ËJKKœ\Ú

KËœ\Ú
ÜŠJKŒ‹š
JJKœ\Ú
Kœ‹K™ËK˜Š_[]YÊŽÙ›ÜŠ]ÏLÝÏÎÝÊÊÊZœ\Ú
ŠÝÊŒ‹ŠÝÊŒŠÌKŠÝÊŒŠÌ‹ŠÝÊŒŠÌKŠÝÊŒŠÌËŠÝÊŒŠÌŠ_[][™]È™KO[™]È™JKÊNÙ‹œÙ]]šX]JœÜÚ][Ûˆ‹JK‹œÙ]]šX]J››Ü›X[‹™]È™JËÊJK‹œÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJK‹œÙ][™^

NÛ][™]ÈYJ‹ŠNÜ™]\›ˆ™œ\Ý[PÝ[YHLK˜Ø\ÝÚYÝÏHLÛY\Úœ[Ý™JËJ^Ù™›Ü‘XXÚ

Ø‹K—KÊOOžÛ]O]
ËŒLŠžKÏSÜŠŠJ“JØš
ŠJžXš
ŠJ“KSÜŠŠJžÝKœÙ]VŠËÊËŒM
žJ“ÜŠÊŒKÊØŠŒÊKË]ŠžJËŒJ›JžK[JžJžJ‹ŽJËŒJžJ“ÜŠÊŒKŒÊØŠŒŠJ_JKK›™YYÕ\]OHL__]˜\žÜÚ[Ž•šKÛÜÎ”™‹N“‹X^™ÛKZ[Ž’ÎKXœÎ›‹^œ×ßOSX]WÏ[O™ÛJÎJKŠJK—Ï[OŠXWÊŠKŠ›ŠŠËLŠ›ŠJNÑÛË[›]^ÜØØ[NŒK™[ˆLKÛ[ÛÝŒKÜš\Ü›Þ–ÖËL‹ŽKKŒ‹L‹Œ—KÌ‹ŽKLŒ‹‹Œ—WKÙ[‹ŒL‹\ŽžØÛÝˆˆÌŒÌŒŒ˜È‹YÙNˆˆÍMŒ‹ÛNˆˆÌLLÈ‹YÚˆˆÌŒÌŒŒ˜È‹[ˆˆÌŒÌŒŒ˜ÈŸK›Ü›\Î–ÕYJœ›Ø™H‹˜ÛÝ‹Ì‹‹KŒWKÌ‹KŒ—KÌ‹KŒMK
K‹‹–ÌK‹ËWK›X\
O•YJœ›Ø™H‹˜ÛÝ‹ÕšJŠŒKŒJË
J‹K‹™ŠŠŒKŒJË
J‹KÕšJŠŒKŒJË
JŒKŒK‹ŒK™ŠŠŒKŒJË
JŒKŒKKŒMWKŒË‹ŒÊJK]
˜Ú\Ý‹˜ÛÝ‹ÌËŒKKŒL—KÌKŒKŒ‹ÎKJK‹‹–]
O–ÕYJ˜Ú\Ý‹˜ÛÝ‹ÛŠ‹KËKKŒWKÛŠŒKŒÍK‹ŽKŒMWK‹ŒÍŒÊKYJ˜Ú\Ý‹˜ÛÝ‹ÛŠŒKŒ‹ËKŒWKÛŠŒKÍKËKKWKŒM‹ŒËŒLŠKYJ˜Ú\Ý‹˜ÛÝ‹ÛŠ‹ŽKËKŒWKÛŠŒKŒËKÍWKŒMŒËŒLŠWJK]
šXY‹˜ÛÝ‹ÌMKKŒŒ—KËÌ‹ŽÎKŒÊKYJšXY‹˜ÛÝ‹ÌKŒKKŒ×KÌKÍKLWK‹ŒŒÊKYJšXY‹˜ÛÝ‹ÌËÍKŒWKÌËŒËŒ—KŒ‹ËŒÊK‹‹\œ˜^K™œ›ÛJÛ[™ÝŒLK
‹JOOžÛ]YKÌL
ŒŠ“‹OJJÌJKÌL
ŒŠ“‹Ï\O–ÕšJŠJ‹‹
Ô™ŠŠJ‹Ž‹ŒŠËŒŠ”™ŠŠWNÜ™]\›ˆYJšXY‹˜ÛÝ‹Ê
KÊJKŒMKŒMKŒJ_JK‹‹–]

‹JOO–ÕYJ\\ˆŠÙK˜ÛÝ‹ÛŠŒKŒ‹‹ŽKKŒWKÛŠŒ‹KŒWKŒÍ‹ŒŠKYJ™›Ü™HŠÙK˜ÛÝ‹ÛŠŒ‹KŒÍKŒWKÛŠŒ‹ŒÍKŒKWKL‹ŒMJK]
™›Ü™HŠÙKšÛH‹ÛŠŒ‹ŒÎËŽMKŒ—KËŒÍ‹Œ‹ŒÍ—KŒ
WJWK›Ú[ÎžÜ›Ø™N–Ì‹‹KŒWKÚ\Ý–Ì‹‹KŒWKXY–ÌË‹KŒWK‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙKÛŠŒKŒ‹‹ŽKKŒWWKÈ™›Ü™HŠÙKÛŠŒ‹KŒÎŒWWWJJ_KX›Ý™NžØÚ\Ýˆœ›Ø™H‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™HŠÙK\\ˆŠÙWWJJ_KÛ]ÜÎ–×KYÎ–×K™\ÜÎŠ‹KKËŠOOžÚYŠË˜ÛÛOOH˜ÛÝŠ\™]\›ˆ[Û]ÏKJËJ•šJŠŒŠÕšJJŒKŒÊJŒ‹ŒŠÝ
ŒËŒJNÜ™]\›žØÛÛœ‹˜ÛÝ˜ÛÛ™J
K›\œ
‹™YÙKŒJËŒÍ
™ÛJVÌWJJœÊK›][\TØØ[\ŠÊËJœÊK\‹ŒJœß__NÝ˜\ˆ‘J
OO›™]È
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
š[JÙÛÝÊJšÊJNÂˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ŸXJNÙ[˜Ý[Ûˆ×ÊŠ^Û]OU˜Ê[›]‹‹ßJKUŒ
ŠKOYK˜›Û™\ÎÙKœ›ÛÝ›˜[YOH•H[›]‹Kš[OVÛ[JÌK‹‹KMÈˆÌŒYŒŽ‹ˆÌNLNŒ‹ˆÌ˜ŒŽLÍ—KJK[JNKŒL‹ËLËŒ‹ÈˆÌMLMXˆ‹ˆÌŒYŒŽ—KÊWNÙ›ÜŠ]ÙˆKš[JZKœ›Ø™K˜Y
›Y\Ú
NÙK˜ÝY™œÏVÈ‹H‹ŠÈ—K›X\

ŠOOžÛ]O[[JLKKŒËLKŒKÈˆÌŒYŒŽ‹ˆÌMLMXˆ—K
ÙŠNÜ™]\›ˆK›Y\ÚœÜÚ][Û‹œÙ]

OOH‹HËLNŒJJ‹ŒÍKŠKVÈ™›Ü™HŠÙK˜Y
K›Y\Ú
K_JNÛ]ÏYKœÝY™[™]È™K[™]È
ØÛÛÜŽˆˆÌ˜ÌŽÌ‹[Z\ÜÚ]™NˆˆÌÌŒLˆŸJKÏ[™]È
ØÛÛÜŽˆˆÍÍMÈ‹[Z\ÜÚ]™NˆˆÌMLLÌYŸJKOJ‹KÊOOžÛ]O[™]ÈYJŠNÜ™]\›ˆKœÜÚ][Û‹œÙ]
KÊKK˜Ø\ÝÚYÝÏHLË˜Y
JK_NÙ›ÜŠ]LÙNÙ
ÊÊ^Û]XJ™]È
ŒMKKŒ
™ŒKKŒ
™‹ŒMKÊK‹ŒJ•šJ
Œ‹ŒJKKŒJÙ
Œ‹ŒKŒJ”™Š
ŒKÊJNÙ‹œ›Ý][Û‹žKŒÊ•šJ
ŒÊK	‰˜J™]È
ŒMKŒMKŒL‹ÊKË
Œ‹Œ‹
_[]ÏXJ™]ÈŠŽMKŒÍKËÌŠŒKŒŠKËLKŒÍK
NØËœ›Ý][Û‹žKSŠ‹ŒÌNÙ›ÜŠ]Ù–ËLKWJ^Û]XJ™]È
ŒKŒŽJKË
‹Ž‹L‹ŒK
NÙ‹œ›Ý][Û‹žY
‹_YKœÝ[[™]ÈYJ™]ÈÛŠ‹ŽK‹ŽJK‘Š
JKKœÝ[‹œÜÚ][Û‹œÙ]
LKŒÍK
KKœÝ[‹œ™[™\“Ü™\M‹Ë˜Y
KœÝ[ŠKËœÜÚ][Û‹œÙ]
‹ÍKŽMJKK˜›ÙK˜Y
ÊNÛ][™]ÈYJ™]ÈÛŠKM‹LŠK™]È
ØÛÛÜŽˆˆÌLL‹›ÙÎˆL_JJNÛœØØ[KœÙ]
M‹ŽŒÍŠKœÜÚ][Û‹œÙ]
Ž
KKšXY˜Y

KK›[\ÏV×NÛ][™]ÈÛŠŒŒ‹K
NÙ›ÜŠ]LÙNÙ
ÊÊ^Û][™]ÈYJ™]È
ØÛÛÜŽˆˆÙ™˜ÙŽÈ‹˜[œÜ\™[ˆLJJKOY
Œ‹KŒÊËŒÍŠ™Ù‹œÜÚ][Û‹œÙ]
šJJJœ
‹ÍKŽ
Ô™ŠJJœ
ŒKŒKŽKŒÊŠ
œ
JŒÊËŒŠK‹œØØ[KœÙ]ØØ[\ŠJËÊ›ŠšJ
KŒÊJJKKšXY˜Y
ŠKK›[\Ëœ\Ú
Š_\™]\›ˆK™œ™YOJ
OOšÛ
K‹‹–Ë‹‹™Kš[K‹‹™K˜ÝY™œ×K›X\
O™›Y\Ú™Ù[ÛY]žJK‹ËKœÝ[‹›X]\šX[‹‹™K›[\Ë›X\
O™›X]\šX[
JKK›\Ý[[K™ÛÏL_Y[˜Ý[ÛˆÊ‹K^ßJ^Û]O[‹˜›Û™\ËÏ]šÚ[™šYH‹]œ\Ù_Ï[‹›\ÝOO[[Ì™ÛJÎJŒKK[‹›\Ý
JNÛ‹›\ÝYK‹™ÛÊÏJ
ÏOOHØ[ÈÌNŒ
K[‹™ÛÊJŠK\×Ê\ÊŒÊJNÛ]O[‹™ÛËÏ[ÏOOH™š[šÈÜ—ÊŠŒ‹
Jœ—Ê
K\ŠJŒËJNŒ[ÏOOH˜Ø]YÚÌNŒÙ›ÜŠ][ˆJZVÚKœ›Ý][Û‹œÙ]

NÛ‹˜›ÙKœÜÚ][Û‹žOKŒJËŒŒŠ•šJJ‹ŽJKKŽJ›Kœ›Ø™Kœ›Ý][Û‹žKŒJËŒMŠ˜KKŒJ˜ÊËŒŒŠ›K˜Ú\Ýœ›Ý][Û‹žKŒ
•šJJ‹Ž
JËŒJ˜ÊËŒÊ›KšXYœ›Ý][Û‹œÙ]
ŒLŠËŒJ•šJJ‹ŠKKŒJ˜ÊË
›ŒJ•šJJ‹ŒÌÊKŒ
•šJJ‹ÊJKVÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
KŒNKŽJ˜ËŒŠKVÈ™›Ü™JÈ—Kœ›Ý][Û‹œÙ]
KŒKKJ˜Ë
KVÈ\\‹H—Kœ›Ý][Û‹œÙ]
ŒJ•šJJ‹ÊKKJ˜ËŒM
KVÈ™›Ü™KH—Kœ›Ý][Û‹œÙ]
KŒMKKŒŠ˜Ë
K‹œÝY™‹œÜÚ][Û‹œÙ]
‹ÍKKJ˜ËŒMJ•šJJ‹ŽJJËJ˜ËŽMJÌKŠ˜ÊK‹œÝY™‹œ›Ý][Û‹œÙ]
ŒŠ•šJJ‹JJËŠ˜ÊËŒJ˜KKŒ
ËŒJ›
K‹œÝ[‹›X]\šX[[šY›Ü›\Ë˜[YOYK‹œÝ[‹›X]\šX[[šY›Ü›\ËšË˜[YOJŽJËŒMJ•šJJŒÊJJŠKKJ›
K‹œÝ[‹œØØ[KœÙ]ØØ[\ŠJËMJ˜ÊËŒÊ•šJJŒ‹ŒÊJK‹›[\Ë™›Ü‘XXÚ


OOžÚ›X]\šX[›ÜXÚ]OJŒÍJËJ˜WÊJËÊ•šJJŠÊËŒLÊ™
JÙ
ŒŠJJJŠÊÍŠŠ›[\ÏÏÌJOÌNŒ
_JNÙ›ÜŠ]Ùˆ‹š[JZ›[Ý™JJŒKŒKŒÍJØJŒKŒŠNÙ›ÜŠ]Ùˆ‹˜ÝY™œÊZ›[Ý™JKŒÊØJ_Y[˜Ý[Ûˆ—Ê
^Û][™]È™KO[™]È
ØÛÛÜŽˆˆÌØLÙ‹[Z\ÜÚ]™NˆˆÌŒÌLˆŸJK[™]È
ØÛÛÜŽˆˆÍLLXH‹[Z\ÜÚ]™NˆˆÙ™˜ŒÍ‹[Z\ÜÚ]™R[[œÚ]NŒJKOJKËLL
OOžÛ][™]ÈYJKÊNÜ™]\›ˆ‹œÜÚ][Û‹œÙ]

K‹˜Ø\ÝÚYÝÏHL‹˜Y
ŠKŸNÚJ™]È
MKÍKK
KKŒJKJ™]È
ŒLËŒ‹KÊKK‹ŽJKJ™]È
KŒŽŒKŠKKK
KJ™]È
‹ŒÍKŒKŠK‹ŒJKJ™]È
Œ‹Œ‹MKŠKKÊNÙ›ÜŠ]OLØOŽØJÊÊZJ™]È
ŒÍKŒÍKKŒË
KK‹ŒKšJJ“‹ÌÊJ‹™ŠJ“‹ÌÊJ‹
NÛ]Ï[™]ÈYJ™]ÈÛŠ‹ŠK™]È
Ý˜[œÜ\™[ˆL\Üš]NˆLK[šY›Ü›\ÎžÚÎžÝ˜[YNŒ_K™\^ÚY\Žˆ˜\žZ[™È™XÌˆŽÝ›ÚYXZ[Š
^Ý]]ŠŒ‹‹LKŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßH‹œ˜YÛY[ÚY\Ž˜˜\žZ[™È™XÌˆŽÝ[šY›Ü›H›Ø]ÎÝ›ÚYXZ[Š
^Ù›Ø][[™Ý
ŠNÙ›Ø]O\ÝÊX^
‹K‹\ŠKKŠJ‹ŒŠšÎÙÛÑœ˜YÐÛÛÜ]™XÍ
K‹ŽŒÌJNÂˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[‚ŸXJJNÛËœ›Ý][Û‹žKS‹Ì‹ËœÜÚ][Û‹žOKŒL‹ËœØØ[KœÙ]ØØ[\ŠJKËœ™[™\“Ü™\L‹‹˜Y
ÊNÛ]LÏ[[Ü™]\›žÙÜ›Ý\›‹ÜÙJKÊ^Û]\ÏOO[[Ì™ÛJÎJŒKË\ÊJNÜÏXËŠÏJ
K›]ÌNŒ
K\ŠJŠK\×Ê[
ŠK›]ÎN
JJNÛ]\ŠŠŽLÊËŒÊ•šJÊŽJÊKž
JJNÝ™[Z\ÜÚ]™R[[œÚ]OLKJšË›X]\šX[[šY›Ü›\ËšË˜[YOZ__]˜\ˆ˜^ßNÔYŠ˜‹Ð”PÒÑSŽŠ
OO”Ëœ˜XÚÙ[ÝYNŠ
OO“Q‹Ý]œ˜XÚÙ[”›ÛÝŠ
OO˜‘‹š\™Pœ˜XÚÙ[ŽŠ
OOž‹[œ˜XÚÙ[ŽŠ
OOÑ‹Ý\œ˜XÚÙ[ŽŠ
OO™Ñ‹ÝšZÙPœ˜XÚÙ[ŽŠ
OOžQ‹XÚÐœ˜XÚÙ[ŽŠ
OOQ‹Ø]\œ˜XÚÙ[ŽŠ
OO‘ŸJNÝ˜\ˆHœÝXØÙ\ÜÈ‹YH™˜Z[\™H‹WÏHœ[›š[™È‹ÏJLJOOŠØÛØÚÎŒÙYY›ŒK›Ù\ÎžßK˜[Y\Îžß_JKÏJ‹JOO›‹˜›Ø\™››Ù\ÖÙWOÏÏSØš™XÝ˜Ü™X]J[
NÙ[˜Ý[ÛˆQŠŠ^Û]O[‹˜›Ø\™œÙYYŒNÜ™]\›ˆWYOLËWYOŒMËWYOK‹˜›Ø\™œÙYYYOŒ‹˜›Ø\™œÙYYÍŽMMÌŽMŸ]˜\ˆ›O[O™OO›ŠJOÞ’Y‹Ï[O™OO›ŠJOÏÞ	OJ‹‹›ŠOO™OOžÙ›ÜŠ]ÙˆŠ^Û]O]
JNÚYŠHOORYŠ\™]\›ˆ_\™]\›ˆYŸKOJ‹‹›ŠOO™OOžÙ›ÜŠ]ÙˆŠ^Û]O]
JNÚYŠHOO^
\™]\›ˆ_\™]\›ˆNÝ˜\ˆšJ‹K
OOšOOžÛ]ÏZÊKŠNÚYŠ
Ë[[ÏÌ
OšK˜›Ø\™˜ÛØÚÊÌYKN
\™]\›ˆYŽÛ]]
JNÜ™]\›ˆOO^	‰ŠË[[ZK˜›Ø\™˜ÛØÚÊÓX]›X^
JJKŸNÝ˜\ˆWÏJ‹‹‹™JOOOžÛ]OZÊŠKÏYK›X\

‹ÊOOŠÜNœ‹NœßJJK™š[\Š
ÜNœŸJOO“[X™\‹š\Ñš[š]J‹ÙZYÚ
I‰œ‹ÙZYÚŒ
NÚYŠK˜ÚÚXÙHO[[
^Û][Ë™š[™[™^
ÏOœËšOOOZK˜ÚÚXÙJNÚYŠL
^Û]Ü×O[ËœÜXÙJ‹JKO\ËœK››ÙJ
NÚYŠHOORYŠ\™]\›ˆHOO]WÉ‰™[]HK˜ÚÚXÙK_Y[]HK˜ÚÚXÙ_Y›ÜŠÛË›[™ÝÊ^Û]]QŠ
J›Ëœ™YXÙJ

OO›
ÚœKÙZYÚ
KÏLÙ›ÜŠÜÏË›[™ÝLI‰œ[ÖÜ×KœKÙZYÚÊ\‹O[ÖÜÊÊ×KœKÙZYÚÛ]ØWO[ËœÜXÙJËJKÏXKœK››ÙJ
NÚYŠÈOORYŠ\™]\›ˆÏOO]WÉ‰ŠK˜ÚÚXÙOXKšJKß\™]\›ˆYŸNÙ[˜Ý[Ûˆ×Ê‹KLO^ßJ^Ü™]\›ˆ[X™\‹š\Ñš[š]J
I‰Œ	‰ŠK˜ÛØÚÊÏ]
KŠØ›Ø\™™K]Nš_J_]˜\ˆ™[OœÊOOžÙK˜›Ø\™˜[Y\Ëš[[[ŸJK—ÏJ‹K
OO
‹™]K™\Ý[˜ÙKJKÏ[O˜›JOO˜—ÊK‹
JOOJJK—Ï[O˜›JOO˜—ÊK‹
JOOšJJKWÏSJÊJKš
œ™]™X]‹™Šœ™]™X]ŠJJKSJ—ÊŒJKš
™›ÛÝÈ‹Ë™Š™›ÛÝÈŠJJKIJWËJ—ÊLJK™Š™›ÛÝÈŠJK™ŠšÛŠJK[WÊœÝšZÙKXÚÚXÙH‹ÝÙZYÚŒË›ÙN“JÊMŠKš
œÛ[H‹‹ŒË™ŠœÛ[HŠJJ_KÝÙZYÚŒ‹›ÙNš
œ›ÛÝ‹‹ŒË™Šœ›ÛÝŠJ_JKQIJJ›JO›‹™]Kš\Ý]XÚÙY
KŠKWË‹‹™Šœ›ÛÝŠJNÙ[˜Ý[ÛˆXŠLJ^Ü™]\›ˆÊŠ_Y[˜Ý[Ûˆ×Ê‹Ù\Ý[˜ÙN™OLL\Ý]XÚÙYHL_O^ßJ^Ü™]\›ˆ×ÊQ‹‹Ù\Ý[˜ÙN“[X™\‹š\Ñš[š]JJOÓX]›X^
JNŒL\Ý]XÚÙYˆH]JK‹˜[Y\Ëš[[]˜\ˆÏSØš™XÝ™œ™Y^™JÛX^ŒÌ‹X^š\™NŒK[š]X[›ÛÝÎŒËX^›ÛÝÎØ]\”\•[š]‹ŒKX[\•[š]š\™T\•[š]‹ŒKØ[ÔÙXÛÛ™ÎŒKŒÍK›ÛÝÙXÛÛ™ÎŒKŒ‹Û[TÙXÛÛ™Î‹ŽM_JK]O[O“[X™\‹š\Ñš[š]JŠI‰›ŒÓX]›Z[Š‹L
NŒ[O“X]›X^
X]›Z[ŠKŠJNÙ[˜Ý[ÛˆÑŠ‹OLJ^Ü™]\›ˆ\[ÙˆˆOHœÝš[™ÈŸ[‹š[J
_‹›[™ÝŽÛ[žÝ™\œÚ[ÛŽŒKÚ[™ˆ˜œ˜XÚÙ[ˆ‹\˜›Ü’Q›‹”Ë›X^š\™NŒK›ÛÝÎ–ÌK‹×K™^›ÛÝÝ]NˆØ[È‹\ÙU[YNŒ[[ˆ™›ÛÝÈ‹œ˜Z[Ž™XŠJK™\Ý[›[\˜›Ü“ØÚÙYˆL[YˆLK\ÝÜžN›[_Y[˜Ý[ÛˆWÊ‹J^Ü™]\›ˆ‹œ™\Ý[YK‹š\˜›Ü“ØÚÙYHLK‹œ›ÛÝÏV×K‹œÝ]OHØ[È‹‹œ\ÙU[YOL‹š\ÝÜžO^Ú\˜›Ü’Q›‹š\˜›Ü’Q[™[™Î™K[Y›‹œ[YKË‹‹›‹š\ÝÜž__Y[˜Ý[Ûˆ‘Š‹J^ÚYŠ[Ÿ‹œ™\Ý[[‹œ›ÛÝËš[˜ÛY\ÊJJ\™]\›žØÝ]ˆL_NÚYŠ‹œ›ÛÝË›[™ÝTË›X^›ÛÝÊ\™]\›žØÝ]ˆLK[™ÛYˆLNÛ]VÛ‹›™^›ÛÝ
ÊË‹›™^›ÛÝ
Ê×NÜ™]\›ˆ‹œ›ÛÝÏ[‹œ›ÛÝË™š[\ŠOOšHOOYJK˜ÛÛ˜Ø]

KØÝ]ˆL™[[Ý™Y™KÜ›ÝÎ_Y[˜Ý[ÛˆŠ‹J^ÚYŠ[Ÿ‹œ™\Ý[R]JJJ\™]\›žØ\YYˆL_NÛ]R]JJKO[‹šÜ™]\›ˆ‹šSX]›Z[ŠË›X^‹š
Ý
”ËšX[\•[š]
K‹™š\™O]Š‹™š\™JÝ
”Ë™š\™T\•[š]
KØ\YYˆLX[Y›‹šZKš\™N›‹™š\™__Y[˜Ý[Ûˆ‘Š‹J^ÚYŠ[Ÿ‹œ™\Ý[R]JJJ\™]\›žØ\YYˆL_NÛ][‹™š\™NÜ™]\›ˆ‹™š\™O]Š‹™š\™KR]JJJ”ËØ]\”\•[š]
K‹™š\™OOOL	‰Š‹œÝ]OHØ[È‹‹œ\ÙU[YOL
KØ\YYˆL]ZY]Œ	‰›‹™š\™OOOLš\™N›‹™š\™__Y[˜Ý[ÛˆQŠ‹J^Ü™]\›ˆ[Ÿ‹œ™\Ý[R]JJOÞÚ]ˆL_NŠ‹šSX]›X^
‹šR]JJJKÚ]ˆL\ÝÜžN›‹šOOLÐWÊ‹˜™X][ˆŠN›[J_Y[˜Ý[ÛˆÑŠ‹Ý˜[YÝ™OHLKÙYY]˜Z[X›NHL_O^ßJ^Ü™]\›ˆ[Ÿ‹œ™\Ý[‹™š\™OŒY_]ÞÜ[YˆL_NŠ‹œ[YHLÜ[YˆLÛÛœÝ[YTÙYYŒK\ÝÜžNWÊ‹œ™\ÝÜ™YŠ_J_Y[˜Ý[ÛˆQŠ‹K
^Û]OV×NÚYŠ[Ÿ‹œ™\Ý[[‹™š\™J\™]\›ˆNÛ]ÏS[X™\‹š\Ñš[š]JJI‰™OŒÓX]›Z[ŠLŒJNŒÙ›ÜŠ‹˜œ˜Z[ÏÏYXŠJNÛÏŒYKNÊ^Û][‹œÝ]OOOHØ[ÈÔËØ[ÔÙXÛÛ™Î›‹œÝ]OOOHœ›ÛÝÔËœ›ÛÝÙXÛÛ™Î”ËœÛ[TÙXÛÛ™ËÏSX]›Z[ŠË‹[‹œ\ÙU[YJNÚYŠ‹œ\ÙU[YJÏ\ËËO\Ë‹˜œ˜Z[‹˜ÛØÚÊÏ\Ë‹œ\ÙU[YO‹LYKN
Xœ™XZÎÛ‹œ\ÙU[YOLÛ]O[‹œÝ]NØOOOHœ›ÛÝÚKœ\Ú
Ý\Nˆœ›ÛÝ‹YÎ–Ë‹‹›‹œ›ÛÝ×K›Û›][ˆLJN˜OOOHœÛ[H‰‰šKœ\Ú
Ý\NˆœÛ[H‹Ý™[™Ý‹JÛ‹™š\™J‹K›Û›][ˆLJK‹š[[]×Ê‹˜œ˜Z[‹Ù\Ý[˜ÙNË™\Ý[˜ÙOÏÌL\Ý]XÚÙY˜HOOHØ[ÈŸJK‹œÝ]O[‹š[[OOHœ›ÛÝŸ‹š[[OOHœÛ[HÛ‹š[[ˆØ[ÈŸ\™]\›ˆ_Y[˜Ý[ÛˆQŠŠ^Û]OH[Ÿ‹œ™\Ý[‹™š\™OOOLÈšYHŽ›‹œÝ]KYOOOHœ›ÛÝÔËœ›ÛÝÙXÛÛ™Î™OOOHœÛ[HÔËœÛ[TÙXÛÛ™Î”ËØ[ÔÙXÛÛ™ÎÜ™]\›žÚÚ[™™K\ÙN›ÝŠ‹œ\ÙU[YKÝ
NŒš\™N›Ë™š\™OÏÌ]ZY]ˆH[‰‰›‹™š\™OOOLØÚÙYˆH[‰‰›‹š\˜›Ü“ØÚÙY_]˜\žÜÚ[ŽÛ‹ÛÜÎœŒKNœÌKX^žZZ[ŽšX‹XœÎ›ÌK^•Ë\Ý“WßOSX][OžZ
XŠKŠJK™[OŠUŠŠKŠ›ŠŠËLŠ›ŠJK™J‹KKË‹ËOLÏHœ›ÛÝŠOOžÛ]V×KYK›X\

‹ÊOOÝ×K]ŠKSWÊ‹‹™
KOY›X\
O‹ÙŠK[ÌJVÌWJOŽÖÝVÌ—K]VÌWN–ÌKKÏ\œ™YXÙJ
‹ËJOOŠÝÊVÓWK
KO\›X\

‹ÊOO‹YÊVÝ×JKSWÊ‹‹›JK[K›X\
O‹ØŠKOVÝVÌWJžÌ—K]VÌ—JžÌWKVÌ—JžÌK]VÌJžÌ—KVÌJžÌWK]VÌWJžÌWNÙ›ÜŠ]LÝŽÝŠÊÊ^Û]ÏSOOžÛ]ÏSKÍË]‹ÜŠŒŠœÌJÔÊœÊŒŠœÌJØKOJVÌJÊVÌWKZVÌJJ”ÊJŠJËŒN
ÛŠJŒKŽJÝŠŒ‹ŒÊJNÜ™]\›–ÌK—K›X\
ÏO™V××JÙ××J”ÊÊ××JœŒJ
JÞV××JÛŠ
JJJ_NÙ›ÜŠ]OLÓOÎÓJÊÊ[œ\Ú
YJ‹‰LÏOOLÈ™\šÈŽ˜ËÊJKÊJÌJKÖÌJÊÖÌWK[ÖÌJJ“KÍËÖÌJÊÖÌWK[ÖÌJJŠJÌJKÍËŒMŠJ_\™]\›ˆNÑÛË˜œ˜XÚÙ[^ÜØØ[NŒK™[ˆLKÜš\ÜŒÌ›Þ–ÖËM‹ŒKKŒKLËŽWKÍ‹ŒKLË‹WKÙ[‹Œ‹\ŽžÜ›ÛÝˆˆÍ˜LM‹\šÎˆˆÍŒÍŒ™H‹[NˆˆÎMÎMXH‹[šÎˆˆÍÙŒ‹ÛNˆˆÌLŒŒH‹[ˆˆÍ˜LM‹YÚˆˆÎMÎMXHŸK›Ü›\Î–ÕYJš\È‹™\šÈ‹ÌŽK—KÌ‹Œ‹K—KŽMKŽJK‹‹“™Šš\È‹ÌŒËK—KÌ‹‹KWKÌKŽWKËŒÌ‹Œ×KK
K‹‹–]
O–ÌK‹ËK™›]X\
OOžÛ]M‹ÊÙJ‹Ì‹OLKŒÍJËŒŒŠ™KKŒJ™J™KÏ\O–ÛŠÛŠŠœÌJJšK
ËŒÍJÛŠŠŒ‹ŒŠKKÍJÊK\ŒJŠœÌJJJŒKŒLŠËŒJ™WNÜ™]\›–ÌK‹ËK›X\
O•YJ˜Ú\Ý‹ILÈœ›ÛÝŽˆ™\šÈ‹Ê‹ÍK
KÊ
ŠÌJKÍK
KŒ‹KŒŠœ‹ŒNKKŒŠœ‹ŒM
J_JJK‹‹“™Š˜Ú\Ý‹Ì‹Œ‹KŽMWKÌLKMWKËŒÎWKËŒÍŒÍKËJK]
˜Ú\Ý‹œ›ÛÝ‹ÌLŒËKÌ‹Œ‹ŽKŒWKJK‹‹“™Š˜Ú\Ý‹ËL‹KLŒ‹KŒWKÌ‹KLŒ‹KŒWKËŒ‹Œ—KËŒËŒ×KŽKŠKYJšXY‹œ›ÛÝ‹ÌLŒË×KÌLK—KŒ‹MK
K]
šXY‹œ›ÛÝ‹ÌL‹‹WKËÎŽMKŽ—KŒÍJKYJšXY‹œ[H‹ÌLŽMKËŒKÌL‹ËŒÍKŒMKŒŒKŒLŠK‹‹–]
O–ÕYJšXY‹™\šÈ‹ÛŠ‹ŒMKLKŒMKËŒWKÛŠ‹ÍKLKŒK‹ÍWKŒ‹ŒMŒLŠK]
šXY‹šÛH‹ÛŠ‹ŒÍLŽ‹ËŒWKËŒŒËŒ‹ŒKŒJKYJšXY‹œ›ÛÝ‹ÛŠ‹Œ‹LŒ‹‹ÍWKÛŠ‹ŽMKK‹ŽWKŒMKŒËŒ
KYJšXY‹™\šÈ‹ÛŠ‹ŒÍ‹KŽMK×KÛŠ‹Œ‹ŒÍKËŒMWKŒLËŒËŒŠKYJšXY‹œ›ÛÝ‹ÛŠ‹ŒL‹KŽKËŒL—KÛŠ‹ŒŒ‹ÍKËŒ×KŒLKŒËŒJKYJšXY‹œ›ÛÝ‹ÛŠ‹Œ‹LÍK‹Œ×KÛŠŒKŒKLŒ‹‹ŒWKŒËŒKŒŠWJKYJšXY‹œ›ÛÝ‹ËKŒ‹LŒ‹‹Ì—KËŒ‹LŒ‹‹Ì—KŒÍŒÍŒJK]
šXY‹šÛH‹ÌLŒKËŒL—KËŒÍ‹ŒLËŒ—KŒJK‹‹–]

‹JOO–Ë‹‹“™Š\\ˆŠÙKÛŠŒ‹ŒËLŒKKÛŠŒËËËŒKŒ×KË‹ŒÍKËŒÌ‹Œ×K‹ŠK‹‹“™Š™›Ü™HŠÙKÛŠŒËËËŒKŒ×KÛŠ‹Ë‹KŒWKËŒÎ—KËŒŽŒ×KËŠŒŠK]
š[™ŠÙKœ›ÛÝ‹ÛŠKËŒ‹KŒWKËŒ‹‹Œ—KŒÊK‹‹–ËLKKKKKKWK›X\

JOO•YJš[™ŠÙKILÈ™\šÈŽˆœ›ÛÝ‹ÛŠÊÝ
‹ŒK‹ŽKKWKÛŠÍJÝ
‹Œ‹ŽMJËŒJ›ÌJ
KKŽJËŒJŠKK[ÌJ
JWKŒŒ‹ŒËŒJJKYJš[™ŠÙKœ[H‹ÛŠŒËËŒKK—KÛŠŒËŽKŽK‹Œ—KŒ‹ŒËŒJK‹‹“™ŠYÚŠÙKÛŠ‹ŽËK—KÛŠŒKK‹‹Œ×KËŒÍ—KËŒÍ‹Œ×KKŠK‹‹“™ŠœÚ[ˆŠÙKÛŠŒKK‹‹Œ×KÛŠŒK‹KKŒ×KËŒÍŒÍ—KËŒËŒŽKKŠŒÊK‹‹–ËLKK—K›X\
O•YJ™›ÛÝŠÙK™\šÈ‹ÛŠŒK‹KŒ—KÛŠŒKŠÝ
‹MJ›‹ŒL‹KKŒÊ›ÌJ
KJOOLÌKŽNŒ
WKŒÌ‹ŒŒŠJWJKYJ˜Ú\Ý‹œ[šÈ‹ÌK‹LKWKÌLK‹L‹ŒWKŒŒNŒŠWK›Ú[ÎžÚ\Î–ÌKŒ‹K—KÚ\Ý–Ì‹K—KXY–ÌLŒË×K‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙKÛŠŒ‹ŒËLŒKWKÈ™›Ü™HŠÙKÛŠŒËËËŒKŒ×WKÈš[™ŠÙKÛŠ‹Ë‹KŒWWKÈYÚŠÙKÛŠ‹ŽËK—WKÈœÚ[ˆŠÙKÛŠŒKK‹‹Œ×WKÈ™›ÛÝŠÙKÛŠŒK‹KKŒ×WWJJ_KX›Ý™NžØÚ\Ýˆš\È‹XYˆ˜Ú\Ý‹‹‹“Øš™XÝ™œ›ÛQ[šY\Ê]

‹JOO–ÖÈ\\ˆŠÙK˜Ú\Ý—KÈ™›Ü™HŠÙK\\ˆŠÙWKÈš[™ŠÙK™›Ü™HŠÙWKÈYÚŠÙKš\È—KÈœÚ[ˆŠÙKYÚŠÙWKÈ™›ÛÝŠÙKœÚ[ˆŠÙWWJJ_KÛ]ÜÎ–×KX™\Î–Ë‹‹–]
O–ÌK‹ËK›X\
OOžÛ]M‹ŠÙJŒKŒMKOLKÊËŒÍJÛŠJŒKŒŠËŠNÜ™]\›žØ›Û™Nˆ˜Ú\Ý‹Î™ILÈˆÍ™MÌÙˆŽˆˆÎH‹Î–ÖÛŠ‹ŒKLKËKŒJ™KŒM×KÛŠšJ‹ÍK
ËŒMKL‹ŒKKŒJ™KŒMWKÛŠšJŒKŒMK
ËÍKL‹KŒJ™KŒL×KÛŠšJŒKŒK
ÌKJËŒJÛŠJŒ‹ÊÛŠKLK‹KŒJ™KŒWW__JJK‹‹\œ˜^K™œ›ÛJÛ[™ÝŒLßK
‹JOOžÛ]JKÌL‹KJJŒ‹‹OL‹ŒŠÌKŒJ›ÌJÛŠJŒJJKÏ]ÛŠ
J‹ËLLKŒJÜŒJ
J‹NÜ™]\›žØ›Û™NˆšXY‹Î™ILÈˆÍLØLÌHŽˆˆÍYLØˆ‹Î–ÖÛË‹‹ŒMWKÛÊŒKËŠËÍKKKŒLWKÛÊŒ‹ŒÊËŒÊÛŠJKŠÌKŒJË
ÛŠJŒŠKŒ‹Œ×KÛÊŒ‹ŠËJÛŠJŒKŒÊKŠËŽJËÊÛŠJŒ‹ŠKKZKLKŒ—W__JK‹‹\œ˜^K™œ›ÛJÛ[™ÝŽ_K
‹JOOžÛ]JKÎKJJŒ‹O]ÛŠ
JŒKŒËÏLLŠËJœŒJ
JËŒÊÛŠJŒÊNÜ™]\›žØ›Û™NˆšXY‹ÎˆˆÍLØLÌH‹Î–ÖÚKËKŒ×KÚJŒKŒÊËŒŠÛŠJJKÊË‹ŒËŒWKÚJŒKJË
ÛŠJŒŠKÊËÍJË
ÛŠJKK‹ŒMWW__JWKYÎ–×K™\ÜÎŠ
OO›[NÙ[˜Ý[ÛˆÑŠ
^Û]V×KOV×KV×KOV×NÙ›ÜŠ]LÜMŽÜŠÊÊY›ÜŠ]ÈÙ–ËLKWJ^Û]O\‹Í‹ÏKŒÍ
ÛŠJœÌJJŠ‹Ž
ŠKKŒJ˜JNÛ‹œ\Ú
Ê˜ËJŒKŒMKŒJÛŠJŒ‹
KJÏÌ‹ŒŠJKKœ\Ú
Ê‹ŒKJNÛ]\ÏÌN‹ÍNÝœ\Ú
ŒÍŠ›ÌŠ›Œ
›
_Y›ÜŠ]LÜŽÜŠÊÊY›ÜŠ]ÏLÜÏŽÜÊÊÊ^Û]O\ŠŒÊÜÎÚKœ\Ú
KJÌKJÌËJÌKJÍJÌÊ_[]Ï[™]È™NÜ™]\›ˆËœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J‹ÊJKËœÙ]]šX]J››Ü›X[‹™]È™JKÊJKËœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJKËœÙ][™^
JK™]ÈYJË™]È
Ý™\^ÛÛÜœÎˆLÚYNœÝ[Z\ÜÚ]™NˆˆÌXÌØLLŸJJ_Y[˜Ý[Ûˆ×ÊŠ^Û]OU˜Ê˜œ˜XÚÙ[ˆ‹‹ßJKYK˜›Û™\ÎÙKœ›ÛÝ›˜[YOH“Ûœ˜XÚÙ[ˆŽÛ]OV×KÏV×KV×KÏV×NÙ›ÜŠ]ÏLØÏŽØÊÊÊ^Û]XÊŒ‹XËÍKKŽMJ“X]œÜ\
KJ
Œ‹LJJŠŒŠJŠMJËJ›ÌJÛŠÊËÊJJK]ÛŠ
J™OKJÚ
ŒËKMJÜŒJ
J™
‹ŽÏKŒJËŒLÊ›ÌJÛŠÊŒËŒJJKOZK›[™ÝÌÎÙ›ÜŠ]Ø‹W[Ù–ÖÌKKÌKKÌWKËLKKÌLWKÌLKWJ^ÚKœ\Ú
ŠØŠ™ËJÞ
™ÊŒKŒË
ÞJ™ÊKËœ\Ú
‹JNÛ]^ŒÌN‹NÜËœ\Ú
KÊ‹MJŠ‹Œ
Š_Y›ÜŠ]Ø‹W[Ù–ÖÌ‹WKÌË—KÌ×KÌKKÍKK—KÍK‹×KÍKËKÍKWWJ\‹œ\Ú
JØ‹JÞJÞJ_[]O[™]È™NÜ™]\›ˆKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJKKœÙ]]šX]J››Ü›X[‹™]È™JËÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JËÊJKKœÙ][™^
ŠKK˜ÛØ[[™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆL[Z\ÜÚ]™NˆˆÙ™XLLˆ‹[Z\ÜÚ]™R[[œÚ]N‹ŽJJK˜Ú\Ý˜Y
K˜ÛØ[
KK›YÚ[™]È›ÊˆÙ™ØL˜È‹ŒM‹ŠKK›YÚœÜÚ][Û‹œÙ]
‹KŒŠK˜Ú\Ý˜Y
K›YÚ
KK™^Y\ÏVËLKWK›X\
ÏOžÛ][™]ÈYJK˜ÛÛ™J
KK˜ÛØ[›X]\šX[
NÜ™]\›ˆ™Ù[ÛY]žKœÙ]˜]Ô˜[™ÙJ
K™Ù[ÛY]žK˜[œÛ]JZVÌKZVÌWJËŒL‹ZVÌ—JKœØØ[KœÙ]ØØ[\ŠJKœÜÚ][Û‹œÙ]
Ê‹ŒÍL‹‹LŠKšXY˜Y

KJKK›XYWÑŠ
KK›XY‹œÜÚ][Û‹œÙ]
ÍKKKKŽJKK›XY‹œ›Ý][Û‹œÙ]
KKKKJKšXY˜Y
K›XYŠKK™œ™YOJ
OOšÛ
KK˜ÛØ[›X]\šX[K›XY‹›X]\šX[
KK›\Ý[[K™ÛÏLK™š\™OLKK˜ÞXÛOL_Y[˜Ý[Ûˆ×Ê‹K^ßJ^Û]O[‹˜›Û™\ËÏ]šÚ[™šYH‹]œ\Ù_Ï[‹›\ÝOO[[ÌžZ
XŠŒKK[‹›\Ý
JNÛ‹›\ÝYNÛ]OJK‹
OO›JÊ‹[JJŠKUÊ\Êž
JNÛ‹™ÛÏXJ‹™ÛËÏOOHØ[ÈÌNŒÊK‹™š\™OXJ‹™š\™K™š\™OÏÌKK
K‹˜ÞXÛJÏ\ÊŒ‹ŒÊ›‹™ÛÎÛ]Ï[‹™ÛË[‹˜ÞXÛK[‹™š\™K[ÏOOHœ›ÛÝÐ™ŠŠŒ‹JJ™Š
K\ŠJŒÊNŒ[ÏOOHœÛ[HÐ™ŠŠŒ‹
JŠKP™Š
‹KMJJŽJJNŒO[ÏOOHœÛ[HÐ™Š
‹KMJJŽJJ™Š
K\ŠJŒÊNŒÙ›ÜŠ]H[ˆJZVÛWKœ›Ý][Û‹œÙ]

NÛ‹˜›ÙKœÜÚ][Û‹žOKŒJ›ÌJÛŠ
JJ˜ËKŠ™KJK‹˜›ÙKœ›Ý][Û‹žKŒJÛŠ
J˜ËKš\Ëœ›Ý][Û‹žKŒJËŒN
™
ËŒMJKKŒLŠ™‹K˜Ú\Ýœ›Ý][Û‹žKŒM
ËŒJÛŠJ‹ŽJJË
™KŠ™ŠËJKK˜Ú\Ýœ›Ý][Û‹žOKŒJÛŠ
J˜ËKšXYœ›Ý][Û‹œÙ]
KŒLŠËŒJÛŠJ‹MJJËŒŠŠKZ
KKŒJ™ŒN
ÛŠJ‹ŒÌJKŒÊÛŠJ‹ÊJNÙ›ÜŠ]ÛK—[Ù–ÖÈ‹H‹LWKÈŠÈ‹WWJ^Û]]ÛŠ
ÊŒÌœÌJJNÚVÈ\\ˆŠÛWKœ›Ý][Û‹œÙ]
KŒÍJž
˜ËKMJ™L‹ŒJ™‹KŒÍJKXŠŠŒLŠËŒLŠ™KŒJ™ŠJKVÈ™›Ü™HŠÛWKœ›Ý][Û‹œÙ]
KŒL‹KŒÍJ™K
™‹XŠ‹ŒŠKVÈš[™ŠÛWKœ›Ý][Û‹œÙ]
ŒMJÛŠJ‹Ž
ØŠJËJ™
KVÈYÚŠÛWKœ›Ý][Û‹žKŒÊž
˜ËKŒL‹VÈœÚ[ˆŠÛWKœ›Ý][Û‹žK
žZ
ŒJ
ÊŒÌœÌJJJJ˜ÊËŒLŠËŒŠ™VÈ™›ÛÝŠÛWKœ›Ý][Û‹žKKŒŠž
˜ß[]Z
ŠÍJËŒN
ÛŠJËŒÊJËŒLŠÛŠJŒL‹ŒJÌJJNÛ‹˜ÛØ[›X]\šX[™[Z\ÜÚ]™R[[œÚ]OLKŒJœ‹˜ÛØ[›X]\šX[˜ÛÛÜ‹œÙ]ØØ[\ŠŒLŠËŽ
š
K‹›YÚš[[œÚ]OMÌ
œÛ]ÏP™ŠKZ
ŒKŠNÛ‹›XY‹œØØ[KœÙ]ØØ[\ŠZ
ŒKÊJK‹›XY‹œ›Ý][Û‹žKKJËŒLŠÛŠJŒKÊ_]˜\ˆÑ[[Ù[˜Ý[ÛˆWÊ
^Û][™]È™KOTÑŸVÈˆÍ˜LM‹ˆÍLØLÌH‹ˆÎH—K›X\
O›™]È
ØÛÛÜŽœŸJJKV×NÙ›ÜŠ]LÜÎÜŠÊÊ^Û]ÏV×KV×NÙ›ÜŠ]LÙNNÙŠÊÊ^Û]OY‹ÎK\ŠŒ‹ŒJÝJÏKMJŠK]JJŠK]J‹
KOKŒÍ
ŠK]JJŠ‹Ž
ËŒ‹]ÛŠ
J™ÊÝJJŒKK\ŒJ
J™ËO]JKŒ‹KÙ›ÜŠ]LÝŽÝŠÊÊ^Û]Ï]‹ÍŠŒŠœÌNØËœ\Ú
ŠÜŒJÊJ›KJËŒÊ›JÛŠÊŒŠK
ÝÛŠÊJ›J__Y›ÜŠ]LÙNÙŠÊÊY›ÜŠ]OLÝOŽÝJÊÊ^Û]YŠŠÝKÏYŠŠÊJÌJIMŽÛœ\Ú

Í‹ËË
Í‹ÊÍŠ_[][™]È™NÚœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJKœÙ][™^

K˜ÛÛ\]U™\^›Ü›X[Ê
NÛ][™]ÈYJVÜ—JNÙ˜Ø\ÝÚYÝÏHL‹˜Y

Kœ\Ú

_[]OLÏ[[Ü™]\›žÙÜ›Ý\›‹ÜÙJ‹Ê^Û]O[ÏOO[[ÌžZ
XŠŒKË[ÊJNÛÏ\ËJÏJKZJJŠKUÊXJŒLJJNÙ›ÜŠ]ÈÙˆ
XËœØØ[KœÙ]
KKJKËœ›Ý][Û‹žKŒJÛŠÊŒKÊÜ‹ž
___]˜\ˆQ[™]È[ŠØÛÛÜŽˆˆÍXXLH‹[Z\ÜÚ]™NˆˆÌÌÍÙØˆ‹[Z\ÜÚ]™R[[œÚ]N‹M›ÝYÚ™\ÜÎ‹Y][™\ÜÎ‹ŒL‹›]ÚY[™ÎˆLJKÑ[™]È[ŠØÛÛÜŽˆˆÍMÎXŽLˆ‹[Z\ÜÚ]™NˆˆÌÍM™‹[Z\ÜÚ]™R[[œÚ]N‹Ë›ÝYÚ™\ÜÎ‹NJK×Ï[™]È[ŠØÛÛÜŽˆˆÎÙXÍH‹[Z\ÜÚ]™NˆˆÍÎYLH‹[Z\ÜÚ]™R[[œÚ]N‹LË›ÝYÚ™\ÜÎ‹ŒÍŸJKÏ[™]È[ŠØÛÛÜŽˆˆÙMÎMMÙH‹›ÝYÚ™\ÜÎ‹Ž[Z\ÜÚ]™NˆˆÎYLÌÎ‹[Z\ÜÚ]™R[[œÚ]N‹ŸJNÙ[˜Ý[ÛˆJ‹KKËŠ^Û]Ï[™]ÈYJK
NÜ™]\›ˆËœÜÚ][Û‹œÙ]
KËŠKË˜Ø\ÝÚYÝÏ\Ëœ™XÙZ]™TÚYÝÏHL‹˜Y
ÊKßY[˜Ý[ÛˆŠ‹K
^Û]Ï[™]È›Ø]Ì\œ˜^JÌŠK[™]È™NÜ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊKœÙ]\ØYÙJÝ
JNÛ]Ï[™]ÈšJØÛÛÜŽˆˆØÙ™™XH‹˜[œÜ\™[ˆLÜXÚ]N‹Í\Üš]NˆL_JKO[™]ÈÛÊ‹ÊNØK™œ\Ý[PÝ[YHLNÛ]ÎÙ[˜Ý[Ûˆ

^ØÏÏÏZÛ]SX]›X^
XÊNÚYŠKš\ÚX›OYKŒÍKHXKš\ÚX›J^ÜË›ÜXÚ]OKÍ
ŠKYÌKŒÍJNÙ›ÜŠ]LÙLŽÙŠÊÊ^Û]OYÌN‹LKY‰JL‹ÌŠKÏ[ŠŠÍËŒ‹KŒÍJJÓX]œÚ[Š

ÙŠŒ‹ÊJ›Š‹Œ‹O]
ŠŽKJ
ŠŽJÙ‰LÊ‹ŒN
JÙŠ‹ŒMÌÊILJ‹ŽJK]J™J‹ÍËYŠŽÛÖÞOYËÖÞ
ÌWO[KÖÞ
Ì—OX‹ÖÞ
Ì×OYËKŒÍÖÞ
ÍOSX]›X^
ŒKK]
ŠŒ
Ù‰LÊ‹ŒÊJKÖÞ
ÍWOXŸ\‹˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHL_\™]\›žÛ[™\Î˜K\]N›\ÜÜÙJ
^Ü‹™\ÜÜÙJ
KË™\ÜÜÙJ
___Y[˜Ý[Ûˆ×ÊŠ^Û]O[™]È™K[‹šÚ[™OOH˜[Ø\šË]ÚÙ[ˆ‹O]ÌKŒN›‹›[™ÝÏ]ËN›‹ÚY]ÌKŒN›‹šZYÚÏ[™]È[ËOZJ‹ÏSX]›Z[ŠŒÍ‹J‹ŒLÊNÜË›[Ý™UÊXK
KË›[™UÊK
KË›[™UÊKŠ‹ŽJKË›[™UÊKXËŠ‹ŽM
KË›[™UÊXJØËŠKË›[™UÊXKŠ‹ŽJKË˜ÛÜÙT]

KJK™]È[
ËÙ\›Ê‹Ž‹™]™[[˜X›YˆL_JKQ‹[Ê‹ÊKJK™]È[ŠJ‹ŽMËŠ‹ŒMÊ‹ŽLÊKÑ‹Š‹ŒË
NÙ›ÜŠ]Ù–ËLKWJ^Û]^JK™]È[ŠX]›Z[ŠŒÍJ‹ŒLŠKŠ‹ÎŒJKËXJ‹M‹Š‹LK
›Ê‹ÍJNÚYŠœ›Ý][Û‹žKKŒK]
^ÞJK™]È[ŠŒLËŠ‹ÌKŒJK×ËJ‹ŽKŠ‹K
›Ê‹ŠNÛ]^JK™]È[ŠJ‹KŒLËŒ
K×ËŠ‹ŽMM
›Ê‹Î
NÙ‹œ›Ý][Û‹žKKŒß^JK™]È[ŠJ‹ŽËX]›Z[ŠŒNKŠ‹ŒLŠKŒ
KËŠ‹ŒN
›Ê‹J_[]]OÛ[”ŠKËŠNÜ™]\›ˆ	‰™K˜Y
›[™\ÊKÙÜ›Ý\™K[Ø\šÎˆ]Ø]\Ž›_]˜\ˆZO^Ø˜\Ø[ˆˆÌÌ™M‹ÝÛ™NˆˆÍÌŒØH‹Û^NˆˆØXNLØÈ‹Û^™NˆˆÌŒÍMÎXˆ‹Û^™YYÙNˆˆÍÍÙ‹Y][ÎˆˆØØŽXÍN‹Ø[™–ÈˆÍ˜ÍŒLÈ‹ˆÎYMÍÈ‹ˆØÌØŒÎMˆ‹ˆÙØØ˜Œ—_NÙ[˜Ý[ÛˆÑŠŠ^Ü™]\›ˆ™]È[ŠØÛÛÜŽ›‹›ÝYÚ™\ÜÎ‹Ž[Z\ÜÚ]™N›‹[Z\ÜÚ]™R[[œÚ]N‹ŒŸJ_Y[˜Ý[ÛˆÜÊ‹KKËŠ^Û]Ï[™]ÈYJKÑŠ
JNÜ™]\›ˆËœÜÚ][Û‹œÙ]
KËŠKË˜Ø\ÝÚYÝÏHL‹˜Y
ÊKßY[˜Ý[ÛˆØÊ‹KKË‹ËJ^Ü™]\›ˆÜÊ‹™]È[Š‹ËJKKKÊ_Y[˜Ý[ÛˆŠ‹KKÊ^Û][™]ÈŠMËŒMK‹N
KÏZÜÊ‹‹ZK™Û^™KK
NÜËœØØ[KœÙ]
KŒKKJKËœ›Ý][Û‹œÙ]
ŒÌ‹ËKŒLŠNÛ]OZÜÊ‹‹ZK™Û^™YYÙKKŒLJNØKœØØ[KœÙ]
KŒKÍŠKKœ›Ý][Û‹˜ÛÜJËœ›Ý][ÛŠ_Y[˜Ý[Ûˆ‘Š‹K
^Û]O[™]È™NÚK›˜[YOH”Ý[œÜ[Ú[™Ø]YÙH[™Üš]˜\‹KœÜÚ][Û‹œÙ]
KŠK
K
NÛ]ÏZÜÊK™]È
‹KËŒÍKÍ‹ŠKZK˜˜\Ø[ŒL‹
NÛËœ›Ý][Û‹žOSX]”KÍ‹ØÊKZKœÝÛ™KËKŒŒKËKKŒÍJKØÊKZK›Y][ËŽM‹KŒŒKËŽKŒKŒÍÊNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]XØÊKZK˜Û^KÊŒKŽK‹KŒŒ‹ËKÊNÛœ›Ý][Û‹žXÊ‹ŒM‹ØÊKZK˜˜\Ø[ÊŒKŽKKŒLËKŒŒ‹MËÍ‹ŽŠ_XØÊKZKœÝÛ™KËŽMKŒŒKKKLÊKØÊKZK›Y][ËŒMKKŒNKŒÌ‹Œ
NÛ]VÌKKÍK‹ŒNKŒ‹KŒ×NÙ›ÜŠ]ÏLØÏ‹›[™ÝØÊÊÊ^Û]\–Ø×KJËLŠJ‹ŽŽÑŠKŒÊÛ
‹ËÊ‹ŒNKJKØÊKZK›Y][ËŒÍKKŒKŒŒ‹ŒJ_[]ÏZÜÊK™]È
ŽMKŒËM‹LŠKZKœÝÛ™KŒËKŒ
NÜËœ›Ý][Û‹žOKKŒMŽÛ]OZÜÊK™]ÈŠÎŒL‹ËN
KZK™Û^™KŽMKŒ
NØKœ›Ý][Û‹žKSX]”KÌ‹ÜÊK™]ÈÊM‹JKZKœØ[™Ì—KŒKKŒËKŒŠKœØØ[KžOKŽÙ›ÜŠ]ÈÙ–ËLKŒKKŒŒ×J^Û]XØÊKZK™Û^™KËŽ‹LËŒÍKŒJNÛœ›Ý][Û‹žXÊ‹ŒŒ‹ØÊKZK™Û^™YYÙKËŽLKM‹ŒŒ‹ŒM‹ŒÍJ_\™]\›ˆ_Y[˜Ý[ÛˆŠ‹KJ^Û]Ï[™]È™NÛËœÜÚ][Û‹œÙ]
KŠK
K
KËœ›Ý][Û‹žOKŒJÚJ‹ŒŒËÜÊË™]È
ŒLKŒMËKŒ‹ŠKZKœÝÛ™KM
KÜÊË™]È
Œ‹Œ‹ŒKÊKZK™Û^™KŒ‹KŒÌË
Kœ›Ý][Û‹œÙ]
X]”KÌ‹KŒJNÛ]ÏXØÊËZK™Û^™YYÙKŒM‹KŒÍKŒ‹ŒKŒŒŠNÜ™]\›ˆËœ›Ý][Û‹žKŒ‹ßY[˜Ý[ÛˆQŠŠ^Û]OV×KÏV×KV×KÏ[™]È™JZKœØ[™ÌJKO[™]È™JZKœØ[™Ì×JKÏ[™]È™NÙ›ÜŠ]LÜLLŽÜ
ÊÊY›ÜŠ]ÏLÙÏLLÙÊÊÊ^Û]O\ÌL‹LŠ™ËÌLLKSX]œÚ[ŠX]”J›JJŠ‹Ì‹OSX]›X^
KSX]˜XœÊ‹KŒLŠKÌKŒMJJŠŒK‹JËŒŒNŒKŽÊJž
žNÚYŠKœ\Ú
ŠŠŽN
ËŒMÊ“X]œÚ[ŠJŒLŠJJžŒJÝ‹JÌKŽNÊJ›JË
KË˜ÛÜJÊK›\œ
KX]›Z[ŠKŒÌŠÞJ‹LÊËŒMJ“X]˜ÛÜÊJŒÍŠØŠ
JJKËœ\Ú
Ëœ‹Ë™ËË˜ŠKÏL	‰œLŠ^Û]Ï\
ŒLJÙÎÜ‹œ\Ú
ËÊÌKÊÌL
ÌKÊÌKÊÌL
Ì‹ÊÌL
ÌJ__[][™]È™NÛœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JËÊJKœÙ][™^
ŠK˜ÛÛ\]U™\^›Ü›X[Ê
K˜›Ý[™[™ÔÜ\™O[™]ÈšJ™]ÈJLŠKLŠNÛ][™]È[ŠÝ™\^ÛÛÜœÎˆLÚYNœÝ›ÝYÚ™\ÜÎŒK[Z\ÜÚ]™NˆˆØŒXLNH‹[Z\ÜÚ]™R[[œÚ]N›ËŒN‹ŒË˜[œÜ\™[›‹ÜXÚ]NŒK\Üš]Nˆ[ŸJK[™]È™K[™]ÈYJ
NÙ˜Y
ŠNÛ]NÚYŠ[Š^Û][™]È™KÏ[™]È›Ø]Ì\œ˜^JLŠNÜœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJK˜›Ý[™[™ÔÜ\™O[™]ÈšJ™]ÈJLŠKLŠKO[™]ÈœŠ™]ÈÜŠØÛÛÜŽˆˆØÍ˜ŽNY‹Ú^™N‹ŒLMK˜[œÜ\™[ˆLÜXÚ]N‹‹\Üš]NˆL_JJK˜Y
J_\™]\›žÙÜ›Ý\™šY\ˆLXÚÊËKŠ^Û]YËœ›ÝOSX]˜ÛÜÊ
KSX]œÚ[Š
KÏYËœÚ^™_KO[˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]LÔK˜ÛÝ[Ô
ÊÊ^Û]OZVÔ
Œ×KÏZVÔ
ŒÊÌ—KOXŠËž
ÝÊŠJžJ×ÊŠKËžŠÝÊŠÊžKPJŠJNÓKœÙ]JVÔ
ŒÊÌWJÊK[JKÝÊ_ZYŠK›™YYÕ\]OHLŠ^Ú›ÜXÚ]OJËšX]ÏÌJJ‹ÍŽÜ™]\›Ÿ[]Ï]K™Ù[ÛY]žK˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]LÔË˜ÛÝ[Ô
ÊÊ^Û]OJ
‹ŒNÌÎJÜ
‹ŽLJILKÏT
Œ‹ŒÎNNM‹OSX]œÚ[ŠX]”JJKÏSX]˜ÛÜÊÊJ‘JŠŽ
ÐJ‹ŒŠKKPJÊÓX]œÚ[ŠÊJ‹ŒÎÔËœÙ]VŠËŒLŠÑJŠŽN
Ô	MÊ‹ŒLŠJÊŠËž
ÝÊŠÊžJÕ
ŠKËžŠÝÊŠ
žKZÊŠJK[JKÝË
_TË›™YYÕ\]OHL__Y[˜Ý[ÛˆÊ‹K
^Û]O[™]È™NÚKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^JŠŒÊKÊJNÛ]Ï[™]ÈœŠK™]ÈÜŠØÛÛÜŽ™KÚ^™N˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÜ™]\›ˆË™œ\Ý[PÝ[YHLKßY[˜Ý[Ûˆ‘Š
^Û][™]È™KOQÊMÍ‹ˆÙÍNXÈ‹ŒMÊNÜ™]\›ˆ‹˜Y
JKÙÜ›Ý\›‹šY\ˆLXÚÊJ^ÝZK˜YÙOÏÝÛ]ÏVJKœ›ÙÜ™\ÜÊKYK™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹ÏJË˜œ™XZÚ[™ÏÛË™œ˜XÝ[ÛŽŒK[Ë™œ˜XÝ[ÛŠJËÙ›ÜŠ]OLØO‹˜ÛÝ[ØJÊÊ^Û]ÏXJŒ‹ŒÎNNMŠÝ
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
Ë™œ˜XÝ[ÛŠËŒ
J
___Y[˜Ý[Ûˆ‘Š
^Û]V×KOV×KÏV×K[™]È™JˆÎXÎMˆŠKÏ[™]È™JˆÙ™™MŒˆŠKO[™]È™NÙ›ÜŠ]ÏLÙÏLŒÙÊÊÊY›ÜŠ]OLÛOLMÛJÊÊ^Ýœ\Ú
KÌM
Œ‹LKËÌŒ
NÛ][KÌM
Œ‹LKYËÌŒOKŒLŠ“X]˜ÛÜÊŠŒLÊÞ

JËŒ
“X]œÚ[Š
ŒLÌKXŠŒLŠNÚYŠK˜ÛÜJŠK›\œ
ËX]›Z[ŠKX]›X^
ŒŽ
Ë
“X]™^
J
KŒÌŠJŠŒŠJŒ
JÞJJJKËœ\Ú
Kœ‹K™ËK˜ŠKÏŒ	‰›OM
^Û]YÊŒMJÛNÚKœ\Ú
‹ŠÌKŠÌM
ÌKŠÌKŠÌM
Ì‹ŠÌM
ÌJ__[]Ï[™]È™K[™]È™J™]È›Ø]Ì\œ˜^J›[™ÝÌŠŒÊKÊNØËœÙ]]šX]JœÜÚ][Ûˆ‹
KËœÙ]]šX]J˜ÛÛÜˆ‹™]È™JËÊJKËœÙ][™^
JKË˜›Ý[™[™ÔÜ\™O[™]ÈšJ™]ÈJËKŠKLŠNÛ]^Ý˜[YNŒK[™]È[ŠÝ™\^ÛÛÜœÎˆLÚYNœÝ›ÝYÚ™\ÜÎŒK[Z\ÜÚ]™NˆˆØXÎŒH‹[Z\ÜÚ]™R[[œÚ]N‹ŒJNÙ›Û™Y›Ü™PÛÛ\[OYÏOžÙË[šY›Ü›\ËœØ[™[YOZË™\^ÚY\X˜\žZ[™È™XÌÈØ[™ØØ[Â˜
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
KOQÊŒLˆÙYÙŽY‹ŒMÊK[™]È™NÜ™]\›ˆ˜Y
‹JKÙÜ›Ý\œšY\ˆLXÚÊËK‹
^ÙÏ[K˜YÙOÏÙË˜[YOYÎÛ]O[K›[ÙOOOH™]šYH‹ÏKŒJËŽLJ–JKœ›ÙÜ™\ÜÊK™œ˜XÝ[Û‹OJOÍËŽ‹
JËÏJOÌ‹ŒMÎŒ‹M
JŠN
ËŠÊKJOÍŽ‹Ž
JŠÊËŒÊÊKOSX]˜ÛÜÊKœ›Ý
KÏSX]œÚ[ŠKœ›Ý
KOJŠOO“X]›X^
LKŒKX]›Z[Š‹
Kž
Ñ
JÞŠ—ËKžŠÞŠKQ
—ÊKXŠJKÏQO“X]›X^
KQ
Š
JŠ‹Œ‹QO‘ŒŽÓX]œÚ[ŠËŒŽ
“X]”KÌŠN“X]™^
J

KŒŽ
KËŒÎ
JŠŒŠJJŠKJ
KŒŽ
KËÌŠJŠŒŠNÙ›ÜŠ]LÑ˜ÛÝ[Ñ
ÊÊ^Û]]Ñ
Œ—KO]Ñ
ŒŠÌWKZÊŠJ•
JKKŒÊ“X]œÚ[ŠÊŒNJÞŠËRJŒŒÊJ”ŠË^Š”ÊŠÍ
ÒJ‹ŒŠKORJ”LKŒMKLKJ”Š”ŠÎÛœÙ]VŠŒJÓJ”ŠÐŠÑJJKJ_[›™YYÕ\]OHLË˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]Ï]K™Ù[ÛY]žK˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]LÑË˜ÛÝ[Ñ
ÊÊ^Û]J
‹ŒNÊÙÊŒ‹MJILKOQ
‹ÌLÍILJŒ‹LKRJ”ÊŠŽ
ÞŠ‹ŒŽ
KKŒK^ŠŒ‹ŒMJËŒ
“X]˜ÛÜÊ
KSX]›X^
ŒJšÊJJŠKŒ^ŠžŠJÓX]œÚ[Š
ŒËŒLŠJ‹ŽJNÐËœÙ]VŠ‹
ÑJ‹ŠKŠ_PË›™YYÕ\]OHLK›X]\šX[›ÜXÚ]OKÍŠß__Y[˜Ý[Ûˆ—Ê‹J^ÚYŠOOH™šYÜ˜Z[‹Xœ™XZÝ\Š\™]\›ˆ‘Š
NÚYŠOOH™šYÜ˜Z[‹\šYÙH‰‰™J\™]\›ˆ‘Š
NÚYŠOOH™šYÜ˜Z[‹YØ]YÙHŠ\™]\›žÙÜ›Ý\”‘Š

OOŒ
KšY\ˆLNÚYŠOOH™šYÜ˜Z[‹Y›YÈŠ\™]\›žÙÜ›Ý\“Š

OOŒ
KšY\ˆLNÚYŠOOH™šYÜ˜Z[‹]™\ÜÙ[Š^Û][™]È™NÜ™]\›ˆÜÊ™]È
‹M‹ŽL
KZK™Û^™KMK
KÜÊ™]È
‹ŒNL
KZK›Y][ËKŒË
KÜÊ™]ÈŠŒÍŒË‹MŠKZK™Û^™YYÙKN
KÜÊ™]ÈÊŒŒ‹
KZKœØ[™Ì—KMË
KÙÜ›Ý\šY\ˆL_\™]\›ˆQŠOOH™šYÜ˜Z[‹]˜XÚÈŠ_]˜\ˆOHˆÎMˆ‹[HˆÌÎLH‹‘HˆØXÎXMÎ‹QHˆÍÌÎH‹›OJ‹K
OO›™]ÈJ‹K
K‘J‹K
OO“X]›X^
KX]›Z[ŠŠJNÙ[˜Ý[ÛˆÑŠŠ^Û‹œ\
˜›Þ‹Q‹ŒË‹ŒNKŒŒËKŠK‹œ\
˜›Þ‹ˆÎMŒÈ‹KŒÍ‹ŒN
ËŒKŒŽKKŠËŒJK‹œ\
˜›Þ‹[ŒM‹‹ŒN
ËŒLËŒKŠËŒLÊK‹œ\
˜›Þ‹[KŒMK‹ŒN
ËŒMŒŒ‹KŠËŒMŠNÙ›ÜŠ]ÈÙ–ËLKWJ^Û‹œ\
˜›Þ‹[Ê‹Ì‹Í‹K‹ÌŠËŒKŒKKŒNKŒJK‹œ\
˜›Þ‹[Ê‹Ì‹KKŒËŒKKŠËŒMJNÙ›ÜŠ]ˆÙ–ËŒKÌ‹KŒŒ×J[‹œ\
˜˜[‹‘‹Ê‹Ì‹‹K‹ÌŠËŒLKŒËŒËŒŠNÛ‹œ\
˜›Þ‹[ÊŒKŒL‹ŽKŒL‹ŒÌ‹MŠ_Y›ÜŠ]ÈÙ–ËK‹—J[‹œ\
˜›Þ‹ˆÎXÍÍMˆ‹ËKŒ‹K‹ÌŠËŒNŒ‹ŒŒKŒÍJNÛ‹œ\
˜›Þ‹KKŒKK‹ÌŠËŒM‹ŒÎKŒN
K‹œ\
˜˜[‹ˆÌÌŒLÈ‹KŒKK‹ÌŠËŒŽŒÎŒÎKŒÊK‹œ\
˜›Þ‹ˆÌÌŒLÈ‹ŽMK‹ÌŠËŒÌ‹Œ‹ŒL‹ŒLŠ_Y[˜Ý[ÛˆŠŠ^Û‹œ\
˜Þ[[™\ˆ‹[ŒMËŒÎKŒÍŒÎJK‹œ\
˜Þ[[™\ˆ‹ˆÍYMŒØˆ‹KÎŒNËŒKŒN
K‹œ\
˜Þ[[™\ˆ‹KËË‹Œ‹ŠK‹œ\
˜Þ[[™\ˆ‹[ËÌ‹ŒKŒKŒJK‹œ\
˜ÛÛ™H‹[ŽLKËŒËÊK‹œ\
˜˜[‹KKŒŽŒ‹ŒŒŠNÙ›ÜŠ]OLÙOŽÙJÊÊ^Û]YJ“X]”KÌÎÛ‹œ\
˜Þ[[™\ˆ‹KJ“X]˜ÛÜÊ
KŒKJ“X]œÚ[Š
KŒM‹KŒMŠ_[‹œ\
˜Þ[[™\ˆ‹[KNKŒLËNJ_Y[˜Ý[ÛˆÊ‹J^Û][™]ÈKO[™]È™NÚYŠK\Ù\‘]KØ]Ú\[‹OOHØ]Ú\Ý›Û™Ø›ÞÓÑŠ
N’Š
KK˜Y
™š[š\Ú

JKOOHØ]Ú[[\›ˆŠ^Û]Ï[™]ÈYJ™]ÈÛŠŒÍŠK™]È
ØÛÛÜŽˆˆÙ™™ŽHŸJJNÛËœÜÚ][Û‹žOMŒŒËËœØØ[KžOLKŒNÛ][™]ÈYJ™]ÈÛŠM‹LÊK™]È
ØÛÛÜŽˆˆÙYŽNLÎ‹˜[œÜ\™[ˆLÜXÚ]N‹ŒM\Üš]NˆLK›[™[™ÎœZ_JJNÜ™]\›ˆ‹œÜÚ][Û‹žOMŒK‹œØØ[KžOLKŒ‹K˜Y
ËŠKÙÜ›Ý\šKØ]Ú[\›ŽžÙ[X™\Ž›Ë[ÎœŸ__\™]\›žÙÜ›Ý\š__Y[˜Ý[ÛˆÑŠ‹J^Û][–È\\‹H—KO[–È™›Ü™X\›KH—KÏ[–Èš[™H—KKŒN
“X]œÚ[ŠJŒL
KÏ[‹šXYœÜÚ][Û‹˜ÛÛ™J
K˜Y
›JKŒJÜ‹N
JKÏ\Ë˜ÛÛ™J
K˜Y
›JKŒLËKŒLËŒM
JK˜ÛÛ™J
KœÝXŠœÜÚ][ÛŠKXË›[™Ý

KZKœÜÚ][Û‹›[™Ý

K[ËœÜÚ][Û‹›[™Ý

KQ‘ŠŒLË
ÙKŒMJNØË››Ü›X[^™J
NÛ]OJ
šY
™
ÙŠ™ŠKÊŠ™ŠK]›JKŽMKKŽKŒÌÊNÜ˜YØØ[Y™XÝÜŠË\™Ý
ÊJK››Ü›X[^™J
NÛ]ÏXË˜ÛÛ™J
K›][\TØØ[\ŠJK˜YØØ[Y™XÝÜŠX]œÜ\
X]›X^

š]JJJJNÝœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊKœÜÚ][Û‹˜ÛÛ™J
K››Ü›X[^™J
KË˜ÛÛ™J
K››Ü›X[^™J
JNÛ]OXË˜ÛÛ™J
K›][\TØØ[\ŠŠKœÝXŠÊK››Ü›X[^™J
K˜\T]X]\›š[ÛŠœ]X]\›š[Û‹˜ÛÛ™J
Kš[™\

JNÜ™]\›ˆKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊËœÜÚ][Û‹˜ÛÛ™J
K››Ü›X[^™J
KJKËœ›Ý][Û‹œÙ]
KŒMKŒM
K‹šXYœ›Ý][Û‹žOKKŒ–È\\ŠÈ—Kœ›Ý][Û‹žKKŒMË–È™›Ü™X\›JÈ—Kœ›Ý][Û‹žKKŒŒËßY[˜Ý[ÛˆWÊ‹K
^Û]O[‹œ\œÛÛ‹ÏZOË\Ù\‘]K˜›Û™\ÎÚYŠ‹Ú\ÝI‰Š‹Ú\ÝKš\ÚX›OHLJK[Ê\™]\›ŽÛ][‹™Ü›Ý\ÚYŠYJ^Ù[]H‹\Ù\‘]KØ]Ú\Ü™]\›ŸZYŠ‹\Ù\‘]KØ]Ú\YKOOOHØ]ÚYÝÛˆŠ^Ü‹œÜÚ][Û‹žJÏLKŒK‹œ›Ý][Û‹žLKËš\Ëœ›Ý][Û‹žOKKŒMËË˜Ú\Ýœ›Ý][Û‹žOKŒËšXYœ›Ý][Û‹žKŒMËÖÈYÚ
È—Kœ›Ý][Û‹œÙ]
K‹ŒJKÖÈœÚ[ŠÈ—Kœ›Ý][Û‹žKKÖÈYÚH—Kœ›Ý][Û‹œÙ]
KŒM‹KŒLÊKÖÈœÚ[‹H—Kœ›Ý][Û‹žKŒŒËÖÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
KKŒÊKÖÈ™›Ü™X\›JÈ—Kœ›Ý][Û‹žKLKŒKÖÈ\\‹H—Kœ›Ý][Û‹œÙ]
ŒMËKÊKÖÈ™›Ü™X\›KH—Kœ›Ý][Û‹žKKŒÌKK\Ù\‘]K˜›[šË˜[YOLNÜ™]\›ŸZYŠOOOHØ]Ú]Ú\ÝHŠ^Û]ÏQÑŠË
NÛ‹Ú\Ý_
‹Ú\ÝO[™]ÈYJ™]È
ŒËŒMKŒŽK
K™]È[ŠØÛÛÜŽˆˆÙXŒÌH‹Y][™\ÜÎ‹Œ‹›ÝYÚ™\ÜÎ‹ŒÌŸJJKË˜Ú\Ý˜Y
‹Ú\ÝJJK‹Ú\ÝKš\ÚX›OHL‹Ú\ÝKœÜÚ][Û‹˜ÛÜJÊK˜Y
›JKŒKŒKŒLLŠJK‹Ú\ÝKœ›Ý][Û‹œÙ]
X]”KÌ‹KŒNKŒŽ
__Y[˜Ý[Ûˆ—Ê‹K
^Û]O[‹™Ü›Ý\Ï[‹œ\œÛÛ‹[ÏË\Ù\‘]K˜›Û™\ÎÚYŠ\Š\™]\›ŽÛ]ÏKŒMŠ“X]œÚ[ŠJŒKÊKO]ÓX]œÚ[ŠJŒËŒJNŒÜ‹š\ËœÜÚ][Û‹œÙ]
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
KK\Ù\‘]Kœ™\ÝÜÙOHš[HŸ]˜\ˆØHˆÍŒÍÌÎ‹‘HˆÎML‹ÛOHˆÌMXÈ‹[OHˆØÍÎMMMH‹HˆÌÎMMˆ‹OJ‹KKË‹ËJOO›‹œ\
˜›Þ‹KKË‹ËJNÙ[˜Ý[ÛˆÑŠŠ^ÖJ‹ˆØNNMŒˆ‹ŒÍKKËŽKŒÊKJ‹ˆØÎXMÌ‹ŽLËKKŒŒ‹KŒÊNÙ›ÜŠ]HÙ–ËKMKMWJVJ‹ˆÍÍXMˆ‹ŒÍ‹KKŒÎKŒMŒMJKJ‹ˆÙØ˜ÎH‹ŒÍËKŒÍKŽŒMŠNÖJ‹ˆÙØ˜ÎH‹Ì‹ŒÍKŒÎKŒLŠKJ‹ˆÙØ˜ÎH‹Ì‹KMKŒÎŒŠKJ‹ˆÙÍXˆ‹ŒÌ‹ÌŒ‹ŒNKŒNKŒŽ
K‹œ\
˜Þ[[™\ˆ‹ˆÎNMˆ‹KŒÍKÍËŒKŒL‹ŒËŒLŠNÙ›ÜŠ]HÙ–ËŒL‹ŒNŒŒ×JVJ‹ˆÍŽLLÙˆ‹ŒÌKÌÍËKŒ‹ŒËŒM
_Y[˜Ý[ÛˆQŠŠ^Ù›ÜŠ]HÙ–ËLKŒÎKŒÎJVJ‹‹KŒŒËŒ‹KLÊKJ‹Ø‹KKŽLKŒÍËŽ‹ŒÌŠKJ‹[KKKŒ‹ŒMÎKŒÍKŒKŒÎ
NÖJ‹‘‹‹ŽLKŒÎËŒLKKŽŒMJNÙ›ÜŠ]HÙ–ËKŒL‹ŒLÌ×JVJ‹Ø‹‹Œ‹KËŒKŒM‹ŒJKJ‹ÛKËKËŒËŒŽŒLJNÖJ‹ÛKËŽLKŒÍËËŒ‹ŽJKJ‹[KËŽLËËŒÍKŒMKŒŠKJ‹Ø‹KŽMKŒMKËŒKŒLKŒŒŠKJ‹[KËÌ‹ŒŒMŒÌ‹ŒNKŒJKJ‹ÛKËÍŒKŒLËŒLL‹ŒÎ
NÙ›ÜŠ]HÙ–ËKŽNKŽNWJY›ÜŠ]Ù–Ì‹ŒLKËL×J[‹œ\
˜˜[‹[KKŒMÌ‹ŒÎKŒÎKŒJ_]˜\ˆ‘VÞÞ‹KŽMNŒËŒÍ‹Î‹M‹‹ŽMKÎˆˆÙY˜Ž‹[‹KŒË\ÙN‹_KÞ‹KŒNŒËŒÍ‹Î‹ËŒKŒMËÎˆˆÙMØÌH‹[‹Œ\ÙNŒŸKÞ‹LËNŒËŒÍÎ‹Œ‹‹ŽLKÎˆˆÙŒYLØÍÈ‹[‹KŒÍK\ÙNŒKŒ_KÞ‹ŽM‹NŒ‹ŽKÎ‹Œ‹‹KÎˆˆÙ˜ŽL‹[‹ŒË\ÙNŒË_WNÙ[˜Ý[Ûˆ—Ê‹J^Û][™]È™KO[™]ÈNÚYŠ\Ù\‘]K›Ü™\\[‹OOH›X\š[™K[Ü™\‹\\˜Ù[Š\™]\›ˆÑŠJK˜Y
K™š[š\Ú

JKÙÜ›Ý\NÜQŠJK˜Y
K™š[š\Ú

JNÛ]ÏZ‘‹›X\

ÞœËN˜KÎ˜Ë›Îš[™\ÙN™ŸJOOžÛ]O[™]ÈNÖJK[Ì‹ËŒÊKJKÛKKŒLËŒŒËÊ‹NKŒM‹ŒM
NÙ›ÜŠ]ÏLÙÏÙÊÊÊVJKˆÎÙˆ‹KŒ‹KŒËYÊ‹ŒLNKŒŒ‹ÊŠŒ‹YÉLÊ‹ŒÍJKŒŒKŒLŠNÝKœ\
˜˜[‹ˆÎMNXH‹Ê‹Œ[
ËŒMKŒÍKŒNKŒNKŒŠNÛ]]K™š[š\Ú

NÜ™]\›ˆœÜÚ][Û‹œÙ]
ËKŒMŠÙ‰LJ‹ŒÊKœ›Ý][Û‹žY˜Y

KÜ\\Žœ\ÙN™Ÿ_JNÜ™]\›žÙÜ›Ý\Ü™\”\\ŽœÏOžÙ›ÜŠ]Ü\\Ž˜K\ÙN˜ß[ÙˆÊXKœ›Ý][Û‹žKŒLŠËŒJ“X]œÚ[ŠÊŒ‹ŽJØÊJËŒ
“X]œÚ[ŠÊËŽJØÊ___YÛØ˜[\Ëœ\˜]TÝÛÜYZŽNÙÛØ˜[\Ëœ\˜]U[›]VŽNÝ˜\ˆWÏ[™]ÈÙ]
˜\˜ÚÜ˜Xˆ˜]™Y]H™[™YYˆ›Ø\ˆœ˜\ÜÈœšYH[Ø\Ø]ÛY™˜Ü›ÝÈÜ˜XˆÜ›ÝÈšYÛÛÙ›ÝÛ™Y[™\ØZ[\ÝÝ[™Y[š[ˆÛ\ÜÛ[ÝÛÛ[HÝ[™XÙH]šX][ˆ^˜\™[ÜÜÛX[ˆ[Ý\]˜]š[YZÜ›ˆØØ\™XÜ›ÝÈÚYHÚÚ\\ˆÛXÚÈÛ[YHÛ˜ZÙHÜY\ˆÜÜ™XØ\ÝYÈ™XYÚ[™ÈYX™Y]H\˜Ú[ˆØ\ÜÚ[HÛÜ›H‹œÜ]
ˆŠJNÙÛØ˜[\Ëœ\˜]TØÝ[^ÜÝÜ™N”N[œXÚÎ–N]ÛÎ™‹\™–Ë‹‹•W×_NÝ˜\ˆ[OJ‹KJOOžÒ
‹KZJK[ŠÏOžÝ\Ù\‘]KœØÝ[Y[ßJ_NÙÛØ˜[\Ëœ\˜]Pœ˜XÚÙ[[˜ŽÝ˜\žÜÚ[Žœ]ÛÜÎ”œËN”›ËXœÎÚX^‘ËZ[Ž˜LK\Ý“—ßOSX]˜T›ÊŒ‹Ø^Øœ›ÚÙ[›X\Ýˆ˜Þ[[™\ˆÍ˜ÍÌÌHKˆÎ‹ŽLˆÎØÛÛ™HØ˜NLMÈKŒŒˆËŒLˆŒLˆŒŒˆÍˆŒMÎØÛÛ™HØYÙÈŒˆËŒLHKŒLŒŒÈÌˆŒØÞ[[™\ˆÙXŽHŒHŽMŒÌˆŽM‹™˜[[‹^X\™Žˆ˜›ÞÍMÌÌHŒÍˆËˆØ›ÞÎXMˆKLˆŒNNKŽŒÈKŒÎØ›ÞØÎXŽŒŒÈŒÌHKŒLˆŒLˆŒLÈKŒMNØ›ÞØYYHLKŒLˆŒÌHKŒLˆŒLˆŒLÈKŒMH‹š\ÚÝYNˆ˜›ÞŽÈËŒˆKÍ‹ŽNØ›ÞÍ™LÌHKŽLHËMHŒÌËŒŽØ›ÞÌØÍMMLÈLKŒHKŒNŒÈŽKŒNØ›ÞÌØÍMMLÈKŒHKŒNŒÈŽKŒNØ›ÞÍÍMŒÌHKŽŽˆKˆKŒKŒÌˆŒˆ‹š\ÚX\Ýˆ˜Þ[[™\ˆÍÍLÌÍHËŒHŒÎMHŒÎØÞ[[™\ˆÙØX˜ÈŒÍˆŒÈÌˆŒÎØ›ÞLKŒŒMˆ‹ŒˆËŽØ›ÞÙŽNHMŒHŒHŒMÈŒNØ›ÞÍÍLÌÍHËŽHŒŽŒNËÈ‹š\Ú™]ˆ˜›ÞØMŽMŒŽŒLÈKŽ‹ŒŽØ›ÞÎŽMˆŽLKŒŒNKŽŒNØ›ÞÎŽMˆŽKŒŒNKŽŒNØ›ÞKNŒMŒH‹ŒNØ›ÞŒMŒH‹ŒN‹š\Ú]Úˆ˜›ÞÍÍLÌÌˆŒˆKŒHŒLˆKŒMNØ›ÞŒMKŒˆŒHKŒØ›ÞØ™MÍHŒŒŒÍŒÍHŒŒL‹š\Ú™\ˆ˜›ÞÍ˜ÍLÌˆˆKHŽŒÎØ›ÞÙLÎXLÈŽHKNŒŒˆŒLŽØ›ÞKŒˆŒÍHKMHŒN‹ŽNØ›ÞÙMÙXÌHKŒˆLKMKÈŒŒˆÌˆ‹š\Ú›Þˆ˜›ÞMKHKŒKŽØ›ÞÍŒˆKŒKHŒMHKŽØ›ÞØ™Y˜HKŒMˆŒMÈŒKÌˆ‹XÚÚ]Úˆ˜›ÞÍÍMŒÌHŒMÈKÍHŒÍKMNØ›ÞØŒŽMÈŒÍˆKˆŒLˆKNØ›ÞÙLØŽ™ŒÌˆLˆŒLŒLÎØ›ÞKMˆKMHŒHŒL‹›ÜØ]Nˆ˜›ÞÌÎMMMŽHŽHÌØ›ÞÌÎMMËŒˆŽˆÎØ›ÞÌÎMMMHŽHÌÈŠÐ\œ˜^K™œ›ÛJÛ[™ÝŒMK
‹JOOˆ˜›ÞÍÍLXˆŠÊLLÊÙJŒŠJÈˆËˆMMKŒˆMŠKš›Ú[ŠŽÈŠKÙ[Ø]Nˆ˜›ÞÍÍLXHLˆKŽNÌˆMŽØ›ÞÍÍLXH‹ŽNHKŽNMŽÈŠÐ\œ˜^K™œ›ÛJÛ[™ÝßK
‹JOOˆ˜Þ[[™\ˆÌÌˆŠÊL‹ÊÙJ‹ŽJJÈˆËÎHŒLLˆ‹MŒLLˆŠKš›Ú[ŠŽÈŠKXÚÛX\Ýˆ˜Þ[[™\ˆÍÎMLLÎHKŽHÌˆLKŽÌŽØÞ[[™\ˆØÙ˜YÎHHŽHˆŽNØÞ[[™\ˆÎMÍ˜HLŒÈLŒÈKMÎØ›ÞKÍHLŒÈMHŽNØ›ÞØMÎŒˆKŽLŽHŒŒŒNØÞ[[™\ˆØØØYMØˆLKˆŽHŽØ›ÞÍMŽHŽMHL‹ŒHKHŽHŒNØ›ÞÙYŒMŽL‹ŒHŒˆKŒŒŒˆŒH‹XÚÝÚY[ˆ˜Þ[[™\ˆÎÍNÍHKMHŒÈËŒHŒÎØÞ[[™\ˆØŒNMÈ‹ˆKŒKŒÈŒÈKŒÈKMÎØ˜[‹ˆŒLÈŒÎHŒÎHŒÎNØ›ÞÍML˜H‹ˆŒMHŒŒÈ‹ŒMHŒMŽØ›ÞÍML˜H‹ˆŒMH‹ŒMHŒŒÈŒMˆ‹XÚØØ[››ÛŽˆ˜›ÞÍÍÍLŒØÈÈKHŽH‹ŽØÞ[[™\ˆÍLØL™KŽˆHKŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™ŽˆHKŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™KŽˆHŽHÈŒNÈKMÎØÞ[[™\ˆÍLØL™ŽˆHŽHÈŒNÈKMÎØÞ[[™\ˆÌÍØÈKŒMÈŒˆMËMKMÎØÞ[[™\ˆKŒMÈKÍˆHŒˆHKMÎØÞ[[™\ˆÌY™KŒMÈKŽHŒÎHŒŒÎHKMÈ‹XÚØ˜\œ™[Îˆ˜Þ[[™\ˆKHŽMHÈKŽHÎØÞ[[™\ˆÍHKHˆÌˆŒMÌŽØÞ[[™\ˆÍHKHKHÌˆŒMÌŽØÞ[[™\ˆÌˆKŒMHÎ‹ŒÈÎØÞ[[™\ˆÍHÌˆLŽŒMHŽØÞ[[™\ˆÍHÌˆKŽŽŒMHŽØ›ÞØ˜ŽMY‹ŒÍˆŒLHŒŒ‹Ú\[šÎˆ˜›ÞÍY˜ˆ‹ŒHŽMHŽNØ›ÞÙÎMÈKŒ‹ŒHŒÍˆŽØ›ÞKŒÌˆMˆ‹ŒˆŒÈËŒÍŽØ›ÞÙNXÙˆKŒÎLKMHKŽŒÍˆŽNØ›ÞÎMŽÙˆKŒMHL‹ŒÎ‹ŒÌHKMHŒMŽØ›ÞÎMŽÙˆŽÈ‹ŒÎ‹ŒÌHŽMHŒMˆ‹Ú\\ÚÎˆ˜›ÞÎMMŒÌKL‹ŒHŒŒKŽØ›ÞÎMMŒÌKŽˆŽKŒˆŒNHKŒNNØ›ÞÎMMŒÌŽˆŽKŒˆŒNHKŒNNØ›ÞÎMMŒÌKŽˆŽŒˆŒNHKŒNNØ›ÞÎMMŒÌŽˆŽŒˆŒNHKŒNNØ›ÞÙYY˜LKKŒˆŒHŽMNØ›ÞÍÌŒÈÍKÌÈKŒÍˆŒÈŒMˆ‹[X™\œÝ˜^Nˆ˜Þ[[™\ˆÌ™ŒŒÌ™ŒŒˆÍˆÍŽØ˜[ÍŒŽÌŽˆŒÈØÛÛ™HØ˜MÌYHKNKŒHNØÛÛ™HKˆˆKŒÎŽØ˜[Ù™™ÎLHKŒÍˆŒÌÈHŒÌÎØÞ[[™\ˆØ™ÌÍŽŒMŽ‹Ú\Ýˆ˜›ÞÍØLÙŒŒˆŽKÈKŒˆKŒNØ›ÞØLÍXL˜ÈKHKŽHKŒŽØ›ÞÙ™˜ÍˆKŒˆˆKŽHŒŒˆŒNØ›ÞÙ™˜ÍˆKŒHˆˆŒNØ›ÞÙ™˜ÍˆKÈKŒˆŒMˆKHKŒØ›ÞÙ™˜ÍˆÈKŒˆŒMˆKHKŒ‹Ü˜]Nˆ˜›ÞØNMÌLÙˆŽHKŽKŽKŽØ›ÞÍ™ˆKÍHKŽMHŒˆKŽMNØ›ÞÍ™ˆŒHKŽMHŒˆKŽMNØ›ÞÍ™ˆŽHŽHŽLˆŒˆKŽŒNØ›ÞÍ™ˆKŽHŽHŽLˆŒˆKŽŒH‹˜\œ™[ˆ˜Þ[[™\ˆÎXMXL™HKŒHŽH‹ŒHŽNØÞ[[™\ˆÌÌÌØÍÈKÈŽHŒNŽNØÞ[[™\ˆÌÌÌØÍÈHŽHŒNŽNØÞ[[™\ˆ‹ŒMÈÈŒHÈ‹™[ˆ˜Þ[[™\ˆÍYÎŒÈLKˆ‹ŒNŽŒNØÞ[[™\ˆÍYÎŒÈKˆ‹ŒNŽŒNØ›ÞÍØL˜ˆŽŒÈØÛÛ™HËÈKŒHKHKŒNØÞ[[™\ˆ‹ŽMHKŒMHŒHKŒMNØ˜[ÍÌÌŽ‹ÈŒÈŒÈ‹™XXÛÛŽˆ˜ÛY™ˆÍÍ˜ÍÌHKŒÈˆKŒÎØÞ[[™\ˆÌØÌÙÈ‹ŒˆKŒMHHKŒMNØÞ[[™\ˆÍ˜ŒØLŒˆ‹HŽŒÈŽ‹]ˆ˜ÛY™ˆÍÍ˜ÍÌHKŒÈˆKŒÎØÞ[[™\ˆÌØÌÙÈ‹ŒˆKŒMHHKŒMNØÛÛ™HÙ™ŽL˜ˆËˆŽH‹ŽNØÛÛ™HÙ™™LØHËŒÈHKˆH‹ÝÛ™Nˆ˜ÛY™ˆÎŽLÈˆKŒMHÍNØ›Þ‹HŒˆŒMˆKŽHŒMŽØ›Þ‹ŽHŒˆŽŒMˆŒMŽØ›ÞŒˆŒˆˆŒMŒMˆ‹[\ˆ˜Þ[[™\ˆÌÎLÍÙˆˆŒLÈŒLÎØ›ÞÌ˜Ì˜ŒÎŒMHŽMHŒMˆŽMNØ˜[ŽLˆŒˆLŽØÛÛ™HÌ˜Ì˜ŒÎKˆÌˆHÌˆ‹Ý˜[™ˆ˜Þ[[™\ˆŒÈKŒHŒHKŒNØÞ[[™\ˆHˆKŒHŒHKŒNØÞ[[™\ˆŽHŽHŒHŽNØ˜[Ù™™˜™LKŽHŒÈŒÈŒÎØ˜[È‹ˆŒˆŒMŒMŒMØ˜[HKˆÈKŒÈŒLˆŒLˆŒLˆ‹[ÞNˆ˜Þ[[™\ˆ‹ŒˆKŒÈ‹ŒŽØÛÛ™HÙÙXÙˆ‹ˆKˆËˆKŽØÞ[[™\ˆ‹ŽHÈNØ˜[Ù™™LØHŽMHMHMH‹ÛÜŽˆ˜ÛY™ˆÍMLYHL‹ŒÈ‹ˆKŒHKKNØÛY™ˆÍMLYH‹ŒÈ‹ˆKŒHKKNØ›ÞÍŒMXÍ˜ÈKHˆKŒÈ‹ŒŽØ›ÞÌŒLM‹ËˆŽHKŒNØ˜[KˆKŒMHŒˆ‹ÚYÛŽˆ˜Þ[[™\ˆÍ˜MÈKHŒMÈŒMØ›ÞØŽNMLÈ‹ˆŒH‹ŒˆHŒMØ›ÞÍ˜MÈ‹ŽŒˆKHŒLˆŒŽØ›ÞÍ˜MÈKŒˆ‹HŒˆKŒHŒLˆŒˆ‹›ÝÙ\Žˆ˜Þ[[™\ˆÌØNMŽŒÈKˆŒÎØ˜[ŒÍHKÍHŒÍŒˆŒÍØ˜[KŒÍHKÍHŒÍŒˆŒÍØ˜[KÍHŒÍHŒÍŒˆŒÍØ˜[KÍHKŒÍHŒÍŒˆŒÍØ˜[HKŽHŒŒŒ‹›ÛÚÎˆ˜›ÞŒÈKŒˆŒÈŽNØ›ÞÙ™™ŒÙˆŒŒÈŒKŒNŒˆŽŽØ›ÞHKHÈŒMŒŽLˆ‹YÙÎˆœ›Ý[™ŽŒˆŽHŒŽØ˜[HŒÈKŒHHŒMˆŒMˆŒNØ˜[HKŒÈˆHŒNŒMŒH‹ØYÙNˆ˜Þ[[™\ˆÌÎMMLŒMHKHŒÈKNØÞ[[™\ˆÌÎMMLËˆKHŒHKNØÛÛ™HÌÎMMLŒˆKHKÈŠÖÌK‹ËK‹×K›X\
O˜Þ[[™\ˆÍÙNÎN	ÊKŒÍJœ]
Šœ˜‹Î
JKÑš^Y
Š_HKŽH	ÊKŒÍJ”œÊŠœ˜‹Î
JKÑš^Y
Š_HŒËŒ
Kš›Ú[ŠŽÈŠK]™\Žˆ˜›ÞÍXMMMŒÈKŽNØÞ[[™\ˆØÙ™™ˆKÈŒLH‹ŒˆŒLHØ˜[‹ŽHŒÈŒÈŒÈ‹›YÎˆ˜Þ[[™\ˆÍØMÌÌÈ‹ˆŒHKŒˆŒNØ›ÞŽMHKŽKŒˆŒØ›ÞHŽMHŒHHHŒˆ‹Z\œ›ÜŽˆ˜Þ[[™\ˆÍØÍXLÍHŽHŒNKŽŒNØ›ÞØÎNXÍHËŒHˆ‹ˆŒŽØ›ÞÙ™™ˆËŒHŒLÈKÈ‹ŒÈŒŽØ›ÞŒÈËŒMÈŒˆKŒˆŒˆŒÈ‹™]ˆ˜›ÞÙÌŽLˆKHËŒŒØ›ÞÙÌŽLˆŽËŒŒØ›ÞÙÌŽLˆŒˆËŒŒØ›ÞÙÌŽLˆLKŒˆŽŒKˆŒØ›ÞÙÌŽLˆŽŒKˆŒØ›ÞÙÌŽLˆKŒˆŽŒKˆŒ‹ÚÞ[[\ˆ˜Þ[[™\ˆÙ™˜ÍHMHŽMHMNØÞ[[™\ˆÙ™™LØLŒˆˆŽNHŽØÛÛ™HÙ™ŽMHÌˆMˆHMŽØÞ[[™\ˆÍØŒØLŒˆKHŒÈŒŒÎØ›ÞÙ™˜ØÎHKŽMHŒHŽŒÈ‹Ø\œÚ]Nˆ˜˜[ˆÍHŒˆKÎØ˜[ŒHLKŒˆˆKNØ˜[HKŒˆˆˆKØ˜[Ù™™™HˆŒˆŒÈŽNØ˜[Ù™™MÈHKŽŒÈŒŒˆNØ˜[Ù™™™™™ˆMHŒˆKÈŒŒŒŽØ˜[Ù™™™™™ˆKMHŒˆKÈŒŒŒŽØ˜[ÌXÌXL˜HŒŒˆKŽŒLˆŒLˆŒLŽØ˜[ÌXÌXL˜HKŒŒˆKŽŒLˆŒLˆŒLŽØ›ÞHKŒÍHKŒHHKŒÈŒHŽHØ›ÞHLKŒÍHKŒHHKŒÈŒHŽHKØ›ÞHŒˆHL‹ŽHKŒHŒˆKHÍNØ›ÞHKŒˆHL‹ŽHKŒHŒˆKHKÍNØ›ÞÙ™™MÈŽHKŒˆŒˆÈKŒNØÞ[[™\ˆÍØMÌÌÈLKŒMHŒH‹ŒHŒHKMÎØÞ[[™\ˆÙNYØÌˆKÈŒMHŽMHŒMNØÞ[[™\ˆÙNYØÌKˆKÈŒMHŽMHŒMH‹\\˜š\™ˆ˜›ÞŽMHŒHKŽHŒKŒÈŒŽØ›ÞKŽMHŒHKŽHŒKŒÈKŒŽØ›ÞHKŽHHKŒHŽHŒŽŒNØ›ÞHLKŽHHKŒHŽHŒŽKŒNØÛÛ™HŒHKŒÈŒŒˆŒˆKŒNØ›ÞHŒˆLHŒÍHŒHŽNØ›ÞØÍN˜ˆŒÌHŒˆŒÍŒŒÍØÞ[[™\ˆÍØMÌÌÈKÍHŒÍHKÈŒÍHKMÎØÞ[[™\ˆÙNYØÌHKŒÈŒLˆŽHŒLŽØÞ[[™\ˆÙNYØÌKHKŒÈŒLˆŽHŒLˆ‹™X\Ýˆ˜›ÞÎXLÌŒˆKHŒHËØ›ÞÙ™™™MˆŽHKMˆŒH‹ŽNØ›ÞÌˆŒÎØÞ[[™\ˆÙ™™ŒÙˆŒÈŽHHŒÈŒÈŒÎØÞ[[™\ˆŒÈKŒLˆHŒˆŒˆŒŽØ˜[Ù™XM˜HŒÈKŒÈHŒÈŒÈŒÎØÞ[[™\ˆHKŽˆˆŒŒˆŒØÞ[[™\ˆHHŽˆKŽHŒŒˆŒØ˜[Î˜Í˜HKŽˆLKŒHŒMˆŒMŒMŽØÞ[[™\ˆÍ˜MHˆŒÈKŒˆˆŒŽØÞ[[™\ˆÍ˜MHKˆŒÈKŒˆˆŒŽØÞ[[™\ˆÍ˜MHˆŒÈLKŒˆˆŒŽØÞ[[™\ˆÍ˜MHKˆŒÈLKŒˆˆŒˆ‹Ý\™ÙNˆ˜˜[ÌÙ˜˜ÙˆÈHKÈKŒNØ˜[ÍŒ™ÙLˆLËHŒHÈKŒÈŽNØ˜[ÍŒ™ÙLˆËHŒHÈKŒÈŽNØ˜[ˆHËˆHNØ˜[LËŒˆKHH‹ŒˆNØ˜[ËŒˆKHH‹ŒˆNØ˜[Ù™™™™™ˆLKˆKŒÈKˆNØ˜[Ù™™™™™ˆKŽHKŒÈKÈH‹Ú]Nˆ˜Þ[[™\ˆÍØMÌÌÈKˆŒHÈŒNØ›Þ‹ŒHŒHKHKHŒNØ›ÞH‹ŒHŒHHHŒÎØ˜[HŒˆŒMÈŒMÈŒMÈ‹[Nˆ˜Þ[[™\ˆHKŒˆKŽKŒŽØÞ[[™\ˆÙ™™XØØˆKŽMHKŒHŒMHKŒNØÞ[[™\ˆHKÍHKŒŽŒMˆKŒŽØÞ[[™\ˆHŒHKŒŽŒMˆKŒŽ‹Ý]YNˆ˜›ÞÎNNLˆHˆHŽØÛY™ˆØLŽYMˆ‹ÈÍHËŽÜ›Ý[™ØXXM˜YHHˆÍHŽØ›ÞKŒHHÈŒLˆŒŽØÞ[[™\ˆØLŽYMˆŽHËˆŒÈŒˆ‹ŒˆŒˆH‹ÛØÚÎˆ˜›ÞÍ˜MHˆKŒÈŽNØÞ[[™\ˆÙÙXÙˆËŒˆŒÈHHNØ›ÞÌŒŒˆËŒÍHŽˆŒÈHŒØ›ÞÌŒŒˆŒLÈËŒˆŽˆŒÈŒÈŒØÛÛ™HÍ˜MHKŒHŽHKŒH‹˜\Žˆœ›Ý[™ŽHŽŽHŽØÞ[[™\ˆKÍHHØÞ[[™\ˆHˆŒM‹]\Ú›ÛÛNˆ˜Þ[[™\ˆÙM˜ØÈÈŒŽKŒŽÜ›Ý[™KHHMHNØ˜[HKŽŒMˆŒLˆŒMŽØ˜[HKKŽHŒˆŒLÈŒHŒLÈ‹™X]\Žˆ˜›ÞŽHKˆŒHŒŽØÞ[[™\ˆHŽŒKŽHŒ‹š\Úˆœ›Ý[™ŽHŒÍHŽNØÛÛ™HHŽHLHHˆŒŽØ˜[ÌLLHŒŽHHŒŒŒØ˜[ÌLLHKŒŽHHŒŒŒ‹Ú[ˆ˜ÛÛ™HˆŽKŒˆŽØÞ[[™\ˆHŒÈŽHŒMHŽNØ˜[Ù™™LŒÍHˆŒÍHŒÈŒÈ‹Ù^Nˆ˜Þ[[™\ˆHŒHKŒNØ˜[KŽHŒLŽØ›ÞŒHHHŒMŒNØ›ÞŒˆŽŒMŒH‹]\Žˆ˜›ÞÙ™™™ˆHKŒˆŒˆŽØ˜[MˆŒMÈŒˆŒMÈ‹X\ÚÎˆœ›Ý[™KÍHŽMHŒÎØ›ÞÌMÌLÌYˆKŒŽKMHŒŽŒˆŒMˆŒNØ›ÞÌMÌLÌYˆŒŽKMHŒŽŒˆŒMˆŒNØ›ÞHŽMHŒŽHŒHŒH‹[˜ÚÜŽˆ˜Þ[[™\ˆÌÙMXH‹ŒˆŒˆËˆŒŽØÞ[[™\ˆÌÙMXHËHŒNŒNØ›ÞÌÙMXHH‹ŒÍHŒÍNØÛÛ™HÌÙMXHKŒˆŽHŒÍHŽHŒÍNØÛÛ™HÌÙMXHLKŒˆŽHŒÍHŽHŒÍNØ˜[ŒˆŒÍHŒÍHŒLˆ‹Ù[Nˆ˜˜[HˆŽHŽØ˜[HHHŒˆŒHŒNØ˜[HKHKŒˆŒHŒÍHŒH‹š\™Nˆ˜Þ[[™\ˆÍ˜ŒÈŒˆHŒÈŒÈNØÞ[[™\ˆÍ˜ŒÈŒˆŒÈŒÈHŒŽØÛÛ™HÙ™ØL˜ˆKÍH‹ŒˆÍNØÛÛ™HÙ™™LØHKŒHˆKˆ‹Ø\ˆ˜›ÞÎXLÌKH‹ŽHËŽØÞ[[™\ˆÍXŒÎŒKŒÍHŽHKŽHŽHŽHŒŽØÞ[[™\ˆÍXŒÎŒLKŒÍHŽHKŽHŽHŽHŒŽØ›Þ‹Œˆ‹ŒHÈËŒH‹›Ø]ˆ˜›ÞÍÙLŽH‹ŒˆŽHŽØÛÛ™HÍÙLŽHËˆKŒHKHNØ›ÞØŽNH‹Œˆ‹ŒNØ›ÞKŒˆLHˆŒMHÎØ›ÞKŒˆKŒˆˆŒMHÈ‹Ü™XÚÎˆ˜›ÞÍÌÎ™HŽÈKˆMHŒNØÞ[[™\ˆÌØL˜ŒHHHˆLHŒŽØÞ[[™\ˆÌØL˜ŒHLHËHMŒÍHÈŒÍNØ›ÞØ™˜YNLHHËHˆHÈŒHŒÎØ›ÞÍ˜MØHKŽÈ‹ŒÈˆŒLŽØÞ[[™\ˆÌ™ŒLŒHËˆŒHŒNØÞ[[™\ˆÌ™ŒLŒHLËˆÈŒHŒNØÞ[[™\ˆÌ™ŒLŒHËKÈMŒHËŒH‹˜Yˆ˜Þ[[™\ˆÎMŒŒÎ‹ˆH‹ŽØ›ÞØŽNMLÈŽËˆŒˆŒŽØÞ[[™\ˆÍ˜MÈ‹ŽŒLˆŒLŽØ›ÞÈËŽKKŒÈŒˆ‹Ü›ÝÛŽˆ˜Þ[[™\ˆˆÈˆÎØÛÛ™HHKŒHŒˆÈŒŽØÛÛ™HKHKŒHŒˆÈŒŽØÛÛ™HKŒHHŒˆÈŒŽØÛÛ™HKŒHKHŒˆÈŒŽØ˜[HÈÈŒMˆŒMˆŒLˆ‹\™Nˆ˜Þ[[™\ˆKˆKŒLˆ‹ŒLˆŒNØÞ[[™\ˆˆKŒLˆ‹ŒLˆŒNØ›Þ‹HKHŒMˆŒMŽÜ›Ý[™HŽHHØ›ÞÙ™™ˆKHŒÈ‹ŒHŒÎØ›ÞÙ™™ˆŒHKHŒÈ‹ŒHŒÎØ›ÞÙ™™ˆKŒHKHŒÈ‹ŒHŒÈ‹Ùˆœ›Ý[™KŒˆHKNØ˜[H‹HŒÈHŒÎØÛÛ™HÌØNMŒHKŒˆKŒˆ‹ÙX\Žˆ˜Þ[[™\ˆHKŒHŒÍHKŒNØ›ÞH‹ÈŒÈNØ›ÞHHŒÈ‹ÎØ›ÞH‹ŒHŒÈ‹ŒHÎØÞ[[™\ˆHÈŒÍHŒÈŒÍH‹Ü˜]™Nˆ˜›ÞÎŽNLÈKŒÈKH‹ˆØ˜[ÎŽNLÈ‹ˆÍHˆŒŽØ›ÞKÈŒŽŒLˆŒNØ›ÞKŒˆŒHŒH‹X›Nˆ˜›ÞÎXLÌKˆÈŒˆŽØÞ[[™\ˆÍ˜MHKŒˆŽÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHLKŒˆŽÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHKŒˆŽKÈŒLˆKˆŒLŽØÞ[[™\ˆÍ˜MHLKŒˆŽKÈŒLˆKˆŒLŽØ˜[HKŽHŒÈŒÈŒÎØÞ[[™\ˆHKˆKŽHŒˆŒLˆ‹ÙYYˆœ›Ý[™HMHØÛÛ™HHKŒHŒMHŒM‹œšX\Žˆœ›Ý[™ÌÙŽMHŽKÈKŒHKNÜ›Ý[™ÍXXNˆHˆHKŒHŽNÜ›Ý[™Ì™ÌÍLHÈKŒÈKŒˆŽHKŒNØÞ[[™\ˆÌ™˜LØHŒÈKŽHŒKŽHŒØ˜[ŒÈ‹ŽHŒÍŒÈŒÍØ˜[KŽHKˆŒÈŒˆŒŒŽØ˜[HKŒHKŽŒŒŒˆŒØ˜[ŒˆKÈHŒŒŒˆŒ‹›YÚˆ˜Þ[[™\ˆÌYMXHKŒHŒ‹ŒˆŒØÞ[[™\ˆÌYMXHHKŽHŒHŒLˆKŒÈŒLˆÎØÞ[[™\ˆÌYMXHKHKÈKŒHŒLˆKŒˆŒLˆKŽÜ›Ý[™ÌÍLLXÈŒˆKHŒŽKŒÎØ˜[ØLÌŒØHŒÈHHŒˆŒˆŒŽØ˜[ØLÌŒØHKHHŒˆŒMHŒMHŒMH‹›Û™\Îˆ˜Þ[[™\ˆÙY™M™ŒÈŒMHˆŒMHNÜ›Ý[™ÙY™M™ŽHHHHMNØ›ÞÌMÌLÌYˆHMHŽHŒMHŒMHŒNØÞ[[™\ˆÙY™M™KˆŒˆHŒLˆKŒLŽØ›ÞÙY™M™KŒˆKHKŒÈŒMHŒMHˆ‹›ÜNˆ˜Þ[[™\ˆŒMHKŒHŒŒˆKŒNØÞ[[™\ˆØÙ˜YMÌˆŽMHŒŒˆŽMNØÞ[[™\ˆŒˆŽŒˆŽ‹ÛXŽˆ˜›ÞÍÍÍÌÍÙˆŽ‹KˆØ›ÞÎŽŽNKÍH‹ÈŒÈÎØ›ÞKŽMHŒHÎØ›ÞKŽMHŽKŒHŒÈ‹š]™]Ø\ÙNˆ˜›ÞÌØXˆKŒLÈŽMˆŽNØ›ÞÎNYLKŒLHKŒÈŒNŽNØ›ÞØ˜ÍÌÍHÈŒMÍˆŒLÈ‹š]™]™\ÜÎˆ˜›ÞÍLÎ˜ÈŒÍÈËÍ‹ØÞ[[™\ˆÍLÍˆKŒˆŒˆKŒÈŒŽØ›ÞÍ˜ÍŒŽLÈKŽ‹ŒˆNHŒŒNØ›ÞØX˜Íˆ‹ŒHKÌˆKŒˆHNŽH‹š]™]\›\Îˆœ›Ý[™ÌÙMLHLKŒÌˆ‹NŒÈŽHKˆÌŽÜ›Ý[™ÌÙMLHKŒÌˆ‹NŒÈŽHKˆÌŽØ›ÞÎLXMˆLKŒÌˆ‹ŽHHŒŒMNØ›ÞÎLXMˆKŒÌˆ‹ŽHHŒŒMNØ›ÞØXÍHLKŒÌˆ‹ŒŒHˆŒMHŒLÎØ›ÞØXÍHKŒÌˆ‹ŒŒHˆŒMHŒLÈ‹š]™]ÛØ]ˆœ›Ý[™ÌÙMM˜HËŒˆKÍˆŽMˆÎÜ›Ý[™ÍL™ˆËMÈKKÎŽNØ›ÞÎLMXˆËŽLÈLˆKŽHŒMHMŽØ›ÞÍŽÙŽLHËHÍHKHŒŒˆŒŒŽØ›ÞÍÍØÎÈËŒMˆÌÈKLˆŒŒˆŒŒNØ›ÞØXÍØÍLˆ‹ŽNŽHKHŒLˆŒØ˜[ÙXM˜ÈKNHËÈŽŒHŒHŒLNØ˜[ÙXM˜ÈNHËÈŽŒHŒHŒLH‹š]™]ÚÝ[\œÎˆœ›Ý[™ÍÌŽNLHLKŒLÈHKŒÈŽLÈŒÌˆŽÎÜ›Ý[™ÍÌŽNLHKŒLÈHKŒÈŽLÈŒÌˆŽÎÜ›Ý[™ÍM™LKŒÍÈŒŽHŒÈˆŒˆNÜ›Ý[™ÍM™KŒÍÈŒŽHŒÈˆŒˆNØ›ÞØ™MˆLKŒÍÈˆŒÍHŒŒˆŒMNØ›ÞØ™MˆKŒÍÈˆŒÍHŒŒˆŒMNÜ›Ý[™ÍÌŽNˆ‹MHˆKŒHŽNØ›ÞØÎÍNH‹MŽHKŒÍˆŒŒH‹ÛÝYØ\ÙNˆ˜›ÞØÎÍYHˆKMHÌˆKŒØ›ÞÍÌÍØHKŒˆKˆŒMˆKŒNØÛÛ™HÙ˜ØØXÈKŒLˆKÈŒŒÈŽLHŒMˆH‹š[Y\[Žˆ˜Þ[[™\ˆÌŒÙŒÈŽMŒŒHKÈŒŒNØÛÛ™HØY™™HKMHŽˆØ›ÞØÙ™X™ŒHNHÍHŒLÈŒŒˆ‹š[YXÜ˜]Nˆ˜›ÞÍŽMLÌLÈ‹ˆŽMˆKŽØ›ÞÍLLÙÌKŒMH‹ÈŒLÈKŽNØ›ÞKŒMŒˆŒMÈKÌŽØ›ÞKÌˆKŒLÈŒMŒMÈKÎØ›ÞØÌXYÌˆŽÌˆŒˆŒH‹š[Y\ÚÚYˆ˜›ÞØL™™MŒKHŒMH‹ŒNØ›ÞÌÙØØLˆKHŒKŒLˆŒMˆŒÍHKŒÎØ›ÞÙM˜™™ˆŒÈŒŒŒMÈŒÍHKŒÎØ›ÞÍXNXXHŒLHŒHKŒNŒLÈŒÍHKÈH‹Ú\™ˆ˜ÛÛ™HKˆÈËŒˆÎØÛÛ™HHŽŽHŒÈKŽŒÎØÛÛ™HKÈÈKŒÈŒÍHKŒÍH‹ÜÝˆ˜Þ[[™\ˆÍ˜MÈKˆŒÈËŒˆŒÎØÞ[[™\ˆ‹ˆŒÍˆŒÈŒÍˆ‹Û›Ýˆœ›Ý[™ÈKŒHÈKŒNØÞ[[™\ˆHKŒÈ‹ŽHŒÎØÞ[[™\ˆŽHËŒHKŽŒHNØÞ[[™\ˆKŽH‹ˆŒHKŽŒHH‹œšYÙNˆ˜›ÞÎXM˜ŒÙˆŒÈŒÈNØÞ[[™\ˆÍ˜MÈKŽHKŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈLKŽHKŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈKŽHKMŒMH‹ŒMNØÞ[[™\ˆÍ˜MÈLKŽHKMŒMH‹ŒMH‹Ý[Nˆœ›Ý[™HŽHÈŽNØ˜[HŒÈŽMHŒHŒˆŒMˆŒˆ‹˜[ˆœ›Ý[™ÌŒŒ™HÈÈÈ‹›Ûˆ˜ÛÛ™HŒŒˆKŒˆŒŒˆ‹Ü]ˆ˜˜[HHNØ˜[HŒˆŒˆŒˆŒŽŒŽŒŽ‹Ü˜]TÙXNˆ˜›ÞØNMÌLÙˆ‹Kˆ‹Ø›ÞÍ™ˆKŒˆ‹ˆŒˆ‹ŽØ›ÞÈKŒHŽŽŒH‹›ÝNˆ˜Þ[[™\ˆÍÙ™˜NˆHØÞ[[™\ˆÍÙ™˜NKŒÈŒMÈHŒMÎØ˜[ÍØMÌÌÈKˆŒNŒNŒNØ›ÞÙ™™™ˆˆŒÈŒÈˆŒˆ‹Ü\™Nˆ˜ÛÛ™HÍYÙŽLˆËLˆËØÛÛ™HÎ˜NXŽKŽˆKŒˆKŽÈKŽØÛÛ™HÍÍÈLKŽHKHKŽKÈˆKÈ‹™\™Îˆ˜ÛY™ˆØÙ™YY˜HÈˆHNØ˜[ÙŒÙ˜Ù™ˆHÈØ˜[ØMÙXHLÈHˆÈÈ‹Z[™Nˆœ›Ý[™ÌÍLÎˆˆKHKHKNØÛÛ™H‹ŒÈŒÈŽŒÎØÛÛ™HKÈŽŒÈHŒÎØÛÛ™HLKÈŽŒÈHŒÈŸKQVË‹‹“Øš™XÝšÙ^\ÊØŠK‹‹“Øš™XÝšÙ^\Ê\ŠWNÙ[˜Ý[Ûˆ—Ê‹KKËŠ^Û]ÏJÙKYJOO›™]È
ØÛÛÜŽ˜ÙK˜[œÜ\™[ˆLÜXÚ]N˜YK\Üš]NˆLK›[™[™ÎœZKÚYNœÝ›ÙÎˆL_JKOJ‹‹˜ÙJOO›™]ÈJ‹‹˜ÙJKÏ[™]ÈX\[™]È™NÛ‹˜Y

NÛ][[Ù[˜Ý[ÛˆŠÙKYOHˆÙ™™MÈ‹ÙOHˆÙ™ØMHŠ^ÚYŠÙOOOH™š\ÚX\ÝŠ\™]\›žÙÜ›Ý\˜ÝÊ[‹YJ_NÛ]	[™]ÈÙ›ÜŠ]YHÙˆØ–ØÙWKœÜ]
ŽÈŠJ^Û]ÜÙK™K‹‹žYWO]YKš[J
KœÜ]
×ÊËÊKO^YK›X\
[X™\ŠNÉœ\
ÙK™OOOH•ØYNœ™OOOH•HÙÙNœ™K›[™ÝOOMÈˆÈŠÖË‹‹œ™KœÛXÙJJWK›X\
OO’JÒJKš›Ú[ŠˆŠNœ™KVÌKVÌWKVÌ—KVÌ×KVÍKVÍWKVÍ—_
_[]ÙO[™]È™KOI™š[š\Ú

NÜ™]\›ŠÙOOOH›[\ŸÙOOOHœÚÞ[[\ŠI‰Š
]K›X]\šX[˜ÛÛ™J
JKK›X]\šX[Y
KÙK˜Y
JKÙÜ›Ý\Ù__[]O^U
KÊNÙÛØ˜[\Ëœ\˜]TØÝ[˜™X\Ý]KÛØ˜[\Ëœ\˜]TØÝ[šÚ[™ÏSØš™XÝšÙ^\Ê\ŠNØÛ\ÜÈ^[™ÈÜ\
YKÙK‹‹‰
^ÜÝ\\‹œ\
YK›X\
ÙJK‹‹‰
_]šJYKÙK	ÙJ^ÜÝ\\‹šJYKÙK	\[ÙˆÙOOHœÝš[™ÈÜ›X\
ÙJNÙJ__[]Ï^ØÛÛ\[žNžÈˆÙ™™ŒXÍÈŽˆˆÙNYYYŒ‹ˆÙŒÌ˜ÌŒÈŽˆˆÍXMÙŽˆ‹ˆÌYHŽˆˆÙ™MYM‹ˆÌNMÙHŽˆˆÎ˜NXXˆ‹ˆØLML™HŽˆˆØÎXÙ˜ØÈ‹ˆÍ˜LÌˆŽˆˆÍÙŽLˆ‹ˆÙ™˜™LÙˆŽˆˆØÍÙ™ˆ‹ˆÙ™™Œ˜LÈŽˆˆÙ˜™™™™ˆŸK˜ZY\ŽžÈˆÙ™™ŒXÍÈŽˆˆÌØL™ŒØÈ‹ˆÙŒÌ˜ÌŒÈŽˆˆÙLÍL˜È‹ˆÌYHŽˆˆÍXŒÌÌÈ‹ˆÌNMÙHŽˆˆÍØLÌÍ‹ˆØLML™HŽˆˆÍLÌŒŽH‹ˆÙ™˜™LÙˆŽˆˆÙŒ˜HŸKÚÜÝžÈˆÙ™™ŒXÍÈŽˆˆÎ˜ØŒˆ‹ˆÙŒÌ˜ÌŒÈŽˆˆÌÙ˜M˜È‹ˆÌYHŽˆˆÌÎMXH‹ˆÌNMÙHŽˆˆÍYN‹ˆØLML™HŽˆˆÍÍŒˆ‹ˆÍ˜LÌˆŽˆˆÌÌÍÍH‹ˆÙ™˜™LÙˆŽˆˆØMYÎ‹ˆØÙNŽˆˆÍXØMÍˆ‹ˆØŽMŽLÍHŽˆˆÍÍŽHŸK˜Y\ŽžÈˆÙ™™ŒXÍÈŽˆˆÙ™ÎXH‹ˆÙŒÌ˜ÌŒÈŽˆˆÌ™ŽMXH‹ˆÌYHŽˆˆÎML˜È‹ˆÌNMÙHŽˆˆØÎNLØHŸKÜ›ÝÛŽžÈˆÙ™™ŒXÍÈŽˆˆÍØLŒÍˆ‹ˆÙŒÌ˜ÌŒÈŽˆˆÙ™™MÈ‹ˆÌYHŽˆˆÌ˜LYØH‹ˆÌNMÙHŽˆˆØNÌˆŸ_NÙ[˜Ý[ÛˆJÙJ^Û]YOSMJ[‹ÙJNÜ™]\›ˆYOÞÙÜ›Ý\˜YKÚ\ˆLNŠ›X\YÙOO™ÖØÙWOË–ÙÙW_ÙKÙÜ›Ý\ž]JÑÜ›Ý\™_JKÚ\ˆLJ_[]J

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆÙ™NYŒˆ‹KËŒKŒÍÊKÙKœ\
˜ÛÛ™H‹ˆÙ™NYŒˆ‹ŒKËŒËŒKËŒMÊKÙKœ\
˜›Þ‹ˆÙ™˜Íˆ‹ŒMK‹KŒM
KÙKœ\
˜Þ[[™\ˆ‹ˆÍ˜LÌˆ‹KŒËŒL‹ŒL‹Ž
KÙ_JJ
KJ
OOžÛ]ÙOX‹™š[š\Ú

NÜ™]\›ˆÙK˜Ø\ÝÚYÝÏHLKÙ_KOJ

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆÎLØØ™H‹KLËŒLKŒÎ‹ÊKÙKœ\
˜ÛÛ™H‹ˆØ™NYY‹ŒËŒMKŒËMKŒŽJKÙKœ\
˜›Þ‹ˆÙLØYMLˆ‹ŒLËL‹L‹ŒNJKÙKœ\
˜Þ[[™\ˆ‹ˆÌÎL™Mˆ‹KŒŽŒL‹ŒL‹ÍJKÙKœ\
œ›Ý[™‹ˆÙXLˆ‹KŒM‹ŒM‹ŒMŠKÙ_JJ
KJ

OOžÛ]ÙO[™]ÈÜ™]\›ˆÙKœ\
˜›Þ‹ˆØØÎØH‹KKŒMK‹‹ŽŠKÙKœ\
˜›Þ‹ˆÍ˜ŽLXˆ‹KŒKËŒŒKŒMK‹JKÙKœ\
˜›Þ‹ˆÙNNYÈ‹ŒKËŒŒËŒMK‹JKÙKœ\
˜ÛÛ™H‹ˆÙÙLÙÈ‹ŒËËŒL‹ŒKK
KÙKœ\
˜›Þ‹ˆÙXŒŽH‹Œ‹ËŽËŒNJKÙKœ\
˜Þ[[™\ˆ‹ˆÌÍL˜ŒÌˆ‹KŒM‹ŒM‹KŒÊKÙKœ\
œ›Ý[™‹ˆÙXŒŽH‹KŽLKŒŒKŒŒ‹ŒŒJKÙ_JJ
NÙ[˜Ý[ÛˆÊÙJ^Û]YOJÙOOOH™Ü™X]›YHÝŽ˜ÙOOOHÚ[œÈÞN˜ŠK™š[š\Ú

NØYK˜Ø\ÝÚYÝÏHLNÛ]ÙO[YŠÙJKœØØ[NÜ™]\›ˆYKœØØ[KœÙ]
ÙVÌJŒKŒKÙVÌWJŒKŒKÙVÌ—JKYKš\ÚX›OHLKY_Y[˜Ý[ÛˆJÙJ^Û]YOXÙK›ÛÚßßKÙOXYKšÛY_ÚYŒËÝ[\™Nˆ˜ÛÛÛšX[‹˜Y][ÛŽˆˆ‹š[ÛYNˆˆŸK	XYKœÙYYÏÍËÙNÝž^ÝÙOYÙK˜[Y[‰‰ˆXYK˜›ÙI‰ˆXYK˜ÛØ]ÒÍ
K		MËÙK˜˜[[˜ÙYŠN‰
K	ÙKYK˜›Ù_š[X[ˆ‹YK˜ÛØ]ÞØÛØ]˜YK˜ÛØ]Z\Ž˜YKšZ\ŸˆÌÌÌŒ˜È‹Ý[N˜YKœÝ[OÏÉX\š[™N˜YK›X\š[™KX\š[™T˜[šÎ˜YK›X\š[™T˜[šßN›[YKš›ØÞÚÚ[™˜YKš›Ø‹‰
ŒËŽ‰NžÚÚ[™ˆÝÛˆ‹‰
ŒËŽ‰K˜˜[[˜ÙYŠ_XØ]Ú
YJ^ØÛÛœÛÛKØ\›Šœ\œÛÛˆ‹YJKÙOI
KKÙKš[X[ˆ‹[ÚÚ[™ˆÝÛˆ‹ŒŽŒK›]HŠ_[]O[™]È™NÚYŠK˜Y
ÙJKYK˜\›YY
^Û]YO^

NÝYKœÜÚ][Û‹œÙ]
KŒMK‹ŽK
KYKœ›Ý][Û‹žKKKK˜Y
YJKK\Ù\‘]KœÝÛÜ™]Y_\™]\›žÙÜ›Ý\K\œÛÛŽÙ__Y[˜Ý[ÛˆÊÙJ^ÚYŠÙKšÚ[™OOH›X\š[™K[Ü™\‹X›Ø\™ŸÙKšÚ[™OOH›X\š[™K[Ü™\‹\\˜Ù[Š\™]\›ˆ—ÊÙKšÚ[™
NÚYŠÙKšÚ[™OOHØ]Ú\Ý›Û™Ø›ÞŸÙKšÚ[™OOHØ]Ú[[\›ˆŠ\™]\›ˆÊÙKšÚ[™
NÚYŠÙKšÚ[™OOH˜[Ø\šË\ÛXˆŸÙKšÚ[™OOH˜[Ø\šË]ÚÙ[ˆŠ\™]\›ˆ×ÊÙJNÚYŠÙKšÚ[™OOHœÝYË][™HŸÙKšÚ[™OOHœÝYË[[\Š\™]\›ˆJÙKšÚ[™
NÚYŠÙKšÚ[™ËœÝ\ÕÚ]
™šYÜ˜Z[‹HŠJ\™]\›ˆ—ÊÙKšÚ[™ÙK›[ÙJNÚYŠÙKšÚ[™OOHšYÚ™XXÚš[™ÈŠ^Û]YO[™]È™KÙO[™]È[ŠØÛÛÜŽ˜ÙK[ˆØÙNXÈ‹Y][™\ÜÎ‹L‹›ÝYÚ™\ÜÎ‹_JK	[™]ÈYJ™]ÈŠÍŒLMK
KÙJNØYK˜Y
	
NÙ›ÜŠ]ÙOLÝÙOÎÝÙJÊÊ^Û]OJÙJÌJJ“X]”KÌ‹YO[™]ÈYJ™]È[ŠŒŒKŒÍËŒN
KÙJNÝYKœÜÚ][Û‹œÙ]
X]˜ÛÜÊJJ‹KX]œÚ[ŠJJ‹K
KYKœ›Ý][Û‹ž]KSX]”KÌ‹YK˜Y
YJ_\™]\›žÙÜ›Ý\˜Y__ZYŠÙKšÚ[™ËœÝ\ÕÚ]
šÙY[HŠJ\™]\›ˆ
ÙKšÚ[™
NÚYŠÙKšÚ[™OOH˜ÛÝYš\™Š^Û]YO]ÐJ\
KÙO[™]È™NÜ™]\›ˆ[JYKÚÛX[˜]›ÜÜÈ‹ÙK
KYKœ›ÛÝœØØ[KœÙ]ØØ[\ŠKÌ‹Œ
KÙK˜Y
YKœ›ÛÝ
KÙÜ›Ý\™ÙKÛÝYš\™Š	ÙKKYJOOžÐPJYK	H]ÙK˜Z\˜›Ü›™KJKOËšÚ[™OOHœ›Û‰‰œ™ŠÙKKYJ_KYŠ
OO–JYJ__ZYŠÙKšÚ[™OOH˜ÛÝYÚ[™ÜÈŠ\™]\›ˆU
L
NÚYŠÙKšÚ[™OOHœš[YX›ÙHŠ\™]\›ˆÕ

NÚYŠÙKšÚ[™OOHœ\œÛÛˆŠ\™]\›ˆJÙJNÚYŠÙKšÚ[™OOH›ÛÜÙX›YHŠ^Û]YO[™]È™NÜ™]\›ˆYK˜Y


JKÙÜ›Ý\˜Y__ZYŠÙKšÚ[™OOHœÚ\Š\™]\›ˆJÙK[
NÚYŠÙKšÚ[™OOH˜™X[HŠ^Û]YO[™]ÈYJ™]È
KK‹Œ‹LMKL
KÊÙK[ˆÙ™™LH‹ŒÊJNØYKœÜÚ][Û‹žOMNÛ]ÙO[™]ÈYJ™]ÈJËŒ‹Ì
KÊÙK[ˆÙ™™LH‹Ž
JNÙÙKœ›Ý][Û‹žKT›ËÌ‹ÙKœÜÚ][Û‹žOKŒÍNÛ]	[™]È™NÜ™]\›ˆ	˜Y
YKÙJKÙÜ›Ý\‰™X[N˜YKš[™Î™Ù__ZYŠÙKšÚ[™OOH™[X™\˜›ÙHŠ^Û]YO[™]È™KÙO[™]È™K	[™]È™NØYK˜Y
ÙK	
NÛ]ÙOQÙOO›™]È
ØÛÛÜŽ‘Ù_JKO]ÙJˆÙNŒNHŠKYO]ÙJˆÙ™ŽŒ˜ÈŠKÙO]ÙJˆÙ™™ÍÍÈŠK™O]ÙJˆÙ™™ŒŠKYO]ÙJˆÍŒŒŠKOJÙKÙK›VÌKKWJOOžÛ][™]ÈYJÙK
NÜ™]\›ˆœÜÚ][Û‹œÙ]
‹‹”
KœØØ[KœÙ]
‹‹™›ŠKÙK˜Y

KKOJ
OO›™]ÈÛŠKM‹LJNÕJÙKJ
KKÌËKKÌKŒKKL‹×JKJÙKJ
KYKÌË‹Œ×KËŽLKKËÍ×JNÙ›ÜŠ]ÙHÙ–ËLKWJUJÙKJ
KÙKÌËÌ‹ÙJ‹×KËËKŒWJKJÙKJ
K™KÌËŽÙJ‹Ì—KËŒËÍËŒL—JNÕJÙKJ
KYKÌKŒL‹KËÌËÎŒ—JKJÙKJ
KÙKÌKŒŒËŒKËNKMË×JNÛ]]V×K]V×NÙ›ÜŠ]ÙHÙ–ËLKWJ^ÕJÙKJ
KYKÑÙJ‹ŒŒËKŒÌ‹WKËŒLKŒLËŒWJNÛ]ÙO[™]È™NÕÙKœÜÚ][Û‹œÙ]
ÙJ‹ŽKËŽLË
KÙK˜Y
ÙJK]œ\Ú
ÙJNÛ]UJÙKJ
KKÑÙJ‹ŒËKKËŒÍ‹ŽŒÍ—JNÚœ›Ý][Û‹žQÙJ‹ŒÌ‹JÙKJ
KYKÑÙJ‹L‹LKŒM‹ŒWKËŒÍÌËŒÌ×JKJÙKJ
KÙKÑÙJ‹NLKŒËŒŒ—KËŒÌËŒÎŒÌ—JNÛ][™]È™NÔœÜÚ][Û‹œÙ]
ÙJ‹K‹ŒK
K	˜Y

K]œ\Ú

KJJ
KKÌKÍKKËËKŒ×JKJJ
KYKÌLKŒM‹ŒWKËŒÍKŽŒÍ—JKJJ
KÙKÌLKŽŒM×KËŒŽŒÍK—J_[]™OV×K	O[™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŽË\Üš]NˆLKÚYNœÝ›ÙÎˆLK›[™[™ÎœZ_JNÙ›ÜŠ]ÙOLÑÙOŒŽÑÙJÊÊ^Û]ÙOQÙJŒ‹ŒÎNNM‹QÙOLMKZËMN‹Ž
ÑÙILÊ‹ŒÍK›ZÌKJÑÙIM
‹ŒÍŒKŽJÑÙIMJ‹ËZËŒÍŽ‹ŒÍJÑÙIM
‹ŒMKÛZÍKŒN‹ŒÍJÑÙIMJ‹ŽM‹[™]È™K›[™]È›Ø]Ì\œ˜^J
K[™]È›Ø]Ì\œ˜^J›‹›[™Ý
K›V×NÙ›ÜŠ][ÏLÚ[ÏŽÚ[ÊÊÊY›ÜŠ]ÙOLÛÙOÎÛÙJÊÊY›ÜŠ]YHÙ–ÌWJ^Û]™OJ[ÊŒM
ÛÙJŒŠÑYJJŒËÙO[ÙKÍŽÚYŠÔ™WOLKÔ™JÌWOKŒŽ
ËJŠKZÙJKÔ™JÌ—OKŒÍJËŒŒÊŠKZÙJKÙO‰‰‘YOOOL
^Û]ÙOT™KÌÎÞ›‹œ\Ú
ÙKÙJÌ‹ÙJÌKÙJÌKÙJÌ‹ÙJÌÊ__QœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J›‹ÊKœÙ]\ØYÙJÝ
JKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJKœÙ][™^
›ŠNÛ]ZO[™]ÈYJ	JNÛZKœÜÚ][Û‹œÙ]
]
ÙJJ”Û‹œÊÙJJ”
KZK™œ\Ý[PÝ[YHLKYK˜Y
ZJK™Kœ\Ú
ÛN›ZKN•ÙK™›‹Î”ÜÎœ›ŸJ_\™]\›ˆYK\Ù\‘]KXÚÏQÙOOžÙÙKœÜÚ][Û‹žOKŒJœ]
ÙJŒMÊK	œØØ[KžOLJËŒJœ]
ÙJŒLŠNÙ›ÜŠ]ÙOLÕÙOŽÕÙJÊÊ^Û]\]
ÙJŒMŠÕÙJ”›ÊNÙ]ÕÙWKœ›Ý][Û‹žZ
‹ŒÍ‹]ÕÙWKœ›Ý][Û‹žKZ
‹L_Y›ÜŠ]ÛN•ÙKNš”Î™›‹ÜÎ”[Ùˆ™J^Û]ÛQÙJŽ
Ú
Œ‹ŒNÙ›ÜŠ]LÑŽÑ
ÊÊY›ÜŠ]›LÜ›ÎÜ›ŠÊÊ^Û]\›‹Í‹›S
”
ŠŽJËŒMÊœ]
ÛŠJKZOS
“
‹MÊœ]
ÛŠÓ
ŒË
K[ÏS
“
‹LŠ”œÊÛŠÓ
ŒËŒJKÙOY›ŠŠKS
JŠ‹Ž
ŠÍÊËŒŒÊœ]

JØÛŠJNÙ›ÜŠ]YHÙ–ÌWJ^Û]™OJ
ŒM
Ü›ŠŒŠÑYJJŒËÙOJYOÌN‹LJJ›ÙNÔÔ™WO[ZJÊÌšÙJKÔ™JÌWO^›‹Ô™JÌ—OZ[ÊÊÚÙNŒ
__UÙK™Ù[ÛY]žK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHL_KÙÜ›Ý\˜YK›[YNŒ__ZYŠÙKšÚ[™OOH™[X™\œ]ÚŠ^Û]YO[™]È™KÙOXÙKœÚ^™K	XÙKœÙYY
‹ÌÎØYK›˜[YOH‘[X™\ØZÙHÜ›Ý[™š\™HŽÛ]ÙOPJÙKžÙKžŠKOV×KYOV×KÙOV×K™OVËŒ‹KŽËKŒL×KYOLM‹OVÈˆØ˜ÍXˆ‹ˆÎL™LXÈ‹ˆÌØŒŒXÈ‹ˆÌŽLŒŒŒH—K›X\
O›™]È™J
JNÙ›ÜŠ]LÑ™K›[™ÝÑ
ÊÊY›ÜŠ]›LÜ›^YNÜ›ŠÊÊ^Û]\›‹ÞYJ”›ÊŒ‹›\™VÑJŠJËŒLŠœ]

ŒÊÉ
JËŒŠ”œÊ
ÊÉ
JKZO\]

Jž›‹[ÏTœÊ
Jž›ŽÝKœ\Ú
ZK
JÙKž
ÛZJ™ÙKÙKžŠÚ[Ê™ÙJK]ÙJËŒ
KÙÙK[ÊNÛ]ÙOUVÑKYOLJËŒMJœ]
›ŠŒ‹ŒJÉ
NÚYŠYKœ\Ú
ÙKœŠ‘YKÙK™Ê‘YKÙK˜Š‘YJK™K›[™ÝLI‰œ›YJ^Û]™OQ
ŠYJÌJJÜ›‹ÙOT™JÞYJÌNÜÙKœ\Ú
™KÙK™JÌK™JÌKÙKÙJÌJ__[]O[™]È™NÒKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JKÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JYKÊJKKœÙ][™^
ÙJNÛ]][™]ÈYJK™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝÛYÛÛ“Ù™œÙ]ˆLÛYÛÛ“Ù™œÙ]˜XÝÜŽ‹L‹ÛYÛÛ“Ù™œÙ][š]Î‹LŸJJNÙ]›˜[YOH”ØÛÜ˜ÚYš[H‹YK˜Y
]
NÛ]]MË™OMK	OLLKÙOS]
ŒŠ™JŒ‹ÙO[™]È›Ø]Ì\œ˜^J
ÙJÉJŒÊJŒÊK[™]È›Ø]Ì\œ˜^JÙK›[™Ý
KV×K›V×NÙ›ÜŠ]LÑ]Ñ
ÊÊ^Û]›Q
Œ‹ŒÎNNMŠÉQËÊËŒLŠŠ	LÊN‹ŒK›\]
›ŠJ“ZOTœÊ›ŠJ“[ÏJJÙKž
Þ›Š™ÙKÙKžŠÛZJ™ÙJK]ÙJKÙÙNÙ›‹œ\Ú
ØNœ›‹ž›‹Ž›ZK˜\ÙNš[ßJNÙ›ÜŠ]ÙOLÛÙOŽÛÙJÊÊY›ÜŠ]YOLÑYO™NÑYJÊÊY›ÜŠ]™OLÔ™OŽÔ™JÊÊ^Û]ÙOJ

ŒŠÛÙJJ™JÑYJJŒŠÔ™KÙOQYKÊ™KLJKÝJKPÙJJŠŒKŽÚœÙ]
ÌKŒN
ËŽ
›ÝŒJËŒ
›ÝKÙJŒÊKT™I‰‘YO™KLI‰”œ\Ú
ÙKÙJÌKÙJÌ‹ÙJÌKÙJÌËÙJÌŠ__Y›ÜŠ]LÑ	NÑ
ÊÊ^Û]›QÙJÑ
ŒÎÔœ\Ú
›‹›ŠÌK›ŠÌŠNÙ›ÜŠ]LÓÎÓ
ÊÊZœÙ]
ÌKŒÌŠÑ	LÊ‹ŒNKŒŠÑ	LÊ‹ŒWK
›ŠÓ
JŒÊ_[][™]È™NÔœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÙKÊKœÙ]\ØYÙJÝ
JKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJKœÙ][™^

NÛ]Û[™]ÈYJ™]È
Ý™\^ÛÛÜœÎˆL˜[œÜ\™[ˆL\Üš]NˆLKÚYNœÝ›ÙÎˆLK›[™[™ÎœZ_JJNÜ™]\›ˆÛ‹›˜[YOH‘›[YHÛ™ÝY\È[™Ü\šÜÈ‹Û‹™œ\Ý[PÝ[YHLKYK˜Y
ÛŠKYK\Ù\‘]KXÚÏJ›LJOOžÙ]›X]\šX[›ÜXÚ]OK
“X]›Z[ŠK›ŠŒ‹ŒÊKÛ‹›X]\šX[›ÜXÚ]OKŽŠœ›ŽÙ›ÜŠ]LÓ]Ó
ÊÊ^Û]ØNž›‹›ZKŽš[Ë˜\ÙN›Ù_OY›–ÓKYOQ
ŠJÓ	LÊJÞ›‹™OJÌŠËŒMÊŠ	LÊJËŒMÊœ]
YJJJ“X]›X^
ŒK›ŠNÙ›ÜŠ]ÙOLÚÙOŽÚÙJÊÊY›ÜŠ]ÙOLÐÙO™NÐÙJÊÊ^Û]ÝPÙKÊ™KLJKJŒŒJÓ	LÊ‹Œ
JŠK[Ý
JŠ‹Ì‹[Ý
›Ý
‹ŒÌŠœ]
YJÛÝ
ŒŠKÝ[Ý
›Ý
‹ŒŠ”œÊYJ‹ÍÊÛÝ
NÙ›ÜŠ]LÕŽÕ
ÊÊ^Û]	J


ŒŠÚÙJJ™JÐÙJJŒŠÕ
JŒË]UØ‹XÕÙVÉO[ZJÑ
ÊÙOÌ‘]
KÙVÉ
ÌWO[ÙJËŒJÔ™J›ÝÙVÉ
Ì—OZ[ÊÚÝ
ÊÙOÑ]Œ
___Y›ÜŠ]LÓ	NÓ
ÊÊ^Û]›I
Ó
Œ‹ŒÎNNM‹ZOJ
ŠÊÓ	MJ‹ŒLŠJÓ
‹ŒN
ILK[ÏKJÛZJ‹Ì‹ÙOKŒMŠÛZJŠKŒJÓ	LÊ‹ŒÍJKYO\]
›ŠJš[Ë™OTœÊ›ŠJš[ËÙOKŒJŠKKÌŠ›ZJNÕÙKœÙ]
ÑYKZÙKÙK™KYJÚÙKÙJÚÙK™JÚÙKYKÙJÚÙJŒ‹Ë™KZÙWK
ÙJÓ
ŒÊJŒÊ_T˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLKÙÜ›Ý\˜YK›[YNŒ__ZYŠÙKšÚ[™OOH™›[YHŠ^Û]YO[™]È™NÜ™]\›–ÖÈˆÙLŒÍÌXH‹Œ‹K‹ŽWKÈˆÙ™ŽL‹ÍKÌ‹‹Œ—KÈˆÙ™™MNH‹ŽKKŒ×WK™›Ü‘XXÚ

ÙÙK	ÙKWKYJOOžÛ]ÙO[™]ÈZJÙKKËÊNÜÙK˜[œÛ]JKÌ‹
NÛ]™O[™]ÈYJÙKÊÙK	
JNÜ™Kœ™[™\“Ü™\M
ÝYKYK˜Y
™J_JKYK\Ù\‘]KXÚÏYÙOO˜YK˜Ú[™[‹™›Ü‘XXÚ

	ÙJOOžÛ]OYÙJŠÊÝÙJŒ‹ŒÊJØYKœÜÚ][Û‹ž
ŒKŒÊØYKœÜÚ][Û‹žŽÉœØØ[KœÙ]
JËŒMŠœ]
JŒKŒÊKJËŒ
œ]
JJËŒLŠœ]
JŒ‹ÊKJËŒMŠ”œÊJŒKŒJJK	œ›Ý][Û‹œÙ]
ŒLÊœ]
J‹ÊKJ‹ŒLÊ”œÊJ‹ŠJ_JKÙÜ›Ý\˜YK›[YNŒ__ZYŠÙKšÚ[™OOHœÙ\œ[Š^Û]YOQÍJJKÙOT
YK™Ü›Ý\œÙXZXY‹\
K	XYKœYÜ™]\›ˆYKœYJ
OOžÙÙJ
K	ËŠ
_KY_ZYŠÙKšÚ[™OOH˜\›\ÈŠ^Û]YOQJJKÙOT
YK™Ü›Ý\œÜ]ZY‹\
K	XYKœYÜ™]\›ˆYKœYJ
OOžÙÙJ
K	ËŠ
_KY_ZYŠ•
ÙKšÚ[™
J\™]\›ˆ
ÙJNÚYŠÙKšÚ[™OOH\ÝYŠ^Û]YO[™]È™KÙOYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÙÙKÚYLÌŒÙKšZYÚLLŽÛ]	YÙK™Ù]ÛÛ^
Œ™ŠNÉ™š[Ý[OXÙK›ÛÈˆÙ™™ŒŒŽˆˆÌMŽØH‹	™š[™XÝ
ÌŒLŽ
K	œÝ›ÚÙTÝ[OXÙK[	›[™UÚYLL	œÝ›ÚÙT™XÝ
KKÌLLN
K	™š[Ý[OXÙK›ÛÈˆÌØLŽˆˆÙ™™ŒÙˆ‹	^[YÛH˜Ù[\ˆ‹	^˜\Ù[[™OH›ZYHŽÛ]ÙOMMÙÈÙKOL‹	™›ÛH˜›ÛŠÝÙJÈœÙ[Ü™ÚXHŽÝÚ[J	›YX\Ý\™U^
ÙK›X™[
KÚYŒŽ‰‰ÙOŒN
NÉ™š[^
ÙK›X™[MŒÙKœÝXÍL
KÙKœÝX‰‰Š	™›ÛHš][XÈÜÙ[Ü™ÚXH‹	™š[Ý[OXÙK›ÛÈˆÍXLØLLŽˆˆØŽXØ™ˆ‹	™š[^
ÙKœÝX‹MŒNŽL
JNÛ]O[™]ÈÊÙJNÝK˜ÛÛÜ”ÜXÙOYšNÛ]YO[™]ÈYJ™]ÈÛŠKËÍŠK™]È
ÛX\K›ÙÎˆL_JJKÙOMÊÊÙK\
NÝYKœÜÚ][Û‹œÙ]
ÙKL‹ŒJKYKœ›Ý][Û‹žKKŒMŽÛ]™O[™]ÈYJ™]È
Œ‹Œ‹ÙKÊK™]È
ØÛÛÜŽˆˆÍXŒØŒˆŸJJNÜ™KœÜÚ][Û‹œÙ]
ÙKÌ‹L‹ŒÊNÛ]YO[™]ÈYJ™]È[ŠKŽKŒ‹ŒŠK™]È
ØÛÛÜŽˆˆÍXŒØŒˆŸJJNÞYKœÜÚ][Û‹œÙ]
ÙKL‹ŒŠKYKœ›Ý][Û‹žKKŒMŽÛ]O[™]ÈYJ™]È
‹ŒK‹ŒËŒÍŒŠK™]È
ØÛÛÜŽˆˆÍMÎŸJJKO[™]ÈYJ™]È
KMKKK‹ŒŠK™]È
ØÛÛÜŽ˜ÙK[[Z\ÜÚ]™N˜ÙK[[Z\ÜÚ]™R[[œÚ]N˜ÙK›ÛËÍN‹ŒŒŸJJNÜ™]\›ˆKœÜÚ][Û‹žOKŒ‹KœÜÚ][Û‹žOXÙK›ÛËŒÎ‹L‹YK˜Y
YK™KYKKJKÙÜ›Ý\˜YKYŠ
OOžÝK™\ÜÜÙJ
KYK˜]™\œÙJ]OžÙ]™Ù[ÛY]žOË™\ÜÜÙJ
K]›X]\šX[Ë™\ÜÜÙJ
_J___ZYŠÙKšÚ[™OOH›X\šÈŠ^Û]YO[™]ÈYJ™]ÈJŽLËK
K™]È
ØÛÛÜŽ˜ÙK[ˆÙ™LÌ‹˜[œÜ\™[ˆLÜXÚ]N‹ŽK\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JJKÙO[™]ÈYJ™]È›ŠKÍ
K™]È
ØÛÛÜŽ˜ÙK[ˆÙ™LÌ‹˜[œÜ\™[ˆLÜXÚ]N‹Œ‹\Üš]NˆLK\\ÝˆLKÚYNœÝ›ÙÎˆL_JJNØYKœ›Ý][Û‹žYÙKœ›Ý][Û‹žKT›ËÌ‹YKœÜÚ][Û‹žOYÙKœÜÚ][Û‹žOKÛ]	[™]È™NÜ™]\›ˆ	˜Y
YKÙJK	œ™[™\“Ü™\LËYKœ™[™\“Ü™\YÙKœ™[™\“Ü™\LËÙÜ›Ý\‰X\šÎ™Ù__ZYŠÙKšÚ[™OOH›[™HŠ^Û]YO[™]È™KÙO[™]È
ØÛÛÜŽ˜ÙK[˜[œÜ\™[ˆLÜXÚ]N‹ŒŒË\\ÝˆL\Üš]NˆLKÚYNœÝ›ÙÎˆL_JK	[™]ÈYJ™]ÈÛŠ‹JKÙJNÉœ›Ý][Û‹žKT›ËÌ‹	œÜÚ][Û‹œÙ]
JKYK˜Y
	
NÛ]ÙOYÙK˜ÛÛ™J
NÝÙK›ÜXÚ]OKÍŽÛ]O[™]È[ÎÝK›[Ý™UÊK‹
KK›[™UÊŒJKK›[™UÊ‹
KK›[™UÊ‹ŒÍJKK›[™UÊŒLŠKK›[™UÊK‹ŒÍJNÛ]YO[™]ÈYJ™]ÈJJKÙJNÜ™]\›ˆYKœ›Ý][Û‹žT›ËÌ‹YKœÜÚ][Û‹œÙ]
KŒÊKYK˜Y
YJKÙÜ›Ý\˜YK[™NˆL_ZYŠÙKšÚ[™OOH˜ÛÛ™HŠ^Û]YO[™]ÈYJ™]È›ŠKŒ›ËÌ‹JÙK˜\˜ßJK
ÙK˜\˜ßJJŒŠK™]È
ØÛÛÜŽ˜ÙK[ˆÙ™™H‹˜[œÜ\™[ˆLÜXÚ]N‹ŒŽ\Üš]NˆLKÚYNœÝ›ÙÎˆL_JJNØYKœ›Ý][Û‹žKT›ËÌ‹YKœ›Ý][Û‹žT›ËYKœÜÚ][Û‹žOKNÛ]ÙO[™]È™K	[™]È™NÜ™]\›ˆYKœØØ[KžOKLK	˜Y
YJKÙK˜Y
	
KÙÜ›Ý\™Ù__ZYŠÙKšÚ[™OOH›[™HŠ^Û]YO[™]ÈYJ™]È
Œ‹Œ‹KŠK™]È
ØÛÛÜŽ˜ÙK[ˆÙ™™LHŸJJKÙO[™]È™NÜ™]\›ˆÙK˜Y
YJKÙÜ›Ý\™ÙK[™N˜Y__ZYŠØ–ØÙKšÚ[™J\™]\›ˆŠÙKšÚ[™ÙK[ÙK[ŠNÚYŠÙKšÚ[™OOH[›]Š^Û]YOX×Ê\
KÙO[™]È™NÜ™]\›ˆ[JYK[›]‹ÙK
KÙK˜Y
YKœ›ÛÝ
KÙÜ›Ý\™ÙKÙXS[ÛœÝ\ŽŠ	ÙJOOžÛÊYKÙK	˜ÝYJKYKœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒÊ‘ÊŒK	ÚÛOÏÌJJ_KY˜YK™œ™Y__ZYŠÙKšÚ[™OOH˜œ˜XÚÙ[ˆŠ^Û]YOW×Ê\
KÙO[™]È™NÜ™]\›ˆ[JYK˜œ˜XÚÙ[ˆ‹ÙK
KÙK˜Y
YKœ›ÛÝ
KÙÜ›Ý\™ÙKÙXS[ÛœÝ\ŽŠ	ÙJOOžÔ×ÊYKÙK	˜ÝYJKYKœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒLŠ‘ÊŒK	ÚÛOÏÌJJ_KY˜YK™œ™Y__ZYŠÙKšÚ[™OOH˜œ˜XÚÙ[œ›ÛÝŠ^Û]YOQWÊ
NÜ™]\›žÙÜ›Ý\˜YK™Ü›Ý\ÙXS[ÛœÝ\Ž˜YKœÜÙ__ZYŠÙKšÚ[™OOH[›][\Š^Û]YOY—Ê
NÜ™]\›žÙÜ›Ý\˜YK™Ü›Ý\ÙXS[ÛœÝ\Ž˜YKœÜÙ__ZYŠ•š[˜ÛY\ÊÙKšÚ[™
J^Û]YORÕ
ÙKšÚ[™\
KÙO[™]È™NÜ™]\›ˆ[JYKÙKšÚ[™ÙK
KYKœ›ÛÝœØØ[KœÙ]ØØ[\ŠKŒŠKÙK˜Y
YKœ›ÛÝ
KÙÜ›Ý\™ÙKÙXS[ÛœÝ\ŽŠ	ÙJOO‰
YK	ÙJKY˜YK™œ™Y__ZYŠ\–ØÙKšÚ[™J^Û]YO]JÙKšÚ[™ÙK[ÙK[‹ÙK™^YJNÚYŠWËš\ÊÙKšÚ[™
I‰˜YKØ\›Š^ØYK™Ü›Ý\\Ù\‘]KœØÝ[Ú[™XÙKšÚ[™Û]ÙO^ÜYXÙ\Î–×K™\ÝÎ–×_NØYK™Ü›Ý\\]SX]š^ÛÜ›
L
KYK™Ü›Ý\˜]™\œÙJYOOžÞYKš\ÓY\Ú	‰žYK›X]\šX[™\^ÛÛÜœÉ‰ŠÙKœYXÙ\Ëœ\Ú
YJKÙKœ™\ÝËœ\Ú
YK™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈJKÐ\œ˜^J
JJ_JNÛ]	XYK›Ë˜ËÙOXYKØ\›‹O[[ÞY
ÙKÙKšÚ[™\ØÙK[	ÌKÙK[Ÿ	ÌWKÙK™^Y_	Ì—WJK[ŠYOOžØYK™Ü›Ý\\Ù\‘]KœØÝ[Y^YKYI‰I‰˜YKØ\›Š‹‹J_JNÛ]ÛÎYK[Ýš[™ÎœÙ_OXYK™O^YOOYK™ÛÛ[_YK™ÚÜÝÖÜÙVÌKYOOOHœÛ[H‰‰œÙVÌ—WNYK˜Û]ÜÏÜÙKœÛXÙJLŠN–×NØYKØ\›JYKJOOžÚYŠOVÞYKWKYÙKœØÝ[Y
^ÝÙJYKJNÜ™]\›Ÿ[]O^YOÜ™JJN–×NÙ›ÜŠ]]ÙˆÙKœYXÙ\ÊY]›X]\šX[YÙKœÚÚ[œÖÞYOÒKš[˜ÛY\Ê]
OÌŽŒNŒ_KYKœYJ
OOžÙÙK™ÛÛ™OHLXÊÙJ__\™]\›ˆY_\™]\›ˆÛÛœÛÛKØ\›Š•[šÛ›ÝÛˆXÝÜˆ‹ÙKšÚ[™
KŠ˜Ü˜]HŠ_Y[˜Ý[Ûˆ
ÙJ^ÚYŠÙK˜ÛÛË™\ÜÜÙJ
Kœ™[[Ý™JÙK™Ü›Ý\
KÙKœYËŠ
KÙKØ]\Ë™\ÜÜÙJ
KÙKØ]Ú[\›ŠY›ÜŠ]YHÙˆØš™XÝ˜[Y\ÊÙKØ]Ú[\›ŠJXYK›X]\šX[™\ÜÜÙJ
NÚYŠÙK™šY\	‰˜ÙK™Ü›Ý\˜]™\œÙJYOOžØYK›X]\šX[Ë™\ÜÜÙJ
KYKš\ÔÚ[É‰˜YK™Ù[ÛY]žK™\ÜÜÙJ
_JKÙK™›[YJ^Û]YO[™]ÈÙ]ØÙK™Ü›Ý\˜]™\œÙJÙOOžÚYŠÙKš\ÓY\Ú
Y›ÜŠ]	Ù–×K˜ÛÛ˜Ø]
ÙK›X]\šX[
JXYK˜Y
	
_JNÙ›ÜŠ]ÙHÙˆYJYÙK™\ÜÜÙJ
_ZYŠÙKœš[YJY›ÜŠ]YHÙˆÙK™Ü›Ý\˜Ú[™[ŠXYK›X]\šX[™\ÜÜÙJ
KYKš\Ó[™TÙYÛY[É‰˜YK™Ù[ÛY]žK™\ÜÜÙJ
NÚYŠÙK›[™_ÙKšÙY[
Y›ÜŠ]YHÙˆÙK™Ü›Ý\˜Ú[™[ŠXYK›X]\šX[™\ÜÜÙJ
NØÙK™Ü›Ý\˜]™\œÙJYOOžÚYŠYKš\ÓY\Ú	‰ŠYK™Ù[ÛY]žK\Ù\‘]KšÙY\YK™Ù[ÛY]žK™\ÜÜÙJ
KÙKœ\œÛÛ‰‰ˆXYKœ\™[\Ù\‘]KœÝÛÜ™	‰˜YHOOXÙK™Ü›Ý\\Ù\‘]KœÝÛÜ™
J^ØYKœÚÙ[]ÛË™\ÜÜÙJ
NÙ›ÜŠ]ÙHÙ–×K˜ÛÛ˜Ø]
YK›X]\šX[
JYÙK›X\Ë™\ÜÜÙJ
KÙK™\ÜÜÙJ
__J_[]OJÙKYJOOšJÊÙKYJKÙKYJKÏ[[OJ
OO\[Ùˆ^OH‰‰Š^K›ÛŸ^Kœ›Ø[JOÔ^K›YJ
N›[Ù[˜Ý[ÛˆÊÙKYKÙJ^Û]	[™]ÈÙ]ÙO[™]ÈX\Ù›ÜŠ]HÙˆÙJ]KšÚ[™OOHœšKXXÝÜˆ‰‰ÙKœÙ]
K˜XÝÜ‹JNÙ›ÜŠ]HÙˆÙJ^ÚYŠKšÚ[™OOHœšKXXÝÜˆŠXÛÛ[YNÉ˜Y
KšY
NÛ]YOXË™Ù]
KšY
KÙO]KšÚ[™
ÊK[ˆŠJÊK›ÛÚÏËœÙYYÏÈˆŠJÊK›ÛÚÏË˜ÛØ]ˆŠNÝYI‰YKšÙ^HOO\ÙI‰Š
YJKË™[]JKšY
KYO[[
KY_
YOTÊJKYKšÙ^O\ÙKËœÙ]
KšYYJK˜Y
YK™Ü›Ý\
KYKœÙY[XYJNÛ]™O]YK™Ü›Ý\YOJKœÚ^™_JJŠK™Ü›ÝÏÏÌJKO]KÚ[™O]K›[Ý™_]]KžHO[[ÝKžN—ÏÌ‘Ê
Ù_JJKžKžŠJK]Y]
ÊK›Y
K™OXYJÊKšY›[™Ý
ŒKÊÝKž
‹ŒJNÚYŠYKœÚ\	‰Š]
ÏK
œ]
™JŒK
JKYK™Ü›Ý\\Ù\‘]K™›I‰Š]
Ï]YK™Ü›Ý\\Ù\‘]K™›JžYJËJœ]
™JŒ‹ŒŠKUJŒK
žYJK™K\Ù\‘]K™šY	‰Š]
ÏKŒJËŒŠœ]
™JŒKÊJK™K\Ù\‘]KšÜ	‰Š]
ÏRJÚ
]
™JŠJJŒKŒŠžYJKKœÚ[šÉ‰Š]O]KœÚ[šÊK™KœÜÚ][Û‹œÙ]
Kž]KžŠKYK™›[YI‰œ™K\Ù\‘]KXÚÊYKKšX]
K™Kœ›Ý][Û‹œÙ]
K[Kœ›ÝYKœÚ\ËŒJœ]
™JJÊKœ›Û
NKœ›Û–VˆŠK™KœØØ[KœÙ]
YJŠJËŒJŠKš\
JKYJŠKKŒŒŠŠKš\
JÕJ‹ŒJKYJŠJËŒJŠKš\
JJKYK˜[Ø\šÉ‰Š™KœØØ[KžJ]K™˜]Ôš\ÙKYKØ]\Ë\]JYJJKYK˜Z[›[YI‰ŠYK˜Z[›[YKš\ÚX›O]K›]YK˜Z[›[YKœØØ[KžOKŒÍ
ËŒJœ]
YJÊÐ™JJKYK›[™I‰œ™KœØØ[KœÙ]
KÚYKKœÚ^™JKYKšÙY[	‰YKšÙY[
K]ÏÊ
OOŒ™Ù_JK™K\Ù\‘]K›X[UXÚÏËŠ™KJKYKœÜ[ËŠKYK]ÏÊ
OOŒ™Ù_JKYKœÙXS[ÛœÝ\ËŠKYJKYK˜ÛÝYš\™
^Û]ÙO]KšYOOH˜ÛÝYÙY[\^Y\ˆ‹ÙO]KšÚ[™OOH˜ÛÝYÚ[™ÜÈŽÑÙI‰•ÙOÊ™KœÜÚ][Û‹˜ÛÜJ‹™Ü›Ý\œÜÚ][ÛŠK™Kœ]X]\›š[Û‹˜ÛÜJ‹™Ü›Ý\œ]X]\›š[ÛŠJN‘ÙI‰K˜Z\˜›Ü›™OOOHLI‰šËšÚ[™OOHš[\‰‰Š™KœÜÚ][Û‹žJÏSX]›X^
‹™Ü›Ý\œÜÚ][Û‹žKY]
JKYK˜ÛÝYš\™
YKKÙOÚ›[]
_ZYŠYK™šY\	‰YKXÚÏËŠYKK]ÏÊ
OOŒ™Ù_JKK˜]XÚÉ‰•J^Û]ÙOUJ•NÜÝÚ]Ú
K˜]XÚÊ^ØØ\ÙH˜Ú\™ÙHŽœ™Kœ›Ý][Û‹žKŒŒÊ•K™KœØØ[KžO^YJŠKKŒŒÊ•JNØœ™XZÎØØ\ÙHœÝ[˜ÙHŽœ™KœØØ[KžO^YJŠKKÊ•JK™KœØØ[Kž^YJŠKKŒN
•JNØœ™XZÎØØ\ÙHœÝÛÛÜŽœ™Kœ›Ý][Û‹žKLŠ‘ÙK™Kœ›Ý][Û‹žKŒÍÊœ]
›Ê•JK™KœÜÚ][Û‹žJÏ^YJŒ‹
•NØœ™XZÎØØ\ÙHœÚÛÝŽœ™Kœ›Ý][Û‹žKKŒŒÊ•K™KœØØ[Kž^YJŠJËŒNJ‘ÙJNØœ™XZÎØØ\ÙHœÛ[HŽœ™Kœ›Ý][Û‹žKKŒŒJ•K™KœØØ[KžO^YJŠJËŒŠ•JNØœ™XZÎØØ\ÙH™ÝX\™Žœ™Kœ›Ý][Û‹žJÏKLŠ•NØœ™XZÎØØ\ÙHœÚHŽœ™Kœ›Ý][Û‹žKŒŽ
•NØœ™XZÎØØ\ÙHœÜ]Žœ™KœØØ[Kž^YJŠJËLŠ•JK™KœØØ[KžO^YJŠKKŒÊ•JNØœ™XZÎØØ\ÙH˜\œÝŽœ™KœØØ[K›][\TØØ[\ŠJËŒÍŠ‘ÙJËŒJœ]
J•JJNØœ™XZÎØØ\ÙH›\šÈŽœ™KœØØ[KžO^YJŠJËJ•JNØœ™XZÎØØ\ÙH™˜Z[ˆŽœ™KœØØ[Kž^YJŠJËŒ
œ]
Œ
•JJK™Kœ›Ý][Û‹žKŒÌŠ‘ÙNØœ™XZÎØØ\ÙHœ\ÚŽœ™Kœ›Ý][Û‹žKKŒMŠ•K™Kœ›Ý][Û‹žKOKŒŒŠ•NØœ™XZß_Y[ÙHK›Ü[Œ	‰Š™Kœ›Ý][Û‹žKŒ
˜LJKK›Ü[ŠŽ
K™KœØØ[KžJLKKŒN
˜LJKK›Ü[ŠŽ
JNÚYŠ™Kš\ÚX›OH]KšY[‰‰ˆJKšYOOH˜ÛÝYÙY[\^Y\ˆ‰‰KšÚ[™OOH˜ÛÝYÚ[™ÜÈŠKYKœ\œÛÛŠ^Û]ÙO]YKœ\œÛÛ‹\Ù\‘]NÚYŠ\[Ùˆ^OH‰‰”^KšYÚ™XXÚË™ÚX[	‰ˆ]K[É‰”^K™˜\ŠKžKžŠO
^Û]›T^K›YJ
NÜ™Kœ›Ý][Û‹žOSX]˜][ŒŠ›‹ž]Kž›‹ž‹]KžŠKYKšYÚ™XXÚX[ÏÏ]YKœ\œÛÛ‹œ›Ý][Û‹žYKœ\œÛÛ‹œ›Ý][Û‹ž]YKšYÚ™XXÚX[‹KŒMY[ÙHYKšYÚ™XXÚX[ˆOO]›ÚY	‰ŠYKœ\œÛÛ‹œ›Ý][Û‹ž]YKšYÚ™XXÚX[‹[]HYKšYÚ™XXÚX[ŠNÑÙK›[Ý™I‰‘ÙK›[Ý™J™K™JŽJ‹
KÙK™Ù\Ý\™I‰ŠÙK™Ù\Ý\™K˜[YOUOÌKŠÕNK[ÏËÊËJœ]
YJ
N‹ŒÊKÙK˜›[šÉ‰ŠÙK˜›[šË˜[YOQÊŽMK]Ú
™IMLŠJŒLJJNÛ]]ÙK™Ù]
KšY
NÚYŠ	‰‘ÙK˜›Û™\ÊZYŠYK˜ÛÛÏÏTU
YKœ\œÛÛŠKYK˜ÛÛœÚÝÊœÝYÙK˜œ™XZÛÝ]
KœÝYÙOOOLÊ^ÝYKšXÙTÜÙOÏÏSØš™XÝ™œ›ÛQ[šY\ÊØš™XÝ™[šY\ÊÙK˜›Û™\ÊK›X\

Ù›‹JOO–Ù›‹œ]X]\›š[Û‹˜ÛÛ™J
WJJNÙ›ÜŠ]Ù›‹[ÙˆØš™XÝ™[šY\ÊYKšXÙTÜÙJJQÙK˜›Û™\ÖÙ›—Kœ]X]\›š[Û‹˜ÛÜJ
_Y[ÙHYKšXÙTÜÙO[[Ù[ÙHYK˜ÛÛ	‰ŠYK˜ÛÛ™\ÜÜÙJ
KYK˜ÛÛ[[YKšXÙTÜÙO[[
NÛ]\™K\Ù\‘]KœÝÛÜ™Ô	‰Šš\ÚX›OH]K™\Ø\›YYœ›Ý][Û‹žKKKUJŠK˜]XÚÏOOH™ÝX\™ËNŒKJJÊKœÝÚ[™ß
JŒ‹ŒKœ›Ý][Û‹žOJKœÝÚ[™ß
J‹ŽJK˜]XÚÏOOH™ÝX\™ÕJŒKŽŒ
KK™šYÚ[™ÏOOHœ™XÚÛ\ÜÈ‰‰Šœ›Ý][Û‹žKKKKJ•Kœ›Ý][Û‹žKOSX]œÚ[Š™J
J‹ŒŒË™Kœ›Ý][Û‹žOKŒMŠ•JKK™šYÚ[™ÏOOHÙZYÚ‰‰ŠœØØ[KœÙ]
KMKKŒ‹KŠKœ›Ý][Û‹žKKKL‹ŒJ•JÌ‹Ž
ŠKœÝÚ[™ß
K™Kœ›Ý][Û‹ž
ÏKŒJ•JKK™šYÚ[™ÏOOHœÙ[[™[‰‰Šœ›Ý][Û‹žKŒŠ•Kœ›Ý][Û‹žKKŒÍKKŒŠ•JÌKÍ
ŠKœÝÚ[™ß
Kœ›Ý][Û‹žOKLJ•JËŒJŠKœÝÚ[™ß
JJ_ZYŠYK˜™X[J^Û]ÙOQJ
KÙOQÙOÑÊŒL‹LJK
—ÊÙKž]KžÙKž‹]KžŠKLMŠKÍŒ
JNŒNÝYK˜™X[K›X]\šX[›ÜXÚ]OJŒŠËŒJœ]
YJŒÊJJ•ÙKYKœš[™ËœØØ[KœÙ]ØØ[\ŠJËŒŠœ]
YJŒÊJKYK˜™X[Kš\ÚX›OHWßZYŠYK›X\šÉ‰Š™KœØØ[KœÙ]
KœÚ^™KKKœÚ^™JKYK›X\šËœØØ[KœÙ]ØØ[\ŠÊŒ‹K™š[
JJKKšÚ[™OOH˜ÛÛ™H‰‰œ™KœØØ[KœÙ]
KœÚ^™KKKœÚ^™JKYK›[™J^Û]ÙOXJKž]KžŠKÙOXJKž‹
KžLÏÑÊJKž‹KžŒŠJJJÊK›Y
KKžŒŠKUÙK˜ÛÛ™J
KœÝXŠÙJKZ›[™Ý

NÜ™Kœ›Ý][Û‹œÙ]

K™KœØØ[KœÙ]
KKJKYK›[™KœÜÚ][Û‹˜ÛÜJ
K›][\TØØ[\ŠJKYK›[™KœØØ[KœÙ]
KœÚ^™_KKœÚ^™_JKYK›[™Kœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊJK
K››Ü›X[^™J
J_[]	O]YK›[Ýš[™ÎÚYŠ	J^Û]ÙO\™K\Ù\‘]NÊYKØ\›š[™ÈOOUOŒOŒ	‰YKØ\›‘›ÜˆOO]K˜]XÚÊI‰ŠYKØ\›š[™ÏUOŒYKØ\›‘›Ü]K˜]XÚËYKØ\›ŠYKØ\›š[™ËK˜]XÚÊJKÙK™˜[œÏÉK™›Ü‘XXÚ

ÙK
OO•ÙKœ›Ý][Û‹žKŒJœ]
YJŒKŒZ
‹
JNKšÚ[™OOH™[™\ØZ[ÉK™›Ü‘XXÚ

ÙK
OOžÕÙK\Ù\‘]Kœ™]˜XÝÕÙKœØØ[KžOLKKŽMJŠKœÚ[
N•ÙKœ›Ý][Û‹žKŒÊ’Jœ]
™JJÚ
_JNKšÚ[™OOHœÚÚ\\ˆÉK™›Ü‘XXÚ

ÙK
OOžÛ]P™JŒL
Ú
”›Ê‹NÕÙKœ›Ý][Û‹žKÊœ]

J’KÙKœÜÚ][Û‹žOL‹ŒMŠËŒMÊ‘ÊœÊ
JJ’_JN‘ÙK˜ÛÚ[ÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœÜÚ][Û‹žKMJœ]
™JKZ
‹ŽJJŠŒÊÒJKÙKœÜÚ][Û‹žOKŠÊOOLÕJŒKŽšOOLOÕJŒNŒ
_JNYK›Ëš[\ÉK™›Ü‘XXÚ

ÙK
OOžÚ	K›[™ÝLOÕÙKœÜÚ][Û‹žOJYK›Ë˜šYÏÌK‹ÊJŠK
œ]
™JŒ‹Z
ŒKŒJKLKŒŠNŠÙKœÜÚ][Û‹žOKLJÌKŒŠœ]
™JŒKŠJÕJŒËÙKœ›Ý][Û‹žUJ‹J_JNYK›Ë˜\›\ÏÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žKŒJœ]
™JŒKJÚ
JÕJ‹ŒËÙKœ›Ý][Û‹žKŒJ”œÊ™JŒKŒÊÚ
ŒŠ_JN‘ÙKœÜ[ÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žKXYJŠJËJš
_JNYK›ËÚ[™ÜÏÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žJ	LÌN‹LJJŠKœÙ]YËŽN‹ŒŠËJŠKUJJœ]
™JŠYK›ËÚ[™ÜÏŒ‹OÍÎŒLÊJJÕJ‹ŽJ_JNYK›Ë™ÛÛ[OÉK™›Ü‘XXÚ

ÙK
OOžÛ]Z	LOOL›ZÌN‹LNÕÙKœ›Ý][Û‹žTËUJŠOOLK˜]XÚÏOOHœÛ[HÌ‹N‹JJÒJ‹Šœ]
™JŠJ™›Ž’J‹Êœ]
™JŠJ‹Y›ŸJNYK›ËÚ[OÉK™›Ü‘XXÚ
ÙOOžÕÙKœ›Ý][Û‹žKŒÊœ]
™JŒK
_JNYK›Ë™ÚÜÝÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žZËKŒÍKUJŒKJËŒŠœ]
™JŒŠÚ
N‹ŒÊœ]
™JŒ‹ŠÚ
_JNYK›Ë˜™[ÉK™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žKŒÊœ]
™JŒŠÚ
_JN‰K™›Ü‘XXÚ

ÙK
OOžÕÙKœ›Ý][Û‹žRJ‹ÍJœ]
™JŽJÚ
”›ÊŠ	LÌN‹JJÊIK›[™ÝÌÔ›ÎŒ
JKJYK›Ë˜Û]ÜÉ‰šIK›[™ÝLÕJ‹ŽNŒ
_J_ZYŠK™˜YHO[[	‰K™˜YOI‰Š™Kš\ÚX›O\™Kš\ÚX›I‰K™˜YO‹ŒJKYK›Ü™\”\\ËŠYJKYKØ]Ú[\›Š^Û]ÙOKŽLJËŒÊœ]
YJŽJÝKž
JËŒJœ]
YJŒŒJÝKžŠNÝYKØ]Ú[\›‹™[X™\‹œØØ[KœÙ]
ÙKKŒŽ
‘ÙKÙJKYKØ]Ú[\›‹š[Ë›X]\šX[›ÜXÚ]OKŒM
‘Ù_]YKœ\œÛÛ‰‰ŠKØ]ÚÜÙ_YKÚ\ÝJI‰’WÊYKKØ]ÚÜÙKYJKYKœ\œÛÛ‰‰K›ÛÚÏËœ™\ÝÜÙOOOHš[H‰‰ž—ÊYKYKK[ÊKK™XY	‰ˆ]KØ]ÚÜÙI‰Š™Kœ›Ý][Û‹žXLJKKK™XY
ŒÊJ_Y›ÜŠ]ÝKYW[ÙˆÊIš\ÊJ_

YJKË™[]JJJNÚYŠ
^Û]O]\[Ùˆ^OˆHÌ”^K™\ÚÜÛÛË›YÚ˜YOËŠ
_Ù˜ÛÛÜ‹œÙ]ØØ[\ŠKKŽJJ__[]LŒÏ[™]È›Ø]Ì\œ˜^J
ŒÊK[™]È›Ø]Ì\œ˜^J
ŒÊKV×NÙ›ÜŠ]ÙOLØÙOØÙJÊÊPÖØÙJŒÊÌWOKNNNNK‹œ\Ú
ÛY™NŒŽ˜J
_JNÛ]O[™]È™NÒKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JËÊJKKœÙ]]šX]J˜ÛÛÜˆ‹™]È™JÊJNÛ][™]ÈZ[\œ˜^JL

NÙ›ÜŠ]ÙOLØÙOLØÙJÊÊ^Û]YOS—Ê
ÙILÌ‹LMKJKÌMKK

ÙOJKLMKJKÌMKJNÔ–ØÙJOT–ØÙJ
ÌWOT–ØÙJ
Ì—OLMK–ØÙJ
Ì×OLMJ‘ÊLJK
KXYJJŒ‹ŠJ_[][™]È›Ê‹Ì‹ÌŠNÐ‹›XYÑš[\P‹›Z[‘š[\YÚK‹›™YYÕ\]OHLÛ][™]ÈœŠK™]ÈÜŠÜÚ^™N‹ŽMKX\‹™\^ÛÛÜœÎˆL˜[œÜ\™[ˆLÜXÚ]N‹ŽMK\Üš]NˆLK›[™[™ÎœXK›[™Ü˜Î“ØK›[™ÝœË›[™Ü˜Ð[N•ÜË›[™Ý[NœßJJNÓ™œ\Ý[PÝ[YHLK‹˜Y

NÛ]OLL[™]È™NÙ[˜Ý[ÛˆŠÙKYKÙK	ÙKONKYONÙOKÊ^ÒœÙ]
ÙJNÙ›ÜŠ]™OLÜ™O	Ü™JÊÊ^Û]YOUOJJÌJIUO^–ÞYWKOSX]œ˜[™ÛJ
Jœ˜‹]]JŠŒÊÓX]œ˜[™ÛJ
J‹Ž
NÕK›Y™O\ÙJŠŠÓX]œ˜[™ÛJ
J‹ŠKK‹œÙ]
œÊJJ™]YJŠŒÊÓX]œ˜[™ÛJ
JK]
JJ™]
KÖÞYJŒ×OXÙKÖÞYJŒÊÌWOXYKÖÞYJŒÊÌ—OYÙKÞYJŒ×ORœ‹ÞYJŒÊÌWOR™ËÞYJŒÊÌ—OR˜Ÿ_[]ÏV×NÙ[˜Ý[ÛˆÊÙKYKÙK	HˆÙXY™™™ˆ‹ÙOLKOLÊ^Û]YO[™]ÈYJ™]ÈJË
ÙK‹
ÙKŒ‹K›ËÌ‹LKŒK‹ŒJKÊ	ÍJJNÝYKœ›Ý][Û‹œÙ]
T›ËÌ‹
NÛ]ÙO[™]È™NÝYKœØØ[KžOKLKÙK˜Y
YJKÙKœ›Ý][Û‹œÙ]
ŒL‹ÙKŒJŠX]œ˜[™ÛJ
KKJK–VˆŠKÙKœÜÚ][Û‹œÙ]
ÙK
ÏÌJÙKYJJJÝKYJK˜Y
ÙJKËœ\Ú
ÙÎœÙKNYK‹ŒŸJ_[]Ï[™]È][™]ÈZK]Ê˜Ý]\ÜÈŠK‹KH˜Ý]\ÜÈ‹O]ÊÚ[œÈŠK]ÊÚ[œÈŠK™O]Ê™Ü™X]›YHŠKYOV‹™OVÚYKK™WNÙ[˜Ý[ÛˆJÙJ^ÚYŠJOO\‹™Ü›Ý\	‰’OOXÙJJ^Õ\‹™Ü›Ý\XÙKOU‹\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]YHÙˆ™JXYKš\ÚX›OHLKYKœ™[[Ý™Qœ›ÛT\™[

NÖXÙOOOH™Ü™X]›YHÛ™N˜ÙOOOHÚ[œÈÜNšYK
OË–Èš[™
È—_ŠK˜Y
ŠKOË–Èš[™
È—I‰–‹œÜÚ][Û‹œÙ]
ŒËKŒ‹ŒJKÙOOOHÚ[œÈ‰‰Š
OË–Èš[™H—_ŠK˜Y

KœÜÚ][Û‹œÙ]
KŒËKŒ‹ŒJJ__[]YO[™]È
ØÛÛÜŽˆˆÙ™ŽXLØÈ‹˜[œÜ\™[ˆLÜXÚ]NŒ\Üš]NˆLK›[™[™ÎœZK›ÙÎˆL_JKOVÈŠÈ‹‹H—K›X\
ÙOOžÛ]YO[™]ÈYJ™]È
ŒÍŒŽKKŒÍKJKYJNÜ™]\›ˆYKš\ÚX›OHLKYK\Ù\‘]KœÚYOXÙKY_JKYO[™]ÈYJ™]È[ŠŒ‹ŒÍŒŠKYJNÙYKš\ÚX›OHLKYKœÜÚ][Û‹œÙ]
‹ŒJNÙ[˜Ý[ÛˆÊÙJ^Û]YOXÙO‹ŒŽÙ›ÜŠ]ÙHÙˆJXYI‰™ÙKœ\™[OO\‹™Ü›Ý\\Ù\‘]K˜›Û™\ÏË–È™›Ü™X\›HŠÙÙK\Ù\‘]KœÚYWI‰Š‹™Ü›Ý\\Ù\‘]K˜›Û™\ÏË–È™›Ü™X\›HŠÙÙK\Ù\‘]KœÚYWOË˜Y
ÙJKÙKœÜÚ][Û‹œÙ]
KMK
JKÙKš\ÚX›OXYNØYI‰™YKœ\™[OOV‰‰–‹˜Y
YJKYKš\ÚX›OXYKYK›ÜXÚ]OXLJŽÙJ‹Ž
_Y[˜Ý[ÛˆJÙJ^Û]YOV×KÙO[™]È›Ø]Ì\œ˜^JL
K	[™]È™KÙO[™]È™JÙKÊKœÙ]\ØYÙJÝ
KO\ÊÙKŒÍJNÉœÙ]]šX]JœÜÚ][Ûˆ‹ÙJKK™\\ÝHLÛ]YO[™]ÈYJ	JNÜ™]\›ˆYK™œ\Ý[PÝ[YHLKYKš\ÚX›OHLK˜Y
YJKÙ[šY\Î˜YKÜÎ™ÙKÙ[Î‰]ŽÙKX]KY\ÚY__[]O^ÈŠÈŽœJˆÙYY™ˆŠK‹HŽœJˆÙŒÍŽHŠ_KÙO[[Ù[˜Ý[ÛˆYJÙJ^Ù›ÜŠ]Ù[šY\Î˜YKÜÎ™ÙKÙ[Î‰]ŽÙKX]KY\ÚY_[ÙˆØš™XÝ˜[Y\ÊJJ^Ù›ÜŠØYK›[™Ý	‰˜ÙKXYVÌK[YO‹ŒLNÊXYKœÚY

NÛ]ÙOLÙ›ÜŠ]™OLNÜ™OYK›[™ÝÜ™JÊÊ^Û]YOXYVÜ™KLWKOXYVÜ™WNÙ›ÜŠ]HÙ–ÞYK˜˜\ÙKYK\K\YK˜˜\ÙKK\K˜˜\ÙWJYÙVÜÙJÊ×ORKžÙVÜÙJÊ×ORKžKÙVÜÙJÊ×ORKžŸIœÙ]˜]Ô˜[™ÙJÙKÌÊKÙK›™YYÕ\]OHLYKš\ÚX›O\ÙOŒK›ÜXÚ]OQÊ
ŠKJÙKJYK˜]
LJOË[YOÏØÙJJKËŒLJJ__Y[˜Ý[Ûˆ

^Ù›ÜŠ]ÙHÙˆØš™XÝ˜[Y\ÊJJXÙK™[šY\Ë›[™ÝLY[˜Ý[Ûˆ™JÙKYJ^Û]ÙOT^K[YK	XÙOØYJÈŽˆŠØÙKš[™^›[ÚYŠÙI‰˜ÙKœ\ÙO‹ŒŒ‰‰˜ÙKœ\ÙOŽJ^×ÙHOOI	‰

NÙ›ÜŠ]ÙHÙˆM
‹™Ü›Ý\YJJ^Û]OYVÝÙKœÚYWK™[šY\ËYO]K˜]
LJNÊ]Y_ÙK]YK[YO‹ŒL‰‰ÙK\™\Ý[˜ÙUÊYK\
O‹ŒÊI‰ŠKœ\Ú
Ë‹‹ÙK[YN™Ù_JKK›[™Ý‰‰KœÚY

J_WÙOIY[ÙHÙ_
ÙO[[
NÒYJÙJ_Y[˜Ý[Ûˆ
ÙJ^ÚYŠÙOË›[™Ý
^Ý

NÙ›ÜŠ]YHÙ–ÈŠÈ‹‹H—JY›ÜŠ]ÙHÙˆÙK™š[\Š	OŠ	œÚY_ŠÈŠOOOXYJKœÛXÙJMŠJYVØYWK™[šY\Ëœ\Ú
Ë‹‹™ÙK[YN”^K[Y_JNÒYJ^K[YJ__Y[˜Ý[Ûˆ]
ÙKYKÙJ^Û]	T^K˜Ý]\ÜÔÜÙOËŠ
KÙOIËÙX\ÛŸ^KÙX\Û’YËŠ
_˜Ý]\ÜÈŽÚYŠJÙJK™J	ÙJK‹š\ÚX›OXÙKš\ÚX›OXÙI‰ÙOOOHÚ[œÈ‹XÙJ\™]\›ŽÛ]OQÊLJKYJJKYO\]
J”›ÊNÚYŠOË–Èš[™
È—J^ÚYŠÙJ^Ö‹œ›Ý][Û‹œÙ]
SX]”KÌ‹KŒMJKœ›Ý][Û‹œÙ]
SX]”KÌ‹ŒMJNÜ™]\›ŸZYŠ	^K˜Ý]\ÜÑÝX\™ËŠ
J^Ö‹œ›Ý][Û‹œÙ]

Kœ›Ý][Û‹œÙ]

NÜ™]\›ŸZYŠÙOOOH™Ü™X]›YHŠ^Ö‹œ›Ý][Û‹œÙ]

K›
‹ÙJNÜ™]\›ŸZYŠÙOOOHÚ[œÈŠ^Ö‹œ›Ý][Û‹œÙ]
ÍK
Kœ›Ý][Û‹œÙ]
ÍK
NÜ™]\›ŸV‹œ›Ý][Û‹œÙ]
OËKŒN‹ÍK
KI‰ŠVÈ\\ŠÈ—Kœ›Ý][Û‹œÙ]
LKKKJYKŽKL‹ŒÊKŒK–VˆŠKVÈ™›Ü™X\›JÈ—Kœ›Ý][Û‹œÙ]
KŒJŠK]JK
KK˜Ú\Ýœ›Ý][Û‹žJÏKK]KVÈš[™
È—K™Ù]ÛÜ›]X]\›š[ÛŠÊKš[™\

K‹œ]X]\›š[Û‹˜ÛÜJÊK›][\J‹œ]X]\›š[ÛŠK›][\JËœÙ]œ›ÛQ][\Š‹œÙ]
^Kœš\ÙPÝ]ÌKŒKLŠN‹ŒÍ
ŠKKJKKŒL‹Œ
K–VˆŠJJJ_Y[ÙH‹œÜÚ][Û‹œÙ]
KŒKLKÊK‹ŽMJËŠYKJËŽJYJK‹œ›Ý][Û‹œÙ]
OËŒN‹KŒ‹OÌKKLÊN‹ŒL‹–VˆŠKÙOOOHÚ[œÈ‰‰ŠœÜÚ][Û‹œÙ]
LKŒK‹ŽMKJKœ›Ý][Û‹œÙ]
KŒ‹
J_Y[˜Ý[Ûˆ™JÙJ^Û]YOXLJŒKÊÙKSŠJNÓXÙNÙ›ÜŠ]ÙOLÙÙOÙÙJÊÊ^Û]	^–ÙÙWNÚYŠJ	›Y™OL
J^ÚYŠ	›Y™KOXYK	›Y™OL
^ÐÖÙÙJŒÊÌWOKNNNNNØÛÛ[Y_I‹žKOLŒŠ˜YKÖÙÙJŒ×JÏI‹ž
˜YKÖÙÙJŒÊÌWJÏI‹žJ˜YKÖÙÙJŒÊÌ—JÏI‹žŠ˜Y__RK˜]šX]\ËœÜÚ][Û‹›™YYÕ\]OHLK˜]šX]\Ë˜ÛÛÜ‹›™YYÕ\]OHLÙ›ÜŠ]ÙOQË›[™ÝÙÙKKNÊ^Û]	QÖÙÙWKÙOQJ
NÝÙI‰Š	™ËœÜÚ][Û‹ž]ÙKž	™ËœÜÚ][Û‹ž]ÙKžŠK	OXYK	›K›X]\šX[›ÜXÚ]OQÊ	
ŒËŠK	L	‰Šœ™[[Ý™J	™ÊK	›K™Ù[ÛY]žK™\ÜÜÙJ
K	›K›X]\šX[™\ÜÜÙJ
KËœÜXÙJÙKJJ__[]Ý^ØØ]™N–ÈˆÍMN‹ˆÍ˜MÍ‹ˆÌØLÎMÈ‹ˆÙ™˜ŒÍXÈ—KZ[™N–ÈˆÍXM‹ˆÍØMYH‹ˆÌÙŒÍ™ˆ‹ˆÙ™˜Ì˜H—KÜž\–ÈˆÍMÍN˜H‹ˆÍÌÍH‹ˆÌØÌÙH‹ˆÎ˜ÍÙ™ˆ—KÛ–ÈˆÍXŒØŒŽ‹ˆÍÙLŒÌÈ‹ˆÌØÌŽYH‹ˆÙ™˜ÙŽˆ—K[\N–ÈˆÎMÍH‹ˆØŒLXÈ‹ˆÍYMŒÎ‹ˆÙ™™LH—KXÙN–ÈˆÍÙ˜Ùˆ‹ˆØÌYM™ŒÈ‹ˆÍY˜YH‹ˆÙ™˜Y™ˆ—K›ÛÝ–ÈˆÍMXLØH‹ˆÍ™ØMH‹ˆÌÌÍL˜È‹ˆØÎY™ŽH—K]˜N–ÈˆÍLÌÍ‹ˆÍ˜LÙÎ‹ˆÌ™YŒˆ‹ˆÙ™ØLØH—KXœ˜\žN–ÈˆÍ˜MLÌ‹ˆÎYŒÙ‹ˆÍLÌ˜H‹ˆÙ™™XL—K™YYŽ–ÈˆÌØ™ØÈ‹ˆÍY˜LØL‹ˆÌŽLYH‹ˆÎY™™XH—KÛXÚÎ–ÈˆÎMXÈ‹ˆØ˜˜ÌH‹ˆÍ˜ÍÌÍØÈ‹ˆÙN™ˆ—K™X[N–ÈˆÍ˜MŽÈ‹ˆÎXMÍ™‹ˆÍŒÍM˜ˆ‹ˆÙ™˜ÌH—_KO^ØØ]™N–ÖÈ˜›Û™\È—KÈ›]\Ú›ÛÛH‹ˆÎMÙ˜Ì‹ˆÙ™™ˆ—KÈœÚ\™‹ˆÍØN˜Œ‹ˆØN˜Ù‹—KÈœÝÛ™H‹ˆÍ™ŽXN‹ˆ‹—WKZ[™N–ÖÈ˜Ø\‹ˆØÎNLØH—KÈ™ÙX\ˆ‹ˆÎØMXH‹ˆÍXMLØH‹ŽKÈ˜Ü˜]H—KÈ˜˜\œ™[‹ˆÍXMÌ—KÈœÚ\™‹ˆÙLLH‹ˆÙ™™NH‹WWKÜž\–ÖÈÛXˆ‹ˆÎ˜MÎ‹ˆ‹×KÈ™Ü˜]™H‹ˆÍXMÎ—KÈ˜›Û™\È—KÈš˜\ˆ‹ˆÍÙŽXN‹ˆÍMLŽ—KÈ›[\‹ˆÎ˜ÍÙ™ˆ‹ˆ‹ŽWKÛ–ÖÈ˜˜\œ™[‹ˆÎML˜H—KÈ˜Ü˜]H—KÈœ›ÜH‹ˆØŽXMYˆ—KÈ˜Ú\Ý—KÈ›™]—KÈ˜[˜ÚÜˆ‹ˆÍ˜MÎ‹ˆ‹×WK[\N–ÖÈœÝ]YH‹ˆÙ™™MÈ‹ˆ‹ŽWKÈš˜\ˆ‹ˆØÎNMH‹ˆÙ™™LL—KÈœÝ]YH‹ˆÎ™Î‹ˆ‹ŽKÈ˜›ÛÚÈ‹ˆØMMÌLØÈ‹ˆÙ™™MÈ—KÈœÝÛ™H‹ˆÙ™™NH‹ˆ‹×WKXÙN–ÖÈœÚ\™‹ˆØÙ™YY˜H‹ˆÎ˜ÎN‹ŽWKÈœÚ\™‹ˆØNŒ‹ˆÙ™™™™™ˆ‹—KÈ˜›Û™\È—KÈ˜›Ø]‹ˆØŽN‹ˆ‹WWK›ÛÝ–ÖÈ›]\Ú›ÛÛH‹ˆØÍ˜H‹ˆÙ™™ˆ—KÈ›]\Ú›ÛÛH‹ˆÙLLLØÈ‹ˆÙ™™ˆ‹KŒ×KÈ™›ÝÙ\ˆ‹ˆØÎY™ŽH‹ˆÙ™™LH—KÈœÙYY‹ˆØÎNLØH‹ˆÎ˜Í˜H‹KKÈ˜›Û™\È—WK]˜N–ÖÈœÚ\™‹ˆÙ™ØLØH‹ˆÙ™˜Ì˜H‹×KÈœÚ\™‹ˆÍXLØM‹ˆÙ™ŽMH‹ŽWKÈ˜›Û™\È—KÈœÝÛ™H‹ˆÙ™ŽLØH‹ˆ‹—WKXœ˜\žN–ÖÈX›H‹ˆÙ™™XL‹ˆØÎNLXH—KÈ˜›ÛÚÈ‹ˆØŒLÙH‹ˆÙ™™MÈ‹KKÈ˜›ÛÚÈ‹ˆÌÙ™È‹ˆÙ™™ˆ‹KKÈ›]\ˆ‹ˆØÍN˜ˆ‹ˆ‹KŒ—KÈ˜ÛØÚÈ‹ˆ‹ˆ‹ŽKÈ›[\‹ˆÙ™™XL‹ˆ‹×WK™YYŽ–ÖÈœÚ[‹ˆÙ™˜ŽL‹ˆÙ™™ˆ‹KKÈœÚ\™‹ˆÙ™ŽXL‹ˆÙ™˜ÌÎ‹×KÈœÚ\™‹ˆÍY™Î‹ˆØŒ™™Œ‹×KÈ˜[˜ÚÜˆ‹ˆÍM˜MÎ‹ˆ‹ŽKÈ˜Ú\Ý—KÈš˜\ˆ‹ˆÍ™˜NL‹ˆÙÎL—WKÛXÚÎ–ÖÈ˜›Ø]‹ˆÎMXÈ‹ˆ‹×KÈ˜ÛØÚÈ‹ˆ‹ˆ‹ŽWKÈ˜Ú\Ý—KÈœÚYÛˆ—KÈ˜ØYÙH‹ˆ‹ˆ‹×KÈ™Ü˜]™H‹ˆØXXŒ˜˜H—WK™X[N–ÖÈ›]\Ú›ÛÛH‹ˆÙ™ŽXÍ‹ˆÙ™™ˆ‹K—KÈ˜ÛØÚÈ‹ˆ‹ˆ‹KŒWKÈ™YÙÈ‹ˆØÌŒ™ˆ‹ˆÙ™ŽXY‹KKÈ™›ÝÙ\ˆ‹ˆÙ™™Œ‹ˆÙ™™NNH‹K—KÈ›Z\œ›Üˆ‹ˆÙ™˜ÌH‹ˆ‹ŽWW_NÙ[˜Ý[ÛˆJÙKYKÙK	
^ÖJ
NÛ]ÝÙKKYKÙWOXÝØYW_Ý˜Ø]™K™O[™]ÈYO[™]È™KOJ™K	JOOŠÙVÉWOË–Ð™WOÏÈˆÈŠOOOHˆÈŽÚYŠ	Ë›Ý][™J\Ê™K	›Ý][™K	
™K	JOOˆˆÈŠÛ™]È™J™JK›][\TØØ[\Š	JK™Ù]^Ýš[™Ê
JNÙ[ÙH›ÜŠ]™OKLNÐ™OXÙK›[™ÝÐ™JÊÊY›ÜŠ]	OKLNÉOXÙVÌK›[™ÝÉJÊÊ^Û]ÙOIJ™ÙKÙOP™J™ÙNÚYŠJ	K™JJ^Û]HLNÙ›ÜŠ]›KLNÙ›ŽÙ›ŠÊÊY›ÜŠ]KLNÔŽÔ
ÊÊUJ	JÙ›‹™JÔ
_
HL
NÚYŠZ
XÛÛ[YNÛ]IË˜Ý]]Ø^OÌKŒN˜YOOOHšÛŸYOOOH›Xœ˜\žHŸYOOOH[\HÍÎŠÌ‹ŠÚ
]
	JŒËŒJÐ™JKÊJNÚYŠ	Ë˜Ý]]Ø^J^Ù›ÜŠ]Ù›‹[Ù–ÖÌKKËLKKÌWKÌLWWJZYŠUJ	JÙ›‹™JÔ
J^Û]ÛQÙJÙ›ŠŠÙJ‹KKŒMŠKUÙJÔ
ŠÙJ‹KKŒMŠK›Y›ËŒÌŽ™ÙJËŒ‹TËŒÌŽ™ÙJËŒŽÜ™Kœ\
˜›Þ‹	˜›Ø\™[™ÏÉš[[ˆÌÎMŒŽˆˆÍÌÌÈ‹Û‹Ì‹›‹
K	˜›Ø\™[™É‰œ™Kœ\
˜›Þ‹	˜˜[™[ˆØŒŽXMŽ‹Û‹LKŒK›ŠËŒM‹KŽK
ËŒMŠK™Kœ\
˜›Þ‹ˆØYNMˆ‹Û‹›ŠËŒKŒM‹
ËŒJK™Kœ\
˜›Þ‹ˆÎNÍ‹ÛŠÙ›Š‹ŒMË
Ô
‹ŒMË›ËŒ™ÙKKŒKŽËŒ™ÙKKŒJNÙ›ÜŠ]›ˆÙ–ËLKWJ\™Kœ\
˜›Þ‹ˆÍLŒÌÌYˆ‹ÛŠÙ›Š‹ŒŠÔ
ž›Š™ÙJ‹ŒÎM
Ô
‹ŒŠÙ›Šž›Š™ÙJ‹ŒÎŒMKŒM
__Y[ÙH™Kœ\
˜›Þ‹
	JÐ™JILÝÙNKÙKÌ‹ÙKÙKÙJNÚYŠYHOOHšÛ‰‰˜YHOOH›Xœ˜\žH‰‰˜YHOOH[\H‰‰œ™Kœ\
˜ÛY™ˆ‹
	JŒÊÐ™JILÝNÙKÙK
‹KÙKÙJ‹Ž
‹ŽMKÙJ‹Ž	JÐ™JKYOOOH›Xœ˜\žHŠY›ÜŠ]›LÙ›ÎÙ›ŠÊÊ\™Kœ\
˜›Þ‹ÈˆØŒLÙH‹ˆÌÙ™È‹ˆÙXMH‹ˆÍŽMXÈ—VÝÚ
	JÐ™JÙ›ŠIMKÙKK
Ù›ŠŒ‹ŒKÙKÙJŒKŒ‹KKÙJŒKŒŠ_Y[Ù^Û]JÛŠOOˆˆÈŠÛ™]È™J
K›][\TØØ[\ŠÛŠK™Ù]^Ýš[™Ê
KTOÚ
]
	JŒL‹ŽJÐ™JÎŒŠÔ
ŒÍËÊJÍÍNJILNÚYŠ	Ë˜›Ø\™[™É‰œ™Kœ\
˜›Þ‹	š[[ˆÌÍYH‹ÙKLKŒÍKÙKÙKKËÙJKYOOOHšÛŠY›ÜŠ]LÔNÔ
ÊÊ\™Kœ\
˜›Þ‹
	Ë™XÚÕ[YKKŒMJËŒÍJ”

JKÙJÊLŠJ™ÙKÍKKKÙKÙKÍKKŒMKÙJNÙ[ÙH›ÜŠ]LÔÔ
ÊÊ\™Kœ\
˜›Þ‹
YKKŒLŠËŒÊ”

JKÙJÊ	L‹KJJ™ÙKÌ‹KJËŒJ”

Í
KÙJÊ
ŒJKKJJ™ÙKÌ‹ÙKÌ‹KŒL‹KÙKÌ‹KŒLŠNÜ™Kœ\
˜›Þ‹
YKŠKÙKKŒ‹ÙKÙKKÙJNÛ]›QVØYW_K˜Ø]™NÙ›ÜŠ]ÔÛ—[Ù–ÖÌKKËLKKÌWKÌLWWJZYŠI	‰•J	JÔ™JØÛŠI‰”

ŒÊØÛŠÊÎJOI‰˜ÙVÐ™WVÉWHOOHŠˆŠ^Û]Y›–ÓX]™›ÛÜŠ

ØÛŠJÌŠJ™›‹›[™Ý
WK›YŠÌKÌW_›ÚYÌ—_›ÚY
K™Ü›Ý\T
XÛŠÍJKKNÜ›‹œÜÚ][Û‹œÙ]
ÙJÔ
ŠØÛŠ“
‹ÙJØÛŠŠÔ
“
ŠK›‹œ›Ý][Û‹žOSX]˜][ŒŠTXÛŠJÓ›‹œØØ[KœÙ]ØØ[\Š
Ì×_JJŠKŒŠËŠ”

ÌLJJJKYK˜Y
›Š___^YK˜Y
™K™š[š\Ú

JNÛ]O[[ÚYŠ	Ë˜›Ø\™[™Ê^Û]™O[™]ÈÛŠŒÌMŠNÐ™Kœ›Ý]V
T›ËÌŠNÛ]	O[™]È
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
KKŠNßXJNÉK™œ˜YÛY[ÚY\IK™œ˜YÛY[ÚY\‹œ™\XÙJ™XÌÊŒKŒMKŒ
H‹™XÌÊŒMKŒŒÌJHŠKœ™\XÙJ™XÌÊŒLKŒÌKJH‹™XÌÊŒLËËL
HŠKœ™\XÙJ™XÌÊL‹ÌËÍÊH‹™XÌÊMKÍËÎJHŠK	K›™YYÕ\]OHLO[™]ÈYJ™K	JKKœÜÚ][Û‹œÙ]
	™^]žJ	Ø]\‘\‹ŒLŠKÙK›[™Ý
™ÙJ‹JKYK˜Y
J_[]]V×NÙ›ÜŠ]™OLÐ™OÙK›[™ÝÐ™JÊÊY›ÜŠ]	OLÉOÙVÌK›[™ÝÉJÊÊZYŠÙVÐ™WVÉWOOOHŠˆŠ^Û]ÙOYŠ›[\‹ÙJK™Ü›Ý\ÚYŠÙKœÜÚ][Û‹œÙ]
	J™ÙK™J™ÙJKYK˜Y
ÙJK]›[™ÝJ^Û]ÙO[™]È›ÊÙKŒÌKŠNÕÙKœÜÚ][Û‹œÙ]
	J™ÙKK‹™J™ÙJKYK˜Y
ÙJK]œ\Ú
ÙJ__ZYŠ	
^Ù›ÜŠ]™HÙˆ	™š^\™\ß×J^Û]	OYŠ™KšÚ[™™K[
K™Ü›Ý\ÉKœÜÚ][Û‹œÙ]
™Kž™KžŠK	Kœ›Ý][Û‹žOP™Kœ›ÝYK˜Y
	J_Y›ÜŠ]™HÙˆ	›[\ß×J^Û]	OYŠ›[\‹ÙJK™Ü›Ý\ÉKœÜÚ][Û‹œÙ]
™Kž™KžŠKYK˜Y
	JNÛ]ÙO[™]È›ÊÙKMKŒ‹KÊNÑÙKœÜÚ][Û‹œÙ]
™Kž‹™KžŠKYK˜Y
ÙJK]œ\Ú
ÙJ_ZYŠI˜›Ø\™[™Ê^Û]™O[™]ÈYJ™]ÈJKŒMKKK
K™]È
ØÛÛÜŽŒMLÌNŒÌ‹ÚYNœÝJJNÐ™Kœ›Ý][Û‹žKT›ËÌ‹™KœÜÚ][Û‹œÙ]
	™^]žŒK	™^]žŠKYK˜Y
™J__[]]XYOOOHšÛ‰‰‰Ë˜Ý]]Ø^I‰ˆI˜›Ø\™[™ÏÉ›ÝÐÝYOÛÊ[‹	
NÕ
	
N›[Ó]	‰žYK˜Y
]™Ü›Ý\
K‹˜Y
YJKÏ^ÙÎžYK[\Î™][YN˜YKØ]\Ž’K]Z[“]ÛÛÜŽ›™]È™J	Ë˜›Ø\™[™ÏÈˆÌNÎˆŽ˜ÝØYWOË–Ì—_ˆÌŒŒŒŒ˜ÈŠK›][\TØØ[\Š	Ë˜›Ø\™[™ÏÌN‹ŒÍJK[\ÎœÙ__Y[˜Ý[ÛˆJ
^×É‰ŠË™]Z[Ë™\ÜÜÙJ
K‹œ™[[Ý™JË™ÊKË™Ë˜]™\œÙJÙOOžØÙKš\ÓY\Ú	‰˜ÙK™Ù[ÛY]žK™\ÜÜÙJ
KÙOOOWÏËØ]\‰‰˜ÙK›X]\šX[™\ÜÜÙJ
_JKÏ[[
_\™]\›žÜÞ[˜ÎšËXÚÎ’™K\œÝ‘‹Û\Ú“ËÝÛÜ™˜]\›ÛŽ’Ë›YQXÚÎ››Y\ÎŠ
OO–Ö‹K[\Ž“KX]™N–KZYÚKÛÝY[Ý[ÛŽ˜ÙOOžÚXÙ_KÙ]™[ÝÊ
^Ü™]\›ˆßKÜ›Ý\›Ú[Î“Ú[™Î”QŸ_]˜\žÜÚ[Ž’ÛÜÎ‘Û‹N•Y‹\Ý–Q‹Z[Ž–‘‹X^›ŸOSX]œÏUYŠŒ‹‘^Ý™[Ú\šNˆ•[™\›HXYÜØZ[‹[Y[Žˆ‘›\ÚHYÚ]XÙH‹ÝÛ™Nˆ“][˜Ú[ˆÜ™HØ\Ý[H‹^XÛÎˆ]ØZÙ[ˆHÜÜ™HÙ‹[ˆ”Ù[™HÛÛ˜\ˆ[ÙH‹ÚØX\šNˆ”ÚYÛ˜[H›XžH‹\˜Žˆ‘[™\™Ú^™HH›Ü˜ÙHØYÙH‹™[Nˆ\ÜÙ[X›HH›Ø™H‹ÚÚ\ŽˆØ[HÝ[\ˆ›\™H‹\˜Úˆ”[ˆH›Ü™XØ\ÝŸNÙ[˜Ý[Ûˆ×Ê‹K
^Û]KËKLŒÏLOJË
OOžÛ][Ë˜[Y[‰‰›œÚ]\Ë™š[™
O˜‹šÚ[™OOH™˜\›HŠKOYÖQŠ[žY‹ž[žKY‹žŠNŒKÌÚYŠÉ‰ŠOOZ_OŒÍŒ
I‰Š‹œ™[[Ý™JËœ›ÛÝ
KËœ›ÛÝ˜]™\œÙJOžØ‹™Ù[ÛY]žI‰˜‹™Ù[ÛY]žK™\ÜÜÙJ
_JKO[Ï[[
KOŒÍŒ
\™]\›ˆˆŽÛß
O[KLŒÏRÑŠK˜[Y[ŠKËœ›ÛÝœÜÚ][Û‹œÙ]
ž
Ù‹ž
‹ž‹žŠKžJÙ‹žŠK‹˜Y
Ëœ›ÛÝ
JKÏXÎÛ]XË\‹Ï\L	‰œ‹OYÏÜÍŽ˜ÉLNÌNÜ™]\›ˆËXÚÊKËÏÒ
YŠ›JNŒ
KOMÒ‘–Û˜[Y[—NˆˆŸNÜ™]\›ˆK˜XÝ]˜]OJ
OOžÛÉ‰Š\Ê_K_Y[˜Ý[ÛˆÑŠ‹J^Û][™]È™KO[™]È‹Ï[™]È‹[™]È‹ÜËKËO\š
JK[™]È™J
K›][\TØØ[\Š‹Ž
K[™]È™JˆÙ™˜˜ŠK›][\TØØ[\Š‹JKO[™]È™JˆÍX™™ˆŠK›][\TØØ[\Š‹ŠKJKËKËÏUU
OO”œ\
œ›Ý[™‹KËKËË
KÏJKËKËËL
OO”œ\
˜›Þ‹KËKËËŠNÙ[˜Ý[ÛˆJKËKÏM
^Ù›ÜŠ]LÕÎÕ
ÊÊ^Û]Ï\œÊ•ÚË\œÊŠ
ÌJKÚÎÔšJÊËQJKÊËJKÊJKJKšJÊËQJKÊJKÊQJKJ__[]JKËKÏWÊOO›JK
ÊOO–ÊÊÐÊJ‘ÛŠ
KJÊÊÐÊJ’

KKŒÌJKJKËJOO›JK
Ë
OO–ÊÊÕ
J‘ÛŠÊKK
ÊÕ
J’
ÊWK
KOTOžÛ]OT™š[š\Ú

NÜ™]\›ˆK˜Ø\ÝÚYÝÏHLK˜Y
JK_KJKËKÏLJOOžÔœÜÚ][Û‹œÙ]
KËJKœØØ[KœÙ]ØØ[\ŠÊ_KÎÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]HÙ–ËLM‹NJ^Û]ÏT
ŒMÎÚKœ\
˜Þ[[™\ˆ‹KËKKËÊNÙ›ÜŠ]OLÑOŽÑJÊÊ^Û]Ï\œÊ‘KÍ‹QÛŠÊKÏR
ÊNÚK˜˜\ŠË×ÊÌËŒŠ•ŒKJÌËŒŠ×K×ÊÌK
•JÌK
×KŒŽJKK˜˜\Š×ÊÌK
•JÌK
×K×ÊËÊ•‹Œ‹JËÊ×KŒLJ_ZKœ\
˜Þ[[™\ˆ‹ËËKËŒËËËŒÊK
KËŒ‹KKŒKKŽKŒJ_\ÝÚ]Ú
J^ØØ\ÙH™[Ú\šHŽ™›ÜŠ]Ù–ÌNËNKNK×J[JËŒNOÝN›
KÊOO–Ê
×ÊJ‘ÛŠJK

×ÊJ’
JJ‹ŽŒÎ
’
ŠJWKŒŽ
NØŠËKNKLJKŠËNLJNÙ›ÜŠ]LÔLŽÔ
ÊÊ^Û]OT
œœËÌLŽÛË˜˜\ŠÌWKÌNJ‘ÛŠJKLJ’
JKKŒJ_\
ËK‹KŽ‹Ž
NÙ›ÜŠ]KLŽÔLŽÔ
ÊÊYÊËËŠ”‹ËK‹KËKJNÜ‹œ\
˜ÛÛ™H‹K‹Œ‹‹‹ŒŠKÏJKËKÊOOžÝŠŠ’
ÊœœÊKŒŠÌÊ’
JKL‹JËŒJšÊKœ›Ý][Û‹žOKŒÊ’
ÊœœÊKŠKKLËJËJšÊKKœ›Ý][Û‹žOQ_NØœ™XZÎØØ\ÙH›[Y[ˆŽ™›ÜŠ]LÔMŽÔ
ÊÊ^Û]OT
œœËÌMŽÛË˜˜\ŠÌKÌL
‘ÛŠJKL
’
JWKŒNJKË˜˜\ŠËÌËKÌL
‘ÛŠJKL
’
JWKŒÎJ_Y›ÜŠ]KMNÔMNÔ
ÊÊ^Û]OJËJOO–×ÊŒ‹J×Ê—Ê‹ŒMKÛŠÊ‹ŒÊJŒ×NÛËšJJ
KJ
ÌK
KÌKK	LÜÎˆˆÙ™™˜ÙNHŠK
‹	LÙŽ™Š”KÊ‘ÛŠ
KKŒMJKI‰œ‹˜˜\ŠÌŠ”KÊ‘ÛŠ
KKÌŠ”
Ì‹KÊ‘ÛŠ
ÌJKKŒŠ_Y›ÜŠ]Ù–ËLKWJ\
Ë
”LKKŽK‹‹KŽJNÝÏJKËKÊOOžÝŠM
ÌŒÊ—Ê—ËLËKK
—ÊŠŽ
Kœ›Ý][Û‹žKŒMŠ’
JKŠKËJËŒŠšÊKKœ›Ý][Û‹žOKŒŒŠ’
J_NØœ™XZÎØØ\ÙHœÝÛ™HŽ™›ÜŠ]Ù–ËLKWJ^Ù›ÜŠ]OLÐOLÐJÊÊ^Û]ÏKLMJÐJŒËOMŠÊÊÌMŠJŒÌŽNÚK˜˜\ŠË×Ë
Œ—K×ËK
Œ—KŒÌJKK˜˜\Š×ËKLK
Œ—K×ÊÌË
Œ—KŒLÊ_ZK˜˜\ŠKËLM‹‹
Œ—KÌLËÌ
Œ—KJNÙ›ÜŠ]OLÐOLŽÐJÊÊ\
KKLMŠÌ‹ŠK‹Ž
Ì‹ŒMJK
Œ‹MÊNÚK˜˜\ŠÔ
ŒLËKÔ
ŒLËN
Ô
ŒLÍ‹KKŒJ_\
Ë‹ËKK
KËœ\
˜Þ[[™\ˆ‹ËK‹KKŠNÙ›ÜŠ]LÔŽÔ
ÊÊ\‹œ\
˜ÛÛ™H‹KÛŠ
JŒËK

JŒËKËŠÔ	LËKÊNÝÏJKËKÊOOžÛ]WÊ—ÎÝŠLMŠÍL
•ÊÍKŒÎ
•KU
ŠŠKœ›Ý][Û‹žKŽL‹ŠKL‹‹LKJËŒŒÊšÊKKœ›Ý][Û‹žOQJ‹NØœ™XZÎØØ\ÙH›^XÛÈŽ™›ÜŠ]LÔLŽÔ
ÊÊ^Û]OLM
‘ÛŠ
Œ‹
KÏLL
’

Œ‹
NÙ›ÜŠ]OLÑONÑJÊÊ^Û]ÏUO–ÐJ•ÍKJËŒŒÊ’

ŒKÊÔ
KÊ•ÍJÒ

ŒKŠÔ
WNÛË˜˜\ŠÊJKÊJÌJKŒLŠKË˜˜\ŠÊJKÚÊJVÌJÒ
JKÊJVÌ—JÌKŒWKŒJ_[Ë˜˜\ŠˆÙ™™LXXÈ‹ÌKÐKK×KŒŽ
KË˜˜\ŠËÐK×KÐKJÔ	M×KJK
Ë	LØÎ™KJÔ	MË‹Œ‹KŒ‹‹ŒŠK‹œ\
˜˜[‹ŠKŠ—Ë‹‹Š_Y›ÜŠ]Ù–ËLKWJ\
K
ŒËËJNÝÏJKËKÊOOžÝŠŒŠËŽJ’
YŠ—ÊJKŠKŠ×ÊŒMËJËŒÊšÊKKœ›Ý][Û‹žOQ_NØœ™XZÎØØ\ÙH[Ž™›ÜŠ]LÔÎÔ
ÊÊ^Û]OT
œœËÌÎÚK˜˜\ŠËÑÛŠJJË
JJ×KÑÛŠJJLK
JJKŽJ_Y›ÜŠ]LÔÔ
ÊÊ[JK	LÝN›
KÊOO–ÊK
×ÊJ‘ÛŠJJ‘ÛŠ
‹ŒÎJKLŠÊK
×ÊJ’
JK
K
×ÊJ‘ÛŠJJ’

‹ŒÎJWKŒŒÊNÜ
KËL‹JKŠKK‹LŠNÙ›ÜŠ]Ù–ÛË—JXŠKM
K
M
NÝÏJKËKÊOOžÙ›ÜŠ]Õ×[Ù–ÖÔKÐKWWJ^Û]JÊ—ÊÐÊILNÝŠL‹ÊÌMJ‘ŒNJÑ
Kœ›Ý][Û‹žOKŒÍŠ’
J__NØœ™XZÎØØ\ÙHœÚØX\šHŽ™›ÜŠ]Ù–ËLKWJ^Ù›ÜŠ]OKMNÐOMNÐJÊÊ^Û]ÏLËŒM‹KŒÊJNÙÊËOOOKLÈˆØ™LÍÌÍÈŽˆˆÎNNX˜H‹JŒKŽKÊ”KÍ‹‹L‹LŠKÊËKJŒKŽKMK
ÊËŒÊJ”Ì‹ŒŒKŒMŠ_Y›ÜŠ]OLÐOÐJÊÊ[Ëœ\
˜ÛÛ™H‹ILÙŽˆˆÙMLÌH‹LLKPK
Œ‹KKŒŒJKKŒ‹KKŒŒJJ_\
ËKLË‹ÊKÊËL‹KLË‹ŠKÊËKK‹‹‹M‹ÊNÙ›ÜŠ]Ù–ËLKWJ[ËšJÍËKËLLKL
”KËM‹KÊK
Ë‹LLK
Œ‹ËKJNÜ
‹KKËÊKÏJKËKÊOOžÛ]ML
—ËLNÝŠŒŠÌŠ’
JK
Kœ›Ý][Û‹žKŒÊ’
JKŠK
ÌM
ÌÌÊ—Ë
ÌŠ’
JK‹ÏÌN‹Œ
_NØœ™XZÎØØ\ÙH˜\˜ˆŽ™›ÜŠ]LÔÔ
ÊÊ[J‹	LÙŽ›
KÊOO–ÊKŒÍJÔ
‹Ê×ÊJ‘ÛŠJKŒMŠ’

JÔ
K
KŒÍJÔ
‹Ê×ÊJ’
JWKŒLMŽ
NØŠK‹KŒÌËN
K
KˆÌLŒY‹NKŒJNÙ›ÜŠ]LÔŽÔ
ÊÊ^Û]OT
œœËÍŽÙÊËKLÊ‘ÛŠJKLÊ’
JKË‹Ë‹ËŠKÊËLÊ‘ÛŠJKLÊ’
JKKŽK‹ŒKŒÍ
_XŠËLË
K
‹‹
K
‹‹Œ‹
KÏJKËKÊOOžÝŠNKKŒÊšÊKœ›Ý][Û‹žWÊœœËŠKN
KKœ›Ý][Û‹œÙ]
ŒÌ‹J‹Š_NØœ™XZÎØØ\ÙHœ™[HŽ™›ÜŠ]LÔNÔ
ÊÊ^Û]OT
œœËÌNÙÊËK
‘ÛŠJKŠ’
JŒÊK
’
JK‹Ë‹JK
‹
‘ÛŠJKÊ’
JŒÊK
’
JKMJ_Y›ÜŠ]Ù–ËLKWJY›ÜŠ]OKLNÐOLNÐJÊÊ[Ë˜˜\ŠËÌÊ”JŒ—KÔ
ŽMJ—K
KË˜˜\ŠKÔ
ŽMJ—KÔ
ŽKNKJ×KŒÎJNÙ›ÜŠ]KMÔMÔ
ÊÊY›ÜŠ]OKLŽÐOLŽÐJÊÊT
”
ÐJON	‰™ÊË

ÐJIMÈˆÍMÍÍÈŽ™
‹ŽLËJ‹ŽMËKŒ
”
”ŽKŽ‹ŒŠNÜ
ËKKK
KÏJKËKÊOOžÝŠL
×ÊŠ
Œ‘ŠKŒLŠÌŠ—ÊJKŠKL‹KËWÊKKœ›Ý][Û‹žOQJŒ‹œ›Ý][Û‹žOKJ’
J_NØœ™XZÎØØ\ÙH˜ÚÚ\ˆŽ™›ÜŠ]LÔNÔ
ÊÊ[JË	LÏÈˆÙ™ÌŒXÈŽ™‹
KÊOO–Ê
Ô
‹Ê×ÊJ‘ÛŠJK
ÊËN
”
×ÊJ’
JJËJ’
ŠJÔ
‹JK
JŒŠÔ
‹LÊJWKŒL‹ÌŠNÜ
K‹M‹‹Ž
NÙ›ÜŠ]KMÔMÔ
ÊÊYÊKË
”ŽKT
”
‹ŒŽLËËŒKKŒMJ”
NÙ›ÜŠ]Ù–ËLKWJ[JË‹
KÊOO–ÌLŠ‘ÛŠJJ×Ë
’
JJÌŠ’
ŠJÔ
J×ËŠ‘ÛŠŠJÔ
WKK
NÜ
‹KKÊKÏJKËKÊOOžÝŠNJËJšÊKœ›Ý][Û‹žQJ‹ŒÍŠKLŠ‘ÛŠÊœœÊKN
ÎJ’
ÊœœÊKÊ_NØœ™XZÎØØ\ÙH˜\˜ÚŽ™›ÜŠ]LÔŽÔ
ÊÊ^Û]OWÏO–ÑÛŠÊ•Y‹ÌÊJ
Ê•Y‹ÌÊJNÛËšJJ
KJ
ÌJKÌK	LÛ™ŠKËšJJ
ÌJKJ
KÌNK	LÈˆÙÎÌŽ™ŠK
‹	LÚKLŠ‘ÛŠ
•Y‹ÌÊKLŠ’

•Y‹ÌÊKKŒÊ_Y›ÜŠ]LÔÎÔ
ÊÊ^Û]OT
ŒKŒÎÛJ‹‹
ËJOO–ÊLÊÑJJ‘ÛŠÊK
LÊÑJJ’
ÊJ‘ÛŠJK
LÊÑJJ’
ÊJ’
JWKŒMË
_XŠ‹L‹
K
‹MK
KÏJKËKÊOOžÝŠMÊÌŠ’
JKJËŒŽ
šÊKœ›Ý][Û‹žOQKŠKMË
KKœ›Ý][Û‹œÙ]
ŒËÊœœËJ‹ŒÊ_NØœ™XZß^JJNÛ]O^JÊKÏ^JŠNÜ™]\›žÜ›ÛÝXÚÎŠKÊOOÊKËKÊ__]˜\žÜÚ[ŽœØKÛÜÎ˜ÌKN“[K\ÝZ][ŒŽ˜XŸOSX]	VÖÌ”š[ˆ˜[H‹œÚ[ÈZ[\ˆ‹˜ÍŒÌMXˆ‹ŒŒÌŒˆ‹š[X[ˆ—KÌK‘]˜H‹›Ü˜ÚYœ™YY\ˆ‹ŒÎMŽLH‹™LŽMˆ‹š[X[ˆ—KÍ•\›È™[›ˆ‹šÚ]H˜XÙ\ˆ‹ŒNNXNH‹ŒÍŒŒÙˆ‹œ™XXÚ—KÍKØ[H‹œX\›]™\ˆ‹ŒŽH‹ŒLLMH‹œ™YYˆ—KÎœ˜[H\›ˆ‹œÚÞHÛÝ\šY\ˆ‹ÌÌÍÎ‹™Œ˜Ù˜ˆ‹˜Ù[]\ˆ—KÌLK“™[š]™]‹˜ÛØÚÛXZÙ\ˆ‹˜™MLÌH‹ŒNÌH‹š[X[ˆ—KÌMK“[™[ˆ‹œÙYYÙY\\ˆ‹Œ˜ÍÍÍH‹MLØˆ‹™Ü›Ý™H—KÌM‹“ÜÜØH‹›[ÝØ\™[ˆ‹YLÌMYH‹˜˜XØ™ŽH‹š[X[ˆ—KÌN’[›È]Z[‹™Û\ÜØ›ÝÙ\ˆ‹ŒŒŽ˜N‹ŽŒÌMÈ‹š[X[ˆ—KÌ‘™[ˆÛ›ÝÈ‹˜Z[ÝZYH‹LŒX™ˆ‹LÌ™LH‹š[X[ˆ—KÌ‹[\ˆ‹˜ÚÚ\ˆX\Ý\ˆ‹ŒÍML‹˜Ž‹™ÚX[—KÌÌ‹“[ZH‹œš\ÛHÝ]\ˆ‹ŒÌÍ˜Xˆ‹ŽM™YXÈ‹™Ù[H—KÌÍË”\[X™\ˆ‹˜™[›Ý[™\ˆ‹˜ŽÙŒÌˆ‹˜MXŒ˜H‹™Ø\™ˆ—KÍK•™^XH‹›ÛØ[›ÈØÛÝ]‹ŽÍH‹™ŽXMŒ˜È‹š[X[ˆ—KÍM’Ù\Ý‹Ú[™™XY\ˆ‹ŒØÍXH‹ŒÌŒŒLÍˆ‹š[X[ˆ—KÍŒË‘[H‹›ØÚÈ[™Ú[™Y\ˆ‹XÍŽLH‹˜™MŒŽ‹™Ø\™ˆ—KÍ‹’\šHš[˜Ú‹™™\Ý]˜[[[Y\ˆ‹˜ŒL™MMˆ‹ŒÌNLÌÈ‹š[X[ˆ—KÍŽ“X\›È‹œÚ[Ø\™\ˆ‹ŒÌ˜Îˆ‹ŒÍMMXNH‹œ™YYˆ—KÍÌË‘[È‹˜ÛÝYÝ\™^[Üˆ‹MMÙ˜ÎH‹™LØNMÍÈ‹œ[YH—KÍÍË“[Ü™[‹œÜÜ™H˜\›Y\ˆ‹ŽLŒLÌH‹ÍÙŒÌˆ‹›[ÜÜÈ—KÎLK\Ú™\›ˆ‹š[™HÙX]™\ˆ‹ŒÍÎMŽ‹ŒÌ‹œ™XXÚ—KÎN”ÛÛ™\Ü\ˆ‹YH\ÝÜšX[ˆ‹Œ˜ÍLÍÎ‹˜ŒNXŽ‹š[X[ˆ—KÌLK–šXH‹œÜXÙHœ›ÚÙ\ˆ‹˜™LÍÍŒ‹ŒLYŒÌˆ‹œ™XXÚ—KÌLM“Üš\È‹›Z\œ›ÜˆÛZ]‹ŒÌ˜ÍÈ‹™ÙMYH‹™Ù[H—WKSÏVÈ’HYHÚ[ÈÚXÙKˆÛ˜ÙH[ˆXKÛ˜ÙH[ˆ[Ü›š[™ÈYÚˆ‹’ÛÝ[ˆ\™WLŒN\ÈH™\žH˜\™HÛ[˜]ÜˆÛˆ[Ý\ˆ]ˆ‹‘š\œÝÛ™H\ÝH\˜›ÜˆØ[^\ÈHÝ\ˆHÚ]HH‹’HØ[ˆX\ˆHÜ˜XÚÙYX\›™Y›Ü™HHÙYH]ˆ‹“]\œÈ›H˜\Ý\ˆÚ[ˆ[ÝHX]™HÝ]H\ÛÙÚY\Ëˆ‹•\ÈØ]Ú[œÈHZ[]H˜\ÝˆHZÙH]š[™È[YHÈÜ\™Kˆ‹H›Ü™\ÝØ[ˆš][ˆ]]HØÚÙ]Ùˆ[Ý\œËˆ‹‘Û—LŒN]œš[™ÈHÜ˜ÚˆH[ÝÈÚ[ÚÝÈ\ÈHØ^Kˆ‹–[ÝHØ[ˆ›ÝÈHÚÛHÝ[œÙ][ÈH›ÝH\™Kˆ‹‘›ÛÝÈ^H›ÛÝš[Ëˆ\ÜXÚX[HÚ\™H^HÝÜˆ‹’X\ˆ]XÚÏÈ]LŒN\ÈÝ\ˆÝÙ\Ý›ÚXÙHØ\›Z[™È\ˆ‹HÛÛÙš\ÛHÜ]ÈHYÚˆHÜ™X]Û™H]È]˜XÚËˆ‹’HÙY\Hš\œÝ™[H]™\ˆØ\Ýˆ\œšX›HÛÝ[™ˆ‹’YˆH\Ú˜[ÈÚY]Ø^\ËÝ\[›š[™Ëˆ‹ÛÝ[HÝ\ÝÈ™]ÙY[ˆH˜[›™\œËˆ]LŒN\ÈÛ[Üœ›Ý×LŒN\ÈÙX]\‹ˆ‹•HØ[˜[š\Ù\È^XÝHÛ™H[Xˆ™Y›Ü™HHYH\›œËˆ‹–[Ý\ˆ›ÛÝÝ\È\™H[ˆH™X]ZXYˆHZÙH]ˆ‹•\ÈÚ[Ý[Ú[™ÜÈH[™H^HÚ\Ý\ˆ]YÚ]ˆ‹’WLŒN]™H˜]Ûˆ\ÈÛÝY™YH[Y\Ëˆ]™Y\Ù\ÈÈÚ]Ý[ˆ‹•Hš[Û]Ø\ÈÛÈ[ˆHÛÝ\ˆH›YHÛ™\ÈÙ]˜[Y\Ëˆ‹•žH\ÈÛ›ÝˆH\™\ˆHÚ[™[ËHYÚ\ˆ]ÛËˆ‹’H›Ý[™HÚÛHZ\ÜÚ[™ÈYX\ˆ[ˆHYHX\šÜËˆ‹“Û™H[˜Ú›ÜˆØ\›]ˆÛÈ›ÜˆÛÝ\˜YÙKˆ‹’HX]™HÛ™HÛÜ›™\ˆÙˆ]™\žHZ\œ›Üˆ[œÛ\ÚYˆH]H^\Ý\žKˆ—KÏ[™]ÈX\
ÖÍŒ—KÌLKWKÌ‹Í—KÌÍËÌKÍM×KÍŒË—KÍ‹×KÍÍË×WJKÏ[OžÛ]O[‹œÚ]\Ë™š[™
OšÚ[™OOHÝÛˆŠNÜ™]\›žÚY›‹šY›‹ž
ÙKžŽ›‹žJÙKžŸ_K×Ï[OŠÞ›‹ž
Û‹œÜžŽ›‹žJÛ‹œÜœÚÜ™JÛ‹œÜœÚYÛŠJNÙ[˜Ý[Ûˆ—Ê‹KJ^Û]ÏI‹›X\

ÝËKËK×KJOOžÛ]ÏZVÝ×KZVÝË™Ù]
ÊWNÜ™]\›žË‹‹’ÊÊK˜[YN“K›ÛN”ËÛØ]ˆˆÈŠÔZ\ŽˆˆÈŠÐKÚ[™—ËÝ[N‘K[™N™SÖÑWKš\•	‰žØ]Ø^N’Ê
KN‘×ÊÊKŽ‘×Ê
___JKZVÍ×KÏ^ÚYË˜[YNˆ‘ÛÛ[ˆÜš[ÛH‹›ÛNˆ›XZ[Ú\‹œ‹žŽœ‹žJÜ‹š
ŒK‹›Ø]ˆLNÛËœ\Ú
ÊNÛ]O[™]ÈX\ÏVÜ×NÙ›ÜŠ]ÈÙˆÊ]Ë˜›Ø]
KœÙ]
ËšYÊKËš\	‰ŠKœÙ]
Ëš\˜]Ø^KšYÊKËœ\Ú
ÊJJNÙ[˜Ý[Ûˆ
ËJ^ÚYŠË˜›Ø]
^Û]SJ‹ŒÜ™]\›žÞËž
ÍŠ˜ÌJ
KŽËžŠÌÍŠœØJ
KX]Î˜XŠMŠœØJ
KÍŠ˜ÌJ
JKØZ[[™ÎˆLÎß_[]Ï]ËJJÝËœÝ[JŒÍÊILÍŒÚYŠËš\
^Û]Ø]Ø^N‘Nž‹Ž’_O]Ëš\ÚYŠNL	‰”NLÌ
^Û]TNT	NLÎLTÐŽŒKPŽÜ™]\›žÞž‹ž
ÊKž^‹ž
J“Žž‹žŠÊKž‹^‹žŠJ“X]Î˜XŠKž^‹žKž‹^‹žŠJÊÌ“[JKØZ[[™ÎˆLÎ”ÑšYËšY_TLN	‰ŠÏQ
_[]OLÍ
ÝËœÝ[IMÊÏJJÝËœÝ[JÊIPKOWÏKÏSX]›X^
ËMJKÊKMJJ“[JŒŠÝËœÝ[KLKŒJÝËœÝ[IM
‹ÏLMŠÝËœÝ[IMŠŒŽÜ™]\›žÞ”Ëž
Õ
˜ÌJÊKŽ”ËžŠÐÊœØJÊKX]Î˜XŠU
œØJÊKÊ˜ÌJÊJKY”ËšY™\Ý‘__Y[˜Ý[Ûˆ
ËJ^Û]Ï[
Ë
ËJJNÜ™]\›ŠËœØZ[[™ÏÝË˜›Ø]È“Ù™ˆŽˆ”ØZ[[™ÈÈŽˆˆŠJÚVÔËÏÏÔËšYK›˜[Y_[]‹KËKŽÙ[˜Ý[Ûˆ
ËJ^ÚYŠÈOOYßO_O[JÌŒJ\™]\›ˆNÛ]ÏSK[NÚYŠÏÊ\™]\›ˆNÛ]JËMÊKÌMÜ™]\›ˆKMÊŠKT
JŠKT
JŠJÌŠ”
_Y[˜Ý[ÛˆJËKÏHLJ^Û][
ËJKÞKŽ—ËX]Î‘KØZ[[™ÎšßOTZÏÍMŽËšÚ[™OOH™ÚX[ÌNŒLÜ™]\›ˆÉ‰ŠÏ]ËOSJKÞJÊÏÌÌÎŒ
KN—ÊÊÏÕ“X]œÚYÛŠÌJJ_JJ•
KX]ÎšÏËKLÎ˜ÌJJOLÌ“[K]ÚšÏËŒŽNËšÚ[™OOH™Ø\™ˆËNNËšÚ[™OOH™ÚX[ËŒŽ‹ß_Y[˜Ý[ÛˆŠËKËJ^Ù	‰Šš\ÚX›OHLJNÛ]ËNÚYŠJ^ÚYŠÏXK™Ù]
KšY
KWß\[Ùˆ^OH‰‰”^K›Û‰‰”^KšY\ÊË›˜[YJ_
O[
Ë
ËÊJKKšYOOSKšYZ
ËQKžQKžŠOŒMÌÊJ\™]\›ˆˆŸY[Ù^Û]MLŒÙ›ÜŠ]ÈÙˆÊ^Û][
Ë
ËÊJNÚYŠQœØZ[[™ÊXÛÛ[YNÛ]PZ
ËQžQžŠNÞ	‰Š^‹OQÏPÊ_ZYŠWÊ\™]\›ˆˆŸ[]ÏHHQKœØZ[[™ÎÚYŠ
ˆOOWßÈOO]_ˆOOPJI‰Š	‰Š‹œ™[[Ý™J
K˜]™\œÙJOžÕš\ÓY\Ú	‰•™Ù[ÛY]žK™\ÜÜÙJ
_JK	‰œ˜Ú[™[–ÌK›X]\šX[™\ÜÜÙJ
JKWË˜›Ø]Û[‰
KLŠ×ËœÝ[KV×ËšYKËšÚ[™Ë[JKZÏÛ“ÊKË˜ÛØ]
NœÉ‰œ	‰ŠœÜÚ][Û‹œÙ]
ŒKÊK˜Y

JK‹˜Y

KWËOZËPJKš\ÚX›OHLœ›Ý][Û‹žOQKžX]ËÏÊœÜÚ][Û‹œÙ]
KžŒÍJœØJKMJÊKKžŠKœ›Ý][Û‹žKŒJœØJÊŒKŒŠJN™œÜÚ][Û‹œÙ]
Kž
KKžSKžKž‹SKžJJËŒL‹KžŠK
^Û]WÏOOYÉ‰Ï[I‰ÏJÍÎÜ\Ù\‘]K™Ù\Ý\™K˜[YOUÌKŠËŠœØJÊŠN‘Kœ™\ÝËÊËŒÊœØJÊŒÊ×ËœÝ[JNŒ\Ù\‘]KœÝšYK˜[YOZßKœ™\ÝÌ‹ŒÍŠœØJ
ÊJZ
ŒM
œØJKžX]ÊKÌJKžX]ÊJK\Ù\‘]K˜›[šË˜[YOSX]›X^
KSX]˜XœÊ
Ê×ËœÝ[JIMLKŒŒJJŒLÊK\Ù\‘]K›[Ý™OËŠË
ËßKœ™\ÝÌ‹ŒÍŠZ
ŒM
œØJKžX]ÊKÌJKžX]ÊJJ_\™]\›ˆZ
ËQKžQKžŠO
ÏÌLMNŒÌŠO×Ë›˜[YJÈˆÈŠ×Ëœ›ÛNˆˆŸ\™]\›žÛ\Ý›Ë\]N‹YY]žK›Ý]N›Ú\™NšÙ]Ý\œ™[

^Ü™]\›ˆŸ__Y[˜Ý[Ûˆ“Ê‹OHˆÙXNMÈŠ^Û][™]È™KO[™]È‹ÏHˆÙ™˜ÍÈ‹HˆÌNŽÈŽÙ›ÜŠ]ÈÙ–ËLKWJ^ÚKœ\
œ›Ý[™‹‹ÊK‹Œ‹ËMJKKœ\
œ›Ý[™‹ËÊ‹K‹ŒÍKKMK
KK˜˜\ŠËÜÊËLKÜÊŒËËM—KÊNÙ›ÜŠ]OLØONØJÊÊZKœ\
˜˜[‹ˆÍ™XH‹Ê‹K
˜KNŒÎKKJNÙ›ÜŠ]OLØOØJÊÊ^Û]ÏJ‹JOO–ÜÊŠŒÌŠÝJŠLMÊ™ŠJKŠÌN
™‹ËMÊ™ŠÍ
œØJŠ“[JJWKXKÎ[
ËŒLKXOOOLOOOMÏÛÎ˜OOOMÜŽ™NÚKšJÊ
KÊJKÊJK
KKšJÊJKÊ
KÊ
K
__\™]\›ˆKœ\
˜›Þ‹ˆÎXL™H‹ËKLKŽKN
KK˜˜\Š‹ÌË×KÌ‹MWKŒÎ
KKœ\
˜˜[‹Ë‹MKŽKŽKŽJKKšJÌ‹MWKÌŒËMKÌKLMWKÊK˜Y
K™š[š\Ú

JKY[˜Ý[ÛˆÊ
^Û]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÛ‹ÚY[‹šZYÚLLÛ]O[‹™Ù]ÛÛ^
Œ™ŠK\˜[™
LÌÊNÙK™š[Ý[OHˆÙ™™ˆ‹K™š[™XÝ
LM‹MŠNÛ]OJËOL
OOˆœ™ØŠŠÜÊÈ‹ŠÊËXJJÈ‹ŠÊËXJ‹ÍJJÈŠHŽÙ[˜Ý[ÛˆÊËKËHLJ^ÙKœØ]™J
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
KK™š[Ý[OZJLÊKK™š[

KK˜™YÚ[”]

KK›[Ý™UÊ
KKœ]XY˜]XÐÝ\™UÊJ‹ŒÌ‹[
‹LKK[
KK˜™^šY\Ý\™UÊ
‹MË[
‹ŽË
‹Œ‹[
‹ŒÍ‹
KK™š[Ý[OZJ
ÌŒ‹ÍNŒ
KK™š[

KKœ™\ÝÜ™J
_Y[˜Ý[ÛˆŠËKË
^ÙKœÝ›ÚÙTÝ[OZJÎM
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

JŒÎK]JÙÊšÙK˜™YÚ[”]

KK›[Ý™UÊK
ÍÊKKœ]XY˜]XÐÝ\™UÊJÙÊ‹MÊš
ÛJ‹Ë‹
ÛJKKœ]XY˜]XÐÝ\™UÊJÙÊ‹MŠš
ÛJ‹KLM‹KN
KK™š[Ý[OZJLÌŠÝ

JŒLŒJKK™š[

_YKœ™\ÝÜ™J
NØÛÛ[Y_[]OV×KÏ\ÏOOL‹\ÏOOLNÚYŠÊ^Û]LM‹MLLÙ›ÜŠ]LÙLŽÙŠÊÊ^Û]OY‹ÌL‹LN
ÌLÊ“X]œÚ[ŠJJKÏM‹LÍŠ™ŽÜŠËLMÊJK\YÎÙ›ÜŠ]HÙ–ËLKWJ^Û]LNM
ŠÊËŒŽJ

JJŠK]JŠŒ‹ŒÊKMŒŠŠŒŠËN


JKO\YÎÙ›ÜŠ]ÏLNÝÏMŽÝÊÊÊ^Û]O]ËÍ‹Ï\
ÛJ˜Š“KYË^
ŠJ‹ŒÊÓJ“J‹ŒÍÊJÎJ“X]œÚ[ŠJŒÊÙŠNÜŠK‹ËKSJŒÊNÛ]OSX]˜][ŒŠË^K‹T
NÙ›ÜŠ]ÏL×ÏLŽ×ÊÊÊ^Û]O]

NØKœ\Ú
ÞJÊË^JJ‘KŠÊ]ŠJ‘KJÊÉLÌN‹LJJŠŒ
Ý

J‹ŽM
KŒŠÌÍŠ

KJÎ


WJ_^OTËT___Y[Ù^Û]VÖÌM‹LLWKÌ‹KÌËÌM×KÌŒÍWKÌŒMWKÌŒÌËŒWNÙ›ÜŠ]LNÙ›[™ÝÙ
ÊÊ\Š‹‹šÙLWK‹‹šÙKËY
NÙ›ÜŠ]LÙLÙ
ÊÊ^Û]Ù‹WOZÌJÓX]™›ÛÜŠÌŠWKJ	LÌN‹LJJŠKŒÍKŒJ™
ËŒÊŠ

KKJJKÏJLJÝ

JŽLJJŠNËŒÌŽŒJNÙÉ‰ŠJÏMŒ
NÙ›ÜŠ]OLÛOÛJÊÊ^Û]YŠÓX]œÚ[Š
ÛJ‹ŒLŠJ™ËÍ]KSX]˜ÛÜÊ
ÛJ‹ŒLŠJ™ËÍÜŠ‹K‹[J‹Ž
NÛ]O\
ÊILÌN‹LJJŠŒÍJËÌÊ

JKLÊÍLÊ

KÏXŠÓX]œÚ[ŠJJ‹O^SX]˜ÛÜÊJJŽÜŠ‹ËK‹ŒÊNÙ›ÜŠ]ÏLÔÏNÔÊÊÊ^Û]KŒMJÔÊ‹ŒŒNØKœ\Ú
ØŠÊËXŠJ”
ÊK^
J”JÊÉLÌN‹LJJŠÏOOMËŒÎ‹LÊÝ

J‹Ž
KÌJÌJ

KŒJÌMJ

WJ_YX‹O^__XKœÛÜ


OO™ÌWKZÌWJNÙ›ÜŠ]Ú‹K[ÙˆJ^Û]ÏLLÎJÎŠ

JÌŠŠKYÍLLŠNÚYŠ	‰

ONJ^Û]OLLÊÌLŠ

NÙ›ÜŠ]LØNØŠÊÊ[ÊŠØŠŒKŒMËKJ‹ŽLKÊÌML
NÙK™š[Ý[OHˆÙ™˜ÍNH‹K˜™YÚ[”]

KK˜\˜ÊË‹ŒŽJKK™š[

_Y[ÙHÊ‹KÙËMN™Ê_YKœ™\ÝÜ™J
_\™]\›ˆŸY[˜Ý[ÛˆJ‹KKËVÌKÏLKOLÏ[[HLJ^Û]ÜÚ[ŽšÛÜÎ™N™ŸOSX]O\˜[™
LÎ
ÚJÍLJØJŒMÌÊK]OOHœØZÝ\˜HŸOOH˜Ø[™H‹Ï]OOHœ[™HŸOOHœÛ›ÝÈ‹O]OOH˜Þ\™\ÜÈ‹]OOH›X\œÚ‹]OOHœØ]˜[›˜H‹O]OOH™›Ü™\ÝŸOOH˜ÛÝYÛÛÙ‹]OOHœ[HŸOOH˜Ø[˜[ŸOOH™\Ù\‹Ï]OOHÜ›ˆ‹OYJÈˆÍM˜ÌÎŽÈˆÎNMŒÍŽÏÈˆÍ™ŽˆˆÍNLØŒÍŠKJß
ÖÈˆÌLÍLÎH‹ˆÌMÍÙH‹ˆÍØ˜™ŒÍH‹ˆÙÙM—NœÖÈˆÎYŒÙŒˆ‹ˆÙXÎXÈ‹ˆÙ™˜ÎÈ‹ˆÙ™™H—NOOHœÛ›ÝÈÖÈˆÌŒÍXH‹ˆÍLŽÎMˆ‹ˆÙÙY‹ˆÙ™™˜Y™ˆ—N™ßOÖÈˆÌLÎMH‹ˆÌMÍXÍL‹ˆÌØÎLMÈ‹ˆÎMÎMŽ—NžÖÈˆÍ™ÌH‹ˆÎXÍÙŒˆ‹ˆÙXXÌÎH‹ˆÙ™™MÍˆ—NOOHœÚÞHŸOOH™Ù[HÖÈˆÌÍMN‹ˆÌÍÎM‹ˆÍ˜ÎX™ˆ‹ˆØ™™™H—NOOH˜˜[X›ÛÈÖÈˆÌMMŒÍÈ‹ˆÍÍ‹ˆÎ˜™ØÈ‹ˆÙ™XÍÌH—N–ÖÈˆÌLLØMˆ‹ˆÌŒŽM‹ˆÍÌYŒÎ‹ˆØÎŒˆ—KÈˆÌLŒÙ‹ˆÌMÍÍMH‹ˆÍL˜Ž‹ˆØÙLÍ™H—KÈˆÍÌL™ŒŽH‹ˆØÌNLŒˆ‹ˆÙ™ŽXÌŽ‹ˆÙ™™È—KÈˆÌLŒØ‹ˆÌÍMÌ‹ˆÍÌXNØˆ‹ˆØÍÙˆ—KÈˆÌNLÙMLÈ‹ˆÌLMMH‹ˆÍMYÎH‹ˆØ˜ÙŽˆ—WVÚIMWJJK›X\
JKOQOŠSX]›Z[Š‹ŽNNKX]›X^
ŠJKÑŸK˜ÛÛ™J
K›\œ
ÊŸ
JÌWK‰LJJKÏJ‹ËËÊOO–Ñ–ÌJÙ
ÊJ“Ë–ÌWJÕË–Ì—JÚ
ÊJ“×KOJ‹ËÊOO‘‹›X\

ËŠOO•ÊÊÖÚ—KUÊJ“ÊNÙ[˜Ý[ÛˆÊ‹Ê^Û‹œ\Ú
–ÌJÜÊ‘–ÌK–ÌWJÜÊ‘–ÌWK–Ì—JÜÊ‘–Ì—KÊ_Y[˜Ý[Ûˆ
‹ËÏMJ^Û]ÏTOOžÛ]SX]š\Ý
‹‹”J_NÜ™]\›ˆK›X\
OOœKÒŠ_KJÔK‹WKÖ™KYWJOO–ÒŠšYK\J›™KJ–TJšYKJ›™KRŠ–NÚYŠÉ‰“ÏMI‰‘‹›[™ÝMJ^Û]OV×KV×NÙ›ÜŠ]OLNÜO‹›[™ÝÜJÊÊ^Û]Q–ÜKLWK™OQ–ÜWKYOQ–ÓX]›X^
KLŠWK™OQ–ÓX]›Z[Š‹›[™ÝLKJÌJWNÔKœ\Ú
›X\

KYJOOŠJŠJÛ™VÛYWJKZYVÛYWKY™VÛYWJKÌMŠJK‹œ\Ú
ÖÜKLWKÊ‘ÖÜKLWJËLÊ‘ÖÜWJ_QTK˜ÛÛ˜Ø]
Ñ‹˜]
LJWJKÏR‹˜ÛÛ˜Ø]
Ë˜]
LJJ_[]‹VÌWNÙ›ÜŠ]OLÔO‹›[™ÝÔJÊÊ^Û]Q–ÔWKOQ–ÓX]›X^
KLJWKQ–ÓX]›Z[ŠJÌK‹›[™ÝLJWK™OUÊ›X\

KYJOO›K\VÛYWJJNÓX]˜XœÊ™VÌ—JO‹ŽM	‰ˆTI‰ŠVÌKJNÛ]YOUÊŠ™KŠJNÕUÊŠYK™JJNÛ]™OV×NÙ›ÜŠ]OLÛOÎÛJÊÊ^Û]YO[JŒŠ™‹ÓÊËŒÎJ”KOQÖÔWJŠJËŒLÊš
JŒLËŒJÔJ‹ŒÌJJKYOR‹›X\

KJOOœJÞJŠYVÙWJ™
YJJÕ–ÙWJš
YJJJKÏSK˜ÛÛ™J
K›][\TØØ[\ŠŽMJËŒÍÊ™
YJËJJËŒÌŠš
MJ›JJËŒN
”KÑ‹›[™Ý
NÙ™Kœ\Ú
ÙYK×J_ZYŠŠY›ÜŠ]OLÛOÎÛJÊÊ^Û]YOJJÌJISÎÙ›ÜŠ]HÙ–Ö–ÛWK™VÛWK™VÛYWK–ÛWK™VÛYWK–ÛYWWJZÊ‹‹žJ_VY™__Y[˜Ý[ÛˆÊ‹ËËË‹‹‹KLO[ÏÌŽŒJ^Û]R‰LŠ‹K™ORŒOÌ‹KYNÙ›ÜŠ]™OLÙ™O\NÙ™JÊÊ^Û]OY™KÜKYOUÊ›JÕŠ
›JŠK[JKOWÊ‹ËÊ›KYJKYOVËLKWK›X\
ÏOžÛ]OVŠÊKK
J‹ŽÊš
ÊÊKOZŠŠËŽ
ËÊš
Š›JNŒJNÜ™]\›–×ÊKÊÙ‹Ì‹Ê™J‹J™
JKÊ™J‹Jš
JJKJJËŽMŠ›JËŒLÊ’ÊËŒN
š
J™ŠJK
ÊÏŒËN’OOLËŒNNŒ
K™JÛJ‹W_JNÚYŠYJ^Û]Ï[‹œ›[™ÝÌËOV×NÙ›ÜŠ]ÙKÙKYK[Ù–ÚYVÌKYVÌKYVÌWKYVÌWKYVÌKYVÌWWJZÊKÙJKKœ\Ú
YK
NÊ‹œÜ˜^\ÏÏÏV×JKœ\Ú
ÒË[WJ_ZYOYY__ZYŠ
^Ù›ÜŠ]LÑNÑŠÊÊ^Û]ÏXJÑŠŒ‹ÏMÊÌŠš
ŠŒLÊØJKÏLÊÍ
™
ÊJKWÊÌKÊËŒÌKÊ‹L‹Ê‹ŠKWÊÌKËËÊNÕ
ÖÌK‹—KËŽL‹LKŒWK
NÙ›ÜŠ]LÕÎÕŠÊÊPÊ‰LÚŽ–‹ÊÌ‹
•‹KË‹ŒŠÌÊš
ŠÑŠK‹‹Ê™
ŠÑŠKŽŽ
ËNJš
ÊŠÕŠKÌNŒ
_\™]\›Ÿ[]VÌL‹KVÌŒKNÙ[˜Ý[ÛˆJŠ^ÚYŠÊY›ÜŠ]ÏLÑÏNÑÊÊÊ^Û]ÏQÊŒ‹
ÚJËLŠJ
KÏQŠŠK
ÝJ
JŒKŒJNÕ
ÖÌŠŠKŽ
ÝJ
JKKÊ‹ËŠ‹ÎKJ‘ŠKÊ‹ÊËŒMËÊ‹ÌËKŒÍ
‘ŠKÊ‹ÊËŒŽKËLKŒÊ‘ŠWKÑŠ‹L‹Š‹NKŠ‹KŒNWKJ__ZYŠŠ^Û]VÌ‹ŽMKŒÍ—NÕ
Ñ‹ËKŒKËKËKŽK‹ŒÌ—KÌLŽKÌK‹LËM—K—KÌKŒ‹ŽMËÍNMKŒÎKÏÎN
NÙ›ÜŠ]ÏLÑÏMNÑÊÊÊ^Û]ÏQÊŒ‹ÏLLŽLËŠŠËÌMJJŠŒŠÚ
ÊJŒKŒÎÐÊ‹ËËM‹
ÑÊ‹ŽM‹ÊÝJ
K
ÊJ‹‹ËŒJÝJ
JŒKŒÍKN
ÑÊ‹ŒËËÏÍŽŒÊ_Y›ÜŠ]ÏLÑÏÎÑÊÊÊ[‹œ\
˜˜[‹ˆÎNŒÌŽH‹–ÌJÊ‹Ž
Ù
ÊŒŠJ‹MÊJœË–ÌWJÌMJœË–Ì—JÊŒÍŠÚ
ÊŒŠJ‹MÊJœËM
œËÍJœËM
œÊNÜ™]\›ŸZYŠOOH˜˜[X›ÛÈŠ^Ù›ÜŠ]LÑNÑŠÊÊ^Û]ÏQŠŒ‹ÏWÊË‹ŒK
KÏLMÊÚ
ŠÊJKWÊËË‹ÊÌŠKVÓËJË‹ŠKJË‹ÍŠK—NÚYŠÊY›ÜŠ]LNÕÕŠÊÊ[‹˜˜\ŠˆÍŒLÍ‹‹‹–‹œÛXÙJ‹LKŠÌJKŒŠNÙ[ÙH‹˜˜\ŠˆÍŒLÍ‹Ë‹ŒŠNÙ›ÜŠ]LÕ
ÏÌL
NÕŠÊÊPÊJË‹ŒJËŒÍÊ•‹ÊÏÌL
JKÊÕŠŒ‹ŒËK‹Ë
ŠK‹KŒ‹Š_\™]\›ŸZYŠßJ^Û][OÌŽŒŽÕ
Ñ‹ËŒKŒWKËKŒŒËMKËŒLËŒKŒ—KÌ‹WKÌKKKŒŽ‹NŒÌKŒWKÏÎ
KJŽLÊNÛ]Ï[OÌÍŽŽÙ›ÜŠ]ÏLÓÏÎÓÊÊÊ^Û]ÏJÊË
š
ÊŒMÊJKÑËSÊŒ‹
ÚJËŒÎ
š
ÊŒMJKVÚ
ÊJJ‹ŒMK
OÌËŒÎ‹ŒJJÕÊŠ‹JOÍŒÎËŒJJKŒKJOÌ‹ŽJŠŽ
ËŒŒŠš
Ê
JNË
JŠKKŽ
•ÊŠŠOÍŒJJJŠŽLJËŒLÊš
ÊŒMÊJKO[OÍ‹JŠKUÊŠ
N‹KJ•ŠÌ‹ŒLÊËŠš
ÊŽJKJOOHœÛ›ÝÈÌKŒLŽ‹ŒÍÊJËŽJ•ÊËŒŒŠš
ŠKO[OËŽŒNÛÉ‰“ÏÌÉ‰•
Ö‹Ê‹‹Š‹LKJ‹L‹KJKÊ‹‹Š‹ŽLKJ‹Ž
WKËŒŒÊŠKUÊKŒLÊŠKUÊKŒÍWKÊNÙ›ÜŠ]Ù–ËLKWJPÊ‹ŠÖ
‹ŒNKŠŒKŒNKKŠŠOÌKŒLÎ‹ÍÊJÌK
œJ‹NKKŒÎ‹ŠNÚYŠÊY›ÜŠ]Ù–ËLKWJPÊÊ‹‹Š‹ËJ‹‹KŒÎJKŠÖ
‹KŠ‹MËJÔJ‹NŠ‹ŠËŒË
‹KŒÌËŠË‹Š_\™]\›Ÿ[]^OÌ˜ÌLÎžÌMNœÌLÎŒM‹^ÌKŒÌŽ˜ËŽÎŒKZJŒKŒÍ
ØJ‹ŽM‹O^OÌKÎŒKŒŒËVÑ‹Ê‹MËŠ‹ŒNJKÊ‹
ËŒ‹KŒÌ‹Š‹ŒÍÊKÊ‹
ÌKŒKŒŠ‹LJKÊ‹
Ì‹Œ‹KŠ‹Ž
KÊ‹
Ì‹ŒÍK‹ŒKŠ‹ŽŠKÊ‹
Ì‹‹ŽŠWNÕ
‹ÌKLËKŒŽŽMÍ‹NËŒ‹ŒWK›X\
O‘Š•JKÏÌLÎ
KJJNÛ]NNÙ›ÜŠ]LÑÑŠÊÊ^Û]ÏQŠŒ‹
Ó
Ë
š
ŠŽJØJKÏQ‹ÒÏL‹ŒÌŠÓÊ‹QJ–ÕßK–Êß
JÌWKÉLJKPŠŠËŽM
“Ê“ÊÌ‹LÊš
ŠŒËÊÓ
JKTŠŠËŽMÎ‹ÊËÊ“ÊJÌKŒŽJš
ŠK
Ó
KOWÊ‹ËKŒÍŠ™
ŠKŠ‹ŒM
‹Z–ÌWJJ‹ŒÌÊKWÊ‹ËKŒŽ
š
Š
ÌJKŠ‹ŒÎK
‹Z–ÌWJJŠLJËŒLJš
Š
ÌJJJKOWÊ‹ÊËŒLN
™
ŠÊKŠ‹ÌK
‹Z–ÌWJJ‹Î
KWÊ‹Ë‹‹Z–ÌWJK™OUJŠËKŒŽ
“ÊNÚYŠ
ÏÖÚ‹K‹KN–Ú‹KKÏÖÛ™JŒKŒË™J‹Î™J‹LK™J‹ŒÌKŒWN–Û™K™J‹KŒKÏÍNŒÊK‰‰‘
^Û]YOQJ–Ì—K–Ì×KŒMÊËŒŒJ‘ŠK™OWÊ‹ÊËŒÍKË
ËŽ
™
ŠŒÊKLKJKOWÊYKËKŒŒK‹ŽJË
š
ŠŒÊKŒŠKYO^OO‘JJYKKJKJK™KJKJNÕ
ÚYKYJŒŽ
KYJM
KYJÎJK™WKËËŒÍKŒËŒMWKÏÍNŒÊ_Y›ÜŠ]YOKLNÚYOLNÚYJÊÊ^ÚYŠÉ‰ˆ[É‰šYHOOL
XÛÛ[YNÛ]™OZYOOOLÖšYOÒŽœKOQÊÚYJŠŽ
ËŒÍÊš
ŠŒJJJËŒN
š
ŠKYOJYOOOLÌKMÎŒËŒÌJJËŽJ™
L
‘ŠÚYJKOWÊ™KKYK
YOOOLÌKŒŒŽ•‹Y™VÌWJJËÍJš
ÊÚYJJKYOWÊJ™KKLŠKJÌKMËŒ‹ŒŒŠNÚYŠ
ßÊI‰•
Ù™KYKWKÛ™J‹ŒÌË™J‹ŒM‹ŒL—KÊKÊ^Ù›ÜŠ]ÙHÙ–ËLKWJU
ÙYKÊKJ×ÙKKK‹ŒJWKËŒMŒ—KÊNÛÉ‰‘‰LOOL	‰›‹œ\
˜˜[‹ˆÙ™ŽNMˆ‹‹‹žKŒÍ‹ÍKŒÍŠNØÛÛ[Y_[]ÏKŠËŽJ“ÊËŒŠ™
JJËŒLÊš
ŠJJÈ
Ü
‹ŒŒËOJÌKŒŒÎžOÌKŒNNŒJJŠŽMJËŒMŠš
ŠŽJÚYJJKO[ÏÍŽŒŽÙ›ÜŠ]ÙOL×ÙON×ÙJÊÊ^Û]YO[J×ÙJŒ‹Z
ŠŒKÌŠÚYJŒ‹ŒÍŠ×ÙJ‹ŽLJK™OWÙILÏOOLK\JŠ™OÌ‹ÎŒËJJŠÏÌNŒKŒÎ
K]J™OÌ‹Î‹ŽN
JÝ
ŒKŒÎNÐÊÏ×ÙILÞN™YN‘J™KK
KYK]
ŠËŒJKJŠÏÍŒÍNËŒŠKÎ
™
YJŒÊÑŠKÍŠËŒŠÊÊ™OËŒÍŒ
KÌNŒ
_ZYŠÉ‰ˆ^
^Û]ÙOWÊKJËŽËKŽ‹KŽÊÚ
ÊJNÕ
ÙYKÙWKËŒLNŒL—KÊKÊÙKJËŽLË‹M‹ŒÍÊÚ
ŠKËŒ‹ŽKŒÌKÊËKÌNŒ
_ZYŠÉ‰ŠŸOOH˜ÛÝYÛÛÙŠI‰šYHOOL
^Û]ÙOXÌËŒÎŒ‹Œ‹YOWÊKKKKŒÍ
KWÊYKJËŒ‹ÍKWÙJ‹ŒÊNÕ
ÞKYKKËŒËŒÍ‹ŒWKÊNÙ›ÜŠ]™OLÚ™OŽÚ™JÊÊ^Û]QJYK™J‹Ž
K][JÊ™KKJJŒKŽÐÊ]KŒÍ‹WÙJŠLÊËŒŽJ™
ŠÚ™JJKKŽJš
™JKŒNKËKŒËÌNŒ
_____]˜\ˆØ[™]ÈÙXZÓX\SÎÙ[˜Ý[ÛˆÓÊ
^ÚYŠ\
\™]\›ˆ™]ÈÊÊ
JNÛ]YØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÛ‹ÚY[‹šZYÚMLLŽÛ]O[‹™Ù]ÛÛ^
Œ™ŠK\˜[™
LJNÙK™š[Ý[OHÚ]H‹K™š[™XÝ

NÙ[˜Ý[ÛˆJ‹ËKË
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
_Y[˜Ý[ÛˆÊ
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

JJNÚYŠOOLJ^Ù›ÜŠ]LÙNÙŠÊÊZJKË
ÙŠŒKŒMËÊÝ

JŒ‹‹
ÌŒ
NÙK™š[Ý[OHœ™ØŠŠÙ
È‹ŠÊM
JÈ‹ŠÊM
JÈŠH‹K˜™YÚ[”]

KK˜\˜ÊKËK‹ŒŽJKK™š[

_Y[ÙHJKË
Ê

KKJJŒ‹‹L
Ý

JŽJÝ

JŒË
_JKKœ™\ÝÜ™J
__\™]\›ˆÊ
K™]ÈÊŠ_Y[˜Ý[ÛˆŠŠ^ÚYŠXØ‹š\ÊŠJ^Û]O[‹˜ÛÛ™J
NÙK›Û™Y›Ü™PÛÛ\[O]OžÛ‹›Û™Y›Ü™PÛÛ\[J
K™œ˜YÛY[ÚY\]™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[ˆ‹Ú[˜ÛYH[Z\ÜÚ]™[X\Ùœ˜YÛY[‚ˆYŠ“X\]‹ž
Ý“X\]‹žO‹ŒJ]Ý[[Z\ÜÚ]™T˜YX[˜ÙJÏYY™\ÙPÛÛÜ‹œ™ØŠ˜
ÊÈ‹ŒHŽˆ‹ŒÌHŠJÈŽÈŠ_KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OO›‹˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^J
JÈ‹\Ü˜^\È‹K›X\ZSÏÏÏ[ÓÊ
KK˜[U\ÝKŒÎKØ‹œÙ]
‹J_\™]\›ˆØ‹™Ù]
Š_Y[˜Ý[Ûˆ×ÊŠ^Û]O[™]È›Ø]Ì\œ˜^JŠ›‹œ›[™ÝÌÊNÙ›ÜŠ]ÝK×[Ùˆ‹œÜ˜^\ÊYKœÙ]
ßÚKKKKJËKKJËKKKKJËKWKŠ
NÜ™]\›ˆ_Y[˜Ý[Ûˆ“Ê
^Û]P\‹›[X™\ÚYŠ‹™œ˜YÛY[ÚY\‹š[˜ÛY\ÊœZ[˜[™ŠJ\™]\›ŽÛ][›‹›YÚ×Û[X™\Ü\œ×Ùœ˜YÛY[œ™\XÙJ™XÌÈ\œ˜YX[˜ÙHHÝ“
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
ØJNÛ‹™œ˜YÛY[ÚY\[‹™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛ[[Ûˆ‹Ú[˜ÛYHÛÛ[[Û‚™›Ø]\˜]U[LŽØ
Kœ™\XÙJˆÚ[˜ÛYHYÚ×Û[X™\Ü\œ×Ùœ˜YÛY[ˆ‹
Kœ™\XÙJˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[ˆ‹ˆ™XÌÈš[\™Y›XÝYYÚš[™\™XÝY™\ÙNÂˆ›Ø]˜XÚÏLK‹\Û[ÛÝÝ\
ŒŒÍ[™Ý
™Y›XÝYYÚ™\™XÝY™\ÙJKÊ[™Ý
Y™\ÙPÛÛÜ‹œ™ØŠJËŒJJNÂˆÝ]ÛÚ[™ÓYÚ
ÏYš[
™XÌÊKŒL‹KŒ‹ŒŒJJ˜˜XÚÊÝ™XÌÊŒ‹ŒKŒŒÊJ˜˜XÚÎÂˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[‚ˆ
Kœ™\XÙJˆÚ[˜ÛYHÛÛÜœÜXÙWÙœ˜YÛY[ˆ‹ˆŠKœ™\XÙJˆÚ[˜ÛYH›Ù×Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYH›Ù×Ùœ˜YÛY[‚ˆÛÑœ˜YÐÛÛÜ\Ô‘Ð•˜[œÙ™\“ÑUŠÛÑœ˜YÐÛÛÜŠNÂˆ
_]˜\ˆÓÏX˜\žZ[™È™XÌˆ]”\\ŽÂ[šY›Ü›HØ[\\Œ‘XÝ\™K“X\Â[šY›Ü›H™XÌˆ^[Â[šY›Ü›H›Ø]\ÚËšYÚÝ\‹[Ñ[˜X›Y›ÛÛQ[˜X›YÂ™›Ø]\]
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
ËKŠNÂŸXÙ[˜Ý[ÛˆWÊ‹KKË‹Ê^Ü“Ê
K‹š[™›Ë˜]]Ô™\Ù]HLNÛ]O[™]ÈÊKK\ÊKÏ[™]È[ÊKKÙ\^\™N˜_JK[™]È\‹[™]ÈØK[™]ÈYK[™]È
Ý[šY›Ü›\ÎžÜXÝ\™NžÝ˜[YN˜Ë^\™_K“X\žÝ˜[YN˜_K^[žÝ˜[YN™K\ÚÎšKšYÚ›ËÝ\Žœ‹[Ñ[˜X›YœË˜[Ë›ÛÛQ[˜X›YœË˜›ÛÛ_K™\^ÚY\Žˆ˜\žZ[™È™XÌˆ]”\\ŽÝ›ÚYXZ[Š
^Ý]”\\]]ŽÙÛÔÜÚ][Û]™XÍ
ÜÚ][Û‹žK‹KŠNßH‹œ˜YÛY[ÚY\ŽœÓË\Üš]NˆLK\\ÝˆL_JKO[™]ÈYJ™]ÈÛŠ‹ŠKŠNÜ™]\›ˆK™œ\Ý[PÝ[YHLK˜Y
JK

OOžÛ]ÝÚYœZYÚ™ßO[‹™ÛQ[[Y[È\Yß

ËÚYOO\ËšZYÚOOYÊI‰ŠËœÙ]Ú^™JÊKœÙ]
KÜKÙÊJK‹š[™›Ëœ™\Ù]

K‹œÙ]™[™\•\™Ù]
ÊK‹œ™[™\ŠK
K‹œÙ]™[™\•\™Ù]
[
K‹œ™[™\Š
J__Y[˜Ý[Ûˆ—ÊŠ^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠKLŒOLMŽÙKÚY]KšZYÚZNÛ]ÏYK™Ù]ÛÛ^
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
J‹ŒÊWJ__Y[˜Ý[ÛˆÊËŠ^ÛË™š[Ý[OYŽÙ›ÜŠ]HÙ–Ì]JXÊÝJÚÊÝKZ
Ë˜™YÚ[”]

KË™[\ÙJÊÝKKŒKX]”JŒŠKË™š[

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
O‹MOÈˆÎLŽˆˆÌÌŒŠNÛ]O[™]ÈÊJNÜ™]\›ˆKÜ˜\ÏXÜ‹Ý˜[YN˜__Y[˜Ý[ÛˆWÊÝØ]Ú›‹›ØÝ\Î™KÚ[™Ü˜Z[ŽšK›[šÔ›ØY›ËYÚ[™ÎœŸJ^Û]Ï\Ë˜ÛÛ\[YÓÞNˆˆ‹OYOžÜÉ‰Š‹[šY›Ü›\Ë›X]\‘žO\‹œ›ÝYÚ™\ÜË‹[šY›Ü›\Ë›X]\•Ù]\‹Ù]™\ÜË‹[šY›Ü›\Ë›X]\”˜Z[\‹œ˜Z[‹‹[šY›Ü›\Ë›X]\‘]Z[\‹™]Z[
_NÜ™]\›žØZ[ŠHLJOOOOžÝK[šY›Ü›\Ë™ÝX\™[‹K[šY›Ü›\Ë™›ØÝ\ÏYKK[šY›Ü›\Ë˜œ\ÚX\ZKK[šY›Ü›\Ë˜ÛØÚÏ]
JKJJKK™\^ÚY\X]šX]H›Ø]X]È˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈÝ\™˜XÙKÝÛŽÂ˜
ÝK™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÝ\™˜XÙOJ[Ù[X]š^
™XÍ
ÜÚ][Û‹KŠJKž^ŽÛÝÛ\ÜÚ][ÛŽÜÝY™[X]Ø
KK™œ˜YÛY[ÚY\\ÊÈ˜ÛÛœÝ›ÛÛÓÓQHŠÙŠØÂ˜
ÐŒ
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
NÈŠ_KÛY™œÎ™OžÚ
ŠKJŠK‹[šY›Ü›\Ë™Ü˜Z[ZK‹™\^ÚY\X˜\žZ[™È™XÌÈÝÛŽÂ˜
Ù‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆÝÛ\ÜÚ][ÛŽØ
K‹™œ˜YÛY[ÚY\\ÊÐŒ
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
ŒKŒŠNÈŠ_K[™™[˜Ý[ÛŠŠ^Ú
ŠKJŠK‹[šY›Ü›\Ë™Ü˜Z[ZK‹[šY›Ü›\Ëœ›Ý]\Ï^Ý˜[YN\Ë\Ù\‘]Kœ›Ý]\ßßK‹[šY›Ü›\Ë˜Ù[^Ý˜[YN\Ë\Ù\‘]K˜Ù[™]ÈY_K‹[šY›Ü›\Ë˜ÛØÚÏ]‹™\^ÚY\X˜\žZ[™È™XÌÈØØ[ÜËYNÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
Ù‹™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYH™YÚ[—Ý™\^ˆ‹Ú[˜ÛYH™YÚ[—Ý™\^‚ˆØØ[ÜÏ\ÜÚ][ÛŽÈYO[›Ü›X[ÈÚÜ™O]]ŽØ
K‹™œ˜YÛY[ÚY\\ÊÐŒ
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
NÈŠ_KÜ™Y[œÎŠHLJOOOOžÝK[šY›Ü›\Ë[‘[˜X›Y\‹˜[œÛZ\ÜÚ[Û‹
JKK[šY›Ü›\Ë˜œ™Y^™O]K[šY›Ü›\ËØ\ÚX\ZKK[šY›Ü›\Ë˜ÛX\š[™Ï^ŒK[šY›Ü›\Ë™ÝX\™[‹K[šY›Ü›\Ë™›ØÝ\ÏYKK™\^ÚY\X]šX]H›Ø]X]È˜\žZ[™È›Ø]ÝY™ŽÈ˜\žZ[™È™XÌÈ›ÛXYÙKÝÛ‹X\^K[šÎÈ˜\žZ[™È™XÌÈ™[™È[šY›Ü›H›Ø]œ™Y^™NÂ˜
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
X\“X\]ŠNÙY™\ÙPÛÛÜŠ\ÚÝ^[ßHŠJKK™œ˜YÛY[ÚY\PŒ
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
___]˜\ˆWÏ[O›ŠØ[šY›Ü›HØ[\\Œ‘Ü˜Z[‹ÛÝY›ÛÂ˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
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
ŠK‹KJœÚYÝÑ[JKKŠNÂŸX˜X[šY›Ü›H™XÌˆÛYNÂ™›Ø]Ø^J™XÌˆK™XÌˆÊ^Ü™]\›ˆÝ
KÊJÛ[Ù
Ý
ÛYKÊK‹ŒŽÌNLÌÌN
NßB™XÌˆ^J™XÌˆK™XÌˆÊ^Ü™]\›ˆJšÊÙœ˜XÝ
ÛYJšÊNßB™XÌˆ^J™XÌˆKX]ˆK›Ø]Ê^Ü™]\›ˆJœJšÊÙœ˜XÝ
JšÛYJšÊNßB˜—Ï[O›ŠÐŒ
Ù˜ŠØ[šY›Ü›H™XÌÈÙXUÛ™NÂ[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÂ˜\žZ[™È™XÌÈÛÜ›Â˜\žZ[™È™XÌÈ™[Â™XÌÈ[Š™XÌÈÊ^Ü™]\›ˆÝÊX^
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
ÛÛKŠNÂŸXÝ˜\žÜÚ[Ž™[ËÛÜÎ’—ËN›ÛOSX][J‹KOL
OO–Û–ÌJÝ
’—ÊJK–ÌWJÚK–Ì—JÝ
™[ÊJWK×ÏJ‹K
OO›‹›X\

KÊOOšJÊVÛ×KZJJ
KOJ‹OLJOO›™]È™JŠK›][\TØØ[\ŠJNÙ[˜Ý[ÛˆJ‹KKÊ^Ù[˜Ý[ÛˆŠ‹OLLË[[
^Û]Ï[™]ÈJ
KœÝX•™XÝÜœÊ™]ÈJ‹‹š
K™]ÈJ‹‹›
JK˜Ü›ÜÜÊ™]ÈJ‹‹™
KœÝXŠ™]ÈJ‹‹›
JJK››Ü›X[^™J
KOLÙ›ÜŠ]ˆÙ–ÛJ[‹œ\Ú
‹‹˜ŠKKœ\Ú
ËžËžKËžŠKÚKœ\Ú
‹‹œÛJÊ×JNšKœ\Ú

Kœ\Ú
‹œ‹‹™Ë‹˜ŠKËœ\Ú
J_Y[˜Ý[ÛˆÊNKOL
^Û]Û™›Ü‘XXÚ

ÙËK‹OLWKŠOOžÛ]ÏP\œ˜^K™œ›ÛJÛ[™ÝšK
KÊOO•[ŠÙËK—KÊŒŠ›ÛÚ
ŠJÊÉLÝNŒ
JJJNÚYŠŠY›ÜŠ]OLÓOÓJÊÊ^Û]ÏJJÌJIZSJJŠŽLJËŒJ’—ÊJŒ‹
JJNÜŠÓWKÖÓWKÔ×KŠKŠÔ×KÖÓWKÖÔ×KŠ_\]ßJ_Y[˜Ý[ÛˆJ‹K
^Û]ÏR×Ê
NÙÖÌWJÏ]NÛ]OU[ŠËŠKU[ŠËYŠK[ÌWOÌLËŒNŒLÎÜŠKÖÌKËLKKÌWWJKŠ‹˜ÛÛ™J
K›][\TØØ[\ŠÎ
KÖÌKÌWKÌKWJ_Y[˜Ý[ÛˆÊ‹K
^Û]ÏJKŠOO•[Š[ŠJ™Š›JËM
™[ÊÛ
›JJK
ÛÛÌ‹J˜Š™[ÊÛ
›JKKŒM
“X]˜XœÊŠJ™[ÊÛ
›JJNÙ›ÜŠ]HÙ–ËLKWJ^Û]YÊŒÎJKYÊÍ‹JKOYÊŒ‹
KYÊK
KÏVÛKŒÎKOVÛKÍ—KÏVÌŒ—NÜŠ‹KLËŒKÖÌKË×JKŠK‹LËŒKÔËËWJKŠK‹LËŒKÔËKÌWWJ__\™]\›žÝšNœ‹Ý[NœË›YN˜K›ÜÙ]N˜ß_Y[˜Ý[ÛˆÛJ‹KJ^Û]ÏV×KV×KÏV×KOV×KÏV×KÝšN›Ý[Nš›YN™OUJË‹ËKÊKYJ‹ŒÍÎÚYŠOOHœ[HŠ^Û]L‹Ž
ÌKŠ™[ÊŠKÏVÌL‹KOVÜNKWK]O–Ü
Š‹KÌŠ™[ÊÛ
ŠKNJ‹—KVÖË‹‹™ËKŽWKO]ÌMŽÙ›ÜŠ]LÝ^NÝŠÊÊ^Û]Ï]‹ÞKOKŽNKKJÊËŠ“X]™^
LM
ÊNÝ	‰‰‰žœ\Ú
Ë‹‹˜ŠËKŒLŠKJŒKŒLËÍ—JKœ\Ú
Ë‹‹˜ŠÊKKJËŒMŠ™[ÊŒÊÊWJ_Z
ÎKˆÎLÍÌLˆŠNÙ›ÜŠ]LÝMÝŠÊÊ^Û]ÏYŠÝŠŒ‹OLLËË]Š‹LŠÙ[ÊŠŒNJKÏLÊÝŠ‹KSJÏÈˆÎÌÌÎŽOÈˆÍLMÍÌÌˆŽˆˆÎXXˆ‹ŽJËŒMJ™[ÊŠJKOQOO•[ŠKÊÑJ‹ŒMJ‘KÊ‘JÌM
‘JŠKQJKNJ‘J‘JKÏ]ÌLÙ›ÜŠ]OLÑOÎÑJÊÊ^Û]ÏQK×ËPJÊKÏPJ
JÌJK×ÊNÙ›ÜŠ]Ù–ËLKWJ^Û]Q
ŠŒÍJÌKÊ™[Ê
ÊËŒÊJ›Û
JJŠKKŒJšÊKOJJOO•[ŠJ
KÊÛÛÌ‹KSX]˜XœÊJJ‹ŒŽJKRJËŠ‹
KRJ
JÌJK×ËOOOWËLOÌžŠ‹
NÚYŠ
‹Ë
K
‹‹Ë
K
^Û]RJX]›Z[ŠKÊËŒMŠKŠŒKŒÎ
NÓÌWKOKŠËŠ™[ÊŠÊÑJK
Ë˜ÛÛ™J
K›][\TØØ[\ŠŽÊËŒŒŠ™[ÊJŒMÊÝŠJJ____ZYŠ
Y›ÜŠ]LÝŽÝŠÊÊ^Û]ÝËK×OU[ŠKŠŒ‹ŽLKJËŒÎJ™[ÊŠJNÚ
ÖÝËKKÌ‹ËŒL—KÝËKËŒWKÝËJËŽ‹ËŒŒ×WK‹ˆÎMÌÍ‹LÊ__Y[ÙHYŠOOH˜˜[X›ÛÈŠY›ÜŠ]LÜ
ÍŽ
NÜ
ÊÊ^Û]ÏYŠÜ
Œ‹OLNJÍJ™[Ê
ÊÙŠK^OO•[ŠÌJ›KKË‹ŒŠÞJžJŠKŠÙ[Ê
JJKVÖË‹‹˜ŠKŒJKŒÎWNÙ›ÜŠ]OLNÞOLLÞJÊÊ^Û]^J‹ŒKÏKŒÍ‹KŒŠŽÝ	‰žœ\Ú
Ë‹‹˜Š‹KŒJKÊŒKŒŽKNJK
OOOM_OOOLL
I‰žœ\Ú
Ë‹‹˜ŠŠKËŽ—J_Z
ÍŽ	LÈˆÎÎLHŽˆˆÍM™LÍ‹LÊNÙ›ÜŠ]OLÞO
ÎNŠNÞJÊÊ^Û]LK^J‹ŒËÏYÊÌ‹
žKOXŠŠKÏU[ŠKËËÊÙ[ÊJKKÌŠNÛ
[ŠKÊÌKMËŒM
KKËJˆÍŒ˜ŒÌŠJNÙ›ÜŠ]LÔ
ÌL
NÔ
ÊÊ^Û]O]ÊÊ	LÌN‹LJJŠLÊÙ[Ê
J‹ŒÌÊKÏR×ÊKËŒŒJËŒÍÊ”
NÙ
Ë[ŠËK‹
Ù[Ê
ÞJKŒÍJÙ[Ê
JJKJÌKMËËŒŒŽ‹KLËJ	LÏÈˆÍÎLÍHŽˆˆÎMXYˆŠJ___Y[ÙHYŠOOH˜ØXÝ\ÈŠ^Û]HˆÍÎMLÈŽÙ›ÜŠ]ÏLÙÏÙÊÊÊ^Û]OYŠÙÊŒ‹YÏÍÊÙÊŒKŽNŒM‹YÏËŽÎŒKŒÎÞK—OU[ŠÌKKÏÌËŽŒ
KÏYÏÖÖÌ‹M‹KÞJ‹ŽK‹MKŠ‹ŽKWN–ÖÌL‹WNÚYŠËœ\Ú
ÞK‹LË‹‹KÞK‹‹
‹ŽLWKÞKŠËÍ
ž‹MŠžKÞKŠÞ‹ŒWJK
ËÌŒŽLËŒN
K
Y›ÜŠ]OLÓOŽÓJÊÊY
ÞKŠÞ—K[ŠÞKŠÞ—KKMK
KJÌKMËŒŒËŒL‹JˆÙYNÈŠJ__Y[ÙHYŠOOHœÜÜ™HŠ^Û]VÈˆØYLÍˆ‹ˆÍÍMMÎH‹ˆÙŽH‹ˆØH‹ˆÍMMÌNLÈ—VÚWNÙ›ÜŠ]ÏLÙÏ
ÍŒJNÙÊÊÊ^Û]OYÏËŒNJËŒ
™[ÊÊNŒKØ‹OU[ŠÌKŠÙÊŒ‹ÏÍNŒ
KOJÝ‹ËWJOO–ØŠÛJ‹ŽLŠ™[ÊŠ‹ŒMŠKJ‹JËWNÚYŠ
ÖËLË‹—KÌK‹ŒWKÍËKŒKÌLK‹ŒŒ—KÌLËKŒ×WK›X\
JKÌL‹ˆÙ˜ÍXÈ‹LÊK
ÖÌLKK—KÌL‹‹KÌL‹ŽŒWWK›X\
JKÌŒŽKˆÙMXÍÎYH‹LÊK
ÖÌL‹ŽŒKŒ×KÌMËŽKÌM‹ŒË‹Œ×KÌMËŽËŒ×KÌNŒKŒWWK›X\
JKÌŒŽKLÊK
Y›ÜŠ]LÝÍŽÝŠÊÊ^Û]Ï]Š›ÛÌNÛ
[ŠJÌL‹Í×JKË
›JK[ŠJÌLKJKËKŠ›JK[ŠJÌL‹Í×JKÊËŒ‹
›JKJˆÎLÍŒÈŠJ___Y[ÙH™]\›ˆ[Ù›ÜŠ]LÜË›[™ÝÜ
ÊÊXÖÜOOOLLÉ‰ŠÖÜOLL‹ÍJNÛ]O[™]È™NÙ›ÜŠ]ÜËW[Ù–ÖÈœÜÚ][Ûˆ‹Ë×KÈ››Ü›X[‹‹×KÈ˜ÛÛÜˆ‹Ë×KÈ]ˆ‹K—KÈ›X]‹ËWWJ]KœÙ]]šX]J™]È™JËJJNÜ™]\›ˆK\Ù\‘]KœÛÛY[HL_]˜\ˆZXÛ\ÜÞÛWÝÏLLŒÍMÎNÛWÞNNÍMÌŒNÛX\ÚÏMŽMMÌŽMNØÛÛœÝXÝÜŠJ^Ý\Ë›WÝÏLLŒÍMÎJÙI\Ë›X\ÚË\Ë›WÞNNÍMÌŒKYI\Ë›X\Úß\˜[™ÛJOLKL
^Ý\Ë›WÞLÍŽMŽJŠ\Ë›WÞ‰MLÍJJÊ\Ë›WÞŒMŠI\Ë›X\ÚË\Ë›WÝÏLNLÊŠ\Ë›WÝÉMLÍJJÊ\Ë›WÝÏŒMŠI\Ë›X\ÚÎÛ]OJ\Ë›WÞMŠJÊ\Ë›WÝÉMLÍJOŒÜ™]\›ˆKÏMŽMMÌŽM‹
K]
JšJÝ_NÝ˜\ˆ]OXÛ\ÜÞØÛÛœÝXÝÜŠO[™]ÈK[™]ÈZKOLÏLLÏLOL
^Ý\Ë›ÜšYÚ[YK˜ÛÛ™J
K\Ë›ÜšY[][Û]˜ÛÛ™J
K\Ë›[™ÝZK\Ëœ˜Y]\Ï[Ë\Ë›]™[\‹\ËœÙXÝ[ÛÛÝ[\Ë\ËœÙYÛY[ÛÝ[X__NÝ˜\ˆ^ÔÚ[™ÛNˆœÚ[™ÛH‹ÝX›Nˆ™ÝX›HŸKO^ÑXÚY[Ý\Îˆ™XÚY[Ý\È‹]™\™Ü™Y[Žˆ™]™\™Ü™Y[ˆŸNÝ˜\ˆÚXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\ËœÙYYL\Ë\OQK‘XÚY[Ý\Ë\Ë˜˜\šÏ^Ý\Nˆ˜\šÌH‹X\ÎžØÛÛÜŽ›[[Î›[›Ü›X[›[›ÝYÚ™\ÜÎ›[K[ŒMÍÍÌŒMK›]ÚY[™ÎˆLK^\™YˆL^\™TØØ[NžÞŒKNŒ__K\Ë˜œ˜[˜Ú^Û]™[ÎŒË[™ÛNžÌNÌŽŒÎŒKÚ[™[ŽžÌËNËŽ_K›Ü˜ÙNžÙ\™XÝ[ÛŽžÞŒNŒKŽŒKÝ™[™Ý‹Œ_KÛ˜\›[™\ÜÎžÌ‹ŒMKN‹Œ‹Ž‹ŒËÎ‹ŒŸK[™ÝžÌŒŒNŒŒŽŒLÎŒ_K˜Y]\ÎžÌŒKKN‹ËŽ‹ËÎ‹ßKÙXÝ[ÛœÎžÌŒL‹NŒLŽŽÎŸKÙYÛY[ÎžÌŽN‹ŽÎŒßKÝ\žÌN‹Ž‹ŒËÎ‹ŒßK\\ŽžÌ‹ËN‹ËŽ‹ËÎ‹ßKÚ\ÝžÌŒNŒŽŒÎŒ_K\Ë›X]™\Ï^Ý\Nˆ›ØZÈ‹X\›[š[›Ø\™•‘ÝX›K[™ÛNŒLÛÝ[ŒKÝ\ŒÚ^™NŒ‹KÚ^™U˜\šX[˜ÙN‹Ë[ŒMÍÍÌŒMK[U\Ý‹K›Ý[™Y›Ü›X[ÎˆLK\Ë™[\Ï^Ù[˜X›YˆLKÜÚ][ÛŽžÞŒNŒŽ‹LŸKÚYŒLZYÚŒŒÜXÚ[™ÎŒ‹›Ü˜ÙNžÜÝ™[™Ý‹Œ‹X^\Ý[˜ÙNŒË˜[Ù™ŽŒ_KÞ[[™\”˜Y]\Î‹ŒKš\ÚX›NˆLÛÛÜŽŽLLÌNß_XÛÜJK]\Ê^Ù›ÜŠ]H[ˆJZYŠKš\ÓÝÛ”›Ü\JJI‰š\ÓÝÛ”›Ü\JJJ^Û]ÏYVÚWNÛÈOO[[	‰\[ÙˆÏOH›Øš™XÝ‰‰›Ë˜ÛÛœÝXÝÜOOSØš™XÝÝ\Ë˜ÛÜJËÚWJNÚWO[ß__NÝ˜\ˆÛOXÛ\ÜÈ^[™È™^ØÛÛœÝXÝÜŠJ^ÜÝ\\Š
K\Ë›˜[YOH•™[\È‹\Ë›Ü[ÛœÏYK\Ë›X]\šX[[[\ËšÞ[[™\‘Ù[Ï[[\ËÞ[[™\‘Ù[Ï[[YÙ[™\˜]J
^Û]O]\Ë›Ü[ÛœÎÝ\Ë™\ÜÜÙJ
K\Ë›X]\šX[[™]È[ŠØÛÛÜŽ™K˜ÛÛÜ‹›ÝYÚ™\ÜÎ‹ŽJK\ËšÞ[[™\‘Ù[Ï[™]È
K˜Þ[[™\”˜Y]\ËK˜Þ[[™\”˜Y]\ËKÚY
K\ËšÞ[[™\‘Ù[Ëœ›Ý]VŠX]”KÌŠK\ËÞ[[™\‘Ù[Ï[™]È
K˜Þ[[™\”˜Y]\ËK˜Þ[[™\”˜Y]\ËKšZYÚ
NÛ]SX]™›ÛÜŠKšZYÚÙKœÜXÚ[™ÊJÌNÙ›ÜŠ]ÏLÛÏÛÊÊÊ^Û][Ê™KœÜXÚ[™ËÏ[™]ÈYJ\ËšÞ[[™\‘Ù[Ë\Ë›X]\šX[
NÜËœÜÚ][Û‹œÙ]
KœÜÚ][Û‹žKœÜÚ][Û‹žJÜ‹KœÜÚ][Û‹žŠK\Ë˜Y
Ê_[]OSX]™›ÛÜŠKÚYÙKœÜXÚ[™ÊJÌNÙ›ÜŠ]ÏLÛÏNÛÊÊÊ^Û]KYKÚYÌŠÛÊ™KœÜXÚ[™ËÏ[™]ÈYJ\ËÞ[[™\‘Ù[Ë\Ë›X]\šX[
NÜËœÜÚ][Û‹œÙ]
KœÜÚ][Û‹ž
Ü‹KœÜÚ][Û‹žJÙKšZYÚÌ‹KœÜÚ][Û‹žŠK\Ë˜Y
Ê__YÙ]™X\™\ÝÚ[
J^Û]]\Ë›Ü[ÛœËO]œÜÚ][Û‹žÏ]œÜÚ][Û‹žK]œÜÚ][Û‹ž‹ÏZK]ÚYÌ‹OZJÝÚYÌ‹Ï[Ë[ÊÝšZYÚSX]›X^
ËX]›Z[ŠKKž
JKSX]›X^
ËX]›Z[ŠKžJJKSX]œ›Ý[™

XÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊØËOSX]›X^
ËX]›Z[ŠŠJKSX]œ›Ý[™

\ÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊÜËÏSX]›X^
ËX]›Z[ŠK
JKO[™]ÈJKŠK[™]ÈJËŠKYK™\Ý[˜ÙUÊJKOYK™\Ý[˜ÙUÊŠNÜ™]\›ˆOÛN˜ŸY\ÜÜÙJ
^Ý\Ë˜Ú[™[‹™›Ü‘XXÚ
OOžÙK™Ù[ÛY]žI‰ŠK™Ù[ÛY]žO[[
_JK\Ë˜ÛX\Š
K\ËšÞ[[™\‘Ù[É‰Š\ËšÞ[[™\‘Ù[Ë™\ÜÜÙJ
K\ËšÞ[[™\‘Ù[Ï[[
K\ËÞ[[™\‘Ù[É‰Š\ËÞ[[™\‘Ù[Ë™\ÜÜÙJ
K\ËÞ[[™\‘Ù[Ï[[
K\Ë›X]\šX[	‰Š\Ë›X]\šX[™\ÜÜÙJ
K\Ë›X]\šX[[[
__NÝ˜\ˆ[OXÛ\ÜÈˆ^[™È™^Ü›™ÎÛÜ[ÛœÎØœ˜[˜Ú]Y]YOV×NØÛÛœÝXÝÜŠO[™]ÈÚ
^ÜÝ\\Š
K\Ë›˜[YOH•™YH‹\Ë˜œ˜[˜Ú\ÓY\Ú[™]ÈYK\Ë›X]™\ÓY\Ú[™]ÈYK\Ë™[\ÓY\Ú[[\Ë›Ù[[\ËœÚÙ[]Û[[\Ë˜Y
\Ë˜œ˜[˜Ú\ÓY\Ú
K\Ë˜Y
\Ë›X]™\ÓY\Ú
K\Ë›Ü[ÛœÏY_]\]JJ^Û]]\Ë›X]™\ÓY\Ú›X]\šX[\Ù\‘]KœÚY\ŽÝ	‰Š[šY›Ü›\ËU[YK˜[YOYJ_[ØY™\Ù]
J^Ý›ÝÈ\œ›ÜŠ”™\Ù]È\™H›Ý[™YŠ_[ØYœ›ÛRœÛÛŠJ^Ý\Ë›Ü[ÛœË˜ÛÜJJK\Ë™Ù[™\˜]J
_\Ý]XÈY˜][Ñ]™[ÏVÞÙ\Ý[˜ÙNŒ]Z[žß_KÙ\Ý[˜ÙNŒL\Ý\™\Ú\Î‹ŒK]Z[žÜÙXÝ[Û”ÝšYNŒËÙYÛY[˜XÝÜŽ‹ÍKXY”ÝšYNŒ‹XY”ØØ[NŒKŒ__KÙ\Ý[˜ÙNŒL\Ý\™\Ú\Î‹ŒK]Z[žÜÙXÝ[Û”ÝšYN‹ÙYÛY[˜XÝÜŽ‹XY”ÝšYNŒ‹XY”ØØ[NŒKŒËš[›Ø\™•”Ú[™Û__WNÙÙ[™\˜]J
^Ý\ËˆÚJ
K\ËˆÝ

NÛ]O]\ËˆÛŠ
NÝ\Ë˜œ˜[˜Ú\ÏYK˜œ˜[˜Ú\Ë\Ë›X]™\ÏYK›X]™\Ë\Ë˜Ü™X]Pœ˜[˜Ú\ÑÙ[ÛY]žJ
K\Ë˜Ü™X]SX]™\ÑÙ[ÛY]žJ
K\Ë˜Ü™X]U™[\Ê
_YÙ[™\˜]SÑÊO[‹™Y˜][Ñ]™[Ê^Ý\ËˆÚJ
K\ËˆÝ

NÛ]]\ËˆÜŠ
KO]\ËˆÜÊ
NÝ\Ë›Ù[™]È\Ë›Ù›˜[YOH•™YSÑ‹Ë‹‹™WKœÛÜ

‹ÊOOŠ‹™\Ý[˜ÙOÏÌ
KJË™\Ý[˜ÙOÏÌ
JK™›Ü‘XXÚ

‹ÊOOžÛ]O]\ËˆÛŠ‹™]Z[ÏÞßJKËÜÏOOLÊ\Ë˜œ˜[˜Ú\ÏXK˜œ˜[˜Ú\Ë\Ë›X]™\ÏXK›X]™\ËÏ]\Ë˜œ˜[˜Ú\ÓY\Ú]\Ë›X]™\ÓY\ÚË™Ù[ÛY]žK™\ÜÜÙJ
KË›X]\šX[™\ÜÜÙJ
K™Ù[ÛY]žK™\ÜÜÙJ
K›X]\šX[™\ÜÜÙJ
JNŠÏ[™]ÈYK[™]ÈYJKË™Ù[ÛY]žO]\ËˆÙJK˜œ˜[˜Ú\ÊKË›X]\šX[]™Ù[ÛY]žO]\ËˆÙJK›X]™\ÊK›X]\šX[ZNÙ›ÜŠ]Ù–ØËJY˜Ø\ÝÚYÝÏHLœ™XÙZ]™TÚYÝÏHLÛ][™]È™NÚ˜Y
Ë
K\Ë›Ù˜Y]™[
‹™\Ý[˜ÙOÏÌ‹š\Ý\™\Ú\ÏÏÌ
_JK\Ë˜Y
\Ë›Ù
K\Ë˜Ü™X]U™[\Ê
_XÜ™X]QÙ[ÛY]žJO^ßJ^Ý\ËœÚÙ[]ÛŸ\ËˆÝ

NÛ]]\ËˆÛŠJNÜ™]\›žØœ˜[˜Ú\Î\ËˆÙJ˜œ˜[˜Ú\ÊKX]™\Î\ËˆÙJ›X]™\Ê__HÚJ
^Ý\Ë›Ù	‰Š\Ë›Ù›]™[Ë™›Ü‘XXÚ
OOžÙ›ÜŠ]ÙˆK›Øš™XÝ˜Ú[™[Š]OO]\Ë˜œ˜[˜Ú\ÓY\ÚOO]\Ë›X]™\ÓY\Ú™Ù[ÛY]žK™\ÜÜÙJ
_JK\Ëœ™[[Ý™J\Ë›Ù
K\Ë›Ù[[\Ë˜Y
\Ë˜œ˜[˜Ú\ÓY\Ú\Ë›X]™\ÓY\Ú
J_HÝ

^Ù›ÜŠ\ËœÚÙ[]Û^Øœ˜[˜Ú\Î–×KX]™\Î–×_K\Ëœ›™Ï[™]ÈZ
\Ë›Ü[ÛœËœÙYY
K\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]È]J™]ÈK™]ÈZK\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÌK\Ë›Ü[ÛœË˜œ˜[˜Úœ˜Y]\ÖÌK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙXÝ[ÛœÖÌK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙYÛY[ÖÌJJNÝ\Ë˜œ˜[˜Ú]Y]YK›[™ÝŒÊ^Û]O]\Ë˜œ˜[˜Ú]Y]YKœÚY

NÝ\ËˆØJJ__HÛŠO^ßJ^Û]SX]›X^
KX]™›ÛÜŠKœÙXÝ[Û”ÝšYOÏÌJJKOYKœÙYÛY[˜XÝÜÏÌKÏSX]›X^
KX]™›ÛÜŠK›XY”ÝšYOÏÌJJKYK›XY”ØØ[OÏÌKÏYK˜š[›Ø\™ÏÝ\Ë›Ü[ÛœË›X]™\Ë˜š[›Ø\™O^Ý™\Î–×K›Ü›X[Î–×K[™XÙ\Î–×K]œÎ–×KÚ[™˜XÝÜŽ–×_KÏ^Ý™\Î–×K›Ü›X[Î–×K[™XÙ\Î–×K]œÎ–×_NÙ›ÜŠ]Ùˆ\ËœÚÙ[]Û‹˜œ˜[˜Ú\Ê]\ËˆÛ
KJNÙ›ÜŠ]LÛ\ËœÚÙ[]Û‹›X]™\Ë›[™ÝÛ
Ï[Ê]\ËˆØÊË\ËœÚÙ[]Û‹›X]™\ÖÛK‹ÊNÜ™]\›žØœ˜[˜Ú\Î˜KX]™\Î˜ß_HØJJ^Û]YK›ÜšY[][Û‹˜ÛÛ™J
KOYK›ÜšYÚ[‹˜ÛÛ™J
KÏYK›[™ÝÙKœÙXÝ[ÛÛÝ[Ê\Ë›Ü[ÛœË\OOOH‘XÚY[Ý\ÈÝ\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ËLNŒJKV×NÙ›ÜŠ]ÏLÜÏYKœÙXÝ[ÛÛÝ[ÜÊÊÊ^Û]OYKœ˜Y]\ÎÜÏOOYKœÙXÝ[ÛÛÝ[	‰™K›]™[OO]\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏØOKŒN\Ë›Ü[ÛœË\OOOQK‘XÚY[Ý\ÏØJLK]\Ë›Ü[ÛœË˜œ˜[˜Ú\\–ÙK›]™[JŠËÙKœÙXÝ[ÛÛÝ[
N\Ë›Ü[ÛœË\OOOQK‘]™\™Ü™Y[‰‰ŠJLK\ËÙKœÙXÝ[ÛÛÝ[
K‹œ\Ú
ÛÜšYÚ[ŽšK˜ÛÛ™J
KÜšY[][ÛŽ˜ÛÛ™J
K˜Y]\Î˜_JKK˜Y
™]ÈJË
K˜\Q][\Š
JNÛ]ÏSX]›X^
KKÓX]œÜ\
JJJ\Ë›Ü[ÛœË˜œ˜[˜Ú™Û˜\›[™\ÜÖÙK›]™[NÝž
Ï]\Ëœ›™Ëœ˜[™ÛJËXÊKžŠÏ]\Ëœ›™Ëœ˜[™ÛJËXÊNÛ][™]È]

KœÙ]œ›ÛQ][\Š
K[™]È]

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
ŠJKO]\Ë›Ü[ÛœË˜œ˜[˜Ú™›Ü˜ÙKœÝ™[™ÝØKSX]›X^
YËX]›Z[ŠËJJNÛœ™[][\J™]È]

KœÙ]œ›ÛP^\Ð[™ÛJKŠJ_ZYŠ\Ë›Ü[ÛœË™[\Ë™[˜X›Y
^Û]Ï]\Ë˜Ø[Ý[]U™[\Ñ›Ü˜ÙJKJNÚYŠÊ^Û]O[™]È]

KœÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
KË™\™XÝ[ÛŠNÛœ›Ý]UÝØ\™ÊKËœÝ™[™Ý
__]œÙ]œ›ÛT]X]\›š[ÛŠ
_ZYŠ\ËœÚÙ[]Û‹˜œ˜[˜Ú\Ëœ\Ú
ÜÙXÝ[ÛœÎœ‹ÙYÛY[ÛÝ[™KœÙYÛY[ÛÝ[˜\ÙT˜Y]\Î™Kœ˜Y]\ßJK\Ë›Ü[ÛœË\OOOH™XÚY[Ý\ÈŠ^Û]Ï\–Ü‹›[™ÝLWNÙK›]™[\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏÝ\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]È]JË›ÜšYÚ[‹Ë›ÜšY[][Û‹\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÙK›]™[
ÌWKËœ˜Y]\ËK›]™[
ÌKKœÙXÝ[ÛÛÝ[KœÙYÛY[ÛÝ[
JN\ËˆÛÊË›ÜšYÚ[‹Ë›ÜšY[][ÛŠ_YK›]™[OO]\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[ÏÝ\Ë™Ù[™\˜]SX]™\ÊŠN™K›]™[\Ë›Ü[ÛœË˜œ˜[˜Ú›]™[É‰\Ë™Ù[™\˜]PÚ[œ˜[˜Ú\Ê\Ë›Ü[ÛœË˜œ˜[˜Ú˜Ú[™[–ÙK›]™[KK›]™[
ÌKŠ_YÙ[™\˜]PÚ[œ˜[˜Ú\ÊKJ^Û]Ï]\Ëœ›™Ëœ˜[™ÛJ
K]\Ë›Ü[ÛœË˜œ˜[˜ÚœÝ\ÝKÏJK\ŠKÙKO]\ËœÚY™›Y[™XÙ\ÊJNÙ›ÜŠ]ÏLØÏNØÊÊÊ^Û]\ŠÊÊÝ\Ëœ›™Ëœ˜[™ÛJ
JJœËSX]™›ÛÜŠ
ŠK›[™ÝLJJKŽÙZVÚKOOZK›[™ÝLOÙY™ZVÚ
ÌWNÛ]OJZÊK›[™ÝLJJKÊKÊK›[™ÝLJJK[™]ÈJ
K›\œ™XÝÜœÊ›ÜšYÚ[‹‹›ÜšYÚ[‹JKÏ]\Ë›Ü[ÛœË˜œ˜[˜Úœ˜Y]\ÖÝJŠ
K]JJ™œ˜Y]\ÊÝJ™‹œ˜Y]\ÊKO[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠK[™]È]

KœÙ]œ›ÛQ][\Š‹›ÜšY[][ÛŠK[™]ÈZJ
KœÙ]œ›ÛT]X]\›š[ÛŠ‹œÛ\œ
KJJKO]\Ëœ›™Ëœ˜[™ÛJKKJKLŠ“X]”JŠÊÊVØ×JÞJKÙJKÏ[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\Ë›Ü[ÛœË˜œ˜[˜Ú˜[™ÛVÝKÊNÓX]”JJKO[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
KŠKÏ[™]È]

KœÙ]œ›ÛQ][\Š
K[™]ÈZJ
KœÙ]œ›ÛT]X]\›š[ÛŠË›][\JK›][\JÊJJKO]\Ë›Ü[ÛœË˜œ˜[˜Ú›[™ÝÝJŠ\Ë›Ü[ÛœË\OOOQK‘]™\™Ü™Y[ÌK[ŒJNÝ\Ë˜œ˜[˜Ú]Y]YKœ\Ú
™]È]JKË\Ë›Ü[ÛœË˜œ˜[˜ÚœÙXÝ[ÛœÖÝK\Ë›Ü[ÛœË˜œ˜[˜ÚœÙYÛY[ÖÝJJ__YÙ[™\˜]SX]™\ÊJ^Û]]\Ëœ›™Ëœ˜[™ÛJ
KO]\Ë›Ü[ÛœË›X]™\Ë˜ÛÝ[Ï]\Ë›Ü[ÛœË›X]™\ËœÝ\JK[ÊKÚKÏ]\ËœÚY™›Y[™XÙ\ÊJNÙ›ÜŠ]OLØONØJÊÊ^Û]Ï[ÊÊJÝ\Ëœ›™Ëœ˜[™ÛJ
JJœ‹SX]™›ÛÜŠÊŠK›[™ÝLJJKÚYVÛKOOYK›[™ÝLOÙZ™YVÛ
ÌWNÛ]JË[ÊK›[™ÝLJJKÊKÊK›[™ÝLJJKO[™]ÈJ
K›\œ™XÝÜœÊ›ÜšYÚ[‹›ÜšYÚ[‹ŠK[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠKÏ[™]È]

KœÙ]œ›ÛQ][\Š›ÜšY[][ÛŠKO[™]ÈZJ
KœÙ]œ›ÛT]X]\›š[ÛŠËœÛ\œ
ŠJK]\Ëœ›™Ëœ˜[™ÛJKKJKLŠ“X]”JŠ
ÊÖØWJØŠKÚJKO[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K\Ë›Ü[ÛœË›X]™\Ë˜[™ÛKÊNÓX]”JJK[™]È]

KœÙ]œ›ÛP^\Ð[™ÛJ™]ÈJK
K
KÏ[™]È]

KœÙ]œ›ÛQ][\ŠJKO[™]ÈZJ
KœÙ]œ›ÛT]X]\›š[ÛŠË›][\J‹›][\JJJJNÝ\ËˆÛÊKJ__HÛÊK
^Û]O]\Ë›Ü[ÛœË›X]™\ËœÚ^™JŠJÝ\Ëœ›™Ëœ˜[™ÛJ\Ë›Ü[ÛœË›X]™\ËœÚ^™U˜\šX[˜ÙK]\Ë›Ü[ÛœË›X]™\ËœÚ^™U˜\šX[˜ÙJJNÝ\ËœÚÙ[]Û‹›X]™\Ëœ\Ú
ÛÜšYÚ[Ž™K˜ÛÛ™J
KÜšY[][ÛŽ˜ÛÛ™J
KÚ^™Nš_J_HØÊKKÊ^Û]YK™\Ë›[™ÝÌËÛÜšYÚ[ŽœËÜšY[][ÛŽ˜_O]Ï]œÚ^™JšKXËXËYOžÛ]OVÛ™]ÈJ[Ì‹
K™]ÈJ[Ì‹
K™]ÈJÌ‹
K™]ÈJÌ‹
WK›X\
O‹˜\Q][\Š™]ÈZJ‹
JK˜\Q][\ŠJK˜Y
ÊJNÙK™\Ëœ\Ú
VÌKžVÌKžKVÌKž‹VÌWKžVÌWKžKVÌWKž‹VÌ—KžVÌ—KžKVÌ—Kž‹VÌ×KžVÌ×KžKVÌ×KžŠNÛ][™]ÈJJK˜\Q][\ŠJKÏ]\Ë›Ü[ÛœË›X]™\Ëœ›Ý[™Y›Ü›X[ËOYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌJKœÝXŠÊK››Ü›X[^™J
NœYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌWJKœÝXŠÊK››Ü›X[^™J
NœYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌ—JKœÝXŠÊK››Ü›X[^™J
NœOYÏÛ™]ÈJ
K˜ÛÜJ
K˜Y
VÌ×JKœÝXŠÊK››Ü›X[^™J
NœÙK››Ü›X[Ëœ\Ú
KžKžKKž‹‹ž‹žK‹ž‹žžKž‹KžKžKKžŠKK]œËœ\Ú
KKKJKKš[™XÙ\Ëœ\Ú
‹ŠÌKŠÌ‹‹ŠÌ‹ŠÌÊKŠÏMNÙ

KÏOOU‘ÝX›I‰™
X]”KÌŠ_\ÚY™›Y[™XÙ\ÊJ^Û]P\œ˜^K™œ›ÛJÛ[™Ý™_K
KÊOO›ÊNÙ›ÜŠ]OYKLNÚOŒÚKKJ^Û]ÏSX]™›ÛÜŠ\Ëœ›™Ëœ˜[™ÛJ
JŠJÌJJNÖÝÚWKÛ×WOVÝÛ×KÚWW_\™]\›ˆHÛ
KKÊ^Û]ÜÙXÝ[ÛœÎœ‹ÙYÛY[ÛÝ[œË˜\ÙT˜Y]\Î˜_O]ÏSX]›X^
ËX]œ›Ý[™
Ê›ÊJKSX]›X^
KX]œ›Ý[™
J\Ë›Ü[ÛœË˜˜\šË^\™TØØ[Kž
JKV×NÙ›ÜŠ]LØ‹›[™ÝØŠÏZJZœ\Ú
–Ø—JNÊ‹›[™ÝLJIZHOOL	‰šœ\Ú
–Ü‹›[™ÝLWJNÛ]YK™\Ë›[™ÝÌÎÙ›ÜŠ]LØ›[™ÝØŠÊÊ^Û]ZØ—KNÙ›ÜŠ]LÝÎÝŠÊÊ^Û]ÏLŠ“X]”J‹ØËO[™]ÈJX]˜ÛÜÊÊKX]œÚ[ŠÊJK›][\TØØ[\Šœ˜Y]\ÊK˜\Q][\Š›ÜšY[][ÛŠK˜Y
›ÜšYÚ[ŠKÏ[™]ÈJX]˜ÛÜÊÊKX]œÚ[ŠÊJK˜\Q][\Š›ÜšY[][ÛŠK››Ü›X[^™J
K[™]ÈYJ‹ØÊ›‰LOOLÌŒJNÙK™\Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊJJKK››Ü›X[Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊÊJKK]œËœ\Ú
‹‹“Øš™XÝ˜[Y\Ê
JKOOL	‰ŠO^Ý™\^“K›Ü›X[”Ë]Ž”J_YK™\Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊK™\^
JKK››Ü›X[Ëœ\Ú
‹‹“Øš™XÝ˜[Y\ÊK››Ü›X[
JKK]œËœ\Ú
K]‹žJ_[]‹KËOXÊÌNÙ›ÜŠ]LØ›[™ÝLNØŠÊÊY›ÜŠ]LÞÎÞ
ÊÊYY
ØŠ›JÞOY
ØŠ›JÊ
ÌJKYŠÛKÏ]JÛKKš[™XÙ\Ëœ\Ú
‹KKÊ_HÙJJ^Û][™]È™NÜ™]\›ˆœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J™]È›Ø]Ì\œ˜^JK™\ÊKÊJKœÙ]]šX]J››Ü›X[‹™]È™J™]È›Ø]Ì\œ˜^JK››Ü›X[ÊKÊJKœÙ]]šX]J]ˆ‹™]È™J™]È›Ø]Ì\œ˜^JK]œÊKŠJKœÙ][™^
™]È™J™]ÈZ[M\œ˜^JKš[™XÙ\ÊKJJK˜ÛÛ\]P›Ý[™[™ÔÜ\™J
KHÜŠ
^Û]O[™]È[ŠÛ˜[YNˆ˜œ˜[˜Ú\È‹›]ÚY[™Î\Ë›Ü[ÛœË˜˜\šË™›]ÚY[™ËÛÛÜŽ›™]È™J\Ë›Ü[ÛœË˜˜\šË[
KY][™\ÜÎŒ›ÝYÚ™\ÜÎŒ_JNÚYŠ\Ë›Ü[ÛœË˜˜\šË^\™Y
^Û]]\Ë›Ü[ÛœË˜˜\šË^\™TØØ[KO]\Ë›Ü[ÛœË˜˜\šË›X\ËÏ\OœÊ‹Ü˜\ÏXÜ‹‹Ü˜\XÜ‹‹œ™\X]žLK‹œ™\X]žOLKÝžKŠN›[ÚK˜ÛÛÜ‰‰ŠK›X\[ÊK˜ÛÛÜŠJKK˜[É‰ŠK˜[ÓX\[ÊK˜[ÊJKK››Ü›X[	‰ŠK››Ü›X[X\[ÊK››Ü›X[
JKKœ›ÝYÚ™\ÜÉ‰ŠKœ›ÝYÚ™\ÜÓX\[ÊKœ›ÝYÚ™\ÜÊKK›Y][™\ÜÓX\YKœ›ÝYÚ™\ÜÓX\
_\™]\›ˆ_XÜ™X]Pœ˜[˜Ú\ÑÙ[ÛY]žJ
^Ý\Ë˜œ˜[˜Ú\ÓY\Ú™Ù[ÛY]žK™\ÜÜÙJ
K\Ë˜œ˜[˜Ú\ÓY\Ú™Ù[ÛY]žO]\ËˆÙJ\Ë˜œ˜[˜Ú\ÊK\Ë˜œ˜[˜Ú\ÓY\Ú›X]\šX[™\ÜÜÙJ
K\Ë˜œ˜[˜Ú\ÓY\Ú›X]\šX[]\ËˆÜŠ
K\Ë˜œ˜[˜Ú\ÓY\Ú˜Ø\ÝÚYÝÏHL\Ë˜œ˜[˜Ú\ÓY\Úœ™XÙZ]™TÚYÝÏHLHÜÊ
^Û]O[™]È[ŠÛ˜[YNˆ›X]™\È‹X\\Ë›Ü[ÛœË›X]™\Ë›X\ÏÛ[ÛÛÜŽ›™]È™J\Ë›Ü[ÛœË›X]™\Ë[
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
K\Ë›Ü[ÛœË™[\Ë™[˜X›Y	‰\Ë›Ü[ÛœË™[\Ëš\ÚX›I‰Š\Ë™[\ÓY\Ú[™]ÈÛJ\Ë›Ü[ÛœË™[\ÊK\Ë™[\ÓY\Ú™Ù[™\˜]J
K\Ë˜Y
\Ë™[\ÓY\Ú
J_YÙ]™X\™\Ý™[\ÔÚ[
J^Û]]\Ë›Ü[ÛœË™[\ËO]œÜÚ][Û‹žÏ]œÜÚ][Û‹žK]œÜÚ][Û‹ž‹ÏZK]ÚYÌ‹OZJÝÚYÌ‹Ï[Ë[ÊÝšZYÚSX]›X^
ËX]›Z[ŠKKž
JKSX]›X^
ËX]›Z[ŠKžJJKSX]œ›Ý[™

XÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊØËOSX]›X^
ËX]›Z[ŠŠJKSX]œ›Ý[™

\ÊKÝœÜXÚ[™ÊJœÜXÚ[™ÊÜËÏSX]›X^
ËX]›Z[ŠK
JKO[™]ÈJKŠK[™]ÈJËŠKYK™\Ý[˜ÙUÊJKOYK™\Ý[˜ÙUÊŠNÜ™]\›ˆOÛN˜ŸXØ[Ý[]U™[\Ñ›Ü˜ÙJK
^Û]O]\Ë›Ü[ÛœË™[\ËÏ]\Ë™Ù]™X\™\Ý™[\ÔÚ[
JKYK™\Ý[˜ÙUÊÊNÚYŠšK™›Ü˜ÙK›X^\Ý[˜Ù_ŒJ\™]\›ˆ[Û]Ï[™]ÈJ
KœÝX•™XÝÜœÊËJK››Ü›X[^™J
KOLKSX]œÝÊ‹ÚK™›Ü˜ÙK›X^\Ý[˜ÙKK™›Ü˜ÙK™˜[Ù™ŠKÏZK™›Ü˜ÙKœÝ™[™Ý
˜KÝÜ™]\›žÙ\™XÝ[ÛŽœËÝ™[™Ý˜ß_YÙ]™\^ÛÝ[

^Ü™]\›Š\Ë˜œ˜[˜Ú\Ë™\Ë›[™Ý
Ý\Ë›X]™\Ë™\Ë›[™Ý
KÌßYÙ]šX[™ÛPÛÝ[

^Ü™]\›Š\Ë˜œ˜[˜Ú\Ëš[™XÙ\Ë›[™Ý
Ý\Ë›X]™\Ëš[™XÙ\Ë›[™Ý
KÌß_NÝ˜\žÜÚ[ŽšÛKÛÜÎ“ÝKN”_OSX]	ÏJ

OOžÚYŠ\
\™]\›ˆ[Û][™]ÈZNÛ‹˜ÛÛÜ”ÜXÙOYšK‹˜[š\ÛÝ›ÜOM‹™Ù[™\˜]SZ\X\ÏHL‹›Z[‘š[\S›ÎÞÛ][™]È[XYÙNÝ›Û›ØYJ
OOžÛ‹™\ÜÜÙJ
K‹š[XYÙO]‹›™YYÕ\]OHLKœÜ˜ÏH^\™\ËÙ›ÛXYÙKÙXœŸ[]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÜ™]\›ˆKÚYYKšZYÚL‹‹š[XYÙOYK‹›™YYÕ\]OHLŸJJ
KSÏ^Ø\Ú–ÌWK\Ü[Ž–ÌKWKØZÎ–Ì‹WK[™N–ÌK›ÜÜÛÛN–ÌKKÜ˜\ÜÎ–Ì‹_KÛOKŒXJ‹K
OOžÛ]ÚK×OXSÖÛ—NÜ™]\›–ÊJÐÛJÙJŠKLŠÛJJKÌË
ÊÐÛJÝ
ŠKLŠÛJJKÌ—_KÓÏ^ÛØZÎžØÙ[ˆ›ØZÈ‹ŒŒŽŒKKÚYÎ–ÍËWK[™Î–ÍNL—K[Ž–ÌMKWKÝ\–ËŒÍŒL—KÛ˜\›–ËŒËŒL‹ŒM—KXYŽËŽ‹\‹ŒLŸK\ÚžØÙ[ˆ˜\Ú‹ŒKŽŒKŒ‹ÚYÎ–ÎWK[™Î–Í‹K[Ž–ÌLËKÝ\–ËŒËŒMWKÛ˜\›–ËŒ‹ŒKŒL—KXYŽË‹Ž‹\‹ŒNK\Ü[ŽžØÙ[ˆ˜\Ü[ˆ‹ŒŽŒKŒKÚYÎ–ÎWK[™Î–ÍLK[Ž–ÌLKËKÝ\–ËŒ‹ŒL—KÛ˜\›–ËŒ‹ŒŒWKXYŽ‹‹Ž‹\‹ŒMŸK›ÜÜÛÛNžØÙ[ˆ˜›ÜÜÛÛH‹ŒLËKŽŒKŒÍKÚYÎ–ÍË—K[™Î–ÍŒ‹LK[Ž–ÌMK—KÝ\–ËŒËŒMKÛ˜\›–ËŒËŒMËŒ—KXYŽËŽ‹\‹ŒKÜ™XYžØÙ[ˆ˜\Ú‹ŒNKŽŒKÚYÎ–ÎK—K[™Î–ÍÌ—K[Ž–ÌMËWKÝ\–ËŒ‹KÛ˜\›–ËŒKŒL‹ŒL—KXYŽK‹ŽŽ\‹ŒKÛÛ[[ŽžØÙ[ˆ˜\Ú‹ŒÌŽ‹ŽMKÚYÎ–Ì×K[™Î–ÌÌK[Ž–ÍËË—KÝ\–ËŒKŒWKÛ˜\›–ËŒKŒKŒKXYŽKŽ\‹Œ_K[™NžØÙ[ˆœ[™H‹ŒÍŽŒKŒKÚYÎ–Í—K[™Î–ÌLK[Ž–ÌLËWKÝ\–ËŒM—KÛ˜\›–ËŒMKŒKXYŽKŒ‹ŽË\‹KŒ‹]™\™Ü™Y[ŽˆLK˜\™NžØÙ[›[ŒNKŽŒKËÚYÎ–ÎWK[™Î–ÍNMK[Ž–ÌMWKÝ\–ËŒËŒWKÛ˜\›–ËŒL‹ŒŽŒ×KXYŽŒŽŒ\‹Œ_NÙ[˜Ý[ÛˆÊ‹J^Û]XÓÖÛ—KO[™]È[KÏZK›Ü[ÛœË]šÚYË›[™ÝÏJKÊOO“Øš™XÝ™œ›ÛQ[šY\ÊÌK‹×K›X\
O–ÛVÛOÏØ×JJNÜ™]\›ˆËœÙYYYKË\O]™]™\™Ü™Y[È™]™\™Ü™Y[ˆŽˆ™XÚY[Ý\È‹Øš™XÝ˜\ÜÚYÛŠË˜œ˜[˜ÚÛ]™[Îœ‹[™ÛNœÊÌ‹‹˜[™×KÌ
KÚ[™[ŽœÊšÚYË
KÛ˜\›[™\ÜÎœÊ™Û˜\›ŒJK[™ÝœÊÝš
Š™]™\™Ü™Y[ÌNœŒOÜ‹LNŒJK‹‹›[—KŠK˜Y]\ÎœÊ™]™\™Ü™Y[ÖÝœ‹ŒÍN–Ýœ‹Œ‹—KŠKÙXÝ[ÛœÎœÊ™]™\™Ü™Y[ÖÎKN–ÍËK×KŠKÙYÛY[ÎœÊ™]™\™Ü™Y[ÖÍË×N–ÎK×KÊKÝ\œÊÌ‹‹œÝ\KŒJK\\ŽœÊËŒ‹‹×KÊKÚ\ÝœÊ×K
_JKË˜œ˜[˜Ú™›Ü˜ÙK™\™XÝ[Û^ÞŒNŒKŽŒKË˜œ˜[˜Ú™›Ü˜ÙKœÝ™[™Ý]\Øš™XÝ˜\ÜÚYÛŠË›X]™\ËØÛÝ[›‹Ý\™]™\™Ü™Y[ËŒLŽ‹Œ‹Ú^™N›XYŸKÚ^™U˜\šX[˜ÙN‹ŒÍK[™ÛN™]™\™Ü™Y[ÌÍ‹š[›Ø\™ˆ™ÝX›HŸJKK˜Ü™X]QÙ[ÛY]žJÛXY”ÝšYNŒYMŸJKÚK_Y[˜Ý[ÛˆŠ‹KÝ[šOHˆÙ™™™™™ˆ‹Ú^™N›ÏLKÛ›ÝÎœHLKYNœÏHLK›]˜OLX\œÚ˜ÏHL_O^ßJ^Û]ÛO[Ê‹JK[œÚÙ[]Û‹˜œ˜[˜Ú\ËYœÛXÙJ
NÝÛœÚÙ[]Û‹˜œ˜[˜Ú\ÏY™š[\ŠÏO—Ë˜˜\ÙT˜Y]\Ï‹ŒJN›œÚÙ[]Û‹˜œ˜[˜Ú\ÏY™š[\Š
ËJOO‘OOOLZ˜Ù[	‰—Ë˜˜\ÙT˜Y]\Ï‹ŠNÛ]Øœ˜[˜Ú\ÎKX]™\ÎœO[˜Ü™X]QÙ[ÛY]žJÞÛXY”ÝšYNŒ_NžÜÙXÝ[Û”ÝšYNÙYÛY[˜XÝÜŽ‹XY”ÝšYN‹XY”ØØ[NŒKŽLKš[›Ø\™ˆœÚ[™ÛHŸJNÛœÚÙ[]Û‹˜œ˜[˜Ú\ÏYŽÛ]ÏV×KOV×KV×KV×KOV×KP\œ˜^Kš\Ð\œ˜^JJOÛ™]È™J
KœÙ]‘ÐŠ‹‹šJN›™]È™JJKÏZš
‹KOWÏO˜I‰—ÏÏÝÊÊË]ÊJ˜N—ËÏWÏO˜I‰—ÏÏËŽŽŒK[™]È™JOOH˜˜\™HÈˆÍÎŽ›OOH˜\Ü[ˆÈˆØMNXÎŽˆˆÍ™XMˆŠKOJËJOOžÛ]ÏWË˜]šX]\ËœÜÚ][Û‹WË˜]šX]\Ë››Ü›X[ÏWË˜]šX]\Ë]‹WËš[™^Ù›ÜŠ]LÞ˜ÛÝ[ÞŠÊÊ^Û]OQ™Ù]
ŠKZË™Ù]JJNÚYŠËœ\Ú
Ë™Ù]
JJ›Ê”ÊŠKJŠJ›ËLKŒ‹Ë™Ù]ŠJJ›Ê”ÊŠJKKœ\Ú
™Ù]
JK™Ù]JJK™Ù]ŠJJKJ^Û]JX]š[][
OŒ‹MÍMÍŒJOŒ
KÍŽMMÌŽM‹JŽJËŒÍŠŠJŠÎ
ËŒÊ“X]›Z[ŠK‹Úš
JJŠŽJËŒŠË™Ù]JJJNÛKœ\Ú
‹œŠ“‹™Ê“
ŠÌN‹ŽMŠËŒ
ŠK‹˜Š“
K‹œ\Ú
‹‹XŠ˜Ù[Ë™Ù]
JKË™Ù]JJJJKœ\Ú

ÌLNŒL
JÊÏËŒÎŒ
J_Y[ÙHKœ\Ú
œ‹™Ë˜ŠK‹œ\Ú

Kœ\Ú
Ü‹˜˜\šÊ__NÚYŠJKLJK˜Ù[	‰JL
K
^Û]ÜÝ[N—ßOUJËKK‹
NÙ›ÜŠ]OLÑOÎÑJÊÊ^Û]ÏYJÑJŒ‹ZœŠ›ËÏXÏÖÖÍ‹LKŒNKÌË‹KŒÎKÌKŒËL—KÌ‹—WN–ÖÌËŒJ•LKŒ×KÌKÊ•ŒŒ‹ŒÍ
•KËŒŠ•KŒŠ•LJ•KËŒLŠ•‹Ê•ŒÌÊ•WN×ÊË›X\

Ñ‹WJOO–Ë‹‹•[ŠÌ‹KË
KWJKK
__\™]\›ˆŠËKK‹
_Y[˜Ý[ÛˆŠ‹KKÊ^Û][™]È™NÙ›ÜŠ]ÜËK×[Ù–ÖÈœÜÚ][Ûˆ‹‹×KÈ››Ü›X[‹K×KÈ˜ÛÛÜˆ‹×KÈ]ˆ‹K—KÈ›X]‹ËWWJ\‹œÙ]]šX]JË™]È™JKÊJNÜ™]\›ˆ‹\Ù\‘]KœÝÏHLŸY[˜Ý[ÛˆJ‹Ý[™OHˆÙ™™™™™ˆ‹[LK›ÝÙ\ŽšO[[YN›ÏHLKXš]]œHˆŸO^ßJ^Û]ÏV×KOV×KÏV×KV×KV×KP\œ˜^Kš\Ð\œ˜^JJOÛ™]È™J
KœÙ]‘ÐŠ‹‹™JN›™]È™JJKJK‹ËKËOLÏL
OOžÛ]OSÝJŠJËÌ‹ÏZÛJŠJËÌ‹VÞQKËKZ×KÏVÞ
ÑKËJÚ×KVÞQJÐKÊÓKKZ×KVÞ
ÑJÐKÊÓKJÚ×NÙ›ÜŠ]ÒK‹—[Ù–ÖÕKÐËKKÑWKÑWKÐËKKÞ‹KWWJ\Ëœ\Ú
‹‹’JKKœ\Ú
K
KËœ\Ú
œ‹™Ë˜ŠKœ\Ú
‹‹XŠË‹ŠJKœ\Ú
ÏÌL‹ŒÎŒLŠ_NÙ›ÜŠ]LÞŽÞ
ÊÊ^Û]OJŠ
KKJJËJŠ
KKJJËÏJKŒMŠÛŠ
JŒKŒM
JO[Š
J”KÏKŽ
ÛŠ
J‹Y˜ÛÛ™J
K›][\TØØ[\ŠÊNÙŠK‹K‹J
ÛŠ
KË™Ü˜\ÜÈ‹
Š
KKJJ‹KŒÎJKŠK‹JÌKŒË‹ŒÊ
ÛŠ
KÊ‹ŽL‹™Ü˜\ÜÈ‹
Š
KKJJ‹KŒÎJ_[]ÝšNK›YNœ›ÜÙ]N™ßOUJËKË
KO[™]È™JˆÍNˆŠK[™]È™JˆØÌŽYMXˆŠNÚYŠOOH˜›ÙÈŸOOH›YXYÝÈŸOOH™œ›ÜÝŠ^Û]\OOH™œ›ÜÝ‹O\OOH˜›ÙÈŽÙ›ÜŠ]LÝNÝŠÊÊ^Û]Ï]ŠŒ‹OU[ŠÌKŒKKËŠ
JŒKŽ
KÏJKŽ
ÛŠ
JŒKŽ
JŠËŒÎŒJKU[ŠKËŒÍ‹ÊKO^OËŒMN‹ŒMKÏ^OÛN˜ŽÜ
KÊÌKMËŒMKŒL‹ÊK
K[ŠKËKŒÊ‹MJKÊÌKMËŒLËÊNÛ]OU[ŠËKŒKTÊ‹Œ
NÜ
KÊÌKMËKŒKOÛ™]È™JˆÎMÌˆŠN›™]È™JˆÙYÎMÈŠJ__Y[ÙHYŠOOHœØÜXˆŸOOHœ[HŠ^Û]\OOHœØÜXˆŽÙ›ÜŠ]OLÞONÞJÊÊ^Û]^JŒ‹ÏVÌKŒMËKOKM
ÌKŒŠŠKÎJNÙÊË‹KÍ‹KŒLJžKKËŒMÎ‹ŒÌ‹™]È™JÈˆÎYMÍÌˆŽˆˆÍŽNMÈŠK›][\TØØ[\ŠÌŠËJ›Š
JJ__Y[ÙHYŠOOH™™\›ˆŠY›ÜŠ]LÞÞ
ÊÊ^Û]O^
Œ‹LKŒLÊÛŠ
JŒKŒMKÏSOO•[ŠÌKŒN
ÝŠ“JŠ‹Í‹L‹ŒÊ“JKKKJŠNÙ›ÜŠ]OLÓOÎÓJÊÊ^Û]ÏSKÍË]ÊÊKO]ÊÊÌKÍÊNÝJK[ŠJÌKMËŒÍJKJNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]OU[ŠÊÊËŒLMJKJ×ÊŒKŒLËŒÎKKŒŠ“KKŒJNÝJÊÊËŒJKK™]È™JÏÈˆÍMÎŒØˆŽˆˆÎØMÍÈŠKLËŒKÖËLKKÌKKÌWWJ___Y[ÙHYŠOOH˜\ÚŠY›ÜŠ]LÞNÞ
ÊÊ^Û]O^
Œ‹ÙŠKŒLŠ“ÝJJKKŒLŠšÛJJKJÌKMË‹ŽKŽ
ÛŠ
JŒKŒL‹	LÈ›ØZÈŽˆ˜\Ú‹™]È™JˆØØØŽMÈŠK
“ÝJJKKŒÌŠ_ZYŠJY›ÜŠ]LÞŽÞ
ÊÊ^Û]OJŠ
KKJJJŠ
KKJJÏLKŠÛŠ
J‹Í‹OKŒMŠÛŠ
J‹ŒLËÏ[™]È™JJK[™]È™JˆÙL˜YLÌˆŠKOVÞKË—NÜ
ÞKKŒŒKKŒM—KKŒJK
ÞKKŒLËÊ‹—K[ŠKMK
K
ÌKMËŒMKŒNJNÙ›ÜŠ]ÏL×ÏŽ×ÊÊÊ^Û]OWÊ”KÌÊÞÏU[ŠKKJ‹ŒŒJNÝJKË[ŠKJÔKÌËJ‹ŒŒJK
NÛ]J‹ŠOO•[Š[ŠKKJ”‹J”ŠŠ
ËLŠ“ÝJJÞ
JJKJÌKMËJŠKÏU
Ì‹KŒÌJKU
Ì‹ŒÌJKU
KŒMJKOU
KKŒMJNÝJËËË˜ÛÛ™J
K›][\TØØ[\ŠŽ
JKJËK‹ÊKJË‹Ê__\™]\›ˆŠËKË
_Y[˜Ý[ÛˆTÊ‹K
^Û]OV×KÏV×KV×KÏV×KOV×KÏ[™]È™J
KYOÌŒLÌ[™]È][™]ÈZNÙ›ÜŠ]LÙÙŠÊÊ^Û]OJŠËJKÛLKLKÌŠKÏSX]œÜ\
X]›X^
K\
œ
JKOYŠŒ‹ŒÎNNM‹KŒŠËŒÎ
ŠŠÉLL
KÌLVÓÝJJJ™ÊŒŒJ˜‹
ŒNJ˜‹ÛJJJ™ÊŒŒJ˜—KOJOÎKNŒMŠJŠŽ
Ë
ŠŠŒLÉMÊKÍÊK[™]ÈJÝJJJŠÊËŒÍJK
‹Ž
ËŒÍKÛJJJŠÊËŒÍJJK››Ü›X[^™J
NÚœÙ]œ›ÛU[š]™XÝÜœÊ™]ÈJK
KŠNÛ]ÏKÊËJŠŠŒLINJKÎNÙ›ÜŠ]OLÓOŽÓJÊÊ^ÙœÙ]
JÓJ”KÌ‹
NÛ]Ï[™]ÈJK
K˜\Q][\Š
K˜\T]X]\›š[ÛŠ
K›][\TØØ[\ŠKÌŠK]‹˜ÛÛ™J
K›][\TØØ[\ŠJKOJËJOO–ÞÌJÔËž
—ÊÔž
‘KÌWJÔËžJ—ÊÔžJ‘KÌ—JÔËžŠ—ÊÔžŠ‘WNÙ›ÜŠ]×ËW[Ù–ÖËLKKÌKKËLKWKËLKWKÌKKÌKWWJZKœ\Ú
‹‹JËJJKËœ\Ú
‹ž‹žK‹žŠK‹œ\Ú
ËœŠËË™ÊËË˜ŠÊKËœ\Ú
‹‹XŠ‹Ê‹JËKJJKKœ\Ú
L
__\™]\›ˆŠKË‹ËJ_]˜\žÜÚ[Ž“KÛÜÎ‘Ü‹N™“Ë\ÝSßOSX]Ï^Üš\ÙNŒËZ\ŽŒ‹Ú\ÙNÛYNŒKÛÚ[ŒKš[™Î‹Ü\˜[ÝØ^NŒKX\˜ÚKÝÙY\ŒßNÙ[˜Ý[ÛˆÊ‹KJ^Û]Ï]JKLJKÌ‹YJ‹LÊÝ
ŒŠ™“ËÚNÜÝÚ]Ú
Š^ØØ\ÙHœš\ÙHŽœ™]\›–ÛÊŒNJÓJŠJ‹JÌM
“JŠKÊ‘ÜŠŠWNØØ\ÙHœZ\ˆŽœ™]\›–ÌŠ“JŠKŒJÍJ‘ÜŠŠKLŠ‘ÜŠŠWNØØ\ÙH™ÛYHŽœ™]\›–ÌŒŠ“JŠ‹MŠKŒÊÍ
“JŠKJ‘ÜŠŠ‹MŠWNØØ\ÙH˜Ú\ÙHŽœ™]\›–ÌÍŠ“JJ‹Ë]
‹LÊKŒÊÎ
“JJŒK]
ŒKŒŠKLÊ‘ÜŠJ‹Ë]
‹LÊWNØØ\ÙHœš[™ÈŽœ™]\›–ÌJ‘ÜŠŠKÌ
ÌMÊ“JŠKJ“JŠœŠWNØØ\ÙHœÜ\˜[Žœ™]\›–Ì
‘ÜŠŠKŽJÍŠ›ÊÍJ“JŠKLJ“JŠWNØØ\ÙHœÝÙY\Žœ™]\›–ÌÌŠ“JJ‹LÊJÛÊŒLKM
ÌMJ‘ÜŠJ‹LÊJŠŒŠÌÊ›ËÊŽ
Î
‘ÜŠJ‹LÊWNØØ\ÙHœÝØ^HŽœ™]\›–ÌM
“JŠKŒ
ÍÊ‘ÜŠŠœŠK
‘ÜŠŠWNØØ\ÙH˜ÛÚ[Žœ™]\›–ÌŒJ‘ÜŠŠKJÌLÊ“JŠœŠKLŠ“JŠWNØØ\ÙH›X\˜ÚŽœ™]\›–ÛÊŒMJÌM
“JJ‹
KN
ÌŠ“JŠŒŠKÊ
ÍŠ‘ÜŠJ‹
W__Y[˜Ý[ÛˆÊ‹J^Û][™]È™KO[™]È‹ÏJ‹‹ŠOO‹š[˜ÛY\ÊJKHˆÙ™™Œ˜Ìˆ‹ÏHˆÙ™˜ŒÎ‹OHˆÌNLÍNH‹ÏHˆÌNXÙ˜Í‹HˆÙ™ŒMLˆ‹^ØØ\œ›[ÝˆˆØŒÍÍ™™ˆ‹[ÛŽˆˆÙMŒÌÈ‹\›ÛŽœ‹˜^N˜ËÛ˜ZÙNˆˆÌMNˆ‹™YNœËÚ[ˆˆÙÎ™ˆ‹Ú[NˆˆÌÍMØ™‹™Y]NˆˆÌXXŒÎN‹š[˜ÚˆˆÌXÎMY‹˜]ˆˆÍÍ˜Mˆ‹ÝYÎˆˆØXÍÌÎH‹˜YÛÛ™›NˆˆÌÌ˜Ù˜H‹œ›ÙÎˆˆÎXÙLÎ‹ÛÛŽˆˆØXØØY™ˆŸVÙWK[Ê›[Ûˆ‹ÛÛˆ‹œÝYÈŠK[Ê™š[˜Ú‹š\›ÛˆŠKO[Ê˜™Y]H‹™˜YÛÛ™›H‹˜™YH‹›[ÝŠKJ‹‹‹ÊOOšKœ\
œ›Ý[™‹‹‹‹ÊKÏJ‹‹‹ÊOOšK˜˜\Š‹‹‹ÊKO]OžÛ]Ï]‹™š[š\Ú

NÝË˜Ø\ÝÚYÝÏHLK˜Y
Ê_KYÌKŽ™ËŽNŒYÌÎ™Ì‹ŽŒKŽÚYŠ
ËÊœ˜^H‹™˜YÛÛ™›HŠOËŽŒKÊœÚ[‹™œ›ÙÈŠOÌ‹ŒÎŒK
K
ŠI‰™ÊÌKKÞ‹KŽ
K
‹ËŽLŽŒKŒËËŽLÎŒKŒŒËËŽLNŒKŒÌÊKOOOH›[Ûˆ‰‰œ
ˆÙ™ÎL™‹‹KLËKLK‹KŽLŠK	‰œ
‹
ÌK‹KŒÍÍËLKŠK‰‰™ÊËÞ
Ë‹‹KÙOOOHš\›ÛˆÍ‹NË‹KŒMKŒNJKOOOHÚ[H‰‰œ
‹ŒÍKKŽK‹ËŽËKJKOOOHœÚ[Š^Ü
ˆÙ™˜ÙL‹KËŒMKŽN‹Ž
NÙ›ÜŠ]KLÎÝLÎÝŠÊÊ^Û]ÏVÝŠ‹ËKŽKOVÝŠ‹ÍKLKLËSJŠKJŠWKÏVÝŠ‹Ž‹M‹LKŠ‘ÜŠŠKJŠWNÙÊ‹ËKŒJKÊËKËŒJK
Ë‹‹”ËŒNKŒ‹ŒNJ__ZYŠOOOH˜™YHŠY›ÜŠ]ˆÙ–ËLK‹KWJ\
K‹ËKKLŠNÚYŠOOOH˜™Y]H‰‰™ÊËÌ‹ŒËKÍŒ‹‹KŒÊKOOOH™˜YÛÛ™›HŸOOOHœÛ˜ZÙHŸOOOHœ˜^HŠY›ÜŠ]LÝLNÝŠÊÊ^Û]ÏJLK]ŠJ‹ŒNÜ
‰LÏÚœËL‹]Š‹ŽJŠ‹Ž
KŽ‹ËÊ_Y›ÜŠ]ˆÙ–ËLKWJ^Û]Ï]ŠŠËÍŒKŒJNÚYŠ
K
ËLKŠËŒŒËËŒŽŒÌKŒŒJK
‹
ËŒ‹ŠËŒÌ‹ÊŒKŒLKŒKŒKŒJK
^ÚKœ\
˜ÛÛ™H‹ŠÌKŠ‹Ž‹KÍKJNÙ›ÜŠ]HÙ–ËLKWJYÊJ
KÓJŒKKKLËŠ‹WKÓJŒ‹ŽL‹LKŽMŠ‹ŽKŒÌŠNÙOOOHœÝYÈ‰‰“JK‹ŠËÌË‹ŒKËŠ_YOOOH™œ›ÙÈ‰‰œ
LK‹ŒKÌJ‹KŒ‹ŽMKKŒJKI‰™ÊËÞÍKŠ‹MKÞ
ÌKÌË‹ŒÌËŠŒKMWKŒJK
Ê˜Ø\œ‹Ú[HŠ_ŠI‰ŠKšJËL‹KËMKŽKOOOH˜Ø\œÝŠŒŽŒOOOH˜Ø\œÌŒÊ—KËMŒ‹Š‹ŒWKOOOH˜Ø\œÛš
KÊ‹ËL‹KËMŒ‹Š‹ŒWKŒŽ
J_Y[˜Ý[ÛˆJ
^Ü™]\›ˆOOOHÛÛˆØNš[JJNÙ›ÜŠ]ˆÙ–ËLKWJ^Û]Ï[™]È‹O[Êœ˜^H‹˜˜]‹›[ÝŠOÎ_Í‹ÎÙ›ÜŠ]ÏLÔÏÔÊÊÊ^Û]LKŽKTÊŒKŒNOSJŠKTÊ‹ŒLŠKÏYOOOH˜˜]ØNOÜŽšOVÔŒÌËÊ—KÏVÔLKKŒ‹Ê—KVÔJOOOH™˜YÛÛ™›HÔÎŒKÊKLËJ—KÏVÔL‹ŽKŒL‹
KLKŠJ—NÝËšJKËÊKËšJËËÉLÜÎœŠKË˜˜\ŠÉLÜŽœËKŒÍJ_[JÊ_\™]\›ˆY[˜Ý[Ûˆ”Ê‹K
^Û]KÏV×KLÎÙ[˜Ý[ÛˆJ
^ÚYŠË›[™Ý
Y›ÜŠ]ÈÙˆÖÌK˜Ú[™[ŠXË™Ù[ÛY]žK™\ÜÜÙJ
NÙ›ÜŠ]ÈÙˆÊ[‹œ™[[Ý™JÊNÛÏV×KO[[LÏ]›ÚY\™]\›ŠËHLJOOžÛ]OY\ØÛÝ™\žJ
K]OËœÚ]NÚYŠ\SÊ[ž\ž[žK\žŠOŒÎJ^ÚI‰˜J
NÜ™]\›Ÿ[]ÏYÖÝK™›Ü›X][Û—NÚYŠHOO]J^ØJ
KO]NÛ]ZÊKK˜[š[X[
NÙ›ÜŠ]OLÞOÎÞJÊÊ^Û]^OÞ˜ÛÛ™J
NžÝ‹œØØ[KœÙ]ØØ[\ŠKŒÎ
ŠÏOOLOÌKŽN™ÏOOLÌKŒ‹ŽLÊJŠK˜[š[X[OOHÚ[HÌKŒÍÎŒJJK‹˜Y
ŠKËœ\Ú
Š__[]OSX]›Z[ŠŒMKX]›X^
ËJÏÏØÊJJNÜÏXÎÛ]Y‰‰K˜[š[X[OOH›[ÝÌŒÜŠÏJ‹\ŠJŠKSX]™^
[JŽ
JNÙ›ÜŠ]ÞW[ÙˆË™[šY\Ê
J^Û]Ý‹ËWO]ÊK™›Ü›X][Û‹ËÊKÔËO]ÊK™›Ü›X][Û‹ÊËŒÊKO\ž
Ý‹Ï\žŠÊ›˜[YOOOH’\›Ûˆš[™ÈËMÍŽÍŠJÓNÞKœÜÚ][Û‹œÙ]
ž
ÐK
KÊJÝÊÜ‹žJ×ÊKKœ›Ý][Û‹œÙ]
ŒMJ“JÊÞ
KX]˜][ŒŠKTË]ŠKŒJ‘ÜŠÊÞ
K–VˆŠNÛ]OKŒŒÊË
“JÊŠK˜[š[X[OOHÚ[HÌKŒŒNŒËÊJÞ
NÞK˜Ú[™[–ÌWKœ›Ý][Û‹žQKK˜Ú[™[–Ì—Kœ›Ý][Û‹žKQ___]˜\ˆÏLKŒ‹™J‹JOOŠŠÍMŠJŽNLŠÙJÍM‹TÏVÌKK‹ŽKŒ×KTÏJ‹KJOOžÚOOO]›ÚYÛ‹œÙ]
K
‹™Ù]
J_
_
NšOŠ‹™Ù]
J_
I‰›‹œÙ]
KJ_NÙ[˜Ý[ÛˆÔÊ‹KKË‹Ê^Û]OSX]›X^
KX]˜ÙZ[
X]š\Ý
KYKË]
KÊÊ‹ÊJJNÙ›ÜŠ]ÏLØÏXNØÊÊÊXTÊ‹™ŠX]œ›Ý[™

JÊKYJJ˜ËØJKÓÊKX]œ›Ý[™


ÊË]
J˜ËØJKÓÊJK‹Ê_]˜\ˆÚ[™]ÈK”Ï[™]ÈÝÙ[˜Ý[ÛŠœÊŠ^Ù[˜Ý[ÛŠ™JJ^ÚYŠJOO[‹\Ù\‘]Kœ›ÝÜŸ‹\Ù\‘]K™›Y]Ëš[˜ÛY\Ê
JJ^ÚYŠš\Ò[œÝ[˜ÙYY\Ú
Y›ÜŠ]ÏLÛÏ˜ÛÝ[ÛÊÊÊ]™Ù]X]š^]
Ë”ÊKZY[Ý™Ù[ÛY]žK”Ëœ™[][\JJKLNÙ[ÙHš\ÓY\Ú	‰ŠZY[Ý™Ù[ÛY]žKKLWJNÙ›ÜŠ]ÈÙˆ˜Ú[™[Š[Ë\]SX]š^

KZY[
™JËK˜ÛÛ™J
K›][\JË›X]š^
J__^ZY[
™J‹™]ÈÝ
_Y[˜Ý[ÛŠœÔÊ‹KOHLJ^Û]ÏVÌNÙ›ÜŠ]Ü‹ËW[ÙˆÊŠJ^ÚYŠJ^Û]XÔÊŠKO\Ë™[[Y[ËSX]›Z[ŠËŠ“X]š\Ý
VÌKVÌ—JJNÜ‹Œ‰‰›SÊVÌL—KVÌMKOÎNN›ÚY
NØÛÛ[Y_[]Ï\‹˜]šX]\ËœÜÚ][Û‹\‹š[™^[Û˜ÛÝ[˜Ë˜ÛÝ[\Ë™[[Y[Ë™]™\žJ
‹JOO™OOJIMOÌŒJJNÙ›ÜŠ]LÙÙŠÏLÊ^Ù‰LLŒOOL	‰ŠZY[
NÙ›ÜŠ]OLÛOÎÛJÊÊ^Û][Û™Ù]
ŠÛJN™ŠÛNÔÚœÙ]
Ë™Ù]
ŠKË™Ù]JŠKË™Ù]ŠŠJKÚ˜\SX]š^
ÊKÖÛJŒ×OTÚžÖÛJŒÊÌWOTÚžKÖÛJŒÊÌ—OTÚžŸ[]OSX]›Z[ŠÖÌWKÖÍKÖÍ×JKSX]›X^
ÖÌWKÖÍKÖÍ×JNÚYŠ]OŒJXÛÛ[YNÛ]ÏYJ
ÖÌJÛÖÌ×JÛÖÍ—JKÌË
ÖÌ—JÛÖÍWJÛÖÎJKÌÊNÚYŠI‰O™ÊÚTÖÌ—JY›ÜŠ]OLÛOÎÛJÊÊ^Û][JŒËJJÌJILÊŒÎÛÔÊÖØ—KÖØŠÌ—KÖÞKÖÞ
Ì—KYÊ_Y›ÜŠ]OLÛOÎÛJÊÊ^Û]YÊÚTÖÛWNÚYŠ_œ
XÛÛ[YNÛ][[Ù›ÜŠ]OLÞOÎÞJÊÊ^Û]^JŒËÏJJÌJILÊŒËO[ÖÝŠÌWKX‹Ï[ÖÝÊÌWKXŽÚYŠJ”ÏŒOOOTÊXÛÛ[YNÛ]SKÊKTÊKO[ÖÝ—JÊÖÝ×K[ÖÝ—JJ”Ï[ÖÝŠÌ—JÊÖÝÊÌ—K[ÖÝŠÌ—JJ”ÚYŠ
^ÛÔÊÌKÌWKKËOKOÜYÎ›ÚY
NØœ™XZß^VÐK×_____Y[˜Ý[ÛˆSÊ‹KKÊ^Ù›ÜŠ]SX]™›ÛÜŠ
KZJKÓÊNÜSX]˜ÙZ[

JÚJKÓÊNÜŠÊÊY›ÜŠ]ÏSX]™›ÛÜŠ
ZJKÓÊNÜÏSX]˜ÙZ[


ÚJKÓÊNÜÊÊÊSX]š\Ý
Š“ËYKÊ“Ë]
OZI‰˜TÊ‹™Š‹ÊKMKÊ_]˜\ˆ[™]ÈÙXZÓX\Ù[˜Ý[ÛˆÔÊŠ^ÚYŠ‹š\ÊŠJ\™]\›ˆ‹™Ù]
ŠNÛ]O[‹˜]šX]\ËœÜÚ][Û‹[‹š[™^Û‹š[™^˜ÛÝ[™K˜ÛÝ[OXOO›‹š[™^Û‹š[™^™Ù]
JN˜KÏV×NÙ›ÜŠ]OLØOØJÏLÊ^Û]ÏLYNKKLYNKLÙ›ÜŠ]LÙÎÙ
ÊÊ^Û]ZJJÙ
KOYK™Ù]JŠNØÏSX]›Z[ŠËJKSX]›X^
JKSX]›X^
X]š\Ý
K™Ù]
ŠKK™Ù]ŠŠJJ_XÏ‰‰›ŒI‰›Ëœ\Ú

_[‹˜ÛÛ\]P›Ý[™[™Ð›Þ

NÛ][‹˜›Ý[™[™Ð›Þ›X^žONÛËœÛÜ

KÊOO˜KXÊNÛ]ÏH[Ë›[™Ý\Ì“X]›Z[Š‹‹X]›X^
‹ÖÓX]™›ÛÜŠË›[™Ý
‹ŒÍJWJJNÜ™]\›ˆ‹œÙ]
‹ÊKßY[˜Ý[ÛˆŠŠ^Û]OXÔÊ‹™Ù[ÛY]žJKV×KO[‹š[œÝ[˜ÙSX]š^˜\œ˜^NÚYŠYJ\™]\›ˆÙ›ÜŠ]ÏLÛÏ‹˜ÛÝ[ÛÊÊÊ^Û][ÊŒMŽÝœ\Ú
ÚVÜŠÌL—KVÜŠÌMKX]›Z[ŠËJ“X]š\Ý
VÜ—KVÜŠÌ—JJWJ_\™]\›ˆY[˜Ý[ÛˆÊ‹J^Û]OJŠOOŠ‹\Ù\‘]KœÛÛY
‹\Ù\‘]KœÛÛY[™]ÈX\‹\Ù\‘]Kœ™XY[™Ï\ÔÊ‹
K
OO™JK
K‹\Ù\‘]KœÛÛY
JK‹\Ù\‘]KœÛÛY
NÙ[˜Ý[ÛˆÊLKÌ
^Û]O[‹™Ù]

K\\™›Ü›X[˜ÙK››ÝÊ
NÚYŠJ^Ù›ÜŠ]ÈÙˆK›™X\ŠY›ÜŠJÊNÙË\Ù\‘]Kœ™XY[™ÎÊZYŠË\Ù\‘]Kœ™XY[™Ë›™^

K™Û™I‰ŠË\Ù\‘]Kœ™XY[™Ï[[
K\™›Ü›X[˜ÙK››ÝÊ
K\™Š\™]\›Ÿ_[]NÏYOžÚYŠY\Ù\‘]K™Y\Ê^Û]Y\Ù\‘]K™Y\Ï[™]ÈX\Ù›ÜŠ]HÙˆŠ
J^Û]Q™ŠX]™›ÛÜŠVÌKÜŠKX]™›ÛÜŠVÌWKÜŠJNÙ‹š\Ê
OÙ‹™Ù]

Kœ\Ú
JN™‹œÙ]
ÝWJ__\™]\›ˆ\Ù\‘]K™Y\ßNÙ[˜Ý[ÛˆJ‹KLKÏMËOHL
^Û][‹™Ù]

NÚYŠXŠ\™]\›ˆLNÛ]SX]˜ÙZ[
ÓÊKOSX]œ›Ý[™
‹ÓÊKSX]œ›Ý[™
KÓÊNÙ›ÜŠ]ÈÙˆ‹›™X\Š^Û]ZJÊNÙ›ÜŠ]OK^ÐO^ÐJÊÊY›ÜŠ]ÏK^×Ï^×ÊÊÊZYŠ™Ù]
™ŠJÐKŠ×ÊJI™É‰Š_J™Ù]
™ŠJÐKŠ×ÊJIŽ
JJ^Û]OSX]˜XœÊ
JÐJJ“ËYŠKÏSX]˜XœÊ
Š×ÊJ“Ë]JNÚYŠX]š\Ý
KÊO
ËŒÍ_X]š\Ý
X]›X^
KSËÌŠKX]›X^
ËSËÌŠJOX]›Z[ŠŒÊJ\™]\›ˆL_[]ÏSX]™›ÛÜŠ‹ÜŠKOSX]™›ÛÜŠKÜŠNÚYŠJY›ÜŠ]ÈÙˆ‹™Ü›Ý™\Ê^Û]\ÊÊNÚYŠœÚ^™JY›ÜŠ]OKLNÐOŽÐJÊÊY›ÜŠ]ÏKLN×ÏŽ×ÊÊÊ^Û]OT™Ù]
™ŠÊÐKJ×ÊJNÚYŠJ^Ù›ÜŠ]ÚË×[ÙˆJZYŠ
ËYŠJŠŒŠÊ]JJŠŒ
ÊÜ
JŠŒŠ\™]\›ˆL__\™]\›ˆL_[]ÏJŠOOŠ‹\Ù\‘]KÜß
‹\Ù\‘]KÜÏ[™]ÈX\‹\Ù\‘]KÜ[™Ï\ÔÊ‹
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
ÓÊKOSX]œ›Ý[™
‹ÓÊKSX]œ›Ý[™
KÓÊKLÙ›ÜŠ]HÙˆ‹™Ù]

K›™X\Š^Û]XÊJNÙ›ÜŠ]ÏKYÎÝÏYÎÝÊÊÊY›ÜŠ]OKYÎÓOYÎÓJÊÊ^SX]›X^
‹™Ù]
™ŠJÝËŠÓJJ_
_\™]\›ˆN_\™]\›žÚ]˜KÛÜšÎ›ËÜšYX\Ý\™N›_]˜\žÜÚ[Ž“ËÛÜÎ‘K\Ý™ÓËN™”ßOSX]Ù[˜Ý[ÛˆTÊ‹K
^Ù[˜Ý[ÛˆJ
^Û]O[™]ÈK^ÈˆÌMÌŒŒÎŽˆˆÍÍNNH‹ÏHˆÙLY™™ˆŽÞKœ\
œ›Ý[™‹‹KŒL‹KÊKKœ\
œ›Ý[™‹ËKKMKŽL‹Ë‹ÊKKœ\
˜˜[‹‹KŒMË‹ŽNKKŒŽKŽŠKKœ\
˜˜[‹‹L‹ËNKKŽJKKšJÌŽKMWKÌÌÎŒKŽËLKŒMKÌÌKLKŒŽKŠNÙ›ÜŠ]HÙ–ËLKWJ^KšJÌL×KÓJŒKÍMŒ×KÌMŒMKŠKKšJÓJ‹ŽKŒWKÓJŒ‹KKK×KÓJ‹ŽKKËK×KŠKKœ\
˜˜[‹ÝÎˆˆÌMŒÌÍˆ‹J‹ŽËŒM‹KÍËŒLKËŒÎ‹ŒKËLÎ‹ŒLÊNÜ™]\›ˆK™š[š\Ú

_[]ÏVÚJLJKJLJKJL
WNÛÖÌ—KœØØ[KœÙ]ØØ[\ŠKŽMŠNÛ][™]ÈNÜ‹œ\
˜˜[‹ˆÍYY‹Œ‹ŒÍ‹ŽM
NÙ›ÜŠ]Ù–ËLKWJ\‹šJÌWKÞ
ŒKŒKŒÌ‹K×KÌKKˆØ™™™˜HŠK‹šJÌKMWKÌ
‹ËLKWKÌLKŒNWKˆÙ™˜MŠNÛ]Ï\‹™š[š\Ú

KOP\œ˜^K™œ›ÛJÛ[™ÝŽK

OOœË˜ÛÛ™J
JKÏ[™]ÈNØËœ\
˜˜[‹ˆÙ™MŒÌH‹‹ŽKKNJNÙ›ÜŠ]Ù–ËLKWJ^Ù›ÜŠ]OKLNÞOLNÞJÊÊXË˜˜\ŠˆØÙÍŒXÈ‹Þ
‹‹ŒÍJ‹ŒKÞ
ŒKŒŒ‹J‹L×KŒM
NØËœ\
˜˜[‹ˆÙ™ÍÌH‹
‹ŽKŒKŒÌ‹ŒÌKŒÍJKËœ\
˜˜[‹ˆÌ™ŒYLŽ‹
‹ŒKÍŒÌKŒLKŒMKŒLJ_[]XË™š[š\Ú

NÙ[˜Ý[Ûˆ

^Û]O[™]È™KVÈˆÙ™ŽNLÌ‹ˆÍ™YÈ‹ˆÌÍŒLØÈ—VÞNÙ›ÜŠ]ÈÙ–ËLKWJ^Û]O[™]ÈKÏVË‹ŽNK×VÞNÓKšJÌŒÍKÝÊ”ËKÝÊ”Ê‹ËKŒŒ—KŠKKšJÌŒÍ—KÝÊ”Ê‹ÌKKŒŒ—KÌKŒ—KŠKKšJÌŒÍKÝÊ”ËKÝÊ”Ê‹ŽL‹Ž×KOOLOÈˆÙY™Y™HŽˆˆÌÍÌŒÍˆŠKKœ\
˜˜[‹ˆÌÌLÍH‹ŒŒKOOLOËŽN‹
KK˜Y
K™š[š\Ú

J_\™]\›ˆ_[]VÚ

K
JK
ŠWKVË‹‹›Ë‹‹˜K‹‹™NÙ›ÜŠ]ÙˆŠ[‹˜Y

Kš\ÚX›OHLNÛ]KËKŽÜ™]\›ŠK‹ËKË
OOžÙ›ÜŠ]ˆÙˆŠT‹š\ÚX›OHLNÚYŠOË\OOOHœšYÙHŠ\™]\›ŽÛ]OYÓÊ‹]KË\
NÚYŠ
HOOYßOOO]›ÚYOŠOÍŒMŽ
JI‰Š^O]‹]ËÏ^KOTÊK^J^ÚYŠŒŒ
\™]\›ŽÛ]MÊ“X]›X^
KJXŠJŒ‹

_
KNMŠKÍŒ
KQJJŽKM
Ü
KM
O‹ŒÌŽÙ›ÜŠ]ÓW[ÙˆK™[šY\Ê
J^Û]J
ÝJ‹ŒÊÜ
‹ŒJÌL
INŒËS
‹ŒLÎÚYŠŒKŒŽ
XÛÛ[YNÛ]LŒÊÎJ“ŠÓ
‹ŽNJÍŠ“Ê
Œ‹ŒÊKÏNKŠ“ŠŠKŒŽSŠKKŒÍËTŽÕKš\ÚX›OQÏ‹KKœÜÚ][Û‹œÙ]
JÒ
‘JJKQŠ“ÊJKË
Ò
“ÊJJÑŠ‘JJJKKœ›Ý][Û‹œÙ]
SX]˜][ŒŠKŠŠKŒŽLŠ“ŠKJK”ËÌ‹[K–VˆŠ_Y›ÜŠ]LÓÎÓ
ÊÊ^ÚYŠOOLÈPŽ“‰‰ŠXÛÛ[YNÛ]O[ÖÓK^
ŠOOLËŒKŒÍ
JÓ
‹KLÍ
ÌJ“ÊŠ‹LJJÓ
KLN
‘JŠ‹LJKS
ËÏSÊŠJŠOOLÌ‹ÎŒË
KTŽÑÏKŽM_
KœÜÚ][Û‹œÙ]
JÒ
‘JJKQŠ“ÊJKË
Ò
“ÊJJÑŠ‘JJJKKœ›Ý][Û‹œÙ]
KMJ‘JŠK”ËÌ‹[JÓX]˜][ŒŠN
“ÊŠ‹LJKJ‘JŠ‹LJJK–VˆŠKKš\ÚX›OHL
_\™]\›Ÿ[]Ï]K^KžO\^KžNÚYŠÛØ\Ý\Ý[˜ÙJKËJOÍŠ^Û]WÊÍJ‘J
‹ŽJKQJÍJ“Ê
‹ŒÊNØÛØ\Ý\Ý[˜ÙJK‹ŠOŒ‰‰ˆ\]X^JK‹ŠI‰ˆ^K˜ÛÛ	‰Šš\ÚX›OHLœÜÚ][Û‹œÙ]
Kž
Ô‹
K‹ŠKKžJÐŠJNÜ™]\›ŸZYŠK˜ÛÛ
\™]\›ŽÛ]SO‹ÏÌŽžKÙ]ÌNŒÏ^
ŠOOLÌKŒŽ‹ÌJKYÕKWÊÌL
“ÊÊKOQJÍÊ‘JÊ‹ÌJNÑœÜÚ][Û‹œÙ]
Kž
Þ‹
K‹JJÊOOLÌLNŒ‹JJÓÊÊŒŠKKžJÒJKš\ÚX›OHLœ›Ý][Û‹žOSX]˜][ŒŠL
‘JÊKMŽMÊ“ÊÊ‹ÌJJK˜Ú[™[–ÌKœ›Ý][Û‹žKŽÊ“Ê
ŠOOLOÌÍŽŒLÊJK˜Ú[™[–ÌWKœ›Ý][Û‹žKQ˜Ú[™[–ÌKœ›Ý][Û‹žŸ_Y[˜Ý[ÛˆÊ‹KKË‹ËJ^Û]Þ˜ËŽ›O]]šÚ[™OOH˜Ø\][‹VÈ™›Ü™\Ý‹œ[™H‹œÛ›ÝÈ‹˜Üž\Ý[—Kš[˜ÛY\ÊK\JKVÈš[ˆ‹™YÈ—Kš[˜ÛY\ÊK˜Ý[\™JKOVÈ˜ÚÛH‹œÝÛ™H‹œÝØZ[H‹œ›ÛXH‹Ú[™‹œ\È—Kš[˜ÛY\ÊK˜Ý[\™JKÜËK‹OTJJKOHˆÙ™˜™‹HˆÍÍÍÍ‹ÏHˆÌÎMMÈ‹OJŠOOšJÊÑ
ÞŠKÏJ‹K‹‹JOO›‹œ\
˜›Þ‹ÊÞ‹K
Ô‹‹JKJ‹JOO›‹˜›ØÚÜËœ\Ú
ØÊÑ
Þ‹WJKOJ‹K‹‹
OO›‹œ\
˜Þ[[™\ˆ‹ÊÞ‹K
Ô‹‹ŠNÙ[˜Ý[ÛˆÊ‹J^ÐJ‹ŠÍKKŒŽLŠK‹šJØÊÑŠÌLK
ÒWKØÊÑ
ÌLKŠÎK
ÒJÌ—KØÊÑŠÍK
ÒWKˆÙMÍLŽŠ_ZYŠšÚ[™OOHœÜŠ^ÜÊ‹KËKËŠK‰‰˜J‹ËKJNÛ]]œÚÜ™K[]œÚYÛŽÔÊ‹KŽK
ÌŠž‹MKL
NÙ›ÜŠ]OKLÒOÍŽÒJÏLŠ^Û]Q
ÞŠ’NÚYŠ‰‰”ÊIMÈˆØ˜NMÈŽˆˆØÙŽLÍNH‹‹ŒÎKŠÌJž‹MŒL‹KŽLŠKILLOOL
Y›ÜŠ]ˆÙ–ËLKWJPJ‹‹Ž
‹‹ÌË
K‰‰JˆÙÙÎLˆ‹‹Ž
‹Ë‹ŽKÌŠ_Y›ÜŠ]HÙ–ËLKWJ^Û]RJŒ^ŠŽ‹SJ‹ŠNÐœŠ‹KÊÔ‹
Ð‹RJ“X]”KÌ‹KŒ‹LKœÚYŠK
‹‹LŠNÙ›ÜŠ]OLÕOÕJÊÊ^Û]RJŠLŠÍJŠILŠJKJLJÍJ“X]™›ÛÜŠKÌŠJJžŽÔÊˆØÙNˆ‹‹J‹
JÌKŽ
KÊ‹‹J‹
JÌ‹Œ‹KŒŠ_WÊJ‹
ÞŠÌŠ_\™]\›ŸZYŠšÚ[™OOH™˜\›HŠ^Û]SJMJNÚYŠœŠ‹KËMKKŒÍ‹‹LKœÚYŠK
MKMÊKK˜[Y[Š^Ù›ÜŠ]ˆÙ–ËLÎKÎWJY›ÜŠ]HÙ–ËNK—JPœŠ‹KÊÞ‹J‹JK
ÒKSX]œÚYÛŠŠJ“X]”KÌ‹ŽL‹‹LKœÚYŠK
‹KLJNÜ™]\›ŸY›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]OLÒONÒJÊÊ^Û]^ŠŠMÊÒJŒLÊNÔÊÈˆÎLÍNLÌÈŽˆˆØYMÌÌÙˆ‹‹J‹ŒÊJËŒŒËLKŒËMŠNÙ›ÜŠ]LÐÎÐŠÊÊ^Û]PŠŒMLŒOSJ‹
NÚYŠJ‹‹JÌËŽK
K‹œ\
È˜ÛÛ™HŽˆ˜˜[‹ÈˆÌŒÍXHŽ™K™žOÈˆÍÌNMÌØHŽˆˆÍYŽXÌÌH‹ÊÔ‹JÎ
ÓKÌMÎKJK‰‰ˆY
Y›ÜŠ]KLNÓLNÓŠÊÊ[‹œ\
˜˜[‹ˆÙ™ÍLÌH‹ÊÔŠÓŠŒ‹JÍË
Ó
ÍŽŽŽ
__Y›ÜŠ]HÙ–ÌK×JTÊ‹ŠJÍJJÒKÍKŽKÊNÙ›ÜŠ]OLÒOMŽÒJÊÊTÊ‹ŠŠL
ÒJŒLJKJÍJJÌKŽKÍKKJ_\™]\›Ÿ[]OSJ
NÙ[˜Ý[ÛˆÊ‹KŠ^Û]SJŠNÚYŠJŠÒKÌ‹L‹‹‹JÍJK
‹ŠËÊKJËŠÒK‹ŠŒKŒKÊK‹œ\
OÈœ›Ý[™Ž™Èœ›ÛÙˆŽˆ˜ÛÛ™H‹KÊÑŠÒJÊOÌŽ”ŠK
Þ‹ŠŒKŒŽKŠŠOÌKŒŒŽŒ‹ŒÊKŠŒKŒŽJKŠY›ÜŠ]LÓÓ
ÊÊ^Û]OS
“X]”KÍÛ‹œ\
˜›Þ‹ËÊÑ
ÓX]œÚ[ŠJJ”‹ŠÒKMË
ÞŠÓX]˜ÛÜÊJJ”‹KË‹ÍKJ_WÊŠÒJÔŠŠOÌKŒNŒKŽ
KŠ_[]ZËLL‹LÌÏZÌ‹NŒKŽŽÚYŠœŠ‹KËJ
K
ÕË‹L
K
ÊŒLJK
^Ù›ÜŠ]Ù–ËLKWJZÊ
Ë‹LJNÙ›ÜŠ]Ù–ËLKWJ^Ù›ÜŠ]ˆÙ–ËLLJ^Û]OQ
ŽNÜÊ‹KÊÒK
Þ‹KËŠK‰‰˜J‹ÊÒK
Þ‹KJ_TÊ
ŒNËJÌL‹KÍÍ
KÊ
ŒLJÌL‹NËMÍK
KÊ
ŽMJÌL‹LNËNK
NÙ›ÜŠ]KLNÞLNÞŠÏN
ZYŠ

ŒNË‹ŠK
‹LNËŠKX]˜XœÊŠOŒLÉ‰”
‹NËŠKÊË
ŒNËJÌ‹‹KK
KŒ
Y›ÜŠ]HÙ–ËLNËN×JTÊË‹JÌ‹KKJNÙ›ÜŠ]ˆÙ–ËLNËN×JZÊ
ŒNË‹‹LÊNÚÊ
ŒŒ‹NËÎKLŠ_ZYŠŠY›ÜŠ]Ù–ËLKWJ^Ù›ÜŠ]ˆÙ–ÍŒKŒ×JTÊË
ŒLKJÞ‹NLKŒKMLËOOLŒOËŒKŒÌKŽM
KÊË
ŒNLKŒKJÞ‹ŽMOOLŒOËŒKŒÌKÍŒŠNÙ›ÜŠ]LÞÞŠÊÊ^Û]OQ
Š
ÞŠŒÍŠNÔÊËKJÌLNLKË‹ËJKÊKKJÌŒ‹NLK‹KŒÎLŠKÊ‹KJÌM‹NL‹ŽMK‹Í‹KŠK‹šJØÊÒKLKŒÎJÌLKK
ÌNLËŒ—KØÊÒKJÎ
ÌNLËŒ—KØÊÒJÌKŒÎJÌLKK
ÌNLËŒ—KŠNÙ›ÜŠ]ˆÙ–ËLKWJ[‹šJØÊÒKJÌN
ÌNLËKØÊÒJÔ‹JÌMK
ÌNLËKØÊÒKJÌL‹
ÌNLËKŒÞNž
__TÊ‹JÌNËÌËML
KÊKJÌKNL‹‹ËJ_Y[ÙH›ÜŠ]Ù–ËLKWJY›ÜŠ]LÞŽÞŠÊÊ^Û]OQ
Œ‹^ŠŒLŠÍŽÔÊˆÌÌMLÎ‹KJKŠJÌK‹‹‹ËKLŠK‹œ\
˜˜[‹ˆÍŒÎMˆ‹ÊÒKJKŠJÍ
Ô‹ËÊ__]˜\ˆ[ÏLŒ‹OMKOKLLNKZMKÚNLKÏLNLŒËÏMK“ÏL‹ŒNÙ[˜Ý[ÛˆÊ‹K
^ÚYŠË›˜[YHOOH•\Ý\Û[™Š\™]\›ˆ[Û]O[‹œÚ]\Ë™š[™
ÏOœËšÚ[™OOH˜Ø\ÝHŠNÚYŠZJ\™]\›ˆ[Û]ÏYK[‹žZKž][‹žKZKžŽÜ™]\›ˆX]˜XœÊÊOL	‰œ‹LLŽI‰œMOÞÝN›ËŽœŸN›[Y[˜Ý[ÛˆÚ
‹K
^Û]O^Ê‹K
NÚYŠZJ\™]\›ˆÛ]ÝN›ËŽœŸOZKÏSX]˜XœÊX]˜XœÊÊKRJONÚYŠÉ‰œ[I‰œQZ
\™]\›ˆ[ÎÚYŠX]˜XœÊ‹ZÊOËI‰›Ï”	‰›ÏKMJ^Û]OJËT
KÊKMKT
NÜ™]\›ˆX]™›ÛÜŠJ›ÊJ–[ËÛßZYŠX]˜XœÊ‹[JOI‰“X]˜XœÊÊOJÍJ\™]\›ˆ[ÎÚYŠÉ‰œ‘Z	‰œÚ
^Û]OJÚ\ŠKÊÚQZ
NÜ™]\›ˆX]™›ÛÜŠJ›ÊJ–[ËÛß\™]\›ˆY[˜Ý[ÛˆÊ‹KKÊ^ÚYŠË›˜[YHOOH•\Ý\Û[™Š\™]\›ˆ[Û]ZÚ
‹KÊKÏZÚ
‹K
NÜ™]\›ˆOOL	‰œÏOOLÛ[“X]˜XœÊË\ŠO˜“ß]˜\ˆTÏJ‹K
OOžÛ]OJËŠOO
Kž
ÛËKžŠÜŠNÜ™]\›žÙÎšK›ÞŠË‹ËKË
OO›‹œ\
˜›Þ‹ËKž
Ü‹J‹JJÜËKžŠØKË
KÞ[ŠË‹ËKË
OO›‹œ\
˜Þ[[™\ˆ‹ËKž
Ü‹J‹JJÜËKžŠØKËÊKÛÛ™NŠË‹ËKË
OO›‹œ\
˜ÛÛ™H‹ËKž
Ü‹J‹JJÜËKžŠØKËÊ__NÙ[˜Ý[ÛˆÔÊ‹KKÊ^Û]Ø›Þœ‹Þ[œËÛÛ™N˜_O[TÊ‹JKÏHˆØŽXYN‹HˆÍØÌYˆ‹HˆÙ‹HˆÍØLÌÍ‹HˆÍŒ™ˆ‹OHˆÙLŒH‹JK‹ËKÏLN
OOžÚYŠŠK‹‹ÊÌKK‹JÌK
KŠËKËÌ‹‹ËËJKŠKË‹ÊÌKKJÌJKÊ^Û]]Ï“KOSX]™›ÛÜŠX]›X^
ËJKÍŠNÙ›ÜŠ]ÏL×ÏN×ÊÊÊ^Û]OJ
ÊËJKÐKKJJŠÝÎ“JNÜŠËJÊÑNŒ
KÊÌKŽKŠÊÌ‘JKÌÎÊËŽ‹ŽÓJËŽŒÊ_Y›ÜŠ]ÏL×ÏN×ÊÏLŠ^Û]OJ
ÊËJKÐKKJJŠÝÎ“JNÙ›ÜŠ]ÈÙ–ËLKWJ\ŠJÊÑNšÊŠËÌŠËŒJJKÊ‹Œ‹ŠÊÚÊŠKÌŠËŒJN‘JKËŽ‹ŒËËËŒÎ‹Ž
___KÏMŒOML‹NÙ›ÜŠ]HÙ–ËLKWJ^Û]^J’NÞOÜ
‹LÍKLMŽ[ËK
NŠ
‹LÎKLMŒ[ËK
KŠË‹LŽKLŒK‹
JK
JŠŠÊËXŠKÌŠKJÌËËX‹ŠKŠ‹[ËKŒNLÍKLŒÍ‹MŽ
KŠËŠÞJKŒË[ÊÌKKLÍKK‹ËŒËMŽ
KOÜŠË‹^JKŒË[ÊÌKKLÍKK‹ËŒËMŽ
NœŠË‹^JKŒË[ÊÌKKLÎKK‹ËŒËMŒ
NÛ]ÏJÚQZ
KÛÎÙ›ÜŠ]OLÓOÎÓJÊÊ^Û]ÏJJÌJJ–[ËÛËPÚJJÌKJJÎÔZ]Ê‹_ŠILÚˆˆØØ˜ŒŽLH‹‹ËÌ‹LËÊËŒÊ_\ŠË‹[ËKKKLK‹ŠNÙ›ÜŠ]HÙ–ÛKWJ^ÜŠ‹KKMK‹MJNÙ›ÜŠ]ÈÙ–ËM‹K‹WJY›ÜŠ]Ù–ËM‹Œ‹‹Œ—J\ŠËŠÔËŒKJÔËŒK‹ËŒJKŠŠÔË[ÊËŒ‹JÔËŽKËŽ
NÚYŠŠ‹KŒËKM‹‹‹MŠKJ‹KLËLÊKÊK‹MKK‹
KÊY›ÜŠ]ÈÙ–ËMŒ‹Œ—J\ŠŠÔËÌËJÎŽKËKŒJ_ZYŠŠJŠŠÍ
KKJÌËK‹L
KŠËJŠŠÍ
KMKJÌËÌJKŠJŠŠÍ
KÌJÌËKKŒ‹L
KJJŠŠÍ
KÍ‹JÌËËLJKÊY›ÜŠ]OLÓONÓJÊÊ\ŠILÙKJŠŠÍ
KŒËSJŒKŒËJÍËËKŒ‹ËJOÊKMŠJŒKŒNŒ
KKŒËŒJ_[]JKMKT
KÛÎÙ›ÜŠ]OLÞOÎÞJÊÊ^Û]^J–[ËÛÎÝŒ	‰œŠILÚˆˆØØ˜ŒŽLH‹
ÊJËJJž‹Ì‹Ë
ËŒË‹Ê_\Š[ËKŒ‹KML
NÙ›ÜŠ]HÙ–ÛKMKŒKJÍKŒWJ\ŠË[ÊÌKMKKMËŒKKŒÊNÚYŠÊY›ÜŠ]OKMMNÞOMMNÞJÏMŠ\ŠK[ÊÌËŽKMKŒK‹ÍKKKKÊKŠK[ÊÌËŽJÍKŒK‹ÍKKKKÊNÜŠËŒJÌËŠ˜‹ËŠKŠKŒJÍ‹Œ‹Š˜‹L‹KŒK
K
LÍ‹K[KLËLË‹ŒŠK
Í‹K[KLËLË‹ŒŠNÙ›ÜŠ]HÙ–ËLKWJ\
JŒÌË[KLÌ‹‹L‹ŒŠKŠKJŒLLK[KLËKŒ‹Œ‹ÊNÜ
[KMŒKÌ‹‹ŒŠKŠËŒK[KLËŒKŠNÙ›ÜŠ]HÙ–ËLKWJY›ÜŠ]LÝÝŠÊÊ^Û]ÏK[KLLË]ŠŒLŽÜÊJŒN‹Ë‹Œ‹K
KÊJŒNLËKKNJKÉ‰œŠ‰LÙKJŒŽKËLËËŒËK
_Y›ÜŠ]OLÞONÞJÊÊ^Û]K[KLL^JŒLŽÜŠ‹ŒËŒË‹Œ‹KŒÍKKŒÊK‹˜˜\Š‹ÝžLŽKJžLŽKžŠÝŠJÌŒËžŠÝ—KÝžJžžŠÝŠJÌÌËžŠÝ—KÊK‹˜˜\Š‹ÝžJžžŠÝŠJÌÌËžŠÝ—KÝž
ÌŽKJž
ÌŽKžŠÝŠJÌŒËžŠÝ—KÊ_\Š‹‹[KML‹Œ‹ŽJNÙ›ÜŠ]HÙ–ËLKWJ\Š‹JŽKKŒ‹[KML‹K‹
NÚYŠŠK[KMM‹‹KLKŠKŠKL[KMM‹‹K‹KŠKÊ^ÜŠŒK[KLŽKËŒM‹
NÙ›ÜŠ]OKMŽÞOMŽÞJÊÊY›ÜŠ]KMNÝMNÝŠÊÊ\Š
JÝŠILÈˆØNXÎÈŽˆˆØŽXÎMH‹JŽKŒKŠŽKŽŒL‹Ž
NÙ›ÜŠ]OKLÎÞOLÎÞJÊÊY›ÜŠ]LÝŽÝŠÊÊ\Š
JÝŠILÈˆÎYÎŽˆˆØŒØMNH‹JŽ‹ŒK[KLL]ŠŽKŒL‹Ž
NÙ›ÜŠ]O[JÎÞOJÍÞJÏMŠ\ŠˆØNXÎÈ‹Œ‹KLËŒL‹KÊ_\™]\›ˆLY[˜Ý[Ûˆ”Ê‹KKÊ^Û]Ø›Þœ‹Þ[œßO[TÊ‹JKOHˆÎMXLÍH‹ÏHˆÍMŒÍÌŒˆ‹HˆØLÌÌŒØH‹HˆÙLŒHŽÙ›ÜŠ]KLLNÙLLNÙ
ÊÊ\Š	LØNˆˆÎMÍŒÙH‹
ŒËŒËŒÍKŒM‹ŒŠNÜŠËL‹LÌË‹ŠNÙ›ÜŠ]LÙLÎÙ
ÊÊ\Š	LÛˆˆÎLÌÌH‹LÍŠÙ
‹LKLÌK‹KŽKŒKŠNÜŠŒËLÌK‹KJNÙ›ÜŠ]Ù–ËLKWJZYŠÊ
KLËLÌ‹K‹ŠKÊY›ÜŠ]LÙNÙŠÊÊ\Ê‰LÈˆÙ™™M˜LŽš
KÊÙŠKLÌ‹‹ÊNÜ™]\›ˆL]˜\ˆ”Ï[OŠË›˜[YOOOH“\šÈ]X^HŸË›˜[YOOOH•\Ý\Û[™ŠI‰›‹œÚ]\Ë™š[™
OO™KšÚ[™OOH™›ÜŠKXVÖËMÌ‹LÍ‹KŒ—KËMÌ‹KMKÍÌ‹KLÍKÌM‹MWKËM‹NWKÍ‹NWKËMNKL‹KËMËKÍËLÎKÌŽKËMËLÎKÌ‹ŽKÌMËŽKËLMKLÎNWKÌMKLÎNWKÌLÎ‹NWKËMKLŽKN—KÌL‹LŽK—WKÝOJ‹KÚKË‹×JOO“X]˜XœÊ‹ZJO‹ÌŠÝ	‰“X]˜XœÊK[ÊOËÌŠÝ“ÏVÖÌ‹KË‹‹WKÌKË‹K‹×KÌË‹K‹ËWKÌK‹‹ËK—WKØVÌLËLÌMLËMÍ—K™›]X\

‹JOO–ËMŽKM‹LŒËŒË‹ŽWK›X\

JOOžÛ]Ï]“ÖÙWVÚWKYILOOL	‰ŠOOOL_OOOM
NÜ™]\›–ÝŠÖËL‹‹LKKVÚWKÌNŒLŠÊJÙJILËL
ÊJÌŠ™JIMKŒÊ›ÊË‹
JÚJIMKËJŠÚW_JJKTÏYØ‹™š[\Š
‹JOO™OOOL_OOOMOOOLLßOOOLMŠK›X\

Û‹WJOO–ÛŠÌLKKKLË×JKÔÏVÞÝN‹MÌ‹Ž‹ŽŒLKZYÚË[\›ŽˆL_KÝNÌ‹Ž‹ŽŒLZYÚŒÎK[\›ŽˆL_KÝNÌ‹Ž‹M‹ŽŒL‹ŒËZYÚŒK[\›ŽˆLWNÙ[˜Ý[ÛˆTÊ‹KOLÏHLKHLJ^Û]Ï]”ÊŠNÚYŠ\Ê\™]\›ˆLNÛ]OYK[‹ž\ËžÏ][‹žK\ËžŽÜ™]\›ˆ‹›˜[YOOOH“\šÈ]X^H‰‰˜ÏŽM‹ZI‰˜ÏN
ÚI‰“X]˜XœÊJO
ÚI‰ŠØ‹œÛÛYJO‘ÝJKËK
J_TËœÛÛYJO‘ÝJKËK
JJOÈL“X]˜XœÊJOŽL
Ú_X]˜XœÊÊOŽŠÚOÈLNˆ\‰‰‘ÝJKËKÍËLŽK‹—J_X‹œÛÛYJO‘ÝJKËK
J_ËMÌ‹Ì—KœÛÛYJO–ËM‹—KœÛÛYJO“X]š\Ý
K[ËZ
O
‹›˜[YOOOH“\šÈ]X^HÊÔË™š[™
O™OOO[	‰™OOZ
OËœŸ
JËŒÎŽŒŠJÚJJ_ËLMËM×KœÛÛYJO‘ÝJKËKÛ‹LWJJ_É‰‘ÝJKËKÌ‹ŽKWJ_]˜\ˆTÏJ‹K
OOžÛ]O]”ÊŠNÜ™]\›ˆOÞÝN™K[‹žZKžŽ[‹žKZKžŸN›[KSÏ^ÐŽ–ÈŒLLLL‹ŒLH‹ŒLH‹ŒLLLL‹ŒLH‹ŒLH‹ŒLLLL—KŽ–ÈŒLLLL‹ŒLH‹ŒLH‹ŒLLLL‹ŒLL‹ŒLL‹ŒLH—KN–ÈŒLLLLH‹ŒL‹ŒL‹ŒLLLL‹ŒL‹ŒL‹ŒLLLLH—KN–ÈŒLLL‹ŒLH‹ŒLH‹ŒLLLLH‹ŒLH‹ŒLH‹ŒLH—KÎ–ÈŒLH‹ŒLL‹ŒLL‹ŒLL‹ŒLL‹ŒLL‹ŒLH—KÎ–ÈŒLH‹ŒLH‹ŒLH‹ŒLLH‹ŒLLH‹ŒLLLH‹ŒLH—K–ÈŒLLLLH‹ŒL‹ŒL‹ŒL‹ŒL‹ŒL‹ŒL—KÎ–ÈŒLLLH‹ŒL‹ŒL‹ŒLLL‹ŒH‹ŒH‹ŒLLLL—KÎ–ÈŒLLL‹ŒLH‹ŒLH‹ŒLH‹ŒLH‹ŒLH‹ŒLLL—_NÙ[˜Ý[ÛˆÊ‹KKË‹Ê^Û]OZK]›[™Ý
ŠœËÌŽÙ›ÜŠ]ÈÙˆ
^Û]^SÖØ×NÚYŠ
Y›ÜŠ]LÚÎÚ
ÊÊY›ÜŠ]LÙNÊ^ÚYŠÚVÙHOOHŒHŠ^Ù
ÊÎØÛÛ[Y_[]Y
ÌNÙ›ÜŠÙI‰›ÚVÙ—OOOHŒHŽÊYŠÊÎÛŠKJÊ
Ù‹LJJœËÌ‹ÊÊËZ
JœË‹
‹Y
JœÊ‹ŽMËÊ‹ŽMËŒMJKYŸXJÏMŠœß_Y[˜Ý[ÛˆÊ‹KKÊ^Û]HˆØÍXÌØYH‹ÏHˆÍÍÎH‹OHˆÙLYXÌÈ‹ÏHˆÌMMY‹HˆØ˜ÎLMN‹HˆÍŽMLÍH‹]ž]ž‹OJJOOšJ
ÞŠÞJKJK‹ËKË
OO›‹œ\
˜›Þ‹
ÞK‹ŠÝËKË
KÏJK‹ËKÊOO›‹œ\
˜Þ[[™\ˆ‹
ÞK‹ŠÝËKËJKOJK‹ËKÊOO›‹œ\
œ›ÛÙˆ‹Ë
ÞKŠÝ‹ËKÊK]J
NÚYŠK›˜[YOOOH“\šÈ]X^HŠ^Û]VÈˆÙXY˜Í‹ˆÙXNMŽ‹ˆØÍNŽH‹ˆÙMØÌMH‹ˆØY˜ÌYH—KOVÈˆØLÍˆ‹ˆÍY‹ˆÎLLH‹ˆØŽNÍNH‹ˆÍÍŒH—KVÈˆÍL™È‹ˆÌÍÍŒÌÈ‹ˆÎMˆ‹ˆÍØMMˆ‹ˆÍLŽMÈ—NÙ›ÜŠ]ÝËKË[ÙˆTÊ^Û]O]JËJKÏSX]›X^
KŒ‹KSX]›Z[ŠJËTËÌ‹JÔÌŠKJÊÔËÌ‹JÔÌŠJJËJNÜ
ËËKWËÌ‹KËË
K
ˆÙXH‹ËJÌ‹ÍKKËKK
K
ˆØN‹ËJÍKÌ‹KÊËK
Ë
_Y›ÜŠ]ÝËKËKËK×[ÙˆØŠ^Û]]JËJKÏSJÔÌ‹]ÏÌN‹LKSX]›Z[ŠJËTËÌ‹KTÌŠKJÊÔËÌ‹KTÌŠKJËTËÌ‹ÊKJÊÔËÌ‹ÊJKOLJÓX]›X^
^ŠK]JËÊJÌKŽNÜ
ËËRKÌ‹KÊËŒ‹K
ËŒŠK
××KË
ÐKÌ‹KËK
NÛ]U
ÐKKŒL‹PŠÌ‹
ÚÉMJ‹MKOZÉLÏOOLKJOÔ”ÊKÌŠËNJOÔÎ”
KÌŠËNJK™JOO–Ù
ÝÊÊOÛ™NœJKŠÓJÊOË\N›™JWKÏQŠS‹‹R
KÏQŠ‹‹R
KÏQŠS‹‹
KQŠ‹‹
KQŠS‹
KQŠ‹
NÛ‹šJË‹‹V××JK‹šJË‹ËV××JK‹šJ‹Ë‹V××JK‹šJ‹‹‹V××JK‹šJËË‹××JK‹šJË‹‹××JK‹˜˜\ŠVÊÊÌŠIMWK‹‹Œ
NÛ]O]ËQ
”Ê‹ŒŽNÚYŠÉMOOL‰‰Š
ˆÎNMÍÍYH‹KKËKT
‹ŒNKŒMKËŒKKŒŠK
ˆØ˜NMMÌÈ‹K
ËŽM‹KT
‹ŒNKKŒÌ‹KŠJK[ÊXÛÛ[YNÜ
Ë‹ÊËŒK‹Œ‹ËËŒŒŠK
KËŠÌKŽËÊËŒM‹‹M‹ŒŒÌŠNÛ]]–××NÙ›ÜŠ]OLÜONÜJÊÊ^Û]U
ÌËŒJÜJKŒNÙ›ÜŠ]™HÙ–ËLKWJ^Û]YO]ÊÛ™J”Ê‹ŒŽNÜ
ËYKÊËŒLËKM‹KŽM‹ŒMÊK
KYKLKŒÊËŒ‹ŒÎŒNJNÙ›ÜŠ]™HÙ–ËLKWJ\
‹YJÙ™JŒKŒL‹ÊËŒM‹‹‹ŒLËŒŒÊNÚYŠ
ÊÜJÛ™JILÏOOL
^Ü
YKLKŒËÊËKKŽ‹JNÙ›ÜŠ]™OLÙ™OÎÙ™JÊÊ\
™OOOLOÈˆØŽYHŽˆˆÍŒMÍÍLˆ‹YJÊ™KLJJ‹L‹KËÊËËŒÎKŒÍ‹ŒÊ___ZYŠOŒI‰šÉLÏOOL
^Û]OU
ÍKKTÊ‹LÎÜ
ËËJÌKŒËÊËŒMKŽ‹‹KŒŒŠK
ËKÊËÍKŒÍK
K
KËJÌKŒËÊÌKLËŒMKŒMŠNÙ›ÜŠ]™OLÛ™OŽÛ™JÊÊ\
ÊÊ™KÍKKJJŠKŒLŠKJËŒËÊÌKKŒL‹KŒŽŒMJ_ZYŠÉMOOLJY›ÜŠ]OLÜOÜJÊÊ^Û]]ÊÊKLKJJŒK™O\ILÈˆÙNXÍXÈŽˆˆÙMXÙ˜MŽÛ‹šJÙ
ÖKËŠÌ‹MKŠÐ×KÙ
ÖKËŠÌKŽKŠÐÊÌ‹ŒWKÙ
Ö
ËËŠÌKŽKŠÐÊÌ‹ŒWK™JK‹šJÙ
ÖKËŠÌ‹MKŠÐ×KÙ
Ö
ËËŠÌKŽKŠÐÊÌ‹ŒWKÙ
Ö
ËËŠÌ‹MKŠÐ×K™J_ZYŠOŒI‰šÉMOOOLŠ^Ù›ÜŠ]OLÜOÎÜJÊÊ\
ˆØŽNˆ‹ÊÑ
ŠËË\J‹Ž
K‹LKŽJÜJ‹KÊËÍKKKKŒÍJNÛ‹˜˜\ŠÙ
ÝÊÑ
ŒËŽ‹K‹ŠÐÊÌKŒŽKÙ
ÝËQ
‹KŠÌ‹ËŠÐÊÌKŒŽKŒLŠ__ZYŠÊ^Û]JKËJOO–Ù
ÐKJKÊJÑKŠ××NÙ›ÜŠ]OLLKÏLÐONMÐJÏLËŒKÊÊÊ^Û]OSX]›Z[ŠNMJÌËŒJKÏJJÑJKÌ‹WÉMOOLÈˆÙ˜ÍXXHŽˆˆÙØØŒˆŽÙ›ÜŠ]ÏLÐÏÐÊÊÊ^Û]KM‹Ž
ÐÊ‹Ž
Œ‹ÎQ
Í‹Ž
Œ‹ÎÙ›ÜŠ]OLÒOÒJÊÊ^Û]PJÊKPJJ’KÍPJÊKPJJŠJÌJKÍKŒNJÒJ‹ŒMÍOKŒNJÊJÌJJ‹ŒMÍT
‹
KT
‹‹
KT
‹‹JKÏT
‹JNÛ‹šJ‹‹
K‹šJ‹Ë‹
_ZYŠÊ^Û]OT
KŒNJKT
‹KŒNJKT
‹KŒÌÊKT
KŒÌÊNÛ‹šJK‹‹ˆØÍXÎYˆŠK‹šJK‹ˆØÍXÎYˆŠ__Y›ÜŠ]ÈÙ–ËLKWJ^ÚYŠOŒLŒ‰‰OLßOŒMI‰OMLOŒMŽI‰OMÍJXÛÛ[YNÛ]PÊËK]JÊNÜ
ˆØ™ŒNH‹ŠËŒËKŒMKKŒKKPJËŒ
K
ˆÙLÙØ™‹ŠËŽKËKŒÍËŒ‹KPJËŒLŠ__Y›ÜŠ]HÙ–ÌLMËMMNJY›ÜŠ]ÈÙ–ËLKWJ^Û]OWÊŒLËÏWÊŒÍËSX]›X^
JKJKJËJJJÍNÙ›ÜŠ]ÈÙ–ÑK×J^Û]]JËJNÛ‹˜˜\ŠÙ
ÐËŠÐWKÙ
ÐËŠÐWKŒMŠ_[‹˜˜\ŠˆÍLÍH‹Ù
ÑKŠÐWKÙ
ÚËKŒKŠÐWKŒÊNÙ›ÜŠ]ÏLNÐÏNÐÊÊÊ^Û]PËÍ‹QJÊËQJJ‘OPJËŒMŠŠÉLÌN‹LJKUKŒJ‘Ü
ÉLÈˆÙM˜ØÈŽˆˆØMXŽXH‹‹‹KŽKKKŽ
ÐÉLÊ‹KKŽŒLJ____Y›ÜŠ]ÞÞK‹ËWW[ÙˆX‹™[šY\Ê
J^ÚYŠN
Xœ™XZÎÛ]Ï]JKŠK^ÌMŽŽNÚYŠ
ËKÊËK‹ÊÌK‹KJÌKŠK
‹KÊÔÌ‹‹ËJK
KKÊÔKŒK‹ÊÌKŒKKŒKJÌKŒJKÊ^Û]O]Ï“KÏSX]˜ÙZ[
X]›X^
ËJKÍÊNÙ›ÜŠ]OLÑOÎÑJÊÊ\
‹JÊOÊ
JËJK×ËKJJÎŒ
KÊÔ
ÌKËŠÊOÌŠ
JËJK×ËKJJ“JKOÌËÎÊÌKËOÓJÌNŒËÊ__Y›ÜŠ]Ù–ËMÌ‹Ì—JY›ÜŠ]HÙ–ËM‹—J^Û]]JJKÏYK›˜[YOOOH“\šÈ]X^H‰‰ÔË™š[™
OO’KOOO^	‰’KOO^JNÚYŠ]Ê^Ü
ËŠÌKKMK‹MJKÊ‹ŠÌL‹K
KÊKŠÌKKKKŒŠNÙ›ÜŠ]OLÒOÒJÊÊ^Û]RJ“X]”KÍÙÊ‹
ÓX]œÚ[ŠŠJËŒ‹ŠÌ‹JÓX]˜ÛÜÊŠJËŒ‹K‹‹J_Y›ÜŠ]HÙ–ËLKWJ\
Ë
ÒJŒËŠÌMKJÍËKKKŒÍŠNØÛÛ[Y_[]O]Ëœ‹Ï]ËšZYÚ]ŠÔÎÙÊËŠÌKKJËŒŽÊKÊ‹ŠÔËÌ‹KKÊKÊKŠÔÊ‹NKJËŒ‹KŒJKÊËMKKJÌKK
KÊ‹L‹ŒËKJÌ‹ŒKŒÊKÊKKJÌ‹KKŒÊNÙ›ÜŠ]OLÒOLŽÒJÊÊ^Û]RJ“X]”KÍ‹^
ÓX]˜ÛÜÊŠJŠJÌKŒ
K^JÓX]œÚ[ŠŠJŠJÌKŒ
NÙÊ‹‹MKŒKKŒŒ‹ËŠK
‹‹
ÌKK‹Œ‹MK‹Œ
_Y›ÜŠ]HÙ–ÝŠÔÊ‹ŒÍKŠÔÊ‹ŽJY›ÜŠ]ˆÙ–ËLKWJ\
Ë
ÔŠ“J‹ŒŽKKJÓJ‹ŽMKKŒMŽŒÍJK
K
ÔŠ“J‹ŒŽKKL‹KJÓJ‹ŽNKKM‹ŒÌKJNÛ]OTLLŽKÏ^JÓJËŽMNÛ‹˜˜\ŠÙ
ÞL‹ËJÍŠ××KÙ
Þ
Ì‹ËJÍŠ××KŒMJK
ˆÌ˜ÍM˜ˆ‹KË‹ËŽŒNJNÙ›ÜŠ]HÙ–ËLKWJY›ÜŠ]ˆÙ–ÌWJ^Û]]ŠÔËNKŽM‹TŠŒKŒÍNÛ‹˜˜\ŠˆÙLØÎMH‹Ù
Þ
ÒJ‹ŽMKŠËŒÌËŠ×ÊËŒMWKÙ
Þ‹KŒËŠ×ÊËŒMWKŒŠ_[]O]Ë›[\›Ô
ÌMN”
ÎKÏ]Ë›[\›ÌMNŽNÚYŠË›[\›Š^ÙÊË
ÌËŽKJ‹N‹ÊKÊˆÙMXMÍMˆ‹
ÍKKJ‹NMKËŽJNÙ›ÜŠ]OLÒOLŽÒJÊÊ^Û]RJ“X]”KÍŽÙÊ
ÓX]˜ÛÜÊŠJ“J‹Œ‹
ÍKJÓX]œÚ[ŠŠJ“J‹Œ‹Œ‹KMJ_YÊË
ÍËŽKJ‹ŽKŽ
K‹œ\
˜ÛÛ™H‹Ë
Þ
ÎK‹ŠÞKJ‹ŽËŽJ‹Ž
_YÊKZËÌ‹KŒËÊNÛ]VÙ
ÞKŠÞWKÏVÙ
Þ
ÌLKKKŒÎŠÞJËWKVÙ
Þ
ÎKKMKŒ‹ŠÞJËL—KVÙ
ÞKMKKŠÞWNÙ›ÜŠ]HÙ–ÖÕËKÕ—KÑËKÞ‹WJ[‹šJ‹‹’KË›[\›ÈˆÙM™XXHŽˆˆÌ™MLŽŠNÛ‹˜˜\ŠË›[\›ØÎˆˆÙNÙŽMÈ‹Ù
Þ
ËŒËKL‹ŽŠÞJËŒMWKÙ
Þ
ÎKŽKKL‹MKŠÞJËWKŒ
_Y›ÜŠ]Ù–ËLMËM×J^Û]O]JŠNÜ
ËJÌK‹‹LJK
‹JÌLK‹Œ‹LJK
KJÌŒK‹K‹LŠKJJÌ‹‹LKLÊ_\
ËX]›X^
JLMËŠKJMËŠJJÌMË‹ŽKJK
ŠÌŒŽËËKŒKJKÉ‰™K›˜[YOOOH“\šÈ]X^H‰‰žÊˆÙŽXÈ‹”‘PRÕÐUTˆ‹ŠÌMËŽ‹ŠNÙ›ÜŠ]Ù–ËLKWJ^Û]O]J
ŒKŽ
NÙÊ
ŒKJÌMÌŒÍKŽ
NÛ]JËJOO–Ù
Þ
ŒJÝËJÌŠÓKŠÍÌ
ËŒJ“X]œÚ[ŠÊWNÛ‹šJŠ
KŠLK
KŠLKMÊKJK‹šJŠ
KŠLKMÊKŠMÊKJNÙ›ÜŠ]ÏLÝÏÝÊÊÊY›ÜŠ]OLÓOŽÓJÊÊ[‹˜˜\ŠËŠKŠÝÊŒ‹LËSJŒKŒŠÊÉLËMNŒ
JKŠËŠÝÊŒ‹LËSJŒKŒŠÊÉLÌ‹MJJKŒMŠNÜ

ŒJÍKJÌKÌKŽK‹ŽKŒŠ_Y›ÜŠ]Ù–ËLKWJ^Û]O^
ŠÍÎÊKKLÎKÏ]JKŠNÜ
ËKÊÌK‹Í‹Ì
K
‹KÊÎK‹Ì‹NŽ
K
KKÊÌMËK‹ÌËKŒKŽJKJKÊÌŒË‹ÍKLKÌJNÙ›ÜŠ]HÙ–ËLKWJ\
ËJÓJŽKÊÌLŠÌMŒKËŒ‹‹ŒÊK
KJÓJŽKÊÍ‹‹ŠÌMŒËËŠNÚYŠ
KÊÍŒKŠÌMŒ‹‹MJK
KÊÎ‹ŠÌMKËŽ
K
Y›ÜŠ]OLÓOÓJÊÊ^Û]Ï^KLLJÓJËKLNÜ
ËJË
JËKKŒ‹Ê__Y›ÜŠ]ÞK‹×[ÙˆX‹œÛXÙJL
J^Û]O]JJNÜ
ËJËKK‹KÊK
KJÍËKK‹ËÊNÛ]Ï]ËSX]˜ÙZ[
X]›X^
‹ÊKÌ‹ŒŠNÙ›ÜŠ]OLÐOÐJÊÊYÊˆÌÍÍLH‹
ÊÏÊ
JËJKÔKJJŽŒ
KJÍJÊÏÌŠ
JËJKÔKJJÊKŒMËÊ_\
KËJËLŽJJÍËKLŽK‹ËŠNÙ›ÜŠ]Ù–ËLKWJ\

ËJ
ËMŠJËŽKM‹KKË‹ŒÊNÚYŠÊ^Ù›ÜŠ]KLNÞLNÞ
ÊÊY›ÜŠ]OLÍNÞOLLÞJÏMJ^Û]^
NÜ

JÞ
ILÈˆØX˜NNNŽˆˆØÎXÍYˆ‹‹J‹JJËŒÍKKŽKŒMKŽ
_Y›ÜŠ]ÞW[Ù–ÖËNL×KËMÎK×KËMK×KËMKL—KËMM‹L—KËML—KËLÌKL—KËLÌK—WJ\
ˆØŽNLLˆ‹JJJËŒKK‹Œ‹ŒL‹‹ŒŠNÜ
ËNËJNËMJJÌËŒËMKL‹ËŒKJKÊˆÙŽXÈ‹”ÕÔ‘TÈ‹NËJNËMJJÌËŒËMKŒÌ‹ŒJNÙ›ÜŠ]KLÎÞLÎÞ
ÊÊY›ÜŠ]HÙ–ÍŒKÎJ\
K
ŒLJ
ŒLJJËŒKK‹ŒŒÍJNÙ›ÜŠ]Ù–ËML‹L—JY›ÜŠ]HÙ–ÌŒJ^Û]]JJNÙÊŠÌ‹‹KŒ‹KŒŠK
ËŠÍKŒKKKKŒ‹K
K
ˆÙ™™LØNH‹ŠÍKŒKKKŒKŽKKÊ_Y›ÜŠ]LÞÎÞ
ÊÊ^Û]OKMÊÞ
‹KLL‹Ï]JKŠNÙÊKÊÌK‹K‹‹Ž
KÊËKÊË‹‹K‹ŒLÊKÊËKÊÌ‹Œ‹‹K‹ŒLÊ__\™]\›ˆL]˜\ˆOVÖÌLKKÌKLM×KÌŒÌKMMËM—KÌŒK—KÌMLÍKLKÎLËÍLŒ—KÍMËŒKLÍKÌËMËMWKËM‹MËMWWK›OVÖÌLŒM×KÍNKLŒM×KÌLNLŒKÌN‹LŒÍ—KÌLWWKÓÏMËÏVÖËLLLËMÍKÌ‹ÍËŒ‹—KÌLLMÍKŽÍKŒÎKKËLMŒKLLM‹ÎKKNËWKÌMLLLŽËL‹NMK×WKVÞÚYˆœÝÜ™\È‹N‹ML‹Ž‹LLÌKÎŒŽŒŒMKX™[ˆH\œÙ[˜[‹˜[šÎŒ_KÚYˆ˜ÛÛ[X[™‹NLKŽ‹LLÌÎŒŽKŒ‹ŒŒX™[ˆHÚYÛ˜[Ù™šXÙH‹˜[šÎŒßWK˜VÞÚYˆœÙXH‹NŒŽL‹ÎŒMX™[ˆHÙXHØ]HŸKÚYˆœ›ØY‹NŒŽ‹LMÍ‹ÎŒL‹X™[ˆH[™Ø]HŸWKÔÏ]˜‹™›]X\

ÝŽ›‹Î™_JOO–ËLKWK›X\
O–Ý
ŠÎJÙKÌŠK‹ÎYKKLWJJKÏVÖËLLLKŽKŒ×KÌLLKŽKŒ×WK”ÏVÞÚYˆ˜Ü›ÝÛšÛ‹N‹MMËŽŒKXY[™Î‹ŒÚ^™NŒ‹KÚYˆ˜›YXØ[‹NŒËŽŒ‹XY[™Î‹KŒËÚ^™NŒ‹ŒßKÚYˆ˜Ü›ÝÛšÛ‹NÍŽŒÌÍKXY[™Î‹ŒKÚ^™NŒŸWKSÏ^Û˜[YNˆ‘Ü™^YÛ\ÜÈ›ØYÈ‹\Û[™ˆ›ÜÝ[ˆ‹]•K\›ØXÚ”›KØ]\Î˜‹ÛÜœÎž‹›X\

ÚY›‹N™KŽšKX™[›Ë˜[šÎœŸJOOŠÚY›‹N™KŽ
ÚKÌŠÌKŒËX™[›Ë˜[šÎœŸJJKÜÝÎ–ÞÚYˆœÙXK[Y‹]–ÖËLŒKŒWKËLŒK—KËLLKNWKËLLKŒWW_KÚYˆœÙXK\šYÚ‹]–ÖÌŒKŒ×KÌËLWKÌMKL×KÌMKŒ×W_KÚYˆ˜ÛÝ\‹]–ÖËL‹LŒ×KËL‹NLKÌËNLKÌËLŒ×W_KÚYˆœÝÜ™\È‹]–ÖËLŽKLLL×KËLŽKLMNWKËLL‹LMNWKËLL‹LLLWW_KÚYˆœ›ØY‹]–ÖÎLMŒ×KÎLNMWKËNLNMWKËNLMŒ×W_WK›ÞžÝN‹LŽKŽ‹LMËX™[ˆH\Ü]ÚÚ\ÝŸK™XXÚŒŒ™]™X[žÝNŽLËŽŒÍYŒLŒŸ_KÔÏUK›X\

‹JOOžÛ]UVÓX]›X^
KLJWKOUVÓX]›Z[ŠK›[™ÝLKJÌJWKÏZVÌK]ÌKZVÌWK]ÌWKÏ]ÓËÓX]š\Ý
ËŠNÜ™]\›–ÜŠœË[Êœ×_JKÔÏUK›X\

Û‹KKJOO–ËLKWK›X\
ÏO–ÛŠÛÊ—ÔÖÚWVÌKJÛÊ—ÔÖÚWVÌWKJJK˜TÔËœÛXÙJJK›X\

Û‹WK
OOžÛ]ÚK×OTÔÖÝNÜ™]\›–ÚKË‹W_JNÙ[˜Ý[ÛˆÊ‹K
^Û]O[Ë™›Ü™\ÜÔÜÚYŠZJ\™]\›ˆ[Û]ÏYK[‹žZKžJ[‹žKZKžŠJšKœÚYÛŽÜ™]\›ˆX]˜XœÊÊOŽ	‰œ‹LŽI‰œŒŒÖÛË—N›[Y[˜Ý[ÛˆTÊ‹KKÊ^Û]ZVÌK]ÌKÏZVÌWK]ÌWKO[ÖÌK]ÌKÏ[ÖÌWK]ÌWK\Š˜Ë\Ê˜K[‹]ÌKYK]ÌWKJ
˜ËY
˜JKÛOJŠ™\Êš
KÛÜ™]\›ˆKLYKM‰‰OKLYKM‰‰™ŠÝOKŒOÝÌ—JÙŠŠVÌ—K]Ì—JJÝJŠÖÌ—K]Ì—JN›[Y[˜Ý[ÛˆXŠ‹K
^Û]OSÊ‹K
NÚYŠZJ\™]\›ˆÛ]ÛË—OZNÚYŠLßLM_ÏML
\™]\›ˆÙ›ÜŠ]ÜËKË[Ùˆ˜Š^Û]QTÊË‹ËK
OÏÑTÊË‹ËÊNÚYŠOO[[
\™]\›ˆ\™]\›ˆ]˜\ˆÔÏJ‹KÚKË‹×JOO“X]˜XœÊK[ŠO‹ÌŠÝ	‰“X]˜XœÊËYJOËÌŠÝSÏJ‹KÚKË‹×JOOŠ
‹ZJKÊŠÝ
JJŠŒŠÊ
K[ÊKÊÊÝ
JJŠŒKÏ^‹›X\

ÝN›‹Ž™KÎš_JOO–Û‹KWJNÙ[˜Ý[ÛˆJ‹KOL
^Û]ÏSÊ‹K
NÚYŠ[Ê\™]\›ˆLNÛ]Ü‹×O[ÎÜ™]\›ˆÔËœÛÛYJOOÔÊ‹ËKJJ_ËœÛÛYJOOÔÊ‹ËKJJ_ËœÛÛYJ
ØKËJOO“X]š\Ý
‹XKËXÊO
ÚJOÈL”ËœÛÛYJ
ØKËJOO“SÊ‹ËKØKË
‹Í‹
‹Í—JJ_Y[˜Ý[ÛˆTÊ‹KKÏ[Š^Û]HˆÎYYLH‹ÏHˆÌÌÌÎMÈ‹OHˆØÎX™ŽXÈ‹ÏHˆØYLH‹HˆÍXÍŽÌH‹HˆÌÍNÍ‹HˆÙY˜Mˆ‹HˆÙ™™ŒYH‹OHˆÍXMÍÈ‹HˆÍÎMØÍˆ‹ÏVÈˆÌÌÎM‹ˆÌÎM‹ˆÌÙÍH‹ˆÍLN‹ˆÍÍMMXH—KOHˆÍMÍH‹HˆÌÍØÍÈ‹HˆÌÌ™ŒÍH‹OJ‹ŠOO
Kž
Ô‹KžŠÙKœÚYÛŠŠKJ‹‹
OO–ÙKž
Ô‹KžŠÙKœÚYÛŠ—KÏJ‹‹K‹‹ÏL
OO›‹œ\
˜›Þ‹‹Kž
Ð‹KKžŠÙKœÚYÛŠ“‹‹KœÚYÛŠ‘ÊKOJ‹‹K‹‹ÊOO›‹œ\
‹‹Kž
Ó‹KžŠÙKœÚYÛŠ•KËŠKÏJ‹‹JOOžÛ]]Š‹‹ŠK]Š‹‹“
K]Š‹‹•JNÙKœÚYÛŒÛ‹šJ‹‹ŠN›‹šJ‹‹Š_KJ‹‹KŠOOžÔÊ‹‹JKÊ‹‹KŠKÊ‹‹K
KÊ‹‹‹J_KOJ‹‹JOO›‹˜˜\Š‹Š‹‹ŠKŠ‹‹“
KJKÏ^J
KOJ‹‹
OOžÝÊ‹‹ŽKŽKK
KÊ‹ŠËË‹ŒKJKÊ‹‹ŠËŒ‹Œ‹ÊKJ˜ÛÛ™H‹‹‹
ËÎKŒ‹KŒ‹LŠ_KÏJ‹‹
OOžÛ]OSŽMOÌ‹ŒMNŒKJ‹ÊOO–ÔŠÒ
•KŠÑŠ•K
ÑÊ•WNÐJŠ
KŠLÊKŒ
•JK
ŠL‹ŠKŠËKMKLKJKŠ‹‹KË‹ÊKŠ
JKÊKŠ‹KŒKLKŒJKŠKËKLËLMJKŠ‹KŒL‹KŽ
J_KJ‹‹JOOžÛ]]Š‹‹ŠK]Š‹‹“
K]Š‹‹•JNÙKœÚYÛŒÛËšJ‹‹ŠN›ËšJ‹‹Š_NÙ›ÜŠ]Ô‹‹K‹[ÙˆÊ^Û]ÏVÖËNKŒL×KÍËKŒWKÓŠ‹ŒLKŽNKÓŠ‹ŒMKŽ×KÓŠ‹ŒÌ‹ŽWKÓŠ‹ŒÍ‹ŽL—KÓŠ‹MÎKÓŠ‹NKÍ—KÓŠ‹Ì‹×KÓŠ‹ÍË×KÓŠ‹ŽKMWKÓ‹WWKÏQË›X\

Ö‹—KJOO\œ˜^K™œ›ÛJÛ[™ÝŒŒ_K
‹JOOžÛ]\J“X]”JŒ‹ÌŒK™OKŽ
ËŒLJ“X]˜ÛÜÊ

Ò
JËŒŽJ“X]œÚ[Š
ŽR
ÔJ‹ŒŒŠKYOSX]›X^
X]˜ÛÜÊ
JK™OSX]›X^
SX]˜ÛÜÊ
JKOSX]œÚ[ŠJ‹MÊÒ
J
ÔJŠ	LOOLËKŽ‹ÊKYOPŠÓX]˜ÛÜÊ
J•J•Š›™JÛJ‹ŒËY™JŠKTKÊË›[™ÝLJJJŒÍ‹OTŠÓX]œÚ[Š
J“
•Š›™JÛKYOTOOOLÞJKYJKLL—ÊÖŠÊJÎ
”KÑË›[™Ý
J“X]œÚ[Š
Œ‹Ž
Ò
JÍ
“X]˜ÛÜÊ
JÔJ‹ŒŠKZYJŒÎÜ™]\›–ÞKYKYW_JJKÏJ‹‹KL
OO–‹›X\

K
OOœJÊ–ÖK\JJ”JÊOOLÒŽŒ
JNÙ›ÜŠ]LÖË›[™ÝLNÖŠÊÊY›ÜŠ]LÕŒNÕŠÊÊ^Û]OJŠÌJILŒKSÖÖ—VÕ—KOSÖÖ—VÔWKSÖÖŠÌWVÔWK™OSÖÖŠÌWVÕ—KYOSX]œÚ[ŠŠ‹ŽM
Ò
J‹ÍJÓX]œÚ[ŠŠŒ‹ŒŒŠÒ
J‹ŒKOJOOLŸOOM_OON
I‰šYO‹KŒŽÚYO‹ŒÎÛN™ÖÌ×N™ÖÓX]›X^
X]›Z[ŠX]œ›Ý[™
Š‹ŒJÚYJËŒMJJJWNÚYŠ
K‹K
K
K‹™JK
ŠÒ
IMOOOL	‰–Œ	‰–Ë›[™ÝLÊ^Û]YOJKYKÊOOžÛ]OUÊKYKÊNÜ™]\›ˆVÌJÏJVÌKTŠJ‹Œ‹VÌWJÏJVÌWKPŠJ‹Œ‹_NÕ
‰LÏOOLOÞ˜‹YJ‹ŒLŠKYJ‹ŒÍ
KYJ™KŒMJJ__[]SË˜]
LJNÙ›ÜŠ]LÖŒNÖŠÊÊU
‰LÏÙÖÍN›KÔ‹‹ÊÓŠÍWK–Ö—K–ÊŠÌJILŒWJ_Y›ÜŠ]ˆÙ–ËLKWJ^Ù›ÜŠ]Ñ‹Ë×[Ù–ÖÌLKMÍKÌŽŒKÌMLËLLÌNNŒNM—KÌLNLL‹M—WJ^Û]ÏTŠ‘‹WÊÓÎÓJ˜Þ[[™\ˆ‹‹ËË‹MKMK
KJœ›Ý[™‹ËËŠÍKŒ‹M‹M‹LJKÊËËÊÎKŽŠÌKËKŒJKJÕËÊÍ‹ŠÌWKÕËÊÌNŠÌKŽWKJKÊËM‹ËŠÎ
_Y›ÜŠ]Ñ‹×[Ù–ÖÌWKÍLKL—KÎ‹NWKÌLLËLNKÌMMLWJ^Û]ÏTŠŒLLNÝÊËËÊÑ‹Í‹‹‹ËŽ
NÙ›ÜŠ]ÏKLŽÕÏLŽÕÊÊÊ]ÊËÊÕÊ‹Œ‹ÊÌKŒÎKÊÑ‹ËŒMËŽ
KÊ‹ÊÕÊ‹Œ‹ÊÌKKÊÑ‹KŒË‹‹ŒLKËŽ
KI‰ÊKÊÕÊ‹Œ‹ÊÌKÎÊÑ‹L‹‹Ž‹ŒÊ_[]TŠŒLLNÙ›ÜŠ]ˆÙ–ËNKWJ]ÊŠÑ‹NKÊÍ‹K‹LŠNÝÊ‹‹NKÊÌLËŒËŠKÊË‹ËŒ‹ÊÍKŒËMŒMLJKJ‹LLÌKÊÍŠKJŠÌLÌKÊÍŠNÛ]ÓK—OQÖÔÌŒWK^JJNÓJ˜Þ[[™\ˆ‹K
Í‹‹‹LŠKJ˜Þ[[™\ˆ‹‹K
ÌL‹ŒKŠÌKŠÌKKŽ
NÙ›ÜŠ]LÑMÑŠÊÊ^Û]ÏQŠ“X]”KÍÎÝÊ‹
ÓX]œÚ[ŠÊJ“‹JÓX]˜ÛÜÊÊJ“‹
ÌMŒ‹ËŽKËKÊ__Y›ÜŠ]Ô‹‹K—[ÙˆÔÊ^Û]^J‹ŠNÝÊ‹‹
Ó‹Ì‹KŠKÊK‹‹
Ó‹
ËKJËŽJNÙ›ÜŠ]T‹SÌŠÌÎÑŠÓÌ‹LNÑŠÏMŠ]Ê‹‹‹
ÓŠÌKŒËËŒ‹K‹Ê_Y›ÜŠ]ÝŽ”‹ÎŸ[Ùˆ˜Š^Ù›ÜŠ]Ù–ËLKWJ^Û]OS
ŠŠÌ‹ŠK^JKŠNÝÊËK‹ŠÌLKŒ‹ËŒ
KÊKK‹ŠÌNKŽ‹K
KJKŠÌËŽŠÍÊ_]Ê‹‹JŠJÌNK‹ŠŒŠÍK‹ËŒŠKÊŠÌËJŠJÌNKŽLËKŽJ_Y›ÜŠ]ÝN”‹Ž‹Î“•K“Ÿ[ÙˆŠ^Û]^J‹ŠNÝÊ‹‹‹
Ó‹Ì‹KŠKJœ›ÛÙˆ‹‹‹
ÓŠÌ‹Ž
‹‹J‹Ì‹ÊKÊË‹ŠÕKÌŠËŒ
ÌË‹Œ‹ËŒŠKÊK‹ŠÕKÌŠËŒË
ÌËŒËËKŒŽK‹ŒJKÊËŠËŽKŠÕKÌŠËŽ‹
ÌËŒÌËŒNKŠKJŠÍŠÕKÌŠË‹
ÍK
KÊŠÓ
‹ŒÌK‹
ÓŠÍ
_[]ÏPSË˜›Þ^JËKËŠNÝÊËKË‹
Ë‹KŽMŠKÊËKË‹LË
Ì‹ŽÍKKŠKJËKMŒ‹Ë‹
ÌËŽ
NÙ›ÜŠ]KLÍÔLÎÔŠÏMŠ^Û]TÍÌLŽŒLËVËP‹‹JP‹ŠJËŒ×KOVÐ‹ŠÍ‹J‹ŠÍŠJËŒ×NÔ
‰LLOOLØNœ‹Ð‹‹J‹ŠJËŒ×KKËP‹ŠÍ‹JP‹ŠÍŠJËŒ×J_Y›ÜŠ]KLŒNÔLLNÔŠÏLÌÊY›ÜŠ]ˆÙ–ËLMKMWJ^Û]^J‹ŠNÝÊ‹‹
ÌKŽŒÌ‹ŒÌ‹ËÍÊKJ‹‹
ÍŒMJ_Y›ÜŠ]LNÔ›K›[™ÝÔŠÊÊ^Û]Ð‹OT›VÔ‹LWKÕK—OT›VÔ—KSX]˜ÙZ[
X]š\Ý
KP‹‹S
KÍJKJËÊOOžÛ]ÏPŠÊKPŠJ‘ËÒS
Ê‹S
J‘ËÒ
ÓÊNÜ™]\›–ÕË‹JËŠJËŒW_NÙ›ÜŠ]ÏLÑÏÑÊÊÊT
ÉMÜŽ˜KŠËLJKŠËJKŠÊÌKJKŠÊÌKLJJ_Y›ÜŠ]Ô‹—[Ù–ÖÌLŒWKÌLKLŒÌ—KÌNL×KÌ‹LNWJ^Û]^J‹ŠNÝÊ‹‹
ÌKŽKŒÍKŒÍKËŽ
KJ‹‹
ÍŒJ_[]JÔ‹‹JOO–Ô‹‹
ÞJ‹ŠJËŒWKOJ‹‹
OO”‹›X\

KŠOO•JÊ–Ó—KUJJ“
NÙ›ÜŠ]Ô‹Ð‹K—W[Ùˆ˜‹™[šY\Ê
J^Û]SX]›X^
‹X]˜ÙZ[
X]š\Ý
VÌKP–ÌKVÌWKP–ÌWJKÍŠJNÙ›ÜŠ]LÑÑŠÊÊ^Û]Ï^ŠJ‹K‹Ò
JKÏ^ŠJ‹‹Ò
JKÏ^ŠJ‹
ŠÌJKÒ
JK^ŠJ‹K
ŠÌJKÒ
JNÔ
‰LÏØNœ‹ËËËŠNÙ›ÜŠ]Ö‹—[Ù–ÖÑË—KÓË×WJ^Û]OJ‹JOO–Ò–ÌK–ÌWK–Ì—JÜWNÖ–Ì—K^J–ÌK–ÌWJO

Ë‹‹J‹M
KJ‹M
JKJJ‹‹ŽJKJ‹‹ŽJKŒÊKJ‹J‹ËŒJKŒ
J_ZYŠ˜‹›[™ÝLI‰‘OOSX]™›ÛÜŠÌŠI‰‘ÖÌ—K^JÖÌKÖÌWJOŒLŠ^Û]JÖÌJÓÖÌJJ‹KJÖÌWJÓÖÌWJJ‹KO^J‹ŠKJÖÌ—JÓÖÌ—JJ‹KTNÝÊ‹‹JÒ‹Ì‹KŽŠKÊË‹‹JÌKŒÍK‹‹‹ŽK‹Ê___Y›ÜŠ]KLÎÔNÔŠÏNJY›ÜŠ]ˆÙ–ËLLËLWJ^Û]^J‹ŠJÌMNÐJÔ‹‹M×KÔŠÎ‹‹KŽKŠKJÔ‹‹M×KÔŠÎK‹M×KJ_ZÊLËÌJLËÍ
JÌLŒŠ_Y[˜Ý[Ûˆ[J‹KKË‹Ê^Û]ØKËOTJJKVÈ˜\˜ÝXÈ‹™Ù\ˆ‹œÚ[\ˆ‹›Û™ÚÝ\ÙH‹š[H—Kš[˜ÛY\ÊK˜Ý[\™JKOV×NÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]HÙ–ËLKWJ]Kœ\Ú
Þ
ŒJŒOŒÓX]”NŒJK
YŸOO^JI‰Kœ\Ú
Þ
LKJŠŒŠÍ
œŠ
JKOŒÓX]”NŒJKY‰‰œŠ
O‹ŒŽ	‰Kœ\Ú
Þ
ŠŒŠÍ
œŠ
JKJLK^
“X]”KÌ—JNÛ]YKœÚ]\Ë™š[™
OžžOO]	‰žžOOZI‰–ÈœÜ‹ÝÛˆ—Kš[˜ÛY\ÊšÚ[™
JKÏ^”ÊJNÚYŠ
TÓÊ‹KKËË
NÙ[ÙHYŠÏ‹ŠY›ÜŠ]Ù–ËLKWJY›ÜŠ]HÙ–ËLKWJ^Û]]
Þ
LÏZJÞJNÊÏ‹Î_OO^JI‰œ›ØY\Ý[˜ÙJK‹ÊOŒM‰‰˜ÛØ\Ý\Ý[˜ÙJK‹ÊOŒÌ	‰Kœ\Ú
Þ
LJKOŒÓX]”NŒJ_[]OJKœÝ[JÓX]™›ÛÜŠŠ
JK›[™Ý
JI]K›[™ÝÙ›ÜŠ]ÞÞK‹×W[ÙˆK™[šY\Ê
J^Û]O]
ÞKÏZJÝ‹^OO[OÌKŒN‹ŽÊËŒLÊœŠ
NÐœŠ‹KKÊKÊKËËËOO[JK‹˜›ØÚÜËœ\Ú
ÓKË
ŒLŠË—J_ZYŠ\Ê\™]\›ŽÛ]RÛ
JOOOH™ÚX[ÍŽŒÜËšÚ[™OOHÝÛˆ‰‰™K˜[Y[‰‰
‹KJÍKÊK	‰˜U
‹KKËŠNÙ›ÜŠ]Ù–ËLKWJ^Û]OZJÞ
ŒÍK[ÊJNÙ›ÜŠ]HÙ–ËLKWJ^Û]Ï]
ÌLÊ“K[ÊËJNÛ‹œ\
˜Þ[[™\ˆ‹ËË
ÍÊØ‹Ì‹KKMŠØ‹JK‹œ\
˜˜[‹Ë
ÌMJØ‹KŽKKKŽJK‹œ\
œ›ÛÙˆ‹Ë
ÌM‹JØ‹KKÌ‹KKKÌŠK‹˜›ØÚÜËœ\Ú
ÔËKKŒWJ_ZYŠŸK˜[Y[ŠXÛÛ[YNÛ]ÏJKÏL
OO–ÝLLÊÓJŒ‹ŠÌM
Ø‹MÊ“JŠKSJKTËJËŒN
”×NÚYŠWÓÊ‹KËÝ‹WK‹ØKËJJY›ÜŠ]OLÓOLÓJÊÊ[‹˜˜\ŠËÊKÌL
KÊ
JÌJKÌL
KŒJK‹šJÊ
JËŒJKÌL
KÊ
JËŽJKÌL
KÊ
JËJKÌL‹ÊKÚKVÓIL×J__Y[˜Ý[ÛˆÓÊ‹KÚKË—KËØKËJ^Û]JKË‹‹›JOO›‹œ\
K‹‹™Ë‹‹›JK]OOžÙ›ÜŠ]LÜLÜ
ÊÊ[‹˜˜\ŠK
ÌL
K


ÌJKÌL
KŒJ_NÚYŠKÙX]\OOHœÛ›ÝÈŠ^Û]OJÊOOžÛ]OYËÍÊ“X]”KÌŽÜ™]\›–ÚJÜ
ŒLËŠ“X]˜ÛÜÊJKÊÊM‹
ÜÊJ“X]œÚ[ŠJKŠÌKŒJ“X]œÚ[ŠJŒŠW_NÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]ÏLÙÏÎÙÊÊÊ[‹˜˜\ŠˆÙM™LÙˆ‹JÊKJÊÌJKÌ‹KŒŠ™ÊNÙ›ÜŠ]LNÜÜ
ÊÊ^Û]ÙËK—O]
ÎKŠNÛ‹˜˜\ŠËÙËJÌK‹—KÙËKKŒË—KŒJK
˜˜[‹	LÈˆØNXÌØˆŽˆˆÙLH‹ÙËKLK—KŒËKŒMKJK
˜ÛÛ™H‹	LÈˆØNXÌØˆŽˆˆÙLH‹ÙËKL‹Ë—KŒM‹ŽŒŠ_\™]\›ˆLZYŠKÙX]\OOH™[X™\ˆŠ^ÙŠˆÌØL™ŒÌÈŠNÙ›ÜŠ]OLNÝOÝJÊÊ^Û]ÜËWO]
KÎÊNÙ
˜˜[‹ILÈˆØNÌ˜ÈŽˆˆÍ™™Œ˜H‹ÜËWKÌ‹‹ÌŠK
˜˜[‹ˆÙ™˜ŒH‹ÜËKKWK‹ŒÍŠ_Y›ÜŠ]HÙ–ËLKWJY
˜Þ[[™\ˆ‹ˆÌØL™ŒÌÈ‹ÚJÌLÊKÊÌNŒJÜË—KKKKKJK
˜ÛÛ™H‹ˆÙ™ŽLÍH‹ÚJÌLÊKÊÌŒ
ÜË—KK‹ËJK
˜ÛÛ™H‹ˆÙ™™MÈ‹ÚJÌLÊKÊÌNKŠÜË—KMKKŽMJNÜ™]\›ˆLZYŠÈœ˜Z[ˆ‹œÜ]X[‹›Z\Ý—Kš[˜ÛY\ÊKÙX]\ŠJ^ÙŠÊNÙ›ÜŠ]OLNÝOŽÝJÊÊ^Û]ÜËWO]
KÍŠNÛ‹˜˜\ŠˆÍMÎ‹ÜËWKÜËLKWKŒŠK
˜ÛÛ™H‹ÜËLKŒKWKKŒKŽKŒJK
˜Þ[[™\ˆ‹ILÈˆÙ™™NHŽˆˆØNYM™‹ÜËL‹ŒKWKMKKŒËMJK
˜Þ[[™\ˆ‹ˆÍMÎ‹ÜËL‹ŽKWKËŒKÊ_\™]\›ˆLZYŠKÙX]\OOH™\ÝŠ^Û]OHˆÙŒYØYHŽÙ›ÜŠ]LÜÜ
ÊÊ^Û]Ï\ÍOJ
ÌJKÍØ‹O]
ÊKÞK—O]
JKÏ\	LÚNÙ›ÜŠ]HÙ–ËLKWJ^Û]ÏVØ‹—KVÞK‹—KOVÊŠÞJKÌ‹

ÝŠKÌ‹LKKŠÍ‹J“WNÛ‹šJËKÊK‹šJËKÊK‹˜˜\ŠËKÐVÌKVÌWKKŒKŠËŒWKŒ
__\™]\›ˆLZYŠKÙX]\OOH˜]\›Ü˜HŠ^ÙŠˆÎNLØHŠNÙ›ÜŠ]OLNÝOMÝJÊÊ^Û]LJÌKJ“X]˜XœÊX]œÚ[ŠJŒ‹ŒJJKÙËK—O]
KÌM
NÙ
˜›Þ‹ÈˆÎY™Œ‹ˆØÍM™™ˆ‹ˆÎ˜Î™ˆ—VÝIL×KÙËK\Ì‹KŒ‹—KŒŒ
_\™]\›ˆL\™]\›ˆL_Y[˜Ý[Ûˆ”ÊŠ^Û]OVÈ›Ù‹œ›ÛXH‹Ú]H‹˜˜X™[‹š[ˆ‹œØ[Ûˆ‹œÝÛ™H‹™YÈ‹œ\˜]H‹˜ÚÛH‹œÝ[Y\ˆ‹œÝØZ[H—Kš[˜ÛY\Ê‹˜Ý[\™JKVÈ˜\˜ÝXÈ‹™Ù\ˆ‹œ˜[˜Ú‹œÚ[\ˆ‹›Û™ÚÝ\ÙH‹š[H—Kš[˜ÛY\Ê‹˜Ý[\™JKOSX]›Z[ŠKX]œÜ\
‹Ê›‹š
KÍLŒ
NÜ™]\›ŠOÌKŒŽËÎ‹ŽLŠJŠŒN
ËŽŠšJ_Y[˜Ý[ÛˆÓÊ‹KKË‹Ê^Û]O\ËšÚ[™OOHÝÛˆ‹Ï^”ÊJKSX]œ›Ý[™

OÌÌŽŒMÊJ˜ÊKV×NÙ›ÜŠ]Ù–ÌKLWJY›ÜŠ]ÈÙ–ËLKWJZœ\Ú
ÍLJœLJ™ËÏŒÓX]”NŒJNÙ›ÜŠ]LÜ
OÌÎŒŠNÜ
ÊÊ^Û]ÏMÎ
Ü
ŒŽÙ›ÜŠ]HÙ–ÌWJY›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]Ù–ËLKWJHXI‰›OOOL_œ\Ú
OÖÞ
ŒŠ™Ë
‹SX]”KÌ—N–ØŠ™Ë
ŒŒÓX]”NŒJ_ZYŠJY›ÜŠ]Ù–ÍÎLLÌJY›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]HÙ–ËLKWJZœ\Ú
ÙÊœJLKOŒÓX]”NŒKÛJLKÊœ[J“X]”KÌ—JNÛ]LVÌKO[™]ÈX\Ù›ÜŠ]ÜËW[Ùˆ
^ÚYŠ[
Xœ™XZÎÛ]]
ÜZJÙÎÚYŠÛØ\Ý\Ý[˜ÙJK‹
OÌŸ›ØY\Ý[˜ÙJK‹
OMßKœÚ]\ËœÛÛYJÏO”ÈOO\É‰“X]š\Ý
‹TËžTËžŠO
ËšÚ[™OOH˜Ø\][ÌŽMŒN
JJXÛÛ[YNÛ]O[Ê‹
NÚYŠÖÎKWKËNKWKÎKNWKËNKNWWKœÛÛYJ
ÔËJOO“X]˜XœÊK[ÊŠÔË
Ô
JOŒ‹ÊJXÛÛ[YNÛ]KŽJËŒLŠ“X]˜XœÊX]œÚ[ŠŠÌJÞ
JNÐœŠ‹K‹KK‹ŠK‹˜›ØÚÜËœ\Ú
Ø‹LŠŠË—JK
ÊÎÛ]ÏSX]˜XœÊ
O“X]˜XœÊÊOÜ™ËOJÏOO\ÌŒŠJÊÏŒÌNŒ
NÚYŠ–ÓWOSX]›X^
–ÓWKX]˜XœÊÊJK‰‰“X]›Z[ŠX]˜XœÊ
KX]˜XœÊÊJOOOMLJ^Û]ÏSX]˜XœÊ
OSX]˜XœÊÊOÌŒKTÊÈ‹ŠÓX]œÚYÛŠ
JÈ‹ŠÓX]œÚYÛŠÊKOTÏÙÎœÝKœÙ]
Ø^\Î”Ë[Û™ÎKÚYN“X]œÚYÛŠÏÜ™Ê_J__Y›ÜŠ]Ø^\Îœ[Û™Î™ËÚYN›_[ÙˆK˜[Y\Ê
J^Û]JJOOžÛ]SX]œÚYÛŠÊJžÏ[JŒÍËJÞKO]
ÊÝÎŠKÏZJÊÝŽÊNÜ™]\›–ÓKÊKÊJËŒMË×_NÙ›ÜŠ]MNÞX]˜XœÊÊNÞ
ÏM
^Û]OXŠLKŽ
KXŠKŽ
KÏXŠ
ÍKŽ
KOXŠ
ÍLKŽ
NÛ‹šJK‹ËˆØXŽYˆŠK‹šJKËKˆØXŽYˆŠ__\‰‰™‹™›Ü‘XXÚ

ÊOOžÛ]OJ‹
OOžÛ]OYÉLØŽ‹X‹]
ÊÏÞNž
KÏZJÊÏÞžJNÜ™]\›–Ý‹Ê‹ÊJËŒM×_NÙ›ÜŠ]MNØØŠÏM
^Û][J‹MJKO[J‹JK[JŠÍJKÏ[JŠÍMJKOVÈˆØ˜ÎLY‹ˆÙL˜Ž‹ˆÎMŽ‹ˆØÍMˆ—VÙKœ]š[™×NÛ‹šJK‹JK‹šJ‹ËJ__J_Y[˜Ý[Ûˆ”Ê‹KKÊ^Û]SX]˜][ŒŠ™™ŠKÜËKËOTJJNÙ›ÜŠ]LÙ›ŽÙ
ÊÊY›ÜŠ]ˆÙ–ËLKWJ^Û]ÝKO]œÚ[
ÍŠÙ
œÝ\ŠŒŒŠKÏKÎ
ËŒLŠ“X]˜XœÊX]œÚ[ŠJÜ
JNÚYŠœŠ‹KKJK
K‹YŠ“X]”KÌ‹ËËOO]›‹LI‰™OOLJK‹˜›ØÚÜËœ\Ú
ÝKLŠ™ÊË—JK[ÊXÛÛ[YNÛ]OLÍŠÙ
œÝ\JKÊOOžÛ]ÔWO]œÚ[
JÓKŠ”ÊNÜ™]\›–ÔJJJËŒLËW_KXŠL‹
KOXŠ‹
KXŠ‹MŠKÏXŠL‹MŠNÚYŠ‹šJK‹ˆØÎLŠK‹šJ‹ËˆØÎLŠKOOLOO]›‹LJ^Û]ÓKËOXŠMË
NÛ‹œ\
˜Þ[[™\ˆ‹KKÊÌËŒŒ‹‹ŒŒŠK‹œ\
˜˜[‹KÊÍ‹ŽKKŽJK‹œ\
œ›ÛÙˆ‹ËKÊÍËKËJ___Y[˜Ý[Ûˆ”Ê‹KKË‹ËJ^Û]ÜÚ[Ž˜ËÛÜÎ›NšX^™Z[Ž™ŸOSX]OLŠš[ÊJKÏHˆÙŒŒØÈ‹OHˆÙ™™NNH‹HˆØLXŒÌÈ‹HˆÙ™™YXØÈ‹OHˆÌŒÌÎMˆ‹HˆÌYNNMÈ‹ÝËK×OVÖÈˆÌMÌÍXÈ‹ˆÌLX™X˜ˆ‹ˆÙ™MXˆ—KÈˆÍXŒ™N‹ˆÙ™NMLˆ‹ˆÙ™˜Î˜È—KÈˆÌÌÍ‹ˆÍØÙL™H‹ˆÙMŽNY™—KÈˆÌŽÍÈ‹ˆØÌÙL‹ˆÙÍŽˆ—KÈˆÍNLÍÈ‹ˆÙ™Îˆ‹ˆÎYY™L—WVÙKœÝ[IMW_ÞK‹ˆÙŽMÎH—KJKŠOO–Ý
Ó
ÕKJÓ—KOJK‹‹ËËËL
OO›‹œ\
K‹‹”
‹ŠKËËËŠKÏJKŠOO›‹˜›ØÚÜËœ\Ú
Ý
ÓJÕK—JKOJJOO›Ê
ÓJÕJK\ÏJK‹‹ÏQ‹ÏQŠOOJÏÈœ›Ý[™Žˆ˜˜[‹K‹‹ËÊKJK‹LÊOOJ˜Þ[[™\ˆ‹K‹ŠKÏJK‹‹ËËÏL
OOJ˜›Þ‹K‹‹ËËÊKJK‹
OO›‹˜˜\Š
‹‹•JK
‹‹“ŠK
KJK‹
OO›‹šJ
‹‹•JK
‹‹“ŠK
‹‹’
K
NÙ[˜Ý[ÛˆJK‹Š^Û]ÏYŠJKŠKM‹LÊNÐJ˜ÛY™ˆ‹K

ÑÊKÌ‹‹‹QËŠKÊK‹ŠËŽJ_Y[˜Ý[ÛˆŠK‹LÏLÏLÏ]J^Û]\ÏÌÌŽŒL‹\ÏÍŽŒÎÙ[˜Ý[ÛˆŠKŠ^Û]OSÊÊËSÊJ”KÚ‹]J’‹Ö‹™OSŠÒ
›

KYO[
JJ›™K™OXÊJJ›™KOXÊ
J’YOY™J›
ÊK[J˜ÊÊKOY™J˜ÊÊJÛJ›
ÊNÜ™]\›–ÚYJ›
ŠK^J˜ÊŠKJÛYKYJ˜ÊŠJÞJ›
ŠW_Y›ÜŠ]OLÔOŽÔJÊÊY›ÜŠ]LÒŽÒŠÊÊ^Û]OUŠKŠKUŠJÌKŠÌJNÞŠKŠKŠÌJK
KŠKŠJÌKŠJ__Y[˜Ý[ÛˆŠK‹‹ËÊ^ÞŠËKŠKŠËKŠKŠË‹ŠKŠË‹Š_\ÝÚ]Ú
J^ØØ\ÙH›Üœ™\žHŽžÒJËKNJK
ËŒ
K
‹ŽKMÊKÊK‹N
NÙ›ÜŠ]LÓÎÓ
ÊÊ^Û]OLÌ
ÌLJ“KJ“
ËŒÊ™KœÝ[KSOOLOËKŽ‹ŒÎJÓ
‹ŽÚYŠŠOOLOÓN™Ë‹KKŽ‹
KÊOOLÔÎ“KJ›
ŠK‹J˜ÊŠKJÓ
KÊ^ÚÊUJ›
ŠK‹UJ˜ÊŠKÊNÙ›ÜŠ]LÑLŽÑŠÊÊ^Û]ÏQŠKÌLŽÐJ˜˜[‹OOLÛN™Ë
ÊJ•J›
ŠKXÊÊJ•J˜Ê
J˜ÊŠKŠØÊÊJ•J›

K
ÊJ•J˜ÊŠJØÊÊJ•J˜Ê
J›
ŠK‹‹Š___ZYŠÊY›ÜŠ]LÓÓ
ÊÊ^Û]O[

šÍ
J‹XÊ
šÍ
JŽÒJËK‹N
KJ˜ÛÛ™H‹ËK‹KMJKÊKKÌ‹‹KŽ
_Xœ™XZßXØ\ÙH™›ÜÜÚ[ŽžÙ›ÜŠ]LÓÓ
ÊÊ^Û]OKMJÌLÊ“XÊ
‹JJËKŽ
Ë
˜Ê
‹JKQJ‹JNÚÊ‹ŠÌÍŠ’KJ’J’L
NÙ›ÜŠ]ÈÙ–ËLKWJ^Û]ÏSŠÌŒŠ‘Ê’ÏQJËJN×ÊËKËŒJNÛ]VÓËËLËWKVÓŠÑÊŒŽ
’ŠÌŒJ’WKVÓ‹ŠÌÍŠ’WNÜÏÊ
ˆÙNXÙY‹‹‹‹J’
K
‹‹ËŒÊ’
KJ˜˜[‹‹‹–‹
’
’
’
KJ˜ÛÛ™H‹ŠÍ
‘ËŠÍŠ’KËMJ’ÊJNŠŠ‹‹ÓËMJ‘ËŠÌNJ’JÌ×JKŠ‹‹ÓËMJ‘ËŠÌNJ’JÌ×JJ__ZÊMKKL‹ŒNKMÊKÊˆÙ˜ŽN‹MKM‹LKKLÊKÊMKMKMÊNÙ›ÜŠ]Ù–ËLKWJZYŠÊKMJÓ
ŒL‹‹ËŠK
ËMJÌLJ“ÍKWKËMJÌNJ“Œ‹ŽWKJKÊY›ÜŠ]OLÕONÕJÊÊPJ˜ÛÛ™H‹MJÎJ“LLŠÕJ‹KŠNØœ™XZßXØ\ÙH™˜[ÈŽžÛ]VÈˆÍXÍÍ‹ˆÍŒMÙŽÈ‹ˆÍLMÌÈ—NÙ›ÜŠ]OKLÎÕOLÎÕJÊÊ^Û]UJŒMËKLÌ
ÕJ•JŒËLLUJ•JŽ
ØÊJ
JŒLÚYŠJÊJÌÊIL×K‹‹NJKJ˜ÛY™ˆ‹ˆÍŽXYÈ‹‹‹M‹KMJKÊY›ÜŠ]ÏLÑÏÎÑÊÊÊ^Û]ÏQÊKÍËÏSŠÌLŠ›
ÊKR
ÌLŠ˜ÊÊNÐJ˜˜[‹ÉLÈˆÍMˆŽˆˆÎLXÎM‹ËŠÌË‹‹‹ŠKI‰‘
ˆÌÍÍØÍH‹ÕË‹—KÕÊÌ‹‹LŒÊœŠ
KŠÍWKJ__Y›ÜŠ]ÕK‹[Ù–ÖÌLKLMKÍŽKLKMWKÌÍLŒWJ^Û]UOŽLÍŽ•OÌÌÎŒŽÚYŠŒ‰‰ŠÊˆÍMŒÌÈ‹‹Ì‹‹M
ŒŠÌLK‹Ž
KÊ‹MJJKÊˆÍ˜˜Y‹
JÑŠKÌ‹‹
Œ‹KQ‹ŠKÊY›ÜŠ]ÏKMNÑÏMNÑÊÊÊ^Û]ÏQÊ’
‹ŒŽÐÊÉLÈˆÎYXÙ˜HŽˆˆØŽY˜™™ˆ‹Ë
JÑŠKÌ‹ŠÌËŒ‹JÜŠ
KKQ‹Ž
KJ˜˜[‹ˆÙM™™™ˆ‹ËŠÌKŠÍKŠ
JŠÌKJ__PJ˜Þ[[™\ˆ‹ˆÍŒYMˆ‹KNKŽ‹Ž
NØœ™XZßXØ\ÙHš\œŽžÙ›ÜŠ]Ù–ËLKWJZYŠJËN
“ŽLJK
ËÓ
ŒNŒKKÓ
KKŠK
KÓ
KKÓ
ŒÌLKJKÊK
ŒÌL
KÊY›ÜŠ]OLNÕOÎÕJÊÊ^Û]LÍJÕJËS
ŠJÕJŒËJNÐŠÒ‹KÒ
ÌL
“ŠÌMWKÒ
ÍÊ“‹KÒ
ÌN
“ŠÌŒKÒ
ÎJ“ŠÍ‹×KÊ_ZYŠÊ‹‹KŠKÊËŒ‹ËLLJKÊY›ÜŠ]KNÓNÓ
ÊÊ^Û]OS
Ñ
KÕKŒŠÙ
X]˜XœÊJKLMÊJŒ‹KÕKKK
KJ˜˜[‹KKKKŒË‹KŒÊ_Xœ™XZßXØ\ÙHœZ[œÈŽ˜Ø\ÙHšXÙYØ]HŽžÛ]XOOOHšXÙYØ]H‹OSÈˆÍÌ™™ÈŽˆˆØÙXLÎH‹SÈˆÙY™™™ˆŽˆˆÙŽYØLHŽÔŠKÎKË
KŠ‹K‹
NÙ›ÜŠ]Ù–ËLKWJZYŠJKÎJ’ËL
KÊ‹ÎJ’Œ‹KŒÊKJKN
’LMŒ
KJ˜ÛÛ™H‹‹N
’ÍËLMKÍKJKÊY›ÜŠ]LÑÎÑŠÊÊ^Û]ÏR
Š
ÑŠJKÏLMJÑŠŒËÏQJËÊJÎ
ÜŠ
JŒÍÎÒJKËËË
KJÈ˜ÛÛ™HŽˆ˜›Þ‹‹ËÊÌ‹ËËÌNKÊKJ˜˜[‹ˆÍŽNMÍMH‹ËÊÍ‹ËK‹J_ZYŠ
^ÔŠˆØY™˜Y™ˆ‹KM‹KŠNÙ›ÜŠ]LÒŽÒ
ÊÊQ
ÌKKÛ

šÌÊJŒNKJØÊ
šÌÊJŒNKKK
_Y[ÙHYŠÊKL
KŠËMKŠKÊY›ÜŠ]LÒLNÒ
ÊÊ^Û]R
šÌLÑ
ËÛ
ŠJŒM‹
ØÊŠJŒM‹KÛ
ŠJŒŽ
ØÊŠJŒŽKKŠ_Xœ™XZßXØ\ÙH›Ü˜ÚYŽ˜Ø\ÙH›Ý\ÈŽžÛ]XOOOH›Ü˜ÚY‹OSÎŒÒJˆÌÌMÎMLÈ‹KÍÎŒLÊNÙ›ÜŠ]LÓNÓŠÊÊ^Û]SŠŒ‹S‰LËÏMŒËQŠŒMKÏUKLMŠÑŠŽKÏJ‹‹ŠOO–ÚŠ›

ÕŠK‹Š˜Ê
ÕŠWNÚYŠŠÌËKÊÊ‹‹ÊÌLK
KÊÊ‹‹ÊÌL
KÊËÊÌN
ÑŠŒLK
KÊÊ‹ÊÌË
KOOLÈˆÍŽXŽHŽ”ËOOLÈˆÌŒÌLˆŽ‘OOLOÈˆÙŽˆŽž
KÉ‰‘ˆOOL
^Û]UÊLŠÜŠ
JŽKJÌŒ
ÜŠ
JŒM
NÑ
ËÌKK‹ŽŠKÊK‹‹š‹‹Š_ZYŠ	‰‘OOL
^Û]UÊKÊÌL
KUÊKËLŒË
NÑ
ˆÍŽMMN‹‹‹ŽJKÊK‹‹–‹
__ZÊËJÍKMKL‹MJKÊKJÌŒËKMJNØœ™XZßXØ\ÙHÚ[™Z[ŽžÒJÌ‹ŒJK
ËÌKŒJKJ˜ÛÛ™H‹KŒ‹ŽŒŠK
Ë‹ŒË
KÊËNKÊKÊ‹Œ‹Œ‹ŠNÛ][‹œ›ÝÜ[™]È‹˜ÛÛœÝXÝÜŽÙ›ÜŠ]OLÕOÕJÊÊ^Û]UJšÌŠË
ÙKœÝ[J‹ŒŒ‹J‹ÊOO–ÑŠ›
ŠKQÊ˜ÊŠKŠ˜ÊŠJÑÊ›
ŠKNÓ˜˜\Š‹
K
K
L‹
KKŠNÙ›ÜŠ]LÑŽÑŠÊÊ^Û]ÏLL
ÍÊ‘‹ÏQOOMÔÎžÓšJ
Ë
K
ÊÍË
K
ËLŠKÊKšJ
ÊÍË
K
ÊÍËLŠK
ËLŠKÊKÉ‰“˜˜\ŠË
Ë
K
ËLŠK
__ZYŠÊY›ÜŠ]OLÕOMŽÕJÊÊ^Û]UJšÎÐÊËÊŠJŒNM‹
ŠJŒNËKŠKÊKÊŠJŒN‹M‹
ŠJŒN‹‹KKŠKJ˜Þ[[™\ˆ‹‹ÊŠJŒŒ‹K
ŠJŒŒ‹L‹‹LŠ_Xœ™XZßXØ\ÙH™›Ü™ÙHŽžÒJˆÍN˜ÌØH‹Ì‹Ž
K
ˆÙ˜MNH‹Ì‹ŽJKÊK‹ŒKNŽJKÊˆÍÌLÎM‹LKKËÌŠNÙ›ÜŠ]Ù–ËLKWJ^ŠKÌÌ
“ÍKMWKÌÌ
“L‹MWKÍM
“L‹JKŠKÌÌ
“ÍKLMWKÌÌ
“L‹LMWKÍM
“L‹JKŠˆÙ˜ŽÈ‹ÌÌ
“L‹MWKÌÌ
“L‹LMWKÍM
“L‹JKJˆÍLÌ˜ŒÙH‹
ËLŒ‹ŽLJKJ˜ÛÛ™H‹ˆÙ™˜Ì‹Ê“ËLŒ‹Î
NÚYŠÊˆÍXÌÍˆ‹ÌK‹ŽÊKÊËÌ‹ŽKŽJK
‹ÌÍËKÍKLNKKJKÊËKLNKÊKÊY›ÜŠ]LÓŽÓ
ÊÊ^Û]O\Š
JKLŒÊÜŠ
JŒÌŽÐJ˜˜[‹	LÛNˆˆÙ™ŽÈ‹
JJ“‹Ì
ÜŠ
JËÊJJ“‹KK‹KJ_Xœ™XZßXØ\ÙH›˜]][\ÈŽžÒJˆÙYM‹ËŒJNÛ]\ÏÍMŽŒNNÙ›ÜŠ]OLÕOÕJÊÊ^Û]UKÓKSŠŒ‹ŒŒŠKMŠÍŠ“Š“‹ÏMŠÌNJ“‹Ï[

J‘‹ÏMM
ØÊ
J‘ŽÚÊILÞ”ËËËËËÊŒKŒNJKÉ‰•IMOOL	‰‘
ËÓËËKÓÊÛ

J‘ÊŒKÊØÊ
J‘ÊŒKKŠ_ZYŠÊˆÙÙ™™™ˆ‹MML
KÊY›ÜŠ]OLÕOMÕJÊÊ^Û]UJKÌM[
ŠJËXÊŠJŒÌNÚÊILÓNˆˆÙ™˜L‹JŠJÌK‹‹ŠÜŠ
JŒLKJ_Xœ™XZßXØ\ÙHšÚ]\ÈŽžÙ›ÜŠ]KLNÓLNÓ
ÊÊ^Û]OS
ŒNKS
ŒÌËLLMKS
“
ŒÍÊÓ
ËSOOLÔÎ“OOLOÓNŽÒJ‹KLŒK‹‹ŠKÊËKLŒK‹
KÊ‹JÎKN‹LKL
NÙ›ÜŠ]ÈÙ–ËLKWJZYŠŠ‹ÕJÌŒN—KÕJÍKN
ÑÊŒN—KÕJÌÎKNŠÌ×JKŠËÕJÍ‹NŠÑÊ×KÕJÌNLLKŠÑÊ—KÕJÌLM‹ŠÑÊŒNJKÊKMM‹ŠÑÊŽ
KÊKKMKM‹ŠÑÊŒL‹JKÊY›ÜŠ]ÏLÓÏNÓÊÊÊQ
ÉLÞ™ËÕJÍÊÓÊL‹ŠÑÊ—KÕJÍ
ÓÊNKŠÑÊŽWKJNÜÉ‰‘
ËÕKLŒK—KÕKLMN—KÊ_Xœ™XZßXØ\ÙHšÝ\™Û\ÜÈŽžÒJËL‹ÌÊK
ËLËÍŠK
ËLÍ‹ÊK
ËM‹ÍŠNÛ]\ÏÌÌŒLÙ›ÜŠ]OLÕOÕJÊÊ^Û]UJKÓJJÌJJKÓÞŠILÈˆÙ™˜™MLÈŽ›KÌLKKÛ
ŠJŒ‹MÊŠJŒ—KÛ

JŒ‹MÊ
JŒ—JKÉ‰J˜˜[‹Ë
ŠJŒÌ‹LÊŠJŒÌ‹‹Š_PJ˜ÛÛ™H‹ËËËÌÊK
KÌÍËKÌM‹KKJNÙ›ÜŠ]OLÕOŽÕJÊÊ^Û]UJKÍŽÑ
‹Û
ŠJŒÌKL‹ÊŠJŒÌWKÛ
ŠJŒÌKL‹ÊŠJŒÌWKËJKÊK
ŠJŒÌKLÊŠJŒÌKJ_PJ˜ÛÛ™H‹ËLLKMKJKÊKLŒJNØœ™XZßXØ\ÙH›[ÝŽžÒJËJKÊKŒ‹ËŽKÊKÊËËJNÙ›ÜŠ]Ù–ËLKWJ^Ñ
ËÌKKÓ
ŒM‹LKKKŒÊKÊK
ŒM‹LKÊNÙ›ÜŠ]HÙ–ËLKWJ^Û]J‹ËÊOO–Ó
‘‹ŠÕJ‘Ë×KMLJÌMÊ•NÚYŠŠŠ
KŠKMKMJKŠ‹MÊKŠKLMJKŠ
‹‹ŒJKËJKŠŠKŠKŠËËJKŠNL
KŠLËKLL
KŠ
‹‹ŒLJKËÊKÊË‹‹“Š
‹‹ŒLŠKKL
KÊK‹‹“Š
‹‹ŒMJK‹ËÊKÊY›ÜŠ]LÑŽÑŠÊÊPJ˜˜[‹K‹‹“Š
‘‹ÎÊ‘‹LJK‹‹Š__Xœ™XZß__YÛØ˜[\Ëœ\˜]QXÚÓ^[Ý]]YÎÙÛØ˜[\Ëœ\˜]Q›Y]^[Ý]UÎÝ˜\žÜÚ[Ž‘™KÛÜÎ™Ü\Ø‹\Ý˜œ‹][ŒŽ•TËÝÎ‘”ËXœÎ”ÝX^’ÝZ[Ž”‹N˜Ú_OSX]›ÏLŠ˜ÚK˜ÏJ‹‹›ŠOO›™]ÈJ‹‹›ŠK˜O[O›™]È™JŠKSÏ^Ø›Þ›™]È[‹˜[›™]ÈÛŠK
K›Ý[™›™]ÈÛŠKJKÞ[[™\Ž›™]È
KKKL
KÛÛ™N›™]ÈZJKKJK›ÛÙŽ›™]ÈZJKKKLKÚKÍ
KÛY™Ž›™]È
ÎKKK
_K]O[™]È
Ý™\^ÛÛÜœÎˆL›]ÚY[™ÎˆLÚYNœÝJKOT]K˜ÛÛ™J
NÖK™›]ÚY[™ÏHLNÝ˜\ˆO^Ý˜[YNŒKÝO^Ý˜[YN™˜ÊLYM
_KOT]K˜ÛÛ™J
KZ^Ý˜[YN™˜Ê
_NÚK›Û™Y›Ü™PÛÛ\[O[OžÛ‹[šY›Ü›\Ë™ÝX\™UÝK‹[šY›Ü›\Ë™›ØÝ\ÏRZ‹[šY›Ü›\Ë˜œ\ÚX\V]K‹[šY›Ü›\Ë˜ÛØÚÏZK‹™\^ÚY\X˜\žZ[™È™XÌÈÝ\™˜XÙNÂ˜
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
_NÙ[˜Ý[ÛˆÓÊ
^Û]O[™]ÈZ[\œ˜^JŒŒM
K\˜[™
M
KOQ›Ø]Ì\œ˜^K™œ›ÛJÛ[™ÝŒMŠŒMŸK

OO

JNÙ›ÜŠ]LÜMŽÜŠÊÊY›ÜŠ]ÏLÜÏMŽÜÊÊÊ^Û]OM
ŠŠŒMŠÜÊNÙ›ÜŠ]ÏLØÏØÊÊÊ^Û]NË\Ê›ÌM‹\Š›ÌM‹SX]™›ÛÜŠ
KOSX]™›ÛÜŠ
KJKŠOOšVÊJÛ
I[
ÊŠÛ
I[
ŒMŠØÊKÏZY‹OY]KYÊ™ÊŠËLŠ™ÊK[J›JŠËLŠ›JNÙVØJØ×OLMJŠ
K^
JŠ
KXŠJœ
‹JJØŠœ
ŠÌKJJJÞ
Š
KXŠJœ
‹JÌJJØŠœ
ŠÌKJÌJJJ__[]Ï[™]È›ÊKM‹MŠNÜ™]\›ˆË›XYÑš[\YÚKË›Z[‘š[\S›ËËÜ˜\Ï[ËÜ˜\XÜ‹Ë™Ù[™\˜]SZ\X\ÏHLË›™YYÕ\]OHLÝ˜[YN›ß_]˜\ˆ]OPÓÊ
K[OT]K˜ÛÛ™J
NÕ[K›Û™Y›Ü™PÛÛ\[O[OžÚK›Û™Y›Ü™PÛÛ\[JŠK‹[šY›Ü›\Ë™Ü˜Z[V]K‹™œ˜YÛY[ÚY\X[šY›Ü›HØ[\\Œ‘Ü˜Z[ŽÂ˜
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
_NÝ˜\ˆ[™]È›Ê™]ÈZ[\œ˜^J
KKJNÔ‹›™YYÕ\]OHLÖK›Û™Y›Ü™PÛÛ\[OY[˜Ý[ÛŠŠ^Û‹[šY›Ü›\Ë™Ü˜Z[V]K‹[šY›Ü›\Ëœ›Ý]\Ï^Ý˜[YN\Ë\Ù\‘]Kœ›Ý]\ßŸK‹[šY›Ü›\Ë˜Ù[^Ý˜[YN\Ë\Ù\‘]K˜Ù[™]ÈY_K‹[šY›Ü›\Ë˜ÛØÚÏZK‹™\^ÚY\X˜\žZ[™È™XÌÈØØ[ÜÎÈ˜\žZ[™È™XÌˆÚÜ™NÂ˜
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
_NÝ˜\ˆ\Ï\“JØØ][Û‹œÙX\˜Ú
K]O\ÔWÊÝØ]Ú•ÝK›ØÝ\Î’ZÚ[™šKÜ˜Z[Ž–]K›[šÔ›ØY”‹YÚ[™Î’\ßJN›[Ü	‰ŠK›Û™Y›Ü™PÛÛ\[O\]K˜Z[

K[K›Û™Y›Ü™PÛÛ\[O\]K˜ÛY™œËK›Û™Y›Ü™PÛÛ\[O\]K›[™
NÝ˜\ˆ[Ï[™]È‹ÏY˜ÊK
K›OY˜Ê
KØ[™]ÈX\Ù[˜Ý[ÛˆJŠ^Ü™]\›ˆ‹š\ÐÛÛÜÛŽŠØ‹š\ÊŠ_Ø‹œÙ]
‹˜JŠJKØ‹™Ù]
ŠJ_]˜\ˆÏXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\ËœV×K\Ë˜ÏV×K\Ë›OV×_\\Ú
KKÊ^Ý\Ëœœ\Ú
KJK\Ë˜Ëœ\Ú
Ëœ‹Ë™ËË˜ŠK	‰\Ë›Kœ\Ú
Ë›X]ÏÕÞJÊJ_]šJKKÊ^Û][JÊNÙ›ÜŠ]ÈÙ–ÙKWJ]\Ëœ\Ú
‹‹œËŠ_\\
KKË‹ËKËL
^Û]QSÖÙWKZš[™^Z˜]šX]\ËœÜÚ][Û‹O[J
NÒ[ËœÜÚ][Û‹œÙ]
KËŠK[ËœØØ[KœÙ]
ËKÊK\[ÙˆOH›[X™\ˆÒ[Ëœ›Ý][Û‹œÙ]

N’[Ëœ]X]\›š[Û‹˜ÛÜJ
K[Ë\]SX]š^

NÛ]YÙ˜ÛÝ[™‹˜ÛÝ[Ù›ÜŠ]ÏLÙÏÙÊÊÊ^›K™œ›ÛPY™™\]šX]J‹Ù™Ù]
ÊN™ÊK˜\SX]š^
[Ë›X]š^
K\Ëœ\Ú
›Kž›KžK›Kž‹J_X˜\ŠKKÊ^Û]Y˜Ê‹‹šJKœÝXŠ˜Ê‹‹
JKÏ\‹›[™Ý

NÝ\Ëœ\
˜Þ[[™\ˆ‹K
ÌJÚVÌJKÌ‹
ÌWJÚVÌWJKÌ‹
Ì—JÚVÌ—JKÌ‹ËËË™]È]

KœÙ]œ›ÛU[š]™XÝÜœÊË‹››Ü›X[^™J
JJ_Yš[š\Ú
OT]J^Û][™]È™NÝœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J\ËœÊJKœÙ]]šX]J˜ÛÛÜˆ‹™]È™J\Ë˜ËÊJK	‰œÙ]]šX]J›X]‹™]È™J\Ë›KJJK\ËœÜ˜^\É‰ŠœÙ]]šX]J]ˆ‹™]È™J×Ê\ÊKŠJKO[ŠJJK˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]O[™]ÈYJJNÜ™]\›ˆK˜Ø\ÝÚYÝÏZKœ™XÙZ]™TÚYÝÏHL__KØXÛ\ÜÈ^[™ÈÛÛ™Y›Ü™PÛÛ\[JJ^ÙK™œ˜YÛY[ÚY\YK™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[ˆ‹ˆ™XÌÈ^YQ\[›Ü›X[^™J•šY]ÔÜÚ][ÛŠNÂˆ›Ø]Ü˜^š[™ÏLK‹XXœÊÝ
›Ü›X[^YQ\ŠJNÂˆ›Ø]\YÚKJËJ™Ý
›Ü›X[X]ÊšY]ÓX]š^
J™XÌÊ‹K‹ŠJNÂˆ™XÌÈÚY[[Z^
™XÌÊMÍËKŠK™XÌÊK‹ŽËNJK\YÚ
NÂˆÝ]ÛÚ[™ÓYÚ
Ï\ÚY[Š™Ü˜^š[™Ê™Ü˜^š[™ÊŠŒ
ËŒÌŠ\YÚ
JŠ™Y›XÝYYÚš[™\™XÝY™\ÙJËŒÍJœ™Y›XÝYYÚ™\™XÝY™\ÙJNÂˆÚ[˜ÛYHÜ\]YWÙœ˜YÛY[˜
__KÔÏ[™]ÈØŠÝ™\^ÛÛÜœÎˆLÚYNœÝJKœÏXÛ\ÜÈ^[™ÈÞÜÝ]XÈZ[Y[ÜOH\ÜÝ]XÈ™X[[ÜO\Ùš[š\Ú
OQÔÊ^Û]\Ý\\‹™š[š\Ú
JKO]™Ù[ÛY]žKÏZK˜]šX]\ËœÜÚ][Û‹˜\œ˜^KZK˜]šX]\Ë››Ü›X[˜\œ˜^KÏZO“X]š[][
X]œ›Ý[™
ÖÚJYLÊKÌÎMŒLÊW“X]š[][
X]œ›Ý[™
ÖÚ
ÌWJYLÊKNLÍMŒÊW“X]š[][
X]œ›Ý[™
ÖÚ
Ì—JYLÊKÍLÎLJKO[™]È[Ì\œ˜^JË›[™ÝÌÊKÏ[™]ÈX\\‹œÛXÙJ
NÙ›ÜŠ]LÚË›[™ÝÚ
ÏLÊ^Û]\Ê
NØVÚÌ×OXË™Ù]

OÏËLKËœÙ]

_Y›ÜŠ]LÚ‹›[™ÝÚ
ÏLÊ^Û]LLOLÙ›ÜŠ]ÏXË™Ù]
Ê
JNÙÏLÙÏXVÙËÌ×JTÝ
ÖÚK[ÖÙ×JJÔÝ
ÖÚ
ÌWK[ÖÙÊÌWJJÔÝ
ÖÚ
Ì—K[ÖÙÊÌ—JOYKMÚJ›Ù×JÛÚ
ÌWJ›ÙÊÌWJÛÚ
Ì—J›ÙÊÌ—OM

Ï[Ù×KŠÏ[ÙÊÌWKJÏ[ÙÊÌ—JNÛ]LKÊØŠ
™
ÙŠ™ŠÝJJ_JNÜ–ÚOY
œ–Ú
ÌWOYŠœ–Ú
Ì—O]Jœ\™]\›ˆ_K[OŠRÝ
ŠKŠJKŠ›ŠŠËLŠ›ŠJK›OLÎXOLLŽÙ[˜Ý[ÛˆXŠ‹K
^Û]O[‹šY
‹ŽLÌ‹ÏYJ‹ŒŠÚK]
‹ŒKZKÏQ™JK
›ÊÑ™JŠŒKÊJJ™
‹KÊ‘™JÊJKOQ™JÊ‹ÊÜŠ‹LJJÙ
Š‹Ž[Ê‹ŒŒŠJÜÊ‹ËÏQ™JŒM
™JÚJJ™

‹ŒLŠJËJ™
J‹ŒŒ‹]
‹ŒN
KQ™JŒ
™JËŒÊ
ÚJJÑ™J
‹ŒJÚJKZ

JËŒÊJ‹JKZ

œŠK
KLLŒ
KÍL
KŽÜÝÚ]Ú
‹œ™[YYŠ^ØØ\ÙH™Ü˜\ÜÛ[™Ž™LÊÌŒ
‘™JÊ‹ŽJJÌM
™
Š‹ŽN
JÎJœÎØœ™XZÎØØ\ÙH™\ÝX\žHŽ™N
ÌLJš
Í
›Øœ™XZÎØØ\ÙH˜˜Y[™ÈŽ™LM
š

KKŒÊJŒ‹ŒŠJÍMÊš

KLKŒJJŒÊJÌÍ
œÎØœ™XZÎØØ\ÙH™ÛXÚY\ˆŽ™M
š
ÎLÊš

Ý
™JÊ‹M
ÜŠ‹ŒŠJKKJJŒÊNØœ™XZÎØØ\ÙHœ˜]š[™HŽ™LMŠš
Ý
™JMJ›ÊËŒJ‘™JŠJJJŒKJJÌŠœÎØœ™XZÎØØ\ÙHšÛÜ™\ÈŽ™LŒJš
ÌM
š

KLKŒÌŠJŒ‹ÊNØœ™XZÎØØ\ÙH˜ÛÜ™[\˜HŽ™M
š
ÍJŠ
JÌKŒŠJÚ
JËŒŠJÚ
KKŽ
JJÎŠ”Ý

NØœ™XZÎØØ\ÙH›[Y\ÝÛ™HŽ™NL
š
Í
š

K
JŒKÊNØœ™XZÎØØ\ÙH˜[[™HŽ™J‹\OOOHœšYÙHÍŒÍŒ
Jš
š
ÍŽ
”Ý

NØœ™XZÎØØ\ÙHšØ\œÝŽ™L
š

KKŽM
JŒKŽJJÍŒ
š
ÍŠœÎØœ™XZÎØØ\ÙHX›HŽ™LLJš

JËN
JŒ‹ŒJJÎN
š

KLKŒLŠJŒKŠNØœ™XZÎØØ\ÙH˜Ü˜]\ˆŽ™LŒ
‘”ÊÝ
KTÝ
œŠKÛ‹ËÛ‹š
KKŒÍŠËŒJœÊJKÊKŠJÍLŠšØœ™XZÎØØ\ÙH\œ˜XÙHŽ™MÊŠ
JŒŠÌ‹ŒÊJÚ
JŒŠËŒÊJÚ
JŒ‹LKÊJJÌŒJœÎØœ™XZÎØØ\ÙH™›]Ž™LÎØœ™XZÎØØ\ÙH›YÛÛÛˆŽ™LÌ
š
Î
š
KLKŒLŠNØœ™XZÎØØ\ÙH™[™\ÈŽ™LÌJŠJÑ™JŠŒ‹Ž
Ñ™JŠ›ÊJJJÎŠšØœ™XZÎÙY˜][™LLÌ
š
ÍŠœß[]ORœÊ‹K
KTÝ
™JÊŒKŒÊÜÊË
›
JNÜ™]\›ˆŠÏ]K™\šÊŠN
œ
œLMÊÌM
˜ÊJÝKœ™Y
ŽLŠ‘”ÊŠJÝK›XYÚXÊŠÌŠÌŽJœÊÌN
›
K‹˜[Y[‰‰ŠŠ[‹˜[Y[OOHœÝÛ™HŸ‹˜[Y[OOHœÚØX\šHËM‹ÍÊKŒJÒÝ
ŠÌLŠJ™
ÍJ˜ÊÊ‹\OOOHœÚÞHÛ‹˜[Y[ÌNLŒÌNŒ
_Y[˜Ý[ÛˆØŠ‹KJ^ÚYŠO
\™]\›ˆÝ
M‹J‹ŒMŠNÛ]Ï[‹™›Ü™\ÜÔÜ[ÏÚ

ÌŒËTÝ
K[Ëž
JKÍ
Jš

ÌNKTÝ
[ËžŠJKÍŠJš

KNJKÍŠNŒÚYŠLJ\™]\›ˆÎÛ]ÏTŠ‹\OOOHœÚÞHÍLÍNŒÌKŠ‹Ë‹š
J‹NJKOPXŠ‹K
KÏLLÙ›ÜŠ]ˆÙˆ‹™\ÝšXÝÊ^ÚYŠOO[ßÝ
‹žYJOŒÌÝ
‹ž‹]
OŒÌ
XÛÛ[YNÚYŠ‹šÚ[™OOHØ\™Š^Û]ÏYKY‹žO]Y‹ž‹SX]›X^
X]˜XœÊÊ™‹™‹[J™‹™
KX]˜XœÊÊ™‹™
ÛJ™‹™ŠKY‹™[™ÌŠNÚYŠMJ^Ù‹›]™[ÏÏPXŠ‹‹ž‹žŠNÛ]Z

MKXŠKÎŠNØÊZ

‹MNJKÍL
KJÏJ‹›]™[XJJžXÛÛ[Y_[]OY‹šÚ[™OOH˜Ø\][ÒÝ
Ý
‹žYJKÝ
‹ž‹]
JN˜œŠ‹žYK‹ž‹]
NÚYŠ‹šÚ[™OOHœÜŠ^ÚYŠOMJ\™]\›ˆŠKJ‹ŒJJØJš

KLLÌ
KÌNM
Jš

KMŠKÌÌJNØJZ

KLLÌ
KÌNM
NØÛÛ[Y_ZYŠOLÌ
XÛÛ[YNÙ‹›]™[OO]›ÚY	‰Š‹›]™[PXŠ‹‹ž‹žŠJNÛ]Y‹šÚ[™OOHÝÛˆ‰‰–È˜[™X[ˆ‹šÚY\ˆ‹œYX›È—Kš[˜ÛY\Ê‹˜Ý[\™JOÌÊŠ

Y‹ž‹LÌŠKÌL
KZ

‹ž‹]LÌŠKÌL
JNŒÚYŠ‹šÚ[™OOH™›ÜŸ‹šÚ[™OOH˜Ø\ÝHŸ‹šÚ[™OOHœÝYÙHŠ^Û]ÏRÝ
Ý
KY‹ž
KNM‹Ý
Y‹žŠKJ‹šÚ[™OOH˜Ø\ÝHÌLŽLŠJKOZ
KYËÍJJš

KN
KÍŒŠNÛO˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
š

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏ[KY‹˜™[˜Ú
_ZYŠ‹šÚ[™OOHÝÛˆŸ‹šÚ[™OOH™˜\›HŸ‹šÚ[™OOH˜Ù[\ˆ‰‰–ÈÝÛˆ‹˜Ø[˜[‹™\Ù\‹œØZÝ\˜H—Kš[˜ÛY\Ê‹\JJ^Û]ÏTÝ
KY‹ž
KOTÝ
Y‹žŠKY‹šÚ[™OOH˜Ù[\ˆ‹TŠ‹Ë‹š
OLOXÒÝ
ËJ‹\OOOH˜Ø[˜[ÌNNŒMŒ
KKLNLJN™‹šÚ[™OOH™˜\›HÒÝ
ËJKNMŽ’Ý
Ý
ËJKJÍÍŽŒML
KŠËJKMÌÊKZ
K^KÊÍŽÊJJš

KN
KÍŒŠNÝ˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
š

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏ]‹Y‹˜™[˜Ú
Ü
_ZYŠ‹\OOOHœÚÞH‰‰–Èš\œ‹šÚ]\È‹™˜[È—Kš[˜ÛY\Ê‹šÚ[™
J^Û]ÏRÝ
Ý
KY‹ž
KMÌËÝ
Y‹ž‹MM
KLLÊKOZ
KYËÎLŠJš

KN
KÎM
NÛO˜É‰Š‹˜™[˜ÚÏÏY‹›]™[
š

ÛØ\Ý\Ý[˜ÙJ‹‹ž‹žŠKMŠKÜÊKÏ[KY‹˜™[˜Ú
_XJÏJ‹›]™[
ÜXJJš

Ì]JKÊ‹šÚ[™OOH˜Ø\][ÌLLŒMMJJ_[]XJš

KMŠKÜÊKTŠKJ‹ŒLŠJÚ
ÊZ
J˜ÎÜ™]\›ˆ
ÊËY
JœŸY[˜Ý[Ûˆ›Ê‹KJ^Û]ÏSX]™›ÛÜŠKØXJJ˜XKSX]™›ÛÜŠØXJJ˜XKÏJK[ÊKØXKOJ\ŠKØXKÏJ‹JOOšØŠ‹‹KÛØ\Ý\Ý[˜ÙJ‹‹JJKXÊËŠKXÊÊØXKŠØXJK\Ï˜OØÊÊØXKŠN˜ÊËŠØXJNÜ™]\›ˆI‰ŠVÌOJÏ˜OÙ[šY
KØXKVÌWOJÏ˜OÚY™[
KØXJKÝ
Œ
ŠKRÝ
ËJJJÚ
”ŠËJJÔÝ
ËXJJ™
_Y[˜Ý[Ûˆ›Ê‹K
^ÚYŠ[Š\™]\›ˆÚYŠ]X^J‹K[‹ž[‹žJJ\™]\›ˆ‹NÛ]O[›Ê‹K[‹ž[‹žJJÚÚ
‹K
NÚYŠ‹\OOOHœšYÙHŠY›ÜŠ]ÈÙˆÓÊ[ÈOO[‰‰”Ý
K[Ëž
OKŒJ›ËÉ‰”Ý
[ËžJOKŒJ›Ëš	‰˜ÛØ\Ý\Ý[˜ÙJËK[Ëž[ËžJOL	‰ŠORÝ
K›ÊËK[Ëž[ËžJJJNÜ™]\›ˆ_]˜\ˆÓÏ]ÛÜ›Ë™š[\ŠO›‹\OOOHœšYÙHŠKÏ^Ü˜Z\šYN–ÈˆÎÎYLÎ‹ˆÙXXÙM™H‹ˆÎXÍÌM—KØ]˜[›˜N–ÈˆØNŒÙH‹ˆÙ™™M˜È‹ˆÎMÍH—KX\œÚ–ÈˆÌŽNLŽÈ‹ˆÍ˜ØLMMˆ‹ˆÌÎMYŒˆ—K˜[X›ÛÎ–ÈˆÌÎNMH‹ˆØÙÈ‹ˆÍŽŒÈ—K[™˜N–ÈˆÎLXÎ‹ˆÙŒYŒÙ˜È‹ˆÍNÍNNH—KY\ØN–ÈˆØÙMLÍH‹ˆÙYXNMLÈ‹ˆÎL™LÍH—KÛÝYÛÛÙ–ÈˆÌŒMÎMY‹ˆÎØXMH‹ˆÍLŒÈ—KÞ\™\ÜÎ–ÈˆÎØXMN‹ˆÙØØNÈ‹ˆØŒÎMMØÈ—KØZÝ\˜N–ÈˆÍÎ˜ŒH‹ˆØY˜ÙMˆ‹ˆÍÍMÍH—K[N–ÈˆÍMŽH‹ˆÎL™È‹ˆÍ™MÍMˆ—KÚÞN–ÈˆÎ˜Í‹ˆÙX™NÈ‹ˆÍÍLŽH—KÝÛŽ–ÈˆÍY‹ˆØYYH‹ˆÍÎMŒÍYˆ—K›Ü™\Ý–ÈˆÌØÍMH‹ˆÍÎ˜LÙH‹ˆÍMMˆ—KØ[˜[–ÈˆÍØMH‹ˆÎYØMŒÈ‹ˆÎÍŒLÈ—KÛÜ˜[–ÈˆÍL˜˜˜Y‹ˆÎL˜È‹ˆØMÍØLˆ—KÛ›ÝÎ–ÈˆØ™˜È‹ˆÙ™™Ž™ˆ‹ˆÍMŽNMÈ—K[™N–ÈˆÌÙ˜ˆ‹ˆÎ˜MLÈ‹ˆÍMMÎH—KÜž\Ý[–ÈˆÎŽY‹ˆØ™™NÈ‹ˆÍXÍNH—K›ÛØ[›Î–ÈˆÍL™È‹ˆØYMMˆ‹ˆÍŒŒØˆ—K\Ù\–ÈˆÙXŽLLÈ‹ˆÙ™™LÎM‹ˆØLMÎ—KØXÝ\Î–ÈˆÙÌ‹ˆÙ™™MÍH‹ˆÎMÍÌÙH—KÜÜ™N–ÈˆÍŒNŽM‹ˆÎMÙØˆ‹ˆÍÙ˜È—KšYÙN–ÈˆØMÎLÌH‹ˆÙMÎMH‹ˆÍŒŒŽLÍˆ—_NÙ[˜Ý[Ûˆ“Ê‹KJ^Û]ÏZOÌÌŽŽ[ÊÌKÏP›KÛËOYJ›KÏ]
›KV×KV×KV×KV×KÝK×OQÖÛ‹˜š[ÛYWK›X\
JKO[J‹\OOOHœÛ›ÝÈÈˆÙLY˜Ù™ˆŽ›‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙHÈˆÎLÌÎÌHŽˆˆÙ™™ŽˆŠK[™]È™KKLLÙ›ÜŠ]OLÓO[ÎÓJÊÊY›ÜŠ]ÏLÔÏ[ÎÔÊÊÊ^Û]XJÔÊœËOXÊÓJœËÏXÛØ\Ý\Ý[˜ÙJ‹JKOZØŠ‹KÊNÞRÝ
JNÛ]ÏKJËŒÊ‘™J
‹ŒLÊÛ‹šY
J™
J‹ŒLJJËŒNJ‘™J
‹ŒPJ‹ŒN
NØ‹˜ÛÜJJK›\œ
ÊK›\œ
Ë

KJ‹\OOOHœÚÞHÍMNŒLJJKÌLMŠJ‹ŽM
K‹œ™[YYOOH˜[[™H‰‰›‹\HOOHœšYÙH‰‰˜‹›\œ
JˆÙN˜Y™ˆŠK

KLÌŒŠKÎ
JNÛ]RœÊ‹JNÚYŠ‹›\œ
œÝÛ™KœÝÙ\ŠŠŒ
ËŒŒÊšÊJK›][\TØØ[\ŠKKÊ•™\šÊKœ™Y‹ŒI‰˜‹›\œ
™ÛÝËŒÊ•œ™Y
š

™J
‹ŒÌJÑ™JŒNJJJÐJ‹ŒŒÊKKŽ
JŽJJK‹›\œ
KKZ

ËLÌŠKÍJJKœ\Ú
KJKœ\Ú
‹œ‹‹™Ë‹˜ŠKœ\Ú
Ë‹œ]š[™ÊÊÑ›JŠOÎ‘ŠŠOÌMŽŒŒ
JKÉ‰“J^Û]ÏTÊÓJœŽÙ‹œ\Ú
Ë\‹LKËLKËËË\‹Ë\‹LJ__ZYŠL
\™]\›ˆ[Ù›ÜŠ]OLÓOÎÓJÊÊY›ÜŠ]ÔË[Ù–ÖÓKWKÓJœ‹—KÛÊœŠÓKWKÓJœŠÛË—WJ^Û]O[›[™ÝÌÎÙ›ÜŠ]ÈÙ–ÔËÊÔJ[œ\Ú
ÌÊ—×KÌÊ—ÊÌWKLLLÌÊ—ÊÌ—JKœ\Ú
‹‹šœÛXÙJÊŒËÊŒÊÌÊJKœ\Ú
×ÊŒ—K×ÊŒŠÌWJNÙ‹œ\Ú
ËÊÔKKJÌKÊÔ
_[]O[™]È™NÙ›ÜŠ]ÓKË[Ù–ÖÈœÜÚ][Ûˆ‹×KÈ˜ÛÛÜˆ‹×KÈ]ˆ‹—WJ^KœÙ]]šX]JK™]È™JË
JNÞKœÙ][™^
ŠKK˜ÛÛ\]U™\^›Ü›X[Ê
NÛ]VNÚYŠ‹œ›ØYË›[™Ý	‰œ›ØY\Ý[˜ÙJ‹JÌNL‹ÊÌNLŠOŽJ^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
˜Ø[˜\ÈŠNÓKÚYSKšZYÚZOÌÎŽMŽÛ]ÏSK™Ù]ÛÛ^
Œ™ŠNÔËœØØ[JKÚYÌÎKÚYÌÎ
KË˜[œÛ]JXKXÊKË›[™UÚYLLKËœÝ›ÚÙTÝ[OHÚ]H‹˜]Ô›Ý]\ÊËŠKVK˜ÛÛ™J
K‹›Û™Y›Ü™PÛÛ\[OVK›Û™Y›Ü™PÛÛ\[NÛ][™]ÈÊJNÔ™›\OHLK‹\Ù\‘]O^Ü›Ý]\Î”Ù[›™]ÈYJKÊ__[]Ï[™]ÈYJKŠNÜ™]\›ˆËœ™XÙZ]™TÚYÝÏZKßY[˜Ý[ÛˆÊ‹KKËŠ^Û]ÏYJÌŠ›ËO]
ÌM
›ÎÚYŠ
[‹˜˜\ŠˆÎMÌŽ‹ÙKLKWKÙKKŒÊ›Ë
ÍŠ›ËWKÎ
›ÊK‹˜˜\ŠˆØMÍÌÍH‹ÙKKŒÊ›Ë
ÍŠ›ËWKÜËKWKŒJ›ÊNÙ[Ù^ÐJ‹Kœ[H‹LÙKWKËX]™›ÛÜŠJÚJJNÙ›ÜŠ]ÏLØÏLØÊÊÊ\Š
NÜ™]\›ŸY›ÜŠ]ÏLØÏLØÊÊÊ^Û]XÊŒ‹JÊÜŠ
JJJ›ËJÉLÌNŒËŠJ›ËVÜÊÙ

Jš
‹MJÙJÑ™J
Jš
‹MKOVÜÊÙ

JšJÙLËŽ
›ËJÑ™J
JšNÙ›ÜŠ]Ù–ËLKWJ^Û]ÏVÙ–ÌKQ™J
Jœ
ŒKÊ›Ë–ÌWKLKŒÊ›Ë–Ì—JÙ

Jœ
ŒKÊ›×KO\ŒØÉLÈˆÍNYLÌÈŽˆˆÎLØÎLÍˆŽ˜ÉLÈˆÌMÍÍMHŽˆˆÍLXŽMÈŽÛ‹šJÜËKWK‹ËJK‹šJË‹KJNÙ›ÜŠ]LNØØŠÊÊ^Û]X‹ÎO\
›ÊŠKŒŠÌKJ‘™J
˜ÚJJKJËKÊOO–ÜÊÙ

JÊšQ™J
J“KJÙ
‘™JÊ˜ÚJKTÊ›ÊÝÊŠLËŽ
›ÊKJÑ™J
JÊš
Ù

J“WNÛ‹šJŠKŒK
KŠ
ËŒK
KŠ
ËŒM‹KŠÑ™JŠJ‹JKJ___Y›ÜŠ]ÏLØÏÎØÊÊÊ[‹œ\
˜˜[‹ˆÎLÈ‹ÊÙ
ÊŒŠJ›ËK[ËJÑ™JÊŒŠJ›ËËËÊ_Y[˜Ý[ÛˆXŠ‹KKËŠ^Û]ÜËK×OTJJNÛ‹˜›ØÚÜËœ\Ú
ÝËÊœŠÌWJNÛ]J‹KËKŠOO›‹œ\

ÙŠœ‹JÝJœ‹ÊÜ
œ‹Êœ‹Jœ‹ŠœŠNÙ›ÜŠ]LÚNÚ
ÊÊ[
˜Þ[[™\ˆ‹	LØÎœËÊÚ
ËËZ
‹‹ËŒKËZ
‹ŠNÛ
˜Þ[[™\ˆ‹ˆÌLÎÈ‹ÍKË‹ÊK
˜Þ[[™\ˆ‹ˆÙ™™LÍØH‹ÎKŒ‹ËŒŠNÙ›ÜŠ]LÚ›ÎÚ
ÏXÚKÍ
[
˜Þ[[™\ˆ‹ˆÌŽÍMH‹
™

KÎK
‘™J
KŒŽËŒŽ
NÛ
˜ÛÛ™H‹K‹‹ËË‹ÊK
˜Þ[[™\ˆ‹ˆÍŒMÈ‹LKŒŒËŒŒÊK‹šJÝJÍMJœ‹×KÝ
ÌLJœ‹JÍLÊœ‹×KÝJÍL
œ‹×KˆÙÎŒˆŠNÙ›ÜŠ]LÚÎÚ
ÊÊ[
˜›Þ‹ˆÌMH‹ÊÚ
ŒM‹ŽKZ
ŒKŒN‹J_Y[˜Ý[ÛˆSÊ‹KKËŠ^ÜÝÚ]Ú
K\J^ØØ\ÙHÝÛˆŽ˜Ø\ÙHœ[HŽ“XŠ‹KKËKšYOOLÌKŒŽŒJNØœ™XZÎØØ\ÙH˜Ø[˜[Ž›‹˜›ØÚÜËœ\Ú
ÝËWJNÙ›ÜŠ]ÏLÜÏÜÊÊÊ^Û]OM\ÊŒLÏZJÜÊŒLŽÛ‹œ\
˜Þ[[™\ˆ‹ˆÙM˜MÌˆ‹ÊÍËKLËJK‹œ\
˜Þ[[™\ˆ‹ˆÙ™™Œ˜Ù‹ÊÌLËJÌK‹JÌJK‹œ\
˜Þ[[™\ˆ‹ˆÌÌÙ™Yˆ‹ÊÌLKËK‹JNÙ›ÜŠ]LÛ›ÎÛ
ÏXÚKÍ
[‹˜˜\ŠˆÍLXÙ™YH‹Ý
Ù

J˜KÊÌLKÊÑ™J
J˜WKÝ
Ù

JŠJÍŠKËL‹ÊÑ™J
JŠJÍŠWK‹Ž
_Y›ÜŠ]ÏLÜÏÎÜÊÊÊ^Û]OM\ÊŒLÙ›ÜŠ]ÏLØÏ›ÎØÊÏXÚKÌMŠ^Û]]
Ñ™JÊËŒJJ˜K[ÊÙ
ÊËŒJJ˜NÛ‹œ\
˜Þ[[™\ˆ‹ˆÙMMH‹JÜÊŒLŠÍKŒMKLKŒMJK‹œ\
˜˜[‹ˆÙ™™YXLÈ‹JÜÊŒLŠÌLK‹KKKŠ__Y›ÜŠ]ÏXÚKÎÜÏ›ÎÜÊÏXÚKÍ
^Û]O]
Ñ™JÊJLKÏ[ÊÙ
ÊJLNÛ‹œ\
˜Þ[[™\ˆ‹ˆÙ™™˜Y‹KJÍKËKŒKJK‹œ\
˜Þ[[™\ˆ‹ˆÍØMŒÍˆ‹KJÌLËËKŒ‹‹KŒŠK‹œ\
˜ÛÛ™H‹ˆÌŒØLH‹KJÌŒË‹LŠK‹œ\
˜˜[‹ˆÙ™˜ÙH‹KJÌKËKKJ_SXŠ‹KJÍËËÍ
NØœ™XZÎØØ\ÙH›ÛØ[›ÈŽžÛ‹˜›ØÚÜËœ\Ú
ÝËÍ—JNÛ]ÏV×NÙ›ÜŠ]OLØOÎØJÊÊ^Û]ÏV×NÙ›ÜŠ]LÛÍŽÛ
ÊÊ^Û][
’›ËÌÍŠËŒÎJ‘™J
ØJKVÍÍ‹NKÌKMKVØWJŠJËŒÊ™

ÊJËŒÍŠ‘™J
JØJ‹ŒJJNØËœ\Ú
Ý
Ñ™J
J™JÖËLMËNÎKŒ‹KÌ‹Ì—VØWJÊOÌœŠ
JÊKÊÙ

J™J_\Ëœ\Ú
Ê_Y›ÜŠ]OLNØOÎØJÊÊY›ÜŠ]ÏLØÏÍŽØÊÊÊ^Û]JÊÌJILÍ‹\ÖØKLWVØ×K\ÖØKLWVÛK\ÖØWVÛKO\ÖØWVØ×KXOOOMÈˆÙ™˜™ÍHŽ˜OOOMOÈˆÙMÌXÈŽ–ÈˆÍMLÍÍ‹ˆÍLÍH‹ˆÍÌÈ‹ˆÍŒŒÍÈ—VÓX]™›ÛÜŠŠ
J
WNÚYŠ‹šJK
KO‰‰›‹šJ‹K
KOI‰˜ÉNOOOLÊ^Û]ÏJK‹
OO–ÛVÌJÊ–ÌK[VÌJJžVÌWJËŽKVÌ—JÊ–Ì—K[VÌ—JJžNÛ‹˜˜\ŠˆÙ˜ÍLÌYˆ‹ÊJKÊK‹JKŽLŠK‹˜˜\ŠˆÙ™˜ŽLÎ‹ÊJKÊK‹JKLJ__Y›ÜŠ]OLØOLNØJÊÊ[‹œ\
œ›Ý[™‹OOÈˆÍMÍLˆŽˆˆÎÙNH‹
ØJ˜J‹ŽJÎÊÎ
˜KÊÑ™JJJË
ØKL
ØKJØJNØœ™XZßXØ\ÙHœ[™HŽ“XŠ‹KKËKŒN
NØœ™XZÎØØ\ÙHœÛ›ÝÈŽ˜Ø\ÙHœšYÙHŽžÛ]ÏYK\OOOHœÛ›ÝÈŽÙ›ÜŠ]OLØOŽØJÊÊ^Û]Ï]
ÊOÙ
JŒŠJŒ
K[ÊÊOÑ™JJŒŠJŽŒ
KXOÌÌŠÜŠ
JŒNŒLMÎÛ‹˜›ØÚÜËœ\Ú
ØËJK‹œ\
˜ÛY™ˆ‹ÏÈˆÍÍŽMYHŽˆˆÎMMÎ‹ËJÚ
‹‹LL‹ŒË
ÌËŒËJK‹œ\
˜ÛY™ˆ‹ÏÈˆÙL™™™™ˆŽˆˆÙÍÍÍH‹ËJÚ
‹ŽL‹NKKNKJKXI‰œÉ‰œŠ‹KËJÚ
‹ŽLŠÍKKKLL
_Xœ™XZßXØ\ÙH™›Ü™\ÝŽžÛ‹˜›ØÚÜËœ\Ú
ÝËLWJNÛ]ÏYK›˜[YOOOH•[™Û]ÛÛÙ‹OYK›˜[YOOOH‘ÚX[›ÛÝ‹ÏYK›˜[YOOOH“ÜÝÜ˜Ú\™‹\ÏÈˆÌÍÌŒŒÎŽ˜OÈˆÍŽÎLŽHŽˆˆÍMÌˆ‹\ÏÖÈˆÌÌŒŒH‹ˆÍŒÌÍ‹ˆØYÍLH‹ˆÙ™ŽÍNH—N˜OÖÈˆÌNÍMH‹ˆÌŽMXMˆ‹ˆÍÎ‹ˆÎNYXÌˆ—N˜ÏÖÈˆÎLŒÎLH‹ˆÙLÍŒˆ‹ˆÙ™ŽLÍÈ‹ˆÙ™™ŽÈ—N–ÈˆÌMH‹ˆÌLÍÍLˆ‹ˆÍL˜YLÈ‹ˆØŽYXMŒˆ—KVÈ˜Û[\ˆŠÊÏÈ˜\Ü[ˆŽ˜ÏÈ˜›ÜÜÛÛHŽ˜OÈœ[™HŽˆ›ØZÈŠKÏÈˆÙNMNHŽ˜ÏÈˆÙ™™YˆŽ˜OÈˆØÍ™ÙŽˆˆÙÙL˜™—KJ‹K‹ÊOOœÊ‹œÝÏÏÏV×JKœ\Ú
ÙÌK‹‹˜‹ÞÌKKÌNK‹ÌWKËÌWWJN•“Ê‹‹‹˜‹K‹ËLÊKOVÝKMK×KVÝLËJÌÍÊÌWKÏVÝ
ÍKJÍMËL—NÛ‹˜˜\ŠKJK‹˜˜\ŠËŠNÙ›ÜŠ]LØLØŠÊÊ^Û]XŠŒ‹
ÙKšYOY

KQ™J
KÏXOÌÍKXŠŒŽŒÌŠÍŠ‘™JŠÊKO\ÏÍ
Ñ™JŠJŒMN˜OÍ
ØŠŽMJØŠŒËÏVÝ
ÞJŒLËJÍ‹ÊÝŠŒL×KVÝ
ÞJÊ‹JÓKLMKÊÝŠÊ‹KOVÝ
ÞJËJÓKÊÝŠ×NÚYŠ‹˜˜\ŠÝJÌNK×KË
K‹˜˜\ŠËÝ
ÞJŒÌKM‹ÊÝŠŒÌK‹JK‹˜˜\ŠÜ™ËËÊK‹˜˜\ŠK‹
KŠKKOÌLŒM‹ŒË
KßXI‰˜‰LOOL
^Û]ÏVÐVÌJÝŠŽKVÌWKLŒ‹X‹VÌ—K^JŽWNÛ‹˜˜\ŠKË
K‹œ\
œ›Ý[™‹ÏÈˆÙ™™ÎHŽˆˆÙ™™L‹‹‹—ËKŒËËKŒÊ__[]OVÝM‹JÊOÌLNœÏÍÌNŽLJK×NÛ‹˜˜\ŠËK
KŠKOÌMNŒÌ‹NKŽKšY
NØœ™XZßYY˜][œŠ‹KKËËLL
K‹˜›ØÚÜËœ\Ú
ÝËÍ—J__Y[˜Ý[Ûˆ“Ê‹KKË‹Ê^ÚYŠ
^Ù›ÜŠ]OLØOLÎØJÊÊ\Š
NÊ‹œÝÏÏÏV×JKœ\Ú
È˜›ÜÜÛÛH‹KKÊŠŠËŒLŠ“X]˜XœÊ™JJŒËŒJÚJJJKJŒKÊÚWJNÜ™]\›ŸPJ‹KœØZÝ\˜H‹ËÙKWKÊ‹ŽX]™›ÛÜŠL
œŠ
JJNÙ›ÜŠ]OLNØOLÎØJÊÊ\Š
_Y[˜Ý[Ûˆ“Ê‹KKÊ^Ù›ÜŠ]ˆÙ–ËLKWJ^Û]ÏYJÜŠŽJ›ÎÛ‹œ\
˜Þ[[™\ˆ‹ˆØÎÌŒ‹Ë
Î
›ËKËŒŠ›ËÊK‹œ\
˜Þ[[™\ˆ‹ˆÌŽ‹Ë
ÛËKÊŒKŒËÊKÊŒKŒÊK‹œ\
œ›Ý[™‹ˆÙ™ŽMŒÎH‹Ë\ŠŒ‹Š›Ë
ÌLÊ›ËKKŒŠ›ËKŽJ›ËKŒŠ›ÊK‹˜˜\ŠˆÌMÌŽØH‹ÜË
ÌNJ›ËWKÙJÜŠŒMJ›Ë
ÌŒJ›ËWKŽŠ›ÊK‹˜›ØÚÜËœ\Ú
ÜËKJÛ×J_[‹œ\
˜›Þ‹ˆØÎLÌŒŒÈ‹K
ÌMJ›ËK
›ËKŒJ›ËÊK‹œ\
˜›Þ‹ˆÙŒˆ‹K
ÌN
›ËKÊ›ËKŠ›ËŠ›ÊK‹œ\
˜›Þ‹ˆÌNLÌÍÈ‹K
ÌNJ›ËKŒJ›ËK
›Ë‹
›ÊK‹œ\
˜›Þ‹ˆÙ™™ŽH‹K
ÌMŠ›ËK‹ŒÊ›ËËŽJ›ËK
›Ê_Y[˜Ý[Ûˆ“Ê‹KKËŠ^Û‹˜›ØÚÜËœ\Ú
ÙKKÊŒL×JNÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ^Û]O[ÊŠM‹\ÊŒKJKÏ]
ÜÊ›ÊŒLNÛ‹œ\
˜›Þ‹ˆÙ™™˜XH‹KÊÍ
›ËKJŒKKÊŒLJŒKJNÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]KLŽÚLŽÚ
ÊÊ[‹œ\
˜›Þ‹ˆÎŒÌŒÈ‹JÚ
˜J‹ŒÍÊÍ
›ËJÛ
˜J‹ÌËËL
›ËÊK‹œ\
˜›Þ‹ˆÍÍÌLÍˆ‹JÛ
˜J‹ÌËÊÍ
›ËJÚ
˜J‹ŒÍËL
›ËÊK‰‰›‹œ\
˜›Þ‹ˆÙ™˜MLØH‹JÊ
ËJJ˜J‹ŒÍÊÍ
›ËJÛ
˜J‹ÍJ‹ŒŒKÊÊNÙ›ÜŠ]Ù–ËLKWJ^Û‹œ\
˜›Þ‹ˆØXL˜ÌŒÈ‹KÊÎ
›ËJÛ
˜J‹ŽŠ˜KKŒÊ›ËÊNÙ›ÜŠ]Ù–ËLKWJ[‹˜˜\ŠˆÌŒLMŽH‹ÙJÛ
˜J‹Ì‹ÊÌL
›ËJÚ
˜J‹Ì—KÙJÛ
˜JŒKŒKÊÌLÊ›ËJÚ
˜JŒKŒWKÊ‹ŽMJ_[‹œ\
œ›ÛÙˆ‹ˆÌNLÎMLH‹KÊÌLŠ›ËKJŒK‹ÊŽJŒKŠK‹œ\
œ›ÛÙˆ‹ˆÌŽMÎNÈ‹KÊÌLÊ›ËKJŒKŒÍËÊŽJŒKŒÍÊ_[‹œ\
˜ÛÛ™H‹ˆÙ™˜ÌH‹K
ÊŠŒLJÎ
J›ËKKÊ›ËLÊ›ËKÊ›Ê_Y[˜Ý[ÛˆØŠ‹KKËŠ^Û‹œ\
˜ÛY™ˆ‹‹K
ÛÊ‹ŒÎKKÊ‹ŒNÊ‹ŽËÊ‹ŒN
K‹œ\
˜ÛÛ™H‹ˆØ˜™ŽY™ˆ‹K
ÛÊ‹ŽMKÊ‹ŒM‹Ê‹ŒËÊ‹ŒMŠ_Y[˜Ý[Ûˆ”Ê‹KKËŠ^Û]Ï\Š
O‹OÈˆÙ™ŒÍLŽˆˆÙ™ÍYHŽÛ‹˜˜\ŠËÙKLKWKÙK
Î
›ËWKÊNÙ›ÜŠ]OLØONØJÊÊ^Û]ÏXJŒ‹YJÙ
ÊJ
›ËZJÑ™JÊJ
›ÎÛ‹˜˜\ŠËÙK
ÊJÌJJ›ËWKÛ
ÊJÌÊJ›ËKÊ‹Ž
K‹˜˜\ŠËÛ
ÊJÌÊJ›ËKÛ
ÊJÍÊJ›ËKÊ‹JK‹œ\
˜˜[‹ˆÙ™™ŽN‹
ÊJÍÊJ›ËËËÊ__Y[˜Ý[ÛˆÔÊ‹KKËŠ^Û‹œ\
˜ÛY™ˆ‹ˆÙ™™ŒX™ˆ‹K
ÍŠ›ËKKŽJ›ËM
›ËKŽJ›ÊK‹œ\
œ›Ý[™‹ˆÙ™™LØXÈ‹K
ÌLŠ›ËK
›ËKJ›Ë
›ÊK‹œ\
œ›Ý[™‹Š
O‹OÈˆÙMHŽˆˆÎMX˜H‹K
ÌM
›ËKŒŠ›Ë
›ËŒŠ›ÊNÙ›ÜŠ]ÏLÜÏŽÜÊÊÊ[‹œ\
˜˜[‹ˆÙ™™ŒÎNH‹JÍJ›Ê™
ÊK
ÌM‹Š›ËJÍJ›Ê‘™JÊKKŒŠ›ËËKŒŠ›Ê_Y[˜Ý[ÛˆSÊ‹KKË‹Ê^Û]OYK\NÚYŠOOOHœØZÝ\˜HŠ^ÚYŠK˜Ý[\™OOOHš[ˆÊœŠ‹KKË‹KËL
K‹˜›ØÚÜËœ\Ú
ÝË—JJN““Ê‹KËKŒŠÙKœÝ[J‹ŒMËJKK˜Ý[\™OOOH™YÈŠY›ÜŠ]ØË[Ù–ÖÎÌWKËM‹M—KÌMWWJP“Ê‹Ë›ÊKË
KJNÚYŠÊY›ÜŠ]ÈÙ–ËLKWJY›ÜŠ]LÛÛ
ÊÊ^Û]MK[
ŒL‹N
‘™JŒ
š
JØÊŠL
ÜŠ
JŒÊK[›ÊK
NÛ‹œ\
˜›Þ‹ˆÍMÍLÈ‹ŠÌ‹ÍK‹ÍJK‹œ\
˜›Þ‹ˆÙ™˜Yˆ‹ŠÍKKË‹KÊK‹œ\
œ›ÛÙˆ‹ˆÌŒMH‹ŠÍ‹‹‹ŒKK‹ŒJK	LÏOOL	‰ž“Ê‹
ÌMÊ˜Ë‹KŒL‹‹L
__Y[ÙHYŠOOOHœÚÞHŠ^ÐœŠ‹KKËKMKËL
K‹˜›ØÚÜËœ\Ú
ÝËM×JNÙ›ÜŠ]ÏLØÏMŽØÊÊÊ^Û]XÊ’›ËÌM‹]
Ù

JŒŽK[ÊÑ™J
JŒŽKXÉMÌŒÍÎÛ‹œ\
˜Þ[[™\ˆ‹ˆÙ™™ŒXØˆ‹JÙ‹Ì‹M‹‹ŠÎ‹ŠK‹œ\
˜Þ[[™\ˆ‹ˆÙÎNˆ‹JÙ‹ËËË
K‹œ\
˜ÛÛ™H‹ˆÌMNŽXˆ‹JÙŠÎMK
_Y›ÜŠ]ÏLØÏLØÊÊÊ^Û]ÛOYKœÚ[ÖØÊŒ—NÛ‹œ\
œ›Ý[™‹ˆÙ™™ÙY‹
‹ÍÎK
‹ÍKNKJ_[‹œ\
œ›Ý[™‹ˆÙ™˜ÍLˆ‹JÎL‹ËMKMKMJ_Y[ÙHYŠOOOHœÜÜ™HŠ^ÓÔÊ‹KËKŠK‹˜›ØÚÜËœ\Ú
ÝËLWJNÙ›ÜŠ]ÏLØÏŽØÊÊÊSÔÊ‹
Ù
ÊJKÊÑ™JÊJKÊÜŠ
KŠ_Y[ÙHYŠOOOH˜ÛÜ˜[Š^Ù›ÜŠ]ÏLØÏØÊÊÊ^Û]XÊ’›ËÎ]
Ù

JŒÌ‹[ÊÑ™J
JŒÌŽÕ”Ê‹K‹ŒKŠK‹œ\
˜Þ[[™\ˆ‹ˆÙM˜ÌÈ‹JÎŒ
_[‹œ\
œ›Ý[™‹ˆÙ™™Y˜ØÈ‹JÌKËLËLËLÊ_Y[ÙHYŠOOOH˜Üž\Ý[ŠY›ÜŠ]ÏLØÏLÎØÊÊÊ^Û]]
Ñ™JÊŒ‹
J˜Ê[ÊÙ
ÊŒ‹
J˜ÊLLXÊŽÔØŠ‹KLËÉLÈˆÍŽX˜™HŽˆˆÎMÌÙHŠK‹˜›ØÚÜËœ\Ú
Û
‹ŒNJ_Y[ÙH™]\›ˆLNÜ™]\›ˆL]˜\ˆOT]K˜ÛÛ™J
NÜK›Û™Y›Ü™PÛÛ\[O[OžÛ‹[šY›Ü›\Ë[‘[˜X›YR\Ë˜[œÛZ\ÜÚ[Û‹‹[šY›Ü›\Ë˜œ™Y^™OZK‹[šY›Ü›\ËØ\ÚX\V]K‹[šY›Ü›\Ë˜ÛX\š[™Ï^Œ‹[šY›Ü›\Ë™ÝX\™UÝK‹[šY›Ü›\Ë™›ØÝ\ÏRZ‹™\^ÚY\X˜\žZ[™È™XÌÈ›ÛXYÙNÈ[šY›Ü›H›Ø]œ™Y^™NÂ˜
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
Kœ™\XÙJˆÚ[˜ÛYH]\š[™×Ùœ˜YÛY[ˆ‹™ÛÑœ˜YÐÛÛÜ‹˜OKŒŽÈŠ_NÜ	‰ŠK›Û™Y›Ü™PÛÛ\[O\]K™Ü™Y[œÊ
JNÝ˜\ˆO\K˜ÛÛ™J
NÜ	‰ŠK›Û™Y›Ü™PÛÛ\[O\]K™Ü™Y[œÊL
KK˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÝË\ÜšYÜÈ‹K›X\IËK˜[U\ÝKŠNÝ˜\ˆ›O[O›‹˜ÛÛÈœÛ›ÝÈ‹˜Üž\Ý[—Kš[˜ÛY\Ê‹\J_‹˜š[ÛYOOOHœÛ›ÝÈŸ‹˜š[ÛYOOOH˜Üž\Ý[‹[OˆQ›JŠI‰Š‹™ž_È˜ØXÝ\È‹™\Ù\‹œšYÙH‹›ÛØ[›È—Kš[˜ÛY\Ê‹\J_È˜ØXÝ\È‹™\Ù\‹›Y\ØH‹œØ]˜[›˜H—Kš[˜ÛY\Ê‹˜š[ÛYJJKš\ÙK˜ÛÛ™J
N›[Ü	‰Šš˜[U\ÝLš›Û™Y›Ü™PÛÛ\[OYK›Û™Y›Ü™PÛÛ\[Kš˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœÛÛY\[ŠNÝ˜\ˆ“ÏVËŒ‹NŒ—KÓÏVËŒÍ‹‹M—NÙ[˜Ý[ÛˆÊ‹KOHLJ^Û]ÏYJÍÊÛ‹›[™Ý
ŒLÊÍNÚYŠÈœ[H‹™\Ù\‹˜Ø[˜[—Kš[˜ÛY\ÊŠJ\™]\›ˆÛJœ[H‹ËJNÚYŠÈ˜˜[X›ÛÈ‹œÜÜ™H‹˜ØXÝ\È—Kš[˜ÛY\ÊŠJ\™]\›ˆÛJ‹ËJNÚYŠOOHœØZÝ\˜HŠ\™]\›ˆŠ˜›ÜÜÛÛH‹ËÜÚ^™N‹Ž‹[–ÈˆÙ™™™™™ˆ‹ˆÙ™™ˆ‹ˆÙ™™YL—VÙIL×_JNÚYŠOOHœ[™HŸOOHœÛ›ÝÈŸOOH[™˜HŠ\™]\›ˆŠœ[™H‹ËÜÚ^™N›OOHœÛ›ÝÈËŽ‹ŽKÛ›ÝÎ›OOHœÛ›ÝÈŸK[–ÈˆÙM‹ˆÙM™Y™È‹ˆØÎYÙˆ‹ˆÙŒL˜Í‹ˆØÙ™Lˆ—VÙW_JNÚYŠOOH˜Þ\™\ÜÈŠ\™]\›ˆŠ˜ÛÛ[[ˆ‹ËÜÚ^™N‹Ž‹[ˆˆØNX˜ŽXHŸJNÚYŠOOHœØ]˜[›˜HŠ\™]\›ˆŠœÜ™XY‹ËÜÚ^™N‹ŽL‹[‘“ËYNˆL›]‹ŒÍŸJNÚYŠOOH›X\œÚŠ\™]\›ˆŠœÜ™XY‹ËÜÚ^™N‹Ì‹X\œÚˆL[ˆˆØŽXØ˜ŒŸJNÚYŠOOH˜ÛÝYÛÛÙŠ\™]\›ˆŠ›ØZÈ‹ËÜÚ^™NŒKŒŽ[ˆˆØÙŒŸJNÚYŠOOHœÚÞHŠ\™]\›ˆŠ˜\Ú‹ËÜÚ^™N‹ŽK[ˆˆÙYŒÈŸJNÚYŠÈÝÛˆ‹™›Ü™\Ý—Kš[˜ÛY\ÊŠJ^Û][OOH™›Ü™\ÝÌKŒÌŽ‹ŽÜ™]\›ˆŠOOOLÈ˜\Ü[ˆŽ™ILÈ˜\ÚŽˆ›ØZÈ‹ËÜÚ^™Nœ‹[–ÈˆÙ™NXÙˆ‹ˆÙL™Y™ˆ‹ˆÙ™™™™™ˆ‹ˆÙŒ™Yˆ‹ˆØÙ™LÙ—VÙW_J_\™]\›ˆ[Y[˜Ý[ÛˆÊ‹K
^Û]O[™]ÈX\Ù›ÜŠ]ÈÙˆKœÝß×JZKš\ÊÖÌJ_KœÙ]
ÖÌK×JKK™Ù]
ÖÌJKœ\Ú
ÊNÙ›ÜŠ]ÛË—[ÙˆJ^Û]ÏHœ[YˆŠÛÊÝÝLKš\ÊÊ_LKœÙ]
ËÏOOH˜ÛØÛÛ]×ÛJœ[H‹Í
N›ÏOOHœ\ÚÑJ˜[™
MLŠKÚXš]]ˆ˜›ÙÈ‹[ŒKŒJN›ÏOOH™[™HÑJ˜[™
ŒÌJKÚXš]]ˆ›YXYÝÈ‹YNˆL[–ËÎ‹ŒÌ—K[‹ŽŸJN›ËœÝ\ÕÚ]
˜Û[\ˆŠOÙTÊËœÛXÙJŠK–ÌVÍ—JN’ŠËŒKÝ[ˆˆÙ™™Œ™HŸJJNÛ]O[™]ÈÛÊLK™Ù]
ÊKÏOOH˜ÛØÛÛ]Ôš™K‹›[™Ý
NÜ‹™›Ü‘XXÚ

ËË—KJOOžÒ[ËœÜÚ][Û‹œÙ]
Ë
K[Ëœ›Ý][Û‹œÙ]
‹
K\œ˜^Kš\Ð\œ˜^J
OÒ[ËœØØ[KœÙ]
‹‹™
N’[ËœØØ[KœÙ]ØØ[\Š
K[Ë\]SX]š^

KKœÙ]X]š^]
K[Ë›X]š^
_JKKš[œÝ[˜ÙPÛÛÜ[™]ÈœŠ™]È›Ø]Ì\œ˜^J‹›[™Ý
ŒÊKÊKK˜Ø\ÝÚYÝÏXKœ™XÙZ]™TÚYÝÏ]‹˜Y
J__Y[˜Ý[ÛˆÓÊ‹J^Û]Q›JŠKOQŠŠKÏ[‹˜š[ÛYOOOHœ˜Z\šYH‹[‹˜š[ÛYOOOH›X\œÚ‹Ï]È™œ›ÜÝŽšOÈœØÜXˆŽ›ÏÈ›YXYÝÈŽœÈ˜›ÙÈŽ–Èœ[H‹˜ÛÜ˜[‹˜Ø[˜[—Kš[˜ÛY\Ê‹˜š[ÛYJOÈœ[HŽ™OOOLOÈ™™\›ˆŽˆ˜\Ú‹OZ_OOOLÛ[›‹\OOOHœØZÝ\˜HÈˆÙ™™HŽ–ÈˆÙŒÍXÈ‹ˆÙ™™™H‹ˆÙMÎMŒ‹ˆØŽÙM‹ˆÙYYÎˆ—VÛ‹œÝ[WNÜ™]\›ˆJ˜[™
MÌJÛ‹œÝ[JÙJÌJKÚXš]]™OÜÎˆˆ‹›ÝÙ\Ž˜KYN_Ë[ÖË‹Œ‹L—Nš_ÏÖËŽNŒNœÈˆØÍYØLŽˆˆÙNYŒ˜Í‹[›ÏÌKŒÍËŽšOËŽ‹ŽMŸJ_]˜\ˆLO[™]ÈX\Ù[˜Ý[Ûˆ“Ê‹KKË‹ËKËHLJ^ÐJ‹KÈœØZÝ\˜HŽˆ™›Ü™\Ý‹LÝK×K‹ÌL‹X]™›ÛÜŠÊLJKKL
_Y[˜Ý[ÛˆÊ‹KKÏL
^Û][™]ÈËÏ[OOHœÜÜ™H‹O[OOH›ÛØ[›ÈŸOOHœšYÙHŽÚYŠOOH[™˜HŸOOH›Y\ØHŠ^Û]Ï[OOH[™˜HŽÙ›ÜŠ]LÛÛ
ÊÊ^Û]JÏÍŒN
JŠK[
‹ŒNJNÜ‹œ\
˜ÛY™ˆ‹ÏÈˆÍÌXˆŽˆˆØÍŒŽH‹
Œ‹
‹ŒÎK™J
JŒËËË
K‹œ\
˜ÛY™ˆ‹ÏÈˆÙY™˜™™ˆŽˆˆÙÎLH‹
Œ‹
‹ŽK™J
JŒË‹M‹
‹ŒN‹‹
__Y[ÙHYŠOOHœ˜Z\šYHŠY›ÜŠ]ÏLØÏNØÊÊÊ^Û]Y
ÊŒ‹
JŒ‹Q™JÊŒ‹
JŒ‹LJÝ

JŒÎÜ‹šJÛKŒKLKKÛ
ËŒKLK
ËŒ×KÛ
ÌKKˆØ˜ŽÌŽHŠK‹œ\
˜˜[‹ˆÙ™™MÎ‹
ÌKŒKŽM‹ŒŽJ_Y[ÙHYŠJ^Û]Ï[OOH›ÛØ[›ÈÈˆÍÌÌˆŽˆˆÎXÌÎL™ŽÚYŠ‹œ\
˜ÛY™ˆ‹ËË‹MKŠK‹œ\
˜ÛY™ˆ‹ˆÙLMŒMˆ‹LŽKKŒËŠKJY›ÜŠ]LÛŽÛ
ÊÊ\‹œ\
˜˜[‹ˆÍMŒÌÎ‹

JKK™J
JK‹


KÊ_Y[ÙHYŠOOH˜Üž\Ý[Š^ÚYŠØŠ‹L‹KILÈˆÍÎLXÍˆŽˆˆÌÌŽØYˆŠKJY›ÜŠ]ÏLØÏNØÊÊÊTØŠ‹
ÊJL‹™JÊJÊÝ

JŽKÉLÈˆÍÌ™LŽˆˆØLÍÍXÌÈŠ_Y[ÙHYŠOOH˜ØXÝ\ÈŠ^ÚYŠ‹œ\
˜Þ[[™\ˆ‹ˆÌÌÎŒˆ‹KKŒ‹MKŒŠKJY›ÜŠ]ÈÙ–ËLKWJ\‹˜˜\ŠˆÌÍÎNLH‹Ì
ØËKÍ
˜ËŠØËKJK‹˜˜\ŠˆÍŒXŒÍMˆ‹Í
˜ËŠØËKÍ
˜ËLJØËKJK‹œ\
œ›Ý[™‹ˆÙ™Nˆ‹
˜ËLJØËKŒKŽL‹KŒJ_Y[ÙHYŠOOH˜ÛÜ˜[‰‰šJU”Ê‹KK
NÙ[ÙHYŠÊ^Û]ÏVÈˆÙLLØÍNH‹ˆÍNÌŒˆ‹ˆÙMMØŒŒˆ‹ˆÙMŒÎMÌH‹ˆÍÎYˆ—VÙWNÚYŠ‹œ\
˜ÛY™ˆ‹ˆÙ™™ØN‹‹KŽMKM‹KŽMJK‹œ\
OÈœ›Ý[™Žˆ˜˜[‹ËMŽK
KJ^Ü‹œ\
œ›Ý[™‹ˆÙ™˜ÙMØH‹L‹ËËKŽËÊNÙ›ÜŠ]LÛMŽÛ
ÊÊ^Û][
Œ‹LŠÝ

JNÜ‹œ\
˜˜[‹ˆÙ™™YÌÈ‹

J™M
ÍŽJØŠKY
™Í
K™J
J™KKJ___Y[ÙHJ‹K‹KKÌKKÊNÜ™]\›ˆ‹™š[š\Ú
JK™Ù[ÛY]ž_Y[˜Ý[ÛˆÓÊ‹J^Û][™]ÈËO[‹\OOOHœØZÝ\˜H‹Ï[‹˜ÛÛ[‹™ž_‹˜š[ÛYOOOHœ˜Z\šYHŸÈ˜ØXÝ\È‹™\Ù\‹œšYÙH‹›ÛØ[›È—Kš[˜ÛY\Ê‹\JKÏ[ÏÈˆÍÎ˜ÙHŽœÈˆØYYÌŽ›‹\OOOH˜Üž\Ý[ÈˆÍÎMM˜NHŽˆˆÍŽMH‹O[ÏÈˆÙŒÙ™™™ˆŽœÈˆÙ™™ŽˆŽ›‹\OOOH˜Üž\Ý[ÈˆÎNYY™ˆŽˆˆØÎYYˆŽÙ›ÜŠ]ÏLØÏÌØÊÊÊ^Û]YJ
J‹LËYJ
J‹LËKŒÌŠÙJ
J‹ŽÝšJÛKŒMËKKÛ
ËŒŒKKŒÌ‹
ËŒKÛ
Ë‹
ËŒKÉMÜÎ˜J_ZYŠ\‰‰ˆ[Ê^Û]ÏZOÈˆÙ™ÍØYHŽ–ÈˆÙ™˜ÙLÍ‹ˆÙ™™˜™YH‹ˆÙYY‹ˆØŽNL™™ˆ‹ˆÙ™XXÌÍH—VÛ‹œÝ[WNÙ›ÜŠ]LÛÎÛ
ÊÊ^Û][
‹‹LKŒÌ‹YJ
J‹Q™J
NÙ›ÜŠ]OLÝONÝJÊÊ^Û]]J’›ËÍNÝšJÚ—KÚ
Ù

J‹
ËŒÍKŠÑ™J
J‹KÚ
Ù

ÌJJ‹K
ËŒŒ‹ŠÑ™J
ÌJJ‹WKOOLÈˆÙ™™˜™LHŽ˜Ê_]šJÚKŒL‹
ËŒL‹—KÚ
ËŒMË
ËŒL‹ŠËŒKÚ
ËŒÍËŠËŒMKˆÙ™™ÍHŠ__Y›ÜŠ]ÏLØÏNØÊÊÊ^Û]YJ
J‹LËYJ
J‹LËYJ
J’›ËKŒLÊÙJ
J‹ŒÌŽÚYŠÏŸŸÊ]œ\
˜˜[‹ÏÈˆÙÙŒY™ˆŽœØÉLÈˆØXMŒÍÈŽˆˆÙX˜YŽHŽ˜ÏÈˆÍÍÌÍÈŽˆˆØXŽH‹Œ‹Š‹ŒKŠ‹ŽK
NÙ[Ù^Û]OY

J™‹Q™J
J™‹ÏZOÈˆÙ™˜YXÍHŽ›‹Ù]ÈˆÎNX™MˆŽˆˆÙNXMÈŽÝšJÛ]KŒ‹\KÛ
Ü
‹KŒL‹]J‹WKÛ
ÝKŒ‹
ÜKÊKšJÛ]KŒ‹\KÛ\
‹KŒË
ÝJ‹WKÛ
ÝKŒ‹
ÜKÊ__\™]\›ˆ™š[š\Ú
JK™Ù[ÛY]ž_Y[˜Ý[ÛˆSÊ‹J^Û][™]ÈÎÜ™]\›ˆJK‹JK™š[š\Ú
JK™Ù[ÛY]ž_Y[˜Ý[ÛˆXŠ‹KJ^Û]ÏZOOOLË[ÏÍŒMÏ\	‰›ÏÖ×N›[O\ÏÓX]™›ÛÜŠ˜[™
MJÙJÌLÌJÝ
ÎLNJÛ‹šY
ŽMJJ
JŒÊNŒÏ\˜[™
ÌLŒJ›‹šY
ÓX]š[][
NMŒLËJJÍÌMÍÊ
ÌŒŠKV×KV×KVÈ[™˜H‹›Y\ØH‹œØ]˜[›˜H—Kš[˜ÛY\Ê‹˜š[ÛYJ_È˜ØXÝ\È‹™\Ù\‹›ÛØ[›È‹œšYÙH‹˜ÛÜ˜[‹˜Üž\Ý[—Kš[˜ÛY\Ê‹\JK[ÏÙ‹\OOOHœÛ›ÝÈÌÌÎŒLMN™ÍÎ›‹\OOOH™›Ü™\ÝÌÌŒMŽÙ›ÜŠ]OLÓOŽÓJÊÊ^Û]ÏJJØÊ
JJœ‹J
ØÊ
JJœ‹OKJØÊ
J‹Ž‹ÏXÊ
J’›ËOQ™JÊ‹ŒMJÛ‹šY
J™

‹ŒLŠJËJ‘™J
‹ŒÊÔÊ‹ŒŒÊNÚYŠOKLßÛØ\Ý\Ý[˜ÙJ‹Ë
O
ÏÍŽ›‹˜š[ÛYOOOH›X\œÚËMN
_É‰–ÈÝÛˆ‹™\Ù\‹œØZÝ\˜H‹˜Ø[˜[—Kš[˜ÛY\Ê‹\JI‰”Ý
ÊOŒ‰‰”Ý
ÊOMÌI‰”Ý

ON_›ØY\Ý[˜ÙJ‹Ë
O
ÏÍKNŒMJ_‹™\ÝšXÝËœÛÛYJOžÛ]OTË^‹žT^‹žŽÚYŠ‹šÚ[™OOH™›ÜŠ\™]\›ˆÝ
JOMI‰”Ý
ŠOM_‹›˜[YOOOH“\šÈ]X^H‰‰”Ý
JOI‰”NMI‰”NMÚYŠ‹šÚ[™OOH™›Ü™\ÜË\ÜŠ\™]\›ˆÝ
JOŽÉ‰”Ý
ŠOÍŽÚYŠ‹šÚ[™OOHœÝYÙHŠ\™]\›ˆÝ
JOMI‰”Ý
ŠOMNÚYŠ‹šÚ[™OOH˜Ø\ÝHŠ\™]\›ˆÝ
JOÍ‰‰”Ý
ŠOLŒŽÚYŠ‹šÚ[™OOHØ\™Š\™]\›ˆÝ
Jž‹™‹TŠž‹™
O	‰”Ý
Jž‹™
ÔŠž‹™ŠO‹™[™ÌŠÌŒÎÚYŠ[É‰ž‹šÚ[™OOH˜Ù[\ˆ‰‰–ÈÝÛˆ‹™\Ù\‹œØZÝ\˜H‹˜Ø[˜[—Kš[˜ÛY\Ê‹\JI‰”Ý
ÊONÉ‰”Ý

ONJ\™]\›ˆLÚYŠ‹šÚ[™OOH˜Ø\][Š\™]\›ˆÝ
JOŒL‰‰”Ý
ŠOŒLŸÝ
JO‰‰”Œ	‰”ÌŒÚYŠ‹šÚ[™OOHÝÛˆŸ‹šÚ[™OOHœÜŠ^Û]^‹šÚ[™OOHÝÛˆÌMŒLŒŽÚYŠÝ
JO‰‰”Ý
ŠOÌÝ
ŠO‰‰”Ý
JOÌ
\™]\›ˆL\™]\›–ÈœÜ‹›X[›Üˆ‹™˜\›H—Kš[˜ÛY\Ê‹šÚ[™
OÔÝ
JOM	‰”Ý
ŠOLŽ›ÏÞ‹šÚ[™OOHÝÛˆ‰‰”Ý
JOŽI‰”Ý
ŠOŽN’J’JÔŠ”
‹šÚ[™OOHÝÛˆÌLŒLŒ
JŠŒŸÝ
JOÍ	‰”Œ	‰”ŒL_JJXÛÛ[YNÛ]ZOOOLÚØŠ‹ËÛØ\Ý\Ý[˜ÙJ‹Ë
JN››Ê‹ËÊNÒ[ËœÜÚ][Û‹œÙ]
Ë
K[Ëœ›Ý][Û‹œÙ]
Ë
NÛ]ÏPJŠÏËŽLNŒKŒŠËŠ‘JNÒ[ËœØØ[KœÙ]
ËÊŠÏÌNŒKŒJËŒJ‘™JÊJKÊNÛ]RœÊ‹Ë
NÚYŠœ\Ú
™\šË›XYÚXËœ^JK[ËœØØ[KžJLJËŒÌŠ‘›XYÚXÊËŒŽJ‘™\šË[Ë\]SX]š^

KÊ^Û]R[Ë›X]š^™[[Y[ÎÞ–ÌWO^–ÌJœÖÌJÞ–Ì—JœÖÌWK–ÎWO^–ÎJœÖÌJÞ–ÌLJœÖÌW_[œ\Ú
‹‹’[Ë›X]š^™[[Y[Ê_ZYŠ[›[™Ý
\™]\›ˆ[Û]ORœÊ‹
JËJJœ‹

ËJJœŠKH[É‰œ˜[™
X]š[][
KNÌMŽJJÓX]š[][
ŽNMÊJÛ‹šY
ÎLNJÎMŒLJJ
OKœÝÙ\Š‹ÎÏ]Kœ^O‹È˜Ø[™HŽK™\šÏ‹ŒÎOÈÜ›ˆŽˆ™Ù[H‹O\	‰‘›JŠK\	‰‘ŠŠK\ßVÈ™›Ü™\Ý‹ÝÛˆ‹œØZÝ\˜H‹œÚÞH‹œØ]˜[›˜H‹›X\œÚ‹˜ÛÝYÛÛÙ—Kš[˜ÛY\Ê‹˜š[ÛYJOÌ“X]˜XœÊJÊÝ
ŒLJÛ‹šY
ILËO\ÏÛ‹˜š[ÛYJÈŽˆŠÛ‹œÝ[JÈŽ[™\ˆŠØJÈŽˆŠÛJÈŽˆŠØŽœÙÊÚJÊOÈšXÙHŽ˜È™žHŽˆˆŠN›‹˜š[ÛYJÈŽˆŠÛ‹œÝ[JÈŽˆŠÚJÈŽˆŠÞ
ÊOÈšXÙHŽ˜È™žHŽˆˆŠNÚYŠ	‰ˆ]LKš\ÊJJ^Û]OZOOOL‹Ï\	‰›I‰™ÈOOHÜ›ˆÒŠœ[™H‹ŒKKÜÚ^™N‹Ž‹Û›ÝÎˆL[ˆˆØÎYÙŸJNœÙÏOOHÜ›ˆÒŠ˜˜\™H‹LKKÜÚ^™N‹ŽM_JN™ÏOOH˜Ø[™HÒŠ˜›ÜÜÛÛH‹ÍËKÜÚ^™NŒKŒ_JN˜ÒŠœÜ™XY‹LËKÜÚ^™N‹Ž[–ËKM‹ŒÍ—KYNˆL›]‹ŸJN’Š˜\Ú‹LËKÜÚ^™N‹ŽMK[“ÓËYNˆLJN›ÏÑÓÊ‹JN’Ê‹˜š[ÛYK‹œÝ[KKJNÔÉ‰LKœÙ]
KÊ_]LKš\ÊJ_LKœÙ]
KÜSÊËOOOLŠN›ÏÕÓÊ‹˜[™
MÌJJN–Ê‹˜š[ÛYK‹œÝ[K˜[™
MNJÛ‹œÝ[JKOOOL‹
JNÛ]]LK™Ù]
JKÏ[™]ÈÛÊ‹‹\Ù\‘]KœÛÛY[Ôš‹\Ù\‘]KœÝÏÙN‹˜]šX]\Ë]ÛŠJNœK›[™ÝÌMŠNÜ™]\›ˆËš[œÝ[˜ÙSX]š^˜\œ˜^KœÙ]

KËš[œÝ[˜ÙPÛÛÜ[™]ÈœŠ™]È›Ø]Ì\œ˜^J
KÊKË˜Ø\ÝÚYÝÏZOOOL‹Ëœ™XÙZ]™TÚYÝÏZOL‹ßY[˜Ý[Ûˆ“ÊŠ^Û]OV×K[™]ÈËO\˜[™
ŒNLJÛ‹šY
ÎLNJKÏVÈœÛ›ÝÈ‹˜Üž\Ý[‹œ[™H—Kš[˜ÛY\Ê‹\JKÜ‹ËWO[ÏÖÈˆÍMŽ‹ˆÍ˜NY˜™H‹ˆÙ™™™ˆ—N›‹\OOOH™\Ù\Ÿ‹\OOOH˜ØXÝ\ÈÖÈˆÎNMLÍÈ‹ˆÙ˜ŒÙ‹ˆÙ™˜™MŒH—N›‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙHÖÈˆÍ˜H‹ˆÎMÌÎMÈ‹ˆÙYÍˆ—N›‹\OOOHœÜÜ™HÖÈˆÌÍŒ˜ÍMˆ‹ˆÍØMÍÍ‹ˆÙ˜NN—N›‹\OOOHœØZÝ\˜HÖÈˆÌÙM‹ˆÍNNN‹ˆÙ™˜Ø™È—N–ÈˆÌXH‹ˆÍÎMÍ‹ˆÎXÌMÈ—KÏ[‹œ™[YYOOH›YÛÛÛˆÍN›‹œ™[YYOOHšØ\œÝÌŒÎŒMÙ›ÜŠ]LÚÎÚ
ÊÊ^Û]Z
Œ‹
Û‹šY
‹ŒÍËKŒŒJÚJ
J‹ŒKOY

J›‹Ê™‹Q™J
J›‹š
™ŽÚ
OKTŠLK‹Ê‹ŒŒÊKKTŠÍ‹š
‹ŒÌJJNÛ]ÏXÛØ\Ý\Ý[˜ÙJ‹K
NÚYŠÏÌ‹œÚ]\ËœÛÛYJOO˜œŠKQKžQKžŠOL
_›ØY\Ý[˜ÙJ‹K
OÍŒ
XÛÛ[YNÛ]OTŠÊ‹ŽMK
ÌNJÚJ
JMŽLŠJŠ‹œ™[YYOOH™[™\ÈËŒJJK[‹\OOOH›ÛØ[›È‰‰š	LÏOOLÈ˜Ø[\˜HŽ–ÈX›H‹˜˜Y[™È‹™[™\È—Kš[˜ÛY\Ê‹œ™[YYŠOÈ›Y\ØHŽ–ÈšØ\œÝ‹›[Y\ÝÛ™H‹œ˜]š[™H—Kš[˜ÛY\Ê‹œ™[YYŠOÈÝÙ\ˆŽ–È™ÛXÚY\ˆ‹˜[[™H‹˜ÛÜ™[\˜H—Kš[˜ÛY\Ê‹œ™[YYŠOÈšÜ›ˆŽ–È™ÛYH‹œÜ[™H‹šÜ›ˆ‹™ÛYH‹ÝÙ\ˆ—VÊ
Û‹šY
IMWK[ß‹˜š[ÛYOOOH[™˜HŸOOHšÜ›ˆ‰‰›OÌ	‰›‹œ™[YYOOH˜ÛÜ™[\˜H‹OTŠ›ØY\Ý[˜ÙJ‹K
J‹ÍÊ‹Ì‹‹‹›‹œÚ]\Ë›X\
OOŠœŠKQKžQKžŠKJKšÚ[™OOH˜Ø\][ÌÍNŒMJJJ‹ÌŠKJžØØ[\˜N‹ŒËY\ØN‹L‹ÝÙ\Ž‹ŒÌ‹Ü›Ž‹NKÜ[™N‹Œ‹ÛYN‹MßVØ—JKZJ
J’›ËÏZJ
J‹KŒŒ‹OZJ
J’›ËÏ[›Ê‹K
JÛJ‹ŽK^ØØ[\˜N–ÌKŽKNŒÎŒŒ‹ŒMËŒL‹KY\ØN–ÌKŽKKŒKNKLËŒËKÝÙ\Ž–ÌKÍ‹LËŒÎKŒKKÜ›Ž–ÌKÎL‹ŒÍ‹ŒŒ‹ŒMŒËKÜ[™N–ÌKÍËNKKŒÌKŒMËKÛYN–ÌKŽLËŽËMKŒ_VØ—KOV×KÏLNÙKœ\Ú
ÝKJŠOOHœÜ[™HËŒÍŽ‹Ž
JÌ—JNÙ›ÜŠ]OLÑO›[™ÝÑJÊÊ^Û]ÏV×KVÌŒMKŒÍ‹M‹ÍKŽKŽMËWVÑWNÙ›ÜŠ]ÏLÐÏÎÐÊÊÊ^Û]PÊ’›Ë×ËKŒM
‘™JJ‘
ÝŠÕ
JËŒMJ™

‘LŠ•
JËŒLJ‘™JÊ‘
ÝŠKOTÑWJŠŽM
ÞŠËŒJšJ
JK^JŠJ™

JÕ
ÊK^J’J‘™J
JŠOOHœÜ[™HËN‹ŽÊK]JÔŠ™
JKPŠ‘™JJKO\
ÐŠ™
JJÔŠ‘™JJKTË[JŠKU
J‹ŽLÎÑOÑOÉ‰ŠŠÏ[JŠ
J
KKJJ‹ŒÌŠËŒJžŠËŒÎ
‘™J
‘
ÝŠJJN“SX]›Z[Š‹›Ê‹JJKLÌ‹OOH˜Ø[\˜H‰‰‘OI‰Š‹O[JŠOOOMËŒMÎ‹ŒŠJKËœ\Ú
Ó‹WJ_ZYŠOOOLJY›ÜŠ]ÐË[ÙˆÊYKœ\Ú
ÝJËŽJŠË]JK
ËŽJŠ\
KJ‹ŒJÌ—JNÐKœ\Ú
Ê_Y›ÜŠ]OLNÑOK›[™ÝÑJÊÊY›ÜŠ]ÏLÚÏÎÚÊÊÊ^Û]JÊÌJIWËÏPVÑKLWVÚ×KPVÑKLWVÕKPVÑWVÕKOPVÑWVÚ×KQKÍËKJËJ™
JšÊÝŠK[JŠK˜ÛÛ™J
K›\œ
JÊKŒ
ËŠ”ŠËŒJŠNØOOH›Y\ØH‰‰“›][\TØØ[\ŠILËŽMÎ‹ÌJKÓ›\œ
JˆÙŒYŽY™ˆŠK

‹KLÊËŒŒÊ™
ÊšÊÝŠJJŒËŽ
JN˜OOH˜Ø[\˜H‰‰‘OOÓ›\œ
JˆÙ™ŒŒHŠKOOOMÏËŽM‹ŒÍJN˜ˆOOHšÜ›ˆ‰‰˜ˆOOHœÜ[™H‰‰“›\œ
JJK

‹KÌŠJŒËŽJJ‹Ž
KšJËK
KOÉ‰šJK‹
__ZYŠ]œ›[™Ý
\™]\›ˆ[Û]]™š[š\Ú
[JNÜ™]\›ˆ\Ù\‘]K˜›ØÚÜÏYK˜Ø\ÝÚYÝÏHLKY[˜Ý[ÛˆŠ‹KKÊ^Û]Ü‹ËWO[Ë˜[Y[ÖÈˆÌÌŒÌÍH‹ˆÍNH‹ˆÎLÍÌˆ—N–ÛË˜ÛÛÖÈˆØM˜Œ˜Î‹ˆØÎY™H‹ˆÍÍ™ŽÈ—N–ÈˆØ™NLYˆ‹ˆØÌÎM‹ˆØYMˆ—KÈˆÙLØMŽ‹ˆÙY˜Îˆ‹ˆØÎØÈ—KË˜Ý[\™OOOH›ÙÖÈˆÍÌÍÍˆ‹ˆÎNNH‹ˆÍŒÙˆ—N–ÈˆØX˜MÎY‹ˆÙÙXÌˆ‹ˆÍÎÌŽH—KÈˆØYÌÍH‹ˆØÙŽLMˆ‹ˆÍŽLÙŒÌ—WVÛËœ]š[™×KÏ[Ëœ]š[™ÏOOLËXÏÍLŽŒ‹LLÌÛXÏÌŽ›Ëœ]š[™ÏOOLÌN‹LL‹ÙÙ›ÜŠ]OLÝOŽÝJÊÊ^Û]JËJOOžÛ]YJÊOÙÎ›JK]
ÊOÛN™ÊNÜ™]\›–Ø‹J‹
JËŒLK_NÙ›ÜŠ]ÏK[ÌŽÙÏÌŽÙÊÊÊ^Û]OYÊšÚYŠJI‰”Ý
JÚÌŠOJJY›ÜŠ]LØØŠÊÊ^Û]XŠ™‹M‹OYŒ‰‰ŠOOLOOYLJOØNŠŠÙÊILÏÜŽœË[JÚJÏËŒMN‹Œ
KÏ\
K
KO\
‹
KÏ\
‹
Ù‹KŒ
K\
K
Ù‹KŒ
NÛ‹šJËKËJK‹šJËËJ____Y[˜Ý[ÛˆSÊ‹KJ^Û]Ï[™]ÈË\˜[™
‹šY
ÎLNJÝ
ŒÍLMÊÍŽLÌJKÏJË
OO››Ê‹Ë
NÚYŠË˜›ØÚÜÏV×KKšÚ[™OOH˜Ù[\ˆŠ^Û]Ï[‹šYÌ‹L[‹šYÌ‹MÍ\ÊË
NÚYŠ‹˜[Y[ÚU
Ë‹Ë
N•SÊË‹Ë‹J_SÊË‹ËŠK‹˜Ý[\™I‰›‹œÚ]\Ë›[™ÝOOLI‰˜ÛØ\Ý\Ý[˜ÙJ‹ŒÌŠOŒ	‰ŠœŠË‹ŒÊŒÌŠKÌ‹Ž‹JKË˜›ØÚÜËœ\Ú
ÍŒÌ‹LJJKÈÝÛˆ‹˜Ø[˜[‹™\Ù\‹œØZÝ\˜H—Kš[˜ÛY\Ê‹\JJ^Û][‹\OOOHœØZÝ\˜HÌŽŒÎÙ›ÜŠ]ˆÙ–ËLKWJY›ÜŠ]OLÝOÝJÊÊ^Û]YŠŠÊÊ‹\OOOH˜Ø[˜[ÌŒ
JKÏJKLJJŒLNNØÛØ\Ý\Ý[˜ÙJ‹ÊOLÍ
[JË‹ËË˜[™
ÌŒNLJÛ‹šY
ŒMÎJÝJŽLJÙŠKJKI‰•ŠËËËŠJ__ZYŠ‹\OOOHœØZÝ\˜H‰‰šJY›ÜŠ]LÙŽÙ
ÊÊ^Û]LÍËLÍŠ™Ù›ÜŠ]OKLLÝOLÝJÊÊ^Û]]JŒ‹ÏZ
ÌŒŠËŒÌŠœ
œÚYŠË˜˜\ŠˆÍŒŒÎM‹ÜË—KÜ
Ì‹
ÌŒŠËŒÌŠŠ
ÌŠJŠŒ‹—KŒÊKILOOL
^ÛËœ\
œ›Ý[™‹IMÈˆÙÌÎLŽHŽˆˆÙ™ŽYÌ‹ËLKŒË‹ŽKŒMËŽ
NÙ›ÜŠ]HÙ–ËLKWJ[Ëœ\
˜Þ[[™\ˆ‹ˆÍÌŒŽLÍ‹ËLKŒÊÛK‹KŒÌËJNÛËœ\
˜ÛÛ™H‹ˆÙ™˜ÎMŒ‹ËL‹Ž‹‹ŒMËŽMŒMÊ____Y[ÙHYŠÈœÜ‹˜Ø\][‹›X[›Üˆ‹™˜\›H—Kš[˜ÛY\ÊKšÚ[™
JYÊË‹KË‹K[KŠNÙ[ÙHYŠKšÚ[™OOHØ\™ŠP”ÊË‹KËJNÙ[ÙHYŠKšÚ[™OOH˜Ø\ÝHŠYÔÊË‹KËJNÙ[ÙHYŠKšÚ[™OOHœÝYÙHŠX”ÊË‹KËJNÙ[ÙHYŠKšÚ[™OOH™›Ü™\ÜË\ÜŠ^ÛË˜Ü˜YÜÏ[™]ÈËTÊËKËKË˜Ü˜YÜÊNÛ]ÏHˆÍÌŒMMÈ‹HˆÍLMØˆŽÙ›ÜŠ]LLNÚNNÚ
ÏLŠ^Û]YKžŠÙKœÚYÛŠšÚYŠËœ\
˜›Þ‹ËKž‹ŒM‹MNKŽMJK	NOOMJY›ÜŠ]ˆÙ–ËM‹ŒË‹Œ×J[Ëœ\
˜Þ[[™\ˆ‹Kž
Ù‹K‹ŒÎ‹ËŒÎ
__Y[ÙHKšÚ[™OOH™›ÜÕÊË‹KËJN™KšÚ[™OOHÝÛˆÜ•
Ë‹KËJ_
[JË‹KžKž‹Ë‹JKI‰•ŠËKžKž‹ËŠJN“”ÊË‹KžKž‹Ë‹KKšÚ[™
NÛ]O[Ë™š[š\Ú
JNÚYŠK\Ù\‘]K˜›ØÚÜÏ[Ë˜›ØÚÜË	‰–ÊKËJKKšÚ[™OOH™›Ü™\ÜË\ÜŠ^ØK\Ù\‘]K™›Y]V×KK˜Y
Ë˜Ü˜YÜË™š[š\Ú
[JJNÙ›ÜŠ]ÝN˜ËŽ›XY[™ÎšY™Ú^™N™Ÿ[Ùˆ”Ê^Û]OSMJË[‹
NÝKœÜÚ][Û‹œÙ]
Kž
ØËKžŠÙKœÚYÛŠ›
KKœ›Ý][Û‹žOZKœØØ[KœÙ]ØØ[\ŠŠKK˜Y
JKK\Ù\‘]K™›Y]œ\Ú
J__ZYŠKšÚ[™OOHœÜŠ^ØK\Ù\‘]K™›Y]V×NÙ›ÜŠ]ÈÙ–ËLKWJ^Û][™]ÈÎÚYŠXÕ
‹KÊJXÛÛ[YNÛ][™š[š\Ú
JNÚ˜Ø\ÝÚYÝÏZKK˜Y

KK\Ù\‘]K™›Y]œ\Ú

__ZYŠËœ›ÝÜŠ^Û]Ï[Ëœ›ÝÜ‹™š[š\Ú
JNØËœÜÚ][Û‹œÙ]
KžÊKžKžŠJÍŒ‹KžŠÌ
KË˜Ø\ÝÚYÝÏZKK˜Y
ÊKK\Ù\‘]Kœ›ÝÜXß\™]\›ˆK˜Ø\ÝÚYÝÏXKœ™XÙZ]™TÚYÝÏZK_Y[˜Ý[ÛˆSÊ‹K
^Û]O[™]ÈËÏ\˜[™
X]š[][
KÌŒMÎJJÓX]š[][
LLJJÛ‹šY
ŒÍNLÎJK[‹˜ÛÛÏ[‹\OOOH›ÛØ[›ÈŸ‹\OOOHœšYÙH‹O\ÈˆÍÍNŽHŽœÏÈˆÍŒØHŽ›‹™žOÈˆØ˜ÍÌLˆŽˆˆÍÍMÎNÈŽÙ›ÜŠ]LÛMŽÛ
ÊÊ^Û]JJÛÊ
JJŒMJ
ÛÊ
JJŒMXÛØ\Ý\Ý[˜ÙJ‹
NÚYŠ_Ž‹œÜ	‰”Ý
[‹œÜž
O‰‰”Ý
[‹œÜœÚÜ™JOLÌ›ØY\Ý[˜ÙJ‹
OM
XÛÛ[YNÛ]O[›Ê‹
KRœÊ‹
KÏQ™J
‹Œ
Û‹šY
JÙ

‹ŒNJNÚYŠÏ‹Ìß‰‰›Ê
OŒÍÊ^Û]OKJÛÊ
JŒKŒÍÙ›ÜŠ]LØNØŠÊÊ^Û]Z
Ñ™JŠŒ‹
J˜Š›KOY
Ù
ŠŒ‹
J˜Š›K[›Ê‹JKÏJ‹ŒKKŒÎJ˜ŠJ›NÚKœ\
˜˜[‹‰LÈˆÎÎMÍˆŽ˜K‹KŒM‹KËN
ËÍ
ËŠK‰‰šKœ\
˜˜[‹ˆÙMY˜Y™ˆ‹ŠËŒNJËKÊ‹ŽMKŠËÌŠËŠ__Y[ÙHYŠŒÉ‰ˆ\‰‰ˆ\Ê^ÚYŠ‰‰›Ê
OŒMI‰–Èœ[H‹˜ÛÜ˜[—Kš[˜ÛY\Ê‹˜š[ÛYJJZYŠ
^ÊKœÝÏÏÏV×JKœ\Ú
È˜ÛØÛÛ]‹KM‹ÊJNÙ›ÜŠ]LØLØŠÊÊ[Ê
_Y[ÙHÊKKÌ‹ÊNÜ	‰ŠKœÝÏÏÏV×JKœ\Ú
Û‹Ù]Èœ\ÚŽˆ™[™H‹KŽŠÙÊ‹ŒK
ÙJNÛ]O[‹Ù]ÈˆÍŽMLHŽ›‹™žOÈˆØÎNMÙŽˆˆÎNXXMŽÙ›ÜŠ]LØŒŽØŠÊÊ^Û]XŠŒ‹OZ
Ì‹Ž
‘™J
J›Ê
KY
Ì‹Ž
™

J›Ê
KÏ]JÌJÛÊ
JŒ‹ŒŽÜKšJÞKKŒ‹KKL‹—KÞJËŒŒKKKKŠËŒMWKÞJÌŠ‘™J
KËŠÙ

WK‰MÛNˆˆÙXYˆŠ_ZYŠ›XYÚXÏ‹ŒÎ
Y›ÜŠ]LØÎØŠÊÊZKœ\
˜˜[‹™ÛÝË
Ñ™JŠŒÊJŒ‹JÌ‹ŒM‹
Ù
ŠŒÊJŒ‹‹Š_Y[ÙHYŠŒL	‰ˆ\‰‰›Ê
OŒMŠZK˜˜\ŠˆÎXMÍML‹ÚLËJËŒLWKÚ
ÌËJËŒNK
ÌWKÊKK˜˜\ŠˆØ˜ŽMH‹ÚJËŒŒKKÚLKJËM
Ì—KŒJNÙ[ÙHYŠ‰‰ˆ\Š^Û]O[Ê
OOÈˆÙ™ŽMNŽˆˆÙ™™™ŽÙ›ÜŠ]LØNØŠÊÊ^Û]XŠ’›ËÍNÚKšJÚKŒNJ™

KJËŒK
ËŒNJ‘™J
WKÚ
ËŒNJ™

KJËŒL‹KŒNJ‘™J
WKÚ
Ñ™J
J‹ŽKJËŒLK
Ù

J‹ŽWKJ_ZKœ\
˜˜[‹KJËŒKŒÌËŒNŒÌÊ__ZYŠZKœ›[™Ý	‰ˆZKœÝÊ\™]\›ˆ[Û]ÏZK™š[š\Ú
JNÜ™]\›ˆ	‰–ÊËKLJKË˜Ø\ÝÚYÝÏHLKßY[˜Ý[Ûˆ“Ê‹J^Û][™]ÈX\OKLYM‹ÏLÙ[˜Ý[ÛˆŠJ^ØI‰Š‹œ™[[Ý™JJKKš\Ò[œÝ[˜ÙYY\ÚØK™\ÜÜÙJ
N˜K˜]™\œÙJÏOžØËš\ÓY\Ú	‰ŠË›X]\šX[\Ù\‘]Kœ›Ý]\É‰ŠË›X]\šX[\Ù\‘]Kœ›Ý]\Ë™\ÜÜÙJ
KË›X]\šX[™\ÜÜÙJ
JKËš\Ò[œÝ[˜ÙYY\ÚØË™\ÜÜÙJ
N˜Ë™Ù[ÛY]žK™\ÜÜÙJ
J_JJ_Y[˜Ý[ÛˆÊKËHLJ^ÚYŠJ[	‰˜œŠKXKËXÊOŒ
J^ÚOXKÏXÎÙ›ÜŠ]ÙˆÛÜ›Ê^Û]Y[˜Ý[ÛŠKÊ^ÚYŠYËš\ÊJJ^Û]TÊ
NÙËœÙ]
K
K	‰ŠœÜÚ][Û‹œÙ]
žžJK‹˜Y

J_\™]\›ˆK˜Y
JKË™Ù]
J_KOY[˜Ý[ÛŠKË
^Û]OSX]™›ÛÜŠ
TÊKÓJKÏSX]™›ÛÜŠ

ÔÊKÓJKOSX]™›ÛÜŠ
‹TÊKÓJKÏSX]™›ÛÜŠ
ŠÔÊKÓJNÙ›ÜŠ]PNÕWÎÕ
ÊÊY›ÜŠ]ÏQNÐÏZÎÐÊÊÊ^Û]J
ËJJ“KJÊËJJ“KOXœŠY‹YŠNÒO”ßÝ

OŒKŒJšÊÓ_Ý
ŠOŒKŒJšš
Ó_
ËJ__KXKZžXËZžKO]™Ù]

NÚYŠÝ

OŒKŒJšÊÌŽLÝ
ŠOŒKŒJšš
ÌŽL
^ÚYŠJ^Ù›ÜŠ]HÙˆKœ\Ë˜[Y\Ê
J\ŠJNÝ™[]J
_XÛÛ[Y_\[”›ØYÊ
NÛ]]_Ü\Î›™]ÈX\›ØÚÜÎ–×_KÏ\œ\ËO[™]ÈÙ]Üœ›ÝÜœÏV×K™›Y]V×K˜›ØÚÜÏV×K›™X\V×K™Ü›Ý™\ÏV×KœÙ]

NÛ]XŠœ‹

OOš“Ê
JNÚYŠ
Y›ÜŠ]HÙˆ\Ù\‘]K˜›ØÚÜÊTÝ
SVÌJOLL	‰”Ý
‹SVÌWJOLL	‰œ˜›ØÚÜËœ\Ú
JNÙ›ÜŠ]OLÓO™\ÝšXÝË›[™ÝÓJÊÊ^Û]ÏZ™\ÝšXÝÖÓWKXœŠTËž‹TËžŠNÚYŠŠËšÚ[™OOHØ\™ÌLÌŒŒŒÌ
JXÛÛ[YNÛ]OT
ËšÚ[™OOH˜Ø\][ÍLNŒÎL
KÏXŠœÈŠÓJÈŽˆŠÐJÊÙŠÊO×ÙŠ
NˆˆŠK

OO”SÊËKJJNÐI‰Š˜›ØÚÜËœ\Ú
‹‹—Ë\Ù\‘]K˜›ØÚÜÊK›™X\‹œ\Ú
ÊJKË\Ù\‘]K™›Y]	‰œ™›Y]œ\Ú
‹‹—Ë\Ù\‘]K™›Y]
KË\Ù\‘]Kœ›ÝÜ‰‰œœ›ÝÜœËœ\Ú
Ë\Ù\‘]Kœ›ÝÜŠ_^J›KŒŒ
KË
OOžÛ]OTNØŠ™ÈŠÓJÈŽˆŠÔÊÈŽˆŠÐK

OO”“ÊKËJJ_JNÛ]YK›[ÙOOOH›]H‹ÏYK›[ÙOOOH[˜HŽÞJMÍLÏÌLÌŽÌ
KË
OOžÛ]OT
ÌLNÏÌŒNŒMŒ
OÌŽŒÏXŠŠÓJÈŽˆŠÔÊÈŽˆŠÐK

OO‘XŠKËJJN×É‰”MI‰œ™Ü›Ý™\Ëœ\Ú
Ê_JKÝ
ÛØ\Ý\Ý[˜ÙJŠJOLL	‰žJMÌÍK
KÊOO˜Š˜™XXÚŠÓJÈŽˆŠÔË

OO–SÊKÊJJKJÍÍÏÌMŽŒLLË
KÊOO˜Š™ˆŠÓJÈŽˆŠÔË

OO‘XŠKËÊJJNÙ›ÜŠ]ÓK×[ÙˆÊ[Kš\ÊJ_
ŠÊKË™[]JJJ___\™]\›žÛ™X\˜žNÝ™X[Nœß_]˜\ˆ“ÏX˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
^ÝÛÜ›J[Ù[X]š^
™XÍ
ÜÚ][Û‹KŠJKž^ŽÙÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
ÜÚ][Û‹KŠNßXÙ[˜Ý[ÛˆÓÊŠ^Û]O]•
ŠK[™]È™KO[™]ÈœËÏ[™]ÈœÎÚKœ\
œ›Ý[™‹ˆÍØLH‹ËËKŒÊKKœ\
œ›Ý[™‹ˆÙŽNH‹K‹‹ŽËŽ
NÙ›ÜŠ]Ù–ËLKWJY›ÜŠ]HÙ–ËLKWJZKœ\
˜ÛY™ˆ‹ˆÌÌNMÎH‹
žË‹ŒÍJžKKŒËKM
NÙ›ÜŠ]LÞÞ
ÊÊZKœ\
˜˜[‹ˆÍØLH‹ŠÞ
ŒKŽKË^
‹KËË^
‹ŒÌ‹Ë^
‹ŒÌŠKKœ\
˜ÛÛ™H‹ˆÙ™ŽMYˆ‹
Œ‹L‹^
‹ŽKK‹^
‹ŒM^
‹ŒKJNÛË˜˜\ŠˆÍØLH‹ÌKËMMKKŠKËœ\
œ›Ý[™‹ˆÍY˜ÎXMˆ‹M‹MKKËÊKËœ\
œ›Ý[™‹ˆÙ™™LØY‹NMËKKÍK‹Ž
NÙ›ÜŠ]Ù–ËLKWJ[Ëœ\
œ›Ý[™‹ˆÌMÌÌÍH‹M‹ËMKË
Œ‹ÌËŽJKËœ\
˜˜[‹ˆÙ™™˜Y˜H‹M‹ŽMKM‹Œ‹
ŒËŒKŒŒËŒŠKË˜˜\ŠˆÙ™˜Î˜È‹ËMKMËKËLËŒÊžKŒÊNÛ][Ë™š[š\Ú

NÜ‹œÜÚ][Û‹œÙ]
M
K˜Y
K™š[š\Ú

KŠK‹˜Y

NÛ]ÏQÔË˜ÛÛ™J
NÝ˜]™\œÙJOžÞš\ÓY\Ú	‰Š›X]\šX[\Ê_JNÛ]O\˜[™
JKÏMÌ[™]È™K[™]È™J™]È›Ø]Ì\œ˜^JÊ˜ÊKÊKP\œ˜^K™œ›ÛJÛ[™Ý˜ßK

OO–ØJ
JŽ‹J
JJ
JŽ—JNÛœÙ]]šX]JœÜÚ][Ûˆ‹
NÛ][™]ÈœŠ™]ÈÜŠÜÚ^™N‹ŒÍË˜[œÜ\™[ˆLÜXÚ]N‹Ž\Üš]NˆL_JJNÙ‹›X]\šX[›Û™Y›Ü™PÛÛ\[O^OžÞ™\^ÚY\^™\^ÚY\‹œ™\XÙJˆÚ[˜ÛYHÙÙ\Y—Ý™\^ˆ‹ÛÔÚ[Ú^™O[Z[ŠÛÔÚ[Ú^™KKŠNÂˆÚ[˜ÛYHÙÙ\Y—Ý™\^˜
K™œ˜YÛY[ÚY\^™œ˜YÛY[ÚY\‹œ™\XÙJˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[ˆ‹ˆÚ[˜ÛYHÛÛÜ—Ùœ˜YÛY[‚ˆ™XÌˆÜÝYÛÔÚ[ÛÛÜ™KNÂˆ›Ø]\Ý[[™Ý
™XÌŠÜÝž\ÜÝžJ‹ÜÝžJŒKŒŠJNÂˆY™\ÙPÛÛÜ‹˜JLK‹\Û[ÛÝÝ\
ŒŒKK\Ý
NÂˆ
_K‹™œ\Ý[PÝ[YHLK‹˜Y
ŠNÛ]O^ÜÛ›ÝÎŒMÍÍÌŒMKÜž\Ý[ŒLLNÎKØZÝ\˜NŒMÍNŒŒK›ÛØ[›ÎŒMÍÍKÜÜ™NŒMÍÌŒŒÌ‹›Ü™\ÝŒMÍÍŒÍKÛÜ˜[ŒLMÎMÎKÚÞNŒMÍÍNÌ_KJJOOž^J“X]™›ÛÜŠÞJK^J‹KÏKNNNNKOLHLNÜ™]\›ˆØš™XÝ˜\ÜÚYÛŠ
K‹ËKË
OOžÛ]OTËœÝÙ\Š”ÜË˜ÛÛÜ‹œÙ]‘ÐŠKKJK›\œ
ËœÝÛ™KÌÊJKË™[Z\ÜÚ]™K˜ÛÜJË™ÛÝÊK›][\TØØ[\ŠŒMÊJNÛ]Ï^OË\NÚYŠš\ÚX›OVÈœ[™H‹™›Ü™\Ý‹œÜÜ™H‹˜ØXÝ\È—Kš[˜ÛY\ÊÊKš\ÚX›J^Û]^
‹ŒŒKLŒŠÍ
™
ŠKLLÊÍ
‘™JŠNÝœÜÚ][Û‹œÙ]
Kž
Ð‹›ÊK‹
KKžJÓ
Kœ›Ý][Û‹žOKŒŽ
ËŒMJ‘™JŠK‹œ›Ý][Û‹žKŒ
ËŒÍŠ‘™J
‹Ž
K‹œ›Ý][Û‹žKŒMÊ™
Š_XœŠ‹YËK[JOŒÌÌ	‰ŠÏ]‹OSKH^JNÛ]O^
‹ŒNKÏYÊÑ™JJJŽ[KJÌMŽŒÍ
KY
JJM‹ÏZ\Û[™]
Ë
KLKZ

œŠË]‹SJKMN
KÍ
KXÍ
Î
‘™JŠ‘JJÑ
ŠÊÍLŠNÊÍMJÌLÊ‘™JJNÚYŠK™Ü›Ý\œÜÚ][Û‹œÙ]
ËÝ
ŠÌMKÏÛ›ÊËËPËžPËžJJÍÎŒMJK
KK™Ü›Ý\œ›Ý][Û‹œÙ]
ŒJ™
Š‘JKXÚKÌ‹QKŒJ‘™JJK–VˆŠKK\]J
‹ŠOOžÛ]Z\Û[™]
‹ŠNÜ™]\›ˆÛ›Ê‹Sž‹SžJJÌÍNJK‹š\ÚX›OHH]V××_O‹ŒMKY‹š\ÚX›J\™]\›ŽÙ‹›X]\šX[›ÜXÚ]O]V××OËŽJ‹ŽË‹›X]\šX[œÚ^™OKŒÌÊËŒ
”Ë›XYÚXÊ”‹›X]\šX[˜ÛÛÜ‹œÙ]^
V××_MÍÌL
K›\œ
Ë™ÛÝËJNÛ]OVÈœÛ›ÝÈ‹œØZÝ\˜H‹œÚÞH‹˜Üž\Ý[—Kš[˜ÛY\ÊÊNÙ›ÜŠ]LÔÎÔŠÊÊ^Û]Ð‹WOYÔ—KLKŒŠÐJŒËÚœÙ]VŠ‹ŠÜ
‹]ŠÑ™J
ÔŠJ“ŠÞ
Œ‹ŠKÊÌM
Ü
]ÊÞ
ŠOËLÎŒŠJÐJ‘™J
‹ŽJÔŠJŒË
KJÜ
KSJÙ

ÔŠJ“‹ŠJ_Z›™YYÕ\]OHLKÙÜ˜^™\ŽJ_]˜\ˆ›OX[šY›Ü›H›Ø]\ÚËšYÚÝÜ›KÝ\Z[‹›ÝË™Z[›ÙÙ˜[ÛÛÛKÜ[[X™\‹›ÞKÚYÝÑ[NÂ[šY›Ü›H™XÌÈ™X[TÚÞKÛÛ\‹[˜NÂ[šY›Ü›H™XÌÈÜš^›Û•[™[š]Â™›Ø]\ÚŒJ™XÌˆ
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
KKžJNÂŸB˜	ÏS›JØ[šY›Ü›HØ[\\Œ‘Ü˜Z[‹ÛÝY›ÛÂ˜\žZ[™È™XÌÈÛÜ›Â›ÚYXZ[Š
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
ŠK‹KJœÚYÝÑ[JKKŠNÂŸXÏ\ÞÜÚÞN–WÊ›JKÙXN–—Ê›J_N›[VÖËŒM‹ŒNKKŒ‹ŒKËŒLKŒÎKKŒŒ‹ŒMWKËŒLËŒLLËKŒWWKŒOJ‹K
OO“œ™YXÙJ
KÛË‹ËWJOOšJØJ‘™JÊ›ŠÜŠ™K\Ê
K
KRX˜]šX]H™XÌˆœ™XZÙ\ŽÂ˜\žZ[™È›Ø]Ý\™“\Â[šY›Ü›H›Ø]ÝÜ›NÂ[šY›Ü›H™XÌˆ˜\ÙNÝ[šY›Ü›H™XÌÈ[œË\ÙNÂ˜\žZ[™È™XÌÈÛÜ›™[Â‹ËÈH\Û[™ÈYH[™™YÈÙˆÝ\Ø[™ÈÙˆ[š]Èœ›ÛHHZYHÙˆHÛÜ›ˆHÛ™H›Ý[™ÈÝXÚ[X™\œÈÙ™‹[™HÙXB‹ËÈÚ]Ú\ËˆÛÈ]™\ž][™È\™H\ÈÛÝ[Yœ›ÛHHØ\Z[Žˆ™[œ›ÛHH^YKÛÜ›œ›ÛHH[ÞH][Ý™\ÈÛ›H˜\™[K‚›ÚYXZ[Š
^Âˆ™XÌÈ\ÜÚ][ÛŽÂˆžJLLÍKŠÍMKŠœÝÊXœÊžJK™XÌŠ‹ŠJNÂˆ™XÌˆO]™XÌŠž\žJNÂˆ›Ø]Ø]™\ÏYÝ
™XÌÊ	Ó›X\
O˜Ú[ŠÝ
K™XÌŠ	Û–ÌKÑš^Y
J_K	Û–ÌWKÑš^Y
J_JJJÜ\ÙK‰Èž^ˆ–Óš[™^ÙŠŠW_JX
Kš›Ú[Š‹Š_JK™XÌÊ	Ó›X\
O›–Ì×KÑš^Y
ÊJKš›Ú[Š‹Š_JJNÂˆÝ\™“\Xœ™XZÙ\‹žNÂˆ›Ø]Xœ™XZÙ\‹ž
ÝØ]™\ÊŠKŠËŽJœÝÜ›JJŠK‹\Û[ÛÝÝ\
Î‹LK‹[™Ý
JJJNÂˆÛÜ›]™XÌÊKž
Ø˜\ÙKžKžJØ˜\ÙKžJNÜ™[]™XÌÊKžKžJK[[œÎÂˆÛÔÜÚ][Û\›Ú™XÝ[Û“X]š^
›[Ù[šY]ÓX]š^
™XÍ
žKKŠNÂŸXS›JÙ˜ŠØ[šY›Ü›H™XÌÈÙXUÛ™NÂ‹ËÈHØ[YH]Ú\È\Èœ\Ú]H]ÚÙY\È]È[X™\ˆÚ[ˆH[ÞH[Ý™\Ë‚™›Ø]ÙXPœ\Ú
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
ÛÛKŠNÂŸX^ØÛX\Ž–ÌMÌMŒŽLŒÍNMÙKMWKÜ]X[–ÎŽMŽÍËLLŽŽMKŒMWK˜Z[Ž–ÌLLŒNNLLMLÍ‹ŽM™KMWKZ\Ý–ÌMMÌÌÌ‹ŽLNŽKMKŒŒ×KÛ›ÝÎ–ÌMÍÌŽMKLŒNÍŒ‹NKŒLNK]\›Ü˜N–ÎŒKLMMÍÎËŒYKMWK\Ý–ÌMŒÌLMÌKLÍLÌMÌËŒËŒML×K[X™\Ž–ÌMLLÎLŽL‹ŽŒLWK›ÛÛN–ÌMÍŽMÍÌKLNMMÍÌLŒÎKMW_NÙ[˜Ý[Ûˆ’
Š^Û]O[™]È™KV×KO\˜[™
LŠNÙ›ÜŠ]ÏLÜÏLLÜÊÊÊ^Û]OZJ
JŒLŒÏZJ
JÍKZJ
JŒLŒÝœ\Ú
KËKË
_YKœÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÊJNÛ]Ï^ØÛØÚÎžÝ˜[YNŒK›Ü˜ÙNžÝ˜[YNŒ_K[™]ÈÛÊK™]È
Ý[šY›Ü›\Î›Ë˜[œÜ\™[ˆL\Üš]NˆLK™\^ÚY\Ž˜ˆ[šY›Ü›H›Ø]ÛØÚË›Ü˜ÙNÂˆ˜\žZ[™È›Ø][NÂˆ›ÚYXZ[Š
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
ËJOOžÜ‹š\ÚX›OXO‹ŒKË˜ÛØÚË˜[YO\ËË™›Ü˜ÙK˜[YOX__]Ú[™ÝËœ\˜]PÝ]\ÜÐÛØÚÏJ
OO›™]ÈÍÝÚ[™ÝËœ\˜]UÙX\ÛœÏ^Ü›Ùš[\Î™›Ùš[N›Y‹]XÚÜÎœÍNÝÚ[™ÝËœ\˜]RÛ›ØÚÜÙYY^ÛXZÙN™ËÛÛ™šYÎ•_NÝÚ[™ÝË›XZÙUš\ÝOY[˜Ý[ÛŠŠ^Û]O[™]ÈØÊØØ[˜\Î›‹[X[X\ÎˆLK[NˆLKÝÙ\”™Y™\™[˜ÙNˆšYÚ\\™›Ü›X[˜ÙHŸJNÒ\ËœÙ][ÙJ˜˜[[˜ÙYŠKKœÚYÝÓX\™[˜X›YR\ËœÝ]KœÚYÝÜËKœÚYÝÓX\\O\ÜÍN›Û][™]È\‹O[™]ÈšJŒKKŒÍL
KÏZ]Ê
NÝ™›ÙÏ[™]ÈL
LÍMÍÌ‹MÙKMJNÛ][™]È˜ÊMÍÌŽM‹‹ŒJNÜ‹˜Ø\ÝÚYÝÏHL‹œÚYÝË›X\Ú^™KœÙ]
LL
KØš™XÝ˜\ÜÚYÛŠ‹œÚYÝË˜Ø[Y\˜KÛY‹NMšYÚŽMÜŽM›ÝÛN‹NM™X\ŽŒK˜\ŽLŒJK‹œÚYÝË››Ü›X[šX\ÏKŒM‹œÚYÝË˜šX\ÏKLYKMNÛ]Ï[™]È˜ÊMÍÍÌËLŒM‹KŽJKO[™]È›ÊMÍŒMËËKJNÝ˜Y
‹‹\™Ù]ËJNÛ]Ï^Ý˜[YNŒK^Ý˜[YNŒKRÓÊ
K^Ý˜[YNŒKJÚžNœWÊJKKË\ÊKOT˜JÌLŽÌÍÍMÎŒLÍMÍÌŠKT˜JÌMÌŒÍŒMÍMLÌŒŠKÏT˜JÌLÌÎŒÍŽLÍÍÊKO[™]È™KT˜JMÍÌŽMŠKT˜JMMMNMÊKOT˜JMÍLMÊK[’

KÏ^ÙÜ˜Z[Ž–]KÝ\™˜XÙ\Î“Î™[YYœÎ’ÛÝY›Ûš—Ê˜[™
NJJKÛÛ\ŽžÝ˜[YN™˜Ê
_K[˜NžÝ˜[YN™˜Ê
_KÚYÝÑ[NžÝ˜[YNŒKÛÛÛNžÝ˜[YNŒKÜ[žÝ˜[YNŒK[X™\ŽžÝ˜[YNŒK›ÞNžÝ˜[YNŒK™X[TÚÞNžÝ˜[YN”˜JMÍÍÌŒMJ_KžÝ˜[YNŒK\ÚÎ˜ËšYÚ›Üš^›Û•[žÝ˜[YN”˜JMÍÍÌŒMJ_K™[š]žÝ˜[YN”˜JMÍÍÌŒMJ_K™Z[žÝ˜[YNŒKÝÜ›NžÝ˜[YNŒKÝ\Z[ŽžÝ˜[YNŒK›ÝÎžÝ˜[YNŒK›ÙÙ˜[žÝ˜[YN‘˜ÛX\–Í_KÙXUÛ™NžÝ˜[YN›™]ÈJKKJ__KO^ØÛX\Ž–ÌKKWKÜ]X[–ËŽÎÍ—K˜Z[Ž–ËŽKŽŽKZ\Ý–ÌKŒKŽÍKÛ›ÝÎ–ÌKŒL‹Í‹×K]\›Ü˜N–ÌKŒKŽŽNK\Ý–ÌKŒËKŒL‹Œ—K[X™\Ž–ÌKŒËŽ—K›ÛÛN–ÌKŒ‹ŽNKŒ—_KÏL[™]ÈYJ™]ÈÛŠLŒ‹
K™]È
ÜÚYN‹™\^ÚY\Ž’“Ëœ˜YÛY[ÚY\ŽœÒËœÚÞN‰Ë[šY›Ü›\ÎË\Üš]NˆL_JJKÏHšYŠÝ\™“\‹ŒJ^Ý™XÌÈÜ™[˜\žOXÛÛØÛÛ]™XÌÊŒNŒMËŒÌJNÈŠØˆ›Ø]œ›Ý]^\™L‘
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
‹ÛÜ›žJJNßH‹OH™ÛÑœ˜YÐÛÛÜ]™XÍ
ÛÛKŠNÈ‹ÏX˜\žZ[™È›Ø]Ý\™“\Â˜
ÊÒËœÙXN
Kœ™\XÙJKÊÑJK[™]ÈYJYNK
KÏ[™]ÈYJ™]ÈÛŠ‹‹M‹MŠK™]È
Ý™\^ÚY\Ž™Rœ˜YÛY[ÚY\ŽšË[šY›Ü›\Î“Øš™XÝ˜\ÜÚYÛŠËÚÛYNžÝ˜[YN•K˜\ÙNžÝ˜[YN›™]ÈY_K[œÎžÝ˜[YN›™]È_K\ÙNžÝ˜[YN›™]È__J_JJKPË™Ù[ÛY]žKQ˜]šX]\ËœÜÚ][Û‹O[™]È™J™]È›Ø]Ì\œ˜^J‹˜ÛÝ[
ŒŠKŠNÑœÙ]]šX]J˜œ™XZÙ\ˆ‹JNÛ]V×KPYOOYJŠLÍJÍMJYJYJNÙ›ÜŠ]YOLÐYO‹˜ÛÝ[ÐYJÊÊ^Û]OPŠ‹™Ù]
YJJKOKPŠ‹™Ù]JYJJNÚJšJÔJ”OÍŒ
ÍŒ	‰”‹œ\Ú
ÚNYKšKŽ”K˜YNŒKZ

œŠKJKMLŒ
KÌ
_J_[]HLNÐË™œ\Ý[PÝ[YHLKËœ›Ý][Û‹žKXÚKÌ‹˜Y
ÊNÛ]O\˜[™
LJK[™]È™KV×NÙ›ÜŠ]YOLÐYOLŒÐYJÊÊRœ\Ú

J
OOÌN‹LJJŠJÕJ
JŒŠKJ
KJ
JNÓ‹œÙ]]šX]JœÜÚ][Ûˆ‹™]È™JÊJNÛ][™]ÈœŠ‹™]ÈÜŠÜÚ^™N‹M‹ÛÛÜŽŒMMMK˜[œÜ\™[ˆLÜXÚ]N‹ŽŸJJNÑ‹™œ\Ý[PÝ[YHLK˜Y
ŠNÛ]Ï[[Ï[™]ÈKÏ[[[[^Ù›Ü›NŒ]‹LKÌK^Ù›Ü›NŒ]‹LKÌKO^Ù›Ü›NŒ]‹LKÌK^Ù›Ü›NŒ]‹LKÌKO^Ù›Ü›NŒ]‹LKÌK[[™O[[YO[[™O[[O[[YOHLKO[[YOV×KÏV×KOYÛØ˜[\Ë›X]ÚYYXOËŠŠ™Y™\œË\™YXÙY[[Ý[ÛŽˆ™YXÙJHŠKOYÕ
œËÑÜ›Ý\™_JKÙO^]JËÑÜ›Ý\™_KL
KYOLÝ˜Y
K™Ü›Ý\ÙJNÛ]PYOOžÐYK˜]™\œÙJOOžÚKš\ÓY\Ú	‰ŠK™Ù[ÛY]žK™\ÜÜÙJ
KK›X]\šX[Ë›X\	‰šK›X]\šX[™\ÜÜÙJ
J_JNÙ›ÜŠ]HÙˆYK\Ù\‘]K™›YÕ^\™\ß×JZK™\ÜÜÙJ
_NÙ[˜Ý[Ûˆ™J
^Û]YOT^KœÚ\X\™ËšÙ^J
_ÚYŠYOOORYJ\™]\›ŽÛ]O^]JËÑÜ›Ý\™_KL^KœÚ\X\™™š]
YJJNÙ›ÜŠ]HÙˆ›‹˜[Y\Ê
JZK˜Y
JNÚKœÜÚ][Û‹˜ÛÜJÙKœÜÚ][ÛŠKKœ]X]\›š[Û‹˜ÛÜJÙKœ]X]\›š[ÛŠKKœØØ[K˜ÛÜJÙKœØØ[JKKš\ÚX›OWÙKš\ÚX›KK\Ù\‘]K™š]
^KœØ]™K™ÙX\ŠKK\Ù\‘]KœZ[ÛÛÝ\œÊ^KœØ]™JKœ™[[Ý™JÙJK
ÙJK˜Y
JKÙOZKYOPY_[][™]ÈÎÙ›ÜŠ]YOLÐYOŒŽÐYJÊÊ[œ\
˜›Þ‹YILÈˆØÎNMHŽˆˆØXÍÍˆ‹
YJËJKÌŒ‹KKËŽŒÍKŒ
NÙ›ÜŠ]YHÙ–ËLKWJ^Ù›ÜŠ]OLÚOMNÚJÊÊ[œ\
˜›Þ‹ˆÍÍMÌ‹YJŒKŽKŽ‹KÍKKKŒMKŽMKŒJNÛœ\
˜›Þ‹ˆÙ™˜ÎMMÈ‹YJŒKŽKKÎŒMŒMKJ_[]][™š[š\Ú

K™O[™]ÈKÝ[™]ÈKO[™]ÈKO[™]ÈKO[™]ÈKÙO[™]ÈKYO[™]ÈÝÙO^ÞNŒ]ÚŒ›ÛŒNÝ˜Y
]
K]š\ÚX›OHLK	‰—ÙK˜]™\œÙJYOOžÐYKš\ÓY\Ú	‰YK™Ù[ÛY]žK˜]šX]\Ë›X]	‰ŠYK›X]\šX[T]K˜ÛÛ™J
KYK›X]\šX[›Û™Y›Ü™PÛÛ\[O\]K˜Z[
L
KYK›X]\šX[˜Ý\ÝÛT›ÙÜ˜[PØXÚRÙ^OJ
OOˆœ™X[X›Ø]Š_JNÛ]	[™]ÈÎÙ›ÜŠ]YOLÐYOÐYJÊÊ^Û]OPYJŒKLÊËŒÌ‹OQ™JJJÎKYOY
JJÎKÙOLLJÐYJŒŒÉœ\
˜˜[‹ˆÍÍÍŒÍMH‹KÙKYKNÌ‹JK	œ\
˜Þ[[™\ˆ‹ˆÎ™H‹KÙJÌŒYKË
NÙ›ÜŠ]YOLÖYOÎÖYJÊÊIœ\
œ›Ý[™‹ˆÙ™™™˜H‹JÙ
YJJŒÌKÙKNKYJÑ™JYJJŒÌK‹L‹
K	œ\
˜ÛÛ™H‹ˆÌÌMØÈ‹JÙ
YJJŒ‹ÙJÌÌËYJÑ™JYJJŒ‹‹
NÉœ\
˜Þ[[™\ˆ‹ˆÙ™™ŽY‹KÙJÌÎYKLÌKL
K	œ\
˜ÛÛ™H‹ˆÌNNŽÈ‹KÙJÍ‹YKLËŽKLÊ_[]ÙOI™š[š\Ú

NÝ˜Y
ÙJNÛ]O[™]ÈÎÙ›ÜŠ]YOLÐYONÐYJÊÊ^Û]OPYJŒ‹OMŽJÕJ
JŒÌYOLÎ
ÕJ
JŒLMËÙOQ™JJJ”KYOY
JJ”NÝKœ\
œ›Ý[™‹YILÏÈˆÙ™˜ŒÌˆŽˆˆÙ™˜H‹ÙKYKYKKK‹ËKJKKœ\
˜Þ[[™\ˆ‹ˆÍÍÌÌÌÙ‹ÙKYKL‹YKKŒË‹KŒÊKKœ\
˜˜[‹ˆÙ™™ŒØY‹ÙKYKL‹ŒËYKÍŽKÍ
KKœ\
˜›Þ‹ˆÙLÍLÌ‹ÙKYKLËŒKYKŒK‹ŒLÊ_[]YO]K™š[š\Ú
JNÝYK˜Ø\ÝÚYÝÏHLK˜Y
YJNÛ]ÙOV×NÙ›ÜŠ]YOLÐYONÐYJÊÊ^Û]O[™]È™NÙ›ÜŠ]HÙ–ËLKWJ^Û]YO[™]ÈÎÜYKšJÌKÔJŒ‹KKÌKŒWKˆÙ™™™Y˜HŠKYKšJÔJŒ‹KKÔJŒËŒŒ‹—KÌKŒWKˆÙ™™˜™XÈŠKK˜Y
YK™š[š\Ú

J_\ÙKœ\Ú
JK˜Y
J_[]™O^Û[ÙNˆ˜˜[[˜ÙYŸKYO\ÓJØØ][Û‹œÙX\˜ÚK\Ë

OOœ™K›[ÙJKÛ™X\˜žN•KÝ™X[N’_OV“Ê™JK]S×ÊË›ÊK][”ÊœË›ÊK™OYPJœË›ËÛÜ›ËÛ[X]P]ŒK
YKJOOJYKK\
JNÙÛØ˜[\Ëœ\˜]SYÙ[™ÏP™NÛ]	OU—ÊœË›ËÛÜ›ÊKÙOKNNKÙOKNNKLY•
œË›ÊK›]TÊœË›ÊKPÊœË›ËJKÛ[ÊK
YKKJOO››ÊYKKJJÚÚ
YKYKž
ÚKYKžJÔJJKVÖËLK‹KŒ‹MK‹KWKÌK‹KŒ‹MËÍK×KËLKK‹Œ‹L‹LKŒ—KÌKŒMK‹ŒÍKKËLKŒMK‹ŒÍKKMWKÌKKKŽMKŽKKŒWKËLK‹KŽMK‹KŒÍWKËLKŒÍKKŒ‹MËÍKKŽWKÌKMKKŒ‹MK‹ŒÍWKÌ‹ŽK‹ÍKWK›[™]ÈX\Ù[˜Ý[Ûˆ
YJ^×ÙK\Ù\‘]K™š]
^KœØ]™K™ÙX\ŠNÛ]OT^KœØ]™K˜Ü™]ÎÙ›ÜŠ]ÔKYW[Ùˆ›Š\YKš\ÚX›OZKš[˜ÛY\ÊJNÙ›ÜŠ]OLÔOK›[™Ý	‰”O›[™ÝÔJÊÊ^Û]YOZVÔWKÙOT^K˜Ü™]ÖÜYWNÚYŠRÙJXÛÛ[YNÛ]YO\›‹™Ù]
YJNÚYŠVYJ^Û]T^K[\ÖÒÙK™œ›ÛWOËœ[Ü_ßK]JÜYW_Øš™XÝ˜[Y\Ê
K™š[™
O–‹›˜[YOOORÙK›˜[YJJOË›ÛÚË[]ËœÙYYÏÔJÌKÛI
œË^Kš\ÛJÙK™œ›ÛJ_ÛÜ›ÖÌKš[X[ˆ‹]ÚÚ[™ˆÝÛˆ‹›
ŒËŽ›K˜˜[[˜ÙYŠNÖYO[™]È™KYKœØØ[KœÙ]ØØ[\ŠKÓÜËœØØ[JKYK˜Y
ÛŠKÙK˜Y
YJK›‹œÙ]
YKYJ_[]Ó™K]‹—OQÔWK[PYJÔJŒ‹ŒÎÖYKœÜÚ][Û‹œÙ]
™K]ŠKYKœ›Ý][Û‹œÙ]
ŒJ‘™J[ŠŒKJKŠËŒN
‘™JŽ
[ŠKKŒŽ
—ÙKœ›Ý][Û‹žŠKYK˜Ú[™[–ÌK\Ù\‘]K›[Ý™OËŠ[‹
__[]›[™]ÈKZO[™]ÈK[Ï[™]ÈKÙO[™]ÈKYO[™]È]Ù[˜Ý[Ûˆ™J
^Û]YOYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÚYŠPYJ\™]\›ŽÛ]OWÙK\Ù\‘]Kš[NÙ›ÜŠ]HÙ–ËLKWJ^Û]YOTOÈ‹HŽˆŠÈ‹ÙOPYVÈ\\ˆŠÜYWKYOPYVÈ™›Ü™X\›HŠÜYWK™OPYVÈš[™ŠÜYWNÞ›‹œÙ]
J‹Ž‹KKŒLÊKK›ØØ[ÕÛÜ›
›ŠKYK˜Ú\ÝÛÜ›ÓØØ[
›ŠK›‹œÝXŠÙKœÜÚ][ÛŠNÛ]]VYKœÜÚ][Û‹›[™Ý

KS™KœÜÚ][Û‹›[™Ý

KXÛ[\
›‹›[™Ý

KŒK]
Ý‹KŒJK[J]
ž]
ÛŠ›‹]ŠŠKÊŠ›ŠNÞ›‹››Ü›X[^™J
KZKœÙ]
J‹MKLKKŒŠKZK˜YØØ[Y™XÝÜŠ›‹[ZK™Ý
›ŠJK››Ü›X[^™J
KÙK˜ÛÜJ›ŠK›][\TØØ[\Š[ŠK˜YØØ[Y™XÝÜŠZKX]œÜ\
Ý
]
ž]][Š[ŠJJKÙKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊ[Ë˜ÛÜJYKœÜÚ][ÛŠK››Ü›X[^™J
KÙK››Ü›X[^™J
JK›‹›][\TØØ[\ŠŠK˜YØØ[Y™XÝÜŠÙK^]
K˜\T]X]\›š[ÛŠYK˜ÛÜJÙKœ]X]\›š[ÛŠKš[™\

JKYKœ]X]\›š[Û‹œÙ]œ›ÛU[š]™XÝÜœÊ[Ë˜ÛÜJ™KœÜÚ][ÛŠK››Ü›X[^™J
K›‹››Ü›X[^™J
JK™Kœ›Ý][Û‹œÙ]
Œ‹J‹ŒË
__[]ÙOQ—ÊœËË›Ë\Û[™]JKÙOYK™Ü›Ý\ÕÍÊÙJNÙ[˜Ý[ÛˆÝ

^ÐÙHOOYK™Ü›Ý\	‰ŠÙOYK™Ü›Ý\ÍÊÙJJ_[]ZSJ
KJ
OO›“JK™Ü›Ý\^K›[Ý[Û‹^K˜Z\“[Ý[ÛËŠ
KÜ‹^K[YKJ^K›[Ý[ÛË˜]ÏËLKÌ
JNÙ[˜Ý[ÛˆÝ
YKOHLJ^Û]OYK™Ü›Ý\YOX˜\JK^K›[Ý[Û‹^K[YJNÊ_YJI‰’
KYJK˜Ø\\™JJ_Y[˜Ý[Ûˆ
YKKKYJ^ÚYŠ^K™ÙÙK™[žOŒ
^Ñ

KÝ
JÜYKL
NÜ™]\›Ÿ[ÜXÚKÌ‹T^K™ÙÙK˜KJK™Ü›Ý\^K™ÙÙKYKKJKÝ
J_[]	[™]ÈNÕ›[Ý[Û”Ø[\OJ
OOžÛ]YOYK™Ü›Ý\OPYK\Ù\‘]K˜›Û™\ÎÜ™]\›žÜ›ÛÝYKœ]X]\›š[Û‹Ð\œ˜^J
K›Ú[Î“Øš™XÝ˜[Y\ÊJK›X\
OO”Kœ]X]\›š[Û‹Ð\œ˜^J
JK\ÎšKš\Ë™Ù]ÛÜ›ÜÚ][ÛŠ	
KÐ\œ˜^J
K™Y]–È‹H‹ŠÈ—K›X\
OOšVÈ™›ÛÝŠÔWK™Ù]ÛÜ›ÜÚ][ÛŠ	
KÐ\œ˜^J
J__NÛ]][[Ù[˜Ý[ÛˆÛŠYKKKYJ^Ò\Ë˜ÛÛ\[Y	‰Š\Ëœ˜Z[‹˜[YOL
NÛ]ÙOPYKÌYLËYOT^K˜Ø]™K™OVYKž]VYKž‹ZÙK˜™[ÝÎÚYŠQ]
^Ñ]]˜Ú[™[‹™š[\Š]O’]š\ÚX›I‰ˆR]š\ÓYÚ	‰’]OOZÙK™Ü›Ý\	‰’]OOZÙKœÚ[É‰’]OO]‹™É‰’]OOYK™Ü›Ý\	‰’]OO\‹\™Ù]
NÙ›ÜŠ]]Ùˆ]
R]š\ÚX›OHL_[]VYKœ[Ë˜›Ø\™[™ÏÝËšÜš^›Û•[˜[YK˜ÛÛ™J
K›\œ
Ëž™[š]˜[YKJN‹˜ÛÛÜŽÝ˜˜XÚÙÜ›Ý[™[‹™›ÙË˜ÛÛÜ‹˜ÛÜJŠK™›ÙË™[œÚ]OVYK›ÝÛ”Ú\ËŒN‹ŒK‹Ø]\‰‰Š‹Ø]\‹›X]\šX[[šY›Ü›\Ë˜ÛØÚË˜[YORÙJK‹š[[œÚ]OKŒÍK‹˜ÛÛÜ‹˜ÛÜJ
K‹œÜÚ][Û‹œÙ]
™JÍL]
ÍŒ
K‹\™Ù]œÜÚ][Û‹œÙ]
™K]
KËš[[œÚ]OVYKœ[Ë˜›Ø\™[™ÏËŽMN–YK›ÝÛ”Ú\ËŽN–YK™\šÏËŒŽ‹ŽKË˜ÛÛÜ‹œÙ]
YKœ[Ë˜›Ø\™[™ÏÌLLNLÎŒN–YK›ÝÛ”Ú\ÌMÍÌLLÎ‹›[\ÊKK˜ÛÛÜ‹œÙ]
MÍÌÎLŠKKœÜÚ][Û‹œÙ]
™K‹K]
KKš[[œÚ]OVYK›ÝÛ”Ú\ÍN–YK™\šÏÍÌŒLŒÝ

KK™Ü›Ý\\Ù\‘]KXÚÊÙKØ[Ú[™ËØZ]Ü›Ý[™ÜYY
K^K˜Ý]\ÜÔÜÙOËŠ
_^KœÝÚ[™É‰ˆJØ[Ú[™É‰”^KœÝÚ[™Ï‹ŠOÛÜT^K˜]XÚÐ[™ÛNŠØ[Ú[™ß^K™˜XÚ[™Ï”^K[YJI‰ŠÜXÚKÌ‹Y\ŠNÛ][Z[\ZYÚ

NÚYŠK™Ü›Ý\š\ÚX›OH\YKÙKš\ÚX›OX]š\ÚX›OQ‹š\ÚX›OHLKK™Ü›Ý\œÜÚ][Û‹œÙ]
™K[ŠÊØ[Ú[™ÏËŒNJ”Ý
™JØZ]
JNŒ
K]
KK™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
KT^K™ÙÙJ^Û]]Q

KÛÏU›Š
Ý[ŠNÚÝ
[‹]	‰ˆ[ÛÊ_T^KœÜÙJÙKÙJK^K™ÙÙI‰•
™K][ŠNÛ]VYKœ[Ë™›YÏOOH›™YYYš[ˆ‹]VYKœ[Ë™›YÏOOH˜›YXØ[‰‰–YKœ[‹˜›Ø\™[™Ë[]ÒÝ
ŠKŒJËŒŠJNœÒÝ
Í‹ŠKŒŽKJËÊJN–YKœ[Ë˜›Ø\™[™ÏÒÝ
ŽŠKŒÍJËLÊJN–YK›ÝÛ”Ú\ÒÝ
ŽMŠKŒËJËŒJJN’Ý
ÍŠKŒËJËJJKÛJ]ÌŒŠÊK˜\ÜXÝOÍŒ
NœÊYKœ[‹˜›Ø\™[™ÏÌŒNŒMÊJÊK˜\ÜXÝOÌÎŒ
N–YKœ[Ë˜›Ø\™[™ÏÌÍN–YK›ÝÛ”Ú\ÌÎŒÌ
KÞ›ÛÛK[]ÌŽœÌKŒŽŒÎÜYOÊKœÜÚ][Û‹œÙ]
™KKJÝ[‹]
KK›ÛÚÐ]
™JÑ™JJKKJÝ[ŠÓX][ŠŒŽTJK]Y
JJJNŠKœÜÚ][Û‹œÙ]
™KQ™JJJ“ÛŠ™

KÊÑ™J
J“Û‹]
Ù
JJ“ÛŠ™

JKK›ÛÚÐ]
™JÑ™JJJ–‹‹K]Y
JJ–ŠJK‹™]Z[ËšY]ÊKœÜÚ][Û‹YKÙJKÝK˜[YKžOKLYMZ˜[YKœÙ]
™KË]
KË˜[YOL˜[YOKK˜[YORÙKŠ
_Y[˜Ý[Ûˆ›ŠYJ^Û]OT^K˜Ý]\ÜÔÜÙOËŠ
NÚYŠJ\™]\›ˆŽJK™Ü›Ý\KÜŠOÊ
K™Ü›Ý\YJKL
NŠÍÊK™Ü›Ý\Kš[™^K™[\ÙYË‹‹šK[›š[™ÎØ[Ú[™ßJKL
NÚYŠ^K˜Ý]\ÜÑÝX\™ËŠ
J^ÞJK™Ü›Ý\
K›
K™Ü›Ý\^KÙX\Û’YËŠ
JNÜ™]\›Ÿ[]OT^K˜Ý]\ÜÑ›[˜ÚÔI‰”^K[YKTK˜]ŒÌI‰JK™Ü›Ý\^K[YKTK˜]LKKœÚYJ_U˜Ý]\ÜÔÝÙY\JYKKJOOžÛ]YOTKÙX\ÛŸ^KÙX\Û’YËŠ
_˜Ý]\ÜÈ‹ÙO\Í
YJVÐYWKYOT^K›YJ
K™OYK™Ü›Ý\]T^K™Ü›Ý[™
YKžYKžŠJÚ[\ZYÚ

KV×NÙ›ÜŠ]ˆÙ–ËKŒLËKŒKŒKŒL×J^Ó™KœÜÚ][Û‹œÙ]
YKž]YKžŠK™Kœ›Ý][Û‹œÙ]
^K˜]XÚÐ[™ÛK
K™K\Ù\‘]KXÚÊ^K[YKØ[Ú[™ËØZ]Ü›Ý[™ÜYY
NÛ][XÛ[\
JÛ‹JK[ŽJ™KË‹‹”K\ÙN[ŸK^K˜]XÚÐ[™ÛJNÜ	‰Š˜\J™K^K›[Ý[Û‹^K[YJK
™K]
JK
ÍÊ™KYKÙKœÙXÛÛ™Ê[‹Ë‹‹”K[›š[™ÎØ[Ú[™ßJJI‰‹œ\Ú
‹‹˜M
™KYJJ_\™]\›ˆ‹œÛÜ

‹[ŠOO›‹œÚYK›ØØ[PÛÛ\\™J[‹œÚYJJ_K˜Ý]\ÜÔ™XXÚ\ÏJYKKJOO”ÐJYKKK
YKÙJOO”^K˜Ø]™OÔ^K˜Ø]™KœÛÛY
YKÙJN•Ø[Y
YKÙKŒŒÊK^K™Ü›Ý[™^K˜Z\žOËš\ÊKšÚ[™
JKœ[šÕ\J
OOžÛ]YO[™]ÈJK
K˜\T]X]\›š[ÛŠ]œ]X]\›š[ÛŠKO[™]ÈJK
K˜\T]X]\›š[ÛŠ]œ]X]\›š[ÛŠNÜ™]\›žÞNYKžK[šKž__NÛ]›[™]ÈKÛÏ[™]ÈNÕ™X]›Ú™XÝ[ÛJYKJOOžÛ]OT^K›YJ
KYOT^K™Ü›Ý[™
YKžYKžŠJÊYK›ÝÜÝ\“Y
KÙOSX]›X^
ŽYKœÚ^™_JKYOV×NÚK\]SX]š^ÛÜ›

NÙ›ÜŠ]Ù–Ì‹Š’ÙKKŠ’ÙWJQ›‹œÙ]
YKžYJÜYKžŠKÛË˜ÛÜJ›ŠK˜\SX]š^
K›X]š^ÛÜ›[™\œÙJKJÛËžKKŒJI‰Š›‹œ›Ú™XÝ
JKYKœ\Ú
Þ‘›‹žN‘›‹ž_JJNÚYŠVYK›[™Ý
^Û]T^K\›ŠKX]˜][ŒŠYKžTKžKž‹PYKžŠJNÜ™]\›žÞŒK
‘™J
KN‹LK
“X]›X^
ŒÍKY

JKš\ÚX›NˆL__[]™OVYVÓX]™›ÛÜŠYK›[™ÝÌŠWK]SX]›Z[Š‹‹–YK›X\
Oœž
JKSX]›X^
‹‹–YK›X\
Oœž
JKSX]›Z[Š‹‹–YK›X\
OœžJJK[SX]›X^
‹‹–YK›X\
OœžJJNÜ™]\›žË‹‹“™Kš\ÚX›Nž]LKŒ‰‰KLKŒ‰‰›LKŒ‰‰[KLKŒŸ_KœÚ\œ™\ÜÏJ
OO–Ù˜K	×K™XÚÒZYÚJ
OO™K™Ü›Ý\œÜÚ][Û‹žK™XÚÓØØ[J
OO—ÙKÛÜ›ÓØØ[
K™Ü›Ý\™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈJJKÐ\œ˜^J
K›[ÛÜJYKJOO•œÙ]
YKJNÛ]MÝNK›Ï[™]È™K[[™]ÈX\\[™]È›Ø]Ì\œ˜^JŠ—Ý
ŒÊKØO[™]È›Ø]Ì\œ˜^JŠ—Ý
ŒÊNÞÛ]YOV×NÙ›ÜŠ]OLÚO‹LNÚJÊÊY›ÜŠ]OLÔOÝLNÔJÊÊ^Û]YOZJ—Ý
ÔNÐYKœ\Ú
YKYJÌKYJ×ÝYJÌKYJ×Ý
ÌKYJ×Ý
_^›ËœÙ][™^
YJK›ËœÙ]]šX]JœÜÚ][Ûˆ‹™]È™J\‹ÊJK›ËœÙ]]šX]J˜ÛÛÜˆ‹™]È™JØKÊJ_[][Ï[™]ÈYJ›Ë™]È
Ý™\^ÛÛÜœÎˆLÚYNœÝ˜[œÜ\™[ˆLÜXÚ]N‹ŽK[Z\ÜÚ]™NÌÍM‹[Z\ÜÚ]™R[[œÚ]N‹_JJNÛ[Ë™œ\Ý[PÝ[YHLK[Ëš\ÚX›OHLK˜Y
[ÊNÛ]›[™]È™KšO[™]È™JˆÙ™Y™ˆŠK[™]È™NÕ™›ÝÏJYKKOHˆÍ˜ÌÙÈ‹YO[[
OOžÚYŠ[Ëš\ÚX›OHHPYI‰YK›[™ÝŒKPYJ^Ð[‹˜ÛX\Š
NÜ™]\›Ÿ[[Ë›X]\šX[›ÜXÚ]O\YOË›ÜXÚ]OÏËŽK›œÙ]
JK›][\TØØ[\ŠŒŠNÛ]ÙOTŠYK›[™ÝŠNÙ›ÜŠ]YOLÖYOÙNÖYJÊÊ^Û]Ó™K]‹‹[‹OPYVÖYWK]S™INMËP[‹™Ù]
]
NÚYŠ\YI‰Š[šÈOOS™JJ^Û^ÚÎ“™KN–×_NÙ›ÜŠ]LÖÝÖŠÊÊ^Û]]J‹ÊÝLJJŒ‹LJJŒÛÏ^]
Ù
ŠJ’]ZO]‹Q™JŠJ’]ÛžKœ\Ú
›Ê\Û[™]
ÛËZJKÛËZJJ_[]ÛRÝ
‹‹›žJNÛžO[žK›X\
O’Ý
‹Û‹LËJJK[‹œÙ]
]
_Y›ÜŠ]ÛLÓÛÝÓÛŠÊÊ^Û]SÛ‹ÊÝLJJŒ‹LK]JYJ—Ý
ÓÛŠJŒËÛÏTÝ
ŠNÚ\–Ò]O^]
Ù
ŠJ[Š–‹\–Ò]
Ì—O]‹Q™JŠJ[Š–ŽÛ]ZOKJ‘™J™J‹ŽKZJÊÓÛŠJËŒÍJ‘™JÛŠŒ‹ŒÊÚJŒÊNÚ\–Ò]
ÌWO\YOÜYK›]™[
ËŒNJZKJÛÏ‹ŽNOËŒÍNŒ
N›žVÓÛ—JÊKJÐZJJ”ŠK
ŒKŠKJÛÏ‹ŽNOÌKŽŒ
NÛ]LORÝ


ÛËKÊKËŒJJ‹ŽK

™J™JŒKËZJŽJÓÛŠŒKŽJÑ™JÛŠJÓ™J‹ŒÊJKKÌŠKËŒŠJ‹Ë
K\
J‹Ž
NÞ‹˜ÛÜJ›
K›\œ
šKLJKØVÒ]O^‹œ‹ØVÒ]
ÌWO^‹™ËØVÒ]
Ì—O^‹˜Ÿ_^›ËœÙ]˜]Ô˜[™ÙJ
ÙKLJJŠÝLJJŠK›Ë˜]šX]\ËœÜÚ][Û‹›™YYÕ\]O^›Ë˜]šX]\Ë˜ÛÛÜ‹›™YYÕ\]OHL›Ë˜ÛÛ\]U™\^›Ü›X[Ê
_K™›ÝÕÜPYOOžÛ]OSX]™›ÛÜŠYJKOSX]˜ÙZ[
YJKYOP[‹™Ù]
INMÊKÙOP[‹™Ù]
INMÊNÜ™]\›ˆYOËšÏOOZI‰’ÙOËšÏOOTOÌKJÜYKžVÍJÊÙKžVÍK\YKžVÍJJŠYILJN›[NÛ]œÏ[™]ÈX\Õ[šÜÏJYKKJOOžÛ]YOSX]™›ÛÜŠ
KPYKž
KÌM
KÙOSX]™›ÛÜŠ
KPYKžJKÌM
KYOPYKšY
ÈŽˆŠÜYJÈŽˆŠÒÙNÚYŠPœËš\ÊYJJ^Û]™OQXŠYKYKÙK
NÐœËœÙ]
YK™OÜŠ™JN–×JK™OË™\ÜÜÙOËŠ
KœËœÚ^™OŒ	‰œË™[]JœËšÙ^\Ê
K›™^

K˜[YJ_\™]\›ˆœË™Ù]
YJ_Kœ›ØÚÜÏPYOO•K™Ù]
YJOËœ\Ë™Ù]
œŠOË\Ù\‘]K˜›ØÚÜß×K[šY›Ü›T˜[šÏJ
OO™K™Ü›Ý\\Ù\‘]K›X\š[™T˜[šË™˜XÚ[™ÏJ
OO›™]ÈJJK˜\T]X]\›š[ÛŠK™Ü›Ý\œ]X]\›š[ÛŠKœÝYÙOZÙK™›ÛÏRÛÛ]	ÏLKœLOLÙLÜXÚK˜OLKšLÛOLšLO[™]ÈÔÏY˜ÊLK
KTÏY˜Ê
K˜‹ÛOV×K[™]ÈX\OLÙ[˜Ý[Ûˆ”ÊYKKJ^Û]YOUK™Ù]
YJOË›™X\ŽÚYŠ\YOË›[™Ý
\™]\›‹LKÌÚYŠ˜ˆOO\YJ^Ô˜\YK‹˜ÛX\Š
KÛOV×NÙ›ÜŠ]ÙˆYJ\\]SX]š^ÛÜ›
L
K˜]™\œÙJ]OžÛ]š\ÓY\Ú	‰ˆ[]š\Ò[œÝ[˜ÙYY\Ú	‰›]š\ÚX›I‰‘ÛKœ\Ú
]
_J_[]ÙOKÍKYOSX]™›ÛÜŠKÒÙJK™OSX]™›ÛÜŠKÒÙJK]VYJŒLMÍŠÓ™NÚYŠ‹š\Ê]
J\™]\›ˆ‹™Ù]
]
NÛ]V›ÊYKKJNÒKœÙ]
TËœÙ]
KŠÌŒŒJKÔÊKK™˜\LŒŒŽÛ][RKš[\œÙXÝØš™XÝÊÛKLJVÌOËœÚ[žOÏËLKÌÜ™]\›ˆ‹œÚ^™OŒÎ	‰’‹˜ÛX\Š
K‹œÙ]
][ŠK[ŸY[˜Ý[Ûˆ›J
^Û]YO\™K›[ÙOOOH›]H‹O\™K›[ÙOOOH[˜H‹OPYOÎ™MšOÍMŽŒNYMÙ˜OSX]›Z[ŠOÒÝ
KŒÍK]šXÙT^[˜][ßJN™]šXÙT^[˜][ßKYOËŽÎšOÌ‹ŒÍNŒKMKØŠKÊ[›™\•ÚY
š[›™\’ZYÚ
JJK	ÏY˜KœSÙLKœÙ]^[˜][Ê˜JKKœÙ]Ú^™JÛØ˜[\Ëœ\˜]UšY]ÜÜËÚY[›™\•ÚYÛØ˜[\Ëœ\˜]UšY]ÜÜËšZYÚ[›™\’ZYÚLJKK˜\ÜXÝJÛØ˜[\Ëœ\˜]UšY]ÜÜËÚY[›™\•ÚY
KÊÛØ˜[\Ëœ\˜]UšY]ÜÜËšZYÚ[›™\’ZYÚ
KK™›ÝZK˜\ÜXÝŽÍÍŒK\]T›Ú™XÝ[Û“X]š^

_U›J
KY]™[\Ý[™\Šœ™\Ú^™H‹›JNÛ]TÏSžJ
KUŽ

KTÏUŽ
L
K”Ï[Ê
KÛ[[Ù[[”Ï]Ê
KÔÏIJ
KXSPJ
KO[J
NÙ[˜Ý[Ûˆ
YKKKYKÙKYOPYJ^ÒXŠ
KKœ™\ÝÜ™J
NÛ]™O]\[Ùˆ^OH‰‰Š^K›ÛŸ^Kœ›Ø[JNÚYŠ™I‰”^K˜Ø]™I‰šÙK˜™[ÝÊ^ÑÙËšYJ
KËœÚYÝÑ[K˜[YOL™I‰Š™K™Ü›Ý\š\ÚX›OHLJKYI‰ŠYOËœÚÝÊLJKYOHLJK	‰Šœ™\ÝÜ™J
K›Y\Úš\ÚX›OHLJKÛŠYKKYKÙJKYOËœØ[\J\™›Ü›X[˜ÙK››ÝÊ
JNÜ™]\›ŸZYŠ]
^Ù›ÜŠ]ÙHÙˆ]
TÙKš\ÚX›OHLÑ][[˜˜XÚÙÜ›Ý[™[[K˜ÛÛÜ‹œÙ]
MÍŒMÊ_[]]S™I‰šI‰”^KœØ]™KœÝ˜^OËšYOOH™ZYÚØZÙHÔ^K™ZYÚØZÙN›[^]Ë™Ù]˜]™[

KS™I‰”^Kœš[YRXÙTšYK[]ŸË›Ù™œÙ]\^Y\‹ž
Ê[Ëž
K]\^Y\‹žJÊ[ËžŸ
KVYKÌYLËÛS™I‰ˆHT^K˜Z\Ë›Ý™\‹ZI‰ˆSÛ‰‰”^KØYOËŠ]
K][‰‰ˆZ\Û[™]
]
OÒÝ
ŒÎ
^KœÙXOËØ]™OËŠ]‹˜]
OËš
JËŠN“ÛÌ“™I‰”^K˜Z\Ë›ÛÔ^K˜Z\‹žKT^K˜Z\‹šÕØ[ÒZYÚ
^Y\‹ž^Y\‹žJJÝ‹›Y–ËTŠKŽKŒ‹XÛØ\Ý\Ý[˜ÙJKZKž]ZKžJJ‹Œ
N•Ø[ÒZYÚ
]
KÝÙX]\Ž›ÛËÝ™[™ÝZKÙ™œÚÜ™N›LKÛØ\Ý•ZOZI‰ˆSÛÞÝÙX]\ŽšKÙX]\‹Ý™[™ÝŒ_N˜Û[X]P]
]
KÒÝK™‹›KQKÑWOQÛÛ×_˜ÛX\‹OS™I‰ˆZOÔ^KœÙXKœÝÜ›NŒ	ORÝ
QJZKJK‘O[ÛÏOOH˜]\›Ü˜HÐZNŒÒ\Ë˜ÛÛ\[Y	‰Š\Ëœ˜Z[‹˜[YOXÛ[\
	KJJNÛ]šY
YKÌYLÊ’›ËÌÍŒ
Kœ[˜[YOZ

ŒQš
JŒ‹ŒÊK[OXË˜[YOZ
KTÝ
šKŒ
JŒ‹ŒJK˜PYKÌYLÊ’›ËÌÍŒÑO]ËœÛÛ\‹˜[YKœÙ]
ËKŒÎ
‘™J˜ŠKJ‘š
ËŒKŽ
K››Ü›X[^™J
KQO]Ë›[˜K˜[YKœÙ]
KŒÍŠË
‘™J˜ŠKKŠ‘š
ËŒËKŽJK››Ü›X[^™J
NÜ‹š[[œÚ]OJ‹ŒÌ‹]œŠŒKŒMŠJŠKIJ‹ŒJK‹˜ÛÛÜ‹˜ÛÜJŠK›\œ
K[JK›\œ
œŠKËš[[œÚ]OLKŽLKKŽMÊœ‹KŒÌJ”[K›šYÚ]œ‹Ë˜ÛÛÜ‹œÙ]^
MÍÍÌÊK›\œ
œŠK›\œ
JÝJKZJ‹ŒJK™›ÙË˜ÛÛÜ‹˜ÛÜJJK›\œ
JÝJKZJK›\œ
[J‹ŽLJK›\œ
ËœŠ‹ŽM
K™›ÙË™[œÚ]OQ˜ÛX\–ÍJÊÑKQ˜ÛX\–ÍJJZNÛ]Z_ZÜÏVÒœÊ‹V‹ž]V‹žJN”ÙÏZOÌNŒKZ
LKÍL
KL\ÜË™\šÊ™Ë[O\ÜË›XYÚXÊ™Ë\ÜËœÝÙ\Š™ÎØK˜ÛÛÜ‹œÙ]
MÍŒMÊKK™\Ý[˜ÙOMËKœÜÚ][Û‹œÙ]
]
Í‹]
KKš[[œÚ]OJÊÍJœŠJ™L‹
K]]ÜËÊKË™ÛÛÛK˜[YOYL‹ËœÜ[˜[YOV[KËš›ÞK˜[YO\ÜËœ^J™ËË™[X™\‹˜[YO\ÜËœ™Y
™ËËœ™X[TÚÞK˜[YK˜ÛÜJÜËœÚÞJK›\œ
JMLÍMMÊKËNŒ
K›][\TØØ[\ŠKKŽÊœŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
K
Ý™›ÙË˜ÛÛÜ‹›\œ
K˜ÛÜJÜË™›ÙÊK›\œ
JLMLMNL
KJKŠ‹ÌŠN™›ÙË˜ÛÛÜ‹›\œ
ÜË™›ÙËŠ‹ŽJJK›][\TØØ[\ŠK]Š‹ŠœŠK™›ÙË™[œÚ]JÏ\ÜË›Z\Ý
™Ë‹š[[œÚ]JLKKŒÊ™LŠËŒMÊ–[K‹˜ÛÛÜ‹›\œ
ÜË™ÛÝËŠ‹ŒÌJKË˜ÛÛÜ‹›\œ
ÜË™›ÙËŠ‹
KËš[[œÚ]JLKKJ™LŠËŒMJ–[KËšÜš^›Û•[˜[YK˜ÛÜJ™›ÙË˜ÛÛÜŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KËž™[š]˜[YK˜ÛÜJJ™ŠJK›][\TØØ[\ŠK]œŠ‹ŽLŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KË™›ÙÙ˜[˜[YO]™›ÙË™[œÚ]KË™Z[˜[YOPZJš›KËœÝÜ›K˜[YOIKË˜[YO[ÞÛ]ÙOSVÛÛ×_K˜ÛX\‹ÙO]ËœÙXUÛ™K˜[YKÝTÉ‰”Ý
TÊOÔŠKÝ
TÊJ‹ÊNŒNÔÏ[ÙKœÙ]
ÙKž
ÊJÊÙVÌKLJJZKSÙKž
J™ÝÙKžJÊJÊÙVÌWKLJJZKSÙKžJJ™ÝÙKžŠÊJÊÙVÌ—KLJJZKSÙKžŠJ™Ý
_]Ë˜Ý\Z[‹˜[YO\‘JŠMŠË
œŠKË˜›ÝË˜[YOJKYLŠJŠÛÏOOH˜›ÛÛHŸÛÏOOHœ˜Z[ˆÐZNŒ
JŠK]œŠK˜[YOVË˜[Y[ÙÎŒ˜[YI‰Š	J‹˜[Y[‹ËË‹ËœŠKËšÜš^›Û•[˜[YK˜ÛÜJ™›ÙË˜ÛÛÜŠK˜ÛÛ™\[™X\•ÔÔ‘ÐŠ
KË™›ÙÙ˜[˜[YO]™›ÙË™[œÚ]JNÛ]ŒS™I‰ˆZOÔ^KœÙXK˜ÛX\š[™ÎŒLS_ŒŸ™I‰ˆZI‰”^KœÙXKœÝÙ[‹ŒŽÚYŠŒ‰‰ŠË˜›ÝË˜[YORÝ
Ë˜›ÝË˜[YKŒŠK‹˜ÛÛÜ‹›\œ
JMÍÊKŒŠ‹ŠK‹š[[œÚ]JÏ[ŒŠ‹ÍJKJ^ÝË˜›ÝË˜[YOLË™Z[˜[YORÝ
Ë™Z[˜[YKJKËšÜš^›Û•[˜[YK›\œ
JLÍLLLŠKJKËž™[š]˜[YK›\œ
JÍMŒÌJKJNÛ]ÙOT^KœÙXK™›\ÚÝËšÜš^›Û•[˜[YK›\œ
JMÎÎÊKÙJKËž™[š]˜[YK›\œ
JLMLŽÊKÙJ‹Ê_ZYŠLŠ^Ù›ÜŠ]ÙHÙˆŠ^Û]ÙOLŠ”ÙKšKÝTÙK™˜YNÒK˜\œ˜^VÓÙWOT^KœÙXKØ]™RZYÚ

ÔÙK™]
ÔÙK™‹^K[YKK˜\œ˜^KÙJJ™ÝK˜\œ˜^VÓÙJÌWJYÝRK›™YYÕ\]OHLHLY[ÙH	‰ŠK˜\œ˜^K™š[

KK›™YYÕ\]OHLHLJNÝŠ	JKJ]
KÝK˜[YKžOKLYMÛ]ÚS™I‰”^KœØØ]\Ü›ÝÙÑOSÚ	‰”^K[YKSÚ˜]‹ÞË‹‹“ÚYÙN”^K[YKSÚ˜]N›[Ô
K]™K›[ÙKÝK˜[YKÑK
ÙKÙJOOš\Û[™]
ÙKÙJOOOZI‰ˆUœÛÛY
ÙKÙKKŒJJKš\Ú]ÜIK\]JK]™K›[ÙJK™JK]]
K]
K]™I‰šOË›˜[YOOOH•Ú[™\œ‰‰”^K[K˜Ý\œ™[ËœÝ\ËšÛÒÚ\šS[™OËŠ
JK˜XÝ[ÛY]
K]
NÙ›ÜŠ]ÙHÙˆK˜[Y\Ê
JTÙK™›Y]™›Ü‘XXÚ

ÙKÝ
OO“ÙKœÜÚ][Û‹žOKŒŠ‘™J
ŒKŠÙÝ
ŒŠJNÔ
K]ÜË™K›[ÙJK›ŠK]œ‹\‹LJNÛ]˜S™I‰ˆHZI‰ˆHT^K™šYÚ[™ÏËŠ
NÐ˜‰‰ŠQÙO	‰ŠÙO[
KÙO[
NÛ]˜S™I‰ˆHZI‰›QÙI‰›QÙO‹I‰›UÙO‹ŒNÚYŠ
ÏJ
˜ÌNŒ
KZ
J”ŠKŒJK˜ŠY›ÜŠ]ÙHÙˆœ[ÜJ
JTÙKš\ÚX›I‰˜œŠÙKœÜÚ][Û‹ž\ÙKœÜÚ][Û‹ž‹[]
O‰‰ŠÙKš\ÚX›OHLJNÙ›ÜŠ]ÙHÙ–Ë‹‹”˜[

K‹‹™K˜™X\ÝÊ
WJZYŠÙOËš\ÚX›J^Û]ÙOTÙKœÜÚ][Û‹ž\ÝTÙKœÜÚ][Û‹ž‹[]]ZKœÜÚ][Û‹ž\]ZKœÜÚ][Û‹ž‹[]ZOU]
•]
Ô]
”]KœÏRÝ
ŠKŒË
ÙJ•]
ÙÝ
”]
KÚZJJKŒOXœŠÙKU]
‘œËÝT]
‘œÊNÊœÏ‹ŒMI‰˜ŒO	‰”ÙKœÜÚ][Û‹žKR]MŸ˜‰‰˜œŠÙKÝ
O‰‰”ÙKœÜÚ][Û‹žKR]ŠI‰ŠÙKš\ÚX›OHLJ_Y›ÜŠ]ÙHÙˆK˜[Y\Ê
JY›ÜŠ]ÙHÙˆÙKœ›ÝÜœÊSÙKœ›Ý][Û‹ž[
‹ÚYŠËœÜÚ][Û‹œÙ]
]
KœÜÚ][Û‹œÙ]
]]
KÙKœÜÚ][Û‹œÙ]
Ý
]
ÍOË\OOOHœÚÞHÍLNŒMM
JÑ™J
‹ŒÊJ‹]
KYKš\ÚX›OHHZI‰–ÈœÜÜ™H‹œØZÝ\˜H‹ÝÛˆ—Kš[˜ÛY\ÊK\JKYKš\ÚX›I‰YKœÜÚ][Û‹œÙ]
Kž
Ñ™J
‹ŒLÊJŒŒKŒÊÑ™J
‹ŒÌJJËKžJÙ

‹ŒLJJŒNJKÙKš\ÚX›OZOË\OOOHœÚÞHŸÛÏOOH˜›ÛÛH‰‰ZO‹K‹\™Ù]œÜÚ][Û‹œÙ]
]]
K‹œÜÚ][Û‹˜ÛÜJÑJK›\œ
QKœŠK‹œÜÚ][Û‹žORÝ
ŒÌË‹œÜÚ][Û‹žJK‹œÜÚ][Û‹œÙ][™Ý
L
K\ËœÝ]KœÝXYJ^Û]ÔÙKÙKÝOQÞJ]]‹œÜÚ][Û‹ž‹œÜÚ][Û‹žK‹œÜÚ][Û‹ž‹NÜ‹œÚYÝË›X\Ú^™Kž
NÜ‹\™Ù]œÜÚ][Û‹œÙ]

ÔÙK]
ÓÙK]
ÙÝ
_\‹œÜÚ][Û‹˜Y
‹\™Ù]œÜÚ][ÛŠNÙ›ÜŠ]ÙOLÔÙOÙK›[™ÝÔÙJÊÊ^Û]ÙO\ÙVÔÙWKÝ[
‹ŒLJÔÙJ‹ÍÓÙKœÜÚ][Û‹œÙ]

Ñ™JÝ
JŠL
ÌLŠ”ÙJKÎ
Ò]
Ñ™JÙJJJŒL‹]
Ù
Ý
JŒLÌJKÙKœ›Ý][Û‹žOYÝÙK˜Ú[™[–ÌKœ›Ý][Û‹žQ™J

ÔÙJJ‹ÙK˜Ú[™[–ÌWKœ›Ý][Û‹žKSÙK˜Ú[™[–ÌKœ›Ý][Û‹žŸ[]ÛÏ]\[Ùˆ^OH‰‰”^KœÚ\ÛYÛÏËš\›ÏYÛÏË˜X›Ø\™	‰ˆUÛŽÚYŠ™I‰š™J
KK˜[YO[Ý

KK™Ü›Ý\\Ù\‘]KXÚÊØ[Ú[™É‰ˆX›ËØZ]Ü›Ý[™ÜYY
KÙK\Ù\‘]KXÚÊØ[Ú[™ÊK™I‰Š^K˜Ý]\ÜÔÜÙOËŠ
_^KœÝÚ[™É‰ˆJØ[Ú[™É‰”^KœÝÚ[™Ï‹ŠJOÛÜT^K˜]XÚÐ[™ÛNŠØ[Ú[™ß\OOKXÚKÌŸ™I‰”^K™˜XÚ[™Ï”^K[YJI‰ŠÜXÚKÌ‹Y\ŠK]Ø[Ú[™É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙORÝ

ÜŠÔJJNÙK™Ü›Ý\\Ù\‘]K˜›Û™\ËšXYœ›Ý][Û‹žOTÙJ”ŠŒŒKÝ
YKKŒLJJ‹M
_YK™Ü›Ý\š\ÚX›OHHZI‰ˆRÙKÙKš\ÚX›OHZI‰ˆRÙNÛ]›ÏZI‰\[Ùˆ[\ZYÚOH™[˜Ý[ÛˆÚ[\ZYÚ

NŒOS™I‰šI‰ˆX›É‰ˆUÛ‰‰ˆZ[\[YI‰”^K˜[Ø\šÏËÜ
]
_ÙK™Ü›Ý\œÜÚ][Û‹œÙ]
]
Ü›ÊÛJÊØ[Ú[™ÏËŒNJ”Ý
™JØZ]
JNŒ
K]
KK™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
NÙ›ÜŠ]ÙOLÔÙOŽÔÙJÊÊ^Û]ÙO]Ø[Ú[™ÏÑ™JØZ]
ÔÙJ˜ÚJNŒÙK›YÜÖÔÙWKœ›Ý][Û‹žSÙJ‹ŽJÜ›ÊŠÙOËŒMN‹KŒŠKK˜\›\ÖÔÙWKœ›Ý][Û‹žKSÙJ‹L‹\›Ê‹ŒŸ[]›O]\[Ùˆ^OHÔ^KœÚ\›[›OTŠŒKX]˜XœÊYK^š
KÌYLÊKÛOLKÊJÊ›OËœÜYY
KÍÌ
K	OLKSX]™^
R›JŒ‹ŠK[SÜËœØØ[JËKÛSÜËœØØ[JŒ‹ŽKVÙ
›OË˜ÛÝ\œÙ_
K™J›OË˜ÛÝ\œÙ_
WKXYŒJ
ÛÌJ˜[]
ÛÌWJ˜[
K˜YŒJ[ÌJ˜[][ÌWJ˜[
K‘OYŒJ
ÛÌWJ˜Û][ÌJ˜Û
KQOYŒJ[ÌWJ˜Û]
ÛÌJ˜Û
NÙÙKžJÏJ
XŠÑ˜ŠJ‹J’ÛJŠJËŽJ‰JKYÙKžJJ‰KÙKœ]Ú
ÏJ
˜‹UXŠKÊŠ˜[
JŒKŠ’ÛKYÙKœ]Ú
J‰KÙKœ›Û
ÏJ
‘K]QJKÊŠ˜Û
JŒKŒŠ’ÛKYÙKœ›Û
J‰NÛ]ØYÙKžN×ÙKœÜÚ][Û‹œÙ]
ŒMŠÓØ‹]
KÙKœ›Ý][Û‹œÙ]
ŒÊ‘™J
KÜ‹ŒMJ‘™JKJ›
K–VˆŠNÙ›ÜŠ]ÙOLÔÙOŽÔÙJÊÊ^Û]ÙO]Ø[Ú[™ÏÑ™JØZ]
ÔÙJ˜ÚJNŒÝT^KšÛ›ØÚÔ\˜ÚÌ”Š›ËË
NÙK›YÜÖÔÙWKœ›Ý][Û‹žSÙJ‹ŽJÙÝ
ŠÙOËŒMN‹KŒŠKK˜\›\ÖÔÙWKœ›Ý][Û‹žKSÙJ‹L‹YÝ
‹ŒŸZYŠ™I‰”^KœšYOËš[™É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]ÙHÙ–È‹H‹ŠÈ—JTÙVÈ\\ˆŠÓÙWOËœ›Ý][Û‹œÙ]
L‹ŽMKÙOOOHŠÈËKŒMŽ‹ŒMŠKÙVÈ™›Ü™X\›HŠÓÙWOËœ›Ý][Û‹œÙ]
KŒL‹
NÙK™Ü›Ý\œ›Ý][Û‹œÙ]
ŒËÜ‹J^KœšYKœÚY_
J‹ŒLK–VˆŠ_Y[ÙHK™Ü›Ý\œ›Ý][Û‹›Ü™\H–VˆŽÚYŠ™I‰”^K˜][ËØ[	‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ËÙOT^K˜][ÝSÙONÙ›ÜŠ]Õ]][Ù–ÖÈ‹H‹KÈŠÈ‹WWJ^Û]ZOQ™JÙJŠÔ]
˜ÚJNÔÙVÈ\\ˆŠÕ]OËœ›Ý][Û‹œÙ]
ÝËL‹JËŠšZN“ÙOÍËKŽ
šZN‹L‹Œ‹ÝÌ”]ËKŒÎ‹ŒÊKÙVÈ™›Ü™X\›HŠÕ]OËœ›Ý][Û‹œÙ]
ÝËKKK
šZN‹KŒË
KÙVÈYÚŠÕ]OËœ›Ý][Û‹œÙ]
ÝËKŽMKKŠšZN“ÙOÍËÊšZN‹KŒÊÔ]
‹‹
KÙVÈœÚ[ˆŠÕ]OËœ›Ý][Û‹œÙ]
ÝÌKŒMJËJšZN“ÙOÍËŒÍN‹K
__[]\ÏLÚYŠ]š\ÚX›OHLKÛÉ‰ŠÛË™Ø[™ÝØ^_ÛË˜X›Ø\™
J^Û]ÙOYÛÎÚYŠÙKš\ÚX›OJRÙ_X›ßHTÙK™XÚÊI‰˜œŠTÙKž]TÙKžJOMÌÙKœØØ[KœÙ]ØØ[\ŠÜËœØØ[JKÙKœÜÚ][Û‹œÙ]
ÙKžŒMŠÊ›ÏÓØŽ‹Š™ŒJÙKžÙKžK
JKÙKžJKÙKœ›Ý][Û‹œÙ]

›ÏÙÙKœ]ÚŒ
JËŒLŠ‘™J
‹Ž
KÚKÌ‹TÙK˜ÛÝ\œÙK
›ÏÙÙKœ›ÛŒ
JËŒM
‘™JKŒJ›
JÔÙKšY[–VˆŠKLŠ^Û]ÙOY
ÙK˜ÛÝ\œÙJKÝQ™JÙK˜ÛÝ\œÙJK]JX‹˜ŠOO”^KœÙXKØ]™RZYÚ

ÓÙJœX‹YÝ
š˜‹]
ÙÝ
œXŠÓÙJš˜‹^K[YJK]U]
[
KZOU]
X[
KœÏU]
XÛ
KŒOU]
Û
KÌU]

N×ÙKœÜÚ][Û‹žJÏRÝ

]
ÚZJJ‹KÌ‹KŒŽ
KÙKœ›Ý][Û‹žOUTÊ]ZZKŠ˜[
KÙKœ›Ý][Û‹ž‹OUTÊŒKQœËŠ˜Û
KI‰ŠKœÜÚ][Û‹œÙ]
SÙJŒMËÙKœÜÚ][Û‹žJÌMË]YÝ
ŒMÊKKš[[œÚ]OMM
“KÌŒL	‰›ŠÙKœÜ˜^P]
I‰ŠÙKœÜ˜^P][
ËŒLKÙK˜\œÝ

ÓÙJŒM]
Í]
ÙÝ
ŒMKˆÙÙ™™™ˆ‹LLËŽLÊJJ_ZYŠÙKš\ÚX›I‰“

KÙK\Ù\‘]Kš[Kœ›Ý][Û‹žXÛ[\
TÙKšY[
ŒËKL‹LŠKÙK›ØØ[ÕÛÜ›
™KœÙ]
KŒ‹M‹ŒMJJK
X›ßÙK›[ÛÜ‰‰”ÙK›[ÛÜ‹‹Ž
I‰”ÙK™Ø[™ÝØ^I‰—ÙKš\ÚX›J^Û]ÙOTÙK™Ø[™ÝØ^NØÝœÙ]
ÙKžÝ
›Ê\Û[™]
ÙKžÙKžJKÙKžÙKžJJJËŒKÙKžJKÙK›ØØ[ÕÛÜ›
KœÙ]
KŒ‹NŠJK]š\ÚX›OHL]œÜÚ][Û‹›\œ™XÝÜœÊÝKJK]œØØ[KžXÝ™\Ý[˜ÙUÊJKK˜ÛÜJJKœÝXŠÝ
K››Ü›X[^™J
KKœÙ]
Kž‹SKž
K››Ü›X[^™J
KÙK˜Ü›ÜÜÕ™XÝÜœÊKJK]œ]X]\›š[Û‹œÙ]œ›ÛT›Ý][Û“X]š^
YK›XZÙP˜\Ú\ÊKÙKJJ_ZYŠÛŸ›ÊZYŠK™Ü›Ý\š\ÚX›OHRÙK\ÏUÛÕÛ‹\ÕÛ‹ŒKUÛ‹ŒKÛŠ^Û]ÙOX\Ê˜\ÊŠËLŠ˜\ÊKÝUÛ‹\ÕÛ‹œÝ\•Û‹™[™][™]ÈJÝž›Ê\Û[™]
ÝžÝžJKÝžÝžJKÝžJNÚYŠÛ‹Ø[ÙY
^Û]]RÝ
KUÛ‹
ÊNÙK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊÝKŠKÛ‹ËŽLÊJKÛ‹‹ŽLÉ‰Š™KœÙ]
KŒ‹MËŽJKÙK›ØØ[ÕÛÜ›
™JKK™Ü›Ý\œÜÚ][Û‹›\œ
™K
Û‹KŽLÊKËŒÊJKK™Ü›Ý\œÜÚ][Û‹ž
ÏUÛ‹›Ù™‹ž
”]K™Ü›Ý\œÜÚ][Û‹žŠÏUÛ‹›Ù™‹žJ”]Y[ÙHÙOŒNÙK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊ]ÝÙKËŒN
N“ÙOŽOÙK™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊÝK
ÙKKŒN
KËÊN™K™Ü›Ý\œÜÚ][Û‹›\œ™XÝÜœÊK™K
ÙKKŽJKËŒMJ_Y[ÙHYŠÙK™XÚÊ^ÚYŠÙK›ØØ[ÕÛÜ›
KœÙ]
ÙK™XÚËžÙK™XÚËžKÙK™XÚËžŠJKK™Ü›Ý\œÜÚ][Û‹˜ÛÜJJKK™Ü›Ý\œ›Ý][Û‹œÙ]
ÙKœ›Ý][Û‹žÚKÌ‹TÙK™XÚË™˜XÙKÙKœ›Ý][Û‹ž‹–VˆŠKÙK™XÚË˜Û[X‰‰™K™Ü›Ý\\Ù\‘]K˜›Û™\Ê^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ËÝTÙK™XÚËžJËÙ›ÜŠ]]LÕ]ŽÕ]
ÊÊ^Û]]U]ÈŠÈŽˆ‹H‹ZOQ™JÝ
Õ]
˜ÚJNÓÙVÈ\\ˆŠÔ]OËœ›Ý][Û‹œÙ]
L‹ŒJËÊšZK]ËKŒŽ‹ŒŠKÙVÈ™›Ü™X\›HŠÔ]OËœ›Ý][Û‹œÙ]
KNKŒŠšZK
KÙVÈYÚŠÔ]OËœ›Ý][Û‹œÙ]
KŒÍKŒŽJšZK
KÙVÈœÚ[ˆŠÔ]OËœ›Ý][Û‹œÙ]
N
ËŒÊšZK
___Y[ÙHK™Ü›Ý\œÜÚ][Û‹˜ÛÜJ™JKK™Ü›Ý\œ]X]\›š[Û‹˜ÛÜJÙKœ]X]\›š[ÛŠK™J
_[]YÏS™I‰šI‰ˆX›É‰ˆUÛÔ^KšYÚ™XXÚ›[ÙHHYYÏË™ÚX[ÜÏS™I‰šI‰ˆX›É‰ˆUÛÔ^K˜Ü›ÝÛ˜˜XÚÎ›[\XÜÏË™›Ü›_œÏS™I‰šI‰ˆX›É‰ˆUÛ‰‰žØÛÝYÙY[”^K˜ÛÝYÙY[Ë™›Ü›OOOLI‰ˆ˜[˜]›ÜÜÈ‹[\›œÝYÎ”^Kš[”Ú\\ÏË›[\›œÝYÏË›Û‰‰ˆT^K›[\›œÝYÏË™›Ü›I‰ˆœÝYÈ‹ZYÚØZÙN”^Kš[”Ú\\ÏË™ZYÚØZÙOË›Û‰‰ˆ›ØÝÜ\ÈŸVÔ^KœØ]™KœÝ˜^OËšY_[ÚYŠI‰ŠKšÚ[™OOSœßKš\›ÈOOYK™Ü›Ý\
I‰ŠK˜›ÙOËœÚÝÊLJKO[[
KYI‰Š\ˆOOL_™HOOYK™Ü›Ý\
I‰ŠYOËœÚÝÊLJKYOHLJK\OOLI‰Š™HOOYK™Ü›Ý\YOË™ÛÛ™JI‰Š™OYK™Ü›Ý\YO\ÊK™Ü›Ý\˜™X\ˆ‹\
KYI‰’
YK˜™X\ˆ‹\
KYOHL
K\OOLI‰ˆ[YI‰ŠYKœÚÝÊL
KYOHL
KœÉ‰ˆ^I‰ˆ[YJ^Û]ÙOYK™Ü›Ý\\Ù\‘]Kš[™\ß^ßNÊTÙVÓœ×_ÙVÓœ×K™ÛÛ™JI‰ŠÙVÓœ×O\ÊK™Ü›Ý\œË\
KÙVÓœ×I‰’
ÙVÓœ×KœË\
JKÙVÓœ×OËœÚÝÊL
KO^ÚÚ[™“œË\›Î™K™Ü›Ý\›ÙN”ÙVÓœ×__Y\OOL‰‰ˆ[™I‰Š™OWÙ
J\
KšYH‹
K
™K™Ü›Ý\˜šYØ™X\ˆ‹\
K˜Y
™K™Ü›Ý\
JK™I‰Š™K™Ü›Ý\š\ÚX›OY\OOL‰‰ˆRÙJNÛ]Y\ÛÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›N™\‹™]š[Ý\Î–ŸJN›[ÚYŠ\Ÿ
‹™›Ü›OL‹˜]KLKÌ
K\OOLŠ^ÙK™Ü›Ý\š\ÚX›OHLK™K™Ü›Ý\œÜÚ][Û‹œÙ]
]
Ü›Ë]
K™K™Ü›Ý\œ›Ý][Û‹œÙ]
Ü‹
NÛ]ÙOXÜË˜XÝ[ÛŸšÚ[™ÙOXÜË˜XÝ[ÛØÜËœ\ÙN”ÙOOOHœ[ˆŸÙOOOHØ[ÈØÜË™ØZ]’œ\ÙN×Ù
™KÙKÙJKÙOOOHœ›Û‰‰œ™Š™K™Ü›Ý\]
NÛ]ÝT^KœÝ˜^TÜÙOËŠ
NÙÝ	‰Š™K™Ü›Ý\œÜÚ][Û‹žJÏYÝ›Y™K™Ü›Ý\œ›Ý][Û‹ž
ÏYÝ[
_ZYŠ\OOLI‰ˆT^KœÝ˜^P\ÞOËŠ
J^ÚYŠXÜË˜XÝ[Û‰‰ˆT^K™ÙÙJ^Û]ÙOQ

KÙOU›Š]
Ü›ÊNÚÝ
]
Ü›ËÙI‰ˆSÙJ_TÝÊK™Ü›Ý\Ø[Ú[™É‰™Ü›Ý[™ÜYYŒKÜË˜XÝ[ÛØÜËœ\ÙN˜ÜË™ØZ]ÜË˜XÝ[Û‹
_[]\ÏS™I‰šI‰ˆX›É‰ˆUÛÔ^K›[\›œÝYÎ›[ÚYŠ\ÏË™›Ü›I‰ˆUÉ‰ŠÏ]J\
K
ËÚÛ\ÝYÈ‹\
K˜Y
Ëœ›ÛÝ
JKÉ‰ŠËœ›ÛÝš\ÚX›OHHU\ÏË™›Ü›I‰ˆRÙJK\ÏË™›Ü›J^ÙK™Ü›Ý\š\ÚX›OHLNÛ]ÙO[ÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›NŒK™]š[Ý\Î•ŸJNÕËœ›ÛÝœÜÚ][Û‹œÙ]
]
Ü›Ë]
KËœ›ÛÝœ›Ý][Û‹œÙ]
\Ë˜XÝ[ÛØÚKU\Ë˜XÝ[Û‹˜™X\š[™Î›Ü‹
KPJËØ[Ú[™Ë\Ë˜XÝ[Û‹ÙJKÙKšÚ[™OOHœ›Û‰‰œ™ŠËœ›ÛÝÙK]
_Y[ÙH‹™›Ü›OLÛ]ÏYK™Ü›Ý\\Ù\‘]K˜›Û™\ÏËšXYÕ\ÏËœÜ\šÉ‰É‰ˆU\ÏË™›Ü›I‰ˆRÙI‰ˆ^OÊŸ
YJ
JK‹œ\™[OO]É‰Ë˜Y
ŠK‹œÜÚ][Û‹œÙ]
KŒLËKŒÊK‹š\ÚX›OHL
Nš‰‰Š‹š\ÚX›OHLJNÛ]S™I‰”^K˜ÛÝYÙY[Ë™›Ü›OOOL‹ØS™I‰”^K˜ÛÝYÙY[Ë™›YÚÚS™I‰”^Kœš[Y]Ø\™Ë˜XÝ]™K™ÏQÚË›[ÙOOOH™ÛYH‹XOX\ÏÒÝ
N

ÌLÊ˜\ÊKÞ›ÛÛJJŠ™I‰”^K›[ÛœÝ\œÏËšY]ßJNšOÕÙÒÝ
ÎKŠÍKLKÞ›ÛÛJJN™\OOLÒÝ
LŠL
ÜË˜XÝ[ÛOOHœ›Ø\ˆÍÍŽ
KÞ›ÛÛJJN•\ÏË™›Ü›OÒÝ
K˜\ÜXÝOÌÎŒÌKŠŽÍ‹Þ›ÛÛJJN’ÒÝ
KŠLËÞ›ÛÛJJN’Ý
L‹
\OOL_OÌÎ›™ß™I‰”^KœšYOÌÌŒŒJÍŠš
ÎJŠ™I‰”^K™›ØÝ\ÏË˜˜XÚß
JKÞ›ÛÛJN‹Þ›ÛÛKÌOZOÊÙÒÙOÌMÎŒLŽ™\OOLÒÙOÌMÎŒLÎ•\ÏË™›Ü›OÒÙOÌLNŽŽ™\OOL_OÍÎKJJÜ›ÊŠÙ_ØŸ™I‰Š^K˜Z\Ë›ÛŸ^KœšY_^KšÛ›ØÚÔ\˜Ú^K˜][ËØ[YÏË˜XÝ[ÛË›[ÙOOOH›X\ŠOÌN‹ŒÌŠNŽNÚYŠ‹š\ÚX›OJØ[Ú[™ßHJÛÏË™XÚÉ‰™ÛËœÜYYŒJJI‰ŠZ_HVŠI‰ˆJÛÏË˜X›Ø\™	‰ˆUÛŠK‹š\ÚX›J^Ñ‹›X]\šX[œÚ^™OVËŒMŽ‹M‹‹›X]\šX[›ÜXÚ]OVËN‹Ž‹‹œØØ[KœÙ]ØØ[\ŠËŒŒŽŒJK‹œÜÚ][Û‹œÙ]
ËŒŽšL×ÙKœÜÚ][Û‹žNŒ]
K‹œ›Ý][Û‹žO[ÜŽÛ]ÙOS‹˜]šX]\ËœÜÚ][ÛŽÙ›ÜŠ]ÙOLÓÙOLŒÓÙJÊÊ^Û]ÝJÓÙJŒÊÌ—JÛ
ŒKŒÊILNÔÙKœÙ]VŠÙKÓÙJŒ×JŠJÙÝ
ŒKŽJKŒMJÒÓÙJŒÊÌWJŠKYÝ
KLËLŒÊ™Ý
_TÙK›™YYÕ\]OHLZYŠ™I‰šI‰ˆX›É‰ˆUÛ‰‰ˆT^K™ÙÙI‰ˆY\Š^Û]ÙOQ

KÙOU›Š]
Ü›ÊNÚÝ
]
Ü›ËÙI‰ˆSÙJ_[]OUÙÛÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›NŒK™]š[Ý\Îœ_JN›[ÕÙŸ
K™›Ü›OL
NÛ]S™I‰šI‰”^KœÝ˜^TÜÙOËŠ
NÚYŠ‰‰ŠK™Ü›Ý\œÜÚ][Û‹žJÏV‹›YK™Ü›Ý\œ›Ý][Û‹œÙ]
‹[‹\›ÏÛÜ‹‹œ›Û–VˆŠK‹šYI‰ŠK™Ü›Ý\š\ÚX›OHLJK‹˜\›\É‰™K™Ü›Ý\\Ù\‘]K˜›Û™\ÊJ^Û]ÙOYK™Ü›Ý\\Ù\‘]K˜›Û™\ÎÙ›ÜŠ]ÓÙKÝ[Ù–ÖÈ‹H‹‹˜\›\ÖÌWKÈŠÈ‹‹˜\›\ÖÌWWWJYÝ	‰ŠÙVÈ\\ˆŠÓÙWOËœ›Ý][Û‹œÙ]
ÝÌKÝÌW_ÝÌ—_
KÙVÈ™›Ü™X\›HŠÓÙWOËœ›Ý][Û‹œÙ]
ÝÌ×_
J_ZYŠË›YÜÊY›ÜŠ]ÔÙKÙW[Ùˆ‹›YÜË™[šY\Ê
JYK›YÜÖÔÙWKœ›Ý][Û‹žSÙNÛ]YS™I‰šI‰”^KœÝ˜^TYÏËŠ
Kš\YË™[X™\ÝYOËŠ
K˜S™I‰šOÔ^KœÝ˜^S[Ü™OËŠ
OË™\ÚÐÝYOËŠ
N›[Õ˜ÛÜ\”Ü]\YË˜ÛÜ\”™Y›Ü›OËŠ
_”ÊK™Ü›Ý\˜ÛÜ\”Ü]
NÛ]\YËœØ[™ÛÝ[™ÏËŠ
KO\YËšXÙUÛÝ[™ËŠ
NÕ™[[Y[Û\ÏV”ÊK™Ü›Ý\Ë›[™ÝÖŽ•šËÛÝ[™˜ËÛÝ[™JK™[[Y[ÛOHHU™[[Y[Û\ËÔÊK™Ü›Ý\™I‰šI‰”^KœØ]™KœÝ˜^OËšYOOHœš[Y]Ø\™‹
NÛ]YÏSŠK™Ü›Ý\š
NÚYŠYË™[X™\”ÛÝ\˜ÙOËŠYËœÛÝ\˜ÙJKTÊK™Ü›Ý\˜‹
K™[X™\‘›[YTYXÙ\ÏZYËœ\Ë™[X™\”˜Z\ÙY[™ZYËœÛÝ\˜ÙOËœ˜Z\Ù_œš]™]\›[Ü”YXÙ\ÏTTÊK™Ü›Ý\™I‰šI‰”^KœÝ˜^S[Ü™OËŠ
OË˜\›[ÜËŠ
JKXŠK™Ü›Ý\YËJK]	‰ˆ\Û	‰ŠÛXÐJ
JKÛ
^ÚYŠ]	‰œÛœ›ÛÝœ\™[OOYK™Ü›Ý\	‰™K™Ü›Ý\˜Y
Ûœ›ÛÝ
KÛœ›ÛÝš\ÚX›OHH^]	‰ˆRÙI‰ˆX›É‰ˆUÛ‰‰ˆJI‰ˆ^]˜XÝ[ÛŠKOË˜›ÙOË˜\›\Ê^Û]ÙO[ÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›NŒK™]š[Ý\Î’ŸJKÙOTÙKšÚ[™ÝSÙOOOHœÝšZÙT]ZXÚÈŸÙOOOHœÝšZÙRX]žHŽÞK˜›ÙK˜\›\Ëœ›ÛÝš\ÚX›OH^]˜XÝ[Û‰‰ˆRÙKK˜›ÙK˜\›\ËœÜÙJÝ[YN›[ŽØ[Ú[™Ë›Û“ÙOOOHœ›Û‹ÝX\™“ÙOOOH™ÝX\™‹ÝšZÙN™ÝÓX]œÚ[ŠX]›Z[ŠKÙKœ\Ù_
J˜ÚJNŒX]žN“ÙOOOHœÝšZÙRX]žHŸJ_ZYŠÛœ›ÛÝš\ÚX›J^Û]ÙO^]˜XÝ[ÛÛ[›ÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›NŒK™]š[Ý\Î’ŸJNÜÛœÜÙJ]˜\›\Ê]˜XÝ[ÛŠKÙKH^J_Y[ÙH‹™›Ü›OL[]ÌS™OÔ^K˜ÛÝYÙY[Ë™›Ü›NŒŒ[ÌÛÙŠ^KÝØ[Ú[™ËÜYY™Ü›Ý[™ÜYY[YN›Yœ›Ë›Ü›N›Ì‹™]š[Ý\Î”_JN›[ÛÌŸ
K™›Ü›OL
KÌOOLI‰”^K™ÙÙI‰šI‰ˆX›É‰ˆUÛ‰‰•
]]›ÊKŒ‰‰ŠŒ‹Ú[™ÏT^K˜ÛÝYÙY[ËÚ[™ÊNÞÛ]ÙOYÛÉ‰—ÙKš\ÚX›I‰™ÛË˜X›Ø\™	‰ˆUÛ‹ÙOV×KÝZLÊ]]
OO™ŒJ]]
JŠJËŽJ“JJÔ^KœÙXKØ]™RZYÚ
]]^K[YJJËŽŠ]]
OO™ŒJ]]
J‹ŽÚYŠÙI‰ŠÙK\]SX]š^ÛÜ›

KËœÙ]
ÜË˜›ÝÊKÙK›ØØ[ÕÛÜ›
ÊKÙKœ\Ú
ÚYˆ›ÝÛˆ‹™ÛËžŽ™ÛËžKN˜ÚKÌ‹YÛË˜ÛÝ\œÙKÜYY™ÛËœÜYY›ÝYÚ“K“ÜËœØØ[J“ÜË˜›ÝËŽ“ÜËœØØ[JŒ‹ŽK›ÝÖN“Ëž_JJK™I‰ˆZJY›ÜŠ]]ÙŠ^KœÙXK›\ÝËŠ
_×JK™š[\Š]O”]šÏËœÚ\	‰ˆT][™\ŠKœÛÜ

]ZJOO”^K™˜\Š]ž]žŠKT^K™˜\ŠZKžZKžŠJKœÛXÙJÊJ^Û]]J]šËœÚ^™_JJŠ]˜›ÜÜÏÌKŒÍNŒJNÓÙKœ\Ú
ÚY•]šY•]žŽ•]ž‹N•]œ›ÝÜYY“X]š\Ý
]ž]žŸ
JŒKŒLÊ”]ŽŒŠ”]J_JÙK›[™ÝÏËœÚ\ËœÚ^™JI‰ŠßXPJÝ
KËšZYÚYÝË\]JÙK^K[YKKKŒŠŠ›šYÚ
K
]]ZKœËŒJOOžÙ›ÜŠ]ÌˆÙ–ËLKWJZÙK˜\œÝ
]
Ù
œË˜JJ˜ÌŠ‘œËŠ‹KZJÌKK]Q™JœË˜JJ˜ÌŠ‘œËŠ‹KX]œ›Ý[™
JÌŒ
˜ŒJKÈˆÙ™XYYHŽˆˆÙŒY˜Ù™ˆ‹JÎJ˜ŒKLÊÌMJ˜ŒKŽMJ_JJ_ZYŠÙK˜ÛÝY[Ý[ÛŠŒŠKOË˜›ÙOËÚ[™ÜÊ^Û]ÙOT^K˜ÛÝYÙY[ËÚ[™ßßKÙO\ŒËšÚ[™ÞK˜›ÙKÚ[™ÜËœÜÙJÝ[YN›Z\Ž”^K˜Z\‹›ÛŸÙKœÝÜ›KÛ[XŽ”ÙK˜Û[XŸÙKœÝÜ›K]™N”ÙK™]™K›Û”ÙKœ›ÛÙOOOHœ›Û‹ÝX\™“ÙOOOH™ÝX\™‹[\“ÙOOOHš[\‹[ŽØ[Ú[™ËÝšZÙN“ÙOOOHœÝšZÙRX]žHŸÙOOOHœÝšZÙT]ZXÚÈÓX]œÚ[ŠX]›Z[ŠKŒ‹œ\Ù_
J“X]”JN”ÙK˜™X]ŒÌKTÙK˜™X]ËŒÚXÚ“ÙOOOHœÝšZÙT]ZXÚÈÌNŒJ_S™I‰”^KœÜÙJÙKÙ›ÙÎ™›ÙËYÚœ‹[XšY[œË[\›Ž˜K›Ø]—Ù_KÜÝÝÎˆHJÙŸ\ÏË™›Ü›_ËœÝÝÊKÙX\Û‘ÛÝÎˆHUšË˜›Y_JK™[X™\’Ý›Y\ÏS‹˜›Y\ÊÙK˜›Y\Ê
Kš
K™[X™\‘›[YTYXÙ\ÊÏU™[X™\’Ý›Y\Ë™I‰šI‰Š^K˜ÛÝYÙY[Ë™›Ü›OOOLŸ^Kœš[Y]Ø\™Ë˜XÝ]™JI‰ŠK™Ü›Ý\š\ÚX›OHLJNÛ]ÙÏS™I‰šOÔ^K™šYÜ˜Z[Ë™›Ü›N›[ÖËœØ[™ÖK˜\JK™Ü›Ý\‹œ\ÙJN›ÙÉ‰–K˜\JK™Ü›Ý\ÙË™\Ý[˜ÙKÛÙËœ™XXÚ
NÛ]™S™I‰šI‰ˆX›É‰ˆUÛÔ^K™\ÚÜÛÛ›[ÌSX]›X^
™Ë›YÚ˜YOËŠ
_™I‰”^KœÝ˜^S[Ü™OËŠ
OË™[OËŠ
_
KØZ™‰‰”^KœÝ˜^S[Ü™OËŠ
OËœ]ËŠ
NÚYŠØ‰‰ˆQÙ‰‰ŠÙTÊ
JK™Ë˜XÝ[ÛŠ^Û]ÙOZ™‹š\ÝX[\ËŠ
OÏÚ™‹œÚ[šÊ
NÙK™Ü›Ý\œÜÚ][Û‹žKOTÙJ‹KÙOKŽNI‰ŠK™Ü›Ý\š\ÚX›OHLJKÙŸ
ÙTÊ
J_QÙË\]J™‹
ÙKÙJOOš\Û[™]
ÙKÙJOOOZOÖ›ÊKÙKÙJN›[ØŠNÛ]™Ï\YË˜ÛÜ\“YÚËŠ
KL\™ß™I‰šI‰”^KœÝ˜^S[Ü™OËŠ
OË›YÚËŠ
NØL‰‰ŠKœÜÚ][Û‹œÙ]
L‹žL‹žKL‹žŠKK˜ÛÛÜ‹œÙ]
™ÏÌLLÎMÎNŒMÍLÍÍŠKK™\Ý[˜ÙO\™ÏÌŽŒNKš[[œÚ]OXL‹š[[œÚ]JŠOË›X]Ú\ÏËMNŒJJK™I‰šI‰”^K™[X™\ØZÙOË˜XÝ]™I‰ŠK™Ü›Ý\š\ÚX›OHLKKœÜÚ][Û‹œÙ]
]
ÌËK]
KK˜ÛÛÜ‹œÙ]
MÍÌJKKš[[œÚ]OLMŒK™\Ý[˜ÙOLŠNÛ]ÏS™I‰”^KÚ[Ë›YÚ

NÚYŠÊ^Û]ÙO[ËœÝ™[™ÝØK˜ÛÛÜ‹œÙ]
ËšÚ[™OOH˜™[™YYˆÍÎNMLÍ›ËšÚ[™OOH™Û\ÜÛ[ÝÈÌLMLÎŒMÎNLŽJKKœÜÚ][Û‹œÙ]
ËžËžKËžŠKK™\Ý[˜ÙO[ËšÚ[™OOH˜™[™YYˆÍM›ËšÚ[™OOH™Û\ÜÛ[ÝÈÌŒŽŒM‹Kš[[œÚ]OJËšÚ[™OOH˜™[™YYˆÍL›ËšÚ[™OOH™Û\ÜÛ[ÝÈÌÍNŒ
J”ÙKËšÚ[™OOH˜™[™YYˆ‰‰Š‹˜ÛÛÜ‹›\œ
JLŒMŽMÊKÙJ‹Ž
K‹š[[œÚ]JÏKŽ
”ÙKË˜ÛÛÜ‹›\œ
JÍMÌÌŠKÙJ‹
KËš[[œÚ]JÏKŠ”ÙKÙKœ›Ý][Û‹žŠÏKŒN
”ÙJ‘™JË
ŒJJ_ZYŠ™I‰”^K™ÙÙI‰šI‰ˆX›É‰ˆUÛ‰‰™\ˆOOL‰‰ˆU\ÏË™›Ü›I‰ˆ[Ì‰‰•
]]›ÊKÙJVOLKœÜÚ][Û‹œÙ]
]
ÙÌK]
KK›ÛÚÐ]

Ñ™JJK]
ÙÌJÓX][ŠŒŽ\YJK]Y
JJNÙ[Ù^Û]ÙO[™ÏËMŠ”ŠKÚ›Y™J‹
Ú›X^QÚ›Y™JJŠNŒÙOTJÔÙKÝ\Q™JÙJJXJ™
YJK][]
Ù
ÙJJXJ™
YJK]Z\Û[™]
Ý]
KZORÝ
]
ÙÌJÑ™JYJJXKŠÖ›Ê]Ý]
JNÚYŠ™I‰”^K˜Z\Ë›ÛŠ^Û]œÏT]Ú”Ê]Ý]
N‹LKÌÖORÝ
œÊÌKŽZZKJ“X]™^
R›JŽ
J_Y[ÙHOLÚKœÜÚ][Û‹œÙ]
ÝZJÖK]
KÙÚK›ÛÚÐ]

Ñ™JJJK]
ÌL]Y
JJJN™\OOLÚK›ÛÚÐ]

Ñ™JJJŒL]
ÙÌJ‹Ë]Y
JJŒL
N’ŸØŸ™I‰”^K˜Z\Ë›ÛÚK›ÛÚÐ]
]
Ü›ÊÌ‹]
N›™ÏÚK›ÛÚÐ]

Ñ™JJJŒKK]
ÌKŽK]Y
JJŒKJNšK›ÛÚÐ]
]
ÙÌJÊOÔŠXJ‹ŒLÍKXJ‹‹MKŒJNXJ‹ŒMÌÊK]
_ZYŠ\Ê^Û]ÙO\YJÊÛÏË™XÚÏËžO[[ËŒÎ‹ŒŠJ˜\ËKŒÊŠ
™I‰”^K›[ÛœÝ\œÏËšY]ßJKLJKÙOJÛÏË™XÚÏËžO[[ÌÎŽ
J˜\ËÞ›ÛÛKÝYK™Ü›Ý\œÜÚ][Û‹ž]YK™Ü›Ý\œÜÚ][Û‹ž‹]YK™Ü›Ý\œÜÚ][Û‹žJÍKÚYŠÙJZKœÜÚ][Û‹œÙ]
Ý]]
KK›ÛÚÐ]
Ý
Ñ™JJK]
ÓX][ŠŒŽ\YJK]Y
JJNÙ[Ù^ÚKœÜÚ][Û‹œÙ]
ÝQ™JJJXJ™
ÙJJÓÙJ™
JK]
Ñ™JÙJJXK]
Ù
JJXJ™
ÙJJÓÙJ‘™JJJKL‰‰ŠKœÜÚ][Û‹žORÝ
KœÜÚ][Û‹žK^KœÙXKØ]™RZYÚ
KœÜÚ][Û‹žKœÜÚ][Û‹ž‹^K[YJJÍŠJNÛ]ZOYÛÏË™XÚÏËžO[[ÍÎŒMÎÚK›ÛÚÐ]
Ý
ÓÙJ™
JJÑ™JJJ˜\ÊšZK]
Ø\ÊŒKK]
ÓÙJ‘™JJKY
JJ˜\ÊšZJ__[]S™I‰šI‰ˆX\É‰ˆRÙI‰ˆX›É‰ˆUÛ‰‰”^KØ]ÚËšY]ßÚYŠ‹ŒJ^Û]ÙOV
–
ŠËLŠ–
KÙO\YJÊÝ
YKJK\YJJ”ÙKÝ]XJŠJËJ”ÙJNÚKœÜÚ][Û‹œÙ]
Q™JJJ™Ý
™
ÙJK]
ÙÌJÑ™JÙJJ™Ý]
Ù
JJ™Ý
™
ÙJJKK›ÛÚÐ]

Ñ™JJJJ”ÙK]
ÙÌJÝXJ‹ŒLŠŠKTÙJK]Y
JJJ”ÙJ_ZYŠ™I‰”^K[	‰šKœ›Ý]VŠ^K[
K™I‰”^K›ÝÜÝ\Ë˜XÝ[ÛË›[ÙOOOH[Š^Û]ÙOT^K›ÝÜÝ\‹˜XÝ[ÛŽÚKœ›Ý]VŠ^K›ÝÜÝ\‹˜˜[šÊ
J“X]œÚ[ŠÚJ”ÙK[YKÔÙK™\˜][ÛŠJ_ZYŠ™I‰ˆT^K˜ÛÛX˜]Ü[ÛœÏË˜Ø[I‰”^KœÚZÙOŒ	‰ŠKœÜÚ][Û‹ž
ÏJX]œ˜[™ÛJ
KKJJ”^KœÚZÙKKœÜÚ][Û‹žJÏJX]œ˜[™ÛJ
KKJJ”^KœÚZÙJKÙK\Ù\‘]KœÚYÚÛÝ
^Û]ÙOS™I‰˜›É‰ˆRÙI‰—ÙKš\ÚX›OÔ^KœÙXOË›\ÝËŠ
_×N–×NÛÊKÙK\Ù\‘]KœÚYÚÛÝÙKÛË›J_XœŠUž]UžJOM‰‰•œÙ]
X]œ›Ý[™
Í
JX]œ›Ý[™
]Í
J
KË˜˜\ÙK˜[YKœÙ]
Už]UžJKË›[œË˜[YK˜ÛÜJKœÜÚ][ÛŠKœÝXŠËœÜÚ][ÛŠKËœ\ÙK˜[YK™œ›ÛP\œ˜^J›X\

ÔÙKÙKÝJOOŠÙJœ
ÓÙJ›]YÝ
›
IJŠ˜ÚJJJKŒ˜[YJÏJ
™I‰”^KœšYOÌNŒ
K^Œ˜[YJJ”ŠKX]˜XœÊYK^š
J‹Œ
KÜÏËš[\XÝ	‰ˆ[I‰ŠOYÊ[‹
JKI‰›K\]JÜÏËš[\XÝ^K[YK
ÙKÙJOO–›Ê\Û[™]
ÙKÙJKÙKÙJK
ÙKÙJOOš\Û[™]
ÙKÙJOOOZI‰ˆUœÛÛY
ÙKÙKJJNÛ]ÙÏS™I‰”^KšÛ›ØÚÒ[\XÝß×NÙ›ÜŠ]ÙOLÔÙOÙË›[™ÝÔÙJÊÊYYVÔÙW_
YVÔÙWOYÊ[‹
KÖÔÙWO]]Ê[‹
JNÙ›ÜŠ]ÙOLÔÙOYK›[™ÝÔÙJÊÊ^Û]ÙOJ]]
OO–›Ê\Û[™]
]]
K]]
KÝJ]]
OOˆHZ\Û[™]
]]
I‰ˆUœÛÛY
]]JNÙYVÔÙWK\]JÙÖÔÙWK^K[YKÙKÝ
KÖÔÙWK\]JÙÖÔÙWK^K[YKÙKÝ
_[]ÏS™I‰šOÔ^K˜ÛÜ\™›\Ú›[ÚYŠÏË™›\Ú]	‰šË™›\ÚŒ
^Û]ÙOZË™›\Ú]ÙO\OË›X]Ú\ÏÌ˜Û[\

Ë˜›XÚÛÝ]KŒÊKËŒŒËJNÜ‹š[[œÚ]JLKKJ“ÙKËš[[œÚ]JLKKMJ“ÙKKœÜÚ][Û‹œÙ]
ÙKž›Ê\Û[™]
ÙKžÙKžŠKÙKžÙKžŠJÍŒKÙKžŠKK˜ÛÛÜ‹œÙ]
LMNNÎJKK™\Ý[˜ÙOZË›\™ÙOÍŽŒKš[[œÚ]OJË›\™ÙOÍNLŒŒŠJ˜Û[\
Ë™›\ÚËŒMKJJŠKKÌŠ“ÙJJŠOË›X]Ú\ÏËŒJ_ZÏË˜]˜Z[X›I‰ˆV	‰ŠWÐJ
JK	‰Š˜ÛÜ\•š\ÝX[V\]JËK™Ü›Ý\K
ÙKÙJOO–›Ê\Û[™]
ÙKÙJKÙKÙJK
ÙKÙJOO•œÛÛY
ÙKÙKŒŠJJKËœÚYÝÑ[K˜[YO\Ì‹ÌŒ	‰ŠËš[[œÚ]JLK\ÌŠ‹‹‹š[[œÚ]JLK\ÌŠ‹ŒËKš[[œÚ]JLK\ÌŠ‹ŽLKYKš\ÚX›OHLJKZ˜[YKœÙ]
]
ÌË]
KŠ
NÛ]YÏVYK^šÚYŠšVYKYÏŒ	‰˜YÏM	‰Šš
ÏXYË
ÊÓÛOOOLJJ^Û]ÙOPšÌNÜ™K›[ÙHOOH[˜H‰‰”ÙOŒÌ‰‰™˜O‹ÍÏÊ˜JKŽËOVYKœLÙŠÊËKœÙ]^[˜][Ê˜JKŠ
JN”ÙOŒI‰™˜O	ËKŒI‰“ÙÊÊÕœLL‰‰–YK[OŽLÉ‰Š˜OTŠ	Ë˜KËŽÊKœLKœÙ]^[˜][Ê˜JKŠ
JN”ÙOLŒI‰ŠœL
KšSÛOL^YOËœØ[\J\™›Ü›X[˜ÙK››ÝÊ
J_U™Ü˜YOJYKKKYKÙJOO“X]˜XœÊ›ÊYKJÜYJŒLJÒÙJŒL
KV›ÊYKKJJJ‹ŒK›[™]PYOOžÛ]OZ\Û[™]
YKžYKžJNÚYŠZ_
JYKžYKžKL
KYK™›Ü™\ÜÑXÚÉ‰žXŠKYKžYKžJOŒ	‰ˆSJKYKžYKžKŽ
JJ\™]\›ŽØÛ‹ÛÜšÊJNÛ]OUK™Ù]
JK˜›ØÚÜËœÛXÙJ
NÚYŠK\OOOHœšYÙHŠ^Ù›ÜŠ]ÒÙKYW[ÙˆJZYŠÙHOOZI‰’ÙK\OOOHœšYÙHŠY›ÜŠ]Ó™K]—[ÙˆYK˜›ØÚÜÊTKœ\Ú
Ó™JÒÙKžZKž]
ÒÙKžKZKžK—J_[]YOJÙKYJOOˆJ\[Ùˆ^OH‰‰”^K˜[Ø\šÏËØ[Ð›ØÚÊÙKYKK
JI‰ˆ]XÊKÙKYKK
I‰ˆTKœÛÛYJ
Ó™K]—JOOŠÙKZKžS™JJŠŒŠÊYKZKžK^]
JŠŒŠŠI‰ˆXÛ‹š]
KÙKZKžYKZKžKK
NÚYŠ\YJYKžYKžJJY›ÜŠ]ÙOLÎÒÙOÝ
KËKš
NÒÙJÏLÊY›ÜŠ]YOLÖYOÍŽÖYJÊÊ^Û]™OPYKž
Ñ™JYJ’›ËÌÍŠJ’ÙK]PYKžJÙ
YJ’›ËÌÍŠJ’ÙNÚYŠYJ™K]
I‰š\Û[™]
™K]
OOOZJ^ÐYKžS™KYKžO^]Ü™]\›Ÿ__NÛ]	ÏJ
OO\[Ùˆ^OH‰‰”^K›Û‰‰”^KœØ]™KœÚYOOOHœ\˜]H‹XÏJYKKKYOL
OO“JYKKKYJ_TÊYKKKYK	Ê
K\[Ùˆ^OH‰‰”^K™›ÜË˜Ù[Ü[Š
JNÕ™›ÜØØ[JYKJOO“TÊ\Û[™]
YKJKYKJK™›Ü]JYKKOL
OOXÊ\Û[™]
YKJKYKKJNÛ]šJYKJOOžXŠ\Û[™]
YKJKYKJKÛOJYKJOOžÛ]OSš
YKJNÜ™]\›ˆ^Y\‹™›Ü™\ÜÑXÚÉ‰“š
^Y\‹ž^Y\‹žJOŒOL‹ŽÔNŒNÕØ[ÒZYÚJYKJOO–›Ê\Û[™]
YKJKYKJJÕÛJYKJK›[Ý™S]™[JYKJOOžÜ^Y\‹™›Ü™\ÜÑXÚÏUÛJYKJOŒK™›YÚXÚÏJYKJOOžÛ]OSš
YKJNÜ™]\›ˆOŒÖ›Ê\Û[™]
YKJKYKJJÔN›[K˜›ØÚÙYJYKJOOžÛ]OZ\Û[™]
YKJKYOUK™Ù]
JNÚYŠ\YJ\™]\›ˆLNÚYŠ\[Ùˆ^OH‰‰Š^K˜[Ø\šÏËØ[Ð›ØÚÊYKJ_^KØ]ÚË˜›ØÚÙY
YKKŽJJJ\™]\›ˆLÛ]ÙO\ÊKYKK^Y\‹ž^Y\‹žJNÚYŠÙHOO[[
\™]\›ˆÙNÚYŠK™›Ü™\ÜÔÜ
^Û]™O\^Y\‹™›Ü™\ÜÑXÚÏÓš
^Y\‹ž^Y\‹žJNŒ]UÛJYKJNÚYŠÝ
]S™JOŒ‹Ž
\™]\›ˆLÚYŠ]Œ	‰Š™OŒ]L‹Ž
J\™]\›ˆJKYKKŽ
_ZYŠ]XÊK^Y\‹ž^Y\‹žKŽ
I‰XÊKYKKŽ
J\™]\›ˆLÙ[˜Ý[ÛˆYJ™K]
^Ü™]\›ˆ]˜›ØÚÜËœÛÛYJ
Ý‹‹[—JOOžÛ]S™Kž
Ý‹]S™KžJÛ‹JYK\
JŠŒŠÊK[]
JŠŒŽÜ™]\›ˆ[Š[‰‰›
^Y\‹ž\
JŠŒŠÊ^Y\‹žK[]
JŠŒŸJ_ZYŠYJKYJJ\™]\›ˆLÙ›ÜŠ]™HÙ–ÌKŒ×JZYŠXÛ‹š]
K^Y\‹žTKž^Y\‹žKTKžK™JJ^ÚYŠÛ‹š]
KYKTKžKTKžK™JJ\™]\›ˆLØœ™XZßZYŠK\OOOHœšYÙHŠ^Ù›ÜŠ]Ó™K][ÙˆJZYŠ™HOOTI‰“™K\OOOHœšYÙH‰‰–YJ™K]
J\™]\›ˆL\™]\›ˆL_K™œ™YOJYKJOOžÛ]OZ\Û[™]
YKJKYOUK™Ù]
JNÜ™]\›ˆH\YI‰ˆ]XÊKYKKKŽ
I‰ˆ\YK˜›ØÚÜËœÛÛYJ
ÒÙKYK™WJOOŠYKTKžRÙJJŠŒŠÊKTKžKVYJJŠŒ
™JÌKJJŠŒŠI‰ˆXÛ‹š]
KYKTKžKTKžKKŽ
_K›YX\Ý\™OPYOOžÛ]OZ\Û[™]
^Y\‹ž^Y\‹žJNÚI‰˜Û‹›YX\Ý\™JKYJ_KœÝ[™[™ÏJYKJOOžÛ]OZ\Û[™]
YKJNÜ™]\›ˆOØÛ‹Ü
KYKTKžKTKžKŒŠNŒK˜Û[XJYKKKYKÙOHLJOOžÛ]YOZ\Û[™]
YKJK™OUK™Ù]
YJNÚYŠS™J\™]\›ˆ[Û]]SX]š\Ý
KPYKYKZJKSX]˜ÙZ[
]ËŠKL[LLK]LHRÙNÙ›ÜŠ]ÛLNÓÛŽÓÛŠÊÊ^Û]SÛ‹Ý‹]PYJÊKPYJJ–‹ÛÏZJÊYKZJJ–ŽÚYŠXÊYK]ÛËŽ
_^K˜[Ø\šÏËØ[Ð›ØÚÊ]ÛËŽ
J\™]\›ˆ[Û]ZOXÛ‹Ü
YK]VYKžÛËVYKžKŠNÙ›ÜŠ]ÕZÝK™‹›W[Ùˆ™K˜›ØÚÜÊHZ›I‰Š]VYKžUZ
JŠŒŠÊÛËVYKžKRÝJJŠŒ™Š•™‰‰ŠZOSX]›X^
ZK™ŽOÎNN˜Û‹Ü
YKZÝK™Š‹Ê_NJJNÚYŠPZJ^ÛHLØÛÛ[Y_ZYŠ[
XÛÛ[YNÚYŠZOŒÌ
\™]\›ˆ[Û]LOKKSX]œÚ[ŠX]˜\Ú[ŠKLŠ–ŠKÌÊNÛSX]›X^
‹ZKÊ
›LJŠK[LJJJK[SX]›X^
[‹ZJKSX]›Z[ŠŠK]SX]›X^
]Š_\™]\›žÛY›‹Ü[‹œ›ÛN“X]›X^
KŽKÞ]
KÎ“X]›Z[ŠK]
ËŽKÞ]
__K˜›ÙY\ÏJ
OOžÛ]YOV×KOZ\Û[™]
^Y\‹ž^Y\‹žJNÚI‰˜Û‹ÛÜšÊK
NÙ›ÜŠ]HÙˆœ[ÜJ
JTKš\ÚX›I‰YKœ\Ú
ÔKœÜÚ][Û‹žKœÜÚ][Û‹ž‹KŒJ”KœØØ[KžJNÙ›ÜŠ]ÔKYW[Ùˆ˜›ÙY\Ê
JPYKœ\Ú
ÔKœÜÚ][Û‹žKœÜÚ][Û‹ž‹YWJNÜ™]\›ˆ™Ü˜^™\‹š\ÚX›I‰YKœ\Ú
Ú™Ü˜^™\‹œÜÚ][Û‹ž™Ü˜^™\‹œÜÚ][Û‹ž‹—JKY_KœÝ˜^Qš]JYKKJOOžÛ]YOZ\Û[™]
YKJKÙOUK™Ù]
YJNÜ™]\›ˆHRÙI‰ˆ]XÊYKYKKJI‰ˆRÙK˜›ØÚÜËœÛÛYJ
ÖYK™K]JOOŠYK\YKžVYJJŠŒŠÊK\YKžKS™JJŠŒ
JÞ]
JŠŒŠI‰ˆXÛ‹š]
YKYK\YKžK\YKžKJ_KØ[YJYKKJOOžÛ]YOZ\Û[™]
YKJNÚYŠ\YJ\™]\›ˆLNÛ]ÙOJYK™K]
OO˜Û‹š]
YKYK\YKž™K\YKžK]ËLJNÜ™]\›ˆXÊYKYKKJ_ÙJYKKJI‰–ÖÌ‹ŽKÌ‹—KÌ‹ŽKËL‹—WKœÛÛYJ
ÖYK™WJOO’ÙJYJÖYKJÓ™K
I‰’ÙJYKVYKKS™K
J_\[Ùˆ^OH‰‰ˆHT^K˜[Ø\šÏË˜›ØÚÊYKKJ_KœÛÛYJYKKKYJOOžÛ]ÙOZ\Û[™]
YKJNÜ™]\›ˆHRÙI‰ŠXÊÙKYKKJ_Û‹š]
ÙKYKRÙKžKRÙKžKKYJ_\[Ùˆ^OH‰‰ŠYOOO]›ÚY	‰ˆHT^K˜[Ø\šÏË˜›ØÚÊYKKJ_HT^KØ]ÚË˜›ØÚÙY
YKKX]›Z[ŠKŽJJJJ_NÛ][O[™]ÈQO[™]ÈÛ‹O[™]ÈJLK
K‘O[™]ÈNÕœ›ÛÙ]JYKJOOžÛ]OZ\Û[™]
YKJKYOUK™Ù]
JNÚYŠ\Y_\YK›™X\‹›[™Ý™œ™YJYKJJ\™]\›ˆ[Û]ÙOJ™K]
OOžÛ]V›ÊK™K]
NÜ[KœÙ]
‘KœÙ]
™KŠÍŒ]
KJK[K™˜\MŒÛ]\[Kš[\œÙXÝØš™XÝÊYK›™X\‹L
VÌNÜ™]\›ˆ[Ë™˜XÙ_[‹›Øš™XÝš\ÓY\Ú‹›Øš™XÝš\Ò[œÝ[˜ÙYY\ÚÛ[›‹™˜XÙK››Ü›X[˜ÛÛ™J
K˜\SX]š^ÊQK™Ù]›Ü›X[X]š^
‹›Øš™XÝ›X]š^ÛÜ›
JK››Ü›X[^™J
KžO‹ŽLI‰›‹œÚ[žK]I‰›‹œÚ[žK]LÏÛ‹œÚ[žN›[NÙ›ÜŠ]™HÙˆYK›™X\ŠS™K\]SX]š^ÛÜ›
L
NÛ]YORÙJYKJNÚYŠYOOO[[
\™]\›ˆ[Ù›ÜŠ]Ó™K][Ù–ÖÌ‹KËL‹KÌ—KÌL—KÌKKKËLKLKWJ^Û]RÙJYJÓ™KJÞ]
NÚYŠOO[[X]˜XœÊ‹VYJO‹LŠ\™]\›ˆ[\™]\›žÞN–YK–YKV›ÊKYKJ__KšZYÚJYKJOO–›Ê\Û[™]
YKJKYKJK›YÙ[™ZKœÚYÚ[™ÜÏP™KœÚ]\Ëœ]X[]OPYOOžÚYŠVÈ›]H‹˜˜[[˜ÙY‹[˜H—Kš[˜ÛY\ÊYJ_YOOO\™K›[ÙJ\™]\›ŽÜ™K›[ÙOPYKšSÛOLŽ˜[YOPYOOOH›]HÌŒNÛ]OPYOOOH[˜HÌŒYOOOH›]HÍLLŽŒLÜ‹œÚYÝË›X\Ú^™KœÙ]
KJK‹œÚYÝË›X\	‰Š‹œÚYÝË›X\™\ÜÜÙJ
K‹œÚYÝË›X\[[
KKœÚYÝÓX\™[˜X›YR\ËœÙ][ÙJYJKœÚYÝÜË›J
KJ^Y\‹ž^Y\‹žKL
_KYI‰Š›YÚXYÛ›ÜÝXÏJ
OOŠÛ[ÙNœ™K›[ÙK™X]\™\ÎžË‹‹’\ËœÝ]_K‹‹žYKœÝ]ËœÝ[[X\žJ
KšX[™Û\Î™Kš[™›Ëœ™[™\‹šX[™Û\ËØ[Î™Kš[™›Ëœ™[™\‹˜Ø[ßJJK›Ü\˜]OY]˜XÝ]˜]KœÚÞTÜXÚY\ÏZËš\Ú]ÜœÏIKœÜ[][ÛPYOO–Û
YJKJYJWK™š[\Š›ÛÛX[ŠKš›Ú[ŠˆÈŠKœ™X[ORœËœ›Ý]S˜[Y\ÏR]ÎÛ]O[[Ü™]\›ˆœÚ\X\™™]šY]ÏPYOOžÚYŠI‰ˆRK›ÜÝ

J\™]\›ˆYKœ™\XÙUÚ]
K˜Ø[˜\ÊKNÛ]OPYKO[™]ÈØÊØØ[˜\ÎšK[X[X\ÎˆL[NˆLK™\Ù\™Q˜]Ú[™ÐY™™\ŽˆLJNÔKœÙ]^[˜][ÊX]›Z[Š]šXÙT^[˜][ËKJJNÛ]YO[™]È\‹ÙO[™]ÈšJÍËKKLJNÜYK˜˜XÚÙÜ›Ý[™T˜JˆÌMÌÙˆŠNÛ]YO[™]È˜ÊMÍŽMÌNK‹ÍJNÖYKœÜÚ][Û‹œÙ]
KM‹LŠKYK˜Y
™]È˜ÊMLÌŒËÍÌŒŒKKJKYJNÛ]™O[[]KLKLLÜ™]\›ˆO^ØØ[˜\ÎšKÜÝŠ
OO”K™Ù]ÛÛ^

Kš\ÐÛÛ^ÜÝ

KÚÝÊ[‹]
^Û]ZK˜ÛY[ÚYÛZK˜ÛY[ZYÚÚYŠ[SÛŠ\™]\›ŽÝ[‹šÙ^HOO^]	‰Š™I‰ŠYKœ™[[Ý™J™JK
™JJK™O^]JËÑÜ›Ý\™_KL[‹L
K™K\Ù\‘]K™š]
]™ÙX\ŠK™K\Ù\‘]KœZ[ÛÛÝ\œÊ]
KYK˜Y
™JK]][‹šÙ^JK
OO]ŸÛˆOO[ŠI‰Š[SÛ‹KœÙ]Ú^™JÛ‹LJKÙK˜\ÜXÝ[ÓÛ‹ÙK\]T›Ú™XÝ[Û“X]š^

JNÛ]RÙK˜\ÜXÝOÍLŽÒÙKœÜÚ][Û‹œÙ]
Š‘™J
KŠ™

JKÙK›ÛÚÐ]
K‹
KKœ™[™\ŠYKÙJ_KÛÜÙJ
^Ó™I‰ŠYKœ™[[Ý™J™JK
™JJK™O[[]KLK[LKœÙ]Ú^™JKKLJ___KNßJJ
NÂ‹ÊˆH[™YXÙ[œÙH[™›Ü›X][ÛŽ‚‚™YKØZ[Ý™YK›[Ù[KšœÎ‚ˆ

Š‚ˆ
ˆXÙ[œÙBˆ
ˆÛÜ\šYÚŒLLŒ™YKšœÈ]]ÜœÂˆ
ˆÔSXÙ[œÙKRY[YšY\ŽˆRUˆ
ŠBŠ‹Â