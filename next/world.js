/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var lp=0,P0=1,fp=2;var ml=1,ph=2,Os=3,ur=0,Jn=1,on=2,fr=0,Co=1,Qc=2,I0=3,L0=4,hp=5,Gr=100,up=101,dp=102,pp=103,mp=104,gp=200,xp=201,vp=202,yp=203,Z1=204,J1=205,bp=206,_p=207,Mp=208,wp=209,Sp=210,Tp=211,Ep=212,Ap=213,Cp=214,$1=0,Q1=1,K1=2,Lo=3,tf=4,ef=5,nf=6,sf=7,mh=0,Rp=1,Pp=2,hr=0,Ip=1,Lp=2,Dp=3,Up=4,kp=5,Np=6,zp=7,D0="attached",Fp="detached",Yu=300,Do=301,Uo=302,rf=303,of=304,gl=306,Xi=1e3,qr=1001,af=1002,ki=1003,Op=1004;var vc=1005;var Mi=1006,p1=1007;var Ui=1008;var Gs=1009,Zu=1010,Ju=1011,Ba=1012,gh=1013,as=1014,os=1015,Xa=1016,xh=1017,vh=1018,ko=1020,$u=35902,Qu=1021,Ku=1022,Wi=1023,td=1024,ed=1025,Ro=1026,No=1027,yh=1028,bh=1029,nd=1030,_h=1031;var Mh=1033,jc=33776,Yc=33777,Zc=33778,Jc=33779,cf=35840,lf=35841,ff=35842,hf=35843,uf=36196,df=37492,pf=37496,mf=37808,gf=37809,xf=37810,vf=37811,yf=37812,bf=37813,_f=37814,Mf=37815,wf=37816,Sf=37817,Tf=37818,Ef=37819,Af=37820,Cf=37821,$c=36492,Rf=36494,Pf=36495,id=36283,If=36284,Lf=36285,Df=36286;var Kc=2300,Uf=2301,m1=2302,U0=2400,k0=2401,N0=2402;var Bp=3200,Vp=3201;var wh=0,Hp=1,lr="",Nn="srgb",Yo="srgb-linear",xl="linear",He="srgb";var ho=7680;var z0=519,Gp=512,Wp=513,Xp=514,sd=515,qp=516,jp=517,Yp=518,Zp=519,F0=35044;var O0="300 es",Vs=2e3,tl=2001,dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g1=Math.PI/180,kf=180/Math.PI;function Zo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function bi(i,t,e){return Math.max(t,Math.min(e,i))}function Jp(i,t){return(i%t+t)%t}function x1(i,t,e){return(1-e)*i+e*t}function Ca(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=s[0],b=s[3],m=s[6],T=s[1],y=s[4],v=s[7],M=s[2],x=s[5],_=s[8];return r[0]=a*g+o*T+l*M,r[3]=a*b+o*y+l*x,r[6]=a*m+o*v+l*_,r[1]=c*g+h*T+f*M,r[4]=c*b+h*y+f*x,r[7]=c*m+h*v+f*_,r[2]=u*g+d*T+p*M,r[5]=u*b+d*y+p*x,r[8]=u*m+d*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(v1.makeScale(t,e)),this}rotate(t){return this.premultiply(v1.makeRotation(-t)),this}translate(t,e){return this.premultiply(v1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},v1=new pe;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function el(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=el("canvas");return i.style.display="block",i}var B0={};function za(i){i in B0||(B0[i]=!0,console.warn(i))}function Qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function t3(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===He&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===He&&(i.r=Po(i.r),i.g=Po(i.g),i.b=Po(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===lr?xl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var V0=[.64,.33,.3,.6,.15,.06],H0=[.2126,.7152,.0722],G0=[.3127,.329],W0=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Yo]:{primaries:V0,whitePoint:G0,transfer:xl,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:H0,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:V0,whitePoint:G0,transfer:He,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:H0,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var uo,Nf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{uo===void 0&&(uo=el("canvas")),uo.width=t.width,uo.height=t.height;let n=uo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=uo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=el("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e3=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e3++}),this.uuid=Zo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(y1(s[a].image)):r.push(y1(s[a]))}else r=y1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function y1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n3=0,$n=class i extends dr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qr,s=qr,r=Mi,a=Ui,o=Wi,l=Gs,c=i.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n3++}),this.uuid=Zo(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case qr:t.x=t.x<0?0:1;break;case af:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case qr:t.y=t.y<0?0:1;break;case af:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Yu;$n.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],b=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-b)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+b)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,M=(m+1)/2,x=(h+u)/4,_=(f+g)/4,S=(p+b)/4;return y>v&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=x/n,r=_/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=x/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=S/r),this.set(n,s,r,e),this}let T=Math.sqrt((b-p)*(b-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(b-p)/T,this.y=(f-g)/T,this.z=(u-h)/T,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends dr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==p){let b=1-o,m=l*u+c*d+h*p+f*g,T=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let M=Math.sqrt(y),x=Math.atan2(M,m*T);b=Math.sin(b*x)/M,o=Math.sin(o*x)/M}let v=o*T;if(l=l*b+u*v,c=c*b+d*v,h=h*b+p*v,f=f*b+g*v,b===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(q0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(q0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return b1.copy(this).projectOnVector(t),this.sub(b1)}reflect(t){return this.sub(b1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},b1=new lt,q0=new ye,Ms=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,is):is.fromBufferAttribute(r,a),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ra),bc.subVectors(this.max,Ra),po.subVectors(t.a,Ra),mo.subVectors(t.b,Ra),go.subVectors(t.c,Ra),ir.subVectors(mo,po),sr.subVectors(go,mo),Nr.subVectors(po,go);let e=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Nr.z,Nr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Nr.z,0,-Nr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Nr.y,Nr.x,0];return!_1(e,po,mo,go,bc)||(e=[1,0,0,0,1,0,0,0,1],!_1(e,po,mo,go,bc))?!1:(_c.crossVectors(ir,sr),e=[_c.x,_c.y,_c.z],_1(e,po,mo,go,bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Us=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],is=new lt,yc=new Ms,po=new lt,mo=new lt,go=new lt,ir=new lt,sr=new lt,Nr=new lt,Ra=new lt,bc=new lt,_c=new lt,zr=new lt;function _1(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zr.fromArray(i,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=t.dot(zr),c=e.dot(zr),h=n.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var i3=new Ms,Pa=new lt,M1=new lt,cs=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i3.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(M1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(M1)),this.expandByPoint(Pa.copy(t.center).sub(M1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ks=new lt,w1=new lt,Mc=new lt,rr=new lt,S1=new lt,wc=new lt,T1=new lt,Fo=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ks.copy(this.origin).addScaledVector(this.direction,e),ks.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){w1.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(w1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mc),o=rr.dot(this.direction),l=-rr.dot(Mc),c=rr.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(w1).addScaledVector(Mc,u),d}intersectSphere(t,e){ks.subVectors(t.center,this.origin);let n=ks.dot(this.direction),s=ks.dot(ks)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ks)!==null}intersectTriangle(t,e,n,s,r){S1.subVectors(e,t),wc.subVectors(n,t),T1.crossVectors(S1,wc);let a=this.direction.dot(T1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rr.subVectors(this.origin,t);let l=o*this.direction.dot(wc.crossVectors(rr,wc));if(l<0)return null;let c=o*this.direction.dot(S1.cross(rr));if(c<0||l+c>a)return null;let h=-o*rr.dot(T1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,b){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,b)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,b){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),a=1/xo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s3,t,r3)}lookAt(t,e,n){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),or.crossVectors(n,Li),or.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),or.crossVectors(n,Li)),or.normalize(),Sc.crossVectors(Li,or),s[0]=or.x,s[4]=Sc.x,s[8]=Li.x,s[1]=or.y,s[5]=Sc.y,s[9]=Li.y,s[2]=or.z,s[6]=Sc.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],b=n[10],m=n[14],T=n[3],y=n[7],v=n[11],M=n[15],x=s[0],_=s[4],S=s[8],w=s[12],A=s[1],I=s[5],z=s[9],E=s[13],R=s[2],L=s[6],D=s[10],F=s[14],U=s[3],k=s[7],C=s[11],O=s[15];return r[0]=a*x+o*A+l*R+c*U,r[4]=a*_+o*I+l*L+c*k,r[8]=a*S+o*z+l*D+c*C,r[12]=a*w+o*E+l*F+c*O,r[1]=h*x+f*A+u*R+d*U,r[5]=h*_+f*I+u*L+d*k,r[9]=h*S+f*z+u*D+d*C,r[13]=h*w+f*E+u*F+d*O,r[2]=p*x+g*A+b*R+m*U,r[6]=p*_+g*I+b*L+m*k,r[10]=p*S+g*z+b*D+m*C,r[14]=p*w+g*E+b*F+m*O,r[3]=T*x+y*A+v*R+M*U,r[7]=T*_+y*I+v*L+M*k,r[11]=T*S+y*z+v*D+M*C,r[15]=T*w+y*E+v*F+M*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],b=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+g*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+b*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],b=t[14],m=t[15],T=f*b*c-g*u*c+g*l*d-o*b*d-f*l*m+o*u*m,y=p*u*c-h*b*c-p*l*d+a*b*d+h*l*m-a*u*m,v=h*g*c-p*f*c+p*o*d-a*g*d-h*o*m+a*f*m,M=p*f*l-h*g*l-p*o*u+a*g*u+h*o*b-a*f*b,x=e*T+n*y+s*v+r*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=T*_,t[1]=(g*u*r-f*b*r-g*s*d+n*b*d+f*s*m-n*u*m)*_,t[2]=(o*b*r-g*l*r+g*s*c-n*b*c-o*s*m+n*l*m)*_,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*_,t[4]=y*_,t[5]=(h*b*r-p*u*r+p*s*d-e*b*d-h*s*m+e*u*m)*_,t[6]=(p*l*r-a*b*r-p*s*c+e*b*c+a*s*m-e*l*m)*_,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*_,t[8]=v*_,t[9]=(p*f*r-h*g*r-p*n*d+e*g*d+h*n*m-e*f*m)*_,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*_,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*_,t[12]=M*_,t[13]=(h*g*s-p*f*s+p*n*u-e*g*u-h*n*b+e*f*b)*_,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*b-e*o*b)*_,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,g=a*h,b=a*f,m=o*f,T=l*c,y=l*h,v=l*f,M=n.x,x=n.y,_=n.z;return s[0]=(1-(g+m))*M,s[1]=(d+v)*M,s[2]=(p-y)*M,s[3]=0,s[4]=(d-v)*x,s[5]=(1-(u+m))*x,s[6]=(b+T)*x,s[7]=0,s[8]=(p+y)*_,s[9]=(b-T)*_,s[10]=(1-(u+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xo.set(s[0],s[1],s[2]).length(),a=xo.set(s[4],s[5],s[6]).length(),o=xo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ss.copy(this);let c=1/r,h=1/a,f=1/o;return ss.elements[0]*=c,ss.elements[1]*=c,ss.elements[2]*=c,ss.elements[4]*=h,ss.elements[5]*=h,ss.elements[6]*=h,ss.elements[8]*=f,ss.elements[9]*=f,ss.elements[10]*=f,e.setFromRotationMatrix(ss),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(o===Vs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===tl)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vs){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h,p,g;if(o===Vs)p=(a+r)*f,g=-2*f;else if(o===tl)p=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xo=new lt,ss=new Me,s3=new lt(0,0,0),r3=new lt(1,1,1),or=new lt,Sc=new lt,Li=new lt,j0=new Me,Y0=new ye,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(bi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-bi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return j0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(j0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o3=0,Z0=new lt,vo=new ye,Ns=new Me,Tc=new lt,Ia=new lt,a3=new lt,c3=new ye,J0=new lt(1,0,0),$0=new lt(0,1,0),Q0=new lt(0,0,1),K0={type:"added"},l3={type:"removed"},yo={type:"childadded",child:null},E1={type:"childremoved",child:null},mn=class i extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o3++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new lt,e=new dn,n=new ye,s=new lt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new pe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(J0,t)}rotateY(t){return this.rotateOnAxis($0,t)}rotateZ(t){return this.rotateOnAxis(Q0,t)}translateOnAxis(t,e){return Z0.copy(t).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(J0,t)}translateY(t){return this.translateOnAxis($0,t)}translateZ(t){return this.translateOnAxis(Q0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tc.copy(t):Tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(Ia,Tc,this.up):Ns.lookAt(Tc,Ia,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(Ns),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(K0),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l3),E1.child=t,this.dispatchEvent(E1),E1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(K0),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,a3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,c3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new lt(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rs=new lt,zs=new lt,A1=new lt,Fs=new lt,bo=new lt,_o=new lt,tu=new lt,C1=new lt,R1=new lt,P1=new lt,I1=new Ue,L1=new Ue,D1=new Ue,Wr=class i{constructor(t=new lt,e=new lt,n=new lt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rs.subVectors(t,e),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rs.subVectors(s,e),zs.subVectors(n,e),A1.subVectors(t,e);let a=rs.dot(rs),o=rs.dot(zs),l=rs.dot(A1),c=zs.dot(zs),h=zs.dot(A1),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(a,Fs.y),l.addScaledVector(o,Fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return I1.setScalar(0),L1.setScalar(0),D1.setScalar(0),I1.fromBufferAttribute(t,e),L1.fromBufferAttribute(t,n),D1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(I1,r.x),a.addScaledVector(L1,r.y),a.addScaledVector(D1,r.z),a}static isFrontFacing(t,e,n,s){return rs.subVectors(n,e),zs.subVectors(t,e),rs.cross(zs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),rs.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bo.subVectors(s,n),_o.subVectors(r,n),C1.subVectors(t,n);let l=bo.dot(C1),c=_o.dot(C1);if(l<=0&&c<=0)return e.copy(n);R1.subVectors(t,s);let h=bo.dot(R1),f=_o.dot(R1);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(bo,a);P1.subVectors(t,r);let d=bo.dot(P1),p=_o.dot(P1);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(_o,o);let b=h*p-d*f;if(b<=0&&f-h>=0&&d-p>=0)return tu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(tu,o);let m=1/(b+g+u);return a=g*m,o=u*m,e.copy(n).addScaledVector(bo,a).addScaledVector(_o,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function U1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Jp(t,1),e=bi(e,0,1),n=bi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=U1(a,r,t+1/3),this.g=U1(a,r,t),this.b=U1(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Ee.fromWorkingColorSpace(Yn.copy(this),t),Math.round(bi(Yn.r*255,0,255))*65536+Math.round(bi(Yn.g*255,0,255))*256+Math.round(bi(Yn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Nn){Ee.fromWorkingColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ar),this.setHSL(ar.h+t,ar.s+e,ar.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ar),t.getHSL(Ec);let n=x1(ar.h,Ec.h,e),s=x1(ar.s,Ec.s,e),r=x1(ar.l,Ec.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Tt;Tt.NAMES=od;var f3=0,ws=class extends dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f3++}),this.uuid=Zo(),this.name="",this.blending=Co,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Z1,this.blendDst=J1,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Co&&(n.blending=this.blending),this.side!==ur&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Z1&&(n.blendSrc=this.blendSrc),this.blendDst!==J1&&(n.blendDst=this.blendDst),this.blendEquation!==Gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ho&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ho&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ho&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zi=class extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var wn=new lt,Ac=new ie,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=F0,this.updateRanges=[],this.gpuType=os,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ca(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ca(e,this.array)),e}setX(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ca(e,this.array)),e}setY(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ca(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ca(e,this.array)),e}setW(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array),s=yi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array),s=yi(s,this.array),r=yi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==F0&&(t.usage=this.usage),t}};var pr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sl=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},h3=0,Gi=new Me,k1=new mn,Mo=new lt,Di=new Ms,La=new Ms,kn=new lt,Pe=class i extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h3++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?sl:pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return k1.lookAt(t),k1.updateMatrix(),this.applyMatrix4(k1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(t){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(kn.addVectors(Di.min,La.min),Di.expandByPoint(kn),kn.addVectors(Di.max,La.max),Di.expandByPoint(kn)):(Di.expandByPoint(La.min),Di.expandByPoint(La.max))}Di.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(Mo.fromBufferAttribute(t,c),kn.add(Mo)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<n.count;S++)o[S]=new lt,l[S]=new lt;let c=new lt,h=new lt,f=new lt,u=new ie,d=new ie,p=new ie,g=new lt,b=new lt;function m(S,w,A){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,A),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),b.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[S].add(g),o[w].add(g),o[A].add(g),l[S].add(b),l[w].add(b),l[A].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let S=0,w=T.length;S<w;++S){let A=T[S],I=A.start,z=A.count;for(let E=I,R=I+z;E<R;E+=3)m(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new lt,v=new lt,M=new lt,x=new lt;function _(S){M.fromBufferAttribute(s,S),x.copy(M);let w=o[S];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(x,w);let I=v.dot(l[S])<0?-1:1;a.setXYZW(S,y.x,y.y,y.z,I)}for(let S=0,w=T.length;S<w;++S){let A=T[S],I=A.start,z=A.count;for(let E=I,R=I+z;E<R;E+=3)_(t.getX(E+0)),_(t.getX(E+1)),_(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new lt,r=new lt,a=new lt,o=new lt,l=new lt,c=new lt,h=new lt,f=new lt;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),b=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,b),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,b=l.length;g<b;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new sn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new Me,Fr=new Fo,Cc=new cs,nu=new lt,Rc=new lt,Pc=new lt,Ic=new lt,N1=new lt,Lc=new lt,iu=new lt,Dc=new lt,le=class extends mn{constructor(t=new Pe,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(N1.fromBufferAttribute(f,t),a?Lc.addScaledVector(N1,h):Lc.addScaledVector(N1.sub(e),h))}e.add(Lc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(r),Fr.copy(t.ray).recast(t.near),!(Cc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Cc,nu)===null||Fr.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),Fr.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[b.materialIndex],T=Math.max(b.start,d.start),y=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));for(let v=T,M=y;v<M;v+=3){let x=o.getX(v),_=o.getX(v+1),S=o.getX(v+2);s=Uc(this,m,t,n,c,h,f,x,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let b=p,m=g;b<m;b+=3){let T=o.getX(b),y=o.getX(b+1),v=o.getX(b+2);s=Uc(this,a,t,n,c,h,f,T,y,v),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[b.materialIndex],T=Math.max(b.start,d.start),y=Math.min(l.count,Math.min(b.start+b.count,d.start+d.count));for(let v=T,M=y;v<M;v+=3){let x=v,_=v+1,S=v+2;s=Uc(this,m,t,n,c,h,f,x,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let b=p,m=g;b<m;b+=3){let T=b,y=b+1,v=b+2;s=Uc(this,a,t,n,c,h,f,T,y,v),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}}};function u3(i,t,e,n,s,r,a,o){let l;if(t.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ur,o),l===null)return null;Dc.copy(o),Dc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dc);return c<e.near||c>e.far?null:{distance:c,point:Dc.clone(),object:i}}function Uc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Rc),i.getVertexPosition(l,Pc),i.getVertexPosition(c,Ic);let h=u3(i,t,e,n,Rc,Pc,Ic,iu);if(h){let f=new lt;Wr.getBarycoord(iu,Rc,Pc,Ic,f),s&&(h.uv=Wr.getInterpolatedAttribute(s,o,l,c,f,new ie)),r&&(h.uv1=Wr.getInterpolatedAttribute(r,o,l,c,f,new ie)),a&&(h.normal=Wr.getInterpolatedAttribute(a,o,l,c,f,new lt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new lt,materialIndex:0};Wr.getNormal(Rc,Pc,Ic,u.normal),h.face=u,h.barycoord=f}return h}var jr=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function p(g,b,m,T,y,v,M,x,_,S,w){let A=v/_,I=M/S,z=v/2,E=M/2,R=x/2,L=_+1,D=S+1,F=0,U=0,k=new lt;for(let C=0;C<D;C++){let O=C*I-E;for(let N=0;N<L;N++){let W=N*A-z;k[g]=W*T,k[b]=O*y,k[m]=R,c.push(k.x,k.y,k.z),k[g]=0,k[b]=0,k[m]=x>0?1:-1,h.push(k.x,k.y,k.z),f.push(N/_),f.push(1-C/S),F+=1}}for(let C=0;C<S;C++)for(let O=0;O<_;O++){let N=u+O+L*C,W=u+O+L*(C+1),P=u+(O+1)+L*(C+1),G=u+(O+1)+L*C;l.push(N,W,G),l.push(W,P,G),U+=6}o.addGroup(d,U,w),d+=U,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Oo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=Oo(i[e]);for(let s in n)t[s]=n[s]}return t}function d3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var p3={clone:Oo,merge:ai},m3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m3,this.fragmentShader=g3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oo(t.uniforms),this.uniformsGroups=d3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Vs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new lt,su=new ie,ru=new ie,Zn=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(g1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kf*2*Math.atan(Math.tan(g1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(g1*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wo=-90,So=1,Of=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(wo,So,t,e);s.layers=this.layers,this.add(s);let r=new Zn(wo,So,t,e);r.layers=this.layers,this.add(r);let a=new Zn(wo,So,t,e);a.layers=this.layers,this.add(a);let o=new Zn(wo,So,t,e);o.layers=this.layers,this.add(o);let l=new Zn(wo,So,t,e);l.layers=this.layers,this.add(l);let c=new Zn(wo,So,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends $n{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Do,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bf=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:fr});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Mi),new Of(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},z1=new lt,x3=new lt,v3=new pe,Bs=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=z1.subVectors(n,e).cross(x3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(z1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||v3.getNormalMatrix(t),s=this.coplanarPoint(z1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new cs,kc=new lt,Va=class{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,a=new Bs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],g=s[10],b=s[11],m=s[12],T=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,b-d,v-m).normalize(),n[1].setComponents(l+r,u+c,b+d,v+m).normalize(),n[2].setComponents(l+a,u+h,b+p,v+T).normalize(),n[3].setComponents(l-a,u-h,b-p,v-T).normalize(),n[4].setComponents(l-o,u-f,b-g,v-y).normalize(),e===Vs)n[5].setComponents(l+o,u+f,b+g,v+y).normalize();else if(e===tl)n[5].setComponents(o,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(t){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(t.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kc.x=s.normal.x>0?t.max.x:t.min.x,kc.y=s.normal.y>0?t.max.y:t.min.y,kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function y3(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ss=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],g=[],b=[];for(let m=0;m<h;m++){let T=m*u-a;for(let y=0;y<c;y++){let v=y*f-r;p.push(v,-T,0),g.push(0,0,1),b.push(y/o),b.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let y=T+c*m,v=T+c*(m+1),M=T+1+c*(m+1),x=T+1+c*m;d.push(y,v,x),d.push(v,M,x)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},b3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_3=`#ifdef USE_ALPHAHASH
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
#endif`,M3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E3=`#ifdef USE_AOMAP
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
#endif`,A3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C3=`#ifdef USE_BATCHING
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
#endif`,R3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D3=`#ifdef USE_IRIDESCENCE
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
#endif`,U3=`#ifdef USE_BUMPMAP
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
#endif`,k3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G3=`#define PI 3.141592653589793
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
} // validated`,W3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X3=`vec3 transformedNormal = objectNormal;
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
#endif`,q3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J3="gl_FragColor = linearToOutputTexel( gl_FragColor );",$3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q3=`#ifdef USE_ENVMAP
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
#endif`,K3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s4=`float getShadowMask() {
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
}`,r4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o4=`#ifdef USE_SKINNING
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
#endif`,a4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c4=`#ifdef USE_SKINNING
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
#endif`,l4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d4=`#ifdef USE_TRANSMISSION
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
#endif`,p4=`#ifdef USE_TRANSMISSION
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
#endif`,m4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b4=`uniform sampler2D t2D;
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
}`,_4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T4=`#include <common>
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
}`,E4=`#if DEPTH_PACKING == 3200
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
}`,A4=`#define DISTANCE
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
}`,C4=`#define DISTANCE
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
}`,R4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I4=`uniform float scale;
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
}`,L4=`uniform vec3 diffuse;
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
}`,D4=`#include <common>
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
}`,U4=`uniform vec3 diffuse;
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
}`,k4=`#define LAMBERT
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
}`,N4=`#define LAMBERT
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
}`,z4=`#define MATCAP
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
}`,F4=`#define MATCAP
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
}`,O4=`#define NORMAL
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
}`,B4=`#define NORMAL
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
}`,V4=`#define PHONG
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
}`,H4=`#define PHONG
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
}`,G4=`#define STANDARD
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
}`,W4=`#define STANDARD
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
}`,X4=`#define TOON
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
}`,q4=`#define TOON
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
}`,j4=`uniform float size;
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
}`,Y4=`uniform vec3 diffuse;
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
}`,Z4=`#include <common>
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
}`,J4=`uniform vec3 color;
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
}`,$4=`uniform float rotation;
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
}`,Q4=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:b3,alphahash_pars_fragment:_3,alphamap_fragment:M3,alphamap_pars_fragment:w3,alphatest_fragment:S3,alphatest_pars_fragment:T3,aomap_fragment:E3,aomap_pars_fragment:A3,batching_pars_vertex:C3,batching_vertex:R3,begin_vertex:P3,beginnormal_vertex:I3,bsdfs:L3,iridescence_fragment:D3,bumpmap_pars_fragment:U3,clipping_planes_fragment:k3,clipping_planes_pars_fragment:N3,clipping_planes_pars_vertex:z3,clipping_planes_vertex:F3,color_fragment:O3,color_pars_fragment:B3,color_pars_vertex:V3,color_vertex:H3,common:G3,cube_uv_reflection_fragment:W3,defaultnormal_vertex:X3,displacementmap_pars_vertex:q3,displacementmap_vertex:j3,emissivemap_fragment:Y3,emissivemap_pars_fragment:Z3,colorspace_fragment:J3,colorspace_pars_fragment:$3,envmap_fragment:Q3,envmap_common_pars_fragment:K3,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:um,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:fm,lights_pars_begin:hm,lights_toon_fragment:dm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:bm,lights_fragment_end:_m,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Um,morphtarget_pars_vertex:km,morphtarget_vertex:Nm,normal_fragment_begin:zm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:jm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:$m,dithering_pars_fragment:Qm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:t4,shadowmap_pars_fragment:e4,shadowmap_pars_vertex:n4,shadowmap_vertex:i4,shadowmask_pars_fragment:s4,skinbase_vertex:r4,skinning_pars_vertex:o4,skinning_vertex:a4,skinnormal_vertex:c4,specularmap_fragment:l4,specularmap_pars_fragment:f4,tonemapping_fragment:h4,tonemapping_pars_fragment:u4,transmission_fragment:d4,transmission_pars_fragment:p4,uv_pars_fragment:m4,uv_pars_vertex:g4,uv_vertex:x4,worldpos_vertex:v4,background_vert:y4,background_frag:b4,backgroundCube_vert:_4,backgroundCube_frag:M4,cube_vert:w4,cube_frag:S4,depth_vert:T4,depth_frag:E4,distanceRGBA_vert:A4,distanceRGBA_frag:C4,equirect_vert:R4,equirect_frag:P4,linedashed_vert:I4,linedashed_frag:L4,meshbasic_vert:D4,meshbasic_frag:U4,meshlambert_vert:k4,meshlambert_frag:N4,meshmatcap_vert:z4,meshmatcap_frag:F4,meshnormal_vert:O4,meshnormal_frag:B4,meshphong_vert:V4,meshphong_frag:H4,meshphysical_vert:G4,meshphysical_frag:W4,meshtoon_vert:X4,meshtoon_frag:q4,points_vert:j4,points_frag:Y4,shadow_vert:Z4,shadow_frag:J4,sprite_vert:$4,sprite_frag:Q4},Ot={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},_i={basic:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:ai([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:ai([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:ai([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:ai([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:ai([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:ai([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:ai([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:ai([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:ai([Ot.common,Ot.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:ai([Ot.lights,Ot.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};_i.physical={uniforms:ai([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Nc={r:0,b:0,g:0},Br=new dn,K4=new Me;function t5(i,t,e,n,s,r,a){let o=new Tt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function g(T){let y=!1,v=p(T);v===null?m(o,l):v&&v.isColor&&(m(v,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===gl)?(h===void 0&&(h=new le(new jr(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Oo(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,x,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Br.copy(y.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K4.makeRotationFromEuler(Br)),h.material.toneMapped=Ee.getTransfer(v.colorSpace)!==He,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new le(new Ss(2,2),new zn({name:"BackgroundMaterial",uniforms:Oo(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(v.colorSpace)!==He,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,y){T.getRGB(Nc,ad(i)),n.buffers.color.setClear(Nc.r,Nc.g,Nc.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:g,addToRenderList:b}}function e5(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(A,I,z,E,R){let L=!1,D=f(E,z,I);r!==D&&(r=D,c(r.object)),L=d(A,E,z,R),L&&p(A,E,z,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(A,I,z,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,I,z){let E=z.wireframe===!0,R=n[A.id];R===void 0&&(R={},n[A.id]=R);let L=R[I.id];L===void 0&&(L={},R[I.id]=L);let D=L[E];return D===void 0&&(D=u(l()),L[E]=D),D}function u(A){let I=[],z=[],E=[];for(let R=0;R<e;R++)I[R]=0,z[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:E,object:A,attributes:{},index:null}}function d(A,I,z,E){let R=r.attributes,L=I.attributes,D=0,F=z.getAttributes();for(let U in F)if(F[U].location>=0){let C=R[U],O=L[U];if(O===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),C===void 0||C.attribute!==O||O&&C.data!==O.data)return!0;D++}return r.attributesNum!==D||r.index!==E}function p(A,I,z,E){let R={},L=I.attributes,D=0,F=z.getAttributes();for(let U in F)if(F[U].location>=0){let C=L[U];C===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(C=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(C=A.instanceColor));let O={};O.attribute=C,C&&C.data&&(O.data=C.data),R[U]=O,D++}r.attributes=R,r.attributesNum=D,r.index=E}function g(){let A=r.newAttributes;for(let I=0,z=A.length;I<z;I++)A[I]=0}function b(A){m(A,0)}function m(A,I){let z=r.newAttributes,E=r.enabledAttributes,R=r.attributeDivisors;z[A]=1,E[A]===0&&(i.enableVertexAttribArray(A),E[A]=1),R[A]!==I&&(i.vertexAttribDivisor(A,I),R[A]=I)}function T(){let A=r.newAttributes,I=r.enabledAttributes;for(let z=0,E=I.length;z<E;z++)I[z]!==A[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function y(A,I,z,E,R,L,D){D===!0?i.vertexAttribIPointer(A,I,z,R,L):i.vertexAttribPointer(A,I,z,E,R,L)}function v(A,I,z,E){g();let R=E.attributes,L=z.getAttributes(),D=I.defaultAttributeValues;for(let F in L){let U=L[F];if(U.location>=0){let k=R[F];if(k===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),k!==void 0){let C=k.normalized,O=k.itemSize,N=t.get(k);if(N===void 0)continue;let W=N.buffer,P=N.type,G=N.bytesPerElement,V=P===i.INT||P===i.UNSIGNED_INT||k.gpuType===gh;if(k.isInterleavedBufferAttribute){let Y=k.data,$=Y.stride,K=k.offset;if(Y.isInstancedInterleavedBuffer){for(let B=0;B<U.locationSize;B++)m(U.location+B,Y.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let B=0;B<U.locationSize;B++)b(U.location+B);i.bindBuffer(i.ARRAY_BUFFER,W);for(let B=0;B<U.locationSize;B++)y(U.location+B,O/U.locationSize,P,C,$*G,(K+O/U.locationSize*B)*G,V)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y,k.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<U.locationSize;Y++)b(U.location+Y);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Y=0;Y<U.locationSize;Y++)y(U.location+Y,O/U.locationSize,P,C,O*G,O/U.locationSize*Y*G,V)}}else if(D!==void 0){let C=D[F];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(U.location,C);break;case 3:i.vertexAttrib3fv(U.location,C);break;case 4:i.vertexAttrib4fv(U.location,C);break;default:i.vertexAttrib1fv(U.location,C)}}}}T()}function M(){S();for(let A in n){let I=n[A];for(let z in I){let E=I[z];for(let R in E)h(E[R].object),delete E[R];delete I[z]}delete n[A]}}function x(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let z in I){let E=I[z];for(let R in E)h(E[R].object),delete E[R];delete I[z]}delete n[A.id]}function _(A){for(let I in n){let z=n[I];if(z[A.id]===void 0)continue;let E=z[A.id];for(let R in E)h(E[R].object),delete E[R];delete z[A.id]}}function S(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:b,disableUnusedAttributes:T}}function n5(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g]*u[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function i5(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Wi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Gs&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==os&&!S)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:b,maxAttributes:m,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:x}}function s5(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bs,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,b=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!b)r?h(null):c();else{let T=r?0:n,y=T*4,v=m.clippingState||null;l.value=v,v=h(p,u,y,d);for(let M=0;M!==y;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,b=null;if(g!==0){if(b=l.value,p!==!0||b===null){let m=d+g*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(b===null||b.length<m)&&(b=new Float32Array(m));for(let y=0,v=d;y!==g;++y,v+=4)a.copy(f[y]).applyMatrix4(T,o),a.normal.toArray(b,v),b[v+3]=a.constant}l.value=b,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,b}}function r5(i){let t=new WeakMap;function e(a,o){return o===rf?a.mapping=Do:o===of&&(a.mapping=Uo),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===rf||o===of)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bo=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ao=4,ou=[.125,.215,.35,.446,.526,.582],Xr=20,F1=new Bo,au=new Tt,O1=null,B1=0,V1=0,H1=!1,Hr=(1+Math.sqrt(5))/2,To=1/Hr,cu=[new lt(-Hr,To,0),new lt(Hr,To,0),new lt(-To,0,Hr),new lt(To,0,Hr),new lt(0,Hr,-To),new lt(0,Hr,To),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){O1=this._renderer.getRenderTarget(),B1=this._renderer.getActiveCubeFace(),V1=this._renderer.getActiveMipmapLevel(),H1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(O1,B1,V1),this._renderer.xr.enabled=H1,t.scissorTest=!1,zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Do||t.mapping===Uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),O1=this._renderer.getRenderTarget(),B1=this._renderer.getActiveCubeFace(),V1=this._renderer.getActiveMipmapLevel(),H1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Xa,format:Wi,colorSpace:Yo,depthBuffer:!1},s=lu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o5(r)),this._blurMaterial=a5(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,F1)}_sceneToCubeUV(t,e,n,s){let o=new Zn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(au),h.toneMapping=hr,h.autoClear=!1;let d=new zi({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),p=new le(new jr,d),g=!1,b=t.background;b?b.isColor&&(d.color.copy(b),t.background=null,g=!0):(d.color.copy(au),g=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;zc(s,T*y,m>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Do||t.mapping===Uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;zc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,F1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xr-1),g=r/p,b=isFinite(r)?1+Math.floor(h*g):Xr;b>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Xr}`);let m=[],T=0;for(let _=0;_<Xr;++_){let S=_/g,w=Math.exp(-S*S/2);m.push(w),_===0?T+=w:_<b&&(T+=2*w)}for(let _=0;_<m.length;_++)m[_]=m[_]/T;u.envMap.value=t.texture,u.samples.value=b,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let v=this._sizeLods[s],M=3*v*(s>y-Ao?s-y+Ao:0),x=4*(this._cubeSize-v);zc(e,M,x,3*v,2*v),l.setRenderTarget(e),l.render(f,F1)}};function o5(i){let t=[],e=[],n=[],s=i,r=i-Ao+1+ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ao?l=ou[a-i+Ao-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,b=2,m=1,T=new Float32Array(g*p*d),y=new Float32Array(b*p*d),v=new Float32Array(m*p*d);for(let x=0;x<d;x++){let _=x%3*2/3-1,S=x>2?0:-1,w=[_,S,0,_+2/3,S,0,_+2/3,S+1,0,_,S,0,_+2/3,S+1,0,_,S+1,0];T.set(w,g*p*x),y.set(u,b*p*x);let A=[x,x,x,x,x,x];v.set(A,m*p*x)}let M=new Pe;M.setAttribute("position",new sn(T,g)),M.setAttribute("uv",new sn(y,b)),M.setAttribute("faceIndex",new sn(v,m)),t.push(M),s>Ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lu(i,t,e){let n=new Ni(i,t,e);return n.texture.mapping=gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a5(i,t,e){let n=new Float32Array(Xr),s=new lt(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function fu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function hu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function c5(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===rf||l===of,h=l===Do||l===Uo;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ol(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ol(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function l5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&za("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f5(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let g=u.morphAttributes[p];for(let b=0,m=g.length;b<m;b++)t.remove(g[b])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let g=d[p];for(let b=0,m=g.length;b<m;b++)t.update(g[b],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let T=d.array;g=d.version;for(let y=0,v=T.length;y<v;y+=3){let M=T[y+0],x=T[y+1],_=T[y+2];u.push(M,x,x,_,_,M)}}else if(p!==void 0){let T=p.array;g=p.version;for(let y=0,v=T.length/3-1;y<v;y+=3){let M=y+0,x=y+1,_=y+2;u.push(M,x,x,_,_,M)}}else return;let b=new(rd(u)?sl:pr)(u,1);b.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,b)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function h5(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let b=0;for(let m=0;m<p;m++)b+=d[m];e.update(b,n,1)}function f(u,d,p,g){if(p===0)return;let b=t.get("WEBGL_multi_draw");if(b===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],g[m]);else{b.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,p);let m=0;for(let T=0;T<p;T++)m+=d[T]*g[T];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function u5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d5(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=o.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let x=new Float32Array(v*M*4*f),_=new zo(x,v,M,f);_.type=os,_.needsUpdate=!0;let S=y*4;for(let A=0;A<f;A++){let I=b[A],z=m[A],E=T[A],R=v*M*4*A;for(let L=0;L<I.count;L++){let D=L*S;d===!0&&(s.fromBufferAttribute(I,L),x[R+D+0]=s.x,x[R+D+1]=s.y,x[R+D+2]=s.z,x[R+D+3]=0),p===!0&&(s.fromBufferAttribute(z,L),x[R+D+4]=s.x,x[R+D+5]=s.y,x[R+D+6]=s.z,x[R+D+7]=0),g===!0&&(s.fromBufferAttribute(E,L),x[R+D+8]=s.x,x[R+D+9]=s.y,x[R+D+10]=s.z,x[R+D+11]=E.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ie(v,M)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p5(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var gr=class extends $n{constructor(t,e,n,s,r,a,o,l,c,h=Ro){if(h!==Ro&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ro&&(n=as),n===void 0&&h===No&&(n=ko),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ki,this.minFilter=l!==void 0?l:ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ld=new $n,uu=new gr(1,1),fd=new zo,hd=new Ff,ud=new rl,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function Jo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function x5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function v5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function y5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Cn(e,n)}}function b5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Cn(e,n)}}function _5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Cn(e,n)}}function M5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function S5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function T5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function E5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function C5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function R5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function P5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uu.compareFunction=sd,r=uu):r=ld,e.setTexture2D(t||r,s)}function I5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function L5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ud,s)}function D5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function U5(i){switch(i){case 5126:return m5;case 35664:return g5;case 35665:return x5;case 35666:return v5;case 35674:return y5;case 35675:return b5;case 35676:return _5;case 5124:case 35670:return M5;case 35667:case 35671:return w5;case 35668:case 35672:return S5;case 35669:case 35673:return T5;case 5125:return E5;case 36294:return A5;case 36295:return C5;case 36296:return R5;case 35678:case 36198:case 36298:case 36306:case 35682:return P5;case 35679:case 36299:case 36307:return I5;case 35680:case 36300:case 36308:case 36293:return L5;case 36289:case 36303:case 36311:case 36292:return D5}}function k5(i,t){i.uniform1fv(this.addr,t)}function N5(i,t){let e=Jo(t,this.size,2);i.uniform2fv(this.addr,e)}function z5(i,t){let e=Jo(t,this.size,3);i.uniform3fv(this.addr,e)}function F5(i,t){let e=Jo(t,this.size,4);i.uniform4fv(this.addr,e)}function O5(i,t){let e=Jo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B5(i,t){let e=Jo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V5(i,t){let e=Jo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H5(i,t){i.uniform1iv(this.addr,t)}function G5(i,t){i.uniform2iv(this.addr,t)}function W5(i,t){i.uniform3iv(this.addr,t)}function X5(i,t){i.uniform4iv(this.addr,t)}function q5(i,t){i.uniform1uiv(this.addr,t)}function j5(i,t){i.uniform2uiv(this.addr,t)}function Y5(i,t){i.uniform3uiv(this.addr,t)}function Z5(i,t){i.uniform4uiv(this.addr,t)}function J5(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ld,r[a])}function $5(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hd,r[a])}function Q5(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ud,r[a])}function K5(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function tg(i){switch(i){case 5126:return k5;case 35664:return N5;case 35665:return z5;case 35666:return F5;case 35674:return O5;case 35675:return B5;case 35676:return V5;case 5124:case 35670:return H5;case 35667:case 35671:return G5;case 35668:case 35672:return W5;case 35669:case 35673:return X5;case 5125:return q5;case 36294:return j5;case 36295:return Y5;case 36296:return Z5;case 35678:case 36198:case 36298:case 36306:case 35682:return J5;case 35679:case 36299:case 36307:return $5;case 35680:case 36300:case 36308:case 36293:return Q5;case 36289:case 36303:case 36311:case 36292:return K5}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U5(e.type)}},Hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tg(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},G1=/(\w+)(\])?(\[|\.)?/g;function vu(i,t){i.seq.push(t),i.map[t.id]=t}function eg(i,t,e){let n=i.name,s=n.length;for(G1.lastIndex=0;;){let r=G1.exec(n),a=G1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(e,c===void 0?new Vf(o,i,t):new Hf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gf(o),vu(e,f)),e=f}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);eg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ng=37297,ig=0;function sg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new pe;function rg(i){Ee._getMatrix(bu,Ee.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case xl:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sg(i.getShaderSource(t),a)}else return s}function og(i,t){let e=rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ag(i,t){let e;switch(t){case Ip:e="Linear";break;case Lp:e="Reinhard";break;case Dp:e="Cineon";break;case Up:e="ACESFilmic";break;case Np:e="AgX";break;case zp:e="Neutral";break;case kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new lt;function cg(){Ee.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fa(i){return i!==""}function Mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(ug,pg)}var dg=new Map;function pg(i,t){let e=ce[t];if(e===void 0){let n=dg.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wf(e)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(mg,gg)}function gg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Os&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Do:case Uo:t="ENVMAP_TYPE_CUBE";break;case gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Uo:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function _g(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xg(e),c=vg(e),h=yg(e),f=bg(e),u=_g(e),d=lg(e),p=fg(r),g=s.createProgram(),b,m,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(b=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?ce.tonemapping_pars_fragment:"",e.toneMapping!==hr?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,og("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=Wf(a),a=Mu(a,e),a=wu(a,e),o=Wf(o),o=Mu(o,e),o=wu(o,e),a=Su(a),o=Su(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=T+b+a,v=T+m+o,M=yu(s,s.VERTEX_SHADER,y),x=yu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,x),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g).trim(),E=s.getShaderInfoLog(M).trim(),R=s.getShaderInfoLog(x).trim(),L=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,x);else{let F=_u(s,M,"vertex"),U=_u(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+F+`
`+U)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(E===""||R==="")&&(D=!1);D&&(I.diagnostics={runnable:L,programLog:z,vertexShader:{log:E,prefix:b},fragmentShader:{log:R,prefix:m}})}s.deleteShader(M),s.deleteShader(x),S=new Io(s,g),w=hg(s,g)}let S;this.getUniforms=function(){return S===void 0&&_(this),S};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,ng)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ig++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=x,this}var wg=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qf(t),e.set(t,n)),n}},qf=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Sg(i,t,e,n,s,r,a){let o=new il,l=new Xf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function b(w,A,I,z,E){let R=z.fog,L=E.geometry,D=w.isMeshStandardMaterial?z.environment:null,F=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),U=F&&F.mapping===gl?F.image.height:null,k=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=C!==void 0?C.length:0,N=0;L.morphAttributes.position!==void 0&&(N=1),L.morphAttributes.normal!==void 0&&(N=2),L.morphAttributes.color!==void 0&&(N=3);let W,P,G,V;if(k){let Lt=_i[k];W=Lt.vertexShader,P=Lt.fragmentShader}else W=w.vertexShader,P=w.fragmentShader,l.update(w),G=l.getVertexShaderID(w),V=l.getFragmentShaderID(w);let Y=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),K=E.isInstancedMesh===!0,B=E.isBatchedMesh===!0,q=!!w.map,Z=!!w.matcap,X=!!F,H=!!w.aoMap,et=!!w.lightMap,at=!!w.bumpMap,it=!!w.normalMap,tt=!!w.displacementMap,st=!!w.emissiveMap,ht=!!w.metalnessMap,J=!!w.roughnessMap,j=w.anisotropy>0,rt=w.clearcoat>0,ft=w.dispersion>0,dt=w.iridescence>0,ut=w.sheen>0,_t=w.transmission>0,yt=j&&!!w.anisotropyMap,At=rt&&!!w.clearcoatMap,It=rt&&!!w.clearcoatNormalMap,Rt=rt&&!!w.clearcoatRoughnessMap,Dt=dt&&!!w.iridescenceMap,Mt=dt&&!!w.iridescenceThicknessMap,bt=ut&&!!w.sheenColorMap,Et=ut&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,zt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,ot=_t&&!!w.transmissionMap,vt=_t&&!!w.thicknessMap,Q=!!w.gradientMap,ct=!!w.alphaMap,pt=w.alphaTest>0,xt=!!w.alphaHash,Ct=!!w.extensions,Ut=hr;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let Gt={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:P,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:V,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:B,batchingColor:B&&E._colorsTexture!==null,instancing:K,instancingColor:K&&E.instanceColor!==null,instancingMorph:K&&E.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Yo,alphaToCoverage:!!w.alphaToCoverage,map:q,matcap:Z,envMap:X,envMapMode:X&&F.mapping,envMapCubeUVHeight:U,aoMap:H,lightMap:et,bumpMap:at,normalMap:it,displacementMap:u&&tt,emissiveMap:st,normalMapObjectSpace:it&&w.normalMapType===Hp,normalMapTangentSpace:it&&w.normalMapType===wh,metalnessMap:ht,roughnessMap:J,anisotropy:j,anisotropyMap:yt,clearcoat:rt,clearcoatMap:At,clearcoatNormalMap:It,clearcoatRoughnessMap:Rt,dispersion:ft,iridescence:dt,iridescenceMap:Dt,iridescenceThicknessMap:Mt,sheen:ut,sheenColorMap:bt,sheenRoughnessMap:Et,specularMap:Nt,specularColorMap:zt,specularIntensityMap:Wt,transmission:_t,transmissionMap:ot,thicknessMap:vt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Co&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:pt,alphaHash:xt,combine:w.combine,mapUv:q&&g(w.map.channel),aoMapUv:H&&g(w.aoMap.channel),lightMapUv:et&&g(w.lightMap.channel),bumpMapUv:at&&g(w.bumpMap.channel),normalMapUv:it&&g(w.normalMap.channel),displacementMapUv:tt&&g(w.displacementMap.channel),emissiveMapUv:st&&g(w.emissiveMap.channel),metalnessMapUv:ht&&g(w.metalnessMap.channel),roughnessMapUv:J&&g(w.roughnessMap.channel),anisotropyMapUv:yt&&g(w.anisotropyMap.channel),clearcoatMapUv:At&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:It&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&g(w.sheenRoughnessMap.channel),specularMapUv:Nt&&g(w.specularMap.channel),specularColorMapUv:zt&&g(w.specularColorMap.channel),specularIntensityMapUv:Wt&&g(w.specularIntensityMap.channel),transmissionMapUv:ot&&g(w.transmissionMap.channel),thicknessMapUv:vt&&g(w.thicknessMap.channel),alphaMapUv:ct&&g(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(it||j),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(q||ct),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:$,skinning:E.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:N,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:q&&w.map.isVideoTexture===!0&&Ee.getTransfer(w.map.colorSpace)===He,decodeVideoTextureEmissive:st&&w.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(w.emissiveMap.colorSpace)===He,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)A.push(I),A.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(T(A,w),y(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function T(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function y(w,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let A=p[w.type],I;if(A){let z=_i[A];I=p3.clone(z.uniforms)}else I=w.uniforms;return I}function M(w,A){let I;for(let z=0,E=h.length;z<E;z++){let R=h[z];if(R.cacheKey===A){I=R,++I.usedTimes;break}}return I===void 0&&(I=new Mg(i,A,w,r),h.push(I)),I}function x(w){if(--w.usedTimes===0){let A=h.indexOf(w);h[A]=h[h.length-1],h.pop(),w.destroy()}}function _(w){l.remove(w)}function S(){l.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:x,releaseShaderCache:_,programs:h,dispose:S}}function Tg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,p,g,b){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:b},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=b),t++,m}function o(f,u,d,p,g,b){let m=a(f,u,d,p,g,b);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,g,b){let m=a(f,u,d,p,g,b);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||Eg),n.length>1&&n.sort(u||Eu),s.length>1&&s.sort(u||Eu)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ag(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new Tt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return i[t.id]=e,e}}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pg=0;function Ig(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lg(i){let t=new Cg,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new lt);let s=new lt,r=new Me,a=new Me;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,b=0,m=0,T=0,y=0,v=0,M=0,x=0,_=0;c.sort(Ig);for(let w=0,A=c.length;w<A;w++){let I=c[w],z=I.color,E=I.intensity,R=I.distance,L=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*E,f+=z.g*E,u+=z.b*E;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],E);_++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,U=e.get(I);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=I.shadow.matrix,T++}n.directional[d]=D,d++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(z).multiplyScalar(E),D.distance=R,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[g]=D;let F=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,F.updateMatrices(I),I.castShadow&&x++),n.spotLightMatrix[g]=F.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[g]=U,n.spotShadowMap[g]=L,v++}g++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(z).multiplyScalar(E),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=D,b++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let F=I.shadow,U=e.get(I);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=I.shadow.matrix,y++}n.point[p]=D,p++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(E),D.groundColor.copy(I.groundColor).multiplyScalar(E),n.hemi[m]=D,m++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==g||S.rectAreaLength!==b||S.hemiLength!==m||S.numDirectionalShadows!==T||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==M||S.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=b,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-x,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=_,S.directionalLength=d,S.pointLength=p,S.spotLength=g,S.rectAreaLength=b,S.hemiLength=m,S.numDirectionalShadows=T,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=M,S.numLightProbes=_,n.version=Pg++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,b=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let y=c[m];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(b),f++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(b),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(b),d++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(b),a.identity(),r.copy(y.matrixWorld),r.premultiply(b),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(b),u++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(b),g++}}}return{setup:o,setupView:l,state:n}}function Cu(i){let t=new Lg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cu(i),t.set(s,[o])):r>=a.length?(o=new Cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jf=class extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yf=class extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Ng(i,t,e){let n=new Va,s=new ie,r=new ie,a=new Ue,o=new jf({depthPacking:Vp}),l=new Yf,c={},h=e.maxTextureSize,f={[ur]:Jn,[Jn]:ur,[on]:on},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Ug,fragmentShader:kg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pe;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(p,u),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ml;let m=this.type;this.render=function(x,_,S){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||x.length===0)return;let w=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fr),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let E=m!==Os&&this.type===Os,R=m===Os&&this.type!==Os;for(let L=0,D=x.length;L<D;L++){let F=x[L],U=F.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();if(s.multiply(k),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null||E===!0||R===!0){let O=this.type!==Os?{minFilter:ki,magFilter:ki}:{};U.map!==null&&U.map.dispose(),U.map=new Ni(s.x,s.y,O),U.map.texture.name=F.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let C=U.getViewportCount();for(let O=0;O<C;O++){let N=U.getViewport(O);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),z.viewport(a),U.updateMatrices(F,O),n=U.getFrustum(),v(_,S,U.camera,F,this.type)}U.isPointLightShadow!==!0&&this.type===Os&&T(U,S),U.needsUpdate=!1}m=this.type,b.needsUpdate=!1,i.setRenderTarget(w,A,I)};function T(x,_){let S=t.update(g);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Ni(s.x,s.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,g,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(_,null,S,d,g,null)}function y(x,_,S,w){let A=null,I=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let z=A.uuid,E=_.uuid,R=c[z];R===void 0&&(R={},c[z]=R);let L=R[E];L===void 0&&(L=A.clone(),R[E]=L,_.addEventListener("dispose",M)),A=L}if(A.visible=_.visible,A.wireframe=_.wireframe,w===Os?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=S}return A}function v(x,_,S,w,A){if(x.visible===!1)return;if(x.layers.test(_.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&A===Os)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);let E=t.update(x),R=x.material;if(Array.isArray(R)){let L=E.groups;for(let D=0,F=L.length;D<F;D++){let U=L[D],k=R[U.materialIndex];if(k&&k.visible){let C=y(x,k,w,A);x.onBeforeShadow(i,x,_,S,E,C,U),i.renderBufferDirect(S,null,E,C,x,U),x.onAfterShadow(i,x,_,S,E,C,U)}}}else if(R.visible){let L=y(x,R,w,A);x.onBeforeShadow(i,x,_,S,E,L,null),i.renderBufferDirect(S,null,E,L,x,null),x.onAfterShadow(i,x,_,S,E,L,null)}}let z=x.children;for(let E=0,R=z.length;E<R;E++)v(z[E],_,S,w,A)}function M(x){x.target.removeEventListener("dispose",M);for(let S in c){let w=c[S],A=x.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}var zg={[$1]:Q1,[K1]:nf,[tf]:sf,[Lo]:ef,[Q1]:$1,[nf]:K1,[sf]:tf,[ef]:Lo};function Fg(i,t){function e(){let ot=!1,vt=new Ue,Q=null,ct=new Ue(0,0,0,0);return{setMask:function(pt){Q!==pt&&!ot&&(i.colorMask(pt,pt,pt,pt),Q=pt)},setLocked:function(pt){ot=pt},setClear:function(pt,xt,Ct,Ut,Gt){Gt===!0&&(pt*=Ut,xt*=Ut,Ct*=Ut),vt.set(pt,xt,Ct,Ut),ct.equals(vt)===!1&&(i.clearColor(pt,xt,Ct,Ut),ct.copy(vt))},reset:function(){ot=!1,Q=null,ct.set(-1,0,0,0)}}}function n(){let ot=!1,vt=!1,Q=null,ct=null,pt=null;return{setReversed:function(xt){if(vt!==xt){let Ct=t.get("EXT_clip_control");vt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);let Ut=pt;pt=null,this.setClear(Ut)}vt=xt},getReversed:function(){return vt},setTest:function(xt){xt?Y(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!ot&&(i.depthMask(xt),Q=xt)},setFunc:function(xt){if(vt&&(xt=zg[xt]),ct!==xt){switch(xt){case $1:i.depthFunc(i.NEVER);break;case Q1:i.depthFunc(i.ALWAYS);break;case K1:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case tf:i.depthFunc(i.EQUAL);break;case ef:i.depthFunc(i.GEQUAL);break;case nf:i.depthFunc(i.GREATER);break;case sf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=xt}},setLocked:function(xt){ot=xt},setClear:function(xt){pt!==xt&&(vt&&(xt=1-xt),i.clearDepth(xt),pt=xt)},reset:function(){ot=!1,Q=null,ct=null,pt=null,vt=!1}}}function s(){let ot=!1,vt=null,Q=null,ct=null,pt=null,xt=null,Ct=null,Ut=null,Gt=null;return{setTest:function(Lt){ot||(Lt?Y(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Lt){vt!==Lt&&!ot&&(i.stencilMask(Lt),vt=Lt)},setFunc:function(Lt,qt,Xt){(Q!==Lt||ct!==qt||pt!==Xt)&&(i.stencilFunc(Lt,qt,Xt),Q=Lt,ct=qt,pt=Xt)},setOp:function(Lt,qt,Xt){(xt!==Lt||Ct!==qt||Ut!==Xt)&&(i.stencilOp(Lt,qt,Xt),xt=Lt,Ct=qt,Ut=Xt)},setLocked:function(Lt){ot=Lt},setClear:function(Lt){Gt!==Lt&&(i.clearStencil(Lt),Gt=Lt)},reset:function(){ot=!1,vt=null,Q=null,ct=null,pt=null,xt=null,Ct=null,Ut=null,Gt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,g=!1,b=null,m=null,T=null,y=null,v=null,M=null,x=null,_=new Tt(0,0,0),S=0,w=!1,A=null,I=null,z=null,E=null,R=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=F>=2);let k=null,C={},O=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),W=new Ue().fromArray(O),P=new Ue().fromArray(N);function G(ot,vt,Q,ct){let pt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(ot,xt),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<Q;Ct++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(vt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return xt}let V={};V[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Lo),at(!1),it(P0),Y(i.CULL_FACE),H(fr);function Y(ot){h[ot]!==!0&&(i.enable(ot),h[ot]=!0)}function $(ot){h[ot]!==!1&&(i.disable(ot),h[ot]=!1)}function K(ot,vt){return f[ot]!==vt?(i.bindFramebuffer(ot,vt),f[ot]=vt,ot===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),ot===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function B(ot,vt){let Q=d,ct=!1;if(ot){Q=u.get(vt),Q===void 0&&(Q=[],u.set(vt,Q));let pt=ot.textures;if(Q.length!==pt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ct=pt.length;xt<Ct;xt++)Q[xt]=i.COLOR_ATTACHMENT0+xt;Q.length=pt.length,ct=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(Q)}function q(ot){return p!==ot?(i.useProgram(ot),p=ot,!0):!1}let Z={[Gr]:i.FUNC_ADD,[up]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Z[pp]=i.MIN,Z[mp]=i.MAX;let X={[gp]:i.ZERO,[xp]:i.ONE,[vp]:i.SRC_COLOR,[Z1]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[J1]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function H(ot,vt,Q,ct,pt,xt,Ct,Ut,Gt,Lt){if(ot===fr){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(Y(i.BLEND),g=!0),ot!==hp){if(ot!==b||Lt!==w){if((m!==Gr||v!==Gr)&&(i.blendEquation(i.FUNC_ADD),m=Gr,v=Gr),Lt)switch(ot){case Co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case I0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case L0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case I0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case L0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}T=null,y=null,M=null,x=null,_.set(0,0,0),S=0,b=ot,w=Lt}return}pt=pt||vt,xt=xt||Q,Ct=Ct||ct,(vt!==m||pt!==v)&&(i.blendEquationSeparate(Z[vt],Z[pt]),m=vt,v=pt),(Q!==T||ct!==y||xt!==M||Ct!==x)&&(i.blendFuncSeparate(X[Q],X[ct],X[xt],X[Ct]),T=Q,y=ct,M=xt,x=Ct),(Ut.equals(_)===!1||Gt!==S)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Gt),_.copy(Ut),S=Gt),b=ot,w=!1}function et(ot,vt){ot.side===on?$(i.CULL_FACE):Y(i.CULL_FACE);let Q=ot.side===Jn;vt&&(Q=!Q),at(Q),ot.blending===Co&&ot.transparent===!1?H(fr):H(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),a.setFunc(ot.depthFunc),a.setTest(ot.depthTest),a.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let ct=ot.stencilWrite;o.setTest(ct),ct&&(o.setMask(ot.stencilWriteMask),o.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),o.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),st(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(ot){A!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),A=ot)}function it(ot){ot!==lp?(Y(i.CULL_FACE),ot!==I&&(ot===P0?i.cullFace(i.BACK):ot===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),I=ot}function tt(ot){ot!==z&&(D&&i.lineWidth(ot),z=ot)}function st(ot,vt,Q){ot?(Y(i.POLYGON_OFFSET_FILL),(E!==vt||R!==Q)&&(i.polygonOffset(vt,Q),E=vt,R=Q)):$(i.POLYGON_OFFSET_FILL)}function ht(ot){ot?Y(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function J(ot){ot===void 0&&(ot=i.TEXTURE0+L-1),k!==ot&&(i.activeTexture(ot),k=ot)}function j(ot,vt,Q){Q===void 0&&(k===null?Q=i.TEXTURE0+L-1:Q=k);let ct=C[Q];ct===void 0&&(ct={type:void 0,texture:void 0},C[Q]=ct),(ct.type!==ot||ct.texture!==vt)&&(k!==Q&&(i.activeTexture(Q),k=Q),i.bindTexture(ot,vt||V[ot]),ct.type=ot,ct.texture=vt)}function rt(){let ot=C[k];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function It(){try{i.texStorage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Rt(){try{i.texStorage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Mt(){try{i.texImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function bt(ot){W.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),W.copy(ot))}function Et(ot){P.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),P.copy(ot))}function Nt(ot,vt){let Q=c.get(vt);Q===void 0&&(Q=new WeakMap,c.set(vt,Q));let ct=Q.get(ot);ct===void 0&&(ct=i.getUniformBlockIndex(vt,ot.name),Q.set(ot,ct))}function zt(ot,vt){let ct=c.get(vt).get(ot);l.get(vt)!==ct&&(i.uniformBlockBinding(vt,ct,ot.__bindingPointIndex),l.set(vt,ct))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,C={},f={},u=new WeakMap,d=[],p=null,g=!1,b=null,m=null,T=null,y=null,v=null,M=null,x=null,_=new Tt(0,0,0),S=0,w=!1,A=null,I=null,z=null,E=null,R=null,W.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:$,bindFramebuffer:K,drawBuffers:B,useProgram:q,setBlending:H,setMaterial:et,setFlipSided:at,setCullFace:it,setLineWidth:tt,setPolygonOffset:st,setScissorTest:ht,activeTexture:J,bindTexture:j,unbindTexture:rt,compressedTexImage2D:ft,compressedTexImage3D:dt,texImage2D:Dt,texImage3D:Mt,updateUBOMapping:Nt,uniformBlockBinding:zt,texStorage2D:It,texStorage3D:Rt,texSubImage2D:ut,texSubImage3D:_t,compressedTexSubImage2D:yt,compressedTexSubImage3D:At,scissor:bt,viewport:Et,reset:Wt}}function Ru(i,t,e,n){let s=Og(n);switch(e){case Qu:return i*t;case td:return i*t;case ed:return i*t*2;case yh:return i*t/s.components*s.byteLength;case bh:return i*t/s.components*s.byteLength;case nd:return i*t*2/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Ku:return i*t*3/s.components*s.byteLength;case Wi:return i*t*4/s.components*s.byteLength;case Mh:return i*t*4/s.components*s.byteLength;case jc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lf:case hf:return Math.max(i,16)*Math.max(t,8)/4;case cf:case ff:return Math.max(i,8)*Math.max(t,8)/2;case uf:case df:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _f:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ef:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Af:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case Rf:case Pf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case id:case If:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lf:case Df:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(i){switch(i){case Gs:case Zu:return{byteLength:1,components:1};case Ba:case Ju:case Xa:return{byteLength:2,components:1};case xh:case vh:return{byteLength:2,components:4};case as:case gh:case os:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(J,j){return d?new OffscreenCanvas(J,j):el("canvas")}function g(J,j,rt){let ft=1,dt=ht(J);if((dt.width>rt||dt.height>rt)&&(ft=rt/Math.max(dt.width,dt.height)),ft<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let ut=Math.floor(ft*dt.width),_t=Math.floor(ft*dt.height);f===void 0&&(f=p(ut,_t));let yt=j?p(ut,_t):f;return yt.width=ut,yt.height=_t,yt.getContext("2d").drawImage(J,0,0,ut,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ut+"x"+_t+")."),yt}else return"data"in J&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),J;return J}function b(J){return J.generateMipmaps}function m(J){i.generateMipmap(J)}function T(J){return J.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?i.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(J,j,rt,ft,dt=!1){if(J!==null){if(i[J]!==void 0)return i[J];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let ut=j;if(j===i.RED&&(rt===i.FLOAT&&(ut=i.R32F),rt===i.HALF_FLOAT&&(ut=i.R16F),rt===i.UNSIGNED_BYTE&&(ut=i.R8)),j===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.R8UI),rt===i.UNSIGNED_SHORT&&(ut=i.R16UI),rt===i.UNSIGNED_INT&&(ut=i.R32UI),rt===i.BYTE&&(ut=i.R8I),rt===i.SHORT&&(ut=i.R16I),rt===i.INT&&(ut=i.R32I)),j===i.RG&&(rt===i.FLOAT&&(ut=i.RG32F),rt===i.HALF_FLOAT&&(ut=i.RG16F),rt===i.UNSIGNED_BYTE&&(ut=i.RG8)),j===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),rt===i.UNSIGNED_INT&&(ut=i.RG32UI),rt===i.BYTE&&(ut=i.RG8I),rt===i.SHORT&&(ut=i.RG16I),rt===i.INT&&(ut=i.RG32I)),j===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),rt===i.UNSIGNED_INT&&(ut=i.RGB32UI),rt===i.BYTE&&(ut=i.RGB8I),rt===i.SHORT&&(ut=i.RGB16I),rt===i.INT&&(ut=i.RGB32I)),j===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),rt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),rt===i.BYTE&&(ut=i.RGBA8I),rt===i.SHORT&&(ut=i.RGBA16I),rt===i.INT&&(ut=i.RGBA32I)),j===i.RGB&&rt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),j===i.RGBA){let _t=dt?xl:Ee.getTransfer(ft);rt===i.FLOAT&&(ut=i.RGBA32F),rt===i.HALF_FLOAT&&(ut=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(ut=_t===He?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(J,j){let rt;return J?j===null||j===as||j===ko?rt=i.DEPTH24_STENCIL8:j===os?rt=i.DEPTH32F_STENCIL8:j===Ba&&(rt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):j===null||j===as||j===ko?rt=i.DEPTH_COMPONENT24:j===os?rt=i.DEPTH_COMPONENT32F:j===Ba&&(rt=i.DEPTH_COMPONENT16),rt}function M(J,j){return b(J)===!0||J.isFramebufferTexture&&J.minFilter!==ki&&J.minFilter!==Mi?Math.log2(Math.max(j.width,j.height))+1:J.mipmaps!==void 0&&J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?j.mipmaps.length:1}function x(J){let j=J.target;j.removeEventListener("dispose",x),S(j),j.isVideoTexture&&h.delete(j)}function _(J){let j=J.target;j.removeEventListener("dispose",_),A(j)}function S(J){let j=n.get(J);if(j.__webglInit===void 0)return;let rt=J.source,ft=u.get(rt);if(ft){let dt=ft[j.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(J),Object.keys(ft).length===0&&u.delete(rt)}n.remove(J)}function w(J){let j=n.get(J);i.deleteTexture(j.__webglTexture);let rt=J.source,ft=u.get(rt);delete ft[j.__cacheKey],a.memory.textures--}function A(J){let j=n.get(J);if(J.depthTexture&&(J.depthTexture.dispose(),n.remove(J.depthTexture)),J.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(j.__webglFramebuffer[ft]))for(let dt=0;dt<j.__webglFramebuffer[ft].length;dt++)i.deleteFramebuffer(j.__webglFramebuffer[ft][dt]);else i.deleteFramebuffer(j.__webglFramebuffer[ft]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[ft])}else{if(Array.isArray(j.__webglFramebuffer))for(let ft=0;ft<j.__webglFramebuffer.length;ft++)i.deleteFramebuffer(j.__webglFramebuffer[ft]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let ft=0;ft<j.__webglColorRenderbuffer.length;ft++)j.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[ft]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let rt=J.textures;for(let ft=0,dt=rt.length;ft<dt;ft++){let ut=n.get(rt[ft]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(rt[ft])}n.remove(J)}let I=0;function z(){I=0}function E(){let J=I;return J>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+J+" texture units while this GPU supports only "+s.maxTextures),I+=1,J}function R(J){let j=[];return j.push(J.wrapS),j.push(J.wrapT),j.push(J.wrapR||0),j.push(J.magFilter),j.push(J.minFilter),j.push(J.anisotropy),j.push(J.internalFormat),j.push(J.format),j.push(J.type),j.push(J.generateMipmaps),j.push(J.premultiplyAlpha),j.push(J.flipY),j.push(J.unpackAlignment),j.push(J.colorSpace),j.join()}function L(J,j){let rt=n.get(J);if(J.isVideoTexture&&tt(J),J.isRenderTargetTexture===!1&&J.version>0&&rt.__version!==J.version){let ft=J.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(rt,J,j);return}}e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+j)}function D(J,j){let rt=n.get(J);if(J.version>0&&rt.__version!==J.version){P(rt,J,j);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+j)}function F(J,j){let rt=n.get(J);if(J.version>0&&rt.__version!==J.version){P(rt,J,j);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+j)}function U(J,j){let rt=n.get(J);if(J.version>0&&rt.__version!==J.version){G(rt,J,j);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+j)}let k={[Xi]:i.REPEAT,[qr]:i.CLAMP_TO_EDGE,[af]:i.MIRRORED_REPEAT},C={[ki]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[p1]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},O={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[Wp]:i.LESS,[sd]:i.LEQUAL,[Xp]:i.EQUAL,[Yp]:i.GEQUAL,[qp]:i.GREATER,[jp]:i.NOTEQUAL};function N(J,j){if(j.type===os&&t.has("OES_texture_float_linear")===!1&&(j.magFilter===Mi||j.magFilter===p1||j.magFilter===vc||j.magFilter===Ui||j.minFilter===Mi||j.minFilter===p1||j.minFilter===vc||j.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(J,i.TEXTURE_WRAP_S,k[j.wrapS]),i.texParameteri(J,i.TEXTURE_WRAP_T,k[j.wrapT]),(J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY)&&i.texParameteri(J,i.TEXTURE_WRAP_R,k[j.wrapR]),i.texParameteri(J,i.TEXTURE_MAG_FILTER,C[j.magFilter]),i.texParameteri(J,i.TEXTURE_MIN_FILTER,C[j.minFilter]),j.compareFunction&&(i.texParameteri(J,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(J,i.TEXTURE_COMPARE_FUNC,O[j.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===ki||j.minFilter!==vc&&j.minFilter!==Ui||j.type===os&&t.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||n.get(j).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(J,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,s.getMaxAnisotropy())),n.get(j).__currentAnisotropy=j.anisotropy}}}function W(J,j){let rt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,j.addEventListener("dispose",x));let ft=j.source,dt=u.get(ft);dt===void 0&&(dt={},u.set(ft,dt));let ut=R(j);if(ut!==J.__cacheKey){dt[ut]===void 0&&(dt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),dt[ut].usedTimes++;let _t=dt[J.__cacheKey];_t!==void 0&&(dt[J.__cacheKey].usedTimes--,_t.usedTimes===0&&w(j)),J.__cacheKey=ut,J.__webglTexture=dt[ut].texture}return rt}function P(J,j,rt){let ft=i.TEXTURE_2D;(j.isDataArrayTexture||j.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),j.isData3DTexture&&(ft=i.TEXTURE_3D);let dt=W(J,j),ut=j.source;e.bindTexture(ft,J.__webglTexture,i.TEXTURE0+rt);let _t=n.get(ut);if(ut.version!==_t.__version||dt===!0){e.activeTexture(i.TEXTURE0+rt);let yt=Ee.getPrimaries(Ee.workingColorSpace),At=j.colorSpace===lr?null:Ee.getPrimaries(j.colorSpace),It=j.colorSpace===lr||yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Rt=g(j.image,!1,s.maxTextureSize);Rt=st(j,Rt);let Dt=r.convert(j.format,j.colorSpace),Mt=r.convert(j.type),bt=y(j.internalFormat,Dt,Mt,j.colorSpace,j.isVideoTexture);N(ft,j);let Et,Nt=j.mipmaps,zt=j.isVideoTexture!==!0,Wt=_t.__version===void 0||dt===!0,ot=ut.dataReady,vt=M(j,Rt);if(j.isDepthTexture)bt=v(j.format===No,j.type),Wt&&(zt?e.texStorage2D(i.TEXTURE_2D,1,bt,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,bt,Rt.width,Rt.height,0,Dt,Mt,null));else if(j.isDataTexture)if(Nt.length>0){zt&&Wt&&e.texStorage2D(i.TEXTURE_2D,vt,bt,Nt[0].width,Nt[0].height);for(let Q=0,ct=Nt.length;Q<ct;Q++)Et=Nt[Q],zt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Et.width,Et.height,Dt,Mt,Et.data):e.texImage2D(i.TEXTURE_2D,Q,bt,Et.width,Et.height,0,Dt,Mt,Et.data);j.generateMipmaps=!1}else zt?(Wt&&e.texStorage2D(i.TEXTURE_2D,vt,bt,Rt.width,Rt.height),ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Dt,Mt,Rt.data)):e.texImage2D(i.TEXTURE_2D,0,bt,Rt.width,Rt.height,0,Dt,Mt,Rt.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){zt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,bt,Nt[0].width,Nt[0].height,Rt.depth);for(let Q=0,ct=Nt.length;Q<ct;Q++)if(Et=Nt[Q],j.format!==Wi)if(Dt!==null)if(zt){if(ot)if(j.layerUpdates.size>0){let pt=Ru(Et.width,Et.height,j.format,j.type);for(let xt of j.layerUpdates){let Ct=Et.data.subarray(xt*pt/Et.data.BYTES_PER_ELEMENT,(xt+1)*pt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,xt,Et.width,Et.height,1,Dt,Ct)}j.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,Rt.depth,Dt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,bt,Et.width,Et.height,Rt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Et.width,Et.height,Rt.depth,Dt,Mt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,bt,Et.width,Et.height,Rt.depth,0,Dt,Mt,Et.data)}else{zt&&Wt&&e.texStorage2D(i.TEXTURE_2D,vt,bt,Nt[0].width,Nt[0].height);for(let Q=0,ct=Nt.length;Q<ct;Q++)Et=Nt[Q],j.format!==Wi?Dt!==null?zt?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Et.width,Et.height,Dt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Et.width,Et.height,Dt,Mt,Et.data):e.texImage2D(i.TEXTURE_2D,Q,bt,Et.width,Et.height,0,Dt,Mt,Et.data)}else if(j.isDataArrayTexture)if(zt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,bt,Rt.width,Rt.height,Rt.depth),ot)if(j.layerUpdates.size>0){let Q=Ru(Rt.width,Rt.height,j.format,j.type);for(let ct of j.layerUpdates){let pt=Rt.data.subarray(ct*Q/Rt.data.BYTES_PER_ELEMENT,(ct+1)*Q/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,Rt.width,Rt.height,1,Dt,Mt,pt)}j.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Dt,Mt,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,Rt.width,Rt.height,Rt.depth,0,Dt,Mt,Rt.data);else if(j.isData3DTexture)zt?(Wt&&e.texStorage3D(i.TEXTURE_3D,vt,bt,Rt.width,Rt.height,Rt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Dt,Mt,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,Rt.width,Rt.height,Rt.depth,0,Dt,Mt,Rt.data);else if(j.isFramebufferTexture){if(Wt)if(zt)e.texStorage2D(i.TEXTURE_2D,vt,bt,Rt.width,Rt.height);else{let Q=Rt.width,ct=Rt.height;for(let pt=0;pt<vt;pt++)e.texImage2D(i.TEXTURE_2D,pt,bt,Q,ct,0,Dt,Mt,null),Q>>=1,ct>>=1}}else if(Nt.length>0){if(zt&&Wt){let Q=ht(Nt[0]);e.texStorage2D(i.TEXTURE_2D,vt,bt,Q.width,Q.height)}for(let Q=0,ct=Nt.length;Q<ct;Q++)Et=Nt[Q],zt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Dt,Mt,Et):e.texImage2D(i.TEXTURE_2D,Q,bt,Dt,Mt,Et);j.generateMipmaps=!1}else if(zt){if(Wt){let Q=ht(Rt);e.texStorage2D(i.TEXTURE_2D,vt,bt,Q.width,Q.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Mt,Rt)}else e.texImage2D(i.TEXTURE_2D,0,bt,Dt,Mt,Rt);b(j)&&m(ft),_t.__version=ut.version,j.onUpdate&&j.onUpdate(j)}J.__version=j.version}function G(J,j,rt){if(j.image.length!==6)return;let ft=W(J,j),dt=j.source;e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+rt);let ut=n.get(dt);if(dt.version!==ut.__version||ft===!0){e.activeTexture(i.TEXTURE0+rt);let _t=Ee.getPrimaries(Ee.workingColorSpace),yt=j.colorSpace===lr?null:Ee.getPrimaries(j.colorSpace),At=j.colorSpace===lr||_t===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let It=j.isCompressedTexture||j.image[0].isCompressedTexture,Rt=j.image[0]&&j.image[0].isDataTexture,Dt=[];for(let ct=0;ct<6;ct++)!It&&!Rt?Dt[ct]=g(j.image[ct],!0,s.maxCubemapSize):Dt[ct]=Rt?j.image[ct].image:j.image[ct],Dt[ct]=st(j,Dt[ct]);let Mt=Dt[0],bt=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),Nt=y(j.internalFormat,bt,Et,j.colorSpace),zt=j.isVideoTexture!==!0,Wt=ut.__version===void 0||ft===!0,ot=dt.dataReady,vt=M(j,Mt);N(i.TEXTURE_CUBE_MAP,j);let Q;if(It){zt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Nt,Mt.width,Mt.height);for(let ct=0;ct<6;ct++){Q=Dt[ct].mipmaps;for(let pt=0;pt<Q.length;pt++){let xt=Q[pt];j.format!==Wi?bt!==null?zt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt,0,0,xt.width,xt.height,bt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt,Nt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt,0,0,xt.width,xt.height,bt,Et,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt,Nt,xt.width,xt.height,0,bt,Et,xt.data)}}}else{if(Q=j.mipmaps,zt&&Wt){Q.length>0&&vt++;let ct=ht(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Nt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Rt){zt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Dt[ct].width,Dt[ct].height,bt,Et,Dt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Nt,Dt[ct].width,Dt[ct].height,0,bt,Et,Dt[ct].data);for(let pt=0;pt<Q.length;pt++){let Ct=Q[pt].image[ct].image;zt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt+1,0,0,Ct.width,Ct.height,bt,Et,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt+1,Nt,Ct.width,Ct.height,0,bt,Et,Ct.data)}}else{zt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,bt,Et,Dt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Nt,bt,Et,Dt[ct]);for(let pt=0;pt<Q.length;pt++){let xt=Q[pt];zt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt+1,0,0,bt,Et,xt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt+1,Nt,bt,Et,xt.image[ct])}}}b(j)&&m(i.TEXTURE_CUBE_MAP),ut.__version=dt.version,j.onUpdate&&j.onUpdate(j)}J.__version=j.version}function V(J,j,rt,ft,dt,ut){let _t=r.convert(rt.format,rt.colorSpace),yt=r.convert(rt.type),At=y(rt.internalFormat,_t,yt,rt.colorSpace),It=n.get(j),Rt=n.get(rt);if(Rt.__renderTarget=j,!It.__hasExternalTextures){let Dt=Math.max(1,j.width>>ut),Mt=Math.max(1,j.height>>ut);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ut,At,Dt,Mt,j.depth,0,_t,yt,null):e.texImage2D(dt,ut,At,Dt,Mt,0,_t,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,J),it(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,dt,Rt.__webglTexture,0,at(j)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,dt,Rt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(J,j,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,J),j.depthBuffer){let ft=j.depthTexture,dt=ft&&ft.isDepthTexture?ft.type:null,ut=v(j.stencilBuffer,dt),_t=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=at(j);it(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ut,j.width,j.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ut,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,ut,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,J)}else{let ft=j.textures;for(let dt=0;dt<ft.length;dt++){let ut=ft[dt],_t=r.convert(ut.format,ut.colorSpace),yt=r.convert(ut.type),At=y(ut.internalFormat,_t,yt,ut.colorSpace),It=at(j);rt&&it(j)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,At,j.width,j.height):it(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,At,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,At,j.width,j.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(J,j){if(j&&j.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,J),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(j.depthTexture);ft.__renderTarget=j,(!ft.__webglTexture||j.depthTexture.image.width!==j.width||j.depthTexture.image.height!==j.height)&&(j.depthTexture.image.width=j.width,j.depthTexture.image.height=j.height,j.depthTexture.needsUpdate=!0),L(j.depthTexture,0);let dt=ft.__webglTexture,ut=at(j);if(j.depthTexture.format===Ro)it(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(j.depthTexture.format===No)it(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function K(J){let j=n.get(J),rt=J.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==J.depthTexture){let ft=J.depthTexture;if(j.__depthDisposeCallback&&j.__depthDisposeCallback(),ft){let dt=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,ft.removeEventListener("dispose",dt)};ft.addEventListener("dispose",dt),j.__depthDisposeCallback=dt}j.__boundDepthTexture=ft}if(J.depthTexture&&!j.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");$(j.__webglFramebuffer,J)}else if(rt){j.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer[ft]),j.__webglDepthbuffer[ft]===void 0)j.__webglDepthbuffer[ft]=i.createRenderbuffer(),Y(j.__webglDepthbuffer[ft],J,!1);else{let dt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=j.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=i.createRenderbuffer(),Y(j.__webglDepthbuffer,J,!1);else{let ft=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=j.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(J,j,rt){let ft=n.get(J);j!==void 0&&V(ft.__webglFramebuffer,J,J.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&K(J)}function q(J){let j=J.texture,rt=n.get(J),ft=n.get(j);J.addEventListener("dispose",_);let dt=J.textures,ut=J.isWebGLCubeRenderTarget===!0,_t=dt.length>1;if(_t||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=j.version,a.memory.textures++),ut){rt.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(j.mipmaps&&j.mipmaps.length>0){rt.__webglFramebuffer[yt]=[];for(let At=0;At<j.mipmaps.length;At++)rt.__webglFramebuffer[yt][At]=i.createFramebuffer()}else rt.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(j.mipmaps&&j.mipmaps.length>0){rt.__webglFramebuffer=[];for(let yt=0;yt<j.mipmaps.length;yt++)rt.__webglFramebuffer[yt]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(_t)for(let yt=0,At=dt.length;yt<At;yt++){let It=n.get(dt[yt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(J.samples>0&&it(J)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let yt=0;yt<dt.length;yt++){let At=dt[yt];rt.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[yt]);let It=r.convert(At.format,At.colorSpace),Rt=r.convert(At.type),Dt=y(At.internalFormat,It,Rt,At.colorSpace,J.isXRRenderTarget===!0),Mt=at(J);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Dt,J.width,J.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),J.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(rt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),N(i.TEXTURE_CUBE_MAP,j);for(let yt=0;yt<6;yt++)if(j.mipmaps&&j.mipmaps.length>0)for(let At=0;At<j.mipmaps.length;At++)V(rt.__webglFramebuffer[yt][At],J,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else V(rt.__webglFramebuffer[yt],J,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);b(j)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let yt=0,At=dt.length;yt<At;yt++){let It=dt[yt],Rt=n.get(It);e.bindTexture(i.TEXTURE_2D,Rt.__webglTexture),N(i.TEXTURE_2D,It),V(rt.__webglFramebuffer,J,It,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),b(It)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(yt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ft.__webglTexture),N(yt,j),j.mipmaps&&j.mipmaps.length>0)for(let At=0;At<j.mipmaps.length;At++)V(rt.__webglFramebuffer[At],J,j,i.COLOR_ATTACHMENT0,yt,At);else V(rt.__webglFramebuffer,J,j,i.COLOR_ATTACHMENT0,yt,0);b(j)&&m(yt),e.unbindTexture()}J.depthBuffer&&K(J)}function Z(J){let j=J.textures;for(let rt=0,ft=j.length;rt<ft;rt++){let dt=j[rt];if(b(dt)){let ut=T(J),_t=n.get(dt).__webglTexture;e.bindTexture(ut,_t),m(ut),e.unbindTexture()}}}let X=[],H=[];function et(J){if(J.samples>0){if(it(J)===!1){let j=J.textures,rt=J.width,ft=J.height,dt=i.COLOR_BUFFER_BIT,ut=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(J),yt=j.length>1;if(yt)for(let At=0;At<j.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<j.length;At++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let It=n.get(j[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,rt,ft,0,0,rt,ft,dt,i.NEAREST),l===!0&&(X.length=0,H.length=0,X.push(i.COLOR_ATTACHMENT0+At),J.depthBuffer&&J.resolveDepthBuffer===!1&&(X.push(ut),H.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let At=0;At<j.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let It=n.get(j[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.resolveDepthBuffer===!1&&l){let j=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])}}}function at(J){return Math.min(s.maxSamples,J.samples)}function it(J){let j=n.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function tt(J){let j=a.render.frame;h.get(J)!==j&&(h.set(J,j),J.update())}function st(J,j){let rt=J.colorSpace,ft=J.format,dt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||rt!==Yo&&rt!==lr&&(Ee.getTransfer(rt)===He?(ft!==Wi||dt!==Gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),j}function ht(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=z,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=B,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=V,this.useMultisampledRTT=it}function Vg(i,t){function e(n,s=lr){let r,a=Ee.getTransfer(s);if(n===Gs)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return i.BYTE;if(n===Ju)return i.SHORT;if(n===Ba)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===os)return i.FLOAT;if(n===Xa)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Wi)return i.RGBA;if(n===td)return i.LUMINANCE;if(n===ed)return i.LUMINANCE_ALPHA;if(n===Ro)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===bh)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===jc||n===Yc||n===Zc||n===Jc)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cf||n===lf||n===ff||n===hf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ff)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===df||n===pf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uf||n===df)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mf||n===gf||n===xf||n===vf||n===yf||n===bf||n===_f||n===Mf||n===wf||n===Sf||n===Tf||n===Ef||n===Af||n===Cf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ef)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Af)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Rf||n===Pf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===id||n===If||n===Lf||n===Df)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===If)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ko?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zf=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let b=e.getJointPose(g,n),m=this._getHandJoint(c,g);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Gg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends dr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=new Jf,b=e.getContextAttributes(),m=null,T=null,y=[],v=[],M=new ie,x=null,_=new Zn;_.viewport=new Ue;let S=new Zn;S.viewport=new Ue;let w=[_,S],A=new Zf,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let G=y[P];return G===void 0&&(G=new Oa,y[P]=G),G.getTargetRaySpace()},this.getControllerGrip=function(P){let G=y[P];return G===void 0&&(G=new Oa,y[P]=G),G.getGripSpace()},this.getHand=function(P){let G=y[P];return G===void 0&&(G=new Oa,y[P]=G),G.getHandSpace()};function E(P){let G=v.indexOf(P.inputSource);if(G===-1)return;let V=y[G];V!==void 0&&(V.update(P.inputSource,P.frame,c||a),V.dispatchEvent({type:P.type,data:P.inputSource}))}function R(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",L);for(let P=0;P<y.length;P++){let G=v[P];G!==null&&(v[P]=null,y[P].disconnect(G))}I=null,z=null,g.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,T=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",R),s.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let G={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Ni(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:Gs,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}else{let G=null,V=null,Y=null;b.depth&&(Y=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=b.stencil?No:Ro,V=b.stencil?ko:as);let $={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Ni(u.textureWidth,u.textureHeight,{format:Wi,type:Gs,depthTexture:new gr(u.textureWidth,u.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(P){for(let G=0;G<P.removed.length;G++){let V=P.removed[G],Y=v.indexOf(V);Y>=0&&(v[Y]=null,y[Y].disconnect(V))}for(let G=0;G<P.added.length;G++){let V=P.added[G],Y=v.indexOf(V);if(Y===-1){for(let K=0;K<y.length;K++)if(K>=v.length){v.push(V),Y=K;break}else if(v[K]===null){v[K]=V,Y=K;break}if(Y===-1)break}let $=y[Y];$&&$.connect(V)}}let D=new lt,F=new lt;function U(P,G,V){D.setFromMatrixPosition(G.matrixWorld),F.setFromMatrixPosition(V.matrixWorld);let Y=D.distanceTo(F),$=G.projectionMatrix.elements,K=V.projectionMatrix.elements,B=$[14]/($[10]-1),q=$[14]/($[10]+1),Z=($[9]+1)/$[5],X=($[9]-1)/$[5],H=($[8]-1)/$[0],et=(K[8]+1)/K[0],at=B*H,it=B*et,tt=Y/(-H+et),st=tt*-H;if(G.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(st),P.translateZ(tt),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),$[10]===-1)P.projectionMatrix.copy(G.projectionMatrix),P.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let ht=B+tt,J=q+tt,j=at-st,rt=it+(Y-st),ft=Z*q/J*ht,dt=X*q/J*ht;P.projectionMatrix.makePerspective(j,rt,ft,dt,ht,J),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function k(P,G){G===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(G.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let G=P.near,V=P.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(V=g.depthFar)),A.near=S.near=_.near=G,A.far=S.far=_.far=V,(I!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,z=A.far),_.layers.mask=P.layers.mask|2,S.layers.mask=P.layers.mask|4,A.layers.mask=_.layers.mask|S.layers.mask;let Y=P.parent,$=A.cameras;k(A,Y);for(let K=0;K<$.length;K++)k($[K],Y);$.length===2?U(A,_,S):A.projectionMatrix.copy(_.projectionMatrix),C(P,A,Y)};function C(P,G,V){V===null?P.matrix.copy(G.matrixWorld):(P.matrix.copy(V.matrixWorld),P.matrix.invert(),P.matrix.multiply(G.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(G.projectionMatrix),P.projectionMatrixInverse.copy(G.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=kf*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(P){l=P,u!==null&&(u.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)};let O=null;function N(P,G){if(h=G.getViewerPose(c||a),p=G,h!==null){let V=h.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Y=!1;V.length!==A.cameras.length&&(A.cameras.length=0,Y=!0);for(let K=0;K<V.length;K++){let B=V[K],q=null;if(d!==null)q=d.getViewport(B);else{let X=f.getViewSubImage(u,B);q=X.viewport,K===0&&(t.setRenderTargetTextures(T,X.colorTexture,u.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(T))}let Z=w[K];Z===void 0&&(Z=new Zn,Z.layers.enable(K),Z.viewport=new Ue,w[K]=Z),Z.matrix.fromArray(B.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(B.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(q.x,q.y,q.width,q.height),K===0&&(A.matrix.copy(Z.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Y===!0&&A.cameras.push(Z)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")){let K=f.getDepthInformation(V[0]);K&&K.isValid&&K.texture&&g.init(t,K,s.renderState)}}for(let V=0;V<y.length;V++){let Y=v[V],$=y[V];Y!==null&&$!==void 0&&$.update(Y,G,c||a)}O&&O(P,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),p=null}let W=new cd;W.setAnimationLoop(N),this.setAnimationLoop=function(P){O=P},this.dispose=function(){}}},Vr=new dn,Xg=new Me;function qg(i,t){function e(b,m){b.matrixAutoUpdate===!0&&b.updateMatrix(),m.value.copy(b.matrix)}function n(b,m){m.color.getRGB(b.fogColor.value,ad(i)),m.isFog?(b.fogNear.value=m.near,b.fogFar.value=m.far):m.isFogExp2&&(b.fogDensity.value=m.density)}function s(b,m,T,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(b,m):m.isMeshToonMaterial?(r(b,m),f(b,m)):m.isMeshPhongMaterial?(r(b,m),h(b,m)):m.isMeshStandardMaterial?(r(b,m),u(b,m),m.isMeshPhysicalMaterial&&d(b,m,v)):m.isMeshMatcapMaterial?(r(b,m),p(b,m)):m.isMeshDepthMaterial?r(b,m):m.isMeshDistanceMaterial?(r(b,m),g(b,m)):m.isMeshNormalMaterial?r(b,m):m.isLineBasicMaterial?(a(b,m),m.isLineDashedMaterial&&o(b,m)):m.isPointsMaterial?l(b,m,T,y):m.isSpriteMaterial?c(b,m):m.isShadowMaterial?(b.color.value.copy(m.color),b.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(b,m){b.opacity.value=m.opacity,m.color&&b.diffuse.value.copy(m.color),m.emissive&&b.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(b.map.value=m.map,e(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.bumpMap&&(b.bumpMap.value=m.bumpMap,e(m.bumpMap,b.bumpMapTransform),b.bumpScale.value=m.bumpScale,m.side===Jn&&(b.bumpScale.value*=-1)),m.normalMap&&(b.normalMap.value=m.normalMap,e(m.normalMap,b.normalMapTransform),b.normalScale.value.copy(m.normalScale),m.side===Jn&&b.normalScale.value.negate()),m.displacementMap&&(b.displacementMap.value=m.displacementMap,e(m.displacementMap,b.displacementMapTransform),b.displacementScale.value=m.displacementScale,b.displacementBias.value=m.displacementBias),m.emissiveMap&&(b.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,b.emissiveMapTransform)),m.specularMap&&(b.specularMap.value=m.specularMap,e(m.specularMap,b.specularMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest);let T=t.get(m),y=T.envMap,v=T.envMapRotation;y&&(b.envMap.value=y,Vr.copy(v),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),b.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Vr)),b.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=m.reflectivity,b.ior.value=m.ior,b.refractionRatio.value=m.refractionRatio),m.lightMap&&(b.lightMap.value=m.lightMap,b.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,b.lightMapTransform)),m.aoMap&&(b.aoMap.value=m.aoMap,b.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,b.aoMapTransform))}function a(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,m.map&&(b.map.value=m.map,e(m.map,b.mapTransform))}function o(b,m){b.dashSize.value=m.dashSize,b.totalSize.value=m.dashSize+m.gapSize,b.scale.value=m.scale}function l(b,m,T,y){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.size.value=m.size*T,b.scale.value=y*.5,m.map&&(b.map.value=m.map,e(m.map,b.uvTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function c(b,m){b.diffuse.value.copy(m.color),b.opacity.value=m.opacity,b.rotation.value=m.rotation,m.map&&(b.map.value=m.map,e(m.map,b.mapTransform)),m.alphaMap&&(b.alphaMap.value=m.alphaMap,e(m.alphaMap,b.alphaMapTransform)),m.alphaTest>0&&(b.alphaTest.value=m.alphaTest)}function h(b,m){b.specular.value.copy(m.specular),b.shininess.value=Math.max(m.shininess,1e-4)}function f(b,m){m.gradientMap&&(b.gradientMap.value=m.gradientMap)}function u(b,m){b.metalness.value=m.metalness,m.metalnessMap&&(b.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,b.metalnessMapTransform)),b.roughness.value=m.roughness,m.roughnessMap&&(b.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,b.roughnessMapTransform)),m.envMap&&(b.envMapIntensity.value=m.envMapIntensity)}function d(b,m,T){b.ior.value=m.ior,m.sheen>0&&(b.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),b.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(b.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,b.sheenColorMapTransform)),m.sheenRoughnessMap&&(b.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,b.sheenRoughnessMapTransform))),m.clearcoat>0&&(b.clearcoat.value=m.clearcoat,b.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(b.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,b.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(b.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&b.clearcoatNormalScale.value.negate())),m.dispersion>0&&(b.dispersion.value=m.dispersion),m.iridescence>0&&(b.iridescence.value=m.iridescence,b.iridescenceIOR.value=m.iridescenceIOR,b.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(b.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,b.iridescenceMapTransform)),m.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),m.transmission>0&&(b.transmission.value=m.transmission,b.transmissionSamplerMap.value=T.texture,b.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(b.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,b.transmissionMapTransform)),b.thickness.value=m.thickness,m.thicknessMap&&(b.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=m.attenuationDistance,b.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(b.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(b.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=m.specularIntensity,b.specularColor.value.copy(m.specularColor),m.specularColorMap&&(b.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,b.specularColorMapTransform)),m.specularIntensityMap&&(b.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,b.specularIntensityMapTransform))}function p(b,m){m.matcap&&(b.matcap.value=m.matcap)}function g(b,m){let T=t.get(m).light;b.referencePosition.value.setFromMatrixPosition(T.matrixWorld),b.nearDistance.value=T.shadow.camera.near,b.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let v=y.program;n.uniformBlockBinding(T,v)}function c(T,y){let v=s[T.id];v===void 0&&(p(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",b));let M=y.program;n.updateUBOMapping(T,M);let x=t.render.frame;r[T.id]!==x&&(u(T),r[T.id]=x)}function h(T){let y=f();T.__bindingPointIndex=y;let v=i.createBuffer(),M=T.__size,x=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let y=s[T.id],v=T.uniforms,M=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let x=0,_=v.length;x<_;x++){let S=Array.isArray(v[x])?v[x]:[v[x]];for(let w=0,A=S.length;w<A;w++){let I=S[w];if(d(I,x,w,M)===!0){let z=I.__offset,E=Array.isArray(I.value)?I.value:[I.value],R=0;for(let L=0;L<E.length;L++){let D=E[L],F=g(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,z+R,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,y,v,M){let x=T.value,_=y+"_"+v;if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:M[_]=x.clone(),!0;{let S=M[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[_]=x,!0}else if(S.equals(x)===!1)return S.copy(x),!0}return!1}function p(T){let y=T.uniforms,v=0,M=16;for(let _=0,S=y.length;_<S;_++){let w=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,I=w.length;A<I;A++){let z=w[A],E=Array.isArray(z.value)?z.value:[z.value];for(let R=0,L=E.length;R<L;R++){let D=E[R],F=g(D),U=v%M,k=U%F.boundary,C=U+k;v+=k,C!==0&&M-C<F.storage&&(v+=M-C),z.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=F.storage}}}let x=v%M;return x>0&&(v+=M-x),T.__size=v,T.__cache={},this}function g(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function b(T){let y=T.target;y.removeEventListener("dispose",b);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Vo=class{constructor(t={}){let{canvas:e=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),b=null,m=null,T=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=hr,this.toneMappingExposure=1;let v=this,M=!1,x=0,_=0,S=null,w=-1,A=null,I=new Ue,z=new Ue,E=null,R=new Tt(0),L=0,D=e.width,F=e.height,U=1,k=null,C=null,O=new Ue(0,0,D,F),N=new Ue(0,0,D,F),W=!1,P=new Va,G=!1,V=!1,Y=new Me,$=new Me,K=new lt,B=new Ue,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function X(){return S===null?U:1}let H=n;function et(nt,mt){return e.getContext(nt,mt)}try{let nt={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),H===null){let mt="webgl2";if(H=et(mt,nt),H===null)throw et(mt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(nt){throw console.error("THREE.WebGLRenderer: "+nt.message),nt}let at,it,tt,st,ht,J,j,rt,ft,dt,ut,_t,yt,At,It,Rt,Dt,Mt,bt,Et,Nt,zt,Wt,ot;function vt(){at=new l5(H),at.init(),zt=new Vg(H,at),it=new i5(H,at,t,zt),tt=new Fg(H,at),it.reverseDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),st=new u5(H),ht=new Tg,J=new Bg(H,at,tt,ht,it,zt,st),j=new r5(v),rt=new c5(v),ft=new y3(H),Wt=new e5(H,ft),dt=new f5(H,ft,st,Wt),ut=new p5(H,dt,ft,st),bt=new d5(H,it,J),Rt=new s5(ht),_t=new Sg(v,j,rt,at,it,Wt,Rt),yt=new qg(v,ht),At=new Ag,It=new Dg(at),Mt=new t5(v,j,rt,tt,ut,d,l),Dt=new Ng(v,ut,it),ot=new jg(H,st,it,tt),Et=new n5(H,at,st),Nt=new h5(H,at,st),st.programs=_t.programs,v.capabilities=it,v.extensions=at,v.properties=ht,v.renderLists=At,v.shadowMap=Dt,v.state=tt,v.info=st}vt();let Q=new $f(v,H);this.xr=Q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let nt=at.get("WEBGL_lose_context");nt&&nt.loseContext()},this.forceContextRestore=function(){let nt=at.get("WEBGL_lose_context");nt&&nt.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(nt){nt!==void 0&&(U=nt,this.setSize(D,F,!1))},this.getSize=function(nt){return nt.set(D,F)},this.setSize=function(nt,mt,wt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=nt,F=mt,e.width=Math.floor(nt*U),e.height=Math.floor(mt*U),wt===!0&&(e.style.width=nt+"px",e.style.height=mt+"px"),this.setViewport(0,0,nt,mt)},this.getDrawingBufferSize=function(nt){return nt.set(D*U,F*U).floor()},this.setDrawingBufferSize=function(nt,mt,wt){D=nt,F=mt,U=wt,e.width=Math.floor(nt*wt),e.height=Math.floor(mt*wt),this.setViewport(0,0,nt,mt)},this.getCurrentViewport=function(nt){return nt.copy(I)},this.getViewport=function(nt){return nt.copy(O)},this.setViewport=function(nt,mt,wt,St){nt.isVector4?O.set(nt.x,nt.y,nt.z,nt.w):O.set(nt,mt,wt,St),tt.viewport(I.copy(O).multiplyScalar(U).round())},this.getScissor=function(nt){return nt.copy(N)},this.setScissor=function(nt,mt,wt,St){nt.isVector4?N.set(nt.x,nt.y,nt.z,nt.w):N.set(nt,mt,wt,St),tt.scissor(z.copy(N).multiplyScalar(U).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(nt){tt.setScissorTest(W=nt)},this.setOpaqueSort=function(nt){k=nt},this.setTransparentSort=function(nt){C=nt},this.getClearColor=function(nt){return nt.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(nt=!0,mt=!0,wt=!0){let St=0;if(nt){let gt=!1;if(S!==null){let Ft=S.texture.format;gt=Ft===Mh||Ft===_h||Ft===bh}if(gt){let Ft=S.texture.type,Vt=Ft===Gs||Ft===as||Ft===Ba||Ft===ko||Ft===xh||Ft===vh,Yt=Mt.getClearColor(),Zt=Mt.getClearAlpha(),ae=Yt.r,de=Yt.g,Jt=Yt.b;Vt?(p[0]=ae,p[1]=de,p[2]=Jt,p[3]=Zt,H.clearBufferuiv(H.COLOR,0,p)):(g[0]=ae,g[1]=de,g[2]=Jt,g[3]=Zt,H.clearBufferiv(H.COLOR,0,g))}else St|=H.COLOR_BUFFER_BIT}mt&&(St|=H.DEPTH_BUFFER_BIT),wt&&(St|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),At.dispose(),It.dispose(),ht.dispose(),j.dispose(),rt.dispose(),ut.dispose(),Wt.dispose(),ot.dispose(),_t.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ue),Q.removeEventListener("sessionend",ri),oi.stop()};function ct(nt){nt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let nt=st.autoReset,mt=Dt.enabled,wt=Dt.autoUpdate,St=Dt.needsUpdate,gt=Dt.type;vt(),st.autoReset=nt,Dt.enabled=mt,Dt.autoUpdate=wt,Dt.needsUpdate=St,Dt.type=gt}function xt(nt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",nt.statusMessage)}function Ct(nt){let mt=nt.target;mt.removeEventListener("dispose",Ct),Ut(mt)}function Ut(nt){Gt(nt),ht.remove(nt)}function Gt(nt){let mt=ht.get(nt).programs;mt!==void 0&&(mt.forEach(function(wt){_t.releaseProgram(wt)}),nt.isShaderMaterial&&_t.releaseShaderCache(nt))}this.renderBufferDirect=function(nt,mt,wt,St,gt,Ft){mt===null&&(mt=q);let Vt=gt.isMesh&&gt.matrixWorld.determinant()<0,Yt=op(nt,mt,wt,St,gt);tt.setMaterial(St,Vt);let Zt=wt.index,ae=1;if(St.wireframe===!0){if(Zt=dt.getWireframeAttribute(wt),Zt===void 0)return;ae=2}let de=wt.drawRange,Jt=wt.attributes.position,Re=de.start*ae,Ye=(de.start+de.count)*ae;Ft!==null&&(Re=Math.max(Re,Ft.start*ae),Ye=Math.min(Ye,(Ft.start+Ft.count)*ae)),Zt!==null?(Re=Math.max(Re,0),Ye=Math.min(Ye,Zt.count)):Jt!=null&&(Re=Math.max(Re,0),Ye=Math.min(Ye,Jt.count));let Qe=Ye-Re;if(Qe<0||Qe===1/0)return;Wt.setup(gt,St,Yt,wt,Zt);let vi,ze=Et;if(Zt!==null&&(vi=ft.get(Zt),ze=Nt,ze.setIndex(vi)),gt.isMesh)St.wireframe===!0?(tt.setLineWidth(St.wireframeLinewidth*X()),ze.setMode(H.LINES)):ze.setMode(H.TRIANGLES);else if(gt.isLine){let $t=St.linewidth;$t===void 0&&($t=1),tt.setLineWidth($t*X()),gt.isLineSegments?ze.setMode(H.LINES):gt.isLineLoop?ze.setMode(H.LINE_LOOP):ze.setMode(H.LINE_STRIP)}else gt.isPoints?ze.setMode(H.POINTS):gt.isSprite&&ze.setMode(H.TRIANGLES);if(gt.isBatchedMesh)if(gt._multiDrawInstances!==null)ze.renderMultiDrawInstances(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount,gt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ze.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let $t=gt._multiDrawStarts,Ds=gt._multiDrawCounts,Fe=gt._multiDrawCount,ns=Zt?ft.get(Zt).bytesPerElement:1,fo=ht.get(St).currentProgram.getUniforms();for(let Ii=0;Ii<Fe;Ii++)fo.setValue(H,"_gl_DrawID",Ii),ze.render($t[Ii]/ns,Ds[Ii])}else if(gt.isInstancedMesh)ze.renderInstances(Re,Qe,gt.count);else if(wt.isInstancedBufferGeometry){let $t=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Ds=Math.min(wt.instanceCount,$t);ze.renderInstances(Re,Qe,Ds)}else ze.render(Re,Qe)};function Lt(nt,mt,wt){nt.transparent===!0&&nt.side===on&&nt.forceSinglePass===!1?(nt.side=Jn,nt.needsUpdate=!0,xc(nt,mt,wt),nt.side=ur,nt.needsUpdate=!0,xc(nt,mt,wt),nt.side=on):xc(nt,mt,wt)}this.compile=function(nt,mt,wt=null){wt===null&&(wt=nt),m=It.get(wt),m.init(mt),y.push(m),wt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(mt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),nt!==wt&&nt.traverseVisible(function(gt){gt.isLight&&gt.layers.test(mt.layers)&&(m.pushLight(gt),gt.castShadow&&m.pushShadow(gt))}),m.setupLights();let St=new Set;return nt.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let Ft=gt.material;if(Ft)if(Array.isArray(Ft))for(let Vt=0;Vt<Ft.length;Vt++){let Yt=Ft[Vt];Lt(Yt,wt,gt),St.add(Yt)}else Lt(Ft,wt,gt),St.add(Ft)}),y.pop(),m=null,St},this.compileAsync=function(nt,mt,wt=null){let St=this.compile(nt,mt,wt);return new Promise(gt=>{function Ft(){if(St.forEach(function(Vt){ht.get(Vt).currentProgram.isReady()&&St.delete(Vt)}),St.size===0){gt(nt);return}setTimeout(Ft,10)}at.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let qt=null;function Xt(nt){qt&&qt(nt)}function ue(){oi.stop()}function ri(){oi.start()}let oi=new cd;oi.setAnimationLoop(Xt),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(nt){qt=nt,Q.setAnimationLoop(nt),nt===null?oi.stop():oi.start()},Q.addEventListener("sessionstart",ue),Q.addEventListener("sessionend",ri),this.render=function(nt,mt){if(mt!==void 0&&mt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),mt.parent===null&&mt.matrixWorldAutoUpdate===!0&&mt.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(mt),mt=Q.getCamera()),nt.isScene===!0&&nt.onBeforeRender(v,nt,mt,S),m=It.get(nt,y.length),m.init(mt),y.push(m),$.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),P.setFromProjectionMatrix($),V=this.localClippingEnabled,G=Rt.init(this.clippingPlanes,V),b=At.get(nt,T.length),b.init(),T.push(b),Q.enabled===!0&&Q.isPresenting===!0){let Ft=v.xr.getDepthSensingMesh();Ft!==null&&tr(Ft,mt,-1/0,v.sortObjects)}tr(nt,mt,0,v.sortObjects),b.finish(),v.sortObjects===!0&&b.sort(k,C),Z=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Z&&Mt.addToRenderList(b,nt),this.info.render.frame++,G===!0&&Rt.beginShadows();let wt=m.state.shadowsArray;Dt.render(wt,nt,mt),G===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=b.opaque,gt=b.transmissive;if(m.setupLights(),mt.isArrayCamera){let Ft=mt.cameras;if(gt.length>0)for(let Vt=0,Yt=Ft.length;Vt<Yt;Vt++){let Zt=Ft[Vt];Ce(St,gt,nt,Zt)}Z&&Mt.render(nt);for(let Vt=0,Yt=Ft.length;Vt<Yt;Vt++){let Zt=Ft[Vt];lo(b,nt,Zt,Zt.viewport)}}else gt.length>0&&Ce(St,gt,nt,mt),Z&&Mt.render(nt),lo(b,nt,mt);S!==null&&(J.updateMultisampleRenderTarget(S),J.updateRenderTargetMipmap(S)),nt.isScene===!0&&nt.onAfterRender(v,nt,mt),Wt.resetDefaultState(),w=-1,A=null,y.pop(),y.length>0?(m=y[y.length-1],G===!0&&Rt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?b=T[T.length-1]:b=null};function tr(nt,mt,wt,St){if(nt.visible===!1)return;if(nt.layers.test(mt.layers)){if(nt.isGroup)wt=nt.renderOrder;else if(nt.isLOD)nt.autoUpdate===!0&&nt.update(mt);else if(nt.isLight)m.pushLight(nt),nt.castShadow&&m.pushShadow(nt);else if(nt.isSprite){if(!nt.frustumCulled||P.intersectsSprite(nt)){St&&B.setFromMatrixPosition(nt.matrixWorld).applyMatrix4($);let Vt=ut.update(nt),Yt=nt.material;Yt.visible&&b.push(nt,Vt,Yt,wt,B.z,null)}}else if((nt.isMesh||nt.isLine||nt.isPoints)&&(!nt.frustumCulled||P.intersectsObject(nt))){let Vt=ut.update(nt),Yt=nt.material;if(St&&(nt.boundingSphere!==void 0?(nt.boundingSphere===null&&nt.computeBoundingSphere(),B.copy(nt.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),B.copy(Vt.boundingSphere.center)),B.applyMatrix4(nt.matrixWorld).applyMatrix4($)),Array.isArray(Yt)){let Zt=Vt.groups;for(let ae=0,de=Zt.length;ae<de;ae++){let Jt=Zt[ae],Re=Yt[Jt.materialIndex];Re&&Re.visible&&b.push(nt,Vt,Re,wt,B.z,Jt)}}else Yt.visible&&b.push(nt,Vt,Yt,wt,B.z,null)}}let Ft=nt.children;for(let Vt=0,Yt=Ft.length;Vt<Yt;Vt++)tr(Ft[Vt],mt,wt,St)}function lo(nt,mt,wt,St){let gt=nt.opaque,Ft=nt.transmissive,Vt=nt.transparent;m.setupLightsView(wt),G===!0&&Rt.setGlobalState(v.clippingPlanes,wt),St&&tt.viewport(I.copy(St)),gt.length>0&&Ve(gt,mt,wt),Ft.length>0&&Ve(Ft,mt,wt),Vt.length>0&&Ve(Vt,mt,wt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ce(nt,mt,wt,St){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[St.id]===void 0&&(m.state.transmissionRenderTarget[St.id]=new Ni(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Xa:Gs,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let Ft=m.state.transmissionRenderTarget[St.id],Vt=St.viewport||I;Ft.setSize(Vt.z,Vt.w);let Yt=v.getRenderTarget();v.setRenderTarget(Ft),v.getClearColor(R),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Z&&Mt.render(wt);let Zt=v.toneMapping;v.toneMapping=hr;let ae=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),m.setupLightsView(St),G===!0&&Rt.setGlobalState(v.clippingPlanes,St),Ve(nt,wt,St),J.updateMultisampleRenderTarget(Ft),J.updateRenderTargetMipmap(Ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Jt=0,Re=mt.length;Jt<Re;Jt++){let Ye=mt[Jt],Qe=Ye.object,vi=Ye.geometry,ze=Ye.material,$t=Ye.group;if(ze.side===on&&Qe.layers.test(St.layers)){let Ds=ze.side;ze.side=Jn,ze.needsUpdate=!0,xi(Qe,wt,St,vi,ze,$t),ze.side=Ds,ze.needsUpdate=!0,de=!0}}de===!0&&(J.updateMultisampleRenderTarget(Ft),J.updateRenderTargetMipmap(Ft))}v.setRenderTarget(Yt),v.setClearColor(R,L),ae!==void 0&&(St.viewport=ae),v.toneMapping=Zt}function Ve(nt,mt,wt){let St=mt.isScene===!0?mt.overrideMaterial:null;for(let gt=0,Ft=nt.length;gt<Ft;gt++){let Vt=nt[gt],Yt=Vt.object,Zt=Vt.geometry,ae=St===null?Vt.material:St,de=Vt.group;Yt.layers.test(wt.layers)&&xi(Yt,mt,wt,Zt,ae,de)}}function xi(nt,mt,wt,St,gt,Ft){nt.onBeforeRender(v,mt,wt,St,gt,Ft),nt.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,nt.matrixWorld),nt.normalMatrix.getNormalMatrix(nt.modelViewMatrix),gt.onBeforeRender(v,mt,wt,St,nt,Ft),gt.transparent===!0&&gt.side===on&&gt.forceSinglePass===!1?(gt.side=Jn,gt.needsUpdate=!0,v.renderBufferDirect(wt,mt,St,gt,nt,Ft),gt.side=ur,gt.needsUpdate=!0,v.renderBufferDirect(wt,mt,St,gt,nt,Ft),gt.side=on):v.renderBufferDirect(wt,mt,St,gt,nt,Ft),nt.onAfterRender(v,mt,wt,St,gt,Ft)}function xc(nt,mt,wt){mt.isScene!==!0&&(mt=q);let St=ht.get(nt),gt=m.state.lights,Ft=m.state.shadowsArray,Vt=gt.state.version,Yt=_t.getParameters(nt,gt.state,Ft,mt,wt),Zt=_t.getProgramCacheKey(Yt),ae=St.programs;St.environment=nt.isMeshStandardMaterial?mt.environment:null,St.fog=mt.fog,St.envMap=(nt.isMeshStandardMaterial?rt:j).get(nt.envMap||St.environment),St.envMapRotation=St.environment!==null&&nt.envMap===null?mt.environmentRotation:nt.envMapRotation,ae===void 0&&(nt.addEventListener("dispose",Ct),ae=new Map,St.programs=ae);let de=ae.get(Zt);if(de!==void 0){if(St.currentProgram===de&&St.lightsStateVersion===Vt)return C0(nt,Yt),de}else Yt.uniforms=_t.getUniforms(nt),nt.onBeforeCompile(Yt,v),de=_t.acquireProgram(Yt,Zt),ae.set(Zt,de),St.uniforms=Yt.uniforms;let Jt=St.uniforms;return(!nt.isShaderMaterial&&!nt.isRawShaderMaterial||nt.clipping===!0)&&(Jt.clippingPlanes=Rt.uniform),C0(nt,Yt),St.needsLights=cp(nt),St.lightsStateVersion=Vt,St.needsLights&&(Jt.ambientLightColor.value=gt.state.ambient,Jt.lightProbe.value=gt.state.probe,Jt.directionalLights.value=gt.state.directional,Jt.directionalLightShadows.value=gt.state.directionalShadow,Jt.spotLights.value=gt.state.spot,Jt.spotLightShadows.value=gt.state.spotShadow,Jt.rectAreaLights.value=gt.state.rectArea,Jt.ltc_1.value=gt.state.rectAreaLTC1,Jt.ltc_2.value=gt.state.rectAreaLTC2,Jt.pointLights.value=gt.state.point,Jt.pointLightShadows.value=gt.state.pointShadow,Jt.hemisphereLights.value=gt.state.hemi,Jt.directionalShadowMap.value=gt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,Jt.spotShadowMap.value=gt.state.spotShadowMap,Jt.spotLightMatrix.value=gt.state.spotLightMatrix,Jt.spotLightMap.value=gt.state.spotLightMap,Jt.pointShadowMap.value=gt.state.pointShadowMap,Jt.pointShadowMatrix.value=gt.state.pointShadowMatrix),St.currentProgram=de,St.uniformsList=null,de}function A0(nt){if(nt.uniformsList===null){let mt=nt.currentProgram.getUniforms();nt.uniformsList=Io.seqWithValue(mt.seq,nt.uniforms)}return nt.uniformsList}function C0(nt,mt){let wt=ht.get(nt);wt.outputColorSpace=mt.outputColorSpace,wt.batching=mt.batching,wt.batchingColor=mt.batchingColor,wt.instancing=mt.instancing,wt.instancingColor=mt.instancingColor,wt.instancingMorph=mt.instancingMorph,wt.skinning=mt.skinning,wt.morphTargets=mt.morphTargets,wt.morphNormals=mt.morphNormals,wt.morphColors=mt.morphColors,wt.morphTargetsCount=mt.morphTargetsCount,wt.numClippingPlanes=mt.numClippingPlanes,wt.numIntersection=mt.numClipIntersection,wt.vertexAlphas=mt.vertexAlphas,wt.vertexTangents=mt.vertexTangents,wt.toneMapping=mt.toneMapping}function op(nt,mt,wt,St,gt){mt.isScene!==!0&&(mt=q),J.resetTextureUnits();let Ft=mt.fog,Vt=St.isMeshStandardMaterial?mt.environment:null,Yt=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Yo,Zt=(St.isMeshStandardMaterial?rt:j).get(St.envMap||Vt),ae=St.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,de=!!wt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Jt=!!wt.morphAttributes.position,Re=!!wt.morphAttributes.normal,Ye=!!wt.morphAttributes.color,Qe=hr;St.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Qe=v.toneMapping);let vi=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,ze=vi!==void 0?vi.length:0,$t=ht.get(St),Ds=m.state.lights;if(G===!0&&(V===!0||nt!==A)){let Hi=nt===A&&St.id===w;Rt.setState(St,nt,Hi)}let Fe=!1;St.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ds.state.version||$t.outputColorSpace!==Yt||gt.isBatchedMesh&&$t.batching===!1||!gt.isBatchedMesh&&$t.batching===!0||gt.isBatchedMesh&&$t.batchingColor===!0&&gt.colorTexture===null||gt.isBatchedMesh&&$t.batchingColor===!1&&gt.colorTexture!==null||gt.isInstancedMesh&&$t.instancing===!1||!gt.isInstancedMesh&&$t.instancing===!0||gt.isSkinnedMesh&&$t.skinning===!1||!gt.isSkinnedMesh&&$t.skinning===!0||gt.isInstancedMesh&&$t.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&$t.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&$t.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&$t.instancingMorph===!1&&gt.morphTexture!==null||$t.envMap!==Zt||St.fog===!0&&$t.fog!==Ft||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Rt.numPlanes||$t.numIntersection!==Rt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==de||$t.morphTargets!==Jt||$t.morphNormals!==Re||$t.morphColors!==Ye||$t.toneMapping!==Qe||$t.morphTargetsCount!==ze)&&(Fe=!0):(Fe=!0,$t.__version=St.version);let ns=$t.currentProgram;Fe===!0&&(ns=xc(St,mt,gt));let fo=!1,Ii=!1,Ea=!1,Ke=ns.getUniforms(),_s=$t.uniforms;if(tt.useProgram(ns.program)&&(fo=!0,Ii=!0,Ea=!0),St.id!==w&&(w=St.id,Ii=!0),fo||A!==nt){tt.buffers.depth.getReversed()?(Y.copy(nt.projectionMatrix),Kp(Y),t3(Y),Ke.setValue(H,"projectionMatrix",Y)):Ke.setValue(H,"projectionMatrix",nt.projectionMatrix),Ke.setValue(H,"viewMatrix",nt.matrixWorldInverse);let er=Ke.map.cameraPosition;er!==void 0&&er.setValue(H,K.setFromMatrixPosition(nt.matrixWorld)),it.logarithmicDepthBuffer&&Ke.setValue(H,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Ke.setValue(H,"isOrthographic",nt.isOrthographicCamera===!0),A!==nt&&(A=nt,Ii=!0,Ea=!0)}if(gt.isSkinnedMesh){Ke.setOptional(H,gt,"bindMatrix"),Ke.setOptional(H,gt,"bindMatrixInverse");let Hi=gt.skeleton;Hi&&(Hi.boneTexture===null&&Hi.computeBoneTexture(),Ke.setValue(H,"boneTexture",Hi.boneTexture,J))}gt.isBatchedMesh&&(Ke.setOptional(H,gt,"batchingTexture"),Ke.setValue(H,"batchingTexture",gt._matricesTexture,J),Ke.setOptional(H,gt,"batchingIdTexture"),Ke.setValue(H,"batchingIdTexture",gt._indirectTexture,J),Ke.setOptional(H,gt,"batchingColorTexture"),gt._colorsTexture!==null&&Ke.setValue(H,"batchingColorTexture",gt._colorsTexture,J));let Aa=wt.morphAttributes;if((Aa.position!==void 0||Aa.normal!==void 0||Aa.color!==void 0)&&bt.update(gt,wt,ns),(Ii||$t.receiveShadow!==gt.receiveShadow)&&($t.receiveShadow=gt.receiveShadow,Ke.setValue(H,"receiveShadow",gt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(_s.envMap.value=Zt,_s.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&mt.environment!==null&&(_s.envMapIntensity.value=mt.environmentIntensity),Ii&&(Ke.setValue(H,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&ap(_s,Ea),Ft&&St.fog===!0&&yt.refreshFogUniforms(_s,Ft),yt.refreshMaterialUniforms(_s,St,U,F,m.state.transmissionRenderTarget[nt.id]),Io.upload(H,A0($t),_s,J)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Io.upload(H,A0($t),_s,J),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Ke.setValue(H,"center",gt.center),Ke.setValue(H,"modelViewMatrix",gt.modelViewMatrix),Ke.setValue(H,"normalMatrix",gt.normalMatrix),Ke.setValue(H,"modelMatrix",gt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let Hi=St.uniformsGroups;for(let er=0,nr=Hi.length;er<nr;er++){let R0=Hi[er];ot.update(R0,ns),ot.bind(R0,ns)}}return ns}function ap(nt,mt){nt.ambientLightColor.needsUpdate=mt,nt.lightProbe.needsUpdate=mt,nt.directionalLights.needsUpdate=mt,nt.directionalLightShadows.needsUpdate=mt,nt.pointLights.needsUpdate=mt,nt.pointLightShadows.needsUpdate=mt,nt.spotLights.needsUpdate=mt,nt.spotLightShadows.needsUpdate=mt,nt.rectAreaLights.needsUpdate=mt,nt.hemisphereLights.needsUpdate=mt}function cp(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(nt,mt,wt){ht.get(nt.texture).__webglTexture=mt,ht.get(nt.depthTexture).__webglTexture=wt;let St=ht.get(nt);St.__hasExternalTextures=!0,St.__autoAllocateDepthBuffer=wt===void 0,St.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),St.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(nt,mt){let wt=ht.get(nt);wt.__webglFramebuffer=mt,wt.__useDefaultFramebuffer=mt===void 0},this.setRenderTarget=function(nt,mt=0,wt=0){S=nt,x=mt,_=wt;let St=!0,gt=null,Ft=!1,Vt=!1;if(nt){let Zt=ht.get(nt);if(Zt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(H.FRAMEBUFFER,null),St=!1;else if(Zt.__webglFramebuffer===void 0)J.setupRenderTarget(nt);else if(Zt.__hasExternalTextures)J.rebindTextures(nt,ht.get(nt.texture).__webglTexture,ht.get(nt.depthTexture).__webglTexture);else if(nt.depthBuffer){let Jt=nt.depthTexture;if(Zt.__boundDepthTexture!==Jt){if(Jt!==null&&ht.has(Jt)&&(nt.width!==Jt.image.width||nt.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(nt)}}let ae=nt.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);let de=ht.get(nt).__webglFramebuffer;nt.isWebGLCubeRenderTarget?(Array.isArray(de[mt])?gt=de[mt][wt]:gt=de[mt],Ft=!0):nt.samples>0&&J.useMultisampledRTT(nt)===!1?gt=ht.get(nt).__webglMultisampledFramebuffer:Array.isArray(de)?gt=de[wt]:gt=de,I.copy(nt.viewport),z.copy(nt.scissor),E=nt.scissorTest}else I.copy(O).multiplyScalar(U).floor(),z.copy(N).multiplyScalar(U).floor(),E=W;if(tt.bindFramebuffer(H.FRAMEBUFFER,gt)&&St&&tt.drawBuffers(nt,gt),tt.viewport(I),tt.scissor(z),tt.setScissorTest(E),Ft){let Zt=ht.get(nt.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Zt.__webglTexture,wt)}else if(Vt){let Zt=ht.get(nt.texture),ae=mt||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Zt.__webglTexture,wt||0,ae)}w=-1},this.readRenderTargetPixels=function(nt,mt,wt,St,gt,Ft,Vt){if(!(nt&&nt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ht.get(nt).__webglFramebuffer;if(nt.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){tt.bindFramebuffer(H.FRAMEBUFFER,Yt);try{let Zt=nt.texture,ae=Zt.format,de=Zt.type;if(!it.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}mt>=0&&mt<=nt.width-St&&wt>=0&&wt<=nt.height-gt&&H.readPixels(mt,wt,St,gt,zt.convert(ae),zt.convert(de),Ft)}finally{let Zt=S!==null?ht.get(S).__webglFramebuffer:null;tt.bindFramebuffer(H.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(nt,mt,wt,St,gt,Ft,Vt){if(!(nt&&nt.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ht.get(nt).__webglFramebuffer;if(nt.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){let Zt=nt.texture,ae=Zt.format,de=Zt.type;if(!it.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(mt>=0&&mt<=nt.width-St&&wt>=0&&wt<=nt.height-gt){tt.bindFramebuffer(H.FRAMEBUFFER,Yt);let Jt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Jt),H.bufferData(H.PIXEL_PACK_BUFFER,Ft.byteLength,H.STREAM_READ),H.readPixels(mt,wt,St,gt,zt.convert(ae),zt.convert(de),0);let Re=S!==null?ht.get(S).__webglFramebuffer:null;tt.bindFramebuffer(H.FRAMEBUFFER,Re);let Ye=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qp(H,Ye,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Jt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ft),H.deleteBuffer(Jt),H.deleteSync(Ye),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(nt,mt=null,wt=0){nt.isTexture!==!0&&(za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),mt=arguments[0]||null,nt=arguments[1]);let St=Math.pow(2,-wt),gt=Math.floor(nt.image.width*St),Ft=Math.floor(nt.image.height*St),Vt=mt!==null?mt.x:0,Yt=mt!==null?mt.y:0;J.setTexture2D(nt,0),H.copyTexSubImage2D(H.TEXTURE_2D,wt,0,0,Vt,Yt,gt,Ft),tt.unbindTexture()},this.copyTextureToTexture=function(nt,mt,wt=null,St=null,gt=0){nt.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture function signature has changed."),St=arguments[0]||null,nt=arguments[1],mt=arguments[2],gt=arguments[3]||0,wt=null);let Ft,Vt,Yt,Zt,ae,de,Jt,Re,Ye,Qe=nt.isCompressedTexture?nt.mipmaps[gt]:nt.image;wt!==null?(Ft=wt.max.x-wt.min.x,Vt=wt.max.y-wt.min.y,Yt=wt.isBox3?wt.max.z-wt.min.z:1,Zt=wt.min.x,ae=wt.min.y,de=wt.isBox3?wt.min.z:0):(Ft=Qe.width,Vt=Qe.height,Yt=Qe.depth||1,Zt=0,ae=0,de=0),St!==null?(Jt=St.x,Re=St.y,Ye=St.z):(Jt=0,Re=0,Ye=0);let vi=zt.convert(mt.format),ze=zt.convert(mt.type),$t;mt.isData3DTexture?(J.setTexture3D(mt,0),$t=H.TEXTURE_3D):mt.isDataArrayTexture||mt.isCompressedArrayTexture?(J.setTexture2DArray(mt,0),$t=H.TEXTURE_2D_ARRAY):(J.setTexture2D(mt,0),$t=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,mt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,mt.unpackAlignment);let Ds=H.getParameter(H.UNPACK_ROW_LENGTH),Fe=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=H.getParameter(H.UNPACK_SKIP_PIXELS),fo=H.getParameter(H.UNPACK_SKIP_ROWS),Ii=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Qe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Qe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Zt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,de);let Ea=nt.isDataArrayTexture||nt.isData3DTexture,Ke=mt.isDataArrayTexture||mt.isData3DTexture;if(nt.isRenderTargetTexture||nt.isDepthTexture){let _s=ht.get(nt),Aa=ht.get(mt),Hi=ht.get(_s.__renderTarget),er=ht.get(Aa.__renderTarget);tt.bindFramebuffer(H.READ_FRAMEBUFFER,Hi.__webglFramebuffer),tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let nr=0;nr<Yt;nr++)Ea&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ht.get(nt).__webglTexture,gt,de+nr),nt.isDepthTexture?(Ke&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ht.get(mt).__webglTexture,gt,Ye+nr),H.blitFramebuffer(Zt,ae,Ft,Vt,Jt,Re,Ft,Vt,H.DEPTH_BUFFER_BIT,H.NEAREST)):Ke?H.copyTexSubImage3D($t,gt,Jt,Re,Ye+nr,Zt,ae,Ft,Vt):H.copyTexSubImage2D($t,gt,Jt,Re,Ye+nr,Zt,ae,Ft,Vt);tt.bindFramebuffer(H.READ_FRAMEBUFFER,null),tt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ke?nt.isDataTexture||nt.isData3DTexture?H.texSubImage3D($t,gt,Jt,Re,Ye,Ft,Vt,Yt,vi,ze,Qe.data):mt.isCompressedArrayTexture?H.compressedTexSubImage3D($t,gt,Jt,Re,Ye,Ft,Vt,Yt,vi,Qe.data):H.texSubImage3D($t,gt,Jt,Re,Ye,Ft,Vt,Yt,vi,ze,Qe):nt.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,gt,Jt,Re,Ft,Vt,vi,ze,Qe.data):nt.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,gt,Jt,Re,Qe.width,Qe.height,vi,Qe.data):H.texSubImage2D(H.TEXTURE_2D,gt,Jt,Re,Ft,Vt,vi,ze,Qe);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ds),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Fe),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),H.pixelStorei(H.UNPACK_SKIP_ROWS,fo),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ii),gt===0&&mt.generateMipmaps&&H.generateMipmap($t),tt.unbindTexture()},this.copyTextureToTexture3D=function(nt,mt,wt=null,St=null,gt=0){return nt.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),wt=arguments[0]||null,St=arguments[1]||null,nt=arguments[2],mt=arguments[3],gt=arguments[4]||0),za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(nt,mt,wt,St,gt)},this.initRenderTarget=function(nt){ht.get(nt).__webglFramebuffer===void 0&&J.setupRenderTarget(nt)},this.initTexture=function(nt){nt.isCubeTexture?J.setTextureCube(nt,0):nt.isData3DTexture?J.setTexture3D(nt,0):nt.isDataArrayTexture||nt.isCompressedArrayTexture?J.setTexture2DArray(nt,0):J.setTexture2D(nt,0),tt.unbindTexture()},this.resetState=function(){x=0,_=0,S=null,tt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}},al=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ts=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oc=new lt,Pu=new lt,cl=class extends mn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Oc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Oc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Oc.setFromMatrixPosition(t.matrixWorld),Pu.setFromMatrixPosition(this.matrixWorld);let n=Oc.distanceTo(Pu)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Iu=new lt,Lu=new Ue,Du=new Ue,Yg=new lt,Uu=new Me,Bc=new lt,W1=new cs,ku=new Me,X1=new Fo,Ho=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=D0,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ms),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bc),this.boundingBox.expandByPoint(Bc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bc),this.boundingSphere.expandByPoint(Bc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),W1.copy(this.boundingSphere),W1.applyMatrix4(s),t.ray.intersectsSphere(W1)!==!1&&(ku.copy(s).invert(),X1.copy(t.ray).applyMatrix4(ku),!(this.boundingBox!==null&&X1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,X1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===D0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Lu.fromBufferAttribute(s.attributes.skinIndex,t),Du.fromBufferAttribute(s.attributes.skinWeight,t),Iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Du.getComponent(r);if(a!==0){let o=Lu.getComponent(r);Uu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Yg.copy(Iu).applyMatrix4(Uu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends $n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ki,h=ki,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new Me,Zg=new Me,Go=class i{constructor(t=[],e=[]){this.uuid=Zo(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Zg;Nu.multiplyMatrices(o,e[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zr(e,t,t,Wi,os);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new Me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Jr=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Eo=new Me,zu=new Me,Vc=[],Fu=new Ms,Jg=new Me,Da=new le,Ua=new cs,Ha=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Eo),Fu.copy(t.boundingBox).applyMatrix4(Eo),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Eo),Ua.copy(t.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Eo),zu.multiplyMatrices(n,Eo),Da.matrixWorld=zu,Da.raycast(t,Vc);for(let a=0,o=Vc.length;a<o;a++){let l=Vc[a];l.instanceId=r,l.object=this,e.push(l)}Vc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,yh,os));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qf=class extends ws{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new lt,fl=new lt,Ou=new Me,ka=new Fo,Hc=new cs,q1=new lt,Bu=new lt,Kf=class extends mn{constructor(t=new Pe,e=new Qf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ll.fromBufferAttribute(e,s-1),fl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ll.distanceTo(fl);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,t.ray.intersectsSphere(Hc)===!1)return;Ou.copy(s).invert(),ka.copy(t.ray).applyMatrix4(Ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,b=p-1;g<b;g+=c){let m=h.getX(g),T=h.getX(g+1),y=Gc(this,t,ka,l,m,T);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(p-1),b=h.getX(d),m=Gc(this,t,ka,l,g,b);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,b=p-1;g<b;g+=c){let m=Gc(this,t,ka,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Gc(this,t,ka,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),fl.fromBufferAttribute(a,r),e.distanceSqToSegment(ll,fl,q1,Bu)>n)return;q1.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(q1);if(!(l<t.near||l>t.far))return{distance:l,point:Bu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Vu=new lt,Hu=new lt,hl=class extends Kf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),Hu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vu.distanceTo(Hu);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends ws{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new Me,th=new Fo,Wc=new cs,Xc=new lt,$r=class extends mn{constructor(t=new Pe,e=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,t.ray.intersectsSphere(Wc)===!1)return;Gu.copy(s).invert(),th.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let b=c.getX(p);Xc.fromBufferAttribute(f,b),Wu(Xc,b,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)Xc.fromBufferAttribute(f,p),Wu(Xc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wu(i,t,e,n,s,r,a){let o=th.distanceSqToPoint(i);if(o<e){let l=new lt;th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fi=class extends $n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qr=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new lt,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],b=n/2,m=0;T(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function T(){let v=new lt,M=new lt,x=0,_=(e-t)/n;for(let S=0;S<=r;S++){let w=[],A=S/r,I=A*(e-t)+t;for(let z=0;z<=s;z++){let E=z/s,R=E*l+o,L=Math.sin(R),D=Math.cos(R);M.x=I*L,M.y=-A*n+b,M.z=I*D,f.push(M.x,M.y,M.z),v.set(L,_,D).normalize(),u.push(v.x,v.y,v.z),d.push(E,1-A),w.push(p++)}g.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let A=g[w][S],I=g[w+1][S],z=g[w+1][S+1],E=g[w][S+1];(t>0||w!==0)&&(h.push(A,I,E),x+=3),(e>0||w!==r-1)&&(h.push(I,z,E),x+=3)}c.addGroup(m,x,0),m+=x}function y(v){let M=p,x=new ie,_=new lt,S=0,w=v===!0?t:e,A=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,b*A,0),u.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let z=0;z<=s;z++){let R=z/s*l+o,L=Math.cos(R),D=Math.sin(R);_.x=w*D,_.y=b*A,_.z=w*L,f.push(_.x,_.y,_.z),u.push(0,A,0),x.x=L*.5+.5,x.y=D*.5*A+.5,d.push(x.x,x.y),p++}for(let z=0;z<s;z++){let E=M+z,R=I+z;v===!0?h.push(R,R+1,E):h.push(R+1,R,E),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class i extends qi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eh=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let y=new lt,v=new lt,M=new lt;for(let x=0;x<e.length;x+=3)d(e[x+0],y),d(e[x+1],v),d(e[x+2],M),l(y,v,M,T)}function l(T,y,v,M){let x=M+1,_=[];for(let S=0;S<=x;S++){_[S]=[];let w=T.clone().lerp(v,S/x),A=y.clone().lerp(v,S/x),I=x-S;for(let z=0;z<=I;z++)z===0&&S===x?_[S][z]=w:_[S][z]=w.clone().lerp(A,z/I)}for(let S=0;S<x;S++)for(let w=0;w<2*(x-S)-1;w++){let A=Math.floor(w/2);w%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(T){let y=new lt;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(T),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let T=new lt;for(let y=0;y<r.length;y+=3){T.x=r[y+0],T.y=r[y+1],T.z=r[y+2];let v=b(T)/2/Math.PI+.5,M=m(T)/Math.PI+.5;a.push(v,1-M)}p(),f()}function f(){for(let T=0;T<a.length;T+=6){let y=a[T+0],v=a[T+2],M=a[T+4],x=Math.max(y,v,M),_=Math.min(y,v,M);x>.9&&_<.1&&(y<.2&&(a[T+0]+=1),v<.2&&(a[T+2]+=1),M<.2&&(a[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function d(T,y){let v=T*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let T=new lt,y=new lt,v=new lt,M=new lt,x=new ie,_=new ie,S=new ie;for(let w=0,A=0;w<r.length;w+=9,A+=6){T.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),x.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),M.copy(T).add(y).add(v).divideScalar(3);let I=b(M);g(x,A+0,T,I),g(_,A+2,y,I),g(S,A+4,v,I)}}function g(T,y,v,M){M<0&&T.x===1&&(a[y]=T.x-1),v.x===0&&v.z===0&&(a[y]=M/2/Math.PI+.5)}function b(T){return Math.atan2(T.z,-T.x)}function m(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var vr=class i extends eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yr=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new lt,p=new ie;for(let g=0;g<=s;g++){for(let b=0;b<=n;b++){let m=r+b/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<s;g++){let b=g*(n+1);for(let m=0;m<n;m++){let T=m+b,y=T,v=T+n+1,M=T+n+2,x=T+1;o.push(y,v,x),o.push(v,M,x)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ul=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new lt,u=new lt,d=[],p=[],g=[],b=[];for(let m=0;m<=n;m++){let T=[],y=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let x=M/e;f.x=-t*Math.cos(s+x*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+x*r)*Math.sin(a+y*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),b.push(x+v,1-y),T.push(c++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<e;T++){let y=h[m][T+1],v=h[m][T],M=h[m+1][T],x=h[m+1][T+1];(m!==0||a>0)&&d.push(y,v,x),(m!==n-1||l<Math.PI)&&d.push(v,M,x)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kr=class extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ws=class extends ws{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends Wo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:U0,endingEnd:U0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case k0:r=t,o=2*e-n;break;case N0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case k0:a=t,l=2*n-e;break;case N0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,b=g*p,m=-u*b+2*u*g-u*p,T=(1+u)*b+(-1.5-2*u)*g+(-.5+u)*p+1,y=(-1-d)*b+(1.5+d)*g+.5*p,v=d*b-d*g;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+T*a[c+M]+y*a[l+M]+v*a[f+M];return r}},ih=class extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},sh=class extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ls=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qc(e,this.TimeBufferType),this.values=qc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qc(t.times,Array),values:qc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kc:e=this.InterpolantFactoryMethodDiscrete;break;case Uf:e=this.InterpolantFactoryMethodLinear;break;case m1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kc;case this.InterpolantFactoryMethodLinear:return Uf;case this.InterpolantFactoryMethodSmooth:return m1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===m1,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=Uf;var to=class extends ls{constructor(t,e,n){super(t,e,n)}};to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=Kc;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends ls{};rh.prototype.ValueTypeName="color";var oh=class extends ls{};oh.prototype.ValueTypeName="number";var ah=class extends Wo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},dl=class extends ls{InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends ls{constructor(t,e,n){super(t,e,n)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=Kc;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ls{};ch.prototype.ValueTypeName="vector";var lh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Qg=new lh,fh=class{constructor(t){this.manager=t!==void 0?t:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xo=class extends Wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},j1=new Me,Xu=new lt,qu=new lt,pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),j1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(j1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(j1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ju=new Me,Na=new lt,Y1=new lt,hh=class extends pl{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new lt(1,0,0),new lt(-1,0,0),new lt(0,0,1),new lt(0,0,-1),new lt(0,1,0),new lt(0,-1,0)],this._cubeUps=[new lt(0,1,0),new lt(0,1,0),new lt(0,1,0),new lt(0,1,0),new lt(0,0,1),new lt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Na.setFromMatrixPosition(t.matrixWorld),n.position.copy(Na),Y1.copy(n.position),Y1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Y1),n.updateMatrixWorld(),s.makeTranslation(-Na.x,-Na.y,-Na.z),ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju)}},qo=class extends Wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uh=class extends pl{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Th="\\[\\]\\.:\\/",Kg=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",t6="[^"+Th.replace("\\.","")+"]",e6=/((?:WC+[\/:])*)/.source.replace("WC",Eh),n6=/(WCOD+)?/.source.replace("WCOD",t6),i6=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),s6=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),r6=new RegExp("^"+e6+n6+i6+s6+"$"),o6=["material","materials","bones","map"],dh=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=r6.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o6.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=dh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M7=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dd="pirate-next.captain.v1",qa={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed"],coat:["#194479","#87253e","#116354","#693d8c","#322f45"]},a6=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168"],c6={skin:["Honey","Peach","Bronze","Chestnut","Umber"],hair:["Plum","Ink","Copper","Gold","Silver"],coat:["Ocean","Claret","Jade","Violet","Midnight"]};function l6(){let i;try{i=JSON.parse(localStorage.getItem(dd))}catch{}let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e in qa)t[e]=Number.isInteger(i?.[e])&&qa[e][i[e]]?i[e]:0;return i||Object.defineProperty(t,"none",{value:!0}),t}function Ah(i){i.group.removeFromParent(),i.group.traverse(t=>{t.isMesh&&(t.skeleton?.dispose(),t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose())})}function yl(i,t){let e=t||qa,n=x=>i(t&&x.none?{}:{skin:e.skin[x.skin],hair:e.hair[x.hair],female:!x.face,seed:x.face===2?17:16,uniform:[qa.coat[x.coat],a6[x.coat]]}),s=l6(),r=n(s);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return r;let a=document.createElement("style");a.textContent=`
 #fitHero{display:none;position:absolute;left:var(--edge);top:calc(var(--top) + 150px);min-height:42px;font-size:15px;padding:0 15px}
 .atlas.vista #fitHero{display:flex}
 #tailor{padding:10px;border:2px solid #dab36b;border-radius:17px;background:#102e40;color:#ffefce;width:min(624px,93vw);max-height:96dvh;touch-action:pan-y;overflow:auto}
 #tailor[open]{display:grid;grid-template-columns:40% 1fr;gap:14px}
 #tailor::backdrop{background:#041425be}
 .sideways #tailor{position:fixed;inset:50% auto auto 50%;margin:0;transform:translate(-50%,-50%) rotate(90deg);width:min(624px,93dvh);max-width:93dvh;max-height:96vw}
 #tailor section{display:grid;gap:5px;align-content:center;min-width:0}
 #tailor .row{display:flex;align-items:center;gap:5px}
 #tailor label,#tailor .label{width:50px;font-size:15px}
 #tailor input{width:0;flex:1;min-width:0;font:16px Georgia;padding:8px;border-radius:7px;background:#fff1cd;color:#143043;user-select:text;-webkit-user-select:text}
 #tailor button{min-height:42px;min-width:0;flex:1;font-size:15px}
 #tailor button[aria-pressed=true]{color:white;box-shadow:inset 0 0 0 2px #041829,0 0 0 1px #ffe8a8}
 #tailor [data-k=face] button[aria-pressed=true]{background:#ffdf94;color:#142e40}
 #tailor button.tone{border:1px solid #967d59;box-shadow:none;border-radius:50%;text-shadow:0 1px 3px black}
 #tailor button.tone[aria-pressed=true]{border:3px solid #ffdf94;box-shadow:inset 0 0 0 2px #102e40}
 #tailor .portrait{position:relative;overflow:hidden;border-radius:10px;background:radial-gradient(ellipse at 48% 40%,#ffdd98,#46808a 58%,#14364a);border:1px solid #b7965e}
 #tailor canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 #tailor .portrait button{position:absolute;bottom:7px;left:9px;padding:0 14px}
 #tailor strong{font:small-caps bold 22px Georgia;letter-spacing:1px}
 #tailor .save{background:#ffe4a6;color:#122a3e}
 #tailor [role=alert]:empty{display:none}
 @media(max-height:345px),(orientation:portrait) and (max-width:345px){#tailor section{gap:2px}#tailor button{min-height:37px}}
 `;let o=document.createElement("button"),l=document.createElement("dialog");o.id="fitHero",o.textContent="Captain",l.id="tailor",l.setAttribute("aria-label","Create your captain"),l.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="20" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(a),document.body.append(o,l);let c=l.querySelector("input"),h=l.querySelector("[role=alert]"),f=l.querySelector(".portrait button"),u=l.querySelectorAll("[data-k]"),d,p,g,b,m=new Ts,T=new jo(16771785,2);T.position.set(4,7,6),m.add(T,new Xo(16777215,13294079,1.85));function y(){if(!g)return;let x=b?4.1:2.03,_=b?3.72:5.34,S=x*.8,w=new Bo(-S,S,x,-x,.1,40);w.position.set(0,_,14),p.group.rotation.y=b?-.47:-.18,g.render(m,w)}function v(){for(let x of u)x.querySelectorAll("button").forEach((_,S)=>{let w=d[x.dataset.k]===S;_.setAttribute("aria-pressed",String(w)),_.className==="tone"&&(_.textContent=w?"\u2713":"")});p&&Ah(p),p=n(d),m.add(p.group),y()}for(let x of u){let _=x.dataset.k;(c6[_]||["A","B","C"]).forEach((S,w)=>{let A=document.createElement("button");_==="face"?A.textContent=S:(A.className="tone",A.style.background=qa[_][w],A.title=S),A.setAttribute("aria-label",_+" "+S),A.onclick=()=>{d[_]=w,v()},x.append(A)})}function M(){o.textContent=s.name?"Captain \xB7 "+s.name.slice(0,10):"Captain"}return M(),o.onclick=()=>{d={...s},c.value=s.name,h.textContent="",b=!1,f.textContent="Full view",l.showModal(),f.focus();try{g=new Vo({alpha:!0,antialias:!0}),g.setSize(400,500,!1),f.before(g.domElement)}catch{h.textContent="Preview unavailable. You can still save."}v()},f.onclick=()=>{b=!b,f.textContent=b?"Portrait":"Full view",y()},l.onkeydown=x=>{x.stopPropagation(),x.key==="Enter"&&x.target===c&&c.blur()},l.querySelector(".cancel").onclick=()=>l.close(),l.querySelector(".save").onclick=()=>{d.name=c.value.trim();try{localStorage.setItem(dd,JSON.stringify(d))}catch{h.textContent="Could not save. Check browser storage.";return}let x=r.group.parent;p.group.position.copy(r.group.position),p.group.rotation.copy(r.group.rotation),p.group.visible=r.group.visible,Ah(r),Object.assign(r,p),x?.add(r.group),p=null,s=d,M(),l.close()},l.onclose=()=>{p&&(Ah(p),p=null),g&&(g.domElement.remove(),g.dispose(),g.forceContextLoss(),g=null)},r}var{PI:Qn,cos:Rn,sin:We,abs:Ch,max:E7}=Math,Fn=2*Qn,pd="#e69842",bl="#ffdc89",_l="#ffefd8",md="#5de8db",f6="#a4bcff",gd="#fd6040",no=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ja=(i,t)=>new Tt(i).multiplyScalar(t);function xd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",u="head")=>i.part(f,u);function a(f,u,d,p){let g;for(let b=0;b<=u;b++){let m=b/u,T=[];for(let y=0;y<=f;y++){let v=y/f;if(T.push([d(v,m),p(v,m)]),y&&b){let M=g[y-1],x=g[y],_=T[y],S=T[y-1];i.quad(M[0],x[0],_[0],S[0],[M[1],x[1],_[1],S[1]])}}g=T}}function o([f,u,d],p,g,b=p,m=p,T=7){a(T,4,(y,v)=>[f+p*We(v*Qn)*We(y*Fn),u-b*Rn(v*Qn),d+m*We(v*Qn)*Rn(y*Fn)],(y,v)=>ja(g,.45+.77*v))}function l(f,u,d,p,g){let b=new lt(...u).sub(new lt(...f)).normalize(),m=new lt(0,0,1).cross(b).normalize(),T=b.clone().cross(m);a(6,1,(y,v)=>{let M=new lt(...no(f,u,v)),x=d+(p-d)*v;return M.addScaledVector(m,x*Rn(y*Fn)).addScaledVector(T,x*We(y*Fn)).toArray()},(y,v)=>ja(g,.74+.35*v))}function c(f,u,d,p,g,b=0){let m=Math.atan2(u[1]-f[1],u[0]-f[0]);a(n?2:4,n?5:8,(T,y)=>{let[v,M,x]=no(f,u,y),_=T*2-1,S=d*_*(.045+We(y*Qn)**.76)+b*We(y*Qn);return[v-S*We(m),M+S*Rn(m),x+.049*We(y*Qn)-.043*Ch(_)]},(T,y)=>new Tt(p).lerp(new Tt(g),y*y).multiplyScalar(.72+.37*T+.15*(T===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(u,d)=>{let p=Fn*u,g=.491+.02*d;return[h*g*We(p),5.956+.1*Rn(p)+.074*d+.021*We(p)**2,(g+.018+.023*Rn(p))*Rn(p)-.019]},(u,d)=>d===.5?bl:pd),o([0,6.039,.531],.079,pd,.103,.033),o([0,6.042,.554],.053,e==="gem"?md:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let u=0;u<3;u++)c([f*.344,5.983,.239],[f*(.809-.095*u),6.287+.171*u,-.029],.071,f6,_l,f*.033);r("silk","chest");for(let u=0;u<2;u++){let d=u?7:9;for(let p=0;p<d;p++){let g=p/(d-1),b=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*u],m=[f*((u?1.489:1.941)-.826*g+.293*We(Qn*g)),(u?3.551:2.96)+2.227*g,-1.66-.228*g-.158*u];c(b,m,u?.163:.217,u?"#447bb4":"#6296d8",u?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),o([f*.403,4.542,-.379],.144,bl,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let u of[-1,1]){let d=[u*.263,6.137,-.042],p=[u*.523,6.496,-.128],g=[u*.396,6.875,-.168],b=[u*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,b,.058,.016,"#995439"),l(p,[u*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,T]of[g,b,p].entries()){r();for(let y=-1;y<2;y++){let v=.918+y*1.013+.17*We(2.6*m+s);c(T,[T[0]+u*.261*Rn(v),T[1]+.239*We(v),T[2]+y*.099],.093,"#19604c",f,.039*u)}(m===1||m===2)&&(r("metal"),l(T,[T[0],T[1]-.14,T[2]],.009,.008,bl),o([T[0],T[1]-.168,T[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let u=Ch(f),d=.138-.014*u,p=[f*.129,5.994,.107-.063*u],g=[f*.308,6.971-.173*u,.163-.134*u],b=m=>{let T=no(p,g,.675);return[T[0]+d*Rn(Fn*m/6),T[1]-f*.021*Rn(Fn*m/6),T[2]+d*We(Fn*m/6)]};for(let m=0;m<6;m++){let T=u===1?["#2574a0",md,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=b(m),v=b(m+1),M=x=>no(x,p,.968);i.quad(M(y),M(v),v,y,[T[0],T[0],T[m%2+1],T[1]]),i.tri(y,v,g,[T[1],T[(m+1)%3],T[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",u=(g,b,m)=>[b*We(g),m+.039*We(4*g)*b+.097*b*We(g),.929*b*Rn(g)-.054],d=(g,b)=>{let m=Qn*b*.5;return u(Fn*g,.904*We(m),6.058+.531*Rn(m)+.088*We(Qn*b))},p=n?24:38;a(p,8,d,(g,b)=>ja(f,.789+.32*Rn(b*Qn)+.069*Rn(9*Fn*g))),a(p*2,3,(g,b)=>u(Fn*g,.902-.569*b,6.058+.022*We(b*Qn)+.061*b),(g,b)=>ja(_l,.61+.173*Rn(p*Fn*g)-.22*b)),a(p,2,(g,b)=>u(Fn*g,.901+.013*We(b*Qn),6.056+.052*b),()=>_l);for(let g=0;g<12;g++){let b=g*.382%1,m=.394+.462*((.62*g+.21)%1),T=.066+.021*Rn(g*5);a(8,1,(y,v)=>{let[M,x,_]=d(b+v*.19*T*We(y*Fn),m+v*.888*T*Rn(y*Fn));return[M*1.008,x+.021-.009*v,_*1.008]},()=>_l)}}if(e==="reef"){let f=(u,d,p,g)=>no(no(u,d,g),no(d,p,g),g);for(let u of[-1,1]){let d=(p,g)=>f([u*.361,5.498+.251*p,.024],[u*(.669+.174*p),5.337+.517*p,.057],[u*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Ch(We(4*Qn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(gd),g).multiplyScalar(.88+.18*Rn(8*Qn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,bl)}r();for(let u=0;u<5;u++)c([0,6.03,.34-u*.161],[0,6.563+.18*We(u*.879),.137-u*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(u,d)=>{let p=.207-.147*d;return[p*Rn(Fn*u),3.144+.19*d+.161*We(d*Qn)+p*We(Fn*u),-.166-1.164*d]},(u,d)=>ja(t.skin,.8+.21*We(Fn*u))),r("silk","hips");for(let u of[-1,1])c([0,3.35,-1.266],[u*.592,3.64,-1.714],.176,t.skin,gd,-.156*u)}}var{sin:Xs,cos:Ya,PI:wl}=Math,Ml=2*wl;function vd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#432621",c="#7d4931",h="#b28b56",f="#8c5b36",u="#244649";i.part("leather","chest");let d=(g,b,m,T,y,v,M)=>[g+T*Xs(M),b+y,m+v*Ya(M)],p=(g,b,m,T)=>{let y=b(0),v=m(0);for(let M=1;M<=g;M++){let x=b(M/g*Ml),_=m(M/g*Ml);i.quad(y,v,_,x,typeof T=="function"?T(M):T),y=x,v=_}};if(r){let g=(m,T=0)=>y=>d(0,3.34,-.526-.056*m,.316+.115*m+T,m*.873,.212+.046*m+T,y);i.part("suede","chest");let b=t.plain?7:17;for(let m=0;m<b;m++){let T=(y,v)=>M=>g(y,.005*Xs(M*9+wl*m)+v)(M);p(26,T(m/b,0),T((m+.76)/b,.006),m%2?"#916137":"#8a5e3e"),p(26,T((m+.76)/b,.006),T((m+1)/b,-.001),"#7b563d")}for(let m=0;m<11;m++){let T=m*Ml/11,y=(v,M)=>g(v,.018)(T+M);i.quad(y(.02,-.035),y(.02,.035),y(.992,.026),y(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?l:h);p(24,g(.995,.023),g(1,-.029),f),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let T=m*2.4,y=-.647+.176*Xs(T),v=.322*Ya(T),M=(_,S)=>[v*(.74+_*_*.92)+S*.078*Xs(_*wl),4.18+(.355+.151*Xs(7*m))*_,y-.223*_*_+.074*Math.abs(S)*Xs(_*wl)],x=["#3e6437","#6a7936","#80914c"][m%3];for(let _=0;_<4;_++)for(let S of[-1,1])i.quad(M(_/4,S),M(_/4,0),M((_+1)/4,0),M((_+1)/4,S),S>0?x:new Tt(x).multiplyScalar(.66));if(!t.plain&&m%3===1){let[_,S,w]=M(1,0);for(let A=0;A<5;A++){let I=A*Ml/5,z=(E,R)=>[_+E*.087*Xs(I+R),S+E*.087*Ya(I+R),w-E*.041];i.quad(z(0,0),z(.73,-.71),z(1,0),z(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(b,m,T,y,v,M)=>{let x=(_,S,w)=>[_*m,y+S*b,v+w*T];for(let _ of[-1,1])i.quad(x(_,-1,-1),x(_,-1,1),x(_,1,1),x(_,1,-1),M),i.quad(x(-1,_,-1),x(-1,_,1),x(1,_,1),x(1,_,-1),M),i.quad(x(-1,-1,_),x(-1,1,_),x(1,1,_),x(1,-1,_),M)};g(.452,.45,.225,3.833,-.592,o?u:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let b of[3.5,3.86,4.18])g(.028,.461,.262,b,-.59,h);for(let b=0;b<(o?3:1);b++){let m=o?.091:.184,T=y=>v=>[y,4.27+m+(b-1)*m*.65+m*Ya(v),-.547-b*m*1.51+m*Xs(v)];p(12,T(-.531),T(.531),o?"#ffdba0":u);for(let y of[-1,1])p(12,T(y*.531),v=>T(y*.534)(0),h),p(12,T(y*.296),v=>{let[M,x,_]=T(.36*y)(v);return[M,x+.014*Ya(v),_+.014*Xs(v)]},l)}}}var h6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function yd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,f="",u=(m,T="")=>{h=Math.max(0,h6.indexOf(m)),f=T};function d(m,T){let y=T;y.isColor||(l.has(y)||l.set(y,new Tt(y)),y=l.get(y));let v=m[0],M=m[1],x=m[2],_=m[3]??0,S=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(M*1e5),19349663)^Math.imul(Math.round(x*1e5),83492791),A=c.get(w)??-1;for(let z=A;z>=0;z=o[z]){let E=z*3;if(r[z]===h&&a[z]===f&&t[E]===y.r&&t[E+1]===y.g&&t[E+2]===y.b&&s[z*2]===_&&s[z*2+1]===S&&Math.abs(v-i[E])+Math.abs(M-i[E+1])+Math.abs(x-i[E+2])<1e-5)return z}let I=i.length/3;return c.set(w,I),o.push(A),i.push(v,M,x),t.push(y.r,y.g,y.b),s.push(_,S),r.push(h),a.push(f),I}let p=(m,T,y,v)=>{let[M,x,_]=Array.isArray(v)?v:[v,v,v];n.push(d(m,M),d(T,x),d(y,_))},g=(m,T,y,v,M)=>{Array.isArray(M)?(p(m,T,y,M),p(m,y,v,[M[0],M[2],M[3]])):(p(m,T,y,M),p(m,y,v,M))};function b(){let m=new Pe;m.setAttribute("position",new Qt(i,3)),m.setAttribute("color",new Qt(t,3)),m.setAttribute("uv",new Qt(s,2)),m.setAttribute("finishId",new Qt(r,1)),m.setIndex(n),m.computeVertexNormals();let T=m.attributes.normal.array;for(let y of c.values())for(let v=y;v>=0;v=o[v]){let M=3*v,x=0,_=0,S=0;for(let A=y;A>=0;A=o[A]){let I=3*A;a[v]!==a[A]||Math.abs(i[M]-i[I])+Math.abs(i[M+1]-i[I+1])+Math.abs(i[M+2]-i[I+2])>2e-5||T[M]*T[I]+T[M+1]*T[I+1]+T[M+2]*T[I+2]<.48||(x+=T[I],_+=T[I+1],S+=T[I+2])}let w=1/(Math.hypot(x,_,S)||1);e[M]=x*w,e[M+1]=_*w,e[M+2]=S*w}return T.set(e),m.userData.bones=a,m}return{part:u,tri:p,quad:g,finish:b}}function bd(i){let t=new Ws({side:on,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
varying float finishIdV; varying vec2 chart; varying vec3 restPoint;
`;e.vertexShader=n+`attribute float finishId;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   finishIdV=finishId; chart=uv; restPoint=position;`),e.fragmentShader=n+`uniform sampler2D portrait; uniform float lids;
`+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float k=finishIdV;
    if(k>8.5){
     vec2 f=vec2(chart.x,chart.y*.5+.5);
     // Retain drawn features where the whole head is only 15-30 pixels.
     float small=smoothstep(.014,.049,length(fwidth(chart)));
     vec3 paint=texture2D(portrait,f,-.95*small).rgb;
     if(lids>.001)paint=mix(paint,texture2D(portrait,f-vec2(0.,.5),-.95*small).rgb,smoothstep(.06,.88,lids));
     vec2 eyes=vec2(abs(chart.x-.5)-.155,chart.y-.48);
     float socket=length(eyes*vec2(8.,13.));
     float offset=abs(chart.x-.5);
     vec2 smile=vec2(offset*6.9,(chart.y-.207-.24*offset*offset)*24.);
     float brow=1.-smoothstep(.29,1.,length(vec2(eyes.x*8.3,(chart.y-.563+.94*eyes.x*eyes.x)*24.)));
     float mouth=1.-smoothstep(.26,1.,length(smile));
     float detail=1.-smoothstep(.19,1.,socket);
     float accent=max(.58*brow,max(.78*detail,.71*mouth));
     paint*=(1.-small*accent)*(1.-.092*small);
     diffuseColor.rgb=paint;
    }
    if(k<.5||k>6.5&&k<8.5||abs(k-3.)<.5){
     vec3 q=restPoint;
     float fiber=(sin(q.x*438.+q.y*104.+q.z*194.)*sin(q.y*368.+q.x*75.));
     float grain=1.-smoothstep(.006,.026,length(fwidth(q)));
     diffuseColor.rgb*=1.+grain*.095*fiber+.031*sin(q.y*53.+q.x*68.+sin(39.*q.z));
     // Broken brush marks in rest coordinates follow the animation.
     vec3 h=q*vec3(41.,19.,22.);
     float chalk=sin(2.*h.y-h.z+cos(h.x))*sin(h.x+sin(h.y*1.27)+h.z);
     diffuseColor.rgb*=1.+.062*chalk;
    }`).replace("#include <opaque_fragment>",`
    vec3 eyeVector=normalize(vViewPosition);
    float edge=1.-max(0.,dot(normal,eyeVector));
    vec3 lamp=normalize(mat3(viewMatrix)*vec3(.45,.82,.32));
    float reflection=max(0.,dot(normal,normalize(lamp+eyeVector)));
    float sky=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
    float skin=float(k>8.5||abs(k-1.)<.5);
    float copper=float(abs(k-2.)<.5);
    float sheen=float(abs(k-7.)<.5||abs(k-4.)<.5||abs(k-3.)<.5);
    float ink=float(abs(k-6.)<.5);
    vec3 body=diffuseColor.rgb;
    // A cool, broad sky plane and a narrower sunlit plane keep the
    // drawing legible in both the game's overhead camera and close profile.
    vec3 key=normalize(mat3(viewMatrix)*vec3(-.48,.77,.51));
    float facing=dot(key,normal);
    float plane=smoothstep(-.14,.20,facing)*.44+max(facing,0.)*.56;
    vec3 palette=mix(vec3(.55,.548,.64),vec3(1.047,1.014,.96),plane);
    vec3 ground=body*(.47+.6*sky);
    outgoingLight=mix(outgoingLight,ground,.28+.13*skin)*mix(palette,vec3(.937,.903,.902),.36*skin)*1.14;
    vec3 glint=vec3(1.,.885,.679);
    outgoingLight+=copper*(glint*(.65*pow(reflection,34.)+.187*pow(reflection,5.))+.21*body);
    outgoingLight+=sheen*(body+.017)*pow(reflection,18.)*.38;
    // Occlusion at the throat, clavicles and hairline
    if(abs(k-1.)<.5 && restPoint.y>5. && abs(restPoint.x)<.315)
     outgoingLight*=1.-.48*smoothstep(5.05,5.47,restPoint.y);
    if(k>8.5){
     outgoingLight=mix(outgoingLight,body*vec3(.945,.86,.87),.274);
     outgoingLight*=1.-.25*smoothstep(.619,.732,chart.y);
    }
    float rim=edge*edge*edge*(.044+.148*sky+.085*copper);
    outgoingLight+=(1.-ink)*mix(vec3(.18,.195,.269),vec3(.882,.857,.754),sky)*rim;
    float grey=dot(outgoingLight,vec3(.28,.60,.12));
    outgoingLight=mix(outgoingLight,vec3(grey),.105)+vec3(.005,.004,.009);
    #include <opaque_fragment>`)},t}var{PI:vn,cos:xe,sin:ee,min:br,max:wi,abs:an}=Math,gn=2*vn,Rh=new Map;function kt(i,t=1){return typeof i=="string"&&(Rh.has(i)||Rh.set(i,new Tt(i)),i=Rh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var js=(i,t,e)=>i+(t-i)*e,Ph=(i,t,e)=>i.map((n,s)=>js(n,t[s],e)),Sl="#211b1b",Ze="#b48b54",Tl="#e0bd83",u6="#dbc99f",xn="#472920",Sn="#694130",qs="#191a27",d6="#34384f",$o="#596078",p6="#1d5156",hs="#915b34",Qo="#291c20",m6=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function _d(i,t){let e=(V,Y,$)=>"#"+new Tt(V).lerp(new Tt(Y),$).getHexString(),n=t.uniform?e(t.uniform[0],"#23242e",.34):d6,s=t.uniform?e(t.uniform[1],"#2a2620",.42):p6,{hero:r,job:a,female:o,skin:l,seed:c=0,plain:h,kind:f,b:u}=t,d=r||a==="watch",p=a==="trader",g=p&&u.culture==="roma",b=a==="gardener",m=b||a==="artisan"||a==="porter",T=(m||a==="sailor")&&!t.rugged,y=f==="plume"||f==="reef",v=a==="envoy"||a==="scholar",[M,x,_]=r?[n,s,Ze]:d?["#414757","#592a29",Ze]:b?["#777640","#50432c","#b3a060"]:g?["#33505b","#412735","#c6a96b"]:p?["#264347","#523650","#c3a679"]:m6[(c+t.i+u.id)%6],S=t.guest?.coat?new Tt(t.guest.coat).lerp(new Tt(M),.51):M,w=r?36:h?14:26,A=r?20:h?8:14,I=(V="cloth",Y="torso")=>i.part(V,Y);function z(V,Y,$=0,K=!1,B=null,q=0){let Z=(H,et,at=0)=>{let[it,tt,st,ht,,J=0,j=0,rt=0]=H,ft=at+j*(.74*xe($*et+1.7*it)+.32*xe(3*et-4*it)+.18*ee(5*et+.9*it)),dt=K&&it<2.87&&J*ee(et)<0?.88:1;return[J+(tt+ft)*ee(et)*dt,it+rt*xe(et)+(B?B(et,it):0),ht+(st+ft)*xe(et)]},X;for(let H=0;H<V.length;H++){let et=V[H],at=V[H-1],it=Array.from({length:Y},(tt,st)=>{let ht=gn*st/Y,J=xe($*ht+1.7*et[0]);return{p:Z(et,ht),v:1+.067*xe(ht-.45)+br(.24,an(et[6]||0)*7)*J}});if(X&&at[4])for(let tt=0;tt<Y;tt++){let st=(tt+1)%Y,ht=X[tt],J=X[st],j=it[st],rt=it[tt],ft=at[4],dt=q&&et[4]?kt(ft).clone().lerp(kt(et[4]),q):ft;i.quad(ht.p,J.p,j.p,rt.p,[kt(ft,.953*ht.v),kt(ft,.953*J.v),kt(dt,j.v),kt(dt,rt.v)])}X=it}return(H,et,at=0)=>{let it=1;for(;it<V.length-1&&V[it][0]<et;)it++;let tt=V[it-1],st=V[it],ht=wi(0,br(1,(et-tt[0])/(st[0]-tt[0]||1)));return Ph(Z(tt,H,at),Z(st,H,at),ht)}}function E([V,Y,$],K,B,q,Z,X=8,H=4){let et=(at,it)=>[V+K*xe(it)*ee(at),Y+B*ee(it),$+q*xe(it)*xe(at)];for(let at=0;at<H;at++){let it=vn*(at/H-.5),tt=it+vn/H,st=kt(Z,.67+.54*at/H);for(let ht=0;ht<X;ht++){let J=gn*ht/X,j=J+gn/X;at&&i.tri(et(J,it),et(j,it),et(j,tt),st),at<H-1&&i.tri(et(j,tt),et(J,tt),et(J,it),st)}}}function R(V,Y,$){let K=V(0,0),B=V(0,1);for(let q=1;q<=Y;q++){let Z=V(q/Y,0),X=V(q/Y,1);i.quad(K,Z,X,B,typeof $=="function"?$((q-.5)/Y):$),K=Z,B=X}}function L(V,Y,$=8){let K=(B,q)=>V(Y*q*ee(B),Y*q*xe(B));for(let B=0;B<$;B++){let q=gn*B/$,Z=K(q,B%2?.67:1);i.tri(K(q-vn/$,.298),K(q,0),Z,Tl),i.tri(Z,K(q,0),K(q+vn/$,.298),Ze)}}let D=o?.609:.753,F=o?.451:.477,U=o?.173:.22;I("skin","neck");let k=z([[4.74,D*.589,.231,.013,kt(l,.68),0,.012,-.075],[4.93,D*.602,.284,.014,kt(l,.83),0,.011,-.066],[4.987,D*.638,.304,.004,kt(l,.97),0,.005,-.048],[5.042,D*.519,.284,-.003,kt(l,1.02),0,.007,-.033],[5.119,U*1.378,U*1.144,-.028,l,0,.006,-.021],[5.199,U*1.121,U*1.067,-.031,kt(l,.84),0,.007],[5.324,U*1.065,U*1.046,-.027,kt(l,.77),0,.008],[5.397,U*1.043,U,-.018,kt(l,.67)],[5.58,U*.656,U*.81,0]],w,4,!1,(V,Y)=>-.036*xe(V*4)*wi(0,1-an(Y-4.97)*5));if(T)for(let V of[-1,1]){let Y=$=>kt(l,$*.46+.54);for(let[$,K,B]of[[0,.62,.843],[.62,1,1.09]])R((q,Z)=>k(V*(.054+.898*q),4.962+.061*js($,K,Z)-.028*q*q,.012*ee(vn*q)),9,Y(B)),R((q,Z)=>k(V*(.146+.947*q+.208*js($,K,Z)),4.991+q*.341,.01*ee(vn*q)),9,Y(B+.025))}I(d?"suede":"cloth");let C=d?qs:kt(S,.63),O=z([[2.805,.33,.239,-.03,C],[3.09,.5,.301,-.01,C],[3.46,F,.31,-.01,S],[3.651,F+.007,.333,-.02,kt(S,.55),0,.018],[3.743,F+.061,.387,-.017,kt(S,.77),0,.021,.027],[3.815,F+.072,.379,-.004,kt(S,1.15),0,.027,-.013],[3.87,F+.047,.345,.006,kt(S,.73),0,.026,-.019],[3.937,F+.069,.366,.007,S,0,.028,-.017],[4.029,F+.054,.336,.001,kt(S,.85),0,.018,-.026],[4.108,D-.112,.344,.012,S,0,.022,-.041],[4.288,D-.059,.366,.024,kt(S,.877),0,.021,-.002],[4.38,D-.014,.382,.028,S,0,.012,.018],[4.562,D,.406,.031,kt(S,1.134),0,.009],[4.711,D+.015,.386,.011,S,0,.017,.018],[4.86,D-.01,.328,.01,kt(S,.88),0,.007],[4.939,D-.109,.274,-.01,S,0,0,T?-.052:0],[4.972,.477,.279,-.018,S,0,0,T?-.114:0],[4.98,.407,.238,-.018,null,0,0,T?-.114:0]],w,6,!1,(V,Y)=>ee(V*2+Y*4.43)*.116*wi(0,1-an(Y-3.872)*2.3),.849);function N(V,Y,$,K,B=.015,q=w){R((Z,X)=>V(gn*Z,typeof Y=="number"?Y+X*$:Y(gn*Z)+X*$,B),q,K)}function W(V,Y,$){let[K,B,q]=V;E([K,B,q-.063],Y*.944,Y*.947,.095,xn,12,5),E(V,Y,Y,.045,Ze,12,5),E([K,B,q+.024],Y*.834,Y*.83,.037,qs,12,5),L((Z,X)=>[K+Z,B+X,q+.064],Y*.815),E([K,B,q+.066],Y*.233,Y*.239,.022,$)}if(d||p||v)for(let V of[-1,1]){let Y=($,K,B=.038)=>{let q=3.667+$*1.069,Z=.091*wi(0,($-.729)/.271)+.107*wi(0,1-9*$);return O(V*(K*(.443+.384*$)+.042+.052*$),q,B+.026*ee(vn*K)-Z)};I(d?"leather":"silk");for(let $=0;$<6;$++)R((K,B)=>Y(K,($+B)/6),17,d?kt(V<0?n:M,.81+ee($*.61)*.32):kt(S,.782+ee($*.61)*.28));for(let $ of[.022,.926])R((K,B)=>Y(K,$+B*.052,.057),17,d?$o:_);if(!h&&(R(($,K)=>Y(.052+$*.857,.087+K*.029,.059),15,$=>kt(d?V>0?Ze:$o:u6,.74+.26*ee($*vn))),d&&V===1)){let $=(K,B)=>Y(.591+.11*K,.268+.552*B,.078);for(let K=0;K<2;K++)R((B,q)=>$(.076*q+.74*B+.182*K,.031+.321*B),4,kt($o,.94))}if(d)for(let $=0;$<3;$++){let K=.151+$*.161;R((B,q)=>Y(K-.066*xe(.5*vn*B)+q*.029,B,.061),9,kt(qs,1.14)),R((B,q)=>Y(K-.066*xe(.5*vn*B)+.029+q*.011,B,.062),9,kt($o,.759)),h||E(Y(K+.006,.885,.068),.013,.015,.011,_,5,3)}}if(T){let V=z([[4.903,.506,.351,.009,kt(x,.71),0,0,-.123],[4.954,.503,.358,.013,x,0,0,-.117],[4.973,.484,.347,.014,_,0,0,-.107],[4.994,.472,.332,.009,kt(x,1.12),0,0,-.101],[5.006,.453,.326,.003,kt(x,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],w,5,!1,(Z,X)=>-.027*xe(Z*4)+.013*xe(Z*2)-.089*wi(0,-xe(Z)));N(V,4.936,.012,Sn,.007);let Y=(Z,X,H=0)=>O(-1.243+2.136*Z+.219*X,3.557+1.244*Z+.093*(1-X),.049+.017*ee(vn*X)+H);I("leather");for(let[Z,X,H]of[[0,.076,hs],[.076,.41,Sn],[.41,.924,Sn],[.924,1,hs]])R((et,at)=>Y(et,js(Z,X,at)),25,H);if(!h)for(let Z of[.121,.834])for(let X=0;X<17;X++)R((H,et)=>Y(.091+.884/17*(X+H*.593),Z+.031*et,.012),1,kt(_,.91));let $=Z=>Y(1,Z),K=Z=>[$(Z),[.535+.166*Z,4.946-.05*Z,.183],[.491+.158*Z,4.976-.034*Z,.117],[.476+.152*Z,4.989-.028*Z,.01],[.449+.154*Z,4.964-.026*Z,-.131],[.387+.162*Z,4.86,-.291],[.308+.142*Z,4.52,-.351],[.265+.13*Z,4.151,-.51]],B=K(0),q=K(1);for(let Z=1;Z<B.length;Z++)for(let[X,H,et]of[[0,.076,hs],[.076,.41,Sn],[.41,.924,Sn],[.924,1,hs]]){let at=(it,tt)=>it===0?$(tt):Ph(B[it],q[it],tt);i.quad(at(Z-1,X),at(Z,X),at(Z,H),at(Z-1,H),et)}I("metal");for(let Z of[.25,.32,.745,.792])R((X,H)=>Y(Z+.016*H,-.092+1.184*X,.011),4,Ze);if(W(O(-.077,4.556,.019),.089,"#478982"),b){let[Z,X,H]=Y(.827,.5),et=(at,it,tt,st,ht,J)=>{let j=(rt,ft)=>[Z+it*xe(at)*rt-tt*ee(at)*ft,X+it*ee(at)*rt+tt*xe(at)*ft,H+ht-it*.38*xe(at)*rt+st*rt+.012*(1-an(ft))];for(let rt of[-1,1]){let ft=kt(J,rt>0?1:.74);i.quad(j(0,0),j(.51,rt),j(.85,.6*rt),j(.75,0),ft),i.tri(j(.75,0),j(.85,.6*rt),j(1,0),ft)}};I("cloth");for(let at of[.298,1.44,3.76,4.73])et(at,.213,.056,.024,.043,"#80a054");for(let at=0;at<6;at++)et(gn*at/6+.25,.135,.053,.046,.058,"#fff1c3");I("metal"),E([Z,X,H+.092],.049,.049,.052,"#e5a52e")}I("leather");for(let Z of[-1,1]){let X=(H,et)=>O(-.077+Z*(.023+.44*H+.022*et),4.556+.288*H+.037*H*H,.021);R(X,12,Qo),h||R((H,et)=>O(-.077+Z*(.025+.44*H+.007*et),4.556+.288*H+.037*H*H,.028),12,Ze),R((H,et)=>Ph(X(1,et),V(Z*(.697+.033*et),4.953,.009),H),4,Qo)}}if(d||p||v||t.rugged){I("silk","chest");let V=d&&!r?"#612f36":x,Y=z([[4.49,.448,.396,.043,kt(V,.39),0,.016,-.031],[4.567,.543,.554,.032,kt(V,.651),0,.012,-.066],[4.643,.593,.584,.033,kt(V,1.144),0,.018,-.066],[4.696,.616,.541,.032,kt(V,.719),0,.017,-.059],[4.725,.628,.513,.031,kt(V,.53),0,.016,-.057],[4.794,.684,.564,.024,kt(V,.963),0,.014,-.057],[4.856,.731,.557,.024,kt(V,1.14),0,.025,-.052],[4.895,.699,.507,.019,kt(V,.812),0,.015,-.048],[4.934,.664,.459,.012,kt(V,.492),0,.016,-.044],[5.01,.674,.477,.018,kt(V,1.067),0,.013,-.038],[5.078,.578,.451,0,kt(V,1.28),0,.017,-.034],[5.15,.474,.378,0,kt(V,1.061),0,.014,-.023],[5.192,.326,.318,-.009,kt(V,.638),0,.01,-.017],[5.209,.158,.152,-.027,kt(V,.488)]],w,6,!1,(K,B)=>{let q=Math.max(0,1-(B-4.49)*1.31);return ee(K+.156)*.144*q+.106*ee(K)**4*q+.043*ee(K*2-B*4.068)+.026*xe(K*3-.387)*q},.89);if(N(Y,K=>4.609+.009*ee(4*K),.019,r?"#437e7e":kt(V,1.49),.011),p){I("leather","chest");for(let K of[4.62,4.827]){let B=(q,Z,X=0)=>Y(q-.5,K+.079*Z+.022*ee(4*q),.023+X);R(B,14,kt(Sn,.86));for(let q of[.045,.843])R((Z,X)=>B(Z,q+.102*X,.006),14,hs);I("metal","chest");for(let q of[-1,1])E(B(.5+q*.399,.46,.024),.03,.036,.026,Ze);if(!h){for(let q of[1,-1])R((Z,X)=>B(.5+q*(.074+.024*X),-.16+Z*1.31,.022),5,Ze);for(let q of[-.191,1.08])R((Z,X)=>B(.409+.182*Z,q+X*.116,.022),4,Ze)}I("leather","chest")}}else I("metal","chest"),W(Y(-.44,4.669,.031),r?.168:.139,"#6ab5af")}if((r||p)&&!y){I("cloth","cape");let V=(Z,X,H=0)=>[(Z-.5)*((r?1.286:1.227)+.186*X)-.044*X,4.956-.126*(2*Z-1)**2-X*((r?2.093:.992)-.31*an(Z-.5)+.103*ee(Z*9))+.396*wi(0,1-an(Z-.5)*9)*X**7,-.325-(r?.923:.456)*X-(p?.05*an(Z-.5):0)-.023*X*ee(Z*33+1.74*X)-.063*ee(X*vn)-(.024+.085*X)*xe(Z*vn*6+X)-H],Y="#ffdc91",$="#fff1ba",K="#c38b44",B=t.uniform?e(t.uniform[0],"#ffffff",.05):"#126d71",q=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let Z=0;Z<22;Z++)for(let X=1;X<q.length;X++){let H=(it,tt)=>V((Z+it)/22,q[X-1+tt]),et=r?X===9?Y:X>9||Z===0||Z===21?qs:X===8?s:kt(B,.594+.665*(X/10)+.243*xe(.822*Z+q[X])):Z===0||Z===21?S:X===9?_:X>9?qs:kt(x,.54+.43*(X/10)+.12*xe(.822*Z)),at=(it,tt)=>kt(et,.953-.127*(X===1)+.185*xe(.863*(it+Z)+.6*q[X-1+tt]));i.quad(H(0,0),H(0,1),H(1,1),H(1,0),[at(0,0),at(0,1),at(1,1),at(1,0)])}if(r){I("silk","cape");let Z=(X,H,et=.018)=>V(.5+X*.722,.439-H*.521,et);for(let[X,H,et]of[[.356,.029,Y],[.316,.013,K]])R((at,it)=>Z(ee(gn*at)*(X+it*H),xe(gn*at)*(X+it*H)),56,et);for(let X=0;X<8;X++){let H=X*vn/4,et=X%2?.313:.508,at=(it,tt)=>Z(et*it*ee(H)+xe(H)*tt*.094,et*it*xe(H)-ee(H)*tt*.094,.028);for(let it of[-1,1])R((tt,st)=>at(tt,it*st*(1-tt)),11,it===1?$:K)}for(let X=0;X<10;X++){let H=X*gn/10,et=H+gn/10,at=it=>Z(.082*ee(it),.082*xe(it),.047);i.tri(Z(0,0,.064),at(H),at(et),X<4?"#7dc2ac":"#214051")}for(let X of[-1,1]){let H=(et,at,it=.016)=>V(.5+X*(.451-et),at,it);R((et,at)=>H(at*.011,.091+.84*et),19,K);for(let[et,at]of[[.083,.797],[.189,.854]]){let it=(tt,st)=>H(et+tt,at+st,.024);i.tri(it(0,-.094),it(-.051,0),it(0,.063),Y),i.tri(it(0,-.094),it(.051,0),it(0,.063),K)}}}}I("leather");let P=z([[3.077,.638,.452,-.017,Qo,0,0,-.026],[3.15,.653,.457,-.011,kt(Sn,.81),0,.007,-.018],[3.237,.638,.461,-.009,Sn,0,.012,.037],[3.342,.607,.418,-.01,xn,0,.007,.017],[3.471,F+.078,.398,-.004,Qo,0,.008,.006],[3.564,F+.086,.391,-.009,Sn],[3.663,F+.074,.394,-.018,xn,0,.011,.007],[3.703,F+.062,.381,-.012,xn],[3.761,F-.024,.33,-.021]],w,5,!1,null,.744);N(P,V=>3.224-.05*ee(V),.014,kt(hs,.923),.017),N(P,V=>3.337+.085*ee(V),.176,Sn,.028);for(let V of[3.352,3.479])N(P,Y=>V+.085*ee(Y),.012,hs,.038);I("metal");let G=(V,Y)=>P(V,3.431+Y+.081*V,.061);for(let V of[-1,1]){I("leather");for(let Y of[.354,1.322])R(($,K)=>P(V*(Y+K*.093),3.266+.297*$+.063*V,.049),6,Y>1?Sn:xn);I("metal"),R((Y,$)=>G(V*(.237+.056*$),-.134+Y*.268),6,Ze),R((Y,$)=>G((Y-.5)*.585,V*(.096+.035*$)),7,kt(Ze,V===1?1.19:.87));for(let Y=0;Y<3;Y++)E(G(V*(.453+.211*Y),0),.024,.026,.02,Y===1?Qo:Ze,6,4)}if(R((V,Y)=>G(-.24+.282*V,Y*.037),4,Tl),r||p||m){I("leather");let V=p?1:-1,Y=($,K,B=0)=>{let q=2.944+K*.575+.044*$**4*(1-K),Z=V*(.789+.297*$+.039*(1-K)),X=B+.126+.038*ee(K*vn)-.044*$**4-.039*(.5-K)**2;return[(.663+X)*ee(Z),q+.041*$,(.473+X)*xe(Z)+.037]};for(let $ of[-1,1])R((K,B)=>Y($,K,-B*.169),7,$<0?xn:Sn),R((K,B)=>Y(2*K-1,(1+$)*.5,-B*.169),7,Sn);for(let $=-4;$<4;$++){let K=(q,Z)=>Y(($+Z)/4,q),B=(q,Z,X=0)=>{let H=($+Z)/4;return Y(H,.517+.124*H*H+.489*q*(1-.251*H*H),.037-.031*q+X)};R(K,7,kt(Sn,1-.047*an($+.5))),R(B,5,kt(hs,1-.071*an($+.5))),R((q,Z)=>B(.069*q,Z,.006),2,xn)}R(($,K)=>Y(1.007,.118+.69*K,.011-$*.14),6,kt(xn,.91));for(let $ of[-.78,.78])R((K,B)=>Y($+B*.034,.055+K*.564,.012),7,xn);if(!h)for(let $=0;$<16;$++)R((K,B)=>{let q=($+K*.616)/8-1;return Y(q,.593+.107*q*q+.014*B,.043)},1,kt(_,.893));R(($,K)=>Y((K-.5)*.473,.263+$*.577,.043),6,xn),R(($,K)=>Y((K-.5)*.421,.257+$*.133,.053),3,hs),I("metal"),E(Y(0,.43,.056),.044,.049,.033,Ze)}for(let V of[-1,1]){let Y=V>0?"+":"-",$="leg"+Y,K="arm"+Y,B="hand"+Y;I("suede",$);let q=T||t.rugged,Z=T?"#613a2d":t.draped?"#544352":"#292637",X=q?.246:.206,H=q?.277:.226,et=z([[.908,.153,.144,.004,Sl,.36*V],[1.117,.162,.181,.009,Z,.36*V,.014],[1.301,.171,.185,.03,kt(Z,.61),.351*V,.006],[1.363,.198,.242,.051,Z,.354*V,.021,.021],[1.435,.198,.227,.055,kt(Z,.76),.351*V,.016,-.021],[1.492,X*.944,H,.056,Z,.35*V,.022,.013],[1.54,X*.937,H*.818,.087,kt(Z,.81),.353*V,.016,.029],[1.637,X,H,.07,kt(Z,1.2),.35*V,.018,.022],[1.812,X,H,.055,kt(Z,.87),.35*V,.017,-.042],[1.868,X-.009,H,.045,kt(Z,.842),.346*V,.016,-.044],[1.935,X+.023,H+.019,.041,Z,.347*V,.021,-.054],[1.979,X+.011,H+.025,.041,kt(Z,.89),.352*V,.013,-.063],[2.096,X+.027,H+.051,.027,kt(Z,1.17),.354*V,.013],[2.356,X+.046,H+.068,-.009,Z,.35*V,.017],[2.71,q?.316:.282,q?.339:.295,-.012,kt(Z,.78),.334*V,.021],[2.917,.264,.307,-.012,kt(Z,.62),.299*V,.013],[3.055,.23,.283,-.011,Z,.293*V,.007],[3.184,.234,.296,-.009,Z,.265*V],[3.259,.13,.179,0,null,.225*V]],A,5,q,(Mt,bt)=>(d?.049:.114)*ee(Mt*V+bt*5)*wi(0,1-an(bt-1.884)*2.46),.855);I(r?"suede":"cloth",$);let at=d?-.693:T?-.884:-.727,it=p?1.577:d?2.278:T?2.529:v?2.108:2.47,tt=(Mt,bt,Et=0)=>{let Nt=js(at+.037*bt**2,4.211-.081*bt,Mt),zt=(r?.466:p?.203:.109)*Mt+.055*ee(7*Mt+.795*V),Wt=(d||p?.062:.048)*V*xe(Mt*vn*1.68),ot=js(3.291,it-zt+Wt+.069*ee(11*Mt+.143*V)-.081*an(ee(8*Mt-.913)),bt),vt=et(V*Nt,ot,Et+.076+(T?.082:p?.123:.147)*bt*bt+.022*ee(Mt*32));vt[0]+=V*(.021*bt*bt+.026*ee(Mt*19)*bt),vt[2]+=.031*bt*ee(Mt*28+.3*bt);let Q=br(1,wi(0,(ot-3.077)/.194)),ct=V*(.033+(.619-.107*Q)*ee(Mt*vn)),pt=(.443-.098*Q)*xe(Mt*vn),xt=wi(0,br(1,(ot-2.664)*2.4)),Ct=br(1,an(.5-Mt)*2)**3,Ut=xt+(1-xt)*Ct*wi(0,br(1,(ot-2.476)*3.01));return[js(vt[0],ct,Ut),ot,js(vt[2],pt+Math.sign(pt)*Et,Ut)]},st=r?22:h?9:16,ht=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let Mt=0;Mt<st;Mt++)for(let bt=1;bt<ht.length;bt++){let Et=(Wt,ot)=>tt((Mt+Wt)/st,ht[bt-1+ot]),Nt=bt===7?d||p?_:kt(S,.71):bt===8?x:Mt<st*.26&&d?s:Mt<st*.18&&p?x:S,zt=(Wt,ot)=>{let vt=ht[bt-1+ot],Q=(Mt+Wt)/st*31+1.4*vt;return kt(Nt,.591+.413*ee(1.73*vt)+.162*xe(Q)+.123*ee(2.13*Q))};i.quad(Et(0,0),Et(0,1),Et(1,1),Et(1,0),[zt(0,0),zt(0,1),zt(1,1),zt(1,0)])}if(d||p){for(let Mt of[.018,.043,.969])R((bt,Et)=>tt(Mt+.01*Et,bt,.022),14,_);if(!h)for(let Mt of[.065,.895]){let bt=(Et,Nt,zt=.024)=>tt(Mt+Et,.748+Nt,zt);i.tri(bt(0,-.112),bt(.037,0),bt(0,.078),Tl),i.tri(bt(0,-.112),bt(-.037,0),bt(0,.078),_)}for(let Mt=1;Mt<st;Mt++){let bt=Mt/st;i.tri(tt(bt-.026,.856,.022),tt(bt,.808,.023),tt(bt+.026,.856,.022),_)}}let J=d?"#3e2827":T?"#66432e":"#473134",j=T?"#835737":"#704335";I("leather",$);let rt=V*.36,ft=z([[.007,0,0,.129,Sl,rt],[.005,.162,.318,.134,Sl,rt+V*.011],[.051,.177,.343,.143,Sl,rt+V*.012],[.088,.179,.349,.15,kt(J,1.35),rt+V*.011],[.117,.175,.345,.146,J,rt+V*.011],[.173,.17,.332,.138,J,rt+V*.017],[.225,.161,.28,.097,J,rt+V*.013],[.252,.16,.241,.062,kt(J,.81),rt+V*.006],[.339,.151,.181,.002,J,rt,.007,.015],[.411,.176,.194,.006,kt(J,.68),rt,.016,.018],[.487,.154,.166,-.013,J,rt,.008,.008],[.622,.16,.162,-.026,J,rt],[.907,.199,.207,-.021,J,rt],[1.08,.212,.219,-.009,kt(J,.82),rt],[1.182,.218,.228,.007,J,rt],[1.239,.148,.157,.019,null,rt]],A,5),dt=T?hs:Sn,ut=z([[.862,.194,.196,-.018,xn,rt],[.893,.234,.231,-.015,kt(dt,.72),rt,.009,-.044],[1.003,.266,.257,-.011,dt,rt,.013,-.029],[1.114,.239,.251,.012,kt(dt,.86),rt,.006,.039],[1.233,.269,.282,.023,dt,rt,.018,.036],[1.326,.251,.27,.036,xn,rt,.003,.062],[1.343,.146,.139,.019,null,rt]],A,5,!1,(Mt,bt)=>.102*ee(Mt*V-.48)*(.721+.167*xe(bt*6.51)));if(N(ut,1.274,.018,T?Sn:Ze,.017,A),!T){R((Mt,bt)=>ft(-.288+bt*.576,.298+.565*Mt,.012),8,xn),R((Mt,bt)=>ft((Mt-.5)*2.953,.168+.072*xe((Mt-.5)*3.1)+.014*bt,.012),14,kt(hs,.972));for(let Mt=0;Mt<4;Mt++)for(let bt of[-1,1])R((Et,Nt)=>ft(bt*(Et-.5)*1.19,.448+.112*Mt+.093*Et+.029*Nt,.036),7,j),E(ft(bt*.584,.477+.109*Mt,.033),.015,.021,.018,Ze,5,3)}if(N(ut,Mt=>1.068+.054*ee(Mt),.067,xn,.022,A),T)for(let Mt=0;Mt<4;Mt++)N(ft,bt=>.498+Mt*.091+.059*ee(bt+vn*Mt),.051,j,.019+.009*(Mt%2),A);if(N(ft,Mt=>.272+.041*xe(Mt-V*.741),.046,xn,.019,A),E(ft(V*1.027,.339,.033),.032,.033,.039,Ze),I("metal",$),E(ut(V*1.19,1.173,.031),.021,.051,.047,Ze),d){let Mt=(bt,Et,Nt=0)=>{let zt=et(1.213*bt,1.324+.524*Et-.128*(1-an(bt))*(1-Et)-.073*an(bt)*Et,Nt+.038+.046*(1-an(bt))-.017*Et);return zt[2]=.057+(.32+.031*ee(Et*vn)+Nt)*(1-.619*an(bt)),zt};for(let bt=-4;bt<4;bt++){R((Et,Nt)=>Mt((bt+Nt)/4,Et),9,an(bt+.5)>3?$o:n);for(let Et of[.042,.905])R((Nt,zt)=>Mt((bt+zt)/4,Et+.052*Nt,.013),2,Ze)}for(let bt of[-1,1])i.tri(Mt(bt*.263,.631,.022),Mt(0,.881,.022),Mt(0,.431,.022),bt<0?_:Tl),E(Mt(bt*.777,.511,.02),.018,.021,.016,Ze,6,4)}let _t=T?l:p?S:d?kt(n,.76):x,yt=m&&T?null:_t;I(T?"skin":"cloth",K);let At=z([[3.612,.143,.153,.012,_t,V*1.003],[3.756,.174,.173,-.024,_t,V*.973],[3.842,.166,.189,-.068,_t,V*.955],[3.946,.169,.159,-.041,_t,V*.947,.009],[4.059,T?.209:.184,T?.223:.21,-.019,_t,V*.917,.009],[4.247,T?.229:.22,T?.254:.242,-.015,_t,V*.889,.009],[4.389,.207,.218,-.033,_t,V*.849,.008],[4.542,.249,.262,-.029,yt,V*.821],[4.702,.277,.292,-.013,yt,V*.787],[4.816,.244,.257,-.01,yt,V*.753],[4.896,.156,.171,-.03,yt,V*.707],[4.91,.04,.034,-.02,null,V*.674]],A,5);if(m||!T){I("cloth",K);let Mt=T?4.344:3.892,bt=p?x:S,Et=[[0,.008,x],[.031,.054,_],[.074,.067,bt],[.153,.079,bt],[.173,.026,kt(bt,.61)],[.224,.054,bt],[.316,.036,bt],[.407,.047,bt],[.485,.051,bt],[.536,.045,bt],[.571,.028,bt]];for(let Nt=1;Nt<Et.length;Nt++)R((zt,Wt)=>{let[ot,vt]=Et[Nt-1+Wt],Q=wi(0,-ee(zt*gn)*V),ct=vt*(.95-.61*Q)+.01*ee(18*zt);return At(zt*gn,br(4.902,Mt+ot*(T?1.018:1)+.036*xe(gn*zt)+.042*ee(zt*gn*V+7*ot)),ct)},A,Et[Nt-1][2]);if(T){let Nt=zt=>At(zt*gn,br(4.902,Mt+.581278+.036*xe(gn*zt)+.042*ee(zt*gn*V+3.997)),.028*(.95-.61*wi(0,-ee(gn*zt)*V))+.01*ee(18*zt));R((zt,Wt)=>Wt?[V*.641,4.954,-.019]:Nt(zt),A,S)}}if(d||p){let Mt=p?.342:V===1?.354:.319,bt=p?4.247:V===1?4.351:4.503,Et=p?5.019:V===1?5.054:5.012;I(p?"silk":"suede",p?K:"pauldron"+Y);let Nt=p?x:qs,zt=z([[bt-.03,.224,.257,-.022,qs,V*.856,.008,.047],[bt,Mt+.051,Mt+.054,-.023,Nt,V*.857,.009,.042],[bt+.066,Mt+.038,Mt+.045,-.02,_,V*.858,.009,.041],[bt+.104,Mt+.029,Mt+.037,-.02,Nt,V*.833,.009,.032],[Et-.249,Mt+.056,Mt+.051,-.017,kt(Nt,1.19),V*.782,.006,.036],[Et-.129,Mt,Mt+.018,-.022,p?x:n,V*.726,.014,.026],[Et-.056,Mt*.887,Mt*.731,-.014,Nt,V*.653,.016,.013],[Et,.238,.226,-.01,Nt,V*.588],[Et-.032,.008,.006,-.013,null,V*.558]],A,6,!1,(Wt,ot)=>((p?.143:.102)*xe(Wt+V*1.02)+.04*xe(Wt*2-V*.35))*wi(0,1-(ot-bt)*1.811));if(p){N(zt,bt+.152,.03,_,.02,A);for(let Wt=0;Wt<A;Wt++){let ot=gn*Wt/A,vt=(Q,ct)=>zt(ot+gn*Q/A,bt+ct,.03);i.tri(vt(-.357,.167),vt(0,.229),vt(.357,.167),_)}}else{I("suede","pauldron"+Y);let Wt=(ot,vt,Q=0)=>{let ct=2*ot-1;return zt(V*(1.143+1.596*ct),js(bt+.159+.112*an(ct),Et-.074-.086*ct*ct,vt),.048+Q+.048*(1-an(ct)))};for(let ot of[0,1])R((vt,Q)=>Wt(vt,ot,-.113*Q),18,ot?qs:xn),R((vt,Q)=>Wt(ot,vt,-.061*Q),4,qs);for(let ot=0;ot<5;ot++)R((vt,Q)=>Wt(vt,(ot+Q)/5),18,kt(n,.743+ot*.109));if(R((ot,vt)=>Wt(ot,.822+.146*vt,.006),18,kt($o,1.25)),I("metal","pauldron"+Y),R((ot,vt)=>Wt(ot,.09*vt,.013),18,kt(_,.752)),h||R((ot,vt)=>Wt(ot,.753+.026*vt,.012),18,kt(Ze,.795)),r&&V===1)for(let ot=0;ot<3;ot++){let vt=.246+.064*ot,Q=(ct,pt)=>Wt(vt+.029*ct,.37+pt*.137,.014);i.tri(Q(-1,0),Q(0,1),Q(0,-1),_),i.tri(Q(1,0),Q(0,1),Q(0,-1),Ze)}for(let ot=0;ot<3;ot++)E(zt((.181+.766*ot)*V,bt+.109,.011),.028,.031,.026,Ze,6,3)}}let It=d?xn:l;I("leather",K);let Rt=z([[2.996,.117,.148,.126,Qo,V*1.035],[3.052,.136,.159,.107,Sn,V*1.036],[3.191,.156,.163,.089,J,V*1.033,.012,.011],[3.257,.159,.164,.061,Sn,V*1.031,.01,-.013],[3.432,.19,.198,.033,J,V*1.012,.006,.023],[3.569,.21,.209,.013,Sn,V*.995,.012,.052],[3.662,.209,.213,-.007,xn,V*.992,.003,.041],[3.713,.148,.136,-.01,null,V*.99]],A,5);if(r||p){I("suede",K);let Mt=(bt,Et,Nt=0)=>Rt(bt+V*.56,3.157+.437*Et+.064*an(bt),.028+.036*(1-an(bt))+Nt);for(let bt=-3;bt<3;bt++)R((Et,Nt)=>Mt((bt+Nt)*.269,Et),5,kt(r?n:x,1-.15*an(bt+.5)));for(let bt of[.051,.873])R((Et,Nt)=>Mt((Et-.5)*1.611,bt+.032*Nt,.019),6,_);for(let bt of[-1,1])i.tri(Mt(bt*.376,.463,.019),Mt(0,.678,.02),Mt(0,.183,.014),bt===1?_:Ze);I("leather",K)}for(let Mt of[3.098,3.503])N(Rt,bt=>Mt+.062*xe(bt),.074,T?Sn:xn,.023,A);for(let Mt=0;Mt<3;Mt++)E(Rt(1.247*V,3.178+Mt*.171,.014),.024,.028,.028,Ze,6,3);let Dt=d;I(Dt?"leather":"skin",B),z([[2.704,.071,.127,.16,It,V*1.035],[2.779,.096,.17,.158,It,V*1.055],[2.904,.099,.167,.147,It,V*1.055],[2.999,.1,.133,.13,It,V*1.041],[3.073,.099,.123,.121,null,V*1.035]],r?10:7),r&&E([V*1.138,2.869,.134],.022,.066,.073,Ze,8,3),I(!Dt||r?"skin":"leather","fingers"+Y);for(let Mt=0;Mt<4;Mt++){let bt=.274-.079*Mt,Et=2.473+.029*an(Mt-1)+.023*(Mt===3),Nt=r?l:Dt?xn:l;z([[Et,.007,.008,bt+.014,Nt,V*.928],[Et+.031,.029,.03,bt+.014,Nt,V*.946],[Et+.101,.032,.034,bt+.014,kt(Nt,.87),V*1.009],[2.717,.04,.04,bt,Dt?xn:Nt,V*1.048],[2.775,.029,.031,bt-.005,null,V*1.049]],r?7:5)}I(Dt?"leather":"skin",B),z([[2.636,.01,.012,.309,It,V*.922],[2.729,.045,.043,.322,It,V*.935],[2.824,.057,.051,.302,It,V*.973],[2.936,.051,.065,.231,null,V*1.033]],r?8:6)}}var{sin:Ko,cos:El,PI:Al,pow:g6,abs:Za,exp:Md,sqrt:k7,min:x6,max:wd}=Math,us=(i,t,e)=>new Tt(i).lerp(new Tt(t),e);function Ih(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),h=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),f=t||s%2===1?1:-1,u=e?157:t?155:152+(s%4-2)*3;return{square:o,width:l,beard:c,hood:h,side:f,eye:u}}function v6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:l,seed:c}=i,{beard:h,hood:f,eye:u}=t,d=document.createElement("canvas"),p=l?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),b=(L,D,F)=>"#"+us(L,D,F).getHexString(),m=(L,D)=>"#"+new Tt(L).multiplyScalar(D).getHexString(),T=b(e,"#fff0c9",.26),y=b(e,"#ffe8bd",.17),v=b(e,"#a73d31",.54),M=m(b(e,"#662e39",.51),.59),x=b(e,"#b14b3e",.37),_=m(b(M,"#281824",.57),.59),S=b("#190f19",n,.043),w=m(b("#26161a",n,o?.45:.36),.59),A=(L,D,F=1)=>{g.globalAlpha=F,g.fillStyle=L,g.fill(new Path2D(D)),g.globalAlpha=1},I=(L,D,F,U,k,C=1)=>{g.fillStyle=L,g.globalAlpha=C,g.beginPath(),g.ellipse(D,F,U,k,0,0,2*Al),g.fill(),g.globalAlpha=1};function z(L,D,F,U,k,C=1,O=0){g.save(),g.translate(D,F),g.rotate(O),g.scale(U,k);let N=g.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,L),N.addColorStop(1,L+"00"),g.fillStyle=N,g.globalAlpha=C,g.fillRect(-1,-1,2,2),g.restore()}function E(L,D,...F){let U=g.createLinearGradient(0,L,0,D);return F.forEach((k,C)=>U.addColorStop(C/(F.length-1),k)),U}for(let L of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,L*p),g.fillStyle=E(93,995,M,e,e,x,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),z(y,-10,380,306,218,.61),z(M,0,269,399,138,f?.76:.25);for(let F of[-1,1]){let k=function(){return E(-24,30,b(w,n,.21),w,S)};if(g.save(),g.scale(F,1),A(M,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),A(T,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),A(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),z(v,226,645,163,106,.32,-.28),z(y,242,605,83,49,.461,-.25),z(M,180,521,147,95,.72,-.19),z(_,119,505,91,72,.57,-.37),A(M,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),A(y,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),A(M,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),A(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),z(_,124,800,16,9,.31),g.save(),g.translate(u,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:l?-.084:.037*Ko(c*12)),A(_,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),L)A(S,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),A(b(x,y,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let C="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(C)),g.fillStyle=E(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),I("#201724",0,0,35,39),I(E(-32,33,"#120f1e","#15121a",s,b(s,"#f2ca78",.56)),0,0,29,33),I("#120e17",0,-2,16,20);for(let O=0;O<8;O++)I("#ffe8ad",21*El(.5+O*.31),26*Ko(.5+O*.31),1.1,2.1,.31);I("#fff5d7",-11*F,-7,5.7,5.7),I("#ffe8b3",13*F,9,2,2,.73),g.restore(),A(S,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),A(_,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}A(M,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),A(T,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&A(M,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let U=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(F===1?9:-3)),g.rotate(U+(l?.032*F:.073*F)),g.scale(r?.907:.98,r?.64:l?1:.96),A(k(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),A(w,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}z(y,-7,598,29,101,.67),A(x,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),A(M,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),A(_,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),z("#ffe4b1",-15,659,38,12,.67),A(M,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:h?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let D=b(v,"#762838",r?.55:.32);if(A(D,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),A(b(D,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(A("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),z(_,132,-12,21,9,.37,-.35),z(_,-128,-5,18,9,.37,.62)):A("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),z("#ffce9e",-8,21,59,7,.59),g.restore(),z(_,0,850,98,21,.57),z(y,-9,908,126,66,.57),h||!r&&!a){A(w,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",h?.83:l?.23:.097);for(let U=0;U<475;U++){let k=333*Ko(491.14*U),C=696+292*Za(El(38.63*U+c));C>878-.42*Za(k)&&Za(k)<288&&I(_,k,C,1.2,3.7,.26)}}if(r){for(let F=0;F<19;F++){let U=(141+92*El(F*114))*(F%2?1:-1),k=638+Ko(F*24.4)*23;I(M,U,k,3.1,2.8,.33)}l&&I(_,-173,730,6.2,6.1,.73)}l&&(A(M,"M-203 367 L-164 486 L-173 487Z",.84),A(y,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let R=new Fi(d);return R.colorSpace=Nn,R.anisotropy=4,R}function Sd(i,t){let e=Ih(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([f,u,d,p,g],b)=>{let m=Al*(2*b-1),T=Math.sign(m)*Al*g6(Za(m)/Al,1.38),y=x6(1,wd(0,(f-620)/350));!e.beard&&f>570&&f<1e3&&o[f]&&([u,d,p]=o[f]);let v=u*(1+y*(s?e.beard?.021:.029:t.hero?-.222:-.265))*Ko(T)*n,M=Za(v),x=6.225-915e-6*f+(s?0:.062*y**1.19),_=El(T),w=(d+p)*.5+(d-p)*_*.5;if(_>0){let A=(z,E,R,L)=>Md(-(((M-z)/R)**2+((f-E)/L)**2)),I=1-Md(-((_/.47)**2));w+=I*(s?42:26)*Ko(T)**2,w+=g*(s?t.job==="gardener"?.76:1:.684)*wd(0,1-(M/(f<648?58:t.job==="gardener"?91:72))**1.42),w+=(s?34:23)*A(61,685,20,24)-14*A(45,697,16,10),w+=(s?23:11)*A(r,450,104,34)-29*A(r,515,101,53),w+=19*A(r,522,69,26)+14*A(226,586,112,81)-8*A(219,733,69,130),w+=(s?13:9)*A(26,771,92,37)+11*A(28,811,86,18),w-=6*A(36,795,93,9),w+=12*A(0,914,101,53)-8*A(0,851,81,24)}return[v*915e-6,x,w*915e-6,.5+(_>0?v:v<0?-449:449)*.001,1-f*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let h;for(let f of a){let u=Array.from({length:c+1},(d,p)=>l(f,p/c));if(h)for(let d=0;d<c;d++)i.quad(h[d],u[d],u[d+1],h[d+1],"#ffffff");h=u}return v6(t,e)}var{PI:On,sin:Kt,cos:Ie,abs:ds,sqrt:y6,max:Ys,min:Lh}=Math,Je=2*On,ta="#c08a4a",Td="#f3d594";function Si(i,t){return new Tt(i).multiplyScalar(t)}function Dh(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Ed(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:l,east:c}=t,{width:h,side:f,beard:u,hood:d}=Ih(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?t.uniform?us(s,"#46201b",.14):r?"#54242c":"#753824":us(s,"#46201b",.26),b=us(g,"#140f1c",p?.34:.45),m=us(g,p?"#fff5ea":e?t.uniform?us(s,"#ffd9a8",.55):r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),T=z=>i.part(z,"head");function y(z,E,R,L){let D;for(let F=0;F<=E;F++){let U=F/E,k=[];for(let C=0;C<=z;C++){let O=C/z;if(k.push([R(O,U),L(O,U)]),D&&C){let N=[D[C-1],D[C],k[C],k[C-1]];i.quad(...N.map(W=>W[0]),N.map(W=>W[1]))}}D=k}}let v=(z,E,R,L,D,F,U,k=12,C=7)=>y(k,C,(O,N)=>[z+L*Kt(On*N)*Kt(Je*O),E-D*Ie(On*N),R+F*Kt(On*N)*Ie(Je*O)],(O,N)=>Si(U,.55+.65*N));function M(z,E,R,L=10,D=5){let F,U;for(let k=0;k<=L;k++){let C=k/L,O=new lt(...z(C)),N=typeof E=="function"?E(C):E,W=new lt(...z(C+1e-4)).sub(new lt(...z(C-1e-4))).normalize();U||(U=ds(W.y)<.93?new lt(0,1,0):new lt(1,0,0));let P=W.clone().cross(U).normalize();U=P.clone().cross(W).normalize();let G=Array.from({length:D},(V,Y)=>O.clone().addScaledVector(P,N*Ie(Y*Je/D)).addScaledVector(U,N*Kt(Y*Je/D)).toArray());if(F)for(let V=0;V<D;V++){let Y=(V+1)%D;i.quad(F[V],G[V],G[Y],F[Y],R)}F=G}}let x=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],_=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],S=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function w(z,E,R,L,D,F,U=b,k=.54,C=0,O=0){let N=K=>Dh(z,E,R,L,K),W=t.plain||D<.036?S:O&&e?x:_,P=W.length,G=t.plain?4:O?e?11:8:D<.04?5:e?8:6,V=[],Y=new lt(...F).normalize(),$=null;for(let K=0;K<=G;K++){let B=K/G,q=new lt(...N(B+1e-4)).sub(new lt(...N(B-1e-4))).normalize(),Z=Y.clone().cross(q).normalize();$&&($.dot(Z)<0&&Z.negate(),Z.lerp($,.58).addScaledVector(q,-.58*$.dot(q)).normalize()),$=Z;let X=Z.clone().applyAxisAngle(q,C*(B-.31)),H=q.clone().cross(X).normalize(),et=D*(.36+.867*Kt(On*(.174+.826*B)))*(1-B**2.04)*Lh(1,.17+5*B);V.push([new lt(...N(B)),X,H,et])}y(P,G,(K,B)=>{let[q,Z,X,H]=V[Math.round(B*G)],[et,at]=W[Math.round(K*P)%P];return q.clone().addScaledVector(Z,H*et).addScaledVector(X,H*k*at).toArray()},(K,B)=>{let[q,Z,X]=W[Math.round(K*P)%P],H=Ys(0,Z),et=Ys(0,1-ds((B-.36-.12*q+.046*Kt(z[1]*57))*4.1)),at=ds(q+.28)<.2?.21:.035,it=H*(at+et*et*.28)*(O?1:.49);return Si(us(U,m,it),X*(.58+.644*Kt(On*(.086+.91*B))))})}for(let z of[-1,1]){T("skin");let E=z*.327*h;if(v(E,5.697,-.012,.062,.114,.068,us(n,"#993d2c",.19),9,5),v(E+z*.023,5.708,.03,.032,.071,.025,us(n,"#6f2827",.53),7,5),M(R=>[E+z*(.015+.026*Kt(R*On)),5.782-.117*R,.042+.013*Ie(R*On)],R=>.015*(1-.6*R),n,6,4),e&&z===-1||r&&!d||l==="sailor"){T("metal");let R=E+z*.017;v(R,5.613,.028,.02,.021,.026,Td,7,4),M(L=>[R+.033*Ie(L*Je),5.565+.052*Kt(L*Je),.028+.023*Ie(L*Je)],.008,ta,12,4),e&&v(R,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}T("hair");let A=(z,E)=>{let R=z*Je,L=Ie(R),D=1.671-.71*L+.103*Ys(0,1-ds(L)*2)+.031*Kt(5*R),F=E*D,U=.48+.55*Ys(0,-L),k=.5+.5*Ie(R*17+2.3*E+Kt(7*R+E*5)),C=.5+.5*Kt(On*Lh(1,E*1.32)),O=d?0:(.031*k+.022)*C*U*Ys(0,1-ds(E-.54)*3.12);return[(.364*h+O)*Kt(R)*Kt(F),5.771+(.517+O)*Ie(F),-.037+(.471+O)*Ie(R)*Kt(F)]};y(e?48:t.plain||d?22:36,10,A,(z,E)=>Si(b,(1.31-.41*E+.143*Kt(Je*17*z+E*3.1))*(.95+.19*Ie(Je*z))));let I=l==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let E of[-1,1]){w([E*.265,6.039,.198],[E*.353,5.957,.146],[E*.347,5.765,.148],[E*.289,5.664,.178],.078,[E,0,.47],b,.45,-E*.49),w([E*.257,5.982,.211],[E*.346,5.892,.203],[E*.316,5.831,.178],[E*.303,5.732,.217],.036,[E,0,.47],g,.58,-E*.38);for(let R=0;R<3;R++){let L=5.94+R*.077;w([E*(.267-R*.038),L+.01,.212],[E*.458,L+.079,.047],[E*.399,L+.021,-.218],[E*(.215-R*.065),L-.182,-.379],.088,[E,.23,0],R===2?g:b,.49,.39*E,R===2)}for(let R=0;R<4;R++){let L=.134+R*.286,D=Kt(L),F=Ie(L),U=E*D,k=.037*Kt(13*L+E),C=.043*Ie(17*L-E);e?(w([U*.327,5.757,-.396*F],[U*.434,5.604,-.519*F],[U*.264+C,5.481,-.376*F],[U*.266-.039,5.366+.035*R+k,-.286*F],.083,[U,0,-F],b,.328,.525*E),w([U*.244,6.172,-.231*F],[U*.457+C,6.015,-.548*F],[U*.446,5.793+k,-.578*F],[U*.291+.067,5.654+.025*R+k,-.41*F],.117,[U,.248,-F],b,.52,.671*E)):w([U*.259,6.093,-.228*F],[U*.478+C,5.918,-.638*F],[U*.406,5.606,-.518*F],[U*.261+.054,5.391+.039*R+k,-.313*F],.119,[U,.113,-F],b,.478,.596*E,R%2===1)}w([E*.237,6.017,.233],[E*.323,6.027,.251],[E*.406,5.873,.111],[E*.37,5.864,-.12],.069,[E,.153,.619],b,.539,E*.634),e&&w([E*.176,6.067,.216],[E*.221,6.129,.374],[E*.336,5.962,.168],[E*.393,5.936,.05],.089,[E,.153,.613],b,.524,E*.646)}let z=(E,R,L,D,F,U=.55,k=g,C=.21,O=[0,.65,1])=>w(...[E,R,L,D].map(([N,W,P])=>[f*N,W,P]),F,[f*O[0],O[1],O[2]],k,U,f*C,1);if(I){for(let E=-2;E<=2;E++){let R=E*.124,L=.04*E*E-.022*E;w([R,6.018-L*.32,.219-.027*E*E],[R*1.081-.084,6.395-L,.256],[R+.062,6.346-L*.74,-.322],[R*.22,6.072,-.458],.124,[R,1,.16],E===1?b:g,.62,-R*.76,1)}z([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,b,-.38),z([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),z([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),z([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,b,-.57),z([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||z([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,b,14,7);for(let E of[-1,1]){let R=E*f;for(let L=0;L<3;L++){let D=L/2;w([R*(.288-.156*D),5.983+.143*D,.141],[R*(.437-.172*D),6.175+.153*D,-.039],[R*(.363-.14*D),6.012+.23*D,-.359],[R*(.167-.163*D),5.817+.092*D,-.491],.131,[R*(1-D),.41+D,-.48],L===1?g:b,.619,-R*.55,L===1)}w([R*.253,6.125,-.194],[R*.201,6.082,-.482],[R*.006,5.912,-.549],[-R*.149,5.738,-.492],.126,[R*.59,.21,-1],b,.49,-R*.55,1)}z([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),z([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,b,.56,[-1,.682,.216]),z([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,b,.68,[0,1,.2]),z([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),z([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),z([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,b,-.24),z([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),z([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,b,-.37),z([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),z([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,b,-.25,[.823,.84,.44]),z([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),z([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,b,.5),t.plain||(z([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),z([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),z([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),z([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(I||r){v(0,6.056,-.469,.166,.173,.148,b);for(let E=0;E<4;E++){let R=E*On*.5+.219,L=(D,F,U)=>[D*Ie(R)-F*Kt(R),6.049+D*Kt(R)+F*Ie(R),-.46+U];w(L(-.131,-.086,.073),L(-.22,.196,.024),L(.108,.239,-.186),L(.135,-.065,-.097),.11,[-Kt(R),Ie(R),-1],g,.66,.424,1)}T("metal"),M(E=>[.177*Ie(E*Je),6.029+.149*Kt(E*Je),-.389+.063*Kt(E*Je)],.021,ta,16,5),T("hair")}}if(e&&!r){T("silk");let z=(E,R)=>{let L=Je*E,D=Ie(L),F=Kt(L),U=.382+.015*Kt(On*R)+.005*Kt(2*Je*R+.9*F);return[U*F,5.796+.134*D+.093*R+.036*F-.018*Kt(R*On+L*2),-.045+(U+.088)*D]};y(50,7,z,(E,R)=>Si("#992834",.73+.29*Kt(R*Je*1.8+3*Kt(8*E))+.19*R)),M(E=>z(E,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let E=0;E<2;E++){let R=L=>Dh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*E,5.41+.416*E,-.61],[.468+.18*E,5.212+.309*E,-.48-.19*E],L);y(5,10,(L,D)=>{let[F,U,k]=R(D),C=L-.5;return[F+.105*C,U+C*.123*(E?-1:.33)+.086*C*C*D,k+C*.096+.019*Kt(Je*L+D)]},(L,D)=>Si(E?"#862331":"#a62b32",.81+.29*Ie(L*Je+D*5)))}T("metal"),M(E=>[.268+.059*Kt(E*Je),5.692+.047*Ie(E*Je),-.466+.036*Kt(E*Je)],.013,ta,17,5),T("hair")}if(e&&r){let z="#222435",E="#4b3025",R="#802336";for(let O of[-1,1])w([.197*O,5.978,.226],[.359*O,5.819,.221],[O*.222,5.639,.254],[O*.331,5.367,.319],.07,[O,.21,.65],g,.621,.588*O,1),w([.231*O,5.951,.224],[.37*O,5.819,.196],[O*.251,5.558,.234],[O*.222,5.484,.352],.03,[O,.21,.65],b,.539,.318*O),w([.259*O,5.972,-.117],[.416*O,5.745,-.219],[.304*O,5.446,-.107],[.407*O,5.196,-.201],.141,[O,0,0],g,.55,.73*O,1),w([.221*O,5.95,-.184],[.482*O,5.688,-.312],[.29*O,5.388,-.361],[.474*O,5.256,-.408],.135,[O,0,-.6],b,.54,.554*O,1),w([.243*O,5.928,-.125],[.433*O,5.692,-.124],[.289*O,5.442,-.01],[.366*O,5.241,-.098],.078,[O,.093,.368],g,.58,.627*O,1),w([.294*O,5.815,-.134],[.439*O,5.652,-.241],[.359*O,5.376,-.129],[.471*O,5.277,-.207],.069,[O,0,.077],g,.54,.679*O,1);for(let O=-3;O<=3;O++){let N=.356*O,W=Kt(N),P=Ie(N),G=.12*Kt(17*N);w([.337*W,5.993,-.351*P],[.389*W+G,5.73,-.617*P],[.419*W+.12-G,5.448,-.536*P],[.356*W+.084-G,5.204+.068*Kt(19*N),-.381*P],.131,[W,0,-P],O%2?b:g,.571,.593,1),O%2&&w([W*.325,5.761,-.297*P],[W*.445+.13,5.628,-.627*P],[W*.462+.103,5.431,-.533*P],[W*.412-.065,5.247,-.53*P],.058,[W,0,-P],g,.607,.8,1)}w([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),w([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],b,.66,-.27),T("silk");let L=(O,N,W)=>{let P=Je*O,G=Kt(P),V=Ie(P);return[G*N,5.965+.052*G+.025*V+W,-.044+V*(N+.061)]};y(48,7,(O,N)=>L(O,.371+.018*Kt(On*N),-.049+.19*N+.014*Kt(N*On+Je*O)),(O,N)=>Si(R,.98+.26*Kt(O*9.4+N*12))),y(48,10,(O,N)=>{let W=y6(1-N*N),P=O*Je;return[.393*W*Kt(P),6.017+.369*N+W*(.052*Kt(P)+.025*Ie(P)),-.044+.454*W*Ie(P)]},(O,N)=>Si(z,.61+.77*N));let D=(O,N)=>{let W=O*Je,P=.5+.5*Ie(W*3-.19),G=.354+.355*N+.112*N*(1-P)-.23*N*N*P;return L(O,G,.072-.181*N+.151*N*N+.343*N**2.54*P)};T("leather"),y(72,12,D,(O,N)=>Si(z,.64+.52*N+.22*Ie(O*19))),M(O=>D(O,1),.025,E,84,7),T("silk"),M(O=>D(O,.998),.019,"#b98652",84,6),M(O=>D(O,.91),.006,ta,84,5),T("metal");let[F,U,k]=D(.012,.814);v(F,U,k+.012,.089,.098,.026,ta,10,5),v(F,U,k+.035,.067,.071,.018,"#163b48",10,5);for(let O=0;O<8;O++){let N=(P,G,V)=>[F+G*Kt(P),U+G*Ie(P),k+V],W=O*On/4;i.tri(N(W-.74,.021,.058),N(W+.74,.021,.058),N(W,O%2?.049:.09,.062),O%2?ta:Td)}v(F,U,k+.063,.02,.021,.017,"#34bcba",8,4),T("silk");let C=O=>Dh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],O);y(8,23,(O,N)=>{let[W,P,G]=C(N),V=2*O-1,Y=V*.117*(1-.17*Ie(53*N))*Kt(On*N)**.76;return[W+Y,P-.085*ds(Y)*4+.039*Kt(23*N)*Y,G+.62*Y]},(O,N)=>Si(us("#137e84","#7fc6b1",N*N),O<.5?.62:1.03)),M(C,O=>.01*(1-.92*O),"#deba73",21,5)}if(u){let z=(E,R)=>{let L=ds(E),D=1-R,F=(.335*D+.216*R+.028*Kt(On*R))*Kt(E*1.54),k=(5.424+.317*L**1.418+.025*Ys(0,1-ds(E)*13))*D+(5.221+.218*L**2)*R,C=.036+.326*Ie(1.515*E)+.042*Kt(R*On)-.054*R**3-.087*L*R;return[h*F,k,C]};y(e?36:20,7,(E,R)=>z(2*E-1,R),(E,R)=>Si(b,.79-.39*R+.1*Kt(68*E))),v(0,5.371,.212,.22,.135,.136,b,14,6);for(let E=-4;E<=4;E++){let R=E*.215,L=z(R,0),D=z(R,.37),F=z(R*.948,.767),U=z(R*.812,1);U[1]+=.017*Kt(E*7)+.025*ds(R)-.009,F[0]+=.021*Kt(E*7),U[0]*=.743,U[2]-=.017,L[2]-=.021,L[1]+=.008,D[2]+=.013*Kt(E*3.23),w(L,D,F,U,.064+.014*(1-ds(R)),[R*1.45,-.1,1-ds(R)],b,.487,.31,E%2===0&&e)}for(let E of[-1,1])w([.257*E,5.673,.005],[.341*E,5.548,-.064],[.278*E,5.422,.017],[E*.123,5.301,.223],.122,[E,-.436,0],b,.497,.23),w([.326*E,5.749,.106],[.354*E,5.589,.077],[.313*E,5.441,.209],[E*.112,5.321,.298],.077,[E,0,.431],b,.53,.49*E,1),w([.244*E,5.598,.153],[.312*E,5.535,.244],[.228*E,5.407,.329],[.071*E,5.282,.362],.071,[E,0,.58],b,.473,.453*E),w([.276*E,5.666,.125],[.376*E,5.578,.109],[.311*E,5.418,.256],[E*.134,5.274,.339],.073,[E,0,.433],b,.484,.69*E),w([.299*E,5.61,.186],[.291*E,5.53,.219],[.263*E,5.405,.34],[E*.107,5.286,.352],.059,[E,0,.717],b,.56,.63*E,1),w([.298*E,5.619,.155],[.299*E,5.568,.21],[.267*E,5.456,.292],[E*.231,5.439,.333],.041,[E,0,.7],b,.42,.221*E),w([.001*E,5.555,.355],[.053*E,5.558,.422],[.12*E,5.511,.388],[.204*E,5.474,.316],.047,[0,0,1],b,.661,.39*E,1),w([.009*E,5.548,.353],[.036*E,5.553,.407],[.125*E,5.507,.411],[.172*E,5.452,.329],.023,[0,0,1],b,.533,.56*E)}if(d){for(let L of[-1,1])w([L*.008,6.222,.14],[L*.091,6.045,.434],[L*.265,5.964,.34],[L*.275,5.672,.225],.093,[L*.41,.224,1],g,.607,.29*L,1),w([L*.048,6.154,.115],[L*.047,6.023,.432],[L*.236,5.928,.398],[L*.259,5.729,.259],.064,[L*.31,.29,1],b,.55,.59*L,1),w([L*.216,5.988,.196],[L*.299,5.757,.241],[L*.243,5.448,.271],[L*.346,5.214,.358],.088,[.47*L,0,1],b,.61,-.48*L,1),w([L*.251,5.946,.154],[L*.317,5.632,.297],[L*.236,5.451,.296],[L*.274,5.131+.066*L,.359],.062,[.41*L,0,1],g,.654,.48*L,1),w([L*.172,6.021,.178],[L*.264,5.848,.342],[L*.317,5.718,.345],[L*.234,5.443,.32],.038,[L*.327,0,1],g,.611,.481*L,1),w([L*.038,6.119,.21],[L*.079,6.049,.44],[L*.256,5.909,.397],[L*.247,5.823,.326],.024,[L*.4,.23,1],g,.646,.135);i.part("cloth","neck");let z=t.b?.culture==="roma"?"#412735":"#523650",E=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],R=(L,D,F=0)=>{let U=D*(E.length-1),k=Ys(0,Lh(E.length-2,Math.floor(U))),C=U-k,[O,N,W,P]=E[k].map(($,K)=>$*(1-C)+E[k+1][K]*C),G=P+(Je-2*P)*L,V=Ie(G),Y=(.038*Ie(G*7+D*4)+.021*Kt(G*4-D*5))*(1-D);return D>.9999?[0,6.371+F,-.07]:[(N+Y+F)*Kt(G),O+.024*V-.054*Ys(0,(D-.707)*3.4)*V,-.07+(W+Y+F)*V+.121*Ys(0,V)**3]};y(34,12,R,(L,D)=>Si(z,.58+.51*D+.129*Kt(L*41+4*D)+.09*Ie(L*17-D*6))),y(34,12,(L,D)=>R(L,D,-.039),()=>Si(z,.245));for(let L of[0,1]){let D=(F,U)=>R(L,F*.83333333,U);y(3,18,(F,U)=>D(U,-.04+.041*F),(F,U)=>Si(z,.22+.42*F)),M(F=>D(F,-.013),.027,Si(z,1.41),20,6),i.part("silk","neck"),M(F=>D(F,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Pl,sin:Le,cos:Oi,abs:ea,max:Nh,min:zh,acos:Ad,atan2:$a,hypot:Il,floor:b6}=Math,_6=Pl*2,Zs=i=>Nh(0,zh(1,i));function $e(i,t,e){let n=Zs((e-i)/(t-i));return n*n*(3-2*n)}function M6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function Cd(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*Zs((i-.296)/2.784):s;return i+a-(e?r*Zs((4.52-i)/1.47):0)}function w6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,Cd(a,t,l,c));let h=c&&a>.296&&a<3.08?1+t.rise/2.784:l&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(h!==1){let f=n.getX(r),u=n.getY(r)/h,d=n.getZ(r),p=1/(Il(f,u,d)||1);n.setXYZ(r,f*p,u*p,d*p)}}}function S6(i,t){let e={},n=[];function s(f,u,d,p,g){let b=e[f]=new Yr;b.name=f;let m=f.startsWith("forearm")||f.startsWith("hand")||f.startsWith("fingers"),T=f.startsWith("shin")||f.startsWith("foot");return b.userData.anchor=new lt(d,Cd(p,t,m,T),g),b.position.copy(b.userData.anchor),u&&b.position.sub(u.userData.anchor),(u||i).add(b),b.userData.index=n.length,n.push(b),b}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),l=s("hem",o,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let f of[-1,1]){let u=f<0?"-":"+",d=s("thigh"+u,r,f*.335,3.08,0),p=s("shin"+u,d,f*.35,1.668,.07);s("foot"+u,p,f*.36,.296,0);let g=s("upper"+u,a,f*.755,4.765,0);s("plate"+u,a,f*.66,4.785,-.014);let b=s("forearm"+u,g,f*.951,3.853,-.06),m=s("hand"+u,b,f*1.035,3.05,.122);s("fingers"+u,m,f*1.048,2.717,.154)}i.updateMatrixWorld(!0);let h=new Go(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function T6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,f,u){a[l]=t[h].userData.index,o[l++]=1-u,u>0&&(a[l]=t[f].userData.index,o[l++]=u)}for(let h=0;h<r;h++){l=h*4;let f=s.getX(h),u=s.getY(h),d=s.getZ(h),p=f<0?"-":"+",g=n[h]||(u>5.19?"head":ea(f)>.761&&u>2.43?"arm"+p:u<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",$e(4.96,5.39,u));break;case"torso":c("hips","chest",$e(3.19,4.01,u));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,$e(2.798,2.705,u));break;case"cape":u>4.56?c("chest","cape",$e(4.88,4.56,u)):u>3.88?c("cape","hem",$e(4.38,3.88,u)):c("hem","cape"+p,$e(3.88,3.09,u)*$e(.04,.53,ea(f)));break;case"scarf":d>-.93?c("chest","scarf",$e(-.29,-.93,d)):c("scarf","tip",$e(-.95,-1.97,d));break;case"arm-":case"arm+":{let b=g[3];if(u>4.35){let m=$e(.492,.81,ea(f))*$e(5.1,4.58,u);c("chest","upper"+b,Nh(m,$e(4.78,4.4,u)))}else u>3.45?c("upper"+b,"forearm"+b,$e(4.12,3.59,u)):c("forearm"+b,"hand"+b,$e(3.19,2.945,u));break}case"leg-":case"leg+":{let b=g[3];u>2.19?c("hips","thigh"+b,$e(3.154,2.72,u)):u>.82?c("thigh"+b,"shin"+b,$e(1.95,1.386,u)):c("shin"+b,"foot"+b,$e(.52,.214,u));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),$e(3.17,2.55,u));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new pr(a,4)),i.setAttribute("skinWeight",new Qt(o,4)),w6(i,e),delete i.userData.bones}var E6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],A6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function C6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Uh=new lt(1,0,0),kh=new lt(0,0,1),Cl=new lt,Ja=new ye,Rl=new ye;function R6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Il(t.y,t.z),lowLen:Il(e.y,e.z),highAngle:$a(t.z,-t.y),lowAngle:$a(-e.z,-e.y)}}function P6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:l,lowAngle:c}=r,h=i["thigh"+t],f=i["shin"+t],u=i["foot"+t],d=n.pitch*s,p=.291*Oi(d)+(d>0?.452:-.184)*Le(d)+n.lift*s;Cl.copy(h.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-Cl.x,b=d>0?.452:-.184,m=Cl.y-p,T=n.z-Cl.z+.291*Le(d)+b*(1-Oi(d)),y=Math.sqrt(g*g+m*m-.025*.025),v=zh(a+o-2e-4,Il(y,T)),M=$a(g,m)-$a(e*.025,y),x=$a(-T,y),_=x-Ad((a*a+v*v-o*o)/(2*a*v))+l,S=x+Ad((o*o+v*v-a*a)/(2*o*v))-c;Rl.setFromAxisAngle(kh,M).multiply(Ja.setFromAxisAngle(Uh,_)),h.quaternion.copy(i.hips.quaternion).invert().multiply(Rl),f.rotation.x=S-_,Rl.multiply(f.quaternion),u.rotation.set(d,e*n.yaw,0,"YXZ"),u.quaternion.premultiply(Rl.invert())}function I6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new lt,o=new lt,l=new lt(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(Uh,-Pl/2).multiply(Ja.setFromAxisAngle(kh,Pl/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(Uh,e?-1.583:-2.684).multiply(Ja.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Ja.setFromUnitVectors(o,a.normalize())),s.premultiply(Ja.copy(n).invert()),r.setFromAxisAngle(kh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function Rd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",l=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,h=new jt,f=new Ho(i,t);h.add(f);let u=M6(e),d=S6(f,u),p=R6(d),g=e.kind==="reach",b=e.kind==="stride";T6(i,d,u),i.computeBoundingSphere(),f.boundingSphere=i.boundingSphere.clone(),f.boundingSphere.radius+=1.42;let{hips:m,chest:T,head:y,scarf:v,tip:M,cape:x,hem:_}=d,S={},w=I6(d,n,a),A=h.userData;A.bones=d,A.stepScale=b?1.42:1,A.ground=0,A.trade=e.job,A.stride={value:0},A.gesture={value:0};let I=0;A.blink={get value(){return I},set value(F){I=Zs(F),t.userData.lids&&(t.userData.lids.value=I),f.morphTargetInfluences&&(f.morphTargetInfluences[0]=I)}};let z=s%2?1:-1,E=n?0:s*1.413;function R(F,U,k,C=0){let O=U/_6,N=O-b6(O),W=1-k,P=F+E,G=Le(P*(n?1.78:a?1.926:1.521)),V=Le(.813*P),Y=$e(.392,.93,V)-$e(-.25,-.87,V),$=z*(.61+.21*Oi(P*1.183))+.55*Le(.734*P-.43),K=Le(U),B=Oi(U+(n?1.306:-.18)),q=n?-Oi(U-.528):-Le(U-.127),Z=Oi(U*2-(n?.967:.51)),X=n?.228+.146*Z:.17+(a?.067:.095)*Z,H=q*k,et=W*$,at=.052+.008*G+(a?.007:.013)*(1-zh(1,ea($)));m.position.set((n?.054:a?.079:.105)*H+.113*et,m.userData.anchor.y-at*W-X*k*(b?1.24:1),W*(.015*G-.034)+.028*k*Z),m.rotation.set(.011*k*Z,(n?.204:a?.157:.133)*k*B+.127*W*z,-(a?.073:.044)*H-.031*et,"YXZ");let it=n?.239:o?.086:a?.011:.043,tt=(n?.482:a?.297:.367)*k*Oi(U+(n?1.504:-.142)),st=(n?.206:.166)*W*z;T.rotation.set(it*k+(r?.086:0)+.022*G+.019*k*Le(2*U-.21)+.067*C,-tt-st+W*(.057*Le(P*.83)+(n?.146:a?.092:-.125)*C),(a?.112:.091)*H-.006*et,"YXZ"),y.rotation.set(-it*k*.843-.018*G+.027*Oi(P*1.26)+(n?.162:a?.103:.031)*C,tt*.594+W*(.192*Y+.046*z-(n?.206:a?.142:-.113)*C),-.039*H+.043*W*Le(P*1.183-.139),"YXZ");let ht=(n?U:F*6)+E;v.rotation.set(.042*Le(F*2.2+E)+k*(.26+.094*Le(ht)),.066*Oi(F*2.81)+k*.14*K,-.072*Le(F*2.52)),M.rotation.set(.119*Le(F*2.6-.82)+k*.226*Le(ht-.93),.077*Le(F*2.33-.83)+k*.15*Oi(ht),.061*V),x.rotation.set(.041+.058*Le(P*1.9)+k*(.302+.087*Le(2*U-.61)),.046*Le(P*1.691)+.102*k*B,.042*H),_.rotation.set(.086+.087*Le(P*1.9-.86)+k*(.167+.142*Le(2*U-1.44)),.078*Le(P*1.67-.58)+.109*k*K,.054*H);for(let J of[-1,1]){let j=J<0?"-":"+";d["cape"+j].rotation.set(.117*Le(P*1.92-1.31+J*.83)+k*.174*Le(2*U-1.923+J),.108*Le(P*2.04+J*1.73)+.095*H,J*.061*Oi(P*1.615));let rt=J<0?N:(N+.5)%1;C6(rt,n?A6:E6,S);let ft=Le(Pl*Zs((rt-(n?.157:.555))/(n?.843:.445)));S.lane=l*W+k*(c+ft*(n?.065:a?.044:.079)),S.yaw=(n?.178:.127)*W+k*((n?.025:.08)+ft*.122),S.z=S.z*k*A.stepScale+W*z*J*(n?.242:a?.212:.097),b&&(S.lift*=1.32),P6(d,j,J,S,k,p);let dt=d["upper"+j],ut=d["forearm"+j],_t=d["hand"+j],yt=-J*k*Oi(U+(n?1.468:-.215))*(g?.661:1),At=J<0?Zs(A.gesture.value/2.5):0,It=At*(2-At)*(g?.836:1),Rt=W*(.168+.081*J*z+.032*Le(P*1.42+J*.51)),Dt=(n?.879:a?.383:o?.566:.494)*yt,Mt=(n?.054:a?.144:o?.13:.091)*k,bt=(n?1.207:a?.318:o?.364:.286)*k,Et=(n?.233:.045)*$e(.14,.83,yt),Nt=g?Nh(a?.097:.042,.067+.016*G+.092*k):(n?.089:a?.051:.071)+.024*G+(o?.101:.043)*k;dt.rotation.set((Rt+Dt+Mt)*(1-It)-1.08*It,-J*(.038+.141*k+.021*V),J*(Nt+.148*It+Et),"ZXY"),ut.rotation.set(-W*(.238+.075*z*J)-bt+.214*yt-1.061*It,J*(.048*W+.081*k),J*(.024+.042*It),"XYZ"),_t.rotation.set(.069+W*.049+.071*yt+.121*At+.071*W*Le(P*1.71+J),-J*(.108+.143*k+.097*W*Oi(P*1.63+J)),J*(.021+.163*At*Le(5.34*F+E))),d["fingers"+j].rotation.z=-J*(.138+W*(a?.064:n?.172:.12)+.054*G+(n?.91:.211)*k-.108*It),J<0&&C>0&&(dt.quaternion.slerp(w.upper,$e(0,.87,C)),ut.quaternion.slerp(w.elbow,$e(.22,1,C)),_t.quaternion.slerp(w.palm,$e(.31,1,C)),_t.rotation.x+=(o?.241*Le(7.22*F):a?.139*Le(3.223*F):.023)*C,d["fingers-"].rotation.z+=C*(n?1.12:-.223)),d["plate"+j].rotation.set(dt.rotation.x*.381,dt.rotation.y*.15,dt.rotation.z*.55)}}A.move=(F,U,k)=>{f.position.y=0,R(F,U,Zs(k/.48))},A.action=(F,U)=>{f.position.y=0,R(F,0,0,Zs(U))};let L=-1,D=0;return A.tick=(F,U,k=0)=>{f.position.y=U?-.19*ea(Le(k)):0,A.blink.value=$e(.101,.009,ea((F+E)%4.117-3.672));let C=F-L;L<0||C<0||C>.24?D=U?1:0:D=Zs(D+(U?5.48:-6.4)*C),L=F,R(F,k,$e(0,1,D))},R(0,0,0),{group:h,legs:[new jt,new jt],arms:[new jt,new jt]}}var L6={skin:["#cc8862","#e6b594","#a9683f","#7d4a2e","#4f2f22"],hair:["#4a2733","#1d1a22","#8a3d20","#c99a52","#b9bcc0"]};function Pd(){return yl(i=>Fh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:!1,rich:!0,look:3,quality:"ultra",...i}),L6)}function Fh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=yd();_d(c,i),vd(c,i);let h=Sd(c,i);Ed(c,i),xd(c,i);let f=c.finish();if(!t&&o==="gardener"){let p=f.userData.bones,g=f.attributes.position;for(let b=0;b<p.length;b++)p[b]==="head"&&g.setY(b,g.getY(b)-.104)}let u=Rd(f,bd(h),i),d=u.group;if(d.userData.trade=o,t){d.scale.set(l?.875:.956,1,l?.961:.99);let p=d.userData.bones.head;p.scale.set((l?.942:.96)/d.scale.x,l?.975:.969,.993),p.position.y-=l?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),b=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*b),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:l?.982:.961)}return u}var{PI:Kn,cos:Pn,sin:Xe,abs:Oh,max:Q7}=Math,Bn=2*Kn,Id="#e69842",Ll="#ffdc89",Dl="#ffefd8",Ld="#5de8db",D6="#a4bcff",Dd="#fd6040",io=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Qa=(i,t)=>new Tt(i).multiplyScalar(t);function Ud(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",u="head")=>i.part(f,u);function a(f,u,d,p){let g;for(let b=0;b<=u;b++){let m=b/u,T=[];for(let y=0;y<=f;y++){let v=y/f;if(T.push([d(v,m),p(v,m)]),y&&b){let M=g[y-1],x=g[y],_=T[y],S=T[y-1];i.quad(M[0],x[0],_[0],S[0],[M[1],x[1],_[1],S[1]])}}g=T}}function o([f,u,d],p,g,b=p,m=p,T=7){a(T,4,(y,v)=>[f+p*Xe(v*Kn)*Xe(y*Bn),u-b*Pn(v*Kn),d+m*Xe(v*Kn)*Pn(y*Bn)],(y,v)=>Qa(g,.45+.77*v))}function l(f,u,d,p,g){let b=new lt(...u).sub(new lt(...f)).normalize(),m=new lt(0,0,1).cross(b).normalize(),T=b.clone().cross(m);a(6,1,(y,v)=>{let M=new lt(...io(f,u,v)),x=d+(p-d)*v;return M.addScaledVector(m,x*Pn(y*Bn)).addScaledVector(T,x*Xe(y*Bn)).toArray()},(y,v)=>Qa(g,.74+.35*v))}function c(f,u,d,p,g,b=0){let m=Math.atan2(u[1]-f[1],u[0]-f[0]);a(n?2:4,n?5:8,(T,y)=>{let[v,M,x]=io(f,u,y),_=T*2-1,S=d*_*(.045+Xe(y*Kn)**.76)+b*Xe(y*Kn);return[v-S*Xe(m),M+S*Pn(m),x+.049*Xe(y*Kn)-.043*Oh(_)]},(T,y)=>new Tt(p).lerp(new Tt(g),y*y).multiplyScalar(.72+.37*T+.15*(T===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(u,d)=>{let p=Bn*u,g=.491+.02*d;return[h*g*Xe(p),5.956+.1*Pn(p)+.074*d+.021*Xe(p)**2,(g+.018+.023*Pn(p))*Pn(p)-.019]},(u,d)=>d===.5?Ll:Id),o([0,6.039,.531],.079,Id,.103,.033),o([0,6.042,.554],.053,e==="gem"?Ld:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let u=0;u<3;u++)c([f*.344,5.983,.239],[f*(.809-.095*u),6.287+.171*u,-.029],.071,D6,Dl,f*.033);r("silk","chest");for(let u=0;u<2;u++){let d=u?7:9;for(let p=0;p<d;p++){let g=p/(d-1),b=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*u],m=[f*((u?1.489:1.941)-.826*g+.293*Xe(Kn*g)),(u?3.551:2.96)+2.227*g,-1.66-.228*g-.158*u];c(b,m,u?.163:.217,u?"#447bb4":"#6296d8",u?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),o([f*.403,4.542,-.379],.144,Ll,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let u of[-1,1]){let d=[u*.263,6.137,-.042],p=[u*.523,6.496,-.128],g=[u*.396,6.875,-.168],b=[u*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,b,.058,.016,"#995439"),l(p,[u*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,T]of[g,b,p].entries()){r();for(let y=-1;y<2;y++){let v=.918+y*1.013+.17*Xe(2.6*m+s);c(T,[T[0]+u*.261*Pn(v),T[1]+.239*Xe(v),T[2]+y*.099],.093,"#19604c",f,.039*u)}(m===1||m===2)&&(r("metal"),l(T,[T[0],T[1]-.14,T[2]],.009,.008,Ll),o([T[0],T[1]-.168,T[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let u=Oh(f),d=.138-.014*u,p=[f*.129,5.994,.107-.063*u],g=[f*.308,6.971-.173*u,.163-.134*u],b=m=>{let T=io(p,g,.675);return[T[0]+d*Pn(Bn*m/6),T[1]-f*.021*Pn(Bn*m/6),T[2]+d*Xe(Bn*m/6)]};for(let m=0;m<6;m++){let T=u===1?["#2574a0",Ld,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=b(m),v=b(m+1),M=x=>io(x,p,.968);i.quad(M(y),M(v),v,y,[T[0],T[0],T[m%2+1],T[1]]),i.tri(y,v,g,[T[1],T[(m+1)%3],T[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",u=(g,b,m)=>[b*Xe(g),m+.039*Xe(4*g)*b+.097*b*Xe(g),.929*b*Pn(g)-.054],d=(g,b)=>{let m=Kn*b*.5;return u(Bn*g,.904*Xe(m),6.058+.531*Pn(m)+.088*Xe(Kn*b))},p=n?24:38;a(p,8,d,(g,b)=>Qa(f,.789+.32*Pn(b*Kn)+.069*Pn(9*Bn*g))),a(p*2,3,(g,b)=>u(Bn*g,.902-.569*b,6.058+.022*Xe(b*Kn)+.061*b),(g,b)=>Qa(Dl,.61+.173*Pn(p*Bn*g)-.22*b)),a(p,2,(g,b)=>u(Bn*g,.901+.013*Xe(b*Kn),6.056+.052*b),()=>Dl);for(let g=0;g<12;g++){let b=g*.382%1,m=.394+.462*((.62*g+.21)%1),T=.066+.021*Pn(g*5);a(8,1,(y,v)=>{let[M,x,_]=d(b+v*.19*T*Xe(y*Bn),m+v*.888*T*Pn(y*Bn));return[M*1.008,x+.021-.009*v,_*1.008]},()=>Dl)}}if(e==="reef"){let f=(u,d,p,g)=>io(io(u,d,g),io(d,p,g),g);for(let u of[-1,1]){let d=(p,g)=>f([u*.361,5.498+.251*p,.024],[u*(.669+.174*p),5.337+.517*p,.057],[u*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Oh(Xe(4*Kn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(Dd),g).multiplyScalar(.88+.18*Pn(8*Kn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Ll)}r();for(let u=0;u<5;u++)c([0,6.03,.34-u*.161],[0,6.563+.18*Xe(u*.879),.137-u*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(u,d)=>{let p=.207-.147*d;return[p*Pn(Bn*u),3.144+.19*d+.161*Xe(d*Kn)+p*Xe(Bn*u),-.166-1.164*d]},(u,d)=>Qa(t.skin,.8+.21*Xe(Bn*u))),r("silk","hips");for(let u of[-1,1])c([0,3.35,-1.266],[u*.592,3.64,-1.714],.176,t.skin,Dd,-.156*u)}}var{sin:_r,cos:Ka,PI:Vh}=Math,Bh=2*Vh;function kd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#49242c",c="#935129",h="#edb75d",f="#cc7837",u="#1a6868";i.part("leather","chest");let d=(g,b,m,T,y,v,M)=>[g+T*_r(M),b+y,m+v*Ka(M)],p=(g,b,m,T)=>{let y=b(0),v=m(0);for(let M=1;M<=g;M++){let x=b(M/g*Bh),_=m(M/g*Bh);i.quad(y,v,_,x,typeof T=="function"?T(M):T),y=x,v=_}};if(r){let g=(m,T=0)=>y=>d(0,3.32,-.599,.371+.122*m+T,m*.912,.242+.061*m+T,y);i.part("suede","chest");let b=t.plain?6:13;for(let m=0;m<b;m++)p(20,g(m/b),g((m+1)/b),T=>(m+T)%2?f:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?l:h);p(20,g(.995),g(1,-.029),f),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let T=m*2.4,y=-.647+.176*_r(T),v=.346*Ka(T),M=(_,S)=>[v*(.74+_*_*.92)+S*.078*_r(_*Vh),4.18+(.355+.151*_r(7*m))*_,y-.223*_*_+.074*Math.abs(S)*_r(_*Vh)],x=["#3a7b43","#66a13b","#85a04e"][m%3];for(let _=0;_<4;_++)for(let S of[-1,1])i.quad(M(_/4,S),M(_/4,0),M((_+1)/4,0),M((_+1)/4,S),S>0?x:new Tt(x).multiplyScalar(.66));if(!t.plain&&m%3===1){let[_,S,w]=M(1,0);for(let A=0;A<5;A++){let I=A*Bh/5,z=(E,R)=>[_+E*.087*_r(I+R),S+E*.087*Ka(I+R),w-E*.041];i.quad(z(0,0),z(.73,-.71),z(1,0),z(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(b,m,T,y,v,M)=>{let x=(_,S,w)=>[_*m,y+S*b,v+w*T];for(let _ of[-1,1])i.quad(x(_,-1,-1),x(_,-1,1),x(_,1,1),x(_,1,-1),M),i.quad(x(-1,_,-1),x(-1,_,1),x(1,_,1),x(1,_,-1),M),i.quad(x(-1,-1,_),x(-1,1,_),x(1,1,_),x(1,-1,_),M)};g(.452,.45,.225,3.833,-.592,o?u:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let b of[3.5,3.86,4.18])g(.028,.461,.262,b,-.59,h);for(let b=0;b<(o?3:1);b++){let m=o?.091:.184,T=y=>v=>[y,4.27+m+(b-1)*m*.65+m*Ka(v),-.547-b*m*1.51+m*_r(v)];p(12,T(-.531),T(.531),o?"#ffdba0":u);for(let y of[-1,1])p(12,T(y*.531),v=>T(y*.534)(0),h),p(12,T(y*.296),v=>{let[M,x,_]=T(.36*y)(v);return[M,x+.014*Ka(v),_+.014*_r(v)]},l)}}}var U6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Nd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,f="",u=(m,T="")=>{h=Math.max(0,U6.indexOf(m)),f=T};function d(m,T){let y=T;y.isColor||(l.has(y)||l.set(y,new Tt(y)),y=l.get(y));let v=m[0],M=m[1],x=m[2],_=m[3]??0,S=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(M*1e5),19349663)^Math.imul(Math.round(x*1e5),83492791),A=c.get(w)??-1;for(let z=A;z>=0;z=o[z]){let E=z*3;if(r[z]===h&&a[z]===f&&t[E]===y.r&&t[E+1]===y.g&&t[E+2]===y.b&&s[z*2]===_&&s[z*2+1]===S&&Math.abs(v-i[E])+Math.abs(M-i[E+1])+Math.abs(x-i[E+2])<1e-5)return z}let I=i.length/3;return c.set(w,I),o.push(A),i.push(v,M,x),t.push(y.r,y.g,y.b),s.push(_,S),r.push(h),a.push(f),I}let p=(m,T,y,v)=>{let[M,x,_]=Array.isArray(v)?v:[v,v,v];n.push(d(m,M),d(T,x),d(y,_))},g=(m,T,y,v,M)=>{Array.isArray(M)?(p(m,T,y,M),p(m,y,v,[M[0],M[2],M[3]])):(p(m,T,y,M),p(m,y,v,M))};function b(){let m=new Pe;m.setAttribute("position",new Qt(i,3)),m.setAttribute("color",new Qt(t,3)),m.setAttribute("uv",new Qt(s,2)),m.setAttribute("finishId",new Qt(r,1)),m.setIndex(n),m.computeVertexNormals();let T=m.attributes.normal.array;for(let y of c.values())for(let v=y;v>=0;v=o[v]){let M=3*v,x=0,_=0,S=0;for(let A=y;A>=0;A=o[A]){let I=3*A;a[v]!==a[A]||Math.abs(i[M]-i[I])+Math.abs(i[M+1]-i[I+1])+Math.abs(i[M+2]-i[I+2])>2e-5||T[M]*T[I]+T[M+1]*T[I+1]+T[M+2]*T[I+2]<.48||(x+=T[I],_+=T[I+1],S+=T[I+2])}let w=1/(Math.hypot(x,_,S)||1);e[M]=x*w,e[M+1]=_*w,e[M+2]=S*w}return T.set(e),m.userData.bones=a,m}return{part:u,tri:p,quad:g,finish:b}}function zd(i){let t=new Ws({side:on,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
varying float finishIdV; varying vec2 chart; varying vec3 restPoint;
`;e.vertexShader=n+`attribute float finishId;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   finishIdV=finishId; chart=uv; restPoint=position;`),e.fragmentShader=n+`uniform sampler2D portrait; uniform float lids;
`+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float k=finishIdV;
    if(k>8.5){
     vec2 f=vec2(chart.x,chart.y*.5+.5);
     // Retain drawn features where the whole head is only 15-30 pixels.
     float small=smoothstep(.014,.049,length(fwidth(chart)));
     vec3 paint=texture2D(portrait,f,-.95*small).rgb;
     if(lids>.001)paint=mix(paint,texture2D(portrait,f-vec2(0.,.5),-.95*small).rgb,smoothstep(.06,.88,lids));
     vec2 eyes=vec2(abs(chart.x-.5)-.163,chart.y-.484);
     float socket=length(eyes*vec2(8.,13.));
     float offset=abs(chart.x-.5);
     vec2 smile=vec2(offset*6.9,(chart.y-.219-1.36*offset*offset)*24.);
     float brow=1.-smoothstep(.29,1.,length(vec2(eyes.x*8.3,(chart.y-.594+.94*eyes.x*eyes.x)*24.)));
     float mouth=1.-smoothstep(.26,1.,length(smile));
     float detail=1.-smoothstep(.19,1.,socket);
     float accent=max(.74*brow,max(.97*detail,.966*mouth));
     paint*=(1.-small*accent)*(1.-.092*small);
     diffuseColor.rgb=paint;
    }
    if(k<.5||k>6.5&&k<8.5){
     vec3 q=restPoint;
     float fiber=(sin(q.x*438.+q.y*104.+q.z*194.)*sin(q.y*368.+q.x*75.));
     float grain=1.-smoothstep(.006,.026,length(fwidth(q)));
     diffuseColor.rgb*=1.+grain*.085*fiber+.025*sin(q.y*53.+q.x*68.+sin(39.*q.z));
    }`).replace("#include <opaque_fragment>",`
    vec3 eyeVector=normalize(vViewPosition);
    float edge=1.-max(0.,dot(normal,eyeVector));
    vec3 lamp=normalize(mat3(viewMatrix)*vec3(.45,.82,.32));
    float reflection=max(0.,dot(normal,normalize(lamp+eyeVector)));
    float sky=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
    float skin=float(k>8.5||abs(k-1.)<.5);
    float copper=float(abs(k-2.)<.5);
    float sheen=float(abs(k-7.)<.5||abs(k-4.)<.5||abs(k-3.)<.5);
    float ink=float(abs(k-6.)<.5);
    vec3 body=diffuseColor.rgb;
    outgoingLight=mix(outgoingLight,body*(.75+.24*sky),skin*.49+.055);
    if(k>8.5)outgoingLight=mix(outgoingLight,body,.24);
    vec3 glint=vec3(1.,.92,.68);
    outgoingLight+=copper*(glint*(.95*pow(reflection,31.)+.23*pow(reflection,6.))+.3*body);
    outgoingLight+=sheen*(body+.042)*pow(reflection,16.)*.38;
    outgoingLight+=(1.-ink)*mix(vec3(.21,.29,.42),vec3(1.,.87,.62),sky)*edge*edge*(.015+.125*sky+.18*copper);
    #include <opaque_fragment>`)},t}var{PI:ci,cos:In,sin:Be,min:so,max:tc,abs:Ul}=Math,pn=2*ci,Hh=new Map;function re(i,t=1){return typeof i=="string"&&(Hh.has(i)||Hh.set(i,new Tt(i)),i=Hh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var ji=(i,t,e)=>i+(t-i)*e,k6=(i,t,e)=>i.map((n,s)=>ji(n,t[s],e)),N6="#fff1d5",Oe="#f5ad4d",na="#ffea92",Es="#612d28",ia="#b35a32",Gh="#17152c",sa="#d3203d",Mr="#121a36",Fd="#61e2d2",z6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Od(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:a,rank:o,female:l,seed:c=0,skin:h,plain:f}=t,u=o>=2,d=a==="gardener"||a==="artisan",p=a==="sailor",g=r||t.draped,b=a==="watch",m=t.rugged,T=g&&a==="trader",y=T&&t.b.culture==="roma",[v,M,x,_]=s?[e,Mr,n,N6]:y?["#117e8b","#16244f","#ecb551","#fff6d6"]:z6[r&&a==="trader"?0:r&&a==="gardener"?1:(c*5+(t.b?.id||0)*3+t.i)%6],S=t.guest?.coat||v,w=b?"#25314c":M,A=s?Es:g?w:"#4f2c29",I=m?"#e8cab0":u?Oe:_,z=s?32:f?12:20,E=s?18:f?8:12,R=s||!f,L=(X="cloth",H="torso")=>i.part(X,H);function D(X,H,et=0,at=!1){let it=(st,ht,J=0)=>{let[j,rt,ft,dt,,ut=0,_t=0,yt=0]=st,At=J+_t*(.74*In(et*ht+1.7*j)+.32*In(3*ht-4*j)+.18*Be(5*ht+.9*j)),It=at&&j<2.87&&ut*Be(ht)<0?.88:1;return[ut+(rt+At)*Be(ht)*It,j+yt*In(ht),dt+(ft+At)*In(ht)]},tt;for(let st=0;st<X.length;st++){let ht=X[st],J=X[st-1],j=Array.from({length:H},(rt,ft)=>{let dt=pn*ft/H,ut=In(et*dt+1.7*ht[0]);return{p:it(ht,dt),v:1+.067*In(dt-.45)+so(.24,Ul(ht[6]||0)*7)*ut}});if(tt&&J[4])for(let rt=0;rt<H;rt++){let ft=(rt+1)%H,dt=tt[rt],ut=tt[ft],_t=j[ft],yt=j[rt],At=J[4];i.quad(dt.p,ut.p,_t.p,yt.p,[re(At,.978*dt.v),re(At,.978*ut.v),re(At,_t.v),re(At,yt.v)])}tt=j}return(st,ht,J=0)=>{let j=1;for(;j<X.length-1&&X[j][0]<ht;)j++;let rt=X[j-1],ft=X[j],dt=tc(0,so(1,(ht-rt[0])/(ft[0]-rt[0]||1)));return k6(it(rt,st,J),it(ft,st,J),dt)}}function F([X,H,et],at,it,tt,st,ht=8,J=4){let j=(rt,ft)=>[X+at*In(ft)*Be(rt),H+it*Be(ft),et+tt*In(ft)*In(rt)];for(let rt=0;rt<J;rt++){let ft=ci*(rt/J-.5),dt=ft+ci/J,ut=re(st,.67+.54*rt/J);for(let _t=0;_t<ht;_t++){let yt=pn*_t/ht,At=yt+pn/ht;rt&&i.tri(j(yt,ft),j(At,ft),j(At,dt),ut),rt<J-1&&i.tri(j(At,dt),j(yt,dt),j(yt,ft),ut)}}}function U(X,H,et){let at=X(0,0),it=X(0,1);for(let tt=1;tt<=H;tt++){let st=X(tt/H,0),ht=X(tt/H,1);i.quad(at,st,ht,it,typeof et=="function"?et((tt-.5)/H):et),at=st,it=ht}}function k(X,H,et=8){let at=(it,tt)=>X(H*tt*Be(it),H*tt*In(it));for(let it=0;it<et;it++){let tt=pn*it/et,st=at(tt,it%2?.67:1);i.tri(at(tt-ci/et,.298),at(tt,0),st,na),i.tri(st,at(tt,0),at(tt+ci/et,.298),Oe)}}function C(X,H,et){if(y){i.quad(X(-H,0),X(0,H),X(H,0),X(0,-H),[Oe,_,Oe,x]);return}for(let at=0;at<5;at++){let it=pn*at/5,tt=(st,ht)=>X(H*ht*Be(it+st),H*ht*In(it+st));i.quad(tt(-.43,.63),tt(0,0),tt(.43,.63),tt(.08,1),[et,x,et,et])}}L("skin","neck");let O=l?1.04:1.27;D([[4.82,.34,.267,0,re(h,.66)],[5.01,.197*O,.188*O,-.012,re(h,.84)],[5.225,.176*O,.17*O,-.017,re(h,.59)],[5.49,.204*O,.182*O,-.018,re(h,.67)],[5.59,.153*O,.148*O,-.013]],E),L();let N=l?.64:.693,W=l?.432:.494,P=b?.732:.697,G=s?e:S,V=D([[2.864,.263,.167,0,s?"#282549":w],[2.995,.472,.318,-.02,s?"#282549":w],[3.16,.499,.306,-.019,S,0,.008],[3.329,.512,.322,-.016,re(G,.71),0,.011],[3.516,W+.048,.323,-.01,G,0,.009],[3.72,W,.313,-.009,re(G,.8),0,.011],[3.82,W+.038,.342,0,G,0,.016],[3.891,W+.032,.339,.002,re(G,.71),0,.008],[4.085,N-.105,.355,.022,G,0,.014],[4.316,N-.037,.415,.052,G,0,.011],[4.501,N,.44,.05,re(G,1.07),0,.009],[4.708,P,.396,.019,G,0,.008],[4.865,P-.009,.303,-.011,G,0,.003],[4.932,.56,.267,-.01,G],[5.032,.245,.217,-.01,G],[5.066,.16,.15,-.01]],z,7),Y=s?3.95:g?4.075:4.253,$=(X,H)=>.053+(X-Y)*.56+.026*Be(5*X)+H,K=(X,H,et=.023)=>V(X,H,et);if(L("silk"),!d){let X=(H,et)=>{let at=ji(Y,s?4.774:4.889,H);return K((2*et-1)*$(at,0),at)};for(let H=0;H<6;H++)U((et,at)=>X(et,(H+at)/6),10,s?_:re(_,.87));for(let H of[-1,1]){let et=(at,it)=>{let tt=ji(Y-.094,s?4.728:4.866,at);return K(H*$(tt,it*(.26+.14*Be(ci*at))),tt,.041+.018*Be(ci*it))};for(let[at,it,tt]of[[0,.18,s?na:I],[.18,.76,s?n:w],[.76,1,s?Oe:x]])U((st,ht)=>et(st,ji(at,it,ht)),12,tt);if(s||u){L("metal");for(let at=0;at<4;at++){let it=3.871+at*.196;F(K(H*(.455+.145*at),it,.045),.039,.043,.031,Oe,6,3)}L("silk")}}}L("silk");let B=s?sa:g?x:w,q=D([[3.134,.646,.469,-.006,re(B,.62),0,.004,-.028],[3.245,.649,.451,-.006,B,0,.015,-.061],[3.346,.599,.422,-.009,re(B,.72),0,.013,-.027],[3.391,.59,.397,-.013,B,0,.013,.022],[3.515,W+.087,.381,-.012,re(B,.73),0,.009,.024],[3.576,W+.078,.372,-.012,B,0,.016,.017],[3.683,W+.04,.355,-.015,re(B,.86),0,.009,.008],[3.699,W-.005,.311,-.018]],z,8);L(g&&!s?"silk":"leather"),U((X,H)=>q(pn*X,3.39+.169*H-.082*Be(pn*X),.016),z,A);for(let X of[3.383,3.548])U((H,et)=>q(pn*H,X+.019*et-.082*Be(pn*H),.028),z,s?ia:Oe);L("metal");let Z=(X,H)=>q(X+.127,3.455+H-.082*Be(X+.127),.047);for(let X of[-1,1])U((H,et)=>Z(-.243+.486*H,X*(.083+.037*et)),4,Oe),U((H,et)=>Z(X*(.19+.053*et),-.118+.236*H),3,na);if((g||s)&&F(Z(0,0),.067,.078,.04,s?Fd:sa),g&&!s&&!d){L("silk");let X=(H,et)=>K(ji(-.715,.717,H)+.231*et,4.859-1.188*H,.081);for(let[H,et,at]of[[0,.22,_],[.22,.88,w],[.88,1,x]])U((it,tt)=>X(it,ji(H,et,tt)),15,at);if(T){for(let H of[-1,1]){let et=(at,it)=>[H*(.049+at*.478),3.469+.145*at+it*(.088+.094*at),-.491-.14*Be(at*ci)+.06*it*it];for(let at=-3;at<3;at++)U((it,tt)=>et(it,(at+tt)/3),5,at===2?Oe:x);U((at,it)=>[H*(.235*at+.18*it),3.45-at*.58,-.525-.11*at+.047*it],5,x)}F([0,3.455,-.543],.173,.154,.143,S)}}if(d){L("suede");let X=(H,et)=>K(et*(.556+.43*H**2),4.523-.846*H,.033);for(let H=-5;H<5;H++)U((et,at)=>X(et,(H+at)/5),10,H===-5||H===4?x:_);for(let H of[-1,1])U((at,it)=>K(H*(.334+.345*at+.178*it),4.499+.405*at,.029),5,re(_,.8)),F(X(.069,.733*H),.044,.045,.033,Es,6,3);C((H,et)=>K(H/.383,4.106+et,.054),.143,S)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(a))for(let X of[-1,1]){let H=(st,ht)=>K(X*(.334+.345*ht+.178*st),4.499+.405*ht,.029),et=a==="artisan"?.252:.516,at=st=>[H(st,1),[X*(.403+.081*st),4.957,.171-.041*st],[X*(.405+.081*st),4.992,.084-.026*st],[X*(.409+.081*st),5.006,-.031],[X*(.411+.081*st),4.973,-.133],[X*(.416+.077*st),4.904,-.232],[X*(.388+.071*st),4.709,-.365],[X*(.363+.071*st),4.482,-(et-.085)],[X*(.349+.071*st),4.138,-et]],it=at(0),tt=at(1);if(!d){let st=(ht,J)=>K(X*(.399+.28*ht+.178*J),4.534+.37*ht,.044);U(st,8,Es),F(st(.02,.5),.049,.048,.028,Oe,6,4)}for(let st=1;st<it.length;st++)i.quad(it[st-1],it[st],tt[st],tt[st-1],d?re(_,.8):Es)}if(s){L("leather");let X=(it,tt,st=0)=>K(ji(-1.204,.916,it)+.18*tt,4.79-1.181*it+.068*tt,.114+st);for(let[it,tt,st]of[[-1,-.812,ia],[-.812,.81,Es],[.81,1,ia]])U((ht,J)=>X(ht,ji(it,tt,J)),22,st);L("metal");for(let it of[-1,1])U((tt,st)=>X(.397+.149*tt,it*(.93+.272*st),.022),4,Oe),U((tt,st)=>X(.471+.073*it+.024*st,-1.15+2.3*tt,.024),6,na);for(let it of[.285,.612,.683,.754])F(X(it,0,.015),.029,.028,.027,Oe,6,3);L("silk");let H=(it,tt,st=0)=>[(it-.5)*(1.28+.18*tt)+.081*tt,4.878-tt*(1.442-.35*In(pn*it))-.116*In(pn*it),-.313-.319*tt-.082*Be(tt*ci)-.081*In(it*ci*6)*tt+.098*(it-.5)**2-st];for(let it=0;it<18;it++){let tt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let st=1;st<tt.length;st++){let ht=it===0||it===17?Oe:[Mr,e,e,n,Mr,Oe,n,Mr][st-1],J=(j,rt)=>H((it+j)/18,tt[st-1+rt]);i.quad(J(0,0),J(1,0),J(1,1),J(0,1),ht)}}L("metal");let et=(it,tt,st=.039)=>H(.5+it/1.37,.454-tt/1.61,st);U((it,tt)=>et((.36+.019*tt)*Be(it*pn),(.36+.019*tt)*In(it*pn)),32,Oe),k(et,.463),F(et(0,0,.059),.079,.076,.051,Fd),L("silk","chest");let at=D([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,sa,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,sa,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,sa,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],z,6);for(let it of[4.819,4.978])U((tt,st)=>at(pn*tt,it+.029*st+.052*Be(pn*tt),.017),z,"#fa5251");F([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),L("metal"),F([.314,4.837,.451],.163,.16,.08,Oe,12,5),F([.314,4.837,.5],.129,.127,.063,Mr,12,5),k((it,tt)=>[.314+it,4.837+tt,.569],.104),L("silk","scarf");for(let it=0;it<2;it++){let tt=(st,ht)=>[-.366-st*(it?.773:1.364)+.127*Be(st*8)+ht*Be(3*st)*.063,4.929-st*(it?1.15:.63)+Be(st*8+it*.51)*.169+ht*(.114+.068*st)-.087*st**8*(1-Ul(ht)),-.339-st*(it?1.543:1.92)+.041*ht*ht];for(let st=-3;st<3;st++)U((ht,J)=>tt(ht,(st+J)/3),26,ht=>ht>.88&&ht<.921?Oe:st===2?"#ff5961":it?"#9d1733":sa)}}else{L("silk");let X=m?I:g?w:x;D([[4.787,.311,.272,.018,X,0,.003,-.059],[4.84,.376,.459,.029,X,0,.009,-.039],[4.918,.425,.402,0,I,0,.007,-.022],[4.972,.39,.343,0,X,0,.005,-.029],[5.065,.284,.267,0,w],[5.084,.146,.138,0]],E,5)}for(let X of[-1,1]){let H=X>0?"+":"-",et="leg"+H,at="arm"+H,it="hand"+H;L("cloth",et);let tt=g&&!s||p||a==="porter",st=s?"#282549":g?w:re(w,1.34),ht=T?.318:tt?.261:.211,J=T?.34:tt?.289:.236,j=D([[.908,.153,.144,.004,Gh,.36*X],[1.117,.162,.181,.009,st,.36*X,.014],[1.301,.171,.185,.03,re(st,.61),.351*X,.006],[1.363,.198,.242,.051,st,.354*X,.021,.021],[1.436,.181,.202,.065,re(st,.76),.351*X,.013,-.013],[1.53,ht*.95,J,.057,st,.35*X,.019],[1.637,ht,J,.07,re(st,1.2),.35*X,.018,.022],[1.812,ht,J,.055,st,.35*X,.009],[2.096,ht+.027,J+.051,.027,re(st,1.17),.354*X,.013],[2.356,ht+.046,J+.068,-.009,st,.35*X,.017],[2.71,tt?.316:.282,tt?.339:.295,-.012,re(st,.78),.334*X,.021],[2.917,.264,.307,-.012,re(st,.62),.299*X,.013],[3.055,.23,.283,-.011,st,.293*X,.007],[3.184,.234,.296,-.009,st,.265*X],[3.259,.13,.179,0,null,.225*X]],E,7,tt);if(T&&R)for(let ot=0;ot<4;ot++){let vt=X*(.43+ot*.591);U((Q,ct)=>j(vt+X*(.047*ct+.052*Q),1.56+Q*1.18,.011),7,re(x,.64))}L(s?"suede":"cloth",et);let rt=s?.093:-.899,ft=s?2.47:y?1.946:T?2.26:d?2.43:u?2.22:2.74,dt=(ot,vt,Q=0)=>{let ct=ji(rt+(s?.39:.11)*vt**2,3.988-.147*vt,ot),pt=ji(3.291,ft+.109*In(3.63*ot+.64*X)-(s?.438:.098)*ot,vt),xt=j(X*ct,pt,.067+Q+.036*so(1,tc(0,(pt-2.45)/.25))),Ct=so(1,tc(0,(pt-3.136)/.155)),Ut=X*(.005+(.624-.094*Ct)*Be(ot*ci)),Gt=(.421-.089*Ct)*In(ot*ci),Lt=tc(0,so(1,(pt-2.825)*2.22)),qt=so(1,Ul(.5-ot)*2)**3,Xt=Lt+(1-Lt)*qt*tc(0,so(1,(pt-2.641)*3.01));return[ji(xt[0],Ut,Xt),pt,ji(xt[2],Gt+Math.sign(Gt)*Q,Xt)]},ut=s?19:f?9:14,_t=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let ot=0;ot<ut;ot++)for(let vt=1;vt<_t.length;vt++){let Q=(pt,xt)=>dt((ot+pt)/ut,_t[vt-1+xt]),ct=s?ot===0||vt===7?Oe:vt===8?n:Mr:d&&ot<ut*.36?vt===7?S:_:vt===7?x:vt===8?w:S;i.quad(Q(0,0),Q(0,1),Q(1,1),Q(1,0),[re(ct,.78),ct,ct,re(ct,.809)])}if(T&&R)for(let ot=0;ot<4;ot++){let vt=.086+.097*ot,Q=.59-.207*Be(ot*1.955);C((ct,pt)=>dt(vt+ct*.062,Q-pt*.113,.027),ot===0?1.06:.72,_)}if(s)for(let ot=0;ot<6;ot++){let vt=(2+ot*2)/ut;i.tri(dt(vt-.04,.854,.028),dt(vt,.681,.028),dt(vt+.04,.854,.028),ot%2?n:Oe)}L("leather",et);let yt=s?"#6a3026":b?"#402635":g?"#3c2530":"#63372c",At=s?ia:g?re(_,.69):x,It=X*.36,Rt=D([[.005,.162,.318,.134,Gh,It+X*.011],[.051,.177,.343,.143,Gh,It+X*.012],[.088,.179,.349,.15,re(yt,1.35),It+X*.011],[.117,.175,.345,.146,yt,It+X*.011],[.173,.17,.332,.138,yt,It+X*.017],[.225,.161,.28,.097,yt,It+X*.013],[.252,.16,.241,.062,re(yt,.81),It+X*.006],[.339,.151,.181,.002,yt,It,.007,.015],[.411,.176,.194,.006,re(yt,.68),It,.016,.018],[.487,.154,.166,-.013,yt,It,.008,.008],[.622,.16,.162,-.026,yt,It],[.907,.199,.207,-.021,yt,It],[1.08,.212,.219,-.009,re(yt,.82),It],[1.182,.218,.228,.007,yt,It],[1.239,.148,.157,.019,null,It]],E,5);if(s||u||T){let ot=D([[1.041,.213,.225,-.008,Es,It,.003,.044],[1.076,.243,.259,-.014,Oe,It,.002,.043],[1.107,.247,.26,-.013,yt,It,.004,.046],[1.25,.232,.249,.009,ia,It,.004,.042],[1.282,.223,.232,.022,Es,It,.004,.038],[1.28,.148,.147,.018,null,It]],E,5);U((vt,Q)=>ot(pn*vt,1.184+.026*Q,.009),E,ia)}if(d||s||b||p)for(let ot of[-1,1])U((vt,Q)=>Rt(pn*vt*2,.53+vt*.49+.052*Q+ot*.072*Be(4*ci*vt),ot<0?.012:.024),E*2,At);s&&(L("metal",et),F(Rt(X*1.29,.413,.016),.026,.067,.065,Oe),F(Rt(X*1.29,.413,.041),.018,.035,.036,Mr),k((ot,vt)=>Rt(X*(1.52+ot/.185),.885+vt,.038),.093)),L("cloth",at);let Dt=s?_:g?S:w,Mt=T?.296:d?.188:.213,bt=D(d?[[3.798,.176,.176,-.052,h,X*.966],[3.94,.175,.18,-.053,h,X*.942],[4.029,.18,.188,-.042,re(h,.75),X*.93],[4.067,.191,.196,-.041,w,X*.918,.003],[4.085,.23,.213,-.039,re(_,.86),X*.918,.007,.012],[4.14,.235,.222,-.039,_,X*.912,.012,.022],[4.204,.218,.214,-.039,re(x,.81),X*.902,.009,.013],[4.239,.222,.219,-.037,x,X*.891,.011,-.006],[4.275,.216,.214,-.03,re(S,.71),X*.884,.008],[4.372,.225,.229,-.024,S,X*.857,.012],[4.571,.222,.221,-.021,S,X*.817,.009],[4.709,.237,.253,-.017,S,X*.766,.008],[4.804,.202,.21,-.017,S,X*.71,.007],[4.864,.112,.149,-.019,S,X*.652],[4.895,0,0,-.014,null,X*.611]]:[[3.798,.176,.176,-.052,w,X*.966],[3.83,.192,.194,-.061,w,X*.956],[3.886,Mt,.211,-.071,g?x:w,X*.95,.012,.035],[3.955,Mt+.015,.231,-.068,re(Dt,.66),X*.943,.021,.049],[4.036,Mt+.062,.261,-.057,Dt,X*.934,.026,.058],[4.122,Mt+.028,.243,-.05,re(Dt,.87),X*.909,.022,.061],[4.269,Mt+.049,.247,-.041,Dt,X*.881,.02,.027],[4.499,.261,.253,-.028,Dt,X*.832,.018,.013],[4.683,.271,.274,-.019,re(Dt,.86),X*.782,.011],[4.812,.222,.202,-.019,Dt,X*.755,.006],[4.89,.135,.12,-.019,Dt,X*.649],[4.91,0,0,-.019,null,X*.583]],E,6);if(!d)for(let ot of[4.535,4.606])U((vt,Q)=>bt(pn*vt,ot+.047*Q+.053*Be(pn*vt*X),.009),E,s?Oe:x);if(s||b){L("leather",at);let ot=s?Mr:"#344362",vt=D([[4.521,.265,.256,-.016,ot,X*.835,.001,.023],[4.618,.326,.316,-.018,Oe,X*.805,.002,.031],[4.652,.342,.329,-.019,ot,X*.803,.003,.042],[4.744,.332,.298,-.023,n,X*.783,.003,.052],[4.834,.307,.262,-.031,ot,X*.726,.002,.043],[4.936,.217,.151,-.023,ot,X*.623,.001,.035],[4.963,.023,.043,-.004,null,X*.547]],E,3);L("metal",at),U((Q,ct)=>vt(Q*pn,4.775+.029*ct,.011),E,Oe);for(let Q=0;Q<9;Q++){let ct=X*(.152+.355*Q);U((xt,Ct)=>{let Ut=ct+X*(.3*Ct+.028*Be(xt*8)),Gt=.324+(Q%2?.026:.044)*Be(ci*xt*.8);return[X*(.8+.032*xt)+Be(Ut)*Gt,4.652-xt*(.082+.155*Be(Q*.366))-.046*Be(ci*Ct)*xt,-.019+Gt*In(Ut)]},3,Q%2?Oe:na)}}if(T&&R){L("silk",at);for(let ot=0;ot<4;ot++)C((vt,Q)=>bt(X*(.146+.395*ot+vt*.295),4.251+.096*In(ot*1.83)+Q*.079,.028),ot===1?1.23:.79,_)}let Et=d||p?h:s?n:w;L(d||p?"skin":s?"leather":"cloth",at);let Nt=D([[2.991,.111,.136,.124,w,X*1.039],[3.051,.129,.149,.119,s?Oe:x,X*1.035],[3.112,.129,.147,.106,Et,X*1.034],[3.346,.141,.16,.069,Et,X*1.018],[3.56,.173,.184,.003,re(Et,.88),X*.997],[3.642,.181,.191,-.027,re(Et,.93),X*.982],[3.71,.171,.183,-.04,re(Et,.97),X*.972],[3.798,.176,.176,-.052,null,X*.966]],E);if((s||u)&&(L("metal",at),U((ot,vt)=>Nt(pn*ot,3.597+.067*vt,.01),E,Oe),U((ot,vt)=>Nt(pn*ot,3.523+.023*vt,.01),E,Oe),U((ot,vt)=>Nt(X*(.96+.135*vt),3.117+.481*ot,.012),6,Oe),s))for(let ot=0;ot<3;ot++)F(Nt(X*1.55,3.223+ot*.113,.006),.022,.039,.039,na,6,3);let zt=s||b,Wt=zt?Es:h;L(zt?"leather":"skin",it),D([[2.704,.071,.127,.16,Wt,X*1.035],[2.779,.096,.17,.158,Wt,X*1.055],[2.904,.099,.167,.147,Wt,X*1.055],[2.999,.1,.133,.13,Wt,X*1.041],[3.073,.099,.123,.121,null,X*1.035]],s?10:7),s&&F([X*1.138,2.869,.134],.022,.066,.073,Oe,8,3),b||L("skin",it);for(let ot=0;ot<4;ot++){let vt=.274-.079*ot,Q=2.473+.029*Ul(ot-1)+.023*(ot===3),ct=b?Es:h;D([[Q,.007,.008,vt+.014,ct,X*.928],[Q+.031,.029,.03,vt+.014,ct,X*.946],[Q+.101,.032,.034,vt+.014,re(ct,.87),X*1.009],[2.717,.04,.04,vt,zt?Es:ct,X*1.048],[2.812,.037,.038,vt-.005,null,X*1.049]],s?7:5)}D([[2.636,.01,.012,.309,Wt,X*.922],[2.729,.045,.043,.322,Wt,X*.935],[2.824,.057,.051,.302,Wt,X*.973],[2.936,.051,.065,.231,null,X*1.033]],s?8:6)}}var{sin:ec,cos:ra,PI:kl,exp:F6,abs:Wh,min:ax,max:O6,sqrt:cx}=Math;function wr(i,t,e){return new Tt(i).lerp(new Tt(t),e)}function B6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:l}=i,c=s&&!t&&(i.job==="trader"||l%3===0),h=document.createElement("canvas"),f=t?768:i.plain?160:320;h.width=f,h.height=f*2;let u=h.getContext("2d"),d=(_,S,w)=>"#"+wr(_,S,w).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),b=d(n,"#210f1e",r?.58:.68),m=(_,S)=>"#"+new Tt(_).multiplyScalar(S).getHexString(),T=(_,S)=>{u.fillStyle=_,u.fill(new Path2D(S))};function y(_,S,w,A,I,z=1){u.save(),u.translate(S,w),u.scale(A,I);let E=u.createRadialGradient(0,0,0,0,0,1);E.addColorStop(0,_),E.addColorStop(1,_+"00"),u.globalAlpha=z,u.fillStyle=E,u.fillRect(-1,-1,2,2),u.restore()}let v=(_,S,...w)=>{let A=u.createLinearGradient(0,_,0,S);return w.forEach((I,z)=>A.addColorStop(z/(w.length-1),I)),A};function M(_,S,w,A,I){u.beginPath(),u.ellipse(S,w,A,I,0,0,kl*2),u.fillStyle=_,u.fill()}for(let _=0;_<2;_++){u.setTransform(f/1e3,0,0,f/1080,f/2,_*f),u.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),u.fillRect(-500,0,1e3,1080),y(m(e,1.35),0,665,370,440,.69),y(m(e,.66),0,883,186,85,.39);for(let w of[-1,1]){if(u.save(),u.scale(w,1),y("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&w>0&&M("#623038",249,655,5,5),y("#ffd59a",185,627,112,37,.16),y("#ffbe95",226,640,71,12,.27),t||!c&&l%4===0)for(let I=0;I<19;I++){let z=92+194*Wh(ec(712*I+w*18)),E=655+38*ra(69*I+w*19)+11*ec(I*4);M(p+"8a",z,E,1.8+I%3,2.5+I%2)}y("#672036",155,514,182,132,.34),y(p,160,527,113,74,.49),y("#fdb078",175,593,115,25,.44),u.translate((c?175:163)+(l%4-2)*3,558+(r?5:c?19:0)),u.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),u.rotate((t?-.023:c?-.115:(l%7-3)*.033)+(r?.09:0));let A="#291525";if(_)T(A,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),T(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let I="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";u.save(),u.clip(new Path2D(I)),u.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),u.fillRect(-130,-80,260,160),u.translate(-4,t?-1:c?2:6),M("#211325",0,0,49,53);let z=t?"#177780":o;M(v(-43,46,"#171023","#201629",z,d(z,"#ffdd69",.6)),0,0,43,48);for(let E=0;E<15;E++){let R=.32+E*.17;M("#ffe8a049",35*ra(R),39*ec(R),1.6,3)}M("#180f22",0,-4,26,32),y("#fcffe7",-13*w,-15,21,19,.55),M("#fff8e5",-15*w,-15,c?6:9,c?6:9),M("#fff3d4",23*w,17,4,4),u.restore(),T(A,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),T("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),T(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}u.restore(),u.save(),u.scale(w,1),u.translate(171,444+(w>0&&t?-14:0)+7*ec(l+3*w)),u.rotate(c?.18:t?.036:r?.12:.055*ra(l)),u.scale(c?.842:.99,c?.74:s?.89:1.53),T(b,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(T(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),T(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),u.restore()}if(y("#c3342d",0,709,86,49,.35),y("#ffebbe",-8,696,28,15,.63),T(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),y("#712234",0,749,43,21,.22),u.save(),u.translate(1,838+l%3*5),u.scale(s?.96:1.13,1),u.rotate(t?-.061:l%2?.038:-.022),c&&(u.rotate(-.064),u.scale(.91,1.21)),t||!c&&l%3===1?(T(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),T("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),T("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(T(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),T(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),T("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),y("#ffdeab",6,21,43,7,.53),y(p,-114,-20,14,15,.46),y(p,112,-24,14,15,.45),u.restore(),!s&&!a&&(r||i.job==="gardener"||l%3===2)){let w=d(n,"#2a1320",.46);if(T(w+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let A of[-1,1])u.save(),u.scale(A,1),T(w,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),u.restore()}}let x=new Fi(h);return x.colorSpace=Nn,x.anisotropy=4,x}function Bd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),l=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,h=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let f=n?72:t.plain?26:40,u=([d,p,g,b],m)=>{let T=2*kl*(m/f-.5),y=Math.sign(T)*kl*(Wh(T)/kl)**1.34,v=l*p*ec(y),M=6.28-.001*d+(o?265e-6*O6(0,d-854):0),x=(S,w,A,I)=>F6(-(((Wh(v)-S)/A)**2+((d-w)/I)**2)),_=(g+b)*.5+(g-b)*.5*ra(y);return ra(y)>0&&(_+=(o?.04:.02)*x(.205,647,.121,87)-.014*x(.161,551,.09,63)+.012*x(.127,468,.116,50)+.018*x(0,832,.117,55),_+=(o?.049:e?.064:.078)*x(0,696,.061,54)+.047*x(0,604,.043,126)+.018*x(.047,713,.021,25),_-=.008*x(0,903,.088,23)),[v,M,_,.5+(ra(y)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<h.length;d++)for(let p=0;p<f;p++){let g=(b,m)=>u(h[b],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return B6(t)}var{PI:Vn,sin:te,cos:Te,abs:Nl,sqrt:ux,max:Vd,min:dx,pow:zl}=Math,qe=2*Vn,Js="#d88937",Sr="#ffe09a";var ro="#ae1636",qh="#152547",Xh="#0c8289";function ps(i,t){return new Tt(i).multiplyScalar(t)}function Hd(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Gd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:l,job:c,east:h}=t,f=["plume","grove","gem","moss","reef"].includes(t.kind),u=!e&&r&&(c==="trader"||o%3===0),d=(u?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=wr(s,"#190f22",.31),g=wr(s,a?"#fff4e0":"#f09a63",e?.16:.083),b=!f&&(c==="gardener"||c==="sailor"&&h),m=!b&&!f&&r&&!e&&(h||o%2===1),T=e||o%2?1:-1,y=E=>i.part(E,"head");function v(E,R,L,D){let F;for(let U=0;U<=R;U++){let k=U/R,C=[];for(let O=0;O<=E;O++){let N=O/E;if(C.push([L(N,k),D(N,k)]),F&&O){let W=[F[O-1],F[O],C[O],C[O-1]];i.quad(...W.map(P=>P[0]),W.map(P=>P[1]))}}F=C}}let M=(E,R,L,D,F,U,k,C=12,O=7)=>v(C,O,(N,W)=>[E+D*te(Vn*W)*te(qe*N),R-F*Te(Vn*W),L+U*te(Vn*W)*Te(qe*N)],(N,W)=>ps(k,.55+.65*W));function x(E,R,L,D=10,F=5){let U,k;for(let C=0;C<=D;C++){let O=C/D,N=new lt(...E(O)),W=typeof R=="function"?R(O):R,P=new lt(...E(O+1e-4)).sub(new lt(...E(O-1e-4))).normalize();k||(k=Nl(P.y)<.93?new lt(0,1,0):new lt(1,0,0));let G=P.clone().cross(k).normalize();k=G.clone().cross(P).normalize();let V=Array.from({length:F},(Y,$)=>N.clone().addScaledVector(G,W*Te($*qe/F)).addScaledVector(k,W*te($*qe/F)).toArray());if(U)for(let Y=0;Y<F;Y++){let $=(Y+1)%F;i.quad(U[Y],V[Y],V[$],U[$],L)}U=V}}function _(E,R,L,D,F,U,k=p,C=.54,O=0){let N=V=>Hd(E,R,L,D,V),W=e?10:6,P=e?12:t.plain?5:7,G=[];for(let V=0;V<=P;V++){let Y=V/P,$=new lt(...N(Y+1e-4)).sub(new lt(...N(Y-1e-4))).normalize(),K=new lt(...U).cross($).normalize().applyAxisAngle($,O*(Y-.3)),B=$.clone().cross(K).normalize(),q=F*(.71+.33*te(Vn*Y))*zl(1-Y**2,.87);G.push([new lt(...N(Y)),K,B,q])}v(W,P,(V,Y)=>{let[$,K,B,q]=G[Math.round(Y*P)];return $.clone().addScaledVector(K,q*te(qe*V)).addScaledVector(B,q*C*Te(qe*V)).toArray()},(V,Y)=>{let $=Vd(0,Te(qe*(V-.033))),K=zl(Vd(0,Te((Y-.414-.095*te(qe*V))*7)),12);return ps(wr(k,g,$*(.088+.44*K+.17*zl(te(3*Vn*V),6))),(.72+.46*$)*(.66+.4*te(Y*Vn)))})}for(let E of[-1,1]){y("skin");let R=E*.392*d;if(M(R,5.61,.012,.077,.126,.091,n,9,6),M(R+E*.036,5.614,.058,.037,.087,.053,wr(n,"#9c3938",.41),8,5),e||r||c==="sailor"){y("metal");let L=R+E*.048;M(L,5.518,.076,.037,.039,.043,Sr,8,4),x(D=>[L+.053*Te(D*qe),5.445+.082*te(D*qe),.085+.025*Te(D*qe)],.01,Js,12,4),M(L,5.345,.082,.032,.058,.032,e?Xh:ro,7,4)}}y("hair"),v(e?40:24,10,(E,R)=>{let L=E*qe,D=Te(L),F=1.77-.79*D+.14*te(3*L),U=.015+R*F;return[.477*d*te(L)*te(U),5.756+.581*Te(U),-.044+.55*Te(L)*te(U)]},(E,R)=>ps(p,.7+.46*te(R*Vn)+.15*te(28*qe*E+4*R)));let w=e||r&&!m&&!b&&!f,A=e?17:t.plain?7:11;for(let E=0;E<A;E++){let R=1.266+(qe-2.532)*E/(A-1),L=te(R),D=Te(R),F=te(4.24*E+o),U=w?.46+.113*F+.055*Te(R*3):m?.033:r?.094:-.176+.076*F,k=[.269*L,6.127,.263*D-.056],C=(r?.533:.48)*d;_(k,[C*L,5.765,.61*D-.036],[C*L+.042*F,5.47-U*.63,.556*D-.113],[(.371+U*.24*F)*L+.19*F*U,5.442-U,.53*D-.14-.216*U+.053*F],(e?.135:.154)*d,[L,0,D],E%4===1?s:p,.61,.41*F)}for(let E of[-1,1]){let R=w?.173+E*.093:r?.12:0;_([E*.293,6.117,.209],[E*.47,5.91,.225],[E*.344,5.63,.238],[E*(.342+.034*T),5.567-R,.298],r?.096:.074,[E*.75,0,.68],s,.59,E*.59),r&&_([E*.398,5.937,.209],[E*.451,5.767,.143],[E*.394,5.59,.168],[E*.493,5.51-R,.265],.037,[E*.8,0,.6],p,.58,E*.7)}if(e){for(let E of[-1,1])for(let R=0;R<5;R++){let L=E*(.365+.014*R),D=.056-.083*R;_([L,5.983,D],[L+E*.101,5.718,D-.031],[L+E*.025,5.263,D-.032],[L+E*(.13+.051*R),5.195+.053*te(R*2.51),D-.171],.067,[E,.06,.46],R===2?g:s,.67,E*.964)}for(let E=0;E<8;E++){y(E===6?"metal":"hair");let R=5.741-E*.082,L=-.41-.028*te(E*.8);M(L,R,.247,.043,.065,.043,E===6?Sr:E%2?p:s,8,5)}y("metal"),M(-.394,5.084,.254,.035,.083,.031,Xh,9,5),y("hair")}let I=E=>[E[0]*T,E[1],E[2]];function z(E,R,L,D,F,U=p){_(...[E,R,L,D].map(I),F,[0,.18,1],U,.52,-.33*T)}if(u)for(let E=-5;E<=5;E++){let R=E*.207,L=te(R),D=Te(R),F=te(E*1.63);E===-3||E===2||_([.126*L,6.232,.127*D],[.43*L-.065,6.183,.522*D],[.482*L+.023,5.992,.48*D],[.449*L-.041,5.927-.09*L*L+.045*F,.435*D],E===3||E===-2?.135:.098,[L,.119,D],E%3?p:s,.618,.267*F)}else{let E=e?.005:b?.03:0;z([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+E,.259],.136,s),z([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+E,.336],.098),z([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+E,.18],.121,s),b||(z([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),z([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){M(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let E=0;E<7;E++){let R=E*qe/7,L=te(R),D=Te(R);_([0,6.19,-.32],[.45*L,6.26,.45*D-.32],[.383*L,6.688,.383*D-.32],[0,6.592,-.29],.159,[L,0,D],E%2?s:p,.53,1.35)}y("silk"),M(-.006,6.204,-.314,.351,.086,.355,ro,18,6),y("metal"),x(E=>[-.61+E*1.16,6.37-E*.244,-.29],.018,Js,2);for(let E=0;E<3;E++){let R=-.445+E*.06,L=6.143;x(D=>[R,L-D*(.284+.1*te(E*4)),.101],.006,Sr,2,4),M(R,L-.29-.1*te(E*4),.101,.023,.048,.023,Js,6,4)}for(let E=0;E<3;E++){let R=-.355-.126*E,L=6.084+.142*E,D=.156-.123*E;y("silk");for(let F=0;F<5;F++){let U=F*qe/5+E;M(R+.074*Te(U),L+.084*te(U),D,.069,.071,.042,E===1?"#ffcfb8":"#e13745",7,4)}y("metal"),M(R,L,D+.039,.046,.044,.045,Sr,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){y("hair");let E=wr(s,"#361926",.62);for(let R=-4;R<=4;R++){let L=R*.21,D=te(L),F=Te(L);_([.295*D,5.39,.355*F],[.31*D,5.34,.383*F],[.195*D,5.24,.347*F],[.21*D,5.181+.111*D*D+.012*Te(R*2),.218*F],.061,[D,0,F],E,.59,.21*R)}for(let R of[-1,1])_([R*.012,5.491,.407],[R*.051,5.505,.449],[R*.131,5.468,.413],[R*.165,5.427,.379],.034,[0,0,1],E,.56,.119*R)}if(b){y("suede");let E=(R,L)=>{let D=qe*R,F=.012+.96*L;return[F*te(D),6.646-.68*L+.081*Te(D)*L+.012*Te(D*11)*L,F*Te(D)]};v(44,9,E,(R,L)=>ps(L<.16?Js:"#e6b358",.891+.135*te(18*Vn*R)+.21*Te(9*Vn*L)));for(let[R,L,D]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,ro,.024]])x(F=>E(F,R),D,L,38,5)}if(!e&&!f&&!b&&!m&&(t.draped||l||c==="watch"||c==="sailor")){y("silk");let E=c==="watch"?qh:l?"#803941":c==="sailor"?ro:"#c3965c";v(24,9,(R,L)=>{let D=qe*R,F=.513+.049*te(L*Vn)+.018*Te(22*L+D*2)-.479*L**5;return[te(D)*F,5.946+.524*L+.046*te(D*2)*(1-L),Te(D)*F*1.094-.036]},(R,L)=>ps(E,.765+.375*te(22*qe*R/12+22*L)+.26*L)),y("metal"),M(0,6.031,.516,.094,.102,.036,Js,9,5),M(0,6.034,.543,.056,.076,.021,c==="watch"?ro:Xh,8,4)}e&&V6(i,y,v,x,M)}function V6(i,t,e,n,s){let r=(h,f,u)=>[h,f-.104*h+.036*u,u],a=(h,f)=>{let u=qe*h,d=.546+.029*te(f*Vn)-.074*f-.442*f**11;return r(d*te(u),6.008+.535*f,d*1.082*Te(u)-.046)};t("suede"),e(54,11,a,(h,f)=>ps(qh,.57+.63*f+.135*te(6*qe*h))),t("silk"),e(54,5,(h,f)=>{let u=h*qe,d=.558+.027*te(f*Vn);return r(d*te(u),5.983+.216*f+.02*te(u*3+2*f),1.109*d*Te(u)-.038)},(h,f)=>ps(ro,.55+.39*f+.24*te(10*f+te(h*qe*3))));let o=(h,f,u=0)=>{let d=h*qe,p=.5+.5*Te(3*d),g=Te(d),b=(1-p)**1.22,m=.23+.54*b,T=.135+.375*b,y=.507+m*te(f*1.72)+.091*te(Vn*f),v=.541+T*te(f*1.76)+.088*te(Vn*f),M=.48+.201*g+.07*te(3*d);return r((y+u)*te(d),6.036-.164*te(f*Vn)+f*f*(p*M-.044)+u*.4,(v+u)*g-.048)};t("leather"),e(84,10,o,(h,f)=>ps(f<.24?"#481e2d":qh,.58+.54*f+.24*Te(3*qe*h))),t("metal");for(let[h,f,u]of[[1,.029,Sr],[.945,.012,Js],[.91,.008,Js]])n(d=>o(d,h,.009),f,u,100,6);for(let h=0;h<68;h++){let f=h/68;if(Te(qe*3*f)<-.45||Nl(te(qe*f))<.19)continue;let u=o(f,.864,.012);s(...u,.012,.016,.012,Sr,5,3)}function l(h,f,u,d){t("metal"),s(h,f,u,.203*d,.212*d,.058*d,Js,22,8),s(h,f,u+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*Vn/4-.086,b=p%2?.131:.239,m=[h+d*b*te(g),f+d*b*Te(g),u+.083*d],T=[h,f,u+.124*d];for(let y of[-1,1]){let v=g+y*.671;i.tri(m,T,[h+d*.063*te(v),f+d*.063*Te(v),u+.078*d],y>0?Sr:Js)}}s(h,f,u+.132*d,.049*d,.049*d,.031*d,ro,10,7)}l(0,6.343,.67,.936);function c(h,f,u,d,p,g,b,m){let T=v=>Hd(h,f,u,d,v),y=(v,M)=>{let[x,_,S]=T(v),w=p*(.025+Nl(te(Vn*v))**.62)*M;return[x+w*Te(m),_+w*te(m)+.04*M*M,S-.062*M*M+.027*te(8*v)]};t("silk");for(let v of[-1,1])for(let M=0;M<31;M++){let x=M/31,_=(M+1)/31,S=.998-.54*zl(Nl(Te(M*2.1+v)),9),w=(I,z)=>y(I*(1-.106*z),v*z),A=wr(g,b,x**1.3);i.quad(w(x,0),w(_,0),w(_,1),w(x,S),[ps(A,1.25),A,ps(A,.74),ps(A,M%3?.89:.58)])}t("metal"),n(v=>{let M=y(v,0);return M[2]+=.01,M},v=>.018*(1-v)+.002,Sr,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:H6,sin:li,cos:$s,abs:Bl,max:jh,min:qd,acos:Wd,atan2:Vl,hypot:nc,floor:G6}=Math,W6=H6*2,oa=i=>jh(0,qd(1,i));function fi(i,t,e){let n=oa((e-i)/(t-i));return n*n*(3-2*n)}var jd=.754,Xd=jd*(3.08-.296),Yd=1.341,Zd=(i,t,e,n)=>t==="stride"?i+(n?Xd*oa((i-.296)/2.784):Xd):t==="reach"&&e?i-Yd*oa((4.52-i)/1.47):i;function X6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,Zd(a,t,l,c));let h=t==="stride"&&c&&a>.296&&a<3.08?1+jd:t==="reach"&&l&&a>3.05&&a<4.52?1+Yd/1.47:1;if(h!==1){let f=n.getX(r),u=n.getY(r)/h,d=n.getZ(r),p=1/(nc(f,u,d)||1);n.setXYZ(r,f*p,u*p,d*p)}}}function q6(i,t){let e={},n=[];function s(c,h,f,u,d){let p=e[c]=new Yr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),b=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new lt(f,Zd(u,t,g,b),d),p.position.copy(p.userData.anchor),h&&p.position.sub(h.userData.anchor),(h||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let h=c<0?"-":"+",f=s("thigh"+h,r,c*.335,3.08,0),u=s("shin"+h,f,c*.35,1.668,.07);s("foot"+h,u,c*.36,.296,0);let d=s("upper"+h,a,c*.755,4.765,0),p=s("forearm"+h,d,c*.951,3.853,-.06);s("hand"+h,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Go(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function j6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,f,u){a[l]=t[h].userData.index,o[l++]=1-u,u>0&&(a[l]=t[f].userData.index,o[l++]=u)}for(let h=0;h<r;h++){l=h*4;let f=s.getX(h),u=s.getY(h),d=s.getZ(h),p=f<0?"-":"+",g=n[h]||(u>5.19?"head":Bl(f)>.761&&u>2.43?"arm"+p:u<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",fi(4.96,5.39,u));break;case"torso":c("hips","chest",fi(3.19,4.01,u));break;case"scarf":d>-.93?c("chest","scarf",fi(-.29,-.93,d)):c("scarf","tip",fi(-.95,-1.97,d));break;case"arm-":case"arm+":{let b=g[3];if(u>4.35){let m=fi(.492,.81,Bl(f))*fi(5.1,4.58,u);c("chest","upper"+b,jh(m,fi(4.78,4.4,u)))}else u>3.45?c("upper"+b,"forearm"+b,fi(4.12,3.59,u)):c("forearm"+b,"hand"+b,fi(3.19,2.945,u));break}case"leg-":case"leg+":{let b=g[3];u>2.19?c("hips","thigh"+b,fi(3.25,2.72,u)):u>.82?c("thigh"+b,"shin"+b,fi(1.95,1.386,u)):c("shin"+b,"foot"+b,fi(.52,.214,u));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),fi(3.17,2.55,u));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new pr(a,4)),i.setAttribute("skinWeight",new Qt(o,4)),X6(i,e),delete i.userData.bones}var Y6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],Z6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function J6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var $6=new lt(1,0,0),Q6=new lt(0,0,1),Fl=new lt,K6=new ye,Ol=new ye;function t8(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:nc(t.y,t.z),lowLen:nc(e.y,e.z),highAngle:Vl(t.z,-t.y),lowAngle:Vl(-e.z,-e.y)}}function e8(i,t,e,n,s,r,a){let{upLen:o,lowLen:l,highAngle:c,lowAngle:h}=a,f=i["thigh"+t],u=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*$s(p)+(p>0?.452:-.184)*li(p)+n.lift*s;Fl.copy(f.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let b=e*(.36-r*s)-Fl.x-.025*e,m=p>0?.452:-.184,T=Fl.y-g,y=n.z*s-Fl.z+.292*li(p)+m*(1-$s(p)),v=qd(o+l-2e-4,nc(b,T,y)),M=Vl(b,T),x=Vl(-y,nc(b,T)),_=x-Wd((o*o+v*v-l*l)/(2*o*v))+c,S=x+Wd((l*l+v*v-o*o)/(2*l*v))-h;Ol.setFromAxisAngle(Q6,M).multiply(K6.setFromAxisAngle($6,_)),f.quaternion.copy(i.hips.quaternion).invert().multiply(Ol),u.rotation.x=S-_,Ol.multiply(u.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(Ol.invert())}function Jd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new jt,l=new Ho(i,t);o.add(l);let c=q6(l,e.kind),h=t8(c),f=e.kind==="reach",u=e.kind==="stride";j6(i,c,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:b,tip:m}=c,T={},y=o.userData;y.bones=c,y.stepScale=u?1.42:1,y.ground=0,y.trade=e.job,y.stride={value:0},y.gesture={value:0};let v=0;y.blink={get value(){return v},set value(S){v=oa(S),t.userData.lids&&(t.userData.lids.value=v),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=v)}};let M=s%2?1:-1,x=n?0:s*1.413;function _(S,w,A){let I=w/W6,z=I-G6(I),E=1-A,R=li(S*2.43+x),L=li(S*.97+x),D=$s(w+(n?1.354:-.068)),F=li(w),U=A*li(w+(n?1.14:.055)),k=n?.275+.125*$s(w*2-.926):.171+.091*$s(w*2-.511);d.position.set(.054*U+.037*E*M,d.userData.anchor.y-.024*E-k*A*(u?1.24:1),0),d.rotation.set(0,(n?.15:.115)*A*D,.038*U+.019*E*M,"YXZ"),p.rotation.set((n?.158:.032)*A+(r?.07:0)+.012*R,-(n?.393:.318)*A*D+E*(.092*M+.031*L),-.072*U-.024*E*M,"YXZ"),g.rotation.set(-(n?.126:.03)*A-.014*R+.023*$s(S*1.27+x),(n?.174:.156)*A*D+E*(.121*L-.052*M),.032*U+.025*E*li(S*1.6+x),"YXZ");let C=(n?w:S*6)+x;b.rotation.set(.047*li(S*2.2+x)+A*(.224+.068*li(C)),.066*$s(S*2.81)+A*.14*F,-.072*li(S*2.52)),m.rotation.set(.119*li(S*2.6-.82)+A*.226*li(C-.93),.077*li(S*2.33-.83)+A*.15*$s(C),.061*L);for(let O of[-1,1]){let N=O<0?"-":"+";J6(O<0?z:(z+.5)%1,n?Z6:Y6,T),u&&(T.z*=y.stepScale,T.lift*=1.32),e8(c,N,O,T,A,a,h);let W=-O*A*$s(w+(n?1.476:-.153))*(f?.672:1),P=O<0?oa(y.gesture.value/2.5):0,G=P*(2-P)*(f?.836:1),V=n?.955:.278,Y=(n?.817:.518)*W+(n?.346:.119)*A+.049*E,$=n?.156*fi(.19,.84,W):0,K=f?jh(e.job==="trader"?.061:.014,.021+.015*R+.03*A):.042+.031*R+.061*A;c["upper"+N].rotation.set(Y*(1-G)-1.13*G,-O*(.06+.134*A),O*(K+.146*G+$),"ZXY"),c["forearm"+N].rotation.set(-.047*E-V*A+.182*W-1.018*G,O*.04*E,O*(.016+.04*G),"XYZ"),c["hand"+N].rotation.set(.084+.052*W+.121*P,-O*.138,O*(.046*E+.139*P*li(5.34*S+x)))}}return y.move=(S,w,A)=>{l.position.y=0,_(S,w,oa(A/.48))},y.tick=(S,w,A=0)=>{l.position.y=w?-.19*Bl(li(A)):0,y.blink.value=fi(.101,.009,Bl((S+x)%4.117-3.672)),_(S,A,w?1:0)},_(0,0,0),{group:o,legs:[new jt,new jt],arms:[new jt,new jt]}}function $d(){return yl(i=>Yh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Yh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=Nd();Od(c,i),kd(c,i);let h=Bd(c,i);Gd(c,i),Ud(c,i);let f=c.finish(),u=Jd(f,zd(h),i),d=u.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),b=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*b),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return u}var Qd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],Kd=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],t2=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Zh(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],l=r[e[a+1]],c=r[e[a+2]];i.tri(o,l,c,s(o,l,c))}}function e2(i,t,e,n,s,r){Zh(i,Qd,(a,o,l)=>[t*(a-.169)*1.99,-1.76+o*3.08,l*2.25],(a,o,l)=>{let c=(a[1]+o[1]+l[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function n2(i,t,e,n,s,r){let a;for(let[o,l,c,h,f]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let u=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;u.push([t+l*Math.cos(p),o,e+(h+c+(h-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],u[d],u[p],f),i.tri(a[d],u[p],a[p],f)):i.tri(u[d],u[p],[t,o,e],n)}a=u}}function Hl(i,t,e,n,s,r,a){Zh(i,Kd,(o,l,c)=>[e+(c-2.25)*s*.78,n+(l-3.94)*s,t*(.035-o)*s],(o,l,c)=>o[1]+l[1]+c[1]>3*n+2.45*s?a:r)}function Gl(i,t,e,n,s,r,a){Zh(i,t2,(o,l,c)=>{let h=-o-.39;return s?[t*(.63+h*1.68),3.62+(l-4.07)*3.2+h,2.64+(c-3.91)*1.49-h*3.46]:[e+(c-3.91)*.91-h*.62,n+(l-4.07)*1.84+h*h*.54,t*(.39+h*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var oo={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in oo)oo[i]=oo[i].map(t=>new Tt(t));function i2(i,t,e,n,s,r,a){let[o,l,c,h]=oo[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(h,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function s2(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:oo[t][2]},s.uniforms.skyEdge={value:oo[t][3]},s.vertexShader=`varying vec3 shellPoint;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 shellPoint=position;`),s.fragmentShader=`uniform vec3 sunEdge,skyEdge; varying vec3 shellPoint;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 V=normalize(vViewPosition);
   vec3 N=faceforward(normal,-V,normal);
   float rim=1.-max(0.,dot(N,V));
   vec3 coat=diffuseColor.rgb;
   vec3 keyDir=normalize(vec3(.75,.68,.28));
   vec3 fringe=mix(skyEdge,sunEdge,smoothstep(-.55,.42,N.x+.26*N.y));
   float keyLight=dot(N,keyDir);
   float stroke=dot(shellPoint,vec3(15.,52.,18.))+2.4*sin(8.*shellPoint.z+shellPoint.y*2.);
   float brush=(.075*sin(stroke)+.044*sin(stroke*2.78))*(1.-smoothstep(.5,2.8,fwidth(stroke)));
   float spec=max(0.,dot(N,normalize(V+keyDir)));
   float skySpec=max(0.,dot(N,normalize(V+vec3(-.81,.65,.04))));
   outgoingLight=outgoingLight*.48+coat*(.14+.26*N.y+.52*max(0.,keyLight)+brush);
   outgoingLight+=coat*(vec3(.05,.09,.19)+.53*radiance);
   outgoingLight+=fringe*(.095*rim+.92*rim*rim*rim)*(.47+.53*smoothstep(-.6,.4,N.y));
   outgoingLight+=mix(sunEdge,vec3(1.),.58)*(.21*pow(spec,10.)+1.02*pow(spec,70.));
   outgoingLight+=skyEdge*.57*pow(skySpec,22.);
   #include <opaque_fragment>
  `)}}function r2(i,t,e,n,s){let[,,r,a]=oo[t.alien],o=5+t.id%6,l=(c,h)=>{let f=e+h*Math.cos(c),u=n+h*Math.sin(c);return[f,s(f,u)+.16,u]};for(let c=0;c<o*8;c++){let h=Math.PI*2*c/(o*8),f=Math.PI*2*(c+1)/(o*8),u=(d,p,g)=>{i.tri(l(h,d),l(f,d),l(h,d+p),g),i.tri(l(f,d),l(f,d+p),l(h,d+p),g)};u(4.24,.046,r),u(4.55,.033,a),c%4===0&&i.tri(l(h,4.1),l(f,4.1),l((h+f)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{sin:je,cos:cn,PI:Jh}=Math,Yi=2*Jh,As="#161431",aa="#334563",ms="#fff1c1",Zi="#edac39",Cs="#ffe890",hi="#4feafe",Wl="#fe4654";var Ji=[-1,1];function Xl(i,t,e,n="balanced"){let s=new i,r=new jt,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,h=t*2.4,f=[];function u(E=0,R=0,L=0){for(;f.length<s.p.length;)f.push(E,R,L)}let d=(E,R,L,D,F,U=F,k=F)=>s.part("ball",E,R,L,D,F,U,k),p=(E,R,L,D,F,U=F,k=F)=>s.part(o?"ball":"round",E,R,L,D,F,U,k);function g(E,R,L,D,F=D,U=c){let k=new lt(...R),C=new lt(...L).sub(k).normalize(),O=new lt().crossVectors(C,Math.abs(C.y)>.88?new lt(1,0,0):new lt(0,1,0)).normalize(),N=new lt().crossVectors(C,O),W=(V,Y,$)=>V.map((K,B)=>K+$*(O.getComponent(B)*cn(Y)+N.getComponent(B)*je(Y))),P=W(R,0,D),G=W(L,0,F);for(let V=1;V<=U;V++){let Y=W(R,V*Yi/U,D),$=W(L,V*Yi/U,F);s.tri(P,G,Y,E),s.tri(G,$,Y,E),P=Y,G=$}}function b(E,R,L,D=L,F=4){for(let U=1;U<R.length;U++){let k=(D-L)/(R.length-1);g(E,R[U-1],R[U],L+(U-1)*k,L+U*k,F)}}function m(E,R,L=.04,D=o?14:24){for(let F=0;F<D;F++){let U=F*Yi/D,k=(F+1)*Yi/D;s.tri(R(U,-L),R(U,L),R(k,L),E),s.tri(R(U,-L),R(k,L),R(k,-L),E)}}function T(E,R,L,D){d(As,E,R,L,D,D*1.26,D),d("#ffb243",E*1.055,R,L+D*.36,D*.82,D*.94,D*.84),d(As,E*1.09,R,L+D,.38*D,.81*D,.36*D),d(ms,E*1.11,R+.39*D,L+1.19*D,.24*D),u(3,R,.18)}let y=[];function v(E,R,L=c+2,D=!1){let F,U=new lt(1,0,0),k=R.map(([C,O,N])=>new lt(C,O,N));for(let C=0;C<R.length;C++){let[O,N,W,P,G=P,V=E]=R[C],Y=D?new lt(0,1,0):k[Math.min(R.length-1,C+1)].clone().sub(k[Math.max(0,C-1)]).normalize();U.addScaledVector(Y,-U.dot(Y)),U.lengthSq()<.001&&U.set(0,0,1).cross(Y),U.normalize();let $=new lt().crossVectors(Y,U),K=R[Math.max(0,C-1)],B=R[Math.min(R.length-1,C+1)],q=k[Math.max(0,C-1)].distanceTo(k[Math.min(R.length-1,C+1)])||1,Z=(B[3]-K[3])/q,X=[];for(let H=0;H<L;H++){let et=Yi*H/L,at=cn(et),it=je(et),tt=k[C].clone().addScaledVector(U,at*P).addScaledVector($,it*G),st=U.clone().multiplyScalar(at).addScaledVector($,it*P/Math.max(G,.001)).addScaledVector(Y,-Z).normalize();X.push({p:tt.toArray(),normal:st})}if(F){let at=function(it,tt,st){s.tri(it.p,tt.p,st.p,V);for(let{normal:ht}of[it,tt,st])et.push(ht.x,ht.y,ht.z)},H=s.p.length,et=[];for(let it=0;it<L;it++){let tt=(it+1)%L;R[C-1][3]&&at(F[it],F[tt],X[it]),P&&at(F[tt],X[tt],X[it])}y.push([H,et])}F=X}}function M(E,R,L,D,F,U=0,k=Zi){let C=(P,G)=>R.map((V,Y)=>V+(L[Y]-V)*P+(Y===1?F*4*P*(1-P):0)+(Y===U?G*D:0)),O=R,N=R,W=R;for(let P=1;P<=4;P++){let G=P/4,V=je(G*Jh),Y=C(G,V),$=C(G,0),K=C(G,-V);$[2]+=.042*V,P>1&&(s.tri(O,N,$,E),s.tri(N,W,$,k)),P<4&&(s.tri(O,$,Y,E),s.tri($,W,K,k)),O=Y,N=$,W=K}}let x=0;if(a==="velshari"||a==="skaari"){let E=a==="velshari",R=E?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],L=E?"#301559":"#151222",D=E?"#b495fc":"#c68644",F=["#f4432f","#fc5b1a","#b92443"][t%3],U=o?7:l?14:10;v(R,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],U);let k=E?2.08:2.29;v(E?R:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,k-.21,.292],[0,5.7,k,.34]],U);for(let C=0;C<7;C++){let O=3.55+C*.286,N=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][C];v(E?Zi:D,[[0,O+.01,N-.18,.213,.14],[0,O,N,.187,.081],[0,O+.076,N+.045,.133,.046],[0,O+.14,N+.037,0]],5)}v(R,[[0,5.65,k-.58,0],[0,5.73,k-.34,.37,.34],[0,5.76,k,.473,.44],[0,5.72,k+.36,.38,.34],[0,5.61,k+.63,.18,.21],[0,5.58,k+.72,0]],U),v("#b58253",[[0,5.71,k+.29,.36,.23],[0,5.64,k+.63,.31,.212],[0,5.54,k+1.02,.221,.153],[0,5.45,k+1.34,.112,.103],[0,5.35,k+1.41,.068,.096,L],[0,5.14,k+1.45,0,0,L]],8),v(E?L:"#502526",[[0,5.51,k+.28,.32,.16],[0,5.42,k+.65,.3,.105],[0,5.365,k+1.08,.218,.085],[0,5.39,k+1.39,0]],6);for(let C=0;C<6;C++){let O=(E?-.52:.09)+C*(E?.255:.184),N=[(C%2-.5)*.54,5.82+1.73*je(O),k-.24-1.92*cn(O)];M(F,[0,5.81,k-.23],N,.125,.066,1,E?Zi:"#8c2617"),M(Zi,[0,5.91,k-.23],N,.095,.04,0,F)}if(E)d(Zi,0,3.08,1.6,.3,.41,.17),u(),d(hi,0,3.08,1.69,.23,.321,.16),u(0,0,1.25);else{v(R,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let C=0;C<13;C++){let O=1.01-C*.39,N=1.15-C*.053;M(D,[0,3.28,O],[0,3.41+N,O-.45],.128,.09,1,L),C>3&&g(L,[0,3.02+C*.018,O],[0,3.03+C*.018,O-.084],.585-(C-4)*.051)}}u();for(let C of Ji){T(C*.414,5.86,k+.12,.142);for(let N=0;N<4;N++)M(E?"#3264aa":L,[C*.48,5.85,k],[C*.54,5.9-N*.214,k-.87+.097*N],.066,.02,1,E?hi:D);for(let N=0;N<(E?7:17);N++){let W=N/(E?7:17),P=1.34-W*(E?1.6:4.3),G=E?4.37-.85*W:5.73-3.4*W;M(E?"#9e2642":N%2?"#5b3b37":"#cc9063",[C*(.19+.29*W),3.28,P],[C*(.41+.27*W),G,P-1.26],.161,.23,1,N%2?L:D),E||(M(aa,[C*.45,3.43,P],[C*(.98-.46*W),G-.8,P-1.68],.214,.213,1,N%3?L:"#b88057"),M("#4279a7",[C*.65,3.32,P],[C*(1.16-.51*W),G-1.42,P-2.11],.198,.12,1,N%2?L:"#75423a"))}if(E&&p("#5f317b",C*.58,3.46,1.14,.281,.283,.324),b(L,[[C*.44,5.99,k-.08],[C*.51,6.04,k+.23],[C*.46,5.98,k+.42]],.056,.025),!E){for(let N=0;N<4;N++)g(ms,[C*(.32-.023*N),5.49,k+.45+.126*N],[C*(.31-.023*N),5.32,k+.5+.126*N],.061,0,3);p(aa,C*.67,3.37,.67,.34,.46,.46),d("#778bb4",C*.81,3.48,.64,.25,.37,.38),b(L,[[C*.14,3.51,-.51],[C*.77,3.22,-.51],[C*.7,2.73,-.51],[C*.23,2.39,-.51]],.09);for(let N=0;N<3;N++)m(Zi,(W,P)=>[C*.784,3.13+(.094+P)*je(W),-.74-N*.245+(.094+P)*cn(W)],.033,10)}if(b(E?Zi:L,[[0,3,1.58],[C*.58,3.55,1],[C*.68,3.35,.55],[C*.77,3.01,.44],[C*.6,2.61,.6],[0,2.41,.84]],E?.046:.093),u(),E)for(let N=0;N<(o?8:19);N++)d([hi,"#f682ce",Cs][N%3],C*(.764-.016*(N%7-2)**2),3+.24*je(N*7),.54-N%7*.286,.051+.025*je(N+1));u(0,0,.73);for(let N of E?[-1,1]:[-1]){let W=E?N*1.12:-.27,P=[C*.66,.148,W-.14];v(R,[[C*.48,2.96,W,E?.292:.428],[C*.58,2.63,W+.064,E?.339:.485],[C*.62,2.24,W+.29,E?.22:.364],[C*.67,1.81,W+.36,E?.158:.216],[C*.69,1.39,W+.11,.142,.14,L],[C*.7,1.02,W-.21,.1],[C*.69,.79,W-.29,.108],[...P,.095]],c+1);for(let G=0;G<5;G++){let V=G*.139;M(E?"#50357d":"#275983",[C*(E?.819:.93),2.948-V,W+V*.4],[C*(E?.85:1.04),2.681-V,W-.722+V*.557],.119,.082,1,G%2?L:D)}d(L,...P,.131,.135,.218);for(let G=-1;G<=1;G++)v(E?L:ms,[[...P,.094],[P[0]+G*.16,.133,W+.105,.068],[P[0]+G*.293,.051,W+.39,0]],4);E||v(As,[[...P,.083],[C*.49,.32,W-.04,.131],[C*.48,.49,W+.124,.09],[C*.5,.41,W+.31,0]],5),u(C*N,2.66)}let O=[C*1.09,2.62+C*(E?.1:.266),2.53];v(R,[[C*.45,3.38,1.31,.251],[C*.72,3.11,1.61,.169],[C*1.04,2.98,1.78,.19],[...O,.082]],6);for(let N=0;N<5;N++){let W=N*.185;M(E?"#345594":"#30638c",[C*1.166,2.96-.236*W,1.79+W],[C*1.309,2.79-.323*W,.946+W*1.64],.146,.069,1,N%2?L:D)}for(let N=-1;N<=1;N++){let W=O[0]+N*.164,P=O[1]+N*.128;v("#29172a",[[...O,.084],[W,P-.15,2.69,.081],[W,P-.43,2.76,.06],[W,P-.6,2.66,.046],[W,P-.54,2.42,0]],5)}u(E?C*2:0,3.6)}for(let C=-2;C<=2;C++){let O=[0,2.97,E?-1.54:-4.21],N=[C*.472,E?1.38+.48*C:1.81+C*.234,(E?-4.73:-5.85)+C*C*.194],W=E?["#382746","#a03959","#504688","#447dbc","#214b72"][C+2]:L;if(M(W,O,N,E?.158:.074,E?.469:.06,1,E?L:"#ab7252"),M(W,O,N,E?.19:.113,E?.469:.06,0,E?L:"#ab7252"),E){d(Zi,...N,.071,.098,.064);for(let P of Ji)d("#16b7b4",N[0]+P*.074,N[1],N[2],.063,.071,.067)}}u(7)}else if(a==="lumen"||a==="myco"){let E=a==="lumen",R=E?5:5.8,L=E?2.01:2.86,D=E?1.55:1.05,F=E?"#ffab2d":"#ff84b2",U=E?"#508ee1":"#7245ee",k=E?"#142e64":"#481267",C=E?"#6dbaff":"#ef72f8",O=(P,G,V)=>[G*cn(P),V,G*je(P)],N=o?12:l?24:18;x=E?.22:0;let W=[[0,R+D,C],[.31,R+.96*D,U],[.59,R+.81*D,U],[.83,R+.56*D,k],[.97,R+.27*D,k],[1,R,k],[.99,R-.064,C],[.76,R-.19,U],[.44,R-.45,F],[.21,R-.55,ms],[0,R-.63,F]];v(k,W.reverse().map(([P,G,V])=>[0,G,0,P*L,P*L,V]),N,!0),u(0,0,.28),m(C,(P,G)=>O(P,L+.018,R+G),.038,32),p(F,0,R-.51,0,.577,.36,.577),u(0,0,.92),E&&(v(F,[[0,R-.97,0,0],[0,R-.799,0,.565,.565,ms],[0,R-.599,0,1.083],[0,R-.326,0,1.552],[0,R-.14,0,1.764]],N,!0),u(0,0,1.04));for(let P=0;P<N;P++){let G=Yi*P/N,V=Yi/N;if(E){let $=(K,B)=>O(G+B*V,1.037*L*je(.265+K*.412),R+1.036*D*cn(.265+K*.412));for(let K=0;K<3;K++){let B=.5*(K%2);b("#c38b60",[$(K,B),$(K+.34,B),$(K+1,B+.5)],.018,.017,3),g("#c38b60",$(K+.34,B),$(K+1,B-.5),.017,.017,3)}u(0,0,.31)}let Y=O(G,L*.59,R-(E?.61:.44));if(b(E?"#704023":"#271032",[[0,R-(E?.96:.71),0],O(G,.49,R-(E?.846:.68)),Y,O(G-.134,L,R-.04)],.092,.022,4),g(k,Y,O(G+.134,L,R-.04),.041,.026,4),u(),d(E?Cs:hi,...O(G,L*.85,R-.26),.069),d(ms,...Y,.061),u(0,0,1.12),E){let $=P%2===0,K=o?8:14,B=q=>O(G+($?1:-1)*q*.39,1.45-q/K*.98+.22*je(q*.79),R-.22-q/K*(3.5+.65*cn(4*G)));if(o&&!$)continue;for(let q=0;q<K;q++)g($?Zi:Cs,B(q),B(q+1),.022,.018,3),q%4===1&&d(Cs,...B(q),.047);d(ms,...B(K),.074),u(6,G,.63)}else{let $=[O(G,1.69,.045),O(G,.81,.59),O(G+.31,.42,1.26),O(G+.7,.37,2.49),O(G+.71,.55,3.89),Y];v(P%3?k:"#752b72",$.map((K,B)=>[...K,[.04,.24,.19,.15,.114,.064][B]]),4),b("#391548",[$[4],O(G+.53,1.15,4.41),O(G+.44,2.29,5.63)],.085,.023,3),u();for(let K=0;K<4;K++)d(K%2?hi:C,...O(G+.37,.45+.26*cn(K*2),1.91+K*.92+je(G*3)),.058);u(0,0,.87)}}if(E){for(let P=0;P<3;P++)m(P===0?Cs:Zi,(G,V)=>O(G,1.14-P*.24+V,4.54-P*.24),.044);g(Cs,[0,4.52,0],[0,1.35,0],.046,.013);for(let P=0;P<5;P++)d(ms,0,4.19-P*.66,0,.126,.174,.126);u(0,0,.74)}else{v(k,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let P=0;P<6;P++){let G=P*Yi/6,V=1.11*cn(G),Y=1.11*je(G),$=.53+.7*(P%2);v(k,[[V,.03,Y,.134],[V,$,Y,.058],[V,$+.12,Y,.54,.54,U],[V,$+.25,Y,.396],[V,$+.354,Y,0]],7)}u(),m(C,(P,G)=>O(P,3.09+G,6.13+.39*cn(P)),.022,36),u(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let k=function(N,W,P,G,V,Y,$){let K=(X,H,et)=>[N+X*V*cn(G)+H*Y*je(G),W-X*V*je(G)+H*Y*cn(G),P+et*$],B=K(0,.48,-1.1),q=K(0,.63,-.18),Z=K(0,0,1);for(let X of Ji){let H=K(X,.09,.33),et=K(X*.92,.28,-.42),at=K(X*.9,-.11,-.43);s.tri(Z,H,q,X===1?L:R),s.tri(H,et,q,X===1?L:D),s.tri(q,et,B,L),s.tri(H,et,at,R),s.tri(et,at,B,As)}},E=a==="stone",R=E?"#403736":"#171529",L=E?"#846957":"#464456",D=E?"#c69866":"#838999",F=E?hi:Wl,U=E?2.08:3.92,C=E?1.51:1.14,O=E?1.04:.65;v(R,[[0,U,-2.15,0],[0,U,-1.39,C*.81,O*.68],[0,U,0,C,O],[0,U,1.04,C*.88,O*.85],[0,U,1.66,C*.48,O*.61],[0,U,1.82,0]],10);for(let N=-3;N<=3;N++){let W=N*.52,P=1-.047*N*N;for(let G=-4;G<=4;G++){if(!E&&G%2)continue;let V=G*.35+.106*(N%2);k(je(V)*C*P,U+cn(V)*P*O,N*.52,V,.36,.37,.54)}if(E){let G=U+O*P;g(L,[0,G,W],[0,G+.91-N*N*.053,W-.62],.26,0,5);for(let V of Ji)g(F,[V*.33,G,W],[V*.42,G+.41,W-.32],.096,0,4)}}u();for(let N of Ji)for(let W=-1;W<=1;W++){let P=[N*(E?1.59:2.84-.64*W*W),.075,W*(E?1.94:2.66)],G=[N*(E?1.44:1.98-.42*W*W),E?1.14:3.02,W*(E?1.45:1.96)],V=[N*.71,U-.27,W*.74],Y=[N*(E?1.37:1.49-.46*W*W),E?1.77:2.22,W*(E?1.32:1.58)],$=[N*(E?1.53:2.44-.55*W*W),E?.47:1.78,W*(E?1.64:2.31)];if(E){v(R,[[...V,.43],[...Y,.51],[...G,.352],[...$,.284],[...P,.338]],7);for(let[K,B,q]of[Y,G,$])k(K+N*.29,B,q,N*1.22,.464,.346,.454);for(let K=-1;K<=1;K++)g(L,[P[0]+K*.178,.19,P[2]],[P[0]+K*.25,.046,P[2]+.53],.148,0,5)}else{g(R,V,Y,.233,.141),g(L,Y,G,.172,.119),v(aa,[[...G,.1],[...G.map((K,B)=>K*.75+$[B]*.25),.224],[...$,.12],[...P,0]],6);for(let K of[Y,G,$])d(R,...K,.18);for(let K of[Y,G])d(Wl,K[0]+N*.156,K[1],K[2],.058,.08,.08)}u(N*(W?1:-1),E?1.98:2.28)}if(E){v(R,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let N=0;N<4;N++)k(0,2.84-N*.24,1.46+N*.437,0,.49-N*.074,.39,.44),g(L,[0,2.84-N*.24,1.46+N*.437],[0,3.56-N*.37,1.05+N*.43],.184,0);for(let N of Ji){v(R,[[N*.29,2,1.86,.319],[N*.41,1.67,2.42,.201],[N*.36,1.19,2.75,.114],[N*.31,.89,2.74,0]],6);for(let W=0;W<3;W++)k(N*(.69-.087*W),2.43-W*.137,1.54+W*.309,N,.26,.31,.343);d(As,N*.486,2.07,2.39,.141,.126,.243),u(),d(hi,N*.564,2.117,2.47,.081,.068,.124),u(0,0,.87)}}else{b(aa,[[0,U+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let N of Ji)for(let W=0;W<3;W++){let P=N*(.784+W*.125),G=1.08-.51*W;d(aa,P,U,G,.294),d(Wl,P+N*.16,U,G+.138,.131)}g(aa,[0,U,1.18],[0,U,1.87],.634,.53,12),g(As,[0,U,1.85],[0,U,1.89],.48,.48,12),m(D,(N,W)=>[(.486+W)*cn(N),U+(.486+W)*je(N),1.89],.03),p("#680620",0,U,1.79,.491,.491,.261),u(),p(Wl,0,U,1.98,.31,.31,.169),d(ms,0,U,2.13,.109),u(0,0,1.3)}}else if(a==="thal"){x=.16;let E=["#26285b","#343269","#263969"][t%3],R="#6c8ac9";v(E,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let L of Ji){for(let D=0;D<4;D++){let F=.179+D*.182;b(R,[[L*F,4.63-.378*F,1.13],[L*(F+.13),5.21-.543*F,.068],[L*(F+.24),5.58-.565*F,-.916],[L*(F+.059),5.22-.47*F,-1.84]],.041,.023,3),d(D%2?hi:"#f26eff",L*(F+.24),5.58-.565*F,-.916,.068)}u(0,0,.34),T(L*.549,4.03,1.207,.184),b(R,[[L*.18,3.95,1.539],[L*.664,4.19,1.23],[L*.945,4.26,.736]],.084,.044),u()}for(let L=0;L<8;L++){let D=L*Yi/8+.34,F=1.83-1.41*je(D),U=2.76+.54*cn(D*2),k=(W,P,G=0)=>[W*cn(D+G),P,W*je(D+G)],C=[[0,3.69,0],k(.86,3.44),k(1.63,3.05,.132),k(U,2.01+.71*F,.21),k(U+.69,F+.62,.33),k(U+.77,F+.22,.47),k(U+.48,F,.59),k(U+.05,F+.21,.71),k(U-.16,F+.52,.74)],O=C.map((W,P)=>[...W,[.46,.42,.349,.248,.172,.125,.096,.058,0][P]]),N=[O[0],O[1]];for(let W=1;W<O.length-1;W++)for(let P of[.23,.77])N.push(O[W].map((G,V)=>G*(1-P)+O[W+1][V]*P));N.push(O.at(-1)),v(E,N,c+1);for(let W=1;W<7;W++){let[P,G,V]=C[W],Y=.387-.048*W;d("#d58668",P,G-Y,V,Y*.54,Y*.27,Y*.56),d(W%2?Cs:hi,P+Y*.78*cn(D+.75),G+Y*.61,V+Y*.78*je(D+.75),.081-.007*W)}u(6,D,.23)}}else if(a==="arb"||a==="arch"){let E=a==="arb",R=E?"#878696":"#437abb",L=E?"#191933":"#275193",D=E?"#cb9754":"#8cefff",F=E?"#505775":"#508dd8";x=E?0:.147;let U=o?8:12;if(v(L,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],U,!0),v(E?As:R,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(R,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],U,!0),v(E?F:D,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),E){v(L,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],U,!0);for(let k=0;k<12;k++){let C=k*Yi/12;g(k%3===0?D:F,[1.049*cn(C),.124,.774*je(C)],[.553*cn(C),2.76,.425*je(C)],.034,.02,4)}}u(0,0,E?0:.33);for(let k of Ji){for(let N=0;N<5;N++){let W=4.35-.294*N;b(D,[[0,W-.24,.568-N*.036],[k*(.469-.056*N),W,.459-N*.032],[k*(.812-.09*N),W+.064,.104]],.029,.018,3)}if(b(E?Zi:hi,[[k*.627,4.47,.36],[k*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),E){for(let N=0;N<3;N++){let W=4.55-N*.306;v(N%2?As:F,[[k*.392,W-.093,0,.26,.35],[k*.773,W,0,.274,.51],[k*1.052,W+.06,0,.178,.374],[k*1.31,W+.41,.06,0]],7),b(D,[[k*.391,W-.118,.26],[k*.76,W+.053,.51],[k*1.31,W+.41,.06]],.047,.012)}v(As,[[k*.29,4.47,-.072,.332,.37],[k*.443,4.996,-.172,.151,.373],[k*.55,5.36,-.327,0]],6),b(D,[[k*.185,4.31,.471],[k*.405,4.88,.221],[k*.55,5.36,-.327]],.043,.024),b(D,[[k*.129,5.51,.53],[k*.398,5.77,.432],[k*.617,6.04,-.237]],.02,.063,4),d(F,k*.444,6.019,.058,.114,.262,.304),d("#131322",k*.236,5.892,.568,.207,.163,.121)}u(0,0,E?0:.71),d(E?Cs:ms,k*.241,5.911,.671,E?.061:.101,.054,.041),u(3,5.911,1.23);let C=E?[k*1.546,2.798+.31*k,.751]:[k*1.996,2.671,.56],O=[k*1.224,3.269,.123];v(L,[[k*.738,4.31,0,.229],[k*.976,4.166,0,.298],[...O,.169],[...C.map((N,W)=>.58*N+.42*O[W]),E?.297:.207],[...C,.142]],7),E&&v(L,[[C[0],1.338,.619,.302,.155],[C[0],C[1],.734,.225]],7),b(D,[[k*.966,4.274,.237],[k*1.28,3.26,.303],[C[0],C[1],.93]],.028,.016),d(R,...C,.173,.234,.16);for(let N=-1;N<=2;N++){let[W,P,G]=C;v(R,[[W+.066*N,P-.061,G+.081,.045],[W+.093*N,P-.249,G+.15,.039],[W+.117*N,P-.33,G+.201,.021]],4)}if(u(0,0,E?0:.531),E){if(k===1){g(As,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let N of Ji)v(D,[[1.55,4.666,.77,.061],[1.55+N*.319,5.066,.77,.083],[1.55+N*.217,5.466,.77,.067],[1.55+N*.386,5.917,.77,0]],5);u(),d(hi,1.55,5.218,.77,.136,.286,.136)}}else{v(L,[[k*.246,2.62,0,.271],[k*.334,2.18,0,.28],[k*.398,1.541,.12,.17],[k*.444,1.139,0,.204],[k*.516,.318,0,.111]],7),d(R,k*.514,.28,.114,.137,.127,.29),b(hi,[[k*.124,2.479,.221],[k*.51,1.51,.186],[k*.507,.379,.113]],.029,.016,3),u(k,2.59,.69);let N=(W,P)=>[(3.2+P)*cn(W),4.08+k*.946*cn(W)+.43*je(W),(2.95+P)*je(W)];m(Zi,N,.107,40),m("#74523e",(W,P)=>{let G=N(W,.104);return G[1]+=P,G},.096,40);for(let W=0;W<24;W++){let P=W*Yi/24;d(hi,...N(P,.134),.052),W%2===0&&g(D,N(P,.106),N(P,-.274),.028,.018,3)}u(k*5,4.08,.29)}}for(let k=0;k<4;k++)d(hi,0,4.143-k*.458,.556-.032*k,.087,.172,.067);u(0,0,.92)}else if(a==="choir"){x=.224;for(let E of Ji){let R=(L,D)=>{let F=4.98*L+(E<0?Jh:0);return[(3.48*L+D)*cn(F),3.79+(3.48*L+D)*je(F)*.79,.51*je(F*2)+.33]};for(let L=0;L<54;L++){let D=L/54,F=(L+1)/54,U=.225*(1-D*.83);s.tri(R(D,U),R(D,-U),R(F,U),"#ff8d2c"),s.tri(R(D,-U),R(F,-U),R(F,U),"#ffdf67")}}u(4,3.79,1.4),p(Cs,0,3.79,0,.48),p(ms,0,3.79,.242,.313),u(0,0,1.73);for(let E of Ji){let R=o?8:l?18:14,L=o?30:48;for(let D=0;D<R;D++){let F=D%4===0?Cs:E===1?hi:D%3===0?"#bc59fe":"#387cdf",U=(k,C)=>{let O=Yi*D/R+k*(E===1?4.03:-2.94),N=.141+k*3.38+C;return[N*cn(O),3.79+N*je(O)*.864,N*.37*je(2*O+k*4)]};for(let k=0;k<L;k++){let C=k/L,O=(k+1)/L,N=(D%4===0?.072:.034)*(1-.68*C);s.tri(U(C,N),U(C,-N),U(O,N),F),s.tri(U(O,N),U(C,-N),U(O,-N),F),k%9===0&&d(F,...U(C,.04),.044)}}u(E*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);u();let _=s.finish(),S=_.material.clone();S.flatShading=!1;for(let[E,R]of y)_.geometry.attributes.normal.array.set(R,E);let w={value:0},A={value:0},I={value:0},z={value:0};return _.geometry.setAttribute("motion",new Qt(f,3)),S.onBeforeCompile=E=>{Object.assign(E.uniforms,{stride:w,blink:A,gesture:I,clock:z,drift:{value:x},offset:{value:h}}),E.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+E.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float m=abs(motion.x), t=clock+offset, v=motion.y;
   float pulse=sin(2.7*t+position.y*1.9);
   radiance=motion.z*(.84+.23*pulse+.18*gesture);
   if(m==1.){
    float a=stride*motion.x;
    transformed.z+=a*max(0.,v-position.y);
    transformed.y+=max(0.,a)*.57*max(0.,1.-position.y/v);
   }else if(m==2.){
    transformed.z+=sign(motion.x)*stride*.47;
    transformed.y+=min(1.,gesture)*.22;
   }else if(m==3.){
    transformed.y=mix(position.y,v,blink);
   }else if(m==4.||m==5.){
    float a=sign(motion.x)*t*(m==4.?.91:.44);
    mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
    if(m==4.)transformed.xy=spin*(position.xy-vec2(0.,v))+vec2(0.,v);
    else transformed.xz=spin*position.xz;
   }else if(m==6.){
    float f=1.-smoothstep(.35,3.85,position.y);
    transformed.xz+=vec2(.24*sin(t*2.+v+position.y),.14*cos(t*2.+v))*f;
    transformed.y+=.16*cos(t*3.+v+position.x)*f;
   }else if(m==7.){
    transformed.x+=.14*sin(t*2.1)*max(0.,-position.z-1.);
   }else if(m==8.){
    transformed.xz*=1.+.14*sin(2.7*t);
    transformed.y+=.6*cos(2.7*t);
   }
   transformed.y+=drift*sin(1.67*t);
  `),E.fragmentShader=`varying float radiance;
`+E.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},_.material=S,_.castShadow=!1,r.add(_),r.userData={stride:w,gesture:I,clock:z,blink:A,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var ca=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new Tt(t),fog:new Tt(e),sky:new Tt(n),glow:new Tt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),ic=ca[0],o2=["104","405","210","540","012","074","620","746","081","502","018","041"],n8={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},$h=new Map;function i8(i,t,e){if(e===0||i===t)return ca[i];if(e===512)return ca[t];let n=(i*10+t)*513+e;if($h.has(n))return $h.get(n);let s=e/512,r=s*s*(3-2*s),a=ca[i],o=ca[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return $h.set(n,l),l}function a2(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=n8[i.id]||o2[(i.id*7+Math.floor(i.id/5))%o2.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function $i(i,t,e){if(!i?.culture)return ic;let{u:n,v:s,order:r}=i.zones??=a2(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return i8(r[1],r[c>0?0:2],h)}function c2(i){if(!i.culture)return"";let{order:t}=i.zones??=a2(i);return t.map(e=>ca[e].name).join(" \xB7 ")}var fe=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Qh={value:1},Ti={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},ql=10,Tr=512;function f2(i,t){if(!fe)return{value:null};let e=new Uint8Array(Tr*Tr*4*ql);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new zo(e,Tr,Tr,ql);n.wrapS=n.wrapT=Xi,n.magFilter=Mi,n.minFilter=Ui,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=Tr,r.height=Tr*ql;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,Tr,Tr*ql).data),n.needsUpdate=!0},s.src=i,{value:n}}var Kh=f2("textures/surface.jpg",[128,128,128,255]),t0=f2("textures/normal.jpg",[128,128,255,255]),la=`
#define PHOTO
precision highp sampler2DArray;
uniform sampler2DArray surfaces,reliefs;
vec3 photoBump=vec3(0.);
// two scales of the same photo hide the repeat
vec3 photo(vec2 uv,float layer){
 vec3 a=texture(surfaces,vec3(uv,layer)).rgb,b=texture(surfaces,vec3(uv.yx*.271+.37,layer)).rgb;
 return pow(a*2.,vec3(1.55))*mix(vec3(1.),b*2.,.42);
}
vec3 photoOne(vec2 uv,float layer){return pow(texture(surfaces,vec3(uv,layer)).rgb*2.,vec3(1.5));}
vec2 bump(vec2 uv,float layer){return texture(reliefs,vec3(uv,layer)).xy*2.-1.;}
vec3 natural(vec3 c,float keep){float l=dot(c,vec3(.25,.62,.13));return mix(vec3(l),c,keep);}
`,sc=i=>{i.uniforms.surfaces=Kh,i.uniforms.reliefs=t0},l2={};function h2(i){if(i.mat!==void 0)return i.mat;i.getHSL(l2);let{h:t,s:e,l:n}=l2,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=Ti.wood:t>.19&&t<.47&&e>.25&&n<.62?s=Ti.leaf:e<.22&&n<.6?s=Ti.rock:s=Ti.sand,i.mat=s}var u2=i=>["loft","guild"].includes(i)?Ti.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?Ti.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?Ti.wood:Ti.sand;function s8(){let i=_i.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
 #ifndef PHOTO
 {float l=dot(diffuseColor.rgb,vec3(.25,.62,.13));diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,.66)*.86;}
 #endif
 #include <normal_fragment_begin>`).replace("#include <common>",`#include <common>
 vec3 filmic(vec3 x){x*=.92;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 `).replace("#include <opaque_fragment>",`
 float skyward=.5+.5*dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz));
 vec3 sunlit=reflectedLight.directDiffuse*vec3(1.86,1.72,1.5);
 vec3 shaded=reflectedLight.indirectDiffuse*mix(vec3(.40,.37,.35),vec3(.58,.68,.86),skyward);
 outgoingLight=sunlit+shaded+totalEmissiveRadiance;
 #include <opaque_fragment>
 gl_FragColor.rgb=filmic(gl_FragColor.rgb);
 `).replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>",`
 #include <fog_fragment>
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 `))}var r8=`
varying vec2 at;
uniform sampler2D picture,zMap;
uniform vec2 pixel;
uniform float dusk,night,other,cost;
float depthAt(vec2 p){return .34/(1.00005231-texture2D(zMap,p).r);}
float luma(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){
 vec2 p=at,u=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
 vec3 c=texture2D(picture,p).rgb;
 vec3 n=texture2D(picture,p+v).rgb,s=texture2D(picture,p-v).rgb,w=texture2D(picture,p-u).rgb,e=texture2D(picture,p+u).rgb;
 float hi=max(luma(c),max(max(luma(n),luma(s)),max(luma(w),luma(e)))),lo=min(luma(c),min(min(luma(n),luma(s)),min(luma(w),luma(e))));
 vec2 along=normalize(vec2(luma(s)-luma(n),luma(e)-luma(w))+1e-5)*pixel;
 float jag=smoothstep(.06,.2,hi-lo);
 c=mix(c,.25*(texture2D(picture,p+along*.5).rgb+texture2D(picture,p-along*.5).rgb+texture2D(picture,p+along*1.2).rgb+texture2D(picture,p-along*1.2).rgb),jag*.75);
 float z=depthAt(p);
 if(z<420.&&cost>.5){
  float spin=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.28,shade=0.;
  float r=min(.055,1.35/z);
  // opposite pairs cancel the slope of the ground, so only real corners darken
  for(int i=0;i<6;i++){
   float a=spin*.5+float(i)*.5236,d=r*(.3+.7*fract(float(i)*.618+spin));
   vec2 o=d*vec2(cos(a)*pixel.x/pixel.y,sin(a));
   float f=z-depthAt(p+o),g=z-depthAt(p-o),q=f+g;
   shade+=smoothstep(.08,.8,q)*(1.-smoothstep(1.4,2.6,max(f,g)));
  }
  c*=1.-.6*shade/6.*(1.-smoothstep(150.,420.,z));
 }
 vec3 glow=vec3(0.);
 if(cost>.5)for(int i=0;i<8;i++){float a=float(i)*.785;vec2 d=vec2(cos(a),sin(a))*(i%2==0?5.:11.)*pixel;glow+=max(texture2D(picture,p+d).rgb-.8,0.);}
 c+=glow*.13;
 c=mix(vec3(luma(c)),c,1.04-.1*night);
 c=mix(c,c*c*(3.-2.*c),.22);
 // open the shadows so faces and lanes stay readable on a phone outdoors
 float dim=luma(c);c*=1.+(.55+.55*night)*exp(-dim*6.5);c+=vec3(.012,.014,.02)*(1.+night)*exp(-dim*9.);
 c*=mix(vec3(1.),vec3(1.035,1.,.965),(1.-night)*smoothstep(.2,.9,luma(c)));
 c*=1.04-.34*dot(p-.5,p-.5);
 gl_FragColor=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/255.,1.);
}`;function d2(i,t,e,n,s,r){s8(),i.info.autoReset=!1;let a=new gr(1,1,as),o=new Ni(1,1,{depthTexture:a}),l=new Ts,c=new mr,h=new ie,f=new le(new Ss(2,2),new zn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r,cost:Qh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:r8,depthWrite:!1,depthTest:!1}));return f.frustumCulled=!1,l.add(f),()=>{let{width:u,height:d}=i.domElement;!u||!d||((o.width!==u||o.height!==d)&&(o.setSize(u,d),h.set(1/u,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}var{PI:Ei,sin:ve,cos:be,floor:o8,abs:e0}=Math,ti=Ei*2,a8={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},p2=Object.fromEntries(Object.entries(a8).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),c8=Object.fromEntries(Object.entries(p2).map(([i,t])=>[i,new Tt(t[4]).multiplyScalar(2.2)])),rc=i=>p2[i];function l8(i,t,e,n,s,r){let a=be(s),o=ve(s),l=(v,M,x)=>[t+r*(a*v+o*x),e+r*M,n+r*(a*x-o*v)],c=(v,M,x,_,S,w,A,I,z=0)=>i.part(v,M,...l(x,_,S),r*w,r*A,r*I,s+z),h=(...v)=>c("box",...v);function f(v,M,x,_,S,w=S,A=S){if(S>.74)return c("ball",v,M,x,_,S,w,A);let I=[M,x+w,_],z=[M-S,x-w*.51,_+A],E=[M+S,x-w*.51,_+A],R=[M,x-w*.51,_-A];d(v,I,z,E),d(v,I,E,R),d(v,I,R,z),d(v,R,E,z)}let u=(v,M,x,_,S,w)=>c("cylinder",v,M,x,_,S,w,S),d=(v,M,x,_)=>i.tri(l(...M),l(...x),l(..._),v),p=(v,M,x,_,S)=>{d(v,M,x,_),d(v,M,_,S)};function g(v,[M,x,_],[S,w,A],I){let z=Math.abs(x-w)>Math.abs(M-S),E=(R,L,D,F)=>[R+(z?F:0),L+(z?0:F),D];p(v,E(M,x,_,-I),E(M,x,_,I),E(S,w,A,I),E(S,w,A,-I)),Math.abs(A-_)>Math.abs(w-x)+Math.abs(S-M)?p(v,[M-I,x,_],[M+I,x,_],[S+I,w,A],[S-I,w,A]):p(v,[M,x,_-I],[M,x,_+I],[S,w,A+I],[S,w,A-I])}function b(v,M,x,_,S,w,A,I=0,z=0,E=ti,R=20){let L=(D,F)=>{let U=(S+F)*be(D),k=(w+F)*ve(D);return[M+U*be(I)+k*ve(z)*ve(I),x+k*be(z),_-U*ve(I)+k*ve(z)*be(I)]};for(let D=0;D<R;D++){let F=D*E/R,U=F+E/R;p(v,L(F,A),L(F,-A),L(U,-A),L(U,A))}}function m(v,M,x,_=10,S=0){let w;for(let[A,I,z,E=0,R=0,L=1]of x){let D=[];for(let F=0;F<_;F++){let U=ti*F/_,k=I*(1+S*(ve(3*U+A*.13)+.5*be(5*U-A*.1)));D.push([v+E+k*ve(U),A,M+R+L*k*be(U)])}if(w)for(let F=0;F<_;F++){let U=(F+1)%_;I?p(z,w[F],w[U],D[U],D[F]):d(z,w[F],w[U],D[F])}w=D}}function T(v,M,x,_,S,w,A,I,z,E,R=0,L=!1){let D=(F,U,k=1)=>{let C=S+(w-S)*U/E,O=A+(I-A)*F/z,N=M*k*be(C)*ve(O),W=M*k*ve(C);return[N*be(R)-W*ve(R),v+N*ve(R)+W*be(R),M*k*be(C)*be(O)]};for(let F=0;F<E;F++)for(let U=0;U<z;U++){let k=L?.04:0;p((U+3*F)%5?x:_,D(U,F),D(U+1-k,F),D(U+1-k,F+1-k),D(U,F+1-k)),L&&(U*7+F*3)%4===0&&p(L,D(U+.14,F+.24,1.01),D(U+.33,F+.24,1.01),D(U+.33,F+.35,1.01),D(U+.14,F+.35,1.01))}}function y(v,M,x,_,S,w,A){p(w,[v-_,M,x],[v+_,M,x],[v+_,M+S,x],[v-_,M+S,x]);for(let I=0;I<6;I++){let z=E=>[v+_*be(E),M+S+_*ve(E),x];d(w,[v,M+S,x],z(I*Ei/6),z((I+1)*Ei/6))}A&&b(A,v,M+S,x+.03,_,_,_*.13,0,0,Ei,8)}return{part:c,box:h,post:u,orb:f,tri:d,panel:p,spar:g,halo:b,loft:m,shell:T,arch:y}}function n0(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.alien,[f,u,d,p,g]=rc(h),b=c8[h],{part:m,box:T,post:y,orb:v,tri:M,panel:x,spar:_,halo:S,loft:w,shell:A,arch:I}=l8(i,e,n,s,r,a),z=c==="heart",E=c==="shed",R=o8(e0(ve(e*.131+s*.817))*4),L=z?17:E?7:l?14:8+R*1.41,D=z?24:o?10:7,F=[-1,1],U="#fffce4",k="#ffbd55",C=new Tt("#ffdb82").multiplyScalar(2.1),O=(P,G,V=0)=>{for(let Y=0;Y<P;Y++){let $=Y*ti/P+V;G(ve($),be($),Y,$)}};if(t.wet||h==="thal"){y(u,0,.12,0,8.3,1.07);for(let P of F)for(let G of F)T(u,5*P,-2,5*G,1.65,5,1.65)}else y(u,0,-1.25,0,8,3.7);function N(P,G=E?3:1.72){if(o){T(u,0,2.05,P-1.78,G*2,3.6,3.51);for(let V=0;V<6;V++){let Y=($,K)=>[G*be($*Ei/6),3.86+G*ve($*Ei/6),P-K];x(d,Y(V,0),Y(V+1,0),Y(V+1,3.47),Y(V,3.47))}I(0,.42,P,G,3.44,u,p);for(let V of F)_(p,[V*G,.36,P+.08],[V*G,3.94,P+.08],.22),_(b,[V*.31,1.9,P+.07],[V*.31,3,P+.07],.072);T(f,0,.31,P+.47,G*2+.9,.59,1.66)}}function W(P=5.65){w(0,0,[[.4,P+1.4],[1,P+.5,d],[5.2,P*.81,u],[6.12,P+.4,p],[6.51,P+.4,g],[7,0,d]],D),N(P+.5)}switch(h){case"velshari":{let V=function($,K,B,q){return[$*B,P+K*B*.2+q,K*B]};W();let P=z?15:L+1,G=z?9:8.25;w(0,0,[[6,4],[7,2,f],[P,1.24,d]],D),m(o?"round":"ball","#198eaa",0,P,0,4,4,4),O(z?37:o?9:4,($,K,B)=>{let q=1.03*ve(B*2.46),Z=be(q),X=$*Z,H=K*Z,et=4.73+1.64*e0(be(B*1.9));o&&v(B%2?"#64a978":"#acce86",3.65*X,P+3.65*ve(q),3.65*H,.88,.82,.89),_(B%3?k:b,[3.54*X,P+3.54*ve(q),3.54*H],[et*X,P+et*ve(q),et*H],.18)});let Y=z?64:o?24:16;O(Y,($,K,B,q)=>{let Z=ve(q+ti/Y),X=be(q+ti/Y),H=(at,it)=>V($,K,at,it),et=(at,it)=>V(Z,X,at,it);if(x("#6984a9",H(G,-.65),H(G,.65),et(G,.65),et(G,-.65)),x("#c2d4ff",H(G,.65),H(G-1,.65),et(G-1,.65),et(G,.65)),x(u,H(G,-.65),H(G-1,-.65),et(G-1,-.65),et(G,-.65)),o){let at=it=>V(ve(q+ti/Y*.68),be(q+ti/Y*.68),G+.07,it);x(C,H(G+.07,-.4),H(G+.07,.27),at(.27),at(-.4))}B%(Y/8)||_("#b4ceff",H(3.7,0),H(G,0),.107)});for(let $ of F)(z||l)&&w($*5.37,-3,[[.45,2],[P*.59,1.2,d],[P+.4,.71,p],[P+1,.91,b],[P+5.4,0,p]],6);if(z)for(let $ of F){S("#a2d2ff",$*8,14+$*7,2,3.47,3.47,.051,.24,.35),T(p,$*8,14+$*7,2,2,.8,.89);for(let K of F)_(f,[$*8,14+$*7,2],[$*8+3.33*K,14+$*7,2-.8*K],.035)}break}case"lumen":{let P=z?18:L+2,G=z?12:8.78;(z||l)&&(A(P-1,G*.73,"#384796","#c080da",.16,1.56,0,ti,z?28:12,z?6:3,0,b),S(C,0,P+.44,0,G*.75,G*.75,.131,0,1.54,ti,36)),w(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[P-3,1.35,f],[P,4,U]],D),N(4.3),m(o?"round":"ball",C,0,P,0,3.6,2.32,3.6);let V=z?36:o?11:5;O(V,(Y,$,K,B)=>{let q=P-4.7+1.85*be(B*3+R),Z=.7+.3*ve(B*7),X=[0,P+1,0];for(let et=1;et<=4;et++){let at=B+et*.135,it=[G*et*.25*ve(at),P+1+1.9*ve(Ei*et*.25)+(q-P-1)*et*et/16,G*et*.25*be(at)];if(_(U,X,it,.053),o&&et<4&&(z||et===2)&&v([f,d,b][(et+K)%3],...it,.67*Z,.95*Z,.67*Z),z||et===4){let tt=2*Ei/V;_("#ffc3c9",it,[G*et*.25*ve(at+tt),it[1]+1.85*(be((B+tt)*3+R)-be(B*3+R))*et*et/16,G*et*.25*be(at+tt)],.031)}X=it}let H=Math.max(1,q-1.8-e0(be(K*4))*6);_(p,X,[X[0]*.97,H,X[2]*.97],.049),o&&v(C,X[0]*.97,H,X[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let P=h==="stone",G=z?4:l?3:L>10?2:1,V=5.25,Y=1+G*V,$=P?8.23:7.9,K=5.79;for(let B=0;B<G;B++){let q=1+V*B,Z=$-B*(P?.14:.71),X=K-B*.47;if(w(0,0,[[q-.6,Z,u,0,-1,.68],[q+2.48,Z-.24,B%2?u:d,0,-1,.68],[q+2.82,Z-.09,f,0,-1,.68],[q+V-.57,Z-.6,B%2?d:u,0,-1,.68],[q+V-.55,0,f,0,-1]],8,.042),T(u,0,q+2.17,X-.97,Z*1.52,4.97,2.94),T(f,0,q,X+.38,Z*1.74,.52,2.96),P)for(let H of F){let et=H*3.52;if(I(et,q+.32,X+.58,2.26,1.44,"#ff9639","#6e3823"),o){I(et,q+.32,X+.65,1.65,1,C);for(let at=-1;at<=1;at++)_(u,[et+at*1.45,q+.3,X+.71],[et+at*1.45,q+3.1,X+.71],.107);_(u,[et-2.22,q+1.71,X+.74],[et+2.22,q+1.71,X+.74],.109)}}else{for(let H=-2;H<=2;H++){let et=Z*.274*H;I(et,q+.32,X+.58,Z*.105,2.42,H%2?C:"#ff9039")}if(o||l){let H=Z*.61;_(u,[H,q,X+1.65],[H,q+6.74,X+1.65],.105),M(p,[H,q+6.73,X+1.65],[H+2.9,q+5.64,X+1],[H,q+4.76,X+1.65])}}}if(P){for(let q of F)_(u,[q*1,1,7.45],[q*1,Y+4,5.5],.16),_(p,[q*3,Y,1],[-q*.88,Y+5,1],.24);T(p,0,Y+5,1,3,.67,1.23);let B=Y*.69+1.3;T(u,0,B,6.49,1.78,3.22,1.39),T(C,0,B,7.21,1.34,1.26,.14)}else w(0,0,[[Y-.69,$-G*.73],[Y+1,4.39,d,-1,-1],[Y+3+R,0,f,-2,-2]],7,.1);N(7.41,P?1.22:1.39);break}case"myco":{let G=function(V,Y,$,K,B){let q=B?D:8;w(V,Y,[[.32,K*.72],[$*.27,K*.39,u],[$*.61,K*.2,d,.4],[$*.83,K*.43,f],[$*.92,K*.84,d],[$,K,u],[$+.31,K,b],[$+K*.24,K*.66,"#873ed9"],[$+K*.34,0,u]],q,.073),B&&o&&O(z?24:9,(Z,X,H,et)=>{let at=[Z*1.92,$*.58,X*1.92],it=[Z*4.26,$*.84,X*4.26],tt=[Z*8.04,$+.09,X*8.04];_(H%2?p:u,at,it,.179),_(u,it,tt,.18);let st=H%2?b:"#36e6ff";if(_(st,it,[ve(et+.28)*7.76,$,be(et+.28)*7.76],.064),v(st,Z*5.92,$*.9,X*5.92,.21,.45,.21),z){let ht=et+1.43;_(p,[Z*2,$*.32,X*2],[ve(ht)*2.58,$*.73,be(ht)*2.58],.123),_("#8dfdff",[Z*6.55,1,X*6.55],[Z*2.4,$*.5,X*2.4],.054)}})},P=1.32*L;G(0,0,P,7.8,!0),O(z?6:o?3:2,(V,Y,$)=>{let K=P*(.3+.13*($%3)),B=z?8:5.38;if(G(V*B,Y*B,K,z?4:2.85,!1),z){let q=($+.5)*Ei/3+1,Z=[ve(q)*7,K*.86,be(q)*7];_(b,[V*B,K,Y*B],Z,.068),_(b,Z,[ve(q+.524)*B,P*(.3+.13*(($+1)%3)),be(q+.524)*B],.068)}},1),N(5.83);break}case"thal":{let G=function(V,Y,$,K,B){if(w(V,Y,[[0,K],[1,K,"#fa6232"],[2,K*.95,u],[$*.47,K*.66,"#173a51"],[$*.59,K*.57,u],[$*.61,K*.61,f],[$*.86,K*.33,u],[$,K*.22,d],[$+.5,0,p]],B,.106),o&&B>8)for(let q=1;q<=3;q++)O(z?9:3,(Z,X,H)=>{let et=$*.23*q,at=K*(1-.19*q),it=H%2?b:C;v("#2181c5",Z*at,et,X*at,at*.56,at*.43,at*.56),v(it,Z*at*1.47,et+.11,X*at*1.47,.34,.33,.34)},q*1.1)},P=L*1.42;G(0,-1,P,5.43,D);for(let V of F)G(V*5.34,-2,P*(.6+.19*V),2.93,7);if(o&&O(z?30:14,(V,Y,$,K)=>{if(Y>.93)return;let B=V*7.26,q=Y*7.26,Z=2.45+1.84*ve($*1.74);_("#f2d9bb",[B,0,q],[B+.39,Z,q],.08),_("#f2d9bb",[B+.39,Z,q],[B+.18,Z+.58,q+.2],.08),v("#ff455d",B+.18,Z+.57,q+.2,.28,.54,.28)}),N(5.12),z)for(let V=0;V<3;V++)S(b,0,P+V*1.35,0,3+V*1.5,3+V*1.5,.067,0,1.43);break}case"arb":{let P=L+4;w(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[P*.8,1.76,u],[P,0,f]],D);let G=z?18:o?9:5;O(G,(V,Y,$)=>{let K=P*($%2?.92:1.4),B=[6.92*V,1,6.92*Y],q=[4.81*V,K*.63,4.81*Y],Z=[6.09*V,K,6.09*Y],X=[q[0]-Y*1.11,q[1],q[2]+V*1.11],H=[q[0]+Y*1.11,q[1],q[2]-V*1.11];M("#29334b",B,X,H),M("#596889",X,H,Z),_(p,B,q,.104),_(p,q,Z,.095),o&&(_("#59cfff",[B[0],2,B[2]],X,.06),v(C,...q,.28,.57,.28))},Ei/G),N(7.17),m(o?"round":"ball",b,0,P,0,3.96,3.96,3.96);for(let V of F)A(P,5.11+V*.55,"#15283a",u,-.18,.18,.21,ti-.4,z?30:14,2,.65*V,o?b:!1);z&&O(6,(V,Y,$)=>{w(8.19*V,8.19*Y,[[1,1.4],[11,.78,u],[12,1.1,p],[12.4,.93,b],[18,0,"#354466"]],6)},Ei/6);break}case"rem":{let P=L*.78;w(0,0,[[.5,6],[P*.49,7.47,"#363645",-.3,0,.86],[P*.78,7.26,f,.55,0,.9],[P*1.19,6.38,d,-.87],[P*1.49,4.58,"#484253",.46],[P*1.62,0,u,2]],D,.143),o&&O(z?18:9,(V,Y,$,K)=>{let B=[V*7.66,1,Y*7.66],q=[V*8.2,P*.68,Y*8.2],Z=[V*5.3+.3,P*1.44,Y*5.3];_(p,B,q,.046),_(p,q,Z,.054),_(p,q,[ve(K+ti/(z?18:9))*8.2,P*.68,be(K+ti/(z?18:9))*8.2],.057),v(b,...q,.176,.19,.176),v(u,6*V,P*(.69+.38*ve($*5)),6*Y,1.23,1.76,1.47)});let G=P*1.05+1.33;if(v(u,0,G,6.31,3.01,3.05,1.42),v("#e71c1b",0,G,7.28,2.26,2.24,.93),v(b,0,G,7.94,1.4,1.33,.53),S(p,0,G,7.42,2.66,2.66,.19),N(7.84),z)for(let V=0;V<9;V++)for(let Y=0;Y<3;Y++){let $=V*1.26,K=Y*1.65,B=22+V*.72+Y*1.21;v(u,$,B,K,.76,.5,.62),v(b,$,B,K+.52,.19);for(let q of F)_(f,[$,B,K],[$-.48,B-.58,K+q*.91],.063)}break}case"choir":{let P=L*.47;w(0,0,[[.5,7.56],[P,7.91,d],[P+2,7.26,f],[P+4.34,5.25,"#639dff"],[P+5.56,0,g]],D),N(8);let G=z?9:o?5:3;for(let V=0;V<G;V++){let Y=V*Ei/G,$=L*(.73+.32*be(V*2.44+R)),K=6.93,B=.39*ve(V*1.65+R),q=(H,et)=>[K*be(H)*be(Y)+et*ve(Y),P+$*ve(H),-K*be(H)*ve(Y)+et*be(Y)],Z=z?32:o?12:8,X;for(let H=0;H<=Z;H++){let et=H*Ei/Z,at=$*ve(et)*B,it=q(et,at);H&&_(V%2?b:C,X,it,z?.21:.11),o&&H%3===0&&v(b,...it,.19),H&&o&&_("#69beff",q(et-Ei/Z,at-.45*be(et*11)),q(et,at+.45*be(et*11)),.06),X=it}}if(z){m("round",C,0,P+6,0,1.84,1.94,1.84);for(let V=0;V<7;V++){let Y;for(let $=0;$<29;$++){let K=$*.39,B=$*.19+V*ti/7,q=[K*ve(B),P+6+K*be(B),2*ve($*.41)];$&&_(V%2?b:C,Y,q,.081),Y=q}}}break}case"arch":{W(5.03);let P=L+2,G=7.51;z&&(S(C,0,8,0,4,4,.21,0,1.54),O(7,(Y,$)=>_("#83b7ff",[Y*4,8,$*4],[Y*1.6,P-6,$*1.6],.067))),m(o?"round":"ball",C,0,P,0,3.78,3.78,3.78);let V=z?36:o?12:8;for(let Y=0;Y<(o?2:1);Y++){let $=G-1.77*Y,K=Y?"#ba4327":"#631f23",B=.81-Y*.39,q=Y?.61:.32;A(P,$,K,Y?"#ea7632":"#461629",-1.52,1.52,B,ti-B,V,z?12:o?7:4,q,o?C:!1);for(let Z of F)A(P,$,K,p,Z*B*.85,Z*1.52,-B,B,z?9:4,z?4:2,q)}S(p,0,P,0,8.92,8.92,.18,.18,1.33),o&&S("#80deff",0,P,0,8.47,8.47,.074,.18,1.33),z&&(S(u,0,P+5,0,11,11,.61,0,1.48,ti,48),S(C,0,P+5,0,11,11,.12,0,1.45,ti,48),O(16,(Y,$)=>_(p,[Y*7,P+1,$*7],[Y*11,P+5,$*11],.079)));break}}}function m2(i,t,e,n,s){i.blocks.push([e,s,23]),n0(i,t,e,n,s,0,2.6,!0,!0,"heart")}var f8={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function gs(i){if(i.alien)return rc(i.alien);if(!i.paint){let t=f8[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ui(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return n0(i,t,e,n,s,r,a,o,l,c);let h=t.culture,f=$i(t,e,s),[u,d,p,g,b]=gs(t).map((B,q)=>{let Z=new Tt(B);return q===4?Z.lerp(f.glow,f.power*.88):Z.lerp(f.stone,f.power*(q===1?.14:.42)).multiplyScalar(1-f.dark*.68)});fe&&(u.mat=u2(h),d.mat=Ti.wood,p.mat=Ti.tile);let m="#28253a",T=new Tt("#ffb752").lerp(f.glow,f.power).multiplyScalar(1+f.power*.65),y=(...B)=>B.includes(h),{sin:v,cos:M,PI:x}=Math,_=M(r),S=v(r),w=t.wet||y("malay"),A=y("arctic","ger"),I=w?2.35:t.cold?.75:.28,z=(B,q,Z)=>[e+a*(B*_+Z*S),n+a*(q+I),s+a*(Z*_-B*S)],E=(B,q,Z,X,H,et,at,it)=>i.part(B,q,...z(Z,X,H),a*et,a*at,a*it,r),R=(...B)=>E("box",...B),L=(B,q,Z,X,H,et)=>E("cylinder",B,q,Z,X,H,et,H),D=(B,q,Z,X)=>i.bar(B,z(...q),z(...Z),a*X),F=(B,q,Z,X)=>i.tri(z(...q),z(...Z),z(...X),B),U=(B,q,Z,X,H)=>{F(B,q,Z,X),F(B,Z,X,H)},k=c==="shed"?1:h==="loft"?l?6:3+t.id%2:y("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||y("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,C=k*8+1,O=(B,q,Z)=>E("roof",Z,0,B+q*.32,0,q*1.38,q*.64,q*1.32),N=(B,q,Z,X=9,H=9)=>{for(let et of[-1,1])F(u,[-7,B,7*et],[7,B,7*et],[0,B+q,7*et]),U(Z,[X*et,B,-H],[X*et,B,H],[0,B+q,-H],[0,B+q,H]),o&&D(d,[X*et,B,H],[0,B+q,H],.39);R(d,0,B+q,0,.75,.75,H*2+.4)},W=f.dark,P=f.magic,G=f.play,V=.5+.5*v(e*31+s*.37);if(o&&W>.08)for(let B of[-1,1]){let q=6.6*B,Z=Math.min(13,C),X=y("longhouse","arctic","hale")?10.2:8.1,H=W*(4+V*7);D(d,[q,0,X],[q+B*W,Z*.64,X+.35],.36),D(d,[q+B*W,Z*.64,X+.35],[q-.9*B,Z,X],.32),D(d,[q-.9*B,Z,X],[q+2*B*W,Z+H,X+.6],.26),F(d,[q,Z+H*.4,X],[q+B*W,Z+H*.62,X],[q-B*3*W,Z+H*1.13,X]),W>.35&&(D(d,[q,Z,X],[q-B*1.8,Z-2,X+.43],.12),E("ball",T,q-B*1.8,Z-2.5,X+.43,.52*W,1.14*W,.52*W))}if(o&&P>.07){let B=y("longhouse","arctic","hale")?10.45:8.35;for(let q of[-1,1]){let Z=6.4+P*(2+V*4);D(b,[q*3.5,.2,B],[q*3.5,6.4,B],.18),D(b,[q*3.5,6.4,B],[0,Z,B],.19),G>.18&&E("ball",q===1?T:g,q*3.5,7,B,1.16*G,1.48*G,1.16*G)}E("ball",T,0,6.4+P*(2+V*4),B,.85*P,1.65*P,.85*P)}if(w){R(d,0,-.32,0,16,.72,15);for(let B of[-6,0,6])for(let q of[-6,6])R(d,B,-3,q,1,6,1);if(o)for(let B=0;B<4;B++)R(d,0,-.55*B-.32,7.7+B*.78,4.6,.62,.95)}else R(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let B of[-1,1])E("ball",u,5*B,3,0,4,7,8);E("ball",p,0,9,-1,11,5,10),R(m,0,4,-4,11,8,4),o&&(F(g,[-6,0,7],[0,9,4],[1,0,8]),D(d,[6,0,8],[0,10,4],.43),D(d,[-6,0,8],[0,10,4],.43),E("cone",T,3,1.1,6,1.2,2.6,1.2));return}if(A){if(h==="ger"){L(u,0,3.6,0,8,7.2),E("cone",p,0,10,0,8.6,6.5,8.6),L(d,0,13,0,1.9,1.1);for(let B of[1,6.4,7.1])L(B===6.4?g:d,0,B,0,8.15,.45);if(o)for(let B=0;B<12;B++)D(d,[7.9*v(B*x/6),7,7.9*M(B*x/6)],[0,13,0],.1)}else{if(E("round",p,0,.25,0,9.3,10,9.3),o)for(let B=1;B<5;B++)L(u,0,B*1.75,0,9.15*Math.sqrt(1-(B*.17)**2),.31);R(u,0,2.3,7,6.4,4.6,6),E("round",p,0,4,7,3.35,2.1,3.6)}R(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),R(h==="ger"?b:m,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){R(u,0,3,0,12,6,20);for(let B=0;B<8;B++){let q=(Z,X)=>[6.3*M(Z*x/8),6+6*v(Z*x/8),X];U(B%2?u:p,q(B,-10),q(B,10),q(B+1,-10),q(B+1,10));for(let Z of[-1,1])F(u,q(B,Z*10),q(B+1,Z*10),[0,6,Z*10]);if(o)for(let Z=-10;Z<=10;Z+=5)D(d,q(B,Z),q(B+1,Z),.18)}R(m,0,3,10,4,6,.5);return}if(h==="hale"){R("#494944",0,-.25,0,16,.84,15);for(let B of[-1,1])for(let q of[-6,0,6])L(d,6*B,4,q,.45,8);if(R(u,0,3,-6,13,6,1),N(6,10,p,10,10),o)for(let B=-9;B<=9;B+=2)for(let q of[-1,1])D(b,[0,16,B],[q*10,5.4,B],.16);return}R(u,0,C/2,0,15,C,14);let Y=t.wet?10.3:9;if(o){R(d,0,.72,0,15.45,1.44,14.44),R(t.cold?"#dee9f5":b,0,1.46,0,15.66,.22,14.67),R(d,0,C-.33,0,15.93,.49,14.83);for(let B=0;B<k;B++){let q=B*8+4;B&&R(d,0,q-4,0,15.4,.55,14.4);for(let Z of[-1,1]){let X=y("loft","white")?4.35:y("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;R(d,Z*4.65,q,7.11,X+.6,4.45,.33),R(f.power>.35?T:t.dry?m:(B+t.id)%2?T:"#6fb5cf",Z*4.65,q,7.34,X,3.9,.19);let H=(tt,st,ht)=>[Z*tt,q+st,ht],et=(tt,st,ht,J,j,rt)=>U(rt,H(tt,J,st),H(tt,j,st),H(tt,J,ht),H(tt,j,ht)),at=X*.56;R(d,Z*7.6,q,0,.4,4.5,X+.5);let it=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(et(7.83,-at,at,-1.94,1.94,m),et(7.85,-at+.15,at-.15,-1.45,1.81,it),F(t.dry?"#825943":"#b4d9e2",H(7.88,1.8,-at+.16),H(7.88,.16,-at+.16),H(7.88,1.8,at-.16)),et(7.91,-.093,.093,-1.93,1.92,d),et(7.91,-at,at,.45,.66,d),X>2&&(R(t.cold?"#f2f4ff":b,Z*7.84,q-2.15,0,1.21,.28,X+1.31),R(d,Z*7.81,q+2.28,0,.96,.43,X+1.1)),B===0&&!t.cold&&!t.dry&&y("edo","han","guild","tudor","paraty","salon","colonial","roma")){R(d,Z*8,q-2.51,0,1.26,.76,X+.53);for(let tt=0;tt<6;tt++){let st=(tt-2.5)*.56,ht=-1.97+v(e+tt)*.24;F(tt%2?"#418457":"#65ad42",H(8.2,-2.12,st-.42),H(8.2,-2.15,st+.41),H(8.65,ht+.59,st)),F(tt%3?"#ff6277":"#ffc358",H(8.73,ht,st-.29),H(8.73,ht+.37,st+.24),H(8.73,ht-.24,st+.17))}}R(d,Z*4,q,-7.15,X,4,.45),X>2&&R(d,Z*4.65,q,7.5,.25,4,.2),y("tudor","guild","edo","han","loft","rus","colonial","salon")&&R(d,Z*7.2,q,7.12,.55,9,.62)}}R(d,0,3.1,7.12,4.7,6.4,.64),R(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&R(p,0,7.35,8.4,13,.45,3.3),t.cold&&(R(b,0,3,8.2,5,6.5,2.4),R(d,0,2.7,9.53,3.6,5.7,.3))}let $=(B,q=p,Z=16)=>R(q,0,B,0,Z,.91,Z-.5),K=(B,q,Z)=>{for(let X=0;X<q;X++){let H=16-X*12/q;R(X%2?Z:u,0,B+2+X*4,0,H,4,H),$(B+4+X*4,X%2?b:d,H+.7)}};switch(h){case"nile":$(C,g),$(C+1,b,17);for(let B of[-1,1]){let q=B*6;R(u,q,C*.52,7.7,4,C+3,3),R(d,q,C+2,7.7,4.5,.7,3.5),l&&(L(b,q,C+6,7.7,.76,9),E("cone",b,q,C+11,7.7,1,2,1))}R(g,0,7,8,9,1,1),E("ball",b,0,8,8,.95,.95,.5);break;case"sumer":if(K(C,l?5:2,p),o)for(let B=-2;B<=2;B++)R(d,B*3,C-1,7.6,1,.9,1.45);break;case"babel":$(C,b),$(C-2,g),$(1,b);for(let B=-3;B<=3;B++)R(B%2?p:g,B*2,C+1,6,1.3,2,2);for(let B of[-1,1]){R(p,B*6,C/2+2,7.7,3,C+5,3);for(let q=3;q<C+4;q+=4)E("ball",b,B*6,q,9.24,1,.72,.24)}l&&K(C+2,3,g);break;case"hellas":case"roma":case"salon":$(C,b,18);for(let B of[-7,-3,3,7])L(b,B,C/2,9,.53,C),R(b,B,C-.65,9,1.65,1,1.65),L(b,B,.5,9,.89,.85);if(R(b,0,C,8,18,1.4,5),h==="hellas")N(C+1,4.2,p,9.6,10.4),F(b,[-9,C+1,10.3],[9,C+1,10.3],[0,C+5,10.3]),F(g,[-6,C+1.55,10.4],[6,C+1.55,10.4],[0,C+4.3,10.4]);else if(h==="roma"){if(O(C+1,10,p),o)for(let B of[-5,0,5])E("round",d,B,C-2.6,7.8,2,2.35,.52),E("round",b,B,C-2.9,8,1.53,2,.55);l&&E("round","#28857e",0,C+5,0,6,8,6)}else{R(p,0,C+2,0,14,4,13),O(C+4,8,p);for(let B of[-4,0,4])R(b,B,C+2,6.7,2.3,3,1);l&&E("round",g,0,C+8,0,4,5,4)}break;case"pueblo":$(C,u),R(u,-2,C+3,-2,10,7,10),R(d,-2,C+3,3.2,2.2,3.4,.3);for(let B=-3;B<=3;B++)L(p,B*2,C,7,.38,1.5);if(o){for(let B of[3,5])D(d,[B,0,10],[B,C+3,6.5],.23);for(let B=1;B<10;B++)R(d,4,B,10-B*.29,2.4,.25,.4)}break;case"sahel":$(C,u);for(let B of[-6,-2.5,2.5,6]){R(p,B,C/2,7.3,1.2,C+3,1.8),E("cone",u,B,C+2,7.3,1.15,3,1.15);for(let q=2;q<C;q+=3)R(d,B,q,8.5,.48,.46,2.4)}l&&E("cliff",p,0,C+6,0,4,13,4);break;case"swahili":case"stone":case"wind":$(C,u);for(let B of[-1,1])R(d,B*2.4,3.6,7.7,.7,7.3,.82);if(R(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let B of[-1,1])for(let q=1;q<=5;q++)E("ball",b,B*1.25,q,7.88,.14,.14,.17);R(d,0,C,8,16,.8,4);for(let B=-7;B<=7;B++)R(d,B,C+1,9.8,.28,2,.31)}else if(h==="wind"){R(u,3,C+6,0,6,13,5);for(let B=-1;B<=1;B++)R(m,3+1.6*B,C+8,2.6,.98,6,.32);R(d,3,C+12,0,7,1,6),E("round",p,-3,C,0,4,4,4)}else if(E("round",p,0,C,0,7,4.3,6),o)for(let B=1;B<C;B+=1.4)R("#c5ab87",0,B,0,15.08,.14,14.05);break;case"white":for(let B=0;B<=k;B++)R(u,0,B*8+.3,1,16,1,18),E("cylinder",u,5,B*8+.3,7,3.1,1,3.1),B<k&&R("#274b61",0,B*8+5,7.6,14,1.9,.3);R(u,-3,C+1,0,6,3,9);break;case"loft":if($(C,d),$(C+.8,p,17),o)for(let B=0;B<k;B++){R(d,0,B*8+1,8.4,6,.36,2);for(let q of[-2.6,2.6])D(d,[q,B*8+1,9],[q,(B+1)*8+1,9],.17);D(d,[-2.6,B*8+1,9],[2.6,(B+1)*8+1,9],.25)}if(l||e%3>1){for(let B of[-1,1])for(let q of[-1,1])R(d,2.5*B,C+3,2.5*q,.6,6,.6);L("#995136",0,C+8,0,4,7);for(let B of[5,10])L(d,0,C+B,0,4.2,.44);E("cone",p,0,C+13,0,4.5,3,4.5)}else L(u,4,C+7,-4,1.4,16);break;case"han":case"edo":for(let B=0;B<(h==="han"?2:1)+(l?1:0);B++){let q=C+B*5,Z=Y-B*1.4;B&&R(u,0,q-2,0,1.46*Z,5,1.4*Z),R(d,0,q,0,2*Z,1,2*Z),O(q+.4,Z,p);for(let X of[-1,1])for(let H of[-1,1])F(p,[X*Z,q,H*4],[X*4,q,H*Z],[X*(Z+1),q+(h==="han"?4:2),H*(Z+1)]),o&&R(g,X*.8*Z,q-.65,H*.8*Z,2,1.3,2)}if(o){for(let B of[-1,1])if(E("round",g,B*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let q=0;q<5;q++)R(d,B*(3.2+q*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":K(C,l?5:2,h==="khmer"?p:g);for(let B=-2;B<=2;B++)B&&R(d,B*3.2,C/2,7.6,1,C,1.3),o&&E("ball",b,B*2,C+2,7.3,.95,1.21,.82);E("round",b,0,C+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":N(C,h==="ranch"?4:6,p,9.5,Y),R(p,0,7.5,8.7,17,.68,4.7);for(let B of[-7,-3,3,7])R(h==="paraty"?d:b,B,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(R(d,5,C+3,-3,2.2,9,2.2),o)for(let B=1;B<9;B++)R(b,0,B,-7.05,15,.12,.14)}else if(h==="paraty"){for(let B of[-1,1])for(let q of[-1,1])R(g,4.65*B+q*1.98,4,7.54,1.1,4.2,.48);$(C,d)}else R(b,-5,C+3,-3,2.4,11,2.4);break;case"andean":N(C,9,p,9.3,Y);for(let B=1;B<9;B+=1.8)R(d,0,B,0,15.2,.14,14.15);for(let B of[-1,1])D(d,[2.35*B,0,8.15],[1.58*B,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":N(C,h==="oar"?5:10,p,10,10);for(let B of[-1,1])D(d,[B*9,C,10],[-B*2,C+(h==="oar"?7:13),10],.44),h==="fjord"&&E("cylinder",g,B*4,5,8,1.8,.6,1.8),h==="oar"&&D(b,[B*7,1,8],[B*4,C+4,9],.32),h==="malay"&&F(g,[B*8,C,10],[0,C+10,10],[B*5,C+9,10]);break;case"rus":if(N(C,10,p),o)for(let B=1;B<C;B+=1.3)R(d,0,B,0,15.5,.38,14.2);l&&(L(b,0,C+10,0,3.4,8),E("round",g,0,C+15,0,5,5,5),E("cone",g,0,C+20,0,4,8,4),L(b,0,C+24,0,.26,5));break;case"tudor":case"guild":N(C,11,p);for(let B of[-1,1])D(d,[7*B,C,7.5],[0,C+9,7.5],.35);if(h==="tudor"){for(let B=-2;B<=2;B++)R(d,2.1*B,C+2,7.4,.55,5,.61);for(let B of[-1,1])D(d,[7*B,8,7.8],[2*B,C,7.8],.34)}else l&&(L(d,0,C+10,0,3,9),E("cone",p,0,C+21,0,4,14,4));break}}var{cos:Ge,sin:Se,PI:ln,hypot:$x}=Math,Qs="#67412e",yn="#fff0bd",Hn="#efb64d",xs="#292336",jl=["#f04b31","#ffba25","#92bf43","#9e5585"],Yl=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Bi(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function x2(i,t,e,n,s,r){let[,a,o,l]=gs(t),h=$i(t,e,n).glow.clone().multiplyScalar(1.55);for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*10.7,p=n+u*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let b=(M,x,_)=>[d+f*M,g+x,p+_],m=(M,x,_,S,w,...A)=>i.part(M,x,...b(_,S,w),...A),T=(M,...x)=>m("box",M,...x);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let M=-1;M<=1;M++){let x=M?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",M?o:h,0,x,M*1.45,.78,M?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let y=(t.id+3*f+u+8)%5,v=f===u?l:Yl[y];if(r&&f!==u){for(let M of[-1,1]){m("cliff",a,0,1,M*1.34,1,2.5,1);for(let x of[.35,1.73])m("cylinder",xs,0,x,M*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let M of[-1,1])i.bar(a,b(-2,0,M*3.6),b(-2,5.8,M*3.6),.15),i.bar(a,b(2,0,M*3.6),b(2,7.3,M*3.6),.17),i.bar(Qs,b(-2,5.8,M*3.6),b(2,7.3,M*3.6),.15);for(let M=0;M<8;M++){let x=M-4,_=M%2?yn:v;Bi(i,b(-2.4,5.7,x),b(2.45,7.51,x),b(2.45,7.51,x+1),b(-2.4,5.7,x+1),_),i.tri(b(-2.4,5.7,x),b(-2.4,5.7,x+1),b(-2.4,5,x+.5),_)}T(a,-.9,.92,0,2.3,2,7);for(let M of[.32,1.91])T(Hn,-2.11,M,0,.15,.12,7.1);for(let M=-1;M<=1;M++){T("#b07642",-1,2.1,M*2.23,2,.42,2.11);let x=jl[(y+M+1)%4];for(let _=0;_<5;_++)m("ball",x,-1+.49*Ge(_*1.57),_===4?2.99:2.53,M*2.23+.5*Se(_*1.57),.41,.39,.4)}m("ball",h,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*11.5,p=n+u*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",Hn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",h,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let b=0;b<9;b++){let m=b*2.4,T=d+Ge(m)*1.38,y=p+Se(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",T,g+2.4,y,.89,.78,.89),i.part("ball",b%2?yn:jl[t.id%4],T,g+3.15,y,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function v2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Yl[(t.id+n+1)%5],o=(c,h,f)=>[c+s,h,f+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(f,u,d)=>{let[p,g,b]=l[f];return o(g*u*(.73+.27*d),-1.3+d*(b+1.3),p)};for(let f of[-1,1]){for(let u=0;u<4;u++)Bi(i,h(c,f,u/4),h(c-1,f,u/4),h(c-1,f,(u+1)/4),h(c,f,(u+1)/4),[Qs,a,yn,a][u]);i.bar(Hn,h(c,f,1),h(c-1,f,1),.14)}Bi(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(Qs,o(0,1,0),o(0,19,0),.26),i.bar(Qs,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(xs,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let f=(u,d)=>o(n*Se(u*ln/6)*1.14,4+u*2.08,c*(.3+d*(6-u)));Bi(i,f(h,0),f(h,1),f(h+1,1),f(h+1,0),h===3||c<0&&h===1?a:yn)}i.bar(Qs,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var g2={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},h8={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Er(i){return i.alien?i.culture:Object.keys(g2).find(t=>g2[t].includes(i.id))||"human"}function y2(i){return i.alien?i.tradition:h8[Er(i)]||""}var u8=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],i0={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function fa(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=i0[r?.kind]||i0.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],h=!s&&t>0&&(t+e.id)%6===2,f=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",u=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),b=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[T,y,v,M,x]=gs(e),_=a==="ultra",S=a==="lite",w=n==="centaur",A=n==="reef",I=n==="dwarf",z=n==="giant",E=A?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,R=u8[E][(t+e.id)%6],L=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),D=Yl[(t+e.id)%5],F=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!w){let Q=i.paintedPeople?Yh:Fh,ct=s?!!(s.style%2):(t+e.id)%2===0,pt=h?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return Q({hero:!1,i:t,seed:o,job:c,elder:h,youth:f,kind:n,guest:s,rank:u,east:d,draped:p,tailored:g,rain:b,rugged:m,rich:_,plain:S,b:e,base:T,leather:y,tile:v,local:M,edge:x,skin:R,hair:pt,coat:D,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:ct,quality:a}).group}let U=new jt,k=new i,C=n==="broad"?1.62:n==="slender"?.68:I?1.25:w||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],O=n==="stride"?4.9:I?1.29:w?2.65:1.8,N=O-1.8+(w?.65:0),W=n==="reach"?2.98:1.4,P=(Q,ct,pt,xt,Ct,Ut,Gt,Lt)=>{if(Q==="ball"&&Ct>.5&&Ut<.34&&Lt<.17){let qt=Xt=>[pt+Ut*Ge(Xt),xt+N+Gt*Se(Xt),Ct];for(let Xt=0;Xt<6;Xt++)k.tri([pt,xt+N,Ct+Lt],qt(Xt*ln/3),qt((Xt+1)*ln/3),ct)}else k.part(Q,ct,pt,xt+N,Ct,Ut,Gt,Lt)},G=(Q,ct,pt,xt,Ct=xt)=>{let Ut=[ct[0]+xt,ct[1],ct[2]],Gt=[pt[0]+Ct,pt[1],pt[2]];for(let Lt=1;Lt<=6;Lt++){let qt=xt*Ge(Lt*ln/3),Xt=xt*Se(Lt*ln/3),ue=[ct[0]+qt,ct[1],ct[2]+Xt],ri=[pt[0]+qt*Ct/xt,pt[1],pt[2]+Xt*Ct/xt];k.tri(Ut,ue,Gt,Q),k.tri(Gt,ue,ri,Q),Ut=ue,Gt=ri}},V=s?.coat||(c==="watch"?v:c==="envoy"?M:[M,Yl[o%5],v,T,"#287780","#754875","#ca4149"][(o+3*t)%7]),Y=c==="porter"?y:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],$=A?"#205167":L,K=u>=2?x:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],B=A?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",q=(Q,ct=8)=>{for(let pt=1;pt<Q.length;pt++){let xt=([qt,Xt,ue,,ri=0],oi)=>[Xt*Se(oi),qt+N,ri+ue*Ge(oi)],Ct=Q[pt-1],Ut=Q[pt],Gt=xt(Ct,0),Lt=xt(Ut,0);for(let qt=1;qt<=ct;qt++){let Xt=2*ln*qt/ct,ue=xt(Ct,Xt),ri=xt(Ut,Xt);k.tri(Gt,ue,Lt,Ct[3]),k.tri(ue,ri,Lt,Ct[3]),Gt=ue,Lt=ri}}},Z=(Q,ct,pt,xt)=>k.tri([ct[0],ct[1]+N,ct[2]],[pt[0],pt[1]+N,pt[2]],[xt[0],xt[1]+N,xt[2]],Q),X=!I&&!w&&!z&&n!=="moss",H=f?.715:X?.596:w?.69:I?.87:.74,et=n==="stride"?1.11:X?1.55:w?1:I?1.08:1.32,at=X?f?.75:.81:w?.92:.96,it=Q=>Q<O?Q*et:O*et+(Q-O),tt=s?s.style%7:(o+3*t)%7,st=!I&&!w&&!f&&(p||u===3||tt===1||tt===5||m&&t%2),ht=w?2.1:I?1.65:st?.66:e.cold?1.29:1.5,J=C*(st?1.21:t%3===1?1.09:.94);q([[ht,J,.79*C,Y],[ht+.11,J,.8*C,K],[ht+.19,.98*J,.79*C,V],[2.05,.85*C,.67*C,V],[2.22,.75*C,.59*C,Y],[2.5,.71*C,.57*C,V],[2.74,.7*C,.56*C,V],[3.23,.93*C,.71*C,V],[3.58,.74*C,.5*C,yn],[3.84,.26,.27]]),n==="broad"&&P("round",V,0,2.88,0,1.54,.91,1.2),P("ball",Hn,0,2.36,.69*C,.21,.17,.12);for(let Q=0;Q<8;Q++){let ct=(pt,xt,Ct)=>[J*Ct*Se(ln*pt/4),ht+xt,.83*C*Ct*Ge(ln*pt/4)];Z(Q%2?K:yn,ct(Q,.18,1.01),ct(Q+1,.18,1.01),ct(Q+.5,st?.51:.31,.946))}if(tt===3||st||d)for(let Q of[-1,1])Z(Y,[Q*.62*C,3.57,.57*C],[Q*.26*C,3.44,.75*C],[-Q*.48*C,2.29,.66*C]),Z(K,[Q*.77*C,2.51,.09*C],[Q*.73*C,2.21,.31*C],[0,2.35,.81*C]);P("ball",e.cold?yn:Y,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let Q of[-1,1])Z(K,[Q*.87*C,3.58,.4],[Q*.44*C,3.67,.72],[0,3.13,.78*C]),Z(yn,[Q*.44*C,3.67,.72],[0,3.55,.79],[0,3.13,.78*C]),Z(K,[0,3.22,.79*C],[Q*.25,2.77,.77*C],[Q*.07,2.87,.8*C]);if(P("ball",Hn,0,3.2,.84*C,.17,.17,.12),s||b||u>=2||tt===4)for(let Q of[-1,1]){let ct=(pt,xt)=>[Q*(.045+pt*(.86+xt*.44))*C,3.52+N-xt*(s?2.28:1.81)+pt*xt*.32,(-.69-.55*xt+.44*pt*pt+.08*Ge(pt*12))*C];for(let pt=0;pt<6;pt++){let xt=pt/6,Ct=(pt+1)/6;Bi(k,ct(xt,0),ct(Ct,0),ct(Ct,.9),ct(xt,.9),pt%3?V:Y),Bi(k,ct(xt,.9),ct(Ct,.9),ct(Ct,1),ct(xt,1),K),k.tri(ct(xt,.91),ct(Ct,.91),ct((xt+Ct)/2,.74),Hn)}}if(c==="artisan"||c==="gardener"){let Q=c==="gardener"?"#fff1bd":y;for(let ct of[-1,1]){let pt=(xt,Ct,Ut)=>[ct*xt*C,Ct+N,Ut*C];Bi(k,pt(0,2.29,.81),pt(.51,2.29,.64),pt(.73,ht+.08,.71),pt(0,ht+.08,.95),Q),Bi(k,pt(0,2.96,.81),pt(.3,3.06,.78),pt(.45,2.45,.64),pt(0,2.45,.82),Q),k.tri(pt(0,2.09,.89),pt(.5,2.08,.79),pt(.25,1.79,.88),Y)}}else if(u>=2)for(let Q of[-1,1]){P("ball",c==="watch"?"#465677":K,Q*.89*C,3.48,0,.56,.34,.57);for(let ct=-2;ct<=2;ct++){let pt=(xt,Ct)=>[Q*(.88*C+.58*Ge(xt)),Ct,.62*Se(xt)];Z(Hn,pt(ct*.49-.26,3.53),pt(ct*.49+.26,3.53),pt(ct*.49,3.05+.08*Ge(ct*3)))}}else if(!s){let Q=c==="porter",ct=C*(b?1.21:.92);P("box",y,0,2.76,-ct,Q?1.47:1.16,Q?1.56:.83,.67),P("box",K,0,2.96,-ct-.34,Q?1.48:1.19,.19,.065),P("ball",Hn,0,2.93,-ct-.41,.14,.16,.072),Q&&k.bar(yn,[-.89,3.61+N,-ct],[.89,3.61+N,-ct],.22)}if(d||p||u===3){let Q=.84*C;for(let ct of[-1,1]){let pt=(xt,Ct)=>[ct*Q*(.24+.24*xt+.29*Ct),2.48+N-Ct*(st?1.65:1.12),C*(.76+.19*Ct-.11*xt)];Bi(k,pt(0,0),pt(1,0),pt(1,.87),pt(0,.97),Y),Bi(k,pt(0,.97),pt(1,.87),pt(1,.91),pt(0,1),K)}}if(_||u===3)for(let Q=0;Q<7;Q++){let ct=(Q-3)*.34;P("ball",Q%2?x:Hn,.91*C*Se(ct),3.26-.17*Ge(ct),.83*C*Ge(ct),.068,.097,.068)}q([[3.55,.33,.31,R],[4.04,.29,.29,R]]);let j=k.p.length,rt=h?"#fff3e3":A?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];q([[3.77,.08,.21,R,.43],[3.94,.49,.54,R,.27],[4.18,.76,.78,R,.126],[4.4,.91,.86,R,.096],[4.74,1,.94,R,.045],[5.16,.94,.88,R],[5.6,.28,.22]],16),q([[3.92,.55,.28,$,-.52],[4.71,1.08,.84,$,-.32],[5.32,1.15,1.07,$,-.13],[5.81,.82,.76,$,-.13],[6.03,0,0,$,-.13]],10);let ft=(Q,ct,pt,xt,Ct,Ut,Gt)=>{let Lt=[Q-Gt,ct,pt],qt=[Q+Gt,ct,pt],Xt=[Q+.31*xt,ct+Ct*.34,pt+Ut*.34+(pt>0?.15:-.15)],ue=[Q+xt,ct+Ct,pt+Ut];Z($,Lt,Xt,ue),Z($,qt,ue,Xt),Z($,Lt,qt,Xt),Z(rt,Lt,[Xt[0],Xt[1]+.09,Xt[2]],Xt)};for(let Q=-3;Q<=3;Q++){let ct=.295*Q,pt=-1.22+ct*ct*.6;ft(ct,5.29,pt,tt===2?.43:.2*Se(Q),tt===2?-1.94+.6*Math.abs(ct):-1.03+.18*Se(t+Q),-.16,.26)}if(tt===1||tt===4)for(let Q of tt===1?[1,-1]:[1]){P("ball",$,Q*.93,5.26,-.66,.51,.56,.52),P("ball",K,Q*.96,4.99,-.76,.46,.19,.45);for(let ct=-1;ct<=1;ct++)ft(Q*.99+ct*.19,4.99,-.82,Q*(.38+ct*.16),-1.71+.35*ct,-.38,.33)}let dt=f?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],ut=f||o%3===1,_t=k.p.length;for(let Q of[-1,1]){let ct=(xt,Ct,Ut=0)=>[Q*xt,4.53+(Ct-4.53)*(ut?1.18:h?.68:.91)+N,1.004-.5*xt*xt+Ut],pt=c==="watch"?.088:(tt%3-1)*.065;for(let xt=0;xt<6;xt++){let Ct=(Gt,Lt)=>ct(.115+Gt*.092,4.53+pt*Gt/6+Lt*.159*Se(ln*Gt/6),.019);Bi(k,Ct(xt,-1),Ct(xt+1,-1),Ct(xt+1,1),Ct(xt,1),"#fff9ed");let Ut=Gt=>ct(.115+Gt*.092,4.558+pt*Gt/6+.19*Se(ln*Gt/6),.049);Bi(k,Ut(xt),Ut(xt+1),Ct(xt+1,1),Ct(xt,1),xs)}k.tri(ct(.54,4.66,.06),ct(.75,4.639+pt,.04),ct(.65,4.52+pt,.04),xs);for(let[xt,Ct,Ut,Gt,Lt]of[[xs,4.53,.148,.178,.059],[B,4.51,.122,.139,.083],[xs,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let qt=xt==="#ffffff"?.36-Q*.052:.36,Xt=ue=>ct(qt+Ut*Ge(ue*ln/4),Ct+Gt*Se(ue*ln/4),Lt);for(let ue=0;ue<8;ue++)k.tri(ct(qt,Ct,Lt+.008),Xt(ue),Xt(ue+1),xt)}}let yt=k.p.length;Z(R,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),Z("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let Q of[-1,1])if(Z("#762e46",[Q*.216,4.105+dt,.928],[0,4.11,.945],[0,4.092-.33*dt,.947]),h){Z("#824545",[Q*.6,4.38,.827],[Q*.81,4.42,.659],[Q*.57,4.347,.842]);for(let ct=0;ct<3;ct++)ft(Q*(.19+.152*ct),4.098,.924-ct*.085,Q*.12,-.64+ct*.14,-.16,.201)}else if(ut)for(let ct=0;ct<3;ct++)P("ball","#ba604b",Q*(.32+ct*.083),4.31+.027*Se(ct*2),.934-.037*ct,.029,.024,.018);if(tt===5||tt===6||tt===3)for(let Q=-4;Q<=4;Q++){let ct=Q*.348,pt=Q%2?.3:-.28,xt=(Ct,Ut)=>[Se(ct+Ct)*(1.13+.19*Ut)+.31*Se(Ut*4+pt)*Ut,5.41-Ut*(tt===3?2.47:3.37)+Ut*pt,-Ge(ct+Ct)*(1.17+.87*Ut)-.3*Ut];for(let Ct=0;Ct<4;Ct++){let Ut=Ct*.25,Gt=Ut+.25;for(let Lt of[-1,1])Bi(k,xt(0,Ut),xt(Lt*.24*(1-Ut*Ut),Ut),xt(Lt*.24*(1-Gt*Gt),Gt),xt(0,Gt),Lt===1&&Ct===1?rt:$)}}for(let Q of[-1,1]){if(P("ball",R,Q*.96,4.44,0,.17,.26,.16),tt%2===0&&P("ball",Hn,Q*.995,4.24,.12,.083,.16,.092),Z($,[Q*.14,4.87,.994],[Q*.6,4.98-.055*(tt%3),.835],[Q*.32,4.955,.967]),P("ball",E===1?"#9d5257":"#e98c82",Q*.61,4.275,.73,.132,.064,.053),Z($,[Q*.66,5.36,.65],[Q*1.063,5.12,.27],[Q*.865,4.24,.59]),Z($,[Q*.66,5.36,.65],[Q*.865,4.24,.59],[Q*.73,4.81,.76]),A){for(let ct=0;ct<3;ct++){let pt=4.23+N+ct*.26;k.tri([Q*.69,pt,.17],[Q*1.64,pt+.29+ct*.21,-.36],[Q*.71,pt+.39,0],"#ff945b"),P("ball",yn,Q*.57,4.36+ct*.12,.64,.057,.042,.047)}P("ball",Hn,Q*.84,4.09,0,.13,.23,.13),k.tri([0,2+N,-2.1],[Q*1.05,2.4+N,-3.18],[0,2.06+N,-2.93],R)}(z||I||w)&&P("ball",Hn,Q*.89,3.55,0,.42,.29,.51)}if(!I&&!z){dt>.08&&Z("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let Q=-2;Q<=2;Q++){let ct=Q*.345;ft(ct,5.46,1.017-ct*ct*.57,tt===2?.255:-.16+.04*Q,-.53+.14*Ge(Q+tt),.066,.29)}}if(n==="plume"){for(let Q of[-1,1])for(let ct=0;ct<5;ct++){let pt=Q*(1.4+ct*.35),xt=4.6-ct*.44;k.bar(ct%2?yn:"#8acce9",[Q*.44,3.21,-.63],[pt,xt,-1.73],.26),k.tri([Q*.44,3.21,-.63],[pt,xt,-1.73],[pt+Q*.23,xt+.79,-1.98],yn)}P("cylinder",Hn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let Q of[-1,1]){k.bar(Qs,[Q*.49,5,0],[Q*.91,6.92,-.14],.14),k.bar(Qs,[Q*.75,6.09,0],[Q*1.54,6.45,0],.11);for(let[ct,pt]of[[.91,6.92],[1.54,6.45],[.48,5.93]])P("round",e.cold?yn:"#80bf53",Q*ct,pt,0,.43,.34,.41);P("ball","#fec451",Q*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let Q=-2;Q<=2;Q++)P("cone",Q%2?"#55f1ed":"#c38bff",Q*.38,5.86-.17*Math.abs(Q),0,.34,2.1-.3*Math.abs(Q),.34);for(let Q of[-1,1])P("cliff","#6386b6",Q*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){P("round",yn,0,5.38,0,1.77,.31,1.61),P("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let Q=0;Q<8;Q++)P("ball",yn,1.37*Se(Q*.785),6.16,1.22*Ge(Q*.785),.24,.17,.24)}else if(A)P("cone","#ed6345",0,5.65,0,.43,1.37,.65),P("ball",R,0,2.16,-1.38,.49,.51,1.37);else if(z||I)if(P("round",L,0,3.99,.66,.79,.62,.47),P("ball",R,0,4.26,.97,.23,.17,.19),P("cliff",I?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),P("cylinder",Hn,0,5.17,0,1.12,.15,1.08),z)for(let Q of[-1,1])P("cone",yn,Q*.85,5.83,0,.24,1.26,.24);else P("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)P("round",V,0,5.56,-.13,1.14,.72,1.05),P("ball",yn,0,6.22,-.13,.32,.35,.31),P("cylinder",yn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(b||t%2)||c==="gardener")){q([[5.14,1.02,1.01,Y],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let Q=0;Q<12;Q++){let ct=Q*ln/6;Z(y,[0,6.24,0],[2.03*Se(ct),5.08,2.03*Ge(ct)],[2.03*Se(ct+.055),5.08,2.03*Ge(ct+.055)])}}else if(!s&&(p||e.dry)){q([[5.08,1.11,1.09,M],[5.26,1.31,1.26,yn],[5.61,1.36,1.29,T],[6.01,1.04,1.05,yn],[6.31,0,0]],10),P("ball",x,0,5.41,1.29,.24,.27,.097);for(let Q of[-1,1])Z(T,[Q*.71,5.52,-.94],[Q*1.27,5.6,-.36],[Q*1.41,3.34,-1.64])}else!s&&g?q([[5.19,1.57,1.53,Y],[5.34,1.58,1.56,xs],[5.36,1.18,1.16,K],[5.62,1.17,1.16,Y],[u>1?6.99:6.22,1.19,1.18,Y],[u>1?7:6.23,0,0]],10):!s&&d?(P("round",$,.03,6.22,-.41,.61,.69,.66),P("cliff",K,0,5.94,-.41,.56,.26,.6),k.bar(Hn,[-1.25,5.73+N,-.49],[1.36,6.26+N,-.43],.066),P("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(P("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),P("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),P("cylinder",V,0,5.41,0,1.18,.16,1.18));if(!s&&(u>=2||_)&&!z&&!I){let Q=o%2?1:-1;for(let ct=0;ct<3;ct++){let pt=Q*(.96+ct*.18),xt=5.36-ct*.25;P("ball",ct===1?Hn:K,pt,xt,.77,.21,.21,.19),Z(K,[pt-.2,xt,.83],[pt+.19,xt,.82],[pt+Q*(.79+.26*ct),xt+1.69-ct*.27,.1])}}if(s){let Q=s.style%4;for(let ct=-Q-1;ct<=Q+1;ct++){let pt=ct*.33,xt=.21,Ct=(Gt,Lt)=>[Se(pt+Gt)*(1.15+Lt*.18),5.33+N+Lt,Ge(pt+Gt)*(1.14+Lt*.24)],Ut=Ct(.18,.68+.28*Ge(ct*2)+.14*Q);k.tri(Ct(-xt,0),Ut,Ct(0,.23),Hn),k.tri(Ct(0,.23),Ut,Ct(xt,0),V)}P("round",K,0,5.48,1.25,.14,.21,.085)}let At=k.p.length,It=At;w&&(k.part("round",F,0,2.78,-1.46,1.06,1.08,2.43),k.part("ball",F,0,2.79,-3,1.04,1.14,1.2),k.part("cliff",D,0,3.25,-1.58,1.16,1,1.18),k.part("cylinder",Hn,0,3.49,-1.58,1.17,.12,1.18),k.bar(L,[0,3.06,-3.66],[0,1.23,-4.78],.38));let Rt=Array(k.p.length).fill(0);for(let Q=_t;Q<yt;Q+=3)Rt[Q]=3,Rt[Q+1]=4.54+N;function Dt(Q,ct,pt){for(;Rt.length<k.p.length;)Rt.push(Q,ct,pt)}for(let Q of[-1,1]){for(let Lt of w?[0,-3]:[0]){let qt=Q*(w?.64:.4*C),Xt=w?F:xs,ue=[qt,O*.53,Lt+.074];G(Xt,[qt,O,Lt],ue,w?.35:.323,w?.24:.216),G(Xt,ue,[qt,.31,Lt],w?.24:.218,.18),w||(G(Qs,[qt,.2,Lt],[qt,.79,Lt],.21,.266),k.part("ball",K,qt,.79,Lt,.283,.082,.286)),w?k.part("ball",xs,qt,.24,Lt+.1,.36,.28,.52):n2(k,qt,Lt,xs,Qs,K),w&&k.part("ball",yn,qt,.68,Lt,.3,.32,.32),Dt(Lt?-Q:Q,O,Lt)}let ct=-Q*C,pt=3.57+N,xt=W*(X?1.34:1.14),Ct=[ct*1.16,pt-xt*.55,-.075],Ut=[ct*1.21,pt-xt,.19];k.part("ball",V,ct*.84,pt-.24,0,.36,.39,.345),G(V,[ct*.82,pt-.16,0],Ct,.336,.224),G(Y,Ct,[ct*1.17,pt-xt*.65,.012],.266,.267),G(K,[ct*1.17,pt-xt*.65,.012],[ct*1.177,pt-xt*.7,.04],.27,.274),G(e.cold?V:R,[ct*1.17,pt-xt*.68,.02],Ut,.206,.128);let Gt=e.cold?Y:R;if(k.part("round",Gt,...Ut,.165,.209,.19),!S){let[Lt,qt,Xt]=Ut;G(K,[Lt,qt+.19,Xt-.036],[Lt,qt+.26,Xt-.061],.17,.18);for(let ue=0;ue<4;ue++){let ri=Xt-.111+.075*ue;G(Gt,[Lt,qt-.09,ri],[Lt+Q*.068,qt-.288+.027*Math.abs(ue-1),ri+.027],.056,.04)}}if(k.part("ball",Gt,Ut[0]+Q*.112,Ut[1]-.024,.31,.088,.123,.105),!S&&Q===1&&!s){let[Lt,qt,Xt]=Ut;if(c==="neighbor")k.part("ball",jl[(t+e.id)%4],Lt,qt-.18,Xt+.16,.22,.23,.22),k.tri([Lt,qt-.32,Xt+.19],[Lt+.32,qt-.34,Xt+.21],[Lt+.21,qt-.51,Xt+.18],"#8bb649");else if(c==="watch"||c==="scholar")k.bar(y,[Lt,qt-.94,Xt],[Lt,qt+1.42,Xt],.057),k.part("ball",c==="watch"?"#ffcd62":M,Lt,qt+1.54,Xt,.24,.42,.24),k.part("cone",Y,Lt,qt+1.98,Xt,.31,.33,.31);else if(c==="gardener"||c==="trader"){k.part("cliff","#b4703d",Lt,qt-.42,Xt+.38,.47,.58,.44);for(let ue=0;ue<3;ue++)k.part("ball",jl[(ue+t)%4],Lt+Ge(ue*2)*.24,qt-.12,Xt+.38+Se(ue*2)*.24,.18,.19,.18)}else c==="artisan"&&k.part("box",xs,Lt,qt-.21,Xt+.27,.26,.26,.63)}Dt(2*Q,pt,0)}let Mt=3.77+N;for(let Q=0;Q<k.p.length;Q+=3){let ct=Q>=j&&Q<At;if(w&&Q>=It&&!Rt[Q])continue;let pt=ct?H:at;k.p[Q]*=pt,k.p[Q+2]*=pt,k.p[Q+1]=ct?it(Mt)+.09+(k.p[Q+1]-Mt)*H:it(k.p[Q+1]),Rt[Q]&&(Rt[Q+1]=ct?it(Mt)+.09+(Rt[Q+1]-Mt)*H:it(Rt[Q+1]),Rt[Q+2]*=pt)}let bt=k.finish(),Et=bt.material.clone(),Nt={value:0},zt={value:0},Wt={value:0};bt.geometry.setAttribute("hinge",new Qt(Rt,3));let ot=Et.onBeforeCompile;Et.onBeforeCompile=Q=>{ot?.call(Et,Q),Q.uniforms.stride=Nt,Q.uniforms.blink=zt,Q.uniforms.wave=Wt,Q.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+Q.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float a=hinge.x>2.?0.:sign(hinge.x)*stride;
   if(hinge.x==2.)a-=wave;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
   if(hinge.x==2.&&wave>1.6){
    float bend=smoothstep(1.6,2.5,wave)*smoothstep(.0,1.6,hinge.y-position.y);
    transformed.x*=1.-.74*bend;
    transformed.z*=1.-.37*bend;
   }
   if(hinge.x>2.) transformed.y=mix(transformed.y,hinge.y,blink);
  `)},bt.material=Et,bt.castShadow=!1,U.add(bt),U.userData.stride=Nt,U.userData.blink=zt,U.userData.trade=c,U.userData.gesture=Wt;let vt=s?.88+.048*(t%4):f?.754:h?.89:.927+.038*(o%5);return U.scale.setScalar(vt*(z?2.13:I?.69:w?1.18:1)),U}function d8(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Er(i)==="giant"?.5:1)))}function b2(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,h,f,u=n,d)=>{let p,g=1/0;if(c)for(let x of c.districts){if(!i0[x.kind])continue;let _=h-c.x-x.x,S=f-c.y-x.z,w=x.kind==="capital"?255:174,A=(_*_+S*S)/(w*w);if(A>=1)continue;let I=A*(x===r?.81:1);I<g&&(g=I,p=x)}if(!p){for(let x of s)x.visible=!1;return}if(r!==p||o!==u){for(let x of s)i.remove(x),x.children[0].geometry.dispose(),x.children[0].material.dispose();r=p,o=u,a=Er(c)==="giant",s=[]}let b=p.kind==="ward",m=p.kind==="farm",T=p.kind==="capital",y=d8(c,p),v=Ge(l*ln/180),M=u==="lite"?Math.max(3,Math.ceil(y*.64)):y;for(;s.length<M;){let x=c.alien?Xl(t,s.length,c,u):fa(t,s.length,c,Er(c),null,p,u);c.alien&&s2(x.children[0],c.alien),s.push(x),i.add(x)}for(let x=0;x<M;x++){let _=s[x],S=_.userData,w=S.trade;if(_.visible=x<2||w==="watch"||v>-.12-.085*((x+c.id)%7),!_.visible)continue;let A=w==="neighbor",I=p.kind==="town"&&x>=2&&(w==="trader"||w==="gardener"||w==="artisan"),z=b?p.end/2-3:A?28:m?44:T?94:I?9+Math.floor(x/2)*1.92:x<2?45:x<6?49:p.kind==="port"?48+x*.72:51+Math.floor(x/2)*1.67,E=!A&&(T?x%3!==0:!m&&!b&&!I&&x%2),R=z*ln/4.1,L=A?8:I?7.5:w==="watch"?1.8:3.7,D=((A?2:x)*2.4+1.02+ln/2)/ln,F=l+D*R+Math.floor(D)*L,U=Math.floor(F/(R+L)),k=F-U*(R+L),C=U*ln-ln/2+Math.min(1,k/R)*ln,O=Math.max(0,Math.min(1,(k-R)*3,(R+L-k)*3)),N=A?(x===2?-1:1)*(a?3.15:2.46):I?(x%2?1:-1)*(5.33+.42*O):(a?3:4)*Ge(C),W=z*Se(C);if(p.kind==="town"&&x>0)for(let q=0;q<x;q++){if(!s[q].visible)continue;let Z=s[q].position,X=Z.x-c.x-p.x,H=Z.z-c.y-p.z,et=W-(E?X:H),at=N-(E?H:X);if(et*et+at*at<3.24){let it=Math.abs(N)>4.5?-Math.sign(N):at>=0?1:-1;N=Math.max(-5.8,Math.min(5.8,N+it*(1.8-Math.sqrt(et*et+at*at))))}}let P=p.x+(E?W:N),G=p.z+(E?N:W);b&&([P,G]=p.point(z+6+W,N)),T&&(E?G+=x%3===1?-24:104:G+=43),m&&(G+=21);let V=c.alien&&x===0&&p.kind==="town";V&&(P=p.x,G=p.z+45);let Y=V?0:Se(5.2*l/_.scale.x+x)*(.11+.37*Math.abs(Ge(C)))*(1-O),$=E?Math.atan2(z*Ge(C),-4*Se(C)):Math.atan2(-4*Se(C),z*Ge(C))+(b?Math.atan2(p.dx,p.dz):0),K=A?-Math.sign(N)*ln/2+(b?Math.atan2(p.dx,p.dz):0):I?Math.sign(N)*ln/2:$+.83;_.position.set(c.x+P,e(c,P,G)+.14,c.y+G),_.rotation.y=$+O*Math.atan2(Se(K-$),Ge(K-$)),V&&d&&d.copy(_.position),V&&(_.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*Se(.68*l)),_.children[0].position.y=.075*Math.abs(Y),S.stride.value=Y,S.clock&&(S.clock.value=l);let B=A&&u!=="lite"&&Math.abs(Se((l+3)*ln/180))<.43;S.gesture.value=O*(B?.65+1.98*Math.max(0,Se(2*l+x)):A?.66+.49*Se(4*l+x*3):w==="artisan"?.85+.47*Se(l*7):I?1.04+.26*Se(l*3):.44+.16*Se(l*4)),S.blink.value=Math.max(0,.95-Math.abs((l+x*1.37)%(3.36+.31*(x%5))-2.24)*11),S.move?S.move(l,5.2*l/(_.scale.z*(S.stepScale||1))+x,k>=R?0:.48*Math.hypot(Ge(C),(A||I?0:(a?3:4)/z)*Se(C))):_.scale.y=_.scale.x*(1+.012*Ge(4*l+x))}}}var{PI:bn,sin:we,cos:Gn}=Math,Rs=2*bn,me="#ffbe3f",Qi="#fff2a3",Wn="#121733",Ai="#1d4265",s0="#f32c23",ei="#6a3026",Ar="#a1502e",ha="#197d85",p8="#fff1c7";function Tn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Zl(i,t,e){for(let n=0;n<8;n++){let s=n*bn/4,r=(a,o)=>t(we(a)*e*o,Gn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Qi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),me)}}function _2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],f=r[c*3+1],u=r[c*3+2],d=e?-h/6:(-.58-u)/3,p=we(l-6*d)*d;e?s.setXYZ(c,h,f+.24*p,u+.73*p):s.setXYZ(c,h+.38*p,f+.23*p+(o?.7:0)*d,u)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function M2(i,t){if(i.paintedPeople)return $d();if(i.realPeople)return Pd();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,f=new i,u="#ffb888",d="#d36b55",p="#221b38",g="#493254",b="#956080",m="#15244a",T="#147a8c",y="#40dfd3",v="#d51a40",M="#8d183e",x="#ffefd4";function _(k,C,O=10){let N=([W,P,G,V],Y)=>[P*we(Y*Rs/O),W,V+G*Gn(Y*Rs/O)];for(let W=1;W<C.length;W++)for(let P=0;P<O;P++){let G=C[W-1],V=C[W];Tn(k,N(G,P),N(G,P+1),N(V,P+1),N(V,P),G[4])}}function S(k,C,O,N,W){let P=k.finish();return P.position.set(O,N,W),C.add(P),P}_(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,Ai],[3.27,.51,.38,0,m],[4.13,.72,.46,0,Ai],[4.48,.79,.39,0,m],[4.6,.31,.27,0,u],[5,.26,.26,0]],12);for(let k of[-1,1]){l.tri([0,3.38,.45],[k*.44,4.49,.4],[0,4.5,.5],x),l.tri([0,3.38,.45],[k*.66,4.11,.3],[k*.44,4.49,.4],T),l.bar(me,[0,3.38,.46],[k*.44,4.49,.41],.034),l.part("round",T,k*.74,4.35,0,.36,.23,.38),l.part("ball",me,k*.74,4.45,.02,.35,.15,.39);for(let V=0;V<3;V++)l.part("ball",me,k*(.18+.09*V),3.49+.2*V,.425,.059,.064,.052);for(let V=-3;V<=3;V++){let Y=V*.46,$=(K,B)=>[k*(.74+.356*Gn(K)),4.4-B,.38*we(K)];l.tri($(Y-.23,0),$(Y+.23,0),$(Y,.34+.04*Gn(V*bn)),V%2?me:Qi)}let C=new i,O=new i,N=new i,W=new i;_(C,[[-1.72,.168,.16,.08,Wn],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,Ai],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,Wn],[.12,.217,.22,0]]),e2(O,k,Wn,Ar,ei,me),_(O,[[-.64,.218,.22,0,ei],[-.5,.256,.29,-.028,me],[-.455,.27,.3,-.029,ei],[-.322,.286,.29,-.015,Wn],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),O.part("box",me,k*.196,-1.251,0,.046,.122,.18);for(let V=0;V<4;V++){let Y=-.62-.139*V;O.bar(Ar,[k*.103,Y,.19],[-k*.103,Y-.117,.196],.026)}let P=S(C,e,k*.285,3.38,0);P.rotation.z=k*.034,s.push(P),a.push(S(O,P,0,-1.61,.065)),_(N,[[-1.14,.16,.181,0,Ai],[-1.025,.193,.194,0,Wn],[-.94,.196,.208,0,Ai],[-.89,.23,.23,0,m],[-.54,.211,.216,0,Ai],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),_(W,[[-1.063,.127,.16,0,ei],[-.824,.123,.153,0,me],[-.793,.14,.165,0,ha],[-.439,.211,.203,0,me],[-.398,.22,.209,0,ei],[-.293,.227,.224,0,m],[-.244,.174,.17,0,Ai],[.097,.183,.172,0]]);for(let V=0;V<3;V++)W.part("ball",Qi,k*.18,-.467-.11*V,.042,.04,.046,.045);W.part("round",ei,0,-1.01,0,.146,.203,.194),W.part("ball",me,k*.138,-.989,0,.042,.103,.104);for(let V=0;V<4;V++){let Y=.13-.083*V;W.bar(u,[0,-1.102,Y],[-k*.056,-1.303+.024*Math.abs(V-1),Y+.024],.044)}W.bar(u,[-k*.076,-.953,.126],[-k*.123,-1.114,.191],.069);let G=S(N,n,k*.763,4.332,0);G.rotation.z=k*.113,r.push(G),o.push(S(W,G,0,-1.012,0))}_(l,[[2.79,.65,.48,0,M],[2.96,.662,.5,0,v],[3.15,.6,.48,0,ei],[3.38,.6,.46,0,me],[3.42,.56,.44,0]]),l.part("box",me,.05,3.265,.5,.48,.27,.084),l.part("box",ei,.05,3.265,.56,.31,.132,.06),l.bar(ei,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",ei,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Ar,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",me,.61,3.06,-.61,.076,.08,.053),_(l,[[4.27,.49,.51,0,M],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,M],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),Zl(l,(k,C)=>[k-.26,C+4.48,.74],.225);let w=k=>[-.87+.96*k,2.68+1.096*k,-.565-.057*k];for(let[k,C,O,N]of[[0,1,.169,ei],[0,.1,.192,me],[.8,.85,.19,me],[.92,1,.192,me],[1,1.11,.131,x],[1.11,1.16,.132,Qi]])l.bar(N,w(k),w(C),O);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let k=0;k<16;k++){let C=k/15;l.part("ball",k%2?me:Qi,.16+.51*C,3.211-.142*we(bn*C)+.322*C,.51-.263*C*C,.043,.038,.05)}l.part("round",y,.396,3.106,.48,.061,.116,.065);let A=S(l,n,0,0,0);_(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,u],[.41,.638,.568,.16,u],[.8,.765,.702,.07,u],[1.19,.739,.72,.02,u],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let I=(k,C,O=0)=>[k,C,.783-.58*k*k+O];for(let k of[-1,1]){let W=function(P,G,V,Y,$,K){let B=q=>O(P+Gn(q)*V,G+we(q)*Y,$);for(let q=0;q<14;q++)h.tri(O(P,G,$+.012),B(q*Rs/14),B((q+1)*Rs/14),K)};c.part("ball",u,k*.716,.61,.047,.15,.215,.15),c.part("ball",me,k*.79,.437,.12,.088,.096,.086),c.part("cliff",y,k*.79,.28,.12,.065,.21,.072);let C=(P,G,V=0)=>I(k*P,G,V),O=(P,G,V=0)=>C(P,G,V+.021),N=(P,G,V=0)=>O(.108+.417*P,.066*P-.035+(G?.145:-.117)*we(bn*P)**.68,V);for(let P=0;P<10;P++){let G=P/10,V=(P+1)/10;Tn(h,N(G,0),N(V,0),N(V,1),N(G,1),"#fff9eb");let Y=$=>{let K=N($,1,.083);return K[1]+=.022+.038*$,K};Tn(h,N(G,1,.082),N(V,1,.082),Y(V),Y(G),Wn)}W(.301,.005,.131,.15,.016,Wn),W(.301,-.009,.111,.117,.032,"#007483"),W(.301,-.051,.097,.067,.048,y),W(.301,.034,.062,.094,.061,Wn),W(.3-k*.061,.07,.041,.045,.097,"#fffff5"),W(.348,-.063,.021,.02,.087,Qi),h.tri(O(.399,.13,.082),O(.472,.067,.08),O(.599,.142,.051),Wn),h.tri(O(.429,.119,.083),O(.508,.059,.081),O(.557,.179,.049),Wn),c.tri(C(.101,.969,.014),C(.432,1.065,.013),C(.285,.969,.025),p),c.tri(C(.285,.969,.025),C(.432,1.065,.013),C(.592,1.02,.003),p);for(let P=0;P<3;P++){let G=.38+P*.056;c.tri(C(G,.569,.01),C(G+.029,.616,.011),C(G+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let k=0;k<8;k++){let C=(P,G)=>I(.357*P-.174,.365+.063*(2*P-1)**2+.023*P-(1-P)*P*G,-.024),O=k/8,N=(k+1)/8;Tn(c,C(O,0),C(N,0),C(N,.302),C(O,.302),"#7f283d");let W=P=>{let G=C(P,.138);return G[2]+=.014,G};c.tri(C(O,0),C(N,0),W((O+N)/2),x)}function z(k,C,O,N,W,P){let[G,V,Y]=k,$=[G+(C[0]-G)*.39+N,V+(C[1]-V)*.42,Y+(C[2]-Y)*.39+W],K=H=>[$[0]+H*O*W/.22,$[1],$[2]-H*O*N/.22],B=K(-1),q=K(1),Z=[$[0]+N*.43,$[1],$[2]+W*.43];c.tri(k,B,Z,P),c.tri(k,Z,q,p),c.tri(B,C,Z,p),c.tri(Z,C,q,P),c.tri(B,k,q,p),c.tri(B,q,C,p);let X=H=>Z.map((et,at)=>et+(C[at]-et)*H+(at===0?N:at===2?W:0)*.046);c.tri(B,X(.06),X(.19),b)}for(let k=-5;k<=5;k++){let C=bn+k*.324;z([.68*we(C),1.42,.67*Gn(C)-.13],[1.02*we(C+.19),.13+.23*Gn(k*2),1.05*Gn(C+.19)-.09],.251,.213*we(C),.213*Gn(C),k%3?g:b)}for(let[k,C,O]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])z([k,1.61,.51],[C,O,.86-.88*C*C],.191,.05,.226,g);_(c,[[1.37,.92,.85,0,M],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,Wn],[2.16,.04,.04,0]],14);let E=(k,C,O=0)=>{let N=.5+.5*Gn(3*k),W=.73+C*(.94-.47*N);return[W*we(k),1.371+O+.585*C*C*N+.117*we(k),W*Gn(k)]};for(let k=0;k<30;k++){let C=Rs*k/30,O=Rs*(k+1)/30;for(let N of[.5,1])Tn(c,E(C,N-.5),E(O,N-.5),E(O,N),E(C,N),N<1?Ai:Wn);Tn(c,E(C,1),E(O,1),E(O,1,.08),E(C,1,.08),me)}for(let k of[-1,1]){let C=k<0?-1.018:1.209;c.part("round",T,0,1.864,C,.369,.345,.112),Zl(c,(O,N)=>[O,1.864+N,C+k*.128],.348)}for(let k=0;k<30;k++){let C=k*Rs/30,O=(k+1)*Rs/30;Tn(c,E(C,.851,.028),E(O,.851,.028),E(O,.906,.028),E(C,.906,.028),v),k%2===0&&c.tri(E(C,.85,.031),E(O,.85,.031),E((C+O)/2,.72,.031),me)}let R=(k,C)=>[-.69-1.89*k+.206*we(k*bn)+C,1.626+3.19*k-1.97*k*k+C*.887,-.476+.273*we(k*bn)];for(let k=0;k<16;k++){let C=k/16,O=(k+1)/16;c.bar(Qi,R(C,0),R(O,0),.025);for(let N of[-1,1]){let W=.393*N*we(C*bn),P=.393*N*we(O*bn);Tn(c,R(C,0),R(O,0),R(O,P),R(C,k%3?W:W*.39),k>12?x:N<0?T:y),c.tri(R(C,.16*W),R(O,P),R(O,.71*P),N<0?y:x)}}for(let k=0;k<10;k++){let C=(W,P)=>[-.89-1.47*W+.28*we(bn*W)+P*.4,1.72+.52*W+.44*we(bn*W)+P,-.66-.39*W],O=k/10,N=(k+1)/10;Tn(c,C(O,0),C(N,0),C(N,.22*we(bn*N)),C(O,.22*we(bn*O)),k>7?Qi:v),c.tri(C(O,0),C(N,0),C(N,-.14*we(bn*N)),me)}for(let k of[-1,1])for(let C=0;C<4;C++){let O=C*.091;z([k*(.578+O),1.369,.463-O],[k*(.622+O),.496-C*.136,.521-O],.136,k*.064,.12,g)}let L=S(c,A,0,4.718,0),D=S(h,L,0,.768,0);L.scale.set(.717,.722,.721);for(let k of[-1,1]){let C=(N,W)=>[k*(.057+N*(.581+.58*W)+W*.17),2.965-W*(1.59-.36*N),-.59-.54*W+N*N*.616];for(let N=0;N<6;N++){let W=N/6,P=(N+1)/6;for(let[G,V,Y]of[[0,.69,m],[.69,.889,T],[.889,.942,me],[.942,1,Wn]])Tn(f,C(W,G),C(P,G),C(P,V),C(W,V),Y);f.tri(C(W,.69),C(P,.69),C((W+P)/2,.852),y)}let O=(N,W)=>[.46+N*(k===1?2.44:.85),4.558-.82*N+.16*we(N*7)+W*(1-N*.36)-(k<0?.47*N:0),-.59-N*(k===1?2.4:2.93)];for(let N=0;N<14;N++){let W=N/14,P=(N+1)/14;Tn(f,O(W,-.26),O(W,.26),O(P,.26),O(P,-.26),N===12?me:k===1?v:M),Tn(f,O(W,.26),O(W,.31),O(P,.31),O(P,.26),N===12?x:"#ff7151")}}let F=(k,C,O=0)=>[-.655+k*.934-C*(1.32-.61*k)+.13*we(C*bn),4.547-C*(2.77-.63*k+.162*Gn(k*6*bn))-.145*k,-.633-C*(1.61+.22*we(k*bn))+.094*Gn(k*6*bn)*C-O];for(let k=0;k<18;k++){let C=k/18,O=(k+1)/18,N=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let W=1;W<N.length;W++){let P=N[W-1],G=N[W],V=[m,Ai,T][k%3];Tn(f,F(C,P),F(O,P),F(O,G),F(C,G),k===0||k===17?me:W<5?V:W===5?ha:W===6?y:W===7?me:Wn)}k%3===0&&f.tri(F(C,.865,.018),F(O,.865,.018),F((C+O)/2,.574,.018),Qi)}Zl(f,(k,C)=>F(.49+.71*k,.424-.37*C,.088),.44),_2(n,f,!1);let U=n.userData.tick;return e.userData.tick=(k,C,O)=>{if(!e.visible)return;U(k,C),D.scale.y=1-.972*Math.max(0,1-Math.abs(k%4.38-3.91)*12),L.rotation.y=(C?.036:.164)*we(k*1.42),L.rotation.z=.039*we(k*1.32)+(C?.045*s[0].rotation.x:0),L.rotation.x=C?.038*we(k*9):.047*we(k*1.84),A.position.y=.029*we(k*2.55);let N=C?O===void 0?s[0].rotation.x/.69:we(O):0,W=.69*Math.abs(N),P=Math.min(1,Math.max(0,(W-.28)/.22)),G=1.61*(1-Gn(W))+1.67*(1-Gn(.31*W))+.046*W+.19*Math.abs(N)*P;n.position.y=.54-G;for(let V=0;V<2;V++){let Y=.69*(V?-N:N);s[V].position.y=3.38-G,a[V].rotation.x=Y<0?-Y*.69:Y*.36,o[V].rotation.x=-.186-(C?.31*Math.max(0,-r[V].rotation.x):.032*we(k*1.93+V))}},{group:e,legs:s,arms:r}}function Jl(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,f,u)=>{let[d,p,g]=s[h];return[f*p*(.62+u*.38),-1.3+u*(g+1.3),d]},a=[ei,Ar,ei,Ar,me,Ai,Ai,me];for(let h=0;h<s.length;h++){for(let f of[-1,1])if(h){for(let d=0;d<8;d++)Tn(n,r(h-1,f,d/8),r(h,f,d/8),r(h,f,(d+1)/8),r(h-1,f,(d+1)/8),a[d]);let u=(d,p)=>{let g=r(d,f,1);return g[1]+=p,g};n.bar(Ai,u(h-1,0),u(h-1,1.02),.127),n.bar(Ar,u(h-1,1),u(h,1),.145),n.bar(me,u(h-1,.5),u(h,.5),.053)}if(h)Tn(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let f=0;f<8;f++)Tn(n,r(0,-1,f/8),r(0,1,f/8),r(0,1,(f+1)/8),r(0,-1,(f+1)/8),a[f])}n.part("box",Ai,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",me,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",ha,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let f of[.88,1.71])n.part("box",Qi,h*f,4.04,-8.59,.67,1.21,.12),n.part("box",me,h*f,4.03,-8.68,.78,.093,.08),n.part("box",Qi,h*2.36,4.05,-7+1.57*(f-1.3),.09,1.14,.84);n.part("box",me,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",ei,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",Wn,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(me,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let f=1;f<6;f++){let[u,d,p]=r(f,h,.75);n.part("round",me,u,d,p,.16,.29,.29),n.part("round",Wn,u+h*.09,d,p,.14,.2,.2)}}n.part("round",ha,0,2.36,-8.77,.96,.98,.15),Zl(n,(h,f)=>[h,2.36+f,-8.97],.95),n.bar(Ar,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",me,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",Wn,h*.67,5.56,11.32,.18,.24,.25);for(let f=0;f<3;f++)n.tri([h*.41,5.5,10.31],[h*(2.94-f*.54),7.3-.47*f,8.56-f*.44],[h*.48,4.79,10.45-f*.4],f%2?me:Qi)}n.part("cylinder",ei,0,9.62,0,.25,16.8,.25),n.bar(Ar,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(ei,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(me,[h*5,14.41,0],[0,16.57,0],.071);for(let f=0;f<8;f++){let u=f/8,d=(f+1)/8,p=m=>[h*3.37*m,15.75-m*13.35,4.86*m],g=p(u),b=p(d);n.bar(Wn,g,b,.061),n.tri(g,b,[g[0]+h*.44,g[1]-.9,g[2]-.99],f%2?me:s0)}}let o=(h,f,u=0)=>[h,f,.36+2.34*we((f-5.44)*bn/9)-u];for(let h=0;h<18;h++){let f=5.44+.5*h;for(let[u,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=h===1||h===16?me:h===0||h===17||u!==-4.21?ha:p8;Tn(n,o(u,f),o(d,f),o(d,f+.5),o(u,f+.5),p)}}let l=(h,f)=>o(f*we(h),9.95+Gn(h)*f,.112);for(let h=0;h<32;h++){let f=Rs*h/32,u=Rs*(h+1)/32;Tn(n,l(f,2.09),l(u,2.09),l(u,2.44),l(f,2.44),s0)}for(let h=0;h<8;h++){let f=h*bn/4;for(let u of[-1,1]){let d=(b,m)=>o(b*we(f)+m*Gn(f),9.95+b*Gn(f)-m*we(f),.26),p=h%2?1.99:3.31,g=u<0?Ai:ha;n.tri(d(0,0),d(.79,u*.49),d(.79,0),g),Tn(n,d(.79,0),d(.79,u*.49),d(.5*p+.395,u*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,u*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",me,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let f=h/10,u=f+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*we(5*p),0];Tn(c,d(f,-1),d(u,-1),d(u,1),d(f,1),h===2?me:s0)}return _2(e,c,!0),e}var{sin:oe,cos:Ht,PI:oc,max:ac}=Math,di=oc*2,$l={hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:["#4f5566","#2d3140","#e8d36b"]},boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:["#6d4331","#3c2622","#ffd9a0"]},cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:["#c9823a","#5d3520","#9df08a"]},bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:["#5a3f3a","#2b2024","#ff9a4a"]},stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:["#9a6b45","#5a3a26","#e9f6ff"]},rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:["#6c6470","#3c3742","#ff8f7a"]},lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:["#4f8a5c","#2c4f45","#ffd34a"]},crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:["#d4573c","#8f2f2c","#fff0c0"]},spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:["#3b3344","#221c2c","#ff5964"]},beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:["#2f6a78","#173842","#b8ff8a"]},crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:["#2a2b3c","#15161f","#ffcf5a"]},moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:["#cdb7e6","#8169a8","#fff"]},bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:["#4a3550","#2b2033","#ff7a6a"]},wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:["#f2b632","#3a2a1c","#ff6a4a"]},ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:["#3f77a8","#22456b","#c6fbff"]},jelly:{bell:1,fly:3.4,c:["#8fe3ff","#d98cff","#fff"]},wisp:{orb:1,fly:3,c:["#ffe9a0","#ffb14a","#fff"]},slack:{ghost:1,c:["#cfd8dd","#8b98a6","#10151f"]},drowned:{ghost:1,c:["#7fa79c","#3f5f60","#ffeea0"]},shade:{ghost:1,c:["#2a2440","#15112a","#ff5a6a"]},bride:{ghost:1,veil:1,c:["#efe9f7","#b9add0","#4a2f66"]},golem:{golem:1,c:["#85808c","#5b5765","#ffb14a"]},brass:{golem:1,c:["#c08c3c","#7a5526","#8af0ff"]},ice:{golem:1,c:["#a9def2","#6da9c9","#ffffff"]},scarecrow:{golem:1,thin:1,hat:1,c:["#b9975a","#6b4a2c","#ff8a3a"]},puppet:{golem:1,thin:1,c:["#d9b48a","#8a3f4a","#222"]},mossman:{golem:1,c:["#5f8f4a","#3b5a35","#ffe27a"]},snake:{coils:9,c:["#5e9a4a","#2f5a34","#ffd34a"]},eel:{coils:9,c:["#3f5f86","#1f3353","#d7ff8a"]},worm:{coils:8,c:["#c98f6a","#8a5a44","#ffe0c0"]},slime:{blob:1,c:["#7fcf7a","#4f9a5c","#103018"]},cap:{blob:1,cap:1,c:["#f4e6cc","#c0425c","#2a1a20"]},urchin:{blob:1,spikes:1,c:["#5c3f78","#2f2142","#ffb0d0"]},fin:{fin:1,c:["#4a6378","#2b3d50","#fff"]},serpent:{hump:6,c:["#2f8a78","#17504e","#ffe06a"]},leviathan:{hump:5,big:1,c:["#4a4668","#282543","#ff7a5a"]},arms:{arms:7,c:["#a8455c","#6b2440","#ffe0b0"]},whale:{whale:1,c:["#4d6d8c","#c9dbe6","#111"]},maw:{maw:1,c:["#0f3c52","#0a2536","#c8fbff"]}},_n=(i,t,e)=>"#"+new Tt(i).lerp(new Tt(t),e).getHexString(),ua=(i,t,e)=>new lt(i,t,e),ge=(i,t,e,n,s=8)=>{let r=t.map(c=>ua(...c)),a=ua(1,0,0),o=ua(0,0,1),l=r.map((c,h)=>{let f=r[Math.min(r.length-1,h+1)].clone().sub(r[ac(0,h-1)]).normalize(),u=f.clone().cross(Math.abs(f.x)>.9?o:a).normalize(),d=u.clone().cross(f).normalize(),p=Array.isArray(e[h])?e[h]:[e[h],e[h]];return Array.from({length:s},(g,b)=>{let m=b/s*di;return c.clone().addScaledVector(d,oe(m)*p[0]).addScaledVector(u,Ht(m)*p[1]).toArray()})});for(let c=0;c<l.length-1;c++)for(let h=0;h<s;h++){let f=(h+1)%s,u=typeof n=="string"?n:n(c,(h+.5)/s*di),d=l[c],p=l[c+1];i.tri(d[h],p[h],p[f],u),i.tri(d[h],p[f],d[f],u)}},ke=(i,t,e,n,s)=>{let r=ua(...n).sub(ua(...e)),a=r.length();i.part("cone",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(ua(0,1,0),r.normalize()))},w2=(i,t)=>function(e,n,s,r){let a=$l[e],o=n||a.c[0],l=s||a.c[1],c=r||a.c[2],h=new jt,f=new i,u=[],d=_n(o,"#fff2dc",a.legs===4?.2:.35),p=_n(l,"#05060c",.45),g="#f3e8cf",b=(y,v)=>Ht(v)>.55?l:Ht(v)<-.6?d:o,m=(y,v,M,x)=>{let _=new i;x(_);let S=_.finish();return S.position.set(y,v,M),h.add(S),u.push(S),S},T=(y,v,M,x,_,S,w=1)=>{y.part("ball",p,v*M,x,_-S*.15,S*1.3,S*1.15,S*.9),y.part("ball",c,v*M,x,_+S*.25,S*.85,S*.75,S*.7),y.part("ball","#0b0a10",v*M*.97,x,_+S*.85,S*.2,S*.5,S*.18),w&&y.tri([v*(M-S*1.3),x+S*.35,_+S*1.1],[v*(M+S*1.6),x+S*1.5,_+S*.5],[v*(M-S*.6),x+S*1.7,_-S*.2],l)};if(a.legs===4){let[y,v,M]=a.body,x=a.h,_=a.head,S=M+_*.5,w=x+v*.45,A={hound:.5,cat:.6,rat:.85,stag:.62,boar:.95,bull:.78,lizard:.9}[e]||.7,I={hound:.25,boar:.45,bull:.55}[e]||.08;ge(f,[[0,x+.12*v,-M*1.02],[0,x+.1*v,-M*.78],[0,x+.14*v,-M*.25],[0,x,M*.25],[0,x+.12*v,M*.66],[0,x+.32*v,M*.98],[0,w,S]],[[.2*y,.25*v],[.82*y,.84*v],[A*y,A*v],[.98*y,1.02*v],[.88*y,(.92+I*.5)*v],[_*.78,_*.85],[_*.6,_*.6]],b,10);let z=a.snout||.35,E=S+_*(.55+1.25*z);ge(f,[[0,w+.1*_,S-_*.8],[0,w+.2*_,S-_*.2],[0,w+.16*_,S+_*.45],[0,w-.02*_,S+_*(.5+.6*z)],[0,w-.08*_,E]],[[.55*_,.6*_],[.92*_,.84*_],[.7*_,.6*_],[.42*_,.32*_],[.24*_,.18*_]],(L,D)=>L>2&&Ht(D)>.4?p:Ht(D)>.5?l:o),ge(f,[[0,w-.34*_,S],[0,w-.52*_,S+_*(.4+.5*z)],[0,w-.5*_,E-_*.12]],[[.5*_,.22*_],[.34*_,.15*_],[.16*_,.09*_]],(L,D)=>Ht(D)>.3?"#7a2a34":l),f.part("ball",p,0,w+.02*_,E,.14*_,.12*_,.12*_);for(let L of[-1,1]){if(T(f,L,_*.5,w+.34*_,S+_*.5,_*.2,!["stag","rat"].includes(e)),z>.5||e==="cat")for(let D of[.05,.32,.6]){let F=E-_*(.1+D*z),U=D<.1?.1:.06;ke(f,g,[L*_*(.16+.2*D),w-.2*_,F],[L*_*(.15+.2*D),w-(D<.1?.62:.42)*_,F],U*_),ke(f,g,[L*_*(.12+.2*D),w-.5*_,F-.12*_],[L*_*(.13+.2*D),w-.24*_,F-.12*_],U*.8*_)}if(a.ears){let D=e==="rat"?1.25:1;f.tri([L*_*.25,w+.85*_,S-.1*_],[L*_*.85,w+.55*_,S-.35*_],[L*_*.72*D,w+1.75*_,S-.55*_],l),f.tri([L*_*.33,w+.85*_,S-.04*_],[L*_*.78,w+.6*_,S-.26*_],[L*_*.69*D,w+1.55*_,S-.46*_],e==="rat"?"#d99a94":p)}if(a.tusks){let D=[L*_*.38,w-.4*_,E-.3*_];for(let[F,U,k,C]of[[.72,-.3,.02,.14],[.86,.12,.12,.1],[.74,.5,.02,.05]]){let O=[L*_*F,w+U*_,E+k*_];f.bar(g,D,O,C*_),D=O}}if(e==="bull"){let D=[L*_*.6,w+.62*_,S];for(let[F,U,k,C]of[[1.25,.66,.1,.22],[1.75,1,.45,.16],[1.8,1.5,.85,.09]]){let O=[L*_*F,w+U*_,S+k*_];f.bar(D[0]===L*_*.6?"#4b3a34":g,D,O,C*_),D=O}ke(f,g,D,[D[0]-L*.1,D[1]+.35*_,D[2]+.3*_],.09*_)}if(e==="stag"){let D=(F,U,k)=>[L*_*F,w+U*_,S+k*_];f.bar(g,D(.35,.75,-.1),D(.9,1.7,-.5),.1),f.bar(g,D(.9,1.7,-.5),D(1.25,2.8,-.35),.085),f.bar(g,D(1.25,2.8,-.35),D(.95,4,0),.06);for(let[F,U]of[[[.6,1.2,-.28],[.8,1.7,.7]],[[1,2,-.47],[1.9,2.5,.1]],[[1.25,2.8,-.35],[2.1,3.6,-.4]],[[1.12,3.4,-.18],[1.5,4.4,.1]]])ke(f,g,D(...F),D(...U),.08),f.part("ball",c,L*_*U[0],w+U[1]*_,S+U[2]*_,.09,.09,.09)}}if(e==="hound")for(let L=0;L<9;L++){let D=M*.95-L*M*.2,F=x+v*(1.02-.04*L)-(L===5||L===6?.2*v:0);ke(f,L%2?p:l,[0,F-.15,D],[0,F+.62-.045*L,D-.42],.17)}if(e==="hound")for(let L of[-1,1])for(let D=0;D<4;D++)f.bar(_n(o,g,.25),[L*y*.5,x+v*.62,M*(.3-.2*D)],[L*y*(.93-.09*D),x-v*.1,M*(.22-.2*D)],.05);if(e==="boar")for(let L=0;L<11;L++){let D=M*.95-L*M*.15,F=x+v*(1.18-.04*Math.abs(L-3));ke(f,L%2?p:"#8a5a3e",[(L%3-1)*.1,F-.3,D],[(L%3-1)*.2,F+.45,D-.3],.13)}if(e==="bull"){f.part("round",l,0,x+v*.85,M*.35,y*.72,v*.55,M*.42),f.part("round",p,0,w-.1*_,S-.35*_,_*.95,_*1.05,_*.5);for(let L=0;L<5;L++)f.bar("#d8a83c",[.2*_*oe(L*1.05-2.1),w-.42*_-.2*_*(1-Ht(L*1.05-2.1)),E+.1],[.2*_*oe(L*1.05-1.05),w-.42*_-.2*_*(1-Ht(L*1.05-1.05)),E+.1],.04)}if(e==="stag")for(let L=0;L<8;L++){let D=L/8*di;ke(f,d,[_*.7*oe(D),x+.45*v+_*.6*Ht(D),M*.92],[_*1.15*oe(D),x+.1*v+_*.95*Ht(D),M*.72],.2)}if(e==="cat")for(let L of[-1,1]){for(let D=0;D<5;D++)f.bar(p,[L*y*.2,x+v*(D===2?.82:.98),M*(.5-.28*D)],[L*y*(D===2?.68:.9),x+v*.15,M*(.42-.28*D)],.055);ke(f,g,[L*_*.24,w-.15*_,S+_*.72],[L*_*.26,w-1.02*_,S+_*.68],.11*_)}if(e==="lizard"){for(let L=0;L<9;L++){let D=M*.9-L*M*.24,F=.75-.05*Math.abs(L-3);f.tri([0,x+v*.8,D+.22],[0,x+v*.75,D-.3],[0,x+v+F*.8,D-.22],L%2?c:_n(c,l,.4))}for(let L of[-1,1])for(let D=0;D<4;D++)f.tri([L*_*.55,w+.5*_-.3*_*D,S-.35*_],[L*_*.55,w+.2*_-.3*_*D,S-.35*_],[L*_*1.55,w+.9*_-.55*_*D,S-.75*_],D%2?l:_n(c,o,.5))}if(a.tail){let D=a.tail,F=[],U=[];for(let k=0;k<=6;k++){let C=k/6,O=[0,1.35,1.9,2.6][D];F.push([e==="cat"||e==="rat"?.35*oe(C*4):0,x+(D===1?.95*C*C+.1:e==="cat"?-.35*oe(C*3)+.7*C*C*C:-(x-.25)*.8*C*C),-M*.9-O*C]),U.push((D===3?.5*v+.1:.2)*(1-C)+.035)}ge(f,F,U,(k,C)=>e==="rat"?"#c98d88":e==="cat"&&k%2?p:Ht(C)>.3?l:o,6)}let R=x-v*.2;for(let L of[-1,1])for(let D=0;D<2;D++){let F=M*.72*(1-2*D),U=ac(.6,v)*(e==="stag"?.75:1);m(L*y*.62,R,F,k=>{let C=D?1:0;if(ge(k,[[0,.3*v,0],[0,-.12*R,C*.08],[0,-.42*R,C*.2-.04],[0,-.66*R,-C*.22],[0,-.9*R,.02]],[[.3*U,.42*U],[.29*U,.4*U],[.17*U,.22*U],[.11*U,.14*U],[.13*U,.15*U]],(O,N)=>O>2||Ht(N)<-.5?l:o,7),e==="stag"||e==="bull"||e==="boar")k.part("box",p,0,-R+.12,.08,.36*U,.24,.42*U);else{k.part("ball",l,0,-R+.14,.12,.26*U,.16,.34*U);for(let O of[-.14,0,.14])ke(k,g,[O*U,-R+.14,.36*U],[O*1.25*U,-R+.02,.62*U],.055*U)}})}}else if(a.legs){let[y,v,M]=a.body,x=a.h,_=a.head;if(e==="spider"){ge(f,[[0,x+.5,-M*.15],[0,x+.85,-M*.55],[0,x+1.05,-M*1.2],[0,x+.75,-M*1.9],[0,x+.35,-M*2.25]],[[.35,.3],[1,.85],[1.35,1.15],[.9,.8],[.12,.12]],(w,A)=>Ht(A)>.85?c:Ht(A)>.2?l:o,10),f.part("round",o,0,x+.15,M*.25,y*.85,v*.62,M*.62),f.part("round",l,0,x+.2,M+.15,_,_*.8,_*.8);for(let[w,A,I,z]of[[.2,.42,.86,.17],[.5,.5,.66,.12],[.25,.72,.62,.11],[.62,.28,.55,.09]])for(let E of[-1,1])f.part("ball",c,E*w,x+A,M+I,z,z,z);for(let w of[-1,1])f.bar(p,[w*.25,x,M+.75],[w*.32,x-.3,M+1.05],.13),ke(f,g,[w*.32,x-.25,M+1.05],[w*.15,x-.95,M+.95],.1);for(let w=0;w<9;w++){let A=w*2.4;ke(f,p,[oe(A)*.9,x+1.2+.4*Ht(A),-M*(.7+.12*w)],[oe(A)*1.6,x+1.9+.5*Ht(A),-M*(.85+.12*w)],.05)}}else if(e==="crab"){ge(f,[[0,x+.05,-M*1.02],[0,x+.2,-M*.7],[0,x+.25,0],[0,x+.18,M*.65],[0,x+.02,M]],[[y*.5,v*.3],[y*.92,v*.8],[y*1.12,v*1.05],[y*.95,v*.75],[y*.55,v*.28]],(w,A)=>Ht(A)<-.1?d:w%2?l:o,12);for(let w=0;w<9;w++){let A=(w-4)*.33;ke(f,g,[y*1.02*oe(A),x+.35+.45*Ht(A),-.1],[y*1.35*oe(A),x+.6+1.05*Ht(A),-.45],.16)}for(let[w,A]of[[.5,.35],[-.7,-.2],[-.2,.55]])f.part("cone","#e9e2d2",w,x+v*1.1,A,.22,.3,.22);for(let w of[-1,1])f.bar(p,[w*.12,x-.1,M*1.02],[w*.3,x-.42,M*1.12],.07)}else{ge(f,[[0,x+.05,-M*1.05],[0,x+.3,-M*.6],[0,x+.35,0],[0,x+.2,M*.55]],[[.2,.2],[y*.95,v*.85],[y*1.05,v],[y*.75,v*.6]],(A,I)=>Ht(I)>.93||Ht(I)<-.2?p:A%2?o:_n(o,c,.18),14),f.part("round",l,0,x+.15,M*.75,y*.72,v*.6,.5),f.part("round",o,0,x+.1,M+.3,_*.85,_*.65,_*.8);let w=[0,x+.45,M+.55];for(let[A,I,z]of[[.95,.85,.16],[1.55,.95,.12]]){let E=[0,x+A,M+I];f.bar(p,w,E,z),w=E}for(let A of[-1,1])ke(f,p,w,[A*.45,x+2.1,M+1.15],.11);for(let A of[-1,1])ke(f,p,[A*.25,x,M+.8],[A*.12,x-.05,M+1.45],.1),f.part("ball",c,A*_*.6,x+.25,M+.65,.14,.14,.12)}if(a.stalks)for(let w of[-1,1])f.bar(o,[w*.5,x+v*.6,M*.8],[w*.6,x+v+.7,M],.1),f.part("ball",c,w*.6,x+v+.8,M,.24,.24,.24),f.part("ball","#0b0a10",w*.6,x+v+.8,M+.18,.08,.16,.1);let S=a.legs/2;for(let w of[-1,1])for(let A=0;A<S;A++){let I=M*.72*(1-2*A/(S-1)),z=(A-(S-1)/2)*-.42,E=e==="spider"?1.25:.5,R=e==="spider"?1.9:1.4;m(w*y*.8,x,I,L=>{let D=[w*y*.85,E,z],F=[w*y*R,-x,z*1.9];ge(L,[[0,0,0],[D[0]*.5,E*.62,D[2]*.5],D],[.13,.19,.12],o,6),ge(L,[D,[(D[0]+F[0])/2+w*.12,(D[1]+F[1])/2+.2,(D[2]+F[2])/2],F],[.13,.11,.02],U=>U?p:l,6)})}if(a.claws)for(let w of[-1,1])m(w*y*.9,x,M*.8,A=>{ge(A,[[0,0,0],[w*.55,.1,.35],[w*.75,.25,.95]],[.18,.24,.2],l,7),A.part("round",o,w*.78,.38,1.55,.56,.5,.72),ge(A,[[w*.95,.5,1.9],[w*1.05,.66,2.45],[w*.72,.55,2.95]],[.3,.22,.03],I=>I?g:o,7),ge(A,[[w*.55,.2,1.95],[w*.4,.12,2.4],[w*.62,.22,2.8]],[.22,.15,.03],I=>I?g:l,7);for(let I=0;I<3;I++)A.part("cone",g,w*(.72+.03*I),.42,2.1+.24*I,.07,.2,.07)})}else if(a.wings){let[y,v,M]=a.body,x=a.head,_=a.wings;if(ge(f,[[0,0,-M*1.05],[0,0,-M*.5],[0,.03,M*.2],[0,.12,M*.8],[0,.18,M+.1]],[[y*.15,v*.15],[y*.75,v*.7],[y,v],[y*.7,v*.75],[x*.6,x*.6]],(S,w)=>e==="wasp"||e==="moth"?S%2?l:o:b(S,w),9),e!=="ray"&&f.part("round",o,0,.2,M+.15,x,x*.95,x),e==="crow"){ge(f,[[0,.16,M+.45],[0,.1,M+.85],[0,-.08,M+1.25]],[.17,.12,.02],"#e2a63a",6);for(let S of[-1,0,1])f.tri([S*.1-.08,0,-M*.8],[S*.1+.08,0,-M*.8],[S*.42,-.05,-M*1.9],S?l:o);for(let S=0;S<4;S++)ke(f,l,[0,.45+.05*S,M+.2-.15*S],[0,.85-.03*S,M-.15-.2*S],.09)}if(e==="wasp"){ke(f,p,[0,0,-M],[0,-.35,-M-1],.11);for(let S of[-1,1]){ke(f,p,[S*.2,0,M+.4],[S*.05,-.1,M+.85],.08),f.bar(p,[S*.12,.5,M+.3],[S*.4,.95,M+.75],.035);for(let w of[.4,0,-.4])f.bar(p,[S*.3,-.3,w],[S*.55,-1,w-.2],.04)}}if(e==="bat")for(let S of[-1,1])ke(f,g,[S*.12,.02,M+.5],[S*.12,-.25,M+.52],.05),f.tri([S*.08,.5,M+.15],[S*.42,.35,M+.05],[S*.5,1.35,M-.05],l),f.tri([S*.14,.52,M+.19],[S*.38,.42,M+.12],[S*.46,1.15,M+.02],"#c0707a");if(e==="moth")for(let S=0;S<9;S++)f.part("ball",d,.36*oe(S*.7),.2+.3*Ht(S*.7),M*.75,.16,.16,.16);if(e==="ray"){ge(f,[[0,0,-M*.9],[.1,.05,-M*1.7],[-.1,0,-M*2.6]],[.13,.08,.02],l,6);for(let S of[-1,1])ke(f,o,[S*.4,0,M*.9],[S*.62,-.1,M*1.5],.13)}for(let S of[-1,1]){if(f.part("ball",c,S*(e==="ray"?.6:x*.6),.3,e==="ray"?M*.6:M+.1+x*.6,e==="wasp"||e==="moth"?.2:.14,e==="wasp"?.26:.14,.13),a.stalks)for(let w=0;w<4;w++)f.bar(l,[S*(.1+.12*w),.4+.18*w,M+.2+.14*w],[S*(.22+.12*w),.58+.18*w,M+.34+.14*w],.035),f.bar(l,[S*(.2+.12*w),.55+.18*w,M+.32+.14*w],[S*(.45+.1*w),.6+.18*w,M+.3+.14*w],.02);m(S*y*.6,.1,0,w=>{if(e==="crow"){let A=[S*_*.62,.18,.42];w.tri([0,0,M*.8],A,[0,0,-M*.7],o),w.tri(A,[S*_*.5,.05,-M*.9],[0,0,-M*.7],l);for(let I=0;I<6;I++){let z=.1+I*.3;w.tri([A[0]-S*.09*I,.16,A[2]-.16*I],[A[0]-S*(.09*I+.14),.14,A[2]-.16*I-.22],[S*(_*.62+Ht(z)*_*.5-.08*I),.12,A[2]+.25-oe(z)*_*.62],I%2?o:l)}}else if(e==="bat"){let A=[S*_,.35,-.1],I=[A,[S*_*.86,.05,-M*2.1],[S*_*.5,0,-M*2.2],[S*_*.16,0,-M*1.4]],z=[S*_*.42,.42,.55],E=[[S*_*.82,.1,-M*1],[S*_*.62,.05,-M*1.55],[S*_*.3,.02,-M*1.4]];w.bar(l,[0,0,.2],z,.07);for(let R of I)w.bar(l,z,R,.035);for(let R=0;R<3;R++)w.tri(z,I[R],E[R],o),w.tri(z,E[R],I[R+1],_n(o,c,.12));w.tri(z,I[3],[0,0,.2],o),ke(w,g,z,[z[0]+S*.05,z[1]+.35,z[2]+.2],.05)}else if(e==="moth")w.tri([0,0,M*.7],[S*_*.9,.3,M*1.3],[0,0,-.1],o),w.tri([S*_*.9,.3,M*1.3],[S*_*.95,.2,-.15],[0,0,-.1],_n(o,l,.4)),w.tri([0,0,0],[S*_*.72,.1,-.3],[S*_*.6,.02,-M*1.9],l),w.tri([0,0,0],[S*_*.6,.02,-M*1.9],[S*.2,0,-M*1.1],o),w.part("ball",p,S*_*.62,.23,.35,.36,.05,.36),w.part("ball",c,S*_*.62,.26,.35,.22,.06,.22),w.part("ball",c,S*_*.42,.06,-.75,.16,.05,.16);else if(e==="wasp")w.tri([0,.1,.25],[S*_*1.15,.35,.15],[S*_*.85,.2,-.55],"#dfeaf2"),w.tri([0,.1,.25],[S*_*.85,.2,-.55],[0,.05,-.1],"#b9cbd8"),w.tri([0,.05,-.1],[S*_*.75,.15,-.6],[S*_*.4,.05,-1],"#cfdde6");else{let A=[S*_,.25,-.25];w.tri([0,0,M*.95],[S*_*.5,.15,M*.65],[0,0,-M*.7],o),w.tri([S*_*.5,.15,M*.65],A,[S*_*.42,.06,-M*.55],_n(o,l,.35)),w.tri([S*_*.5,.15,M*.65],[S*_*.42,.06,-M*.55],[0,0,-M*.7],l);for(let[I,z]of[[.35,.25],[.55,0],[.3,-.3]])w.part("ball",c,S*_*I,.16,z,.12,.04,.12)}})}h.userData.fly=a.fly}else if(a.ghost){let y=(x,_)=>x<2?Ht(_*5+x)>0?p:l:Ht(_*3)>.4?l:o,v=e==="shade",M=v?.72:1;if(ge(f,a.veil?[[0,.1,-.3],[0,.9,-.12],[0,2.1,0],[0,3.1,0],[0,4.1,0],[0,4.65,.05]]:[[.1,.55,-.15],[-.05,1.2,-.05],[.08,2.1,0],[0,3.1,0],[0,4.1,-.05],[0,4.6,.05]],a.veil?[[2.2,2.4],[1.75,1.8],[1.05,1],[.55,.45],[.75,.5],[.25,.25]]:[[1.05*M,.9*M],[.82*M,.72*M],[.72*M,.6*M],[.68*M,.5*M],[.95*M,.55*M],[.3,.3]],a.veil?(x,_)=>Ht(_*7)>0?o:_n(o,l,.45):y,12),e==="slack"){ge(f,[[0,4.4,-.1],[0,5,-.22],[0,5.75,-.12],[0,6.15,.3]],[[.62,.55],[.78,.7],[.62,.66],[.08,.1]],(x,_)=>Ht(_)<-.35?p:o,12),f.part("ball","#07080d",0,5.15,.38,.5,.62,.32),f.part("ball",c,0,5.02,.62,.2,.34,.12);for(let x=0;x<5;x++)f.bar(_n(l,"#fff",.3),[-.5+.25*x,4.05-.1*(x%2),.5],[-.42+.25*x,2.6-.3*(x%3),.62],.045)}else if(e==="drowned"){f.part("round",o,0,5.2,.05,.6,.74,.6),f.part("ball","#0a1a1c",0,4.92,.52,.24,.34,.16);for(let x of[-1,1])f.part("ball","#0a1a1c",x*.24,5.35,.5,.18,.2,.14),f.part("ball",c,x*.24,5.35,.6,.08,.09,.08);for(let x=0;x<11;x++){let _=1.35+x*.36;ge(f,[[.5*oe(_),5.65,.5*Ht(_)],[.72*oe(_),4.9,.7*Ht(_)],[.8*oe(_+.2),4-.5*(x%3),.75*Ht(_+.2)]],[.13,.1,.02],x%2?"#2f6a4a":"#1f4a3c",5)}for(let x=0;x<7;x++)f.part("round",x%2?"#8a5a3a":"#5f4030",.95*oe(-1.3+x*.42),4.35-.42*x,.7*Ht(-1.3+x*.42),.18,.13,.12);for(let[x,_]of[[.4,3.6],[-.3,2.7],[.35,2]])f.part("cone","#dcd6c4",x,_,.55,.16,.16,.16)}else if(e==="shade"){ge(f,[[0,4.5,.02],[0,5,.05],[0,5.7,.02],[0,6.1,-.1]],[[.22,.24],[.42,.46],[.5,.5],[.1,.12]],o,10);for(let x of[-1,1]){f.tri([x*.1,5.28,.56],[x*.46,5.62,.4],[x*.16,5.42,.58],c);let _=[x*.35,5.85,0];for(let S of[[x*.8,6.5,-.15],[x*.75,7.2,.05]])f.bar(o,_,S,.09),_=S;ke(f,o,_,[x*.4,7.75,.25],.09);for(let S=0;S<3;S++)ke(f,o,[x*.75,4.15-.25*S,-.1],[x*(1.5-.2*S),4.75-.35*S,-.5],.12)}for(let x=0;x<6;x++)f.tri([-.27+.09*x,5.02,.5],[-.18+.09*x,5.02,.5],[-.225+.09*x,4.84,.53],c)}else{f.part("round","#e9e2ee",0,5.2,.05,.52,.7,.52);for(let x of[-1,1])f.part("ball",c,x*.2,5.25,.48,.13,.2,.1);f.bar(c,[-.14,4.88,.5],[.16,4.92,.5],.03),ge(f,[[0,6,-.05],[0,5.6,-.3],[0,4.6,-.62],[0,3.1,-1],[0,1.4,-1.7],[0,.15,-2.8]],[[.12,.12],[.72,.45],[1,.42],[1.15,.36],[1.35,.3],[1.6,.12]],(x,_)=>Ht(_*6)>.2?o:_n(o,l,.3),12);for(let x=0;x<8;x++)f.part("ball",x%2?"#7a3050":"#caa8b8",.6*oe(x*.79),5.85+.04*(x%2),.55*Ht(x*.79),.17,.15,.17);for(let x=0;x<4;x++)f.part("ball",x%2?"#7a3050":"#caa8b8",-.2+.14*x,3.4+.1*(x%2),.75,.17,.17,.15)}for(let x of[-1,1])m(x*.8*(v?.85:1),4.1,0,_=>{let S=v?1.25:1;ge(_,[[0,.1,0],[x*.16,-.8*S,.35],[x*.22,-1.7*S,.85],[x*.3,-2.3*S,1.25]],[a.veil?.3:.24,a.veil?.24:.2,.14,.12],w=>w>1?_n(o,l,.6):o,7);for(let w=0;w<4;w++)ke(_,e==="slack"?l:v?o:d,[x*(.3+.08*(w-1.5)),-2.25*S,1.25],[x*(.32+.2*(w-1.5)),-2.95*S,1.55+.1*(w%2)],.06)});for(let x=0;x<6;x++)m(oe(x*di/6)*.7,.9,Ht(x*di/6)*.5,_=>{let S=x*di/6;_.tri([-.2*Ht(S),.45,.2*oe(S)],[.2*Ht(S),.45,-.2*oe(S)],[oe(S)*.45,-.9,Ht(S)*.45],x%2?l:p)});h.userData.drift=1}else if(a.golem){let y=a.thin?.62:1.15,v=!a.thin&&e!=="brass";if(a.thin)f.part("cliff",o,0,3.1,0,y*1.1,2.2,y*.8),f.part("box",l,0,1.95,0,y*1.5,.5,y*1.1),f.part("round",o,0,4.75,.1,.6,.7,.6);else if(e==="brass"){f.part("cylinder",o,0,3.1,0,1.35,2.1,1.1),f.part("cylinder",l,0,2.15,0,1.45,.25,1.2),f.part("cylinder",l,0,4.05,0,1.45,.25,1.2),f.part("cylinder",l,.75,5,-.6,.22,1.6,.22),f.part("cylinder",o,0,4.75,.15,.8,.95,.75),f.part("ball",l,0,5.35,.15,.8,.35,.75);for(let M of[-.3,0,.3])f.part("box",l,M,4.45,.85,.12,.3,.1);f.part("round",c,0,3.2,1,.45,.45,.2);for(let M=0;M<8;M++)f.part("ball","#ffe2a0",1.4*oe(M*di/8),4.05,1.15*Ht(M*di/8),.1,.1,.1)}else if(f.part("round",o,0,3.35,-.05,1.65,1.2,1.15),f.part("round",l,.35,2.35,.1,1.1,.8,.95),f.part("round",o,-.75,4,-.2,.9,.75,.85),f.part("round",l,.85,4.05,-.15,.8,.7,.8),f.part("cliff",o,0,4.85,.25,.72,.95,.7),f.part("box",l,0,5.2,.55,1.35,.3,.6),e==="ice")for(let M=0;M<7;M++)f.part("cone",M%2?c:o,-1.2+.4*M,4.6+.5*oe(M*2),-.7,.24,1.6+.5*Ht(M*3),.24,.2*(M-3));else if(e==="mossman"){for(let M=0;M<11;M++)f.part("ball",M%3?"#7fb85a":"#a5d06a",1.5*oe(M*2.4),2.6+.24*M,.95*Ht(M*2.4)-.1,.42,.24,.42);f.bar("#6b4a2c",[-.3,5.2,.1],[-.8,6.5,-.2],.1),f.bar("#6b4a2c",[.3,5.2,.1],[.9,6.3,-.2],.1),f.part("ball","#8fc46a",-.8,6.6,-.2,.4,.3,.4),f.part("ball","#8fc46a",.9,6.4,-.2,.35,.28,.35)}else{for(let M=0;M<5;M++)f.part("cliff",M%2?l:o,-1+.5*M,4.6+.3*oe(M*2),-.75,.35,.8+.4*(M%2),.35,M);f.part("box",c,0,3.4,1.08,.14,1,.1),f.part("box",c,.25,3.6,1.08,.5,.12,.1)}for(let M of[-1,1])f.part("ball",c,M*.27,a.thin?4.85:4.9,a.thin?.6:.92,.16,.15,.1),m(M*y*1.25,3.9,0,x=>{x.bar(l,[0,0,0],[M*.25,-1.4,.1],.3*y),v?(x.part("round",o,M*.12,-.5,0,.55,.7,.55),x.part("round",o,M*.35,-1.95,.2,.78,.82,.78),x.part("cliff",l,M*.7,-2.2,.55,.25,.5,.25)):x.part(a.thin?"ball":"cylinder",o,M*.3,-1.9,.2,.5*y,.55*y,.5*y)}),m(M*y*.6,1.8,0,x=>{x.bar(l,[0,0,0],[0,-1.4,0],.32*y),x.part(v?"round":"box",o,0,-1.5,.15,(v?.62:.75)*y,.45,(v?.75:1)*y)});if(a.hat){f.part("cylinder",l,0,5.35,.1,1.2,.12,1.2),f.part("cone",l,0,5.9,.1,.65,1.2,.65);for(let M=0;M<7;M++)f.part("box","#e0c070",.7*oe(M*.9),1.4,.5*Ht(M*.9),.07,.8,.07,M);f.part("box","#3a241c",0,4.6,.62,.5,.07,.06)}}else if(a.coils){let y=(v,M,x)=>Ht(M)<-.35?d:e==="worm"?v?l:o:Ht(M)>.7?x%2?c:p:(v+x)%2?o:l;for(let v=0;v<a.coils;v++){let M=ac(.12,.64-.055*v),x=ac(.05,.64-.055*(v+1));m(0,.6,-v*.8,_=>{if(ge(_,[[0,0,.5],[0,.02,.1],[0,0,-.5]],[[M*.96,M*.88],[M*(e==="worm"?1.14:1.04),M*(e==="worm"?1.06:.95)],[x,x*.92]],(S,w)=>y(S,w,v),9),e==="eel"&&v&&_.tri([0,M*.7,.45],[0,M*.6,-.5],[0,M+.5,-.35],v%2?c:l),!v&&e==="worm"){ge(_,[[0,.1,.4],[0,.3,.95],[0,.42,1.3]],[.66,.86,.7],S=>S?l:o,12),_.part("ball","#3a0d18",0,.42,1.22,.62,.62,.16);for(let S=0;S<12;S++){let w=S/12*di;ke(_,g,[.62*oe(w),.42+.62*Ht(w),1.28],[.24*oe(w),.42+.24*Ht(w),1.5],.1)}}else if(!v){if(e==="snake")for(let S of[-1,1])_.tri([S*.25,.95,.1],[S*1.25,.75,-.05],[S*.45,-.45,.15],l),_.tri([S*.35,.8,.16],[S*1,.66,.02],[S*.5,-.1,.2],c);ge(_,[[0,.2,.2],[0,.42,.55],[0,.45,.95],[0,.36,1.4],[0,.3,1.62]],[[.5,.42],[.66,.42],[.58,.34],[.36,.22],[.14,.1]],(S,w)=>Ht(w)>.2?S%2?o:l:o,9),ge(_,[[0,.12,.5],[0,0,1],[0,.02,1.45]],[[.46,.16],[.38,.12],[.12,.06]],(S,w)=>Ht(w)>.2?"#a03a4a":d,8);for(let S of[-1,1])if(T(_,S,.4,.62,1,.15),ke(_,g,[S*.2,.26,1.4],[S*.17,-.16,1.46],.06),e==="eel")for(let w=0;w<4;w++)ke(_,g,[S*(.34-.06*w),.04,.95+.14*w],[S*(.36-.06*w),.3,1+.14*w],.04);if(e==="snake"){_.bar("#d2354a",[0,.08,1.4],[0,.02,1.95],.035);for(let S of[-1,1])_.bar("#d2354a",[0,.02,1.95],[S*.14,.08,2.2],.025)}else _.bar(l,[0,.75,.9],[0,1.35,1.4],.035),_.part("ball",c,0,1.35,1.5,.15,.15,.15)}})}h.userData.coil=1}else if(a.blob){if(e==="slime"){ge(f,[[0,.02,0],[0,.35,0],[0,1,0],[0,1.65,0],[0,2.05,0]],[1.45,1.35,1.12,.72,.08],y=>y<1?l:y>2?d:o,12);for(let[y,v,M,x]of[[.45,.7,.75,.16],[-.6,1.2,.35,.12],[.1,1.6,.35,.1]])f.part("ball",d,y,v,M,x,x,x);ge(f,[[-.45,.72,1.12],[0,.58,1.27],[.45,.72,1.12]],[.03,.11,.03],c,6),f.part("box",g,-.12,.42,.95,.1,.5,.08),f.part("ball",l,1.35,.15,.6,.3,.17,.3),f.part("ball",l,-1.3,.12,-.7,.22,.13,.22)}else f.part("round",o,0,1,0,1.15,1,1.15);if(a.cap){ge(f,[[0,1.6,0],[0,1.75,0],[0,2.25,0],[0,2.85,0],[0,3.1,0]],[1.1,2,1.75,.95,.08],y=>y?l:d,14);for(let y=0;y<8;y++){let v=y*2.4,M=y/8;f.part("ball","#fff4dc",oe(v)*(1.75-1.1*M),2.15+.75*M,Ht(v)*(1.75-1.1*M),.3-.12*M,.15,.3-.12*M)}for(let y of[-1,1])f.part("ball",l,y*.62,.85,.88,.18,.12,.1);ge(f,[[-.2,.85,1.07],[0,.78,1.12],[.2,.85,1.07]],[.02,.05,.02],c,5)}if(a.spikes)for(let y=0;y<26;y++){let v=y*2.4,M=1-y/13,x=Math.sqrt(ac(0,1-M*M));ke(f,y%3?l:_n(l,c,.45),[x*Ht(v)*.9,1+M*.9,x*oe(v)*.9],[2.15*x*Ht(v),1+2.15*M,2.15*x*oe(v)],.13)}for(let y of[-1,1])f.part("ball",c,y*.4,1.25,.95,.19,.26,.14),f.part("ball","#fff",y*.4+.06,1.35,1.07,.06,.07,.04);h.userData.hop=1}else if(a.bell){ge(f,[[0,-.05,0],[0,.15,0],[0,.7,0],[0,1.2,0],[0,1.45,0]],[1.25,1.42,1.25,.7,.06],(y,v)=>y<1?l:Ht(v*7)>.2?o:_n(o,"#ffffff",.4),14),f.part("round",c,0,.5,0,.5,.42,.5);for(let y=0;y<14;y++)f.part("ball",y%2?c:l,1.32*oe(y*di/14),0,1.32*Ht(y*di/14),.13,.16,.13);for(let y=0;y<7;y++)m(oe(y*.9)*.8,0,Ht(y*.9)*.8,v=>ge(v,[[0,.1,0],[.16,-.7,.05],[-.14,-1.5,0],[.1,-2.4,.1]],[y%2?.16:.08,y%2?.14:.07,.07,.015],y%2?o:l,5));h.userData.fly=a.fly}else if(a.orb){let y=new le(new vr(.62,1),new zi({color:o}));h.add(y);let v=new le(new vr(1.25,1),t(l,.35));h.add(v),h.userData.fly=a.fly}else if(a.fin){f.tri([0,0,2],[0,5,-1],[0,0,-2],o),f.tri([.4,0,0],[0,5,-1],[0,0,-2],l),f.part("round",o,0,-1.4,0,1.7,1.6,5),f.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],l);for(let y of[-1,1])f.part("ball",a.c[2],y*1,-.5,3.7,.2,.2,.2)}else if(a.hump){let y=a.big?2:1,v=(M,x)=>Ht(x)<-.45?d:Ht(x)>.72?p:M%2?o:l;for(let M=0;M<a.hump;M++)m(0,0,-M*7*y,x=>{let _=(1.75-.2*M)*y,S=[],w=[];for(let A=0;A<=8;A++){let I=A/8*oc;S.push([0,(-2.2+4.6*oe(I)*(1-.07*M))*y,Ht(I)*3.1*y]),w.push([_,_*1.05])}ge(x,S,w,v,9);for(let A=1;A<8;A++){let I=A/8*oc,z=(-2.2+4.6*oe(I)*(1-.07*M))*y,E=Ht(I)*3.1*y,R=_*.9;x.tri([0,z+R*oe(I),E+R*Ht(I)+.5*y],[0,z+R*oe(I),E+R*Ht(I)-.5*y],[0,z+(R+1.5*y)*oe(I),E+(R+1.2*y)*Ht(I)-.5*y],A%2?c:_n(c,l,.5))}a.big&&M===1&&(x.bar("#6b4a34",[.6,3.2,0],[2.6,12,-1.5],.4),x.bar("#6b4a34",[-.4,9.2,-1.6],[4.6,8.2,-.6],.22),x.tri([.4,9,-1.5],[4.2,8.1,-.7],[2,4.6,-.6],"#cfc4a8"))});m(0,0,6*y,M=>{let x=[],_=[];for(let S=0;S<=8;S++){let w=S/8;x.push([0,(-3+11.2*w)*y,(-3.4+3.4*oe(w*2.6)+.6*w)*y*.9]),_.push([(1.95-.7*w)*y,(1.95-.7*w)*y])}ge(M,x,_,v,10);for(let S=1;S<8;S++){let w=S/8,A=(-3+11.2*w)*y,I=(-3.4+3.4*oe(w*2.6)+.6*w)*y*.9-(1.8-.7*w)*y;M.tri([0,A-.7*y,I+.2],[0,A+.7*y,I+.2],[0,A+.7*y,I-1.7*y],S%2?c:_n(c,l,.5))}ge(M,[[0,8.1*y,-1.4*y],[0,8.9*y,-.2*y],[0,9*y,1.6*y],[0,8.5*y,3.4*y],[0,8.25*y,4.9*y]],[[1.1*y,1*y],[2*y,1.45*y],[1.75*y,1.1*y],[1.15*y,.7*y],[.55*y,.35*y]],(S,w)=>Ht(w)>.5?l:o,10),ge(M,[[0,7.7*y,-.6*y],[0,6.7*y,1.6*y],[0,6.35*y,3.2*y],[0,6.4*y,4.4*y]],[[1.4*y,.7*y],[1.35*y,.42*y],[.95*y,.32*y],[.35*y,.18*y]],(S,w)=>Ht(w)>.2?"#8f2c3a":d,9);for(let S of[-1,1]){if(T(M,S,1.45*y,9.45*y,1.5*y,.48*y),a.big)for(let[A,I,z]of[[1.6,9.1,.4],[1.05,9.2,2.6]])M.part("ball",c,S*A*y,I*y,z*y,.26*y,.24*y,.24*y);for(let A=0;A<6;A++){let I=(1.7+.52*A)*y,z=S*(1.35-.17*A)*y;ke(M,g,[z,8.15*y,I],[z*.96,(A===4?6.8:7.45)*y,I+.1*y],.17*y),ke(M,g,[z*.8,6.65*y,I-.2*y],[z*.82,7.3*y,I-.15*y],.13*y)}let w=[S*1.1*y,10*y,-.3*y];for(let[A,I,z,E]of[[1.6,11.2,-1.1,.36],[1.9,12.4,-1.4,.24]]){let R=[S*A*y,I*y,z*y];M.bar(a.big?g:c,w,R,E*y),w=R}ke(M,a.big?g:c,w,[S*1.7*y,13.6*y,-1*y],.24*y);for(let A=0;A<4;A++)M.tri([S*1.3*y,(9.2-.55*A)*y,-.3*y],[S*1.2*y,(8.6-.55*A)*y,-.5*y],[S*(3.9-.35*A)*y,(10.2-1.15*A)*y,-1.7*y],A%2?c:_n(o,c,.35));a.big||ge(M,[[S*.5*y,8.2*y,4.7*y],[S*1.7*y,7.4*y,5.4*y],[S*2.3*y,5.8*y,5*y]],[.12*y,.08*y,.02],c,5)}a.big&&(M.bar(l,[0,10.1*y,.4*y],[0,12*y,3.2*y],.11*y),M.bar(l,[0,12*y,3.2*y],[0,11*y,5.4*y],.09*y),M.part("ball","#ffe9a8",0,10.7*y,5.6*y,.5*y,.55*y,.5*y))})}else if(a.arms){for(let y=0;y<a.arms;y++)m(oe(y*di/a.arms)*8,0,Ht(y*di/a.arms)*8,v=>{let M=[],x=[],_=y*di/a.arms,S=-oe(_),w=-Ht(_);for(let A=0;A<=11;A++){let I=A/11,z=I>.6?(I-.6)*2.5:0;M.push([1.6*oe(A*.55+y)+S*z*z*3.2,-3+17.5*I-z*z*z*3.4,.96*Ht(A*.55+y)+w*z*z*3.2]),x.push(1.35*(1-I)**.8+.05)}ge(v,M,x,(A,I)=>A%3===0?l:o,8);for(let A=1;A<10;A++)for(let I of[-1,1]){let z=M[A],E=x[A];v.part("cylinder",c,z[0]+S*E*.85+w*I*E*.42,z[1],z[2]+w*E*.85-S*I*E*.42,E*.32,E*.32,E*.32)}});ge(f,[[0,-4,0],[0,-1,0],[0,2.2,-.6],[0,5.2,-1.8],[0,7,-3.2]],[5.2,5.2,4.3,2.6,.4],(y,v)=>Ht(v*5+y)>.6?l:o,12);for(let y of[-1,1])T(f,y,2.3,2,3.6,1.05),f.bar(p,[y*.2,-.4,4.9],[y*1.3,.2,4.7],.2);ke(f,"#2b2028",[0,.9,4.2],[0,-.7,5.7],.75)}else if(a.whale){ge(f,[[0,.6,-13],[0,.4,-9.5],[0,.1,-4],[0,0,2],[0,.1,7.5],[0,-.2,11.5],[0,-.5,13.2]],[[.6,.6],[2,1.8],[4.4,3.3],[5.1,3.8],[4.7,3.5],[3.1,2.4],[1,.9]],(y,v)=>Ht(v)<-.25?oe(v*22)>0?l:_n(l,o,.25):o,18),m(0,.4,-12,y=>{for(let v of[-1,1])y.tri([0,0,.6],[v*6.4,1.4,-5],[0,.4,-2.8],o),y.tri([0,0,.6],[v*3.6,1,-1.4],[v*6.4,1.4,-5],_n(o,l,.15))});for(let y of[-1,1])f.part("ball","#e8eef2",y*4.35,.3,8.4,.42,.42,.42),f.part("ball","#111",y*4.55,.3,8.5,.3,.32,.32),f.tri([y*4.2,-1.4,4.5],[y*9.5,-3.4,1],[y*4.1,-1.6,1.4],o),ge(f,[[y*4.4,-.6,9],[y*3.3,-.9,11.4],[0,-1.1,13.1]],[.12,.14,.12],_n(o,"#05060c",.4),5);for(let y=0;y<13;y++)f.part("cone","#e9e6da",3.2*oe(y*2.1),3.1+.5*Ht(y*1.7),6.5-y*.9,.35,.4,.35);f.tri([0,3.2,-3.4],[0,2.6,-6.6],[0,5,-6.2],l)}else if(a.maw){for(let v=0;v<5;v++){let M=26-v*5,x=new le(new yr(M-2.6,M,40,1,0,di*.82),t(v%2?c:"#6fd6ea",.35));x.rotation.x=-oc/2,x.position.y=.5-.1*v,h.add(x),u.push(x)}let y=new le(new Qr(8,30),new zi({color:l}));y.rotation.x=-oc/2,y.position.y=.35,h.add(y),h.userData.spin=1}if(f.p.length){let y=f.finish();h.add(y),h.userData.body=y}return{group:h,moving:u,o:a}};var{sin:tn,cos:r0,PI:Ki,abs:cc,max:Cr,min:Ql,hypot:m8}=Math,o0=Ki*2,a0={chest:"box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24",crate:"box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1",barrel:"cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7",bell:"cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27",beacon:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8",lit:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5",stone:"cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16",lamp:"cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72",strand:"cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12",buoy:"cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55",door:"cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2",sign:"cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06",flower:"cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24",book:"box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92",egg:"round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1",cage:"cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;"+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*tn(i*o0/8)).toFixed(2)} 1.9 ${(1.35*r0(i*o0/8)).toFixed(2)} .08 3.4 .08`).join(";"),lever:"box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3",flag:"cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06",mirror:"cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3",net:"box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08",kite:"cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17",drum:"cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28",statue:"box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5",clock:"box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1",jar:"round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48",mushroom:"cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13",feather:"box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04",fish:"round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08",shell:"cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3",key:"cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1",letter:"box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17",mask:"round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1",anchor:"cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12",gem:"ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25",fire:"cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42",cart:"box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1",boat:"box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7",wreck:"box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25",raft:"cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06",crown:"cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12",lyre:"cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03",pod:"round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2",gear:"cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35",grave:"box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05",table:"box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4",seed:"round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14",bones:"cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6",rope:"cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8",tomb:"box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3",shard:"cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35",post:"cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36",knot:"round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5",bridge:"box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15",ball:"round #22242e 0 0 0 .7 .7 .7",bolt:"cone T 0 0 0 .22 1.2 .22",spit:"ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28",crateSea:"box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1",bottle:"cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2",spire:"cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7",berg:"cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3",mine:"round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3"},g8=[...Object.keys(a0),...Object.keys($l)];function S2(i,t,e,n,s,r){let a=(B,q)=>new zi({color:B,transparent:!0,opacity:q,depthWrite:!1,blending:Qc,side:on,fog:!1}),o=(...B)=>new lt(...B),l=new Map,c=new jt;i.add(c);function h(B,q="#ffd257",Z="#ff7a4a"){let X=new e;for(let et of a0[B].split(";")){let[at,it,...tt]=et.trim().split(/\s+/),st=tt.map(Number);X.part(at,it==="T"?q:it==="U"?Z:it.length===4?"#"+[...it.slice(1)].map(ht=>ht+ht).join(""):it,st[0],st[1],st[2],st[3],st[4],st[5],st[6]||0)}let H=new jt;return H.add(X.finish()),{group:H}}let f=w2(t,a);class u extends e{part(q,Z,...X){super.part(q,u.map(Z),...X)}tri(q,Z,X,H){super.tri(q,Z,X,typeof H=="string"?u.map(H):H)}}let d={company:{"#fff1c7":"#e9eef0","#f32c23":"#5a7f86","#1d4265":"#dfe5e4","#197d85":"#8fa9ab","#a1502e":"#c9cfcc","#6a3026":"#7d8f92","#ffbe3f":"#c7d2d2","#fff2a3":"#fbffff"},raider:{"#fff1c7":"#3a2f3c","#f32c23":"#e0752c","#1d4265":"#5b2733","#197d85":"#7a3340","#a1502e":"#4a3229","#ffbe3f":"#d8b06a"},ghost:{"#fff1c7":"#8fb7b2","#f32c23":"#3f6a6c","#1d4265":"#38545a","#197d85":"#5d8a88","#a1502e":"#4c6462","#6a3026":"#33474a","#ffbe3f":"#a5d8c8","#ce8044":"#5b7a76","#b96935":"#4c6865"},trader:{"#fff1c7":"#f6d79a","#f32c23":"#2f8a5a","#1d4265":"#8a4a2c","#197d85":"#c98a3a"},crown:{"#fff1c7":"#7a2036","#f32c23":"#ffd257","#1d4265":"#2a1d3a","#197d85":"#a83246"}};function p(B){return u.map=q=>d[B]?.[q]||q,{group:Jl(u,{Group:jt}),ship:!0}}let g=(()=>{let B=new e;return B.part("box","#dfe9f2",0,0,1.7,.09,.34,3),B.part("cone","#dfe9f2",0,.1,3.3,.05,.7,.17),B.part("box","#ffc64f",0,0,.15,.6,.5,.14),B.part("cylinder","#6a3026",0,0,-.3,.12,.12,.8),B})(),b=()=>{let B=g.finish();return B.castShadow=!1,B};function m(B){let q=B.look||{},Z=q.home||{id:3,culture:"colonial",tradition:"",biome:""},X=q.seed??7,H;try{H=Z.alien&&!q.body&&!q.coat?Xl(t,X%7,Z,"balanced"):fa(t,X,Z,q.body||"human",q.coat?{coat:q.coat,hair:q.hair||"#33262c",style:q.style??X}:null,q.job?{kind:q.job,x:X*3,z:X}:{kind:"town",x:X*3,z:X},"balanced")}catch(at){console.warn("person",at),H=fa(t,1,Z,"human",null,{kind:"town",x:0,z:0},"lite")}let et=new jt;if(et.add(H),q.armed){let at=b();at.position.set(1.15,2.9,.4),at.rotation.x=-.5,et.add(at),et.userData.sword=at}return{group:et,person:H}}function T(B){if(B.kind==="person")return m(B);if(B.kind==="ship")return p(B.tint);if(B.kind==="beam"){let q=new le(new qi(1.5,2.2,90,14,1,!0),a(B.tint||"#ffe08a",.3));q.position.y=45;let Z=new le(new yr(3.2,4,30),a(B.tint||"#ffe08a",.8));Z.rotation.x=-Ki/2,Z.position.y=.35;let X=new jt;return X.add(q,Z),{group:X,beam:q,ring:Z}}if(B.kind==="mark"){let q=new le(new yr(.93,1,48),new zi({color:B.tint||"#ff4a30",transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:on,fog:!1})),Z=new le(new Qr(1,34),new zi({color:B.tint||"#ff4a30",transparent:!0,opacity:.26,depthWrite:!1,depthTest:!1,side:on,fog:!1}));q.rotation.x=Z.rotation.x=-Ki/2,q.position.y=Z.position.y=.4;let X=new jt;return X.add(q,Z),X.renderOrder=3,q.renderOrder=Z.renderOrder=3,{group:X,mark:Z}}if(B.kind==="cone"){let q=new le(new Qr(1,20,Ki/2-(B.arc||.5),(B.arc||.5)*2),new zi({color:B.tint||"#ffd24a",transparent:!0,opacity:.28,depthWrite:!1,side:on,fog:!1}));q.rotation.x=-Ki/2,q.rotation.z=Ki,q.position.y=.5;let Z=new jt,X=new jt;return q.scale.y=-1,X.add(q),Z.add(X),{group:Z}}if(B.kind==="line"){let q=new le(new qi(.2,.2,1,6),new zi({color:B.tint||"#ffe08a"})),Z=new jt;return Z.add(q),{group:Z,line:q}}return a0[B.kind]?h(B.kind,B.tint,B.tint2):$l[B.kind]?f(B.kind,B.tint,B.tint2,B.eye):(console.warn("Unknown actor",B.kind),h("crate"))}function y(B){c.remove(B.group),B.group.traverse(q=>{if(q.isMesh&&(q.geometry.dispose(),B.person&&!q.parent.userData.sword&&q!==B.group.userData.sword)){q.skeleton?.dispose();for(let Z of[].concat(q.material))Z.map?.dispose(),Z.dispose()}})}let v=(B,q)=>n(s(B,q),B,q),M=null,x=()=>typeof Play<"u"&&Play.on?Play.me():null;function _(B,q,Z){let X=new Set;for(let H of B){X.add(H.id);let et=l.get(H.id),at=H.kind+(H.tint||"")+(H.look?.seed??"")+(H.look?.coat||"");et&&et.key!==at&&(y(et),l.delete(H.id),et=null),et||(et=T(H),et.key=at,l.set(H.id,et),c.add(et.group),et.seen=q);let it=et.group,tt=(H.size||1)*(H.grow??1),st=H.wind||0,ht=H.move||0,j=(H.y!=null?H.y:M?0:Cr(0,(Z||v)(H.x,H.z)))+(H.lift||0),rt=q+(H.id.length*1.7+H.x*.01);if(et.ship&&(j+=.4*tn(rt*1.4)),et.group.userData.fly&&(j+=et.group.userData.fly*tt+.5*tn(rt*2.2)-st*1.4*tt),it.userData.drift&&(j+=.25+.2*tn(rt*1.7)),it.userData.hop&&(j+=ht*cc(tn(rt*6))*1.2*tt),H.sink&&(j-=H.sink),it.position.set(H.x,j,H.z),it.rotation.set(H.tilt||0,H.rot||0,et.ship?.05*tn(rt):H.roll||0,"YXZ"),it.scale.set(tt*(1+.25*(H.hurt||0)),tt*(1-.22*(H.hurt||0)+st*.1),tt*(1+.25*(H.hurt||0))),it.visible=!H.hidden,et.person){let dt=et.person.userData;dt.move&&dt.move(rt,rt*8,ht*.48),dt.gesture&&(dt.gesture.value=st?1.6+st:H.talk?.7+.5*tn(q*4):.3),dt.blink&&(dt.blink.value=Cr(0,.95-cc(rt%4-2)*11));let ut=it.userData.sword;ut&&(ut.rotation.x=-.5-st*1.5+(H.swing||0)*2.1,ut.rotation.y=(H.swing||0)*.8)}if(et.beam){let dt=x(),ut=dt?Cr(.12,Ql(1,(m8(dt.x-H.x,dt.z-H.z)-16)/60)):1;et.beam.material.opacity=(.2+.1*tn(q*3))*ut,et.ring.scale.setScalar(1+.2*tn(q*3)),et.beam.visible=!M}if(et.mark&&(it.scale.set(H.size,1,H.size),et.mark.scale.setScalar(Cr(.02,H.fill||0))),H.kind==="cone"&&it.scale.set(H.size,1,H.size),et.line){let dt=o(H.x,j,H.z),ut=o(H.x2,(H.y2??Cr(0,v(H.x2,H.z2)))+(H.lift||0),H.z2),_t=ut.clone().sub(dt),yt=_t.length();it.rotation.set(0,0,0),it.scale.set(1,1,1),et.line.position.copy(_t).multiplyScalar(.5),et.line.scale.set(H.size||1,yt,H.size||1),et.line.quaternion.setFromUnitVectors(o(0,1,0),_t.normalize())}let ft=et.moving;if(ft){let dt=it.userData;dt.coil?ft.forEach((ut,_t)=>{ut.position.x=.55*tn(rt*5-_t*.9)*(.3+ht),ut.position.y=.6+(_t===0?st*1.8:_t===1?st*1:0)}):et.o.hump?ft.forEach((ut,_t)=>{_t<ft.length-1?ut.position.y=(et.o.big?1.4:.7)*(1.4*tn(rt*2-_t*1.1)-1.2):(ut.position.y=-1+1.2*tn(rt*1.6)+st*3,ut.rotation.x=st*.5)}):et.o.arms?ft.forEach((ut,_t)=>{ut.rotation.x=.25*tn(rt*1.5+_t)+st*.3,ut.rotation.z=.25*r0(rt*1.3+_t*2)}):dt.spin?ft.forEach((ut,_t)=>{ut.rotation.z=-q*(1+.5*_t)}):et.o.wings?ft.forEach((ut,_t)=>{ut.rotation.z=(_t%2?1:-1)*(.2+.65*tn(rt*(et.o.wings>2.5?7:13))-st*.4)}):et.o.golem?ft.forEach((ut,_t)=>{let yt=_t%2===0,At=_t<2?1:-1;ut.rotation.x=yt?-st*2.4+ht*.6*tn(rt*6)*At:ht*.7*tn(rt*6)*-At}):et.o.whale?ft.forEach(ut=>{ut.rotation.x=.3*tn(rt*1.4)}):et.o.ghost?ft.forEach((ut,_t)=>{ut.rotation.x=_t<2?-.35-st*1.5+.2*tn(rt*2+_t):.3*tn(rt*2.6+_t)}):et.o.bell?ft.forEach((ut,_t)=>{ut.rotation.x=.3*tn(rt*2+_t)}):ft.forEach((ut,_t)=>{ut.rotation.x=ht*.75*tn(rt*9+_t*Ki*(_t%2?1:.5)+(_t>=ft.length/2?Ki:0))-(et.o.claws&&_t>=ft.length-2?st*.9:0)})}H.fade!=null&&H.fade<1&&(it.visible=it.visible&&H.fade>.05),H.dead&&(it.rotation.z=Ql(1.5,H.dead*3))}for(let[H,et]of l)X.has(H)||(y(et),l.delete(H))}let S=260,w=new Float32Array(S*3),A=new Float32Array(S*3),I=[];for(let B=0;B<S;B++)w[B*3+1]=-9999,I.push({life:0,v:o()});let z=new Pe;z.setAttribute("position",new sn(w,3)),z.setAttribute("color",new sn(A,3));let E=new $r(z,new xr({size:.8,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1}));E.frustumCulled=!1,i.add(E);let R=0,L=0,D=new Tt;function F(B,q,Z,X,H,et=9,at=8,it=.7){D.set(H);for(let tt=0;tt<X;tt++){let st=R=(R+1)%S,ht=I[st],J=Math.random()*o0,j=et*(.3+Math.random()*.8);ht.life=it*(.6+Math.random()*.6),ht.v.set(r0(J)*j,at*(.3+Math.random()),tn(J)*j),w[st*3]=B,w[st*3+1]=q,w[st*3+2]=Z,A[st*3]=D.r,A[st*3+1]=D.g,A[st*3+2]=D.b}}let U=[];function k(B,q,Z,X="#eaffff",H=1,et=3){let at=new le(new yr(3.4*H,6.4*H,22,1,Ki/2-1.05,2.1),a(X,.75));at.rotation.set(-Ki/2,0,0);let it=new jt;at.scale.y=-1,at.rotation.z=Ki,it.add(at),it.rotation.set(.12,Z,.25*(Math.random()-.5),"YXZ"),it.position.set(B,(M?0:v(B,q))+et,q),c.add(it),U.push({g:it,m:at,t:.2})}let C=b();C.visible=!1,C.scale.setScalar(1.05);let O,N;function W(){N!==r.group&&(N=r.group,O=N.userData.bones,(O?.["hand+"]||N).add(C),O?.["hand+"]&&C.position.set(.03,-.2,.1))}function P(B,q){if(W(),C.visible=B,!B)return;let Z=Cr(0,Ql(1,q)),X=tn(Z*Ki);O?.["hand+"]?(C.rotation.set(Z?-.1:.75,0,0),Z&&(O["upper+"].rotation.set(-1.5-.5*X,.9-2.3*Z,.25,"YXZ"),O["forearm+"].rotation.set(-.25*(1-Z),0,0),O.chest.rotation.y+=.5-Z)):(C.position.set(1.05-1.7*Z,2.95+.6*X,.45+.9*X),C.rotation.set(Z?.1:-.62,Z?1.5-3*Z:.12,0,"YXZ"))}function G(B){let q=Ql(.05,Cr(0,B-L));L=B;for(let Z=0;Z<S;Z++){let X=I[Z];if(!(X.life<=0)){if(X.life-=q,X.life<=0){w[Z*3+1]=-9999;continue}X.v.y-=22*q,w[Z*3]+=X.v.x*q,w[Z*3+1]+=X.v.y*q,w[Z*3+2]+=X.v.z*q}}z.attributes.position.needsUpdate=!0,z.attributes.color.needsUpdate=!0;for(let Z=U.length;Z--;){let X=U[Z];X.t-=q,X.m.material.opacity=Cr(0,X.t*3.6),X.t<=0&&(c.remove(X.g),X.m.geometry.dispose(),X.m.material.dispose(),U.splice(Z,1))}}let V={cave:["#4b4a58","#6a6474","#3a3947","#ffb35c"],mine:["#5b4a40","#7a5f4a","#3f342f","#ffc26a"],crypt:["#57586a","#72748a","#3c3d4e","#8fc7ff"],hold:["#5b3b28","#7d5233","#3c281e","#ffcf86"],temple:["#8a744e","#b0925c","#5e4f38","#ffe08a"],ice:["#7fb4cf","#c1e6f3","#5d8fae","#dffaff"],root:["#4a5a3a","#6d7a45","#33412c","#c9ff8a"],lava:["#4a3034","#6a3d38","#2d1f26","#ff7a3a"],library:["#6a4530","#8d5f3d","#45302a","#ffd9a0"],reef:["#3b6f7c","#5fa3a0","#28505e","#8affea"],slack:["#8d949c","#b4bbc1","#6c737c","#e8f4ff"],dream:["#6a4f8c","#9a74bd","#46356b","#ffc0f5"]},Y={cave:[["bones"],["mushroom","#8a7fc0","#fff"],["shard","#7a8fb0","#a8bcd8",.6],["stone","#6f8aa8","",.6]],mine:[["cart","#c98a3a"],["gear","#8f7a5a","#5a4a3a",.8],["crate"],["barrel","#5a4030"],["shard","#e0a04a","#ffd98a",.5]],crypt:[["tomb","#8fa4c8","",.7],["grave","#5a6478"],["bones"],["jar","#7f8aa8","#4a5268"],["lamp","#8fc7ff","",.8]],hold:[["barrel","#8a4a2a"],["crate"],["rope","#b89a5f"],["chest"],["net"],["anchor","#6a7888","",.7]],temple:[["statue","#ffd257","",.9],["jar","#c98a4a","#ffe0a0"],["statue","#8fd8c8","",.8],["book","#a5713c","#ffd257"],["stone","#ffd98a","",.7]],ice:[["shard","#cfeefa","#8fc8e8",.9],["shard","#a8d8f0","#ffffff",.6],["bones"],["boat","#b98048","",.5]],root:[["mushroom","#c4486a","#fff"],["mushroom","#e0a13c","#fff",1.3],["flower","#c9ff8a","#ffe08a"],["seed","#c98a3a","#8fc46a",1.4],["bones"]],lava:[["shard","#ff7a3a","#ffc06a",.7],["shard","#5a3a40","#ff8a4a",.9],["bones"],["stone","#ff8a3a","",.6]],library:[["table","#ffd9a0","#c9905a"],["book","#b0413e","#ffd257",1.4],["book","#3d6d8c","#fff",1.4],["letter","#c4182b","",1.2],["clock","","",.8],["lamp","#ffd9a0","",.7]],reef:[["shell","#ffb8a0","#fff",1.4],["shard","#ff8aa0","#ffc0c8",.7],["shard","#5fd8c8","#b0fff0",.7],["anchor","#4a6a78","",.8],["chest"],["jar","#6fa8a0","#d8c8a0"]],slack:[["boat","#8d949c","",.7],["clock","","",.9],["chest"],["sign"],["cage","","",.7],["grave","#aab2ba"]],dream:[["mushroom","#ff8ac4","#fff",1.6],["clock","","",1.1],["egg","#c0f0ff","#ff9ad0",1.4],["flower","#ffd0f0","#ffe98a",1.6],["mirror","#ffc0f5","",.9]]};function $(B,q,Z){K();let[X,H,et,at]=V[q]||V.cave,it=new e,tt=new jt,st=(J,j)=>(B[j]?.[J]??"#")==="#";for(let J=-1;J<=B.length;J++)for(let j=-1;j<=B[0].length;j++){let rt=j*Z,ft=J*Z;if(st(j,J)){let dt=!1;for(let _t=-1;_t<2;_t++)for(let yt=-1;yt<2;yt++)st(j+_t,J+yt)||(dt=!0);if(!dt)continue;let ut=q==="hold"||q==="library"||q==="temple"?7:6+2.6*cc(tn(j*3.1+J*5.7));if(it.part("box",(j+J)%2?X:H,rt,ut/2,ft,Z,ut,Z),q!=="hold"&&q!=="library"&&q!=="temple"&&it.part("cliff",(j*3+J)%2?H:X,rt,ut*.45,ft,Z*.68,ut*.95,Z*.68,j+J),q==="library")for(let _t=0;_t<3;_t++)it.part("box",["#b0413e","#3d6d8c","#d9a441","#4f8a5c"][cc(j+J+_t)%4],rt,1.4+_t*2.1,ft,Z*1.02,1.5,Z*1.02)}else{let dt=(yt,At)=>"#"+new Tt(yt).multiplyScalar(At).getHexString(),ut=yt=>cc(tn(j*12.9+J*78.2+yt*37.7)*43758.5)%1;if(q==="hold")for(let yt=0;yt<5;yt++)it.part("box",dt(et,1.15+.35*ut(yt)),rt+(yt-2)*Z/5,-.5,ft,Z/5-.14,1,Z);else for(let yt=0;yt<4;yt++)it.part("box",dt(et,1.12+.3*ut(yt)),rt+(yt%2-.5)*Z/2,-.5+.05*ut(yt+4),ft+((yt>>1)-.5)*Z/2,Z/2-.12,1,Z/2-.12);it.part("box",dt(et,.6),rt,-.62,ft,Z,1,Z);let _t=Y[q]||Y.cave;for(let[yt,At]of[[1,0],[-1,0],[0,1],[0,-1]])if(st(j+yt,J+At)&&ut(yt*3+At*7+9)<.5&&B[J][j]!=="*"){let It=_t[Math.floor(ut(yt+At*5+2)*_t.length)],Rt=h(It[0],It[1]||void 0,It[2]||void 0).group,Dt=ut(yt-At+5)-.5;Rt.position.set(rt+yt*4.6+At*Dt*6,0,ft+At*4.6+yt*Dt*6),Rt.rotation.y=Math.atan2(-yt,-At)+Dt,Rt.scale.setScalar((It[3]||1)*(1.2+.6*ut(yt+11))),tt.add(Rt)}}}tt.add(it.finish());let ht=[];for(let J=0;J<B.length;J++)for(let j=0;j<B[0].length;j++)if(B[J][j]==="*"){let rt=h("lamp",at).group;if(rt.position.set(j*Z,0,J*Z),tt.add(rt),ht.length<5){let ft=new qo(at,420,70,1.6);ft.position.set(j*Z,5.6,J*Z),tt.add(ft),ht.push(ft)}}i.add(tt),M={g:tt,lamps:ht,theme:q,color:new Tt(V[q]?.[2]||"#22222c").multiplyScalar(.35),lampc:at}}function K(){M&&(i.remove(M.g),M.g.traverse(B=>{B.isMesh&&B.geometry.dispose()}),M=null)}return{sync:_,tick:G,burst:F,slash:k,sword:P,enter:$,leave:K,height:v,get below(){return M},group:c,points:E,kinds:g8}}var{sin:se,cos:Ne,PI:ao,hypot:x8,min:v8,max:h9}=Math,Ci=ao*2,y8={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function T2(i,t,e){let n,s,r=-20,a=0,o=(l,c,h,f)=>{let u=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=u?x8(h-c.x-u.x,f-c.y-u.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=b8(t,c.alien),s.root.position.set(c.x+u.x,e(c,u.x,u.z),c.y+u.z),i.add(s.root)),a=l;let p=l-r,g=p>=0&&p<6,b=g?p/6:l%18/18;return s.tick(b,l,g?se(ao*b):0),d<94?y8[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function b8(i,t){let e=new jt,n=new i,s=new i,r=new i,[a,o,l,c,h]=rc(t),f=new Tt(h).multiplyScalar(2.8),u=new Tt("#ffbb48").multiplyScalar(2.5),d=new Tt("#48ebff").multiplyScalar(2.6),p=(S,w,A,I,z,E,R=E,L=E)=>S.part("round",w,A,I,z,E,R,L),g=(S,w,A,I,z,E,R,L,D=0)=>S.part("box",w,A,I,z,E,R,L,D);function b(S,w,A,I,z=40){for(let E=0;E<z;E++){let R=Ci*E/z,L=Ci*(E+1)/z;S.tri(A(R,-I),A(R,I),A(L,I),w),S.tri(A(R,-I),A(L,I),A(L,-I),w)}}let m=(S,w,A,I,z=A)=>b(S,w,(E,R)=>[(A+R)*Ne(E),I+(z+R)*se(E),0],.31),T=(S,w,A,I)=>b(S,w,(z,E)=>[(A+E)*Ne(z),I,(A+E)*se(z)],.48),y=S=>{let w=S.finish();return w.castShadow=!1,e.add(w),w},v=(S,w,A,I,z=1)=>{S.position.set(w,A,I),S.scale.setScalar(z)},M;for(let S of[-1,1])for(let w of[-16,18]){let A=S*17;n.part("cylinder",o,A,1,w,3,4,3);for(let I=0;I<6;I++){let z=Ci*I/6,E=Ne(z),R=se(z);n.bar(a,[A+3.2*E,.25,w+3.2*R],[A+1.48*E,4.4,w+1.48*R],.29),n.bar(c,[A+1.48*E,4.4,w+1.48*R],[A+.43*E,6.2,w+.43*R],.11)}n.part("cylinder",c,A,3,w,3.3,.7,3.3),p(n,f,A,4.2,w,1.25,1.8,1.25)}switch(t){case"velshari":for(let S of[18.7,19.4,19.7])b(s,S>19?d:c,(w,A)=>[(S+A)*Ne(w),(S+A)*se(w)*.68,.38*se(6*w)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let S=0;S<12;S++){let w=S*Ci/12;s.bar(c,[0,0,5],[19*Ne(w),11*se(w),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let S=-2;S<=2;S++)g(s,l,2*S,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),M=(S,w,A,I,z)=>{v(S,6*se(A*Ci),22+3*se(I),-2,1+.25*z),S.rotation.y=.63*se(A*Ci),v(w,0,9,13,1+.5*z),w.rotation.y=I};break;case"lumen":for(let S=0;S<16;S++){let w=S*Ci/16;s.bar(c,[0,0,0],[10*Ne(w),4,10*se(w)],.059),s.bar(a,[0,7,0],[10*Ne(w),4,10*se(w)],.079)}for(let S=-5;S<=5;S++){let w=(A,I)=>[A*2,I+A*A*.15,Ne(A*.3)*3];s.tri(w(S,0),w(S+1,0),[0,9,0],S%2?a:"#fffce9"),p(r,S%2?u:f,2*S,1.7*Ne(S),0,1.15),S<5&&r.bar(c,[2*S,1.7*Ne(S),0],[2*S+2,1.7*Ne(S+1),0],.2)}for(let S of[-1,1])p(s,c,4*S,-1,0,1.9,2.6,1.9);M=(S,w,A,I,z)=>{v(S,0,14+23*A*A,-3,1-.64*A**8),S.rotation.z=.16*se(I),v(w,0,8,3,1+.2*z),w.rotation.y=.22*se(I)};break;case"stone":for(let S of[-1,1]){for(let w=0;w<10;w++){let A=-15+w*3,I=6+(A+16)*24/29;n.bar(l,[A,0,S*2],[A,I,S*2],.31),n.bar(c,[A,I-1,S*2],[A+3,0,S*2],.13)}n.bar(o,[-16,6,S*2],[13,30,S*2],1);for(let w=0;w<12;w++)p(n,d,-16+2.6*w,6.8+2.15*w,S*2,.57);n.bar(c,[S*13,0,0],[S*13,18+S*10.76,0],1.1)}p(s,u,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let S=0;S<6;S++)r.part("cone",d,Ne(S)*3,1,se(S)*3,1.7,6+S%3,1.7);M=(S,w,A,I,z)=>{let E=A*A;v(S,-16+50*E,7+41.38*E,0,1-E**6),S.rotation.z=.692,v(w,12,6,11,1+.23*z),w.rotation.y=I*.4};break;case"myco":for(let S=0;S<12;S++){let w=14*Ne(S*2.4),A=10*se(S*2.4);for(let I=0;I<5;I++){let z=E=>[w*E/5,.45+.23*se(E*1.7+S),A*E/5+se(E*1.6+S)];s.bar(c,z(I),z(I+1),.12),s.bar(f,z(I),[z(I)[0]+se(I),.4,z(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[w,1,A],.28),s.bar(a,[w,0,A],[w,5+S%4,A],.5),p(s,S%2?l:f,w,5+S%4,A,2.2,1.2,2.2),r.part("ball",f,.6*w,S,.6*A,.42,.6,.42)}for(let S of[-1,1])p(n,c,S*3,4,0,3,4,5);M=(S,w,A,I,z)=>{v(S,0,.4,0,.2+.85*se(ao*A)),v(w,0,6+A*17,0,1+.3*z),w.rotation.y=I};break;case"thal":for(let S=0;S<3;S++){let w=S*Ci/3;n.bar(l,[Ne(w)*7,0,se(w)*7],[Ne(w)*4,11,se(w)*4],.9)}for(let S=0;S<8;S++)b(n,S%2?d:c,(w,A)=>[(5.4+A)*Ne(w)*Ne(S*.39),12+(5.4+A)*se(w),(5.4+A)*Ne(w)*se(S*.39)],.063);p(n,l,0,12,0,5),m(n,f,5.6,12);for(let S of[s,r])m(S,d,14,0),T(S,f,14,0);M=(S,w,A,I,z)=>{for(let[E,R]of[[S,0],[w,.5]]){let L=(3*A+R)%1;v(E,0,12,3+15*L,.19+L),E.rotation.y=.36*se(I)}};break;case"skaari":for(let S of[-1,1]){for(let w=-5;w<=5;w++){let A=3.16-.043*w*w;g(s,w===-2?"#be3737":"#8a99ba",w*1.9,0,A*S,1.76,2.52,.52),g(s,d,w*1.9,.55,(A+.3)*S,.72,.21,.16)}for(let w=0;w<4;w++)s.part("cone",w%2?u:"#d05531",-11-w,0,S*2,1-.21*w,1.2,1-.21*w)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let S of[-1,1])s.tri([7,0,0],[-11,0,10*S],[-6,0,0],a),p(s,u,-11,0,S*2,3,1,1);p(r,d,0,0,0,5,.47,.47),M=(S,w,A,I,z)=>{let E=50*A-25;v(S,E,22+2*se(I),0),S.rotation.x=.3*se(I),v(w,E+14+33*A,24+2*se(I),2,A<.6?1:.04)};break;case"arb":for(let S=0;S<8;S++)b(r,S%2?u:c,(w,A)=>[(5.35+S*.43+A)*Ne(w),.16*se(4*w+S),(5.35+S*.43+A)*se(w)],.114,68);m(n,u,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let S=0;S<6;S++){let w=S*Ci/6;g(s,o,13*Ne(w),13*se(w),0,3.6,3.6,3.6),g(s,f,13*Ne(w),13*se(w),1.9,2,.61,.34)}m(s,f,13,0),T(r,u,8,0),T(r,f,6.2,0),M=(S,w,A,I,z)=>{v(S,0,18,0,1-.27*z),S.rotation.z=A*Ci,v(w,0,18,0),w.rotation.set(.32,0,I*.46)};break;case"rem":for(let S=0;S<18;S++){let w=S*Ci/18;g(s,o,4*Ne(w),2*se(w*3),4*se(w),2,3,2,w),p(r,f,8*Ne(w),3*se(w*3),8*se(w),.55)}for(let S of[-1,1])for(let w=-1;w<=1;w++)s.bar(a,[3*S,0,w*2],[S*8,-4,w*6],.48),s.bar(o,[S*8,-4,w*6],[S*9,-9,w*7],.39);for(let S=-4;S<=4;S++)for(let w=-2;w<=2;w++)S*S+w*w<18&&g(s,(S+w)%4?"#576477":f,S*.93,w*.97,4.4-.088*S*S,.81,.86,.62);p(s,f,0,1,5,1.4),M=(S,w,A,I,z)=>{v(S,0,10+A**4*24,0,v8(1,.12+2*A)),v(w,0,12,0,1.7-A),w.rotation.y=I*2,S.rotation.y=.41*se(I)};break;case"choir":for(let S=0;S<9;S++)b(s,S%3?"#ff721c":u,(w,A)=>[(8+S*.67+A)*Ne(w),(7+.58*S+A)*se(w)+.5*se(6*w+S*.41),se(w*2+S*.53)*5],.12,72);p(n,u,0,16,0,6.8);for(let S=-4;S<=4;S++)g(n,l,4*S,29-S*S*.28,-3,3.1,4,1,.15*S);for(let S of[-1,1])b(s,u,(w,A)=>[12*Ne(w)+A,8*se(w)+2*se(6*w+S)+A,2*Ne(6*w+S)],.45,84);p(r,d,0,0,0,1.7),M=(S,w,A,I,z)=>{v(S,0,18,0,1+.41*z),S.rotation.z=I*.34,v(w,12*Ne(A*Ci),18+9*se(A*Ci),3)};break;case"arch":for(let S=0;S<6;S++){let w=A=>[Ne(A*ao/3)*4,0,se(A*ao/3)*4];s.tri(w(S),w(S+1),[0,8,0],S%2?c:u),s.tri(w(S+1),w(S),[0,-8,0],S%2?"#dc8030":u),p(r,S%2?h:d,12*Ne(S*ao/3),12*se(S*ao/3),0,1.3)}for(let S=0;S<3;S++){let w=S*1.047;b(r,u,(A,I)=>[(13+I)*Ne(A),(13+I)*se(A)*Ne(w),(13+I)*se(A)*se(w)],.097,64)}m(r,f,12,0),T(r,c,15,0),M=(S,w,A,I,z)=>{v(S,0,17+2*se(I),0,1+.28*z),S.rotation.y=I,v(w,0,17,0),w.rotation.set(.3,A*Ci,I*.27)};break}y(n);let x=y(s),_=y(r);return{root:e,tick:(S,w,A)=>M(x,_,S,w,A)}}var{sin:ts,cos:Rr,PI:Kl,hypot:lc,atan2:c0}=Math,_8=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],M8=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],w8=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),E2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},A2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function C2(i,t,e,n){let s=_8.map(([M,x,_,S,w,A],I)=>{let z=n[M],E=n[w8.get(M)];return{...E2(z),name:x,role:_,coat:"#"+S,hair:"#"+w,kind:A,style:I,line:M8[I],trip:E&&{away:E2(E),a:A2(z),b:A2(E)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let M of s)M.boat||(o.set(M.id,M),M.trip&&(o.set(M.trip.away.id,M),l.push(M)));function c(M,x){if(M.boat){let L=x*.084;return{x:M.x+66*Rr(L),z:M.z+36*ts(L),yaw:c0(-66*ts(L),36*Rr(L)),sailing:!0,to:7}}let _=M,S=(x+M.style*37)%360;if(M.trip){let{away:L,a:D,b:F}=M.trip;if(S>=90&&S<180||S>=270){let U=S<180,k=S%90/90,C=U?k:1-k;return{x:D.x+(F.x-D.x)*C,z:D.z+(F.z-D.z)*C,yaw:c0(F.x-D.x,F.z-D.z)+(U?0:Kl),sailing:!0,to:U?L.id:M.id}}S>=180&&(_=L)}let w=34+M.style%7*4,A=(x+M.style*7)%w,I=A<5,z=Math.max(0,A-5)/(w-5)*Kl*2+M.style,E=1.1+M.style%4*.4,R=16+M.style%6*2;return{x:_.x+E*Rr(z),z:_.z+R*ts(z),yaw:c0(-E*ts(z),R*Rr(z)),id:_.id,rest:I}}function h(M,x){let _=c(M,T(M,x));return(_.sailing?M.boat?"Off ":"Sailing to ":"")+n[_.to??_.id].name}let f,u,d,p,g,b,m;function T(M,x){if(M!==g||x<b||x>=b+21)return x;let _=x-b;if(_<7)return b;let S=(_-7)/14;return x-7*(1-S)*(1-S)*(1+2*S)}function y(M,x,_=!1){let S=c(M,x),{x:w,z:A,yaw:I,sailing:z}=S,E=z?56:M.kind==="giant"?18:10;return _&&(g=M,b=x),{x:w+(z?33:0),y:A+(z?E:Math.sign(Rr(I)||1)*E),yaw:z?-.53:Rr(I)>=0?0:Kl,pitch:z?.29:M.kind==="dwarf"?.59:M.kind==="giant"?.2:.47}}function v(M,x,_,S,w){f&&(f.visible=!1);let A,I;if(x){if(A=o.get(x.id),!A||typeof Play<"u"&&Play.on&&Play.hides(A.name)||(I=c(A,T(A,M)),I.id!==x.id||lc(_-I.x,S-I.z)>173))return""}else{let E=520;for(let R of l){let L=c(R,T(R,M));if(!L.sailing)continue;let D=lc(_-L.x,S-L.z);D<E&&(E=D,I=L,A=R)}if(!A)return""}let z=!!I.sailing;if((u!==A||z!==d||m!==w)&&(f&&(i.remove(f),f.traverse(E=>{E.isMesh&&E.geometry.dispose()}),p&&p.children[0].material.dispose()),p=A.boat?null:fa(t,12+A.style,n[A.id],A.kind,A,null,w),f=z?S8(t,A.coat):p,z&&p&&(p.position.set(0,4.1,7),f.add(p)),i.add(f),u=A,d=z,m=w),f.visible=!0,f.rotation.y=I.yaw,z?(f.position.set(I.x,.35*ts(1.55*M),I.z),f.rotation.z=.045*ts(M*1.2)):f.position.set(I.x,e(x,I.x-x.x,I.z-x.y)+.12,I.z),p){let E=A===g&&M>=b&&M<b+7;p.userData.gesture.value=E?1.6+.46*ts(M*6):I.rest?.47+.27*ts(M*3+A.style):0,p.userData.stride.value=z||I.rest||E?0:.36*ts(4.4*M)*lc(.14*ts(I.yaw),Rr(I.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((M+A.style)%4.4-1.21)*13),p.userData.move?.(M,4.4*M,z||I.rest||E?0:.36*lc(.14*ts(I.yaw),Rr(I.yaw)))}return lc(_-I.x,S-I.z)<(z?115:32)?A.name+" \xB7 "+A.role:""}return{list:s,update:v,meet:y,route:c,where:h,get current(){return u}}}function S8(i,t="#eb5943"){let e=new jt,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(u,d)=>[a*(.32+d*(10-7*u)),6+18*u,3-7*u+4*ts(u*Kl)*d],c=o/8,h=c+.125,f=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(h,1),f),n.tri(l(h,1),l(h,0),l(c,0),f)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function R2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(a,o=0)=>"rgb("+a+","+(a-o)+","+(a-o*.75)+")";function s(a,o,l,c,h,f,u=!1){t.save(),t.translate(a,o),t.rotate(l);let d=(e()-.5)*h*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*.73,-c*.36,-h*(u?.68:.36),-c*.86,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(f-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.32,-c*.51,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(f+22,u?5:0),t.fill(),t.restore()}function r(a,o,l,c,h){t.strokeStyle=n(78,14),t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512,Math.floor(a/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),a===3){r(256,512,256,10,7);for(let h of[-1,1])for(let f=0;f<38;f++){let u=(f+e()*.48)/39,d=256,p=494-u*455,g=(46+166*Math.sin(u*3.14)**.7)*(1-.19*e()),b=(1.05-u)*-43-50*u-e()*39,m=d+g*h;t.beginPath(),t.moveTo(d,p+7),t.quadraticCurveTo(d+g*.57*h,p+b*.43,m,p+b),t.quadraticCurveTo(d+g*.56*h,p+b*.45-16,d,p-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let o=[],l=a===2,c=a===1;if(l){let h=256,f=510;for(let u=0;u<12;u++){let d=u/12,p=258+13*Math.sin(d*5),g=466-36*u;r(h,f,p,g,10-7*d),h=p,f=g;for(let b of[-1,1]){let m=194*(.7+.29*e())*(1-d**2.3),T=62*(.62+.58*e()),y=p,v=g;for(let M=1;M<=6;M++){let x=M/6,_=p+b*m*x,S=g-T*(x*.63+x*x*.37)+9*Math.sin(x*3+u);r(y,v,_,S,5-x*3);let w=Math.atan2(_-y,v-S);for(let A=0;A<12;A++){let I=e();o.push([y+(_-y)*I,v+(S-v)*I,w+(A%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}y=_,v=S}}}}else{let h=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let f=1;f<h.length;f++)r(...h[f-1],...h[f],7-f);for(let f=0;f<10;f++){let[u,d]=h[1+Math.floor(f/2)],p=(f%2?1:-1)*(1.34-.085*f+.27*(e()-.5)),g=(125+e()*91)*(f>=8?.32:1);f>7&&(d+=60);for(let b=0;b<4;b++){let m=u+Math.sin(p+b*.12)*g/4,T=d-Math.cos(p+b*.12)*g/4;r(u,d,m,T,4-b*.8);let y=p+(b%2?1:-1)*(.35+.73*e()),v=27+53*e(),M=m+Math.sin(y)*v,x=T-Math.cos(y)*v;r(m,T,M,x,2.3);for(let _=0;_<5;_++){let S=.15+_*.21;o.push([m+(M-m)*S,T+(x-T)*S,y+(_%2?1:-1)*(_===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}u=m,d=T}}}o.sort((h,f)=>f[1]-h[1]);for(let[h,f,u,d,p]of o){let g=139+82*e()+26*(1-f/512);if(c&&e()<.59){let b=13+12*e();for(let m=0;m<5;m++)s(h,f,u+m*1.257,b,b*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(h,f,3,0,6.29),t.fill()}else s(h,f,u,d,p,c?g-41:g)}t.restore()}return i}function da(i,t,e,n,s,r=[0,0,0],a=1,o=0,l=null,c=!1){let{sin:h,cos:f,PI:u}=Math,d=rand(5384+n*751+o*173),p=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",b=e==="cypress",m=e==="marsh",T=e==="savanna",y=e==="forest"||e==="cloudwood",v=e==="palm"||e==="canal"||e==="desert",M=e==="thorn",x=t(p?"#542c38":v?"#996344":M?"#402f4d":"#593b34"),S=(l||(v?["#134139","#25743e","#7bbf35","#d3e44d"]:p?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||b?["#103941","#175c50","#3c9167","#94c968"]:T?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),w=P=>(P=Math.min(2.999,Math.max(0,P)),S[P|0].clone().lerp(S[(P|0)+1],P%1)),A=(P,G,V,Y)=>[P[0]+f(G)*V,P[1]+Y,P[2]+h(G)*V],I=(P,G,V)=>P.map((Y,$)=>Y+(G[$]-Y)*V);function z(P,G){i.push(r[0]+a*P[0],r[1]+a*P[1],r[2]+a*P[2],G)}function E(P,G,V=5){let Y=q=>{let Z=Math.hypot(...q)||1;return q.map(X=>X/Z)},$=([q,Z,X],[H,et,at])=>[Z*at-X*et,X*H-q*at,q*et-Z*H];if(s&&V>=5&&P.length>=5){let q=[],Z=[];for(let X=1;X<P.length;X++){let H=P[X-1],et=P[X],at=P[Math.max(0,X-2)],it=P[Math.min(P.length-1,X+1)];q.push(H,H.map((tt,st)=>(9*(tt+et[st])-at[st]-it[st])/16)),Z.push(G[X-1],.47*G[X-1]+.53*G[X])}P=q.concat([P.at(-1)]),G=Z.concat(G.at(-1))}let K,B=[0,0,1];for(let q=0;q<P.length;q++){let Z=P[q],X=P[Math.max(0,q-1)],H=P[Math.min(q+1,P.length-1)],et=Y(H.map((tt,st)=>tt-X[st]));Math.abs(et[2])>.94&&!q&&(B=[1,0,0]);let at=Y($(et,B));B=Y($(at,et));let it=[];for(let tt=0;tt<V;tt++){let st=tt*2*u/V+.039*q,ht=G[q]*(1+.103*h(tt*13.1+q*.31)),J=Z.map((rt,ft)=>rt+ht*(at[ft]*f(st)+B[ft]*h(st))),j=x.clone().multiplyScalar(.95+.37*f(st+.5)+.32*h(15*tt)+.18*q/P.length);it.push([J,j])}if(K)for(let tt=0;tt<V;tt++){let st=(tt+1)%V;for(let ht of[K[tt],it[tt],it[st],K[tt],it[st],K[st]])z(...ht)}K=it}}function R(P,G,V,Y,$,K,B,q,Z=0,X=s?2:1){let H=Z%2*.5,et=Z>1?0:.5,at;for(let it=0;it<=X;it++){let tt=it/X,st=Y*tt+B*4*tt*(1-tt),ht=A(P,G,V*tt,st),J=[-1,1].map(j=>{let rt=K+(tt-.4)*.83*h(G*7),ft=$*(Z<2?.68+.43*h(u*tt):1);return[A(ht,G+u/2,j*ft*.5*f(rt),j*ft*.5*h(rt)),w(q+.96*tt+.13*j+.18*h(tt*u)),H+(j>0?.5:Z===2?.019:0),et+tt*.5]});if(at){let j=i.p.length/3,rt=[];for(let[ft,dt,ut,_t]of[at[0],J[0],at[1],at[1],J[0],J[1]])z(ft,dt),rt.push(ut,_t);(i.sprays??=[]).push([j,null,rt])}at=J}}if(c){for(let P=0;P<9;P++){let G=o+P*2.4,V=7+2*h(P*13+o),Y=3+4*f(G*5),$=A([0,0,0],G+.31,V*.52,Y*.42),K=A([0,0,0],G,V,Y);E([[0,0,0],$,K],[.92,.51,.065],4);for(let B=0;B<7;B++)R(B%2?$:K,G+2.4*B,5.7,2.2+3*h(B+P),6.6,.7*f(B+P),.88,.8+.59*h(G*6+B),p?1:0)}return}let L=[0,-2,0],D=[0,.25,0];function F(P){if(s)for(let G=0;G<5;G++){let V=G*2.4+n+.52*d(),Y=P*(1.48+d()*1.25);E([[0,P*(1.88+d()),0],A(D,V,P*.79,.45*P),A(D,V+.17,Y*.73,-.34*P),A(D,V+.29,Y,-1.3*P)],[P*.52,P*.59,P*.41,.19],5)}}if(v){let P=[2.8,15,.36];E([L,D,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],P],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let G=0;G<15;G++){let V=G*2.4,Y=10.8-3.6*(G/15)**2+h(G)*1.3;R(P,V,Y,-6.4+G*.96,4.7+d(),h(G)*.42,3.1+d()*1.35,.58+G*.087,3,s?6:3)}for(let G=0;G<3;G++)i.part("ball","#986329",r[0]+(2.8+f(G*2)*.57)*a,r[1]+14.5*a,r[2]+(.36+h(G*2)*.57)*a,.54*a,.75*a,.54*a);return}if(e==="bamboo"){for(let P=0;P<5;P++){let G=P*2.4,V=A(L,G,2.1,0),Y=17+h(P*7)*5,$=A(V,G,2,Y+2),K=[V,I(V,$,.42),I(V,$,.76),$];if(s)for(let B=1;B<4;B++)i.bar("#609348",...K.slice(B-1,B+1),.26);else i.bar("#609348",V,$,.26);for(let B=0;B<(s?10:4);B++)R(I(V,$,.61+.37*B/(s?10:4)),G+B*2.4,4.3,1,2.7,h(B),.66,1.2,2)}return}if(g||b){let P=b?26:28;E([L,D,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,P,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),F(.93);let G=b?36:42;for(let V=0;V<G;V++){let Y=(V+.4*h(V*17))/G,$=V*2.4+n+.38*h(V*15),K=[h(Y*5)*.15,(b?3.3:6.1)+Y*(P-(b?4.3:7.1)),.08],B=(b?2.85*(.8+.22*h(Y*4)):7.44)*(1-.88*Y**(b?4:1))*(.91+.13*h(V*17)),q=b?6.5*(1-Y**4):-.41*B+2.13+.66*h(V*9),Z=(e==="snow"?1.12:.37)+.85*Y+.22*h($),X=b?.84:1;s&&V<33&&E([K,A(K,$,B*.51,q*.52-.45),A(K,$,B*.91,q*.88)],[.23*(1-Y),.13*(1-Y),.035],3);for(let H of[-1,1])R(K,$+H*.19,B*1.19,q,B*(b?1.13:.77)+1,H*X*.59,-.38,Z,2);if(s)for(let H of[-1,1])R(A(K,$,B*.43,q*.42-.39),$+H*.65,B*.57,1+q*.58,B*.46+.63,H*.41,.33,Z+.42,2)}return}let U=y?24:m?13:T?15:p?13:16,k=T?1.32:m?.87:1,C=n*1.34+o*.816,O=y?1.78:1.23,N=[L,D,A(D,C,.57,U*.19),A(D,C+.26,1.32,U*.37),A(D,C+1.04,1.24,U*.51),A(D,C+2.06,1.64,U*.68),A(D,C+2.35,2.25,U*.86),A(D,C+2,2.8,U)];E(N,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(P=>P*O),s?13:4),F(O);let W=9;for(let P=0;P<W;P++){let G=P*2.4+C+.44*h(P*81+o),V=P/W,Y=2.32+V*4.66,$=I(N[Y|0],N[(Y|0)+1],Y%1),K=k*(7.8-4*V*V+2.53*h(P*3.7+C)),B=U*(T?.97:.67+.47*V)+1.29*h(P*5.4+C),q=A($,G-.36*f(P),K*.14,(B-$[1])*.33),Z=A($,G-.28*h(P*4+1),K*.39,(B-$[1])*(.51+.11*h(P*4+1))),X=A($,G+.118*f(P*7),K*.71,(B-$[1])*.78),H=A($,G,K,B-$[1]),et=O*(.47-.28*V);if(E(s?[$,q,Z,X,H]:[$,X,H],s?[et*1.07,et*.78,et*.51,et*.31,.045]:[et,et*.5,.08],s?5:3),m&&P<4){let at=I(N[2],N[3],.17+.21*P),it=A(D,G+.35,3.4+.84*f(P*3),-1.45),tt=A(at,G-.21,2.9+.44*h(P*3),.26),st=ht=>I(I(at,tt,ht),I(tt,it,ht),ht);E([at,st(.28),st(.54),st(.79),it],[.64,.47,.35,.27,.15],s?5:3)}for(let at=-1;at<=1;at++){if(M&&!s&&at!==0)continue;let it=at===0?H:at<0?Z:X,tt=G+at*(.84+.37*h(P*4.1))+.18*h(P),st=(at===0?1.57:3.31)+.69*f(10*P+at),ht=A(it,tt,st,(at===0?1.22:B-it[1])+.75*h(G+at)),J=A(I(it,ht,.52),tt+1.57,.26,.22);if((s||M)&&E([it,J,ht],[et*.33,et*.16,.012],3),M){for(let dt of[-1,1])E([J,A(ht,tt+dt,1.45,2.25)],[.14,.02],3);s&&P%2===0&&i.part("ball","#ff994f",...ht,.36,.75,.36);continue}let j=.46+.81*V+.26*f(tt)+.13*h(P*5)+ +p*.23,rt=(T?1.23:y?1.19:1)*(.95+.16*h(P*9+at)),ft=s?6:2;for(let dt=0;dt<ft;dt++){let ut=tt+dt*2.4,_t=h(P*1.72+at*2.36+dt*6.91),yt=dt%3===1,At=rt*(yt?2.67:3.65)*(s?1:1.38),It=(yt?2.78:.98)+_t*1.39;R(s?dt%2?ht:J:I(it,ht,.44),ut,At,It*(T?.48:1),rt*(s?4.35:7.2),.78*f(ut*3+P),.76+.26*_t,j+(yt?.34:0),p?1:0)}if(s&&!T){let dt=A(ht,tt+.87,1.82,1.83+h(G));E([J,dt],[.118,.012],3),R(dt,tt+.93,2.56,.37+h(P),3.02,.81,.31,j+.5,p?1:0)}if(s&&(m||p||e==="cloudwood")&&at!==0){let dt=m?3.3:2.2,ut=A(ht,tt,1.44,-.34),_t=A(ut,tt+.26,.75,-dt*.63);E([ht,ut,_t],[.067,.036,.01],3);for(let yt=0;yt<2;yt++){let At=I(ut,_t,yt*.88),It=tt+(yt-.5)*1.6;R(At,It,1.36,-dt*(.53+.29*f(P+yt)),1.84,.5*h(yt),.19,j-.07,p?1:0)}}}}}var l0=new WeakMap,T8;function E8(){if(!fe)return new Fi(R2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,a,o,l,c,h){t.save(),t.translate(r,a),t.rotate(o),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.quadraticCurveTo(-c*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let l=(e()-.5)*2.9,c=52+e()*52,h=128+Math.sin(l)*c,f=160-Math.cos(l)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,h,f),t.stroke();for(let u=0;u<44;u++){let d=.25+e()*.85,p=(e()-.5)*34;a.push([128+Math.sin(l)*c*d+p*Math.cos(l),165-Math.cos(l)*c*d+p*Math.sin(l)+(e()-.5)*16,l])}}a.forEach(([o,l,c],h)=>{let f=95+Math.floor(150*h/a.length*(.55+.45*e()));if(r===1){for(let u=0;u<5;u++)n(o,l,h+u*1.257,7+e()*2,6,f+20);t.fillStyle="rgb("+f+","+(f-40)+","+(f-40)+")",t.beginPath(),t.arc(o,l,1.4,0,6.29),t.fill()}else n(o,l,c+(e()-.5)*2.6,10+e()*8,5+e()*3,f)}),t.restore()}}return s(),new Fi(i)}function f0(i){if(!l0.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(fe?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=T8??=E8(),t.alphaTest=.39,l0.set(i,t)}return l0.get(i)}function P2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function A8(){let i=_i.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=ce.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
 float paintBand=.22*dotNL+.47*smoothstep(.07,.19,dotNL)+.26*smoothstep(.57,.7,dotNL);
 float rim=1.-saturate(dot(geometryNormal,geometryViewDir));
 vec3 irradiance=directLight.color*paintBand;
 reflectedLight.directDiffuse+=directLight.color*vec3(.126,.098,.069)*smoothstep(.63,.94,rim)*smoothstep(.11,.46,dotNL);
 `);i.fragmentShader=i.fragmentShader.replace("#include <lights_lambert_pars_fragment>",t).replace("#include <opaque_fragment>",`
 vec3 fill=reflectedLight.indirectDiffuse;
 float back=1.-smoothstep(.04,.34,length(reflectedLight.directDiffuse)/(length(diffuseColor.rgb)+.001));
 outgoingLight+=fill*vec3(-.12,-.02,.21)*back+vec3(.006,.009,.023)*back;
 #include <opaque_fragment>
 `).replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>",`
 #include <fog_fragment>
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 `)}var C8=`
varying vec2 uvPaper;
uniform sampler2D picture,zMap;
uniform vec2 pixel;
uniform float dusk,night,other;
float depthAt(vec2 p){return .34/(1.00005231-texture2D(zMap,p).r);}
float brightness(vec3 c){return dot(c,vec3(.26,.59,.15));}
void main(){
 vec2 p=uvPaper,u=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
 float z=depthAt(p);
 vec4 side=vec4(depthAt(p-u),depthAt(p+u),depthAt(p-v),depthAt(p+v));
 vec4 diff=clamp((side-z)/max(z,6.),-.16,.16);
 vec2 across=diff.xz+diff.yw;
 float fade=1.-smoothstep(52.,410.,z);
 float width=.017+.028*smoothstep(32.,126.,z);
 float line=smoothstep(width,width+.049,max(across.x,across.y));
 float contact=smoothstep(.012,.09,-min(across.x,across.y));
 vec4 sampleInk=texture2D(picture,p);vec3 c=sampleInk.rgb; fade*=sampleInk.a;
 vec3 up=texture2D(picture,p+v).rgb,down=texture2D(picture,p-v).rgb;
 vec3 left=texture2D(picture,p-u).rgb,right=texture2D(picture,p+u).rgb;
 vec3 mid=(up+down+left+right)*.25;
 float edge=smoothstep(.11,.42,max(length(left-right),length(up-down)));
 c=mix(c,mid,.32*edge);
 // Keep bright haze and reflected sunlight in the distance, dark ink near the lens.
 float light=brightness(c);
 vec3 pigment=mix(vec3(.06,.08,.17),vec3(.24,.10,.21),dusk);
 c=mix(c,pigment+c*.22,fade*line*.62);
 c*=1.-fade*(contact*.15+edge*.085);
 vec3 haze=.25*(texture2D(picture,p+3.5*(u+v)).rgb+texture2D(picture,p-3.5*(u+v)).rgb
               +texture2D(picture,p+3.5*(u-v)).rgb+texture2D(picture,p-3.5*(u-v)).rgb);
 c+=max(vec3(0.),haze-.68)*.31;
 float air=smoothstep(55.,670.,z)*(1.-smoothstep(1800.,3500.,z));
 c=mix(c,vec3(.49,.73,.94),air*.25*(1.-night));
 c=mix(vec3(brightness(c)),c,1.09);
 c+=vec3(.016,.014,.043)*(1.-light)+vec3(.035,.012,-.043)*light*light;
 c*=1.025-.16*dot(p-.5,p-.5);
 if(other>0.){
  // Preserve jewel-like highlights while easing distant contrasts.
  float farLayer=smoothstep(18.,90.,z);
  vec3 veil=mix(c,haze,.31*farLayer);
  veil=mix(veil,vec3(.046,.069,.15),farLayer*.17);
  veil+=max(haze-.49,vec3(0.))*.44;
  veil*=1.06-.54*dot(p-.5,p-.5);
  c=mix(c,veil,other);
 }
 gl_FragColor=vec4(c,1.);
}`;function I2(i,t,e,n,s,r){A8(),i.info.autoReset=!1;let a=new gr(1,1,as),o=new Ni(1,1,{depthTexture:a}),l=new Ts,c=new mr,h=new ie,f=new zn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:C8,depthWrite:!1,depthTest:!1}),u=new le(new Ss(2,2),f);return u.frustumCulled=!1,l.add(u),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),h.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function L2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,f=68+i()*98;for(let u=0;u<18;u++){let d=i()*2-1,p=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+f*d,213-p,g*1.21,g]);for(let b=0;b<3;b++)r.push([c+f*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,h,f,u){s.fillStyle=u;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,f,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,f]of r)a(l+1,c-2,h+1,f+1,"#ffff00");for(let[l,c,h,f]of r)a(l,c,h,f,"#ff0000");for(let[l,c,h,f]of r)a(l-4,c+6,h*.96,f*.91,"#db0000");for(let[l,c,h,f]of r)a(l-8,c+15,h*.94,f*.86,"#9b0000");for(let[l,c,h,f]of r)a(l-9,c+21,h*.88,f*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Fi(t);return o.wrapS=Xi,{value:o}}function D2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>h=>{h.uniforms.guard=i,h.uniforms.focus=t,h.uniforms.brushMap=n,h.uniforms.clock=e,sc(h),h.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),h.fragmentShader="const bool SOLID="+c+`;
`+la+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
`+h.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 ray=focus-cameraPosition;
 float t=dot(surface-cameraPosition,ray)/max(.001,dot(ray,ray));
 float edge=distance(surface,cameraPosition+ray*t);
 if(!SOLID && t<1. && edge<3.5 && fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>smoothstep(2.,3.5,edge))discard;
 vec3 pigment=diffuseColor.rgb;
 // Lay each facet's photo along its own level and slope.
 vec3 N=normalize(cross(dFdx(own),dFdy(own)));if(dot(N,cameraPosition-surface)<0.)N=-N;
 vec3 U=abs(N.y)>.97?vec3(1.,0.,0.):normalize(vec3(N.z,0.,-N.x)),V=cross(N,U);
 vec2 q=vec2(dot(own,U),dot(own,V));
 float kind=floor(stuff+.5);
 float shine=max(max(pigment.r,pigment.g),pigment.b);
 if(kind>-.5&&shine<1.05){
  float size=kind<1.5?10.:kind<2.5?24.:kind<3.5?12.:kind<5.5?7.:9.;
  if(kind==5.&&abs(V.y)>.9)q=q.yx;
  vec2 uv=q/size;
  vec3 look=photoOne(uv,kind);
  // weather: damp stains near the ground and streaks under the eaves
  vec4 stain=texture2D(brushMap,q*vec2(.021,.006)),patchy=texture2D(brushMap,q*.013);
  float age=.80+.42*dot(stain,vec4(.3,.3,.2,.2))*dot(patchy,vec4(.7,.6,.4,.3));
  vec3 base=natural(pigment,kind==7.?.78:kind==1.?.66:.7);
  if(kind==7.){base=mix(base,vec3(.27,.105,.062),.62);float mortar=smoothstep(1.16,1.42,look.g);base=mix(base,vec3(.27,.25,.22),mortar*.8);}
  if(kind==5.)base=mix(base,vec3(.17,.10,.06),.35);
  if(kind==6.)base*=.8;
  if(kind==4.){base=mix(natural(pigment,.7),dot(pigment,vec3(.3,.6,.1))*vec3(.5,.66,.2),.5)*.8;if(look.g<.42)discard;}
  base=min(base,vec3(.74,.72,.68));
  diffuseColor.rgb=base*look*age;
  photoBump=(U*bump(uv,kind).x+V*bump(uv,kind).y)*(kind==1.?.5:kind==5.?.7:1.);
 }
 if(pigment.b>.64&&pigment.g>.39&&pigment.b>pigment.r*1.45){
  float line=sin(surface.y*.76+clock*7.+sin(surface.x*2.1)*3.);
  diffuseColor.rgb+=.16*smoothstep(.8,1.,line);
 }
 if(shine>1.08)totalEmissiveRadiance+=pigment*(.55+.18*sin(clock*1.6+surface.x));
 if(pigment.r>.86&&pigment.g>.23&&pigment.g<.74&&pigment.b<.15)totalEmissiveRadiance+=pigment*.5;
 if(abs(guard.y-surface.y)<1.3){
  vec2 gap=(surface.xz-guard.xz)*vec2(.28,.53);
  diffuseColor.rgb*=1.-.77*(1.-smoothstep(.08,1.45,dot(gap,gap)));
 }
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{sc(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=la+`uniform sampler2D grain; varying vec3 own;
`+c.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec3 N=normalize(cross(dFdx(own),dFdy(own)));
  vec3 w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;
  vec2 A=own.zy/46.,B=own.xz/46.,C=own.xy/46.;
  vec3 look=photo(A,2.)*w.x+photo(B,2.)*w.y+photo(C,2.)*w.z;
  vec4 broad=texture2D(grain,vec2(own.x+own.z*.6,own.y)*.0035);
  float moss=smoothstep(.45,.8,abs(N.y))*smoothstep(.4,.62,broad.r);
  vec3 base=mix(natural(diffuseColor.rgb,.5),vec3(.25,.235,.21),.35);
  base=mix(base,vec3(.10,.145,.045),moss*.7);
  diffuseColor.rgb=base*look*(.72+.55*broad.g);
  photoBump=vec3(0.,bump(A,2.).y,bump(A,2.).x)*w.x+vec3(bump(B,2.).x,0.,bump(B,2.).y)*w.y+vec3(bump(C,2.),0.)*w.z;
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){sc(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ie},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=la+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
`+c.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float climate=floor(shore.y/8.+.01),pave=shore.y-8.*climate,icy=step(.5,climate)*step(climate,1.5),arid=step(1.5,climate);
 vec2 p=localPos.xz;vec3 N=normalize(lie);
 vec4 soilMap=texture2D(grain,p*.0039),grit=texture2D(grain,p*.021);
 float mixUp=dot(soilMap,vec4(.4,.3,.2,.1))+.35*(grit.r-.5);
 float green=smoothstep(-.02,.09,vColor.g-vColor.r)*smoothstep(-.12,.05,vColor.g-vColor.b);
 float beach=1.-smoothstep(26.,44.,shore.x+14.*(soilMap.g-.5));
 float cliff=1.-smoothstep(.52,.72,max(abs(N.y),abs(normalize(cross(dFdx(localPos),dFdy(localPos))).y))+.12*(grit.g-.5));
 vec3 tone=natural(vColor.rgb,.62);
 float teal=smoothstep(.0,.16,vColor.b-vColor.r)*(1.-smoothstep(.42,.62,dot(vColor.rgb,vec3(.3,.6,.1))));
 teal*=smoothstep(.68,.82,vColor.g/max(vColor.b,.01));
 teal*=1.-max(icy,arid);green*=1.-icy;
 tone=mix(tone,tone.g*vec3(.92,.95,.60),teal*.75);green=max(green,teal*.8);
 tone=mix(tone,vec3(dot(tone,vec3(.3,.45,.25)))*vec3(.93,1.,1.1),.7*smoothstep(.12,.4,vColor.b-vColor.g));
 vec3 lawn=mix(tone*vec3(.62,.60,.42),mix(vec3(.095,.165,.032),vec3(.185,.20,.06),smoothstep(.35,.65,mixUp)),.62)*pow(photo(p/9.,0.),vec3(1.5))*mix(vec3(1.),photoOne(p/3.1,0.),.6*(1.-smoothstep(30.,120.,vFogDepth)));
 lawn=mix(lawn,dot(lawn,vec3(.3,.6,.1))*vec3(1.75,1.25,.55),arid*.8);
 vec3 bare=tone*.78*photo(p/13.,1.);
 // fresh snow in the hollows, trodden and grey where the ground is worn
 bare=mix(bare,mix(vec3(.40,.43,.47),vec3(.72,.77,.84),smoothstep(.30,.58,mixUp+.25*(dot(vColor.rgb,vec3(.33))-.5)))*(.72+.28*photo(p/13.,1.)),icy*.86);
 vec3 c=mix(bare,lawn,green*(1.-beach)*smoothstep(.27,.46,mixUp+.14*green));
 c=mix(c,mix(natural(vColor.rgb,.5),vec3(.62,.50,.34),.6)*photo(p/11.,1.),beach);
 vec2 lift=mix(bump(p/13.,1.)*.75,bump(p/9.,0.)*1.2,green*(1.-beach));
 vec2 face=abs(N.x)>abs(N.z)?localPos.zy:localPos.xy;
 vec3 stoneTone=mix(tone,vec3(.27,.25,.225),.55);
 // turned and warped, so the strata never line up like courses of masonry
 vec2 crag=mat2(.86,.51,-.51,.86)*face+9.*vec2(soilMap.r+grit.g-1.,soilMap.b+grit.a-1.);
 vec3 cragStone=stoneTone*mix(photo(crag/34.,2.),photo(crag.yx/83.,2.),.45);
 float frost=smoothstep(.02,.14,vColor.b-vColor.r)*smoothstep(.45,.65,dot(vColor.rgb,vec3(.3,.6,.1)));
 cragStone=mix(cragStone,vec3(.62,.68,.74)*photo(p/13.,1.),frost*(.35+.6*smoothstep(.4,.62,soilMap.g+.35*(grit.r-.5)+.5*abs(N.y))));
 c=mix(c,cragStone,cliff);
 photoBump=vec3(lift.x,0.,lift.y)*(1.-cliff)+(abs(N.x)>abs(N.z)?vec3(0.,bump(crag/34.,2.).yx):vec3(bump(crag/34.,2.),0.))*cliff;
 if(shore.x>22.){
  float road=texture2D(routes,(p-cell)/384.).a;
  float worn=smoothstep(.25,.75,road+.55*(grit.b-.5)+.25*(soilMap.a-.5));
  vec3 way;vec2 ridge;
  if(pave>2.5){vec2 k=vec2(p.x-p.y,p.x+p.y)*.7071/7.;way=vec3(.21,.13,.075)*photoOne(k,5.);ridge=bump(k,5.);}
  else if(pave>.5){vec2 k=p/9.;way=(pave>1.5?vec3(.30,.285,.26):vec3(.42,.34,.235))*photo(k,3.);ridge=bump(k,3.);}
  else{way=vec3(.36,.255,.155)*photo(p/9.,1.);ridge=bump(p/9.,1.);}
  if(vColor.b>.64)way=mix(way,vec3(.52,.58,.63),.6);
  c=mix(c,way,worn);photoBump=mix(photoBump,vec3(ridge.x,0.,ridge.y)*.9,worn);
 }
 // the wet edge of the beach, and thin sheets of foam running up it
 float side=shore.x+3.4*(soilMap.b-.5)+1.6*(grit.a-.5);
 float tide=5.4+2.2*sin(clock*.62+soilMap.r*9.)+1.1*sin(clock*.37+p.y*.021);
 float wet=1.-smoothstep(tide-.5,tide+7.,side);
 c=mix(c,c*vec3(.46,.44,.43),wet*step(shore.x,40.));
 if(shore.x<22.){
  float hole=texture2D(grain,p*.09+vec2(clock*.004,0.)).a*.6+grit.g*.4;
  float sheet=(1.-smoothstep(.0,.8,side-tide))*smoothstep(.40,.64,hole+.34*exp(-abs(side-tide)*1.1));
  c=mix(c,vec3(.78,.82,.83),sheet*.85);photoBump*=1.-wet*.7;
 }
 diffuseColor.rgb=max(c,0.)*(.86+.28*soilMap.g);
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>h=>{sc(h),h.uniforms.breeze=e,h.uniforms.washMap=n,h.uniforms.guard=i,h.uniforms.focus=t,h.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
`+h.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vec3 origin=instanceMatrix[3].xyz;
  float gust=sin(breeze*1.9+origin.z*.127+origin.x*.18+position.y*.15);
  float bark=max(0.,position.y);
  transformed.x+=gust*min(.84,position.y*.045)*(1.+instanceColor.g);
  transformed.x+=instanceColor.r*min(4.,bark*.16)*sin(bark*.32+origin.x);
  transformed.y+=instanceColor.b*sin(breeze*2.2+origin.z)*min(1.4,bark*.065);
  transformed.xz*=1.-.24*instanceColor.r*step(mat,8.5);
  transformed.z+=sin(1.4*breeze+origin.x*.11)*position.y*.018;
  // Patchy ground cover. Nearby grass remains in place between rosettes.
  if(mat>13.15&&mat<13.4){
   float belt=sin(origin.x*.35+origin.z*.24)*cos(origin.z*.42);
   transformed*=.48+.68*smoothstep(-.4,.56,belt);
  }
  // Wind moves across a stand. Low stems stay anchored while tips flutter.
  float windPhase=breeze*2.65+origin.x*.13+origin.z*.21;
  float flex=smoothstep(0.,1.5,bark)*(1.-smoothstep(2.,6.,bark))*step(11.5,mat);
  transformed.xz+=vec2(.135,.066)*flex*sin(windPhase+position.z*.63);
  if(mat>9.5&&mat<11.5)transformed.z+=.095*sin(windPhase*1.6+position.x*.83+position.y*.48);
  foliage=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  trunk=(modelMatrix*vec4(origin,1.)).xyz;own=position;stuff=mat;bend=instanceColor;lay=mat3(instanceMatrix)*normal;
  heart=(modelMatrix*vec4(origin,1.)).xyz+vec3(0.,min(position.y,12.)*.82*length(instanceMatrix[1].xyz),0.);
 `),h.vertexShader=h.vertexShader.replace("#include <color_vertex>",`
  vColor.xyz=color.xyz;
  float canopy=smoothstep(0.,8.,position.y);
  float real=step(8.5,mat);vColor.xyz=mix(vColor.xyz,vec3(.35,.8,.75),instanceColor.g*.25*canopy*(1.-.4*real));
  vColor.xyz=mix(vColor.xyz,vec3(.9,.29,.47),instanceColor.b*.29*canopy);
  vColor.xyz*=vec3(1.)-instanceColor.r*vec3(.68,.82,.73)*(1.-.45*real);
 `),c&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),h.fragmentShader=la+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
`+h.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 r=focus-cameraPosition,rel=foliage-cameraPosition;
 float d=dot(rel,r)/max(dot(r,r),.001);
 if(d<1.&&length(rel-d*r)<5.5)discard;
 // a tree standing between the camera and the pirate steps aside whole
 if(stuff<11.5||stuff>13.5||abs(stuff-12.75)<.05||abs(stuff-13.1)<.04){
  vec2 t2=trunk.xz-cameraPosition.xz;float along=clamp(dot(t2,r.xz)/max(dot(r.xz,r.xz),.01),0.,.92);
  float gap=length(t2-along*r.xz);
  if(gap<7.+5.*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5))discard;
 }
 float far=length(rel);
 vec3 pig=diffuseColor.rgb;
 #ifdef USE_MAP
 if(stuff<9.5||stuff>12.5)diffuseColor.a=1.;else diffuseColor.a*=1.+min(far,420.)*.0105;
 #endif
 // dyed foliage: the photo gives light and shape, the island gives the colour
 if(stuff>9.5&&stuff<12.5&&abs(fract(stuff)-.3)<.1)pig=vColor.rgb*pow(dot(pig/max(vColor.rgb,.01),vec3(.3,.6,.1)),.8)*2.1;
 vec4 wash=texture2D(washMap,foliage.xz*.011);
 bool shot=stuff>9.5;bool bark=abs(stuff-9.)<.3;
 bark=bark||(abs(stuff-5.)<.5&&vColor.r<(vColor.b>vColor.g?.2:.4))||abs(stuff-2.)<.5;
 vec3 side=normalize(cross(dFdx(own),dFdy(own)));
 vec3 a=abs(side);vec2 q=a.y>max(a.x,a.z)?own.xz:a.x>a.z?own.zy:own.xy;
 if(stuff>13.5){
  diffuseColor.rgb=natural(vColor.rgb,.85)*(.62+.5*wash.r);
 }else if(shot){
  float grade=stuff<11.5?1.:0.;
  vec3 leaf=pig*mix(1.,.62+.8*wash.r,.75);
  leaf=mix(leaf,leaf*vec3(1.18,1.,.62),smoothstep(.45,.75,wash.b)*.4);
  if(stuff>10.5&&stuff<11.5)leaf=mix(leaf*.75,vec3(.72,.78,.84),smoothstep(-.1,.75,normalize(lay).y+.35*(wash.g-.5)));
  if(stuff>11.5&&stuff<12.5)leaf*=1.05+1.95*smoothstep(-.25,1.24,own.y);else leaf*=vec3(.95,.88,.86);
  leaf*=mix(1.,.42+.62*smoothstep(1.,10.,length((foliage-heart)*vec3(1.,1.2,1.))),grade);
  #ifdef USE_MAP
   if(stuff>13.05&&stuff<13.4){
    float width=abs(vMapUv.x);
    float ribs=sin(104.*vMapUv.y-11.*width);
    leaf*=.61+.49*vMapUv.y+.19*width+.085*ribs;
    leaf+=vec3(.073,.091,.02)*(1.-smoothstep(.01,.068,width));
   }
  #endif
  float petals=smoothstep(.02,.14,pig.r-pig.g)*smoothstep(-.1,.02,pig.b-pig.g);
  diffuseColor.rgb=leaf*(.92+.75*petals);
 }else if(abs(stuff-9.)<.3){
  float turn=atan(own.x,own.z)*1.2;
  vec2 k=vec2((own.x+own.z)*.16,own.y*.11);
  diffuseColor.rgb=mix(natural(pig,.6),vec3(.16,.125,.095),.35)*photoOne(k,9.)*(.7+.4*smoothstep(0.,7.,own.y));
 }else if(bark){
  diffuseColor.rgb=mix(natural(pig,.4),vec3(.13,.095,.07),.55)*photoOne(vec2(own.y/9.,(own.x+own.z)/5.),5.);
 }else{
  // Flowers keep their colour, paler. Leaves lean to living greens.
  vec3 dye=vColor.rgb;float pale=smoothstep(.45,.75,dot(dye,vec3(.3,.6,.1)));
  float bloom=max(smoothstep(.02,.2,dye.r-dye.g)*smoothstep(-.08,.1,dye.b-dye.g+.06),pale*step(dye.b,dye.r));
  float cool=smoothstep(.0,.22,pig.b-pig.g*.86)*(1.-bloom);
  float l=dot(pig,vec3(.3,.6,.1));
  vec3 leaf=natural(pig,.72)*vec3(.62,.66,.5);
  leaf=mix(leaf,l*mix(vec3(.30,.50,.27),vec3(.24,.42,.42),wash.b),cool*.82);
  leaf=mix(leaf,l*vec3(.46,.62,.2),.35*(1.-bloom)*(1.-cool));
  vec3 petal=mix(natural(pig,.62),vec3(.86,.60,.66)*(.42+l*.8),.55);
  petal=mix(petal,vec3(1.5,1.12,1.2)*l,pale);
  leaf=mix(leaf,petal,bloom);
  if(own.y>3.){
   vec3 look=texture(surfaces,vec3(q/6.4,4.)).rgb*2.;
   float gap=look.g+.5*(texture(surfaces,vec3(q.yx/2.9,4.)).g*2.-1.);
   #ifndef USE_MAP
   if(far<240.&&gap<.52)discard;
   #endif
   leaf*=mix(1.,.38+.66*gap,1.-smoothstep(150.,520.,far));
  }else leaf*=.72+.5*smoothstep(-.3,.9,own.y);
  leaf*=.72+.62*wash.r;
  // darker inside the crown
  leaf*=own.y>3.?.55+.5*smoothstep(1.5,9.,length((foliage-heart)*vec3(1.,1.3,1.))):1.;
  diffuseColor.rgb=max(leaf,0.);
 }
  `).replace("#include <normal_fragment_maps>",`
  if(!(abs(stuff-9.)<.3||(abs(stuff-5.)<.5&&vColor.r<(vColor.b>vColor.g?.2:.4))||abs(stuff-2.)<.5)){
   vec3 out3=own.y>3.?normalize(foliage-heart+vec3(0.,1.5,0.)):vec3(0.,1.,0.);
   normal=normalize(normal*.38+(viewMatrix*vec4(out3,0.)).xyz);
  }`).replace("#include <opaque_fragment>",`
  #include <opaque_fragment>`)}}}var U2=i=>i+`
uniform sampler2D grain,cloudRoll;
varying vec3 world;
void main(){
 vec3 rd=normalize(world-cameraPosition);
 float h=max(.0,rd.y);
 vec3 disk=solar;
 float sun=max(dot(rd,disk),0.);
 vec3 blue=mix(vec3(.47,.66,.84),vec3(.13,.31,.60),smoothstep(.02,.72,h));
 vec3 pink=mix(vec3(.84,.50,.36),vec3(.20,.25,.44),smoothstep(.03,.5,h));
 vec3 sky=mix(mix(blue,pink,dusk),vec3(.028,.048,.16),night);
 vec3 col=mix(mix(horizonTint,vec3(.74,.82,.88)*(1.-.9*night),.45*(1.-dusk)*(1.-gloom)),mix(sky,mix(vec3(dot(zenith,vec3(.3,.6,.1))),zenith,.6),veil),smoothstep(-.03,.30,h));
 // Broad twilight belt and a warmer strip below the clouds.
 float facing=max(0.,dot(normalize(rd.xz+vec2(.00001)),normalize(solar.xz)));
 float belt=exp(-6.2*abs(rd.y-.055));
 vec3 twilight=mix(vec3(.74,.47,.46),vec3(1.,.62,.27),pow(facing,5.));
 col=mix(col,twilight,belt*dusk*.89*(1.-storm));
 vec2 dome=rd.xz/(1.+h);
 if(night>.005){
  // The dust lane drifts with the star field, behind the cloud deck.
  float a=t*.0016;
  vec2 st=mat2(cos(a),sin(a),-sin(a),cos(a))*dome;
  vec4 dust=texture2D(grain,st*.87);
  float band=st.x+.38*st.y-.11+.092*(dust.x-.5);
  float nebula=exp(-18.*abs(band))*(.18+dust.y*.53+dust.z*.26);
  vec2 uv=st*168.;
  vec2 id=floor(uv);
  float f=hash21(id);
  vec2 star=fract(uv)-.2-.6*vec2(hash21(id+2.),hash21(id+8.));
  float dotLight=step(.981-.16*nebula,f)*(1.-smoothstep(.0,.155,length(star)));
  float sparkle=step(.9986,f)*exp(-31.*(min(abs(star.x),abs(star.y))+dot(star,star)*.41));
  vec3 glow=mix(vec3(.41,.79,1.),vec3(1.,.81,.54),hash21(id+20.));
  vec3 field=glow*(dotLight+.85*sparkle)*(.82+.18*sin(f*500.+t*2.));
  field+=nebula*mix(vec3(.13,.26,.51),vec3(.45,.16,.42),dust.x);
  float flight=mod(t,17.)*.85;
  vec2 trail=st-vec2(.35-hash21(vec2(floor(t/17.),4.))*.55,-.49);
  trail=mat2(.87,.49,-.49,.87)*trail;
  float along=.29*flight-trail.x;
  field+=vec3(.71,.92,1.)*(1.-smoothstep(.65,1.,flight))*smoothstep(.0,.19,flight)*
   step(0.,along)*exp(-max(0.,along)*23.-abs(trail.y)*650.);
  col+=night*(1.-veil)*smoothstep(.035,.25,h)*field;
  float lunar=length(rd-luna);
  vec2 face=(rd.xy-luna.xy)*5.;
  float maria=dot(texture2D(grain,face),vec4(.48,.3,.17,.05));
  float lightSide=smoothstep(.046,.052,length(rd-luna+vec3(.047,-.014,0.)));
  vec3 rock=mix(vec3(.16,.24,.37),vec3(.99,.975,.86),lightSide)*(.78+.41*maria);
  float moonlight=night*(1.-storm)*(1.-gloom);
  col+=vec3(.38,.6,.91)*exp(-12.*lunar)*moonlight;
  col=mix(col,rock,moonlight*(1.-smoothstep(.056,.059,lunar)));
 }
 if(curtain>.005){
  // Folded luminous ribbons in the polar sky.
  vec2 u=rd.xz/max(.13,h+.16);
  float w=u.x+.75*u.y;
  float b=h-.26-.095*sin(2.*w+t*.24)-.04*sin(4.8*w-t*.16);
  float glow=smoothstep(-.018,.02,b)*exp(-7.*max(.0,b))+.32*smoothstep(.1,.14,b)*exp(-5.*max(.0,b-.14));
  col+=curtain*smoothstep(.045,.2,h)*glow*mix(vec3(.02,.98,.74),vec3(.54,.13,.8),smoothstep(.02,.19,b))*(.48+.47*brush(vec2(56.*w+t,t*.2)));
 }
 // Wind-sheared cirrus above lower sunlit cloud banks. Two displaced
 // samples shade the leeward edges without a per-pixel volume march.
 vec2 proj=rd.xz/(h+.13);
 vec4 silk=texture2D(grain,proj*vec2(.09,.41)+t*vec2(.0021,.0007));
 float haze=smoothstep(.45,.85,dot(silk,vec4(.4,.3,.2,.1)))*smoothstep(.05,.4,h);
 col=mix(col,mix(vec3(.96,.96,.96),horizonTint,max(night,dusk*.6)),haze*.34);
 // Cumulus from eight octaves of drifting noise, lit from the sun's side.
 vec2 q=proj*.105+t*vec2(.0011,.00034)+cameraPosition.xz*.000055;
 vec4 warp=texture2D(grain,q*1.9);q+=.03*(warp.gb-.5);
 vec2 sunward=normalize(solar.xz-rd.xz+vec2(.0001))*.016;
 vec4 mass=texture2D(grain,q),fine=texture2D(grain,q*5.7+vec2(t*.0006,0.)),lit=texture2D(grain,q+sunward);
 vec4 weights=vec4(.46,.28,.17,.09);
 float body=dot(mass,weights),density=body+.23*(dot(fine,weights)-.5)+storm*.30+.05*(1.-h);
 float cover=smoothstep(.52,.70,density)*smoothstep(.0,.13,h);
 float shadow=clamp(.35+(dot(lit,weights)-body)*3.1+(density-.6)*1.5,0.,1.);
 vec3 white=mix(vec3(1.,.985,.95),vec3(1.,.76,.55),dusk);
 vec3 grey=mix(vec3(.55,.61,.69),vec3(.45,.38,.46),dusk);
 vec3 vapor=mix(white,grey,shadow);
 vapor=mix(vapor,vec3(.30,.34,.39)+.28*(1.-shadow),storm);
 vapor=mix(vapor,vec3(.05,.07,.12)+.12*(1.-shadow),night);
 vec3 warm=mix(vec3(1.,.95,.82),vec3(1.,.58,.26),dusk);
 float beam=length(rd-solar);
 float falloff=(1.-storm)*(1.-night);
 vapor+=warm*(.10+.4*dusk)*(1.-smoothstep(.1,.75,cover))*pow(sun,5.)*falloff;
 vapor=mix(vapor,mix(horizonTint,vec3(.8,.85,.9)*(1.-.9*night),.4*(1.-dusk)),1.-smoothstep(.02,.26,h));
 col=mix(col,vapor,cover*.95);
 vec2 shaftUV=(dome-solar.xz/(1.+solar.y))/max(.018,beam);
 float shafts=dot(texture2D(grain,shaftUV*vec2(.96,.32)+t*.002),vec4(.48,.3,.15,.07));
 col+=warm*falloff*((.35+.3*dusk)*exp(-beam*4.)+.16*shafts*shafts*pow(sun,3.))*(1.-.88*cover);
 float diskEdge=1.-smoothstep(.022,.03,beam);
 col=mix(col,vec3(1.,.98,.81),falloff*diskEdge*(1.-.86*cover));
 if(bow>.001){
  float arc=length(rd-vec3(.05,-.14,-.98));
  vec3 spectrum=.51+.48*cos((arc-.58)*47.+vec3(0.,2.1,4.2));
  col+=bow*.11*spectrum*(1.-smoothstep(.03,.061,abs(arc-.54)))*smoothstep(-.1,.12,h);
 }
 float aura=clamp(gloom*.80+spell*.26,0.,.95);
 vec3 shaded=mix(horizonTint,realmSky,smoothstep(.0,.58,h));
 col=mix(col,shaded*(.79+.31*shadow+.25*cover),aura);
 if(spell>.01){
  vec2 stars=rd.xz/(h+1.)*92.;
  float sparkle=hash21(floor(stars));
  vec2 p=abs(fract(stars)-.5);
  float star=1.-smoothstep(.0,.024,p.x*p.y+.065*length(p));
  col+=spell*smoothstep(.1,.39,h)*step(.967,sparkle)*star*(.65+.35*sin(t*1.4+sparkle*400.));
  float wave=h-.39-.08*sin(rd.x*6.+t*.14)-.12*rd.z;
  col+=spell*exp(-abs(wave)*17.)*mix(vec3(.05,.36,.26),vec3(.4,.12,.31),joy);
 }
 float moon=length(rd-normalize(vec3(-.42,.38,-.83)));
 float eclipse=smoothstep(.078,.083,moon)*(1.-smoothstep(.084,.09,moon));
 col=mix(col,vec3(.105,.04,.086),gloom*(1.-smoothstep(.076,.083,moon)));
 col+=gloom*mix(vec3(.34,.72,.68),vec3(1.,.28,.07),ember)*(eclipse+.32*exp(-22.*abs(moon-.085)))*(1.-.74*cover);
 gl_FragColor=vec4(col,1.);
}`,k2=i=>i+la+`
uniform sampler2D grain;
varying vec3 world;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
void main(){
 vec2 p=world.xz;
 vec3 view=normalize(world-cameraPosition);
 float dist=length(world-cameraPosition);
 // Three sizes of the same measured wave field, crossing at angles.
 vec2 a=p/210.+t*vec2(.0052,.0031),b=mat2(.86,.5,-.5,.86)*p/67.-t*vec2(.0091,-.0062),c=mat2(.64,-.77,.77,.64)*p/19.+t*vec2(.021,.017);
 float near=1.-smoothstep(30.,260.,dist),mid=1.-smoothstep(200.,1500.,dist);
 vec2 slope=bump(a,8.)*.17+bump(b,8.)*.15*mid+bump(c,8.)*.085*near;
 slope*=(.62+.55*storm)*(1.-.55*smoothstep(500.,3500.,dist));
 vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
 float facing=max(0.,dot(n,-view));
 float fresnel=.02+.98*pow(1.-facing,5.);
 vec3 bounce=reflect(view,n);bounce.y=abs(bounce.y);
 float up2=smoothstep(.0,.55,bounce.y);
 vec3 high=mix(mix(vec3(.17,.36,.63),vec3(.26,.27,.43),dusk),vec3(.02,.035,.085),night);
 high=mix(high,mix(vec3(dot(zenith,vec3(.3,.6,.1))),zenith,.6),veil);
 vec3 above=lin(mix(mix(horizonTint,vec3(.74,.82,.88)*(1.-.9*night),.4*(1.-dusk)),high,up2));
 vec4 clouds=texture2D(grain,bounce.xz/(bounce.y+.13)*.105+t*vec2(.0011,.00034)+cameraPosition.xz*.000055);
 above=mix(above,lin(mix(mix(vec3(.93),vec3(.95,.64,.48),dusk),vec3(.10,.12,.18),night)),.5*smoothstep(.52,.68,dot(clouds,vec4(.46,.28,.17,.09)))*(1.-storm));
 above=mix(above,lin(realmSky)*.8,min(.8,gloom*.76+spell*.33));
 float day=(1.-.93*night)*(1.-.45*dusk)*(1.-.4*storm);
 float height=texture(surfaces,vec3(a,8.)).r+.5*texture(surfaces,vec3(b,8.)).r-.75;
 vec3 deep=mix(vec3(.004,.035,.062),vec3(.008,.095,.115),clamp(.45+height*1.5,0.,1.));
 deep+=vec3(.0,.055,.05)*pow(max(0.,dot(view,vec3(solar.x,0.,solar.z))),3.)*max(0.,height)*2.;
 vec3 col=mix(deep*day,above,fresnel);
 vec3 lamp=mix(solar,luna,night);lamp.y=max(lamp.y,.05);lamp=normalize(lamp);
 float glint=max(0.,dot(bounce,lamp));
 vec3 beam=mix(mix(vec3(1.,.93,.78),vec3(1.,.55,.22),dusk),vec3(.42,.55,.75)*.35,night);
 col+=beam*(5.5*pow(glint,520.)+.55*pow(glint,60.)*(.5+.6*dusk))*(1.-.85*storm)*(1.-.7*gloom);
 // Whitecaps only where waves pile up.
 float cap=texture(surfaces,vec3(b*1.3,8.)).r*.55+texture(surfaces,vec3(a*1.7,8.)).r*.45;
 float lace=texture2D(grain,p*.055+slope*.3).a*.6+texture2D(grain,p*.17).g*.4;
 float foam=smoothstep(.69-.13*storm,.80-.1*storm,cap)*smoothstep(.42,.62,lace)*(1.-smoothstep(250.,900.,dist));
 col=mix(col,vec3(.62,.67,.69)*(day+.05),foam*.8);
 col*=.96;col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);
 col=pow(col,vec3(1./2.2));
 col=mix(col,mix(horizonTint,vec3(.74,.82,.88)*(1.-.9*night),.45*(1.-dusk)*(1.-gloom)),1.-exp(-pow(dist*fogfall*.8,2.)));
 gl_FragColor=vec4(col,1.);
}`;var{sin:Mn,cos:N2,PI:Ks}=Math,De=(i,t,e,n=0)=>[i[0]+e*N2(t),i[1]+n,i[2]+e*Mn(t)],z2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),pa=(i,t=1)=>new Tt(i).multiplyScalar(t);function t1(i,t,e,n,s){function r(c,h,f,u,d=13,p=null){let g=new lt().subVectors(new lt(...h),new lt(...c)).cross(new lt(...f).sub(new lt(...c))).normalize(),b=0;for(let m of[c,h,f])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[b++]):n.push(0,0),e.push(u.r,u.g,u.b),s.push(d)}function a(c,h,f,u=9,d=0){let p;c.forEach(([g,b,m,T,y=1],v)=>{let M=Array.from({length:h},(x,_)=>De([g,b,m],_*2*Ks/h,T*(1+(_%2?d:0))));if(v)for(let x=0;x<h;x++){let _=(x+1)%h,S=pa(f,y*(.91+.09*N2(x*2.4)));r(p[x],M[x],p[_],S,u),r(p[_],M[x],M[_],S,u)}p=M})}function o(c,h,f,u,d,p){let g=z2(c,h,.44);g[1]+=d;let b=De(g,f,u),m=De(g,f,-u),T=c[1]>4?13.1:13;r(c,b,h,p,T,[[0,0],[-1,.44],[0,1]]),r(c,h,m,p.clone().multiplyScalar(.78),T,[[0,0],[0,1],[1,.44]])}function l(c,h,f,u,d,p){let g=(b,m)=>De(De(c,h,b*f,u*b+.54*Mn(Ks*b)),h+Ks/2,d*m*Mn(Ks*b),-.14*Math.abs(m)*Mn(Ks*b));for(let b of[-1,1]){let m=g(.38,b),T=g(.76,b),y=g(.62,0),v=g(1,0),M=[b,.38],x=[b,.76],_=[0,.62];r(c,m,y,p,13.25,[[0,0],M,_]),r(y,m,T,p,13.25,[_,M,x]),r(y,T,v,p,13.25,[_,x,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:l}}function e1(i,t,e,n){let s=[],r=[],a=[],o=[],l=[],{tri:c,stem:h,blade:f}=t1(s,r,a,o,l),u=t*.37;if(i==="palm"){let p=2.8+1.6*Mn(u),g=[0,-2,0],b=[p,19,1],m=v=>[p*v*v-.72*Mn(Ks*v),19*v,v],T=[[...g,1.68]],y=e?16:4;for(let v=0;v<=y;v++){let M=v/y,x=.99-.45*M+.66*Math.exp(-14*M);e&&v&&T.push([...m(M-.012),x*1.13,.76]),T.push([...m(M),x,1+.16*Mn(23*M)])}h(T,e?8:5,"#937252");for(let v=0;v<14;v++){let M=u+v*2.4,x=13.7-v*.52+Mn(v*19),_=3+v*.65,S=pa(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*Mn(v)),w=I=>De(b,M+I*.14,x*I,_*I+14*I*(1-I)-9*I*I),A=e?10:4;for(let I=0;I<A;I++){let z=I/A,E=w(z),R=w((I+1)/A);for(let L of[-1,1]){let D=L*(.35+1.7*Mn((z+.07)*Ks))*(1-.25*z),F=(C,O)=>De(w(C),M+Ks/2,O,-Math.abs(O)*.29),U=F(z,D*.64),k=F((I+1)/A,I===A-1?0:D*.64);if(c(E,U,R,S),c(U,k,R,S),e){let C=F(Math.min(1,z+.16),D*1.38);C[1]-=.6+.42*Mn(v*7+I),c(E,R,C,S.clone().multiplyScalar(.83+.22*Mn(I*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[M,x,_]=De(b,v*2.4,.84,-1.5+.39*Mn(v));h([[M,x-.72,_,.12],[M,x,_,.61],[M,x+.82,_,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=u+p*2.4,b=19+5*Mn(p*7+u),m=y=>De([0,y*b,0],g,2.2+y*y*(1.6+Mn(p))),T=[[...m(-.1),.38]];for(let y=1;y<=10;y++){let v=y*.1,M=.36-.2*v;e&&T.push([...m(v-.009),M*1.28,1.58]),(e||y===5||y===10)&&T.push([...m(v),M,.82])}h(T,e?6:4,p%2?"#83924a":"#566e34",13);for(let y=0;y<(e?9:6);y++){let v=1-y*.067,M=g+2.4*y,x=m(v),_=De(x,M,3.7+Mn(y),1.72);c(De(x,M+1.57,.14),x,_,pa("#606b30"));for(let S=0;S<(e?10:4);S++){let w=M+(S%2?1:-1)*(.53+Mn(S)*.33),A=z2(x,_,.21+.077*S);f(A,De(A,w,2.4+Mn(S+y),.35+Mn(S*5)),w+1.57,e?.22:.41,.53,pa(S%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let b=u+g*2.4,m=g?7+g*1.9:16,T=g?.83:1.38,[y,,v]=De([0,0,0],b,g?3.8:0),M=g?[[0,m-6,0,.48],[y*.85,m-5,v*.85,T]]:[[0,-2,0,T]];if(M.push([y,m-3.6,v,T],[y,m,v,T*.91],[y,m+.74*T,v,.56*T],[y,m+T,v,.01]),h(M,e?20:8,p,13,.18),e)for(let x=0;x<6;x++)f([y,m+T,v],De([y,m+T,v],x,.55,.4),x+1.57,.23,.12,pa("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let b=g?.19+.08*Mn(g):1,[m,,T]=De([0,0,0],u+g*2.4,g?5:0),y=([v,M,x])=>[m+b*.92*Mn(v*.16),b*v,T,b*M,x];if(h([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(y),e?10:6,"#dbc49c",13),h([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(y),e?20:9,"#e5c79e",13),h([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(y),e?20:9,p,13),e)for(let v=0;v<36;v++){let M=v*Ks/18;c(De(y([12.77]),M,8*b),De(y([11.4]),M,1.6*b),De(y([12.77]),M+.06,8*b),pa("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new Pe;for(let[p,g,b]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new Qt(g,b));return d.userData.solidPlant=!0,d}var fc=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var ma=class{constructor(t=new lt,e=new dn,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var hc={Single:"single",Double:"double"},ga={Deciduous:"deciduous",Evergreen:"evergreen"};var uc=class{constructor(){this.seed=0,this.type=ga.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:hc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var n1=class extends jt{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new Kr({color:t.color,roughness:.8}),this.hCylinderGeo=new qi(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new qi(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new le(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new le(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),f=Math.max(l,Math.min(c,t.y)),u=Math.round((f-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,u)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),b=new lt(h,d,r),m=new lt(g,f,r),T=t.distanceTo(b),y=t.distanceTo(m);return T<y?b:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var i1=class i extends jt{rng;options;branchQueue=[];constructor(t=new uc){super(),this.name="Tree",this.branchesMesh=new le,this.leavesMesh=new le,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:hc.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new cl,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new le,c=new le),l.geometry=this.#t(o.branches),l.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let f of[l,c])f.castShadow=!0,f.receiveShadow=!0;let h=new jt;h.add(l,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new fc(this.options.seed),this.branchQueue.push(new ma(new lt,new dn,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===ga.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===ga.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new lt(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let c=new ye().setFromEuler(e),h=new ye().setFromAxisAngle(new lt(0,1,0),this.options.branch.twist[t.level]);c.multiply(h);let f=new lt(0,1,0).applyQuaternion(c),u=new lt().copy(this.options.branch.force.direction).normalize(),d=new lt().crossVectors(f,u),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,f.dot(u)),b=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,b));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let b=new ye().setFromUnitVectors(new lt(0,1,0),g.direction);c.rotateTowards(b,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new ma(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let l=0;l<t;l++){let c=r+(l+this.rng.random())*a,h=Math.floor(c*(n.length-1)),f,u;f=n[h],h===n.length-1?u=f:u=n[h+1];let d=(c-h/(n.length-1))/(1/(n.length-1)),p=new lt().lerpVectors(f.origin,u.origin,d),g=this.options.branch.radius[e]*((1-d)*f.radius+d*u.radius),b=new ye().setFromEuler(f.orientation),m=new ye().setFromEuler(u.orientation),T=new dn().setFromQuaternion(m.slerp(b,d)),y=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+y)/t),M=new ye().setFromAxisAngle(new lt(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),x=new ye().setFromAxisAngle(new lt(0,1,0),v),_=new ye().setFromEuler(T),S=new dn().setFromQuaternion(_.multiply(x.multiply(M))),w=this.options.branch.length[e]*(this.options.type===ga.Evergreen?1-c:1);this.branchQueue.push(new ma(p,S,w,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(t.length-1)),h,f;h=t[c],c===t.length-1?f=h:f=t[c+1];let u=(l-c/(t.length-1))/(1/(t.length-1)),d=new lt().lerpVectors(h.origin,f.origin,u),p=new ye().setFromEuler(h.orientation),g=new ye().setFromEuler(f.orientation),b=new dn().setFromQuaternion(g.slerp(p,u)),m=this.rng.random(.5,-.5),T=2*Math.PI*(e+(a[o]+m)/n),y=new ye().setFromAxisAngle(new lt(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new lt(0,1,0),T),M=new ye().setFromEuler(b),x=new dn().setFromQuaternion(M.multiply(v.multiply(y)));this.#s(d,x)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,l=e.size*n,c=l,h=l,f=u=>{let d=[new lt(-c/2,h,0),new lt(-c/2,0,0),new lt(c/2,0,0),new lt(c/2,h,0)].map(v=>v.applyEuler(new dn(0,u,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new lt(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,b=g?new lt().copy(p).add(d[0]).sub(a).normalize():p,m=g?new lt().copy(p).add(d[1]).sub(a).normalize():p,T=g?new lt().copy(p).add(d[2]).sub(a).normalize():p,y=g?new lt().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(b.x,b.y,b.z,m.x,m.y,m.z,T.x,T.y,T.z,y.x,y.y,y.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};f(0),s===hc.Double&&f(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let m=0;m<r.length;m+=n)h.push(r[m]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let f=t.verts.length/3;for(let m=0;m<h.length;m++){let T=h[m],y;for(let v=0;v<l;v++){let M=2*Math.PI*v/l,x=new lt(Math.cos(M),0,Math.sin(M)).multiplyScalar(T.radius).applyEuler(T.orientation).add(T.origin),_=new lt(Math.cos(M),0,Math.sin(M)).applyEuler(T.orientation).normalize(),S=new ie(v/l*c,m%2===0?0:1);t.verts.push(...Object.values(x)),t.normals.push(...Object.values(_)),t.uvs.push(...Object.values(S)),v===0&&(y={vertex:x,normal:_,uv:S})}t.verts.push(...Object.values(y.vertex)),t.normals.push(...Object.values(y.normal)),t.uvs.push(c,y.uv.y)}let u,d,p,g,b=l+1;for(let m=0;m<h.length-1;m++)for(let T=0;T<l;T++)u=f+m*b+T,d=f+m*b+(T+1),p=u+b,g=d+b,t.indices.push(u,p,d,d,p,g)}#t(t){let e=new Pe;return e.setAttribute("position",new sn(new Float32Array(t.verts),3)),e.setAttribute("normal",new sn(new Float32Array(t.normals),3)),e.setAttribute("uv",new sn(new Float32Array(t.uvs),2)),e.setIndex(new sn(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new Kr({name:"branches",flatShading:this.options.bark.flatShading,color:new Tt(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Xi,r.wrapT=Xi,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new Kr({name:"leaves",map:this.options.leaves.map??null,color:new Tt(this.options.leaves.tint),side:on,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new lt(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
        uniform float uTime;
        uniform vec3 uWindStrength;
        uniform float uWindFrequency;
        uniform float uWindScale;
        `+e.vertexShader,e.vertexShader=e.vertexShader.replace("void main() {",`
        // GLSL Simplex Noise 3D
        // Source: https://github.com/ashima/webgl-noise

        vec3 mod289(vec3 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 mod289(vec4 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 permute(vec4 x) {
            return mod289(((x*34.0)+1.0)*x);
        }

        vec4 taylorInvSqrt(vec4 r) {
            return 1.79284291400159 - 0.85373472095314 * r;
        }

        vec3 fade(vec3 t) {
            return t*t*t*(t*(t*6.0-15.0)+10.0);
        }

        // Classic Simplex Noise 3D
        float simplex3(vec3 v) {
            const vec2  C = vec2(1.0/6.0, 1.0/3.0);
            const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

            // First corner
            vec3 i  = floor(v + dot(v, C.yyy) );
            vec3 x0 = v - i + dot(i, C.xxx);

            // Other corners
            vec3 g = step(x0.yzx, x0.xyz);
            vec3 l = 1.0 - g;
            vec3 i1 = min( g.xyz, l.zxy );
            vec3 i2 = max( g.xyz, l.zxy );

            //  x0 = x0 - 0. + 0.0 * C 
            vec3 x1 = x0 - i1 + C.xxx;
            vec3 x2 = x0 - i2 + C.yyy; // 2.0 * C.x = 1/3 = C.y
            vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5

            // Permutations
            i = mod289(i);
            vec4 p = permute( permute( permute( 
                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                      + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
                      + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

            // Gradients: 7x7 points over a square, mapped onto an octahedron.
            // The ring size 17*17 = 289 is close to the mapping's singularity.
            float n_ = 0.142857142857; // 1.0/7.0
            vec3  ns = n_ * D.wyz - D.xzx;

            vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

            vec4 x_ = floor(j * ns.z);
            vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

            vec4 x = x_ *ns.x + ns.yyyy;
            vec4 y = y_ *ns.x + ns.yyyy;
            vec4 h = 1.0 - abs(x) - abs(y);

            vec4 b0 = vec4( x.xy, y.xy );
            vec4 b1 = vec4( x.zw, y.zw );

            vec4 s0 = floor(b0)*2.0 + 1.0;
            vec4 s1 = floor(b1)*2.0 + 1.0;
            vec4 sh = -step(h, vec4(0.0));

            vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
            vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

            vec3 g0 = vec3(a0.xy,h.x);
            vec3 g1 = vec3(a0.zw,h.y);
            vec3 g2 = vec3(a1.xy,h.z);
            vec3 g3 = vec3(a1.zw,h.w);

            // Normalise gradients
            vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
            g0 *= norm.x;
            g1 *= norm.y;
            g2 *= norm.z;
            g3 *= norm.w;

            // Mix contributions from the four corners
            vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
            m = m * m;
            return 42.0 * dot( m*m, vec4( dot(g0,x0), dot(g1,x1), 
                                          dot(g2,x2), dot(g3,x3) ) );
        }
          
        void main() {`),e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);

        float windOffset = 2.0 * 3.14 * simplex3(mvPosition.xyz / uWindScale);
        vec3 windSway = uv.y * uWindStrength * (
          0.5 * sin(uTime * uWindFrequency + windOffset) +
          0.3 * sin(2.0 * uTime * uWindFrequency + 1.3 * windOffset) +
          0.2 * sin(5.0 * uTime * uWindFrequency + 1.5 * windOffset)
        );
        mvPosition.xyz += windSway;

        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `),e.fragmentShader=`uniform bool uCustomNormals;
`+e.fragmentShader.replace("#include <normal_fragment_begin>",ce.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new n1(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),f=Math.max(l,Math.min(c,t.y)),u=Math.round((f-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,u)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),b=new lt(h,d,r),m=new lt(g,f,r),T=t.distanceTo(b),y=t.distanceTo(m);return T<y?b:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new lt().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/e;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:o1,cos:xa,PI:r1}=Math,F2=(()=>{if(!fe)return null;let i=new $n;i.colorSpace=Nn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Ui;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),R8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},s1=.004,h0=(i,t,e)=>{let[n,s]=R8[i];return[(n+s1+t*(1-2*s1))/3,(s+s1+e*(1-2*s1))/2]},P8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function I8(i,t){let e=P8[i],n=new i1,s=n.options,r=e.kids.length,a=(o,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function pi(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:l=!1}={}){let[c,h]=I8(i,t),f=c.skeleton.branches,u=f.slice();e?c.skeleton.branches=f.filter(A=>A.baseRadius>.09):c.skeleton.branches=f.filter((A,I)=>I===0||!h.cell&&A.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=u;let g=[],b=[],m=[],T=[],y=[],v=Array.isArray(n)?new Tt().setRGB(...n):new Tt(n),M=h.h*.5,x=A=>o&&A>M?M+(A-M)*o:A,_=A=>o&&A>M?.86:1,S=new Tt(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),w=(A,I)=>{let z=A.attributes.position,E=A.attributes.normal,R=A.attributes.uv,L=A.index;for(let D=0;D<L.count;D++){let F=L.getX(D),U=z.getY(F);if(g.push(z.getX(F)*s*_(U),x(U)*s-1.2,z.getZ(F)*s*_(U)),y.push(E.getX(F),E.getY(F),E.getZ(F)),I){let k=(Math.imul(F>>2,2654435761)>>>0)/4294967296,C=(.81+.36*k)*(.78+.27*Math.min(1,U/h.h))*(.9+.2*R.getY(F));b.push(v.r*C,v.g*C*(r?1:.96+.08*k),v.b*C),m.push(...h0(h.cell,R.getX(F),R.getY(F))),T.push((r?11:10)+(a?.3:0))}else b.push(S.r,S.g,S.b),m.push(0,0),T.push(Ti.bark)}};if(w(d,!1),h.cell&&w(p,!0),e){let{stem:A}=t1(g,y,b,m,T);for(let I=0;I<7;I++){let z=t+I*2.4,E=h.r*s,R=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*E,-1,.07],[1.67*E,.22,.34*E],[.62*E,1.06*E,.51*E],[.12*E,2.7*E,.33*E]];A(R.map(([L,D,F])=>[...De([0,D,0],z,L),F]),5,S)}}return u0(g,y,b,m,T)}function u0(i,t,e,n,s){let r=new Pe;for(let[a,o,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new Qt(o,l));return r.userData.photo=!0,r}function a1(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],l=[],c=[],h=[],f=Array.isArray(t)?new Tt().setRGB(...t):new Tt(t),u=(T,y,v,M,x,_,S,w=0,A=0)=>{let I=xa(v)*M/2,z=o1(v)*M/2,E=[T-I,A,y-z],R=[T+I,A,y+z],L=[T-I+w,A+x,y-z],D=[T+I+w,A+x,y+z];for(let[F,U,k]of[[E,0,0],[R,1,0],[L,0,1],[L,0,1],[R,1,0],[D,1,1]])a.push(...F),o.push(0,1,0),l.push(S.r,S.g,S.b),c.push(...h0(_,U,k)),h.push(s?12.3:12)};for(let T=0;T<6;T++){let y=(i()-.5)*7,v=(i()-.5)*7,M=(1.16+i()*1.14)*e,x=i()*r1,_=.8+i()*.4,S=f.clone().multiplyScalar(_);u(y,v,x,2.5*e+i(),M,"grass",S,(i()-.5)*.4,-.39),u(y,v,x+1.3,2.3*e+i(),M*.92,"grass",S,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=t1(a,o,l,c,h),b=new Tt("#658442"),m=new Tt("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let T=r==="frost",y=r==="bog";for(let v=0;v<5;v++){let M=v*2.4,x=De([0,-.25,0],M,i()*1.8),_=(1.8+i()*1.68)*(T?.38:1),S=De(x,M,.36,_),w=y?.095:.055,A=y?b:m;p(x,S,M+1.57,.055,.12,A),p(x,De(x,M,1.04,_*.55),M+1.57,.13,.4,A);let I=De(S,M,-.09,-_*.24);p(I,S,M+1.57,w,.01,y?new Tt("#814726"):new Tt("#edd397"))}}else if(r==="scrub"||r==="palm"){let T=r==="scrub";for(let y=0;y<9;y++){let v=y*2.4,M=[0,-.17,0],x=.54+1.2*(y/9);g(M,v,1.76-.11*y,x,T?.17:.32,new Tt(T?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let T=0;T<4;T++){let y=T*2.4,v=1.13+i()*1.15,M=x=>De([0,-.18+v*x*(2.76-2.03*x),0],y,x*v);for(let x=0;x<7;x++){let _=x/7,S=M(_),w=M(_+1/7);d(S,w,De(S,y+1.57,.035),b);for(let A of[-1,1]){let I=De(M(_+.115),y+A*1.13,.39-.046*x,-.09);d(S,M(_+.081),I,new Tt(A<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let T=0;T<9;T++){let y=T*2.4;u(1.12*xa(y),1.12*o1(y),y+1.57,2.8,1.84+i()*1.12,T%2?"oak":"ash",new Tt("#b7cb97"),.4*xa(y),-.32)}if(n)for(let T=0;T<2;T++){let y=(i()-.5)*4,v=(i()-.5)*4,M=1.42+i()*.76,x=.16+i()*.107,_=new Tt(n),S=new Tt("#e2ae32"),w=[y,M,v];p([y-.21,-.14,v],w,T,.044,0,b),p([y-.13,M*.48,v],De(w,T,.54,-.4),T+1.57,.15,.18,b);for(let A=0;A<6;A++){let I=A*r1/3+T,z=De(w,I,x*.24,.05);d(w,z,De(w,I+r1/3,x*.24,.05),S);let E=(U,k)=>De(De(w,I,x*U,x*U*(.4+.52*xa(I+T))),I+1.57,x*k),R=E(.72,-.31),L=E(.72,.31),D=E(1,.15),F=E(1,-.15);d(z,R,L,_.clone().multiplyScalar(.8)),d(R,F,D,_),d(R,D,L,_)}}return u0(a,o,l,c,h)}function O2(i,t,e){let n=[],s=[],r=[],a=[],o=[],l=new Tt(e),c=t?210:70,h=new ye,f=new dn;for(let u=0;u<c;u++){let d=(u+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),b=u*2.39996,m=.62+.38*(u*7%10)/10,T=[xa(b)*g*21*m,p*19*m,o1(b)*g*21*m],y=(t?9.5:16)*(.8+.4*(u*13%7)/7),v=new lt(xa(b)*(g+.35),p*.8+.35,o1(b)*(g+.35)).normalize();h.setFromUnitVectors(new lt(0,1,0),v);let M=.7+.5*(u*11%9)/9;for(let x=0;x<2;x++){f.set(0,b+x*r1/2,0);let _=new lt(1,0,0).applyEuler(f).applyQuaternion(h).multiplyScalar(y/2),S=v.clone().multiplyScalar(y),w=(A,I)=>[T[0]+_.x*A+S.x*I,T[1]+_.y*A+S.y*I,T[2]+_.z*A+S.z*I];for(let[A,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...w(A,I)),s.push(v.x,v.y,v.z),r.push(l.r*M,l.g*M,l.b*M),a.push(...h0(i,A*.5+.5,I)),o.push(10)}}return u0(n,s,r,a,o)}var{sin:fn,cos:mi,PI:L8,hypot:D8}=Math,U8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function B2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*L8/n;switch(i){case"rise":return[s*19+fn(r)*6,25+14*fn(r),7*mi(r)];case"pair":return[26*fn(r),21+5*mi(r),12*mi(r)];case"glide":return[22*fn(r*.56),23+4*fn(r),9*mi(r*.56)];case"chase":return[36*fn(t*.7-e*.53),23+8*fn(t*1.4-e*1.06),13*mi(t*.7-e*.53)];case"ring":return[25*mi(r),30+17*fn(r),5*fn(2*r)];case"spiral":return[24*mi(r),29+6*s+5*fn(r),11*fn(r)];case"sweep":return[32*fn(t*.53)+s*11,14+15*mi(t*.53)**2+3*s,s*8+8*mi(t*.53)];case"sway":return[14*fn(r),20+7*mi(2*r),8*mi(r)];case"coil":return[21*mi(r),25+13*fn(2*r),12*fn(r)];case"march":return[s*15+14*fn(t*.4),18+2*fn(r*2),s*4+6*mi(t*.4)]}}function k8(i,t){let e=new jt,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],f=s("lion","wolf","stag"),u=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...M)=>n.part("round",v,...M),g=(v,...M)=>n.bar(v,...M),b=v=>{let M=v.finish();M.castShadow=!1,e.add(M)},m=f?1.6:u?.85:0,T=f?3:u?2.8:1.8;if(p(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(f||u)&&g(h,[1,0,0],[T,m,0],.68),p(h,T,m,0,u?.92:1.27,u?.93:1.23,u?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),f&&p(r,T+1,m-.34,0,.77,.51,.66),u&&g(a,[T+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let M=[v*.67,-.68,0],x=[v*.75-1,-3-fn(v),fn(v)],_=[v*.86,-6-1.6*mi(v),fn(v)];g(r,M,x,.1),g(a,x,_,.09),p(a,..._,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let M=(11-v)*.09;p(v%3?h:a,-2-v*.84,fn(v*.68),0,.86,M,M)}for(let v of[-1,1]){let M=v*(u?.74:1.09);if(p(o,T+.51,m+.23,M,.28,.31,.21),p(r,T+.62,m+.32,M*1.11,.085,.09,.09),f){n.part("cone",h,T,m+1,v*.8,.46,1.75,.5);for(let x of[-1,1])g(y(),[x*1.45,-.53,v*.65],[x*2.92,-1.94,v*.68],.32);t==="stag"&&Hl(n,v,T,m+.73,2.61,a,r)}t==="frog"&&p(h,-1.42,.08,1.71*v,1.2,.95,1.05),d&&g(a,[T,.75,v*.54],[T+1.73,2.33,v*1.55],.09),(s("carp","whale")||u)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function y(){return t==="wolf"?o:h}b(n);for(let v of[-1,1]){let M=new i,x=s("ray","bat","moth")?8:d||u?6.7:4;for(let _=0;_<4;_++){let S=1.85-_*1.18,w=x*(1-_*.12),A=t==="bat"?o:d?r:h,I=[S,.33,.47*v],z=[S-1.65,.2,.43*v],E=[S-(t==="dragonfly"?_:1.7),.53,w*v],R=[S-2.9,.12,(w-1.46)*v];M.tri(I,z,E,A),M.tri(z,R,E,_%2?a:r),M.bar(_%2?r:a,I,E,.075)}b(M)}return e}function V2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),f=h?.site;if(!f||D8(l-o.x-f.x,c-o.y-f.z)>385){n&&r();return}let u=U8[h.formation];if(n!==h){r(),n=h;let d=k8(t,h.animal);for(let p=0;p<u;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(u===1?1.85:u===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,b,m]=B2(h.formation,a,d,u),[T,,y]=B2(h.formation,a+.08,d,u),v=f.x+g,M=f.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,M)+b,o.y+M),p.rotation.set(.15*fn(a+d),Math.atan2(m-y,T-g),.09*mi(a+d),"YXZ");let x=.23+.44*fn(a*(h.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=x,p.children[2].rotation.x=-x}}}var N8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},en="#201d32",hn="#fff1cb",Pr="#ffb436",{sin:Ae,cos:Ln,hypot:dc,PI:vs}=Math;function Xn(i,t,e,n,s,r){let a;for(let[o,l,c,h,f,u]of e){let d=[];for(let p=0;p<n;p++){let g=2*vs*p/n,b=h*Ln(g),m=f*Ae(g);d.push(t==="x"?[o,l+m,c+b]:t==="y"?[o+b,l,c+m]:[o+b,l+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,b=r&&Ae((p+.5)*2*vs/n)<-.66?r:u||s;i.tri(a[p],d[p],d[g],b),i.tri(a[p],d[g],a[g],b)}a=d}}function d0(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var z8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function F8(i,t,e){let n=new jt,s=new i,r=[new i,new i],a=n.name=d0(t),[o,l,c]=z8[a],h=a==="Frost owl",f=a==="Petal fox",u=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",b=e==="ultra",m=e==="lite",T=(S,w,A,I,z,E,R)=>s.part("ball",S,w,A,I,z,E,R),y=(S,w,A,I)=>{for(let z=1;z<w.length;z++){let[E,R]=w[z-1],[L,D]=w[z];S.tri(E,R,L,A),S.tri(R,L,D,I)}},v=h||g?.78:1,M=d?.46:g?.73:1;Xn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*M],[-.45*v,.09,0,.66,.63*M],[.36,.09,0,.69,.71*M],[.97,.07,0,.49,.54*M],[1.28,.03,0,.06,.08]],m?6:10,o,c);let x=h?.69:1,_=d?.09:h?.62:.4;if((h||f||u)&&(T(o,x,_,0,.76,.71,.74),T(h?Pr:c,x+.61,_-.18,0,.36,.22,.32),h||T(en,x+.93,_-.11,0,.09,.08,.13)),g){T(Pr,.03,1.25,0,.57,.57,.57),T(c,.04,1.25,0,.49,.46,.59);for(let S=0;S<10;S++){let w=(I,z)=>[.03+z*Ln(I),1.25+z*Ae(I),0],A=S*.2*vs;s.tri(w(A-.17,.49),w(A+.17,.49),w(A,.84),Pr)}}(d||u)&&y(s,Array.from({length:7},(S,w)=>{let A=-1-w*.61,I=.48*Ae(w*.84),z=.21-.028*w;return[[A,I-z,0],[A,I+z,0]]}),o,l);for(let S of[-1,1]){let w=r[+(S>0)],A=S*(h||f||u?.48:.43),I=x+(h?.42:f||u?.38:-.12),z=h?.27:g?.13:.2;if(T(c,I,_,A,z*1.4,z*1.42,z),T(en,I+.06,_,A+S*.081,z,z*1.16,z*.81),T("#ffffff",I+.12,_+.073,A+S*(z*.66+.083),.062,.068,.059),f||h||u){let F=[x-(u?.93:.38),_+(f?1.24:.86),S*.76],U=[x+.32,_+.39,S*.18],k=[x+.24,_+.22,S*.69];s.tri(U,k,F,o),s.tri(k,F,[x-.61,_+.19,S*.16],l),s.tri([x+.32,_+.42,S*.29],[x+.27,_+.33,S*.59],[F[0]+.19,F[1]-.33,S*.63],c)}if(p||f){let F=Array.from({length:7},(U,k)=>{let C=Ae(k*.61)*.74+k*.09,O=-.93-k*.38,N=S*(.16+k*.23),W=.07+Ae(k*vs/6)*(f?.47:.68);return[[O,C+W,N],[O,C-W,N]]});y(s,F.slice(0,5),o,l),y(s,F.slice(4),c,l)}if(p||u||d)for(let F=0;F<(m?2:5);F++)T(F%2?Pr:c,.45-F*.29,.24,S*(.66-F*.04),.083,.113,.091);if(f)for(let F of[-.67,.51])T(o,F,-.41,S*.29,.22,.31,.21),T(hn,F+.19,-.57,S*.29,.27,.16,.2);if(g)for(let F=0;F<3;F++){let U=.54-F*.46;s.tri([U,.1,S*.31],[U-.16,-.28,S*1.01],[U-.33,-.68,S*.68],Pr)}let E=d?3.65:p?1.89:f?1.92:2.78,R=g?.6:h?.88:p?.59:.78,L=m?5:b?13:8,D=(F,U)=>{let k=R*(.55+.68*Ae(F*vs))*(1-F*F);return[(u?.84*Ae(F*vs)-F:d?.55*Ae(F*vs)-F*.49:f?-.74*F:-.41*F*F)+U*k,.13+.48*Ae(F*vs)+.12*U+F*F*(d?.72:.16),S*(.29+E*F)]};for(let F=0;F<L;F++){let U=F/L,k=(F+1)/L,C=D(U,1),O=D(k,1),N=D(U,-1),W=D(k,-1),P=u?o:d||f||g?l:c;w.tri(C,O,N,P),w.tri(O,N,W,l);let G=D((k+U)/2,-1);G[0]-=(h?.78:d?.19:.58)*(.58+Ae(vs*U)),G[2]+=S*(h?.57:.21),w.tri(N,W,G,u?o:F%2?c:l),m||w.tri(C,O,D(k,.78),c),(b||F===3)&&w.tri(D(U,.32),D(k,.09),D(U,-.41),Pr)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:f?1.07:.96,beat:g?11:f?6:d?1.9:u?2.7:4},n}function H2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),l=new jt,c=new i,h=[new i,new i],f=(m,...T)=>c.part("ball",m,...T),u=(m,...T)=>c.part(n==="lite"?"ball":"round",m,...T),d=(...m)=>c.bar(...m);if(l.name=s,e){let m=o("ibis","crane","heron"),T=o("hornbill","macaw","puffin"),y=m?1.8:.69,v=o("glowmoth"),M=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?hn:en;Xn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[y,.31,0,.17,.17]],10,a,hn),u(a,y,.31,0,.39,.36,.35),v||f(T?Pr:m?"#e34928":en,y+.44,.26,0,m||T?.57:.27,T?.29:.11,.15),f(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let x of[-1,1]){v&&d(en,[y,.48,0],[1.17,.97,.42*x],.027),f(hn,y+.12,.39,.28*x,.21,.17,.09),f(en,y+.14,.39,.34*x,.106,.124,.083),f("#ffffff",y+.18,.43,.41*x,.039,.039,.03),m&&d(en,[-.44,0,.12*x],[-2.1,-.13,.13*x],.045);let _=h[+(x>0)],S=[.46,0,0],w=[-.75,0,0],A=[.25,.25,1.45*x],I=[-.94,.18,1.52*x],z=[-.5,.04,2.65*x];if(v){for(let E of[-1,1])_.part("round",M,E*.67,.05,x*1.16,.89,.13,E>0?1.39:1.07),_.part("ball","#155c80",E*.77,.07,x*1.58,.57,.16,.62),_.part("ball",hn,E*.75,.08,x*1.55,.34,.18,.38);continue}_.tri(S,w,A,a),_.tri(w,I,A,o("macaw")?Pr:a),_.tri(A,I,z,M);for(let E=0;E<6;E++){let R=[-.16-E*.13,.21,x*1.38],L=[-.48-E*.24,.02,x*(2.84-E*.23)],D=[L[0]+.08,.12,L[2]-x*.32];_.tri(R,[R[0]+.29,.24,x*1.53],D,M),_.tri(R,D,L,E%2?M:a),_.tri(R,L,[D[0]-.31,.09,D[2]],M)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),T=o("shellback","pangolin","monitor","tortoise","gecko"),y=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),M=T?.42:v?1.93:1.29,x=M+(v?1.33:T?.14:.56),_=v?1.38:1.14,S=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(S);let w=o("panda","fox","raccoon","horse","yak")?en:a,A=o("deer","gazelle","elk","fox","cat","coyote"),I=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),z=T?.76:1,E=T?.45:m||y?1.03:A?.66:.83,R=A||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),L=A?.635:.79;Xn(c,"x",[[-1.48,M,0,.01,.02],[-1.32,M+.02,0,L*.64,E*.68],[-.99,M+.05,0,L*.94,E],[-.61,M+.05,0,L*.98,E*.9],[-.28,M+.06,0,L*.91,E*.82],[.26,M-.02,0,L,E*.98],[.73,M,0,L,E*1.05],[1.13,M,0,L*.76,E*.78],[1.37,M,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,R?hn:null),T||Xn(c,"y",[[.69,M-E*.38,0,.58,L*.79],[.77,M+.22,0,.66,L*.91],[_-.39,M+(x-M)*.49,0,v?.51:.52,.43],[_-.22,x-.12,0,.4,.4],[_,x+.21,0,.29,.3]],10,a);let D=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),F=I?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Xn(c,"x",[[_-.63,x,0,.025,.025],[_-.48,x+.03,0,.44,.47*z],[_-.22,x+.04,0,.62,.63*z],[_+.13,x+.02,0,.67,.68*z],[_+.37,x-.01,0,.61,.58*z],[_+.54,x-.11,0,.5,.43*z],[_+.72,x-F+.015,0,.35,.27],[_+.92,x-F,0,.26,.19,R?hn:a],[_+1,x-F,0,.02,.02,R?hn:a]],n==="lite"?8:n==="ultra"?16:12,a,R?hn:null),m||u(en,_+.94,x-F+.085,0,.095,.103,.19);for(let U of[-1,1]){for(let O of[-1,1]){let N=h[+(U*O>0)],W=O*(T?1.02:.82),P=U*(T?.66:.39),G=T?.15:m?.32:v?.13:.2,V=m||T?.22:1,Y=(K,B,q,Z)=>[W+K*V,M*B,P,q*G,q*G*.87,Z],$=I&&!T?hn:w;Xn(N,"y",[Y(0,1.19,1.06),Y(O<0?-.06:0,.98,v?2.6:1.65),Y(O<0?.08:-.08,.74,v?2.08:1.48),Y(O<0?.12:-.06,.62,1.5),Y(O<0?-.18:.03,.44,1.02),Y(O<0?-.16:.02,.37,1.14,w),Y(-.06,.21,.77,$),Y(-.06,.14,.9,$),[W+.04,.16,P,m?.34:.19,m?.34:.15,en],[W+.06,.02,P,m?.35:.22,m?.34:.17,en],[W+.06,.015,P,.01,.01,en]],7,a)}o("raccoon","panda","badger")&&f(en,_+.27,x+.09,U*.49,.31,.26,.18);let k=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",C=D?1.31:I?.82:1;if(u(en,_+.43,x+.11,U*.52,.181*C,.223*C,.148),c.tri([_+.57,x+.23,U*.56],[_+.39,x+.31,U*.601],[_+.13,x+.39,U*.665],en),c.tri([_+.31,x+.16,U*.651],[_+.41,x+.32,U*.598],[_+.13,x+.39,U*.665],en),u(k,_+.49,x+.08,U*.599,.143*C,.168*C,.094),f(en,_+.51,x+.12,U*.633,.095*C,.12*C,.083),f("#ffffff",_+.568,x+.183,U*.698,.062,.062,.046),f("#fff4bd",_+.45,x-.003,U*.688,.037,.035,.024),D&&(f("#ed9e83",_+.21,x-.132,U*.639,.13,.068,.049),c.tri([_+.64,x-.25,U*.46],[_+.85,x-.25,U*.33],[_+.6,x-.186,U*.48],en)),I&&!T){let O=[_-.37,x-.01,U*.54];for(let N=0;N<(n==="ultra"?7:4);N++){let W=O[0]-.15*N,P=x-N*(x-M)*.19;c.tri([W,P+.21,U*.22],[W+.12,P-.26,U*.27],[W-.46,P-.36,U*.22],o("horse","donkey")?en:a)}}if(!T&&!m&&(f(hn,_+.39,x-.112,U*.504,.224,.115,.122),c.tri([_+.65,x-.095,U*.525],[_+.12,x-.01,U*.627],[_+.26,x-.21,U*.638],hn)),m)f(a,.78,x,U*.62,.52,.75,.34),d(hn,[1.48,x-.28,U*.41],[2.38,x-.64,U*.52],.12),d(hn,[2.38,x-.64,U*.52],[2.67,x-.36,U*.56],.08);else if(!T)if(o("panda","redpanda","bear"))u(w,_-.17,x+.55,U*.48,.243,.294,.255),f("#945453",_-.01,x+.59,U*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let O=[_-.49,x+.84,U*1.05],N=[_-.19,x+.36,U*.29],W=[_-.15,x+.38,U*.88],P=[_-.26,x+.77,U*.63],G=[_-.54,x+.54,U*.66];c.tri(N,W,P,a),c.tri(W,P,O,a),c.tri(G,O,W,a),c.tri(G,P,O,a),c.tri([_-.14,x+.44,U*.53],[_-.15,x+.45,U*.79],[_-.38,x+.762,U*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let O=o("hare")?1.25:o("donkey")?.86:.62,N=[_-.19,x+.38+O*.89,U*.56],W=[_+.1,x+.46,U*.18],P=[_+.05,x+.37,U*.61],G=[_-.38,x+.36,U*.37];c.tri(W,P,N,a),c.tri(P,G,N,w),c.tri(G,W,N,a),c.tri([_+.11,x+.52,U*.27],[_+.09,x+.47,U*.54],[_-.098,x+.38+O*.69,U*.515],"#ee927e")}else f(w,_-.23,x+.48,U*.42,.24,.25,.23);if(o("deer","elk")?Hl(c,U,_,x+.4,o("elk")?1.3:1,"#92613b",hn):o("longhorn","yak","muskox","bison")?Gl(c,U,_,x+.28,!1,hn,en):o("goat","ibex","gazelle")&&d(hn,[_,x+.26,U*.36],[_-.38,x+1.38,U*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let O=0;O<9;O++){let N=O%2?.43:.19;f(hn,O*.205-1.02,M+E*N,U*L*(.966-.43*N*N),.115,.079,.05)}}if(m&&(d(a,[1.7,x,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Xn(c,"x",[[-1.08,M+.34,0,.19,.22],[-1.49,M+.16,0,.24,.18],[-1.66,M-.21,0,.01,.01]],8,a,hn),o("sunhare","snowhare")){for(let U of[-1,1])f(a,_-.13,x+.97,U*.38,.25,.86,.24),f("#fba083",_+.02,x+1,U*.38,.14,.69,.15);f(hn,-1.39,M+.27,0,.49,.51,.49)}if(o("pangolin")){for(let U=-3;U<=3;U++)for(let k of[-1,0,1])c.part("cone",U%2?"#945939":"#d89349",U*.38,M+.77-k*k*.28,k*.51,.42,.82,.46);d(a,[-1,M,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let U of[-1,1])f("#30cfbe",.22,.39,U*.87,.93,.19,.89),f("#fff68c",.28,.53,U*1.09,.34,.1,.35),d(en,[.83,.53,0],[1.44,1.13,.45*U],.05);if(o("redpanda")){for(let U of[-1,1])f(hn,_+.21,x+.28,U*.54,.27,.18,.16);for(let U=0;U<7;U++)f(U%2?hn:a,-1.34-U*.27,M+.13*U,0,.39,.37,.37)}if(o("shellback")){f("#008377",-.15,M+.39,0,1.29,.91,.89);for(let U=-1;U<=1;U++)c.part("cone","#ffb47d",U*.5,M+1.29,0,.23,.81,.27)}if(y)for(let U=-1;U<=1;U++)f(a,U*.69,M+.43,0,.74,.76,.91);if(o("panda")){for(let U of[-1,1])for(let k of[-1,1])f(en,.78*k,M*.73,U*.47,.39,.51,.36);Xn(c,"x",[[.34,M,0,.823,.86],[.63,M,0,.84,.93],[.94,M,0,.8,.85]],10,en)}if(o("camel","bison","yak","muskox")&&f(a,o("camel")?-.2:.58,M+.59,0,.82,.83,.74),o("lion")){u("#84391f",.72,x,0,.51,.99,.99);for(let U=0;U<12;U++){let k=U*vs/6;c.tri([1,x+.61*Ln(k-.42),.61*Ae(k-.42)],[1,x+.61*Ln(k+.42),.61*Ae(k+.42)],[.48,x+1.28*Ln(k),1.28*Ae(k)],U%2?"#c25a24":"#89341e")}}if(o("tortoise")){u("#754123",-.17,M+.18,0,1.28,.73,.99);for(let U of[-1,1])for(let k=-1;k<=1;k++)f("#cc943d",k*.61-.19,M+.67-.15*k*k,U*.46,.36,.18,.32)}if(o("horse","donkey")&&d(en,[.24,M+.55,0],[1,x+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let U=T?.22:o("horse","donkey")?.54:M+1.02,k=[];for(let C=0;C<8;C++){let O=o("raccoon")&&C%2?en:o("fox")&&C>3?hn:o("horse","donkey")?w:a,N=o("fox","raccoon")?.21+.21*Ae(C*.6):.19,W=C===7?.012:C===6?.12:N;k.push([-1.18-C*.23,M+(U-M)*C/7-.31*Ae(C*.5),.17*Ae(C*.7),W,W,O])}Xn(c,"x",k,8,a)}}l.add(c.finish(),h[0].finish(),h[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let T=m*.41;g.tri([T-.13,.12,0],[T+.13,.12,0],[T-.35,.48+.17*Ln(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",T-.35,.5+.17*Ln(m*3),0,.09,.09,.09)}let b=g.finish();return b.material=b.material.clone(),b.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(b),l.userData.base=l.scale.x,l}function G2(i,t,e,n){let s,r=[],a,o=[],l,c,h;function f(g){for(let b of r){t.remove(b),b.children[3]&&(b.children[0].material.dispose(),b.children[3].material.dispose());for(let m of b.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?N8[g.fauna||g.culture].split(" ").map((b,m)=>H2(i,b,m===2,h)):[],g){let b=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let T=H2(i,b,b.startsWith("glowmoth"),h);T.userData.base*=m,r.push(T)}}g&&r.push(F8(i,g,h));for(let b of r)b.visible=!1,t.add(b)}function u(g,b,m){l=b,c=m;let T=Math.round(b/384)*384,y=Math.round(m/384)*384,v=155,M=!1;for(let w of g.districts){let A=dc(b-w.x,m-w.z);A<v&&(T=w.x,y=w.z,v=A,M=w.kind==="town")}if(!M&&v===155&&(dc(T-b,y-m)>155||g.sites.some(w=>dc(T-w.x,y-w.z)<305))){a="empty",o=[];return}let x=T+","+y;if(x===a)return;a=x,o=[];let _=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[A,I]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let z=T+A*w,E=y+I;if(coastDistance(g,z,E)<10||_.some(([L,D,F])=>(L-z)**2+(D-E)**2<(F+5.5)**2))continue;let R=e(g,z,E);if(!(Math.abs(R-e(g,z+3,E+3))>1.7||Math.abs(R-e(g,z-3,E-3))>1.7)){o[+(w>0)]=[z,E];break}}o[2]=[T,y,M];let S=g.name.endsWith(" Ring");o[5]=S?[4,g.name==="Heron Ring"?-112:112]:[T,y+(M?31:0)];for(let[w,A]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=T+w,z=y+A;if(!(coastDistance(g,I,z)<17||_.some(([E,R,L])=>dc(E-I,R-z)<L+10))&&!(Math.abs(e(g,I+5,z)-e(g,I-5,z))>3)){o[3]=[I,z],o[4]=[I+4,z+2];break}}}let d=0,p;return(g,b,m,T,y=ic,v="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*y.speed,p=g;let M=d,x=b?.culture?b:null;if((x!==s||v!==h)&&(h=v,f(x)),!x)return;let _=m-x.x,S=T-x.y;(!a||dc(l-_,c-S)>12)&&u(x,_,S);for(let w=0;w<r.length;w++){let A=r[w],I=o[w];if(A.visible=!!I,!I)continue;let[z,E]=I,[R,L,D,F]=A.children;if(w===5){let P=M*.55,G=z+2.6*Ln(P),V=E+8*Ae(P),Y=Ae(A.userData.beat*M),$=e(x,G,V)+7.65+1.09*Ae(2*P)+.16*Y;A.position.set(x.x+G,$,x.y+V),A.rotation.set(.19*Ln(P),Math.atan2(-8*Ln(P),-2.6*Ae(P)),-.095*Ae(2*P),"YXZ");let K=Y*(.31+.24*Ln(1.6*M))-.18;L.rotation.x=K,D.rotation.x=-K,A.scale.setScalar(A.userData.base*(1+.1*y.play));continue}let{dark:U,magic:k,play:C,power:O}=y,N=.5+.5*Ae(2*M+w),W=R.material;if(W.color.setRGB(1,1,1).lerp(y.stone,O*.61),W.emissive&&W.emissive.copy(y.glow).multiplyScalar((.018+.058*N)*O),F.visible=O>.07,F.scale.setScalar(O*(.86+.17*N)),F.material.emissive&&F.material.emissive.copy(y.glow).multiplyScalar(.46+.54*N),A.scale.set(1+C*.21,1+U*.41+C*.12*Ae(M*6),1+C*.21).multiplyScalar(A.userData.base),w===2||A.name==="glowmoth"){let P=M*.38+x.id+w,G=w>2?4:I[2]?6:22,V=z+G*Ae(P),Y=E+(w>2?4:22)*Ln(P);A.position.set(x.x+V,e(x,V,Y)+(w>2?4:I[2]?10:32)+2*Ae(2*P),x.y+Y),A.rotation.set(.16,Math.atan2(22*Ae(P),G*Ln(P)),.04*Ln(P),"YXZ"),L.rotation.x=Ae(7*M)*(.44+.29*Ln(P*3)),D.rotation.x=-L.rotation.x}else{let P=M*(w?.53:.42)+(w>2?w*.3:w*vs)+x.id*.5,G=z+1.84*Ae(P),V=E+2.53*Ln(P),Y=Ae(M*(w?6:5)+w);A.position.set(x.x+G,e(x,G,V),x.y+V),A.rotation.y=Math.atan2(2.53*Ae(P),1.84*Ln(P)),A.position.y+=k*(.46+.42*Ae(M*3+w))+C*Math.abs(Y)*.74,R.position.y=.056*Y*Y,R.rotation.z=.047*Ae(2*P),L.position.x=.18*Y,D.position.x=-L.position.x,L.position.y=.13*Math.max(0,Ln(M*(w?6:5)+w)),D.position.y=.13*Math.max(0,-Ln(M*(w?6:5)+w))}}}}var{sin:_e,cos:Ps,PI:X2,hypot:va,atan2:p0}=Math,rn="#ffbd35",ni="#fff5cb",gi="#132039",co="#83ffed",W2="#a52e46",m0={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function c1(i){return Object.keys(m0).find(t=>m0[t].includes(i.id))}var O8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function B8(i,t){let e=[];for(let[n,s]of Object.entries(O8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],f=va(c,h),u=n==="mermaid"?195:390,d=a.x+c*(1+u/f),p=a.y+h*(1+u/f);if(!(t(d,p).offshore<u*.81||e.some(g=>va(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function ys(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function V8(i,t,e){let n=new jt,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let u=0;u<5;u++)r(o,1.12+u*.33,5.28-u*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",rn,0,6.63,0,1.28,.22,1.2);for(let u of[-1,1])r(gi,u*.44,5.97,1.21,.16,.232,.093),r(ni,u*.42,6.07,1.28,.061,.061,.05),s.part("cone",rn,u*.73,7.2,.57,.21,1.13,.23),s.bar(c,[u*.78,4.7,0],[u*1.43,3.42,.21],.31),s.bar(l,[u*1.43,3.42,.21],[u*1.56,2,.74],.24),r(co,u*.99,5.54,.9,.13,.3,.13);for(let u=-2;u<=2;u++)r(rn,u*.35,4.21+.11*Math.abs(u),.84,.14,.14,.14);s.part("ball",co,0,7.34,.84,.35,.79,.26);for(let u=0;u<7;u++)r(u%2?c:"#36bfc7",-.32*u,2.26-.22*u,.64+u*.68,1.21-u*.12,.81-u*.06,1.04);let h=new i;for(let u of[-1,1])h.tri([-.46,0,0],[u*2.21,1,2.25],[.53,0,.33],co);let f=ys(n,h);f.position.set(-1.94,1,4.6),a.push(u=>f.rotation.x=_e(u*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(rn,o*4,7.7,8.64,2.35,2.57,1.33),r(gi,o*4,7.7,9.81,.83,1.93,.61),r(ni,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",W2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*X2/4,h=[0,-4,0];for(let u=1;u<=10;u++){let d=[0,-4+u*2.6,10*_e(u*.33)];l.bar(u%2?W2:"#882957",h,d,3.4-.3*u),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*u,1.45-.103*u,1.3-.08*u,.55),h=d}let f=ys(n,l);f.position.set(_e(c)*12,-2,Ps(c)*12),a.push(u=>f.rotation.set(.23*_e(.71*u+o),c,.32*Ps(.88*u+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",co,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",rn,0,c+.9,0,c*.4,4,c*.35);let h=ys(n,l);a.push(f=>h.position.set(4*_e(f+o*.5),13*Math.exp(-o*.3)+4.5*_e(f*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(ni,[o*3,3,-1],[o*6,11,-7],1.12),r(rn,o*4.1,2.24,4.48,1.7,1.4,1.2),r(gi,o*4.2,2.2,5.47,.56,1,.53),r(ni,o*4.23,2.56,5.96,.26,.32,.19),s.bar(rn,[o*3,-1,9],[o*12,-3,14],.39),s.bar(rn,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?co:"#0897a5");for(let l=0;l<4;l++)s.part("cone",ni,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(rn,6*o,4,34,1.55,1.68,1.25),r(gi,6.5*o,4,34.4,1.03,1.39,1.12),r(ni,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=_e(o*3)*11,c=Ps(o*1.4)*11,h=22+_e(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let f=0;f<8;f++)s.tri([l+2,h,c],[l+2+7*Ps(f*.79),h-1,c+7*_e(f*.79)],[l+2+3*Ps(f*.79+.5),h+2,c+3*_e(f*.79+.5)],f%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let u of[-1,1]){if(s.tri([u*2,0,3],[u*(o?9:6),-.95,-4],[u*2,-1,-3],l),r(o?co:rn,2.27*u,.23,6.39,.49,.55,.55),r(gi,2.4*u,.26,6.47,.41,.45,.46),r(ni,2.66*u,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*_e(d*1.35),b=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",u*b,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[u*6,0,-3]:[0,u*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(gi,[u*3.09,.77,d*.6+1],[u*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",u*.025*d*d,1.3*d-.087*d*d,_e(d)*.49,.19+d*.026,.53,.22+d*.04)}let f=ys(n,c);if(f.position.z=-12,a.push(u=>{o?f.rotation.x=.5*_e(u):f.rotation.y=.74*_e(u*2.53)}),o){let u=ys(n,h);u.position.set(0,2.55,3),a.push(d=>u.scale.setScalar(Math.max(.001,1.74*_e(d*.79)-.72))),n.scale.setScalar(2.17)}}return ys(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function H8(i,t){let e=new jt,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?rn:ni,c=(p,...g)=>n.part("round",p,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Xn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Xn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Xn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?ni:o),r&&(n.part("ball",rn,0,2.57,4.61,.89,.7,1.17),n.part("cone",rn,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let b=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,b,b,g%4===1?ni:g%4===2?"#e68532":rn])}Xn(n,"y",p,8,rn);for(let g of[-1,1])for(let b=0;b<6;b++){let m=3.88-b*.44,T=2.5-b*.364,y=g*(.66-.035*b);Xn(n,"z",[[0,m-.23,T+.43,.45,.38],[y,m,T,.54,.51],[y*1.36,m-.15,T-.55,.51,.45],[y*1.25,m-.57,T-1.05,.42,.34],[y*.91,m-1.06,T-1.33,.26,.26],[y*.89,m-1.4,T-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][b%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,b=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?rn:ni;for(let T of[-1,1]){let y=[0,g,b],v=[T*.9,g-.42,b-.12],M=[T*(s?.15:.83),g+(s?.95:-.78),b-(s?1.37:1.83)];n.tri(y,v,M,m),n.tri(v,M,[T*.57,g-1,b+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let f=[];for(let p of[-1,1]){if(c(gi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":rn,p*1.03,3.04,3.93,.194,.272,.211),c(gi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],gi),!r){c(gi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?rn:co,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){Gl(n,p,0,0,!0,ni,rn);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?rn:"#e55736")}Xn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?ni:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?gi:"#ef9a90");for(let g=0;g<2;g++){let b=new i,m=s?gi:rn;Xn(b,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let T=ys(e,b);T.position.set(p*.84,-.4,g?1.94:-1.96),f.push(y=>T.rotation.x=a?p*(g?1:-1)*.36*_e(y*3):.91+.12*_e(y*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let T=_=>[p*(4+7*_e(_*.26)),1.52*_e(_*.48),3-_*.95],y=_=>[0,0,1.6-.42*_],v=T(m),M=T(m+1);g.tri(y(m),v,y(m+1),o),g.tri(y(m+1),v,M,s?"#da5242":"#90432c"),g.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],M,r?ni:rn);let x=[p*3.96,.49,1.17];if(r){let _=[v[0]+p*.91,v[1]-.02,v[2]-.74];g.tri(x,v,_,"#e59a46"),g.tri(x,_,M,m%2?ni:"#ffd99a")}else g.tri(y(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],y(m+1),"#ee6d35");m%2===0&&g.bar(s?gi:rn,y(m),v,.094)}let b=ys(e,g);b.position.y=.84,f.push(m=>b.rotation.z=p*(.22+.6*_e(m*(s?1.8:2.7))))}}let u=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Xn(u,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);u.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&u.part("cone",rn,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=ys(e,u);return d.position.z=-2.46,ys(e,n),e.userData.tick=p=>{d.rotation.y=.36*_e(p*1.86);for(let g of f)g(p)},e}function G8(i,t){let e=[];for(let s=0;s<14;s++){let r=new jt;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?gi:ni),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],gi),ys(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,f=_e(c*517+n)*X2,u=Ps(f),d=_e(f),p=7+Math.floor(8*(.5+.499*_e(c*183+n)));for(let[g,b]of e.entries()){if(b.visible=g<p&&h<.39,!b.visible)continue;let m=(h-.19)*1570-6*g,T=(g%2?1:-1)*(3+g*3)+_e(c+n)*60;b.position.set(r+u*m-d*T,a+36+_e(g*4.2)*6+1.37*_e(s+g),o+d*m+u*T),b.rotation.y=p0(u,d),b.children[0].rotation.z=.66*_e(s*10+g),b.children[1].rotation.z=-b.children[0].rotation.z}}}function q2(i,t,e,n,s){let r=B8(n,s),a=G8(i,t),o=new Map;function l(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in m0?H8(t,d):V8(t,d,p);i.add(m),o.set(g,m)}let b=o.get(g);return b.visible=!0,b}let c,h;function f(d,p){let g=Math.floor(d/1500),b=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(b,19349663);if(m!==c){c=m,h=null;let T=Math.abs(Math.sin(m*1e-4)*12345)%1,y=g*1500+750,v=b*1500+750;T<.36&&s(y,v).offshore>480&&!r.some(M=>va(y-M.x,v-M.z)<1100)&&(h={kind:T<.16?"shark":T<.26?"whale":T<.3?"kraken":T<.34?"serpent":"isleback",x:y,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(T=>va(T.x-d,T.z-p)<580)||h}function u(d,p,g,b,m){a(d,g,b,m);for(let S of o.values())S.visible=!1;if(p?.culture){let S=c1(p);if(!S)return;let w=p.sites.find(k=>k.kind==="town"&&va(k.x+p.x-g,k.z+p.y-m)<252);if(!w)return;let A=l(S),I=S==="unicorn",z=S==="dragon",E=d*(I?.39:z?.18:.26)+(I?-.71:p.id*.07),R=I?3.2:z?64:52,L=I?9:38,D=w.x+R*_e(E),F=w.z+(I?20:-22)+L*Ps(E),U=I?1.04:z?2.37:1.74;A.scale.setScalar(U),A.position.set(p.x+D,e(p,D,F)+(I?3.87:z?58+6*_e(E*2):49+4*_e(E*2)),p.y+F),A.rotation.set(0,p0(R*Ps(E),-L*_e(E)),I?0:-.2,"YXZ"),A.userData.tick(d);return}if(p)return;let T=f(g,m);if(!T)return;let y=va(T.x-g,T.z-m);if(y>560)return;let{kind:v,size:M}=T,x=l(v,T.id),_=d*(v==="shark"?.34:.13);if(v==="mermaid")x.position.set(T.x,.19*_e(d*1.72),T.z),x.rotation.y=.25*_e(d*.71);else{let S=v==="shark"||v==="whale"||v==="serpent";x.scale.setScalar(M*(v==="whale"?2.17:1));let w=S?31*_e(_):0,A=S?12*Ps(_):0;x.position.set(T.x+w,(v==="shark"?-1.45:0)+M*.92*_e(d*1.14)-Math.max(0,y-410)*.35,T.z+A),x.rotation.y=S?p0(31*Ps(_),-12*_e(_)):.29*_e(d*.44)}x.userData.tick(d)}return u.sites=r,u}var{sin:Vi,cos:bs,hypot:W8,PI:j2}=Math;function Y2(i,t,e){function n(T){let y=new t,v=T?"#172238":"#407599",M="#e1fdff";y.part("round",v,0,0,0,1.12,1,3),y.part("round",M,0,-.41,.55,.92,.67,2.43),T||y.part("ball",v,0,-.17,2.99,.49,.29,.86),y.part("ball",v,0,0,-2.47,.59,.48,1.85),y.tri([0,.9,.55],[0,T?3:1.87,-1.14],[0,.71,-1.28],v);for(let x of[-1,1])y.tri([0,0,-3],[x*1.74,0,-4.3],[0,0,-4.14],v),y.tri([x*.8,0,1.1],[x*2,-.65,-.67],[x*.9,-.47,-.47],v),y.part("ball",T?M:"#142336",x*.87,.16,1.77,.105,T?.27:.09,T?.53:.13);return y.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let T of[-1,1])r.tri([0,0,.45],[T*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,T*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let T of[-1,1]){for(let y=-1;y<=1;y++)l.bar("#cd361c",[T*.42,.34,y*.24],[T*1.22,0,y*.53],.094);l.part("ball","#ff7431",T*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",T*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(T){let y=new jt,v=["#ff9930","#66edf7","#36253c"][T];for(let M of[-1,1]){let x=new t,_=[.66,.98,1.67][T];x.tri([0,0,.34],[M*_,0,.64],[M*_*.7,0,-.22],v),x.tri([0,0,.36],[M*_*.71,0,-.22],[0,0,-.62],v),x.tri([0,0,.34],[M*_,0,.64],[M*_*.92,0,.83],T===1?"#dafefe":"#372036"),x.part("ball","#272535",0,0,0,.08,.09,T===1?.81:.44),y.add(x.finish())}return y}let f=[h(0),h(1),h(2)],u=[...s,...o,c,...f];for(let T of u)i.add(T),T.visible=!1;let d,p,g,b,m;return(T,y,v,M,x,_,S)=>{for(let U of u)U.visible=!1;if(y?.type==="ridge")return;let w=W8(v-d,M-p);if((y!==g||d===void 0||w>(y?48:168))&&(m=T,d=v,p=M,g=y,b=_),!y){if(S<220)return;let U=7*Math.max(0,1-(T-m)*2,((w||0)-96)/60),k=bs(d*8e-4+p*4e-4)>.32;for(let[C,O]of o.entries()){let N=(T+d*.003+p*.005+100)%8.3-C*.107;if(N>1.28||N<0)continue;let W=23+9*N+C*.8,P=9+6*Vi(C*2.3),G=9.6*N*(1.28-N)-.37-U;O.visible=G>-.64,O.position.set(d+W*bs(b)-P*Vi(b),G,p+W*Vi(b)+P*bs(b)),O.rotation.set(-Math.atan2(9.6*(1.28-2*N),9),j2/2-b,0,"YXZ")}for(let C=0;C<3;C++){if(C===2?!k:C<2&&k)continue;let O=s[C],N=T*(C===2?.64:1.34)+C*.49,W=34+25*Vi(N*.51)+C*5,P=18*bs(N*.51)-C*7,G=Vi(N)*(C===2?2.7:3.64)-U;G<-.95||(O.position.set(d+W*bs(b)-P*Vi(b),G,p+W*Vi(b)+P*bs(b)),O.rotation.set(-.55*bs(N),j2/2-b+Math.atan2(18*Vi(N*.51),25*bs(N*.51)),0,"YXZ"),O.visible=!0)}return}let A=d-y.x,I=p-y.y;if(coastDistance(y,A,I)<36){let U=A+5*bs(T*.81),k=I+5*Vi(T*.63);coastDistance(y,U,k)>2&&!quay(y,U,k)&&!y.cold&&(c.visible=!0,c.position.set(y.x+U,e(y,U,k),y.y+k));return}if(y.cold)return;let E=x>.47?2:y.wet?1:0,R=T*(E===2?1.28:.71),L=f[E],D=A+10*Vi(R),F=I+7*bs(R*.71);L.position.set(y.x+D,e(y,D,F)+(E===2?11:2.5)+Vi(R*2),y.y+F),L.visible=!0,L.rotation.y=Math.atan2(10*bs(R),-4.97*Vi(R*.71)),L.children[0].rotation.z=.83*Vi(T*(E===1?36:13)),L.children[1].rotation.z=-L.children[0].rotation.z}}function Z2(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",f=["forest","pine","snow","crystal"].includes(t.type),u=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,b,m,T]=gs(t),y="#ffbd40",v="#774434",M="#384157",x=(L,D)=>n(l+L,c+D),_=(L,D,F,U,k,C,O)=>i.part("box",L,l+D,F,c+U,k,C,O),S=(L,D,F)=>i.blocks.push([l+L,c+D,F]),w=(L,D,F,U,k,C)=>i.part("cylinder",L,l+D,F,c+U,k,C,k);function A(L,D,F){w(v,L,D+5,F,.28,12),i.tri([l+L,D+11,c+F],[l+L+11,D+9,c+F+2],[l+L,D+5,c+F],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let L=e.shore-c,D=e.sign;_(v,0,1.85,L+26*D,14,1,100);for(let F=-24;F<76;F+=2){let U=L+D*F;if(r&&_(F%4?"#ba814c":"#cf9359",0,2.39,U+1*D,14,.12,1.92),F%12===0)for(let k of[-1,1])w(v,6.8*k,0,U,.73,8),r&&w("#f7d392",6.8*k,3.4,U,.81,.72)}for(let F of[-1,1]){let U=F*24,k=D*86,C=x(U,k);ui(i,t,l+U,C,c+k,-F*Math.PI/2,1.08,r,!1,"shed"),S(U,k,12);for(let O=0;O<4;O++){let N=F*(12+5*(O%2)),W=(101+5*Math.floor(O/2))*D;_("#ce8842",N,x(N,W)+1.8,W,4,4,4),_(v,N,x(N,W)+2,W,4.2,.5,4.2)}A(F*6,4,L+D*72)}return}if(e.kind==="farm"){let L=x(0,-45);if(ui(i,t,l,L,c-45,0,1.36,r,!1,"shed"),S(0,-45,17),t.alien){for(let D of[-39,39])for(let F of[-9,26])ui(i,t,l+D,x(D,F),c+F,-Math.sign(D)*Math.PI/2,.92,r,!1,"shed"),S(D,F,11);return}for(let D of[-1,1]){for(let F=0;F<5;F++){let U=D*(17+F*13);_(f?"#935933":"#ae733f",U,x(U,23)+.08,23,11,.3,96);for(let k=0;k<7;k++){let C=k*14-20,O=x(U,C);if(w(v,U,O+3,C,.85,8),i.part(f?"cone":"ball",f?"#235b49":t.dry?"#71973a":"#5f9c31",l+U,O+8,c+C,5,f?17:5,5),r&&!f)for(let N=-1;N<=1;N++)i.part("ball","#ff7531",l+U+N*2,O+7,c+C+4,.88,.88,.88)}}for(let F of[1,3])_(v,D*44,x(0,75)+F,75,68,.5,.7);for(let F=0;F<=6;F++)_(v,D*(10+F*11),x(0,75)+1.9,75,1,4,1)}return}let I=x(0,0);function z(L,D,F,U){let k=x(L,D);if(w(p,L,k+F/2-2,D,U,F+5),S(L,D,U+.7),w(g,L,k+F,D,U*1.1,3),i.part(d?"round":u?"roof":"cone",b,l+L,k+F+(d?2:U),c+D,U*1.29,U*(d?1.22:2.3),U*1.29),r)for(let C=0;C<8;C++){let O=C*Math.PI/4;i.part("box",M,l+L+Math.sin(O)*U,k+F-7,c+D+Math.cos(O)*U,1.7,6,.75,O)}A(L,k+F+U*(d?1.18:1.88),D)}let E=h?-104:-30,R=h?2.5:1.82;if(ui(i,t,l,x(0,E),c+E,0,R,r,!0),S(0,E,R*10.5),h){for(let L of[-1,1])z(L*43,E,46,11);for(let L of[-1,1]){for(let D of[-24,104]){let F=L*98;a(i,t,l+F,c+D,n,s,r),r&&o(i,l+F,c+D,n,t)}_(p,L*187,I+12,0,8,25,374),_(p,L*100,I+12,187,174,25,8),_(p,L*94,I+12,-187,188,25,8);for(let D=-180;D<=180;D+=8)if(S(L*187,D,6),S(D,-187,6),Math.abs(D)>13&&S(D,187,6),_(g,L*187,I+26,D,9,5,4),L>0)for(let F of[-187,187])_(g,D,I+26,F,4,5,9);for(let D of[-187,187])z(L*187,D,42,13);z(L*22,187,39,12)}if(r)for(let L of[-1,1]){for(let D of[4,21,23])_(g,L*105,I+D,191.1,153,D===21?.64:1.31,.94),_(g,L*191.1,I+D,0,.94,D===21?.64:1.31,362);for(let D=0;D<4;D++){let F=L*(48+D*36);_(g,F,I+10,191,4.7,26,3.5),_(b,F,I+22,191,6,1.38,4.52),_(m,F,I+16,192.95,2.76,9,.46),i.tri([l+F-1.38,I+11.5,c+193.2],[l+F,I+8.44,c+193.2],[l+F+1.38,I+11.5,c+193.2],m);for(let U of[-1,1])i.tri([l+F,I+18,c+193.4],[l+F+U,I+15,c+193.4],[l+F,I+12,c+193.4],U>0?y:T)}}_(m,0,I+24,187,33,14,10),_(y,0,I+25,192,6,7,1)}else for(let L of[-1,1])for(let D=0;D<6;D++){let F=L*26,U=D*12+6;_("#316538",F,x(F,U)+1.6,U,6,3.5,12),i.part("ball","#639642",l+F,x(F,U)+4,c+U,3,4,3)}}function l1(i,t,e,n,s,r,a){let[o,l,c,h,f]=gs(t),u=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let T of[-1,1])for(let y of[-1,1])d.push([T*24,y*24,y>0?Math.PI:0]),(!u||T===y)&&d.push([T*51,y*(22+4*r()),y>0?Math.PI:0]),!u&&r()>.28&&d.push([T*(22+4*r()),y*51,-T*Math.PI/2]);let p=t.sites.find(T=>T.x===e&&T.z===n&&["port","town"].includes(T.kind)),g=J2(t);if(p)X8(i,t,e,n,s,a,p);else if(g>.42)for(let T of[-1,1])for(let y of[-1,1]){let v=e+T*50,M=n+y*49;(g>.79||T===y)&&roadDistance(t,v,M)>16&&coastDistance(t,v,M)>30&&d.push([T*50,y*49,y>0?Math.PI:0])}let b=(t.style+Math.floor(r()*d.length))%d.length;for(let[T,[y,v,M]]of d.entries()){let x=e+y,_=n+v,S=T===b?1.05:.87+.13*r();ui(i,t,x,s(x,_),_,M,S,a,T===b),i.blocks.push([x,_,S*10.6+.6])}if(!a)return;let m=Er(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&r2(i,t,e,n+45,s),p&&x2(i,t,e,n,s,u);for(let T of[-1,1]){let y=n+T*35,v=s(e,y);for(let x of[-1,1]){let _=e+13*x,S=s(_,y);i.part("cylinder",l,_,S+7+m/2,y,.45,16+m,.45),i.part("ball",f,_,S+15+m,y,.9,1.41,.9),i.part("roof",c,_,S+16.5+m,y,1.72,1.5,1.72),i.blocks.push([_,y,1.25])}if(u||t.alien)continue;let M=(x,_=0)=>[e-13+x*26,v+14+m-7*x*(1-x)-_,y+.18*_];for(let x=0;x<10;x++)i.bar(l,M(x/10),M((x+1)/10),.1),i.tri(M((x+.1)/10),M((x+.9)/10),M((x+.5)/10,2.7),[h,o,f][x%3])}}function J2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function X8(i,t,e,n,s,r,a){let o=a.kind==="town",l=J2(t),c=Math.round((o?32:17)*l),h=[];for(let p of[1,-1])for(let g of[-1,1])h.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let b of[0,1])for(let m of[-1,1])for(let T of[-1,1])!o&&b===1||h.push(b?[T*24,m*g,T*-Math.PI/2]:[m*g,T*24,T>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let b of[-1,1])h.push([g*p,b*51,b>0?Math.PI:0],[b*51,g*p,-b*Math.PI/2]);let f=0,u=[0,0,0,0],d=new Map;for(let[p,g,b]of h){if(f>=c)break;let m=e+p,T=n+g;if(coastDistance(t,m,T)<32||roadDistance(t,m,T)<17||t.sites.some(_=>_!==a&&Math.hypot(m-_.x,T-_.z)<(_.kind==="capital"?294:180)))continue;let y=s(m,T);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([_,S])=>Math.abs(y-s(m+_,T+S))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+T));ui(i,t,m,y,T,b,v,r),i.blocks.push([m,T,10.6*v+.6]),f++;let M=Math.abs(p)>Math.abs(g)?p:g,x=(M===p?0:2)+(M>0?1:0);if(u[x]=Math.max(u[x],Math.abs(M)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let _=Math.abs(p)>=Math.abs(g)?0:1,S=_+","+Math.sign(p)+","+Math.sign(g),w=_?g:p;d.set(S,{axis:_,along:w,side:Math.sign(_?p:g)})}}for(let{axis:p,along:g,side:b}of d.values()){let m=(T,y)=>{let v=Math.sign(g)*T,M=b*37.5+y,x=e+(p?M:v),_=n+(p?v:M);return[x,s(x,_)+.17,_]};for(let T=5;T<Math.abs(g);T+=4){let y=m(T,-1.8),v=m(T,1.8),M=m(T+4,1.8),x=m(T+4,-1.8);i.tri(y,v,M,"#ab885f"),i.tri(y,M,x,"#ab885f")}}r&&u.forEach((p,g)=>{let b=(m,T)=>{let y=g%2?m:-m,v=e+(g<2?y:T),M=n+(g<2?T:y);return[v,s(v,M)+.14,M]};for(let m=65;m<p;m+=4){let T=b(m,-5),y=b(m,5),v=b(m+4,5),M=b(m+4,-5),x=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(T,y,v,x),i.tri(v,M,T,x)}})}function $2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=gs(t);for(let f=0;f<e.n;f++)for(let u of[-1,1]){let[d,p]=e.point(36+f*e.step,u*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ui(i,t,d,n(d,p),p,r-u*Math.PI/2,g,s,f===e.n-1&&u===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let b=36+f*e.step,m=(x,_)=>{let[S,w]=e.point(b+x,u*_);return[S,n(S,w)+.13,w]},T=m(-2,4),y=m(2,4),v=m(2,16),M=m(-2,16);if(i.tri(T,y,v,"#b79064"),i.tri(T,v,M,"#b79064"),f===0||f===e.n-1){let[x,_,S]=m(-7,8);i.part("cylinder",o,x,_+3,S,.22,6,.22),i.part("ball",h,x,_+6,S,.81,1,.81),i.part("roof",l,x,_+7,S,1,.7,1)}}}function Q2(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:f,min:u}=Math,d=2*h,p=s(e,n),g="#f4b23c",b="#ffe985",m="#a05b33",T="#ffeecc",y="#233856",v="#1e8a97",[M,x,_]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[y,v,"#f97889"],S=(C,O,N)=>[e+C,p+O,n+N],w=(C,O,N,W,P,G,V,Y,$=0)=>i.part(C,O,...S(N,W,P),G,V,Y,$),A=(C,O,N)=>i.blocks.push([e+C,n+O,N]),I=(C,O)=>s(e+C,n+O)-p,z=(C,O,N,W,P,G=P,V=P)=>w(a?"round":"ball",C,O,N,W,P,G,V),E=(C,O,N,W=3)=>w("cylinder",C,0,O,0,N,W,N),R=(C,O,N,W,P,G,V,Y=0)=>w("box",C,O,N,W,P,G,V,Y),L=(C,O,N,W)=>i.bar(C,S(...O),S(...N),W),D=(C,O,N,W)=>i.tri(S(...O),S(...N),S(...W),C);function F(C,O,N,W,P){let G=u(I(O,N)-6,W-3);w("cliff",C,O,(W+G)/2,N,P,W-G,P),A(O,N,P+.9)}function U(C,O,N,W,P=0,G=0,V=0,Y=d){let $=a?32:12,K=a?6:3;function B(q,Z){let X=V+(Y-V)*q/$,H=d*Z/K,et=N+W*c(H),at=c(X)*et,it=l(X)*et,tt=l(H)*W,st=it*c(G)-tt*l(G),ht=it*l(G)+tt*c(G);return[at*c(P)-ht*l(P),O+st,at*l(P)+ht*c(P)]}for(let q=0;q<$;q++)for(let Z=0;Z<K;Z++){let X=B(q,Z),H=B(q+1,Z+1);D(C,X,B(q,Z+1),H),D(C,X,H,B(q+1,Z))}}function k(C,O,N,W,P,G,V){D(G,C,O,P),D(G,O,W,P),D(V,C,P,N),D(V,P,W,N)}switch(o){case"orrery":{F(M,0,0,25,19),E(g,24,20),E(v,29,14,7),z(b,0,82,0,18);for(let C=0;C<3;C++){let O=30+11*C,N=.5*C+.07*t.style,W=C===1?-.8:.39+C*.42;if(U(C===1?x:g,82,O,1.8,N,W),z(C===2?_:x,O*c(N),82,O*l(N),5+C),a){z(T,-O*c(N),82,-O*l(N),3);for(let P=0;P<12;P++){let G=P*d/12;w("ball",C===0?b:g,c(G)*O*c(N)-l(G)*O*l(W)*l(N),82+l(G)*O*c(W),c(G)*O*l(N)+l(G)*O*l(W)*c(N),2,2,2)}}}if(a)for(let C=0;C<8;C++){let O=c(C*h/4)*46,N=l(C*h/4)*46;F(M,O,N,18,4),w("cone",g,O,24,N,5,14,5),z(b,O,32,N,1.8)}break}case"fossil":{for(let C=0;C<8;C++){let O=-49+13*C,N=l(C*.65)*7,W=.68+.44*l(C*.45),P=I(N,O);z(T,N,P+36*W,O,5*W,5*W,10);for(let G of[-1,1]){let V=N+22*G*W,Y=I(V,O);A(V,O,3.1);let $=[V,Y-3,O],K=[N+G*28*W,P+21*W,O],B=[N,P+36*W,O];a?(L("#e9cd9d",$,K,2.65*W),L(T,K,B,3.3*W),w("ball",T,...K,4*W,4*W,4*W),w("cone",T,N+4*G,P+42*W,O,3,15*W,3)):(D(T,$,K,[V-5*G,P+19*W,O+3]),D(T,K,B,[V-5*G,P+19*W,O+3]))}}z(T,-5,25,52,20,19,17),z("#dbb980",-5,16,64,11,9,13),A(-5,55,17);for(let C of[-1,1])if(z(y,-5+C*10,26,64,6,7,6),L(T,[-5+11*C,35,49],[-5+19*C,62,29],4.5),a)for(let O=0;O<5;O++)w("cone",T,-5+9*C,10,52+O*4,2,9,2);break}case"falls":{let C=["#445c74","#617f83","#526573"];for(let O=-3;O<=3;O++){let N=O*17,W=-30+O*O*3,P=108-O*O*8+l(O*4)*10;if(F(C[(O+3)%3],N,W,P,19),w("cliff","#69af47",N,P,W,16,5,15),a)for(let G=0;G<7;G++){let V=G*d/7,Y=N+12*c(V),$=W+12*l(V);w("ball",G%2?"#408146":"#91c940",Y,P+3,$,6,6,6),O&&L("#377c4a",[Y,P,$],[Y+2,P-23*r(),$+5],1)}}for(let[O,N,W]of[[109,-14,8],[69,-1,15],[34,10,20]]){let P=O>90?68:O>40?33:2;if(P>2&&(R("#416273",0,P/2,N-4,W*2+11,P,28),A(0,N,15)),R("#4bbad8",0,(O+P)/2,N,W*2,O-P,6),a)for(let G=-5;G<=5;G++){let V=G*W*.2;R(G%2?"#85ecfa":"#b9fbff",V,(O+P)/2,N+3.2,.5+r(),O-P,.8),w("ball","#e4ffff",V,P+1,N+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let C of[-1,1])if(F(M,18*C,0,28,11),L(g,[C*18,21,0],[C*48,81,0],6),L(b,[C*48,81,0],[C*30,108,0],5),z(x,C*30,108,0,8),a)for(let O=1;O<7;O++){let N=35+O*7,W=C*(25+O*3.5);k([W,N,0],[W+10*C,N+14,1],[W+7*C,N,0],[W+18*C,N+20,0],[W+9*C,N+6,3],T,_)}if(R(m,0,86,0,88,5,6),R(g,0,22,0,47,10,11),a)for(let C=-8;C<=8;C++){let O=C*4;L(b,[O,22+f(0,Math.abs(O)-17)*2,0],[O,89,0],.44),w("ball",x,O,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let C=o==="icegate",O=C?"#70bfdc":"#cea279",N=C?"#d5ffff":"#f9dca1";U(O,40,39,7,0,0,0,h),U(N,40,45,2,0,0,0,h);for(let W of[-1,1])if(F(O,39*W,0,43,10),R(N,39*W,40,0,22,5,23),F(O,58*W,-14,60,8),w("cone",N,58*W,77,-14,9,35,9),a)for(let P=0;P<7;P++){let G=W*(24+P*5),V=15+P*3,Y=I(G,V)+8+r()*37;F(O,G,V,Y,4),w(C?"cone":"box",N,G,Y+2,V,7,C?25:5,7),C||w("ball","#699755",G,Y+6,V,5,2,5)}if(C){U("#affaff",49,16,1.6);for(let W=0;W<6;W++)L(T,[0,49,0],[c(W*h/3)*19,49+l(W*h/3)*19,0],1.4)}else if(z(b,0,80,0,10),U(g,80,15,2),a)for(let W=0;W<11;W++){let P=W*h/10;L(g,[c(P)*16,80+l(P)*16,0],[c(P)*28,80+l(P)*28,0],1.6)}break}case"orchid":case"lotus":{let C=o==="orchid",O=C?88:24;F("#317953",0,0,O,C?7:13);for(let N=0;N<18;N++){let W=N*2.4,P=N%3,G=63-P*15,V=O-16+P*9,Y=($,K,B)=>[$*c(W+B),K,$*l(W+B)];if(k([0,V,0],Y(G*.66,V+10,-.48),Y(G*.66,V+10,.48),Y(G,V+18+P*11,0),Y(G*.64,V+3,0),P===0?"#429b69":_,P===0?"#207052":P===1?"#d24b86":T),a&&P!==0){let $=Y(12+r()*9,O+20+r()*14,0);L(g,[0,O,0],$,.82),z(b,...$,2.6)}if(C&&P===0){let $=Y(45,V+10,0),K=Y(45,V-23,0);L("#68a558",$,K,.9),z(x,...K,4,8,4)}}z(g,0,O+5,0,15,12,15),z(b,0,O+23,0,9,14,9);break}case"windmill":{F(T,0,0,72,21),E(M,71,21),w("cone",x,0,84,0,22,28,22),E(g,46,23,4),z(g,0,99,0,3),z(m,0,62,22,6);let C=i.rotor=new i.constructor;for(let O=0;O<4;O++){let N=O*h/2+.4+t.style*.22,W=(P,G)=>[P*c(N)-G*l(N),P*l(N)+G*c(N),0];C.bar(m,W(1,0),W(52,0),1.6);for(let P=0;P<6;P++){let G=10+7*P,V=P===4?_:T;C.tri(W(G,0),W(G+7,0),W(G,12),V),C.tri(W(G+7,0),W(G+7,12),W(G,12),V),a&&C.bar(g,W(G,0),W(G,12),.4)}}if(a)for(let O=0;O<16;O++){let N=O*h/8;R(M,l(N)*18,56,c(N)*18,4,7,1,N),R(b,l(N)*18.6,56,c(N)*18.6,2,5,1,N),w("cylinder",m,l(N)*22,49,c(N)*22,.52,6,.52)}break}case"forge":{F("#582c3a",0,0,32,28),E("#fa5825",32,29),R(y,0,42,0,61,18,29),R("#713944",0,51,0,65,3,32);for(let C of[-1,1])D(y,[30*C,35,15],[30*C,52,15],[54*C,52,0]),D(y,[30*C,35,-15],[30*C,52,-15],[54*C,52,0]),D("#fb8447",[30*C,52,15],[30*C,52,-15],[54*C,52,0]),F("#532b3e",C*43,-22,68,11),w("cone","#ff6c24",43*C,83,-22,8,38,8);if(R("#441c36",0,71,0,26,28,27),R(g,0,72,0,28,9,29),L(m,[0,77,0],[45,119,0],5),z(g,45,119,0,7),a)for(let C=0;C<42;C++){let O=r()*d,N=23+r()*32;w("ball",C%2?b:"#ff6827",c(O)*N,30+r()*47,l(O)*N,1.5,2.4,1.5)}break}case"nautilus":{F("#ed8564",0,0,27,21);let C=a?56:19;for(let O=0;O<C;O++){let N=O/C,W=-N*2.22*d,P=6+42*N*N,G=6+19*N,V=c(W)*P,Y=54+l(W)*P;z(O%2?T:_,V,Y,0,G,G,G*1.19),a&&O%4===0&&L(g,[V,Y,0],[V+c(W)*G*1.4,Y+l(W)*G*1.4,0],2)}if(z("#dcffff",0,54,14,10),a)for(let O=0;O<14;O++){let N=O*d/14,W=c(N)*43,P=l(N)*31;z(O%2?x:"#ffa080",W,I(W,P)+1,P,6,6+r()*11,5)}break}case"kites":{for(let C=-1;C<=1;C++){let O=C*19,N=C*33,W=115-C*C*37+C*7,P=C===0?_:C===1?x:v;F(m,O-21,N,W,2.6),z(g,O-21,W,N,4),z(P,O+9,W-8,N,24,11,10);for(let G of[-1,1])if(D(P,[O+20,W-8,N],[O+49,W-8+G*18,N],[O+39,W-8,N+3]),D(g,[O+6,W-8,N+G*7],[O+18,W-11,N+G*6],[O+24,W-16,N+G*18]),z(T,O-4,W-6,N+G*8,4),z(y,O-5,W-6,N+G*10,2.5),a)for(let V=0;V<5;V++)L(V%2?T:g,[O+7+V*4,W-2,N+G*6],[O+4+V*4,W-9,N+G*9],1);a&&L(g,[O-21,W,N],[O-14,W-8,N],.7)}break}case"hourglass":{F(M,0,0,12,33),E(g,13,36),E(M,100,36,7),E(g,96,36);let C=a?30:10;for(let O=0;O<C;O++){let N=O*d/C,W=(O+1)*d/C;D(O%2?"#ffbe53":b,[0,51,0],[c(N)*26,94,l(N)*26],[c(W)*26,94,l(W)*26]),a&&w("ball",g,c(N)*32,104,l(N)*32,2,4,2)}w("cone",g,0,27,0,27,30,27),L(b,[0,37,0],[0,56,0],1.5);for(let O=0;O<6;O++){let N=O*d/6;L(m,[c(N)*31,12,l(N)*31],[c(N)*31,102,l(N)*31],3.5),z(x,c(N)*31,108,l(N)*31,5)}w("cone",M,0,110,0,25,15,25),z(b,0,120,0,5);break}case"moth":{F(M,0,0,44,9),z(y,0,62,0,7,29,7),z(g,0,87,0,9);for(let C of[-1,1]){L(g,[0,85,0],[C*16,109,0],1.3),z(b,C*16,109,0,3);for(let O of[-1,1]){let N=(P,G,V)=>[C*P,66+O*G,V],W=51+17*O;if(k(N(0,0,0),N(25,55,-5),N(W,6,-7),N(W,49,-15),N(W*.66,20,9),M,x),k(N(8,5,2),N(27,43,1),N(W-8,10,0),N(W-3,41,-10),N(W*.66,20,11),_,g),z(M,...N(W*.66,20,12),9,10,4),z(x,...N(W*.66,20,15),6,7,3),a)for(let P=0;P<6;P++)w("ball",b,...N(W*P/8,7*P,-1),2,2,2)}}break}}}var{sin:Pt,cos:Bt,sqrt:M0,hypot:Ls,atan2:Dv,pow:K2,abs:ne,max:un,min:Pi,PI:ii}=Math,qn=2*ii,Ur=(...i)=>new lt(...i),Is=i=>new Tt(i),q8={box:new jr,ball:new vr(1,0),round:new vr(1,1),cylinder:new qi(1,1,1,10),cone:new Ga(1,1,9),roof:new Ga(1,1,4,1,!1,ii/4),cliff:new qi(.79,1,1,8)},Sa=new Ws({vertexColors:!0,flatShading:!0,side:on}),ba=Sa.clone();ba.flatShading=!1;var wa={value:0},_a={value:Ur(0,-1e4,0)},Dr=Sa.clone(),gc={value:Ur()};Dr.onBeforeCompile=i=>{i.uniforms.guard=_a,i.uniforms.focus=gc,i.uniforms.brushMap=Ta,i.uniforms.clock=wa,i.vertexShader=`varying vec3 surface;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying vec3 surface;
`+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 ray=focus-cameraPosition;
 float t=dot(surface-cameraPosition,ray)/max(.001,dot(ray,ray));
 float edge=distance(surface,cameraPosition+ray*t);
 vec3 pigment=diffuseColor.rgb;
 if(pigment.r>.34&&pigment.b>pigment.g*1.13&&pigment.r>pigment.g*1.8){
  vec3 swatch=texture2D(brushMap,(surface.xy+surface.z*vec2(.54,.69))*.025).rgb;
  float flowers=smoothstep(.52,.69,dot(swatch,vec3(.38,.41,.21)));
  diffuseColor.rgb+=flowers*vec3(.33,.17,.18);
 }
 float shade=sin(surface.y*2.1+sin(surface.x*.9+surface.z*.4))*.026;
 diffuseColor.rgb*=1.+shade;
 // Stagger the courses of masonry with chipped, uneven seams. Smooth
 // stucco shares the same underpainting but has a much lighter joint.
 vec2 local=vec2(surface.x+.943*surface.z,surface.y);
 vec4 dab=texture2D(brushMap,local*vec2(.006,.014));
 float wash=dot(dab-.5,vec4(.3,.2,.17,.12));
 vec2 brick=local*vec2(.345,.78)+wash*.075;
 brick.x+=.5*mod(floor(brick.y),2.);
 vec2 edgeUV=abs(fract(brick)-.5);
 float block=smoothstep(.424,.488,max(edgeUV.x,edgeUV.y));
 float clay=step(.03,pigment.r-pigment.g)*step(.028,pigment.g-pigment.b);
 float closeUp=1.-smoothstep(62.,152.,length(cameraPosition-surface));
 float wood=.048*sin(13.*local.y+wash*16.);
 diffuseColor.rgb*=1.+wash*.82+closeUp*(wood-.29*block*clay);
 diffuseColor.rgb+=closeUp*clay*block*vec3(.056,.036,.024);

 if(pigment.b>.64&&pigment.g>.39&&pigment.b>pigment.r*1.45){
  float line=sin(surface.y*.76+clock*7.+sin(surface.x*2.1)*3.);
  diffuseColor.rgb+=.16*smoothstep(.8,1.,line);
 }
 if(max(max(pigment.r,pigment.g),pigment.b)>1.08)totalEmissiveRadiance+=pigment*(.55+.18*sin(clock*1.6+surface.x));
 if(pigment.r>.86&&pigment.g>.23&&pigment.g<.74&&pigment.b<.15){
  totalEmissiveRadiance+=pigment*.58;
 }
 if(abs(guard.y-surface.y)<1.3){
  vec2 gap=(surface.xz-guard.xz)*vec2(.28,.53);
  diffuseColor.rgb*=1.-.77*(1.-smoothstep(.08,1.45,dot(gap,gap)));
 }
 if(t<1. && edge<3.5 && fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>smoothstep(2.,3.5,edge))discard;
 `)};function j8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,f=r*c/256,u=Math.floor(h),d=Math.floor(f),p=(y,v)=>n[(y+c)%c+(v+c)%c*256+l*64],g=h-u,b=f-d,m=g*g*(3-2*g),T=b*b*(3-2*b);t[o+l]=255*((1-T)*((1-m)*p(u,d)+m*p(u+1,d))+T*((1-m)*p(u,d+1)+m*p(u+1,d+1)))}}let s=new Zr(t,256,256);return s.magFilter=Mi,s.minFilter=Ui,s.wrapS=s.wrapT=Xi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Ta=j8(),w0=Sa.clone();w0.onBeforeCompile=i=>{Dr.onBeforeCompile(i),i.uniforms.grain=Ta,i.fragmentShader=`uniform sampler2D grain;
`+i.fragmentShader.replace("vec3 pigment=diffuseColor.rgb;",`
  vec3 pigment=diffuseColor.rgb;
  vec2 cliffUV=vec2(surface.x+.61*surface.z,surface.y+.13*surface.z);
  vec4 rock=texture2D(grain,cliffUV*.003);
  vec4 dust=texture2D(grain,vec2(surface.z-surface.x*.4,surface.y)*.028);
  float layer=surface.y*.37+.055*surface.x+rock.r*4.+rock.g+rock.b*.4;
  float seam=smoothstep(.74,.98,cos(layer));
  float detail=dot(dust-.5,vec4(.21,.2,.13,.11));
  diffuseColor.rgb*=1.+detail+.41*(rock.b-.5)+.23*(rock.a-.5)-.22*seam;
  diffuseColor.rgb+=vec3(.046,.033,.02)*smoothstep(.64,.85,rock.g);
 `)};var S0=new Zr(new Uint8Array(4),1,1);S0.needsUpdate=!0;ba.onBeforeCompile=function(i){i.uniforms.grain=Ta,i.uniforms.routes={value:this.userData.routes||S0},i.uniforms.cell={value:this.userData.cell||new ie},i.uniforms.clock=wa,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; shore=uv;`),i.fragmentShader=`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos; varying vec2 shore;
`+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=localPos.xz;
 float fleck=fract(sin(dot(floor(p*vec2(1.2,2.)),vec2(34.9,18.3)))*149.37);
 float cloud=sin(p.x*.064+cos(p.y*.12))*sin(p.y*.08);
 float dappling=sin(.18*p.x+.015*p.y+cos(p.y*.42))*sin(p.y*.22+.72*sin(.29*p.x));
 float wash=sin(p.x*.013+cos(.03*p.y)+clock*.12)*cos(p.y*.017+clock*.085);
 diffuseColor.rgb*=1.+.075*dappling+.12*wash;
 float strands=sin(p.x*.81+sin(p.y*.67)+p.y*.25);
 vec4 grit=texture2D(grain,p*.029);
 vec4 soilMap=texture2D(grain,p*.0039);
 float chips=dot(grit-.5,vec4(.13,.24,.27,.21));
 float soil=dot(soilMap,vec4(.5,.25,.15,.1));
 float dry=1.-smoothstep(.0,.08,vColor.g-vColor.r);
 float beach=1.-smoothstep(24.,46.,shore.x);
 float ridges=sin(p.x*2.1+p.y*1.5+6.*soilMap.g+grit.r);
 float sediment=sin(localPos.y*1.6+soilMap.r*4.+grit.g*.4);
 float cliff=1.-smoothstep(.48,.93,abs((vec4(normalize(vNormal),0.)*viewMatrix).y));
 float turf=smoothstep(.36,.68,soil);
 diffuseColor.rgb*=1.+chips+.24*(turf-.5)+.09*mix(mix(strands,ridges,max(dry,beach)),sediment,cliff);
 diffuseColor.rgb+=vec3(.09,.068,.04)*smoothstep(.755,.87,grit.a*.72+grit.b*.28);
 if(shore.x>22.){
  float road=texture2D(routes,(p-cell)/384.).a;
  vec3 dirt=vec3(.87,.56,.27);
  if(shore.y>2.5)dirt=mix(vec3(.51,.25,.09),vec3(.76,.52,.26),step(.09,fract((p.x+p.y)*.66)));
  else if(shore.y>1.5)dirt=vec3(.54,.51,.45);
  else if(shore.y>.5)dirt=vec3(.82,.63,.39);
  if(vColor.b>.64)dirt=vec3(.47,.66,.76);
  vec2 stone=vec2(p.x*.84+step(.5,fract(p.y*.7))*.5,p.y*1.4);
  float grout=min(abs(fract(stone.x)-.5),abs(fract(stone.y)-.5));
  dirt*=.82+.18*smoothstep(0.,.065,grout);
  diffuseColor.rgb=mix(diffuseColor.rgb,dirt,road);
  diffuseColor.rgb*=.94+.1*fleck+.09*cloud+.03*strands;
 }else{
  float edge=shore.x+2.7*(soilMap.b-.5)+.85*(grit.a-.5);
  float tide=6.+2.45*sin(clock*1.24+cloud)+1.3*sin(clock*.72+p.y*.063);
  float lace=abs(edge-tide);
  float froth=1.-smoothstep(.12,1.38,lace);
  float retreat=(1.-smoothstep(.0,tide,edge))*(.56+.42*grit.g);
  diffuseColor.rgb*=.67+.33*smoothstep(6.,16.,edge);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.98,1.),max(froth,retreat));
 }
 `)};var Ma=fe?D2({watch:_a,focus:gc,wind:wa,grain:Ta,blankRoad:S0}):null;fe&&(Dr.onBeforeCompile=Ma.built(),w0.onBeforeCompile=Ma.cliffs,ba.onBeforeCompile=Ma.land);var Dn=new mn,Y8=Ur(0,1,0),f1=Ur(),g0=new Map;function En(i){return i.isColor?i:(g0.has(i)||g0.set(i,Is(i)),g0.get(i))}var si=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),fe&&this.m.push(s.mat??h2(s))}tri(t,e,n,s){let r=En(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=q8[t],f=h.index,u=h.attributes.position,d=En(e);Dn.position.set(n,s,r),Dn.scale.set(a,o,l),typeof c=="number"?Dn.rotation.set(0,c,0):Dn.quaternion.copy(c),Dn.updateMatrix();let p=f?f.count:u.count;for(let g=0;g<p;g++)f1.fromBufferAttribute(u,f?f.getX(g):g).applyMatrix4(Dn.matrix),this.push(f1.x,f1.y,f1.z,d)}bar(t,e,n,s){let r=Ur(...n).sub(Ur(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(Y8,r.normalize()))}finish(t=Sa){let e=new Pe;e.setAttribute("position",new Qt(this.p,3)),e.setAttribute("color",new Qt(this.c,3)),fe&&e.setAttribute("mat",new Qt(this.m,1)),this.sprays&&(e.setAttribute("uv",new sn(P2(this),2)),t=f0(t)),e.computeVertexNormals();let n=new le(e,t);return n.castShadow=n.receiveShadow=!0,n}},b0=class extends Ws{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},ip=new b0({vertexColors:!0,side:on}),Ri=class extends si{static paintedPeople=!fe;static realPeople=fe;finish(t=ip){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=h=>Math.imul(Math.round(s[h]*5e3),73856093)^Math.imul(Math.round(s[h+1]*5e3),19349663)^Math.imul(Math.round(s[h+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,c=r.slice();for(let h=0;h<s.length;h+=3){let f=a(h);o[h/3]=l.get(f)??-1,l.set(f,h)}for(let h=0;h<r.length;h+=3){let f=0,u=0,d=0;for(let g=l.get(a(h));g>=0;g=o[g/3])ne(s[h]-s[g])+ne(s[h+1]-s[g+1])+ne(s[h+2]-s[g+2])>5e-4||c[h]*c[g]+c[h+1]*c[g+1]+c[h+2]*c[g+2]<.54||(f+=c[g],u+=c[g+1],d+=c[g+2]);let p=1/(M0(f*f+u*u+d*d)||1);r[h]=f*p,r[h+1]=u*p,r[h+2]=d*p}return e}},he=i=>(i=un(0,Pi(1,i)),i*i*(3-2*i)),h1=384,es=12;function x0(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=Pt(1.4*s+Pt(r*1.7))*Bt(r-.7*Pt(s)),o=Pt(s*.47+r*.51)+Bt(r*.68-s*.22)+a*.7,l=Pt(.014*t+n)*Bt(e*.012)+.5*Bt(t*.022-e*.018),c=Pt(.008*t+.003*e+n)+Pt(e*.009+n),h=he((o+.3)*.49),f=he((Ls(t,e)-120)/410),u;switch(i.relief){case"grassland":u=27+20*Pt(s*.69)+14*Bt(r*.98)+9*a;break;case"estuary":u=8+11*h+4*c;break;case"badlands":u=164*he((o-.3)*2.2)+57*he((o-1.1)*3)+34*a;break;case"glacier":u=64*h+93*he((ne(Pt(s*.54+r*.26))-.5)*3);break;case"ravine":u=142*he(ne(Pt(.55*s+.25*Pt(r)))*1.5)+26*a;break;case"kopjes":u=21*h+144*he((o-1.32)*2.7);break;case"cordillera":u=64*h+45*(he(o+1.2)+he(o+.2)+he(o-.8))+86*ne(c);break;case"limestone":u=90*h+40*he((c-.4)*1.7);break;case"alpine":u=(i.type==="ridge"?640:360)*h*h+68*ne(c);break;case"karst":u=240*he((o-.94)*1.9)+60*h+46*a;break;case"table":u=125*he((o+.58)*2.1)+98*he((o-1.12)*1.6);break;case"crater":u=260*K2(un(0,1-ne(Ls(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":u=43*(he(o*2+2.3)+he(o*2+.3)+he(o*2-1.7))+21*a;break;case"lagoon":u=30*h+80*he(o-1.12);break;case"dunes":u=31*(1+Pt(r*2.8+Pt(2*s)))+86*h;break;default:u=130*h+42*a}let d=$i(i,t,e),p=ne(Pt(s*1.63+a+.4*c));return u+=d.dark*(58*p*p-17+14*l)+d.red*92*K2(p,6)+d.magic*(32+29*a+18*c),i.alien&&(u*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+un(0,u+12)*f+5*l+(i.type==="sky"?i.alien?190:305:0)}function T0(i,t,e,n){if(n<0)return un(-6,n*.16);let s=Pi(i.type==="sky"?535:305,Pi(i.w,i.h)*.59),r=x0(i,t,e),a=0,o=0;for(let c of i.districts){if(ne(c.x-t)>324||ne(c.z-e)>324)continue;if(c.kind==="ward"){let u=t-c.x,d=e-c.z,p=Math.max(Math.abs(u*c.dz-d*c.dx),Math.abs(u*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=x0(i,c.x,c.z);let g=he((145-p)/86);a*=he((p-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?un(ne(c.x-t),ne(c.z-e)):Ls(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Pi(5,n*.1)+r*he((h-130)/194)*he((n-42)/305);r*=he((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=x0(i,c.x,c.z));let f=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(he((e-c.z-32)/10)-he((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let u=ne(t-c.x),d=ne(e-c.z),p=c.kind==="center",g=Pi(i.w,i.h)<900,b=p?un(u-(i.type==="canal"?185:160),d-191):c.kind==="farm"?un(u,d)-96:un(un(u,d)-(g?76:150),Pi(u,d)-73),m=he(1-b/(g?44:87))*he((n-8)/62);m>a&&(c.bench??=c.level*he((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+f)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let u=un(ne(t-c.x)-73,ne(e-c.z-54)-127),d=he(1-u/92)*he((n-8)/94);d>a&&(c.bench??=c.level*he((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+f-r)*he((324-h)/(c.kind==="capital"?110:155))}let l=r*he((n-42)/s);return Pi(5,n*.126)+l+(o-l)*a}function Un(i,t,e,n){let s=Math.floor(t/es)*es,r=Math.floor(e/es)*es,a=(t-s)/es,o=(e-r)/es,l=(u,d)=>T0(i,u,d,coastDistance(i,u,d)),c=l(s,r),h=l(s+es,r+es),f=a>o?l(s+es,r):l(s,r+es);return n&&(n[0]=(a>o?f-c:h-f)/es,n[1]=(a>o?h-f:f-c)/es),un(.08,c*(1-un(a,o))+h*Pi(a,o)+ne(a-o)*f)}function ya(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Un(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of Z8)s!==i&&ne(t-s.x)<1.25*s.w&&ne(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=un(n,Un(s,t-s.x,e-s.y)));return n}var Z8=worlds.filter(i=>i.type==="ridge"),J8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function $8(i,t,e,n){let s=n?32:8,r=s+1,a=h1/s,o=t*h1,l=e*h1,c=[],h=[],f=[],u=[],[d,p,g]=J8[i.biome].map(En),b=En(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Tt,T=-10;for(let x=0;x<=s;x++)for(let _=0;_<=s;_++){let S=o+_*a,w=l+x*a,A=coastDistance(i,S,w),I=T0(i,S,w,A);T=un(T,I);let z=.5+.27*Pt(S*.013+i.id)*Bt(w*.011)+.19*Pt(S*.024-w*.018);m.copy(d).lerp(p,z).lerp(g,he((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(En("#e8faff"),he((I-322)/84));let E=$i(i,S,w);if(m.lerp(E.stone,E.power*(.24+.23*z)).multiplyScalar(1-.67*E.dark),E.red>.01&&m.lerp(E.glow,.3*E.red*he((Pt(S*.031+Pt(.019*w)+w*.023)-.88)*9)),m.lerp(b,1-he((A-32)/41)),c.push(S,I,w),h.push(m.r,m.g,m.b),f.push(A,i.paving+(fe?d1(i)?8:E0(i)?16:0:0)),_&&x){let R=_+x*r;u.push(R-r-1,R-1,R,R,R-r,R-r-1)}}if(T<=0)return null;for(let x=0;x<s;x++)for(let[_,S]of[[x,1],[x*r,r],[s*r+x,1],[x*r+s,r]]){let w=c.length/3;for(let A of[_,_+S])c.push(c[3*A],c[3*A+1]-110,c[3*A+2]),h.push(...h.slice(A*3,A*3+3)),f.push(f[A*2],f[A*2+1]);u.push(_,_+S,w,w,w+1,_+S)}let y=new Pe;for(let[x,_,S]of[["position",c,3],["color",h,3],["uv",f,2]])y.setAttribute(x,new Qt(_,S));y.setIndex(u),y.computeVertexNormals();let v=ba;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let x=document.createElement("canvas");x.width=x.height=n?384:96;let _=x.getContext("2d");_.scale(x.width/384,x.width/384),_.translate(-o,-l),_.lineWidth=11,_.strokeStyle="white",drawRoutes(_,i),v=ba.clone(),v.onBeforeCompile=ba.onBeforeCompile;let S=new Fi(x);S.flipY=!1,v.userData={routes:S,cell:new ie(o,l)}}let M=new le(y,v);return M.receiveShadow=n,M}function Q8(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;if(fe)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);else{da(i,En,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let l=0;l<10;l++)r();return}for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,f=(l%2?1:3.6)*s,u=[a+Bt(c)*h*.54,o+f,n+Pt(c)*h*.54],d=[a+Bt(c)*h,o+f-3.8*s,n+Pt(c)*h];for(let p of[-1,1]){let g=[u[0]-Pt(c)*p*1.7*s,u[1]-1.3*s,u[2]+Bt(c)*p*1.7*s],b=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],u,g,b),i.tri(g,u,d,b);for(let m=1;m<8;m++){let T=m/8,y=p*s*(1.2+1.45*Pt(T*ii)),v=(M,x,_)=>[a+Bt(c)*M*h-Pt(c)*x,o+f*Pt(M*ii)-_*s+M*(f-3.8*s),n+Pt(c)*M*h+Bt(c)*x];i.tri(v(T-.09,0,0),v(T+.09,0,0),v(T+.16,y,2+Pt(m)*.5),b)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+Bt(l*2)*s,o-s,n+Pt(l*2)*s,s,s,s)}function v0(i,t,e,n,s,r){let[a,,o,l]=gs(t);i.blocks.push([e,s,7*r+1]);let c=(h,f,u,d,p,g,b,m)=>i.part(h,f,e+u*r,n+d*r,s+p*r,g*r,b*r,m*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<qn;h+=ii/4)c("cylinder","#283549",4*Bt(h),39,4*Pt(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function K8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":v0(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<qn;c+=ii/4)i.bar("#51cfee",[e+Bt(c)*o,l+11,s+Pt(c)*o],[e+Bt(c)*(o+6),l-2,s+Pt(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<qn;l+=ii/16){let c=e+Pt(l+.1)*o,h=s+Bt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=ii/8;a<qn;a+=ii/4){let o=e+Pt(a)*51,l=s+Bt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}v0(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*qn/36+.039*Pt(c+o),f=[76,58,41,31,24,15,0][o]*(1+.083*Bt(h*7)+.076*Pt(h*5+o*.61));l.push([e+Pt(h)*f,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Bt(h)*f])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],f=a[o-1][c],u=a[o][c],d=a[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,f,d,p),o<6&&i.tri(f,u,d,p),o<5&&l%9===3){let g=(b,m,T)=>[b[0]+(m[0]-b[0])*T,b[1]+.85,b[2]+(m[2]-b[2])*T];i.bar("#fc531f",g(h,f,.5),g(d,u,.5),.92),i.bar("#ffb938",g(h,f,.5),g(d,u,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+Pt(o)*7,8+o,10+o,9+o);break}case"pine":v0(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?Bt(o*2)*48:0),c=s+(o?Pt(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&ui(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],f=["clump:"+(a?"aspen":l?"blossom":o?"pine":"oak"),a?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],u=(m,T,y,v,M)=>fe?(i.photo??=[]).push([f[0],...m,[T/25,y/19,v/25],M,f[1]]):c7(i,h,...m,T,y,v,M,!0,l),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let T=m*2.4+t.id,y=Bt(T),v=Pt(T),M=o?35-m*2:32+6*Pt(m*7),x=a?48+Pt(m)*15:o?44+m*6:55+m*3,_=[e+y*13,n+6,s+v*13],S=[e+y*M*.64,n+x-15,s+v*M*.64],w=[e+y*M,n+x,s+v*M];if(i.bar(c,[e,n+19,s],_,4),i.bar(c,_,[e+y*30,n-6,s+v*30],2.5),i.bar(c,m<4?p:g,S,3.7),i.bar(c,S,w,2.4),u(w,25,o?10:16,23,T),a||!o&&m%2===0){let A=[w[0]+v*9,w[1]-22-m,w[2]-y*9];i.bar(c,w,A,.44),i.part("round",a?"#ff6d39":"#fff490",...A,1.3,3,1.3)}}let b=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,b,4),u(b,o?15:32,19,28,t.id);break}default:ui(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function t7(i,t,e,n,s,r,a){if(fe){for(let o=0;o<253;o++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(Pt(t*3.1+n))),t*1.7+n]);return}da(i,En,"sakura",0,a,[t,e,n],s*.88,Math.floor(100*r()));for(let o=1;o<253;o++)r()}function e7(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function n7(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function _0(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function sp(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+Bt(l)*4*s,h=n+Pt(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function tp(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Bt(a),e+16.6*s,n+5*s*Pt(a),1.2*s,s,1.2*s)}function i7(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ui(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):n7(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])e7(i,l,Un(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,f=8*Pt(.04*h)+l*(10+r()*3),u=Un(t,f,h);i.part("box","#654353",f,u+2,h,.75,6,.75),i.part("box","#ffad46",f,u+5,h,1.7,2,1.7),i.part("roof","#224055",f,u+6.6,h,2.1,1.4,2.1),c%3===0&&t7(i,f+17*l,u,h,1.12,r,!0)}}else if(o==="sky"){ui(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*qn/16,h=e+Bt(c)*29,f=s+Pt(c)*29,u=l%4?24:37;i.part("cylinder","#fff1cb",h,n+u/2-4,f,2.6,u+8,2.6),i.part("cylinder","#d79842",h,n+u,f,3.4,3,3.4),i.part("cone","#158b9b",h,n+u+8,f,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){tp(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)tp(i,e+Bt(l)*40,n,s+Pt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*qn/8,h=e+Bt(c)*32,f=s+Pt(c)*32;sp(i,h,n,f,2.1,r),i.part("cylinder","#e6c087",h,n+8,f,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+Pt(l*2.4)*l*4,h=s+Bt(l*2.4)*l*4,f=100-l*6;_0(i,c,n-3,h,f,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,f*.18])}else return!1;return!0}var kr=Sa.clone();kr.onBeforeCompile=i=>{i.uniforms.breeze=wa,i.uniforms.washMap=Ta,i.uniforms.guard=_a,i.uniforms.focus=gc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vec3 origin=instanceMatrix[3].xyz;
  float gust=sin(breeze*1.9+origin.z*.127+origin.x*.18+position.y*.15);
  float bark=max(0.,position.y);
  transformed.x+=gust*min(.84,position.y*.045)*(1.+instanceColor.g);
  transformed.x+=instanceColor.r*min(4.,bark*.16)*sin(bark*.32+origin.x);
  transformed.y+=instanceColor.b*sin(breeze*2.2+origin.z)*min(1.4,bark*.065);
  transformed.xz*=1.-.24*instanceColor.r;
  transformed.z+=sin(1.4*breeze+origin.x*.11)*position.y*.018;
  foliage=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 `),i.vertexShader=i.vertexShader.replace("#include <color_vertex>",`
  vColor.xyz=color.xyz;
  float canopy=smoothstep(0.,8.,position.y);
  vColor.xyz=mix(vColor.xyz,vec3(.15,.63,.75),instanceColor.g*.25*canopy);
  vColor.xyz=mix(vColor.xyz,vec3(.9,.29,.47),instanceColor.b*.29*canopy);
  vColor.xyz*=vec3(1.)-instanceColor.r*vec3(.68,.82,.73);
 `),i.fragmentShader=`uniform sampler2D washMap; varying vec3 foliage; uniform vec3 guard,focus;
`+i.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 r=focus-cameraPosition,rel=foliage-cameraPosition;
 float d=dot(rel,r)/max(dot(r,r),.001);
 if(d<1.&&length(rel-d*r)<5.5)discard;
 vec2 stroke=foliage.xy+vec2(.71,.31)*foliage.z;
 vec4 leaves=texture2D(washMap,stroke*vec2(.026,.048));
 float daub=dot(leaves,vec4(.34,.35,.23,.08));
 float tilt=sin(stroke.x*1.6+stroke.y*.65+leaves.r*4.);
 float sunspot=smoothstep(.61,.69,daub+.04*tilt);
 float pool=smoothstep(.32,.47,daub);
 diffuseColor.rgb*=vec3(.73,.68,.87)+pool*vec3(.34,.39,.24)+sunspot*vec3(.34,.33,.15);
 diffuseColor.rgb+=vec3(.11,.088,.03)*sunspot;
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};fe&&(kr.onBeforeCompile=Ma.greens());var Lr=kr.clone();fe&&(Lr.onBeforeCompile=Ma.greens(!0),Lr.customProgramCacheKey=()=>"photo-sprigs",Lr.map=F2,Lr.alphaTest=.42);var d1=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",E0=i=>!d1(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),mc=fe?Lr.clone():null;fe&&(mc.alphaTest=0,mc.onBeforeCompile=Lr.onBeforeCompile,mc.customProgramCacheKey=()=>"solid-plant");var s7=[.62,.58,.2],r7=[.36,.6,.56];function o7(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return e1("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return e1(i,s,e,t);if(i==="sakura")return pi("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return pi("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return pi("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return pi("spread",s,e,{size:.92,tint:s7,dye:!0,flat:.36});if(i==="marsh")return pi("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return pi("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return pi("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return pi(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function rp(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;Ir.has(a)||Ir.set(a,s==="coconut"?e1("palm",34,e):s==="rush"?a1(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?a1(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?O2(s.slice(6),e,r[0][6]):pi(s,21,e,{tint:"#fff2f5"}));let o=new Ha(Ir.get(a),s==="coconut"?mc:Lr,r.length);r.forEach(([,l,c,h,f,u],d)=>{Dn.position.set(l,c,h),Dn.rotation.set(0,u,0),Array.isArray(f)?Dn.scale.set(...f):Dn.scale.setScalar(f),Dn.updateMatrix(),o.setMatrixAt(d,Dn.matrix)}),o.instanceColor=new Jr(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function a7(i,t){let e=d1(i),n=E0(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return a1(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var Ir=new Map;function c7(i,t,e,n,s,r,a,o,l,c,h=!1){da(i,En,h?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(l*51),t,!0)}function l7(i,t,e,n,s=0){let r=new si,a=i==="spore",o=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let l=i==="tundra";for(let c=0;c<4;c++){let h=(l?4:18)*(1-c*.19);r.part("cliff",l?"#71b4db":"#b74629",c*2,h*.39,Pt(c)*3,3,h,3,c),r.part("cliff",l?"#effbff":"#f78d51",c*2,h*.89,Pt(c)*3,2.56,h*.18,2.6,c)}}else if(i==="prairie")for(let l=0;l<9;l++){let c=Bt(l*2.4)*2,h=Pt(l*2.4)*2,f=1+e()*3;r.tri([c-.25,-1,h],[c+.25,-1,h+.3],[c+1,f,h],"#bb8c29"),r.part("ball","#ffda78",c+1,f,h,.25,.96,.29)}else if(o){let l=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",l,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Bt(c)*5,1,Pt(c)*5,2,4*e(),3)}else if(i==="crystal"){if(_0(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let l=0;l<5;l++)_0(r,Bt(l)*4,-2,Pt(l)*4,7+e()*9,l%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let l of[-1,1])r.bar("#379851",[0,4+l,0],[4*l,6+l,0],1),r.bar("#61b356",[4*l,6+l,0],[4*l,11+l,0],1),r.part("round","#fd5866",4*l,11+l,0,1.1,.92,1.25)}else if(i==="coral"&&n)sp(r,0,0,0,1.5,e);else if(a){let l=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",l,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let h=c*2.4,f=2+e()*5;r.part("ball","#ffedc3",Bt(h)*f,14+4.85*M0(1-f*f/64),Pt(h)*f,1,.45,1)}}}else da(r,En,i,t,n,[0,0,0],1,s);return r.finish(kr).geometry}function f7(i,t){let e=new si,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,f=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,f,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,f=1.32-t()*.64,u=Pt(c);for(let d=0;d<5;d++){let p=d*qn/5;e.tri([h,f,u],[h+Bt(p)*.48,f+.35,u+Pt(p)*.48],[h+Bt(p+1)*.5,f+.22,u+Pt(p+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,f+.12,u],[h+.17,f+.12,u+.08],[h,f+.37,u+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,f=t()*qn,u=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,u,u*.61,u*.81,f);else{let d=Bt(f)*u,p=Pt(f)*u,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-p],[c+p*.5,.12,h-d*.5],[c+d,.06,h+p],g),e.tri([c-d,.06,h-p],[c-p*.5,.07,h+d*.5],[c+d,.06,h+p],g)}}return e.finish(kr).geometry}function h7(i,t){let e=new si;return da(e,En,i,0,t),e.finish(kr).geometry}function ep(i,t,e,n){let s=n===3,r=s?48:144,a=fe&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],h=[],f=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),u=s?f||i.type==="snow"?33:115:f?7:i.type==="forest"?30:16;for(let x=0;x<u;x++){let _=(t+l())*r,S=(e+l())*r,w=.65+l()*.86,A=l()*qn,I=Pt(_*.015+i.id)*Bt(S*.012)+.41*Pt(S*.027+_*.023);if(I<-.53||coastDistance(i,_,S)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&ne(_)>26&&ne(_)<171&&ne(S)<181||roadDistance(i,_,S)<(s?5.5:15)||i.districts.some(D=>{let F=_-D.x,U=S-D.z;if(D.kind==="ward")return ne(F*D.dz-U*D.dx)<40&&ne(F*D.dx+U*D.dz)<D.end/2+23;if(!s&&D.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&ne(_)<183&&ne(S)<189)return!0;if(D.kind==="capital")return ne(F)<212&&ne(U)<212||ne(F)<46&&U>0&&U<320;if(D.kind==="town"||D.kind==="port"){let k=D.kind==="town"?148:122;if(ne(F)<k&&ne(U)<70||ne(U)<k&&ne(F)<70)return!0}return["port","manor","farm"].includes(D.kind)?ne(F)<94&&ne(U)<106:s?D.kind==="town"&&ne(F)<69&&ne(U)<69:F*F+U*U<(D.kind==="town"?100:120)**2||ne(F)<34&&U>0&&U<211}))continue;let E=n===0?T0(i,_,S,coastDistance(i,_,S)):Un(i,_,S,a);Dn.position.set(_,E,S),Dn.rotation.set(0,A,0);let R=w*(s?.91:1.02+.42*I);Dn.scale.set(R,R*(s?1:1.1+.25*Pt(_)),R);let L=$i(i,_,S);if(h.push(L.dark,L.magic,L.play),Dn.scale.y*=1+.32*L.magic+.29*L.dark,Dn.updateMatrix(),a){let D=Dn.matrix.elements;D[1]=D[0]*a[0]+D[2]*a[1],D[9]=D[8]*a[0]+D[10]*a[1]}c.push(...Dn.matrix.elements)}if(!c.length)return null;let d=$i(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",b=fe&&d1(i),m=fe&&E0(i),T=fe||s||p||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,y=a?i.biome+":"+i.style+":under"+o+":"+b+":"+m:p?g+n+(b?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+T+(b?"ice":m?"dry":"");if(fe&&!Ir.has(y)){let x=n===2,_=p&&b&&g!=="thorn"?pi("pine",61,x,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?pi("bare",91,x,{size:.95}):g==="candy"?pi("blossom",37,x,{size:1.05}):m?pi("spread",53,x,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):pi("ash",53,x,{size:.95,tint:r7,dye:!0}):s?a7(i,o):o7(i.biome,i.style,x,b);_&&Ir.set(y,_)}Ir.has(y)||Ir.set(y,p?h7(g,n===2):s?f7(i,rand(571)):l7(i.biome,i.style,rand(159+i.style),n===2,T));let v=Ir.get(y),M=new Ha(v,v.userData.solidPlant?mc:v.userData.photo?Lr:v.attributes.uv?f0(kr):kr,c.length/16);return M.instanceMatrix.array.set(c),M.instanceColor=new Jr(new Float32Array(h),3),M.castShadow=n===2,M.receiveShadow=n>=2,M}function u7(i){let t=[],e=new si,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let f=h*2.4+i.id*.37,u=.21+n()*.61,d=Bt(f)*i.w*u,p=Pt(f)*i.h*u;h||(d=-Pi(451,i.w*.23),p=-Pi(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(I=>Ls(d-I.x,p-I.z)<450)||roadDistance(i,d,p)<360)continue;let b=Pi(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],T=s||i.biome==="tundra"||m==="horn"&&b>470&&i.relief==="cordillera",y=Pi(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(I=>(Ls(d-I.x,p-I.z)-(I.kind==="capital"?275:165))*.72),b*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*qn,M=n()*.44-.22,x=n()*qn,_=Un(i,d,p)+b*.9,S={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],w=[],A=18;t.push([d,p,y*(m==="spine"?.36:.68)+2]);for(let I=0;I<S.length;I++){let z=[],E=[0,.15,.36,.56,.75,.9,.97,1][I];for(let R=0;R<A;R++){let L=R*qn/A,D=.14*Pt(5*L+v+E)+.095*Bt(8*L-2*E)+.11*Pt(3*L+v),F=S[I]*(.94+D+.05*n()),U=y*(F*Bt(L)+E*M),k=y*F*Pt(L)*(m==="spine"?.5:.87),C=d+U*Bt(x)-k*Pt(x),O=p+k*Bt(x)+U*Pt(x),N=_-b*(1-E)*.93;I?I<7&&(N+=b*((n()-.5)*.072+.09*D+.038*Pt(4*L+v))):N=Math.min(N,Un(i,C,O))-32,m==="caldera"&&I>5&&(N-=b*(I===6?.17:.26)),z.push([C,N,O])}if(I===1)for(let[R,,L]of z)t.push([d+.89*(R-d),p+.89*(L-p),y*.25+2]);w.push(z)}for(let I=1;I<w.length;I++)for(let z=0;z<A;z++){let E=(z+1)%A,R=w[I-1][z],L=w[I-1][E],D=w[I][E],F=w[I][z],U=I/7,k=.5+.5*Bt(5*z+v),C=En(r).clone().lerp(En(a),.24+.46*U+.25*k);m==="mesa"&&C.multiplyScalar(I%2?.97:.71),T?C.lerp(En("#f1f9ff"),he((U-.53+.23*Bt(3*z+v))*3.8)):m==="caldera"&&I>5?C.lerp(En("#ff6225"),I===7?.94:.35):m!=="horn"&&m!=="spine"&&C.lerp(En(o),he((U-.72)*3.9)*.84),e.tri(R,F,L,C),I<7&&e.tri(L,F,D,C)}}if(!e.p.length)return null;let c=e.finish(w0);return c.userData.blocks=t,c.castShadow=!1,c}function y0(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,f=l?2:s.paving===0?1:6,u=12/f;for(let d=0;d<2;d++){let p=(g,b)=>{let m=t+(d?g:b),T=e+(d?b:g);return[m,n(m,T)+.105,T]};for(let g=-c/2;g<c/2;g++){let b=g*h;if(!(d&&ne(b+h/2)<5))for(let m=0;m<f;m++){let T=m*u-6,y=f>2&&(m===0||m===f-1)?o:(m+g)%3?r:a,v=b+h-(l?.15:.04),M=p(b,T),x=p(v,T),_=p(v,T+u-.04),S=p(b,T+u-.04);i.tri(M,x,_,y),i.tri(_,S,M,y)}}}}function d7(i,t,e,n){let s=new si,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>Un(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(i.alien?m2(s,i,l,h,c):i7(s,i,l,h,c,r,n)||K8(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ui(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let f=i.type==="sakura"?2:3;for(let u of[-1,1])for(let d=0;d<f;d++){let p=u*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(l1(s,i,p,g,a,rand(32191+i.id*179+d*691+u),n),n&&y0(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let f=0;f<2;f++){let u=37-36*f;for(let d=-10;d<10;d++){let p=d*2,g=h+22+.032*p*p;if(s.bar("#623944",[p,g,u],[p+2,h+22+.032*(p+2)**2,u],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,u,.8,1.17,.8);for(let b of[-1,1])s.part("cylinder","#722934",p,g-1.3+b,u,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,u,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?Z2(s,i,t,a,r,n,l1,y0):t.kind==="ward"?$2(s,i,t,a,n):t.kind==="town"?(l1(s,i,t.x,t.z,a,r,n),n&&y0(s,t.x,t.z,a,i)):Q2(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Dr);if(o.userData.blocks=s.blocks,fe&&rp(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new si;if(!v2(c,i,t,l))continue;let h=c.finish(Dr);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(Dr);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function p7(i,t,e){let n=new si,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,f=(e+s())*144,u=coastDistance(i,h,f);if(u<1||u>68||i.port&&ne(h-i.port.x)<26&&ne(f-i.port.shore)<130||roadDistance(i,h,f)<14)continue;let d=Un(i,h,f),p=$i(i,h,f),g=Pt(h*.044+i.id)+Bt(f*.059);if(g>.73||r&&s()<.37){let b=.45+s()*1.34;for(let m=0;m<5;m++){let T=h+Pt(m*2.4)*m*b,y=f+Bt(m*2.4)*m*b,v=Un(i,T,y),M=(2.1-.39*m)*b;n.part("ball",m%2?"#807976":o,T,v-.16,y,M,.58*M,.74*M,m),r&&n.part("ball","#e5faff",T,v+.19*M,y,M*.95,.46*M,.72*M,m)}}else if(u>27&&!r&&!a){if(u>42&&s()<.15&&["palm","coral"].includes(i.biome))if(fe){(n.photo??=[]).push(["coconut",h,d,f,.56,g*4]);for(let m=0;m<10;m++)s()}else Q8(n,h,d,f,.72,s);fe&&(n.photo??=[]).push([i.wet?"rush":"dune",h,d,f,.82+g*.09,h+f]);let b=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let T=m*2.4,y=h+2.8*Pt(T)*s(),v=f+2.8*Bt(T)*s(),M=d+1+s()*2.2;fe||n.tri([y-.26,d-.52,v],[y+.21,d-.5,v+.15],[y+2*Pt(T),M,v+Bt(T)],m%4?b:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,h+Pt(m*3)*2,d+2.16,f+Bt(m*3)*2,.46,.44,.42)}else if(u>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,f-1],[h+3,d+.19,f+1],.43),n.bar("#bb9465",[h,d+.21,f],[h-1,d+.54,f+2],.25);else if(u<26&&!r){let b=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let T=m*qn/5;n.tri([h-.19*Bt(T),d+.1,f+.19*Pt(T)],[h+.19*Bt(T),d+.12,f-.19*Pt(T)],[h+Pt(T)*.85,d+.11,f+Bt(T)*.85],b)}n.part("ball",b,h,d+.09,f,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(Dr);return fe&&rp(l,n,!1),l.castShadow=!1,l}function m7(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&Ls(n-o,s-l)<20)){n=o,s=l;for(let h of worlds){let m=function(x,_){if(!g.has(x)){let S=_();g.set(x,S),S&&(S.position.set(h.x,0,h.y),i.add(S))}return b.add(x),g.get(x)},y=function(x,_,S){let w=Math.floor((f-_)/x),A=Math.floor((f+_)/x),I=Math.floor((u-_)/x),z=Math.floor((u+_)/x);for(let E=w;E<=A;E++)for(let R=I;R<=z;R++){let L=(E+.5)*x,D=(R+.5)*x,F=Ls(L-f,D-u);F>_||ne(L)>1.25*h.w+x||ne(D)>1.25*h.h+x||S(E,R,F)}},f=o-h.x,u=l-h.y,d=e.get(h);if(ne(f)>1.25*h.w+2900||ne(u)>1.25*h.h+2900){if(d){for(let x of d.parts.values())r(x);e.delete(h)}continue}planRoads(h);let p=d||{parts:new Map,blocks:[]},g=p.parts,b=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(h,p);let T=m("p",()=>u7(h));if(T)for(let x of T.userData.blocks)ne(f-x[0])<510&&ne(u-x[1])<510&&p.blocks.push(x);for(let x=0;x<h.districts.length;x++){let _=h.districts[x],S=Ls(f-_.x,u-_.z);if(S>(_.kind==="ward"?1320:2300))continue;let w=S<(_.kind==="capital"?525:390),A=m("s"+x+":"+w,()=>d7(h,_,x,w));w&&p.blocks.push(...A.userData.blocks),A.userData.fleet&&p.fleet.push(...A.userData.fleet),A.userData.rotor&&p.rotors.push(A.userData.rotor)}y(h1,2620,(x,_,S)=>{let w=S<645;m("g"+x+":"+_+":"+w,()=>$8(h,x,_,w))});let v=t.mode==="lite",M=t.mode==="ultra";y(144,v?650:M?1030:870,(x,_,S)=>{let w=S<(v?105:M?225:160)?2:0;m("t"+x+":"+_+":"+w,()=>ep(h,x,_,w))}),ne(coastDistance(h,f,u))<510&&y(144,335,(x,_)=>m("beach"+x+":"+_,()=>p7(h,x,_))),y(48,v?74:M?142:113,(x,_)=>m("f"+x+":"+_,()=>ep(h,x,_,3)));for(let[x,_]of g)b.has(x)||(r(_),g.delete(x))}}}return{nearby:e,stream:a}}var g7=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function x7(i){let t=new jt,e=[],n=new Ri;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let M=new Ri;M.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),M.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),M.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let _=0;_<5;_++)M.part("ball","#ffe69e",(3+2*_)*v,.11*_,-2+.5*_,.63,.26,1.2);let x=M.finish();x.position.x=1.4*v,t.add(x),e.push(x)}t.add(n.finish()),i.add(t);let s=new jt,r=new Ri,a=new Ri;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let M of[-1,1])r.part("cliff","#318579",4*v,3,2.35*M,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=ip.clone();for(let v of[s,t])v.traverse(M=>{M.isMesh&&(M.material=l)});let c=rand(4841),h=430,f=new Pe,u=new sn(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);f.setAttribute("position",u);let p=new $r(f,new xr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},b=(v,M)=>v-M*Math.floor(v/M)-M*.5,m=-9999,T=0,y=!1;return(v,M,x,_,S,w,A)=>{let I=w.power*A;l.color.setRGB(1,1,1).lerp(w.stone,.73*I),l.emissive.copy(w.glow).multiplyScalar(.057*I);let z=M?.type;if(s.visible=["pine","forest","spore","cactus"].includes(z),s.visible){let C=v*.21,O=22+4*Bt(C),N=103+4*Pt(C);s.position.set(M.x+O,Un(M,O,N),M.y+N),s.rotation.y=.28+.15*Pt(C),o.rotation.z=.24+.36*Pt(v*.8),o.rotation.x=.17*Bt(C)}Ls(x-m,S-T)>330&&(m=x,T=S,y=!M);let E=v*.19,R=m+Pt(E)*84,L=T-(y?142:34)-Bt(E)*56,D=islandAt(R,L),F=1-he((Ls(R-x,L-S)-58)/48),U=y?4+8*Pt(2*E)+F*(_+52):_+55+13*Pt(E);if(t.position.set(R,un(U,D?Un(D,R-D.x,L-D.y)+35:0),L),t.rotation.set(.09*Bt(2*E),-ii/2-E,.17*Pt(E),"YXZ"),e[0].rotation.z=Pt(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[z]||I>.015,!p.visible)return;p.material.opacity=g[z]?.84:I*.83,p.material.size=.33+.24*w.magic*A,p.material.color.setHex(g[z]||16772524).lerp(w.glow,I);let k=["snow","sakura","sky","crystal"].includes(z);for(let C=0;C<h;C++){let[O,N,W]=d[C],P=1.2+I*3.4;u.setXYZ(C,x+b(O-x+Pt(v+C)*P+v*2,86),_+14+b(N-_+v*(k?-3:2)+I*Pt(v*.81+C)*3,48),S+b(W-S+Bt(v+C)*P,86))}u.needsUpdate=!0}}var u1=`
uniform float t,dusk,night,storm,curtain,bow,veil,fogfall,gloom,spell,ember,joy;
uniform vec3 realmSky,solar,luna;
uniform vec3 horizonTint,zenith;
float hash21(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float brush(vec2 p){
 vec2 u=fract(p),i=floor(p);u=u*u*(3.-2.*u);
 return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),u.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),u.x),u.y);
}
`,v7=u1+`
uniform sampler2D grain,cloudRoll;
varying vec3 world;
void main(){
 vec3 rd=normalize(world-cameraPosition);
 float h=max(.0,rd.y);
 vec3 disk=solar;
 float sun=max(dot(rd,disk),0.);
 vec3 blue=mix(vec3(.13,.59,.94),vec3(.042,.24,.66),smoothstep(.18,.88,h));
 vec3 pink=mix(vec3(.98,.40,.42),vec3(.20,.16,.52),smoothstep(.07,.52,h));
 vec3 sky=mix(mix(blue,pink,dusk),vec3(.028,.048,.16),night);
 vec3 col=mix(horizonTint,mix(sky,zenith,veil),smoothstep(-.05,.38,h));
 // Broad twilight belt and a warmer strip below the clouds.
 float facing=max(0.,dot(normalize(rd.xz+vec2(.00001)),normalize(solar.xz)));
 float belt=exp(-6.2*abs(rd.y-.055));
 vec3 twilight=mix(vec3(.89,.37,.54),vec3(1.,.73,.29),pow(facing,6.));
 col=mix(col,twilight,belt*dusk*.89*(1.-storm));
 vec2 dome=rd.xz/(1.+h);
 if(night>.005){
  // The dust lane drifts with the star field, behind the cloud deck.
  float a=t*.0016;
  vec2 st=mat2(cos(a),sin(a),-sin(a),cos(a))*dome;
  vec4 dust=texture2D(grain,st*.87);
  float band=st.x+.38*st.y-.11+.092*(dust.x-.5);
  float nebula=exp(-18.*abs(band))*(.18+dust.y*.53+dust.z*.26);
  vec2 uv=st*168.;
  vec2 id=floor(uv);
  float f=hash21(id);
  vec2 star=fract(uv)-.2-.6*vec2(hash21(id+2.),hash21(id+8.));
  float dotLight=step(.981-.16*nebula,f)*(1.-smoothstep(.0,.155,length(star)));
  float sparkle=step(.9986,f)*exp(-31.*(min(abs(star.x),abs(star.y))+dot(star,star)*.41));
  vec3 glow=mix(vec3(.41,.79,1.),vec3(1.,.81,.54),hash21(id+20.));
  vec3 field=glow*(dotLight+.85*sparkle)*(.82+.18*sin(f*500.+t*2.));
  field+=nebula*mix(vec3(.13,.26,.51),vec3(.45,.16,.42),dust.x);
  float flight=mod(t,17.)*.85;
  vec2 trail=st-vec2(.35-hash21(vec2(floor(t/17.),4.))*.55,-.49);
  trail=mat2(.87,.49,-.49,.87)*trail;
  float along=.29*flight-trail.x;
  field+=vec3(.71,.92,1.)*(1.-smoothstep(.65,1.,flight))*smoothstep(.0,.19,flight)*
   step(0.,along)*exp(-max(0.,along)*23.-abs(trail.y)*650.);
  col+=night*(1.-veil)*smoothstep(.035,.25,h)*field;
  float lunar=length(rd-luna);
  vec2 face=(rd.xy-luna.xy)*5.;
  float maria=dot(texture2D(grain,face),vec4(.48,.3,.17,.05));
  float lightSide=smoothstep(.046,.052,length(rd-luna+vec3(.047,-.014,0.)));
  vec3 rock=mix(vec3(.16,.24,.37),vec3(.99,.975,.86),lightSide)*(.78+.41*maria);
  float moonlight=night*(1.-storm)*(1.-gloom);
  col+=vec3(.38,.6,.91)*exp(-12.*lunar)*moonlight;
  col=mix(col,rock,moonlight*(1.-smoothstep(.056,.059,lunar)));
 }
 if(curtain>.005){
  // Folded luminous ribbons in the polar sky.
  vec2 u=rd.xz/max(.13,h+.16);
  float w=u.x+.75*u.y;
  float b=h-.26-.095*sin(2.*w+t*.24)-.04*sin(4.8*w-t*.16);
  float glow=smoothstep(-.018,.02,b)*exp(-7.*max(.0,b))+.32*smoothstep(.1,.14,b)*exp(-5.*max(.0,b-.14));
  col+=curtain*smoothstep(.045,.2,h)*glow*mix(vec3(.02,.98,.74),vec3(.54,.13,.8),smoothstep(.02,.19,b))*(.48+.47*brush(vec2(56.*w+t,t*.2)));
 }
 // Wind-sheared cirrus above lower sunlit cloud banks. Two displaced
 // samples shade the leeward edges without a per-pixel volume march.
 vec2 proj=rd.xz/(h+.17);
 vec2 high=proj*vec2(.11,.64)+t*vec2(.0027,.001);
 vec4 silk=texture2D(grain,high);
 float haze=smoothstep(.49,.78,dot(silk,vec4(.4,.3,.2,.1)))*smoothstep(.05,.43,h);
 col=mix(col,mix(vec3(1.,.96,.93),horizonTint,night),haze*.53);
 vec2 q=proj*vec2(.144,.17)+t*vec2(.0011,.00034)+cameraPosition.xz*.000055;
 vec4 cells=texture2D(grain,q);
 q+=.029*(cells.gb-.5);
 vec4 mass=texture2D(grain,q),rim=texture2D(grain,q+vec2(.006,-.008));
 vec4 weights=vec4(.51,.27,.15,.07);
 vec4 fine=texture2D(grain,q*5.3+vec2(t*.00051,0.));
 float lace=dot(fine-.5,vec4(.09,.06,.05,.04));
 float density=lace+dot(mass,weights)+storm*.31+.08*(1.-h)-.085*h;
 float cover=smoothstep(.527,.555,density)*smoothstep(.02,.145,h);
 float shadow=smoothstep(.53,.85,density+dot(rim-mass,weights)*1.42+.5*lace);
 vec3 white=mix(vec3(1.,.994,.946),vec3(1.,.68,.46),dusk);
 vec3 grey=mix(vec3(.64,.79,.92),vec3(.54,.36,.58),dusk);
 // Three paint values for the tall sun-facing banks and cool lower shelf.
 shadow=.41*shadow+.32*smoothstep(.18,.26,shadow)+.27*smoothstep(.59,.68,shadow);
 vec3 vapor=mix(white,grey,shadow);
 vapor+=vec3(.09,.058,.019)*smoothstep(.61,.83,fine.r)*(1.-night);
 vapor=mix(vapor,vec3(.27,.37,.51)+.33*(1.-shadow),storm);
 vapor=mix(vapor,vec3(.12,.16,.29)+.12*(1.-shadow),night);
 vapor+=vec3(.22,.15,.08)*pow(sun,6.)*(1.-storm)*(1.-night)*(1.-shadow);
 vec3 warm=mix(vec3(1.,.94,.74),vec3(1.,.51,.18),dusk);
 float beam=length(rd-solar);
 float falloff=(1.-storm)*(1.-night);
 float silver=smoothstep(.48,.55,density)*(1.-smoothstep(.55,.64,density));
 vapor+=warm*(.08+.48*dusk)*silver*pow(sun,3.)*falloff;
 vapor=mix(vapor,vec3(.92,.29,.29)+.24*shadow,dusk*(1.-storm)*.41*(1.-h));
 col=mix(col,vapor,cover*.98);
 // A lower layer of cumulus rises out of the haze. The azimuth wraps
 // without a seam and the view is independent of the camera's pitch.
 if(h<.53){
  float az=atan(rd.x,rd.z)*.15915494+.5;
  vec2 coord=vec2(az+t*.00086,(h+.036)*1.81);
  vec4 bank=textureLod(cloudRoll,coord+vec2(.0017,.005)*(fine.rg-.5),.45);
  float shade=bank.r;
  vec3 under=mix(vec3(.51,.69,.89),vec3(.98,1.,.99),shade);
  under+=vec3(.09,.064,.032)*bank.g;
  under=mix(under,mix(vec3(.45,.28,.55),vec3(1.,.76,.54),shade),dusk);
  under=mix(under,mix(vec3(.16,.24,.39),vec3(.57,.67,.77),shade),storm);
  under=mix(under,mix(vec3(.075,.105,.231),vec3(.3,.41,.64),shade),night);
  under=mix(under,horizonTint,1.-smoothstep(.01,.15,h));
  col=mix(col,under,bank.a*smoothstep(.005,.09,h)*(.88-.3*night));
 }
 vec2 shaftUV=(dome-solar.xz/(1.+solar.y))/max(.018,beam);
 float shafts=dot(texture2D(grain,shaftUV*vec2(.96,.32)+t*.002),vec4(.48,.3,.15,.07));
 col+=warm*falloff*((.35+.3*dusk)*exp(-beam*4.)+.16*shafts*shafts*pow(sun,3.))*(1.-.88*cover);
 float diskEdge=1.-smoothstep(.04,.044,beam);
 col=mix(col,vec3(1.,.98,.81),falloff*diskEdge*(1.-.86*cover));
 if(bow>.001){
  float arc=length(rd-vec3(.05,-.14,-.98));
  vec3 spectrum=.51+.48*cos((arc-.58)*47.+vec3(0.,2.1,4.2));
  col+=bow*.28*spectrum*(1.-smoothstep(.03,.061,abs(arc-.54)))*smoothstep(-.1,.12,h);
 }
 float aura=clamp(gloom*.88+spell*.54,0.,.95);
 vec3 shaded=mix(horizonTint,realmSky,smoothstep(.0,.58,h));
 col=mix(col,shaded*(.79+.31*shadow+.25*cover),aura);
 if(spell>.01){
  vec2 stars=rd.xz/(h+1.)*92.;
  float sparkle=hash21(floor(stars));
  vec2 p=abs(fract(stars)-.5);
  float star=1.-smoothstep(.0,.024,p.x*p.y+.065*length(p));
  col+=spell*smoothstep(.1,.39,h)*step(.967,sparkle)*star*(.65+.35*sin(t*1.4+sparkle*400.));
  float wave=h-.39-.08*sin(rd.x*6.+t*.14)-.12*rd.z;
  col+=spell*exp(-abs(wave)*17.)*mix(vec3(.05,.36,.26),vec3(.4,.12,.31),joy);
 }
 float moon=length(rd-normalize(vec3(-.42,.38,-.83)));
 float eclipse=smoothstep(.078,.083,moon)*(1.-smoothstep(.084,.09,moon));
 col=mix(col,vec3(.105,.04,.086),gloom*(1.-smoothstep(.076,.083,moon)));
 col+=gloom*mix(vec3(.34,.72,.68),vec3(1.,.28,.07),ember)*(eclipse+.32*exp(-22.*abs(moon-.085)))*(1.-.74*cover);
 gl_FragColor=vec4(col,1.);
}`,np=fe?{sky:U2(u1),sea:k2(u1)}:null,y7=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,b7=u1+`
uniform sampler2D grain;
varying vec3 world;
void main(){
 vec2 p=world.xz;
 float dist=length(world-cameraPosition);
 vec3 view=normalize(world-cameraPosition);
 float rim=pow(max(0.,1.+view.y),4.);
 float glare=max(0.,dot(view,reflect(mix(solar,luna,night),vec3(0.,1.,0.))));
 float swell=sin(.048*p.y+.013*p.x-t*.55)+cos(.08*p.x+.067*p.y+t*.61);
 float v=sin(p.x*.27+sin(p.y*.37+t)*2.+t)+sin(p.y*1.6+.35*p.x+t*1.3)+sin(p.y*.72+p.x*.31-t);
 float band=brush(p*.016+vec2(.028,.053)*t);
 vec3 col=mix(vec3(.01,.36,.67),vec3(.02,.85,.83),.17+band*.67+v*.021+.067*swell);
 col=mix(col,vec3(.18,.48,.73),rim*.59);
 col=mix(col,vec3(.38,.28,.54)+.04*v,dusk*.8);
 col=mix(col,vec3(.014,.11,.27)+.027*v,night);
 col=mix(col,col*vec3(.58,.6,.78),storm);
 col=mix(col,realmSky*(.53+.55*band),min(.82,gloom*.76+spell*.33));
 // Broken paths of reflected light follow the same sun and moon as the sky.
 vec2 bearing=normalize(view.xz+vec2(.00001));
 float alignDay=max(0.,dot(bearing,normalize(solar.xz)));
 float alignNight=max(0.,dot(bearing,normalize(luna.xz)));
 float stripe=mix(pow(alignDay,52.),pow(alignNight,68.),night);
 float chop=smoothstep(.15,1.74,v+.4*swell);
 vec3 reflection=mix(mix(vec3(1.,.89,.6),vec3(1.,.43,.12),dusk),vec3(.47,.75,1.),night);
 col=mix(col,horizonTint,.24*rim);
 col+=reflection*stripe*(.1+.86*chop)*(.41+.54*dusk+.18*night)*(1.-.8*storm)*(1.-.7*gloom);
 col+=vec3(.11,.25,.24)*max(0.,world.y)*(.9-.68*night);

 float crest=sin(.28*p.y+.064*p.x+1.25*swell+t*.89);
 float streak=smoothstep(.978,.998,crest)*smoothstep(.43,.76,band+.18*swell);
 float glitter=smoothstep(2.47-pow(glare,12.)*.95,2.87,v);
 col+=vec3(.78,.99,1.)*(glitter+.38*streak)*(.94-.28*night-.32*storm)*(1.-smoothstep(80.,360.,dist));
 vec2 shoal=vec2(p.x+.31*sin(p.y*.37+t),p.y+.37*cos(.5*p.x-t))*.36;
 float lattice=sin(shoal.x+cos(shoal.y+t*.43))+sin(shoal.y+sin(shoal.x-.31*t));
 float caustic=(1.-smoothstep(.0,.095,abs(lattice)))*smoothstep(.41,.76,band)*(1.-smoothstep(24.,88.,dist));
 col+=vec3(.34,.68,.73)*caustic*.51*(1.-night);
 vec2 waveUV=p*vec2(.008,.017)+vec2(.006,-.013)*t;
 vec4 curls=texture2D(grain,waveUV+.013*swell);
 float ribbons=dot(curls,vec4(.54,.29,.13,.04));
 float ice=1.-smoothstep(.003,.021,abs(ribbons-.64));
 float lace=ice*smoothstep(.31,.75,band+.19*swell);
 float shallows=1.-smoothstep(90.,315.,dist);
 col=mix(col,vec3(.05,.94,.85),smoothstep(.56,.69,ribbons)*.35*shallows*(1.-night)*(1.-storm));
 col=mix(col,vec3(.84,1.,1.),lace*shallows*(.72-.42*night));
 col+=vec3(.26,.32,.38)*smoothstep(.7,.95,curls.a)*smoothstep(.54,.7,curls.g)*shallows;

 col=mix(col,horizonTint,1.-exp(-pow(dist*fogfall,2.)));
 gl_FragColor=vec4(col,1.);
}`,pc={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function _7(i){let t=new Pe,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new Qt(e,3));let s={clock:{value:0},force:{value:0}},r=new hl(t,new zn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float clock,force;
   varying float alpha;
   void main(){
    vec3 limits=vec3(120.,75.,120.);
    vec3 speed=vec3(9.+force*19.,-87.,5.);
    vec3 p=mod(position+clock*speed-cameraPosition,limits)-limits*.5;
    alpha=.45*force*smoothstep(1.,6.,length(p))*(1.-smoothstep(38.,60.,length(p)));
    p+=float(gl_VertexID%2)*.035*speed;
    gl_Position=projectionMatrix*viewMatrix*vec4(p+cameraPosition,1.);
   }`,fragmentShader:`varying float alpha;
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Vo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=fe?ph:ml;let e=new Ts,n=new Zn(61,1,.34,6500);e.fog=new al(13494772,57e-5);let s=new jo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new Xo(16776703,10205642,1.85),a=new qo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=x7(e),h={value:0},f=(fe?d2:I2)(t,e,n,o,l,h),u=Is(fe?12833757:13494772),d=Is(fe?14722434:16755322),p=Is(fe?2503247:3690377),g=new Tt,b=Is(16772816),m=Is(9555967),T=Is(16750417),y=_7(e),v={grain:Ta,surfaces:Kh,reliefs:t0,cloudRoll:L2(rand(819)),solar:{value:Ur()},luna:{value:Ur()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Is(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Is(16777215)},zenith:{value:Is(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:pc.clear[4]}},M=new le(new ul(5260,42,24),new zn({side:Jn,vertexShader:g7,fragmentShader:fe?np.sky:v7,uniforms:v,depthWrite:!1})),x=new le(new Ss(2,2,96,96),new zn({vertexShader:y7,fragmentShader:fe?np.sea:b7,uniforms:v}));x.frustumCulled=!1,x.rotation.x=-ii/2,e.add(M,x);let _=rand(905),S=new Pe,w=[];for(let tt=0;tt<120;tt++)w.push((_()<.5?1:-1)*(1+_()*2),_(),_());S.setAttribute("position",new Qt(w,3));let A=new $r(S,new xr({size:.56,color:15466495,transparent:!0,opacity:.82}));A.frustumCulled=!1,e.add(A);let I=M2(Ri,{Group:jt}),z=Jl(si,{Group:jt});e.add(I.group,z),fe&&z.traverse(tt=>{tt.isMesh&&tt.geometry.attributes.mat&&(tt.material=Sa.clone(),tt.material.onBeforeCompile=Ma.built(!0),tt.material.customProgramCacheKey=()=>"real-boat")});let E=new si;for(let tt=0;tt<4;tt++){let st=tt*1.53+.32,ht=Pt(st)*781,J=Bt(st)*781,j=125+tt*20;E.part("ball","#776355",ht,j,J,58,32,49),E.part("cylinder","#88bd4a",ht,j+20,J,44,7,44);for(let rt=0;rt<7;rt++)E.part("round","#fffdfa",ht+Bt(rt)*31,j-9,J+Pt(rt)*31,26,12,24),E.part("cone","#317b4c",ht+Bt(rt)*26,j+33,J+Pt(rt)*26,8,26,8);E.part("cylinder","#ffdf9d",ht,j+38,J,10,31,10),E.part("cone","#198287",ht,j+66,J,13,29,13)}let R=E.finish();e.add(R);let L=new si;for(let tt=0;tt<45;tt++){let st=tt*2.4,ht=69+_()*270,J=38+_()*117,j=Pt(st)*ht,rt=Bt(st)*ht;L.part("round",tt%3?"#ff6b32":"#ffb44e",j,J,rt,1.65,2.7,1.65),L.part("cylinder","#77333d",j,J-2,rt,1.27,.42,1.27),L.part("ball","#fff3ad",j,J-2.3,rt,.74,.85,.74),L.part("box","#e34530",j,J-3.61,rt,.25,2,.13)}let D=L.finish(Dr);D.castShadow=!1,e.add(D);let F=[];for(let tt=0;tt<9;tt++){let st=new jt;for(let ht of[-1,1]){let J=new si;J.tri([0,0,0],[ht*2,.5,0],[0,0,1.1],"#fffefa"),J.tri([ht*2,.5,0],[ht*3.4,.22,.6],[0,0,1.1],"#fffbec"),st.add(J.finish())}F.push(st),e.add(st)}let U={mode:"balanced"},{nearby:k,stream:C}=m7(e,U),O=T2(e,si,Un),N=V2(e,Ri,Un),W=q2(e,Ri,Un,worlds,climateAt),P=C2(e,Ri,Un,worlds),G=b2(e,Ri,Un),V=Y2(e,Ri,Un),Y=G2(Ri,e,Un,k),$=S2(e,Ri,si,ya,islandAt,I),K=null;function B(tt,st,ht,J){let j=tt/1e3,rt=Play.cave,ft=rt.x,dt=rt.z,ut=$.below;if(!K){K=e.children.filter(It=>It.visible&&!It.isLight&&It!==$.group&&It!==$.points&&It!==ut.g&&It!==I.group&&It!==s.target);for(let It of K)It.visible=!1}e.background=ut.color,e.fog.color.copy(ut.color),e.fog.density=.0085,s.intensity=.35,s.color.copy(m),s.position.set(ft+40,90,dt+60),s.target.position.set(ft,0,dt),r.intensity=rt.dark?.28:.85,r.color.set(ut.lampc),a.color.set(16767392),a.position.set(ft,6.5,dt),a.intensity=rt.dark?70:120,I.group.userData.tick(j,walking,gait),(walking||Play.facing>Play.time)&&(q=ii/2-dir);let _t=jumpHeight();I.group.visible=!J,z.visible=!1,A.visible=!1,I.group.position.set(ft,_t+(walking?.19*ne(Pt(gait)):0),dt),I.group.rotation.y=q,Play.pose(j,$);let yt=un(.74,Pi(1.3,ht+.45)),At=30/zoom;J?(n.position.set(ft,5.5+_t,dt),n.lookAt(ft+Pt(st),5.5+_t+Math.tan(.28-ht),dt-Bt(st))):(n.position.set(ft-Pt(st)*At*Bt(yt),3+Pt(yt)*At,dt+Bt(st)*At*Bt(yt)),n.lookAt(ft+Pt(st)*3,2.5,dt-Bt(st)*3)),_a.value.y=-1e4,gc.value.set(ft,3,dt),o.value=0,l.value=.4,wa.value=j,f()}it.stage=$,it.folk=Er;let q=ii,Z=1,X=0,H=0,et=0;function at(){let tt=U.mode==="lite",st=U.mode==="ultra",ht=tt?82e4:st?4e6:185e4;Z=Math.min(st?un(1.35,devicePixelRatio||1):devicePixelRatio||1,tt?.87:st?2.35:1.55,M0(ht/(innerWidth*innerHeight))),t.setPixelRatio(Z),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}at(),addEventListener("resize",at);function it(tt,st,ht,J,j){let rt=typeof Play<"u"&&Play.on;if(rt&&Play.cave&&$.below)return B(tt,ht,J,j);if(K){for(let Ce of K)Ce.visible=!0;K=null,e.background=null,a.color.set(16762497)}let ft=player.x,dt=player.y,ut=tt/1e3,_t=ya(st,ft,dt),{weather:yt,strength:At,offshore:It,coast:Rt}=st?{weather:st.weather,strength:1}:climateAt(ft,dt),[Dt,Mt,bt,Et,Nt]=pc[yt]||pc.clear,zt=Et*At,Wt=yt==="aurora"?At:0,ot=Bt(ut*qn/360),vt=l.value=he((.08-ot)*2.3),Q=o.value=he(1-ne(ot-.08)*2.1),ct=ut*qn/360,pt=v.solar.value.set(.47-.38*Pt(ct),.41*ot+.044,-.88).normalize(),xt=v.luna.value.set(-.36+.4*Pt(ct),-.42*ot+.03,-.9).normalize();s.intensity=(2.32-vt*1.16)*(1-zt*.61),s.color.copy(b).lerp(T,Q).lerp(m,vt),r.intensity=1.91-.97*vt-.31*Q,r.color.setHex(16776703).lerp(m,vt).lerp(En(Dt),At*.25),e.fog.color.copy(u).lerp(En(Dt),At).lerp(d,Q*.91).lerp(p,vt*.94),e.fog.density=pc.clear[4]+(Nt-pc.clear[4])*At;let Ct=st||Rt,Ut=Ct?$i(Ct,ft-Ct.x,dt-Ct.y):ic,Gt=st?1:1-he(It/650),Lt=Ut.dark*Gt,qt=Ut.magic*Gt,Xt=Ut.power*Gt;a.position.set(ft,_t+6,dt),a.intensity=(3+41*vt)*Lt,c(ut,st,ft,_t,dt,Ut,Gt),v.gloom.value=Lt,v.spell.value=qt,v.joy.value=Ut.play*Gt,v.ember.value=Ut.red*Gt,v.realmSky.value.copy(Ut.sky).lerp(En(9413557),fe?.45:0).multiplyScalar(1-.83*vt).convertLinearToSRGB(),(fe?e.fog.color.lerp(g.copy(Ut.fog).lerp(En(11451590),.5),Xt*.72):e.fog.color.lerp(Ut.fog,Xt*.89)).multiplyScalar(1-Xt*.66*vt),e.fog.density+=Ut.mist*Gt,s.intensity*=1-.63*Lt+.17*qt,s.color.lerp(Ut.glow,Xt*.31),r.color.lerp(Ut.fog,Xt*.48),r.intensity*=1-.41*Lt+.15*qt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(En(Mt)).multiplyScalar(1-vt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=At*bt,v.storm.value=zt,v.t.value=ut,v.curtain.value=Wt*(.56+.44*vt),v.bow.value=(1-Lt)*(yt==="bloom"||yt==="rain"?At:0)*(1-vt),h.value=Ct?.alien?Gt:0,h.value&&(i2(Ct.alien,Gt,e,r,s,v,vt),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),y(ut,zt),C(ft,dt),_a.value.y=-1e4,G(ut,st,ft,dt,U.mode,_a.value),it.visitor=P.update(ut,st,ft,dt,U.mode),W(ut,st,ft,_t,dt),N(ut,st,ft,dt),it.action=O(ut,st,ft,dt);for(let Ce of k.values())Ce.fleet.forEach((Ve,xi)=>Ve.position.y=.26*Pt(ut*1.6+xi*2));Y(ut,st,ft,dt,Ut,U.mode),V(ut,st,ft,dt,vt,dir,It);for(let Ce of k.values())for(let Ve of Ce.rotors)Ve.rotation.z=ut*.44;x.position.set(ft,0,dt),M.position.set(ft,_t,dt),R.position.set(ft,un(_t+40,st?.type==="sky"?525:154)+Pt(ut*.3)*6,dt),D.visible=!!st&&["spore","sakura","town"].includes(st.type),D.visible&&D.position.set(st.x+Pt(ut*.13)*21,23+Pt(ut*.31)*7,st.y+Bt(ut*.11)*19),R.visible=st?.type==="sky"||yt==="bloom"&&At>.45,s.target.position.set(ft,_t,dt),s.position.copy(pt).lerp(xt,vt),s.position.y=un(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ce=0;Ce<F.length;Ce++){let Ve=F[Ce],xi=ut*.11+Ce*.74;Ve.position.set(ft+Pt(xi)*(90+12*Ce),38+_t+Pt(Ce*5)*12,dt+Bt(xi)*131),Ve.rotation.y=xi,Ve.children[0].rotation.z=Pt(ut*4+Ce)*.4,Ve.children[1].rotation.z=-Ve.children[0].rotation.z}if(wa.value=ut,I.group.userData.tick(ut,walking,gait),z.userData.tick(ut,walking),(walking||dir===-ii/2||rt&&Play.facing>Play.time)&&(q=ii/2-dir),!walking&&I.group.userData.bones){let Ce=un(0,Bt(q+ht));I.group.userData.bones.head.rotation.x-=Ce*Pi(.21,un(0,J-.11)*.54)}I.group.visible=!!st&&!j,z.visible=!st&&!j;let ue=st&&typeof jumpHeight=="function"?jumpHeight():0;I.group.position.set(ft,_t+ue+(walking?.19*ne(Pt(gait)):0),dt),I.group.rotation.y=q;for(let Ce=0;Ce<2;Ce++){let Ve=walking?Pt(gait+Ce*ii):0;I.legs[Ce].rotation.x=Ve*.69+ue*(Ce?.15:-.2),I.arms[Ce].rotation.x=-Ve*.52-ue*.26}let ri=Pt(ft*.086+dt*.044+ut*1.45)+.57*Bt(ft*.14-dt*.094-ut*1.93);z.position.set(ft,.16+ri*(.26+.23*zt),dt),z.rotation.set(.03*Pt(ut),q,.055*Pt(1.5*ut),"YXZ");let oi=(st?25:42)/zoom,tr=st?5.5+ue*(j?1:.32):9;if(A.visible=walking&&!st,A.visible){A.position.set(ft,0,dt),A.rotation.y=q;let Ce=S.attributes.position;for(let Ve=0;Ve<120;Ve++){let xi=(w[Ve*3+2]+ut*1.3)%1;Ce.setXYZ(Ve,w[Ve*3]*(1+xi*1.9),.15+w[Ve*3+1]*(1-xi),-3-23*xi)}Ce.needsUpdate=!0}if(rt&&Play.pose(ut,$,{fog:e.fog,light:s,ambient:r,lantern:a,boat:z}),j)n.position.set(ft,_t+tr,dt),n.lookAt(ft+Pt(ht),_t+tr+Math.tan(.28-J),dt-Bt(ht));else{let Ce=ft-Pt(ht)*oi*Bt(J),Ve=dt+Bt(ht)*oi*Bt(J),xi=islandAt(Ce,Ve);n.position.set(Ce,un(_t+tr+Pt(J)*oi,2+ya(xi,Ce,Ve)),Ve),n.lookAt(ft,_t+tr+oi*.173,dt)}rt&&Play.shake>0&&(n.position.x+=(Math.random()-.5)*Play.shake,n.position.y+=(Math.random()-.5)*Play.shake),gc.value.set(ft,_t+3,dt),f();let lo=tt-X;X=tt,lo>0&&lo<2e3&&(et+=lo,++H===25&&(U.mode!=="ultra"&&et/25>32&&Z>.77&&(Z*=.83,t.setPixelRatio(Z),f()),et=H=0))}return it.grade=(tt,st,ht,J,j)=>Math.abs(ya(tt,st+J*10,ht+j*10)-ya(tt,st,ht))*.1,it.landAt=tt=>{let st=islandAt(tt.x,tt.y);if(!st)return;C(tt.x,tt.y,!0);let ht=k.get(st).blocks.slice();if(st.type==="ridge"){for(let[j,rt]of k)if(j!==st&&j.type==="ridge")for(let[ft,dt,ut]of rt.blocks)ht.push([ft+j.x-st.x,dt+j.y-st.y,ut])}let J=(j,rt)=>!ht.some(([ft,dt,ut])=>(j-st.x-ft)**2+(rt-st.y-dt)**2<ut*ut);if(!J(tt.x,tt.y))for(let j=3;j<un(st.w,st.h);j+=3)for(let rt=0;rt<36;rt++){let ft=tt.x+Pt(rt*qn/36)*j,dt=tt.y+Bt(rt*qn/36)*j;if(J(ft,dt)&&islandAt(ft,dt)===st){tt.x=ft,tt.y=dt;return}}},it.blocked=(tt,st)=>{let ht=islandAt(tt,st),J=k.get(ht);if(!J)return!1;function j(rt,ft){return ft.blocks.some(([dt,ut,_t])=>{let yt=rt.x+dt,At=rt.y+ut,It=(tt-yt)**2+(st-At)**2;return It<_t*_t&&It<(player.x-yt)**2+(player.y-At)**2})}if(j(ht,J))return!0;if(ht.type==="ridge"){for(let[rt,ft]of k)if(rt!==ht&&rt.type==="ridge"&&j(rt,ft))return!0}return!1},it.free=(tt,st)=>{let ht=islandAt(tt,st),J=k.get(ht);return!!J&&!J.blocks.some(([j,rt,ft])=>(tt-ht.x-j)**2+(st-ht.y-rt)**2<(ft+1.5)**2)},it.height=(tt,st)=>ya(islandAt(tt,st),tt,st),it.legend=c1,it.sightings=W.sites,it.quality=tt=>{if(!["lite","balanced","ultra"].includes(tt)||tt===U.mode)return;U.mode=tt,et=H=0,Qh.value=tt==="lite"?0:1;let st=tt==="ultra"?2048:tt==="lite"?512:1024;s.shadow.mapSize.set(st,st),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=tt!=="lite",at(),C(player.x,player.y,!0)},it.operate=O.activate,it.skySpecies=d0,it.visitors=P,it.population=tt=>[y2(tt),c1(tt)].filter(Boolean).join(" \xB7 "),it.realm=$i,it.routeNames=c2,it};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
