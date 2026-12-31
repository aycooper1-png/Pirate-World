(()=>{var fd=0,Eh=1,dd=2;var Fu=1,Ul=2,ei=3,Ci=0,un=1,vn=2,Ai=0,Ds=1,Ah=2,Th=3,Ch=4,pd=5,Qi=100,md=101,gd=102,_d=103,xd=104,vd=200,yd=201,Md=202,bd=203,dc=204,pc=205,Sd=206,wd=207,Ed=208,Ad=209,Td=210,Cd=211,Rd=212,Id=213,Pd=214,mc=0,gc=1,_c=2,Os=3,xc=4,vc=5,yc=6,Mc=7,Nl=0,Ld=1,Dd=2,Ti=0,Ud=1,Nd=2,Fd=3,Od=4,Bd=5,zd=6,kd=7,Rh="attached",Vd="detached",Ou=300,Bs=301,zs=302,bc=303,Sc=304,Jo=306,Sr=1e3,ns=1001,wc=1002,yn=1003,Hd=1004;var jr=1005;var Gn=1006,Pa=1007;var ii=1008;var oi=1009,Bu=1010,zu=1011,wr=1012,Fl=1013,is=1014,Wn=1015,Lr=1016,Ol=1017,Bl=1018,ks=1020,ku=35902,Vu=1021,Hu=1022,En=1023,Gu=1024,Wu=1025,Us=1026,Vs=1027,Xu=1028,zl=1029,qu=1030,kl=1031;var Vl=1033,So=33776,wo=33777,Eo=33778,Ao=33779,Ec=35840,Ac=35841,Tc=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37808,Dc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,To=36492,qc=36494,Yc=36495,Yu=36283,Zc=36284,Jc=36285,$c=36286;var Co=2300,Kc=2301,La=2302,Ih=2400,Ph=2401,Lh=2402;var Gd=3200,Wd=3201;var Hl=0,Xd=1,Hn="",ke="srgb",Ks="srgb-linear",$o="linear",fe="srgb";var xs=7680;var Dh=519,qd=512,Yd=513,Zd=514,Zu=515,Jd=516,$d=517,Kd=518,jd=519,Uh=35044;var Nh="300 es",si=2e3,Ro=2001,Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,jc=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function Qd(i,t){return(i%t+t)%t}function Ua(i,t,e){return(1-e)*i+e*t}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,l,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u)}set(t,e,n,s,r,o,a,l,u){let g=this.elements;return g[0]=t,g[1]=s,g[2]=a,g[3]=e,g[4]=r,g[5]=l,g[6]=n,g[7]=o,g[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],g=n[4],d=n[7],c=n[2],f=n[5],m=n[8],_=s[0],p=s[3],h=s[6],v=s[1],y=s[4],M=s[7],R=s[2],I=s[5],A=s[8];return r[0]=o*_+a*v+l*R,r[3]=o*p+a*y+l*I,r[6]=o*h+a*M+l*A,r[1]=u*_+g*v+d*R,r[4]=u*p+g*y+d*I,r[7]=u*h+g*M+d*A,r[2]=c*_+f*v+m*R,r[5]=c*p+f*y+m*I,r[8]=c*h+f*M+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],g=t[8];return e*o*g-e*a*u-n*r*g+n*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],g=t[8],d=g*o-a*u,c=a*l-g*r,f=u*r-o*l,m=e*d+n*c+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*u-g*n)*_,t[2]=(a*n-s*o)*_,t[3]=c*_,t[4]=(g*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-u*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Na.makeScale(t,e)),this}rotate(t){return this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Na=new $t;function Ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=Er("canvas");return i.style.display="block",i}var Fh={};function xr(i){i in Fh||(Fh[i]=!0,console.warn(i))}function ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function np(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ip(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?$o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],zh=[.3127,.329],kh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Ks]:{primaries:Oh,whitePoint:zh,transfer:$o,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Oh,whitePoint:zh,transfer:fe,toXYZ:kh,fromXYZ:Vh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var vs,Qc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Er("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,Io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fa(s[o].image)):r.push(Fa(s[o]))}else r=Fa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rp=0,rn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ns,s=ns,r=Gn,o=ii,a=En,l=oi,u=i.DEFAULT_ANISOTROPY,g=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=js(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ou;rn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],g=l[4],d=l[8],c=l[1],f=l[5],m=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(g-c)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(g+c)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(u+1)/2,M=(f+1)/2,R=(h+1)/2,I=(g+c)/4,A=(d+_)/4,B=(m+p)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=I/n,r=A/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=I/s,r=B/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=B/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(c-g)*(c-g));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-_)/v,this.z=(c-g)/v,this.w=Math.acos((u+f+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],u=n[s+1],g=n[s+2],d=n[s+3],c=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=g,t[e+3]=d;return}if(a===1){t[e+0]=c,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==c||u!==f||g!==m){let p=1-a,h=l*c+u*f+g*m+d*_,v=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let R=Math.sqrt(y),I=Math.atan2(R,h*v);p=Math.sin(p*I)/R,a=Math.sin(a*I)/R}let M=a*v;if(l=l*p+c*M,u=u*p+f*M,g=g*p+m*M,d=d*p+_*M,p===1-a){let R=1/Math.sqrt(l*l+u*u+g*g+d*d);l*=R,u*=R,g*=R,d*=R}}t[e]=l,t[e+1]=u,t[e+2]=g,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],g=n[s+3],d=r[o],c=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+g*d+l*f-u*c,t[e+1]=l*m+g*c+u*d-a*f,t[e+2]=u*m+g*f+a*c-l*d,t[e+3]=g*m-a*d-l*c-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),g=a(s/2),d=a(r/2),c=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=c*g*d+u*f*m,this._y=u*f*d-c*g*m,this._z=u*g*m+c*f*d,this._w=u*g*d-c*f*m;break;case"YXZ":this._x=c*g*d+u*f*m,this._y=u*f*d-c*g*m,this._z=u*g*m-c*f*d,this._w=u*g*d+c*f*m;break;case"ZXY":this._x=c*g*d-u*f*m,this._y=u*f*d+c*g*m,this._z=u*g*m+c*f*d,this._w=u*g*d-c*f*m;break;case"ZYX":this._x=c*g*d-u*f*m,this._y=u*f*d+c*g*m,this._z=u*g*m-c*f*d,this._w=u*g*d+c*f*m;break;case"YZX":this._x=c*g*d+u*f*m,this._y=u*f*d+c*g*m,this._z=u*g*m-c*f*d,this._w=u*g*d-c*f*m;break;case"XZY":this._x=c*g*d-u*f*m,this._y=u*f*d-c*g*m,this._z=u*g*m+c*f*d,this._w=u*g*d+c*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],g=e[6],d=e[10],c=n+a+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(g-l)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(g-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+g)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(l+g)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,g=e._w;return this._x=n*g+o*a+s*u-r*l,this._y=s*g+o*l+r*a-n*u,this._z=r*g+o*u+n*l-s*a,this._w=o*g-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),g=Math.atan2(u,a),d=Math.sin((1-e)*g)/u,c=Math.sin(e*g)/u;return this._w=o*d+this._w*c,this._x=n*d+this._x*c,this._y=s*d+this._y*c,this._z=r*d+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*n),g=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*u+o*d-a*g,this.y=n+l*g+a*u-r*d,this.z=s+l*d+r*g-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new H,Hh=new qe,Ii=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),to.subVectors(this.max,pr),ys.subVectors(t.a,pr),Ms.subVectors(t.b,pr),bs.subVectors(t.c,pr),yi.subVectors(Ms,ys),Mi.subVectors(bs,Ms),qi.subVectors(ys,bs);let e=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-qi.z,qi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,qi.z,0,-qi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-qi.y,qi.x,0];return!Ba(e,ys,Ms,bs,to)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,ys,Ms,bs,to))?!1:(eo.crossVectors(yi,Mi),e=[eo.x,eo.y,eo.z],Ba(e,ys,Ms,bs,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new H,new H,new H,new H,new H,new H,new H,new H],In=new H,Qr=new Ii,ys=new H,Ms=new H,bs=new H,yi=new H,Mi=new H,qi=new H,pr=new H,to=new H,eo=new H,Yi=new H;function Ba(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),u=e.dot(Yi),g=n.dot(Yi);if(Math.max(-Math.max(l,u,g),Math.min(l,u,g))>a)return!1}return!0}var op=new Ii,mr=new H,za=new H,ss=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(za)),this.expandByPoint(mr.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new H,ka=new H,no=new H,bi=new H,Va=new H,io=new H,Ha=new H,Lo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=bi.dot(this.direction),l=-bi.dot(no),u=bi.lengthSq(),g=Math.abs(1-o*o),d,c,f,m;if(g>0)if(d=o*l-a,c=o*a-l,m=r*g,d>=0)if(c>=-m)if(c<=m){let _=1/g;d*=_,c*=_,f=d*(d+o*c+2*a)+c*(o*d+c+2*l)+u}else c=r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+u;else c=-r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+u;else c<=-m?(d=Math.max(0,-(-o*r+a)),c=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+u):c<=m?(d=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+u):(d=Math.max(0,-(o*r+a)),c=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+u);else c=o>0?-r:r,d=Math.max(0,-(o*c+a)),f=-d*d+c*(c+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ka).addScaledVector(no,c),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,u=1/this.direction.x,g=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(n=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(n=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),g>=0?(r=(t.min.y-c.y)*g,o=(t.max.y-c.y)*g):(r=(t.max.y-c.y)*g,o=(t.min.y-c.y)*g),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(a=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Va.subVectors(e,t),io.subVectors(n,t),Ha.crossVectors(Va,io);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(io.crossVectors(bi,io));if(l<0)return null;let u=a*this.direction.dot(Va.cross(bi));if(u<0||l+u>o)return null;let g=-a*bi.dot(Ha);return g<0?null:this.at(g/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,u,g,d,c,f,m,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,u,g,d,c,f,m,_,p)}set(t,e,n,s,r,o,a,l,u,g,d,c,f,m,_,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=g,h[10]=d,h[14]=c,h[3]=f,h[7]=m,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),g=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let c=o*g,f=o*d,m=a*g,_=a*d;e[0]=l*g,e[4]=-l*d,e[8]=u,e[1]=f+m*u,e[5]=c-_*u,e[9]=-a*l,e[2]=_-c*u,e[6]=m+f*u,e[10]=o*l}else if(t.order==="YXZ"){let c=l*g,f=l*d,m=u*g,_=u*d;e[0]=c+_*a,e[4]=m*a-f,e[8]=o*u,e[1]=o*d,e[5]=o*g,e[9]=-a,e[2]=f*a-m,e[6]=_+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*g,f=l*d,m=u*g,_=u*d;e[0]=c-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*g,e[9]=_-c*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*g,f=o*d,m=a*g,_=a*d;e[0]=l*g,e[4]=m*u-f,e[8]=c*u+_,e[1]=l*d,e[5]=_*u+c,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,f=o*u,m=a*l,_=a*u;e[0]=l*g,e[4]=_-c*d,e[8]=m*d+f,e[1]=d,e[5]=o*g,e[9]=-a*g,e[2]=-u*g,e[6]=f*d+m,e[10]=c-_*d}else if(t.order==="XZY"){let c=o*l,f=o*u,m=a*l,_=a*u;e[0]=l*g,e[4]=-d,e[8]=u*g,e[1]=c*d+_,e[5]=o*g,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*g,e[10]=_*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,cp)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Si.crossVectors(n,_n),Si.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Si.crossVectors(n,_n)),Si.normalize(),so.crossVectors(_n,Si),s[0]=Si.x,s[4]=so.x,s[8]=_n.x,s[1]=Si.y,s[5]=so.y,s[9]=_n.y,s[2]=Si.z,s[6]=so.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],g=n[1],d=n[5],c=n[9],f=n[13],m=n[2],_=n[6],p=n[10],h=n[14],v=n[3],y=n[7],M=n[11],R=n[15],I=s[0],A=s[4],B=s[8],E=s[12],b=s[1],L=s[5],T=s[9],x=s[13],S=s[2],w=s[6],P=s[10],F=s[14],D=s[3],X=s[7],$=s[11],et=s[15];return r[0]=o*I+a*b+l*S+u*D,r[4]=o*A+a*L+l*w+u*X,r[8]=o*B+a*T+l*P+u*$,r[12]=o*E+a*x+l*F+u*et,r[1]=g*I+d*b+c*S+f*D,r[5]=g*A+d*L+c*w+f*X,r[9]=g*B+d*T+c*P+f*$,r[13]=g*E+d*x+c*F+f*et,r[2]=m*I+_*b+p*S+h*D,r[6]=m*A+_*L+p*w+h*X,r[10]=m*B+_*T+p*P+h*$,r[14]=m*E+_*x+p*F+h*et,r[3]=v*I+y*b+M*S+R*D,r[7]=v*A+y*L+M*w+R*X,r[11]=v*B+y*T+M*P+R*$,r[15]=v*E+y*x+M*F+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],g=t[2],d=t[6],c=t[10],f=t[14],m=t[3],_=t[7],p=t[11],h=t[15];return m*(+r*l*d-s*u*d-r*a*c+n*u*c+s*a*f-n*l*f)+_*(+e*l*f-e*u*c+r*o*c-s*o*f+s*u*g-r*l*g)+p*(+e*u*d-e*a*f-r*o*d+n*o*f+r*a*g-n*u*g)+h*(-s*a*g-e*l*d+e*a*c+s*o*d-n*o*c+n*l*g)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],g=t[8],d=t[9],c=t[10],f=t[11],m=t[12],_=t[13],p=t[14],h=t[15],v=d*p*u-_*c*u+_*l*f-a*p*f-d*l*h+a*c*h,y=m*c*u-g*p*u-m*l*f+o*p*f+g*l*h-o*c*h,M=g*_*u-m*d*u+m*a*f-o*_*f-g*a*h+o*d*h,R=m*d*l-g*_*l-m*a*c+o*_*c+g*a*p-o*d*p,I=e*v+n*y+s*M+r*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return t[0]=v*A,t[1]=(_*c*r-d*p*r-_*s*f+n*p*f+d*s*h-n*c*h)*A,t[2]=(a*p*r-_*l*r+_*s*u-n*p*u-a*s*h+n*l*h)*A,t[3]=(d*l*r-a*c*r-d*s*u+n*c*u+a*s*f-n*l*f)*A,t[4]=y*A,t[5]=(g*p*r-m*c*r+m*s*f-e*p*f-g*s*h+e*c*h)*A,t[6]=(m*l*r-o*p*r-m*s*u+e*p*u+o*s*h-e*l*h)*A,t[7]=(o*c*r-g*l*r+g*s*u-e*c*u-o*s*f+e*l*f)*A,t[8]=M*A,t[9]=(m*d*r-g*_*r-m*n*f+e*_*f+g*n*h-e*d*h)*A,t[10]=(o*_*r-m*a*r+m*n*u-e*_*u-o*n*h+e*a*h)*A,t[11]=(g*a*r-o*d*r-g*n*u+e*d*u+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(g*_*s-m*d*s+m*n*c-e*_*c-g*n*p+e*d*p)*A,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*p-e*a*p)*A,t[15]=(o*d*s-g*a*s+g*n*l-e*d*l-o*n*c+e*a*c)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,u=r*o,g=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,g*a+n,g*l-s*o,0,u*l-s*a,g*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,g=o+o,d=a+a,c=r*u,f=r*g,m=r*d,_=o*g,p=o*d,h=a*d,v=l*u,y=l*g,M=l*d,R=n.x,I=n.y,A=n.z;return s[0]=(1-(_+h))*R,s[1]=(f+M)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(f-M)*I,s[5]=(1-(c+h))*I,s[6]=(p+v)*I,s[7]=0,s[8]=(m+y)*A,s[9]=(p-v)*A,s[10]=(1-(c+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let u=1/r,g=1/o,d=1/a;return Pn.elements[0]*=u,Pn.elements[1]*=u,Pn.elements[2]*=u,Pn.elements[4]*=g,Pn.elements[5]*=g,Pn.elements[6]*=g,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=si){let l=this.elements,u=2*r/(e-t),g=2*r/(n-s),d=(e+t)/(e-t),c=(n+s)/(n-s),f,m;if(a===si)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ro)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=g,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si){let l=this.elements,u=1/(e-t),g=1/(n-s),d=1/(o-r),c=(e+t)*u,f=(n+s)*g,m,_;if(a===si)m=(o+r)*d,_=-2*d;else if(a===Ro)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*g,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new H,Pn=new oe,ap=new H(0,0,0),cp=new H(1,1,1),Si=new H,so=new H,_n=new H,Gh=new oe,Wh=new qe,Dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],g=s[9],d=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-g,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,Xh=new H,ws=new qe,jn=new oe,ro=new H,gr=new H,hp=new H,up=new qe,qh=new H(1,0,0),Yh=new H(0,1,0),Zh=new H(0,0,1),Jh={type:"added"},fp={type:"removed"},Es={type:"childadded",child:null},Ga={type:"childremoved",child:null},je=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Dn,n=new qe,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(gr,ro,this.up):jn.lookAt(ro,gr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(jn),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),Ga.child=t,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,g=l.length;u<g;u++){let d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),g=o(t.images),d=o(t.shapes),c=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),g.length>0&&(n.images=g),d.length>0&&(n.shapes=d),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let u in a){let g=a[u];delete g.metadata,l.push(g)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new H(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new H,Qn=new H,Wa=new H,ti=new H,As=new H,Ts=new H,$h=new H,Xa=new H,qa=new H,Ya=new H,Za=new Me,Ja=new Me,$a=new Me,ts=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),Qn.subVectors(n,e),Wa.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(Qn),l=Ln.dot(Wa),u=Qn.dot(Qn),g=Qn.dot(Wa),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;let c=1/d,f=(u*l-a*g)*c,m=(o*g-a*l)*c;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Za.setScalar(0),Ja.setScalar(0),$a.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),$a.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),Qn.subVectors(t,e),Ln.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Ln.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Ts.subVectors(r,n),Xa.subVectors(t,n);let l=As.dot(Xa),u=Ts.dot(Xa);if(l<=0&&u<=0)return e.copy(n);qa.subVectors(t,s);let g=As.dot(qa),d=Ts.dot(qa);if(g>=0&&d<=g)return e.copy(s);let c=l*d-g*u;if(c<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(As,o);Ya.subVectors(t,r);let f=As.dot(Ya),m=Ts.dot(Ya);if(m>=0&&f<=m)return e.copy(r);let _=f*u-l*m;if(_<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(n).addScaledVector(Ts,a);let p=g*m-f*d;if(p<=0&&d-g>=0&&f-m>=0)return $h.subVectors(r,s),a=(d-g)/(d-g+(f-m)),e.copy(s).addScaledVector($h,a);let h=1/(p+_+c);return o=_*h,a=c*h,e.copy(n).addScaledVector(As,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Qd(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ka(o,r,t+1/3),this.g=Ka(o,r,t),this.b=Ka(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ee.fromWorkingColorSpace(Je.copy(this),t),Math.round($e(Je.r*255,0,255))*65536+Math.round($e(Je.g*255,0,255))*256+Math.round($e(Je.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,g=(a+o)/2;if(a===o)l=0,u=0;else{let d=o-a;switch(u=g<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=g,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ke){ee.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(oo);let n=Ua(wi.h,oo.h,e),s=Ua(wi.s,oo.s,e),r=Ua(wi.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Rt;Rt.NAMES=$u;var dp=0,Pi=class extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=js(),this.name="",this.blending=Ds,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Uo=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new H,ao=new Xt,An=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}};var Li=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=0,wn=new oe,ja=new je,Cs=new H,xn=new Ii,_r=new Ii,ze=new H,Ye=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?No:Li)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(xn.min,_r.min),xn.expandByPoint(ze),ze.addVectors(xn.max,_r.max),xn.expandByPoint(ze)):(xn.expandByPoint(_r.min),xn.expandByPoint(_r.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,g=a.count;u<g;u++)ze.fromBufferAttribute(a,u),l&&(Cs.fromBufferAttribute(t,u),ze.add(Cs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new H,l[B]=new H;let u=new H,g=new H,d=new H,c=new Xt,f=new Xt,m=new Xt,_=new H,p=new H;function h(B,E,b){u.fromBufferAttribute(n,B),g.fromBufferAttribute(n,E),d.fromBufferAttribute(n,b),c.fromBufferAttribute(r,B),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),g.sub(u),d.sub(u),f.sub(c),m.sub(c);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(g).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(g,-m.x).multiplyScalar(L),a[B].add(_),a[E].add(_),a[b].add(_),l[B].add(p),l[E].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let B=0,E=v.length;B<E;++B){let b=v[B],L=b.start,T=b.count;for(let x=L,S=L+T;x<S;x+=3)h(t.getX(x+0),t.getX(x+1),t.getX(x+2))}let y=new H,M=new H,R=new H,I=new H;function A(B){R.fromBufferAttribute(s,B),I.copy(R);let E=a[B];y.copy(E),y.sub(R.multiplyScalar(R.dot(E))).normalize(),M.crossVectors(I,E);let L=M.dot(l[B])<0?-1:1;o.setXYZW(B,y.x,y.y,y.z,L)}for(let B=0,E=v.length;B<E;++B){let b=v[B],L=b.start,T=b.count;for(let x=L,S=L+T;x<S;x+=3)A(t.getX(x+0)),A(t.getX(x+1)),A(t.getX(x+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,u=new H,g=new H,d=new H;if(t)for(let c=0,f=t.count;c<f;c+=3){let m=t.getX(c+0),_=t.getX(c+1),p=t.getX(c+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),g.subVectors(o,r),d.subVectors(s,r),g.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,p),a.add(g),l.add(g),u.add(g),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),g.subVectors(o,r),d.subVectors(s,r),g.cross(d),n.setXYZ(c+0,g.x,g.y,g.z),n.setXYZ(c+1,g.x,g.y,g.z),n.setXYZ(c+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let u=a.array,g=a.itemSize,d=a.normalized,c=new u.constructor(l.length*g),f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*g;for(let h=0;h<g;h++)c[m++]=u[f++]}return new An(c,g,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,n);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let g=0,d=u.length;g<d;g++){let c=u[g],f=t(c,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],g=[];for(let d=0,c=u.length;d<c;d++){let f=u[d];g.push(f.toJSON(t.data))}g.length>0&&(s[l]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let g=s[u];this.setAttribute(u,g.clone(e))}let r=t.morphAttributes;for(let u in r){let g=[],d=r[u];for(let c=0,f=d.length;c<f;c++)g.push(d[c].clone(e));this.morphAttributes[u]=g}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,g=o.length;u<g;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new oe,Zi=new Lo,co=new ss,jh=new H,lo=new H,ho=new H,uo=new H,Qa=new H,fo=new H,Qh=new H,po=new H,Ke=class extends je{constructor(t=new Ye,e=new Uo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let g=a[l],d=r[l];g!==0&&(Qa.fromBufferAttribute(d,t),o?fo.addScaledVector(Qa,g):fo.addScaledVector(Qa.sub(e),g))}e.add(fo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(co.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(co,jh)===null||Zi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,g=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=c.length;m<_;m++){let p=c[m],h=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=y;M<R;M+=3){let I=a.getX(M),A=a.getX(M+1),B=a.getX(M+2);s=mo(this,h,t,n,u,g,d,I,A,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,h=_;p<h;p+=3){let v=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=mo(this,o,t,n,u,g,d,v,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=c.length;m<_;m++){let p=c[m],h=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=y;M<R;M+=3){let I=M,A=M+1,B=M+2;s=mo(this,h,t,n,u,g,d,I,A,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,h=_;p<h;p+=3){let v=p,y=p+1,M=p+2;s=mo(this,o,t,n,u,g,d,v,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function mp(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ci,a),l===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(po);return u<e.near||u>e.far?null:{distance:u,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,l,u){i.getVertexPosition(a,lo),i.getVertexPosition(l,ho),i.getVertexPosition(u,uo);let g=mp(i,t,e,n,lo,ho,uo,Qh);if(g){let d=new H;ts.getBarycoord(Qh,lo,ho,uo,d),s&&(g.uv=ts.getInterpolatedAttribute(s,a,l,u,d,new Xt)),r&&(g.uv1=ts.getInterpolatedAttribute(r,a,l,u,d,new Xt)),o&&(g.normal=ts.getInterpolatedAttribute(o,a,l,u,d,new H),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let c={a,b:l,c:u,normal:new H,materialIndex:0};ts.getNormal(lo,ho,uo,c.normal),g.face=c,g.barycoord=d}return g}var Ar=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],g=[],d=[],c=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(d,2));function m(_,p,h,v,y,M,R,I,A,B,E){let b=M/A,L=R/B,T=M/2,x=R/2,S=I/2,w=A+1,P=B+1,F=0,D=0,X=new H;for(let $=0;$<P;$++){let et=$*L-x;for(let ht=0;ht<w;ht++){let vt=ht*b-T;X[_]=vt*v,X[p]=et*y,X[h]=S,u.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[h]=I>0?1:-1,g.push(X.x,X.y,X.z),d.push(ht/A),d.push(1-$/B),F+=1}}for(let $=0;$<B;$++)for(let et=0;et<A;et++){let ht=c+et+w*$,vt=c+et+w*($+1),q=c+(et+1)+w*($+1),ct=c+(et+1)+w*$;l.push(ht,vt,ct),l.push(vt,q,ct),D+=6}a.addGroup(f,D,E),f+=D,c+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var _p={clone:Hs,merge:nn},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new H,tu=new Xt,eu=new Xt,sn=class extends Fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jc*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Da*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Is=1,nl=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Rs,Is,t,e);s.layers=this.layers,this.add(s);let r=new sn(Rs,Is,t,e);r.layers=this.layers,this.add(r);let o=new sn(Rs,Is,t,e);o.layers=this.layers,this.add(o);let a=new sn(Rs,Is,t,e);a.layers=this.layers,this.add(a);let l=new sn(Rs,Is,t,e);l.layers=this.layers,this.add(l);let u=new sn(Rs,Is,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,g]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,g),t.setRenderTarget(d,c,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Oo=class extends rn{constructor(t,e,n,s,r,o,a,l,u,g){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,n,s,r,o,a,l,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ai});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Gn),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},tc=new H,yp=new H,Mp=new $t,ni=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=tc.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new ss,go=new H,Tr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],g=s[5],d=s[6],c=s[7],f=s[8],m=s[9],_=s[10],p=s[11],h=s[12],v=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,c-u,p-f,M-h).normalize(),n[1].setComponents(l+r,c+u,p+f,M+h).normalize(),n[2].setComponents(l+o,c+g,p+m,M+v).normalize(),n[3].setComponents(l-o,c-g,p-m,M-v).normalize(),n[4].setComponents(l-a,c-d,p-_,M-y).normalize(),e===si)n[5].setComponents(l+a,c+d,p+_,M+y).normalize();else if(e===Ro)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bp(i){let t=new WeakMap;function e(a,l){let u=a.array,g=a.usage,d=u.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,u,g),a.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,u){let g=l.array,d=l.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,g);else{d.sort((f,m)=>f.start-m.start);let c=0;for(let f=1;f<d.length;f++){let m=d[c],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++c,d[c]=_)}d.length=c+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(u,_.start*g.BYTES_PER_ELEMENT,g,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=t.get(a);(!g||g.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Bo=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),u=a+1,g=l+1,d=t/a,c=e/l,f=[],m=[],_=[],p=[];for(let h=0;h<g;h++){let v=h*c-o;for(let y=0;y<u;y++){let M=y*d-r;m.push(M,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){let y=v+u*h,M=v+u*(h+1),R=v+1+u*(h+1),I=v+1+u*h;f.push(y,M,I),f.push(M,R,I)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Sp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Ap,alphatest_fragment:Tp,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Np,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Vp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:$p,emissivemap_fragment:Kp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:c0,fog_pars_fragment:l0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:_0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:S0,lights_fragment_end:w0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:N0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:$0,packing:K0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:cm,skinning_pars_vertex:lm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:bm,background_frag:Sm,backgroundCube_vert:wm,backgroundCube_frag:Em,cube_vert:Am,cube_frag:Tm,depth_vert:Cm,depth_frag:Rm,distanceRGBA_vert:Im,distanceRGBA_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Nm,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:km,meshmatcap_frag:Vm,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:$m,points_frag:Km,shadow_vert:jm,shadow_frag:Qm,sprite_vert:t1,sprite_frag:e1},Ut={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Vn={basic:{uniforms:nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:nn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:nn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:nn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:nn([Ut.points,Ut.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:nn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:nn([Ut.common,Ut.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:nn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:nn([Ut.sprite,Ut.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:nn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:nn([Ut.lights,Ut.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Vn.physical={uniforms:nn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var _o={r:0,b:0,g:0},$i=new Dn,n1=new oe;function i1(i,t,e,n,s,r,o){let a=new Rt(0),l=r===!0?0:1,u,g,d=null,c=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,M=m(v);M===null?h(a,l):M&&M.isColor&&(h(M,1),y=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Jo)?(g===void 0&&(g=new Ke(new Ar(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Hs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(R,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.material.uniforms.envMap.value=M,g.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler($i)),g.material.toneMapped=ee.getTransfer(M.colorSpace)!==fe,(d!==M||c!==M.version||f!==i.toneMapping)&&(g.material.needsUpdate=!0,d=M,c=M.version,f=i.toneMapping),g.layers.enableAll(),v.unshift(g,g.geometry,g.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Ke(new Bo(2,2),new Xn({name:"BackgroundMaterial",uniforms:Hs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ee.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||c!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,c=M.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function h(v,y){v.getRGB(_o,Ku(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,h(a,l)},render:_,addToRenderList:p}}function s1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(b,L,T,x,S){let w=!1,P=d(x,T,L);r!==P&&(r=P,u(r.object)),w=f(b,x,T,S),w&&m(b,x,T,S),S!==null&&t.update(S,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,M(b,L,T,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return i.createVertexArray()}function u(b){return i.bindVertexArray(b)}function g(b){return i.deleteVertexArray(b)}function d(b,L,T){let x=T.wireframe===!0,S=n[b.id];S===void 0&&(S={},n[b.id]=S);let w=S[L.id];w===void 0&&(w={},S[L.id]=w);let P=w[x];return P===void 0&&(P=c(l()),w[x]=P),P}function c(b){let L=[],T=[],x=[];for(let S=0;S<e;S++)L[S]=0,T[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:T,attributeDivisors:x,object:b,attributes:{},index:null}}function f(b,L,T,x){let S=r.attributes,w=L.attributes,P=0,F=T.getAttributes();for(let D in F)if(F[D].location>=0){let $=S[D],et=w[D];if(et===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;P++}return r.attributesNum!==P||r.index!==x}function m(b,L,T,x){let S={},w=L.attributes,P=0,F=T.getAttributes();for(let D in F)if(F[D].location>=0){let $=w[D];$===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),S[D]=et,P++}r.attributes=S,r.attributesNum=P,r.index=x}function _(){let b=r.newAttributes;for(let L=0,T=b.length;L<T;L++)b[L]=0}function p(b){h(b,0)}function h(b,L){let T=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;T[b]=1,x[b]===0&&(i.enableVertexAttribArray(b),x[b]=1),S[b]!==L&&(i.vertexAttribDivisor(b,L),S[b]=L)}function v(){let b=r.newAttributes,L=r.enabledAttributes;for(let T=0,x=L.length;T<x;T++)L[T]!==b[T]&&(i.disableVertexAttribArray(T),L[T]=0)}function y(b,L,T,x,S,w,P){P===!0?i.vertexAttribIPointer(b,L,T,S,w):i.vertexAttribPointer(b,L,T,x,S,w)}function M(b,L,T,x){_();let S=x.attributes,w=T.getAttributes(),P=L.defaultAttributeValues;for(let F in w){let D=w[F];if(D.location>=0){let X=S[F];if(X===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let $=X.normalized,et=X.itemSize,ht=t.get(X);if(ht===void 0)continue;let vt=ht.buffer,q=ht.type,ct=ht.bytesPerElement,k=q===i.INT||q===i.UNSIGNED_INT||X.gpuType===Fl;if(X.isInterleavedBufferAttribute){let G=X.data,Q=G.stride,nt=X.offset;if(G.isInstancedInterleavedBuffer){for(let pt=0;pt<D.locationSize;pt++)h(D.location+pt,G.meshPerAttribute);b.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pt=0;pt<D.locationSize;pt++)p(D.location+pt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let pt=0;pt<D.locationSize;pt++)y(D.location+pt,et/D.locationSize,q,$,Q*ct,(nt+et/D.locationSize*pt)*ct,k)}else{if(X.isInstancedBufferAttribute){for(let G=0;G<D.locationSize;G++)h(D.location+G,X.meshPerAttribute);b.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let G=0;G<D.locationSize;G++)p(D.location+G);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let G=0;G<D.locationSize;G++)y(D.location+G,et/D.locationSize,q,$,et*ct,et/D.locationSize*G*ct,k)}}else if(P!==void 0){let $=P[F];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(D.location,$);break;case 3:i.vertexAttrib3fv(D.location,$);break;case 4:i.vertexAttrib4fv(D.location,$);break;default:i.vertexAttrib1fv(D.location,$)}}}}v()}function R(){B();for(let b in n){let L=n[b];for(let T in L){let x=L[T];for(let S in x)g(x[S].object),delete x[S];delete L[T]}delete n[b]}}function I(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let T in L){let x=L[T];for(let S in x)g(x[S].object),delete x[S];delete L[T]}delete n[b.id]}function A(b){for(let L in n){let T=n[L];if(T[b.id]===void 0)continue;let x=T[b.id];for(let S in x)g(x[S].object),delete x[S];delete T[b.id]}}function B(){E(),o=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function r1(i,t,e){let n;function s(u){n=u}function r(u,g){i.drawArrays(n,u,g),e.update(g,n,1)}function o(u,g,d){d!==0&&(i.drawArraysInstanced(n,u,g,d),e.update(g,n,d))}function a(u,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,g,0,d);let f=0;for(let m=0;m<d;m++)f+=g[m];e.update(f,n,1)}function l(u,g,d,c){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)o(u[m],g[m],c[m]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,g,0,c,0,d);let m=0;for(let _=0;_<d;_++)m+=g[_]*c[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function o1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let B=A===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!B)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",g=l(u);g!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let d=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:I}}function a1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||n!==0||s;return s=c,n=d.length,f},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){e=g(d,c,0)},this.setState=function(d,c,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?g(null):u();else{let v=r?0:n,y=v*4,M=h.clippingState||null;l.value=M,M=g(m,c,y,f);for(let R=0;R!==y;++R)M[R]=e[R];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(d,c,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let h=f+_*4,v=c.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,M=f;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function c1(i){let t=new WeakMap;function e(o,a){return a===bc?o.mapping=Bs:a===Sc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bc||a===Sc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new il(l.height);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rs=class extends Fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=g*this.view.offsetY,l=a-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,nu=[.125,.215,.35,.446,.526,.582],es=20,ec=new rs,iu=new Rt,nc=null,ic=0,sc=0,rc=!1,ji=(1+Math.sqrt(5))/2,Ps=1/ji,su=[new H(-ji,Ps,0),new H(ji,Ps,0),new H(-Ps,0,ji),new H(Ps,0,ji),new H(0,ji,-Ps),new H(0,ji,Ps),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Lr,format:En,colorSpace:Ks,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(r)),this._blurMaterial=h1(r,t,e)}return s}_compileMaterial(t){let e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,n,s){let a=new sn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],g=this._renderer,d=g.autoClear,c=g.toneMapping;g.getClearColor(iu),g.toneMapping=Ti,g.autoClear=!1;let f=new Uo({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ke(new Ar,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(iu),_=!0);for(let h=0;h<6;h++){let v=h%3;v===0?(a.up.set(0,l[h],0),a.lookAt(u[h],0,0)):v===1?(a.up.set(0,0,l[h]),a.lookAt(0,u[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,u[h]));let y=this._cubeSize;xo(s,v*y,h>2?y:0,y,y),g.setRenderTarget(s),_&&g.render(m,a),g.render(t,a)}m.geometry.dispose(),m.material.dispose(),g.toneMapping=c,g.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Bs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=su[(s-r-1)%su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,d=new Ke(this._lodPlanes[s],u),c=u.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),_=r/m,p=isFinite(r)?1+Math.floor(g*_):es;p>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${es}`);let h=[],v=0;for(let A=0;A<es;++A){let B=A/_,E=Math.exp(-B*B/2);h.push(E),A===0?v+=E:A<p&&(v+=2*E)}for(let A=0;A<h.length;A++)h[A]=h[A]/v;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=h,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:y}=this;c.dTheta.value=m,c.mipInt.value=y-n;let M=this._sizeLods[s],R=3*M*(s>y-Ls?s-y+Ls:0),I=4*(this._cubeSize-M);xo(e,R,I,3*M,2*M),l.setRenderTarget(e),l.render(d,ec)}};function l1(i){let t=[],e=[],n=[],s=i,r=i-Ls+1+nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ls?l=nu[o-i+Ls-1]:o===0&&(l=0),n.push(l);let u=1/(a-2),g=-u,d=1+u,c=[g,g,d,g,d,d,g,g,d,d,g,d],f=6,m=6,_=3,p=2,h=1,v=new Float32Array(_*m*f),y=new Float32Array(p*m*f),M=new Float32Array(h*m*f);for(let I=0;I<f;I++){let A=I%3*2/3-1,B=I>2?0:-1,E=[A,B,0,A+2/3,B,0,A+2/3,B+1,0,A,B,0,A+2/3,B+1,0,A,B+1,0];v.set(E,_*m*I),y.set(c,p*m*I);let b=[I,I,I,I,I,I];M.set(b,h*m*I)}let R=new Ye;R.setAttribute("position",new An(v,_)),R.setAttribute("uv",new An(y,p)),R.setAttribute("faceIndex",new An(M,h)),t.push(R),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new ai(i,t,e);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h1(i,t,e){let n=new Float32Array(es),s=new H(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ou(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function au(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function u1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,u=l===bc||l===Sc,g=l===Bs||l===zs;if(u||g){let d=t.get(a),c=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new zo(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return u&&f&&f.height>0||g&&f&&s(f)?(e===null&&(e=new zo(i)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,u=6;for(let g=0;g<u;g++)a[g]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap;function o(d){let c=d.target;c.index!==null&&t.remove(c.index);for(let m in c.attributes)t.remove(c.attributes[m]);for(let m in c.morphAttributes){let _=c.morphAttributes[m];for(let p=0,h=_.length;p<h;p++)t.remove(_[p])}c.removeEventListener("dispose",o),delete s[c.id];let f=r.get(c);f&&(t.remove(f),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(d,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(d){let c=d.attributes;for(let m in c)t.update(c[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let _=f[m];for(let p=0,h=_.length;p<h;p++)t.update(_[p],i.ARRAY_BUFFER)}}function u(d){let c=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let y=0,M=v.length;y<M;y+=3){let R=v[y+0],I=v[y+1],A=v[y+2];c.push(R,I,I,A,A,R)}}else if(m!==void 0){let v=m.array;_=m.version;for(let y=0,M=v.length/3-1;y<M;y+=3){let R=y+0,I=y+1,A=y+2;c.push(R,I,I,A,A,R)}}else return;let p=new(Ju(c)?No:Li)(c,1);p.version=_;let h=r.get(d);h&&t.remove(h),r.set(d,p)}function g(d){let c=r.get(d);if(c){let f=d.index;f!==null&&c.version<f.version&&u(d)}else u(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:g}}function p1(i,t,e){let n;function s(c){n=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,f){i.drawElements(n,f,r,c*o),e.update(f,n,1)}function u(c,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,c*o,m),e.update(f,n,m))}function g(c,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,m);let p=0;for(let h=0;h<m;h++)p+=f[h];e.update(p,n,1)}function d(c,f,m,_){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<c.length;h++)u(c[h]/o,f[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,c,0,_,0,m);let h=0;for(let v=0;v<m;v++)h+=f[v]*_[v];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=g,this.renderMultiDrawInstances=d}function m1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let u=o.morphTargetInfluences,g=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=g!==void 0?g.length:0,c=n.get(a);if(c===void 0||c.count!==d){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};c!==void 0&&c.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let I=new Float32Array(M*R*4*d),A=new Po(I,M,R,d);A.type=Wn,A.needsUpdate=!0;let B=y*4;for(let b=0;b<d;b++){let L=p[b],T=h[b],x=v[b],S=M*R*4*b;for(let w=0;w<L.count;w++){let P=w*B;f===!0&&(s.fromBufferAttribute(L,w),I[S+P+0]=s.x,I[S+P+1]=s.y,I[S+P+2]=s.z,I[S+P+3]=0),m===!0&&(s.fromBufferAttribute(T,w),I[S+P+4]=s.x,I[S+P+5]=s.y,I[S+P+6]=s.z,I[S+P+7]=0),_===!0&&(s.fromBufferAttribute(x,w),I[S+P+8]=s.x,I[S+P+9]=s.y,I[S+P+10]=s.z,I[S+P+11]=x.itemSize===4?s.w:1)}}c={count:d,texture:A,size:new Xt(M,R)},n.set(a,c),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function _1(i,t,e,n){let s=new WeakMap;function r(l){let u=n.render.frame,g=l.geometry,d=t.get(l,g);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return d}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var ko=class extends rn{constructor(t,e,n,s,r,o,a,l,u,g=Us){if(g!==Us&&g!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&g===Us&&(n=is),n===void 0&&g===Vs&&(n=ks),super(null,s,r,o,a,l,g,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qu=new rn,cu=new ko(1,1),tf=new Po,ef=new el,nf=new Oo,lu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function Qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Ne(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Ne(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Ne(e,n)}}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Zu,r=cu):r=Qu,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function O1(i){switch(i){case 5126:return x1;case 35664:return v1;case 35665:return y1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return E1;case 35667:case 35671:return A1;case 35668:case 35672:return T1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return I1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(i,t){i.uniform1fv(this.addr,t)}function z1(i,t){let e=Qs(t,this.size,2);i.uniform2fv(this.addr,e)}function k1(i,t){let e=Qs(t,this.size,3);i.uniform3fv(this.addr,e)}function V1(i,t){let e=Qs(t,this.size,4);i.uniform4fv(this.addr,e)}function H1(i,t){let e=Qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G1(i,t){let e=Qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W1(i,t){let e=Qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X1(i,t){i.uniform1iv(this.addr,t)}function q1(i,t){i.uniform2iv(this.addr,t)}function Y1(i,t){i.uniform3iv(this.addr,t)}function Z1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function $1(i,t){i.uniform2uiv(this.addr,t)}function K1(i,t){i.uniform3uiv(this.addr,t)}function j1(i,t){i.uniform4uiv(this.addr,t)}function Q1(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qu,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function ig(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return k1;case 35666:return V1;case 35674:return H1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}var sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}},ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),o=oc.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){pu(e,u===void 0?new sl(a,i,t):new rl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ol(a),pu(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rg=37297,og=0;function ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gu=new $t;function cg(i){ee._getMatrix(gu,ee.workingColorSpace,i);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(t),o)}else return s}function lg(i,t){let e=cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hg(i,t){let e;switch(t){case Ud:e="Linear";break;case Nd:e="Reinhard";break;case Fd:e="Cineon";break;case Od:e="ACESFilmic";break;case zd:e="AgX";break;case kd:e="Neutral";break;case Bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vo=new H;function ug(){ee.getLuminanceCoefficients(vo);let i=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vr(i){return i!==""}function xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(mg,_g)}var gg=new Map;function _g(i,t){let e=Kt[t];if(e===void 0){let n=gg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(xg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case zs:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function Sg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function wg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yg(e),u=Mg(e),g=bg(e),d=Sg(e),c=wg(e),f=fg(e),m=dg(r),_=s.createProgram(),p,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),h.length>0&&(h+=`
`)):(p=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),h=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=al(o),o=xu(o,e),o=vu(o,e),a=al(a),a=xu(a,e),a=vu(a,e),o=yu(o),a=yu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=v+p+o,M=v+h+a,R=mu(s,s.VERTEX_SHADER,y),I=mu(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(_).trim(),x=s.getShaderInfoLog(R).trim(),S=s.getShaderInfoLog(I).trim(),w=!0,P=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,I);else{let F=_u(s,R,"vertex"),D=_u(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+T+`
`+F+`
`+D)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(x===""||S==="")&&(P=!1);P&&(L.diagnostics={runnable:w,programLog:T,vertexShader:{log:x,prefix:p},fragmentShader:{log:S,prefix:h}})}s.deleteShader(R),s.deleteShader(I),B=new Fs(s,_),E=pg(s,_)}let B;this.getUniforms=function(){return B===void 0&&A(this),B};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,rg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=I,this}var Ag=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};function Tg(i,t,e,n,s,r,o){let a=new Do,l=new cl,u=new Set,g=[],d=s.logarithmicDepthBuffer,c=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return u.add(E),E===0?"uv":`uv${E}`}function p(E,b,L,T,x){let S=T.fog,w=x.geometry,P=E.isMeshStandardMaterial?T.environment:null,F=(E.isMeshStandardMaterial?e:t).get(E.envMap||P),D=F&&F.mapping===Jo?F.image.height:null,X=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let $=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,et=$!==void 0?$.length:0,ht=0;w.morphAttributes.position!==void 0&&(ht=1),w.morphAttributes.normal!==void 0&&(ht=2),w.morphAttributes.color!==void 0&&(ht=3);let vt,q,ct,k;if(X){let ne=Vn[X];vt=ne.vertexShader,q=ne.fragmentShader}else vt=E.vertexShader,q=E.fragmentShader,l.update(E),ct=l.getVertexShaderID(E),k=l.getFragmentShaderID(E);let G=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),nt=x.isInstancedMesh===!0,pt=x.isBatchedMesh===!0,xt=!!E.map,J=!!E.matcap,z=!!F,U=!!E.aoMap,ft=!!E.lightMap,it=!!E.bumpMap,Y=!!E.normalMap,tt=!!E.displacementMap,lt=!!E.emissiveMap,yt=!!E.metalnessMap,N=!!E.roughnessMap,C=E.anisotropy>0,W=E.clearcoat>0,st=E.dispersion>0,gt=E.iridescence>0,_t=E.sheen>0,It=E.transmission>0,bt=C&&!!E.anisotropyMap,Et=W&&!!E.clearcoatMap,Nt=W&&!!E.clearcoatNormalMap,St=W&&!!E.clearcoatRoughnessMap,Pt=gt&&!!E.iridescenceMap,at=gt&&!!E.iridescenceThicknessMap,rt=_t&&!!E.sheenColorMap,Mt=_t&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,Dt=!!E.specularColorMap,Ot=!!E.specularIntensityMap,V=It&&!!E.transmissionMap,ot=It&&!!E.thicknessMap,Z=!!E.gradientMap,mt=!!E.alphaMap,At=E.alphaTest>0,Ct=!!E.alphaHash,qt=!!E.extensions,ae=Ti;E.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Ae={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:vt,fragmentShader:q,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:k,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:pt,batchingColor:pt&&x._colorsTexture!==null,instancing:nt,instancingColor:nt&&x.instanceColor!==null,instancingMorph:nt&&x.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ks,alphaToCoverage:!!E.alphaToCoverage,map:xt,matcap:J,envMap:z,envMapMode:z&&F.mapping,envMapCubeUVHeight:D,aoMap:U,lightMap:ft,bumpMap:it,normalMap:Y,displacementMap:c&&tt,emissiveMap:lt,normalMapObjectSpace:Y&&E.normalMapType===Xd,normalMapTangentSpace:Y&&E.normalMapType===Hl,metalnessMap:yt,roughnessMap:N,anisotropy:C,anisotropyMap:bt,clearcoat:W,clearcoatMap:Et,clearcoatNormalMap:Nt,clearcoatRoughnessMap:St,dispersion:st,iridescence:gt,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:_t,sheenColorMap:rt,sheenRoughnessMap:Mt,specularMap:Lt,specularColorMap:Dt,specularIntensityMap:Ot,transmission:It,transmissionMap:V,thicknessMap:ot,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Ds&&E.alphaToCoverage===!1,alphaMap:mt,alphaTest:At,alphaHash:Ct,combine:E.combine,mapUv:xt&&_(E.map.channel),aoMapUv:U&&_(E.aoMap.channel),lightMapUv:ft&&_(E.lightMap.channel),bumpMapUv:it&&_(E.bumpMap.channel),normalMapUv:Y&&_(E.normalMap.channel),displacementMapUv:tt&&_(E.displacementMap.channel),emissiveMapUv:lt&&_(E.emissiveMap.channel),metalnessMapUv:yt&&_(E.metalnessMap.channel),roughnessMapUv:N&&_(E.roughnessMap.channel),anisotropyMapUv:bt&&_(E.anisotropyMap.channel),clearcoatMapUv:Et&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(E.sheenRoughnessMap.channel),specularMapUv:Lt&&_(E.specularMap.channel),specularColorMapUv:Dt&&_(E.specularColorMap.channel),specularIntensityMapUv:Ot&&_(E.specularIntensityMap.channel),transmissionMapUv:V&&_(E.transmissionMap.channel),thicknessMapUv:ot&&_(E.thicknessMap.channel),alphaMapUv:mt&&_(E.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Y||C),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!w.attributes.uv&&(xt||mt),fog:!!S,useFog:E.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Q,skinning:x.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:xt&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===fe,decodeVideoTextureEmissive:lt&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===fe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&E.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ae.vertexUv1s=u.has(1),Ae.vertexUv2s=u.has(2),Ae.vertexUv3s=u.has(3),u.clear(),Ae}function h(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)b.push(L),b.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function v(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let b=m[E.type],L;if(b){let T=Vn[b];L=_p.clone(T.uniforms)}else L=E.uniforms;return L}function R(E,b){let L;for(let T=0,x=g.length;T<x;T++){let S=g[T];if(S.cacheKey===b){L=S,++L.usedTimes;break}}return L===void 0&&(L=new Eg(i,b,E,r),g.push(L)),L}function I(E){if(--E.usedTimes===0){let b=g.indexOf(E);g[b]=g[g.length-1],g.pop(),E.destroy()}}function A(E){l.remove(E)}function B(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:M,acquireProgram:R,releaseProgram:I,releaseShaderCache:A,programs:g,dispose:B}}function Cg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,c,f,m,_,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:c,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=c,h.material=f,h.groupOrder=m,h.renderOrder=d.renderOrder,h.z=_,h.group=p),t++,h}function a(d,c,f,m,_,p){let h=o(d,c,f,m,_,p);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):e.push(h)}function l(d,c,f,m,_,p){let h=o(d,c,f,m,_,p);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):e.unshift(h)}function u(d,c){e.length>1&&e.sort(d||Rg),n.length>1&&n.sort(c||bu),s.length>1&&s.sort(c||bu)}function g(){for(let d=t,c=i.length;d<c;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:g,sort:u}}function Ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Su,i.set(n,[o])):s>=r.length?(o=new Su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Rt};break;case"SpotLight":e={position:new H,direction:new H,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dg=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ng(i){let t=new Pg,e=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new H);let s=new H,r=new oe,o=new oe;function a(u){let g=0,d=0,c=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,p=0,h=0,v=0,y=0,M=0,R=0,I=0,A=0;u.sort(Ug);for(let E=0,b=u.length;E<b;E++){let L=u[E],T=L.color,x=L.intensity,S=L.distance,w=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)g+=T.r*x,d+=T.g*x,c+=T.b*x;else if(L.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(L.sh.coefficients[P],x);A++}else if(L.isDirectionalLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=w,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=P,f++}else if(L.isSpotLight){let P=t.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(T).multiplyScalar(x),P.distance=S,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,n.spot[_]=P;let F=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,F.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[_]=F.matrix,L.castShadow){let D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=w,M++}_++}else if(L.isRectAreaLight){let P=t.get(L);P.color.copy(T).multiplyScalar(x),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=P,p++}else if(L.isPointLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let F=L.shadow,D=e.get(L);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=w,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=P,m++}else if(L.isHemisphereLight){let P=t.get(L);P.skyColor.copy(L.color).multiplyScalar(x),P.groundColor.copy(L.groundColor).multiplyScalar(x),n.hemi[h]=P,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=d,n.ambient[2]=c;let B=n.hash;(B.directionalLength!==f||B.pointLength!==m||B.spotLength!==_||B.rectAreaLength!==p||B.hemiLength!==h||B.numDirectionalShadows!==v||B.numPointShadows!==y||B.numSpotShadows!==M||B.numSpotMaps!==R||B.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=m,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,B.directionalLength=f,B.pointLength=m,B.spotLength=_,B.rectAreaLength=p,B.hemiLength=h,B.numDirectionalShadows=v,B.numPointShadows=y,B.numSpotShadows=M,B.numSpotMaps=R,B.numLightProbes=A,n.version=Dg++)}function l(u,g){let d=0,c=0,f=0,m=0,_=0,p=g.matrixWorldInverse;for(let h=0,v=u.length;h<v;h++){let y=u[h];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(y.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=n.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),c++}else if(y.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function wu(i){let t=new Ng(i),e=[],n=[];function s(g){u.camera=g,e.length=0,n.length=0}function r(g){e.push(g)}function o(g){n.push(g)}function a(){t.setup(e)}function l(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wu(i),t.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hl=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new Tr,s=new Xt,r=new Xt,o=new Me,a=new hl({depthPacking:Wd}),l=new ul,u={},g=e.maxTextureSize,d={[Ci]:un,[un]:Ci,[vn]:vn},c=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(m,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let h=this.type;this.render=function(I,A,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Ai),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let x=h!==ei&&this.type===ei,S=h===ei&&this.type!==ei;for(let w=0,P=I.length;w<P;w++){let F=I[w],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let X=D.getFrameExtents();if(s.multiply(X),r.copy(D.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/X.x),s.x=r.x*X.x,D.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/X.y),s.y=r.y*X.y,D.mapSize.y=r.y)),D.map===null||x===!0||S===!0){let et=this.type!==ei?{minFilter:yn,magFilter:yn}:{};D.map!==null&&D.map.dispose(),D.map=new ai(s.x,s.y,et),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let $=D.getViewportCount();for(let et=0;et<$;et++){let ht=D.getViewport(et);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),T.viewport(o),D.updateMatrices(F,et),n=D.getFrustum(),M(A,B,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===ei&&v(D,B),D.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(E,b,L)};function v(I,A){let B=t.update(_);c.defines.VSM_SAMPLES!==I.blurSamples&&(c.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ai(s.x,s.y)),c.uniforms.shadow_pass.value=I.map.texture,c.uniforms.resolution.value=I.mapSize,c.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(A,null,B,c,_,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(A,null,B,f,_,null)}function y(I,A,B,E){let b=null,L=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)b=L;else if(b=B.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let T=b.uuid,x=A.uuid,S=u[T];S===void 0&&(S={},u[T]=S);let w=S[x];w===void 0&&(w=b.clone(),S[x]=w,A.addEventListener("dispose",R)),b=w}if(b.visible=A.visible,b.wireframe=A.wireframe,E===ei?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let T=i.properties.get(b);T.light=B}return b}function M(I,A,B,E,b){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===ei)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);let x=t.update(I),S=I.material;if(Array.isArray(S)){let w=x.groups;for(let P=0,F=w.length;P<F;P++){let D=w[P],X=S[D.materialIndex];if(X&&X.visible){let $=y(I,X,E,b);I.onBeforeShadow(i,I,A,B,x,$,D),i.renderBufferDirect(B,null,x,$,I,D),I.onAfterShadow(i,I,A,B,x,$,D)}}}else if(S.visible){let w=y(I,S,E,b);I.onBeforeShadow(i,I,A,B,x,w,null),i.renderBufferDirect(B,null,x,w,I,null),I.onAfterShadow(i,I,A,B,x,w,null)}}let T=I.children;for(let x=0,S=T.length;x<S;x++)M(T[x],A,B,E,b)}function R(I){I.target.removeEventListener("dispose",R);for(let B in u){let E=u[B],b=I.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var kg={[mc]:gc,[_c]:yc,[xc]:Mc,[Os]:vc,[gc]:mc,[yc]:_c,[Mc]:xc,[vc]:Os};function Vg(i,t){function e(){let V=!1,ot=new Me,Z=null,mt=new Me(0,0,0,0);return{setMask:function(At){Z!==At&&!V&&(i.colorMask(At,At,At,At),Z=At)},setLocked:function(At){V=At},setClear:function(At,Ct,qt,ae,Ae){Ae===!0&&(At*=ae,Ct*=ae,qt*=ae),ot.set(At,Ct,qt,ae),mt.equals(ot)===!1&&(i.clearColor(At,Ct,qt,ae),mt.copy(ot))},reset:function(){V=!1,Z=null,mt.set(-1,0,0,0)}}}function n(){let V=!1,ot=!1,Z=null,mt=null,At=null;return{setReversed:function(Ct){if(ot!==Ct){let qt=t.get("EXT_clip_control");ot?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let ae=At;At=null,this.setClear(ae)}ot=Ct},getReversed:function(){return ot},setTest:function(Ct){Ct?G(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ct){Z!==Ct&&!V&&(i.depthMask(Ct),Z=Ct)},setFunc:function(Ct){if(ot&&(Ct=kg[Ct]),mt!==Ct){switch(Ct){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Ct}},setLocked:function(Ct){V=Ct},setClear:function(Ct){At!==Ct&&(ot&&(Ct=1-Ct),i.clearDepth(Ct),At=Ct)},reset:function(){V=!1,Z=null,mt=null,At=null,ot=!1}}}function s(){let V=!1,ot=null,Z=null,mt=null,At=null,Ct=null,qt=null,ae=null,Ae=null;return{setTest:function(ne){V||(ne?G(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!V&&(i.stencilMask(ne),ot=ne)},setFunc:function(ne,mn,bn){(Z!==ne||mt!==mn||At!==bn)&&(i.stencilFunc(ne,mn,bn),Z=ne,mt=mn,At=bn)},setOp:function(ne,mn,bn){(Ct!==ne||qt!==mn||ae!==bn)&&(i.stencilOp(ne,mn,bn),Ct=ne,qt=mn,ae=bn)},setLocked:function(ne){V=ne},setClear:function(ne){Ae!==ne&&(i.clearStencil(ne),Ae=ne)},reset:function(){V=!1,ot=null,Z=null,mt=null,At=null,Ct=null,qt=null,ae=null,Ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,u=new WeakMap,g={},d={},c=new WeakMap,f=[],m=null,_=!1,p=null,h=null,v=null,y=null,M=null,R=null,I=null,A=new Rt(0,0,0),B=0,E=!1,b=null,L=null,T=null,x=null,S=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),P=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),P=F>=2);let X=null,$={},et=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),vt=new Me().fromArray(et),q=new Me().fromArray(ht);function ct(V,ot,Z,mt){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(V,Ct),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Z;qt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ot+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let k={};k[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Os),it(!1),Y(Eh),G(i.CULL_FACE),U(Ai);function G(V){g[V]!==!0&&(i.enable(V),g[V]=!0)}function Q(V){g[V]!==!1&&(i.disable(V),g[V]=!1)}function nt(V,ot){return d[V]!==ot?(i.bindFramebuffer(V,ot),d[V]=ot,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function pt(V,ot){let Z=f,mt=!1;if(V){Z=c.get(ot),Z===void 0&&(Z=[],c.set(ot,Z));let At=V.textures;if(Z.length!==At.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,qt=At.length;Ct<qt;Ct++)Z[Ct]=i.COLOR_ATTACHMENT0+Ct;Z.length=At.length,mt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,mt=!0);mt&&i.drawBuffers(Z)}function xt(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let J={[Qi]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};J[_d]=i.MIN,J[xd]=i.MAX;let z={[vd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,ot,Z,mt,At,Ct,qt,ae,Ae,ne){if(V===Ai){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(G(i.BLEND),_=!0),V!==pd){if(V!==p||ne!==E){if((h!==Qi||M!==Qi)&&(i.blendEquation(i.FUNC_ADD),h=Qi,M=Qi),ne)switch(V){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ah:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,y=null,R=null,I=null,A.set(0,0,0),B=0,p=V,E=ne}return}At=At||ot,Ct=Ct||Z,qt=qt||mt,(ot!==h||At!==M)&&(i.blendEquationSeparate(J[ot],J[At]),h=ot,M=At),(Z!==v||mt!==y||Ct!==R||qt!==I)&&(i.blendFuncSeparate(z[Z],z[mt],z[Ct],z[qt]),v=Z,y=mt,R=Ct,I=qt),(ae.equals(A)===!1||Ae!==B)&&(i.blendColor(ae.r,ae.g,ae.b,Ae),A.copy(ae),B=Ae),p=V,E=!1}function ft(V,ot){V.side===vn?Q(i.CULL_FACE):G(i.CULL_FACE);let Z=V.side===un;ot&&(Z=!Z),it(Z),V.blending===Ds&&V.transparent===!1?U(Ai):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let mt=V.stencilWrite;a.setTest(mt),mt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),lt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function Y(V){V!==fd?(G(i.CULL_FACE),V!==L&&(V===Eh?i.cullFace(i.BACK):V===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),L=V}function tt(V){V!==T&&(P&&i.lineWidth(V),T=V)}function lt(V,ot,Z){V?(G(i.POLYGON_OFFSET_FILL),(x!==ot||S!==Z)&&(i.polygonOffset(ot,Z),x=ot,S=Z)):Q(i.POLYGON_OFFSET_FILL)}function yt(V){V?G(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function N(V){V===void 0&&(V=i.TEXTURE0+w-1),X!==V&&(i.activeTexture(V),X=V)}function C(V,ot,Z){Z===void 0&&(X===null?Z=i.TEXTURE0+w-1:Z=X);let mt=$[Z];mt===void 0&&(mt={type:void 0,texture:void 0},$[Z]=mt),(mt.type!==V||mt.texture!==ot)&&(X!==Z&&(i.activeTexture(Z),X=Z),i.bindTexture(V,ot||k[V]),mt.type=V,mt.texture=ot)}function W(){let V=$[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(V){vt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),vt.copy(V))}function Mt(V){q.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),q.copy(V))}function Lt(V,ot){let Z=u.get(ot);Z===void 0&&(Z=new WeakMap,u.set(ot,Z));let mt=Z.get(V);mt===void 0&&(mt=i.getUniformBlockIndex(ot,V.name),Z.set(V,mt))}function Dt(V,ot){let mt=u.get(ot).get(V);l.get(ot)!==mt&&(i.uniformBlockBinding(ot,mt,V.__bindingPointIndex),l.set(ot,mt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},X=null,$={},d={},c=new WeakMap,f=[],m=null,_=!1,p=null,h=null,v=null,y=null,M=null,R=null,I=null,A=new Rt(0,0,0),B=0,E=!1,b=null,L=null,T=null,x=null,S=null,vt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Q,bindFramebuffer:nt,drawBuffers:pt,useProgram:xt,setBlending:U,setMaterial:ft,setFlipSided:it,setCullFace:Y,setLineWidth:tt,setPolygonOffset:lt,setScissorTest:yt,activeTexture:N,bindTexture:C,unbindTexture:W,compressedTexImage2D:st,compressedTexImage3D:gt,texImage2D:Pt,texImage3D:at,updateUBOMapping:Lt,uniformBlockBinding:Dt,texStorage2D:Nt,texStorage3D:St,texSubImage2D:_t,texSubImage3D:It,compressedTexSubImage2D:bt,compressedTexSubImage3D:Et,scissor:rt,viewport:Mt,reset:Ot}}function Eu(i,t,e,n){let s=Hg(n);switch(e){case Vu:return i*t;case Gu:return i*t;case Wu:return i*t*2;case Xu:return i*t/s.components*s.byteLength;case zl:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case Hu:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case So:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yu:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case oi:case Bu:return{byteLength:1,components:1};case wr:case zu:case Lr:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case is:case Fl:case Wn:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xt,g=new WeakMap,d,c=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,C){return f?new OffscreenCanvas(N,C):Er("canvas")}function _(N,C,W){let st=1,gt=yt(N);if((gt.width>W||gt.height>W)&&(st=W/Math.max(gt.width,gt.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(st*gt.width),It=Math.floor(st*gt.height);d===void 0&&(d=m(_t,It));let bt=C?m(_t,It):d;return bt.width=_t,bt.height=It,bt.getContext("2d").drawImage(N,0,0,_t,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+_t+"x"+It+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),N;return N}function p(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,C,W,st,gt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=C;if(C===i.RED&&(W===i.FLOAT&&(_t=i.R32F),W===i.HALF_FLOAT&&(_t=i.R16F),W===i.UNSIGNED_BYTE&&(_t=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(_t=i.R8UI),W===i.UNSIGNED_SHORT&&(_t=i.R16UI),W===i.UNSIGNED_INT&&(_t=i.R32UI),W===i.BYTE&&(_t=i.R8I),W===i.SHORT&&(_t=i.R16I),W===i.INT&&(_t=i.R32I)),C===i.RG&&(W===i.FLOAT&&(_t=i.RG32F),W===i.HALF_FLOAT&&(_t=i.RG16F),W===i.UNSIGNED_BYTE&&(_t=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(_t=i.RG8UI),W===i.UNSIGNED_SHORT&&(_t=i.RG16UI),W===i.UNSIGNED_INT&&(_t=i.RG32UI),W===i.BYTE&&(_t=i.RG8I),W===i.SHORT&&(_t=i.RG16I),W===i.INT&&(_t=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),W===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),W===i.UNSIGNED_INT&&(_t=i.RGB32UI),W===i.BYTE&&(_t=i.RGB8I),W===i.SHORT&&(_t=i.RGB16I),W===i.INT&&(_t=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),W===i.UNSIGNED_INT&&(_t=i.RGBA32UI),W===i.BYTE&&(_t=i.RGBA8I),W===i.SHORT&&(_t=i.RGBA16I),W===i.INT&&(_t=i.RGBA32I)),C===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),C===i.RGBA){let It=gt?$o:ee.getTransfer(st);W===i.FLOAT&&(_t=i.RGBA32F),W===i.HALF_FLOAT&&(_t=i.RGBA16F),W===i.UNSIGNED_BYTE&&(_t=It===fe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function M(N,C){let W;return N?C===null||C===is||C===ks?W=i.DEPTH24_STENCIL8:C===Wn?W=i.DEPTH32F_STENCIL8:C===wr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===is||C===ks?W=i.DEPTH_COMPONENT24:C===Wn?W=i.DEPTH_COMPONENT32F:C===wr&&(W=i.DEPTH_COMPONENT16),W}function R(N,C){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==Gn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function I(N){let C=N.target;C.removeEventListener("dispose",I),B(C),C.isVideoTexture&&g.delete(C)}function A(N){let C=N.target;C.removeEventListener("dispose",A),b(C)}function B(N){let C=n.get(N);if(C.__webglInit===void 0)return;let W=N.source,st=c.get(W);if(st){let gt=st[C.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&E(N),Object.keys(st).length===0&&c.delete(W)}n.remove(N)}function E(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let W=N.source,st=c.get(W);delete st[C.__cacheKey],o.memory.textures--}function b(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let gt=0;gt<C.__webglFramebuffer[st].length;gt++)i.deleteFramebuffer(C.__webglFramebuffer[st][gt]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=N.textures;for(let st=0,gt=W.length;st<gt;st++){let _t=n.get(W[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(W[st])}n.remove(N)}let L=0;function T(){L=0}function x(){let N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function S(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function w(N,C){let W=n.get(N);if(N.isVideoTexture&&tt(N),N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){let st=N.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,N,C);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function P(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){q(W,N,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function F(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){q(W,N,C);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function D(N,C){let W=n.get(N);if(N.version>0&&W.__version!==N.version){ct(W,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}let X={[Sr]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[wc]:i.MIRRORED_REPEAT},$={[yn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},et={[qd]:i.NEVER,[jd]:i.ALWAYS,[Yd]:i.LESS,[Zu]:i.LEQUAL,[Zd]:i.EQUAL,[Kd]:i.GEQUAL,[Jd]:i.GREATER,[$d]:i.NOTEQUAL};function ht(N,C){if(C.type===Wn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Gn||C.magFilter===Pa||C.magFilter===jr||C.magFilter===ii||C.minFilter===Gn||C.minFilter===Pa||C.minFilter===jr||C.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,X[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,X[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,X[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,$[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,$[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,et[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===yn||C.minFilter!==jr&&C.minFilter!==ii||C.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function vt(N,C){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",I));let st=C.source,gt=c.get(st);gt===void 0&&(gt={},c.set(st,gt));let _t=S(C);if(_t!==N.__cacheKey){gt[_t]===void 0&&(gt[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),gt[_t].usedTimes++;let It=gt[N.__cacheKey];It!==void 0&&(gt[N.__cacheKey].usedTimes--,It.usedTimes===0&&E(C)),N.__cacheKey=_t,N.__webglTexture=gt[_t].texture}return W}function q(N,C,W){let st=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=i.TEXTURE_3D);let gt=vt(N,C),_t=C.source;e.bindTexture(st,N.__webglTexture,i.TEXTURE0+W);let It=n.get(_t);if(_t.version!==It.__version||gt===!0){e.activeTexture(i.TEXTURE0+W);let bt=ee.getPrimaries(ee.workingColorSpace),Et=C.colorSpace===Hn?null:ee.getPrimaries(C.colorSpace),Nt=C.colorSpace===Hn||bt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let St=_(C.image,!1,s.maxTextureSize);St=lt(C,St);let Pt=r.convert(C.format,C.colorSpace),at=r.convert(C.type),rt=y(C.internalFormat,Pt,at,C.colorSpace,C.isVideoTexture);ht(st,C);let Mt,Lt=C.mipmaps,Dt=C.isVideoTexture!==!0,Ot=It.__version===void 0||gt===!0,V=_t.dataReady,ot=R(C,St);if(C.isDepthTexture)rt=M(C.format===Vs,C.type),Ot&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,rt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,rt,St.width,St.height,0,Pt,at,null));else if(C.isDataTexture)if(Lt.length>0){Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,Lt[0].width,Lt[0].height);for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,at,Mt.data):e.texImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Pt,at,Mt.data);C.generateMipmaps=!1}else Dt?(Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,St.width,St.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Pt,at,St.data)):e.texImage2D(i.TEXTURE_2D,0,rt,St.width,St.height,0,Pt,at,St.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Dt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,rt,Lt[0].width,Lt[0].height,St.depth);for(let Z=0,mt=Lt.length;Z<mt;Z++)if(Mt=Lt[Z],C.format!==En)if(Pt!==null)if(Dt){if(V)if(C.layerUpdates.size>0){let At=Eu(Mt.width,Mt.height,C.format,C.type);for(let Ct of C.layerUpdates){let qt=Mt.data.subarray(Ct*At/Mt.data.BYTES_PER_ELEMENT,(Ct+1)*At/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Ct,Mt.width,Mt.height,1,Pt,qt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,St.depth,Pt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,rt,Mt.width,Mt.height,St.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,St.depth,Pt,at,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,rt,Mt.width,Mt.height,St.depth,0,Pt,at,Mt.data)}else{Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,Lt[0].width,Lt[0].height);for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],C.format!==En?Pt!==null?Dt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,at,Mt.data):e.texImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Pt,at,Mt.data)}else if(C.isDataArrayTexture)if(Dt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,rt,St.width,St.height,St.depth),V)if(C.layerUpdates.size>0){let Z=Eu(St.width,St.height,C.format,C.type);for(let mt of C.layerUpdates){let At=St.data.subarray(mt*Z/St.data.BYTES_PER_ELEMENT,(mt+1)*Z/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,St.width,St.height,1,Pt,at,At)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Pt,at,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,St.width,St.height,St.depth,0,Pt,at,St.data);else if(C.isData3DTexture)Dt?(Ot&&e.texStorage3D(i.TEXTURE_3D,ot,rt,St.width,St.height,St.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Pt,at,St.data)):e.texImage3D(i.TEXTURE_3D,0,rt,St.width,St.height,St.depth,0,Pt,at,St.data);else if(C.isFramebufferTexture){if(Ot)if(Dt)e.texStorage2D(i.TEXTURE_2D,ot,rt,St.width,St.height);else{let Z=St.width,mt=St.height;for(let At=0;At<ot;At++)e.texImage2D(i.TEXTURE_2D,At,rt,Z,mt,0,Pt,at,null),Z>>=1,mt>>=1}}else if(Lt.length>0){if(Dt&&Ot){let Z=yt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,ot,rt,Z.width,Z.height)}for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Pt,at,Mt):e.texImage2D(i.TEXTURE_2D,Z,rt,Pt,at,Mt);C.generateMipmaps=!1}else if(Dt){if(Ot){let Z=yt(St);e.texStorage2D(i.TEXTURE_2D,ot,rt,Z.width,Z.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,at,St)}else e.texImage2D(i.TEXTURE_2D,0,rt,Pt,at,St);p(C)&&h(st),It.__version=_t.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ct(N,C,W){if(C.image.length!==6)return;let st=vt(N,C),gt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let _t=n.get(gt);if(gt.version!==_t.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let It=ee.getPrimaries(ee.workingColorSpace),bt=C.colorSpace===Hn?null:ee.getPrimaries(C.colorSpace),Et=C.colorSpace===Hn||It===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=C.isCompressedTexture||C.image[0].isCompressedTexture,St=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let mt=0;mt<6;mt++)!Nt&&!St?Pt[mt]=_(C.image[mt],!0,s.maxCubemapSize):Pt[mt]=St?C.image[mt].image:C.image[mt],Pt[mt]=lt(C,Pt[mt]);let at=Pt[0],rt=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),Lt=y(C.internalFormat,rt,Mt,C.colorSpace),Dt=C.isVideoTexture!==!0,Ot=_t.__version===void 0||st===!0,V=gt.dataReady,ot=R(C,at);ht(i.TEXTURE_CUBE_MAP,C);let Z;if(Nt){Dt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Lt,at.width,at.height);for(let mt=0;mt<6;mt++){Z=Pt[mt].mipmaps;for(let At=0;At<Z.length;At++){let Ct=Z[At];C.format!==En?rt!==null?Dt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,0,0,Ct.width,Ct.height,rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,Lt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,0,0,Ct.width,Ct.height,rt,Mt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,Lt,Ct.width,Ct.height,0,rt,Mt,Ct.data)}}}else{if(Z=C.mipmaps,Dt&&Ot){Z.length>0&&ot++;let mt=yt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Lt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Pt[mt].width,Pt[mt].height,rt,Mt,Pt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Lt,Pt[mt].width,Pt[mt].height,0,rt,Mt,Pt[mt].data);for(let At=0;At<Z.length;At++){let qt=Z[At].image[mt].image;Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,0,0,qt.width,qt.height,rt,Mt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,Lt,qt.width,qt.height,0,rt,Mt,qt.data)}}else{Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,rt,Mt,Pt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Lt,rt,Mt,Pt[mt]);for(let At=0;At<Z.length;At++){let Ct=Z[At];Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,0,0,rt,Mt,Ct.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,Lt,rt,Mt,Ct.image[mt])}}}p(C)&&h(i.TEXTURE_CUBE_MAP),_t.__version=gt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function k(N,C,W,st,gt,_t){let It=r.convert(W.format,W.colorSpace),bt=r.convert(W.type),Et=y(W.internalFormat,It,bt,W.colorSpace),Nt=n.get(C),St=n.get(W);if(St.__renderTarget=C,!Nt.__hasExternalTextures){let Pt=Math.max(1,C.width>>_t),at=Math.max(1,C.height>>_t);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,_t,Et,Pt,at,C.depth,0,It,bt,null):e.texImage2D(gt,_t,Et,Pt,at,0,It,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,gt,St.__webglTexture,0,it(C)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,gt,St.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(N,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let st=C.depthTexture,gt=st&&st.isDepthTexture?st.type:null,_t=M(C.stencilBuffer,gt),It=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=it(C);Y(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,_t,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,_t,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,_t,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,N)}else{let st=C.textures;for(let gt=0;gt<st.length;gt++){let _t=st[gt],It=r.convert(_t.format,_t.colorSpace),bt=r.convert(_t.type),Et=y(_t.internalFormat,It,bt,_t.colorSpace),Nt=it(C);W&&Y(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Et,C.width,C.height):Y(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Et,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Et,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),w(C.depthTexture,0);let gt=st.__webglTexture,_t=it(C);if(C.depthTexture.format===Us)Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(C.depthTexture.format===Vs)Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function nt(N){let C=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let st=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){let gt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",gt)};st.addEventListener("dispose",gt),C.__depthDisposeCallback=gt}C.__boundDepthTexture=st}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Q(C.__webglFramebuffer,N)}else if(W){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=i.createRenderbuffer(),G(C.__webglDepthbuffer[st],N,!1);else{let gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=C.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),G(C.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(N,C,W){let st=n.get(N);C!==void 0&&k(st.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&nt(N)}function xt(N){let C=N.texture,W=n.get(N),st=n.get(C);N.addEventListener("dispose",A);let gt=N.textures,_t=N.isWebGLCubeRenderTarget===!0,It=gt.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=C.version,o.memory.textures++),_t){W.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[bt]=[];for(let Et=0;Et<C.mipmaps.length;Et++)W.__webglFramebuffer[bt][Et]=i.createFramebuffer()}else W.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)W.__webglFramebuffer[bt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(It)for(let bt=0,Et=gt.length;bt<Et;bt++){let Nt=n.get(gt[bt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Y(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let bt=0;bt<gt.length;bt++){let Et=gt[bt];W.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[bt]);let Nt=r.convert(Et.format,Et.colorSpace),St=r.convert(Et.type),Pt=y(Et.internalFormat,Nt,St,Et.colorSpace,N.isXRRenderTarget===!0),at=it(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Pt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,W.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),G(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ht(i.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)k(W.__webglFramebuffer[bt][Et],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Et);else k(W.__webglFramebuffer[bt],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);p(C)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let bt=0,Et=gt.length;bt<Et;bt++){let Nt=gt[bt],St=n.get(Nt);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),ht(i.TEXTURE_2D,Nt),k(W.__webglFramebuffer,N,Nt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),p(Nt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,st.__webglTexture),ht(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let Et=0;Et<C.mipmaps.length;Et++)k(W.__webglFramebuffer[Et],N,C,i.COLOR_ATTACHMENT0,bt,Et);else k(W.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,bt,0);p(C)&&h(bt),e.unbindTexture()}N.depthBuffer&&nt(N)}function J(N){let C=N.textures;for(let W=0,st=C.length;W<st;W++){let gt=C[W];if(p(gt)){let _t=v(N),It=n.get(gt).__webglTexture;e.bindTexture(_t,It),h(_t),e.unbindTexture()}}}let z=[],U=[];function ft(N){if(N.samples>0){if(Y(N)===!1){let C=N.textures,W=N.width,st=N.height,gt=i.COLOR_BUFFER_BIT,_t=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(N),bt=C.length>1;if(bt)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Nt=n.get(C[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,gt,i.NEAREST),l===!0&&(z.length=0,U.length=0,z.push(i.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.resolveDepthBuffer===!1&&(z.push(_t),U.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Nt=n.get(C[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function it(N){return Math.min(s.maxSamples,N.samples)}function Y(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function tt(N){let C=o.render.frame;g.get(N)!==C&&(g.set(N,C),N.update())}function lt(N,C){let W=N.colorSpace,st=N.format,gt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Ks&&W!==Hn&&(ee.getTransfer(W)===fe?(st!==En||gt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=x,this.resetTextureUnits=T,this.setTexture2D=w,this.setTexture2DArray=P,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=pt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=Y}function Wg(i,t){function e(n,s=Hn){let r,o=ee.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.BYTE;if(n===zu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Hu)return i.RGB;if(n===En)return i.RGBA;if(n===Gu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===Xu)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===So||n===wo||n===Eo||n===Ao)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Ac||n===Tc||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ic||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Ic)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===qc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===Zc||n===Jc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),h=this._getHandJoint(u,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let g=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=g.position.distanceTo(d.position),f=.02,m=.005;u.inputState.pinching&&c>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,g=null,d=null,c=null,f=null,m=null,_=new dl,p=e.getContextAttributes(),h=null,v=null,y=[],M=[],R=new Xt,I=null,A=new sn;A.viewport=new Me;let B=new sn;B.viewport=new Me;let E=[A,B],b=new fl,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ct=y[q];return ct===void 0&&(ct=new yr,y[q]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(q){let ct=y[q];return ct===void 0&&(ct=new yr,y[q]=ct),ct.getGripSpace()},this.getHand=function(q){let ct=y[q];return ct===void 0&&(ct=new yr,y[q]=ct),ct.getHandSpace()};function x(q){let ct=M.indexOf(q.inputSource);if(ct===-1)return;let k=y[ct];k!==void 0&&(k.update(q.inputSource,q.frame,u||o),k.dispatchEvent({type:q.type,data:q.inputSource}))}function S(){s.removeEventListener("select",x),s.removeEventListener("selectstart",x),s.removeEventListener("selectend",x),s.removeEventListener("squeeze",x),s.removeEventListener("squeezestart",x),s.removeEventListener("squeezeend",x),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",w);for(let q=0;q<y.length;q++){let ct=M[q];ct!==null&&(M[q]=null,y[q].disconnect(ct))}L=null,T=null,_.reset(),t.setRenderTarget(h),f=null,c=null,d=null,s=null,v=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",x),s.addEventListener("selectstart",x),s.addEventListener("selectend",x),s.addEventListener("squeeze",x),s.addEventListener("squeezestart",x),s.addEventListener("squeezeend",x),s.addEventListener("end",S),s.addEventListener("inputsourceschange",w),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let ct={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ai(f.framebufferWidth,f.framebufferHeight,{format:En,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ct=null,k=null,G=null;p.depth&&(G=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=p.stencil?Vs:Us,k=p.stencil?ks:is);let Q={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};d=new XRWebGLBinding(s,e),c=d.createProjectionLayer(Q),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),v=new ai(c.textureWidth,c.textureHeight,{format:En,type:oi,depthTexture:new ko(c.textureWidth,c.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function w(q){for(let ct=0;ct<q.removed.length;ct++){let k=q.removed[ct],G=M.indexOf(k);G>=0&&(M[G]=null,y[G].disconnect(k))}for(let ct=0;ct<q.added.length;ct++){let k=q.added[ct],G=M.indexOf(k);if(G===-1){for(let nt=0;nt<y.length;nt++)if(nt>=M.length){M.push(k),G=nt;break}else if(M[nt]===null){M[nt]=k,G=nt;break}if(G===-1)break}let Q=y[G];Q&&Q.connect(k)}}let P=new H,F=new H;function D(q,ct,k){P.setFromMatrixPosition(ct.matrixWorld),F.setFromMatrixPosition(k.matrixWorld);let G=P.distanceTo(F),Q=ct.projectionMatrix.elements,nt=k.projectionMatrix.elements,pt=Q[14]/(Q[10]-1),xt=Q[14]/(Q[10]+1),J=(Q[9]+1)/Q[5],z=(Q[9]-1)/Q[5],U=(Q[8]-1)/Q[0],ft=(nt[8]+1)/nt[0],it=pt*U,Y=pt*ft,tt=G/(-U+ft),lt=tt*-U;if(ct.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(lt),q.translateZ(tt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Q[10]===-1)q.projectionMatrix.copy(ct.projectionMatrix),q.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let yt=pt+tt,N=xt+tt,C=it-lt,W=Y+(G-lt),st=J*xt/N*yt,gt=z*xt/N*yt;q.projectionMatrix.makePerspective(C,W,st,gt,yt,N),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function X(q,ct){ct===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ct.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ct=q.near,k=q.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(k=_.depthFar)),b.near=B.near=A.near=ct,b.far=B.far=A.far=k,(L!==b.near||T!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,T=b.far),A.layers.mask=q.layers.mask|2,B.layers.mask=q.layers.mask|4,b.layers.mask=A.layers.mask|B.layers.mask;let G=q.parent,Q=b.cameras;X(b,G);for(let nt=0;nt<Q.length;nt++)X(Q[nt],G);Q.length===2?D(b,A,B):b.projectionMatrix.copy(A.projectionMatrix),$(q,b,G)};function $(q,ct,k){k===null?q.matrix.copy(ct.matrixWorld):(q.matrix.copy(k.matrixWorld),q.matrix.invert(),q.matrix.multiply(ct.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ct.projectionMatrix),q.projectionMatrixInverse.copy(ct.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=jc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(q){l=q,c!==null&&(c.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let et=null;function ht(q,ct){if(g=ct.getViewerPose(u||o),m=ct,g!==null){let k=g.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let G=!1;k.length!==b.cameras.length&&(b.cameras.length=0,G=!0);for(let nt=0;nt<k.length;nt++){let pt=k[nt],xt=null;if(f!==null)xt=f.getViewport(pt);else{let z=d.getViewSubImage(c,pt);xt=z.viewport,nt===0&&(t.setRenderTargetTextures(v,z.colorTexture,c.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(v))}let J=E[nt];J===void 0&&(J=new sn,J.layers.enable(nt),J.viewport=new Me,E[nt]=J),J.matrix.fromArray(pt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(pt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(xt.x,xt.y,xt.width,xt.height),nt===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),G===!0&&b.cameras.push(J)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let nt=d.getDepthInformation(k[0]);nt&&nt.isValid&&nt.texture&&_.init(t,nt,s.renderState)}}for(let k=0;k<y.length;k++){let G=M[k],Q=y[k];G!==null&&Q!==void 0&&Q.update(G,ct,u||o)}et&&et(q,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}let vt=new ju;vt.setAnimationLoop(ht),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Ki=new Dn,Zg=new oe;function Jg(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Ku(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,v,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),g(p,h)):h.isMeshStandardMaterial?(r(p,h),c(p,h),h.isMeshPhysicalMaterial&&f(p,h,M)):h.isMeshMatcapMaterial?(r(p,h),m(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,v,y):h.isSpriteMaterial?u(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===un&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===un&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let v=t.get(h),y=v.envMap,M=v.envMapRotation;y&&(p.envMap.value=y,Ki.copy(M),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),p.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Ki)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,v,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*v,p.scale.value=y*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function g(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function c(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,v){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){let v=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let M=y.program;n.uniformBlockBinding(v,M)}function u(v,y){let M=s[v.id];M===void 0&&(m(v),M=g(v),s[v.id]=M,v.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(v,R);let I=t.render.frame;r[v.id]!==I&&(c(v),r[v.id]=I)}function g(v){let y=d();v.__bindingPointIndex=y;let M=i.createBuffer(),R=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){let y=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let I=0,A=M.length;I<A;I++){let B=Array.isArray(M[I])?M[I]:[M[I]];for(let E=0,b=B.length;E<b;E++){let L=B[E];if(f(L,I,E,R)===!0){let T=L.__offset,x=Array.isArray(L.value)?L.value:[L.value],S=0;for(let w=0;w<x.length;w++){let P=x[w],F=_(P);typeof P=="number"||typeof P=="boolean"?(L.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,T+S,L.__data)):P.isMatrix3?(L.__data[0]=P.elements[0],L.__data[1]=P.elements[1],L.__data[2]=P.elements[2],L.__data[3]=0,L.__data[4]=P.elements[3],L.__data[5]=P.elements[4],L.__data[6]=P.elements[5],L.__data[7]=0,L.__data[8]=P.elements[6],L.__data[9]=P.elements[7],L.__data[10]=P.elements[8],L.__data[11]=0):(P.toArray(L.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,M,R){let I=v.value,A=y+"_"+M;if(R[A]===void 0)return typeof I=="number"||typeof I=="boolean"?R[A]=I:R[A]=I.clone(),!0;{let B=R[A];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return R[A]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function m(v){let y=v.uniforms,M=0,R=16;for(let A=0,B=y.length;A<B;A++){let E=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,L=E.length;b<L;b++){let T=E[b],x=Array.isArray(T.value)?T.value:[T.value];for(let S=0,w=x.length;S<w;S++){let P=x[S],F=_(P),D=M%R,X=D%F.boundary,$=D+X;M+=X,$!==0&&R-$<F.storage&&(M+=R-$),T.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=M,M+=F.storage}}}let I=M%R;return I>0&&(M+=R-I),v.__size=M,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:u,dispose:h}}var os=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),p=null,h=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Ti,this.toneMappingExposure=1;let M=this,R=!1,I=0,A=0,B=null,E=-1,b=null,L=new Me,T=new Me,x=null,S=new Rt(0),w=0,P=e.width,F=e.height,D=1,X=null,$=null,et=new Me(0,0,P,F),ht=new Me(0,0,P,F),vt=!1,q=new Tr,ct=!1,k=!1,G=new oe,Q=new oe,nt=new H,pt=new Me,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function z(){return B===null?D:1}let U=n;function ft(O,K){return e.getContext(O,K)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){let K="webgl2";if(U=ft(K,O),U===null)throw ft(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let it,Y,tt,lt,yt,N,C,W,st,gt,_t,It,bt,Et,Nt,St,Pt,at,rt,Mt,Lt,Dt,Ot,V;function ot(){it=new f1(U),it.init(),Dt=new Wg(U,it),Y=new o1(U,it,t,Dt),tt=new Vg(U,it),Y.reverseDepthBuffer&&c&&tt.buffers.depth.setReversed(!0),lt=new m1(U),yt=new Cg,N=new Gg(U,it,tt,yt,Y,Dt,lt),C=new c1(M),W=new u1(M),st=new bp(U),Ot=new s1(U,st),gt=new d1(U,st,lt,Ot),_t=new _1(U,gt,st,lt),rt=new g1(U,Y,N),St=new a1(yt),It=new Tg(M,C,W,it,Y,Ot,St),bt=new Jg(M,yt),Et=new Ig,Nt=new Fg(it),at=new i1(M,C,W,tt,_t,f,l),Pt=new zg(M,_t,Y),V=new $g(U,lt,Y,tt),Mt=new r1(U,it,lt),Lt=new p1(U,it,lt),lt.programs=It.programs,M.capabilities=Y,M.extensions=it,M.properties=yt,M.renderLists=Et,M.shadowMap=Pt,M.state=tt,M.info=lt}ot();let Z=new pl(M,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let O=it.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=it.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(O){O!==void 0&&(D=O,this.setSize(P,F,!1))},this.getSize=function(O){return O.set(P,F)},this.setSize=function(O,K,ut=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=O,F=K,e.width=Math.floor(O*D),e.height=Math.floor(K*D),ut===!0&&(e.style.width=O+"px",e.style.height=K+"px"),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(P*D,F*D).floor()},this.setDrawingBufferSize=function(O,K,ut){P=O,F=K,D=ut,e.width=Math.floor(O*ut),e.height=Math.floor(K*ut),this.setViewport(0,0,O,K)},this.getCurrentViewport=function(O){return O.copy(L)},this.getViewport=function(O){return O.copy(et)},this.setViewport=function(O,K,ut,dt){O.isVector4?et.set(O.x,O.y,O.z,O.w):et.set(O,K,ut,dt),tt.viewport(L.copy(et).multiplyScalar(D).round())},this.getScissor=function(O){return O.copy(ht)},this.setScissor=function(O,K,ut,dt){O.isVector4?ht.set(O.x,O.y,O.z,O.w):ht.set(O,K,ut,dt),tt.scissor(T.copy(ht).multiplyScalar(D).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(O){tt.setScissorTest(vt=O)},this.setOpaqueSort=function(O){X=O},this.setTransparentSort=function(O){$=O},this.getClearColor=function(O){return O.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(O=!0,K=!0,ut=!0){let dt=0;if(O){let j=!1;if(B!==null){let Tt=B.texture.format;j=Tt===Vl||Tt===kl||Tt===zl}if(j){let Tt=B.texture.type,Ft=Tt===oi||Tt===is||Tt===wr||Tt===ks||Tt===Ol||Tt===Bl,Bt=at.getClearColor(),zt=at.getClearAlpha(),Zt=Bt.r,Jt=Bt.g,kt=Bt.b;Ft?(m[0]=Zt,m[1]=Jt,m[2]=kt,m[3]=zt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Zt,_[1]=Jt,_[2]=kt,_[3]=zt,U.clearBufferiv(U.COLOR,0,_))}else dt|=U.COLOR_BUFFER_BIT}K&&(dt|=U.DEPTH_BUFFER_BIT),ut&&(dt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Et.dispose(),Nt.dispose(),yt.dispose(),C.dispose(),W.dispose(),_t.dispose(),Ot.dispose(),V.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",_h),Z.removeEventListener("sessionend",xh),Xi.stop()};function mt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let O=lt.autoReset,K=Pt.enabled,ut=Pt.autoUpdate,dt=Pt.needsUpdate,j=Pt.type;ot(),lt.autoReset=O,Pt.enabled=K,Pt.autoUpdate=ut,Pt.needsUpdate=dt,Pt.type=j}function Ct(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function qt(O){let K=O.target;K.removeEventListener("dispose",qt),ae(K)}function ae(O){Ae(O),yt.remove(O)}function Ae(O){let K=yt.get(O).programs;K!==void 0&&(K.forEach(function(ut){It.releaseProgram(ut)}),O.isShaderMaterial&&It.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,ut,dt,j,Tt){K===null&&(K=xt);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,Bt=ld(O,K,ut,dt,j);tt.setMaterial(dt,Ft);let zt=ut.index,Zt=1;if(dt.wireframe===!0){if(zt=gt.getWireframeAttribute(ut),zt===void 0)return;Zt=2}let Jt=ut.drawRange,kt=ut.attributes.position,ie=Jt.start*Zt,ge=(Jt.start+Jt.count)*Zt;Tt!==null&&(ie=Math.max(ie,Tt.start*Zt),ge=Math.min(ge,(Tt.start+Tt.count)*Zt)),zt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,zt.count)):kt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,kt.count));let ve=ge-ie;if(ve<0||ve===1/0)return;Ot.setup(j,dt,Bt,ut,zt);let ln,ce=Mt;if(zt!==null&&(ln=st.get(zt),ce=Lt,ce.setIndex(ln)),j.isMesh)dt.wireframe===!0?(tt.setLineWidth(dt.wireframeLinewidth*z()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(j.isLine){let Vt=dt.linewidth;Vt===void 0&&(Vt=1),tt.setLineWidth(Vt*z()),j.isLineSegments?ce.setMode(U.LINES):j.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else j.isPoints?ce.setMode(U.POINTS):j.isSprite&&ce.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Vt=j._multiDrawStarts,Jn=j._multiDrawCounts,le=j._multiDrawCount,Rn=zt?st.get(zt).bytesPerElement:1,_s=yt.get(dt).currentProgram.getUniforms();for(let gn=0;gn<le;gn++)_s.setValue(U,"_gl_DrawID",gn),ce.render(Vt[gn]/Rn,Jn[gn])}else if(j.isInstancedMesh)ce.renderInstances(ie,ve,j.count);else if(ut.isInstancedBufferGeometry){let Vt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Jn=Math.min(ut.instanceCount,Vt);ce.renderInstances(ie,ve,Jn)}else ce.render(ie,ve)};function ne(O,K,ut){O.transparent===!0&&O.side===vn&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,Kr(O,K,ut),O.side=Ci,O.needsUpdate=!0,Kr(O,K,ut),O.side=vn):Kr(O,K,ut)}this.compile=function(O,K,ut=null){ut===null&&(ut=O),h=Nt.get(ut),h.init(K),y.push(h),ut.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(h.pushLight(j),j.castShadow&&h.pushShadow(j))}),O!==ut&&O.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(h.pushLight(j),j.castShadow&&h.pushShadow(j))}),h.setupLights();let dt=new Set;return O.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Bt=Tt[Ft];ne(Bt,ut,j),dt.add(Bt)}else ne(Tt,ut,j),dt.add(Tt)}),y.pop(),h=null,dt},this.compileAsync=function(O,K,ut=null){let dt=this.compile(O,K,ut);return new Promise(j=>{function Tt(){if(dt.forEach(function(Ft){yt.get(Ft).currentProgram.isReady()&&dt.delete(Ft)}),dt.size===0){j(O);return}setTimeout(Tt,10)}it.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let mn=null;function bn(O){mn&&mn(O)}function _h(){Xi.stop()}function xh(){Xi.start()}let Xi=new ju;Xi.setAnimationLoop(bn),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(O){mn=O,Z.setAnimationLoop(O),O===null?Xi.stop():Xi.start()},Z.addEventListener("sessionstart",_h),Z.addEventListener("sessionend",xh),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(K),K=Z.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,K,B),h=Nt.get(O,y.length),h.init(K),y.push(h),Q.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix(Q),k=this.localClippingEnabled,ct=St.init(this.clippingPlanes,k),p=Et.get(O,v.length),p.init(),v.push(p),Z.enabled===!0&&Z.isPresenting===!0){let Tt=M.xr.getDepthSensingMesh();Tt!==null&&Ia(Tt,K,-1/0,M.sortObjects)}Ia(O,K,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,$),J=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,J&&at.addToRenderList(p,O),this.info.render.frame++,ct===!0&&St.beginShadows();let ut=h.state.shadowsArray;Pt.render(ut,O,K),ct===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=p.opaque,j=p.transmissive;if(h.setupLights(),K.isArrayCamera){let Tt=K.cameras;if(j.length>0)for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++){let zt=Tt[Ft];yh(dt,j,O,zt)}J&&at.render(O);for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++){let zt=Tt[Ft];vh(p,O,zt,zt.viewport)}}else j.length>0&&yh(dt,j,O,K),J&&at.render(O),vh(p,O,K);B!==null&&(N.updateMultisampleRenderTarget(B),N.updateRenderTargetMipmap(B)),O.isScene===!0&&O.onAfterRender(M,O,K),Ot.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(h=y[y.length-1],ct===!0&&St.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Ia(O,K,ut,dt){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)ut=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)h.pushLight(O),O.castShadow&&h.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||q.intersectsSprite(O)){dt&&pt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Q);let Ft=_t.update(O),Bt=O.material;Bt.visible&&p.push(O,Ft,Bt,ut,pt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||q.intersectsObject(O))){let Ft=_t.update(O),Bt=O.material;if(dt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),pt.copy(O.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),pt.copy(Ft.boundingSphere.center)),pt.applyMatrix4(O.matrixWorld).applyMatrix4(Q)),Array.isArray(Bt)){let zt=Ft.groups;for(let Zt=0,Jt=zt.length;Zt<Jt;Zt++){let kt=zt[Zt],ie=Bt[kt.materialIndex];ie&&ie.visible&&p.push(O,Ft,ie,ut,pt.z,kt)}}else Bt.visible&&p.push(O,Ft,Bt,ut,pt.z,null)}}let Tt=O.children;for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++)Ia(Tt[Ft],K,ut,dt)}function vh(O,K,ut,dt){let j=O.opaque,Tt=O.transmissive,Ft=O.transparent;h.setupLightsView(ut),ct===!0&&St.setGlobalState(M.clippingPlanes,ut),dt&&tt.viewport(L.copy(dt)),j.length>0&&$r(j,K,ut),Tt.length>0&&$r(Tt,K,ut),Ft.length>0&&$r(Ft,K,ut),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function yh(O,K,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[dt.id]===void 0&&(h.state.transmissionRenderTarget[dt.id]=new ai(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Lr:oi,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let Tt=h.state.transmissionRenderTarget[dt.id],Ft=dt.viewport||L;Tt.setSize(Ft.z,Ft.w);let Bt=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(S),w=M.getClearAlpha(),w<1&&M.setClearColor(16777215,.5),M.clear(),J&&at.render(ut);let zt=M.toneMapping;M.toneMapping=Ti;let Zt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),h.setupLightsView(dt),ct===!0&&St.setGlobalState(M.clippingPlanes,dt),$r(O,ut,dt),N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let kt=0,ie=K.length;kt<ie;kt++){let ge=K[kt],ve=ge.object,ln=ge.geometry,ce=ge.material,Vt=ge.group;if(ce.side===vn&&ve.layers.test(dt.layers)){let Jn=ce.side;ce.side=un,ce.needsUpdate=!0,Mh(ve,ut,dt,ln,ce,Vt),ce.side=Jn,ce.needsUpdate=!0,Jt=!0}}Jt===!0&&(N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Bt),M.setClearColor(S,w),Zt!==void 0&&(dt.viewport=Zt),M.toneMapping=zt}function $r(O,K,ut){let dt=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Tt=O.length;j<Tt;j++){let Ft=O[j],Bt=Ft.object,zt=Ft.geometry,Zt=dt===null?Ft.material:dt,Jt=Ft.group;Bt.layers.test(ut.layers)&&Mh(Bt,K,ut,zt,Zt,Jt)}}function Mh(O,K,ut,dt,j,Tt){O.onBeforeRender(M,K,ut,dt,j,Tt),O.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),j.onBeforeRender(M,K,ut,dt,O,Tt),j.transparent===!0&&j.side===vn&&j.forceSinglePass===!1?(j.side=un,j.needsUpdate=!0,M.renderBufferDirect(ut,K,dt,j,O,Tt),j.side=Ci,j.needsUpdate=!0,M.renderBufferDirect(ut,K,dt,j,O,Tt),j.side=vn):M.renderBufferDirect(ut,K,dt,j,O,Tt),O.onAfterRender(M,K,ut,dt,j,Tt)}function Kr(O,K,ut){K.isScene!==!0&&(K=xt);let dt=yt.get(O),j=h.state.lights,Tt=h.state.shadowsArray,Ft=j.state.version,Bt=It.getParameters(O,j.state,Tt,K,ut),zt=It.getProgramCacheKey(Bt),Zt=dt.programs;dt.environment=O.isMeshStandardMaterial?K.environment:null,dt.fog=K.fog,dt.envMap=(O.isMeshStandardMaterial?W:C).get(O.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&O.envMap===null?K.environmentRotation:O.envMapRotation,Zt===void 0&&(O.addEventListener("dispose",qt),Zt=new Map,dt.programs=Zt);let Jt=Zt.get(zt);if(Jt!==void 0){if(dt.currentProgram===Jt&&dt.lightsStateVersion===Ft)return Sh(O,Bt),Jt}else Bt.uniforms=It.getUniforms(O),O.onBeforeCompile(Bt,M),Jt=It.acquireProgram(Bt,zt),Zt.set(zt,Jt),dt.uniforms=Bt.uniforms;let kt=dt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(kt.clippingPlanes=St.uniform),Sh(O,Bt),dt.needsLights=ud(O),dt.lightsStateVersion=Ft,dt.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.directionalShadowMap.value=j.state.directionalShadowMap,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotShadowMap.value=j.state.spotShadowMap,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMap.value=j.state.pointShadowMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),dt.currentProgram=Jt,dt.uniformsList=null,Jt}function bh(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=Fs.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function Sh(O,K){let ut=yt.get(O);ut.outputColorSpace=K.outputColorSpace,ut.batching=K.batching,ut.batchingColor=K.batchingColor,ut.instancing=K.instancing,ut.instancingColor=K.instancingColor,ut.instancingMorph=K.instancingMorph,ut.skinning=K.skinning,ut.morphTargets=K.morphTargets,ut.morphNormals=K.morphNormals,ut.morphColors=K.morphColors,ut.morphTargetsCount=K.morphTargetsCount,ut.numClippingPlanes=K.numClippingPlanes,ut.numIntersection=K.numClipIntersection,ut.vertexAlphas=K.vertexAlphas,ut.vertexTangents=K.vertexTangents,ut.toneMapping=K.toneMapping}function ld(O,K,ut,dt,j){K.isScene!==!0&&(K=xt),N.resetTextureUnits();let Tt=K.fog,Ft=dt.isMeshStandardMaterial?K.environment:null,Bt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ks,zt=(dt.isMeshStandardMaterial?W:C).get(dt.envMap||Ft),Zt=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Jt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),kt=!!ut.morphAttributes.position,ie=!!ut.morphAttributes.normal,ge=!!ut.morphAttributes.color,ve=Ti;dt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ve=M.toneMapping);let ln=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ce=ln!==void 0?ln.length:0,Vt=yt.get(dt),Jn=h.state.lights;if(ct===!0&&(k===!0||O!==b)){let Sn=O===b&&dt.id===E;St.setState(dt,O,Sn)}let le=!1;dt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Jn.state.version||Vt.outputColorSpace!==Bt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==zt||dt.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==St.numPlanes||Vt.numIntersection!==St.numIntersection)||Vt.vertexAlphas!==Zt||Vt.vertexTangents!==Jt||Vt.morphTargets!==kt||Vt.morphNormals!==ie||Vt.morphColors!==ge||Vt.toneMapping!==ve||Vt.morphTargetsCount!==ce)&&(le=!0):(le=!0,Vt.__version=dt.version);let Rn=Vt.currentProgram;le===!0&&(Rn=Kr(dt,K,j));let _s=!1,gn=!1,ur=!1,ye=Rn.getUniforms(),kn=Vt.uniforms;if(tt.useProgram(Rn.program)&&(_s=!0,gn=!0,ur=!0),dt.id!==E&&(E=dt.id,gn=!0),_s||b!==O){tt.buffers.depth.getReversed()?(G.copy(O.projectionMatrix),np(G),ip(G),ye.setValue(U,"projectionMatrix",G)):ye.setValue(U,"projectionMatrix",O.projectionMatrix),ye.setValue(U,"viewMatrix",O.matrixWorldInverse);let xi=ye.map.cameraPosition;xi!==void 0&&xi.setValue(U,nt.setFromMatrixPosition(O.matrixWorld)),Y.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&ye.setValue(U,"isOrthographic",O.isOrthographicCamera===!0),b!==O&&(b=O,gn=!0,ur=!0)}if(j.isSkinnedMesh){ye.setOptional(U,j,"bindMatrix"),ye.setOptional(U,j,"bindMatrixInverse");let Sn=j.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),ye.setValue(U,"boneTexture",Sn.boneTexture,N))}j.isBatchedMesh&&(ye.setOptional(U,j,"batchingTexture"),ye.setValue(U,"batchingTexture",j._matricesTexture,N),ye.setOptional(U,j,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",j._indirectTexture,N),ye.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",j._colorsTexture,N));let fr=ut.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&rt.update(j,ut,Rn),(gn||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,ye.setValue(U,"receiveShadow",j.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(kn.envMap.value=zt,kn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&K.environment!==null&&(kn.envMapIntensity.value=K.environmentIntensity),gn&&(ye.setValue(U,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&hd(kn,ur),Tt&&dt.fog===!0&&bt.refreshFogUniforms(kn,Tt),bt.refreshMaterialUniforms(kn,dt,D,F,h.state.transmissionRenderTarget[O.id]),Fs.upload(U,bh(Vt),kn,N)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Fs.upload(U,bh(Vt),kn,N),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&ye.setValue(U,"center",j.center),ye.setValue(U,"modelViewMatrix",j.modelViewMatrix),ye.setValue(U,"normalMatrix",j.normalMatrix),ye.setValue(U,"modelMatrix",j.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Sn=dt.uniformsGroups;for(let xi=0,vi=Sn.length;xi<vi;xi++){let wh=Sn[xi];V.update(wh,Rn),V.bind(wh,Rn)}}return Rn}function hd(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function ud(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(O,K,ut){yt.get(O.texture).__webglTexture=K,yt.get(O.depthTexture).__webglTexture=ut;let dt=yt.get(O);dt.__hasExternalTextures=!0,dt.__autoAllocateDepthBuffer=ut===void 0,dt.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,K){let ut=yt.get(O);ut.__webglFramebuffer=K,ut.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(O,K=0,ut=0){B=O,I=K,A=ut;let dt=!0,j=null,Tt=!1,Ft=!1;if(O){let zt=yt.get(O);if(zt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),dt=!1;else if(zt.__webglFramebuffer===void 0)N.setupRenderTarget(O);else if(zt.__hasExternalTextures)N.rebindTextures(O,yt.get(O.texture).__webglTexture,yt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let kt=O.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&yt.has(kt)&&(O.width!==kt.image.width||O.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(O)}}let Zt=O.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);let Jt=yt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?j=Jt[K][ut]:j=Jt[K],Tt=!0):O.samples>0&&N.useMultisampledRTT(O)===!1?j=yt.get(O).__webglMultisampledFramebuffer:Array.isArray(Jt)?j=Jt[ut]:j=Jt,L.copy(O.viewport),T.copy(O.scissor),x=O.scissorTest}else L.copy(et).multiplyScalar(D).floor(),T.copy(ht).multiplyScalar(D).floor(),x=vt;if(tt.bindFramebuffer(U.FRAMEBUFFER,j)&&dt&&tt.drawBuffers(O,j),tt.viewport(L),tt.scissor(T),tt.setScissorTest(x),Tt){let zt=yt.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,zt.__webglTexture,ut)}else if(Ft){let zt=yt.get(O.texture),Zt=K||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,ut||0,Zt)}E=-1},this.readRenderTargetPixels=function(O,K,ut,dt,j,Tt,Ft){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=yt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){tt.bindFramebuffer(U.FRAMEBUFFER,Bt);try{let zt=O.texture,Zt=zt.format,Jt=zt.type;if(!Y.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-dt&&ut>=0&&ut<=O.height-j&&U.readPixels(K,ut,dt,j,Dt.convert(Zt),Dt.convert(Jt),Tt)}finally{let zt=B!==null?yt.get(B).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(O,K,ut,dt,j,Tt,Ft){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=yt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){let zt=O.texture,Zt=zt.format,Jt=zt.type;if(!Y.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=O.width-dt&&ut>=0&&ut<=O.height-j){tt.bindFramebuffer(U.FRAMEBUFFER,Bt);let kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(K,ut,dt,j,Dt.convert(Zt),Dt.convert(Jt),0);let ie=B!==null?yt.get(B).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,ie);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ep(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.deleteBuffer(kt),U.deleteSync(ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,K=null,ut=0){O.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,O=arguments[1]);let dt=Math.pow(2,-ut),j=Math.floor(O.image.width*dt),Tt=Math.floor(O.image.height*dt),Ft=K!==null?K.x:0,Bt=K!==null?K.y:0;N.setTexture2D(O,0),U.copyTexSubImage2D(U.TEXTURE_2D,ut,0,0,Ft,Bt,j,Tt),tt.unbindTexture()},this.copyTextureToTexture=function(O,K,ut=null,dt=null,j=0){O.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),dt=arguments[0]||null,O=arguments[1],K=arguments[2],j=arguments[3]||0,ut=null);let Tt,Ft,Bt,zt,Zt,Jt,kt,ie,ge,ve=O.isCompressedTexture?O.mipmaps[j]:O.image;ut!==null?(Tt=ut.max.x-ut.min.x,Ft=ut.max.y-ut.min.y,Bt=ut.isBox3?ut.max.z-ut.min.z:1,zt=ut.min.x,Zt=ut.min.y,Jt=ut.isBox3?ut.min.z:0):(Tt=ve.width,Ft=ve.height,Bt=ve.depth||1,zt=0,Zt=0,Jt=0),dt!==null?(kt=dt.x,ie=dt.y,ge=dt.z):(kt=0,ie=0,ge=0);let ln=Dt.convert(K.format),ce=Dt.convert(K.type),Vt;K.isData3DTexture?(N.setTexture3D(K,0),Vt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(N.setTexture2DArray(K,0),Vt=U.TEXTURE_2D_ARRAY):(N.setTexture2D(K,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let Jn=U.getParameter(U.UNPACK_ROW_LENGTH),le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Rn=U.getParameter(U.UNPACK_SKIP_PIXELS),_s=U.getParameter(U.UNPACK_SKIP_ROWS),gn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let ur=O.isDataArrayTexture||O.isData3DTexture,ye=K.isDataArrayTexture||K.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let kn=yt.get(O),fr=yt.get(K),Sn=yt.get(kn.__renderTarget),xi=yt.get(fr.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Sn.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let vi=0;vi<Bt;vi++)ur&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(O).__webglTexture,j,Jt+vi),O.isDepthTexture?(ye&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(K).__webglTexture,j,ge+vi),U.blitFramebuffer(zt,Zt,Tt,Ft,kt,ie,Tt,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST)):ye?U.copyTexSubImage3D(Vt,j,kt,ie,ge+vi,zt,Zt,Tt,Ft):U.copyTexSubImage2D(Vt,j,kt,ie,ge+vi,zt,Zt,Tt,Ft);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?O.isDataTexture||O.isData3DTexture?U.texSubImage3D(Vt,j,kt,ie,ge,Tt,Ft,Bt,ln,ce,ve.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,j,kt,ie,ge,Tt,Ft,Bt,ln,ve.data):U.texSubImage3D(Vt,j,kt,ie,ge,Tt,Ft,Bt,ln,ce,ve):O.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,j,kt,ie,Tt,Ft,ln,ce,ve.data):O.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,j,kt,ie,ve.width,ve.height,ln,ve.data):U.texSubImage2D(U.TEXTURE_2D,j,kt,ie,Tt,Ft,ln,ce,ve);U.pixelStorei(U.UNPACK_ROW_LENGTH,Jn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rn),U.pixelStorei(U.UNPACK_SKIP_ROWS,_s),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gn),j===0&&K.generateMipmaps&&U.generateMipmap(Vt),tt.unbindTexture()},this.copyTextureToTexture3D=function(O,K,ut=null,dt=null,j=0){return O.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,dt=arguments[1]||null,O=arguments[2],K=arguments[3],j=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,K,ut,dt,j)},this.initRenderTarget=function(O){yt.get(O).__webglFramebuffer===void 0&&N.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?N.setTextureCube(O,0):O.isData3DTexture?N.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?N.setTexture2DArray(O,0):N.setTexture2D(O,0),tt.unbindTexture()},this.resetState=function(){I=0,A=0,B=null,tt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Gs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Au=new H,Tu=new Me,Cu=new Me,Kg=new H,Ru=new oe,yo=new H,ac=new ss,Iu=new oe,cc=new Lo,Ws=class extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(s),t.ray.intersectsSphere(ac)!==!1&&(Iu.copy(s).invert(),cc.copy(t.ray).applyMatrix4(Iu),!(this.boundingBox!==null&&cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,cc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Tu.fromBufferAttribute(s.attributes.skinIndex,t),Cu.fromBufferAttribute(s.attributes.skinWeight,t),Au.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Cu.getComponent(r);if(o!==0){let a=Tu.getComponent(r);Ru.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Kg.copy(Au).applyMatrix4(Ru),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},as=class extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cr=class extends rn{constructor(t=null,e=1,n=1,s,r,o,a,l,u=yn,g=yn,d,c){super(null,o,a,l,u,g,s,r,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pu=new oe,jg=new oe,Xs=class i{constructor(t=[],e=[]){this.uuid=js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new oe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:jg;Pu.multiplyMatrices(a,e[r]),Pu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Cr(e,t,t,En,Wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new as),this.bones.push(o),this.boneInverses.push(new oe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var qs=class extends rn{constructor(t,e,n,s,r,o,a,l,u){super(t,e,n,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let g=n[s],c=n[s+1]-g,f=(o-g)/c;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Xt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,l=new oe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let u=Number.MAX_VALUE,g=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);g<=u&&(u=g,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),c<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vo=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let g=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,f=u-this.aY;l=c*g-f*d+this.aX,u=c*d+f*g+this.aY}return n.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends Vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,g,d){let c=(o-r)/u-(a-r)/(u+g)+(a-o)/g,f=(a-o)/g-(l-o)/(g+d)+(l-a)/d;c*=g,f*=g,s(o,a,c,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Mo=new H,lc=new Wl,hc=new Wl,uc=new Wl,Rr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,g;this.closed||a>0?u=s[(a-1)%r]:(Mo.subVectors(s[0],s[1]).add(s[0]),u=Mo);let d=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?g=s[(a+2)%r]:(Mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=Mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(c),f),p=Math.pow(c.distanceToSquared(g),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),lc.initNonuniformCatmullRom(u.x,d.x,c.x,g.x,m,_,p),hc.initNonuniformCatmullRom(u.y,d.y,c.y,g.y,m,_,p),uc.initNonuniformCatmullRom(u.z,d.z,c.z,g.z,m,_,p)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(u.x,d.x,c.x,g.x,this.tension),hc.initCatmullRom(u.y,d.y,c.y,g.y,this.tension),uc.initCatmullRom(u.z,d.z,c.z,g.z,this.tension));return n.set(lc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qg(i,t){let e=1-i;return e*e*t}function t_(i,t){return 2*(1-i)*i*t}function e_(i,t){return i*i*t}function Mr(i,t,e,n){return Qg(i,t)+t_(i,e)+e_(i,n)}function n_(i,t){let e=1-i;return e*e*e*t}function i_(i,t){let e=1-i;return 3*e*e*i*t}function s_(i,t){return 3*(1-i)*i*i*t}function r_(i,t){return i*i*i*t}function br(i,t,e,n,s){return n_(i,t)+i_(i,e)+s_(i,n)+r_(i,s)}var gl=class extends Un{constructor(t=new Xt,e=new Xt,n=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends Un{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Un{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Un{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Un{constructor(t=new Xt,e=new Xt,n=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Un{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],g=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,l.x,u.x,g.x,d.x),Lu(a,l.y,u.y,g.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},o_=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:Rr,CubicBezierCurve:gl,CubicBezierCurve3:_l,EllipseCurve:Vo,LineCurve:xl,LineCurve3:vl,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Ho,SplineCurve:Ml});var Go=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],u=new H,g=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=e;d++,c+=3){let f=n+d/e*s;u.x=t*Math.cos(f),u.y=t*Math.sin(f),o.push(u.x,u.y,u.z),a.push(0,0,1),g.x=(o[c]/t+1)/2,g.y=(o[c+1]/t+1)/2,l.push(g.x,g.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ir=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let g=[],d=[],c=[],f=[],m=0,_=[],p=n/2,h=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(g),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function v(){let M=new H,R=new H,I=0,A=(e-t)/n;for(let B=0;B<=r;B++){let E=[],b=B/r,L=b*(e-t)+t;for(let T=0;T<=s;T++){let x=T/s,S=x*l+a,w=Math.sin(S),P=Math.cos(S);R.x=L*w,R.y=-b*n+p,R.z=L*P,d.push(R.x,R.y,R.z),M.set(w,A,P).normalize(),c.push(M.x,M.y,M.z),f.push(x,1-b),E.push(m++)}_.push(E)}for(let B=0;B<s;B++)for(let E=0;E<r;E++){let b=_[E][B],L=_[E+1][B],T=_[E+1][B+1],x=_[E][B+1];(t>0||E!==0)&&(g.push(b,L,x),I+=3),(e>0||E!==r-1)&&(g.push(L,T,x),I+=3)}u.addGroup(h,I,0),h+=I}function y(M){let R=m,I=new Xt,A=new H,B=0,E=M===!0?t:e,b=M===!0?1:-1;for(let T=1;T<=s;T++)d.push(0,p*b,0),c.push(0,b,0),f.push(.5,.5),m++;let L=m;for(let T=0;T<=s;T++){let S=T/s*l+a,w=Math.cos(S),P=Math.sin(S);A.x=E*P,A.y=p*b,A.z=E*w,d.push(A.x,A.y,A.z),c.push(0,b,0),I.x=w*.5+.5,I.y=P*.5*b+.5,f.push(I.x,I.y),m++}for(let T=0;T<s;T++){let x=R+T,S=L+T;M===!0?g.push(S,S+1,x):g.push(S+1,S,x),B+=3}u.addGroup(h,B,M===!0?1:2),h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wo=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,g=[],d=new H,c=new H,f=[],m=[],_=[],p=[];for(let h=0;h<=n;h++){let v=[],y=h/n,M=0;h===0&&o===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let I=R/e;d.x=-t*Math.cos(s+I*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+I*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),c.copy(d).normalize(),_.push(c.x,c.y,c.z),p.push(I+M,1-y),v.push(u++)}g.push(v)}for(let h=0;h<n;h++)for(let v=0;v<e;v++){let y=g[h][v+1],M=g[h][v],R=g[h+1][v],I=g[h+1][v+1];(h!==0||o>0)&&f.push(y,M,I),(h!==n-1||l<Math.PI)&&f.push(M,R,I)}this.setIndex(f),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xo=class i extends Ye{constructor(t=new Ho(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,u=new Xt,g=new H,d=[],c=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),h()}function p(y){g=t.getPointAt(y/e,g);let M=o.normals[y],R=o.binormals[y];for(let I=0;I<=s;I++){let A=I/s*Math.PI*2,B=Math.sin(A),E=-Math.cos(A);l.x=E*M.x+B*R.x,l.y=E*M.y+B*R.y,l.z=E*M.z+B*R.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=g.x+n*l.x,a.y=g.y+n*l.y,a.z=g.z+n*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let R=(s+1)*(y-1)+(M-1),I=(s+1)*y+(M-1),A=(s+1)*y+M,B=(s+1)*(y-1)+M;m.push(R,I,B),m.push(I,A,B)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)u.x=y/e,u.y=M/s,f.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new o_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ys=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zs=class extends Pi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function a_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let u=(n-e)*.5,g=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-n),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,g=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,h=-c*p+2*c*_-c*m,v=(1+c)*p+(-1.5-2*c)*_+(-.5+c)*m+1,y=(-1-f)*p+(1.5+f)*_+.5*m,M=f*p-f*_;for(let R=0;R!==a;++R)r[R]=h*o[g+R]+v*o[u+R]+y*o[l+R]+M*o[d+R];return r}},Sl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,g=(n-e)/(s-e),d=1-g;for(let c=0;c!==a;++c)r[c]=o[u+c]*d+o[l+c]*g;return r}},wl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case Kc:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a_(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],g=t[a+1];if(u!==g&&(a!==1||u!==t[0]))if(s)l=!0;else{let d=a*n,c=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[c+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,c=o*n;for(let f=0;f!==n;++f)e[c+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Kc;var cs=class extends Nn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Co;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Nn{};El.prototype.ValueTypeName="color";var Al=class extends Nn{};Al.prototype.ValueTypeName="number";var Tl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),u=t*a;for(let g=u+a;u!==g;u+=4)qe.slerpFlat(r,0,o,u-a,o,u,l);return r}},qo=class extends Nn{InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Nn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Co;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Nn{};Cl.prototype.ValueTypeName="vector";var Du={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(g){a++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,a),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return l?l(g):g},this.setURLModifier=function(g){return l=g,this},this.addHandler=function(g,d){return u.push(g,d),this},this.removeHandler=function(g){let d=u.indexOf(g);return d!==-1&&u.splice(d,2),this},this.getHandler=function(g){for(let d=0,c=u.length;d<c;d+=2){let f=u[d],m=u[d+1];if(f.global&&(f.lastIndex=0),f.test(g))return m}return null}}},c_=new Rl,Pr=class{constructor(t){this.manager=t!==void 0?t:c_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Il=class extends Pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Du.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Er("img");function l(){g(),Du.add(t,this),e&&e(this),r.manager.itemEnd(t)}function u(d){g(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function g(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Yo=class extends Pr{constructor(t){super(t)}load(t,e,n,s){let r=new rn,o=new Il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zo=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$s=class extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fc=new oe,Uu=new H,Nu=new H,Pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ll=class extends Pl{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xl="\\[\\]\\.:\\/",l_=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",h_="[^"+Xl.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",ql),f_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),m_=new RegExp("^"+u_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===u){u=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Dl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var jo={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426","#dab29a","#b47b59","#402b2c"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed","#57392b","#b9824a","#375b69"],coat:["#194479","#87253e","#116354","#693d8c","#322f45","#967143","#d8d4c7","#623b28"],iris:[null,"#376bb3","#7e5a36","#769344","#7895a1","#b8792c"]},__=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168","#442c23","#345a64","#d7ad70"],of=["Woman","Shaven man","Bearded man"],Dr={skin:["Honey","Peach","Bronze","Chestnut","Umber","Sand","Sienna","Deep brown"],hair:["Plum","Ink","Copper","Gold","Silver","Walnut","Caramel","Blue slate"],coat:["Ocean","Claret","Jade","Violet","Midnight","Ochre","Pearl","Tobacco"],headwear:["Original","Open hair","Harbor wrap","Watch cap","Rain brim"],iris:["Original","Blue","Hazel","Green","Grey","Amber"]},rf={skin:["#c6a58e","#9c674b","#382728"],hair:["#493124","#9a6638","#394951"]};function Yl(i){return i?{...jo,skin:[...i.skin,...rf.skin],hair:[...i.hair,...rf.hair]}:jo}function af(i){let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e of Object.keys(Dr))t[e]=Number.isInteger(i?.[e])&&i[e]>=0&&i[e]<Dr[e].length?i[e]:0;return(!i||typeof i!="object"||Array.isArray(i))&&Object.defineProperty(t,"none",{value:!0}),t}function cf(i,t,e=-1){let n=Yl(t),s=t&&i.none?{}:{skin:n.skin[i.skin],hair:n.hair[i.hair],female:!i.face,seed:i.face===2?17:16,youth:!!t&&i.face===1,uniform:[jo.coat[i.coat],__[i.coat]],headwear:i.headwear};return i.iris>0&&(s.iris=jo.iris[i.iris],s.customIris=!0),e>=0&&Object.assign(s,{marine:!0,marineRank:e,uniform:["#edf0e6","#274b63"],headwear:0}),s}var tr=(()=>{let i=["adventure","pirate","marine"],t=typeof location>"u"?null:new URLSearchParams(location.search).get("voyage");if(i.includes(t))return t;try{let e=localStorage.getItem("pirate-next.voyage");if(i.includes(e))return e;for(let n of i){let s;try{s=JSON.parse(localStorage.getItem("pirate-next.play"+(n==="adventure"?"":"."+n)+".v1"))}catch{}if(s?.v===1&&s.name)return n}}catch{}return"adventure"})(),Qo="pirate-next.captain"+(tr==="adventure"?"":"."+tr)+".v1";function x_(){let i;try{i=JSON.parse(localStorage.getItem(Qo))}catch{}return af(i)}function Ur(i){i.group.removeFromParent();let t=new Set,e=new Set,n=s=>{!s||s.userData.keep||(t.add(s),s.map&&e.add(s.map))};for(let s of i.group.userData.forms||[])s.gone=!0,s.lease?.release(),s.lease=null,n(s.skinWas);i.group.traverse(s=>{if(s.isMesh){s.skeleton&&t.add(s.skeleton),s.geometry.userData.keep||t.add(s.geometry);for(let r of[s.material].flat())n(r)}});for(let s of[...e,...t])s.dispose()}function ta(i,t){let e=Yl(t),n=()=>{if(typeof location<"u"&&new URLSearchParams(location.search).has("roam")||typeof Play<"u"&&Play.mode==="roam")return-1;if(typeof Play<"u"&&Play.on&&Play.save?.side)return Play.save.side==="marine"&&Play.save.assize!=="break"?Math.max(0,Math.min(9,Math.trunc(Number(Play.save.rank)||0))):-1;try{let L=JSON.parse(localStorage.getItem("pirate-next.play"+(tr==="adventure"?"":"."+tr)+".v1"));return(L?.side||tr)==="marine"&&L?.assize!=="break"?Math.max(0,Math.min(9,Math.trunc(Number(L?.rank)||0))):-1}catch{return tr==="marine"?0:-1}},s=(L,T=n())=>{let x=cf(L,t,T),S=i(x);return S.group.userData.marineRank=T,S},r=x_(),o=s(r);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return o;let a=document.createElement("style");a.textContent=`
 #fitHero{display:none;position:absolute;left:var(--edge);top:calc(var(--top) + 150px);min-height:42px;font-size:15px;padding:0 15px}
 .atlas.vista #fitHero{display:flex}
 #tailor{padding:10px;border:2px solid #dab36b;border-radius:17px;background:#102e40;color:#ffefce;width:min(740px,95vw);max-height:96dvh;touch-action:pan-y;overflow:auto}
 #tailor[open]{display:grid;grid-template-columns:31% 1fr;gap:12px}
 #tailor::backdrop{background:#041425be}
 .sideways #tailor{position:fixed;inset:50% auto auto 50%;margin:0;transform:translate(-50%,-50%) rotate(90deg);width:min(740px,95dvh);max-width:95dvh;max-height:96vw}
 #tailor section{display:grid;gap:5px;align-content:center;min-width:0}
 #tailor select{flex:1;min-width:0;min-height:42px;font:16px Georgia;padding:6px;border-radius:7px;background:#fff1cd;color:#143043}
 #tailor .swatches{display:flex;overflow-x:auto;gap:5px;flex:1;min-width:0;scrollbar-width:thin;touch-action:pan-x}
 #tailor .swatches button{min-width:35px;min-height:38px;flex:1 0 35px}
 #tailor .details{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 #tailor .details .row{min-width:0}
 #tailor .details label{width:42px;flex-basis:42px}
 #tailor .portrait{min-height:240px}
 #tailor .row[hidden]{display:none}
 #tailor .row{display:flex;align-items:center;gap:5px}
 #tailor label,#tailor .label{width:65px;flex:0 0 65px;font-size:15px}
 #tailor input{width:0;flex:1;min-width:0;font:16px Georgia;padding:8px;border-radius:7px;background:#fff1cd;color:#143043;user-select:text;-webkit-user-select:text}
 #tailor button{min-height:42px;min-width:0;flex:1;font-size:15px}
 #tailor button[aria-pressed=true]{color:white;box-shadow:inset 0 0 0 2px #041829,0 0 0 1px #ffe8a8}
 #tailor [data-k=face] button{line-height:1.06;padding:2px 9px;white-space:normal}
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
 `;let l=document.createElement("button"),u=document.createElement("dialog");l.id="fitHero",l.textContent="Captain",u.id="tailor",u.setAttribute("aria-label","Create your captain"),u.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="18" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div class="details"><div class="row" data-k="headwear"><label for="captainHeadwear">Hat</label><select id="captainHeadwear"></select></div>
 <div class="row" data-k="iris"><label for="captainIris">Eyes</label><select id="captainIris"></select></div></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(a),document.body.append(l,u);let g=u.querySelector("input"),d=u.querySelector("[role=alert]"),c=u.querySelector(".portrait button"),f=u.querySelectorAll("[data-k]"),m,_,p,h,v=new Gs,y=new hs(16771785,2);y.position.set(4,7,6),v.add(y,new $s(16777215,13294079,1.85));let M="",R="";globalThis.pirateCaptainLikeness=()=>{let L=[r.skin,r.hair,r.face,r.coat,r.headwear,r.iris,!!r.none,n()].join("/");if(M===L)return R;if(p)return"";let T,x;try{x=s(r),v.add(x.group),x.group.rotation.y=-.18;let S=new rs(-1.7,1.7,2,-2,.1,40);return S.position.set(0,5.34,14),T=new os({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),T.setSize(224,264,!1),T.setClearColor(15125137,1),T.render(v,S),R=T.domElement.toDataURL("image/jpeg",.86),M=L,R}catch{return""}finally{x&&Ur(x),T&&(T.dispose(),T.forceContextLoss())}};function I(){let L=n();if(o.group.userData.marineRank===L)return;let T=o.group.parent,x=s(r,L);x.group.position.copy(o.group.position),x.group.quaternion.copy(o.group.quaternion),x.group.visible=o.group.visible,Ur(o),Object.assign(o,x),T?.add(o.group)}addEventListener("pirate-regalia",I);function A(){if(!p)return;let L=h?4.1:2.03,T=h?3.72:5.34,x=L*.8,S=new rs(-x,x,L,-L,.1,40);S.position.set(0,T,14),_.group.rotation.y=h?-.47:-.18,p.render(v,S)}function B(){for(let T of f)T.querySelectorAll("button").forEach((x,S)=>{let w=m[T.dataset.k]===S;x.setAttribute("aria-pressed",String(w)),x.className==="tone"&&(x.textContent=w?"\u2713":"")});for(let T of u.querySelectorAll("select"))T.value=String(m[T.closest("[data-k]").dataset.k]);let L=n();for(let T of["coat","headwear"])u.querySelector("[data-k="+T+"]").hidden=L>=0;u.querySelector(".details").style.gridTemplateColumns=L>=0?"1fr":"",_&&Ur(_),_=s(m),v.add(_.group),A()}for(let L of f){let T=L.dataset.k,x=L.querySelector("select");if(x){Dr[T].forEach((w,P)=>x.add(new Option(w,String(P)))),x.onchange=()=>{m[T]=Number(x.value),B()};continue}let S=L;T!=="face"&&(S=document.createElement("div"),S.className="swatches",L.append(S)),(Dr[T]||["A","B","C"]).forEach((w,P)=>{let F=document.createElement("button");if(T==="face"){let D=document.createElement("span");D.id="captainFace"+w,D.textContent=of[P],F.append(D),F.setAttribute("aria-labelledby",D.id)}else F.className="tone",F.style.background=e[T][P],F.title=w;F.setAttribute("aria-label",T+" "+w),F.onclick=()=>{m[T]=P,B()},S.append(F)})}function E(){l.textContent=r.name?"Captain \xB7 "+r.name.slice(0,10):"Captain"}E(),addEventListener("captain-name",L=>{r.name=L.detail,E();try{localStorage.getItem(Qo)&&localStorage.setItem(Qo,JSON.stringify(r))}catch{}});function b(){_&&(Ur(_),_=null),p&&(p.domElement.remove(),p.dispose(),p.forceContextLoss(),p=null)}return l.onclick=()=>{b(),m={...r},g.value=r.name,d.textContent="",h=!1,c.textContent="Full view",u.showModal(),c.focus();try{p=new os({alpha:!0,antialias:!0}),p.setSize(400,500,!1),c.before(p.domElement)}catch{d.textContent="Preview unavailable. You can still save."}B();for(let L of u.querySelectorAll(".swatches")){let T=L.querySelector("[aria-pressed=true]");T&&(L.scrollLeft=Math.max(0,T.offsetLeft-L.offsetLeft-L.clientWidth/2+T.clientWidth/2))}},c.onclick=()=>{h=!h,c.textContent=h?"Portrait":"Full view",A()},u.onkeydown=L=>{L.stopPropagation(),L.key==="Enter"&&L.target===g&&g.blur()},u.querySelector(".cancel").onclick=()=>u.close(),u.querySelector(".save").onclick=()=>{m.name=g.value.trim()||r.name||"Captain";try{localStorage.setItem(Qo,JSON.stringify(m))}catch{d.textContent="Could not save. Check browser storage.";return}let L=o.group.parent;_.group.position.copy(o.group.position),_.group.rotation.copy(o.group.rotation),_.group.visible=o.group.visible,Ur(o),Object.assign(o,_),L?.add(o.group),_=null,r=m,E(),g.value=r.name,dispatchEvent(new CustomEvent("captain-saved",{detail:r.name})),u.close()},u.onclose=()=>{u.open||b()},o}var{PI:Qe,cos:Fe,sin:de,abs:Zl,max:Ex}=Math,Ve=2*Qe,lf="#e69842",ea="#ffdc89",na="#ffefd8",hf="#5de8db",v_="#a4bcff",uf="#fd6040",us=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Nr=(i,t)=>new Rt(i).multiplyScalar(t);function ff(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(d="silk",c="head")=>i.part(d,c);function o(d,c,f,m){let _;for(let p=0;p<=c;p++){let h=p/c,v=[];for(let y=0;y<=d;y++){let M=y/d;if(v.push([f(M,h),m(M,h)]),y&&p){let R=_[y-1],I=_[y],A=v[y],B=v[y-1];i.quad(R[0],I[0],A[0],B[0],[R[1],I[1],A[1],B[1]])}}_=v}}function a([d,c,f],m,_,p=m,h=m,v=7){o(v,4,(y,M)=>[d+m*de(M*Qe)*de(y*Ve),c-p*Fe(M*Qe),f+h*de(M*Qe)*Fe(y*Ve)],(y,M)=>Nr(_,.45+.77*M))}function l(d,c,f,m,_){let p=new H(...c).sub(new H(...d)).normalize(),h=new H(0,0,1).cross(p).normalize(),v=p.clone().cross(h);o(6,1,(y,M)=>{let R=new H(...us(d,c,M)),I=f+(m-f)*M;return R.addScaledVector(h,I*Fe(y*Ve)).addScaledVector(v,I*de(y*Ve)).toArray()},(y,M)=>Nr(_,.74+.35*M))}function u(d,c,f,m,_,p=0){let h=Math.atan2(c[1]-d[1],c[0]-d[0]);o(n?2:4,n?5:8,(v,y)=>{let[M,R,I]=us(d,c,y),A=v*2-1,B=f*A*(.045+de(y*Qe)**.76)+p*de(y*Qe);return[M-B*de(h),R+B*Fe(h),I+.049*de(y*Qe)-.043*Zl(A)]},(v,y)=>new Rt(m).lerp(new Rt(_),y*y).multiplyScalar(.72+.37*v+.15*(v===.5)))}let g=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(c,f)=>{let m=Ve*c,_=.491+.02*f;return[g*_*de(m),5.956+.1*Fe(m)+.074*f+.021*de(m)**2,(_+.018+.023*Fe(m))*Fe(m)-.019]},(c,f)=>f===.5?ea:lf),a([0,6.039,.531],.079,lf,.103,.033),a([0,6.042,.554],.053,e==="gem"?hf:"#368aba",.081,.031)),e==="plume")for(let d of[-1,1]){r();for(let c=0;c<3;c++)u([d*.344,5.983,.239],[d*(.809-.095*c),6.287+.171*c,-.029],.071,v_,na,d*.033);r("silk","chest");for(let c=0;c<2;c++){let f=c?7:9;for(let m=0;m<f;m++){let _=m/(f-1),p=[d*(.308+.28*_),4.28+.37*_,-.303-.363*_-.067*c],h=[d*((c?1.489:1.941)-.826*_+.293*de(Qe*_)),(c?3.551:2.96)+2.227*_,-1.66-.228*_-.158*c];u(p,h,c?.163:.217,c?"#447bb4":"#6296d8",c?"#fffce7":"#ceffff",d*.169)}}r("metal","chest"),a([d*.403,4.542,-.379],.144,ea,.187,.104)}if(e==="grove"){let d=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let c of[-1,1]){let f=[c*.263,6.137,-.042],m=[c*.523,6.496,-.128],_=[c*.396,6.875,-.168],p=[c*.889,6.593,-.116];r("suede"),l(f,m,.117,.071,"#734236"),l(m,_,.076,.019,"#984c34"),l(m,p,.058,.016,"#995439"),l(m,[c*.711,6.828,-.167],.041,.011,"#ab6340");for(let[h,v]of[_,p,m].entries()){r();for(let y=-1;y<2;y++){let M=.918+y*1.013+.17*de(2.6*h+s);u(v,[v[0]+c*.261*Fe(M),v[1]+.239*de(M),v[2]+y*.099],.093,"#19604c",d,.039*c)}(h===1||h===2)&&(r("metal"),l(v,[v[0],v[1]-.14,v[2]],.009,.008,ea),a([v[0],v[1]-.168,v[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let d=-2;d<=2;d++){let c=Zl(d),f=.138-.014*c,m=[d*.129,5.994,.107-.063*c],_=[d*.308,6.971-.173*c,.163-.134*c],p=h=>{let v=us(m,_,.675);return[v[0]+f*Fe(Ve*h/6),v[1]-d*.021*Fe(Ve*h/6),v[2]+f*de(Ve*h/6)]};for(let h=0;h<6;h++){let v=c===1?["#2574a0",hf,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=p(h),M=p(h+1),R=I=>us(I,m,.968);i.quad(R(y),R(M),M,y,[v[0],v[0],v[h%2+1],v[1]]),i.tri(y,M,_,[v[1],v[(h+1)%3],v[2]])}}}if(e==="moss"){r("suede");let d=t.b?.id%2?"#df4958":"#6851bf",c=(_,p,h)=>[p*de(_),h+.039*de(4*_)*p+.097*p*de(_),.929*p*Fe(_)-.054],f=(_,p)=>{let h=Qe*p*.5;return c(Ve*_,.904*de(h),6.058+.531*Fe(h)+.088*de(Qe*p))},m=n?24:38;o(m,8,f,(_,p)=>Nr(d,.789+.32*Fe(p*Qe)+.069*Fe(9*Ve*_))),o(m*2,3,(_,p)=>c(Ve*_,.902-.569*p,6.058+.022*de(p*Qe)+.061*p),(_,p)=>Nr(na,.61+.173*Fe(m*Ve*_)-.22*p)),o(m,2,(_,p)=>c(Ve*_,.901+.013*de(p*Qe),6.056+.052*p),()=>na);for(let _=0;_<12;_++){let p=_*.382%1,h=.394+.462*((.62*_+.21)%1),v=.066+.021*Fe(_*5);o(8,1,(y,M)=>{let[R,I,A]=f(p+M*.19*v*de(y*Ve),h+M*.888*v*Fe(y*Ve));return[R*1.008,I+.021-.009*M,A*1.008]},()=>na)}}if(e==="reef"){let d=(c,f,m,_)=>us(us(c,f,_),us(f,m,_),_);for(let c of[-1,1]){let f=(m,_)=>d([c*.361,5.498+.251*m,.024],[c*(.669+.174*m),5.337+.517*m,.057],[c*(.773+.148*m),5.416+.837*m,-.38],_);r(),o(16,5,(m,_)=>f(m,_*(1-.141*Zl(de(4*Qe*m)))),(m,_)=>new Rt(t.skin).lerp(new Rt(uf),_).multiplyScalar(.88+.18*Fe(8*Qe*m))),r("metal");for(let m=0;m<=4;m++)for(let _=0;_<3;_++)l(f(m/4,_/3),f(m/4,(_+1)/3),.017-.004*_,.013-.004*_,ea)}r();for(let c=0;c<5;c++)u([0,6.03,.34-c*.161],[0,6.563+.18*de(c*.879),.137-c*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(c,f)=>{let m=.207-.147*f;return[m*Fe(Ve*c),3.144+.19*f+.161*de(f*Qe)+m*de(Ve*c),-.166-1.164*f]},(c,f)=>Nr(t.skin,.8+.21*de(Ve*c))),r("silk","hips");for(let c of[-1,1])u([0,3.35,-1.266],[c*.592,3.64,-1.714],.176,t.skin,uf,-.156*c)}}var{sin:Di,cos:Fr,PI:$l}=Math,Jl=2*$l;function df(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#49242c",u="#935129",g="#edb75d",d="#cc7837",c="#1a6868";i.part("leather","chest");let f=(_,p,h,v,y,M,R)=>[_+v*Di(R),p+y,h+M*Fr(R)],m=(_,p,h,v)=>{let y=p(0),M=h(0);for(let R=1;R<=_;R++){let I=p(R/_*Jl),A=h(R/_*Jl);i.quad(y,M,A,I,typeof v=="function"?v(R):v),y=I,M=A}};if(r){let _=(h,v=0)=>y=>f(0,3.32,-.599,.371+.122*h+v,h*.912,.242+.061*h+v,y);i.part("suede","chest");let p=t.plain?6:13;for(let h=0;h<p;h++)m(20,_(h/p),_((h+1)/p),v=>(h+v)%2?d:"#b55b2c");for(let h of[0,.133,.88,.955])m(20,_(h,.012),_(h+.052,.016),h===.88?l:g);m(20,_(.995),_(1,-.029),d),m(20,_(.984),()=>[0,4.211,-.59],"#553021");for(let h=0;h<16;h++){let v=h*2.4,y=-.647+.176*Di(v),M=.346*Fr(v),R=(A,B)=>[M*(.74+A*A*.92)+B*.078*Di(A*$l),4.18+(.355+.151*Di(7*h))*A,y-.223*A*A+.074*Math.abs(B)*Di(A*$l)],I=["#3a7b43","#66a13b","#85a04e"][h%3];for(let A=0;A<4;A++)for(let B of[-1,1])i.quad(R(A/4,B),R(A/4,0),R((A+1)/4,0),R((A+1)/4,B),B>0?I:new Rt(I).multiplyScalar(.66));if(!t.plain&&h%3===1){let[A,B,E]=R(1,0);for(let b=0;b<5;b++){let L=b*Jl/5,T=(x,S)=>[A+x*.087*Di(L+S),B+x*.087*Fr(L+S),E-x*.041];i.quad(T(0,0),T(.73,-.71),T(1,0),T(.73,.71),h%2?"#ffaf30":"#ffe9cc")}}}}else{let _=(p,h,v,y,M,R)=>{let I=(A,B,E)=>[A*h,y+B*p,M+E*v];for(let A of[-1,1])i.quad(I(A,-1,-1),I(A,-1,1),I(A,1,1),I(A,1,-1),R),i.quad(I(-1,A,-1),I(-1,A,1),I(1,A,1),I(1,A,-1),R),i.quad(I(-1,-1,A),I(-1,1,A),I(1,1,A),I(1,-1,A),R)};_(.452,.45,.225,3.833,-.592,a?c:u),_(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let p of[3.5,3.86,4.18])_(.028,.461,.262,p,-.59,g);for(let p=0;p<(a?3:1);p++){let h=a?.091:.184,v=y=>M=>[y,4.27+h+(p-1)*h*.65+h*Fr(M),-.547-p*h*1.51+h*Di(M)];m(12,v(-.531),v(.531),a?"#ffdba0":c);for(let y of[-1,1])m(12,v(y*.531),M=>v(y*.534)(0),g),m(12,v(y*.296),M=>{let[R,I,A]=v(.36*y)(M);return[R,I+.014*Fr(M),A+.014*Di(M)]},l)}}}var y_=1,mf=new Cr(new Uint8Array([128,128,128,255]),1,1);mf.needsUpdate=!0;var gf={value:mf},Kl={value:0},pf=!1;globalThis.pirateFolds=()=>Kl.value===1;function M_(i="sculpt/"){pf||typeof document>"u"||(pf=!0,new Yo().loadAsync(i+"folds.jpg?v="+y_).then(t=>{t.wrapS=t.wrapT=Sr,t.colorSpace=Hn,t.minFilter=ii,t.anisotropy=2,t.needsUpdate=!0,gf.value=t,Kl.value=1}).catch(t=>console.warn("folds: "+t.message)))}var b_=`  // how the height changes across the screen tips the surface; the differences are taken for every point, wherever folds end
  highp vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);highp float hx=dFdx(foldH),hy=dFdy(foldH);
  highp vec3 r1=cross(py,normal),r2=cross(normal,px);highp float area=dot(px,r1);
  if(foldK>0.&&abs(area)>1e-7){
   highp vec3 tip=(hx*r1+hy*r2)*(foldK/area);highp float steep=max(max(abs(tip.x),abs(tip.y)),abs(tip.z));
   if(steep<1e3){tip*=min(1.,.95/max(length(tip),1e-4));normal=normalize(normal-tip);}
  }
`;function ia(i,t=1){M_(),i.uniforms.folds=gf,i.uniforms.foldsIn=Kl,i.vertexShader=`varying vec3 restNormal;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 restNormal=normal;`),i.fragmentShader=`varying vec3 restNormal; uniform sampler2D folds; uniform float foldsIn; float foldH=.5,foldK=0.;
`+i.fragmentShader.replace("#include <lights_lambert_fragment>",`
  vec3 bodyNormal=normal;
${b_}  #include <lights_lambert_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 normal=bodyNormal;`);let e="float k=finishIdV;";i.fragmentShader=i.fragmentShader.replace(e,e+`
  float cloth=float(k<.5||k>6.5&&k<7.5),hide=float(abs(k-3.)<.5||abs(k-8.)<.5),strand=float(abs(k-4.)<.5);
  if(foldsIn>.5&&cloth+hide+strand>.5){
   vec3 rn=abs(normalize(restNormal)),q3=restPoint;float side=smoothstep(.35,.65,rn.x/(rn.x+rn.z+1e-4)),size=cloth*.36+hide*.75+strand*.62;
   // sleeves and legs lie to the left and the right, and each has folds of its own
   vec2 a=vec2(q3.x*size+.13*q3.y*cloth,q3.y*size*(cloth*.72+hide+strand*.55)),b=vec2(q3.z*size+.41-.10*q3.y*cloth,a.y+.27);
   vec3 h3=mix(texture2D(folds,a,.5).rgb,texture2D(folds,b,.5).rgb,side);
   float h=dot(h3,vec3(cloth,hide,strand)),near=1.-smoothstep(.05,.16,length(fwidth(q3)));
   foldH=h;foldK=near*(cloth*1.25+hide*.10+strand*.22)*${t.toFixed(2)}*(1.-.6*smoothstep(.75,.98,rn.y));
   diffuseColor.rgb*=mix(1.,(cloth*(.24+1.46*h)+hide*(.45+1.05*h)+strand*(.30+1.35*h)),.35+.65*near);
  }`)}var S_=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function _f(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,u=new Map,g=0,d="",c=(h,v="")=>{g=Math.max(0,S_.indexOf(h)),d=v};function f(h,v){let y=v;y.isColor||(l.has(y)||l.set(y,new Rt(y)),y=l.get(y));let M=h[0],R=h[1],I=h[2],A=h[3]??0,B=h[4]??0,E=Math.imul(Math.round(M*1e5),73856093)^Math.imul(Math.round(R*1e5),19349663)^Math.imul(Math.round(I*1e5),83492791),b=u.get(E)??-1;for(let T=b;T>=0;T=a[T]){let x=T*3;if(r[T]===g&&o[T]===d&&t[x]===y.r&&t[x+1]===y.g&&t[x+2]===y.b&&s[T*2]===A&&s[T*2+1]===B&&Math.abs(M-i[x])+Math.abs(R-i[x+1])+Math.abs(I-i[x+2])<1e-5)return T}let L=i.length/3;return u.set(E,L),a.push(b),i.push(M,R,I),t.push(y.r,y.g,y.b),s.push(A,B),r.push(g),o.push(d),L}let m=(h,v,y,M)=>{let[R,I,A]=Array.isArray(M)?M:[M,M,M];n.push(f(h,R),f(v,I),f(y,A))},_=(h,v,y,M,R)=>{Array.isArray(R)?(m(h,v,y,R),m(h,y,M,[R[0],R[2],R[3]])):(m(h,v,y,R),m(h,y,M,R))};function p(){let h=new Ye;h.setAttribute("position",new Qt(i,3)),h.setAttribute("color",new Qt(t,3)),h.setAttribute("uv",new Qt(s,2)),h.setAttribute("finishId",new Qt(r,1)),h.setIndex(n),h.computeVertexNormals();let v=h.attributes.normal.array;for(let y of u.values())for(let M=y;M>=0;M=a[M]){let R=3*M,I=0,A=0,B=0;for(let b=y;b>=0;b=a[b]){let L=3*b;o[M]!==o[b]||Math.abs(i[R]-i[L])+Math.abs(i[R+1]-i[L+1])+Math.abs(i[R+2]-i[L+2])>2e-5||v[R]*v[L]+v[R+1]*v[L+1]+v[R+2]*v[L+2]<.48||(I+=v[L],A+=v[L+1],B+=v[L+2])}let E=1/(Math.hypot(I,A,B)||1);e[R]=I*E,e[R+1]=A*E,e[R+2]=B*E}return v.set(e),h.userData.bones=o,h}return{part:c,tri:m,quad:_,finish:p}}function xf(i){let t=new Zs({side:vn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`),ia(e)},t}var{PI:on,cos:Oe,sin:ue,min:fs,max:Or,abs:sa}=Math,Te=2*on,jl=new Map;function Yt(i,t=1){return typeof i=="string"&&(jl.has(i)||jl.set(i,new Rt(i)),i=jl.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Tn=(i,t,e)=>i+(t-i)*e,w_=(i,t,e)=>i.map((n,s)=>Tn(n,t[s],e)),E_="#fff1d5",he="#f5ad4d",er="#ffea92",qn="#612d28",nr="#b35a32",Ql="#17152c",ir="#d3203d",Ui="#121a36",vf="#61e2d2",A_=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function yf(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:o,rank:a,female:l,seed:u=0,skin:g,plain:d}=t,c=a>=2,f=o==="gardener"||o==="artisan",m=o==="sailor",_=r||t.draped,p=o==="watch",h=t.rugged,v=_&&o==="trader",y=v&&t.b.culture==="roma",[M,R,I,A]=s?[e,Ui,n,E_]:y?["#117e8b","#16244f","#ecb551","#fff6d6"]:A_[r&&o==="trader"?0:r&&o==="gardener"?1:(u*5+(t.b?.id||0)*3+t.i)%6],B=t.guest?.coat||M,E=p?"#25314c":R,b=s?qn:_?E:"#4f2c29",L=h?"#e8cab0":c?he:A,T=s?32:d?12:20,x=s?18:d?8:12,S=s||!d,w=(z="cloth",U="torso")=>i.part(z,U);function P(z,U,ft=0,it=!1){let Y=(lt,yt,N=0)=>{let[C,W,st,gt,,_t=0,It=0,bt=0]=lt,Et=N+It*(.74*Oe(ft*yt+1.7*C)+.32*Oe(3*yt-4*C)+.18*ue(5*yt+.9*C)),Nt=it&&C<2.87&&_t*ue(yt)<0?.88:1;return[_t+(W+Et)*ue(yt)*Nt,C+bt*Oe(yt),gt+(st+Et)*Oe(yt)]},tt;for(let lt=0;lt<z.length;lt++){let yt=z[lt],N=z[lt-1],C=Array.from({length:U},(W,st)=>{let gt=Te*st/U,_t=Oe(ft*gt+1.7*yt[0]);return{p:Y(yt,gt),v:1+.067*Oe(gt-.45)+fs(.24,sa(yt[6]||0)*7)*_t}});if(tt&&N[4])for(let W=0;W<U;W++){let st=(W+1)%U,gt=tt[W],_t=tt[st],It=C[st],bt=C[W],Et=N[4];i.quad(gt.p,_t.p,It.p,bt.p,[Yt(Et,.978*gt.v),Yt(Et,.978*_t.v),Yt(Et,It.v),Yt(Et,bt.v)])}tt=C}return(lt,yt,N=0)=>{let C=1;for(;C<z.length-1&&z[C][0]<yt;)C++;let W=z[C-1],st=z[C],gt=Or(0,fs(1,(yt-W[0])/(st[0]-W[0]||1)));return w_(Y(W,lt,N),Y(st,lt,N),gt)}}function F([z,U,ft],it,Y,tt,lt,yt=8,N=4){let C=(W,st)=>[z+it*Oe(st)*ue(W),U+Y*ue(st),ft+tt*Oe(st)*Oe(W)];for(let W=0;W<N;W++){let st=on*(W/N-.5),gt=st+on/N,_t=Yt(lt,.67+.54*W/N);for(let It=0;It<yt;It++){let bt=Te*It/yt,Et=bt+Te/yt;W&&i.tri(C(bt,st),C(Et,st),C(Et,gt),_t),W<N-1&&i.tri(C(Et,gt),C(bt,gt),C(bt,st),_t)}}}function D(z,U,ft){let it=z(0,0),Y=z(0,1);for(let tt=1;tt<=U;tt++){let lt=z(tt/U,0),yt=z(tt/U,1);i.quad(it,lt,yt,Y,typeof ft=="function"?ft((tt-.5)/U):ft),it=lt,Y=yt}}function X(z,U,ft=8){let it=(Y,tt)=>z(U*tt*ue(Y),U*tt*Oe(Y));for(let Y=0;Y<ft;Y++){let tt=Te*Y/ft,lt=it(tt,Y%2?.67:1);i.tri(it(tt-on/ft,.298),it(tt,0),lt,er),i.tri(lt,it(tt,0),it(tt+on/ft,.298),he)}}function $(z,U,ft){if(y){i.quad(z(-U,0),z(0,U),z(U,0),z(0,-U),[he,A,he,I]);return}for(let it=0;it<5;it++){let Y=Te*it/5,tt=(lt,yt)=>z(U*yt*ue(Y+lt),U*yt*Oe(Y+lt));i.quad(tt(-.43,.63),tt(0,0),tt(.43,.63),tt(.08,1),[ft,I,ft,ft])}}w("skin","neck");let et=l?1.04:1.27;P([[4.82,.34,.267,0,Yt(g,.66)],[5.01,.197*et,.188*et,-.012,Yt(g,.84)],[5.225,.176*et,.17*et,-.017,Yt(g,.59)],[5.49,.204*et,.182*et,-.018,Yt(g,.67)],[5.59,.153*et,.148*et,-.013]],x),w();let ht=l?.64:.693,vt=l?.432:.494,q=p?.732:.697,ct=s?e:B,k=P([[2.864,.263,.167,0,s?"#282549":E],[2.995,.472,.318,-.02,s?"#282549":E],[3.16,.499,.306,-.019,B,0,.008],[3.329,.512,.322,-.016,Yt(ct,.71),0,.011],[3.516,vt+.048,.323,-.01,ct,0,.009],[3.72,vt,.313,-.009,Yt(ct,.8),0,.011],[3.82,vt+.038,.342,0,ct,0,.016],[3.891,vt+.032,.339,.002,Yt(ct,.71),0,.008],[4.085,ht-.105,.355,.022,ct,0,.014],[4.316,ht-.037,.415,.052,ct,0,.011],[4.501,ht,.44,.05,Yt(ct,1.07),0,.009],[4.708,q,.396,.019,ct,0,.008],[4.865,q-.009,.303,-.011,ct,0,.003],[4.932,.56,.267,-.01,ct],[5.032,.245,.217,-.01,ct],[5.066,.16,.15,-.01]],T,7),G=s?3.95:_?4.075:4.253,Q=(z,U)=>.053+(z-G)*.56+.026*ue(5*z)+U,nt=(z,U,ft=.023)=>k(z,U,ft);if(w("silk"),!f){let z=(U,ft)=>{let it=Tn(G,s?4.774:4.889,U);return nt((2*ft-1)*Q(it,0),it)};for(let U=0;U<6;U++)D((ft,it)=>z(ft,(U+it)/6),10,s?A:Yt(A,.87));for(let U of[-1,1]){let ft=(it,Y)=>{let tt=Tn(G-.094,s?4.728:4.866,it);return nt(U*Q(tt,Y*(.26+.14*ue(on*it))),tt,.041+.018*ue(on*Y))};for(let[it,Y,tt]of[[0,.18,s?er:L],[.18,.76,s?n:E],[.76,1,s?he:I]])D((lt,yt)=>ft(lt,Tn(it,Y,yt)),12,tt);if(s||c){w("metal");for(let it=0;it<4;it++){let Y=3.871+it*.196;F(nt(U*(.455+.145*it),Y,.045),.039,.043,.031,he,6,3)}w("silk")}}}w("silk");let pt=s?t.marine?"#24384b":ir:_?I:E,xt=P([[3.134,.646,.469,-.006,Yt(pt,.62),0,.004,-.028],[3.245,.649,.451,-.006,pt,0,.015,-.061],[3.346,.599,.422,-.009,Yt(pt,.72),0,.013,-.027],[3.391,.59,.397,-.013,pt,0,.013,.022],[3.515,vt+.087,.381,-.012,Yt(pt,.73),0,.009,.024],[3.576,vt+.078,.372,-.012,pt,0,.016,.017],[3.683,vt+.04,.355,-.015,Yt(pt,.86),0,.009,.008],[3.699,vt-.005,.311,-.018]],T,8);w(_&&!s?"silk":"leather"),D((z,U)=>xt(Te*z,3.39+.169*U-.082*ue(Te*z),.016),T,b);for(let z of[3.383,3.548])D((U,ft)=>xt(Te*U,z+.019*ft-.082*ue(Te*U),.028),T,s?nr:he);w("metal");let J=(z,U)=>xt(z+.127,3.455+U-.082*ue(z+.127),.047);for(let z of[-1,1])D((U,ft)=>J(-.243+.486*U,z*(.083+.037*ft)),4,he),D((U,ft)=>J(z*(.19+.053*ft),-.118+.236*U),3,er);if((_||s)&&F(J(0,0),.067,.078,.04,s?vf:ir),_&&!s&&!f){w("silk");let z=(U,ft)=>nt(Tn(-.715,.717,U)+.231*ft,4.859-1.188*U,.081);for(let[U,ft,it]of[[0,.22,A],[.22,.88,E],[.88,1,I]])D((Y,tt)=>z(Y,Tn(U,ft,tt)),15,it);if(v){for(let U of[-1,1]){let ft=(it,Y)=>[U*(.049+it*.478),3.469+.145*it+Y*(.088+.094*it),-.491-.14*ue(it*on)+.06*Y*Y];for(let it=-3;it<3;it++)D((Y,tt)=>ft(Y,(it+tt)/3),5,it===2?he:I);D((it,Y)=>[U*(.235*it+.18*Y),3.45-it*.58,-.525-.11*it+.047*Y],5,I)}F([0,3.455,-.543],.173,.154,.143,B)}}if(f){w("suede");let z=(U,ft)=>nt(ft*(.556+.43*U**2),4.523-.846*U,.033);for(let U=-5;U<5;U++)D((ft,it)=>z(ft,(U+it)/5),10,U===-5||U===4?I:A);for(let U of[-1,1])D((it,Y)=>nt(U*(.334+.345*it+.178*Y),4.499+.405*it,.029),5,Yt(A,.8)),F(z(.069,.733*U),.044,.045,.033,qn,6,3);$((U,ft)=>nt(U/.383,4.106+ft,.054),.143,B)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(o))for(let z of[-1,1]){let U=(lt,yt)=>nt(z*(.334+.345*yt+.178*lt),4.499+.405*yt,.029),ft=o==="artisan"?.252:.516,it=lt=>[U(lt,1),[z*(.403+.081*lt),4.957,.171-.041*lt],[z*(.405+.081*lt),4.992,.084-.026*lt],[z*(.409+.081*lt),5.006,-.031],[z*(.411+.081*lt),4.973,-.133],[z*(.416+.077*lt),4.904,-.232],[z*(.388+.071*lt),4.709,-.365],[z*(.363+.071*lt),4.482,-(ft-.085)],[z*(.349+.071*lt),4.138,-ft]],Y=it(0),tt=it(1);if(!f){let lt=(yt,N)=>nt(z*(.399+.28*yt+.178*N),4.534+.37*yt,.044);D(lt,8,qn),F(lt(.02,.5),.049,.048,.028,he,6,4)}for(let lt=1;lt<Y.length;lt++)i.quad(Y[lt-1],Y[lt],tt[lt],tt[lt-1],f?Yt(A,.8):qn)}if(s&&!t.marine){w("leather");let z=(Y,tt,lt=0)=>nt(Tn(-1.204,.916,Y)+.18*tt,4.79-1.181*Y+.068*tt,.114+lt);for(let[Y,tt,lt]of[[-1,-.812,nr],[-.812,.81,qn],[.81,1,nr]])D((yt,N)=>z(yt,Tn(Y,tt,N)),22,lt);w("metal");for(let Y of[-1,1])D((tt,lt)=>z(.397+.149*tt,Y*(.93+.272*lt),.022),4,he),D((tt,lt)=>z(.471+.073*Y+.024*lt,-1.15+2.3*tt,.024),6,er);for(let Y of[.285,.612,.683,.754])F(z(Y,0,.015),.029,.028,.027,he,6,3);w("silk");let U=(Y,tt,lt=0)=>[(Y-.5)*(1.28+.18*tt)+.081*tt,4.878-tt*(1.442-.35*Oe(Te*Y))-.116*Oe(Te*Y),-.313-.319*tt-.082*ue(tt*on)-.081*Oe(Y*on*6)*tt+.098*(Y-.5)**2-lt];for(let Y=0;Y<18;Y++){let tt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let lt=1;lt<tt.length;lt++){let yt=Y===0||Y===17?he:[Ui,e,e,n,Ui,he,n,Ui][lt-1],N=(C,W)=>U((Y+C)/18,tt[lt-1+W]);i.quad(N(0,0),N(1,0),N(1,1),N(0,1),yt)}}w("metal");let ft=(Y,tt,lt=.039)=>U(.5+Y/1.37,.454-tt/1.61,lt);D((Y,tt)=>ft((.36+.019*tt)*ue(Y*Te),(.36+.019*tt)*Oe(Y*Te)),32,he),X(ft,.463),F(ft(0,0,.059),.079,.076,.051,vf),w("silk","chest");let it=P([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,ir,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,ir,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,ir,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],T,6);for(let Y of[4.819,4.978])D((tt,lt)=>it(Te*tt,Y+.029*lt+.052*ue(Te*tt),.017),T,"#fa5251");F([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),w("metal"),F([.314,4.837,.451],.163,.16,.08,he,12,5),F([.314,4.837,.5],.129,.127,.063,Ui,12,5),X((Y,tt)=>[.314+Y,4.837+tt,.569],.104),w("silk","scarf");for(let Y=0;Y<2;Y++){let tt=(lt,yt)=>[-.366-lt*(Y?.773:1.364)+.127*ue(lt*8)+yt*ue(3*lt)*.063,4.929-lt*(Y?1.15:.63)+ue(lt*8+Y*.51)*.169+yt*(.114+.068*lt)-.087*lt**8*(1-sa(yt)),-.339-lt*(Y?1.543:1.92)+.041*yt*yt];for(let lt=-3;lt<3;lt++)D((yt,N)=>tt(yt,(lt+N)/3),26,yt=>yt>.88&&yt<.921?he:lt===2?"#ff5961":Y?"#9d1733":ir)}}else{w("silk");let z=h?L:_?E:I;P([[4.787,.311,.272,.018,z,0,.003,-.059],[4.84,.376,.459,.029,z,0,.009,-.039],[4.918,.425,.402,0,L,0,.007,-.022],[4.972,.39,.343,0,z,0,.005,-.029],[5.065,.284,.267,0,E],[5.084,.146,.138,0]],x,5)}for(let z of[-1,1]){let U=z>0?"+":"-",ft="leg"+U,it="arm"+U,Y="hand"+U;w("cloth",ft);let tt=_&&!s||m||o==="porter",lt=s?"#282549":_?E:Yt(E,1.34),yt=v?.318:tt?.261:.211,N=v?.34:tt?.289:.236,C=P([[.908,.153,.144,.004,Ql,.36*z],[1.117,.162,.181,.009,lt,.36*z,.014],[1.301,.171,.185,.03,Yt(lt,.61),.351*z,.006],[1.363,.198,.242,.051,lt,.354*z,.021,.021],[1.436,.181,.202,.065,Yt(lt,.76),.351*z,.013,-.013],[1.53,yt*.95,N,.057,lt,.35*z,.019],[1.637,yt,N,.07,Yt(lt,1.2),.35*z,.018,.022],[1.812,yt,N,.055,lt,.35*z,.009],[2.096,yt+.027,N+.051,.027,Yt(lt,1.17),.354*z,.013],[2.356,yt+.046,N+.068,-.009,lt,.35*z,.017],[2.71,tt?.316:.282,tt?.339:.295,-.012,Yt(lt,.78),.334*z,.021],[2.917,.264,.307,-.012,Yt(lt,.62),.299*z,.013],[3.055,.23,.283,-.011,lt,.293*z,.007],[3.184,.234,.296,-.009,lt,.265*z],[3.259,.13,.179,0,null,.225*z]],x,7,tt);if(v&&S)for(let V=0;V<4;V++){let ot=z*(.43+V*.591);D((Z,mt)=>C(ot+z*(.047*mt+.052*Z),1.56+Z*1.18,.011),7,Yt(I,.64))}w(s?"suede":"cloth",ft);let W=s?.093:-.899,st=s?2.47:y?1.946:v?2.26:f?2.43:c?2.22:2.74,gt=(V,ot,Z=0)=>{let mt=Tn(W+(s?.39:.11)*ot**2,3.988-.147*ot,V),At=Tn(3.291,st+.109*Oe(3.63*V+.64*z)-(s?.438:.098)*V,ot),Ct=C(z*mt,At,.067+Z+.036*fs(1,Or(0,(At-2.45)/.25))),qt=fs(1,Or(0,(At-3.136)/.155)),ae=z*(.005+(.624-.094*qt)*ue(V*on)),Ae=(.421-.089*qt)*Oe(V*on),ne=Or(0,fs(1,(At-2.825)*2.22)),mn=fs(1,sa(.5-V)*2)**3,bn=ne+(1-ne)*mn*Or(0,fs(1,(At-2.641)*3.01));return[Tn(Ct[0],ae,bn),At,Tn(Ct[2],Ae+Math.sign(Ae)*Z,bn)]},_t=s?19:d?9:14,It=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let V=0;V<_t;V++)for(let ot=1;ot<It.length;ot++){let Z=(At,Ct)=>gt((V+At)/_t,It[ot-1+Ct]),mt=s?V===0||ot===7?he:ot===8?n:Ui:f&&V<_t*.36?ot===7?B:A:ot===7?I:ot===8?E:B;i.quad(Z(0,0),Z(0,1),Z(1,1),Z(1,0),[Yt(mt,.78),mt,mt,Yt(mt,.809)])}if(v&&S)for(let V=0;V<4;V++){let ot=.086+.097*V,Z=.59-.207*ue(V*1.955);$((mt,At)=>gt(ot+mt*.062,Z-At*.113,.027),V===0?1.06:.72,A)}if(s)for(let V=0;V<6;V++){let ot=(2+V*2)/_t;i.tri(gt(ot-.04,.854,.028),gt(ot,.681,.028),gt(ot+.04,.854,.028),V%2?n:he)}w("leather",ft);let bt=s?"#6a3026":p?"#402635":_?"#3c2530":"#63372c",Et=s?nr:_?Yt(A,.69):I,Nt=z*.36,St=P([[.005,.162,.318,.134,Ql,Nt+z*.011],[.051,.177,.343,.143,Ql,Nt+z*.012],[.088,.179,.349,.15,Yt(bt,1.35),Nt+z*.011],[.117,.175,.345,.146,bt,Nt+z*.011],[.173,.17,.332,.138,bt,Nt+z*.017],[.225,.161,.28,.097,bt,Nt+z*.013],[.252,.16,.241,.062,Yt(bt,.81),Nt+z*.006],[.339,.151,.181,.002,bt,Nt,.007,.015],[.411,.176,.194,.006,Yt(bt,.68),Nt,.016,.018],[.487,.154,.166,-.013,bt,Nt,.008,.008],[.622,.16,.162,-.026,bt,Nt],[.907,.199,.207,-.021,bt,Nt],[1.08,.212,.219,-.009,Yt(bt,.82),Nt],[1.182,.218,.228,.007,bt,Nt],[1.239,.148,.157,.019,null,Nt]],x,5);if(s||c||v){let V=P([[1.041,.213,.225,-.008,qn,Nt,.003,.044],[1.076,.243,.259,-.014,he,Nt,.002,.043],[1.107,.247,.26,-.013,bt,Nt,.004,.046],[1.25,.232,.249,.009,nr,Nt,.004,.042],[1.282,.223,.232,.022,qn,Nt,.004,.038],[1.28,.148,.147,.018,null,Nt]],x,5);D((ot,Z)=>V(Te*ot,1.184+.026*Z,.009),x,nr)}if(f||s||p||m)for(let V of[-1,1])D((ot,Z)=>St(Te*ot*2,.53+ot*.49+.052*Z+V*.072*ue(4*on*ot),V<0?.012:.024),x*2,Et);s&&(w("metal",ft),F(St(z*1.29,.413,.016),.026,.067,.065,he),F(St(z*1.29,.413,.041),.018,.035,.036,Ui),X((V,ot)=>St(z*(1.52+V/.185),.885+ot,.038),.093)),w("cloth",it);let Pt=s?A:_?B:E,at=v?.296:f?.188:.213,rt=P(f?[[3.798,.176,.176,-.052,g,z*.966],[3.94,.175,.18,-.053,g,z*.942],[4.029,.18,.188,-.042,Yt(g,.75),z*.93],[4.067,.191,.196,-.041,E,z*.918,.003],[4.085,.23,.213,-.039,Yt(A,.86),z*.918,.007,.012],[4.14,.235,.222,-.039,A,z*.912,.012,.022],[4.204,.218,.214,-.039,Yt(I,.81),z*.902,.009,.013],[4.239,.222,.219,-.037,I,z*.891,.011,-.006],[4.275,.216,.214,-.03,Yt(B,.71),z*.884,.008],[4.372,.225,.229,-.024,B,z*.857,.012],[4.571,.222,.221,-.021,B,z*.817,.009],[4.709,.237,.253,-.017,B,z*.766,.008],[4.804,.202,.21,-.017,B,z*.71,.007],[4.864,.112,.149,-.019,B,z*.652],[4.895,0,0,-.014,null,z*.611]]:[[3.798,.176,.176,-.052,E,z*.966],[3.83,.192,.194,-.061,E,z*.956],[3.886,at,.211,-.071,_?I:E,z*.95,.012,.035],[3.955,at+.015,.231,-.068,Yt(Pt,.66),z*.943,.021,.049],[4.036,at+.062,.261,-.057,Pt,z*.934,.026,.058],[4.122,at+.028,.243,-.05,Yt(Pt,.87),z*.909,.022,.061],[4.269,at+.049,.247,-.041,Pt,z*.881,.02,.027],[4.499,.261,.253,-.028,Pt,z*.832,.018,.013],[4.683,.271,.274,-.019,Yt(Pt,.86),z*.782,.011],[4.812,.222,.202,-.019,Pt,z*.755,.006],[4.89,.135,.12,-.019,Pt,z*.649],[4.91,0,0,-.019,null,z*.583]],x,6);if(!f)for(let V of[4.535,4.606])D((ot,Z)=>rt(Te*ot,V+.047*Z+.053*ue(Te*ot*z),.009),x,s?he:I);if(s||p){w("leather",it);let V=s?Ui:"#344362",ot=P([[4.521,.265,.256,-.016,V,z*.835,.001,.023],[4.618,.326,.316,-.018,he,z*.805,.002,.031],[4.652,.342,.329,-.019,V,z*.803,.003,.042],[4.744,.332,.298,-.023,n,z*.783,.003,.052],[4.834,.307,.262,-.031,V,z*.726,.002,.043],[4.936,.217,.151,-.023,V,z*.623,.001,.035],[4.963,.023,.043,-.004,null,z*.547]],x,3);w("metal",it),D((Z,mt)=>ot(Z*Te,4.775+.029*mt,.011),x,he);for(let Z=0;Z<9;Z++){let mt=z*(.152+.355*Z);D((Ct,qt)=>{let ae=mt+z*(.3*qt+.028*ue(Ct*8)),Ae=.324+(Z%2?.026:.044)*ue(on*Ct*.8);return[z*(.8+.032*Ct)+ue(ae)*Ae,4.652-Ct*(.082+.155*ue(Z*.366))-.046*ue(on*qt)*Ct,-.019+Ae*Oe(ae)]},3,Z%2?he:er)}}if(v&&S){w("silk",it);for(let V=0;V<4;V++)$((ot,Z)=>rt(z*(.146+.395*V+ot*.295),4.251+.096*Oe(V*1.83)+Z*.079,.028),V===1?1.23:.79,A)}let Mt=f||m?g:s?n:E;w(f||m?"skin":s?"leather":"cloth",it);let Lt=P([[2.991,.111,.136,.124,E,z*1.039],[3.051,.129,.149,.119,s?he:I,z*1.035],[3.112,.129,.147,.106,Mt,z*1.034],[3.346,.141,.16,.069,Mt,z*1.018],[3.56,.173,.184,.003,Yt(Mt,.88),z*.997],[3.642,.181,.191,-.027,Yt(Mt,.93),z*.982],[3.71,.171,.183,-.04,Yt(Mt,.97),z*.972],[3.798,.176,.176,-.052,null,z*.966]],x);if((s||c)&&(w("metal",it),D((V,ot)=>Lt(Te*V,3.597+.067*ot,.01),x,he),D((V,ot)=>Lt(Te*V,3.523+.023*ot,.01),x,he),D((V,ot)=>Lt(z*(.96+.135*ot),3.117+.481*V,.012),6,he),s))for(let V=0;V<3;V++)F(Lt(z*1.55,3.223+V*.113,.006),.022,.039,.039,er,6,3);let Dt=s||p,Ot=Dt?qn:g;w(Dt?"leather":"skin",Y),P([[2.704,.071,.127,.16,Ot,z*1.035],[2.779,.096,.17,.158,Ot,z*1.055],[2.904,.099,.167,.147,Ot,z*1.055],[2.999,.1,.133,.13,Ot,z*1.041],[3.073,.099,.123,.121,null,z*1.035]],s?10:7),s&&F([z*1.138,2.869,.134],.022,.066,.073,he,8,3),p||w("skin",Y);for(let V=0;V<4;V++){let ot=.274-.079*V,Z=2.473+.029*sa(V-1)+.023*(V===3),mt=p?qn:g;P([[Z,.007,.008,ot+.014,mt,z*.928],[Z+.031,.029,.03,ot+.014,mt,z*.946],[Z+.101,.032,.034,ot+.014,Yt(mt,.87),z*1.009],[2.717,.04,.04,ot,Dt?qn:mt,z*1.048],[2.812,.037,.038,ot-.005,null,z*1.049]],s?7:5)}P([[2.636,.01,.012,.309,Ot,z*.922],[2.729,.045,.043,.322,Ot,z*.935],[2.824,.057,.051,.302,Ot,z*.973],[2.936,.051,.065,.231,null,z*1.033]],s?8:6)}}var{sin:Br,cos:sr,PI:ra,exp:T_,abs:th,min:Ox,max:C_,sqrt:Bx}=Math;function Ni(i,t,e){return new Rt(i).lerp(new Rt(t),e)}function R_(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:o,iris:a,seed:l}=i,u=s&&!t&&(i.job==="trader"||l%3===0),g=document.createElement("canvas"),d=t?768:i.plain?160:320;g.width=d,g.height=d*2;let c=g.getContext("2d"),f=(A,B,E)=>"#"+Ni(A,B,E).getHexString(),m=f(e,"#280f20",.72),_=f(e,"#b32239",s?.64:.38),p=f(n,"#210f1e",r?.58:.68),h=(A,B)=>"#"+new Rt(A).multiplyScalar(B).getHexString(),v=(A,B)=>{c.fillStyle=A,c.fill(new Path2D(B))};function y(A,B,E,b,L,T=1){c.save(),c.translate(B,E),c.scale(b,L);let x=c.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,A),x.addColorStop(1,A+"00"),c.globalAlpha=T,c.fillStyle=x,c.fillRect(-1,-1,2,2),c.restore()}let M=(A,B,...E)=>{let b=c.createLinearGradient(0,A,0,B);return E.forEach((L,T)=>b.addColorStop(T/(E.length-1),L)),b};function R(A,B,E,b,L){c.beginPath(),c.ellipse(B,E,b,L,0,0,ra*2),c.fillStyle=A,c.fill()}for(let A=0;A<2;A++){c.setTransform(d/1e3,0,0,d/1080,d/2,A*d),c.fillStyle=M(220,1055,h(e,.58),e,e,h(e,.79)),c.fillRect(-500,0,1e3,1080),y(h(e,1.35),0,665,370,440,.69),y(h(e,.66),0,883,186,85,.39);for(let E of[-1,1]){if(c.save(),c.scale(E,1),y("#d0353b",220,682,160,98,u?.39:s?.3:.2),u&&E>0&&R("#623038",249,655,5,5),y("#ffd59a",185,627,112,37,.16),y("#ffbe95",226,640,71,12,.27),t||!u&&l%4===0)for(let L=0;L<19;L++){let T=92+194*th(Br(712*L+E*18)),x=655+38*sr(69*L+E*19)+11*Br(L*4);R(m+"8a",T,x,1.8+L%3,2.5+L%2)}y("#672036",155,514,182,132,.34),y(m,160,527,113,74,.49),y("#fdb078",175,593,115,25,.44),c.translate((u?175:163)+(l%4-2)*3,558+(r?5:u?19:0)),c.scale(o?1.07:u?1.03:s?1:.91,r?.69:u?.745:o?1.16:s?1.04:.83),c.rotate((t?-.023:u?-.115:(l%7-3)*.033)+(r?.09:0));let b="#291525";if(A)v(b,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),v(m,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let L="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";c.save(),c.clip(new Path2D(L)),c.fillStyle=M(-44,29,"#9c6c75","#f6e1d3","#fff7da"),c.fillRect(-130,-80,260,160),c.translate(-4,t?-1:u?2:6),R("#211325",0,0,49,53);let T=t&&!i.customIris?"#177780":a;R(M(-43,46,"#171023","#201629",T,f(T,"#ffdd69",.6)),0,0,43,48);for(let x=0;x<15;x++){let S=.32+x*.17;R("#ffe8a049",35*sr(S),39*Br(S),1.6,3)}R("#180f22",0,-4,26,32),y("#fcffe7",-13*E,-15,21,19,.55),R("#fff8e5",-15*E,-15,u?6:9,u?6:9),R("#fff3d4",23*E,17,4,4),c.restore(),v(b,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),v("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),v(m+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}c.restore(),c.save(),c.scale(E,1),c.translate(171,444+(E>0&&t?-14:0)+7*Br(l+3*E)),c.rotate(u?.18:t?.036:r?.12:.055*sr(l)),c.scale(u?.842:.99,u?.74:s?.89:1.53),v(p,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(v(m+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),v(m+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),c.restore()}if(y("#c3342d",0,709,86,49,.35),y("#ffebbe",-8,696,28,15,.63),v(m+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),y("#712234",0,749,43,21,.22),c.save(),c.translate(1,838+l%3*5),c.scale(s?.96:1.13,1),c.rotate(t?-.061:l%2?.038:-.022),u&&(c.rotate(-.064),c.scale(.91,1.21)),t||!u&&l%3===1?(v(_,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),v("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),v("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(v(_,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),v(_,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),v("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),y("#ffdeab",6,21,43,7,.53),y(m,-114,-20,14,15,.46),y(m,112,-24,14,15,.45),c.restore(),!s&&!o&&(r||i.job==="gardener"||l%3===2)){let E=f(n,"#2a1320",.46);if(v(E+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let b of[-1,1])c.save(),c.scale(b,1),v(E,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),c.restore()}}let I=new qs(g);return I.colorSpace=ke,I.anisotropy=4,I}function Mf(i,t){let{female:e,hero:n,skin:s,elder:r,seed:o}=t,a=!n&&e&&(t.job==="trader"||o%3===0),l=(a?1.025:e?.976:1.052)*(1+.013*(o%5-2)),u=a?.043:e?0:r?.053:.044,g=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+u*.3,.399,-.183],[891,.276+u*.5,.387,-.111],[938,.226+u*.81,.369,-.042],[984,.164+u,.352,.062],[1023,.082+u,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let d=n?72:t.plain?26:40,c=([f,m,_,p],h)=>{let v=2*ra*(h/d-.5),y=Math.sign(v)*ra*(th(v)/ra)**1.34,M=l*m*Br(y),R=6.28-.001*f+(a?265e-6*C_(0,f-854):0),I=(B,E,b,L)=>T_(-(((th(M)-B)/b)**2+((f-E)/L)**2)),A=(_+p)*.5+(_-p)*.5*sr(y);return sr(y)>0&&(A+=(a?.04:.02)*I(.205,647,.121,87)-.014*I(.161,551,.09,63)+.012*I(.127,468,.116,50)+.018*I(0,832,.117,55),A+=(a?.049:e?.064:.078)*I(0,696,.061,54)+.047*I(0,604,.043,126)+.018*I(.047,713,.021,25),A-=.008*I(0,903,.088,23)),[M,R,A,.5+(sr(y)>0?M:M<0?-.472:.472),1-f/1080]};for(let f=1;f<g.length;f++)for(let m=0;m<d;m++){let _=(p,h)=>c(g[p],h);i.quad(_(f-1,m),_(f,m),_(f,m+1),_(f-1,m+1),"#ffffff")}return R_(t)}var{sin:He,cos:ci,PI:Cn}=Math,zr=2*Cn,ds=(i,t)=>new Rt(i).multiplyScalar(t);function oa(i,t,e=!1){let n=t.headwear;if(!t.hero||t.marine||![2,3,4].includes(n))return;let s=e?.86:1,r=e?5.96:6.03,o=(f,m,_,p=0)=>[s*m*He(f),r+_+.03*ci(f)+p*He(f),s*(m*1.08*ci(f)-.045)];function a(f,m,_="silk",p=48,h=8){i.part(_,"head");for(let v=0;v<h;v++)for(let y=0;y<p;y++){let M=zr*y/p,R=zr*(y+1)/p,I=v/h,A=(v+1)/h;i.quad(f(M,I),f(R,I),f(R,A),f(M,A),[m(M,I),m(R,I),m(R,A),m(M,A)])}}let l=(f,m,_="silk")=>a(f,()=>m,_,48,2),u=(f,m,_,p,h=.018)=>a((v,y)=>o(v,p+h*He(y*Cn),m+(_-m)*y+.014*He(v*4+y*6)),(v,y)=>ds(f,.85+.15*He(v*12+y*6)+.2*He(y*Cn)));if(n===2){u("#86352d",-.045,.16,.59,.012),u("#b75b42",.085,.195,.583,.012),l((_,p)=>o(_,.604,.067+.022*p),"#e2aa79"),i.part("silk","head");let f=[s*.49,r+.065,-s*.36],m=(_,p)=>[f[0]+s*.095*He(_)*ci(p),f[1]+.078*He(p),f[2]+s*.075*ci(_)*ci(p)];for(let _=0;_<6;_++)for(let p=0;p<12;p++){let h=zr*p/12,v=h+zr/12,y=-Cn/2+Cn*_/6,M=y+Cn/6;i.quad(m(h,y),m(v,y),m(v,M),m(h,M),ds("#b95a42",.75+.3*He(_*.5)))}for(let _=0;_<2;_++){let p=(h,v)=>[f[0]+s*(.12*v+.1*(h-.5)+.055*_*v),f[1]-(.34-.1*_)*v+.025*He(h*Cn),f[2]-s*(.22*v+.1*_*v+.06*He(Cn*h))];a((h,v)=>p(h/zr,v),(h,v)=>ds(_?"#84372c":"#b45b42",.8+.28*He(h+v*5)),"silk",5,12)}return}if(n===3){a((f,m)=>o(f,.615*ci(m*Cn/2)+.009*He(28*f)*ci(m*Cn/2),.045+.56*He(m*Cn/2)),(f,m)=>ds("#344c61",.78+.22*He(28*f)+.25*m),"silk",64,14),u("#293f54",-.02,.15,.62,.017),l((f,m)=>o(f,.643,.09+m*.018),"#9eacb2");return}a((f,m)=>o(f,.607*ci(m*Cn*.5)**.45,.03+.56*m,-.025),(f,m)=>ds("#59402e",.71+.4*m+.1*He(f*5)),"suede",56,12),u("#384c48",.02,.17,.622,.012);let g=(f,m,_=0)=>o(f,.58+.45*m,.045-.15*m+.045*He(f*2)*m-.035*ci(f)*m+_,-.08*m);a((f,m)=>g(f,m),(f,m)=>ds("#65492e",.69+.32*m+.15*He(f*3)),"leather",64,9),a((f,m)=>g(f,1-m,-.021),(f,m)=>ds("#35271f",.65+.2*m),"leather",64,7),l((f,m)=>g(f,.94+.045*m,.013),"#c5a271","silk"),i.part("metal","head");let d=s*.63,c=(f,m,_,p)=>{let h=[s*(f-_/2),r+m-p/2,d],v=[s*(f+_/2),r+m-p/2,d],y=[s*(f+_/2),r+m+p/2,d],M=[s*(f-_/2),r+m+p/2,d];i.quad(h,v,y,M,"#c9a46c")};c(0,.095,.15,.025),c(0,.195,.15,.025),c(-.065,.145,.025,.12),c(.065,.145,.025,.12)}var{PI:Ge,sin:Ht,cos:te,abs:aa,sqrt:Xx,max:bf,min:qx,pow:ca}=Math,pe=2*Ge,li="#d88937",Fi="#ffe09a";var ps="#ae1636",nh="#152547",eh="#0c8289";function Fn(i,t){return new Rt(i).multiplyScalar(t)}function Sf(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function wf(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,rugged:l,job:u,east:g}=t,d=["plume","grove","gem","moss","reef"].includes(t.kind),c=!e&&r&&(u==="trader"||a%3===0),f=(c?1.025:r?.976:1.052)*(1+.013*(a%5-2)),m=Ni(s,"#190f22",.31),_=Ni(s,o?"#fff4e0":"#f09a63",e?.16:.083),p=!d&&(u==="gardener"||u==="sailor"&&g),h=!p&&!d&&r&&!e&&(g||a%2===1),v=e||a%2?1:-1,y=x=>i.part(x,"head");function M(x,S,w,P){let F;for(let D=0;D<=S;D++){let X=D/S,$=[];for(let et=0;et<=x;et++){let ht=et/x;if($.push([w(ht,X),P(ht,X)]),F&&et){let vt=[F[et-1],F[et],$[et],$[et-1]];i.quad(...vt.map(q=>q[0]),vt.map(q=>q[1]))}}F=$}}let R=(x,S,w,P,F,D,X,$=12,et=7)=>M($,et,(ht,vt)=>[x+P*Ht(Ge*vt)*Ht(pe*ht),S-F*te(Ge*vt),w+D*Ht(Ge*vt)*te(pe*ht)],(ht,vt)=>Fn(X,.55+.65*vt));function I(x,S,w,P=10,F=5){let D,X;for(let $=0;$<=P;$++){let et=$/P,ht=new H(...x(et)),vt=typeof S=="function"?S(et):S,q=new H(...x(et+1e-4)).sub(new H(...x(et-1e-4))).normalize();X||(X=aa(q.y)<.93?new H(0,1,0):new H(1,0,0));let ct=q.clone().cross(X).normalize();X=ct.clone().cross(q).normalize();let k=Array.from({length:F},(G,Q)=>ht.clone().addScaledVector(ct,vt*te(Q*pe/F)).addScaledVector(X,vt*Ht(Q*pe/F)).toArray());if(D)for(let G=0;G<F;G++){let Q=(G+1)%F;i.quad(D[G],k[G],k[Q],D[Q],w)}D=k}}function A(x,S,w,P,F,D,X=m,$=.54,et=0){let ht=k=>Sf(x,S,w,P,k),vt=e?10:6,q=e?12:t.plain?5:7,ct=[];for(let k=0;k<=q;k++){let G=k/q,Q=new H(...ht(G+1e-4)).sub(new H(...ht(G-1e-4))).normalize(),nt=new H(...D).cross(Q).normalize().applyAxisAngle(Q,et*(G-.3)),pt=Q.clone().cross(nt).normalize(),xt=F*(.71+.33*Ht(Ge*G))*ca(1-G**2,.87);ct.push([new H(...ht(G)),nt,pt,xt])}M(vt,q,(k,G)=>{let[Q,nt,pt,xt]=ct[Math.round(G*q)];return Q.clone().addScaledVector(nt,xt*Ht(pe*k)).addScaledVector(pt,xt*$*te(pe*k)).toArray()},(k,G)=>{let Q=bf(0,te(pe*(k-.033))),nt=ca(bf(0,te((G-.414-.095*Ht(pe*k))*7)),12);return Fn(Ni(X,_,Q*(.088+.44*nt+.17*ca(Ht(3*Ge*k),6))),(.72+.46*Q)*(.66+.4*Ht(G*Ge)))})}for(let x of[-1,1]){y("skin");let S=x*.392*f;if(R(S,5.61,.012,.077,.126,.091,n,9,6),R(S+x*.036,5.614,.058,.037,.087,.053,Ni(n,"#9c3938",.41),8,5),e||r||u==="sailor"){y("metal");let w=S+x*.048;R(w,5.518,.076,.037,.039,.043,Fi,8,4),I(P=>[w+.053*te(P*pe),5.445+.082*Ht(P*pe),.085+.025*te(P*pe)],.01,li,12,4),R(w,5.345,.082,.032,.058,.032,e?eh:ps,7,4)}}y("hair"),M(e?40:24,10,(x,S)=>{let w=x*pe,P=te(w),F=1.77-.79*P+.14*Ht(3*w),D=.015+S*F;return[.477*f*Ht(w)*Ht(D),5.756+.581*te(D),-.044+.55*te(w)*Ht(D)]},(x,S)=>Fn(m,.7+.46*Ht(S*Ge)+.15*Ht(28*pe*x+4*S)));let E=e||r&&!h&&!p&&!d,b=e?17:t.plain?7:11;for(let x=0;x<b;x++){let S=1.266+(pe-2.532)*x/(b-1),w=Ht(S),P=te(S),F=Ht(4.24*x+a),D=E?.46+.113*F+.055*te(S*3):h?.033:r?.094:-.176+.076*F,X=[.269*w,6.127,.263*P-.056],$=(r?.533:.48)*f;A(X,[$*w,5.765,.61*P-.036],[$*w+.042*F,5.47-D*.63,.556*P-.113],[(.371+D*.24*F)*w+.19*F*D,5.442-D,.53*P-.14-.216*D+.053*F],(e?.135:.154)*f,[w,0,P],x%4===1?s:m,.61,.41*F)}for(let x of[-1,1]){let S=E?.173+x*.093:r?.12:0;A([x*.293,6.117,.209],[x*.47,5.91,.225],[x*.344,5.63,.238],[x*(.342+.034*v),5.567-S,.298],r?.096:.074,[x*.75,0,.68],s,.59,x*.59),r&&A([x*.398,5.937,.209],[x*.451,5.767,.143],[x*.394,5.59,.168],[x*.493,5.51-S,.265],.037,[x*.8,0,.6],m,.58,x*.7)}if(e){for(let x of[-1,1])for(let S=0;S<5;S++){let w=x*(.365+.014*S),P=.056-.083*S;A([w,5.983,P],[w+x*.101,5.718,P-.031],[w+x*.025,5.263,P-.032],[w+x*(.13+.051*S),5.195+.053*Ht(S*2.51),P-.171],.067,[x,.06,.46],S===2?_:s,.67,x*.964)}for(let x=0;x<8;x++){y(x===6?"metal":"hair");let S=5.741-x*.082,w=-.41-.028*Ht(x*.8);R(w,S,.247,.043,.065,.043,x===6?Fi:x%2?m:s,8,5)}y("metal"),R(-.394,5.084,.254,.035,.083,.031,eh,9,5),y("hair")}let L=x=>[x[0]*v,x[1],x[2]];function T(x,S,w,P,F,D=m){A(...[x,S,w,P].map(L),F,[0,.18,1],D,.52,-.33*v)}if(c)for(let x=-5;x<=5;x++){let S=x*.207,w=Ht(S),P=te(S),F=Ht(x*1.63);x===-3||x===2||A([.126*w,6.232,.127*P],[.43*w-.065,6.183,.522*P],[.482*w+.023,5.992,.48*P],[.449*w-.041,5.927-.09*w*w+.045*F,.435*P],x===3||x===-2?.135:.098,[w,.119,P],x%3?m:s,.618,.267*F)}else{let x=e?.005:p?.03:0;T([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+x,.259],.136,s),T([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+x,.336],.098),T([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+x,.18],.121,s),p||(T([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),T([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(h){R(-.044,6.348,-.309,.301,.286,.292,m,18,10);for(let x=0;x<7;x++){let S=x*pe/7,w=Ht(S),P=te(S);A([0,6.19,-.32],[.45*w,6.26,.45*P-.32],[.383*w,6.688,.383*P-.32],[0,6.592,-.29],.159,[w,0,P],x%2?s:m,.53,1.35)}y("silk"),R(-.006,6.204,-.314,.351,.086,.355,ps,18,6),y("metal"),I(x=>[-.61+x*1.16,6.37-x*.244,-.29],.018,li,2);for(let x=0;x<3;x++){let S=-.445+x*.06,w=6.143;I(P=>[S,w-P*(.284+.1*Ht(x*4)),.101],.006,Fi,2,4),R(S,w-.29-.1*Ht(x*4),.101,.023,.048,.023,li,6,4)}for(let x=0;x<3;x++){let S=-.355-.126*x,w=6.084+.142*x,P=.156-.123*x;y("silk");for(let F=0;F<5;F++){let D=F*pe/5+x;R(S+.074*te(D),w+.084*Ht(D),P,.069,.071,.042,x===1?"#ffcfb8":"#e13745",7,4)}y("metal"),R(S,w,P+.039,.046,.044,.045,Fi,8,4)}}if(!r&&!t.youth&&(o||u==="gardener"||a%3===2)){y("hair");let x=Ni(s,"#361926",.62);for(let S=-4;S<=4;S++){let w=S*.21,P=Ht(w),F=te(w);A([.295*P,5.39,.355*F],[.31*P,5.34,.383*F],[.195*P,5.24,.347*F],[.21*P,5.181+.111*P*P+.012*te(S*2),.218*F],.061,[P,0,F],x,.59,.21*S)}for(let S of[-1,1])A([S*.012,5.491,.407],[S*.051,5.505,.449],[S*.131,5.468,.413],[S*.165,5.427,.379],.034,[0,0,1],x,.56,.119*S)}if(p){y("suede");let x=(S,w)=>{let P=pe*S,F=.012+.96*w;return[F*Ht(P),6.646-.68*w+.081*te(P)*w+.012*te(P*11)*w,F*te(P)]};M(44,9,x,(S,w)=>Fn(w<.16?li:"#e6b358",.891+.135*Ht(18*Ge*S)+.21*te(9*Ge*w)));for(let[S,w,P]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,ps,.024]])I(F=>x(F,S),P,w,38,5)}if(!e&&!d&&!p&&!h&&(t.draped||l||u==="watch"||u==="sailor")){y("silk");let x=u==="watch"?nh:l?"#803941":u==="sailor"?ps:"#c3965c";M(24,9,(S,w)=>{let P=pe*S,F=.513+.049*Ht(w*Ge)+.018*te(22*w+P*2)-.479*w**5;return[Ht(P)*F,5.946+.524*w+.046*Ht(P*2)*(1-w),te(P)*F*1.094-.036]},(S,w)=>Fn(x,.765+.375*Ht(22*pe*S/12+22*w)+.26*w)),y("metal"),R(0,6.031,.516,.094,.102,.036,li,9,5),R(0,6.034,.543,.056,.076,.021,u==="watch"?ps:eh,8,4)}e&&!t.marine&&(t.headwear?oa(i,t):I_(i,y,M,I,R))}function I_(i,t,e,n,s){let r=(g,d,c)=>[g,d-.104*g+.036*c,c],o=(g,d)=>{let c=pe*g,f=.546+.029*Ht(d*Ge)-.074*d-.442*d**11;return r(f*Ht(c),6.008+.535*d,f*1.082*te(c)-.046)};t("suede"),e(54,11,o,(g,d)=>Fn(nh,.57+.63*d+.135*Ht(6*pe*g))),t("silk"),e(54,5,(g,d)=>{let c=g*pe,f=.558+.027*Ht(d*Ge);return r(f*Ht(c),5.983+.216*d+.02*Ht(c*3+2*d),1.109*f*te(c)-.038)},(g,d)=>Fn(ps,.55+.39*d+.24*Ht(10*d+Ht(g*pe*3))));let a=(g,d,c=0)=>{let f=g*pe,m=.5+.5*te(3*f),_=te(f),p=(1-m)**1.22,h=.23+.54*p,v=.135+.375*p,y=.507+h*Ht(d*1.72)+.091*Ht(Ge*d),M=.541+v*Ht(d*1.76)+.088*Ht(Ge*d),R=.48+.201*_+.07*Ht(3*f);return r((y+c)*Ht(f),6.036-.164*Ht(d*Ge)+d*d*(m*R-.044)+c*.4,(M+c)*_-.048)};t("leather"),e(84,10,a,(g,d)=>Fn(d<.24?"#481e2d":nh,.58+.54*d+.24*te(3*pe*g))),t("metal");for(let[g,d,c]of[[1,.029,Fi],[.945,.012,li],[.91,.008,li]])n(f=>a(f,g,.009),d,c,100,6);for(let g=0;g<68;g++){let d=g/68;if(te(pe*3*d)<-.45||aa(Ht(pe*d))<.19)continue;let c=a(d,.864,.012);s(...c,.012,.016,.012,Fi,5,3)}function l(g,d,c,f){t("metal"),s(g,d,c,.203*f,.212*f,.058*f,li,22,8),s(g,d,c+.016*f,.187*f,.193*f,.056*f,"#0b4656",22,8);for(let m=0;m<8;m++){let _=m*Ge/4-.086,p=m%2?.131:.239,h=[g+f*p*Ht(_),d+f*p*te(_),c+.083*f],v=[g,d,c+.124*f];for(let y of[-1,1]){let M=_+y*.671;i.tri(h,v,[g+f*.063*Ht(M),d+f*.063*te(M),c+.078*f],y>0?Fi:li)}}s(g,d,c+.132*f,.049*f,.049*f,.031*f,ps,10,7)}l(0,6.343,.67,.936);function u(g,d,c,f,m,_,p,h){let v=M=>Sf(g,d,c,f,M),y=(M,R)=>{let[I,A,B]=v(M),E=m*(.025+aa(Ht(Ge*M))**.62)*R;return[I+E*te(h),A+E*Ht(h)+.04*R*R,B-.062*R*R+.027*Ht(8*M)]};t("silk");for(let M of[-1,1])for(let R=0;R<31;R++){let I=R/31,A=(R+1)/31,B=.998-.54*ca(aa(te(R*2.1+M)),9),E=(L,T)=>y(L*(1-.106*T),M*T),b=Ni(_,p,I**1.3);i.quad(E(I,0),E(A,0),E(A,1),E(I,B),[Fn(b,1.25),b,Fn(b,.74),Fn(b,R%3?.89:.58)])}t("metal"),n(M=>{let R=y(M,0);return R[2]+=.01,R},M=>.018*(1-M)+.002,Fi,24,5)}u([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),u([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:P_,sin:an,cos:hi,abs:ua,max:ih,min:Rf,acos:Ef,atan2:fa,hypot:kr,floor:L_}=Math,D_=P_*2,Oi=i=>ih(0,Rf(1,i));function cn(i,t,e){let n=Oi((e-i)/(t-i));return n*n*(3-2*n)}var If=.754,Af=If*(3.08-.296),Pf=1.341,Lf=(i,t,e,n)=>t==="stride"?i+(n?Af*Oi((i-.296)/2.784):Af):t==="reach"&&e?i-Pf*Oi((4.52-i)/1.47):i;function U_(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand"),u=a.startsWith("leg");e.setY(r,Lf(o,t,l,u));let g=t==="stride"&&u&&o>.296&&o<3.08?1+If:t==="reach"&&l&&o>3.05&&o<4.52?1+Pf/1.47:1;if(g!==1){let d=n.getX(r),c=n.getY(r)/g,f=n.getZ(r),m=1/(kr(d,c,f)||1);n.setXYZ(r,d*m,c*m,f*m)}}}function N_(i,t){let e={},n=[];function s(u,g,d,c,f){let m=e[u]=new as;m.name=u;let _=u.startsWith("forearm")||u.startsWith("hand"),p=u.startsWith("shin")||u.startsWith("foot");return m.userData.anchor=new H(d,Lf(c,t,_,p),f),m.position.copy(m.userData.anchor),g&&m.position.sub(g.userData.anchor),(g||i).add(m),m.userData.index=n.length,n.push(m),m}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("scarf",o,-.36,4.99,-.28);s("tip",a,-.95,4.62,-1.27);for(let u of[-1,1]){let g=u<0?"-":"+",d=s("thigh"+g,r,u*.335,3.08,0),c=s("shin"+g,d,u*.35,1.668,.07);s("foot"+g,c,u*.36,.296,0);let f=s("upper"+g,o,u*.755,4.765,0),m=s("forearm"+g,f,u*.951,3.853,-.06);s("hand"+g,m,u*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Xs(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function F_(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function u(g,d,c){o[l]=t[g].userData.index,a[l++]=1-c,c>0&&(o[l]=t[d].userData.index,a[l++]=c)}for(let g=0;g<r;g++){l=g*4;let d=s.getX(g),c=s.getY(g),f=s.getZ(g),m=d<0?"-":"+",_=n[g]||(c>5.19?"head":ua(d)>.761&&c>2.43?"arm"+m:c<2.96?"leg"+m:"torso");switch(_){case"head":case"eyes":u("head",null,0);break;case"neck":u("chest","head",cn(4.96,5.39,c));break;case"torso":u("hips","chest",cn(3.19,4.01,c));break;case"scarf":f>-.93?u("chest","scarf",cn(-.29,-.93,f)):u("scarf","tip",cn(-.95,-1.97,f));break;case"arm-":case"arm+":{let p=_[3];if(c>4.35){let h=cn(.492,.81,ua(d))*cn(5.1,4.58,c);u("chest","upper"+p,ih(h,cn(4.78,4.4,c)))}else c>3.45?u("upper"+p,"forearm"+p,cn(4.12,3.59,c)):u("forearm"+p,"hand"+p,cn(3.19,2.945,c));break}case"leg-":case"leg+":{let p=_[3];c>2.19?u("hips","thigh"+p,cn(3.25,2.72,c)):c>.82?u("thigh"+p,"shin"+p,cn(1.95,1.386,c)):u("shin"+p,"foot"+p,cn(.52,.214,c));break}case"skirt":case"skirt-":case"skirt+":{u("hips","thigh"+(_[5]||m),cn(3.17,2.55,c));break}default:u(_,null,0)}}i.setAttribute("skinIndex",new Li(o,4)),i.setAttribute("skinWeight",new Qt(a,4)),U_(i,e),delete i.userData.bones}var Tf=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],O_=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function Cf(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var B_=new H(1,0,0),z_=new H(0,0,1),la=new H,k_=new qe,ha=new qe;function V_(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:kr(t.y,t.z),lowLen:kr(e.y,e.z),highAngle:fa(t.z,-t.y),lowAngle:fa(-e.z,-e.y)}}function H_(i,t,e,n,s,r,o){let{upLen:a,lowLen:l,highAngle:u,lowAngle:g}=o,d=i["thigh"+t],c=i["shin"+t],f=i["foot"+t],m=n.pitch*s,_=.292*hi(m)+(m>0?.452:-.184)*an(m)+n.lift*s;la.copy(d.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let p=e*(.36-r*s)-la.x-.025*e,h=m>0?.452:-.184,v=la.y-_,y=n.z*s-la.z+.292*an(m)+h*(1-hi(m)),M=Rf(a+l-2e-4,kr(p,v,y)),R=fa(p,v),I=fa(-y,kr(p,v)),A=I-Ef((a*a+M*M-l*l)/(2*a*M))+u,B=I+Ef((l*l+M*M-a*a)/(2*l*M))-g;ha.setFromAxisAngle(z_,R).multiply(k_.setFromAxisAngle(B_,A)),d.quaternion.copy(i.hips.quaternion).invert().multiply(ha),c.rotation.x=B-A,ha.multiply(c.quaternion),f.rotation.set(m,e*(.119-.065*s),0,"YXZ"),f.quaternion.premultiply(ha.invert())}function Df(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=n?.087:e.job==="trader"?.012:.067,a=new Ce,l=new Ws(i,t);a.add(l);let u=N_(l,e.kind),g=V_(u),d=e.kind==="reach",c=e.kind==="stride";F_(i,u,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:f,chest:m,head:_,scarf:p,tip:h}=u,v={},y={},M=1,R=a.userData;R.bones=u,R.stepScale=c?1.42:1,R.ground=0,R.trade=e.job,R.stride={value:0},R.gesture={value:0};let I=0;R.blink={get value(){return I},set value(b){I=Oi(b),t.userData.lids&&(t.userData.lids.value=I),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=I)}};let A=s%2?1:-1,B=n?0:s*1.413;function E(b,L,T){let x=L/D_,S=x-L_(x),w=1-T,P=an(b*2.43+B),F=an(b*.97+B),D=hi(L+(n?1.354:-.068)),X=an(L),$=T*an(L+(n?1.14:.055)),et=n?.275+.125*hi(L*2-.926):.171+.091*hi(L*2-.511);f.position.set(.054*$+.037*w*A,f.userData.anchor.y-.024*w-et*T*(c?1.24:1),0),f.rotation.set(0,(n?.15:.115)*T*D,.038*$+.019*w*A,"YXZ"),m.rotation.set((n?.035+.123*M:.032)*T+(r?.07:0)+.012*P,-(n?.393:.318)*T*D+w*(.092*A+.031*F),-.072*$-.024*w*A,"YXZ"),_.rotation.set(-(n?.126:.03)*T-.014*P+.023*hi(b*1.27+B),(n?.174:.156)*T*D+w*(.121*F-.052*A),.032*$+.025*w*an(b*1.6+B),"YXZ");let ht=(n?L:b*6)+B;p.rotation.set(.047*an(b*2.2+B)+T*(.224+.068*an(ht)),.066*hi(b*2.81)+T*.14*X,-.072*an(b*2.52)),h.rotation.set(.119*an(b*2.6-.82)+T*.226*an(ht-.93),.077*an(b*2.33-.83)+T*.15*hi(ht),.061*F);for(let vt of[-1,1]){let q=vt<0?"-":"+";Cf(vt<0?S:(S+.5)%1,n?O_:Tf,v),n&&M<1&&(Cf(vt<0?S:(S+.5)%1,Tf,y),v.z=y.z+(v.z-y.z)*M,v.lift=y.lift+(v.lift-y.lift)*M,v.pitch=y.pitch+(v.pitch-y.pitch)*M),c&&(v.z*=R.stepScale,v.lift*=1.32),H_(u,q,vt,v,T,o,g);let ct=-vt*T*hi(L+(n?1.476:-.153))*(d?.672:1),k=vt<0?Oi(R.gesture.value/2.5):0,G=k*(2-k)*(d?.836:1),Q=n?.31+.645*M:.278,nt=(n?.46+.357*M:.518)*ct+(n?.346:.119)*T+.049*w,pt=n?.156*cn(.19,.84,ct):0,xt=d?ih(e.job==="trader"?.061:.014,.021+.015*P+.03*T):.042+.031*P+.061*T;u["upper"+q].rotation.set(nt*(1-G)-1.13*G,-vt*(.06+.134*T),vt*(xt+.146*G+pt),"ZXY"),u["forearm"+q].rotation.set(-.047*w-Q*T+.182*ct-1.018*G,vt*.04*w,vt*(.016+.04*G),"XYZ"),u["hand"+q].rotation.set(.084+.052*ct+.121*k,-vt*.138,vt*(.046*w+.139*k*an(5.34*b+B)))}}return R.move=(b,L,T)=>{l.position.y=0,E(b,L,Oi(T/.48))},R.tick=(b,L,T=0,x=43)=>{l.position.y=L?-.19*ua(an(T)):0,R.blink.value=cn(.101,.009,ua((b+B)%4.117-3.672)),M=Oi((x-7)/25),E(b,T,L?Oi(x/6):0)},E(0,0,0),{group:a,legs:[new Ce,new Ce],arms:[new Ce,new Ce]}}var Ff=Math.PI,Uf=2*Ff,Bi="#183a52",ui="#edf0e6",G_="#9faeb1",zi="#dca95d",Nf="#1b2634",da=(i,t)=>new Rt(i).multiplyScalar(t),W_=i=>Math.max(0,Math.min(5,Math.floor(Number(i)||0)));function X_(i,t,e=32){for(let n=0;n+1<t.length;n++)for(let s=0;s<e;s++){let r=(o,a)=>{let[l,u,g,d=0]=t[o],c=(s+a)*Uf/e;return[Math.sin(c)*u,l,Math.cos(c)*g+d]};i.quad(r(n,0),r(n,1),r(n+1,1),r(n+1,0),da(t[n][4]||ui,.93+.13*Math.sin((s+.5)*Uf/e)))}}function ki(i,t,e,n,s,r,o){i.quad([t-s/2,e-r/2,n],[t+s/2,e-r/2,n],[t+s/2,e+r/2,n],[t-s/2,e+r/2,n],o)}function Of(i,t,e,n,s=1){ki(i,t,e,n,.19*s,.22*s,zi),ki(i,t,e,n+.008,.11*s,.133*s,Bi),ki(i,t,e+.026*s,n+.014,.055*s,.105*s,ui);for(let r of[-1,1])i.tri([t,e-.09*s,n+.02],[t+r*.19*s,e-.04*s,n+.02],[t+r*.12*s,e-.14*s,n+.02],zi)}function pa(i,t){i.part("cloth","head"),X_(i,[[6.008,.51,.53,-.045,Bi],[6.115,.535,.552,-.045,Bi],[6.165,.57,.58,-.045,ui],[6.33,.655,.66,-.035,ui],[6.48,.64,.65,-.035,G_],[6.53,.51,.54,-.032,ui],[6.554,.001,.001,-.03]]),i.part("leather","head");let e=(n,s)=>{let r=.51+.27*s;return[Math.sin(n)*r,6.055-.066*s+.019*Math.cos(n),Math.cos(n)*(.53+.43*s)-.038]};for(let n=0;n<18;n++){let s=(n/18-.5)*2.1,r=((n+1)/18-.5)*2.1;i.quad(e(s,0),e(r,0),e(r,1),e(s,1),da(Nf,.95+.2*Math.cos(s))),i.quad(e(r,0),e(s,0),e(s,1),e(r,1),Nf)}i.part("metal","head"),Of(i,0,6.25,.58,.84)}function ma(i,t,e=!1){let n=W_(t.marineRank),s=t.female?.63:.78;i.part("cloth","chest");for(let o of[-1,1])i.quad([o*.25,4.94,.334],[o*(s+.02),4.82,.295],[o*.53,4.4,.42],[o*.19,4.26,.49],Bi),i.tri([o*.26,4.91,.347],[o*.49,4.65,.443],[o*.19,4.26,.495],ui),i.quad([o*.15,4.83,.332],[o*.24,4.91,.35],[o*.18,4.52,.5],[o*.11,4.43,.51],zi);i.part("cloth","torso");for(let o of[-1,1]){let a=(l,u)=>[o*(.11+u*(.68+.13*l)),3.48-1.05*l+.07*u,-.36-.12*l+.25*(u-.1*Math.sin(Math.PI*l))];for(let l=0;l<10;l++)for(let u=0;u<6;u++){let g=(d,c)=>a((l+d)/10,(u+c)/6);i.quad(g(0,0),g(0,1),g(1,1),g(1,0),l===9||u===5?Bi:da(ui,.85+.15*Math.sin(u/6*Ff)))}}i.part("metal","chest");for(let o of[-1,1]){for(let l=0;l<4;l++){let u=o*(.28-.018*l),g=4.34-.22*l,d=.48-.023*l;ki(i,u,g,d,.083,.083,zi)}let a=o*(s-.06);i.quad([a-.2,4.95,-.16],[a+.2,4.95,-.16],[a+.2,4.95,.24],[a-.2,4.95,.24],Bi);for(let l=0;l<n+1;l++){let u=-.13+l*.055;i.quad([a-.175,4.961,u],[a+.175,4.961,u],[a+.175,4.961,u+.03],[a-.175,4.961,u+.03],zi)}}ki(i,.38,4.26,.66,.27,.22,Bi);for(let o=0;o<n+1;o++)ki(i,.38,4.175+o*.034,.669,.224,.021,zi);Of(i,-.43,4.48,.58,.72);let r=Math.min(4,Math.max(0,Math.trunc(Number(t.marineRank)||0)-5));r&&Z_(i,t,r,e)}var q_=["#456a77","#2e596d","#324477","#222941"],Y_=["#c1c9b8","#dfb675","#a4b8d5","#e5bf74"];function Z_(i,t,e,n){let s=t.female?.69:.81,r=3.17-.3*e,o=q_[e-1],a=Y_[e-1],l=(d,c,f=0)=>{let m=s+.2+(.21+.055*e)*Math.sin(d*.5*Math.PI),_=4.91+(r-4.91)*d+.085*c*c,p=-.29-.83*d-.21*(1-c*c)-(.035+.02*e)*Math.cos(3*Math.PI*c)*Math.sin(d*Math.PI/2);return[c*m,_,p+f]};i.part("cloth",n?"cape":"torso");let u=12,g=12;for(let d=0;d<g;d++)for(let c=0;c<u;c++){let f=d/g,m=(d+1)/g,_=2*c/u-1,p=2*(c+1)/u-1,h=d===g-1||c===0||c===u-1,v=d>=g-1-e?o:ui,y=h?a:da(v,.87+.11*Math.cos(c*1.56)),M=l(f,_),R=l(m,_),I=l(m,p),A=l(f,p);i.quad(M,A,I,R,y),i.quad(l(f,_,.05),l(m,_,.05),l(m,p,.05),l(f,p,.05),h?a:o)}i.part("cloth","chest");for(let d of[-1,1])i.quad([d*.15,4.94,.22],[d*(s+.14),4.98,.06],[d*(s+.12),4.95,-.42],[d*.13,5.01,-.37],ui),i.quad([d*.22,4.99,.23],[d*(s+.16),5.01,.071],[d*(s+.16),4.934,.079],[d*.22,4.927,.27],a),i.quad([d*.21,4.79,.41],[d*.54,4.82,.43],[d*.5,4.7,.48],[d*.25,4.69,.49],o);i.part("metal","chest"),ki(i,-.34,4.58,.66,.46,.2,Bi);for(let d=0;d<e;d++){let c=-.34+(d-(e-1)/2)*.102,f=4.58,m=.675;i.quad([c,f+.044,m],[c-.036,f,m],[c,f-.044,m],[c+.036,f,m],zi)}for(let d of[-1,1])ki(i,d*.55,4.72,.55,.15,.15,zi)}function Bf(){return ta(i=>sh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function sh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,u=_f();yf(u,i),df(u,i);let g=Mf(u,i);wf(u,i),i.marine&&(ma(u,i),pa(u,i)),ff(u,i);let d=u.finish(),c=Df(d,xf(g),i),f=c.group;if(f.userData.trade=a,!t){let m=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),_=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.928:a==="gardener"?1.14:a==="watch"?1.17:1+.036*(r%5),p=o==="giant"?2.11:o==="dwarf"?.72:1;f.scale.set(_,1,Math.sqrt(_)).multiplyScalar(m*p),f.userData.bones.head.scale.set(1/_**.84,1,1/_**.45).multiplyScalar(n?1.19:1)}return c}var we=Math.PI,zf=i=>Math.max(0,Math.min(1,i)),Vr=i=>(i=zf(i),i*i*(3-2*i)),Vi=(i,t=.5,e=.5)=>new Ys({color:i,roughness:t,metalness:Math.min(.5,e),emissive:i,emissiveIntensity:e>.4?.17:.035});function kf(i=!1){let e=sh({hero:!1,kind:"slender",seed:23,i:0,b:{id:0,culture:"court"},job:"captain",skin:"#e1ae8d",hair:"#503a34",iris:"#74858d",female:!1,guest:{coat:"#304961"},rank:2,plain:!1,quality:"ultra"}).group,n=e.userData.bones,s=new Ce;s.add(e),e.scale.y=1.13,e.scale.z*=.96;let r=Vi(i?"#d6e1e8":"#c6d6e1",.24,.5),o=Vi("#738b9d",.26,.5),a=Vi("#f0f5f6",.21,.5),l=Vi("#d4d4c6",.29,.46),u=Vi("#283b55",.92,.05),g=Vi("#452839",.89,.02),d=Vi("#765268",.86,.02),c=Vi("#253e53",.86,.04),f=0;function m(T,x,S,w=0,P=0,F=0){let D=new Ke(x,S);return D.position.set(w,P,F),D.castShadow=D.receiveShadow=!0,T.add(D),f++,D}function _(T,x,S,w,P,F,D,X){let $=m(T,new Wo(1,20,12),x,S,w,P);return $.scale.set(F,D,X),$}function p(T,x,S,w,P=.027){let F=new H(...S),D=new H(...w),X=D.clone().sub(F),$=m(T,new Ir(P,P,X.length(),10),x,...F.clone().lerp(D,.5).toArray());return $.quaternion.setFromUnitVectors(new H(0,1,0),X.normalize()),$}function h(T,x,S,w=.025){let P=new Rr(S.map(F=>new H(...F)));return m(T,new Xo(P,24,w,7,!1),x)}function v(T,x,S,w=-we,P=we,F=30){S[0][0]>S.at(-1)[0]&&(S=S.slice().reverse());let D=[],X=[];for(let et=0;et<S.length;et++){let[ht,vt,q,ct]=S[et];for(let k=0;k<=F;k++){let G=w+(P-w)*k/F;D.push(Math.sin(G)*vt,ht,(ct||0)+Math.cos(G)*q)}}for(let et=0;et<S.length-1;et++)for(let ht=0;ht<F;ht++){let vt=et*(F+1)+ht,q=vt+F+1;X.push(vt,vt+1,q,q,vt+1,q+1)}let $=new Ye;return $.setAttribute("position",new Qt(D,3)),$.setIndex(X),$.computeVertexNormals(),m(T,$,x)}let y=n.chest,M=[[.22,.55,.39,.012],[.45,.56,.43,.033],[.7,.64,.47,.047],[.98,.72,.51,.06],[1.26,.75,.47,.025],[1.46,.65,.36,-.007],[1.53,.28,.26,.015]];v(y,r,M,-we/2-.12,we/2+.12),v(y,o,M.map(([T,x,S,w])=>[T,x*.98,S*.95,w]),we/2+.12,3*we/2-.12),h(y,a,M.map(([T,x,S,w])=>[0,T,S+w+.027]),.026);for(let T of[.25,.38,.51]){let x=.56+(T-.25)*.06;v(y,r,[[T-.08,x+.025,.41,.01],[T+.045,x,.42,.01]],-1.64,1.64,24)}for(let T of[-1,1]){h(y,l,M.map(([x,S,w,P])=>[T*S*.85,x,P+w*.52]),.021);for(let x=0;x<4;x++)_(y,l,T*(.49+x*.027),.53+x*.18,.31,.048,.042,.027)}for(let T of[-1,1]){h(y,o,[[T*.18,.73,.495],[T*.33,.87,.509],[T*.28,1.04,.525],[T*.43,1.19,.48],[T*.52,1.15,.42]],.012),h(y,a,[[T*.19,.745,.499],[T*.34,.88,.513],[T*.29,1.05,.529],[T*.44,1.2,.485]],.01);for(let x=0;x<3;x++){let S=T*(.29+x*.055),w=.83+x*.11;h(y,o,[[S,w,.51],[S+T*.066,w+.055,.5],[S+T*.08,w+.115,.489]],.008)}}for(let T of[-1,1]){let x=T<0?"-":"+",S=n["upper"+x],w=n["forearm"+x],P=n["shin"+x],F=n["foot"+x];_(S,r,T*.045,-.075,0,.36,.37,.38);for(let D=0;D<3;D++){let X=-.18-D*.13,$=.34-D*.035;v(S,D===0?o:r,[[X-.13,$,.29-D*.015,0],[X+.02,$+.02,.32-D*.017,0]],-we,we,20),_(S,l,T*$,X-.03,.09,.037,.043,.041)}v(w,r,[[-.67,.16,.15,.09],[-.53,.2,.2,.03],[-.1,.23,.24,0],[.04,.212,.226,0]],-2.25,2.25,22),h(w,a,[[0,-.61,.26],[0,-.35,.28],[0,-.08,.265]],.022),_(P,r,0,-.06,.075,.22,.22,.16),v(P,r,[[-.17,.235,.225,.03],[-.58,.205,.22,.01],[-1.04,.175,.22,.015]],-1.63,1.63,24);for(let D of[-1,1]){let X=D*.19;h(F,r,[[X,.18,-.32],[X,-.035,-.44],[X,-.37,-.21],[X,-.43,.24],[X,-.24,.55],[X,-.05,.6]],.065),h(F,a,[[X,.16,-.3],[X,-.025,-.37],[X,-.25,-.13],[X,-.28,.22],[X,-.12,.49]],.025),p(F,o,[X,.12,-.3],[X,.43,-.22],.055),_(F,l,X,.16,-.32,.076,.076,.072)}p(F,o,[-.21,-.36,.1],[.21,-.36,.1],.056),v(F,o,[[.12,.23,.36,.14],[.25,.24,.34,.13]],-2.7,2.7,20)}let R=n.head;v(R,r,[[.81,.52,.49,-.055],[.93,.54,.49,-.055],[1.12,.49,.43,-.06],[1.29,.35,.3,-.075],[1.37,.014,.014,-.08]],-we,we,32),v(R,r,[[.12,.45,.37,-.07],[.4,.54,.46,-.04],[.81,.53,.48,-.032]],we/2+.06,3*we/2-.06,26);for(let T of[-1,1])h(R,o,[[T*.52,.82,.01],[T*.53,.35,.03],[T*.45,.1,.11]],.035),_(R,l,T*.51,.66,.08,.065,.067,.036);h(R,a,[[-.48,.82,.14],[-.27,.82,.44],[0,.86,.5],[.27,.82,.44],[.48,.82,.14]],.036);for(let T of[-1,1])h(R,o,[[T*.12,.93,.415],[T*.26,.98,.364],[T*.39,1.04,.257]],.011);v(R,o,[[1.29,.18,.38,-.03],[1.43,.13,.34,-.05]],-we,we,24);for(let T=0;T<64;T++){let x=T/63,S=.36-x*.88,w=.11+.045*Math.sin(x*we),P=.5+.3*Math.sin(x*we);for(let F of[-1,1]){let D=F*w*(.5+.5*Math.sin(T*2.1)**2);h(R,T%4===0?d:g,[[D,1.38,S],[D*1.15,1.48+P*.82,S-.15],[D*.8,1.48+P,S-.37],[D*.48,1.4+P*.62,S-.57]],.021+T%3*.005)}}let A=new Ce;n["hand+"].add(A),A.position.set(.015,-.1,.1),A.rotation.x=we/2,p(A,c,[0,-.34,0],[0,.18,0],.065),_(A,l,0,-.39,0,.1,.095,.1);for(let T=0;T<4;T++){let x=T*we/2,S=Math.cos(x),w=Math.sin(x);h(A,l,[[0,-.22,0],[S*.22,-.04,w*.22],[S*.29,.13,w*.29],[S*.1,.31,w*.1],[0,.35,0]],.028)}p(A,a,[-.3,.19,0],[.3,.19,0],.032);let B=m(A,new Ir(.004,.042,3.83,4),a,0,2.21,0);B.rotation.y=we/4;let E=n,b=()=>{for(let T of Object.values(E))T.rotation.set(0,0,0);e.position.set(0,.25,0),s.position.y=0,s.rotation.set(0,0,0)};function L(T="ready",x=.5){if(b(),x=zf(x),T==="bow"){let P=Vr(x);n.hips.rotation.x=.1*P,n.chest.rotation.x=.43*P,n.head.rotation.x=-.08*P,n["upper-"].rotation.set(-.64*P,0,.58*P),n["forearm-"].rotation.set(-1.29*P,0,.76*P),n["forearm+"].rotation.x=-.32*P,A.rotation.set(we/2,0,.36)}else if(T==="lunge"){let P=Vr(Math.min(1,x*3)),F=1-Vr(Math.max(0,(x-.72)/.28)),D=P*F;n.chest.rotation.set(.18*D,-.18*D,0),n["upper+"].rotation.x=-1.65*D,n["forearm+"].rotation.x=-.035*D,n["upper-"].rotation.x=.96*D,n["forearm-"].rotation.x=-.29,n["thigh+"].rotation.x=-1.08*D,n["shin+"].rotation.x=.93*D,n["thigh-"].rotation.x=.79*D,n["shin-"].rotation.x=.03*D,n.hips.rotation.x=.065*D,A.rotation.set(we,0,0);let X=new H(0,-.43,.1),$=vt=>n["foot"+vt].rotation.x=-(n.hips.rotation.x+n["thigh"+vt].rotation.x+n["shin"+vt].rotation.x);$("+");let et=0,ht=1.12*D;for(let vt=0;vt<18;vt++){let q=(et+ht)/2;n["thigh-"].rotation.x=q,$("-"),e.updateMatrixWorld(!0);let ct=n["foot+"].localToWorld(X.clone()).y;n["foot-"].localToWorld(X.clone()).y>ct?ht=q:et=q}n["thigh-"].rotation.x=(et+ht)/2,$("-")}else if(T==="spring"){let P=Math.sin(we*x),F=1-Vr(x/.19),D=Vr((x-.78)/.22);n.chest.rotation.x=-.16*P+.19*(F+D),n.hips.rotation.x=.2*(F+D),n["thigh+"].rotation.x=-1*P-.32*(F+D),n["thigh-"].rotation.x=-.56*P-.32*(F+D),n["shin+"].rotation.x=.88*P+.58*(F+D),n["shin-"].rotation.x=.95*P+.58*(F+D),n["foot+"].rotation.x=-.3*P,n["foot-"].rotation.x=-.33*P,n["upper+"].rotation.x=-.84*P,n["upper-"].rotation.x=.55*P,n["forearm+"].rotation.x=-.68,n["forearm-"].rotation.x=-.5,s.position.y=3.2*P,A.rotation.set(we/2,0,.25)}else n.chest.rotation.y=-.13,n["upper+"].rotation.x=-.42,n["forearm+"].rotation.x=-.96,n["upper-"].rotation.x=.14,n["forearm-"].rotation.x=-.38,n["thigh+"].rotation.x=-.1,n["shin+"].rotation.x=.1,n["thigh-"].rotation.x=.08,A.rotation.set(we/2,0,.22);e.updateMatrixWorld(!0);let S=new H(0,-.43,.1),w=1/0;for(let P of["foot+","foot-"])w=Math.min(w,n[P].localToWorld(S.clone()).y-s.position.y);e.position.y-=w,e.updateMatrixWorld(!0)}return L(),{root:s,group:e,bones:n,sword:A,pose:L,pieces:f}}var{PI:tn,cos:Be,sin:me,abs:rh,max:u2}=Math,We=2*tn,Vf="#e69842",ga="#ffdc89",_a="#ffefd8",Hf="#5de8db",J_="#a4bcff",Gf="#fd6040",ms=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Hr=(i,t)=>new Rt(i).multiplyScalar(t);function Wf(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(d="silk",c="head")=>i.part(d,c);function o(d,c,f,m){let _;for(let p=0;p<=c;p++){let h=p/c,v=[];for(let y=0;y<=d;y++){let M=y/d;if(v.push([f(M,h),m(M,h)]),y&&p){let R=_[y-1],I=_[y],A=v[y],B=v[y-1];i.quad(R[0],I[0],A[0],B[0],[R[1],I[1],A[1],B[1]])}}_=v}}function a([d,c,f],m,_,p=m,h=m,v=7){o(v,4,(y,M)=>[d+m*me(M*tn)*me(y*We),c-p*Be(M*tn),f+h*me(M*tn)*Be(y*We)],(y,M)=>Hr(_,.45+.77*M))}function l(d,c,f,m,_){let p=new H(...c).sub(new H(...d)).normalize(),h=new H(0,0,1).cross(p).normalize(),v=p.clone().cross(h);o(6,1,(y,M)=>{let R=new H(...ms(d,c,M)),I=f+(m-f)*M;return R.addScaledVector(h,I*Be(y*We)).addScaledVector(v,I*me(y*We)).toArray()},(y,M)=>Hr(_,.74+.35*M))}function u(d,c,f,m,_,p=0){let h=Math.atan2(c[1]-d[1],c[0]-d[0]);o(n?2:4,n?5:8,(v,y)=>{let[M,R,I]=ms(d,c,y),A=v*2-1,B=f*A*(.045+me(y*tn)**.76)+p*me(y*tn);return[M-B*me(h),R+B*Be(h),I+.049*me(y*tn)-.043*rh(A)]},(v,y)=>new Rt(m).lerp(new Rt(_),y*y).multiplyScalar(.72+.37*v+.15*(v===.5)))}let g=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(c,f)=>{let m=We*c,_=.491+.02*f;return[g*_*me(m),5.956+.1*Be(m)+.074*f+.021*me(m)**2,(_+.018+.023*Be(m))*Be(m)-.019]},(c,f)=>f===.5?ga:Vf),a([0,6.039,.531],.079,Vf,.103,.033),a([0,6.042,.554],.053,e==="gem"?Hf:"#368aba",.081,.031)),e==="plume")for(let d of[-1,1]){r();for(let c=0;c<3;c++)u([d*.344,5.983,.239],[d*(.809-.095*c),6.287+.171*c,-.029],.071,J_,_a,d*.033);r("silk","chest");for(let c=0;c<2;c++){let f=c?7:9;for(let m=0;m<f;m++){let _=m/(f-1),p=[d*(.308+.28*_),4.28+.37*_,-.303-.363*_-.067*c],h=[d*((c?1.489:1.941)-.826*_+.293*me(tn*_)),(c?3.551:2.96)+2.227*_,-1.66-.228*_-.158*c];u(p,h,c?.163:.217,c?"#447bb4":"#6296d8",c?"#fffce7":"#ceffff",d*.169)}}r("metal","chest"),a([d*.403,4.542,-.379],.144,ga,.187,.104)}if(e==="grove"){let d=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let c of[-1,1]){let f=[c*.263,6.137,-.042],m=[c*.523,6.496,-.128],_=[c*.396,6.875,-.168],p=[c*.889,6.593,-.116];r("suede"),l(f,m,.117,.071,"#734236"),l(m,_,.076,.019,"#984c34"),l(m,p,.058,.016,"#995439"),l(m,[c*.711,6.828,-.167],.041,.011,"#ab6340");for(let[h,v]of[_,p,m].entries()){r();for(let y=-1;y<2;y++){let M=.918+y*1.013+.17*me(2.6*h+s);u(v,[v[0]+c*.261*Be(M),v[1]+.239*me(M),v[2]+y*.099],.093,"#19604c",d,.039*c)}(h===1||h===2)&&(r("metal"),l(v,[v[0],v[1]-.14,v[2]],.009,.008,ga),a([v[0],v[1]-.168,v[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let d=-2;d<=2;d++){let c=rh(d),f=.138-.014*c,m=[d*.129,5.994,.107-.063*c],_=[d*.308,6.971-.173*c,.163-.134*c],p=h=>{let v=ms(m,_,.675);return[v[0]+f*Be(We*h/6),v[1]-d*.021*Be(We*h/6),v[2]+f*me(We*h/6)]};for(let h=0;h<6;h++){let v=c===1?["#2574a0",Hf,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=p(h),M=p(h+1),R=I=>ms(I,m,.968);i.quad(R(y),R(M),M,y,[v[0],v[0],v[h%2+1],v[1]]),i.tri(y,M,_,[v[1],v[(h+1)%3],v[2]])}}}if(e==="moss"){r("suede");let d=t.b?.id%2?"#df4958":"#6851bf",c=(_,p,h)=>[p*me(_),h+.039*me(4*_)*p+.097*p*me(_),.929*p*Be(_)-.054],f=(_,p)=>{let h=tn*p*.5;return c(We*_,.904*me(h),6.058+.531*Be(h)+.088*me(tn*p))},m=n?24:38;o(m,8,f,(_,p)=>Hr(d,.789+.32*Be(p*tn)+.069*Be(9*We*_))),o(m*2,3,(_,p)=>c(We*_,.902-.569*p,6.058+.022*me(p*tn)+.061*p),(_,p)=>Hr(_a,.61+.173*Be(m*We*_)-.22*p)),o(m,2,(_,p)=>c(We*_,.901+.013*me(p*tn),6.056+.052*p),()=>_a);for(let _=0;_<12;_++){let p=_*.382%1,h=.394+.462*((.62*_+.21)%1),v=.066+.021*Be(_*5);o(8,1,(y,M)=>{let[R,I,A]=f(p+M*.19*v*me(y*We),h+M*.888*v*Be(y*We));return[R*1.008,I+.021-.009*M,A*1.008]},()=>_a)}}if(e==="reef"){let d=(c,f,m,_)=>ms(ms(c,f,_),ms(f,m,_),_);for(let c of[-1,1]){let f=(m,_)=>d([c*.361,5.498+.251*m,.024],[c*(.669+.174*m),5.337+.517*m,.057],[c*(.773+.148*m),5.416+.837*m,-.38],_);r(),o(16,5,(m,_)=>f(m,_*(1-.141*rh(me(4*tn*m)))),(m,_)=>new Rt(t.skin).lerp(new Rt(Gf),_).multiplyScalar(.88+.18*Be(8*tn*m))),r("metal");for(let m=0;m<=4;m++)for(let _=0;_<3;_++)l(f(m/4,_/3),f(m/4,(_+1)/3),.017-.004*_,.013-.004*_,ga)}r();for(let c=0;c<5;c++)u([0,6.03,.34-c*.161],[0,6.563+.18*me(c*.879),.137-c*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(c,f)=>{let m=.207-.147*f;return[m*Be(We*c),3.144+.19*f+.161*me(f*tn)+m*me(We*c),-.166-1.164*f]},(c,f)=>Hr(t.skin,.8+.21*me(We*c))),r("silk","hips");for(let c of[-1,1])u([0,3.35,-1.266],[c*.592,3.64,-1.714],.176,t.skin,Gf,-.156*c)}}var{sin:fi,cos:Gr,PI:va}=Math,xa=2*va;function Xf(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#432621",u="#7d4931",g="#b28b56",d="#8c5b36",c="#244649";i.part("leather","chest");let f=(_,p,h,v,y,M,R)=>[_+v*fi(R),p+y,h+M*Gr(R)],m=(_,p,h,v)=>{let y=p(0),M=h(0);for(let R=1;R<=_;R++){let I=p(R/_*xa),A=h(R/_*xa);i.quad(y,M,A,I,typeof v=="function"?v(R):v),y=I,M=A}};if(r){let _=(h,v=0)=>y=>f(0,3.34,-.526-.056*h,.316+.115*h+v,h*.873,.212+.046*h+v,y);i.part("suede","chest");let p=t.plain?7:17;for(let h=0;h<p;h++){let v=(y,M)=>R=>_(y,.005*fi(R*9+va*h)+M)(R);m(26,v(h/p,0),v((h+.76)/p,.006),h%2?"#916137":"#8a5e3e"),m(26,v((h+.76)/p,.006),v((h+1)/p,-.001),"#7b563d")}for(let h=0;h<11;h++){let v=h*xa/11,y=(M,R)=>_(M,.018)(v+R);i.quad(y(.02,-.035),y(.02,.035),y(.992,.026),y(.992,-.026),"#805032")}for(let h of[0,.07,.88,.955])m(24,_(h,.017),_(h+.052,.021),h===.88?l:g);m(24,_(.995,.023),_(1,-.029),d),m(24,_(.984),()=>[0,4.17,-.59],"#553021"),m(24,_(.006),()=>[0,3.34,-.525],u);for(let h=0;h<16;h++){let v=h*2.4,y=-.647+.176*fi(v),M=.322*Gr(v),R=(A,B)=>[M*(.74+A*A*.92)+B*.078*fi(A*va),4.18+(.355+.151*fi(7*h))*A,y-.223*A*A+.074*Math.abs(B)*fi(A*va)],I=["#3e6437","#6a7936","#80914c"][h%3];for(let A=0;A<4;A++)for(let B of[-1,1])i.quad(R(A/4,B),R(A/4,0),R((A+1)/4,0),R((A+1)/4,B),B>0?I:new Rt(I).multiplyScalar(.66));if(!t.plain&&h%3===1){let[A,B,E]=R(1,0);for(let b=0;b<5;b++){let L=b*xa/5,T=(x,S)=>[A+x*.087*fi(L+S),B+x*.087*Gr(L+S),E-x*.041];i.quad(T(0,0),T(.73,-.71),T(1,0),T(.73,.71),h%2?"#d59743":"#e6d4af")}}}}else{let _=(p,h,v,y,M,R)=>{let I=(A,B,E)=>[A*h,y+B*p,M+E*v];for(let A of[-1,1])i.quad(I(A,-1,-1),I(A,-1,1),I(A,1,1),I(A,1,-1),R),i.quad(I(-1,A,-1),I(-1,A,1),I(1,A,1),I(1,A,-1),R),i.quad(I(-1,-1,A),I(-1,1,A),I(1,1,A),I(1,-1,A),R)};_(.452,.45,.225,3.833,-.592,a?c:u),_(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let p of[3.5,3.86,4.18])_(.028,.461,.262,p,-.59,g);for(let p=0;p<(a?3:1);p++){let h=a?.091:.184,v=y=>M=>[y,4.27+h+(p-1)*h*.65+h*Gr(M),-.547-p*h*1.51+h*fi(M)];m(12,v(-.531),v(.531),a?"#ffdba0":c);for(let y of[-1,1])m(12,v(y*.531),M=>v(y*.534)(0),g),m(12,v(y*.296),M=>{let[R,I,A]=v(.36*y)(M);return[R,I+.014*Gr(M),A+.014*fi(M)]},l)}}}var $_=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function qf(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,u=new Map,g=0,d="",c=(h,v="")=>{g=Math.max(0,$_.indexOf(h)),d=v};function f(h,v){let y=v;y.isColor||(l.has(y)||l.set(y,new Rt(y)),y=l.get(y));let M=h[0],R=h[1],I=h[2],A=h[3]??0,B=h[4]??0,E=Math.imul(Math.round(M*1e5),73856093)^Math.imul(Math.round(R*1e5),19349663)^Math.imul(Math.round(I*1e5),83492791),b=u.get(E)??-1;for(let T=b;T>=0;T=a[T]){let x=T*3;if(r[T]===g&&o[T]===d&&t[x]===y.r&&t[x+1]===y.g&&t[x+2]===y.b&&s[T*2]===A&&s[T*2+1]===B&&Math.abs(M-i[x])+Math.abs(R-i[x+1])+Math.abs(I-i[x+2])<1e-5)return T}let L=i.length/3;return u.set(E,L),a.push(b),i.push(M,R,I),t.push(y.r,y.g,y.b),s.push(A,B),r.push(g),o.push(d),L}let m=(h,v,y,M)=>{let[R,I,A]=Array.isArray(M)?M:[M,M,M];n.push(f(h,R),f(v,I),f(y,A))},_=(h,v,y,M,R)=>{Array.isArray(R)?(m(h,v,y,R),m(h,y,M,[R[0],R[2],R[3]])):(m(h,v,y,R),m(h,y,M,R))};function p(){let h=new Ye;h.setAttribute("position",new Qt(i,3)),h.setAttribute("color",new Qt(t,3)),h.setAttribute("uv",new Qt(s,2)),h.setAttribute("finishId",new Qt(r,1)),h.setIndex(n),h.computeVertexNormals();let v=h.attributes.normal.array;for(let y of u.values())for(let M=y;M>=0;M=a[M]){let R=3*M,I=0,A=0,B=0;for(let b=y;b>=0;b=a[b]){let L=3*b;o[M]!==o[b]||Math.abs(i[R]-i[L])+Math.abs(i[R+1]-i[L+1])+Math.abs(i[R+2]-i[L+2])>2e-5||v[R]*v[L]+v[R+1]*v[L+1]+v[R+2]*v[L+2]<.48||(I+=v[L],A+=v[L+1],B+=v[L+2])}let E=1/(Math.hypot(I,A,B)||1);e[R]=I*E,e[R+1]=A*E,e[R+2]=B*E}return v.set(e),h.userData.bones=o,h}return{part:c,tri:m,quad:_,finish:p}}function Yf(i){let t=new Zs({side:vn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-3",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`),ia(e,1.15)},t}var{PI:Pe,cos:jt,sin:Wt,min:Hi,max:fn,abs:Ee}=Math,Re=2*Pe,oh=new Map;function wt(i,t=1){return typeof i=="string"&&(oh.has(i)||oh.set(i,new Rt(i)),i=oh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var pi=(i,t,e)=>i+(t-i)*e,ah=(i,t,e)=>i.map((n,s)=>pi(n,t[s],e)),ya="#211b1b",_e="#b48b54",Ma="#e0bd83",K_="#dbc99f",Ie="#472920",De="#694130",di="#191a27",j_="#34384f",rr="#596078",Q_="#1d5156",On="#915b34",or="#291c20",tx=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function Zf(i,t){let e=(k,G,Q)=>"#"+new Rt(k).lerp(new Rt(G),Q).getHexString(),n=t.marine?"#e2e9e5":t.uniform?e(t.uniform[0],"#23242e",.34):j_,s=t.marine?"#28475e":t.uniform?e(t.uniform[1],"#2a2620",.42):Q_,{hero:r,job:o,female:a,skin:l,seed:u=0,plain:g,kind:d,b:c}=t,f=r||o==="watch",m=o==="trader",_=m&&c.culture==="roma",p=o==="gardener",h=p||o==="artisan"||o==="porter",v=(h||o==="sailor")&&!t.rugged,y=d==="plume"||d==="reef",M=o==="envoy"||o==="scholar",[R,I,A]=r?[n,s,_e]:f?["#414757","#592a29",_e]:p?["#777640","#50432c","#b3a060"]:_?["#33505b","#412735","#c6a96b"]:m?["#264347","#523650","#c3a679"]:tx[(u+t.i+c.id)%6],B=t.guest?.coat?new Rt(t.guest.coat).lerp(new Rt(R),.51):R,E=r?36:g?14:26,b=r?20:g?8:14,L=(k="cloth",G="torso")=>i.part(k,G);function T(k,G,Q=0,nt=!1,pt=null,xt=0){let J=(U,ft,it=0)=>{let[Y,tt,lt,yt,,N=0,C=0,W=0]=U,st=it+C*(.74*jt(Q*ft+1.7*Y)+.32*jt(3*ft-4*Y)+.18*Wt(5*ft+.9*Y)),gt=nt&&Y<2.87&&N*Wt(ft)<0?.88:1;return[N+(tt+st)*Wt(ft)*gt,Y+W*jt(ft)+(pt?pt(ft,Y):0),yt+(lt+st)*jt(ft)]},z;for(let U=0;U<k.length;U++){let ft=k[U],it=k[U-1],Y=Array.from({length:G},(tt,lt)=>{let yt=Re*lt/G,N=jt(Q*yt+1.7*ft[0]);return{p:J(ft,yt),v:1+.067*jt(yt-.45)+Hi(.24,Ee(ft[6]||0)*7)*N}});if(z&&it[4])for(let tt=0;tt<G;tt++){let lt=(tt+1)%G,yt=z[tt],N=z[lt],C=Y[lt],W=Y[tt],st=it[4],gt=xt&&ft[4]?wt(st).clone().lerp(wt(ft[4]),xt):st;i.quad(yt.p,N.p,C.p,W.p,[wt(st,.953*yt.v),wt(st,.953*N.v),wt(gt,C.v),wt(gt,W.v)])}z=Y}return(U,ft,it=0)=>{let Y=1;for(;Y<k.length-1&&k[Y][0]<ft;)Y++;let tt=k[Y-1],lt=k[Y],yt=fn(0,Hi(1,(ft-tt[0])/(lt[0]-tt[0]||1)));return ah(J(tt,U,it),J(lt,U,it),yt)}}function x([k,G,Q],nt,pt,xt,J,z=8,U=4){let ft=(it,Y)=>[k+nt*jt(Y)*Wt(it),G+pt*Wt(Y),Q+xt*jt(Y)*jt(it)];for(let it=0;it<U;it++){let Y=Pe*(it/U-.5),tt=Y+Pe/U,lt=wt(J,.67+.54*it/U);for(let yt=0;yt<z;yt++){let N=Re*yt/z,C=N+Re/z;it&&i.tri(ft(N,Y),ft(C,Y),ft(C,tt),lt),it<U-1&&i.tri(ft(C,tt),ft(N,tt),ft(N,Y),lt)}}}function S(k,G,Q){let nt=k(0,0),pt=k(0,1);for(let xt=1;xt<=G;xt++){let J=k(xt/G,0),z=k(xt/G,1);i.quad(nt,J,z,pt,typeof Q=="function"?Q((xt-.5)/G):Q),nt=J,pt=z}}function w(k,G,Q=8){let nt=(pt,xt)=>k(G*xt*Wt(pt),G*xt*jt(pt));for(let pt=0;pt<Q;pt++){let xt=Re*pt/Q,J=nt(xt,pt%2?.67:1);i.tri(nt(xt-Pe/Q,.298),nt(xt,0),J,Ma),i.tri(J,nt(xt,0),nt(xt+Pe/Q,.298),_e)}}let P=a?.609:.753,F=a?.451:.477,D=a?.173:.22;L("skin","neck");let X=T([[4.74,P*.589,.231,.013,wt(l,.68),0,.012,-.075],[4.93,P*.602,.284,.014,wt(l,.83),0,.011,-.066],[4.987,P*.638,.304,.004,wt(l,.97),0,.005,-.048],[5.042,P*.519,.284,-.003,wt(l,1.02),0,.007,-.033],[5.119,D*1.378,D*1.144,-.028,l,0,.006,-.021],[5.199,D*1.121,D*1.067,-.031,wt(l,.84),0,.007],[5.324,D*1.065,D*1.046,-.027,wt(l,.77),0,.008],[5.397,D*1.043,D,-.018,wt(l,.67)],[5.58,D*.656,D*.81,0]],E,4,!1,(k,G)=>-.036*jt(k*4)*fn(0,1-Ee(G-4.97)*5));if(v)for(let k of[-1,1]){let G=Q=>wt(l,Q*.46+.54);for(let[Q,nt,pt]of[[0,.62,.843],[.62,1,1.09]])S((xt,J)=>X(k*(.054+.898*xt),4.962+.061*pi(Q,nt,J)-.028*xt*xt,.012*Wt(Pe*xt)),9,G(pt)),S((xt,J)=>X(k*(.146+.947*xt+.208*pi(Q,nt,J)),4.991+xt*.341,.01*Wt(Pe*xt)),9,G(pt+.025))}L(f?"suede":"cloth");let $=f?di:wt(B,.63),et=T([[2.805,.33,.239,-.03,$],[3.09,.5,.301,-.01,$],[3.46,F,.31,-.01,B],[3.651,F+.007,.333,-.02,wt(B,.55),0,.018],[3.743,F+.061,.387,-.017,wt(B,.77),0,.021,.027],[3.815,F+.072,.379,-.004,wt(B,1.15),0,.027,-.013],[3.87,F+.047,.345,.006,wt(B,.73),0,.026,-.019],[3.937,F+.069,.366,.007,B,0,.028,-.017],[4.029,F+.054,.336,.001,wt(B,.85),0,.018,-.026],[4.108,P-.112,.344,.012,B,0,.022,-.041],[4.288,P-.059,.366,.024,wt(B,.877),0,.021,-.002],[4.38,P-.014,.382,.028,B,0,.012,.018],[4.562,P,.406,.031,wt(B,1.134),0,.009],[4.711,P+.015,.386,.011,B,0,.017,.018],[4.86,P-.01,.328,.01,wt(B,.88),0,.007],[4.939,P-.109,.274,-.01,B,0,0,v?-.052:0],[4.972,.477,.279,-.018,B,0,0,v?-.114:0],[4.98,.407,.238,-.018,null,0,0,v?-.114:0]],E,6,!1,(k,G)=>Wt(k*2+G*4.43)*.116*fn(0,1-Ee(G-3.872)*2.3),.849);function ht(k,G,Q,nt,pt=.015,xt=E){S((J,z)=>k(Re*J,typeof G=="number"?G+z*Q:G(Re*J)+z*Q,pt),xt,nt)}function vt(k,G,Q){let[nt,pt,xt]=k;x([nt,pt,xt-.063],G*.944,G*.947,.095,Ie,12,5),x(k,G,G,.045,_e,12,5),x([nt,pt,xt+.024],G*.834,G*.83,.037,di,12,5),w((J,z)=>[nt+J,pt+z,xt+.064],G*.815),x([nt,pt,xt+.066],G*.233,G*.239,.022,Q)}if(f||m||M)for(let k of[-1,1]){let G=(Q,nt,pt=.038)=>{let xt=3.667+Q*1.069,J=.091*fn(0,(Q-.729)/.271)+.107*fn(0,1-9*Q);return et(k*(nt*(.443+.384*Q)+.042+.052*Q),xt,pt+.026*Wt(Pe*nt)-J)};L(f?"leather":"silk");for(let Q=0;Q<6;Q++)S((nt,pt)=>G(nt,(Q+pt)/6),17,f?wt(k<0?n:R,.81+Wt(Q*.61)*.32):wt(B,.782+Wt(Q*.61)*.28));for(let Q of[.022,.926])S((nt,pt)=>G(nt,Q+pt*.052,.057),17,f?rr:A);if(!g&&(S((Q,nt)=>G(.052+Q*.857,.087+nt*.029,.059),15,Q=>wt(f?k>0?_e:rr:K_,.74+.26*Wt(Q*Pe))),f&&k===1)){let Q=(nt,pt)=>G(.591+.11*nt,.268+.552*pt,.078);for(let nt=0;nt<2;nt++)S((pt,xt)=>Q(.076*xt+.74*pt+.182*nt,.031+.321*pt),4,wt(rr,.94))}if(f)for(let Q=0;Q<3;Q++){let nt=.151+Q*.161;S((pt,xt)=>G(nt-.066*jt(.5*Pe*pt)+xt*.029,pt,.061),9,wt(di,1.14)),S((pt,xt)=>G(nt-.066*jt(.5*Pe*pt)+.029+xt*.011,pt,.062),9,wt(rr,.759)),g||x(G(nt+.006,.885,.068),.013,.015,.011,A,5,3)}}if(v){let k=T([[4.903,.506,.351,.009,wt(I,.71),0,0,-.123],[4.954,.503,.358,.013,I,0,0,-.117],[4.973,.484,.347,.014,A,0,0,-.107],[4.994,.472,.332,.009,wt(I,1.12),0,0,-.101],[5.006,.453,.326,.003,wt(I,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],E,5,!1,(J,z)=>-.027*jt(J*4)+.013*jt(J*2)-.089*fn(0,-jt(J)));ht(k,4.936,.012,De,.007);let G=(J,z,U=0)=>et(-1.243+2.136*J+.219*z,3.557+1.244*J+.093*(1-z),.049+.017*Wt(Pe*z)+U);L("leather");for(let[J,z,U]of[[0,.076,On],[.076,.41,De],[.41,.924,De],[.924,1,On]])S((ft,it)=>G(ft,pi(J,z,it)),25,U);if(!g)for(let J of[.121,.834])for(let z=0;z<17;z++)S((U,ft)=>G(.091+.884/17*(z+U*.593),J+.031*ft,.012),1,wt(A,.91));let Q=J=>G(1,J),nt=J=>[Q(J),[.535+.166*J,4.946-.05*J,.183],[.491+.158*J,4.976-.034*J,.117],[.476+.152*J,4.989-.028*J,.01],[.449+.154*J,4.964-.026*J,-.131],[.387+.162*J,4.86,-.291],[.308+.142*J,4.52,-.351],[.265+.13*J,4.151,-.51]],pt=nt(0),xt=nt(1);for(let J=1;J<pt.length;J++)for(let[z,U,ft]of[[0,.076,On],[.076,.41,De],[.41,.924,De],[.924,1,On]]){let it=(Y,tt)=>Y===0?Q(tt):ah(pt[Y],xt[Y],tt);i.quad(it(J-1,z),it(J,z),it(J,U),it(J-1,U),ft)}L("metal");for(let J of[.25,.32,.745,.792])S((z,U)=>G(J+.016*U,-.092+1.184*z,.011),4,_e);if(vt(et(-.077,4.556,.019),.089,"#478982"),p){let[J,z,U]=G(.827,.5),ft=(it,Y,tt,lt,yt,N)=>{let C=(W,st)=>[J+Y*jt(it)*W-tt*Wt(it)*st,z+Y*Wt(it)*W+tt*jt(it)*st,U+yt-Y*.38*jt(it)*W+lt*W+.012*(1-Ee(st))];for(let W of[-1,1]){let st=wt(N,W>0?1:.74);i.quad(C(0,0),C(.51,W),C(.85,.6*W),C(.75,0),st),i.tri(C(.75,0),C(.85,.6*W),C(1,0),st)}};L("cloth");for(let it of[.298,1.44,3.76,4.73])ft(it,.213,.056,.024,.043,"#80a054");for(let it=0;it<6;it++)ft(Re*it/6+.25,.135,.053,.046,.058,"#fff1c3");L("metal"),x([J,z,U+.092],.049,.049,.052,"#e5a52e")}L("leather");for(let J of[-1,1]){let z=(U,ft)=>et(-.077+J*(.023+.44*U+.022*ft),4.556+.288*U+.037*U*U,.021);S(z,12,or),g||S((U,ft)=>et(-.077+J*(.025+.44*U+.007*ft),4.556+.288*U+.037*U*U,.028),12,_e),S((U,ft)=>ah(z(1,ft),k(J*(.697+.033*ft),4.953,.009),U),4,or)}}if(f||m||M||t.rugged){L("silk","chest");let k=f&&!r?"#612f36":I,G=T([[4.49,.448,.396,.043,wt(k,.39),0,.016,-.031],[4.567,.543,.554,.032,wt(k,.651),0,.012,-.066],[4.643,.593,.584,.033,wt(k,1.144),0,.018,-.066],[4.696,.616,.541,.032,wt(k,.719),0,.017,-.059],[4.725,.628,.513,.031,wt(k,.53),0,.016,-.057],[4.794,.684,.564,.024,wt(k,.963),0,.014,-.057],[4.856,.731,.557,.024,wt(k,1.14),0,.025,-.052],[4.895,.699,.507,.019,wt(k,.812),0,.015,-.048],[4.934,.664,.459,.012,wt(k,.492),0,.016,-.044],[5.01,.674,.477,.018,wt(k,1.067),0,.013,-.038],[5.078,.578,.451,0,wt(k,1.28),0,.017,-.034],[5.15,.474,.378,0,wt(k,1.061),0,.014,-.023],[5.192,.326,.318,-.009,wt(k,.638),0,.01,-.017],[5.209,.158,.152,-.027,wt(k,.488)]],E,6,!1,(nt,pt)=>{let xt=Math.max(0,1-(pt-4.49)*1.31);return Wt(nt+.156)*.144*xt+.106*Wt(nt)**4*xt+.043*Wt(nt*2-pt*4.068)+.026*jt(nt*3-.387)*xt},.89);if(ht(G,nt=>4.609+.009*Wt(4*nt),.019,r?"#437e7e":wt(k,1.49),.011),m){L("leather","chest");for(let nt of[4.62,4.827]){let pt=(xt,J,z=0)=>G(xt-.5,nt+.079*J+.022*Wt(4*xt),.023+z);S(pt,14,wt(De,.86));for(let xt of[.045,.843])S((J,z)=>pt(J,xt+.102*z,.006),14,On);L("metal","chest");for(let xt of[-1,1])x(pt(.5+xt*.399,.46,.024),.03,.036,.026,_e);if(!g){for(let xt of[1,-1])S((J,z)=>pt(.5+xt*(.074+.024*z),-.16+J*1.31,.022),5,_e);for(let xt of[-.191,1.08])S((J,z)=>pt(.409+.182*J,xt+z*.116,.022),4,_e)}L("leather","chest")}}else L("metal","chest"),vt(G(-.44,4.669,.031),r?.168:.139,"#6ab5af")}if((r||m)&&!y&&!t.marine){L("cloth","cape");let k=(J,z,U=0)=>[(J-.5)*((r?1.286:1.227)+.186*z)-.044*z,4.956-.126*(2*J-1)**2-z*((r?2.093:.992)-.31*Ee(J-.5)+.103*Wt(J*9))+.396*fn(0,1-Ee(J-.5)*9)*z**7,-.325-(r?.923:.456)*z-(m?.05*Ee(J-.5):0)-.023*z*Wt(J*33+1.74*z)-.063*Wt(z*Pe)-(.024+.085*z)*jt(J*Pe*6+z)-U],G="#ffdc91",Q="#fff1ba",nt="#c38b44",pt=t.uniform?e(t.uniform[0],"#ffffff",.05):"#126d71",xt=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let J=0;J<22;J++)for(let z=1;z<xt.length;z++){let U=(Y,tt)=>k((J+Y)/22,xt[z-1+tt]),ft=r?z===9?G:z>9||J===0||J===21?di:z===8?s:wt(pt,.594+.665*(z/10)+.243*jt(.822*J+xt[z])):J===0||J===21?B:z===9?A:z>9?di:wt(I,.54+.43*(z/10)+.12*jt(.822*J)),it=(Y,tt)=>wt(ft,.953-.127*(z===1)+.185*jt(.863*(Y+J)+.6*xt[z-1+tt]));i.quad(U(0,0),U(0,1),U(1,1),U(1,0),[it(0,0),it(0,1),it(1,1),it(1,0)])}if(r){L("silk","cape");let J=(z,U,ft=.018)=>k(.5+z*.722,.439-U*.521,ft);for(let[z,U,ft]of[[.356,.029,G],[.316,.013,nt]])S((it,Y)=>J(Wt(Re*it)*(z+Y*U),jt(Re*it)*(z+Y*U)),56,ft);for(let z=0;z<8;z++){let U=z*Pe/4,ft=z%2?.313:.508,it=(Y,tt)=>J(ft*Y*Wt(U)+jt(U)*tt*.094,ft*Y*jt(U)-Wt(U)*tt*.094,.028);for(let Y of[-1,1])S((tt,lt)=>it(tt,Y*lt*(1-tt)),11,Y===1?Q:nt)}for(let z=0;z<10;z++){let U=z*Re/10,ft=U+Re/10,it=Y=>J(.082*Wt(Y),.082*jt(Y),.047);i.tri(J(0,0,.064),it(U),it(ft),z<4?"#7dc2ac":"#214051")}for(let z of[-1,1]){let U=(ft,it,Y=.016)=>k(.5+z*(.451-ft),it,Y);S((ft,it)=>U(it*.011,.091+.84*ft),19,nt);for(let[ft,it]of[[.083,.797],[.189,.854]]){let Y=(tt,lt)=>U(ft+tt,it+lt,.024);i.tri(Y(0,-.094),Y(-.051,0),Y(0,.063),G),i.tri(Y(0,-.094),Y(.051,0),Y(0,.063),nt)}}}}L("leather");let q=T([[3.077,.638,.452,-.017,or,0,0,-.026],[3.15,.653,.457,-.011,wt(De,.81),0,.007,-.018],[3.237,.638,.461,-.009,De,0,.012,.037],[3.342,.607,.418,-.01,Ie,0,.007,.017],[3.471,F+.078,.398,-.004,or,0,.008,.006],[3.564,F+.086,.391,-.009,De],[3.663,F+.074,.394,-.018,Ie,0,.011,.007],[3.703,F+.062,.381,-.012,Ie],[3.761,F-.024,.33,-.021]],E,5,!1,null,.744);ht(q,k=>3.224-.05*Wt(k),.014,wt(On,.923),.017),ht(q,k=>3.337+.085*Wt(k),.176,De,.028);for(let k of[3.352,3.479])ht(q,G=>k+.085*Wt(G),.012,On,.038);L("metal");let ct=(k,G)=>q(k,3.431+G+.081*k,.061);for(let k of[-1,1]){L("leather");for(let G of[.354,1.322])S((Q,nt)=>q(k*(G+nt*.093),3.266+.297*Q+.063*k,.049),6,G>1?De:Ie);L("metal"),S((G,Q)=>ct(k*(.237+.056*Q),-.134+G*.268),6,_e),S((G,Q)=>ct((G-.5)*.585,k*(.096+.035*Q)),7,wt(_e,k===1?1.19:.87));for(let G=0;G<3;G++)x(ct(k*(.453+.211*G),0),.024,.026,.02,G===1?or:_e,6,4)}if(S((k,G)=>ct(-.24+.282*k,G*.037),4,Ma),r||m||h){L("leather");let k=m?1:-1,G=(Q,nt,pt=0)=>{let xt=2.944+nt*.575+.044*Q**4*(1-nt),J=k*(.789+.297*Q+.039*(1-nt)),z=pt+.126+.038*Wt(nt*Pe)-.044*Q**4-.039*(.5-nt)**2;return[(.663+z)*Wt(J),xt+.041*Q,(.473+z)*jt(J)+.037]};for(let Q of[-1,1])S((nt,pt)=>G(Q,nt,-pt*.169),7,Q<0?Ie:De),S((nt,pt)=>G(2*nt-1,(1+Q)*.5,-pt*.169),7,De);for(let Q=-4;Q<4;Q++){let nt=(xt,J)=>G((Q+J)/4,xt),pt=(xt,J,z=0)=>{let U=(Q+J)/4;return G(U,.517+.124*U*U+.489*xt*(1-.251*U*U),.037-.031*xt+z)};S(nt,7,wt(De,1-.047*Ee(Q+.5))),S(pt,5,wt(On,1-.071*Ee(Q+.5))),S((xt,J)=>pt(.069*xt,J,.006),2,Ie)}S((Q,nt)=>G(1.007,.118+.69*nt,.011-Q*.14),6,wt(Ie,.91));for(let Q of[-.78,.78])S((nt,pt)=>G(Q+pt*.034,.055+nt*.564,.012),7,Ie);if(!g)for(let Q=0;Q<16;Q++)S((nt,pt)=>{let xt=(Q+nt*.616)/8-1;return G(xt,.593+.107*xt*xt+.014*pt,.043)},1,wt(A,.893));S((Q,nt)=>G((nt-.5)*.473,.263+Q*.577,.043),6,Ie),S((Q,nt)=>G((nt-.5)*.421,.257+Q*.133,.053),3,On),L("metal"),x(G(0,.43,.056),.044,.049,.033,_e)}for(let k of[-1,1]){let G=k>0?"+":"-",Q="leg"+G,nt="arm"+G,pt="hand"+G;L("suede",Q);let xt=v||t.rugged,J=v?"#613a2d":t.draped?"#544352":"#292637",z=xt?.246:.206,U=xt?.277:.226,ft=T([[.908,.153,.144,.004,ya,.36*k],[1.117,.162,.181,.009,J,.36*k,.014],[1.301,.171,.185,.03,wt(J,.61),.351*k,.006],[1.363,.198,.242,.051,J,.354*k,.021,.021],[1.435,.198,.227,.055,wt(J,.76),.351*k,.016,-.021],[1.492,z*.944,U,.056,J,.35*k,.022,.013],[1.54,z*.937,U*.818,.087,wt(J,.81),.353*k,.016,.029],[1.637,z,U,.07,wt(J,1.2),.35*k,.018,.022],[1.812,z,U,.055,wt(J,.87),.35*k,.017,-.042],[1.868,z-.009,U,.045,wt(J,.842),.346*k,.016,-.044],[1.935,z+.023,U+.019,.041,J,.347*k,.021,-.054],[1.979,z+.011,U+.025,.041,wt(J,.89),.352*k,.013,-.063],[2.096,z+.027,U+.051,.027,wt(J,1.17),.354*k,.013],[2.356,z+.046,U+.068,-.009,J,.35*k,.017],[2.71,xt?.316:.282,xt?.339:.295,-.012,wt(J,.78),.334*k,.021],[2.917,.264,.307,-.012,wt(J,.62),.299*k,.013],[3.055,.23,.283,-.011,J,.293*k,.007],[3.184,.234,.296,-.009,J,.265*k],[3.259,.13,.179,0,null,.225*k]],b,5,xt,(at,rt)=>(f?.049:.114)*Wt(at*k+rt*5)*fn(0,1-Ee(rt-1.884)*2.46),.855);L(r?"suede":"cloth",Q);let it=f?-.693:v?-.884:-.727,Y=m?1.577:f?2.278:v?2.529:M?2.108:2.47,tt=(at,rt,Mt=0)=>{let Lt=pi(it+.037*rt**2,4.211-.081*rt,at),Dt=(r?.466:m?.203:.109)*at+.055*Wt(7*at+.795*k),Ot=(f||m?.062:.048)*k*jt(at*Pe*1.68),V=pi(3.291,Y-Dt+Ot+.069*Wt(11*at+.143*k)-.081*Ee(Wt(8*at-.913)),rt),ot=ft(k*Lt,V,Mt+.076+(v?.082:m?.123:.147)*rt*rt+.022*Wt(at*32));ot[0]+=k*(.021*rt*rt+.026*Wt(at*19)*rt),ot[2]+=.031*rt*Wt(at*28+.3*rt);let Z=Hi(1,fn(0,(V-3.077)/.194)),mt=k*(.033+(.619-.107*Z)*Wt(at*Pe)),At=(.443-.098*Z)*jt(at*Pe),Ct=fn(0,Hi(1,(V-2.664)*2.4)),qt=Hi(1,Ee(.5-at)*2)**3,ae=Ct+(1-Ct)*qt*fn(0,Hi(1,(V-2.476)*3.01));return[pi(ot[0],mt,ae),V,pi(ot[2],At+Math.sign(At)*Mt,ae)]},lt=r?22:g?9:16,yt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let at=0;at<lt;at++)for(let rt=1;rt<yt.length;rt++){let Mt=(Ot,V)=>tt((at+Ot)/lt,yt[rt-1+V]),Lt=rt===7?f||m?A:wt(B,.71):rt===8?I:at<lt*.26&&f?s:at<lt*.18&&m?I:B,Dt=(Ot,V)=>{let ot=yt[rt-1+V],Z=(at+Ot)/lt*31+1.4*ot;return wt(Lt,.591+.413*Wt(1.73*ot)+.162*jt(Z)+.123*Wt(2.13*Z))};i.quad(Mt(0,0),Mt(0,1),Mt(1,1),Mt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(f||m){for(let at of[.018,.043,.969])S((rt,Mt)=>tt(at+.01*Mt,rt,.022),14,A);if(!g)for(let at of[.065,.895]){let rt=(Mt,Lt,Dt=.024)=>tt(at+Mt,.748+Lt,Dt);i.tri(rt(0,-.112),rt(.037,0),rt(0,.078),Ma),i.tri(rt(0,-.112),rt(-.037,0),rt(0,.078),A)}for(let at=1;at<lt;at++){let rt=at/lt;i.tri(tt(rt-.026,.856,.022),tt(rt,.808,.023),tt(rt+.026,.856,.022),A)}}let N=f?"#3e2827":v?"#66432e":"#473134",C=v?"#835737":"#704335";L("leather",Q);let W=k*.36,st=T([[.007,0,0,.129,ya,W],[.005,.162,.318,.134,ya,W+k*.011],[.051,.177,.343,.143,ya,W+k*.012],[.088,.179,.349,.15,wt(N,1.35),W+k*.011],[.117,.175,.345,.146,N,W+k*.011],[.173,.17,.332,.138,N,W+k*.017],[.225,.161,.28,.097,N,W+k*.013],[.252,.16,.241,.062,wt(N,.81),W+k*.006],[.339,.151,.181,.002,N,W,.007,.015],[.411,.176,.194,.006,wt(N,.68),W,.016,.018],[.487,.154,.166,-.013,N,W,.008,.008],[.622,.16,.162,-.026,N,W],[.907,.199,.207,-.021,N,W],[1.08,.212,.219,-.009,wt(N,.82),W],[1.182,.218,.228,.007,N,W],[1.239,.148,.157,.019,null,W]],b,5),gt=v?On:De,_t=T([[.862,.194,.196,-.018,Ie,W],[.893,.234,.231,-.015,wt(gt,.72),W,.009,-.044],[1.003,.266,.257,-.011,gt,W,.013,-.029],[1.114,.239,.251,.012,wt(gt,.86),W,.006,.039],[1.233,.269,.282,.023,gt,W,.018,.036],[1.326,.251,.27,.036,Ie,W,.003,.062],[1.343,.146,.139,.019,null,W]],b,5,!1,(at,rt)=>.102*Wt(at*k-.48)*(.721+.167*jt(rt*6.51)));if(ht(_t,1.274,.018,v?De:_e,.017,b),!v){S((at,rt)=>st(-.288+rt*.576,.298+.565*at,.012),8,Ie),S((at,rt)=>st((at-.5)*2.953,.168+.072*jt((at-.5)*3.1)+.014*rt,.012),14,wt(On,.972));for(let at=0;at<4;at++)for(let rt of[-1,1])S((Mt,Lt)=>st(rt*(Mt-.5)*1.19,.448+.112*at+.093*Mt+.029*Lt,.036),7,C),x(st(rt*.584,.477+.109*at,.033),.015,.021,.018,_e,5,3)}if(ht(_t,at=>1.068+.054*Wt(at),.067,Ie,.022,b),v)for(let at=0;at<4;at++)ht(st,rt=>.498+at*.091+.059*Wt(rt+Pe*at),.051,C,.019+.009*(at%2),b);if(ht(st,at=>.272+.041*jt(at-k*.741),.046,Ie,.019,b),x(st(k*1.027,.339,.033),.032,.033,.039,_e),L("metal",Q),x(_t(k*1.19,1.173,.031),.021,.051,.047,_e),f){let at=(rt,Mt,Lt=0)=>{let Dt=ft(1.213*rt,1.324+.524*Mt-.128*(1-Ee(rt))*(1-Mt)-.073*Ee(rt)*Mt,Lt+.038+.046*(1-Ee(rt))-.017*Mt);return Dt[2]=.057+(.32+.031*Wt(Mt*Pe)+Lt)*(1-.619*Ee(rt)),Dt};for(let rt=-4;rt<4;rt++){S((Mt,Lt)=>at((rt+Lt)/4,Mt),9,Ee(rt+.5)>3?rr:n);for(let Mt of[.042,.905])S((Lt,Dt)=>at((rt+Dt)/4,Mt+.052*Lt,.013),2,_e)}for(let rt of[-1,1])i.tri(at(rt*.263,.631,.022),at(0,.881,.022),at(0,.431,.022),rt<0?A:Ma),x(at(rt*.777,.511,.02),.018,.021,.016,_e,6,4)}let It=v?l:m?B:f?wt(n,.76):I,bt=h&&v?null:It;L(v?"skin":"cloth",nt);let Et=T([[3.612,.143,.153,.012,It,k*1.003],[3.756,.174,.173,-.024,It,k*.973],[3.842,.166,.189,-.068,It,k*.955],[3.946,.169,.159,-.041,It,k*.947,.009],[4.059,v?.209:.184,v?.223:.21,-.019,It,k*.917,.009],[4.247,v?.229:.22,v?.254:.242,-.015,It,k*.889,.009],[4.389,.207,.218,-.033,It,k*.849,.008],[4.542,.249,.262,-.029,bt,k*.821],[4.702,.277,.292,-.013,bt,k*.787],[4.816,.244,.257,-.01,bt,k*.753],[4.896,.156,.171,-.03,bt,k*.707],[4.91,.04,.034,-.02,null,k*.674]],b,5);if(h||!v){L("cloth",nt);let at=v?4.344:3.892,rt=m?I:B,Mt=[[0,.008,I],[.031,.054,A],[.074,.067,rt],[.153,.079,rt],[.173,.026,wt(rt,.61)],[.224,.054,rt],[.316,.036,rt],[.407,.047,rt],[.485,.051,rt],[.536,.045,rt],[.571,.028,rt]];for(let Lt=1;Lt<Mt.length;Lt++)S((Dt,Ot)=>{let[V,ot]=Mt[Lt-1+Ot],Z=fn(0,-Wt(Dt*Re)*k),mt=ot*(.95-.61*Z)+.01*Wt(18*Dt);return Et(Dt*Re,Hi(4.902,at+V*(v?1.018:1)+.036*jt(Re*Dt)+.042*Wt(Dt*Re*k+7*V)),mt)},b,Mt[Lt-1][2]);if(v){let Lt=Dt=>Et(Dt*Re,Hi(4.902,at+.581278+.036*jt(Re*Dt)+.042*Wt(Dt*Re*k+3.997)),.028*(.95-.61*fn(0,-Wt(Re*Dt)*k))+.01*Wt(18*Dt));S((Dt,Ot)=>Ot?[k*.641,4.954,-.019]:Lt(Dt),b,B)}}if(f||m){let at=m?.342:k===1?.354:.319,rt=m?4.247:k===1?4.351:4.503,Mt=m?5.019:k===1?5.054:5.012;L(m?"silk":"suede",m?nt:"pauldron"+G);let Lt=m?I:di,Dt=T([[rt-.03,.224,.257,-.022,di,k*.856,.008,.047],[rt,at+.051,at+.054,-.023,Lt,k*.857,.009,.042],[rt+.066,at+.038,at+.045,-.02,A,k*.858,.009,.041],[rt+.104,at+.029,at+.037,-.02,Lt,k*.833,.009,.032],[Mt-.249,at+.056,at+.051,-.017,wt(Lt,1.19),k*.782,.006,.036],[Mt-.129,at,at+.018,-.022,m?I:n,k*.726,.014,.026],[Mt-.056,at*.887,at*.731,-.014,Lt,k*.653,.016,.013],[Mt,.238,.226,-.01,Lt,k*.588],[Mt-.032,.008,.006,-.013,null,k*.558]],b,6,!1,(Ot,V)=>((m?.143:.102)*jt(Ot+k*1.02)+.04*jt(Ot*2-k*.35))*fn(0,1-(V-rt)*1.811));if(m){ht(Dt,rt+.152,.03,A,.02,b);for(let Ot=0;Ot<b;Ot++){let V=Re*Ot/b,ot=(Z,mt)=>Dt(V+Re*Z/b,rt+mt,.03);i.tri(ot(-.357,.167),ot(0,.229),ot(.357,.167),A)}}else{L("suede","pauldron"+G);let Ot=(V,ot,Z=0)=>{let mt=2*V-1;return Dt(k*(1.143+1.596*mt),pi(rt+.159+.112*Ee(mt),Mt-.074-.086*mt*mt,ot),.048+Z+.048*(1-Ee(mt)))};for(let V of[0,1])S((ot,Z)=>Ot(ot,V,-.113*Z),18,V?di:Ie),S((ot,Z)=>Ot(V,ot,-.061*Z),4,di);for(let V=0;V<5;V++)S((ot,Z)=>Ot(ot,(V+Z)/5),18,wt(n,.743+V*.109));if(S((V,ot)=>Ot(V,.822+.146*ot,.006),18,wt(rr,1.25)),L("metal","pauldron"+G),S((V,ot)=>Ot(V,.09*ot,.013),18,wt(A,.752)),g||S((V,ot)=>Ot(V,.753+.026*ot,.012),18,wt(_e,.795)),r&&k===1)for(let V=0;V<3;V++){let ot=.246+.064*V,Z=(mt,At)=>Ot(ot+.029*mt,.37+At*.137,.014);i.tri(Z(-1,0),Z(0,1),Z(0,-1),A),i.tri(Z(1,0),Z(0,1),Z(0,-1),_e)}for(let V=0;V<3;V++)x(Dt((.181+.766*V)*k,rt+.109,.011),.028,.031,.026,_e,6,3)}}let Nt=f?Ie:l;L("leather",nt);let St=T([[2.996,.117,.148,.126,or,k*1.035],[3.052,.136,.159,.107,De,k*1.036],[3.191,.156,.163,.089,N,k*1.033,.012,.011],[3.257,.159,.164,.061,De,k*1.031,.01,-.013],[3.432,.19,.198,.033,N,k*1.012,.006,.023],[3.569,.21,.209,.013,De,k*.995,.012,.052],[3.662,.209,.213,-.007,Ie,k*.992,.003,.041],[3.713,.148,.136,-.01,null,k*.99]],b,5);if(r||m){L("suede",nt);let at=(rt,Mt,Lt=0)=>St(rt+k*.56,3.157+.437*Mt+.064*Ee(rt),.028+.036*(1-Ee(rt))+Lt);for(let rt=-3;rt<3;rt++)S((Mt,Lt)=>at((rt+Lt)*.269,Mt),5,wt(r?n:I,1-.15*Ee(rt+.5)));for(let rt of[.051,.873])S((Mt,Lt)=>at((Mt-.5)*1.611,rt+.032*Lt,.019),6,A);for(let rt of[-1,1])i.tri(at(rt*.376,.463,.019),at(0,.678,.02),at(0,.183,.014),rt===1?A:_e);L("leather",nt)}for(let at of[3.098,3.503])ht(St,rt=>at+.062*jt(rt),.074,v?De:Ie,.023,b);for(let at=0;at<3;at++)x(St(1.247*k,3.178+at*.171,.014),.024,.028,.028,_e,6,3);let Pt=f;L(Pt?"leather":"skin",pt),T([[2.704,.071,.127,.16,Nt,k*1.035],[2.779,.096,.17,.158,Nt,k*1.055],[2.904,.099,.167,.147,Nt,k*1.055],[2.999,.1,.133,.13,Nt,k*1.041],[3.073,.099,.123,.121,null,k*1.035]],r?10:7),r&&x([k*1.138,2.869,.134],.022,.066,.073,_e,8,3),L(!Pt||r?"skin":"leather","fingers"+G);for(let at=0;at<4;at++){let rt=.274-.079*at,Mt=2.473+.029*Ee(at-1)+.023*(at===3),Lt=r?l:Pt?Ie:l;T([[Mt,.007,.008,rt+.014,Lt,k*.928],[Mt+.031,.029,.03,rt+.014,Lt,k*.946],[Mt+.101,.032,.034,rt+.014,wt(Lt,.87),k*1.009],[2.717,.04,.04,rt,Pt?Ie:Lt,k*1.048],[2.775,.029,.031,rt-.005,null,k*1.049]],r?7:5)}L(Pt?"leather":"skin",pt),T([[2.636,.01,.012,.309,Nt,k*.922],[2.729,.045,.043,.322,Nt,k*.935],[2.824,.057,.051,.302,Nt,k*.973],[2.936,.051,.065,.231,null,k*1.033]],r?8:6)}}var{sin:ar,cos:ba,PI:Sa,pow:ex,abs:Wr,exp:Jf,sqrt:M2,min:nx,max:$f}=Math,Bn=(i,t,e)=>new Rt(i).lerp(new Rt(t),e);function ch(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:o}=i,a=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),u=a&&(t||o||n!=="gardener"&&s%4===2),g=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),d=t||s%2===1?1:-1,c=e?157:t?155:152+(s%4-2)*3;return{square:a,width:l,beard:u,hood:g,side:d,eye:c}}function ix(i,t){let{skin:e,hair:n,iris:s,female:r,youth:o,elder:a,hero:l,seed:u}=i,{beard:g,hood:d,eye:c}=t,f=document.createElement("canvas"),m=l?768:i.plain?192:448;f.width=m,f.height=m*2;let _=f.getContext("2d"),p=(w,P,F)=>"#"+Bn(w,P,F).getHexString(),h=(w,P)=>"#"+new Rt(w).multiplyScalar(P).getHexString(),v=p(e,"#fff0c9",.26),y=p(e,"#ffe8bd",.17),M=p(e,"#a73d31",.54),R=h(p(e,"#662e39",.51),.59),I=p(e,"#b14b3e",.37),A=h(p(R,"#281824",.57),.59),B=p("#190f19",n,.043),E=h(p("#26161a",n,a?.45:.36),.59),b=(w,P,F=1)=>{_.globalAlpha=F,_.fillStyle=w,_.fill(new Path2D(P)),_.globalAlpha=1},L=(w,P,F,D,X,$=1)=>{_.fillStyle=w,_.globalAlpha=$,_.beginPath(),_.ellipse(P,F,D,X,0,0,2*Sa),_.fill(),_.globalAlpha=1};function T(w,P,F,D,X,$=1,et=0){_.save(),_.translate(P,F),_.rotate(et),_.scale(D,X);let ht=_.createRadialGradient(0,0,0,0,0,1);ht.addColorStop(0,w),ht.addColorStop(1,w+"00"),_.fillStyle=ht,_.globalAlpha=$,_.fillRect(-1,-1,2,2),_.restore()}function x(w,P,...F){let D=_.createLinearGradient(0,w,0,P);return F.forEach((X,$)=>D.addColorStop($/(F.length-1),X)),D}for(let w of[0,1]){_.setTransform(m/1e3,0,0,m/1e3,m*.5,w*m),_.fillStyle=x(93,995,R,e,e,I,e,h(e,.66)),_.fillRect(-500,0,1e3,1e3),T(y,-10,380,306,218,.61),T(R,0,269,399,138,d?.76:.25);for(let F of[-1,1]){let X=function(){return x(-24,30,p(E,n,.21),E,B)};if(_.save(),_.scale(F,1),b(R,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),b(v,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),b(M,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),T(M,226,645,163,106,.32,-.28),T(y,242,605,83,49,.461,-.25),T(R,180,521,147,95,.72,-.19),T(A,119,505,91,72,.57,-.37),b(R,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),b(y,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),b(R,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),b(M,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),T(A,124,800,16,9,.31),_.save(),_.translate(c,520+(a?7:0)),_.scale(r?1.02:1,o?1.24:r?1.16:a?.81:1),_.rotate(r?-.112:l?-.084:.037*ar(u*12)),b(A,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),w)b(B,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),b(p(I,y,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let $="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";_.save(),_.clip(new Path2D($)),_.fillStyle=x(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),_.fillRect(-102,-50,204,100),_.translate(-4,l?-2:3),L("#201724",0,0,35,39),L(x(-32,33,"#120f1e","#15121a",s,p(s,"#f2ca78",.56)),0,0,29,33),L("#120e17",0,-2,16,20);for(let et=0;et<8;et++)L("#ffe8ad",21*ba(.5+et*.31),26*ar(.5+et*.31),1.1,2.1,.31);L("#fff5d7",-11*F,-7,5.7,5.7),L("#ffe8b3",13*F,9,2,2,.73),_.restore(),b(B,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),b(A,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}b(R,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),b(v,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(a||!r&&u%3===0)&&b(R,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),_.restore();let D=r?.045:l?-.112:i.job==="gardener"?.076:.052;_.translate(149,l?r?439:453:r?437:438+(F===1?9:-3)),_.rotate(D+(l?.032*F:.073*F)),_.scale(r?.907:.98,r?.64:l?1:.96),b(X(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),b(E,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),_.restore()}T(y,-7,598,29,101,.67),b(I,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),b(R,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),b(A,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),T("#ffe4b1",-15,659,38,12,.67),b(R,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),_.save(),_.translate(0,793),_.scale(r?.8:g?1:.92,1),_.rotate(l?-.039:r?-.016:.018);let P=p(M,"#762838",r?.55:.32);if(b(P,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),b(p(P,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(b("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),T(A,132,-12,21,9,.37,-.35),T(A,-128,-5,18,9,.37,.62)):b("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),T("#ffce9e",-8,21,59,7,.59),_.restore(),T(A,0,850,98,21,.57),T(y,-9,908,126,66,.57),g||!r&&!o){b(E,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",g?.83:l?.23:.097);for(let D=0;D<475;D++){let X=333*ar(491.14*D),$=696+292*Wr(ba(38.63*D+u));$>878-.42*Wr(X)&&Wr(X)<288&&L(A,X,$,1.2,3.7,.26)}}if(r){for(let F=0;F<19;F++){let D=(141+92*ba(F*114))*(F%2?1:-1),X=638+ar(F*24.4)*23;L(R,D,X,3.1,2.8,.33)}l&&L(A,-173,730,6.2,6.1,.73)}l&&(b(R,"M-203 367 L-164 486 L-173 487Z",.84),b(y,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let S=new qs(f);return S.colorSpace=ke,S.anisotropy=4,S}function Kf(i,t){let e=ch(t),{width:n,square:s,eye:r}=e,o=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],a={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([d,c,f,m,_],p)=>{let h=Sa*(2*p-1),v=Math.sign(h)*Sa*ex(Wr(h)/Sa,1.38),y=nx(1,$f(0,(d-620)/350));!e.beard&&d>570&&d<1e3&&a[d]&&([c,f,m]=a[d]);let M=c*(1+y*(s?e.beard?.021:.029:t.hero?-.222:-.265))*ar(v)*n,R=Wr(M),I=6.225-915e-6*d+(s?0:.062*y**1.19),A=ba(v),E=(f+m)*.5+(f-m)*A*.5;if(A>0){let b=(T,x,S,w)=>Jf(-(((R-T)/S)**2+((d-x)/w)**2)),L=1-Jf(-((A/.47)**2));E+=L*(s?42:26)*ar(v)**2,E+=_*(s?t.job==="gardener"?.76:1:.684)*$f(0,1-(R/(d<648?58:t.job==="gardener"?91:72))**1.42),E+=(s?34:23)*b(61,685,20,24)-14*b(45,697,16,10),E+=(s?23:11)*b(r,450,104,34)-29*b(r,515,101,53),E+=19*b(r,522,69,26)+14*b(226,586,112,81)-8*b(219,733,69,130),E+=(s?13:9)*b(26,771,92,37)+11*b(28,811,86,18),E-=6*b(36,795,93,9),E+=12*b(0,914,101,53)-8*b(0,851,81,24)}return[M*915e-6,I,E*915e-6,.5+(A>0?M:M<0?-449:449)*.001,1-d*.001]},u=t.hero?80:t.plain?28:52;i.part("face","head");let g;for(let d of o){let c=Array.from({length:u+1},(f,m)=>l(d,m/u));if(g)for(let f=0;f<u;f++)i.quad(g[f],c[f],c[f+1],g[f+1],"#ffffff");g=c}return ix(t,e)}var{PI:Xe,sin:Gt,cos:se,abs:zn,sqrt:sx,max:mi,min:lh}=Math,xe=2*Xe,cr="#c08a4a",jf="#f3d594";function dn(i,t){return new Rt(i).multiplyScalar(t)}function hh(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function Qf(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,job:l,east:u}=t,{width:g,side:d,beard:c,hood:f}=ch(t),m=f&&r,_=m?"#c3b7a7":o?"#958c83":e?t.uniform?Bn(s,"#46201b",.14):r?"#54242c":"#753824":Bn(s,"#46201b",.26),p=Bn(_,"#140f1c",m?.34:.45),h=Bn(_,m?"#fff5ea":e?t.uniform?Bn(s,"#ffd9a8",.55):r?"#b36140":"#e89250":"#bb794f",m?.82:e?.389:.224),v=T=>i.part(T,"head");function y(T,x,S,w){let P;for(let F=0;F<=x;F++){let D=F/x,X=[];for(let $=0;$<=T;$++){let et=$/T;if(X.push([S(et,D),w(et,D)]),P&&$){let ht=[P[$-1],P[$],X[$],X[$-1]];i.quad(...ht.map(vt=>vt[0]),ht.map(vt=>vt[1]))}}P=X}}let M=(T,x,S,w,P,F,D,X=12,$=7)=>y(X,$,(et,ht)=>[T+w*Gt(Xe*ht)*Gt(xe*et),x-P*se(Xe*ht),S+F*Gt(Xe*ht)*se(xe*et)],(et,ht)=>dn(D,.55+.65*ht));function R(T,x,S,w=10,P=5){let F,D;for(let X=0;X<=w;X++){let $=X/w,et=new H(...T($)),ht=typeof x=="function"?x($):x,vt=new H(...T($+1e-4)).sub(new H(...T($-1e-4))).normalize();D||(D=zn(vt.y)<.93?new H(0,1,0):new H(1,0,0));let q=vt.clone().cross(D).normalize();D=q.clone().cross(vt).normalize();let ct=Array.from({length:P},(k,G)=>et.clone().addScaledVector(q,ht*se(G*xe/P)).addScaledVector(D,ht*Gt(G*xe/P)).toArray());if(F)for(let k=0;k<P;k++){let G=(k+1)%P;i.quad(F[k],ct[k],ct[G],F[G],S)}F=ct}}let I=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],A=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],B=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function E(T,x,S,w,P,F,D=p,X=.54,$=0,et=0){let ht=nt=>hh(T,x,S,w,nt),vt=t.plain||P<.036?B:et&&e?I:A,q=vt.length,ct=t.plain?4:et?e?11:8:P<.04?5:e?8:6,k=[],G=new H(...F).normalize(),Q=null;for(let nt=0;nt<=ct;nt++){let pt=nt/ct,xt=new H(...ht(pt+1e-4)).sub(new H(...ht(pt-1e-4))).normalize(),J=G.clone().cross(xt).normalize();Q&&(Q.dot(J)<0&&J.negate(),J.lerp(Q,.58).addScaledVector(xt,-.58*Q.dot(xt)).normalize()),Q=J;let z=J.clone().applyAxisAngle(xt,$*(pt-.31)),U=xt.clone().cross(z).normalize(),ft=P*(.36+.867*Gt(Xe*(.174+.826*pt)))*(1-pt**2.04)*lh(1,.17+5*pt);k.push([new H(...ht(pt)),z,U,ft])}y(q,ct,(nt,pt)=>{let[xt,J,z,U]=k[Math.round(pt*ct)],[ft,it]=vt[Math.round(nt*q)%q];return xt.clone().addScaledVector(J,U*ft).addScaledVector(z,U*X*it).toArray()},(nt,pt)=>{let[xt,J,z]=vt[Math.round(nt*q)%q],U=mi(0,J),ft=mi(0,1-zn((pt-.36-.12*xt+.046*Gt(T[1]*57))*4.1)),it=zn(xt+.28)<.2?.21:.035,Y=U*(it+ft*ft*.28)*(et?1:.49);return dn(Bn(D,h,Y),z*(.58+.644*Gt(Xe*(.086+.91*pt))))})}for(let T of[-1,1]){v("skin");let x=T*.327*g;if(M(x,5.697,-.012,.062,.114,.068,Bn(n,"#993d2c",.19),9,5),M(x+T*.023,5.708,.03,.032,.071,.025,Bn(n,"#6f2827",.53),7,5),R(S=>[x+T*(.015+.026*Gt(S*Xe)),5.782-.117*S,.042+.013*se(S*Xe)],S=>.015*(1-.6*S),n,6,4),e&&T===-1||r&&!f||l==="sailor"){v("metal");let S=x+T*.017;M(S,5.613,.028,.02,.021,.026,jf,7,4),R(w=>[S+.033*se(w*xe),5.565+.052*Gt(w*xe),.028+.023*se(w*xe)],.008,cr,12,4),e&&M(S,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}v("hair");let b=(T,x)=>{let S=T*xe,w=se(S),P=1.671-.71*w+.103*mi(0,1-zn(w)*2)+.031*Gt(5*S),F=x*P,D=.48+.55*mi(0,-w),X=.5+.5*se(S*17+2.3*x+Gt(7*S+x*5)),$=.5+.5*Gt(Xe*lh(1,x*1.32)),et=f?0:(.031*X+.022)*$*D*mi(0,1-zn(x-.54)*3.12);return[(.364*g+et)*Gt(S)*Gt(F),5.771+(.517+et)*se(F),-.037+(.471+et)*se(S)*Gt(F)]};y(e?48:t.plain||f?22:36,10,b,(T,x)=>dn(p,(1.31-.41*x+.143*Gt(xe*17*T+x*3.1))*(.95+.19*se(xe*T))));let L=l==="gardener"||!e&&(u||a%5===0);if(!f&&!(e&&r)){for(let x of[-1,1]){E([x*.265,6.039,.198],[x*.353,5.957,.146],[x*.347,5.765,.148],[x*.289,5.664,.178],.078,[x,0,.47],p,.45,-x*.49),E([x*.257,5.982,.211],[x*.346,5.892,.203],[x*.316,5.831,.178],[x*.303,5.732,.217],.036,[x,0,.47],_,.58,-x*.38);for(let S=0;S<3;S++){let w=5.94+S*.077;E([x*(.267-S*.038),w+.01,.212],[x*.458,w+.079,.047],[x*.399,w+.021,-.218],[x*(.215-S*.065),w-.182,-.379],.088,[x,.23,0],S===2?_:p,.49,.39*x,S===2)}for(let S=0;S<4;S++){let w=.134+S*.286,P=Gt(w),F=se(w),D=x*P,X=.037*Gt(13*w+x),$=.043*se(17*w-x);e?(E([D*.327,5.757,-.396*F],[D*.434,5.604,-.519*F],[D*.264+$,5.481,-.376*F],[D*.266-.039,5.366+.035*S+X,-.286*F],.083,[D,0,-F],p,.328,.525*x),E([D*.244,6.172,-.231*F],[D*.457+$,6.015,-.548*F],[D*.446,5.793+X,-.578*F],[D*.291+.067,5.654+.025*S+X,-.41*F],.117,[D,.248,-F],p,.52,.671*x)):E([D*.259,6.093,-.228*F],[D*.478+$,5.918,-.638*F],[D*.406,5.606,-.518*F],[D*.261+.054,5.391+.039*S+X,-.313*F],.119,[D,.113,-F],p,.478,.596*x,S%2===1)}E([x*.237,6.017,.233],[x*.323,6.027,.251],[x*.406,5.873,.111],[x*.37,5.864,-.12],.069,[x,.153,.619],p,.539,x*.634),e&&E([x*.176,6.067,.216],[x*.221,6.129,.374],[x*.336,5.962,.168],[x*.393,5.936,.05],.089,[x,.153,.613],p,.524,x*.646)}let T=(x,S,w,P,F,D=.55,X=_,$=.21,et=[0,.65,1])=>E(...[x,S,w,P].map(([ht,vt,q])=>[d*ht,vt,q]),F,[d*et[0],et[1],et[2]],X,D,d*$,1);if(L){for(let x=-2;x<=2;x++){let S=x*.124,w=.04*x*x-.022*x;E([S,6.018-w*.32,.219-.027*x*x],[S*1.081-.084,6.395-w,.256],[S+.062,6.346-w*.74,-.322],[S*.22,6.072,-.458],.124,[S,1,.16],x===1?p:_,.62,-S*.76,1)}T([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,p,-.38),T([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,_,-.36),T([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,_,-.42),T([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,p,-.57),T([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,_,.32),t.plain||T([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,_,-.45)}else{M(0,6.099,-.026,.359,.219,.377,p,14,7);for(let x of[-1,1]){let S=x*d;for(let w=0;w<3;w++){let P=w/2;E([S*(.288-.156*P),5.983+.143*P,.141],[S*(.437-.172*P),6.175+.153*P,-.039],[S*(.363-.14*P),6.012+.23*P,-.359],[S*(.167-.163*P),5.817+.092*P,-.491],.131,[S*(1-P),.41+P,-.48],w===1?_:p,.619,-S*.55,w===1)}E([S*.253,6.125,-.194],[S*.201,6.082,-.482],[S*.006,5.912,-.549],[-S*.149,5.738,-.492],.126,[S*.59,.21,-1],p,.49,-S*.55,1)}T([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,_,.79,[0,1,-.16]),T([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,p,.56,[-1,.682,.216]),T([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,p,.68,[0,1,.2]),T([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,_,-.32,[0,1,.39]),T([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,_,-.31),T([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,p,-.24),T([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,_,-.37),T([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,p,-.37),T([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,_,-.51),T([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,p,-.25,[.823,.84,.44]),T([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,_,-.25,[.54,.421,1]),T([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,p,.5),t.plain||(T([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,_,.31),T([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,_,-.42,[-1,.7,.4]),T([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,_,.12),T([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,_,-.23,[1,.52,.4]))}if(L||r){M(0,6.056,-.469,.166,.173,.148,p);for(let x=0;x<4;x++){let S=x*Xe*.5+.219,w=(P,F,D)=>[P*se(S)-F*Gt(S),6.049+P*Gt(S)+F*se(S),-.46+D];E(w(-.131,-.086,.073),w(-.22,.196,.024),w(.108,.239,-.186),w(.135,-.065,-.097),.11,[-Gt(S),se(S),-1],_,.66,.424,1)}v("metal"),R(x=>[.177*se(x*xe),6.029+.149*Gt(x*xe),-.389+.063*Gt(x*xe)],.021,cr,16,5),v("hair")}}if(e&&!r&&!t.marine&&!t.headwear){v("silk");let T=(x,S)=>{let w=xe*x,P=se(w),F=Gt(w),D=.382+.015*Gt(Xe*S)+.005*Gt(2*xe*S+.9*F);return[D*F,5.796+.134*P+.093*S+.036*F-.018*Gt(S*Xe+w*2),-.045+(D+.088)*P]};y(50,7,T,(x,S)=>dn("#992834",.73+.29*Gt(S*xe*1.8+3*Gt(8*x))+.19*S)),R(x=>T(x,.13),.004,"#c46d48",56,4),M(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let x=0;x<2;x++){let S=w=>hh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*x,5.41+.416*x,-.61],[.468+.18*x,5.212+.309*x,-.48-.19*x],w);y(5,10,(w,P)=>{let[F,D,X]=S(P),$=w-.5;return[F+.105*$,D+$*.123*(x?-1:.33)+.086*$*$*P,X+$*.096+.019*Gt(xe*w+P)]},(w,P)=>dn(x?"#862331":"#a62b32",.81+.29*se(w*xe+P*5)))}v("metal"),R(x=>[.268+.059*Gt(x*xe),5.692+.047*se(x*xe),-.466+.036*Gt(x*xe)],.013,cr,17,5),v("hair")}if(e&&r&&!t.marine){let T="#222435",x="#4b3025",S="#802336";for(let w of[-1,1])E([.197*w,5.978,.226],[.359*w,5.819,.221],[w*.222,5.639,.254],[w*.331,5.367,.319],.07,[w,.21,.65],_,.621,.588*w,1),E([.231*w,5.951,.224],[.37*w,5.819,.196],[w*.251,5.558,.234],[w*.222,5.484,.352],.03,[w,.21,.65],p,.539,.318*w),E([.259*w,5.972,-.117],[.416*w,5.745,-.219],[.304*w,5.446,-.107],[.407*w,5.196,-.201],.141,[w,0,0],_,.55,.73*w,1),E([.221*w,5.95,-.184],[.482*w,5.688,-.312],[.29*w,5.388,-.361],[.474*w,5.256,-.408],.135,[w,0,-.6],p,.54,.554*w,1),E([.243*w,5.928,-.125],[.433*w,5.692,-.124],[.289*w,5.442,-.01],[.366*w,5.241,-.098],.078,[w,.093,.368],_,.58,.627*w,1),E([.294*w,5.815,-.134],[.439*w,5.652,-.241],[.359*w,5.376,-.129],[.471*w,5.277,-.207],.069,[w,0,.077],_,.54,.679*w,1);for(let w=-3;w<=3;w++){let P=.356*w,F=Gt(P),D=se(P),X=.12*Gt(17*P);E([.337*F,5.993,-.351*D],[.389*F+X,5.73,-.617*D],[.419*F+.12-X,5.448,-.536*D],[.356*F+.084-X,5.204+.068*Gt(19*P),-.381*D],.131,[F,0,-D],w%2?p:_,.571,.593,1),w%2&&E([F*.325,5.761,-.297*D],[F*.445+.13,5.628,-.627*D],[F*.462+.103,5.431,-.533*D],[F*.412-.065,5.247,-.53*D],.058,[F,0,-D],_,.607,.8,1)}if(E([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],_,.53,-.47,1),E([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],p,.66,-.27),!t.headwear){v("silk");let w=(et,ht,vt)=>{let q=xe*et,ct=Gt(q),k=se(q);return[ct*ht,5.965+.052*ct+.025*k+vt,-.044+k*(ht+.061)]};y(48,7,(et,ht)=>w(et,.371+.018*Gt(Xe*ht),-.049+.19*ht+.014*Gt(ht*Xe+xe*et)),(et,ht)=>dn(S,.98+.26*Gt(et*9.4+ht*12))),y(48,10,(et,ht)=>{let vt=sx(1-ht*ht),q=et*xe;return[.393*vt*Gt(q),6.017+.369*ht+vt*(.052*Gt(q)+.025*se(q)),-.044+.454*vt*se(q)]},(et,ht)=>dn(T,.61+.77*ht));let P=(et,ht)=>{let vt=et*xe,q=.5+.5*se(vt*3-.19),ct=.354+.355*ht+.112*ht*(1-q)-.23*ht*ht*q;return w(et,ct,.072-.181*ht+.151*ht*ht+.343*ht**2.54*q)};v("leather"),y(72,12,P,(et,ht)=>dn(T,.64+.52*ht+.22*se(et*19))),R(et=>P(et,1),.025,x,84,7),v("silk"),R(et=>P(et,.998),.019,"#b98652",84,6),R(et=>P(et,.91),.006,cr,84,5),v("metal");let[F,D,X]=P(.012,.814);M(F,D,X+.012,.089,.098,.026,cr,10,5),M(F,D,X+.035,.067,.071,.018,"#163b48",10,5);for(let et=0;et<8;et++){let ht=(q,ct,k)=>[F+ct*Gt(q),D+ct*se(q),X+k],vt=et*Xe/4;i.tri(ht(vt-.74,.021,.058),ht(vt+.74,.021,.058),ht(vt,et%2?.049:.09,.062),et%2?cr:jf)}M(F,D,X+.063,.02,.021,.017,"#34bcba",8,4),v("silk");let $=et=>hh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],et);y(8,23,(et,ht)=>{let[vt,q,ct]=$(ht),k=2*et-1,G=k*.117*(1-.17*se(53*ht))*Gt(Xe*ht)**.76;return[vt+G,q-.085*zn(G)*4+.039*Gt(23*ht)*G,ct+.62*G]},(et,ht)=>dn(Bn("#137e84","#7fc6b1",ht*ht),et<.5?.62:1.03)),R($,et=>.01*(1-.92*et),"#deba73",21,5)}}if(e&&!t.marine&&t.headwear&&oa(i,t,!0),c){let T=(x,S)=>{let w=zn(x),P=1-S,F=(.335*P+.216*S+.028*Gt(Xe*S))*Gt(x*1.54),X=(5.424+.317*w**1.418+.025*mi(0,1-zn(x)*13))*P+(5.221+.218*w**2)*S,$=.036+.326*se(1.515*x)+.042*Gt(S*Xe)-.054*S**3-.087*w*S;return[g*F,X,$]};y(e?36:20,7,(x,S)=>T(2*x-1,S),(x,S)=>dn(p,.79-.39*S+.1*Gt(68*x))),M(0,5.371,.212,.22,.135,.136,p,14,6);for(let x=-4;x<=4;x++){let S=x*.215,w=T(S,0),P=T(S,.37),F=T(S*.948,.767),D=T(S*.812,1);D[1]+=.017*Gt(x*7)+.025*zn(S)-.009,F[0]+=.021*Gt(x*7),D[0]*=.743,D[2]-=.017,w[2]-=.021,w[1]+=.008,P[2]+=.013*Gt(x*3.23),E(w,P,F,D,.064+.014*(1-zn(S)),[S*1.45,-.1,1-zn(S)],p,.487,.31,x%2===0&&e)}for(let x of[-1,1])E([.257*x,5.673,.005],[.341*x,5.548,-.064],[.278*x,5.422,.017],[x*.123,5.301,.223],.122,[x,-.436,0],p,.497,.23),E([.326*x,5.749,.106],[.354*x,5.589,.077],[.313*x,5.441,.209],[x*.112,5.321,.298],.077,[x,0,.431],p,.53,.49*x,1),E([.244*x,5.598,.153],[.312*x,5.535,.244],[.228*x,5.407,.329],[.071*x,5.282,.362],.071,[x,0,.58],p,.473,.453*x),E([.276*x,5.666,.125],[.376*x,5.578,.109],[.311*x,5.418,.256],[x*.134,5.274,.339],.073,[x,0,.433],p,.484,.69*x),E([.299*x,5.61,.186],[.291*x,5.53,.219],[.263*x,5.405,.34],[x*.107,5.286,.352],.059,[x,0,.717],p,.56,.63*x,1),E([.298*x,5.619,.155],[.299*x,5.568,.21],[.267*x,5.456,.292],[x*.231,5.439,.333],.041,[x,0,.7],p,.42,.221*x),E([.001*x,5.555,.355],[.053*x,5.558,.422],[.12*x,5.511,.388],[.204*x,5.474,.316],.047,[0,0,1],p,.661,.39*x,1),E([.009*x,5.548,.353],[.036*x,5.553,.407],[.125*x,5.507,.411],[.172*x,5.452,.329],.023,[0,0,1],p,.533,.56*x)}if(f){for(let w of[-1,1])E([w*.008,6.222,.14],[w*.091,6.045,.434],[w*.265,5.964,.34],[w*.275,5.672,.225],.093,[w*.41,.224,1],_,.607,.29*w,1),E([w*.048,6.154,.115],[w*.047,6.023,.432],[w*.236,5.928,.398],[w*.259,5.729,.259],.064,[w*.31,.29,1],p,.55,.59*w,1),E([w*.216,5.988,.196],[w*.299,5.757,.241],[w*.243,5.448,.271],[w*.346,5.214,.358],.088,[.47*w,0,1],p,.61,-.48*w,1),E([w*.251,5.946,.154],[w*.317,5.632,.297],[w*.236,5.451,.296],[w*.274,5.131+.066*w,.359],.062,[.41*w,0,1],_,.654,.48*w,1),E([w*.172,6.021,.178],[w*.264,5.848,.342],[w*.317,5.718,.345],[w*.234,5.443,.32],.038,[w*.327,0,1],_,.611,.481*w,1),E([w*.038,6.119,.21],[w*.079,6.049,.44],[w*.256,5.909,.397],[w*.247,5.823,.326],.024,[w*.4,.23,1],_,.646,.135);i.part("cloth","neck");let T=t.b?.culture==="roma"?"#412735":"#523650",x=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],S=(w,P,F=0)=>{let D=P*(x.length-1),X=mi(0,lh(x.length-2,Math.floor(D))),$=D-X,[et,ht,vt,q]=x[X].map((Q,nt)=>Q*(1-$)+x[X+1][nt]*$),ct=q+(xe-2*q)*w,k=se(ct),G=(.038*se(ct*7+P*4)+.021*Gt(ct*4-P*5))*(1-P);return P>.9999?[0,6.371+F,-.07]:[(ht+G+F)*Gt(ct),et+.024*k-.054*mi(0,(P-.707)*3.4)*k,-.07+(vt+G+F)*k+.121*mi(0,k)**3]};y(34,12,S,(w,P)=>dn(T,.58+.51*P+.129*Gt(w*41+4*P)+.09*se(w*17-P*6))),y(34,12,(w,P)=>S(w,P,-.039),()=>dn(T,.245));for(let w of[0,1]){let P=(F,D)=>S(w,F*.83333333,D);y(3,18,(F,D)=>P(D,-.04+.041*F),(F,D)=>dn(T,.22+.42*F)),R(F=>P(F,-.013),.027,dn(T,1.41),20,6),i.part("silk","neck"),R(F=>P(F,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Aa,sin:re,cos:Mn,abs:lr,max:dh,min:ph,acos:td,atan2:qr,hypot:Ta,floor:rx}=Math,ox=Aa*2,Yn=i=>dh(0,ph(1,i));function be(i,t,e){let n=Yn((e-i)/(t-i));return n*n*(3-2*n)}function ax({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function id(i,t,e,n){let{rise:s,reach:r}=t,o=n?s*Yn((i-.296)/2.784):s;return i+o-(e?r*Yn((4.52-i)/1.47):0)}function cx(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand")||a.startsWith("fingers"),u=a.startsWith("leg");e.setY(r,id(o,t,l,u));let g=u&&o>.296&&o<3.08?1+t.rise/2.784:l&&o>3.05&&o<4.52?1+t.reach/1.47:1;if(g!==1){let d=n.getX(r),c=n.getY(r)/g,f=n.getZ(r),m=1/(Ta(d,c,f)||1);n.setXYZ(r,d*m,c*m,f*m)}}}function lx(i,t){let e={},n=[];function s(d,c,f,m,_){let p=e[d]=new as;p.name=d;let h=d.startsWith("forearm")||d.startsWith("hand")||d.startsWith("fingers"),v=d.startsWith("shin")||d.startsWith("foot");return p.userData.anchor=new H(f,id(m,t,h,v),_),p.position.copy(p.userData.anchor),c&&p.position.sub(c.userData.anchor),(c||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("cape",o,0,4.87,-.325),l=s("hem",a,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let u=s("scarf",o,-.36,4.99,-.28);s("tip",u,-.95,4.62,-1.27);for(let d of[-1,1]){let c=d<0?"-":"+",f=s("thigh"+c,r,d*.335,3.08,0),m=s("shin"+c,f,d*.35,1.668,.07);s("foot"+c,m,d*.36,.296,0);let _=s("upper"+c,o,d*.755,4.765,0);s("plate"+c,o,d*.66,4.785,-.014);let p=s("forearm"+c,_,d*.951,3.853,-.06),h=s("hand"+c,p,d*1.035,3.05,.122);s("fingers"+c,h,d*1.048,2.717,.154)}i.updateMatrixWorld(!0);let g=new Xs(n);return i.bind(g),i.geometry.addEventListener("dispose",()=>g.dispose()),e}function hx(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function u(g,d,c){o[l]=t[g].userData.index,a[l++]=1-c,c>0&&(o[l]=t[d].userData.index,a[l++]=c)}for(let g=0;g<r;g++){l=g*4;let d=s.getX(g),c=s.getY(g),f=s.getZ(g),m=d<0?"-":"+",_=n[g]||(c>5.19?"head":lr(d)>.761&&c>2.43?"arm"+m:c<2.96?"leg"+m:"torso");switch(_){case"head":case"eyes":u("head",null,0);break;case"neck":u("chest","head",be(4.96,5.39,c));break;case"torso":u("hips","chest",be(3.19,4.01,c));break;case"pauldron-":case"pauldron+":u("plate"+_.slice(-1),null,0);break;case"fingers-":case"fingers+":u("hand"+_.slice(-1),_,be(2.798,2.705,c));break;case"cape":c>4.56?u("chest","cape",be(4.88,4.56,c)):c>3.88?u("cape","hem",be(4.38,3.88,c)):u("hem","cape"+m,be(3.88,3.09,c)*be(.04,.53,lr(d)));break;case"scarf":f>-.93?u("chest","scarf",be(-.29,-.93,f)):u("scarf","tip",be(-.95,-1.97,f));break;case"arm-":case"arm+":{let p=_[3];if(c>4.35){let h=be(.492,.81,lr(d))*be(5.1,4.58,c);u("chest","upper"+p,dh(h,be(4.78,4.4,c)))}else c>3.45?u("upper"+p,"forearm"+p,be(4.12,3.59,c)):u("forearm"+p,"hand"+p,be(3.19,2.945,c));break}case"leg-":case"leg+":{let p=_[3];c>2.19?u("hips","thigh"+p,be(3.154,2.72,c)):c>.82?u("thigh"+p,"shin"+p,be(1.95,1.386,c)):u("shin"+p,"foot"+p,be(.52,.214,c));break}case"skirt":case"skirt-":case"skirt+":{u("hips","thigh"+(_[5]||m),be(3.17,2.55,c));break}default:u(_,null,0)}}i.setAttribute("skinIndex",new Li(o,4)),i.setAttribute("skinWeight",new Qt(a,4)),cx(i,e),delete i.userData.bones}var ed=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],ux=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function nd(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var uh=new H(1,0,0),fh=new H(0,0,1),wa=new H,Xr=new qe,Ea=new qe;function fx(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Ta(t.y,t.z),lowLen:Ta(e.y,e.z),highAngle:qr(t.z,-t.y),lowAngle:qr(-e.z,-e.y)}}function dx(i,t,e,n,s,r){let{upLen:o,lowLen:a,highAngle:l,lowAngle:u}=r,g=i["thigh"+t],d=i["shin"+t],c=i["foot"+t],f=n.pitch*s,m=.291*Mn(f)+(f>0?.452:-.184)*re(f)+n.lift*s;wa.copy(g.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let _=e*n.lane-wa.x,p=f>0?.452:-.184,h=wa.y-m,v=n.z-wa.z+.291*re(f)+p*(1-Mn(f)),y=Math.sqrt(_*_+h*h-.025*.025),M=ph(o+a-2e-4,Ta(y,v)),R=qr(_,h)-qr(e*.025,y),I=qr(-v,y),A=I-td((o*o+M*M-a*a)/(2*o*M))+l,B=I+td((a*a+M*M-o*o)/(2*a*M))-u;Ea.setFromAxisAngle(fh,R).multiply(Xr.setFromAxisAngle(uh,A)),g.quaternion.copy(i.hips.quaternion).invert().multiply(Ea),d.rotation.x=B-A,Ea.multiply(d.quaternion),c.rotation.set(f,e*n.yaw,0,"YXZ"),c.quaternion.premultiply(Ea.invert())}function px(i,t,e){let n=new qe,s=new qe,r=new qe,o=new H,a=new H,l=new H(0,1,0);return t?(o.set(-.29,-.701,.586),s.setFromAxisAngle(uh,-Aa/2).multiply(Xr.setFromAxisAngle(fh,Aa/2))):(e?o.set(-.401,-.804,.314):o.set(-.776,-.271,.479),s.setFromAxisAngle(uh,e?-1.583:-2.684).multiply(Xr.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(a.copy(i["forearm-"].position).normalize(),o.normalize()),t?o.set(.699,.381,.367):e?o.set(.079,.061,.86):o.set(-.041,.824,.184),a.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Xr.setFromUnitVectors(a,o.normalize())),s.premultiply(Xr.copy(n).invert()),r.setFromAxisAngle(fh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function sd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=e.job==="trader",a=e.job==="gardener",l=n?.531:a?.448:o?.332:e.job==="neighbor"?.482:.402,u=n?.343:a?.348:o?.355:.394,g=new Ce,d=new Ws(i,t);g.add(d);let c=ax(e),f=lx(d,c),m=fx(f),_=e.kind==="reach",p=e.kind==="stride";hx(i,f,c),i.computeBoundingSphere(),d.boundingSphere=i.boundingSphere.clone(),d.boundingSphere.radius+=1.42;let{hips:h,chest:v,head:y,scarf:M,tip:R,cape:I,hem:A}=f,B={},E={},b=1,L=px(f,n,o),T=g.userData;T.bones=f,T.stepScale=p?1.42:1,T.ground=0,T.trade=e.job,T.stride={value:0},T.gesture={value:0};let x=0;T.blink={get value(){return x},set value(F){x=Yn(F),t.userData.lids&&(t.userData.lids.value=x),d.morphTargetInfluences&&(d.morphTargetInfluences[0]=x)}};let S=s%2?1:-1,w=n?0:s*1.413;function P(F,D,X,$=0){let et=D/ox,ht=et-rx(et),vt=1-X,q=F+w,ct=re(q*(n?1.78:o?1.926:1.521)),k=re(.813*q),G=be(.392,.93,k)-be(-.25,-.87,k),Q=S*(.61+.21*Mn(q*1.183))+.55*re(.734*q-.43),nt=re(D),pt=Mn(D+(n?1.306:-.18)),xt=n?-Mn(D-.528):-re(D-.127),J=Mn(D*2-(n?.967:.51)),z=n?.228+.146*J:.17+(o?.067:.095)*J,U=xt*X,ft=vt*Q,it=.052+.008*ct+(o?.007:.013)*(1-ph(1,lr(Q)));h.position.set((n?.054:o?.079:.105)*U+.113*ft,h.userData.anchor.y-it*vt-z*X*(p?1.24:1),vt*(.015*ct-.034)+.028*X*J),h.rotation.set(.011*X*J,(n?.204:o?.157:.133)*X*pt+.127*vt*S,-(o?.073:.044)*U-.031*ft,"YXZ");let Y=n?.045+.146*b:a?.086:o?.011:.043,tt=(n?.482:o?.297:.367)*X*Mn(D+(n?1.504:-.142)),lt=(n?.206:.166)*vt*S;v.rotation.set(Y*X+(r?.086:0)+.022*ct+.019*X*re(2*D-.21)+.067*$,-tt-lt+vt*(.057*re(q*.83)+(n?.146:o?.092:-.125)*$),(o?.112:.091)*U-.006*ft,"YXZ"),y.rotation.set(-Y*X*.843-.018*ct+.027*Mn(q*1.26)+(n?.162:o?.103:.031)*$,tt*.594+vt*(.192*G+.046*S-(n?.206:o?.142:-.113)*$),-.039*U+.043*vt*re(q*1.183-.139),"YXZ");let yt=(n?D:F*6)+w;M.rotation.set(.042*re(F*2.2+w)+X*(.26+.094*re(yt)),.066*Mn(F*2.81)+X*.14*nt,-.072*re(F*2.52)),R.rotation.set(.119*re(F*2.6-.82)+X*.226*re(yt-.93),.077*re(F*2.33-.83)+X*.15*Mn(yt),.061*k),I.rotation.set(.041+.058*re(q*1.9)+X*(.302+.087*re(2*D-.61)),.046*re(q*1.691)+.102*X*pt,.042*U),A.rotation.set(.086+.087*re(q*1.9-.86)+X*(.167+.142*re(2*D-1.44)),.078*re(q*1.67-.58)+.109*X*nt,.054*U);for(let N of[-1,1]){let C=N<0?"-":"+";f["cape"+C].rotation.set(.117*re(q*1.92-1.31+N*.83)+X*.174*re(2*D-1.923+N),.108*re(q*2.04+N*1.73)+.095*U,N*.061*Mn(q*1.615));let W=N<0?ht:(ht+.5)%1;nd(W,n?ux:ed,B),n&&b<1&&(nd(W,ed,E),B.z=E.z+(B.z-E.z)*b,B.lift=E.lift+(B.lift-E.lift)*b,B.pitch=E.pitch+(B.pitch-E.pitch)*b);let st=re(Aa*Yn((W-(n?.157:.555))/(n?.843:.445)));B.lane=l*vt+X*(u+st*(n?.065:o?.044:.079)),B.yaw=(n?.178:.127)*vt+X*((n?.025:.08)+st*.122),B.z=B.z*X*T.stepScale+vt*S*N*(n?.242:o?.212:.097),p&&(B.lift*=1.32),dx(f,C,N,B,X,m);let gt=f["upper"+C],_t=f["forearm"+C],It=f["hand"+C],bt=-N*X*Mn(D+(n?1.468:-.215))*(_?.661:1),Et=N<0?Yn(T.gesture.value/2.5):0,Nt=Et*(2-Et)*(_?.836:1),St=vt*(.168+.081*N*S+.032*re(q*1.42+N*.51)),Pt=(n?.47+.409*b:o?.383:a?.566:.494)*bt,at=(n?.054:o?.144:a?.13:.091)*X,rt=(n?.34+.77*b:o?.318:a?.364:.286)*X,Mt=(n?.233:.045)*be(.14,.83,bt),Lt=_?dh(o?.097:.042,.067+.016*ct+.092*X):(n?.089:o?.051:.071)+.024*ct+(a?.101:.043)*X;gt.rotation.set((St+Pt+at)*(1-Nt)-1.08*Nt,-N*(.038+.141*X+.021*k),N*(Lt+.148*Nt+Mt),"ZXY"),_t.rotation.set(-vt*(.238+.075*S*N)-rt+.214*bt-1.061*Nt,N*(.048*vt+.081*X),N*(.024+.042*Nt),"XYZ"),It.rotation.set(.069+vt*.049+.071*bt+.121*Et+.071*vt*re(q*1.71+N),-N*(.108+.143*X+.097*vt*Mn(q*1.63+N)),N*(.021+.163*Et*re(5.34*F+w))),f["fingers"+C].rotation.z=-N*(.138+vt*(o?.064:n?.172:.12)+.054*ct+(n?.91:.211)*X-.108*Nt),N<0&&$>0&&(gt.quaternion.slerp(L.upper,be(0,.87,$)),_t.quaternion.slerp(L.elbow,be(.22,1,$)),It.quaternion.slerp(L.palm,be(.31,1,$)),It.rotation.x+=(a?.241*re(7.22*F):o?.139*re(3.223*F):.023)*$,f["fingers-"].rotation.z+=$*(n?1.12:-.223)),f["plate"+C].rotation.set(gt.rotation.x*.381,gt.rotation.y*.15,gt.rotation.z*.55)}}return T.move=(F,D,X)=>{d.position.y=0,P(F,D,Yn(X/.48))},T.action=(F,D)=>{d.position.y=0,P(F,0,0,Yn(D))},T.tick=(F,D,X=0,$=43)=>{d.position.y=D?-.19*lr(re(X)):0,T.blink.value=be(.101,.009,lr((F+w)%4.117-3.672)),b=Yn(($-7)/25),P(F,X,D?Yn($/6):0)},P(0,0,0),{group:g,legs:[new Ce,new Ce],arms:[new Ce,new Ce]}}var mx={skin:["#cc8862","#e6b594","#a9683f","#7d4a2e","#4f2f22"],hair:["#4a2733","#1d1a22","#8a3d20","#c99a52","#b9bcc0"]};function rd(){return ta(i=>gx({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:!1,rich:!0,look:3,quality:"ultra",...i}),mx)}function gx(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,u=qf();Zf(u,i),Xf(u,i);let g=Kf(u,i);Qf(u,i),i.marine&&(ma(u,i,!0),pa(u,i)),Wf(u,i);let d=u.finish();if(!t&&a==="gardener"){let m=d.userData.bones,_=d.attributes.position;for(let p=0;p<m.length;p++)m[p]==="head"&&_.setY(p,_.getY(p)-.104)}let c=sd(d,Yf(g),i),f=c.group;if(f.userData.trade=a,t){f.scale.set(l?.875:.956,1,l?.961:.99);let m=f.userData.bones.head;m.scale.set((l?.942:.96)/f.scale.x,l?.975:.969,.993),m.position.y-=l?.052:.028}if(!t){let m=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),_=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.91:a==="gardener"?1.008:a==="watch"?1.17:1+.036*(r%5),p=o==="giant"?2.11:o==="dwarf"?.72:1;f.scale.set(_,1,Math.sqrt(_)).multiplyScalar(m*p),f.userData.bones.head.scale.set(1/_**.84,1,1/_**.45).multiplyScalar(n?1.19:e||o!=="human"?1:l?.982:.961)}return c}var Jr=new URLSearchParams(location.search).get("look")==="real",_i=new Gs;_i.background=new Rt(Jr?"#283441":"#1e3448");var en=new os({canvas:document.querySelector("canvas"),antialias:!0,preserveDrawingBuffer:!0});en.setPixelRatio(1);en.outputColorSpace=ke;en.shadowMap.enabled=!0;en.shadowMap.type=Ul;var gi=new sn(37,1,.1,100);_i.add(new $s("#fff6e7","#536f84",Jr?2.6:2.9));var Wi=new hs("#fff0d5",3.2);Wi.position.set(6,10,8);Wi.castShadow=!0;Wi.shadow.mapSize.set(1024,1024);Wi.shadow.camera.left=-9;Wi.shadow.camera.right=9;Wi.shadow.camera.top=9;Wi.shadow.camera.bottom=-9;_i.add(Wi);var od=new hs("#a7d4ff",3);od.position.set(-6,7,-6);_i.add(od);var mh=new Ke(new Go(10,64),new Ys({color:"#435661",roughness:.92}));mh.rotation.x=-Math.PI/2;mh.receiveShadow=!0;_i.add(mh);var pn=kf(Jr);_i.add(pn.root);var Zr=(Jr?rd:Bf)().group;Zr.visible=!1;_i.add(Zr);var Ra="ready",hr=.7,Zn=.36,Gi=!1,Ca=!1,ad=0,_x=()=>{let i=innerWidth,t=innerHeight;en.setSize(i,t,!1),gi.aspect=i/t,gi.updateProjectionMatrix();let e=Ra==="spring"?6:4.35,n=Math.max(15,Gi?18:15,(Gi?11:7)/Math.max(.43,gi.aspect));gi.position.set(Math.sin(Zn)*n,e+1.8,Math.cos(Zn)*n),gi.lookAt(0,e,0)};function gs(){pn.sword.visible=!0,pn.root.position.x=Gi?-2.7:0,Zr.visible=Gi,Zr.position.set(2.9,0,0),pn.pose(Ra,hr),_x(),en.render(_i,gi)}function gh(i,t=.75){Ra=i,hr=t,Ca=!1,document.querySelectorAll("[data-pose]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.pose===i))),gs()}for(let i of document.querySelectorAll("[data-pose]"))i.onclick=()=>gh(i.dataset.pose,i.dataset.pose==="spring"?.5:.72);document.getElementById("turn").onclick=()=>{Zn=Zn>2?.36:Math.PI+.32,gs()};document.getElementById("compare").onclick=()=>{Gi=!Gi,gs()};document.getElementById("play").onclick=()=>{Ca=!0,ad=performance.now()};var Yr=null;en.domElement.onpointerdown=i=>{Yr={x:i.clientX,side:Zn},en.domElement.setPointerCapture(i.pointerId)};en.domElement.onpointermove=i=>{Yr&&(Zn=Yr.side+(i.clientX-Yr.x)*.012,gs())};en.domElement.onpointerup=en.domElement.onpointercancel=()=>Yr=null;addEventListener("resize",gs);window.magnusStudio={set:(i,t=.7,e=.36,n=!1)=>(Zn=e,Gi=n,gh(i,t),{pieces:pn.pieces,look:Jr?"real":"painted",bones:Object.keys(pn.bones).length,vertices:pn.group.children[0].geometry?.attributes?.position?.count||null,canvas:[en.domElement.width,en.domElement.height],swordVisible:pn.sword.visible,headY:pn.bones.head.getWorldPosition(new H).y,captainHeadY:Zr.userData.bones.head.getWorldPosition(new H).y,feet:["foot+","foot-"].map(s=>pn.bones[s].localToWorld(new H(0,-.43,.1)).toArray()),handHeart:pn.bones["hand-"].getWorldPosition(new H).distanceTo(pn.bones.chest.localToWorld(new H(0,.9,.53)))})};window.magnusStudio.detail=i=>{Ra="ready",hr=.7,Gi=!1,Zn=i==="boots"?.98:.28,gs(),i==="face"&&(pn.sword.visible=!1);let t=i==="boots"?1.08:pn.bones.head.getWorldPosition(new H).y+.5,e=i==="boots"?5.2:3.9;return gi.position.set(Math.sin(Zn)*e,t+.45,Math.cos(Zn)*e),gi.lookAt(0,t,0),en.render(_i,gi),{part:i,canvas:[en.domElement.width,en.domElement.height]}};gh("ready");function cd(i){Ca&&(hr=(i-ad)/1200,hr>1&&(Ca=!1,hr=1),gs()),requestAnimationFrame(cd)}requestAnimationFrame(cd);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
