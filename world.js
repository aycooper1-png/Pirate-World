/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var du=0,kl=1,pu=2;var Go=1,mu=2,gi=3,zi=0,cn=1,Gn=2,Oi=0,Ps=1,zl=2,Bl=3,Vl=4,gu=5,ts=100,xu=101,_u=102,vu=103,yu=104,bu=200,Mu=201,Su=202,wu=203,za=204,Ba=205,Tu=206,Eu=207,Au=208,Cu=209,Ru=210,Iu=211,Pu=212,Du=213,Lu=214,Va=0,Ha=1,Ga=2,Ns=3,Wa=4,Xa=5,qa=6,Ya=7,il=0,Uu=1,Nu=2,ki=0,Fu=1,Ou=2,ku=3,zu=4,Bu=5,Vu=6,Hu=7;var Jf=300,Fs=301,Os=302,Za=303,ja=304,Wo=306,ss=1e3,is=1001,Ja=1002,wn=1003,Gu=1004;var zr=1005;var Dn=1006,oa=1007;var _i=1008;var bi=1009,$f=1010,Kf=1011,br=1012,sl=1013,Mi=1014,ti=1015,Cr=1016,rl=1017,ol=1018,ks=1020,Qf=35902,th=1021,eh=1022,Wn=1023,nh=1024,ih=1025,Ds=1026,zs=1027,al=1028,cl=1029,sh=1030,ll=1031;var fl=1033,uo=33776,po=33777,mo=33778,go=33779,$a=35840,Ka=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,fc=37814,hc=37815,uc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,xo=36492,_c=36494,vc=36495,rh=36283,yc=36284,bc=36285,Mc=36286;var _o=2300,Sc=2301,aa=2302,Hl=2400,Gl=2401,Wl=2402;var Wu=3200,Xu=3201;var oh=0,qu=1,Fi="",In="srgb",js="srgb-linear",Xo="linear",pe="srgb";var ms=7680;var Xl=519,Yu=512,Zu=513,ju=514,ah=515,Ju=516,$u=517,Ku=518,Qu=519,ql=35044;var Yl="300 es",vi=2e3,vo=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,wc=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function td(i,t){return(i%t+t)%t}function la(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],u=n[2],h=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],C=s[4],M=s[7],T=s[2],_=s[5],S=s[8];return r[0]=a*g+o*v+l*T,r[3]=a*x+o*C+l*_,r[6]=a*p+o*M+l*S,r[1]=c*g+f*v+d*T,r[4]=c*x+f*C+d*_,r[7]=c*p+f*M+d*S,r[2]=u*g+h*v+m*T,r[5]=u*x+h*C+m*_,r[8]=u*p+h*M+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,u=o*l-f*r,h=c*r-a*l,m=e*d+n*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=d*g,t[1]=(s*c-f*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(f*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new $t;function ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=yo("canvas");return i.style.display="block",i}var Zl={};function _r(i){i in Zl||(Zl[i]=!0,console.warn(i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function id(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jl=[.64,.33,.3,.6,.15,.06],Jl=[.2126,.7152,.0722],$l=[.3127,.329],Kl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[js]:{primaries:jl,whitePoint:$l,transfer:Xo,toXYZ:Kl,fromXYZ:Ql,luminanceCoefficients:Jl,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:jl,whitePoint:$l,transfer:pe,toXYZ:Kl,fromXYZ:Ql,luminanceCoefficients:Jl,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});var gs,Tc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=yo("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ha(s[a].image)):r.push(ha(s[a]))}else r=ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,vn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=Dn,a=_i,o=Wn,l=bi,c=i.DEFAULT_ANISOTROPY,f=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Rr(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Jf;vn.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],u=l[1],h=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,M=(h+1)/2,T=(p+1)/2,_=(f+u)/4,S=(d+g)/4,w=(m+x)/4;return C>M&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=_/n,r=S/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=S/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(d-g)*(d-g)+(u-f)*(u-f));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(d-g)/v,this.z=(u-f)/v,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],u=r[a+0],h=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=h,t[e+2]=m,t[e+3]=g;return}if(d!==g||l!==u||c!==h||f!==m){let x=1-o,p=l*u+c*h+f*m+d*g,v=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){let T=Math.sqrt(C),_=Math.atan2(T,p*v);x=Math.sin(x*_)/T,o=Math.sin(o*_)/T}let M=o*v;if(l=l*x+u*M,c=c*x+h*M,f=f*x+m*M,d=d*x+g*M,x===1-o){let T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],u=r[a+1],h=r[a+2],m=r[a+3];return t[e]=o*m+f*d+l*h-c*u,t[e+1]=l*m+f*u+c*d-o*h,t[e+2]=c*m+f*h+o*u-l*d,t[e+3]=f*m-o*d-l*u-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),u=l(n/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*h*m,this._y=c*h*d-u*f*m,this._z=c*f*m+u*h*d,this._w=c*f*d-u*h*m;break;case"YXZ":this._x=u*f*d+c*h*m,this._y=c*h*d-u*f*m,this._z=c*f*m-u*h*d,this._w=c*f*d+u*h*m;break;case"ZXY":this._x=u*f*d-c*h*m,this._y=c*h*d+u*f*m,this._z=c*f*m+u*h*d,this._w=c*f*d-u*h*m;break;case"ZYX":this._x=u*f*d-c*h*m,this._y=c*h*d+u*f*m,this._z=c*f*m-u*h*d,this._w=c*f*d+u*h*m;break;case"YZX":this._x=u*f*d+c*h*m,this._y=c*h*d+u*f*m,this._z=c*f*m-u*h*d,this._w=c*f*d-u*h*m;break;case"XZY":this._x=u*f*d-c*h*m,this._y=c*h*d-u*f*m,this._z=c*f*m+u*h*d,this._w=c*f*d+u*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],u=n+o+d;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(f-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new K,tf=new ei,Si=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),Vr.subVectors(this.max,fr),xs.subVectors(t.a,fr),_s.subVectors(t.b,fr),vs.subVectors(t.c,fr),Ii.subVectors(_s,xs),Pi.subVectors(vs,_s),Yi.subVectors(xs,vs);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Yi.z,Yi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Yi.z,0,-Yi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Yi.y,Yi.x,0];return!da(e,xs,_s,vs,Vr)||(e=[1,0,0,0,1,0,0,0,1],!da(e,xs,_s,vs,Vr))?!1:(Hr.crossVectors(Ii,Pi),e=[Hr.x,Hr.y,Hr.z],da(e,xs,_s,vs,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new K,new K,new K,new K,new K,new K,new K,new K],Bn=new K,Br=new Si,xs=new K,_s=new K,vs=new K,Ii=new K,Pi=new K,Yi=new K,fr=new K,Vr=new K,Hr=new K,Zi=new K;function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),f=n.dot(Zi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ad=new Si,hr=new K,pa=new K,wi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(pa)),this.expandByPoint(hr.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new K,ma=new K,Gr=new K,Di=new K,ga=new K,Wr=new K,xa=new K,Mr=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Di.dot(this.direction),l=-Di.dot(Gr),c=Di.lengthSq(),f=Math.abs(1-a*a),d,u,h,m;if(f>0)if(d=a*l-o,u=a*o-l,m=r*f,d>=0)if(u>=-m)if(u<=m){let g=1/f;d*=g,u*=g,h=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),h=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ma).addScaledVector(Gr,u),h}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),Wr.subVectors(n,t),xa.crossVectors(ga,Wr);let a=this.direction.dot(xa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let l=o*this.direction.dot(Wr.crossVectors(Di,Wr));if(l<0)return null;let c=o*this.direction.dot(ga.cross(Di));if(c<0||l+c>a)return null;let f=-o*Di.dot(xa);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,a,o,l,c,f,d,u,h,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,u,h,m,g,x)}set(t,e,n,s,r,a,o,l,c,f,d,u,h,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=u,p[3]=h,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*f,h=a*d,m=o*f,g=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=h+m*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=m+h*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,h=l*d,m=c*f,g=c*d;e[0]=u+g*o,e[4]=m*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=h*o-m,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,h=l*d,m=c*f,g=c*d;e[0]=u-g*o,e[4]=-a*d,e[8]=m+h*o,e[1]=h+m*o,e[5]=a*f,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,h=a*d,m=o*f,g=o*d;e[0]=l*f,e[4]=m*c-h,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=h*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,h=a*c,m=o*l,g=o*c;e[0]=l*f,e[4]=g-u*d,e[8]=m*d+h,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=h*d+m,e[10]=u-g*d}else if(t.order==="XZY"){let u=a*l,h=a*c,m=o*l,g=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=u*d+g,e[5]=a*f,e[9]=h*d-m,e[2]=m*d-h,e[6]=o*f,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,ld)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Li.crossVectors(n,Mn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Li.crossVectors(n,Mn)),Li.normalize(),Xr.crossVectors(Mn,Li),s[0]=Li.x,s[4]=Xr.x,s[8]=Mn.x,s[1]=Li.y,s[5]=Xr.y,s[9]=Mn.y,s[2]=Li.z,s[6]=Xr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],u=n[9],h=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],C=n[7],M=n[11],T=n[15],_=s[0],S=s[4],w=s[8],y=s[12],b=s[1],A=s[5],R=s[9],I=s[13],D=s[2],P=s[6],F=s[10],L=s[14],U=s[3],z=s[7],E=s[11],N=s[15];return r[0]=a*_+o*b+l*D+c*U,r[4]=a*S+o*A+l*P+c*z,r[8]=a*w+o*R+l*F+c*E,r[12]=a*y+o*I+l*L+c*N,r[1]=f*_+d*b+u*D+h*U,r[5]=f*S+d*A+u*P+h*z,r[9]=f*w+d*R+u*F+h*E,r[13]=f*y+d*I+u*L+h*N,r[2]=m*_+g*b+x*D+p*U,r[6]=m*S+g*A+x*P+p*z,r[10]=m*w+g*R+x*F+p*E,r[14]=m*y+g*I+x*L+p*N,r[3]=v*_+C*b+M*D+T*U,r[7]=v*S+C*A+M*P+T*z,r[11]=v*w+C*R+M*F+T*E,r[15]=v*y+C*I+M*L+T*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],u=t[10],h=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*h-n*l*h)+g*(+e*l*h-e*c*u+r*a*u-s*a*h+s*c*f-r*l*f)+x*(+e*c*d-e*o*h-r*a*d+n*a*h+r*o*f-n*c*f)+p*(-s*o*f-e*l*d+e*o*u+s*a*d-n*a*u+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],u=t[10],h=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=d*x*c-g*u*c+g*l*h-o*x*h-d*l*p+o*u*p,C=m*u*c-f*x*c-m*l*h+a*x*h+f*l*p-a*u*p,M=f*g*c-m*d*c+m*o*h-a*g*h-f*o*p+a*d*p,T=m*d*l-f*g*l-m*o*u+a*g*u+f*o*x-a*d*x,_=e*v+n*C+s*M+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=v*S,t[1]=(g*u*r-d*x*r-g*s*h+n*x*h+d*s*p-n*u*p)*S,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*p+n*l*p)*S,t[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*h-n*l*h)*S,t[4]=C*S,t[5]=(f*x*r-m*u*r+m*s*h-e*x*h-f*s*p+e*u*p)*S,t[6]=(m*l*r-a*x*r-m*s*c+e*x*c+a*s*p-e*l*p)*S,t[7]=(a*u*r-f*l*r+f*s*c-e*u*c-a*s*h+e*l*h)*S,t[8]=M*S,t[9]=(m*d*r-f*g*r-m*n*h+e*g*h+f*n*p-e*d*p)*S,t[10]=(a*g*r-m*o*r+m*n*c-e*g*c-a*n*p+e*o*p)*S,t[11]=(f*o*r-a*d*r-f*n*c+e*d*c+a*n*h-e*o*h)*S,t[12]=T*S,t[13]=(f*g*s-m*d*s+m*n*u-e*g*u-f*n*x+e*d*x)*S,t[14]=(m*o*s-a*g*s-m*n*l+e*g*l+a*n*x-e*o*x)*S,t[15]=(a*d*s-f*o*s+f*n*l-e*d*l-a*n*u+e*o*u)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,u=r*c,h=r*f,m=r*d,g=a*f,x=a*d,p=o*d,v=l*c,C=l*f,M=l*d,T=n.x,_=n.y,S=n.z;return s[0]=(1-(g+p))*T,s[1]=(h+M)*T,s[2]=(m-C)*T,s[3]=0,s[4]=(h-M)*_,s[5]=(1-(u+p))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(m+C)*S,s[9]=(x-v)*S,s[10]=(1-(u+g))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),a=ys.set(s[4],s[5],s[6]).length(),o=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let c=1/r,f=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=vi){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),h,m;if(o===vi)h=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===vo)h=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vi){let l=this.elements,c=1/(e-t),f=1/(n-s),d=1/(a-r),u=(e+t)*c,h=(n+s)*f,m,g;if(o===vi)m=(a+r)*d,g=-2*d;else if(o===vo)m=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new K,Vn=new ge,cd=new K(0,0,0),ld=new K(1,1,1),Li=new K,Xr=new K,Mn=new K,ef=new ge,nf=new ei,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,sf=new K,bs=new ei,di=new ge,qr=new K,ur=new K,hd=new K,ud=new ei,rf=new K(1,0,0),of=new K(0,1,0),af=new K(0,0,1),cf={type:"added"},dd={type:"removed"},Ms={type:"childadded",child:null},_a={type:"childremoved",child:null},Be=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new ni,n=new ei,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new $t}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(af,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ur,qr,this.up):di.lookAt(qr,ur,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(di),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cf),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),u=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new K(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new K,pi=new K,va=new K,mi=new K,Ss=new K,ws=new K,lf=new K,ya=new K,ba=new K,Ma=new K,Sa=new me,wa=new me,Ta=new me,es=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),pi.subVectors(n,e),va.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(pi),l=Hn.dot(va),c=pi.dot(pi),f=pi.dot(va),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,h=(c*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),pi.subVectors(t,e),Hn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),ws.subVectors(r,n),ya.subVectors(t,n);let l=Ss.dot(ya),c=ws.dot(ya);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);let f=Ss.dot(ba),d=ws.dot(ba);if(f>=0&&d<=f)return e.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Ss,a);Ma.subVectors(t,r);let h=Ss.dot(Ma),m=ws.dot(Ma);if(m>=0&&h<=m)return e.copy(r);let g=h*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ws,o);let x=f*m-h*d;if(x<=0&&d-f>=0&&h-m>=0)return lf.subVectors(r,s),o=(d-f)/(d-f+(h-m)),e.copy(s).addScaledVector(lf,o);let p=1/(x+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=td(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ea(a,r,t+1/3),this.g=Ea(a,r,t),this.b=Ea(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return se.fromWorkingColorSpace(on.copy(this),t),Math.round(_n(on.r*255,0,255))*65536+Math.round(_n(on.g*255,0,255))*256+Math.round(_n(on.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=In){se.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Yr);let n=la(Ui.h,Yr.h,e),s=la(Ui.s,Yr.s,e),r=la(Ui.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Wt;Wt.NAMES=lh;var pd=0,Ti=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Rr(),this.name="",this.blending=Ps,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ba,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wo=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new K,Zr=new Qt,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}};var To=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},md=0,Rn=new ge,Aa=new Be,Ts=new K,Sn=new Si,dr=new Si,Ye=new K,Ze=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?Eo:To)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Sn.min,dr.min),Sn.expandByPoint(Ye),Ye.addVectors(Sn.max,dr.max),Sn.expandByPoint(Ye)):(Sn.expandByPoint(dr.min),Sn.expandByPoint(dr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ye.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),Ye.add(Ts)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new K,l[w]=new K;let c=new K,f=new K,d=new K,u=new Qt,h=new Qt,m=new Qt,g=new K,x=new K;function p(w,y,b){c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,w),h.fromBufferAttribute(r,y),m.fromBufferAttribute(r,b),f.sub(c),d.sub(c),h.sub(u),m.sub(u);let A=1/(h.x*m.y-m.x*h.y);isFinite(A)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(A),x.copy(d).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(A),o[w].add(g),o[y].add(g),o[b].add(g),l[w].add(x),l[y].add(x),l[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,y=v.length;w<y;++w){let b=v[w],A=b.start,R=b.count;for(let I=A,D=A+R;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let C=new K,M=new K,T=new K,_=new K;function S(w){T.fromBufferAttribute(s,w),_.copy(T);let y=o[w];C.copy(y),C.sub(T.multiplyScalar(T.dot(y))).normalize(),M.crossVectors(_,y);let A=M.dot(l[w])<0?-1:1;a.setXYZW(w,C.x,C.y,C.z,A)}for(let w=0,y=v.length;w<y;++w){let b=v[w],A=b.start,R=b.count;for(let I=A,D=A+R;I<D;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,f=new K,d=new K;if(t)for(let u=0,h=t.count;u<h;u+=3){let m=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),h=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*f;for(let p=0;p<f;p++)u[m++]=c[h++]}return new ln(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],h=t(u,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let h=c[d];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new ge,ji=new Mr,jr=new wi,hf=new K,Jr=new K,$r=new K,Kr=new K,Ca=new K,Qr=new K,uf=new K,to=new K,Ne=class extends Be{constructor(t=new Ze,e=new wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(Ca.fromBufferAttribute(d,t),a?Qr.addScaledVector(Ca,f):Qr.addScaledVector(Ca.sub(e),f))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(jr.containsPoint(ji.origin)===!1&&(ji.intersectSphere(jr,hf)===null||ji.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(ff.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],v=Math.max(x.start,h.start),C=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let M=v,T=C;M<T;M+=3){let _=o.getX(M),S=o.getX(M+1),w=o.getX(M+2);s=eo(this,p,t,n,c,f,d,_,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let x=m,p=g;x<p;x+=3){let v=o.getX(x),C=o.getX(x+1),M=o.getX(x+2);s=eo(this,a,t,n,c,f,d,v,C,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],v=Math.max(x.start,h.start),C=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let M=v,T=C;M<T;M+=3){let _=M,S=M+1,w=M+2;s=eo(this,p,t,n,c,f,d,_,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let x=m,p=g;x<p;x+=3){let v=x,C=x+1,M=x+2;s=eo(this,a,t,n,c,f,d,v,C,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function gd(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Kr);let f=gd(i,t,e,n,Jr,$r,Kr,uf);if(f){let d=new K;es.getBarycoord(uf,Jr,$r,Kr,d),s&&(f.uv=es.getInterpolatedAttribute(s,o,l,c,d,new Qt)),r&&(f.uv1=es.getInterpolatedAttribute(r,o,l,c,d,new Qt)),a&&(f.normal=es.getInterpolatedAttribute(a,o,l,c,d,new K),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new K,materialIndex:0};es.getNormal(Jr,$r,Kr,u.normal),f.face=u,f.barycoord=d}return f}var rs=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,h=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(d,2));function m(g,x,p,v,C,M,T,_,S,w,y){let b=M/S,A=T/w,R=M/2,I=T/2,D=_/2,P=S+1,F=w+1,L=0,U=0,z=new K;for(let E=0;E<F;E++){let N=E*A-I;for(let k=0;k<P;k++){let G=k*b-R;z[g]=G*v,z[x]=N*C,z[p]=D,c.push(z.x,z.y,z.z),z[g]=0,z[x]=0,z[p]=_>0?1:-1,f.push(z.x,z.y,z.z),d.push(k/S),d.push(1-E/w),L+=1}}for(let E=0;E<w;E++)for(let N=0;N<S;N++){let k=u+N+P*E,G=u+N+P*(E+1),O=u+(N+1)+P*(E+1),Z=u+(N+1)+P*E;l.push(k,G,Z),l.push(G,O,Z),U+=6}o.addGroup(h,U,y),h+=U,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var _d={clone:Bs,merge:hn},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vs=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new K,df=new Qt,pf=new Qt,an=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wc*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,df,pf),e.subVectors(pf,df)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,Cc=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new an(Es,As,t,e);r.layers=this.layers,this.add(r);let a=new an(Es,As,t,e);a.layers=this.layers,this.add(a);let o=new an(Es,As,t,e);o.layers=this.layers,this.add(o);let l=new an(Es,As,t,e);l.layers=this.layers,this.add(l);let c=new an(Es,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,u,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ao=class extends vn{constructor(t,e,n,s,r,a,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Oi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Dn),new Cc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ra=new K,bd=new K,Md=new $t,xi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ra.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Md.getNormalMatrix(t),s=this.coplanarPoint(Ra).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new wi,no=new K,Sr=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],h=s[8],m=s[9],g=s[10],x=s[11],p=s[12],v=s[13],C=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,x-h,M-p).normalize(),n[1].setComponents(l+r,u+c,x+h,M+p).normalize(),n[2].setComponents(l+a,u+f,x+m,M+v).normalize(),n[3].setComponents(l-a,u-f,x-m,M-v).normalize(),n[4].setComponents(l-o,u-d,x-g,M-C).normalize(),e===vi)n[5].setComponents(l+o,u+d,x+g,M+C).normalize();else if(e===vo)n[5].setComponents(o,d,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<d.length;h++){let m=d[u],g=d[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,d[u]=g)}d.length=u+1;for(let h=0,m=d.length;h<m;h++){let g=d[h];i.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vi=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,u=e/l,h=[],m=[],g=[],x=[];for(let p=0;p<f;p++){let v=p*u-a;for(let C=0;C<c;C++){let M=C*d-r;m.push(M,-v,0),g.push(0,0,1),x.push(C/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let C=v+c*p,M=v+c*(p+1),T=v+1+c*(p+1),_=v+1+c*p;h.push(C,M,_),h.push(M,T,_)}this.setIndex(h),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,Sp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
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
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:wd,alphahash_pars_fragment:Td,alphamap_fragment:Ed,alphamap_pars_fragment:Ad,alphatest_fragment:Cd,alphatest_pars_fragment:Rd,aomap_fragment:Id,aomap_pars_fragment:Pd,batching_pars_vertex:Dd,batching_vertex:Ld,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:Od,bumpmap_pars_fragment:kd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:Yd,cube_uv_reflection_fragment:Zd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Jd,displacementmap_vertex:$d,emissivemap_fragment:Kd,emissivemap_pars_fragment:Qd,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:cp,fog_fragment:lp,fog_pars_fragment:fp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:_p,lights_phong_fragment:vp,lights_phong_pars_fragment:yp,lights_physical_fragment:bp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:wp,lights_fragment_end:Tp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Cp,logdepthbuf_vertex:Rp,map_fragment:Ip,map_pars_fragment:Pp,map_particle_fragment:Dp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:Fp,morphcolor_vertex:Op,morphnormal_vertex:kp,morphtarget_pars_vertex:zp,morphtarget_vertex:Bp,normal_fragment_begin:Vp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Jp,opaque_fragment:$p,packing:Kp,premultiplied_alpha_fragment:Qp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:cm,skinbase_vertex:lm,skinning_pars_vertex:fm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:vm,uv_pars_vertex:ym,uv_vertex:bm,worldpos_vertex:Mm,background_vert:Sm,background_frag:wm,backgroundCube_vert:Tm,backgroundCube_frag:Em,cube_vert:Am,cube_frag:Cm,depth_vert:Rm,depth_frag:Im,distanceRGBA_vert:Pm,distanceRGBA_frag:Dm,equirect_vert:Lm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:km,meshlambert_vert:zm,meshlambert_frag:Bm,meshmatcap_vert:Vm,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:jm,meshtoon_frag:Jm,points_vert:$m,points_frag:Km,shadow_vert:Qm,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},At={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Pn={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Pn.physical={uniforms:hn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var io={r:0,b:0,g:0},$i=new ni,i0=new ge;function s0(i,t,e,n,s,r,a){let o=new Wt(0),l=r===!0?0:1,c,f,d=null,u=0,h=null;function m(v){let C=v.isScene===!0?v.background:null;return C&&C.isTexture&&(C=(v.backgroundBlurriness>0?e:t).get(C)),C}function g(v){let C=!1,M=m(v);M===null?p(o,l):M&&M.isColor&&(p(M,1),C=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,C){let M=m(C);M&&(M.isCubeTexture||M.mapping===Wo)?(f===void 0&&(f=new Ne(new rs(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Bs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),$i.copy(C.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler($i)),f.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,(d!==M||u!==M.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ne(new Vi(2,2),new fn({name:"BackgroundMaterial",uniforms:Bs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,C){v.getRGB(io,fh(i)),n.buffers.color.setClear(io.r,io.g,io.b,C,a)}return{getClearColor:function(){return o},setClearColor:function(v,C=1){o.set(v),l=C,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:x}}function r0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,A,R,I,D){let P=!1,F=d(I,R,A);r!==F&&(r=F,c(r.object)),P=h(b,I,R,D),P&&m(b,I,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,M(b,A,R,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function d(b,A,R){let I=R.wireframe===!0,D=n[b.id];D===void 0&&(D={},n[b.id]=D);let P=D[A.id];P===void 0&&(P={},D[A.id]=P);let F=P[I];return F===void 0&&(F=u(l()),P[I]=F),F}function u(b){let A=[],R=[],I=[];for(let D=0;D<e;D++)A[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:I,object:b,attributes:{},index:null}}function h(b,A,R,I){let D=r.attributes,P=A.attributes,F=0,L=R.getAttributes();for(let U in L)if(L[U].location>=0){let E=D[U],N=P[U];if(N===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(N=b.instanceColor)),E===void 0||E.attribute!==N||N&&E.data!==N.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(b,A,R,I){let D={},P=A.attributes,F=0,L=R.getAttributes();for(let U in L)if(L[U].location>=0){let E=P[U];E===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(E=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(E=b.instanceColor));let N={};N.attribute=E,E&&E.data&&(N.data=E.data),D[U]=N,F++}r.attributes=D,r.attributesNum=F,r.index=I}function g(){let b=r.newAttributes;for(let A=0,R=b.length;A<R;A++)b[A]=0}function x(b){p(b,0)}function p(b,A){let R=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;R[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),D[b]!==A&&(i.vertexAttribDivisor(b,A),D[b]=A)}function v(){let b=r.newAttributes,A=r.enabledAttributes;for(let R=0,I=A.length;R<I;R++)A[R]!==b[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function C(b,A,R,I,D,P,F){F===!0?i.vertexAttribIPointer(b,A,R,D,P):i.vertexAttribPointer(b,A,R,I,D,P)}function M(b,A,R,I){g();let D=I.attributes,P=R.getAttributes(),F=A.defaultAttributeValues;for(let L in P){let U=P[L];if(U.location>=0){let z=D[L];if(z===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let E=z.normalized,N=z.itemSize,k=t.get(z);if(k===void 0)continue;let G=k.buffer,O=k.type,Z=k.bytesPerElement,J=O===i.INT||O===i.UNSIGNED_INT||z.gpuType===sl;if(z.isInterleavedBufferAttribute){let Q=z.data,ut=Q.stride,xt=z.offset;if(Q.isInstancedInterleavedBuffer){for(let H=0;H<U.locationSize;H++)p(U.location+H,Q.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<U.locationSize;H++)x(U.location+H);i.bindBuffer(i.ARRAY_BUFFER,G);for(let H=0;H<U.locationSize;H++)C(U.location+H,N/U.locationSize,O,E,ut*Z,(xt+N/U.locationSize*H)*Z,J)}else{if(z.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,z.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<U.locationSize;Q++)x(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Q=0;Q<U.locationSize;Q++)C(U.location+Q,N/U.locationSize,O,E,N*Z,N/U.locationSize*Q*Z,J)}}else if(F!==void 0){let E=F[L];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(U.location,E);break;case 3:i.vertexAttrib3fv(U.location,E);break;case 4:i.vertexAttrib4fv(U.location,E);break;default:i.vertexAttrib1fv(U.location,E)}}}}v()}function T(){w();for(let b in n){let A=n[b];for(let R in A){let I=A[R];for(let D in I)f(I[D].object),delete I[D];delete A[R]}delete n[b]}}function _(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let R in A){let I=A[R];for(let D in I)f(I[D].object),delete I[D];delete A[R]}delete n[b.id]}function S(b){for(let A in n){let R=n[A];if(R[b.id]===void 0)continue;let I=R[b.id];for(let D in I)f(I[D].object),delete I[D];delete R[b.id]}}function w(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function o0(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let h=0;for(let m=0;m<d;m++)h+=f[m];e.update(h,n,1)}function l(c,f,d,u){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)a(c[m],f[m],u[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=f[g]*u[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function a0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Wn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let w=S===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==bi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ti&&!w)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:M,vertexTextures:T,maxSamples:_}}function c0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let h=d.length!==0||u||n!==0||s;return s=u,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,h){let m=d.clippingPlanes,g=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!x)r?f(null):c();else{let v=r?0:n,C=v*4,M=p.clippingState||null;l.value=M,M=f(m,u,C,h);for(let T=0;T!==C;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,u,h,m){let g=d!==null?d.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=h+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let C=0,M=h;C!==g;++C,M+=4)a.copy(d[C]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function l0(i){let t=new WeakMap;function e(a,o){return o===Za?a.mapping=Fs:o===ja&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===ja)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Co=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,mf=[.125,.215,.35,.446,.526,.582],ns=20,Ia=new Co,gf=new Wt,Pa=null,Da=0,La=0,Ua=!1,Qi=(1+Math.sqrt(5))/2,Cs=1/Qi,xf=[new K(-Qi,Cs,0),new K(Qi,Cs,0),new K(-Cs,0,Qi),new K(Cs,0,Qi),new K(0,Qi,-Cs),new K(0,Qi,Cs),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Da,La),this._renderer.xr.enabled=Ua,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Cr,format:Wn,colorSpace:js,depthBuffer:!1},s=_f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=h0(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let o=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(gf),f.toneMapping=ki,f.autoClear=!1;let h=new wo({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new Ne(new rs,h),g=!1,x=t.background;x?x.isColor&&(h.color.copy(x),t.background=null,g=!0):(h.color.copy(gf),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let C=this._cubeSize;so(s,v*C,p>2?C:0,C,C),f.setRenderTarget(s),g&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;so(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xf[(s-r-1)%xf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Ne(this._lodPlanes[s],c),u=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ns-1),g=r/m,x=isFinite(r)?1+Math.floor(f*g):ns;x>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ns}`);let p=[],v=0;for(let S=0;S<ns;++S){let w=S/g,y=Math.exp(-w*w/2);p.push(y),S===0?v+=y:S<x&&(v+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:C}=this;u.dTheta.value=m,u.mipInt.value=C-n;let M=this._sizeLods[s],T=3*M*(s>C-Is?s-C+Is:0),_=4*(this._cubeSize-M);so(e,T,_,3*M,2*M),l.setRenderTarget(e),l.render(d,Ia)}};function f0(i){let t=[],e=[],n=[],s=i,r=i-Is+1+mf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Is?l=mf[a-i+Is-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*h),C=new Float32Array(x*m*h),M=new Float32Array(p*m*h);for(let _=0;_<h;_++){let S=_%3*2/3-1,w=_>2?0:-1,y=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];v.set(y,g*m*_),C.set(u,x*m*_);let b=[_,_,_,_,_,_];M.set(b,p*m*_)}let T=new Ze;T.setAttribute("position",new ln(v,g)),T.setAttribute("uv",new ln(C,x)),T.setAttribute("faceIndex",new ln(M,p)),t.push(T),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _f(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h0(i,t,e){let n=new Float32Array(ns),s=new K(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function vf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function yf(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function u0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Za||l===ja,f=l===Fs||l===Os;if(c||f){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ro(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let h=o.image;return c&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new Ro(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function d0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let g=u.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}u.removeEventListener("dispose",a),delete s[u.id];let h=r.get(u);h&&(t.remove(h),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let m in h){let g=h[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(d){let u=[],h=d.index,m=d.attributes.position,g=0;if(h!==null){let v=h.array;g=h.version;for(let C=0,M=v.length;C<M;C+=3){let T=v[C+0],_=v[C+1],S=v[C+2];u.push(T,_,_,S,S,T)}}else if(m!==void 0){let v=m.array;g=m.version;for(let C=0,M=v.length/3-1;C<M;C+=3){let T=C+0,_=C+1,S=C+2;u.push(T,_,_,S,S,T)}}else return;let x=new(ch(u)?Eo:To)(u,1);x.version=g;let p=r.get(d);p&&t.remove(p),r.set(d,x)}function f(d){let u=r.get(d);if(u){let h=d.index;h!==null&&u.version<h.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function m0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,u*a,m),e.update(h,n,m))}function f(u,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];e.update(x,n,1)}function d(u,h,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)c(u[p]/a,h[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,h,0,r,u,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=h[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function g0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x0(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==d){let y=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;h===!0&&(C=1),m===!0&&(C=2),g===!0&&(C=3);let M=o.attributes.position.count*C,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*T*4*d),S=new Mo(_,M,T,d);S.type=ti,S.needsUpdate=!0;let w=C*4;for(let b=0;b<d;b++){let A=x[b],R=p[b],I=v[b],D=M*T*4*b;for(let P=0;P<A.count;P++){let F=P*w;h===!0&&(s.fromBufferAttribute(A,P),_[D+F+0]=s.x,_[D+F+1]=s.y,_[D+F+2]=s.z,_[D+F+3]=0),m===!0&&(s.fromBufferAttribute(R,P),_[D+F+4]=s.x,_[D+F+5]=s.y,_[D+F+6]=s.z,_[D+F+7]=0),g===!0&&(s.fromBufferAttribute(I,P),_[D+F+8]=s.x,_[D+F+9]=s.y,_[D+F+10]=s.z,_[D+F+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new Qt(M,T)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Hs=class extends vn{constructor(t,e,n,s,r,a,o,l,c,f=Ds){if(f!==Ds&&f!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ds&&(n=Mi),n===void 0&&f===zs&&(n=ks),super(null,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},uh=new vn,bf=new Hs(1,1),dh=new Mo,ph=new Ac,mh=new Ao,Mf=[],Sf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Ef=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),He(e,n)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),He(e,n)}}function T0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),He(e,n)}}function E0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bf.compareFunction=ah,r=bf):r=uh,e.setTexture2D(t||r,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ph,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mh,s)}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dh,s)}function k0(i){switch(i){case 5126:return v0;case 35664:return y0;case 35665:return b0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return I0;case 36294:return P0;case 36295:return D0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function z0(i,t){i.uniform1fv(this.addr,t)}function B0(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function V0(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function H0(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function G0(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W0(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X0(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q0(i,t){i.uniform1iv(this.addr,t)}function Y0(i,t){i.uniform2iv(this.addr,t)}function Z0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function J0(i,t){i.uniform1uiv(this.addr,t)}function $0(i,t){i.uniform2uiv(this.addr,t)}function K0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function t1(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||uh,r[a])}function e1(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ph,r[a])}function n1(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mh,r[a])}function i1(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dh,r[a])}function s1(i){switch(i){case 5126:return z0;case 35664:return B0;case 35665:return V0;case 35666:return H0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return j0;case 5125:return J0;case 36294:return $0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k0(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;function Af(i,t){i.seq.push(t),i.map[t.id]=t}function r1(i,t,e){let n=i.name,s=n.length;for(Na.lastIndex=0;;){let r=Na.exec(n),a=Na.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(e,c===void 0?new Ic(o,i,t):new Pc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Dc(o),Af(e,d)),e=d}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o1=37297,a1=0;function c1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rf=new $t;function l1(i){se._getMatrix(Rf,se.workingColorSpace,i);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+c1(i.getShaderSource(t),a)}else return s}function f1(i,t){let e=l1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h1(i,t){let e;switch(t){case Fu:e="Linear";break;case Ou:e="Reinhard";break;case ku:e="Cineon";break;case zu:e="ACESFilmic";break;case Vu:e="AgX";break;case Hu:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ro=new K;function u1(){se.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),t=ro.y.toFixed(4),e=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function p1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vr(i){return i!==""}function Pf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(g1,_1)}var x1=new Map;function _1(i,t){let e=jt[t];if(e===void 0){let n=x1.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(i){return i.replace(v1,y1)}function y1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function b1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Go?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function w1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case Uu:t="ENVMAP_BLENDING_MIX";break;case Nu:t="ENVMAP_BLENDING_ADD";break}return t}function T1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=b1(e),c=M1(e),f=S1(e),d=w1(e),u=T1(e),h=d1(e),m=p1(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(x=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?jt.tonemapping_pars_fragment:"",e.toneMapping!==ki?h1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,f1("linearToOutputTexel",e.outputColorSpace),u1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=Lc(a),a=Pf(a,e),a=Df(a,e),o=Lc(o),o=Pf(o,e),o=Df(o,e),a=Lf(a),o=Lf(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=v+x+a,M=v+p+o,T=Cf(s,s.VERTEX_SHADER,C),_=Cf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,T),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(_).trim(),P=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,_);else{let L=If(s,T,"vertex"),U=If(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+L+`
`+U)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(I===""||D==="")&&(F=!1);F&&(A.diagnostics={runnable:P,programLog:R,vertexShader:{log:I,prefix:x},fragmentShader:{log:D,prefix:p}})}s.deleteShader(T),s.deleteShader(_),w=new Us(s,g),y=m1(s,g)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,o1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=_,this}var A1=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}};function C1(i,t,e,n,s,r,a){let o=new So,l=new Uc,c=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,b,A,R,I){let D=R.fog,P=I.geometry,F=y.isMeshStandardMaterial?R.environment:null,L=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),U=L&&L.mapping===Wo?L.image.height:null,z=m[y.type];y.precision!==null&&(h=s.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let E=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,N=E!==void 0?E.length:0,k=0;P.morphAttributes.position!==void 0&&(k=1),P.morphAttributes.normal!==void 0&&(k=2),P.morphAttributes.color!==void 0&&(k=3);let G,O,Z,J;if(z){let Rt=Pn[z];G=Rt.vertexShader,O=Rt.fragmentShader}else G=y.vertexShader,O=y.fragmentShader,l.update(y),Z=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);let Q=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),xt=I.isInstancedMesh===!0,H=I.isBatchedMesh===!0,tt=!!y.map,it=!!y.matcap,ot=!!L,W=!!y.aoMap,It=!!y.lightMap,St=!!y.bumpMap,wt=!!y.normalMap,at=!!y.displacementMap,bt=!!y.emissiveMap,mt=!!y.metalnessMap,X=!!y.roughnessMap,B=y.anisotropy>0,st=y.clearcoat>0,pt=y.dispersion>0,gt=y.iridescence>0,dt=y.sheen>0,kt=y.transmission>0,Et=B&&!!y.anisotropyMap,Lt=st&&!!y.clearcoatMap,ne=st&&!!y.clearcoatNormalMap,_t=st&&!!y.clearcoatRoughnessMap,Ut=gt&&!!y.iridescenceMap,zt=gt&&!!y.iridescenceThicknessMap,Nt=dt&&!!y.sheenColorMap,Pt=dt&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,qt=!!y.specularColorMap,ce=!!y.specularIntensityMap,$=kt&&!!y.transmissionMap,q=kt&&!!y.thicknessMap,Y=!!y.gradientMap,j=!!y.alphaMap,rt=y.alphaTest>0,ht=!!y.alphaHash,yt=!!y.extensions,Ot=ki;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let Ct={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:O,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:H,batchingColor:H&&I._colorsTexture!==null,instancing:xt,instancingColor:xt&&I.instanceColor!==null,instancingMorph:xt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:js,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:it,envMap:ot,envMapMode:ot&&L.mapping,envMapCubeUVHeight:U,aoMap:W,lightMap:It,bumpMap:St,normalMap:wt,displacementMap:u&&at,emissiveMap:bt,normalMapObjectSpace:wt&&y.normalMapType===qu,normalMapTangentSpace:wt&&y.normalMapType===oh,metalnessMap:mt,roughnessMap:X,anisotropy:B,anisotropyMap:Et,clearcoat:st,clearcoatMap:Lt,clearcoatNormalMap:ne,clearcoatRoughnessMap:_t,dispersion:pt,iridescence:gt,iridescenceMap:Ut,iridescenceThicknessMap:zt,sheen:dt,sheenColorMap:Nt,sheenRoughnessMap:Pt,specularMap:Kt,specularColorMap:qt,specularIntensityMap:ce,transmission:kt,transmissionMap:$,thicknessMap:q,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Ps&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:rt,alphaHash:ht,combine:y.combine,mapUv:tt&&g(y.map.channel),aoMapUv:W&&g(y.aoMap.channel),lightMapUv:It&&g(y.lightMap.channel),bumpMapUv:St&&g(y.bumpMap.channel),normalMapUv:wt&&g(y.normalMap.channel),displacementMapUv:at&&g(y.displacementMap.channel),emissiveMapUv:bt&&g(y.emissiveMap.channel),metalnessMapUv:mt&&g(y.metalnessMap.channel),roughnessMapUv:X&&g(y.roughnessMap.channel),anisotropyMapUv:Et&&g(y.anisotropyMap.channel),clearcoatMapUv:Lt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(y.sheenRoughnessMap.channel),specularMapUv:Kt&&g(y.specularMap.channel),specularColorMapUv:qt&&g(y.specularColorMap.channel),specularIntensityMapUv:ce&&g(y.specularIntensityMap.channel),transmissionMapUv:$&&g(y.transmissionMap.channel),thicknessMapUv:q&&g(y.thicknessMap.channel),alphaMapUv:j&&g(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(wt||B),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(tt||j),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ut,skinning:I.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:k,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gn,flipSided:y.side===cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:yt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&y.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)b.push(A),b.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(b,y),C(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function C(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){let b=m[y.type],A;if(b){let R=Pn[b];A=_d.clone(R.uniforms)}else A=y.uniforms;return A}function T(y,b){let A;for(let R=0,I=f.length;R<I;R++){let D=f[R];if(D.cacheKey===b){A=D,++A.usedTimes;break}}return A===void 0&&(A=new E1(i,b,y,r),f.push(A)),A}function _(y){if(--y.usedTimes===0){let b=f.indexOf(y);f[b]=f[f.length-1],f.pop(),y.destroy()}}function S(y){l.remove(y)}function w(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:S,programs:f,dispose:w}}function R1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,h,m,g,x){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:h,groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=h,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=g,p.group=x),t++,p}function o(d,u,h,m,g,x){let p=a(d,u,h,m,g,x);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(d,u,h,m,g,x){let p=a(d,u,h,m,g,x);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||I1),n.length>1&&n.sort(u||Nf),s.length>1&&s.sort(u||Nf)}function f(){for(let d=t,u=i.length;d<u;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function P1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Wt};break;case"SpotLight":e={position:new K,direction:new K,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function L1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U1=0;function N1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F1(i){let t=new D1,e=L1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new ge,a=new ge;function o(c){let f=0,d=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let h=0,m=0,g=0,x=0,p=0,v=0,C=0,M=0,T=0,_=0,S=0;c.sort(N1);for(let y=0,b=c.length;y<b;y++){let A=c[y],R=A.color,I=A.intensity,D=A.distance,P=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=R.r*I,d+=R.g*I,u+=R.b*I;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],I);S++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.directionalShadow[h]=U,n.directionalShadowMap[h]=P,n.directionalShadowMatrix[h]=A.shadow.matrix,v++}n.directional[h]=F,h++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(R).multiplyScalar(I),F.distance=D,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[g]=F;let L=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,L.updateMatrices(A),A.castShadow&&_++),n.spotLightMatrix[g]=L.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.spotShadow[g]=U,n.spotShadowMap[g]=P,M++}g++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(R).multiplyScalar(I),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=F,x++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let L=A.shadow,U=e.get(A);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=A.shadow.matrix,C++}n.point[m]=F,m++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(I),F.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;let w=n.hash;(w.directionalLength!==h||w.pointLength!==m||w.spotLength!==g||w.rectAreaLength!==x||w.hemiLength!==p||w.numDirectionalShadows!==v||w.numPointShadows!==C||w.numSpotShadows!==M||w.numSpotMaps!==T||w.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=M+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=S,w.directionalLength=h,w.pointLength=m,w.spotLength=g,w.rectAreaLength=x,w.hemiLength=p,w.numDirectionalShadows=v,w.numPointShadows=C,w.numSpotShadows=M,w.numSpotMaps=T,w.numLightProbes=S,n.version=U1++)}function l(c,f){let d=0,u=0,h=0,m=0,g=0,x=f.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let C=c[p];if(C.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(C.isSpotLight){let M=n.spot[h];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),h++}else if(C.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(C.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(C.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),u++}else if(C.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new F1(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function O1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fc=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oc=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,t,e){let n=new Sr,s=new Qt,r=new Qt,a=new me,o=new Fc({depthPacking:Xu}),l=new Oc,c={},f=e.maxTextureSize,d={[zi]:cn,[cn]:zi,[Gn]:Gn},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:k1,fragmentShader:z1}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ne(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let p=this.type;this.render=function(_,S,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Oi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=p!==gi&&this.type===gi,D=p===gi&&this.type!==gi;for(let P=0,F=_.length;P<F;P++){let L=_[P],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();if(s.multiply(z),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/z.y),s.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||I===!0||D===!0){let N=this.type!==gi?{minFilter:wn,magFilter:wn}:{};U.map!==null&&U.map.dispose(),U.map=new Xn(s.x,s.y,N),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let E=U.getViewportCount();for(let N=0;N<E;N++){let k=U.getViewport(N);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),R.viewport(a),U.updateMatrices(L,N),n=U.getFrustum(),M(S,w,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===gi&&v(U,w),U.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(y,b,A)};function v(_,S){let w=t.update(g);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,h.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Xn(s.x,s.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(S,null,w,u,g,null),h.uniforms.shadow_pass.value=_.mapPass.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(S,null,w,h,g,null)}function C(_,S,w,y){let b=null,A=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)b=A;else if(b=w.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let R=b.uuid,I=S.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let P=D[I];P===void 0&&(P=b.clone(),D[I]=P,S.addEventListener("dispose",T)),b=P}if(b.visible=S.visible,b.wireframe=S.wireframe,y===gi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:d[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=w}return b}function M(_,S,w,y,b){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===gi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let I=t.update(_),D=_.material;if(Array.isArray(D)){let P=I.groups;for(let F=0,L=P.length;F<L;F++){let U=P[F],z=D[U.materialIndex];if(z&&z.visible){let E=C(_,z,y,b);_.onBeforeShadow(i,_,S,w,I,E,U),i.renderBufferDirect(w,null,I,E,_,U),_.onAfterShadow(i,_,S,w,I,E,U)}}}else if(D.visible){let P=C(_,D,y,b);_.onBeforeShadow(i,_,S,w,I,P,null),i.renderBufferDirect(w,null,I,P,_,null),_.onAfterShadow(i,_,S,w,I,P,null)}}let R=_.children;for(let I=0,D=R.length;I<D;I++)M(R[I],S,w,y,b)}function T(_){_.target.removeEventListener("dispose",T);for(let w in c){let y=c[w],b=_.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var V1={[Va]:Ha,[Ga]:qa,[Wa]:Ya,[Ns]:Xa,[Ha]:Va,[qa]:Ga,[Ya]:Wa,[Xa]:Ns};function H1(i,t){function e(){let $=!1,q=new me,Y=null,j=new me(0,0,0,0);return{setMask:function(rt){Y!==rt&&!$&&(i.colorMask(rt,rt,rt,rt),Y=rt)},setLocked:function(rt){$=rt},setClear:function(rt,ht,yt,Ot,Ct){Ct===!0&&(rt*=Ot,ht*=Ot,yt*=Ot),q.set(rt,ht,yt,Ot),j.equals(q)===!1&&(i.clearColor(rt,ht,yt,Ot),j.copy(q))},reset:function(){$=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let $=!1,q=!1,Y=null,j=null,rt=null;return{setReversed:function(ht){if(q!==ht){let yt=t.get("EXT_clip_control");q?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT);let Ot=rt;rt=null,this.setClear(Ot)}q=ht},getReversed:function(){return q},setTest:function(ht){ht?Q(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ht){Y!==ht&&!$&&(i.depthMask(ht),Y=ht)},setFunc:function(ht){if(q&&(ht=V1[ht]),j!==ht){switch(ht){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ht}},setLocked:function(ht){$=ht},setClear:function(ht){rt!==ht&&(q&&(ht=1-ht),i.clearDepth(ht),rt=ht)},reset:function(){$=!1,Y=null,j=null,rt=null,q=!1}}}function s(){let $=!1,q=null,Y=null,j=null,rt=null,ht=null,yt=null,Ot=null,Ct=null;return{setTest:function(Rt){$||(Rt?Q(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Rt){q!==Rt&&!$&&(i.stencilMask(Rt),q=Rt)},setFunc:function(Rt,Tt,Ft){(Y!==Rt||j!==Tt||rt!==Ft)&&(i.stencilFunc(Rt,Tt,Ft),Y=Rt,j=Tt,rt=Ft)},setOp:function(Rt,Tt,Ft){(ht!==Rt||yt!==Tt||Ot!==Ft)&&(i.stencilOp(Rt,Tt,Ft),ht=Rt,yt=Tt,Ot=Ft)},setLocked:function(Rt){$=Rt},setClear:function(Rt){Ct!==Rt&&(i.clearStencil(Rt),Ct=Rt)},reset:function(){$=!1,q=null,Y=null,j=null,rt=null,ht=null,yt=null,Ot=null,Ct=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,h=[],m=null,g=!1,x=null,p=null,v=null,C=null,M=null,T=null,_=null,S=new Wt(0,0,0),w=0,y=!1,b=null,A=null,R=null,I=null,D=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,L=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=L>=2);let z=null,E={},N=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),G=new me().fromArray(N),O=new me().fromArray(k);function Z($,q,Y,j){let rt=new Uint8Array(4),ht=i.createTexture();i.bindTexture($,ht),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<Y;yt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(q+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return ht}let J={};J[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ns),St(!1),wt(kl),Q(i.CULL_FACE),W(Oi);function Q($){f[$]!==!0&&(i.enable($),f[$]=!0)}function ut($){f[$]!==!1&&(i.disable($),f[$]=!1)}function xt($,q){return d[$]!==q?(i.bindFramebuffer($,q),d[$]=q,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=q),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=q),!0):!1}function H($,q){let Y=h,j=!1;if($){Y=u.get(q),Y===void 0&&(Y=[],u.set(q,Y));let rt=$.textures;if(Y.length!==rt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,yt=rt.length;ht<yt;ht++)Y[ht]=i.COLOR_ATTACHMENT0+ht;Y.length=rt.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function tt($){return m!==$?(i.useProgram($),m=$,!0):!1}let it={[ts]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};it[vu]=i.MIN,it[yu]=i.MAX;let ot={[bu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Au]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function W($,q,Y,j,rt,ht,yt,Ot,Ct,Rt){if($===Oi){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),$!==gu){if($!==x||Rt!==y){if((p!==ts||M!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,M=ts),Rt)switch($){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFunc(i.ONE,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,C=null,T=null,_=null,S.set(0,0,0),w=0,x=$,y=Rt}return}rt=rt||q,ht=ht||Y,yt=yt||j,(q!==p||rt!==M)&&(i.blendEquationSeparate(it[q],it[rt]),p=q,M=rt),(Y!==v||j!==C||ht!==T||yt!==_)&&(i.blendFuncSeparate(ot[Y],ot[j],ot[ht],ot[yt]),v=Y,C=j,T=ht,_=yt),(Ot.equals(S)===!1||Ct!==w)&&(i.blendColor(Ot.r,Ot.g,Ot.b,Ct),S.copy(Ot),w=Ct),x=$,y=!1}function It($,q){$.side===Gn?ut(i.CULL_FACE):Q(i.CULL_FACE);let Y=$.side===cn;q&&(Y=!Y),St(Y),$.blending===Ps&&$.transparent===!1?W(Oi):W($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let j=$.stencilWrite;o.setTest(j),j&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),bt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function St($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function wt($){$!==du?(Q(i.CULL_FACE),$!==A&&($===kl?i.cullFace(i.BACK):$===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),A=$}function at($){$!==R&&(F&&i.lineWidth($),R=$)}function bt($,q,Y){$?(Q(i.POLYGON_OFFSET_FILL),(I!==q||D!==Y)&&(i.polygonOffset(q,Y),I=q,D=Y)):ut(i.POLYGON_OFFSET_FILL)}function mt($){$?Q(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function X($){$===void 0&&($=i.TEXTURE0+P-1),z!==$&&(i.activeTexture($),z=$)}function B($,q,Y){Y===void 0&&(z===null?Y=i.TEXTURE0+P-1:Y=z);let j=E[Y];j===void 0&&(j={type:void 0,texture:void 0},E[Y]=j),(j.type!==$||j.texture!==q)&&(z!==Y&&(i.activeTexture(Y),z=Y),i.bindTexture($,q||J[$]),j.type=$,j.texture=q)}function st(){let $=E[z];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt($){G.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),G.copy($))}function Pt($){O.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),O.copy($))}function Kt($,q){let Y=c.get(q);Y===void 0&&(Y=new WeakMap,c.set(q,Y));let j=Y.get($);j===void 0&&(j=i.getUniformBlockIndex(q,$.name),Y.set($,j))}function qt($,q){let j=c.get(q).get($);l.get(q)!==j&&(i.uniformBlockBinding(q,j,$.__bindingPointIndex),l.set(q,j))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},z=null,E={},d={},u=new WeakMap,h=[],m=null,g=!1,x=null,p=null,v=null,C=null,M=null,T=null,_=null,S=new Wt(0,0,0),w=0,y=!1,b=null,A=null,R=null,I=null,D=null,G.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ut,bindFramebuffer:xt,drawBuffers:H,useProgram:tt,setBlending:W,setMaterial:It,setFlipSided:St,setCullFace:wt,setLineWidth:at,setPolygonOffset:bt,setScissorTest:mt,activeTexture:X,bindTexture:B,unbindTexture:st,compressedTexImage2D:pt,compressedTexImage3D:gt,texImage2D:Ut,texImage3D:zt,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:ne,texStorage3D:_t,texSubImage2D:dt,texSubImage3D:kt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Lt,scissor:Nt,viewport:Pt,reset:ce}}function kf(i,t,e,n){let s=G1(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case al:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case uo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tc:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xo:case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rh:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(i){switch(i){case bi:case $f:return{byteLength:1,components:1};case br:case Kf:case Cr:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Mi:case sl:case ti:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,f=new WeakMap,d,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(X,B){return h?new OffscreenCanvas(X,B):yo("canvas")}function g(X,B,st){let pt=1,gt=mt(X);if((gt.width>st||gt.height>st)&&(pt=st/Math.max(gt.width,gt.height)),pt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let dt=Math.floor(pt*gt.width),kt=Math.floor(pt*gt.height);d===void 0&&(d=m(dt,kt));let Et=B?m(dt,kt):d;return Et.width=dt,Et.height=kt,Et.getContext("2d").drawImage(X,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+dt+"x"+kt+")."),Et}else return"data"in X&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),X;return X}function x(X){return X.generateMipmaps}function p(X){i.generateMipmap(X)}function v(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(X,B,st,pt,gt=!1){if(X!==null){if(i[X]!==void 0)return i[X];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let dt=B;if(B===i.RED&&(st===i.FLOAT&&(dt=i.R32F),st===i.HALF_FLOAT&&(dt=i.R16F),st===i.UNSIGNED_BYTE&&(dt=i.R8)),B===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.R8UI),st===i.UNSIGNED_SHORT&&(dt=i.R16UI),st===i.UNSIGNED_INT&&(dt=i.R32UI),st===i.BYTE&&(dt=i.R8I),st===i.SHORT&&(dt=i.R16I),st===i.INT&&(dt=i.R32I)),B===i.RG&&(st===i.FLOAT&&(dt=i.RG32F),st===i.HALF_FLOAT&&(dt=i.RG16F),st===i.UNSIGNED_BYTE&&(dt=i.RG8)),B===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RG8UI),st===i.UNSIGNED_SHORT&&(dt=i.RG16UI),st===i.UNSIGNED_INT&&(dt=i.RG32UI),st===i.BYTE&&(dt=i.RG8I),st===i.SHORT&&(dt=i.RG16I),st===i.INT&&(dt=i.RG32I)),B===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),st===i.UNSIGNED_INT&&(dt=i.RGB32UI),st===i.BYTE&&(dt=i.RGB8I),st===i.SHORT&&(dt=i.RGB16I),st===i.INT&&(dt=i.RGB32I)),B===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),st===i.UNSIGNED_INT&&(dt=i.RGBA32UI),st===i.BYTE&&(dt=i.RGBA8I),st===i.SHORT&&(dt=i.RGBA16I),st===i.INT&&(dt=i.RGBA32I)),B===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),B===i.RGBA){let kt=gt?Xo:se.getTransfer(pt);st===i.FLOAT&&(dt=i.RGBA32F),st===i.HALF_FLOAT&&(dt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(dt=kt===pe?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(X,B){let st;return X?B===null||B===Mi||B===ks?st=i.DEPTH24_STENCIL8:B===ti?st=i.DEPTH32F_STENCIL8:B===br&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Mi||B===ks?st=i.DEPTH_COMPONENT24:B===ti?st=i.DEPTH_COMPONENT32F:B===br&&(st=i.DEPTH_COMPONENT16),st}function T(X,B){return x(X)===!0||X.isFramebufferTexture&&X.minFilter!==wn&&X.minFilter!==Dn?Math.log2(Math.max(B.width,B.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?B.mipmaps.length:1}function _(X){let B=X.target;B.removeEventListener("dispose",_),w(B),B.isVideoTexture&&f.delete(B)}function S(X){let B=X.target;B.removeEventListener("dispose",S),b(B)}function w(X){let B=n.get(X);if(B.__webglInit===void 0)return;let st=X.source,pt=u.get(st);if(pt){let gt=pt[B.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&y(X),Object.keys(pt).length===0&&u.delete(st)}n.remove(X)}function y(X){let B=n.get(X);i.deleteTexture(B.__webglTexture);let st=X.source,pt=u.get(st);delete pt[B.__cacheKey],a.memory.textures--}function b(X){let B=n.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),n.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(B.__webglFramebuffer[pt]))for(let gt=0;gt<B.__webglFramebuffer[pt].length;gt++)i.deleteFramebuffer(B.__webglFramebuffer[pt][gt]);else i.deleteFramebuffer(B.__webglFramebuffer[pt]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[pt])}else{if(Array.isArray(B.__webglFramebuffer))for(let pt=0;pt<B.__webglFramebuffer.length;pt++)i.deleteFramebuffer(B.__webglFramebuffer[pt]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let pt=0;pt<B.__webglColorRenderbuffer.length;pt++)B.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[pt]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let st=X.textures;for(let pt=0,gt=st.length;pt<gt;pt++){let dt=n.get(st[pt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(st[pt])}n.remove(X)}let A=0;function R(){A=0}function I(){let X=A;return X>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+X+" texture units while this GPU supports only "+s.maxTextures),A+=1,X}function D(X){let B=[];return B.push(X.wrapS),B.push(X.wrapT),B.push(X.wrapR||0),B.push(X.magFilter),B.push(X.minFilter),B.push(X.anisotropy),B.push(X.internalFormat),B.push(X.format),B.push(X.type),B.push(X.generateMipmaps),B.push(X.premultiplyAlpha),B.push(X.flipY),B.push(X.unpackAlignment),B.push(X.colorSpace),B.join()}function P(X,B){let st=n.get(X);if(X.isVideoTexture&&at(X),X.isRenderTargetTexture===!1&&X.version>0&&st.__version!==X.version){let pt=X.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(st,X,B);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+B)}function F(X,B){let st=n.get(X);if(X.version>0&&st.__version!==X.version){O(st,X,B);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+B)}function L(X,B){let st=n.get(X);if(X.version>0&&st.__version!==X.version){O(st,X,B);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+B)}function U(X,B){let st=n.get(X);if(X.version>0&&st.__version!==X.version){Z(st,X,B);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+B)}let z={[ss]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},E={[wn]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},N={[Yu]:i.NEVER,[Qu]:i.ALWAYS,[Zu]:i.LESS,[ah]:i.LEQUAL,[ju]:i.EQUAL,[Ku]:i.GEQUAL,[Ju]:i.GREATER,[$u]:i.NOTEQUAL};function k(X,B){if(B.type===ti&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===Dn||B.magFilter===oa||B.magFilter===zr||B.magFilter===_i||B.minFilter===Dn||B.minFilter===oa||B.minFilter===zr||B.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(X,i.TEXTURE_WRAP_S,z[B.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,z[B.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,z[B.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,E[B.magFilter]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,E[B.minFilter]),B.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,N[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===wn||B.minFilter!==zr&&B.minFilter!==_i||B.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function G(X,B){let st=!1;X.__webglInit===void 0&&(X.__webglInit=!0,B.addEventListener("dispose",_));let pt=B.source,gt=u.get(pt);gt===void 0&&(gt={},u.set(pt,gt));let dt=D(B);if(dt!==X.__cacheKey){gt[dt]===void 0&&(gt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),gt[dt].usedTimes++;let kt=gt[X.__cacheKey];kt!==void 0&&(gt[X.__cacheKey].usedTimes--,kt.usedTimes===0&&y(B)),X.__cacheKey=dt,X.__webglTexture=gt[dt].texture}return st}function O(X,B,st){let pt=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(pt=i.TEXTURE_3D);let gt=G(X,B),dt=B.source;e.bindTexture(pt,X.__webglTexture,i.TEXTURE0+st);let kt=n.get(dt);if(dt.version!==kt.__version||gt===!0){e.activeTexture(i.TEXTURE0+st);let Et=se.getPrimaries(se.workingColorSpace),Lt=B.colorSpace===Fi?null:se.getPrimaries(B.colorSpace),ne=B.colorSpace===Fi||Et===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _t=g(B.image,!1,s.maxTextureSize);_t=bt(B,_t);let Ut=r.convert(B.format,B.colorSpace),zt=r.convert(B.type),Nt=C(B.internalFormat,Ut,zt,B.colorSpace,B.isVideoTexture);k(pt,B);let Pt,Kt=B.mipmaps,qt=B.isVideoTexture!==!0,ce=kt.__version===void 0||gt===!0,$=dt.dataReady,q=T(B,_t);if(B.isDepthTexture)Nt=M(B.format===zs,B.type),ce&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Nt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,Ut,zt,null));else if(B.isDataTexture)if(Kt.length>0){qt&&ce&&e.texStorage2D(i.TEXTURE_2D,q,Nt,Kt[0].width,Kt[0].height);for(let Y=0,j=Kt.length;Y<j;Y++)Pt=Kt[Y],qt?$&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ut,zt,Pt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,Pt.width,Pt.height,0,Ut,zt,Pt.data);B.generateMipmaps=!1}else qt?(ce&&e.texStorage2D(i.TEXTURE_2D,q,Nt,_t.width,_t.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ut,zt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,_t.width,_t.height,0,Ut,zt,_t.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){qt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,q,Nt,Kt[0].width,Kt[0].height,_t.depth);for(let Y=0,j=Kt.length;Y<j;Y++)if(Pt=Kt[Y],B.format!==Wn)if(Ut!==null)if(qt){if($)if(B.layerUpdates.size>0){let rt=kf(Pt.width,Pt.height,B.format,B.type);for(let ht of B.layerUpdates){let yt=Pt.data.subarray(ht*rt/Pt.data.BYTES_PER_ELEMENT,(ht+1)*rt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ht,Pt.width,Pt.height,1,Ut,yt)}B.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,_t.depth,Ut,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,Pt.width,Pt.height,_t.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Pt.width,Pt.height,_t.depth,Ut,zt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,Pt.width,Pt.height,_t.depth,0,Ut,zt,Pt.data)}else{qt&&ce&&e.texStorage2D(i.TEXTURE_2D,q,Nt,Kt[0].width,Kt[0].height);for(let Y=0,j=Kt.length;Y<j;Y++)Pt=Kt[Y],B.format!==Wn?Ut!==null?qt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ut,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Nt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?$&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Pt.width,Pt.height,Ut,zt,Pt.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,Pt.width,Pt.height,0,Ut,zt,Pt.data)}else if(B.isDataArrayTexture)if(qt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,q,Nt,_t.width,_t.height,_t.depth),$)if(B.layerUpdates.size>0){let Y=kf(_t.width,_t.height,B.format,B.type);for(let j of B.layerUpdates){let rt=_t.data.subarray(j*Y/_t.data.BYTES_PER_ELEMENT,(j+1)*Y/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,_t.width,_t.height,1,Ut,zt,rt)}B.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ut,zt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,_t.width,_t.height,_t.depth,0,Ut,zt,_t.data);else if(B.isData3DTexture)qt?(ce&&e.texStorage3D(i.TEXTURE_3D,q,Nt,_t.width,_t.height,_t.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ut,zt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,_t.width,_t.height,_t.depth,0,Ut,zt,_t.data);else if(B.isFramebufferTexture){if(ce)if(qt)e.texStorage2D(i.TEXTURE_2D,q,Nt,_t.width,_t.height);else{let Y=_t.width,j=_t.height;for(let rt=0;rt<q;rt++)e.texImage2D(i.TEXTURE_2D,rt,Nt,Y,j,0,Ut,zt,null),Y>>=1,j>>=1}}else if(Kt.length>0){if(qt&&ce){let Y=mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,q,Nt,Y.width,Y.height)}for(let Y=0,j=Kt.length;Y<j;Y++)Pt=Kt[Y],qt?$&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ut,zt,Pt):e.texImage2D(i.TEXTURE_2D,Y,Nt,Ut,zt,Pt);B.generateMipmaps=!1}else if(qt){if(ce){let Y=mt(_t);e.texStorage2D(i.TEXTURE_2D,q,Nt,Y.width,Y.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,zt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Ut,zt,_t);x(B)&&p(pt),kt.__version=dt.version,B.onUpdate&&B.onUpdate(B)}X.__version=B.version}function Z(X,B,st){if(B.image.length!==6)return;let pt=G(X,B),gt=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+st);let dt=n.get(gt);if(gt.version!==dt.__version||pt===!0){e.activeTexture(i.TEXTURE0+st);let kt=se.getPrimaries(se.workingColorSpace),Et=B.colorSpace===Fi?null:se.getPrimaries(B.colorSpace),Lt=B.colorSpace===Fi||kt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ne=B.isCompressedTexture||B.image[0].isCompressedTexture,_t=B.image[0]&&B.image[0].isDataTexture,Ut=[];for(let j=0;j<6;j++)!ne&&!_t?Ut[j]=g(B.image[j],!0,s.maxCubemapSize):Ut[j]=_t?B.image[j].image:B.image[j],Ut[j]=bt(B,Ut[j]);let zt=Ut[0],Nt=r.convert(B.format,B.colorSpace),Pt=r.convert(B.type),Kt=C(B.internalFormat,Nt,Pt,B.colorSpace),qt=B.isVideoTexture!==!0,ce=dt.__version===void 0||pt===!0,$=gt.dataReady,q=T(B,zt);k(i.TEXTURE_CUBE_MAP,B);let Y;if(ne){qt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Kt,zt.width,zt.height);for(let j=0;j<6;j++){Y=Ut[j].mipmaps;for(let rt=0;rt<Y.length;rt++){let ht=Y[rt];B.format!==Wn?Nt!==null?qt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt,0,0,ht.width,ht.height,Nt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt,Kt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt,0,0,ht.width,ht.height,Nt,Pt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt,Kt,ht.width,ht.height,0,Nt,Pt,ht.data)}}}else{if(Y=B.mipmaps,qt&&ce){Y.length>0&&q++;let j=mt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Kt,j.width,j.height)}for(let j=0;j<6;j++)if(_t){qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut[j].width,Ut[j].height,Nt,Pt,Ut[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,Ut[j].width,Ut[j].height,0,Nt,Pt,Ut[j].data);for(let rt=0;rt<Y.length;rt++){let yt=Y[rt].image[j].image;qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt+1,0,0,yt.width,yt.height,Nt,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt+1,Kt,yt.width,yt.height,0,Nt,Pt,yt.data)}}else{qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Nt,Pt,Ut[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Kt,Nt,Pt,Ut[j]);for(let rt=0;rt<Y.length;rt++){let ht=Y[rt];qt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt+1,0,0,Nt,Pt,ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt+1,Kt,Nt,Pt,ht.image[j])}}}x(B)&&p(i.TEXTURE_CUBE_MAP),dt.__version=gt.version,B.onUpdate&&B.onUpdate(B)}X.__version=B.version}function J(X,B,st,pt,gt,dt){let kt=r.convert(st.format,st.colorSpace),Et=r.convert(st.type),Lt=C(st.internalFormat,kt,Et,st.colorSpace),ne=n.get(B),_t=n.get(st);if(_t.__renderTarget=B,!ne.__hasExternalTextures){let Ut=Math.max(1,B.width>>dt),zt=Math.max(1,B.height>>dt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,dt,Lt,Ut,zt,B.depth,0,kt,Et,null):e.texImage2D(gt,dt,Lt,Ut,zt,0,kt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),wt(B)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,gt,_t.__webglTexture,0,St(B)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,gt,_t.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(X,B,st){if(i.bindRenderbuffer(i.RENDERBUFFER,X),B.depthBuffer){let pt=B.depthTexture,gt=pt&&pt.isDepthTexture?pt.type:null,dt=M(B.stencilBuffer,gt),kt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=St(B);wt(B)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,dt,B.width,B.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,dt,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,dt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,X)}else{let pt=B.textures;for(let gt=0;gt<pt.length;gt++){let dt=pt[gt],kt=r.convert(dt.format,dt.colorSpace),Et=r.convert(dt.type),Lt=C(dt.internalFormat,kt,Et,dt.colorSpace),ne=St(B);st&&wt(B)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Lt,B.width,B.height):wt(B)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Lt,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(X,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(B.depthTexture);pt.__renderTarget=B,(!pt.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),P(B.depthTexture,0);let gt=pt.__webglTexture,dt=St(B);if(B.depthTexture.format===Ds)wt(B)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(B.depthTexture.format===zs)wt(B)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function xt(X){let B=n.get(X),st=X.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==X.depthTexture){let pt=X.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),pt){let gt=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,pt.removeEventListener("dispose",gt)};pt.addEventListener("dispose",gt),B.__depthDisposeCallback=gt}B.__boundDepthTexture=pt}if(X.depthTexture&&!B.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ut(B.__webglFramebuffer,X)}else if(st){B.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[pt]),B.__webglDepthbuffer[pt]===void 0)B.__webglDepthbuffer[pt]=i.createRenderbuffer(),Q(B.__webglDepthbuffer[pt],X,!1);else{let gt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=B.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Q(B.__webglDepthbuffer,X,!1);else{let pt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(X,B,st){let pt=n.get(X);B!==void 0&&J(pt.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&xt(X)}function tt(X){let B=X.texture,st=n.get(X),pt=n.get(B);X.addEventListener("dispose",S);let gt=X.textures,dt=X.isWebGLCubeRenderTarget===!0,kt=gt.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=B.version,a.memory.textures++),dt){st.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(B.mipmaps&&B.mipmaps.length>0){st.__webglFramebuffer[Et]=[];for(let Lt=0;Lt<B.mipmaps.length;Lt++)st.__webglFramebuffer[Et][Lt]=i.createFramebuffer()}else st.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){st.__webglFramebuffer=[];for(let Et=0;Et<B.mipmaps.length;Et++)st.__webglFramebuffer[Et]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Et=0,Lt=gt.length;Et<Lt;Et++){let ne=n.get(gt[Et]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(X.samples>0&&wt(X)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Et=0;Et<gt.length;Et++){let Lt=gt[Et];st.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[Et]);let ne=r.convert(Lt.format,Lt.colorSpace),_t=r.convert(Lt.type),Ut=C(Lt.internalFormat,ne,_t,Lt.colorSpace,X.isXRRenderTarget===!0),zt=St(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ut,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,st.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(st.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),k(i.TEXTURE_CUBE_MAP,B);for(let Et=0;Et<6;Et++)if(B.mipmaps&&B.mipmaps.length>0)for(let Lt=0;Lt<B.mipmaps.length;Lt++)J(st.__webglFramebuffer[Et][Lt],X,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Lt);else J(st.__webglFramebuffer[Et],X,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(B)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Et=0,Lt=gt.length;Et<Lt;Et++){let ne=gt[Et],_t=n.get(ne);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),k(i.TEXTURE_2D,ne),J(st.__webglFramebuffer,X,ne,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),x(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Et=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,pt.__webglTexture),k(Et,B),B.mipmaps&&B.mipmaps.length>0)for(let Lt=0;Lt<B.mipmaps.length;Lt++)J(st.__webglFramebuffer[Lt],X,B,i.COLOR_ATTACHMENT0,Et,Lt);else J(st.__webglFramebuffer,X,B,i.COLOR_ATTACHMENT0,Et,0);x(B)&&p(Et),e.unbindTexture()}X.depthBuffer&&xt(X)}function it(X){let B=X.textures;for(let st=0,pt=B.length;st<pt;st++){let gt=B[st];if(x(gt)){let dt=v(X),kt=n.get(gt).__webglTexture;e.bindTexture(dt,kt),p(dt),e.unbindTexture()}}}let ot=[],W=[];function It(X){if(X.samples>0){if(wt(X)===!1){let B=X.textures,st=X.width,pt=X.height,gt=i.COLOR_BUFFER_BIT,dt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(X),Et=B.length>1;if(Et)for(let Lt=0;Lt<B.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Lt=0;Lt<B.length;Lt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let ne=n.get(B[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,st,pt,0,0,st,pt,gt,i.NEAREST),l===!0&&(ot.length=0,W.length=0,ot.push(i.COLOR_ATTACHMENT0+Lt),X.depthBuffer&&X.resolveDepthBuffer===!1&&(ot.push(dt),W.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Lt=0;Lt<B.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Lt]);let ne=n.get(B[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.resolveDepthBuffer===!1&&l){let B=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function St(X){return Math.min(s.maxSamples,X.samples)}function wt(X){let B=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function at(X){let B=a.render.frame;f.get(X)!==B&&(f.set(X,B),X.update())}function bt(X,B){let st=X.colorSpace,pt=X.format,gt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||st!==js&&st!==Fi&&(se.getTransfer(st)===pe?(pt!==Wn||gt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),B}function mt(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=H,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=wt}function X1(i,t){function e(n,s=Fi){let r,a=se.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$f)return i.BYTE;if(n===Kf)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===Wn)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===uo||n===po||n===mo||n===go)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===fc||n===hc||n===uc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===yc||n===bc||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},le=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},q1={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&u>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:Y1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,h=null,m=null,g=new zc,x=e.getContextAttributes(),p=null,v=null,C=[],M=[],T=new Qt,_=null,S=new an;S.viewport=new me;let w=new an;w.viewport=new me;let y=[S,w],b=new kc,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=C[O];return Z===void 0&&(Z=new yr,C[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=C[O];return Z===void 0&&(Z=new yr,C[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=C[O];return Z===void 0&&(Z=new yr,C[O]=Z),Z.getHandSpace()};function I(O){let Z=M.indexOf(O.inputSource);if(Z===-1)return;let J=C[Z];J!==void 0&&(J.update(O.inputSource,O.frame,c||a),J.dispatchEvent({type:O.type,data:O.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",P);for(let O=0;O<C.length;O++){let Z=M[O];Z!==null&&(M[O]=null,C[O].disconnect(Z))}A=null,R=null,g.reset(),t.setRenderTarget(p),h=null,u=null,d=null,s=null,v=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Xn(h.framebufferWidth,h.framebufferHeight,{format:Wn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Z=null,J=null,Q=null;x.depth&&(Q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=x.stencil?zs:Ds,J=x.stencil?ks:Mi);let ut={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:Wn,type:bi,depthTexture:new Hs(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(O){for(let Z=0;Z<O.removed.length;Z++){let J=O.removed[Z],Q=M.indexOf(J);Q>=0&&(M[Q]=null,C[Q].disconnect(J))}for(let Z=0;Z<O.added.length;Z++){let J=O.added[Z],Q=M.indexOf(J);if(Q===-1){for(let xt=0;xt<C.length;xt++)if(xt>=M.length){M.push(J),Q=xt;break}else if(M[xt]===null){M[xt]=J,Q=xt;break}if(Q===-1)break}let ut=C[Q];ut&&ut.connect(J)}}let F=new K,L=new K;function U(O,Z,J){F.setFromMatrixPosition(Z.matrixWorld),L.setFromMatrixPosition(J.matrixWorld);let Q=F.distanceTo(L),ut=Z.projectionMatrix.elements,xt=J.projectionMatrix.elements,H=ut[14]/(ut[10]-1),tt=ut[14]/(ut[10]+1),it=(ut[9]+1)/ut[5],ot=(ut[9]-1)/ut[5],W=(ut[8]-1)/ut[0],It=(xt[8]+1)/xt[0],St=H*W,wt=H*It,at=Q/(-W+It),bt=at*-W;if(Z.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(bt),O.translateZ(at),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ut[10]===-1)O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let mt=H+at,X=tt+at,B=St-bt,st=wt+(Q-bt),pt=it*tt/X*mt,gt=ot*tt/X*mt;O.projectionMatrix.makePerspective(B,st,pt,gt,mt,X),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function z(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Z=O.near,J=O.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(J=g.depthFar)),b.near=w.near=S.near=Z,b.far=w.far=S.far=J,(A!==b.near||R!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,R=b.far),S.layers.mask=O.layers.mask|2,w.layers.mask=O.layers.mask|4,b.layers.mask=S.layers.mask|w.layers.mask;let Q=O.parent,ut=b.cameras;z(b,Q);for(let xt=0;xt<ut.length;xt++)z(ut[xt],Q);ut.length===2?U(b,S,w):b.projectionMatrix.copy(S.projectionMatrix),E(O,b,Q)};function E(O,Z,J){J===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(J.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=wc*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let N=null;function k(O,Z){if(f=Z.getViewerPose(c||a),m=Z,f!==null){let J=f.views;h!==null&&(t.setRenderTargetFramebuffer(v,h.framebuffer),t.setRenderTarget(v));let Q=!1;J.length!==b.cameras.length&&(b.cameras.length=0,Q=!0);for(let xt=0;xt<J.length;xt++){let H=J[xt],tt=null;if(h!==null)tt=h.getViewport(H);else{let ot=d.getViewSubImage(u,H);tt=ot.viewport,xt===0&&(t.setRenderTargetTextures(v,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(v))}let it=y[xt];it===void 0&&(it=new an,it.layers.enable(xt),it.viewport=new me,y[xt]=it),it.matrix.fromArray(H.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(H.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(tt.x,tt.y,tt.width,tt.height),xt===0&&(b.matrix.copy(it.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Q===!0&&b.cameras.push(it)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let xt=d.getDepthInformation(J[0]);xt&&xt.isValid&&xt.texture&&g.init(t,xt,s.renderState)}}for(let J=0;J<C.length;J++){let Q=M[J],ut=C[J];Q!==null&&ut!==void 0&&ut.update(Q,Z,c||a)}N&&N(O,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let G=new hh;G.setAnimationLoop(k),this.setAnimationLoop=function(O){N=O},this.dispose=function(){}}},Ki=new ni,j1=new ge;function J1(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,fh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,C,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),f(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&h(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,v,C):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===cn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===cn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),C=v.envMap,M=v.envMapRotation;C&&(x.envMap.value=C,Ki.copy(M),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),x.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Ki)),x.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,C){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=C*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,C){let M=C.program;n.uniformBlockBinding(v,M)}function c(v,C){let M=s[v.id];M===void 0&&(m(v),M=f(v),s[v.id]=M,v.addEventListener("dispose",x));let T=C.program;n.updateUBOMapping(v,T);let _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function f(v){let C=d();v.__bindingPointIndex=C;let M=i.createBuffer(),T=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let C=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let _=0,S=M.length;_<S;_++){let w=Array.isArray(M[_])?M[_]:[M[_]];for(let y=0,b=w.length;y<b;y++){let A=w[y];if(h(A,_,y,T)===!0){let R=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],D=0;for(let P=0;P<I.length;P++){let F=I[P],L=g(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,R+D,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,D),D+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,C,M,T){let _=v.value,S=C+"_"+M;if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:T[S]=_.clone(),!0;{let w=T[S];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[S]=_,!0}else if(w.equals(_)===!1)return w.copy(_),!0}return!1}function m(v){let C=v.uniforms,M=0,T=16;for(let S=0,w=C.length;S<w;S++){let y=Array.isArray(C[S])?C[S]:[C[S]];for(let b=0,A=y.length;b<A;b++){let R=y[b],I=Array.isArray(R.value)?R.value:[R.value];for(let D=0,P=I.length;D<P;D++){let F=I[D],L=g(F),U=M%T,z=U%L.boundary,E=U+z;M+=z,E!==0&&T-E<L.storage&&(M+=T-E),R.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=L.storage}}}let _=M%T;return _>0&&(M+=T-_),v.__size=M,v.__cache={},this}function g(v){let C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=48,C.storage=48):v.isMatrix4?(C.boundary=64,C.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),C}function x(v){let C=v.target;C.removeEventListener("dispose",x);let M=a.indexOf(C.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Io=class{constructor(t={}){let{canvas:e=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=ki,this.toneMappingExposure=1;let M=this,T=!1,_=0,S=0,w=null,y=-1,b=null,A=new me,R=new me,I=null,D=new Wt(0),P=0,F=e.width,L=e.height,U=1,z=null,E=null,N=new me(0,0,F,L),k=new me(0,0,F,L),G=!1,O=new Sr,Z=!1,J=!1,Q=new ge,ut=new ge,xt=new K,H=new me,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ot(){return w===null?U:1}let W=n;function It(V,et){return e.getContext(V,et)}try{let V={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),W===null){let et="webgl2";if(W=It(et,V),W===null)throw It(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let St,wt,at,bt,mt,X,B,st,pt,gt,dt,kt,Et,Lt,ne,_t,Ut,zt,Nt,Pt,Kt,qt,ce,$;function q(){St=new d0(W),St.init(),qt=new X1(W,St),wt=new a0(W,St,t,qt),at=new H1(W,St),wt.reverseDepthBuffer&&u&&at.buffers.depth.setReversed(!0),bt=new g0(W),mt=new R1,X=new W1(W,St,at,mt,wt,qt,bt),B=new l0(M),st=new u0(M),pt=new Sd(W),ce=new r0(W,pt),gt=new p0(W,pt,bt,ce),dt=new _0(W,gt,pt,bt),Nt=new x0(W,wt,X),_t=new c0(mt),kt=new C1(M,B,st,St,wt,ce,_t),Et=new J1(M,mt),Lt=new P1,ne=new O1(St),zt=new s0(M,B,st,at,dt,h,l),Ut=new B1(M,dt,wt),$=new $1(W,bt,wt,at),Pt=new o0(W,St,bt),Kt=new m0(W,St,bt),bt.programs=kt.programs,M.capabilities=wt,M.extensions=St,M.properties=mt,M.renderLists=Lt,M.shadowMap=Ut,M.state=at,M.info=bt}q();let Y=new Bc(M,W);this.xr=Y,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let V=St.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=St.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(V){V!==void 0&&(U=V,this.setSize(F,L,!1))},this.getSize=function(V){return V.set(F,L)},this.setSize=function(V,et,ct=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=V,L=et,e.width=Math.floor(V*U),e.height=Math.floor(et*U),ct===!0&&(e.style.width=V+"px",e.style.height=et+"px"),this.setViewport(0,0,V,et)},this.getDrawingBufferSize=function(V){return V.set(F*U,L*U).floor()},this.setDrawingBufferSize=function(V,et,ct){F=V,L=et,U=ct,e.width=Math.floor(V*ct),e.height=Math.floor(et*ct),this.setViewport(0,0,V,et)},this.getCurrentViewport=function(V){return V.copy(A)},this.getViewport=function(V){return V.copy(N)},this.setViewport=function(V,et,ct,lt){V.isVector4?N.set(V.x,V.y,V.z,V.w):N.set(V,et,ct,lt),at.viewport(A.copy(N).multiplyScalar(U).round())},this.getScissor=function(V){return V.copy(k)},this.setScissor=function(V,et,ct,lt){V.isVector4?k.set(V.x,V.y,V.z,V.w):k.set(V,et,ct,lt),at.scissor(R.copy(k).multiplyScalar(U).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(V){at.setScissorTest(G=V)},this.setOpaqueSort=function(V){z=V},this.setTransparentSort=function(V){E=V},this.getClearColor=function(V){return V.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(V=!0,et=!0,ct=!0){let lt=0;if(V){let nt=!1;if(w!==null){let Mt=w.texture.format;nt=Mt===fl||Mt===ll||Mt===cl}if(nt){let Mt=w.texture.type,Dt=Mt===bi||Mt===Mi||Mt===br||Mt===ks||Mt===rl||Mt===ol,Bt=zt.getClearColor(),Vt=zt.getClearAlpha(),Yt=Bt.r,Jt=Bt.g,Ht=Bt.b;Dt?(m[0]=Yt,m[1]=Jt,m[2]=Ht,m[3]=Vt,W.clearBufferuiv(W.COLOR,0,m)):(g[0]=Yt,g[1]=Jt,g[2]=Ht,g[3]=Vt,W.clearBufferiv(W.COLOR,0,g))}else lt|=W.COLOR_BUFFER_BIT}et&&(lt|=W.DEPTH_BUFFER_BIT),ct&&(lt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Lt.dispose(),ne.dispose(),mt.dispose(),B.dispose(),st.dispose(),dt.dispose(),ce.dispose(),$.dispose(),kt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Re),Y.removeEventListener("sessionend",or),qi.stop()};function j(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let V=bt.autoReset,et=Ut.enabled,ct=Ut.autoUpdate,lt=Ut.needsUpdate,nt=Ut.type;q(),bt.autoReset=V,Ut.enabled=et,Ut.autoUpdate=ct,Ut.needsUpdate=lt,Ut.type=nt}function ht(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function yt(V){let et=V.target;et.removeEventListener("dispose",yt),Ot(et)}function Ot(V){Ct(V),mt.remove(V)}function Ct(V){let et=mt.get(V).programs;et!==void 0&&(et.forEach(function(ct){kt.releaseProgram(ct)}),V.isShaderMaterial&&kt.releaseShaderCache(V))}this.renderBufferDirect=function(V,et,ct,lt,nt,Mt){et===null&&(et=tt);let Dt=nt.isMesh&&nt.matrixWorld.determinant()<0,Bt=fu(V,et,ct,lt,nt);at.setMaterial(lt,Dt);let Vt=ct.index,Yt=1;if(lt.wireframe===!0){if(Vt=gt.getWireframeAttribute(ct),Vt===void 0)return;Yt=2}let Jt=ct.drawRange,Ht=ct.attributes.position,ae=Jt.start*Yt,_e=(Jt.start+Jt.count)*Yt;Mt!==null&&(ae=Math.max(ae,Mt.start*Yt),_e=Math.min(_e,(Mt.start+Mt.count)*Yt)),Vt!==null?(ae=Math.max(ae,0),_e=Math.min(_e,Vt.count)):Ht!=null&&(ae=Math.max(ae,0),_e=Math.min(_e,Ht.count));let ve=_e-ae;if(ve<0||ve===1/0)return;ce.setup(nt,lt,Bt,ct,Vt);let gn,he=Pt;if(Vt!==null&&(gn=pt.get(Vt),he=Kt,he.setIndex(gn)),nt.isMesh)lt.wireframe===!0?(at.setLineWidth(lt.wireframeLinewidth*ot()),he.setMode(W.LINES)):he.setMode(W.TRIANGLES);else if(nt.isLine){let Gt=lt.linewidth;Gt===void 0&&(Gt=1),at.setLineWidth(Gt*ot()),nt.isLineSegments?he.setMode(W.LINES):nt.isLineLoop?he.setMode(W.LINE_LOOP):he.setMode(W.LINE_STRIP)}else nt.isPoints?he.setMode(W.POINTS):nt.isSprite&&he.setMode(W.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)he.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))he.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Gt=nt._multiDrawStarts,fi=nt._multiDrawCounts,ue=nt._multiDrawCount,zn=Vt?pt.get(Vt).bytesPerElement:1,ps=mt.get(lt).currentProgram.getUniforms();for(let bn=0;bn<ue;bn++)ps.setValue(W,"_gl_DrawID",bn),he.render(Gt[bn]/zn,fi[bn])}else if(nt.isInstancedMesh)he.renderInstances(ae,ve,nt.count);else if(ct.isInstancedBufferGeometry){let Gt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,fi=Math.min(ct.instanceCount,Gt);he.renderInstances(ae,ve,fi)}else he.render(ae,ve)};function Rt(V,et,ct){V.transparent===!0&&V.side===Gn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,kr(V,et,ct),V.side=zi,V.needsUpdate=!0,kr(V,et,ct),V.side=Gn):kr(V,et,ct)}this.compile=function(V,et,ct=null){ct===null&&(ct=V),p=ne.get(ct),p.init(et),C.push(p),ct.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),V!==ct&&V.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();let lt=new Set;return V.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Mt=nt.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let Bt=Mt[Dt];Rt(Bt,ct,nt),lt.add(Bt)}else Rt(Mt,ct,nt),lt.add(Mt)}),C.pop(),p=null,lt},this.compileAsync=function(V,et,ct=null){let lt=this.compile(V,et,ct);return new Promise(nt=>{function Mt(){if(lt.forEach(function(Dt){mt.get(Dt).currentProgram.isReady()&&lt.delete(Dt)}),lt.size===0){nt(V);return}setTimeout(Mt,10)}St.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Tt=null;function Ft(V){Tt&&Tt(V)}function Re(){qi.stop()}function or(){qi.start()}let qi=new hh;qi.setAnimationLoop(Ft),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(V){Tt=V,Y.setAnimationLoop(V),V===null?qi.stop():qi.start()},Y.addEventListener("sessionstart",Re),Y.addEventListener("sessionend",or),this.render=function(V,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(et),et=Y.getCamera()),V.isScene===!0&&V.onBeforeRender(M,V,et,w),p=ne.get(V,C.length),p.init(et),C.push(p),ut.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),O.setFromProjectionMatrix(ut),J=this.localClippingEnabled,Z=_t.init(this.clippingPlanes,J),x=Lt.get(V,v.length),x.init(),v.push(x),Y.enabled===!0&&Y.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&ra(Mt,et,-1/0,M.sortObjects)}ra(V,et,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(z,E),it=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,it&&zt.addToRenderList(x,V),this.info.render.frame++,Z===!0&&_t.beginShadows();let ct=p.state.shadowsArray;Ut.render(ct,V,et),Z===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=x.opaque,nt=x.transmissive;if(p.setupLights(),et.isArrayCamera){let Mt=et.cameras;if(nt.length>0)for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++){let Vt=Mt[Dt];Ll(lt,nt,V,Vt)}it&&zt.render(V);for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++){let Vt=Mt[Dt];Dl(x,V,Vt,Vt.viewport)}}else nt.length>0&&Ll(lt,nt,V,et),it&&zt.render(V),Dl(x,V,et);w!==null&&(X.updateMultisampleRenderTarget(w),X.updateRenderTargetMipmap(w)),V.isScene===!0&&V.onAfterRender(M,V,et),ce.resetDefaultState(),y=-1,b=null,C.pop(),C.length>0?(p=C[C.length-1],Z===!0&&_t.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function ra(V,et,ct,lt){if(V.visible===!1)return;if(V.layers.test(et.layers)){if(V.isGroup)ct=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(et);else if(V.isLight)p.pushLight(V),V.castShadow&&p.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||O.intersectsSprite(V)){lt&&H.setFromMatrixPosition(V.matrixWorld).applyMatrix4(ut);let Dt=dt.update(V),Bt=V.material;Bt.visible&&x.push(V,Dt,Bt,ct,H.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||O.intersectsObject(V))){let Dt=dt.update(V),Bt=V.material;if(lt&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),H.copy(V.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),H.copy(Dt.boundingSphere.center)),H.applyMatrix4(V.matrixWorld).applyMatrix4(ut)),Array.isArray(Bt)){let Vt=Dt.groups;for(let Yt=0,Jt=Vt.length;Yt<Jt;Yt++){let Ht=Vt[Yt],ae=Bt[Ht.materialIndex];ae&&ae.visible&&x.push(V,Dt,ae,ct,H.z,Ht)}}else Bt.visible&&x.push(V,Dt,Bt,ct,H.z,null)}}let Mt=V.children;for(let Dt=0,Bt=Mt.length;Dt<Bt;Dt++)ra(Mt[Dt],et,ct,lt)}function Dl(V,et,ct,lt){let nt=V.opaque,Mt=V.transmissive,Dt=V.transparent;p.setupLightsView(ct),Z===!0&&_t.setGlobalState(M.clippingPlanes,ct),lt&&at.viewport(A.copy(lt)),nt.length>0&&Or(nt,et,ct),Mt.length>0&&Or(Mt,et,ct),Dt.length>0&&Or(Dt,et,ct),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ll(V,et,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[lt.id]===void 0&&(p.state.transmissionRenderTarget[lt.id]=new Xn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?Cr:bi,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[lt.id],Dt=lt.viewport||A;Mt.setSize(Dt.z,Dt.w);let Bt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(D),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),it&&zt.render(ct);let Vt=M.toneMapping;M.toneMapping=ki;let Yt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),p.setupLightsView(lt),Z===!0&&_t.setGlobalState(M.clippingPlanes,lt),Or(V,ct,lt),X.updateMultisampleRenderTarget(Mt),X.updateRenderTargetMipmap(Mt),St.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ht=0,ae=et.length;Ht<ae;Ht++){let _e=et[Ht],ve=_e.object,gn=_e.geometry,he=_e.material,Gt=_e.group;if(he.side===Gn&&ve.layers.test(lt.layers)){let fi=he.side;he.side=cn,he.needsUpdate=!0,Ul(ve,ct,lt,gn,he,Gt),he.side=fi,he.needsUpdate=!0,Jt=!0}}Jt===!0&&(X.updateMultisampleRenderTarget(Mt),X.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Bt),M.setClearColor(D,P),Yt!==void 0&&(lt.viewport=Yt),M.toneMapping=Vt}function Or(V,et,ct){let lt=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,Mt=V.length;nt<Mt;nt++){let Dt=V[nt],Bt=Dt.object,Vt=Dt.geometry,Yt=lt===null?Dt.material:lt,Jt=Dt.group;Bt.layers.test(ct.layers)&&Ul(Bt,et,ct,Vt,Yt,Jt)}}function Ul(V,et,ct,lt,nt,Mt){V.onBeforeRender(M,et,ct,lt,nt,Mt),V.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),nt.onBeforeRender(M,et,ct,lt,V,Mt),nt.transparent===!0&&nt.side===Gn&&nt.forceSinglePass===!1?(nt.side=cn,nt.needsUpdate=!0,M.renderBufferDirect(ct,et,lt,nt,V,Mt),nt.side=zi,nt.needsUpdate=!0,M.renderBufferDirect(ct,et,lt,nt,V,Mt),nt.side=Gn):M.renderBufferDirect(ct,et,lt,nt,V,Mt),V.onAfterRender(M,et,ct,lt,nt,Mt)}function kr(V,et,ct){et.isScene!==!0&&(et=tt);let lt=mt.get(V),nt=p.state.lights,Mt=p.state.shadowsArray,Dt=nt.state.version,Bt=kt.getParameters(V,nt.state,Mt,et,ct),Vt=kt.getProgramCacheKey(Bt),Yt=lt.programs;lt.environment=V.isMeshStandardMaterial?et.environment:null,lt.fog=et.fog,lt.envMap=(V.isMeshStandardMaterial?st:B).get(V.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&V.envMap===null?et.environmentRotation:V.envMapRotation,Yt===void 0&&(V.addEventListener("dispose",yt),Yt=new Map,lt.programs=Yt);let Jt=Yt.get(Vt);if(Jt!==void 0){if(lt.currentProgram===Jt&&lt.lightsStateVersion===Dt)return Fl(V,Bt),Jt}else Bt.uniforms=kt.getUniforms(V),V.onBeforeCompile(Bt,M),Jt=kt.acquireProgram(Bt,Vt),Yt.set(Vt,Jt),lt.uniforms=Bt.uniforms;let Ht=lt.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),Fl(V,Bt),lt.needsLights=uu(V),lt.lightsStateVersion=Dt,lt.needsLights&&(Ht.ambientLightColor.value=nt.state.ambient,Ht.lightProbe.value=nt.state.probe,Ht.directionalLights.value=nt.state.directional,Ht.directionalLightShadows.value=nt.state.directionalShadow,Ht.spotLights.value=nt.state.spot,Ht.spotLightShadows.value=nt.state.spotShadow,Ht.rectAreaLights.value=nt.state.rectArea,Ht.ltc_1.value=nt.state.rectAreaLTC1,Ht.ltc_2.value=nt.state.rectAreaLTC2,Ht.pointLights.value=nt.state.point,Ht.pointLightShadows.value=nt.state.pointShadow,Ht.hemisphereLights.value=nt.state.hemi,Ht.directionalShadowMap.value=nt.state.directionalShadowMap,Ht.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ht.spotShadowMap.value=nt.state.spotShadowMap,Ht.spotLightMatrix.value=nt.state.spotLightMatrix,Ht.spotLightMap.value=nt.state.spotLightMap,Ht.pointShadowMap.value=nt.state.pointShadowMap,Ht.pointShadowMatrix.value=nt.state.pointShadowMatrix),lt.currentProgram=Jt,lt.uniformsList=null,Jt}function Nl(V){if(V.uniformsList===null){let et=V.currentProgram.getUniforms();V.uniformsList=Us.seqWithValue(et.seq,V.uniforms)}return V.uniformsList}function Fl(V,et){let ct=mt.get(V);ct.outputColorSpace=et.outputColorSpace,ct.batching=et.batching,ct.batchingColor=et.batchingColor,ct.instancing=et.instancing,ct.instancingColor=et.instancingColor,ct.instancingMorph=et.instancingMorph,ct.skinning=et.skinning,ct.morphTargets=et.morphTargets,ct.morphNormals=et.morphNormals,ct.morphColors=et.morphColors,ct.morphTargetsCount=et.morphTargetsCount,ct.numClippingPlanes=et.numClippingPlanes,ct.numIntersection=et.numClipIntersection,ct.vertexAlphas=et.vertexAlphas,ct.vertexTangents=et.vertexTangents,ct.toneMapping=et.toneMapping}function fu(V,et,ct,lt,nt){et.isScene!==!0&&(et=tt),X.resetTextureUnits();let Mt=et.fog,Dt=lt.isMeshStandardMaterial?et.environment:null,Bt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:js,Vt=(lt.isMeshStandardMaterial?st:B).get(lt.envMap||Dt),Yt=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Jt=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Ht=!!ct.morphAttributes.position,ae=!!ct.morphAttributes.normal,_e=!!ct.morphAttributes.color,ve=ki;lt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ve=M.toneMapping);let gn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,he=gn!==void 0?gn.length:0,Gt=mt.get(lt),fi=p.state.lights;if(Z===!0&&(J===!0||V!==b)){let Cn=V===b&&lt.id===y;_t.setState(lt,V,Cn)}let ue=!1;lt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==fi.state.version||Gt.outputColorSpace!==Bt||nt.isBatchedMesh&&Gt.batching===!1||!nt.isBatchedMesh&&Gt.batching===!0||nt.isBatchedMesh&&Gt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Gt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Gt.instancing===!1||!nt.isInstancedMesh&&Gt.instancing===!0||nt.isSkinnedMesh&&Gt.skinning===!1||!nt.isSkinnedMesh&&Gt.skinning===!0||nt.isInstancedMesh&&Gt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Gt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Gt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Gt.instancingMorph===!1&&nt.morphTexture!==null||Gt.envMap!==Vt||lt.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==_t.numPlanes||Gt.numIntersection!==_t.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==Jt||Gt.morphTargets!==Ht||Gt.morphNormals!==ae||Gt.morphColors!==_e||Gt.toneMapping!==ve||Gt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Gt.__version=lt.version);let zn=Gt.currentProgram;ue===!0&&(zn=kr(lt,et,nt));let ps=!1,bn=!1,ar=!1,ye=zn.getUniforms(),Qn=Gt.uniforms;if(at.useProgram(zn.program)&&(ps=!0,bn=!0,ar=!0),lt.id!==y&&(y=lt.id,bn=!0),ps||b!==V){at.buffers.depth.getReversed()?(Q.copy(V.projectionMatrix),id(Q),sd(Q),ye.setValue(W,"projectionMatrix",Q)):ye.setValue(W,"projectionMatrix",V.projectionMatrix),ye.setValue(W,"viewMatrix",V.matrixWorldInverse);let Ci=ye.map.cameraPosition;Ci!==void 0&&Ci.setValue(W,xt.setFromMatrixPosition(V.matrixWorld)),wt.logarithmicDepthBuffer&&ye.setValue(W,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ye.setValue(W,"isOrthographic",V.isOrthographicCamera===!0),b!==V&&(b=V,bn=!0,ar=!0)}if(nt.isSkinnedMesh){ye.setOptional(W,nt,"bindMatrix"),ye.setOptional(W,nt,"bindMatrixInverse");let Cn=nt.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),ye.setValue(W,"boneTexture",Cn.boneTexture,X))}nt.isBatchedMesh&&(ye.setOptional(W,nt,"batchingTexture"),ye.setValue(W,"batchingTexture",nt._matricesTexture,X),ye.setOptional(W,nt,"batchingIdTexture"),ye.setValue(W,"batchingIdTexture",nt._indirectTexture,X),ye.setOptional(W,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ye.setValue(W,"batchingColorTexture",nt._colorsTexture,X));let cr=ct.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Nt.update(nt,ct,zn),(bn||Gt.receiveShadow!==nt.receiveShadow)&&(Gt.receiveShadow=nt.receiveShadow,ye.setValue(W,"receiveShadow",nt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Qn.envMap.value=Vt,Qn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&et.environment!==null&&(Qn.envMapIntensity.value=et.environmentIntensity),bn&&(ye.setValue(W,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&hu(Qn,ar),Mt&&lt.fog===!0&&Et.refreshFogUniforms(Qn,Mt),Et.refreshMaterialUniforms(Qn,lt,U,L,p.state.transmissionRenderTarget[V.id]),Us.upload(W,Nl(Gt),Qn,X)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Us.upload(W,Nl(Gt),Qn,X),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ye.setValue(W,"center",nt.center),ye.setValue(W,"modelViewMatrix",nt.modelViewMatrix),ye.setValue(W,"normalMatrix",nt.normalMatrix),ye.setValue(W,"modelMatrix",nt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let Cn=lt.uniformsGroups;for(let Ci=0,Ri=Cn.length;Ci<Ri;Ci++){let Ol=Cn[Ci];$.update(Ol,zn),$.bind(Ol,zn)}}return zn}function hu(V,et){V.ambientLightColor.needsUpdate=et,V.lightProbe.needsUpdate=et,V.directionalLights.needsUpdate=et,V.directionalLightShadows.needsUpdate=et,V.pointLights.needsUpdate=et,V.pointLightShadows.needsUpdate=et,V.spotLights.needsUpdate=et,V.spotLightShadows.needsUpdate=et,V.rectAreaLights.needsUpdate=et,V.hemisphereLights.needsUpdate=et}function uu(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(V,et,ct){mt.get(V.texture).__webglTexture=et,mt.get(V.depthTexture).__webglTexture=ct;let lt=mt.get(V);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(V,et){let ct=mt.get(V);ct.__webglFramebuffer=et,ct.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(V,et=0,ct=0){w=V,_=et,S=ct;let lt=!0,nt=null,Mt=!1,Dt=!1;if(V){let Vt=mt.get(V);if(Vt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(W.FRAMEBUFFER,null),lt=!1;else if(Vt.__webglFramebuffer===void 0)X.setupRenderTarget(V);else if(Vt.__hasExternalTextures)X.rebindTextures(V,mt.get(V.texture).__webglTexture,mt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let Ht=V.depthTexture;if(Vt.__boundDepthTexture!==Ht){if(Ht!==null&&mt.has(Ht)&&(V.width!==Ht.image.width||V.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(V)}}let Yt=V.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Dt=!0);let Jt=mt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Jt[et])?nt=Jt[et][ct]:nt=Jt[et],Mt=!0):V.samples>0&&X.useMultisampledRTT(V)===!1?nt=mt.get(V).__webglMultisampledFramebuffer:Array.isArray(Jt)?nt=Jt[ct]:nt=Jt,A.copy(V.viewport),R.copy(V.scissor),I=V.scissorTest}else A.copy(N).multiplyScalar(U).floor(),R.copy(k).multiplyScalar(U).floor(),I=G;if(at.bindFramebuffer(W.FRAMEBUFFER,nt)&&lt&&at.drawBuffers(V,nt),at.viewport(A),at.scissor(R),at.setScissorTest(I),Mt){let Vt=mt.get(V.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+et,Vt.__webglTexture,ct)}else if(Dt){let Vt=mt.get(V.texture),Yt=et||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.__webglTexture,ct||0,Yt)}y=-1},this.readRenderTargetPixels=function(V,et,ct,lt,nt,Mt,Dt){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=mt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){at.bindFramebuffer(W.FRAMEBUFFER,Bt);try{let Vt=V.texture,Yt=Vt.format,Jt=Vt.type;if(!wt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=V.width-lt&&ct>=0&&ct<=V.height-nt&&W.readPixels(et,ct,lt,nt,qt.convert(Yt),qt.convert(Jt),Mt)}finally{let Vt=w!==null?mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(W.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(V,et,ct,lt,nt,Mt,Dt){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=mt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){let Vt=V.texture,Yt=Vt.format,Jt=Vt.type;if(!wt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=V.width-lt&&ct>=0&&ct<=V.height-nt){at.bindFramebuffer(W.FRAMEBUFFER,Bt);let Ht=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ht),W.bufferData(W.PIXEL_PACK_BUFFER,Mt.byteLength,W.STREAM_READ),W.readPixels(et,ct,lt,nt,qt.convert(Yt),qt.convert(Jt),0);let ae=w!==null?mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(W.FRAMEBUFFER,ae);let _e=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await nd(W,_e,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ht),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Mt),W.deleteBuffer(Ht),W.deleteSync(_e),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(V,et=null,ct=0){V.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,V=arguments[1]);let lt=Math.pow(2,-ct),nt=Math.floor(V.image.width*lt),Mt=Math.floor(V.image.height*lt),Dt=et!==null?et.x:0,Bt=et!==null?et.y:0;X.setTexture2D(V,0),W.copyTexSubImage2D(W.TEXTURE_2D,ct,0,0,Dt,Bt,nt,Mt),at.unbindTexture()},this.copyTextureToTexture=function(V,et,ct=null,lt=null,nt=0){V.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,V=arguments[1],et=arguments[2],nt=arguments[3]||0,ct=null);let Mt,Dt,Bt,Vt,Yt,Jt,Ht,ae,_e,ve=V.isCompressedTexture?V.mipmaps[nt]:V.image;ct!==null?(Mt=ct.max.x-ct.min.x,Dt=ct.max.y-ct.min.y,Bt=ct.isBox3?ct.max.z-ct.min.z:1,Vt=ct.min.x,Yt=ct.min.y,Jt=ct.isBox3?ct.min.z:0):(Mt=ve.width,Dt=ve.height,Bt=ve.depth||1,Vt=0,Yt=0,Jt=0),lt!==null?(Ht=lt.x,ae=lt.y,_e=lt.z):(Ht=0,ae=0,_e=0);let gn=qt.convert(et.format),he=qt.convert(et.type),Gt;et.isData3DTexture?(X.setTexture3D(et,0),Gt=W.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(X.setTexture2DArray(et,0),Gt=W.TEXTURE_2D_ARRAY):(X.setTexture2D(et,0),Gt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,et.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,et.unpackAlignment);let fi=W.getParameter(W.UNPACK_ROW_LENGTH),ue=W.getParameter(W.UNPACK_IMAGE_HEIGHT),zn=W.getParameter(W.UNPACK_SKIP_PIXELS),ps=W.getParameter(W.UNPACK_SKIP_ROWS),bn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ve.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ve.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Vt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Yt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt);let ar=V.isDataArrayTexture||V.isData3DTexture,ye=et.isDataArrayTexture||et.isData3DTexture;if(V.isRenderTargetTexture||V.isDepthTexture){let Qn=mt.get(V),cr=mt.get(et),Cn=mt.get(Qn.__renderTarget),Ci=mt.get(cr.__renderTarget);at.bindFramebuffer(W.READ_FRAMEBUFFER,Cn.__webglFramebuffer),at.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Ri=0;Ri<Bt;Ri++)ar&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,mt.get(V).__webglTexture,nt,Jt+Ri),V.isDepthTexture?(ye&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,mt.get(et).__webglTexture,nt,_e+Ri),W.blitFramebuffer(Vt,Yt,Mt,Dt,Ht,ae,Mt,Dt,W.DEPTH_BUFFER_BIT,W.NEAREST)):ye?W.copyTexSubImage3D(Gt,nt,Ht,ae,_e+Ri,Vt,Yt,Mt,Dt):W.copyTexSubImage2D(Gt,nt,Ht,ae,_e+Ri,Vt,Yt,Mt,Dt);at.bindFramebuffer(W.READ_FRAMEBUFFER,null),at.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ye?V.isDataTexture||V.isData3DTexture?W.texSubImage3D(Gt,nt,Ht,ae,_e,Mt,Dt,Bt,gn,he,ve.data):et.isCompressedArrayTexture?W.compressedTexSubImage3D(Gt,nt,Ht,ae,_e,Mt,Dt,Bt,gn,ve.data):W.texSubImage3D(Gt,nt,Ht,ae,_e,Mt,Dt,Bt,gn,he,ve):V.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,nt,Ht,ae,Mt,Dt,gn,he,ve.data):V.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,nt,Ht,ae,ve.width,ve.height,gn,ve.data):W.texSubImage2D(W.TEXTURE_2D,nt,Ht,ae,Mt,Dt,gn,he,ve);W.pixelStorei(W.UNPACK_ROW_LENGTH,fi),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ue),W.pixelStorei(W.UNPACK_SKIP_PIXELS,zn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ps),W.pixelStorei(W.UNPACK_SKIP_IMAGES,bn),nt===0&&et.generateMipmaps&&W.generateMipmap(Gt),at.unbindTexture()},this.copyTextureToTexture3D=function(V,et,ct=null,lt=null,nt=0){return V.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,V=arguments[2],et=arguments[3],nt=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(V,et,ct,lt,nt)},this.initRenderTarget=function(V){mt.get(V).__webglFramebuffer===void 0&&X.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?X.setTextureCube(V,0):V.isData3DTexture?X.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?X.setTexture2DArray(V,0):X.setTexture2D(V,0),at.unbindTexture()},this.resetState=function(){_=0,S=0,w=null,at.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}},Po=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ws=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=wn,f=wn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new ge,zf=new ge,oo=[],Bf=new Si,K1=new ge,pr=new Ne,mr=new wi,Do=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Bf.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),mr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),zf.multiplyMatrices(n,Rs),pr.matrixWorld=zf,pr.raycast(t,oo);for(let a=0,o=oo.length;a<o;a++){let l=oo[a];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,al,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vc=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lo=new K,Uo=new K,Vf=new ge,gr=new Mr,ao=new wi,Fa=new K,Hf=new K,Hc=class extends Be{constructor(t=new Ze,e=new Vc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lo.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(Uo);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;Vf.copy(s).invert(),gr.copy(t.ray).applyMatrix4(Vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=h,x=m-1;g<x;g+=c){let p=f.getX(g),v=f.getX(g+1),C=co(this,t,gr,l,p,v);C&&e.push(C)}if(this.isLineLoop){let g=f.getX(m-1),x=f.getX(h),p=co(this,t,gr,l,g,x);p&&e.push(p)}}else{let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=h,x=m-1;g<x;g+=c){let p=co(this,t,gr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=co(this,t,gr,l,m-1,h);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function co(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Lo.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),e.distanceSqToSegment(Lo,Uo,Fa,Hf)>n)return;Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);if(!(l<t.near||l>t.far))return{distance:l,point:Hf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new K,Wf=new K,No=class extends Hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Gf.fromBufferAttribute(e,s),Wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Wf);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xf=new ge,Gc=new Mr,lo=new wi,fo=new K,wr=class extends Be{constructor(t=new Ze,e=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;Xf.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let m=u,g=h;m<g;m++){let x=c.getX(m);fo.fromBufferAttribute(d,x),qf(fo,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let m=u,g=h;m<g;m++)fo.fromBufferAttribute(d,m),qf(fo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qf(i,t,e,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<e){let l=new K;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hi=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],h=[],m=0,g=[],x=n/2,p=0;v(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(h,2));function v(){let M=new K,T=new K,_=0,S=(e-t)/n;for(let w=0;w<=r;w++){let y=[],b=w/r,A=b*(e-t)+t;for(let R=0;R<=s;R++){let I=R/s,D=I*l+o,P=Math.sin(D),F=Math.cos(D);T.x=A*P,T.y=-b*n+x,T.z=A*F,d.push(T.x,T.y,T.z),M.set(P,S,F).normalize(),u.push(M.x,M.y,M.z),h.push(I,1-b),y.push(m++)}g.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let b=g[y][w],A=g[y+1][w],R=g[y+1][w+1],I=g[y][w+1];(t>0||y!==0)&&(f.push(b,A,I),_+=3),(e>0||y!==r-1)&&(f.push(A,R,I),_+=3)}c.addGroup(p,_,0),p+=_}function C(M){let T=m,_=new Qt,S=new K,w=0,y=M===!0?t:e,b=M===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,x*b,0),u.push(0,b,0),h.push(.5,.5),m++;let A=m;for(let R=0;R<=s;R++){let D=R/s*l+o,P=Math.cos(D),F=Math.sin(D);S.x=y*F,S.y=x*b,S.z=y*P,d.push(S.x,S.y,S.z),u.push(0,b,0),_.x=P*.5+.5,_.y=F*.5*b+.5,h.push(_.x,_.y),m++}for(let R=0;R<s;R++){let I=T+R,D=A+R;M===!0?f.push(D,D+1,I):f.push(D+1,D,I),w+=3}c.addGroup(p,w,M===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tr=class i extends Ys{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wc=class i extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let C=new K,M=new K,T=new K;for(let _=0;_<e.length;_+=3)h(e[_+0],C),h(e[_+1],M),h(e[_+2],T),l(C,M,T,v)}function l(v,C,M,T){let _=T+1,S=[];for(let w=0;w<=_;w++){S[w]=[];let y=v.clone().lerp(M,w/_),b=C.clone().lerp(M,w/_),A=_-w;for(let R=0;R<=A;R++)R===0&&w===_?S[w][R]=y:S[w][R]=y.clone().lerp(b,R/A)}for(let w=0;w<_;w++)for(let y=0;y<2*(_-w)-1;y++){let b=Math.floor(y/2);y%2===0?(u(S[w][b+1]),u(S[w+1][b]),u(S[w][b])):(u(S[w][b+1]),u(S[w+1][b+1]),u(S[w+1][b]))}}function c(v){let C=new K;for(let M=0;M<r.length;M+=3)C.x=r[M+0],C.y=r[M+1],C.z=r[M+2],C.normalize().multiplyScalar(v),r[M+0]=C.x,r[M+1]=C.y,r[M+2]=C.z}function f(){let v=new K;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];let M=x(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(M,1-T)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let C=a[v+0],M=a[v+2],T=a[v+4],_=Math.max(C,M,T),S=Math.min(C,M,T);_>.9&&S<.1&&(C<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function h(v,C){let M=v*3;C.x=t[M+0],C.y=t[M+1],C.z=t[M+2]}function m(){let v=new K,C=new K,M=new K,T=new K,_=new Qt,S=new Qt,w=new Qt;for(let y=0,b=0;y<r.length;y+=9,b+=6){v.set(r[y+0],r[y+1],r[y+2]),C.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),_.set(a[b+0],a[b+1]),S.set(a[b+2],a[b+3]),w.set(a[b+4],a[b+5]),T.copy(v).add(C).add(M).divideScalar(3);let A=x(T);g(_,b+0,v,A),g(S,b+2,C,A),g(w,b+4,M,A)}}function g(v,C,M,T){T<0&&v.x===1&&(a[C]=v.x-1),M.x===0&&M.z===0&&(a[C]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Er=class i extends Wc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fo=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new K,u=new K,h=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],C=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let _=T/e;d.x=-t*Math.cos(s+_*r)*Math.sin(a+C*o),d.y=t*Math.cos(a+C*o),d.z=t*Math.sin(s+_*r)*Math.sin(a+C*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),x.push(_+M,1-C),v.push(c++)}f.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let C=f[p][v+1],M=f[p][v],T=f[p+1][v],_=f[p+1][v+1];(p!==0||a>0)&&h.push(C,M,_),(p!==n-1||l<Math.PI)&&h.push(M,T,_)}this.setIndex(h),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oo=class extends Ti{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Q1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:r=t,o=2*e-n;break;case Wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gl:a=t,l=2*n-e;break;case Wl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,v=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,C=(-1-h)*x+(1.5+h)*g+.5*m,M=h*x-h*g;for(let T=0;T!==o;++T)r[T]=p*a[f+T]+v*a[c+T]+C*a[l+T]+M*a[d+T];return r}},qc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},Yc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Q1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,h=d+n;for(let m=0;m!==n;++m){let g=e[d+m];if(g!==e[u+m]||g!==e[h+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let h=0;h!==n;++h)e[u+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Sc;var os=class extends qn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=_o;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends qn{};Zc.prototype.ValueTypeName="color";var jc=class extends qn{};jc.prototype.ValueTypeName="number";var Jc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends qn{InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends qn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=_o;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends qn{};$c.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null}}},tg=new Kc,Qc=class{constructor(t){this.manager=t!==void 0?t:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new ge,Yf=new K,Zf=new K,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yf),Zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zf),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jf=new ge,xr=new K,ka=new K,tl=class extends Bo{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(xr),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}},Vo=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},el=class extends Bo{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new el}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ul="\\[\\]\\.:\\/",eg=new RegExp("["+ul+"]","g"),dl="[^"+ul+"]",ng="[^"+ul.replace("\\.","")+"]",ig=/((?:WC+[\/:])*)/.source.replace("WC",dl),sg=/(WCOD+)?/.source.replace("WCOD",ng),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),ag=new RegExp("^"+ig+sg+rg+og+"$"),cg=["material","materials","bones","map"],nl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(t){let e=ag.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=nl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:tn,sin:be,cos:Fe,floor:lg,abs:xh}=Math,un=tn*2,fg={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},_h=Object.fromEntries(Object.entries(fg).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),vh=Object.fromEntries(Object.entries(_h).map(([i,t])=>[i,new Wt(t[4]).multiplyScalar(2.2)])),$s=i=>_h[i];function yh(i,t,e,n,s,r){let a=Fe(s),o=be(s),l=(v,C,M)=>[t+r*(a*v+o*M),e+r*C,n+r*(a*M-o*v)],c=(v,C,M,T,_,S,w,y,b=0)=>i.part(v,C,...l(M,T,_),r*S,r*w,r*y,s+b),f=(...v)=>c("box",...v),d=(v,C,M,T,_,S=_,w=_)=>c("ball",v,C,M,T,_,S,w),u=(v,C,M,T,_,S)=>c("cylinder",v,C,M,T,_,S,_),h=(v,C,M,T)=>i.tri(l(...C),l(...M),l(...T),v),m=(v,C,M,T,_)=>{h(v,C,M,T),h(v,C,T,_)};function g(v,[C,M,T],[_,S,w],y){let b=Math.abs(M-S)>Math.abs(C-_),A=(R,I,D,P)=>[R+(b?P:0),I+(b?0:P),D];m(v,A(C,M,T,-y),A(C,M,T,y),A(_,S,w,y),A(_,S,w,-y)),Math.abs(w-T)>Math.abs(S-M)+Math.abs(_-C)?m(v,[C-y,M,T],[C+y,M,T],[_+y,S,w],[_-y,S,w]):m(v,[C,M,T-y],[C,M,T+y],[_,S,w+y],[_,S,w-y])}function x(v,C,M,T,_,S,w,y=0,b=0,A=un,R=20){let I=(D,P)=>{let F=(_+P)*Fe(D),L=(S+P)*be(D);return[C+F*Fe(y)+L*be(b)*be(y),M+L*Fe(b),T-F*be(y)+L*be(b)*Fe(y)]};for(let D=0;D<R;D++){let P=D*A/R,F=P+A/R;m(v,I(P,w),I(P,-w),I(F,-w),I(F,w))}}function p(v,C,M,T,_,S,w,y=12){let b=(A,R,I)=>[v+be(A*un/y)*T*R,C+_*I,M+Fe(A*un/y)*T*R];for(let A=0;A<y;A++){let R=A%2?S:w;m(R,b(A,1,0),b(A+1,1,0),b(A+1,.76,.58),b(A,.76,.58)),h(R,b(A,.76,.58),b(A+1,.76,.58),[v,C+_,M])}}return{part:c,box:f,post:u,orb:d,tri:h,panel:m,spar:g,halo:x,dome:p}}function bh(i,t,e,n,s,r,a,o,l=!1,c="house"){let f=t.alien,[d,u,h,m,g]=$s(f),x=vh[f],{part:p,box:v,post:C,orb:M,tri:T,panel:_,spar:S,halo:w,dome:y}=yh(i,e,n,s,r,a),b=c==="shed",A=lg(xh(be(e*.131+s*.817))*4),R=b?8:l?16:9+A%3*1.55;if(t.wet||f==="thal"){v(u,0,.16,0,14.8,1.15,14.8);for(let L of[-1,1])for(let U of[-1,1])v(u,6*L,-2,6*U,1.65,5,1.65)}else v(u,0,-1.25,0,14.6,3.7,14.6);function D(L,U=!0){if(!o)return;let z=b?3.1:1.84;v(u,0,3,L,2*z,5.4,.69),v(m,0,5.8,L+.24,2*z+.7,.42,.92);for(let E of[-1,1])v(m,E*z,3,L+.29,.32,5.2,.51),b||v(x,E*.27,2.65,L+.39,.15,1.25,.17);U&&w(g,0,5.86,L+.51,z,1.47,.23,0,0,tn,8),v(d,0,.27,L+.68,z*2+.85,.64,1.68)}function P(L,U,z=10,E=x){if(o)for(let N=0;N<z;N++){let k=(N+.5)*un/z;v(E,L*be(k),U,L*Fe(k),1.1,1.74,.24,k)}}function F(L,U,z,E){v(u,L,U,z,.24,9,.24),_(m,[L,U+4,z],[L+3*E,U+3.2,z+.81],[L+3*E,U-.65,z+.65],[L,U-1,z]),T(g,[L+.46*E,U+3,z+.15],[L+2.51*E,U+2.5,z+.78],[L+1.5*E,U+.46,z+.41])}switch(f){case"velshari":{if(C(d,0,R/2,0,7.15,R),C(m,0,R,0,8,1.2),y(0,R+.52,0,8.3,5.4,h,m),M(x,0,R+6.5,0,1.4,2.66,1.4),P(6.88,R-1.96,10,h),D(7.02),o||l)for(let L of[-1,1]){let U=l?6:A;S(m,[L*6,1,4],[L*8,R+2,3],.48),S(m,[L*8,R+2,3],[L*5,R+9+U,1],.45),M(x,L*5,R+9+U,1,.55,1.19,.55)}break}case"lumen":{if(C(d,0,R*.44,0,3.5,R*.88),M(m,0,R,0,8.6,4.1,8.6),y(0,R,0,8,R*.61,h,d),D(3.45),P(3.37,6.93),o||l)for(let L=0;L<6;L++){let U=L*un/6+.42,z=6.4*be(U),E=6.4*Fe(U),N=R*(.72+.19*be(U*3));M(L%2?g:h,z,R+2,E,2.4,3.42,2.4),S(d,[z,R,E],[z*.9,N,E*.9],.12),M(x,z*.9,N,E*.9,.47,.92,.47)}l&&w(x,0,R+4,0,9,9,.25,0,1.18);break}case"stone":{for(let U=0;U<3;U++)v(U===1?d:h,0,(U+.5)*R/3,0,14.9-U*.8,R/3,14.9-U*.8);v(u,0,R+.38,0,15,.78,15);let L=R+3+A+(l?5:0);for(let U of[-1,1])S(m,[U*4,R,0],[-U*1.9,L,0],.45),o&&(v("#ff9740",U*4.8,5.25,7.12,1.4,1.05,.5),v(u,U*5.3,3.91,6.91,2,8,1.06),p("cone",x,U*6.1,R+1.64,4,1,3.48,1));v(m,0,L,0,6,.92,2.5),v(u,0,R+2,0,2,4,2),D(7.42);break}case"myco":{if(p("cliff",d,0,R/2,0,6.7,R+1,6.7),y(0,R,0,8.95,4+A,h,m),C(x,0,R,0,8.84,.58),P(5.52,R-1.56),D(6.35),o||l)for(let L=0;L<5;L++){let U=1.07+L*1.06,z=6*be(U),E=6*Fe(U),N=R*(.34+.43*(L%3)/2);M(x,z,N,E,3.29,.57,3.29),M(L%2?h:m,z,N+.53,E,3.36,.82,3.36)}break}case"thal":{C(u,0,3.32,0,7,6.4),y(0,6.35,0,7.55,6.3,d,h),C(x,0,6.27,0,7.6,.47),D(6.97,!1);for(let L of[-1,1]){let U=R+4+(L===1?4:0);if(p("cliff",u,L*4.3,U/2,-3.9,2.96,U,2.96),C(m,L*4.3,U,-3.9,2.55,.8),o){M(x,L*5.95,8.6,2.65,2.56,2.2,2.83);for(let z=0;z<3;z++){let E=3.8+z*.99,N=2.77+1.4*be(E*5);S(d,[E*L,0,6.6],[E*L,N,7.3],.26),M(m,E*L,N,7.3,.43,.86,.43)}}}break}case"skaari":{if(C(d,0,R*.55,0,7,R*1.1),C(u,0,R,0,8.1,.97),p("cone",h,0,R+3,0,8.72,6.16,8.72),P(6.77,R-1.68),D(6.91),o||l)for(let L=0;L<6;L++){let U=L*tn/3;v(h,be(U)*7.3,R-3,Fe(U)*7.3,3.35,.65,3.8,U)}F(0,R+7,0,A%2?1:-1);break}case"arb":{v(d,0,R/2,0,13,R,13),v(m,0,R,0,14,.75,14),D(6.48,!1),p("roof",h,0,R+2,0,9.63,4,9.63);for(let L of[-1,1])v(u,L*5.53,R/2,6.51,1.17,R,1),o&&v(x,L*5.53,R/2,7.05,.52,R-.8,.24);w(m,0,R+4,0,5.8,5.8,.56,0,.35,tn,10),M(x,0,R+5,0,1.56,2.96,1.56);break}case"rem":{v(u,0,R/2,0,14,R,14),v(h,0,R,0,15,.8,14.6);for(let L=-1;L<=1;L++){let U=R+2+(L+4+A)%3*1.55;v(d,4.22*L,U-1.6,-2.7,3.27,4,6.96),v(x,4.22*L,U+.41,-2.7,2.74,.24,5.47),o&&v(m,4.22*L,R*.5,-7,1.26,R,.39)}if(v(x,0,R-1,7,13.9,.38,.46),D(7,!1),o)for(let L of[-1,1]){v(h,L*5,R*.46,7,2.6,R*.92,1.1);for(let U=0;U<3;U++)v(x,L*5,3+U*1.35,7.59,2,.39,.18)}break}case"choir":{C(h,0,3.2,0,6.4,6.41),y(0,6.4,0,6.7,4.35,d,u),D(6.3,!1);for(let L of[-1,1])C(u,L*6.97,R/2,0,1.27,R),o&&C(x,L*6.97,R-1,0,1.4,.7);w(d,0,R,0,7,R*.84,.8,0,0,tn,12),o&&w(x,0,R,0,7,R*.84,.17,.06,.041,tn,12),M(x,0,R+1,0,1.45,2,1.45);break}case"arch":{v(d,0,R*.48,0,13.3,R,13.3),D(6.7),v(u,0,R,0,14.6,1,14.6),y(0,R,0,7.38,7.35,d,h);for(let L of[-1,1]){v(u,L*5.52,R*.59,6.21,2.11,R*1.18,2.7);for(let U=0;U<3;U++)v(x,L*5.52,R*.55+U*1.4,6.21,2.3,.44,2.91)}o&&w(x,0,3.4,7.47,3,5,.22,0,0,tn,10);break}}}function Mh(i,t,e,n,s){let r=t.alien,[a,o,l,c,f]=$s(r),d=vh[r],{part:u,box:h,post:m,orb:g,tri:x,panel:p,spar:v,halo:C,dome:M}=yh(i,e,n,s,0,1);i.blocks.push([e,s,23]),m(o,0,-1,0,21,6),m(c,0,2,0,20,1.1);let T=(_,S)=>{for(let w=0;w<_;w++)S(be(un*w/_),Fe(un*w/_),w)};switch(r){case"velshari":m(a,0,9,0,16,14),M(0,16,0,18,12,l,c,24),C(c,0,46,0,34,34,2.4,.33,.42,un,48),C(f,0,46,0,32,32,.41,.33,.42,un,48);for(let _ of[-1,1])v(c,[_*11,5,0],[_*22,31,0],1.8),v(c,[_*22,31,0],[_*8,50,0],1.36),v(c,[_*8,50,0],[0,66,0],.73),g(d,_*22,31,0,2.37,4,2.37);T(10,(_,S)=>{m(c,16*_,11,16*S,1.34,17),g(d,16*_,20,16*S,1.63,3.1,1.63)}),C(c,0,8,16.75,4,5,.91,0,0,tn),h(l,0,5,16.32,8,6,1.03),u("round",d,0,46,0,6,12,6);break;case"lumen":m(a,0,12,0,6,20),C(d,0,18,0,18,18,.8,0,1.32),u("round",c,0,38,0,21,17,21),u("round",f,0,55,0,13,17,13),T(15,(_,S,w)=>{let y=38+11*be(w*2.51),b=18+6*Fe(w*2.51);v(a,[0,14,0],[b*_,y,b*S],1),g(w%2?l:a,b*_,y,b*S,8,12,8),v(c,[b*_,y,b*S],[b*_*.65,12+be(w)*6,b*S*.65],.38),g(d,b*_*.65,12+be(w)*6,b*S*.65,1.22,2.43,1.22)}),C(f,0,47,0,36,36,1.18,.22,1.35,un,40);break;case"stone":m(o,0,4,0,18,3.8),m("#ff8225",0,6,0,15,.64),m("#fff898",0,6.4,0,8,.36);for(let _ of[-1,1]){for(let S of[-1,1])v(l,[S*14,2,_*10],[-S*6.6,51,_*6],2.71),v(c,[S*14,2,_*10+.7],[-S*6.6,51,_*6+.7],.61);C(c,0,54,_*5,10,10,1.82),T(8,(S,w)=>v(a,[0,54,_*5],[10*S,54+10*w,_*5],.65)),h(o,_*4,36,0,.72,36,.72),h(c,_*4,14,0,.92,13,8)}h(l,0,50,0,19,3,14),h(o,0,11,0,11,2.28,10),h(o,0,20,0,11,2,10),h(d,0,15,0,7,5,6);for(let _=0;_<5;_++)h(c,_*2-4,15,4.22,.5,8.1,.46);break;case"myco":u("cliff",a,0,28,0,8,55,8),M(0,55,0,26,18,l,a,24),m(d,0,55,0,25.7,1.8),T(12,(_,S,w)=>{let y=14+w*3.3,b=12+4*be(w*2.12);v(a,[0,5,0],[b*_,y,b*S],2.5),g(d,b*_,y,b*S,9.5,2.5,9.5),g(w%2?c:l,b*_,y+2,b*S,10,3.36,10),v(f,[b*_,y,b*S],[12*be((w+1)*tn/6),y+4,12*Fe((w+1)*tn/6)],.52),v(f,[b*_,y,b*S],[_*20,2,S*20],.26)});break;case"thal":u("cliff",o,0,25,0,8,49,8),m(c,0,50,0,7,3);for(let _=0;_<3;_++)C(d,0,52+_*6,0,10+_*5,10+_*5,.83,0,1.37);T(9,(_,S,w)=>{let y=21+16*be(w*2.46);u("cliff",o,_*12,y/2+1,S*12,4.66,y,4.66),m(c,_*12,y+1,S*12,3.79,1.5),g(l,_*14,y*.72,S*14,6.24,5,6.24),M(_*14,y*.72,S*14,6.4,5.25,a,d,10),v(a,[18*_,1,18*S],[21*_,11+6*Fe(w),21*S],.63),g(c,21*_,11+6*Fe(w),21*S,1.21,2.4,1.21)});break;case"skaari":m(o,0,26,0,13,51),u("cone",l,0,60,0,19,19,19);for(let _=0;_<4;_++)m(a,0,12+_*12,0,14.53,2);T(8,(_,S,w)=>{let y=w%2?37:25;h(a,15*_,y,15*S,11,2.5,14,w*tn/4),v(c,[10*_,y-13,10*S],[21*_,y,21*S],1),m(o,17*_,y+10,17*S,.49,21),g(d,17*_,y+20,17*S,1.26);let b=(A,R)=>[17*_+A*S,y+R,17*S-A*_];p(c,b(-3,18),b(3,18),b(3,7),b(-3,7)),x(c,b(-3,7),b(3,7),b(0,4)),x(f,b(-2,16),b(2,16),b(0,9))}),g("#ff4b36",0,70,0,2.17,4,2.17);break;case"arb":m(a,0,6,0,16,7),m(o,0,10,0,14,2),u("roof",c,0,34,0,13,48,13);for(let _=0;_<3;_++){let S=_*tn/3;C(_===1?d:a,0,48,0,30,30,1.36,S,.38+_*.4,un,40),C(c,0,48,0,32,32,.46,S,.38+_*.4,un,40)}u("round",d,0,48,0,10,10,10);break;case"rem":h(o,0,13,0,29,23,29);for(let _=0;_<5;_++){let S=14-_*1.5;h(l,0,26+_*7,0,S*2,6.8,S*2),h(d,0,29+_*7,0,S*2+.48,.67,S*2+.48)}for(let _ of[-1,1])h(a,_*9,14,14,5,21,3),h(d,_*9,14,15.6,1,17,.34);h(o,0,58,0,16,5,16),h(d,0,61,0,10,2,10);for(let _=0;_<9;_++){let S=_*4.3,w=67+_*2.8;h(o,S,w,0,4,3,4),h(d,S,w,2,1.9,.86,.17);for(let y of[-1,1])h(a,S,w,y*3.4,1.8,1.4,2.74)}break;case"choir":u("round",a,0,9,0,16,12,16),T(10,(_,S,w)=>{let y=12+4*(w%4);m(l,15*_,y/2,15*S,2.21,y),m(d,15*_,y,15*S,2.53,1.58)});for(let _=-2;_<=2;_++){let S=61-13*xh(_),w=_*.71;C(a,0,9,0,17,S,1.58,w,0,tn,28),C(d,0,9,0,17,S,.64,w+.083,0,tn,28);for(let y=1;y<12;y++){let b=17*Fe(y*tn/12);g(y%3?d:c,b*Fe(w),9+S*be(y*tn/12),-b*be(w),1.62)}}break;case"arch":m(l,0,8,0,12,13),u("round",d,0,41,0,10,10,10);for(let _=0;_<3;_++){let S=16+_*6;C(f,0,41,0,S,S,1.05,0,0,un,36);for(let w=0;w<20;w++){let y=w*un/20+_*.19,b=un/20-.03,A=(R,I)=>[S*Fe(R)*Fe(I),41+S*be(R),S*Fe(R)*be(I)];for(let R=0;R<5;R++){let I=R*.39-.39;p(R%2?a:l,A(y,I),A(y+b,I),A(y+b,I+.36),A(y,I+.36))}}}for(let _ of[-1,1]){h(o,_*11,11,10,4.5,19,4.5);for(let S=0;S<3;S++)h(d,_*11,13+2.6*S,10,5,.78,5)}C(d,0,4,14,8,11,.81,0,0,tn);break}}var{sin:fe,cos:Oe,PI:cs,hypot:hg,min:ug,max:v2}=Math,Ln=cs*2,dg={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function Sh(i,t,e){let n,s,r=-20,a=0,o=(l,c,f,d)=>{let u=c?.alien&&c.sites.find(p=>p.kind==="farm"),h=u?hg(f-c.x-u.x,d-c.y-u.z):1/0;if(s&&(c!==n||h>360)&&(i.remove(s.root),s.root.traverse(p=>{p.geometry&&p.geometry.dispose()}),n=s=null),h>360)return"";s||(n=c,r=-20,s=pg(t,c.alien),s.root.position.set(c.x+u.x,e(c,u.x,u.z),c.y+u.z),i.add(s.root)),a=l;let m=l-r,g=m>=0&&m<6,x=g?m/6:l%18/18;return s.tick(x,l,g?fe(cs*x):0),h<94?dg[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function pg(i,t){let e=new le,n=new i,s=new i,r=new i,[a,o,l,c,f]=$s(t),d=new Wt(f).multiplyScalar(2.8),u=new Wt("#ffbb48").multiplyScalar(2.5),h=new Wt("#48ebff").multiplyScalar(2.6),m=(w,y,b,A,R,I,D=I,P=I)=>w.part("round",y,b,A,R,I,D,P),g=(w,y,b,A,R,I,D,P,F=0)=>w.part("box",y,b,A,R,I,D,P,F);function x(w,y,b,A,R=40){for(let I=0;I<R;I++){let D=Ln*I/R,P=Ln*(I+1)/R;w.tri(b(D,-A),b(D,A),b(P,A),y),w.tri(b(D,-A),b(P,A),b(P,-A),y)}}let p=(w,y,b,A,R=b)=>x(w,y,(I,D)=>[(b+D)*Oe(I),A+(R+D)*fe(I),0],.31),v=(w,y,b,A)=>x(w,y,(R,I)=>[(b+I)*Oe(R),A,(b+I)*fe(R)],.48),C=w=>{let y=w.finish();return y.castShadow=!1,e.add(y),y},M=(w,y,b,A,R=1)=>{w.position.set(y,b,A),w.scale.setScalar(R)},T;for(let w of[-1,1])for(let y of[-16,18]){let b=w*17;n.part("cylinder",o,b,1,y,3,4,3),n.part("cylinder",c,b,3,y,3.3,.7,3.3),m(n,d,b,4.2,y,1.25,1.8,1.25)}switch(t){case"velshari":p(s,h,19,0,11),p(s,c,18.4,0,10.5);for(let w=0;w<12;w++){let y=w*Ln/12;s.bar(c,[0,0,5],[19*Oe(y),11*fe(y),0],.09)}m(s,c,0,0,5,6,1.8,2.8);for(let w=-2;w<=2;w++)g(s,l,2*w,.6,7,1.6,1.7,1.5);r.part("cone",h,0,0,0,2.2,6,2.2),T=(w,y,b,A,R)=>{M(w,6*fe(b*Ln),22+3*fe(A),-2,1+.25*R),w.rotation.y=.63*fe(b*Ln),M(y,0,9,13,1+.5*R),y.rotation.y=A};break;case"lumen":for(let w=-5;w<=5;w++){let y=(b,A)=>[b*2,A+b*b*.15,Oe(b*.3)*3];s.tri(y(w,0),y(w+1,0),[0,9,0],w%2?a:"#fffce9"),m(r,w%2?u:d,2*w,1.7*Oe(w),0,1.15),w<5&&r.bar(c,[2*w,1.7*Oe(w),0],[2*w+2,1.7*Oe(w+1),0],.2)}for(let w of[-1,1])m(s,c,4*w,-1,0,1.9,2.6,1.9);T=(w,y,b,A,R)=>{M(w,0,14+23*b*b,-3,1-.64*b**8),w.rotation.z=.16*fe(A),M(y,0,8,3,1+.2*R),y.rotation.y=.22*fe(A)};break;case"stone":for(let w of[-1,1]){n.bar(o,[-16,6,w*2],[13,30,w*2],1);for(let y=0;y<12;y++)m(n,h,-16+2.6*y,6.8+2.15*y,w*2,.57);n.bar(c,[w*13,0,0],[w*13,18+w*10.76,0],1.1)}m(s,u,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let w=0;w<6;w++)r.part("cone",h,Oe(w)*3,1,fe(w)*3,1.7,6+w%3,1.7);T=(w,y,b,A,R)=>{let I=b*b;M(w,-16+50*I,7+41.38*I,0,1-I**6),w.rotation.z=.692,M(y,12,6,11,1+.23*R),y.rotation.y=A*.4};break;case"myco":for(let w=0;w<12;w++){let y=14*Oe(w*2.4),b=10*fe(w*2.4);s.bar("#ffe1ac",[0,0,0],[y,1,b],.28),s.bar(a,[y,0,b],[y,5+w%4,b],.5),m(s,w%2?l:d,y,5+w%4,b,2.2,1.2,2.2),r.part("ball",d,.6*y,w,.6*b,.42,.6,.42)}for(let w of[-1,1])m(n,c,w*3,4,0,3,4,5);T=(w,y,b,A,R)=>{M(w,0,.4,0,.2+.85*fe(cs*b)),M(y,0,6+b*17,0,1+.3*R),y.rotation.y=A};break;case"thal":for(let w=0;w<3;w++){let y=w*Ln/3;n.bar(l,[Oe(y)*7,0,fe(y)*7],[Oe(y)*4,11,fe(y)*4],.9)}m(n,l,0,12,0,5),p(n,d,5.6,12);for(let w of[s,r])p(w,h,14,0),v(w,d,14,0);T=(w,y,b,A,R)=>{for(let[I,D]of[[w,0],[y,.5]]){let P=(3*b+D)%1;M(I,0,12,3+15*P,.19+P),I.rotation.y=.36*fe(A)}};break;case"skaari":m(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,h,1,2,2,26,.56,.7);for(let w of[-1,1])s.tri([7,0,0],[-11,0,10*w],[-6,0,0],a),m(s,u,-11,0,w*2,3,1,1);m(r,h,0,0,0,5,.47,.47),T=(w,y,b,A,R)=>{let I=50*b-25;M(w,I,22+2*fe(A),0),w.rotation.x=.3*fe(A),M(y,I+14+33*b,24+2*fe(A),2,b<.6?1:.04)};break;case"arb":m(n,"#09061d",0,18,0,5.1);for(let w=0;w<6;w++){let y=w*Ln/6;g(s,o,13*Oe(y),13*fe(y),0,3.6,3.6,3.6),g(s,d,13*Oe(y),13*fe(y),1.9,2,.61,.34)}p(s,d,13,0),v(r,u,8,0),v(r,d,6.2,0),T=(w,y,b,A,R)=>{M(w,0,18,0,1-.27*R),w.rotation.z=b*Ln,M(y,0,18,0),y.rotation.set(.32,0,A*.46)};break;case"rem":for(let w=0;w<18;w++){let y=w*Ln/18;g(s,o,4*Oe(y),2*fe(y*3),4*fe(y),2,3,2,y),m(r,d,8*Oe(y),3*fe(y*3),8*fe(y),.55)}for(let w of[-1,1])for(let y=-1;y<=1;y++)s.bar(a,[3*w,0,y*2],[w*8,-4,y*6],.48),s.bar(o,[w*8,-4,y*6],[w*9,-9,y*7],.39);m(s,d,0,1,5,1.4),T=(w,y,b,A,R)=>{M(w,0,10+b**4*24,0,ug(1,.12+2*b)),M(y,0,12,0,1.7-b),y.rotation.y=A*2,w.rotation.y=.41*fe(A)};break;case"choir":m(n,u,0,16,0,6.8);for(let w=-4;w<=4;w++)g(n,l,4*w,29-w*w*.28,-3,3.1,4,1,.15*w);for(let w of[-1,1])x(s,u,(y,b)=>[12*Oe(y)+b,8*fe(y)+2*fe(6*y+w)+b,2*Oe(6*y+w)],.45,84);m(r,h,0,0,0,1.7),T=(w,y,b,A,R)=>{M(w,0,18,0,1+.41*R),w.rotation.z=A*.34,M(y,12*Oe(b*Ln),18+9*fe(b*Ln),3)};break;case"arch":for(let w=0;w<6;w++){let y=b=>[Oe(b*cs/3)*4,0,fe(b*cs/3)*4];s.tri(y(w),y(w+1),[0,8,0],w%2?c:u),s.tri(y(w+1),y(w),[0,-8,0],w%2?"#dc8030":u),m(r,w%2?f:h,12*Oe(w*cs/3),12*fe(w*cs/3),0,1.3)}p(r,d,12,0),v(r,c,15,0),T=(w,y,b,A,R)=>{M(w,0,17+2*fe(A),0,1+.28*R),w.rotation.y=A,M(y,0,17,0),y.rotation.set(.3,b*Ln,A*.27)};break}C(n);let _=C(s),S=C(r);return{root:e,tick:(w,y,b)=>T(_,S,w,y,b)}}var{sin:Ie,cos:en,PI:Yo}=Math,ii=2*Yo,Gi="#161431",Yn="#334563",Un="#fff1c1",Ge="#edac39",ls="#ffe890",je="#4feafe",Ir="#fe4654",Pr="#8964ed",Wi=[-1,1];function wh(i,t,e,n="balanced"){let s=new i,r=new le,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,f=t*2.4,d=[];function u(A=0,R=0,I=0){for(;d.length<s.p.length;)d.push(A,R,I)}let h=(A,R,I,D,P,F=P,L=P)=>s.part("ball",A,R,I,D,P,F,L),m=(A,R,I,D,P,F=P,L=P)=>s.part(o?"ball":"round",A,R,I,D,P,F,L);function g(A,R,I,D,P=D,F=c){let L=new K(...R),U=new K(...I).sub(L).normalize(),z=new K().crossVectors(U,Math.abs(U.y)>.88?new K(1,0,0):new K(0,1,0)).normalize(),E=new K().crossVectors(U,z),N=(O,Z,J)=>O.map((Q,ut)=>Q+J*(z.getComponent(ut)*en(Z)+E.getComponent(ut)*Ie(Z))),k=N(R,0,D),G=N(I,0,P);for(let O=1;O<=F;O++){let Z=N(R,O*ii/F,D),J=N(I,O*ii/F,P);s.tri(k,G,Z,A),s.tri(G,J,Z,A),k=Z,G=J}}function x(A,R,I,D=I,P=4){for(let F=1;F<R.length;F++){let L=(D-I)/(R.length-1);g(A,R[F-1],R[F],I+(F-1)*L,I+F*L,P)}}function p(A,R,I=.04,D=o?14:24){for(let P=0;P<D;P++){let F=P*ii/D,L=(P+1)*ii/D;s.tri(R(F,-I),R(F,I),R(L,I),A),s.tri(R(F,-I),R(L,I),R(L,-I),A)}}function v(A,R,I,D,P=!1){let F=R.map((z,E)=>z*.54+I[E]*.46),L=[...F],U=[...F];L[P?1:0]+=D,U[P?1:0]-=D,F[P?0:1]+=.1,F[2]+=.095,s.tri(R,L,F,A),s.tri(R,U,F,Ge),s.tri(I,L,F,A),s.tri(I,U,F,A)}function C(A,R,I,D){h(Gi,A,R,I,D,D*1.26,D),h("#ffb243",A*1.055,R,I+D*.36,D*.82,D*.94,D*.84),h(Gi,A*1.09,R,I+D,.38*D,.81*D,.36*D),h(Un,A*1.11,R+.39*D,I+1.19*D,.24*D),u(3,R,.18)}let M=0;if(a==="velshari"||a==="skaari"){let A=a==="velshari",R=A?["#6233aa","#4254ac","#7331ac"][t%3]:["#ad5727","#b5662a","#914530"][t%3],I=A?"#24b5ca":"#ffbc3b",D=["#fc3c38","#fd5834","#b71742"][t%3];m(R,0,2.84,0,.82,.93,1.43),m(I,0,3.35,.68,.73,.97,.82),g(R,[0,3.42,.69],[0,4.65,.75],.58,.36),g(R,[0,4.53,.75],[0,5.12,1.23],.34,.5);for(let P=0;P<5;P++)h(A?Un:Ge,0,3.79+P*.25,1.18+.021*P*P,.41-P*.022,.24,.22);if(m(R,0,5.28,1.28,.56,.58,.76),A)g(Un,[0,5.21,1.69],[0,5.12,2.34],.35,.155,7),g(Ge,[0,5.13,2.31],[0,4.86,2.38],.17,0),h(Ge,0,3.45,1.54,.43,.48,.17),h(je,0,3.47,1.67,.31,.35,.13);else{g(R,[0,5.21,1.51],[0,5.12,2.64],.48,.29,8),h(Gi,0,5.12,2.62,.28,.18,.16),h("#6e3425",0,4.87,2.05,.39,.19,.68);for(let P=0;P<7;P++)v(P%2?Ge:R,[0,3.23,.44-P*.23],[0,4.93-P*.19,-.4-P*.24],.2)}for(let P=-3;P<=3;P++)v(P%2?D:Ge,[0,5.53,1.25],[P*.26,6.76-Math.abs(P)*.24,-.18+.13*P],.18);u();for(let P of Wi){if(C(P*.435,5.39,1.53,.225),!A){for(let L=0;L<5;L++)g(Un,[P*.29,5.06,1.85+.15*L],[P*.32,4.88,1.87+.15*L],.064,0,3);m(Yn,P*.72,3.72,.63,.45,.51,.61),h(Ge,P*.88,3.7,.73,.37,.42,.49)}x(Ge,[[0,3.42,1.46],[P*.65,3.87,.82],[P*.76,3.38,-.45]],.105);for(let L=0;L<5;L++)h(L%2?Ge:I,P*(.79-L*L*.015),2.92,-.18*L,.12);u();for(let L of A?[-1,1]:[-1]){let U=[P*.51,2.72,L*.84],z=[P*.67,1.89,L*.84+.39],E=[P*.65,.86,L*.84-.19],N=[P*.7,.22,L*.84+.15];if(!A)for(let k of[U,z,E,N])k[2]+=.74;g(R,U,z,A?.29:.47,.22),h(Ge,...z,.24),g(A?R:Ge,z,E,.19,.14),g(Yn,E,N,.13,.18),h(R,...N,.22,.19,.32);for(let k=-1;k<=1;k++)g(Un,N,[N[0]+k*.21,.035,N[2]+.59],.11,0,4);u(P*L,2.68)}let F=[P*.74,2.82,1.87];x(R,[[P*.64,3.67,.74],[P*.98,2.96,1.21],F],.185,.1),h(Ge,...F,.165);for(let L=-1;L<=1;L++)g(Un,F,[F[0]+L*.15,2.73+L*.07,2.24],.082,0,4);u(P*2,3.6)}if(!A){g(R,[0,3.01,-.8],[0,2.3,-4.4],.6,.09);for(let P=0;P<5;P++)h(Gi,0,3.1-P*.165,-1.3-P*.58,.49-P*.08,.37-P*.045,.14);x(Yn,[[-1.74,2.3,1.81],[2.3,3.55,1.92]],.098);for(let P=0;P<4;P++)h(je,1.39+P*.17,3.26+.055*P,1.89,.11,.23,.22);g(ls,[2,3.45,1.91],[3,3.79,1.95],.23,0)}u();for(let P=-2;P<=2;P++){let F=P*.66,L=(A?-3.73:-5.44)+Math.abs(P)*.29,U=A?1.28+P*P*.19:2.15;v([I,D,R,Ge,I][P+2],[0,2.9,A?-.89:-3.67],[F,U,L],.43),A&&(h(Ge,F*.84,U+.33,L+.47,.32,.18,.33),h(I,F*.84,U+.43,L+.47,.23,.17,.24))}u(7)}else if(a==="lumen"){M=.29;let A=["#f76fa5","#bb6ede","#ec72d7"][t%3];m(A,0,4.87,0,1.52,1.58,1.52),m("#ffbb62",0,4.31,0,1.49,.88,1.49),u(0,0,.36);let R=(I,D)=>{let P=1.58*Ie(.19+D*.44);return[P*en(I),4.87+1.58*en(.19+D*.44),P*Ie(I)]};for(let I=0;I<10;I++){let D=ii*I/10;for(let U=0;U<4;U++)x(Ge,[R(D,U),R(D+.314,U+1),R(D+.628,U)],.032,.032,3);let P=1.42*en(D),F=1.42*Ie(D),L=1.17+.72*Ie(7*D);h(A,P,4.09,F,.35,.53,.35),h(ls,P,3.77,F,.192),u(0,0,.57),!(o&&I%2)&&(x(A,[[P,3.96,F],[P*1.18,2.64,F*1.18],[P,L,F]],.038,.02,3),h(I%2?je:ls,P,L,F,.13,.24,.13),u(6,D,.68))}for(let I=0;I<5;I++){let D=.8-.106*I;m(I%2?A:Pr,0,3.66-I*.61,0,D,.53,D),h(ls,0,3.47-I*.61,0,D,.18,D)}u(0,0,.44),p(je,(I,D)=>[(1.83+D)*en(I),4.7+.31*Ie(I),(1.83+D)*Ie(I)]),u(8,4.7,1)}else if(a==="stone"||a==="rem"){let A=a==="stone",R=A?["#554957","#595263","#394b5f"][t%3]:Gi,I=A?je:Ir;m(R,0,2.29,0,1.45,A?1.44:.86,1.79);for(let D=-2;D<=2;D++){let P=2.74-D*D*.102,F=D*.58;if(m(D%2?Yn:R,0,P,F,1.56-.093*D*D,A?1.24:.65,.68),A)g(I,[0,P+.87,F],[0,P+2.14-.18*D*D,F-.29],.37,0);else for(let L of Wi)h(Ir,L*(1.51-.11*D*D),P,F,.08,.13,.23)}u();for(let D of Wi)for(let P=-1;P<=1;P++){let F=[D*(A?1.43:2.15),.15,P*1.6],L=[D*(A?1.52:2.04),A?1.46:2.97,P*1.58],U=[D*(A?1.62:2.58),.76,P*1.86];g(R,[D*.91,2.35,P],L,.45,A?.42:.226),g(Yn,L,U,A?.48:.23,A?.42:.09),g(R,U,F,A?.35:.139,A?.29:.036),h(I,...L,.262),h(R,...F,A?.47:.127,.21,.45),u(D*(P?1:-1),2.48)}if(A){g(R,[0,2.53,1.09],[0,1.68,2.48],.87,.54,9),h(Yn,0,1.83,2.39,.76,.62,.51);for(let D of Wi)g(Un,[D*.52,1.84,2.33],[D*.12,1.36,3.25],.32,0);for(let D=-1;D<=1;D++)h("#ff971f",D*.38,2.11-.09*D*D,2.71,.132);u(0,0,.18)}else{x(Yn,[[0,3.09,0],[0,3.87,0],[.56,4.49,-.21]],.075),h(Ir,.56,4.49,-.21,.15),m(Yn,0,2.43,1.66,.79,.77,.51),u(),h(Ir,0,2.43,2.02,.55,.55,.31),h(Un,0,2.43,2.29,.25,.25,.12);for(let D of Wi)for(let P=0;P<3;P++)h(Ir,D*(.71+.22*Ie(P*1.55)),2+P*.45,1.64,.135);u(0,0,1.1)}}else if(a==="myco"){let A=["#5a238f","#8637ae","#5126ae"][t%3];g("#d5a0ed",[0,.28,0],[.23,2.47,0],.64,.36,9),g("#ecdafa",[.23,2.46,0],[0,4.7,0],.37,.66,9),m("#b989ec",.17,3.5,0,.83,.32,.83),m(Pr,0,4.79,0,2.29,.51,2.29),u(0,0,.26);let R=(I,D,P)=>[D*en(I*ii/16),P,D*Ie(I*ii/16)];for(let I=0;I<16;I++){let D=[0,6.72,0],P=R(I,1.41,6.27),F=R(I+1,1.41,6.27),L=R(I,2.45,4.78+.19*Ie(I*Yo/2)),U=R(I+1,2.45,4.78+.19*Ie((I+1)*Yo/2));s.tri(D,P,F,A),s.tri(P,F,U,A),s.tri(L,U,P,A),s.tri(L,U,[0,4.54,0],I%2?Pr:"#fc9efa"),u(),x("#f4a5fd",[D,P,L],.034,.062,3),h(Un,...R(I,1.69,4.47),.08,.19,.08),u(0,0,.81),!(I%2)&&(x("#eed4ff",[[0,1,0],R(I,1.02,.49),R(I+.4,1.77,.17)],.23,.018),u(I%4===0?1:-1,1))}}else if(a==="thal"){M=.17;let A=["#445cce","#5832be","#344a95"][t%3];m(A,0,3.61,0,1.37,1.86,1.27),m(Pr,0,2.93,0,1.36,.93,1.38),g(A,[0,2.82,1.16],[0,2.4,1.83],.318,.221);for(let R=-3;R<=3;R++)h(Gi,R*.286,3.01,1.36-R*R*.041,.08,.13,.085);u();for(let R=0;R<8;R++){let I=R*Yo/4,D=(L,U,z=0)=>[L*en(I+z),U,L*Ie(I+z)];for(let L=0;L<4;L++)h([je,ls,"#ff9561"][L%3],...D(1.34-.042*L*L,3.54+.42*L,.17*en(L)),.134);u(0,0,.62);let P=.34+.25*(R%2),F=[[0,2.87,0],D(1.22,1.83),D(1.68,P+.27,.16),D(2.33,P,.31),D(2.69,P+.76,.46),D(2.38,P+1.15,.62)];x(A,F,.42,.067,c);for(let L=1;L<5;L++)h(L%2?Ge:je,F[L][0],F[L][1]+.08,F[L][2]+.12,.14);u(6,I,.17)}}else if(a==="arb"||a==="arch"){let A=a==="arb",R=A?"#9baab8":"#7ddaff",I=A?Gi:"#3a8ad6",D=A?je:Un;M=A?0:.18,g(I,[0,A?.24:2.32,0],[0,4.52,0],A?1.07:.52,.7,10),h(I,0,4.3,0,1.09,.49,.57),g(R,[0,4.31,0],[0,5.38,0],.21,.28),m(R,0,5.73,0,.59,.91,.73),u(0,0,A?0:.46);for(let P of Wi){x(D,[[P*.63,4.45,.31],[0,3.66,.67],[P*.46,2.58,.67],[P*.32,A?.3:2.49,A?1:.69]],.041),A&&(v(Yn,[P*.48,4.23,0],[P*.92,5.28,-.35],.39),x(je,[[P*.19,4.96,.31],[P*.26,4.61,.36],[P*.58,4.37,.44]],.04),h(Yn,P*.46,5.98,-.17,.186,.52,.56)),u(0,0,A?.08:.67),h(A?"#080b1e":Un,P*.268,5.61,.57,.231,.324,.17),h(je,P*.31,5.71,.69,.071),u(3,5.61,A?.09:1);let F=[P*1.39,3.83+P*.16,.88];x(A?Yn:R,[[P*.65,4.29,0],[P*1.03,3.33,0],F],.24,.116,c),h(R,...F,.221,.18,.24);for(let L=-1;L<=2;L++)g(R,F,[F[0]+L*.12,F[1]+.39,.94+.063*L],.064,.048,3);if(A)if(P===-1){g(Gi,[-1.39,.15,.88],[-1.39,5.25,.88],.079),h(je,-1.39,5.53,.88,.31);for(let L of Wi)x(Ge,[[-1.39,4.91,.88],[-1.39+L*.46,5.53,.88],[-1.39,6.16,.88]],.054);u()}else x(je,[[1.04,4.72,.88],[1.73,4.72,.88],[1.39,5.32,.88],[1.04,4.72,.88]],.061),u(2,4.35,.35);else{p(Ge,(L,U)=>[(2.43+U)*en(L)+P*1.19*Ie(L),3.58+(3.42+U)*Ie(L),P*1.44*en(L)],.069,32);for(let L=0;L<9;L++)h(je,2.43*en(L*.698)+P*1.19*Ie(L*.698),3.58+3.42*Ie(L*.698),P*1.44*en(L*.698),.12);u(5*P,3.58,.6),x(R,[[P*.24,2.57,0],[P*.36,1.51,.18],[P*.34,.31,0]],.26,.113,c),h(je,P*.34,.28,.12,.15,.11,.32),u(P,2.57,.61)}}if(A){p(je,(P,F)=>[(1.31+F)*en(P),5.63+(1.31+F)*Ie(P),-.82]);for(let P=0;P<13;P++)h(je,1.51*en(P*ii/13),5.63+1.51*Ie(P*ii/13),-.82,.087);u(4,5.63,.53)}}else if(a==="choir"){M=.32,m(ls,0,3.95,0,.94),m(Un,0,3.95,.27,.73),u(0,0,1.22);for(let A=0;A<(o?4:l?8:6);A++){let R=[ls,je,Pr,Ge][(A+t)%4],I=A*ii/(o?4:l?8:6),D=(P,F)=>[(P+F)*en(I+P*1.61),3.95+(P+F)*Ie(I+P*1.61),.71*Ie(P*2+A)];for(let P=0;P<16;P++){let F=.37+P*.146,L=F+.146,U=(16-P)*.018;s.tri(D(F,U),D(L,U),D(L,-U),R),s.tri(D(F,U),D(L,-U),D(F,-U),R),P%4===3&&h(R,...D(F,U+.35),.087)}u(4,3.95,.88)}for(let A of Wi)p(je,(R,I)=>[(2.74+I)*en(R),3.95+A*1.74*en(R)+(.58+I)*Ie(R),2.22*Ie(R)],.037);u(5,3.95,.52)}else throw Error("Unknown visitor "+a);u();let T=s.finish(),_=T.material.clone(),S={value:0},w={value:0},y={value:0},b={value:0};return T.geometry.setAttribute("motion",new de(d,3)),_.onBeforeCompile=A=>{Object.assign(A.uniforms,{stride:S,blink:w,gesture:y,clock:b,drift:{value:M},offset:{value:f}}),A.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+A.vertexShader.replace("#include <begin_vertex>",`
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
  `),A.fragmentShader=`varying float radiance;
`+A.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},T.material=_,T.castShadow=!1,r.add(T),r.userData={stride:S,gesture:y,clock:b,blink:w,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var Ks=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,f])=>({name:i,stone:new Wt(t),fog:new Wt(e),sky:new Wt(n),glow:new Wt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:f,power:Math.min(1,r+a)})),Dr=Ks[0],Th=["104","405","210","540","012","074","620","746","081","502","018","041"],mg={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},pl=new Map;function gg(i,t,e){if(e===0||i===t)return Ks[i];if(e===512)return Ks[t];let n=(i*10+t)*513+e;if(pl.has(n))return pl.get(n);let s=e/512,r=s*s*(3-2*s),a=Ks[i],o=Ks[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return pl.set(n,l),l}function Eh(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=mg[i.id]||Th[(i.id*7+Math.floor(i.id/5))%Th.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function Nn(i,t,e){if(!i?.culture)return Dr;let{u:n,v:s,order:r}=i.zones??=Eh(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),f=Math.min(512,Math.round(Math.abs(c)*1100));return gg(r[1],r[c>0?0:2],f)}function Ah(i){if(!i.culture)return"";let{order:t}=i.zones??=Eh(i);return t.map(e=>Ks[e].name).join(" \xB7 ")}var xg={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Zn(i){if(i.alien)return $s(i.alien);if(!i.paint){let t=xg[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function dn(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return bh(i,t,e,n,s,r,a,o,l,c);let f=t.culture,d=Nn(t,e,s),[u,h,m,g,x]=Zn(t).map((H,tt)=>{let it=new Wt(H);return tt===4?it.lerp(d.glow,d.power*.88):it.lerp(d.stone,d.power*(tt===1?.14:.42)).multiplyScalar(1-d.dark*.68)}),p="#28253a",v=new Wt("#ffb752").lerp(d.glow,d.power).multiplyScalar(1+d.power*.65),C=(...H)=>H.includes(f),{sin:M,cos:T,PI:_}=Math,S=T(r),w=M(r),y=t.wet||C("malay"),b=C("arctic","ger"),A=y?2.35:t.cold?.75:.28,R=(H,tt,it)=>[e+a*(H*S+it*w),n+a*(tt+A),s+a*(it*S-H*w)],I=(H,tt,it,ot,W,It,St,wt)=>i.part(H,tt,...R(it,ot,W),a*It,a*St,a*wt,r),D=(...H)=>I("box",...H),P=(H,tt,it,ot,W,It)=>I("cylinder",H,tt,it,ot,W,It,W),F=(H,tt,it,ot)=>i.bar(H,R(...tt),R(...it),a*ot),L=(H,tt,it,ot)=>i.tri(R(...tt),R(...it),R(...ot),H),U=(H,tt,it,ot,W)=>{L(H,tt,it,ot),L(H,it,ot,W)},z=c==="shed"?1:f==="loft"?l?6:3+t.id%2:C("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||C("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,E=z*8+1,N=(H,tt,it)=>I("roof",it,0,H+tt*.32,0,tt*1.38,tt*.64,tt*1.32),k=(H,tt,it,ot=9,W=9)=>{for(let It of[-1,1])L(u,[-7,H,7*It],[7,H,7*It],[0,H+tt,7*It]),U(it,[ot*It,H,-W],[ot*It,H,W],[0,H+tt,-W],[0,H+tt,W]),o&&F(h,[ot*It,H,W],[0,H+tt,W],.39);D(h,0,H+tt,0,.75,.75,W*2+.4)},G=d.dark,O=d.magic,Z=d.play,J=.5+.5*M(e*31+s*.37);if(o&&G>.08)for(let H of[-1,1]){let tt=6.6*H,it=Math.min(13,E),ot=C("longhouse","arctic","hale")?10.2:8.1,W=G*(4+J*7);F(h,[tt,0,ot],[tt+H*G,it*.64,ot+.35],.36),F(h,[tt+H*G,it*.64,ot+.35],[tt-.9*H,it,ot],.32),F(h,[tt-.9*H,it,ot],[tt+2*H*G,it+W,ot+.6],.26),L(h,[tt,it+W*.4,ot],[tt+H*G,it+W*.62,ot],[tt-H*3*G,it+W*1.13,ot]),G>.35&&(F(h,[tt,it,ot],[tt-H*1.8,it-2,ot+.43],.12),I("ball",v,tt-H*1.8,it-2.5,ot+.43,.52*G,1.14*G,.52*G))}if(o&&O>.07){let H=C("longhouse","arctic","hale")?10.45:8.35;for(let tt of[-1,1]){let it=6.4+O*(2+J*4);F(x,[tt*3.5,.2,H],[tt*3.5,6.4,H],.18),F(x,[tt*3.5,6.4,H],[0,it,H],.19),Z>.18&&I("ball",tt===1?v:g,tt*3.5,7,H,1.16*Z,1.48*Z,1.16*Z)}I("ball",v,0,6.4+O*(2+J*4),H,.85*O,1.65*O,.85*O)}if(y){D(h,0,-.32,0,16,.72,15);for(let H of[-6,0,6])for(let tt of[-6,6])D(h,H,-3,tt,1,6,1);if(o)for(let H=0;H<4;H++)D(h,0,-.55*H-.32,7.7+H*.78,4.6,.62,.95)}else D(t.cold?"#798da2":h,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let H of[-1,1])I("ball",u,5*H,3,0,4,7,8);I("ball",m,0,9,-1,11,5,10),D(p,0,4,-4,11,8,4),o&&(L(g,[-6,0,7],[0,9,4],[1,0,8]),F(h,[6,0,8],[0,10,4],.43),F(h,[-6,0,8],[0,10,4],.43),I("cone",v,3,1.1,6,1.2,2.6,1.2));return}if(b){if(f==="ger"){P(u,0,3.6,0,8,7.2),I("cone",m,0,10,0,8.6,6.5,8.6),P(h,0,13,0,1.9,1.1);for(let H of[1,6.4,7.1])P(H===6.4?g:h,0,H,0,8.15,.45);if(o)for(let H=0;H<12;H++)F(h,[7.9*M(H*_/6),7,7.9*T(H*_/6)],[0,13,0],.1)}else{if(I("round",m,0,.25,0,9.3,10,9.3),o)for(let H=1;H<5;H++)P(u,0,H*1.75,0,9.15*Math.sqrt(1-(H*.17)**2),.31);D(u,0,2.3,7,6.4,4.6,6),I("round",m,0,4,7,3.35,2.1,3.6)}D(h,0,2.8,f==="ger"?8:10,4.6,5.8,.6),D(f==="ger"?x:p,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){D(u,0,3,0,12,6,20);for(let H=0;H<8;H++){let tt=(it,ot)=>[6.3*T(it*_/8),6+6*M(it*_/8),ot];U(H%2?u:m,tt(H,-10),tt(H,10),tt(H+1,-10),tt(H+1,10));for(let it of[-1,1])L(u,tt(H,it*10),tt(H+1,it*10),[0,6,it*10]);if(o)for(let it=-10;it<=10;it+=5)F(h,tt(H,it),tt(H+1,it),.18)}D(p,0,3,10,4,6,.5);return}if(f==="hale"){D("#494944",0,-.25,0,16,.84,15);for(let H of[-1,1])for(let tt of[-6,0,6])P(h,6*H,4,tt,.45,8);if(D(u,0,3,-6,13,6,1),k(6,10,m,10,10),o)for(let H=-9;H<=9;H+=2)for(let tt of[-1,1])F(x,[0,16,H],[tt*10,5.4,H],.16);return}D(u,0,E/2,0,15,E,14);let Q=t.wet?10.3:9;if(o){D(h,0,.72,0,15.45,1.44,14.44),D(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),D(h,0,E-.33,0,15.93,.49,14.83);for(let H=0;H<z;H++){let tt=H*8+4;H&&D(h,0,tt-4,0,15.4,.55,14.4);for(let it of[-1,1]){let ot=C("loft","white")?4.35:C("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;D(h,it*4.65,tt,7.11,ot+.6,4.45,.33),D(d.power>.35?v:t.dry?p:(H+t.id)%2?v:"#6fb5cf",it*4.65,tt,7.34,ot,3.9,.19);let W=(at,bt,mt)=>[it*at,tt+bt,mt],It=(at,bt,mt,X,B,st)=>U(st,W(at,X,bt),W(at,B,bt),W(at,X,mt),W(at,B,mt)),St=ot*.56;D(h,it*7.6,tt,0,.4,4.5,ot+.5);let wt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(It(7.83,-St,St,-1.94,1.94,p),It(7.85,-St+.15,St-.15,-1.45,1.81,wt),L(t.dry?"#825943":"#b4d9e2",W(7.88,1.8,-St+.16),W(7.88,.16,-St+.16),W(7.88,1.8,St-.16)),It(7.91,-.093,.093,-1.93,1.92,h),It(7.91,-St,St,.45,.66,h),ot>2&&(D(t.cold?"#f2f4ff":x,it*7.84,tt-2.15,0,1.21,.28,ot+1.31),D(h,it*7.81,tt+2.28,0,.96,.43,ot+1.1)),H===0&&!t.cold&&!t.dry&&C("edo","han","guild","tudor","paraty","salon","colonial","roma")){D(h,it*8,tt-2.51,0,1.26,.76,ot+.53);for(let at=0;at<6;at++){let bt=(at-2.5)*.56,mt=-1.97+M(e+at)*.24;L(at%2?"#418457":"#65ad42",W(8.2,-2.12,bt-.42),W(8.2,-2.15,bt+.41),W(8.65,mt+.59,bt)),L(at%3?"#ff6277":"#ffc358",W(8.73,mt,bt-.29),W(8.73,mt+.37,bt+.24),W(8.73,mt-.24,bt+.17))}}D(h,it*4,tt,-7.15,ot,4,.45),ot>2&&D(h,it*4.65,tt,7.5,.25,4,.2),C("tudor","guild","edo","han","loft","rus","colonial","salon")&&D(h,it*7.2,tt,7.12,.55,9,.62)}}D(h,0,3.1,7.12,4.7,6.4,.64),D(f==="swahili"?h:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&D(m,0,7.35,8.4,13,.45,3.3),t.cold&&(D(x,0,3,8.2,5,6.5,2.4),D(h,0,2.7,9.53,3.6,5.7,.3))}let ut=(H,tt=m,it=16)=>D(tt,0,H,0,it,.91,it-.5),xt=(H,tt,it)=>{for(let ot=0;ot<tt;ot++){let W=16-ot*12/tt;D(ot%2?it:u,0,H+2+ot*4,0,W,4,W),ut(H+4+ot*4,ot%2?x:h,W+.7)}};switch(f){case"nile":ut(E,g),ut(E+1,x,17);for(let H of[-1,1]){let tt=H*6;D(u,tt,E*.52,7.7,4,E+3,3),D(h,tt,E+2,7.7,4.5,.7,3.5),l&&(P(x,tt,E+6,7.7,.76,9),I("cone",x,tt,E+11,7.7,1,2,1))}D(g,0,7,8,9,1,1),I("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if(xt(E,l?5:2,m),o)for(let H=-2;H<=2;H++)D(h,H*3,E-1,7.6,1,.9,1.45);break;case"babel":ut(E,x),ut(E-2,g),ut(1,x);for(let H=-3;H<=3;H++)D(H%2?m:g,H*2,E+1,6,1.3,2,2);for(let H of[-1,1]){D(m,H*6,E/2+2,7.7,3,E+5,3);for(let tt=3;tt<E+4;tt+=4)I("ball",x,H*6,tt,9.24,1,.72,.24)}l&&xt(E+2,3,g);break;case"hellas":case"roma":case"salon":ut(E,x,18);for(let H of[-7,-3,3,7])P(x,H,E/2,9,.53,E),D(x,H,E-.65,9,1.65,1,1.65),P(x,H,.5,9,.89,.85);if(D(x,0,E,8,18,1.4,5),f==="hellas")k(E+1,4.2,m,9.6,10.4),L(x,[-9,E+1,10.3],[9,E+1,10.3],[0,E+5,10.3]),L(g,[-6,E+1.55,10.4],[6,E+1.55,10.4],[0,E+4.3,10.4]);else if(f==="roma"){if(N(E+1,10,m),o)for(let H of[-5,0,5])I("round",h,H,E-2.6,7.8,2,2.35,.52),I("round",x,H,E-2.9,8,1.53,2,.55);l&&I("round","#28857e",0,E+5,0,6,8,6)}else{D(m,0,E+2,0,14,4,13),N(E+4,8,m);for(let H of[-4,0,4])D(x,H,E+2,6.7,2.3,3,1);l&&I("round",g,0,E+8,0,4,5,4)}break;case"pueblo":ut(E,u),D(u,-2,E+3,-2,10,7,10),D(h,-2,E+3,3.2,2.2,3.4,.3);for(let H=-3;H<=3;H++)P(m,H*2,E,7,.38,1.5);if(o){for(let H of[3,5])F(h,[H,0,10],[H,E+3,6.5],.23);for(let H=1;H<10;H++)D(h,4,H,10-H*.29,2.4,.25,.4)}break;case"sahel":ut(E,u);for(let H of[-6,-2.5,2.5,6]){D(m,H,E/2,7.3,1.2,E+3,1.8),I("cone",u,H,E+2,7.3,1.15,3,1.15);for(let tt=2;tt<E;tt+=3)D(h,H,tt,8.5,.48,.46,2.4)}l&&I("cliff",m,0,E+6,0,4,13,4);break;case"swahili":case"stone":case"wind":ut(E,u);for(let H of[-1,1])D(h,H*2.4,3.6,7.7,.7,7.3,.82);if(D(h,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let H of[-1,1])for(let tt=1;tt<=5;tt++)I("ball",x,H*1.25,tt,7.88,.14,.14,.17);D(h,0,E,8,16,.8,4);for(let H=-7;H<=7;H++)D(h,H,E+1,9.8,.28,2,.31)}else if(f==="wind"){D(u,3,E+6,0,6,13,5);for(let H=-1;H<=1;H++)D(p,3+1.6*H,E+8,2.6,.98,6,.32);D(h,3,E+12,0,7,1,6),I("round",m,-3,E,0,4,4,4)}else if(I("round",m,0,E,0,7,4.3,6),o)for(let H=1;H<E;H+=1.4)D("#c5ab87",0,H,0,15.08,.14,14.05);break;case"white":for(let H=0;H<=z;H++)D(u,0,H*8+.3,1,16,1,18),I("cylinder",u,5,H*8+.3,7,3.1,1,3.1),H<z&&D("#274b61",0,H*8+5,7.6,14,1.9,.3);D(u,-3,E+1,0,6,3,9);break;case"loft":if(ut(E,h),ut(E+.8,m,17),o)for(let H=0;H<z;H++){D(h,0,H*8+1,8.4,6,.36,2);for(let tt of[-2.6,2.6])F(h,[tt,H*8+1,9],[tt,(H+1)*8+1,9],.17);F(h,[-2.6,H*8+1,9],[2.6,(H+1)*8+1,9],.25)}if(l||e%3>1){for(let H of[-1,1])for(let tt of[-1,1])D(h,2.5*H,E+3,2.5*tt,.6,6,.6);P("#995136",0,E+8,0,4,7);for(let H of[5,10])P(h,0,E+H,0,4.2,.44);I("cone",m,0,E+13,0,4.5,3,4.5)}else P(u,4,E+7,-4,1.4,16);break;case"han":case"edo":for(let H=0;H<(f==="han"?2:1)+(l?1:0);H++){let tt=E+H*5,it=Q-H*1.4;H&&D(u,0,tt-2,0,1.46*it,5,1.4*it),D(h,0,tt,0,2*it,1,2*it),N(tt+.4,it,m);for(let ot of[-1,1])for(let W of[-1,1])L(m,[ot*it,tt,W*4],[ot*4,tt,W*it],[ot*(it+1),tt+(f==="han"?4:2),W*(it+1)]),o&&D(g,ot*.8*it,tt-.65,W*.8*it,2,1.3,2)}if(o){for(let H of[-1,1])if(I("round",g,H*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let tt=0;tt<5;tt++)D(h,H*(3.2+tt*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":xt(E,l?5:2,f==="khmer"?m:g);for(let H=-2;H<=2;H++)H&&D(h,H*3.2,E/2,7.6,1,E,1.3),o&&I("ball",x,H*2,E+2,7.3,.95,1.21,.82);I("round",x,0,E+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":k(E,f==="ranch"?4:6,m,9.5,Q),D(m,0,7.5,8.7,17,.68,4.7);for(let H of[-7,-3,3,7])D(f==="paraty"?h:x,H,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(D(h,5,E+3,-3,2.2,9,2.2),o)for(let H=1;H<9;H++)D(x,0,H,-7.05,15,.12,.14)}else if(f==="paraty"){for(let H of[-1,1])for(let tt of[-1,1])D(g,4.65*H+tt*1.98,4,7.54,1.1,4.2,.48);ut(E,h)}else D(x,-5,E+3,-3,2.4,11,2.4);break;case"andean":k(E,9,m,9.3,Q);for(let H=1;H<9;H+=1.8)D(h,0,H,0,15.2,.14,14.15);for(let H of[-1,1])F(h,[2.35*H,0,8.15],[1.58*H,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":k(E,f==="oar"?5:10,m,10,10);for(let H of[-1,1])F(h,[H*9,E,10],[-H*2,E+(f==="oar"?7:13),10],.44),f==="fjord"&&I("cylinder",g,H*4,5,8,1.8,.6,1.8),f==="oar"&&F(x,[H*7,1,8],[H*4,E+4,9],.32),f==="malay"&&L(g,[H*8,E,10],[0,E+10,10],[H*5,E+9,10]);break;case"rus":if(k(E,10,m),o)for(let H=1;H<E;H+=1.3)D(h,0,H,0,15.5,.38,14.2);l&&(P(x,0,E+10,0,3.4,8),I("round",g,0,E+15,0,5,5,5),I("cone",g,0,E+20,0,4,8,4),P(x,0,E+24,0,.26,5));break;case"tudor":case"guild":k(E,11,m);for(let H of[-1,1])F(h,[7*H,E,7.5],[0,E+9,7.5],.35);if(f==="tudor"){for(let H=-2;H<=2;H++)D(h,2.1*H,E+2,7.4,.55,5,.61);for(let H of[-1,1])F(h,[7*H,8,7.8],[2*H,E,7.8],.34)}else l&&(P(h,0,E+10,0,3,9),I("cone",m,0,E+21,0,4,14,4));break}}var{cos:xe,sin:re,PI:Te,hypot:L2}=Math,Ei="#67412e",Pe="#fff0bd",Je="#efb64d",si="#292336",Zo=["#f04b31","#ffba25","#92bf43","#9e5585"],jo=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Tn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Rh(i,t,e,n,s,r){let[,a,o,l]=Zn(t),f=Nn(t,e,n).glow.clone().multiplyScalar(1.55);for(let d of[-1,1])for(let u of[-1,1]){let h=e+d*10.7,m=n+u*13.6,g=s(h,m);if(roadDistance(t,h,m)<6||coastDistance(t,h,m)<18)continue;let x=(T,_,S)=>[h+d*T,g+_,m+S],p=(T,_,S,w,y,...b)=>i.part(T,_,...x(S,w,y),...b),v=(T,..._)=>p("box",T,..._);if(t.alien){p("cylinder",a,0,1,0,2.2,2.8,2.2),p("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let T=-1;T<=1;T++){let _=T?3.4:4.25;p(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",T?o:f,0,_,T*1.45,.78,T?.7:1.44,.78)}i.blocks.push([h,m,2.45]);continue}let C=(t.id+3*d+u+8)%5,M=d===u?l:jo[C];if(r&&d!==u){for(let T of[-1,1]){p("cliff",a,0,1,T*1.34,1,2.5,1);for(let _ of[.35,1.73])p("cylinder",si,0,_,T*1.34,1.02,.19,1.02)}i.blocks.push([h,m,2.45]);continue}for(let T of[-1,1])i.bar(a,x(-2,0,T*3.6),x(-2,5.8,T*3.6),.15),i.bar(a,x(2,0,T*3.6),x(2,7.3,T*3.6),.17),i.bar(Ei,x(-2,5.8,T*3.6),x(2,7.3,T*3.6),.15);for(let T=0;T<8;T++){let _=T-4,S=T%2?Pe:M;Tn(i,x(-2.4,5.7,_),x(2.45,7.51,_),x(2.45,7.51,_+1),x(-2.4,5.7,_+1),S),i.tri(x(-2.4,5.7,_),x(-2.4,5.7,_+1),x(-2.4,5,_+.5),S)}v(a,-.9,.92,0,2.3,2,7);for(let T of[.32,1.91])v(Je,-2.11,T,0,.15,.12,7.1);for(let T=-1;T<=1;T++){v("#b07642",-1,2.1,T*2.23,2,.42,2.11);let _=Zo[(C+T+1)%4];for(let S=0;S<5;S++)p("ball",_,-1+.49*xe(S*1.57),S===4?2.99:2.53,T*2.23+.5*re(S*1.57),.41,.39,.4)}p("ball",f,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([h,m,3.97])}for(let d of[-1,1])for(let u of[-1,1]){let h=e+d*11.5,m=n+u*47,g=s(h,m);if(!(roadDistance(t,h,m)<7||coastDistance(t,h,m)<15)){i.part("cliff",a,h,g+1,m,1.8,2.4,1.8),i.part("cylinder",Je,h,g+2,m,1.61,.15,1.61),r||(i.bar(a,[h,g+1,m],[h,g+9,m],.21),i.part("round",f,h,g+9,m,.81,1.3,.81),i.part("roof",o,h,g+10.4,m,1.41,1,1.41));for(let x=0;x<9;x++){let p=x*2.4,v=h+xe(p)*1.38,C=m+re(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",v,g+2.4,C,.89,.78,.89),i.part("ball",x%2?Pe:Zo[t.id%4],v,g+3.15,C,.47,.5,.46)}i.blocks.push([h,m,2.06])}}}function Ih(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(t,s+c,r+f)>-4)return!1;let a=jo[(t.id+n+1)%5],o=(c,f,d)=>[c+s,f,d+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let f=(d,u,h)=>{let[m,g,x]=l[d];return o(g*u*(.73+.27*h),-1.3+h*(x+1.3),m)};for(let d of[-1,1]){for(let u=0;u<4;u++)Tn(i,f(c,d,u/4),f(c-1,d,u/4),f(c-1,d,(u+1)/4),f(c,d,(u+1)/4),[Ei,a,Pe,a][u]);i.bar(Je,f(c,d,1),f(c-1,d,1),.14)}Tn(i,f(c,1,1),f(c,-1,1),f(c-1,-1,1),f(c-1,1,1),"#bf8749")}i.bar(Ei,o(0,1,0),o(0,19,0),.26),i.bar(Ei,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(si,o(0,17,0),o(0,3.3,c*9),.069);for(let f=0;f<6;f++){let d=(u,h)=>o(n*re(u*Te/6)*1.14,4+u*2.08,c*(.3+h*(6-u)));Tn(i,d(f,0),d(f,1),d(f+1,1),d(f+1,0),f===3||c<0&&f===1?a:Pe)}i.bar(Ei,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Ch={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},_g={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Qs(i){return i.alien?i.culture:Object.keys(Ch).find(t=>Ch[t].includes(i.id))||"human"}function Ph(i){return i.alien?i.tradition:_g[Qs(i)]||""}var vg=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],ml={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function gl(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=ml[r?.kind]||ml.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],f=!s&&t>0&&(t+e.id)%6===2,d=!s&&t>1&&(t+e.id)%7===4&&!f&&c!=="watch",u=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,h=["han","edo","chola","khmer","malay"].includes(e.culture),m=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),p=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[v,C,M,T,_]=Zn(e),S=a==="ultra",w=a==="lite",y=new le,b=new i,A=n==="centaur",R=n==="reef",I=n==="dwarf",D=n==="giant",P=R?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,F=vg[P][(t+e.id)%6],L=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),U=jo[(t+e.id)%5],z=["#713321","#b36b32","#e4c5a7"][t%3],E=n==="broad"?1.62:n==="slender"?.68:I?1.25:A||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],N=n==="stride"?4.9:I?1.29:A?2.65:1.8,k=N-1.8+(A?.65:0),G=n==="reach"?2.98:1.4,O=(q,Y,j,rt,ht,yt,Ot,Ct)=>{if(q==="ball"&&ht>.5&&yt<.34&&Ct<.17){let Rt=Tt=>[j+yt*xe(Tt),rt+k+Ot*re(Tt),ht];for(let Tt=0;Tt<6;Tt++)b.tri([j,rt+k,ht+Ct],Rt(Tt*Te/3),Rt((Tt+1)*Te/3),Y)}else b.part(q,Y,j,rt+k,ht,yt,Ot,Ct)},Z=(q,Y,j,rt,ht=rt)=>{let yt=[Y[0]+rt,Y[1],Y[2]],Ot=[j[0]+ht,j[1],j[2]];for(let Ct=1;Ct<=6;Ct++){let Rt=rt*xe(Ct*Te/3),Tt=rt*re(Ct*Te/3),Ft=[Y[0]+Rt,Y[1],Y[2]+Tt],Re=[j[0]+Rt*ht/rt,j[1],j[2]+Tt*ht/rt];b.tri(yt,Ft,Ot,q),b.tri(Ot,Ft,Re,q),yt=Ft,Ot=Re}},J=s?.coat||(c==="watch"?M:c==="envoy"?T:[T,jo[o%5],M,v,"#287780","#754875","#ca4149"][(o+3*t)%7]),Q=c==="porter"?C:m||h?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],ut=R?"#205167":L,xt=u>=2?_:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],H=R?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",tt=(q,Y=8)=>{for(let j=1;j<q.length;j++){let rt=([Rt,Tt,Ft,,Re=0],or)=>[Tt*re(or),Rt+k,Re+Ft*xe(or)],ht=q[j-1],yt=q[j],Ot=rt(ht,0),Ct=rt(yt,0);for(let Rt=1;Rt<=Y;Rt++){let Tt=2*Te*Rt/Y,Ft=rt(ht,Tt),Re=rt(yt,Tt);b.tri(Ot,Ft,Ct,ht[3]),b.tri(Ft,Re,Ct,ht[3]),Ot=Ft,Ct=Re}}},it=(q,Y,j,rt)=>b.tri([Y[0],Y[1]+k,Y[2]],[j[0],j[1]+k,j[2]],[rt[0],rt[1]+k,rt[2]],q),ot=!I&&!A&&!D&&n!=="moss",W=d?.715:ot?.596:A?.69:I?.87:.74,It=n==="stride"?1.11:ot?1.55:A?1:I?1.08:1.32,St=ot?d?.75:.81:A?.92:.96,wt=q=>q<N?q*It:N*It+(q-N),at=s?s.style%7:(o+3*t)%7,bt=!I&&!A&&!d&&(m||u===3||at===1||at===5||p&&t%2),mt=A?2.1:I?1.65:bt?.66:e.cold?1.29:1.5,X=E*(bt?1.21:t%3===1?1.09:.94);tt([[mt,X,.79*E,Q],[mt+.11,X,.8*E,xt],[mt+.19,.98*X,.79*E,J],[2.05,.85*E,.67*E,J],[2.22,.75*E,.59*E,Q],[2.5,.71*E,.57*E,J],[2.74,.7*E,.56*E,J],[3.23,.93*E,.71*E,J],[3.58,.74*E,.5*E,Pe],[3.84,.26,.27]]),n==="broad"&&O("round",J,0,2.88,0,1.54,.91,1.2),O("ball",Je,0,2.36,.69*E,.21,.17,.12);for(let q=0;q<8;q++){let Y=(j,rt,ht)=>[X*ht*re(Te*j/4),mt+rt,.83*E*ht*xe(Te*j/4)];it(q%2?xt:Pe,Y(q,.18,1.01),Y(q+1,.18,1.01),Y(q+.5,bt?.51:.31,.946))}if(at===3||bt||h)for(let q of[-1,1])it(Q,[q*.62*E,3.57,.57*E],[q*.26*E,3.44,.75*E],[-q*.48*E,2.29,.66*E]),it(xt,[q*.77*E,2.51,.09*E],[q*.73*E,2.21,.31*E],[0,2.35,.81*E]);O("ball",e.cold?Pe:Q,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let q of[-1,1])it(xt,[q*.87*E,3.58,.4],[q*.44*E,3.67,.72],[0,3.13,.78*E]),it(Pe,[q*.44*E,3.67,.72],[0,3.55,.79],[0,3.13,.78*E]),it(xt,[0,3.22,.79*E],[q*.25,2.77,.77*E],[q*.07,2.87,.8*E]);if(O("ball",Je,0,3.2,.84*E,.17,.17,.12),s||x||u>=2||at===4)for(let q of[-1,1]){let Y=(j,rt)=>[q*(.045+j*(.86+rt*.44))*E,3.52+k-rt*(s?2.28:1.81)+j*rt*.32,(-.69-.55*rt+.44*j*j+.08*xe(j*12))*E];for(let j=0;j<6;j++){let rt=j/6,ht=(j+1)/6;Tn(b,Y(rt,0),Y(ht,0),Y(ht,.9),Y(rt,.9),j%3?J:Q),Tn(b,Y(rt,.9),Y(ht,.9),Y(ht,1),Y(rt,1),xt),b.tri(Y(rt,.91),Y(ht,.91),Y((rt+ht)/2,.74),Je)}}if(c==="artisan"||c==="gardener"){let q=c==="gardener"?"#fff1bd":C;for(let Y of[-1,1]){let j=(rt,ht,yt)=>[Y*rt*E,ht+k,yt*E];Tn(b,j(0,2.29,.81),j(.51,2.29,.64),j(.73,mt+.08,.71),j(0,mt+.08,.95),q),Tn(b,j(0,2.96,.81),j(.3,3.06,.78),j(.45,2.45,.64),j(0,2.45,.82),q),b.tri(j(0,2.09,.89),j(.5,2.08,.79),j(.25,1.79,.88),Q)}}else if(u>=2)for(let q of[-1,1]){O("ball",c==="watch"?"#465677":xt,q*.89*E,3.48,0,.56,.34,.57);for(let Y=-2;Y<=2;Y++){let j=(rt,ht)=>[q*(.88*E+.58*xe(rt)),ht,.62*re(rt)];it(Je,j(Y*.49-.26,3.53),j(Y*.49+.26,3.53),j(Y*.49,3.05+.08*xe(Y*3)))}}else if(!s){let q=c==="porter",Y=E*(x?1.21:.92);O("box",C,0,2.76,-Y,q?1.47:1.16,q?1.56:.83,.67),O("box",xt,0,2.96,-Y-.34,q?1.48:1.19,.19,.065),O("ball",Je,0,2.93,-Y-.41,.14,.16,.072),q&&b.bar(Pe,[-.89,3.61+k,-Y],[.89,3.61+k,-Y],.22)}if(h||m||u===3){let q=.84*E;for(let Y of[-1,1]){let j=(rt,ht)=>[Y*q*(.24+.24*rt+.29*ht),2.48+k-ht*(bt?1.65:1.12),E*(.76+.19*ht-.11*rt)];Tn(b,j(0,0),j(1,0),j(1,.87),j(0,.97),Q),Tn(b,j(0,.97),j(1,.87),j(1,.91),j(0,1),xt)}}if(S||u===3)for(let q=0;q<7;q++){let Y=(q-3)*.34;O("ball",q%2?_:Je,.91*E*re(Y),3.26-.17*xe(Y),.83*E*xe(Y),.068,.097,.068)}tt([[3.55,.33,.31,F],[4.04,.29,.29,F]]);let B=b.p.length,st=f?"#fff3e3":R?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];tt([[3.77,.08,.21,F,.43],[3.94,.49,.54,F,.27],[4.18,.76,.78,F,.126],[4.4,.91,.86,F,.096],[4.74,1,.94,F,.045],[5.16,.94,.88,F],[5.6,.28,.22]],16),tt([[3.92,.55,.28,ut,-.52],[4.71,1.08,.84,ut,-.32],[5.32,1.15,1.07,ut,-.13],[5.81,.82,.76,ut,-.13],[6.03,0,0,ut,-.13]],10);let pt=(q,Y,j,rt,ht,yt,Ot)=>{let Ct=[q-Ot,Y,j],Rt=[q+Ot,Y,j],Tt=[q+.31*rt,Y+ht*.34,j+yt*.34+(j>0?.15:-.15)],Ft=[q+rt,Y+ht,j+yt];it(ut,Ct,Tt,Ft),it(ut,Rt,Ft,Tt),it(ut,Ct,Rt,Tt),it(st,Ct,[Tt[0],Tt[1]+.09,Tt[2]],Tt)};for(let q=-3;q<=3;q++){let Y=.295*q,j=-1.22+Y*Y*.6;pt(Y,5.29,j,at===2?.43:.2*re(q),at===2?-1.94+.6*Math.abs(Y):-1.03+.18*re(t+q),-.16,.26)}if(at===1||at===4)for(let q of at===1?[1,-1]:[1]){O("ball",ut,q*.93,5.26,-.66,.51,.56,.52),O("ball",xt,q*.96,4.99,-.76,.46,.19,.45);for(let Y=-1;Y<=1;Y++)pt(q*.99+Y*.19,4.99,-.82,q*(.38+Y*.16),-1.71+.35*Y,-.38,.33)}let gt=d?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],dt=d||o%3===1,kt=b.p.length;for(let q of[-1,1]){let Y=(rt,ht,yt=0)=>[q*rt,4.53+(ht-4.53)*(dt?1.18:f?.68:.91)+k,1.004-.5*rt*rt+yt],j=c==="watch"?.088:(at%3-1)*.065;for(let rt=0;rt<6;rt++){let ht=(Ot,Ct)=>Y(.115+Ot*.092,4.53+j*Ot/6+Ct*.159*re(Te*Ot/6),.019);Tn(b,ht(rt,-1),ht(rt+1,-1),ht(rt+1,1),ht(rt,1),"#fff9ed");let yt=Ot=>Y(.115+Ot*.092,4.558+j*Ot/6+.19*re(Te*Ot/6),.049);Tn(b,yt(rt),yt(rt+1),ht(rt+1,1),ht(rt,1),si)}b.tri(Y(.54,4.66,.06),Y(.75,4.639+j,.04),Y(.65,4.52+j,.04),si);for(let[rt,ht,yt,Ot,Ct]of[[si,4.53,.148,.178,.059],[H,4.51,.122,.139,.083],[si,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Rt=rt==="#ffffff"?.36-q*.052:.36,Tt=Ft=>Y(Rt+yt*xe(Ft*Te/4),ht+Ot*re(Ft*Te/4),Ct);for(let Ft=0;Ft<8;Ft++)b.tri(Y(Rt,ht,Ct+.008),Tt(Ft),Tt(Ft+1),rt)}}let Et=b.p.length;it(F,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),it("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let q of[-1,1])if(it("#762e46",[q*.216,4.105+gt,.928],[0,4.11,.945],[0,4.092-.33*gt,.947]),f){it("#824545",[q*.6,4.38,.827],[q*.81,4.42,.659],[q*.57,4.347,.842]);for(let Y=0;Y<3;Y++)pt(q*(.19+.152*Y),4.098,.924-Y*.085,q*.12,-.64+Y*.14,-.16,.201)}else if(dt)for(let Y=0;Y<3;Y++)O("ball","#ba604b",q*(.32+Y*.083),4.31+.027*re(Y*2),.934-.037*Y,.029,.024,.018);if(at===5||at===6||at===3)for(let q=-4;q<=4;q++){let Y=q*.348,j=q%2?.3:-.28,rt=(ht,yt)=>[re(Y+ht)*(1.13+.19*yt)+.31*re(yt*4+j)*yt,5.41-yt*(at===3?2.47:3.37)+yt*j,-xe(Y+ht)*(1.17+.87*yt)-.3*yt];for(let ht=0;ht<4;ht++){let yt=ht*.25,Ot=yt+.25;for(let Ct of[-1,1])Tn(b,rt(0,yt),rt(Ct*.24*(1-yt*yt),yt),rt(Ct*.24*(1-Ot*Ot),Ot),rt(0,Ot),Ct===1&&ht===1?st:ut)}}for(let q of[-1,1]){if(O("ball",F,q*.96,4.44,0,.17,.26,.16),at%2===0&&O("ball",Je,q*.995,4.24,.12,.083,.16,.092),it(ut,[q*.14,4.87,.994],[q*.6,4.98-.055*(at%3),.835],[q*.32,4.955,.967]),O("ball",P===1?"#9d5257":"#e98c82",q*.61,4.275,.73,.132,.064,.053),it(ut,[q*.66,5.36,.65],[q*1.063,5.12,.27],[q*.865,4.24,.59]),it(ut,[q*.66,5.36,.65],[q*.865,4.24,.59],[q*.73,4.81,.76]),R){for(let Y=0;Y<3;Y++){let j=4.23+k+Y*.26;b.tri([q*.69,j,.17],[q*1.64,j+.29+Y*.21,-.36],[q*.71,j+.39,0],"#ff945b"),O("ball",Pe,q*.57,4.36+Y*.12,.64,.057,.042,.047)}O("ball",Je,q*.84,4.09,0,.13,.23,.13),b.tri([0,2+k,-2.1],[q*1.05,2.4+k,-3.18],[0,2.06+k,-2.93],F)}(D||I||A)&&O("ball",Je,q*.89,3.55,0,.42,.29,.51)}if(!I&&!D){gt>.08&&it("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let q=-2;q<=2;q++){let Y=q*.345;pt(Y,5.46,1.017-Y*Y*.57,at===2?.255:-.16+.04*q,-.53+.14*xe(q+at),.066,.29)}}if(n==="plume"){for(let q of[-1,1])for(let Y=0;Y<5;Y++){let j=q*(1.4+Y*.35),rt=4.6-Y*.44;b.bar(Y%2?Pe:"#8acce9",[q*.44,3.21,-.63],[j,rt,-1.73],.26),b.tri([q*.44,3.21,-.63],[j,rt,-1.73],[j+q*.23,rt+.79,-1.98],Pe)}O("cylinder",Je,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let q of[-1,1]){b.bar(Ei,[q*.49,5,0],[q*.91,6.92,-.14],.14),b.bar(Ei,[q*.75,6.09,0],[q*1.54,6.45,0],.11);for(let[Y,j]of[[.91,6.92],[1.54,6.45],[.48,5.93]])O("round",e.cold?Pe:"#80bf53",q*Y,j,0,.43,.34,.41);O("ball","#fec451",q*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let q=-2;q<=2;q++)O("cone",q%2?"#55f1ed":"#c38bff",q*.38,5.86-.17*Math.abs(q),0,.34,2.1-.3*Math.abs(q),.34);for(let q of[-1,1])O("cliff","#6386b6",q*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){O("round",Pe,0,5.38,0,1.77,.31,1.61),O("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let q=0;q<8;q++)O("ball",Pe,1.37*re(q*.785),6.16,1.22*xe(q*.785),.24,.17,.24)}else if(R)O("cone","#ed6345",0,5.65,0,.43,1.37,.65),O("ball",F,0,2.16,-1.38,.49,.51,1.37);else if(D||I)if(O("round",L,0,3.99,.66,.79,.62,.47),O("ball",F,0,4.26,.97,.23,.17,.19),O("cliff",I?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),O("cylinder",Je,0,5.17,0,1.12,.15,1.08),D)for(let q of[-1,1])O("cone",Pe,q*.85,5.83,0,.24,1.26,.24);else O("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(p)O("round",J,0,5.56,-.13,1.14,.72,1.05),O("ball",Pe,0,6.22,-.13,.32,.35,.31),O("cylinder",Pe,0,5.23,0,1.17,.24,1.15);else if(!s&&(h&&(x||t%2)||c==="gardener")){tt([[5.14,1.02,1.01,Q],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let q=0;q<12;q++){let Y=q*Te/6;it(C,[0,6.24,0],[2.03*re(Y),5.08,2.03*xe(Y)],[2.03*re(Y+.055),5.08,2.03*xe(Y+.055)])}}else if(!s&&(m||e.dry)){tt([[5.08,1.11,1.09,T],[5.26,1.31,1.26,Pe],[5.61,1.36,1.29,v],[6.01,1.04,1.05,Pe],[6.31,0,0]],10),O("ball",_,0,5.41,1.29,.24,.27,.097);for(let q of[-1,1])it(v,[q*.71,5.52,-.94],[q*1.27,5.6,-.36],[q*1.41,3.34,-1.64])}else!s&&g?tt([[5.19,1.57,1.53,Q],[5.34,1.58,1.56,si],[5.36,1.18,1.16,xt],[5.62,1.17,1.16,Q],[u>1?6.99:6.22,1.19,1.18,Q],[u>1?7:6.23,0,0]],10):!s&&h?(O("round",ut,.03,6.22,-.41,.61,.69,.66),O("cliff",xt,0,5.94,-.41,.56,.26,.6),b.bar(Je,[-1.25,5.73+k,-.49],[1.36,6.26+k,-.43],.066),O("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(O("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),O("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),O("cylinder",J,0,5.41,0,1.18,.16,1.18));if(!s&&(u>=2||S)&&!D&&!I){let q=o%2?1:-1;for(let Y=0;Y<3;Y++){let j=q*(.96+Y*.18),rt=5.36-Y*.25;O("ball",Y===1?Je:xt,j,rt,.77,.21,.21,.19),it(xt,[j-.2,rt,.83],[j+.19,rt,.82],[j+q*(.79+.26*Y),rt+1.69-Y*.27,.1])}}if(s){let q=s.style%4;for(let Y=-q-1;Y<=q+1;Y++){let j=Y*.33,rt=.21,ht=(Ot,Ct)=>[re(j+Ot)*(1.15+Ct*.18),5.33+k+Ct,xe(j+Ot)*(1.14+Ct*.24)],yt=ht(.18,.68+.28*xe(Y*2)+.14*q);b.tri(ht(-rt,0),yt,ht(0,.23),Je),b.tri(ht(0,.23),yt,ht(rt,0),J)}O("round",xt,0,5.48,1.25,.14,.21,.085)}let Lt=b.p.length,ne=Lt;A&&(b.part("round",z,0,2.78,-1.46,1.06,1.08,2.43),b.part("ball",z,0,2.79,-3,1.04,1.14,1.2),b.part("cliff",U,0,3.25,-1.58,1.16,1,1.18),b.part("cylinder",Je,0,3.49,-1.58,1.17,.12,1.18),b.bar(L,[0,3.06,-3.66],[0,1.23,-4.78],.38));let _t=Array(b.p.length).fill(0);for(let q=kt;q<Et;q+=3)_t[q]=3,_t[q+1]=4.54+k;function Ut(q,Y,j){for(;_t.length<b.p.length;)_t.push(q,Y,j)}for(let q of[-1,1]){for(let Ct of A?[0,-3]:[0]){let Rt=q*(A?.64:.4*E),Tt=A?z:si,Ft=[Rt,N*.53,Ct+.074];Z(Tt,[Rt,N,Ct],Ft,A?.35:.323,A?.24:.216),Z(Tt,Ft,[Rt,.31,Ct],A?.24:.218,.18),A||(Z(Ei,[Rt,.2,Ct],[Rt,.79,Ct],.21,.266),b.part("ball",xt,Rt,.79,Ct,.283,.082,.286)),b.part("ball",A?si:Ei,Rt,.24,Ct+.1,.36,.28,.52),A&&b.part("ball",Pe,Rt,.68,Ct,.3,.32,.32),Ut(Ct?-q:q,N,Ct)}let Y=-q*E,j=3.57+k,rt=G*(ot?1.34:1.14),ht=[Y*1.16,j-rt*.55,-.075],yt=[Y*1.21,j-rt,.19];b.part("ball",J,Y*.84,j-.24,0,.36,.39,.345),Z(J,[Y*.82,j-.16,0],ht,.336,.224),Z(Q,ht,[Y*1.17,j-rt*.65,.012],.266,.267),Z(xt,[Y*1.17,j-rt*.65,.012],[Y*1.177,j-rt*.7,.04],.27,.274),Z(e.cold?J:F,[Y*1.17,j-rt*.68,.02],yt,.206,.128);let Ot=e.cold?Q:F;if(b.part("ball",Ot,...yt,.17,.255,.19),b.part("ball",Ot,yt[0]+q*.112,yt[1]-.024,.31,.088,.123,.105),!w&&q===1&&!s){let[Ct,Rt,Tt]=yt;if(c==="neighbor")b.part("ball",Zo[(t+e.id)%4],Ct,Rt-.18,Tt+.16,.22,.23,.22),b.tri([Ct,Rt-.32,Tt+.19],[Ct+.32,Rt-.34,Tt+.21],[Ct+.21,Rt-.51,Tt+.18],"#8bb649");else if(c==="watch"||c==="scholar")b.bar(C,[Ct,Rt-.94,Tt],[Ct,Rt+1.42,Tt],.057),b.part("ball",c==="watch"?"#ffcd62":T,Ct,Rt+1.54,Tt,.24,.42,.24),b.part("cone",Q,Ct,Rt+1.98,Tt,.31,.33,.31);else if(c==="gardener"||c==="trader"){b.part("cliff","#b4703d",Ct,Rt-.42,Tt+.38,.47,.58,.44);for(let Ft=0;Ft<3;Ft++)b.part("ball",Zo[(Ft+t)%4],Ct+xe(Ft*2)*.24,Rt-.12,Tt+.38+re(Ft*2)*.24,.18,.19,.18)}else c==="artisan"&&b.part("box",si,Ct,Rt-.21,Tt+.27,.26,.26,.63)}Ut(2*q,j,0)}let zt=3.77+k;for(let q=0;q<b.p.length;q+=3){let Y=q>=B&&q<Lt;if(A&&q>=ne&&!_t[q])continue;let j=Y?W:St;b.p[q]*=j,b.p[q+2]*=j,b.p[q+1]=Y?wt(zt)+.09+(b.p[q+1]-zt)*W:wt(b.p[q+1]),_t[q]&&(_t[q+1]=Y?wt(zt)+.09+(_t[q+1]-zt)*W:wt(_t[q+1]),_t[q+2]*=j)}let Nt=b.finish(),Pt=Nt.material.clone(),Kt={value:0},qt={value:0},ce={value:0};Nt.geometry.setAttribute("hinge",new de(_t,3)),Pt.onBeforeCompile=q=>{q.uniforms.stride=Kt,q.uniforms.blink=qt,q.uniforms.wave=ce,q.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+q.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Nt.material=Pt,Nt.castShadow=!1,y.add(Nt),y.userData.stride=Kt,y.userData.blink=qt,y.userData.trade=c,y.userData.gesture=ce;let $=s?.88+.048*(t%4):d?.754:f?.89:.927+.038*(o%5);return y.scale.setScalar($*(D?2.13:I?.69:A?1.18:1)),y}function yg(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Qs(i)==="giant"?.5:1)))}function Dh(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,f,d,u=n)=>{let h,m=1/0;if(c)for(let T of c.districts){if(!ml[T.kind])continue;let _=f-c.x-T.x,S=d-c.y-T.z,w=T.kind==="capital"?255:174,y=(_*_+S*S)/(w*w);if(y>=1)continue;let b=y*(T===r?.81:1);b<m&&(m=b,h=T)}if(!h){for(let T of s)T.visible=!1;return}if(r!==h||o!==u){for(let T of s)i.remove(T),T.children[0].geometry.dispose(),T.children[0].material.dispose();r=h,o=u,a=Qs(c)==="giant",s=[]}let g=h.kind==="ward",x=h.kind==="farm",p=h.kind==="capital",v=yg(c,h),C=xe(l*Te/180),M=u==="lite"?Math.max(3,Math.ceil(v*.64)):v;for(;s.length<M;){let T=c.alien?wh(t,s.length,c,u):gl(t,s.length,c,Qs(c),null,h,u);s.push(T),i.add(T)}for(let T=0;T<M;T++){let _=s[T],S=_.userData,w=S.trade;if(_.visible=T<2||w==="watch"||C>-.12-.085*((T+c.id)%7),!_.visible)continue;let y=w==="neighbor",b=h.kind==="town"&&T>=2&&(w==="trader"||w==="gardener"||w==="artisan"),A=g?h.end/2-3:y?28:x?44:p?94:b?9+Math.floor(T/2)*1.92:T<2?45:T<6?49:h.kind==="port"?48+T*.72:51+Math.floor(T/2)*1.67,R=!y&&(p?T%3!==0:!x&&!g&&!b&&T%2),I=A*Te/4.1,D=y?8:b?7.5:w==="watch"?1.8:3.7,P=((y?2:T)*2.4+1.02+Te/2)/Te,F=l+P*I+Math.floor(P)*D,L=Math.floor(F/(I+D)),U=F-L*(I+D),z=L*Te-Te/2+Math.min(1,U/I)*Te,E=Math.max(0,Math.min(1,(U-I)*3,(I+D-U)*3)),N=y?(T===2?-1:1)*(a?3.15:2.46):b?(T%2?1:-1)*(5.33+.42*E):(a?3:4)*xe(z),k=A*re(z);if(h.kind==="town"&&T>0)for(let xt=0;xt<T;xt++){if(!s[xt].visible)continue;let H=s[xt].position,tt=H.x-c.x-h.x,it=H.z-c.y-h.z,ot=k-(R?tt:it),W=N-(R?it:tt);if(ot*ot+W*W<3.24){let It=Math.abs(N)>4.5?-Math.sign(N):W>=0?1:-1;N=Math.max(-5.8,Math.min(5.8,N+It*(1.8-Math.sqrt(ot*ot+W*W))))}}let G=h.x+(R?k:N),O=h.z+(R?N:k);g&&([G,O]=h.point(A+6+k,N)),p&&(R?O+=T%3===1?-24:104:O+=43),x&&(O+=21);let Z=re(5.2*l/_.scale.x+T)*(.11+.37*Math.abs(xe(z)))*(1-E),J=R?Math.atan2(A*xe(z),-4*re(z)):Math.atan2(-4*re(z),A*xe(z))+(g?Math.atan2(h.dx,h.dz):0),Q=y?-Math.sign(N)*Te/2+(g?Math.atan2(h.dx,h.dz):0):b?Math.sign(N)*Te/2:J+.83;_.position.set(c.x+G,e(c,G,O)+.14,c.y+O),_.rotation.y=J+E*Math.atan2(re(Q-J),xe(Q-J)),_.children[0].position.y=.075*Math.abs(Z),S.stride.value=Z,S.clock&&(S.clock.value=l);let ut=y&&u!=="lite"&&Math.abs(re((l+3)*Te/180))<.43;S.gesture.value=E*(ut?.65+1.98*Math.max(0,re(2*l+T)):y?.66+.49*re(4*l+T*3):w==="artisan"?.85+.47*re(l*7):b?1.04+.26*re(l*3):.44+.16*re(l*4)),S.blink.value=Math.max(0,.95-Math.abs((l+T*1.37)%(3.36+.31*(T%5))-2.24)*11),_.scale.y=_.scale.x*(1+.012*xe(4*l+T))}}}var{sin:jn,cos:fs,PI:$o,hypot:Jo,atan2:xl}=Math,bg=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],Mg=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],Sg=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),Lh=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},Uh=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function Nh(i,t,e,n){let s=bg.map(([T,_,S,w,y,b],A)=>{let R=n[T],I=n[Sg.get(T)];return{...Lh(R),name:_,role:S,coat:"#"+w,hair:"#"+y,kind:b,style:A,line:Mg[A],trip:I&&{away:Lh(I),a:Uh(R),b:Uh(I)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let T of s)T.boat||(o.set(T.id,T),T.trip&&(o.set(T.trip.away.id,T),l.push(T)));function c(T,_){if(T.boat){let P=_*.084;return{x:T.x+66*fs(P),z:T.z+36*jn(P),yaw:xl(-66*jn(P),36*fs(P)),sailing:!0,to:7}}let S=T,w=(_+T.style*37)%360;if(T.trip){let{away:P,a:F,b:L}=T.trip;if(w>=90&&w<180||w>=270){let U=w<180,z=w%90/90,E=U?z:1-z;return{x:F.x+(L.x-F.x)*E,z:F.z+(L.z-F.z)*E,yaw:xl(L.x-F.x,L.z-F.z)+(U?0:$o),sailing:!0,to:U?P.id:T.id}}w>=180&&(S=P)}let y=34+T.style%7*4,b=(_+T.style*7)%y,A=b<5,R=Math.max(0,b-5)/(y-5)*$o*2+T.style,I=1.1+T.style%4*.4,D=16+T.style%6*2;return{x:S.x+I*fs(R),z:S.z+D*jn(R),yaw:xl(-I*jn(R),D*fs(R)),id:S.id,rest:A}}function f(T,_){let S=c(T,v(T,_));return(S.sailing?T.boat?"Off ":"Sailing to ":"")+n[S.to??S.id].name}let d,u,h,m,g,x,p;function v(T,_){if(T!==g||_<x||_>=x+21)return _;let S=_-x;if(S<7)return x;let w=(S-7)/14;return _-7*(1-w)*(1-w)*(1+2*w)}function C(T,_,S=!1){let w=c(T,_),{x:y,z:b,yaw:A,sailing:R}=w,I=R?56:T.kind==="giant"?18:10;return S&&(g=T,x=_),{x:y+(R?33:0),y:b+(R?I:Math.sign(fs(A)||1)*I),yaw:R?-.53:fs(A)>=0?0:$o,pitch:R?.29:T.kind==="dwarf"?.59:T.kind==="giant"?.2:.47}}function M(T,_,S,w,y){d&&(d.visible=!1);let b,A;if(_){if(b=o.get(_.id),!b||(A=c(b,v(b,T)),A.id!==_.id||Jo(S-A.x,w-A.z)>173))return""}else{let I=520;for(let D of l){let P=c(D,v(D,T));if(!P.sailing)continue;let F=Jo(S-P.x,w-P.z);F<I&&(I=F,A=P,b=D)}if(!b)return""}let R=!!A.sailing;if((u!==b||R!==h||p!==y)&&(d&&(i.remove(d),d.traverse(I=>{I.isMesh&&I.geometry.dispose()}),m&&m.children[0].material.dispose()),m=b.boat?null:gl(t,12+b.style,n[b.id],b.kind,b,null,y),d=R?wg(t,b.coat):m,R&&m&&(m.position.set(0,4.1,7),d.add(m)),i.add(d),u=b,h=R,p=y),d.visible=!0,d.rotation.y=A.yaw,R?(d.position.set(A.x,.35*jn(1.55*T),A.z),d.rotation.z=.045*jn(T*1.2)):d.position.set(A.x,e(_,A.x-_.x,A.z-_.y)+.12,A.z),m){let I=b===g&&T>=x&&T<x+7;m.userData.gesture.value=I?1.6+.46*jn(T*6):A.rest?.47+.27*jn(T*3+b.style):0,m.userData.stride.value=R||A.rest||I?0:.36*jn(4.4*T)*Jo(.14*jn(A.yaw),fs(A.yaw)),m.userData.blink.value=Math.max(0,1-Math.abs((T+b.style)%4.4-1.21)*13)}return Jo(S-A.x,w-A.z)<(R?115:32)?b.name+" \xB7 "+b.role:""}return{list:s,update:M,meet:C,route:c,where:f,get current(){return u}}}function wg(i,t="#eb5943"){let e=new le,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(u,h)=>[a*(.32+h*(10-7*u)),6+18*u,3-7*u+4*jn(u*$o)*h],c=o/8,f=c+.125,d=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(f,1),d),n.tri(l(f,1),l(f,0),l(c,0),d)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}var _l=new WeakMap,Tg;function Eg(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(s,r,a,o,l,c){t.save(),t.translate(s,r),t.rotate(a),t.fillStyle="rgb("+c+","+c+","+c+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.quadraticCurveTo(-l*.82,-o*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.fill(),t.restore()}for(let s=0;s<2;s++){t.save(),t.translate(s===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let r=0;r<18;r++){let a=(e()-.5)*2.72,o=45+e()*47,l=128+Math.sin(a)*o,c=138-Math.cos(a)*o;n(128,162,a,o+13,18,117);for(let f=0;f<9;f++){let d=e()*6.28,u=l+Math.sin(d)*e()*26,h=c+Math.cos(d)*e()*24;if(s===1){let m=5+e()*9;for(let g=0;g<5;g++)n(u,h,d+g*1.257,m,m*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(u,h,m*.18,0,6.29),t.fill()}else n(u,h,a+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}return new Hi(i)}function vl(i){if(!_l.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*.23;`)},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=Tg??=Eg(),t.alphaTest=.39,_l.set(i,t)}return _l.get(i)}function tr(i,t,e,n,s,r,a,o,l=!1){let c=Math.cos(s),f=Math.sin(s),d=(p,v)=>[t-f*r*p+c*r*v*.46,e+a*v,n+c*r*p+f*r*v*.46],u=i.p.length/3,h=d(-.5,-.42),m=d(.5,-.42),g=d(-.5,.58),x=d(.5,.58);i.tri(h,g,m,o),i.tri(m,g,x,o),(i.sprays??=[]).push([u,l?.5:0])}function Fh(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n]of i.sprays)t.set([n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function Ag(){let i=Pn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=jt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var Cg=`
varying vec2 uvPaper;
uniform sampler2D picture,zMap;
uniform vec2 pixel;
uniform float dusk,night;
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
 gl_FragColor=vec4(c,1.);
}`;function Oh(i,t,e,n,s){Ag(),i.info.autoReset=!1;let r=new Hs(1,1,Mi),a=new Xn(1,1,{depthTexture:r}),o=new Gs,l=new Vs,c=new Qt,f=new fn({uniforms:{picture:{value:a.texture},zMap:{value:r},pixel:{value:c},dusk:n,night:s},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Cg,depthWrite:!1,depthTest:!1}),d=new Ne(new Vi(2,2),f);return d.frustumCulled=!1,o.add(d),()=>{let{width:u,height:h}=i.domElement;!u||!h||((a.width!==u||a.height!==h)&&(a.setSize(u,h),c.set(1/u,1/h)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(o,l))}}function kh(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,f=l%3===0?72+i()*54:19+i()*27,d=68+i()*98;for(let u=0;u<18;u++){let h=i()*2-1,m=(1-h*h)*f*(.5+.54*i()),g=14+i()*25+f*.12;r.push([c+d*h,213-m,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+d*h+i()*g*1.6-g*.8,213-m-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,f,d,u){s.fillStyle=u;for(let h of[0,-e,e])l+h+f<0||l+h-f>e||(s.beginPath(),s.ellipse(l+h,c,f,d,-.1,0,Math.PI*2),s.fill())}for(let[l,c,f,d]of r)a(l+1,c-2,f+1,d+1,"#ffff00");for(let[l,c,f,d]of r)a(l,c,f,d,"#ff0000");for(let[l,c,f,d]of r)a(l-4,c+6,f*.96,d*.91,"#db0000");for(let[l,c,f,d]of r)a(l-8,c+15,f*.94,d*.86,"#9b0000");for(let[l,c,f,d]of r)a(l-9,c+21,f*.88,d*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Hi(t);return o.wrapS=ss,{value:o}}var{sin:Ee,cos:pn,PI:Rg,hypot:Ig}=Math,Pg={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function zh(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*Rg/n;switch(i){case"rise":return[s*19+Ee(r)*6,25+14*Ee(r),7*pn(r)];case"pair":return[26*Ee(r),21+5*pn(r),12*pn(r)];case"glide":return[22*Ee(r*.56),23+4*Ee(r),9*pn(r*.56)];case"chase":return[36*Ee(t*.7-e*.53),23+8*Ee(t*1.4-e*1.06),13*pn(t*.7-e*.53)];case"ring":return[25*pn(r),30+17*Ee(r),5*Ee(2*r)];case"spiral":return[24*pn(r),29+6*s+5*Ee(r),11*Ee(r)];case"sweep":return[32*Ee(t*.53)+s*11,14+15*pn(t*.53)**2+3*s,s*8+8*pn(t*.53)];case"sway":return[14*Ee(r),20+7*pn(2*r),8*pn(r)];case"coil":return[21*pn(r),25+13*Ee(2*r),12*Ee(r)];case"march":return[s*15+14*Ee(t*.4),18+2*Ee(r*2),s*4+6*pn(t*.4)]}}function Dg(i,t){let e=new le,n=new i,s=(...M)=>M.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",f={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],d=s("lion","wolf","stag"),u=s("finch","heron"),h=s("beetle","dragonfly","bee","moth"),m=(M,...T)=>n.part("round",M,...T),g=(M,...T)=>n.bar(M,...T),x=M=>{let T=M.finish();T.castShadow=!1,e.add(T)},p=d?1.6:u?.85:0,v=d?3:u?2.8:1.8;if(m(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(d||u)&&g(f,[1,0,0],[v,p,0],.68),m(f,v,p,0,u?.92:1.27,u?.93:1.23,u?.91:1.33),t==="lion"&&m("#ff792d",2,1.53,0,1.51,2,1.92),d&&m(r,v+1,p-.34,0,.77,.51,.66),u&&g(a,[v+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&m(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){m("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let M=-3;M<=3;M++){let T=[M*.67,-.68,0],_=[M*.75-1,-3-Ee(M),Ee(M)],S=[M*.86,-6-1.6*pn(M),Ee(M)];g(r,T,_,.1),g(a,_,S,.09),m(a,...S,.19,.26,.19)}}if(t==="bee")for(let M of[-1.6,-.45])m(o,M,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let M=0;M<11;M++){let T=(11-M)*.09;m(M%3?f:a,-2-M*.84,Ee(M*.68),0,.86,T,T)}for(let M of[-1,1]){let T=M*(u?.74:1.09);if(m(o,v+.51,p+.23,T,.28,.31,.21),m(r,v+.62,p+.32,T*1.11,.085,.09,.09),d){n.part("cone",f,v,p+1,M*.8,.46,1.75,.5);for(let _ of[-1,1])g(C(),[_*1.45,-.53,M*.65],[_*2.92,-1.94,M*.68],.32);if(t==="stag"){g(a,[v,p+1,T],[v-2.8,p+4.1,T*2],.19);for(let _=1;_<=3;_++)g(r,[v-.7*_,p+1+.8*_,T*(1+.25*_)],[v-.7*_+.3,p+2.9+.72*_,T*(1+.26*_)],.12)}}t==="frog"&&m(f,-1.42,.08,1.71*M,1.2,.95,1.05),h&&g(a,[v,.75,M*.54],[v+1.73,2.33,M*1.55],.09),(s("carp","whale")||u)&&(n.tri([-2,0,0],[-5.9,t==="carp"?M*2:0,t==="carp"?0:3*M],[-4,.2,M*.25],t==="carp"?c:f),g(r,[-2,0,0],[-4,.2,M*.25],.28))}function C(){return t==="wolf"?o:f}x(n);for(let M of[-1,1]){let T=new i,_=s("ray","bat","moth")?8:h||u?6.7:4;for(let S=0;S<4;S++){let w=1.85-S*1.18,y=_*(1-S*.12),b=t==="bat"?o:h?r:f,A=[w,.33,.47*M],R=[w-1.65,.2,.43*M],I=[w-(t==="dragonfly"?S:1.7),.53,y*M],D=[w-2.9,.12,(y-1.46)*M];T.tri(A,R,I,b),T.tri(R,D,I,S%2?a:r),T.bar(S%2?r:a,A,I,.075)}x(T)}return e}function Bh(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let f=discovery(o),d=f?.site;if(!d||Ig(l-o.x-d.x,c-o.y-d.z)>385){n&&r();return}let u=Pg[f.formation];if(n!==f){r(),n=f;let h=Dg(t,f.animal);for(let m=0;m<u;m++){let g=m?h.clone():h;g.scale.setScalar(1.38*(u===1?1.85:u===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[h,m]of s.entries()){let[g,x,p]=zh(f.formation,a,h,u),[v,,C]=zh(f.formation,a+.08,h,u),M=d.x+g,T=d.z+(o.name==="Heron Ring"?-76:76)+p;m.position.set(o.x+M,e(o,M,T)+x,o.y+T),m.rotation.set(.15*Ee(a+h),Math.atan2(p-C,v-g),.09*pn(a+h),"YXZ");let _=.23+.44*Ee(a*(f.animal==="whale"?1.21:3.67)+h);m.children[1].rotation.x=_,m.children[2].rotation.x=-_}}}var Lg={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},we="#201d32",Ae="#fff1cb",Xi="#ffb436",{sin:oe,cos:We,hypot:Lr,PI:Jn}=Math;function $e(i,t,e,n,s,r){let a;for(let[o,l,c,f,d,u]of e){let h=[];for(let m=0;m<n;m++){let g=2*Jn*m/n,x=f*We(g),p=d*oe(g);h.push(t==="x"?[o,l+p,c+x]:t==="y"?[o+x,l,c+p]:[o+x,l+p,c])}if(a)for(let m=0;m<n;m++){let g=(m+1)%n,x=r&&oe((m+.5)*2*Jn/n)<-.66?r:u||s;i.tri(a[m],h[m],h[g],x),i.tri(a[m],h[g],a[g],x)}a=h}}function yl(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var Ug={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function Ng(i,t,e){let n=new le,s=new i,r=[new i,new i],a=n.name=yl(t),[o,l,c]=Ug[a],f=a==="Frost owl",d=a==="Petal fox",u=a==="Dusk wyvern",h=a==="Cloud ray",m=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",p=e==="lite",v=(w,y,b,A,R,I,D)=>s.part("ball",w,y,b,A,R,I,D),C=(w,y,b,A)=>{for(let R=1;R<y.length;R++){let[I,D]=y[R-1],[P,F]=y[R];w.tri(I,D,P,b),w.tri(D,P,F,A)}},M=f||g?.78:1,T=h?.46:g?.73:1;$e(s,"x",[[-1.63*M,0,0,.016,.016],[-1.19*M,.02,0,.29,.34*T],[-.45*M,.09,0,.66,.63*T],[.36,.09,0,.69,.71*T],[.97,.07,0,.49,.54*T],[1.28,.03,0,.06,.08]],p?6:10,o,c);let _=f?.69:1,S=h?.09:f?.62:.4;if((f||d||u)&&(v(o,_,S,0,.76,.71,.74),v(f?Xi:c,_+.61,S-.18,0,.36,.22,.32),f||v(we,_+.93,S-.11,0,.09,.08,.13)),g){v(Xi,.03,1.25,0,.57,.57,.57),v(c,.04,1.25,0,.49,.46,.59);for(let w=0;w<10;w++){let y=(A,R)=>[.03+R*We(A),1.25+R*oe(A),0],b=w*.2*Jn;s.tri(y(b-.17,.49),y(b+.17,.49),y(b,.84),Xi)}}(h||u)&&C(s,Array.from({length:7},(w,y)=>{let b=-1-y*.61,A=.48*oe(y*.84),R=.21-.028*y;return[[b,A-R,0],[b,A+R,0]]}),o,l);for(let w of[-1,1]){let y=r[+(w>0)],b=w*(f||d||u?.48:.43),A=_+(f?.42:d||u?.38:-.12),R=f?.27:g?.13:.2;if(v(c,A,S,b,R*1.4,R*1.42,R),v(we,A+.06,S,b+w*.081,R,R*1.16,R*.81),v("#ffffff",A+.12,S+.073,b+w*(R*.66+.083),.062,.068,.059),d||f||u){let L=[_-(u?.93:.38),S+(d?1.24:.86),w*.76],U=[_+.32,S+.39,w*.18],z=[_+.24,S+.22,w*.69];s.tri(U,z,L,o),s.tri(z,L,[_-.61,S+.19,w*.16],l),s.tri([_+.32,S+.42,w*.29],[_+.27,S+.33,w*.59],[L[0]+.19,L[1]-.33,w*.63],c)}if(m||d){let L=Array.from({length:7},(U,z)=>{let E=oe(z*.61)*.74+z*.09,N=-.93-z*.38,k=w*(.16+z*.23),G=.07+oe(z*Jn/6)*(d?.47:.68);return[[N,E+G,k],[N,E-G,k]]});C(s,L.slice(0,5),o,l),C(s,L.slice(4),c,l)}if(m||u||h)for(let L=0;L<(p?2:5);L++)v(L%2?Xi:c,.45-L*.29,.24,w*(.66-L*.04),.083,.113,.091);if(d)for(let L of[-.67,.51])v(o,L,-.41,w*.29,.22,.31,.21),v(Ae,L+.19,-.57,w*.29,.27,.16,.2);if(g)for(let L=0;L<3;L++){let U=.54-L*.46;s.tri([U,.1,w*.31],[U-.16,-.28,w*1.01],[U-.33,-.68,w*.68],Xi)}let I=h?3.65:m?1.89:d?1.92:2.78,D=g?.6:f?.88:m?.59:.78,P=p?5:x?13:8,F=(L,U)=>{let z=D*(.55+.68*oe(L*Jn))*(1-L*L);return[(u?.84*oe(L*Jn)-L:h?.55*oe(L*Jn)-L*.49:d?-.74*L:-.41*L*L)+U*z,.13+.48*oe(L*Jn)+.12*U+L*L*(h?.72:.16),w*(.29+I*L)]};for(let L=0;L<P;L++){let U=L/P,z=(L+1)/P,E=F(U,1),N=F(z,1),k=F(U,-1),G=F(z,-1),O=u?o:h||d||g?l:c;y.tri(E,N,k,O),y.tri(N,k,G,l);let Z=F((z+U)/2,-1);Z[0]-=(f?.78:h?.19:.58)*(.58+oe(Jn*U)),Z[2]+=w*(f?.57:.21),y.tri(k,G,Z,u?o:L%2?c:l),p||y.tri(E,N,F(z,.78),c),(x||L===3)&&y.tri(F(U,.32),F(z,.09),F(U,-.41),Xi)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:h?1.14:d?1.07:.96,beat:g?11:d?6:h?1.9:u?2.7:4},n}function Vh(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...p)=>p.includes(s),l=new le,c=new i,f=[new i,new i],d=(p,...v)=>c.part("ball",p,...v),u=(p,...v)=>c.part(n==="lite"?"ball":"round",p,...v),h=(...p)=>c.bar(...p);if(l.name=s,e){let p=o("ibis","crane","heron"),v=o("hornbill","macaw","puffin"),C=p?1.8:.69,M=o("glowmoth"),T=M?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?Ae:we;$e(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[C,.31,0,.17,.17]],10,a,Ae),u(a,C,.31,0,.39,.36,.35),M||d(v?Xi:p?"#e34928":we,C+.44,.26,0,p||v?.57:.27,v?.29:.11,.15),d(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let _ of[-1,1]){M&&h(we,[C,.48,0],[1.17,.97,.42*_],.027),d(Ae,C+.12,.39,.28*_,.21,.17,.09),d(we,C+.14,.39,.34*_,.106,.124,.083),d("#ffffff",C+.18,.43,.41*_,.039,.039,.03),p&&h(we,[-.44,0,.12*_],[-2.1,-.13,.13*_],.045);let S=f[+(_>0)],w=[.46,0,0],y=[-.75,0,0],b=[.25,.25,1.45*_],A=[-.94,.18,1.52*_],R=[-.5,.04,2.65*_];if(M){for(let I of[-1,1])S.part("round",T,I*.67,.05,_*1.16,.89,.13,I>0?1.39:1.07),S.part("ball","#155c80",I*.77,.07,_*1.58,.57,.16,.62),S.part("ball",Ae,I*.75,.08,_*1.55,.34,.18,.38);continue}S.tri(w,y,b,a),S.tri(y,A,b,o("macaw")?Xi:a),S.tri(b,A,R,T);for(let I=0;I<6;I++){let D=[-.16-I*.13,.21,_*1.38],P=[-.48-I*.24,.02,_*(2.84-I*.23)],F=[P[0]+.08,.12,P[2]-_*.32];S.tri(D,[D[0]+.29,.24,_*1.53],F,T),S.tri(D,F,P,I%2?T:a),S.tri(D,P,[F[0]-.31,.09,F[2]],T)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let p=o("elephant","mammoth"),v=o("shellback","pangolin","monitor","tortoise","gecko"),C=o("sheep","alpaca","poodle"),M=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),T=v?.42:M?1.93:1.29,_=T+(M?1.33:v?.14:.56),S=M?1.38:1.14,w=o("sunhare","snowhare","redpanda")?.63:p?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(w);let y=o("panda","fox","raccoon","horse","yak")?we:a,b=o("deer","gazelle","elk","fox","cat","coyote"),A=M||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),R=v?.76:1,I=v?.45:p||C?1.03:b?.66:.83,D=b||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),P=b?.635:.79;$e(c,"x",[[-1.48,T,0,.01,.02],[-1.32,T+.02,0,P*.64,I*.68],[-.99,T+.05,0,P*.94,I],[-.61,T+.05,0,P*.98,I*.9],[-.28,T+.06,0,P*.91,I*.82],[.26,T-.02,0,P,I*.98],[.73,T,0,P,I*1.05],[1.13,T,0,P*.76,I*.78],[1.37,T,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,D?Ae:null),v||$e(c,"y",[[.69,T-I*.38,0,.58,P*.79],[.77,T+.22,0,.66,P*.91],[S-.39,T+(_-T)*.49,0,M?.51:.52,.43],[S-.22,_-.12,0,.4,.4],[S,_+.21,0,.29,.3]],10,a);let F=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),L=A?.34:o("cat","hare","snowhare","sunhare")?.19:.24;$e(c,"x",[[S-.63,_,0,.025,.025],[S-.48,_+.03,0,.44,.47*R],[S-.22,_+.04,0,.62,.63*R],[S+.13,_+.02,0,.67,.68*R],[S+.37,_-.01,0,.61,.58*R],[S+.54,_-.11,0,.5,.43*R],[S+.72,_-L+.015,0,.35,.27],[S+.92,_-L,0,.26,.19,D?Ae:a],[S+1,_-L,0,.02,.02,D?Ae:a]],n==="lite"?8:n==="ultra"?16:12,a,D?Ae:null),p||u(we,S+.94,_-L+.085,0,.095,.103,.19);for(let U of[-1,1]){for(let N of[-1,1]){let k=f[+(U*N>0)],G=N*(v?1.02:.82),O=U*(v?.66:.39),Z=v?.15:p?.32:M?.13:.2,J=p||v?.22:1,Q=(xt,H,tt,it)=>[G+xt*J,T*H,O,tt*Z,tt*Z*.87,it],ut=A&&!v?Ae:y;$e(k,"y",[Q(0,1.19,1.06),Q(N<0?-.06:0,.98,M?2.6:1.65),Q(N<0?.08:-.08,.74,M?2.08:1.48),Q(N<0?.12:-.06,.62,1.5),Q(N<0?-.18:.03,.44,1.02),Q(N<0?-.16:.02,.37,1.14,y),Q(-.06,.21,.77,ut),Q(-.06,.14,.9,ut),[G+.04,.16,O,p?.34:.19,p?.34:.15,we],[G+.06,.02,O,p?.35:.22,p?.34:.17,we],[G+.06,.015,O,.01,.01,we]],7,a)}o("raccoon","panda","badger")&&d(we,S+.27,_+.09,U*.49,.31,.26,.18);let z=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",E=F?1.31:A?.82:1;if(u(we,S+.43,_+.11,U*.52,.181*E,.223*E,.148),c.tri([S+.57,_+.23,U*.56],[S+.39,_+.31,U*.601],[S+.13,_+.39,U*.665],we),c.tri([S+.31,_+.16,U*.651],[S+.41,_+.32,U*.598],[S+.13,_+.39,U*.665],we),u(z,S+.49,_+.08,U*.599,.143*E,.168*E,.094),d(we,S+.51,_+.12,U*.633,.095*E,.12*E,.083),d("#ffffff",S+.568,_+.183,U*.698,.062,.062,.046),d("#fff4bd",S+.45,_-.003,U*.688,.037,.035,.024),F&&(d("#ed9e83",S+.21,_-.132,U*.639,.13,.068,.049),c.tri([S+.64,_-.25,U*.46],[S+.85,_-.25,U*.33],[S+.6,_-.186,U*.48],we)),A&&!v){let N=[S-.37,_-.01,U*.54];for(let k=0;k<(n==="ultra"?7:4);k++){let G=N[0]-.15*k,O=_-k*(_-T)*.19;c.tri([G,O+.21,U*.22],[G+.12,O-.26,U*.27],[G-.46,O-.36,U*.22],o("horse","donkey")?we:a)}}if(!v&&!p&&(d(Ae,S+.39,_-.112,U*.504,.224,.115,.122),c.tri([S+.65,_-.095,U*.525],[S+.12,_-.01,U*.627],[S+.26,_-.21,U*.638],Ae)),p)d(a,.78,_,U*.62,.52,.75,.34),h(Ae,[1.48,_-.28,U*.41],[2.38,_-.64,U*.52],.12),h(Ae,[2.38,_-.64,U*.52],[2.67,_-.36,U*.56],.08);else if(!v)if(o("panda","redpanda","bear"))u(y,S-.17,_+.55,U*.48,.243,.294,.255),d("#945453",S-.01,_+.59,U*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let N=[S-.49,_+.84,U*1.05],k=[S-.19,_+.36,U*.29],G=[S-.15,_+.38,U*.88],O=[S-.26,_+.77,U*.63],Z=[S-.54,_+.54,U*.66];c.tri(k,G,O,a),c.tri(G,O,N,a),c.tri(Z,N,G,a),c.tri(Z,O,N,a),c.tri([S-.14,_+.44,U*.53],[S-.15,_+.45,U*.79],[S-.38,_+.762,U*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let N=o("hare")?1.25:o("donkey")?.86:.62,k=[S-.19,_+.38+N*.89,U*.56],G=[S+.1,_+.46,U*.18],O=[S+.05,_+.37,U*.61],Z=[S-.38,_+.36,U*.37];c.tri(G,O,k,a),c.tri(O,Z,k,y),c.tri(Z,G,k,a),c.tri([S+.11,_+.52,U*.27],[S+.09,_+.47,U*.54],[S-.098,_+.38+N*.69,U*.515],"#ee927e")}else d(y,S-.23,_+.48,U*.42,.24,.25,.23);if(o("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let N=o("longhorn","yak","muskox","bison"),k=[S-.38,_+(N?.62:1.38),U*(N?1.63:.67)];if(h(Ae,[S,_+.26,U*.36],k,.12),(N||o("deer","elk"))&&h(Ae,k,[S-.16,k[1]+.52,k[2]+U*.18],.074),o("deer","elk"))for(let G=0;G<2;G++)h(Ae,[S-.18,_+.81+G*.27,U*.54],[S+.21,_+1.19+G*.31,U*.65],.074)}if(o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let N=0;N<9;N++){let k=N%2?.43:.19;d(Ae,N*.205-1.02,T+I*k,U*P*(.966-.43*k*k),.115,.079,.05)}}if(p&&(h(a,[1.7,_,0],[2,.36,0],.25),h(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&$e(c,"x",[[-1.08,T+.34,0,.19,.22],[-1.49,T+.16,0,.24,.18],[-1.66,T-.21,0,.01,.01]],8,a,Ae),o("sunhare","snowhare")){for(let U of[-1,1])d(a,S-.13,_+.97,U*.38,.25,.86,.24),d("#fba083",S+.02,_+1,U*.38,.14,.69,.15);d(Ae,-1.39,T+.27,0,.49,.51,.49)}if(o("pangolin")){for(let U=-3;U<=3;U++)for(let z of[-1,0,1])c.part("cone",U%2?"#945939":"#d89349",U*.38,T+.77-z*z*.28,z*.51,.42,.82,.46);h(a,[-1,T,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let U of[-1,1])d("#30cfbe",.22,.39,U*.87,.93,.19,.89),d("#fff68c",.28,.53,U*1.09,.34,.1,.35),h(we,[.83,.53,0],[1.44,1.13,.45*U],.05);if(o("redpanda")){for(let U of[-1,1])d(Ae,S+.21,_+.28,U*.54,.27,.18,.16);for(let U=0;U<7;U++)d(U%2?Ae:a,-1.34-U*.27,T+.13*U,0,.39,.37,.37)}if(o("shellback")){d("#008377",-.15,T+.39,0,1.29,.91,.89);for(let U=-1;U<=1;U++)c.part("cone","#ffb47d",U*.5,T+1.29,0,.23,.81,.27)}if(C)for(let U=-1;U<=1;U++)d(a,U*.69,T+.43,0,.74,.76,.91);if(o("panda")){for(let U of[-1,1])for(let z of[-1,1])d(we,.78*z,T*.73,U*.47,.39,.51,.36);$e(c,"x",[[.34,T,0,.823,.86],[.63,T,0,.84,.93],[.94,T,0,.8,.85]],10,we)}if(o("camel","bison","yak","muskox")&&d(a,o("camel")?-.2:.58,T+.59,0,.82,.83,.74),o("lion")){u("#84391f",.72,_,0,.51,.99,.99);for(let U=0;U<12;U++){let z=U*Jn/6;c.tri([1,_+.61*We(z-.42),.61*oe(z-.42)],[1,_+.61*We(z+.42),.61*oe(z+.42)],[.48,_+1.28*We(z),1.28*oe(z)],U%2?"#c25a24":"#89341e")}}if(o("tortoise")){u("#754123",-.17,T+.18,0,1.28,.73,.99);for(let U of[-1,1])for(let z=-1;z<=1;z++)d("#cc943d",z*.61-.19,T+.67-.15*z*z,U*.46,.36,.18,.32)}if(o("horse","donkey")&&h(we,[.24,T+.55,0],[1,_+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let U=v?.22:o("horse","donkey")?.54:T+1.02,z=[];for(let E=0;E<8;E++){let N=o("raccoon")&&E%2?we:o("fox")&&E>3?Ae:o("horse","donkey")?y:a,k=o("fox","raccoon")?.21+.21*oe(E*.6):.19,G=E===7?.012:E===6?.12:k;z.push([-1.18-E*.23,T+(U-T)*E/7-.31*oe(E*.5),.17*oe(E*.7),G,G,N])}$e(c,"x",z,8,a)}}l.add(c.finish(),f[0].finish(),f[1].finish());let m=l.children[0].material.clone();for(let p of l.children)p.material=m;let g=new i;if(e)for(let p of[-1,1])g.tri([0,0,0],[p*.5,.13,-1.2],[p*.32,0,-3.2],"#a9ffff");else for(let p=-1;p<=1;p++){let v=p*.41;g.tri([v-.13,.12,0],[v+.13,.12,0],[v-.35,.48+.17*We(p*3),0],"#ffe39c"),g.part("ball","#fff3c3",v-.35,.5+.17*We(p*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(x),l.userData.base=l.scale.x,l}function Hh(i,t,e,n){let s,r=[],a,o=[],l,c,f;function d(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let p of x.children)p.geometry.dispose()}if(s=g,a=null,o=[],r=g?Lg[g.fauna||g.culture].split(" ").map((x,p)=>Vh(i,x,p===2,f)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let p of[1,.61]){let v=Vh(i,x,x.startsWith("glowmoth"),f);v.userData.base*=p,r.push(v)}}g&&r.push(Ng(i,g,f));for(let x of r)x.visible=!1,t.add(x)}function u(g,x,p){l=x,c=p;let v=Math.round(x/384)*384,C=Math.round(p/384)*384,M=155,T=!1;for(let y of g.districts){let b=Lr(x-y.x,p-y.z);b<M&&(v=y.x,C=y.z,M=b,T=y.kind==="town")}if(!T&&M===155&&(Lr(v-x,C-p)>155||g.sites.some(y=>Lr(v-y.x,C-y.z)<305))){a="empty",o=[];return}let _=v+","+C;if(_===a)return;a=_,o=[];let S=n.get(g)?.blocks||[];for(let y of[-1,1])for(let[b,A]of[[8,y<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let R=v+b*y,I=C+A;if(coastDistance(g,R,I)<10||S.some(([P,F,L])=>(P-R)**2+(F-I)**2<(L+5.5)**2))continue;let D=e(g,R,I);if(!(Math.abs(D-e(g,R+3,I+3))>1.7||Math.abs(D-e(g,R-3,I-3))>1.7)){o[+(y>0)]=[R,I];break}}o[2]=[v,C,T];let w=g.name.endsWith(" Ring");o[5]=w?[4,g.name==="Heron Ring"?-112:112]:[v,C+(T?31:0)];for(let[y,b]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let A=v+y,R=C+b;if(!(coastDistance(g,A,R)<17||S.some(([I,D,P])=>Lr(I-A,D-R)<P+10))&&!(Math.abs(e(g,A+5,R)-e(g,A-5,R))>3)){o[3]=[A,R],o[4]=[A+4,R+2];break}}}let h=0,m;return(g,x,p,v,C=Dr,M="balanced")=>{h+=Math.min(.25,Math.max(0,g-(m??g)))*C.speed,m=g;let T=h,_=x?.culture?x:null;if((_!==s||M!==f)&&(f=M,d(_)),!_)return;let S=p-_.x,w=v-_.y;(!a||Lr(l-S,c-w)>12)&&u(_,S,w);for(let y=0;y<r.length;y++){let b=r[y],A=o[y];if(b.visible=!!A,!A)continue;let[R,I]=A,[D,P,F,L]=b.children;if(y===5){let O=T*.55,Z=R+2.6*We(O),J=I+8*oe(O),Q=oe(b.userData.beat*T),ut=e(_,Z,J)+7.65+1.09*oe(2*O)+.16*Q;b.position.set(_.x+Z,ut,_.y+J),b.rotation.set(.19*We(O),Math.atan2(-8*We(O),-2.6*oe(O)),-.095*oe(2*O),"YXZ");let xt=Q*(.31+.24*We(1.6*T))-.18;P.rotation.x=xt,F.rotation.x=-xt,b.scale.setScalar(b.userData.base*(1+.1*C.play));continue}let{dark:U,magic:z,play:E,power:N}=C,k=.5+.5*oe(2*T+y),G=D.material;if(G.color.setRGB(1,1,1).lerp(C.stone,N*.61),G.emissive&&G.emissive.copy(C.glow).multiplyScalar((.018+.058*k)*N),L.visible=N>.07,L.scale.setScalar(N*(.86+.17*k)),L.material.emissive&&L.material.emissive.copy(C.glow).multiplyScalar(.46+.54*k),b.scale.set(1+E*.21,1+U*.41+E*.12*oe(T*6),1+E*.21).multiplyScalar(b.userData.base),y===2||b.name==="glowmoth"){let O=T*.38+_.id+y,Z=y>2?4:A[2]?6:22,J=R+Z*oe(O),Q=I+(y>2?4:22)*We(O);b.position.set(_.x+J,e(_,J,Q)+(y>2?4:A[2]?10:32)+2*oe(2*O),_.y+Q),b.rotation.set(.16,Math.atan2(22*oe(O),Z*We(O)),.04*We(O),"YXZ"),P.rotation.x=oe(7*T)*(.44+.29*We(O*3)),F.rotation.x=-P.rotation.x}else{let O=T*(y?.53:.42)+(y>2?y*.3:y*Jn)+_.id*.5,Z=R+1.84*oe(O),J=I+2.53*We(O),Q=oe(T*(y?6:5)+y);b.position.set(_.x+Z,e(_,Z,J),_.y+J),b.rotation.y=Math.atan2(2.53*oe(O),1.84*We(O)),b.position.y+=z*(.46+.42*oe(T*3+y))+E*Math.abs(Q)*.74,D.position.y=.056*Q*Q,D.rotation.z=.047*oe(2*O),P.position.x=.18*Q,F.position.x=-P.position.x,P.position.y=.13*Math.max(0,We(T*(y?6:5)+y)),F.position.y=.13*Math.max(0,-We(T*(y?6:5)+y))}}}}var{sin:ee,cos:ri,PI:Wh,hypot:er,atan2:bl}=Math,Ce="#ffbd35",nn="#fff5cb",mn="#132039",hs="#83ffed",Gh="#a52e46",Ml={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Ko(i){return Object.keys(Ml).find(t=>Ml[t].includes(i.id))}var Fg={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function Og(i,t){let e=[];for(let[n,s]of Object.entries(Fg))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,f]=a.points[l],d=er(c,f),u=n==="mermaid"?195:390,h=a.x+c*(1+u/d),m=a.y+f*(1+u/d);if(!(t(h,m).offshore<u*.81||e.some(g=>er(g.x-h,g.z-m)<900))){e.push({id:r,x:h,z:m,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function $n(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function kg(i,t,e){let n=new le,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let u=0;u<5;u++)r(o,1.12+u*.33,5.28-u*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Ce,0,6.63,0,1.28,.22,1.2);for(let u of[-1,1])r(mn,u*.44,5.97,1.21,.16,.232,.093),r(nn,u*.42,6.07,1.28,.061,.061,.05),s.part("cone",Ce,u*.73,7.2,.57,.21,1.13,.23),s.bar(c,[u*.78,4.7,0],[u*1.43,3.42,.21],.31),s.bar(l,[u*1.43,3.42,.21],[u*1.56,2,.74],.24),r(hs,u*.99,5.54,.9,.13,.3,.13);for(let u=-2;u<=2;u++)r(Ce,u*.35,4.21+.11*Math.abs(u),.84,.14,.14,.14);s.part("ball",hs,0,7.34,.84,.35,.79,.26);for(let u=0;u<7;u++)r(u%2?c:"#36bfc7",-.32*u,2.26-.22*u,.64+u*.68,1.21-u*.12,.81-u*.06,1.04);let f=new i;for(let u of[-1,1])f.tri([-.46,0,0],[u*2.21,1,2.25],[.53,0,.33],hs);let d=$n(n,f);d.position.set(-1.94,1,4.6),a.push(u=>d.rotation.x=ee(u*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Ce,o*4,7.7,8.64,2.35,2.57,1.33),r(mn,o*4,7.7,9.81,.83,1.93,.61),r(nn,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",Gh,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*Wh/4,f=[0,-4,0];for(let u=1;u<=10;u++){let h=[0,-4+u*2.6,10*ee(u*.33)];l.bar(u%2?Gh:"#882957",f,h,3.4-.3*u),l.part("ball","#fa926c",0,h[1],h[2]-3.4+.3*u,1.45-.103*u,1.3-.08*u,.55),f=h}let d=$n(n,l);d.position.set(ee(c)*12,-2,ri(c)*12),a.push(u=>d.rotation.set(.23*ee(.71*u+o),c,.32*ri(.88*u+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",hs,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",Ce,0,c+.9,0,c*.4,4,c*.35);let f=$n(n,l);a.push(d=>f.position.set(4*ee(d+o*.5),13*Math.exp(-o*.3)+4.5*ee(d*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(nn,[o*3,3,-1],[o*6,11,-7],1.12),r(Ce,o*4.1,2.24,4.48,1.7,1.4,1.2),r(mn,o*4.2,2.2,5.47,.56,1,.53),r(nn,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Ce,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Ce,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?hs:"#0897a5");for(let l=0;l<4;l++)s.part("cone",nn,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Ce,6*o,4,34,1.55,1.68,1.25),r(mn,6.5*o,4,34.4,1.03,1.39,1.12),r(nn,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=ee(o*3)*11,c=ri(o*1.4)*11,f=22+ee(o)*4;s.bar("#815034",[l,12,c],[l+2,f,c],.83);for(let d=0;d<8;d++)s.tri([l+2,f,c],[l+2+7*ri(d*.79),f-1,c+7*ee(d*.79)],[l+2+3*ri(d*.79+.5),f+2,c+3*ee(d*.79+.5)],d%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,f=new i;for(let u of[-1,1]){if(s.tri([u*2,0,3],[u*(o?9:6),-.95,-4],[u*2,-1,-3],l),r(o?hs:Ce,2.27*u,.23,6.39,.49,.55,.55),r(mn,2.4*u,.26,6.47,.41,.45,.46),r(nn,2.66*u,.43,6.73,.115,.14,.13),o)for(let h=0;h<7;h++){let m=4-h*1.48,g=1.22+.42*ee(h*1.35),x=3.3*Math.sqrt(1-(m/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",u*x,g,m,.14,.24,.46)}if(c.tri([0,0,1],o?[u*6,0,-3]:[0,u*5,-3],[0,0,-2],l),!o)for(let h=0;h<3;h++)s.bar(mn,[u*3.09,.77,h*.6+1],[u*3,-.76,h*.6+1.3],.095);if(o)for(let h=0;h<11;h++)f.part("ball","#c1faff",u*.025*h*h,1.3*h-.087*h*h,ee(h)*.49,.19+h*.026,.53,.22+h*.04)}let d=$n(n,c);if(d.position.z=-12,a.push(u=>{o?d.rotation.x=.5*ee(u):d.rotation.y=.74*ee(u*2.53)}),o){let u=$n(n,f);u.position.set(0,2.55,3),a.push(h=>u.scale.setScalar(Math.max(.001,1.74*ee(h*.79)-.72))),n.scale.setScalar(2.17)}}return $n(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function zg(i,t){let e=new le,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?Ce:nn,c=(m,...g)=>n.part("round",m,...g),f=s?"#f89943":r?"#ffd078":"#ffe0da";if($e(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),$e(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),$e(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?nn:o),r&&(n.part("ball",Ce,0,2.57,4.61,.89,.7,1.17),n.part("cone",Ce,0,2.19,5.21,.38,1.22,.43)),a){let m=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);m.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?nn:g%4===2?"#e68532":Ce])}$e(n,"y",m,8,Ce);for(let g of[-1,1])for(let x=0;x<6;x++){let p=3.88-x*.44,v=2.5-x*.364,C=g*(.66-.035*x);$e(n,"z",[[0,p-.23,v+.43,.45,.38],[C,p,v,.54,.51],[C*1.36,p-.15,v-.55,.51,.45],[C*1.25,p-.57,v-1.05,.42,.34],[C*.91,p-1.06,v-1.33,.26,.26],[C*.89,p-1.4,v-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let m=0;m<6;m++){let g=3.88-m*.58,x=2.56-m*.39,p=a?["#9f6eff","#44b9ed","#f692bb"][m%3]:s?Ce:nn;for(let v of[-1,1]){let C=[0,g,x],M=[v*.9,g-.42,x-.12],T=[v*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(C,M,T,p),n.tri(M,T,[v*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let d=[];for(let m of[-1,1]){if(c(mn,m*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":Ce,m*1.03,3.04,3.93,.194,.272,.211),c(mn,m*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",m*1.137,3.22,4.103,.079,.093,.073),n.tri([m*.67,3.39,4.28],[m*1.21,3.41,3.61],[m*1.36,s?3.88:3.59,3.4],mn),!r){c(mn,m*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?Ce:hs,m*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){n.bar(nn,[m*.56,3.69,2.64],[m*1.56,4.79,1.39],.29),n.bar(nn,[m*1.56,4.79,1.39],[m*1.88,5.63,.24],.174);for(let g=0;g<4;g++)n.tri([m*.93,3-g*.36,2.94],[m*.83,3.56-g*.36,2.16],[m*2.43,3.94-g*.69,1.48],g%2?Ce:"#e55736")}$e(n,"y",[[m*.67,3.49,2.64,.4,.45],[m*.72,4,2.68,.39,.29],[m*.88,4.64,2.61,.22,.21],[m*.99,4.98,2.58,.01,.01]],8,s?nn:o),n.tri([m*.56,3.94,2.98],[m*.94,3.93,2.97],[m*.942,4.78,2.75],s?mn:"#ef9a90");for(let g=0;g<2;g++){let x=new i,p=s?mn:Ce;$e(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,p],[0,-3.37,.24,.44,.57,p],[0,-3.38,.23,.02,.02,p]],9,o);let v=$n(e,x);v.position.set(m*.84,-.4,g?1.94:-1.96),d.push(C=>v.rotation.x=a?m*(g?1:-1)*.36*ee(C*3):.91+.12*ee(C*2+g))}if(!a){let g=new i;for(let p=0;p<9;p++){let v=S=>[m*(4+7*ee(S*.26)),1.52*ee(S*.48),3-S*.95],C=S=>[0,0,1.6-.42*S],M=v(p),T=v(p+1);g.tri(C(p),M,C(p+1),o),g.tri(C(p+1),M,T,s?"#da5242":"#90432c"),g.tri(M,[M[0]+m*1.22,M[1]-.15,M[2]-1.17],T,r?nn:Ce);let _=[m*3.96,.49,1.17];if(r){let S=[M[0]+m*.91,M[1]-.02,M[2]-.74];g.tri(_,M,S,"#e59a46"),g.tri(_,S,T,p%2?nn:"#ffd99a")}else g.tri(C(p),[M[0]*.72,M[1]*.72+.04,M[2]*.72],C(p+1),"#ee6d35");p%2===0&&g.bar(s?mn:Ce,C(p),M,.094)}let x=$n(e,g);x.position.y=.84,d.push(p=>x.rotation.z=m*(.22+.6*ee(p*(s?1.8:2.7))))}}let u=new i;if(a)for(let m=-1;m<=1;m++){let g=.41*m;$e(u,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][m+1])}else for(let m=0;m<(s?12:6);m++){let g=.85-m*(s?.052:.09);u.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][m%3]:o,0,a?-m*.51:.19*m,-m*(a?.27:.78),g,g,.98),s&&u.part("cone",Ce,0,.19*m+g,-m*.78,.47,1.42,.47)}let h=$n(e,u);return h.position.z=-2.46,$n(e,n),e.userData.tick=m=>{h.rotation.y=.36*ee(m*1.86);for(let g of d)g(m)},e}function Bg(i,t){let e=[];for(let s=0;s<14;s++){let r=new le;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?mn:nn),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],mn),$n(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),f=l-c,d=ee(c*517+n)*Wh,u=ri(d),h=ee(d),m=7+Math.floor(8*(.5+.499*ee(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<m&&f<.39,!x.visible)continue;let p=(f-.19)*1570-6*g,v=(g%2?1:-1)*(3+g*3)+ee(c+n)*60;x.position.set(r+u*p-h*v,a+36+ee(g*4.2)*6+1.37*ee(s+g),o+h*p+u*v),x.rotation.y=bl(u,h),x.children[0].rotation.z=.66*ee(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function Xh(i,t,e,n,s){let r=Og(n,s),a=Bg(i,t),o=new Map;function l(h,m=0){let g=h==="mermaid"?h+m:h;if(!o.has(g)){let p=h in Ml?zg(t,h):kg(t,h,m);i.add(p),o.set(g,p)}let x=o.get(g);return x.visible=!0,x}let c,f;function d(h,m){let g=Math.floor(h/1500),x=Math.floor(m/1500),p=Math.imul(g,73856093)^Math.imul(x,19349663);if(p!==c){c=p,f=null;let v=Math.abs(Math.sin(p*1e-4)*12345)%1,C=g*1500+750,M=x*1500+750;v<.36&&s(C,M).offshore>480&&!r.some(T=>er(C-T.x,M-T.z)<1100)&&(f={kind:v<.16?"shark":v<.26?"whale":v<.3?"kraken":v<.34?"serpent":"isleback",x:C,z:M,size:.72+Math.abs(p)%10*.074})}return r.find(v=>er(v.x-h,v.z-m)<580)||f}function u(h,m,g,x,p){a(h,g,x,p);for(let w of o.values())w.visible=!1;if(m?.culture){let w=Ko(m);if(!w)return;let y=m.sites.find(z=>z.kind==="town"&&er(z.x+m.x-g,z.z+m.y-p)<252);if(!y)return;let b=l(w),A=w==="unicorn",R=w==="dragon",I=h*(A?.39:R?.18:.26)+(A?-.71:m.id*.07),D=A?3.2:R?64:52,P=A?9:38,F=y.x+D*ee(I),L=y.z+(A?20:-22)+P*ri(I),U=A?1.04:R?2.37:1.74;b.scale.setScalar(U),b.position.set(m.x+F,e(m,F,L)+(A?3.87:R?58+6*ee(I*2):49+4*ee(I*2)),m.y+L),b.rotation.set(0,bl(D*ri(I),-P*ee(I)),A?0:-.2,"YXZ"),b.userData.tick(h);return}if(m)return;let v=d(g,p);if(!v)return;let C=er(v.x-g,v.z-p);if(C>560)return;let{kind:M,size:T}=v,_=l(M,v.id),S=h*(M==="shark"?.34:.13);if(M==="mermaid")_.position.set(v.x,.19*ee(h*1.72),v.z),_.rotation.y=.25*ee(h*.71);else{let w=M==="shark"||M==="whale"||M==="serpent";_.scale.setScalar(T*(M==="whale"?2.17:1));let y=w?31*ee(S):0,b=w?12*ri(S):0;_.position.set(v.x+y,(M==="shark"?-1.45:0)+T*.92*ee(h*1.14)-Math.max(0,C-410)*.35,v.z+b),_.rotation.y=w?bl(31*ri(S),-12*ee(S)):.29*ee(h*.44)}_.userData.tick(h)}return u.sites=r,u}var{sin:En,cos:Kn,hypot:Vg,PI:qh}=Math;function Yh(i,t,e){function n(v){let C=new t,M=v?"#172238":"#407599",T="#e1fdff";C.part("round",M,0,0,0,1.12,1,3),C.part("round",T,0,-.41,.55,.92,.67,2.43),v||C.part("ball",M,0,-.17,2.99,.49,.29,.86),C.part("ball",M,0,0,-2.47,.59,.48,1.85),C.tri([0,.9,.55],[0,v?3:1.87,-1.14],[0,.71,-1.28],M);for(let _ of[-1,1])C.tri([0,0,-3],[_*1.74,0,-4.3],[0,0,-4.14],M),C.tri([_*.8,0,1.1],[_*2,-.65,-.67],[_*.9,-.47,-.47],M),C.part("ball",v?T:"#142336",_*.87,.16,1.77,.105,v?.27:.09,v?.53:.13);return C.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let v of[-1,1])r.tri([0,0,.45],[v*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,v*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let v of[-1,1]){for(let C=-1;C<=1;C++)l.bar("#cd361c",[v*.42,.34,C*.24],[v*1.22,0,C*.53],.094);l.part("ball","#ff7431",v*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",v*.25,.74,.31,.11,.15,.11)}let c=l.finish();function f(v){let C=new le,M=["#ff9930","#66edf7","#36253c"][v];for(let T of[-1,1]){let _=new t,S=[.66,.98,1.67][v];_.tri([0,0,.34],[T*S,0,.64],[T*S*.7,0,-.22],M),_.tri([0,0,.36],[T*S*.71,0,-.22],[0,0,-.62],M),_.tri([0,0,.34],[T*S,0,.64],[T*S*.92,0,.83],v===1?"#dafefe":"#372036"),_.part("ball","#272535",0,0,0,.08,.09,v===1?.81:.44),C.add(_.finish())}return C}let d=[f(0),f(1),f(2)],u=[...s,...o,c,...d];for(let v of u)i.add(v),v.visible=!1;let h,m,g,x,p;return(v,C,M,T,_,S,w)=>{for(let U of u)U.visible=!1;if(C?.type==="ridge")return;let y=Vg(M-h,T-m);if((C!==g||h===void 0||y>(C?48:168))&&(p=v,h=M,m=T,g=C,x=S),!C){if(w<220)return;let U=7*Math.max(0,1-(v-p)*2,((y||0)-96)/60),z=Kn(h*8e-4+m*4e-4)>.32;for(let[E,N]of o.entries()){let k=(v+h*.003+m*.005+100)%8.3-E*.107;if(k>1.28||k<0)continue;let G=23+9*k+E*.8,O=9+6*En(E*2.3),Z=9.6*k*(1.28-k)-.37-U;N.visible=Z>-.64,N.position.set(h+G*Kn(x)-O*En(x),Z,m+G*En(x)+O*Kn(x)),N.rotation.set(-Math.atan2(9.6*(1.28-2*k),9),qh/2-x,0,"YXZ")}for(let E=0;E<3;E++){if(E===2?!z:E<2&&z)continue;let N=s[E],k=v*(E===2?.64:1.34)+E*.49,G=34+25*En(k*.51)+E*5,O=18*Kn(k*.51)-E*7,Z=En(k)*(E===2?2.7:3.64)-U;Z<-.95||(N.position.set(h+G*Kn(x)-O*En(x),Z,m+G*En(x)+O*Kn(x)),N.rotation.set(-.55*Kn(k),qh/2-x+Math.atan2(18*En(k*.51),25*Kn(k*.51)),0,"YXZ"),N.visible=!0)}return}let b=h-C.x,A=m-C.y;if(coastDistance(C,b,A)<36){let U=b+5*Kn(v*.81),z=A+5*En(v*.63);coastDistance(C,U,z)>2&&!quay(C,U,z)&&!C.cold&&(c.visible=!0,c.position.set(C.x+U,e(C,U,z),C.y+z));return}if(C.cold)return;let I=_>.47?2:C.wet?1:0,D=v*(I===2?1.28:.71),P=d[I],F=b+10*En(D),L=A+7*Kn(D*.71);P.position.set(C.x+F,e(C,F,L)+(I===2?11:2.5)+En(D*2),C.y+L),P.visible=!0,P.rotation.y=Math.atan2(10*Kn(D),-4.97*En(D*.71)),P.children[0].rotation.z=.83*En(v*(I===1?36:13)),P.children[1].rotation.z=-P.children[0].rotation.z}}function Zh(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,f=e.kind==="capital",d=["forest","pine","snow","crystal"].includes(t.type),u=["han","edo"].includes(t.culture),h=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[m,g,x,p,v]=Zn(t),C="#ffbd40",M="#774434",T="#384157",_=(P,F)=>n(l+P,c+F),S=(P,F,L,U,z,E,N)=>i.part("box",P,l+F,L,c+U,z,E,N),w=(P,F,L)=>i.blocks.push([l+P,c+F,L]),y=(P,F,L,U,z,E)=>i.part("cylinder",P,l+F,L,c+U,z,E,z);function b(P,F,L){y(M,P,F+5,L,.28,12),i.tri([l+P,F+11,c+L],[l+P+11,F+9,c+L+2],[l+P,F+5,c+L],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let P=e.shore-c,F=e.sign;S(M,0,1.85,P+26*F,14,1,100);for(let L=-24;L<76;L+=2){let U=P+F*L;if(r&&S(L%4?"#ba814c":"#cf9359",0,2.39,U+1*F,14,.12,1.92),L%12===0)for(let z of[-1,1])y(M,6.8*z,0,U,.73,8),r&&y("#f7d392",6.8*z,3.4,U,.81,.72)}for(let L of[-1,1]){let U=L*24,z=F*86,E=_(U,z);dn(i,t,l+U,E,c+z,-L*Math.PI/2,1.08,r,!1,"shed"),w(U,z,12);for(let N=0;N<4;N++){let k=L*(12+5*(N%2)),G=(101+5*Math.floor(N/2))*F;S("#ce8842",k,_(k,G)+1.8,G,4,4,4),S(M,k,_(k,G)+2,G,4.2,.5,4.2)}b(L*6,4,P+F*72)}return}if(e.kind==="farm"){let P=_(0,-45);if(dn(i,t,l,P,c-45,0,1.36,r,!1,"shed"),w(0,-45,17),t.alien){for(let F of[-39,39])for(let L of[-9,26])dn(i,t,l+F,_(F,L),c+L,-Math.sign(F)*Math.PI/2,.92,r,!1,"shed"),w(F,L,11);return}for(let F of[-1,1]){for(let L=0;L<5;L++){let U=F*(17+L*13);S(d?"#935933":"#ae733f",U,_(U,23)+.08,23,11,.3,96);for(let z=0;z<7;z++){let E=z*14-20,N=_(U,E);if(y(M,U,N+3,E,.85,8),i.part(d?"cone":"ball",d?"#235b49":t.dry?"#71973a":"#5f9c31",l+U,N+8,c+E,5,d?17:5,5),r&&!d)for(let k=-1;k<=1;k++)i.part("ball","#ff7531",l+U+k*2,N+7,c+E+4,.88,.88,.88)}}for(let L of[1,3])S(M,F*44,_(0,75)+L,75,68,.5,.7);for(let L=0;L<=6;L++)S(M,F*(10+L*11),_(0,75)+1.9,75,1,4,1)}return}let A=_(0,0);function R(P,F,L,U){let z=_(P,F);if(y(m,P,z+L/2-2,F,U,L+5),w(P,F,U+.7),y(g,P,z+L,F,U*1.1,3),i.part(h?"round":u?"roof":"cone",x,l+P,z+L+(h?2:U),c+F,U*1.29,U*(h?1.22:2.3),U*1.29),r)for(let E=0;E<8;E++){let N=E*Math.PI/4;i.part("box",T,l+P+Math.sin(N)*U,z+L-7,c+F+Math.cos(N)*U,1.7,6,.75,N)}b(P,z+L+U*(h?1.18:1.88),F)}let I=f?-104:-30,D=f?2.5:1.82;if(dn(i,t,l,_(0,I),c+I,0,D,r,!0),w(0,I,D*10.5),f){for(let P of[-1,1])R(P*43,I,46,11);for(let P of[-1,1]){for(let F of[-24,104]){let L=P*98;a(i,t,l+L,c+F,n,s,r),r&&o(i,l+L,c+F,n,t)}S(m,P*187,A+12,0,8,25,374),S(m,P*100,A+12,187,174,25,8),S(m,P*94,A+12,-187,188,25,8);for(let F=-180;F<=180;F+=8)if(w(P*187,F,6),w(F,-187,6),Math.abs(F)>13&&w(F,187,6),S(g,P*187,A+26,F,9,5,4),P>0)for(let L of[-187,187])S(g,F,A+26,L,4,5,9);for(let F of[-187,187])R(P*187,F,42,13);R(P*22,187,39,12)}if(r)for(let P of[-1,1]){for(let F of[4,21,23])S(g,P*105,A+F,191.1,153,F===21?.64:1.31,.94),S(g,P*191.1,A+F,0,.94,F===21?.64:1.31,362);for(let F=0;F<4;F++){let L=P*(48+F*36);S(g,L,A+10,191,4.7,26,3.5),S(x,L,A+22,191,6,1.38,4.52),S(p,L,A+16,192.95,2.76,9,.46),i.tri([l+L-1.38,A+11.5,c+193.2],[l+L,A+8.44,c+193.2],[l+L+1.38,A+11.5,c+193.2],p);for(let U of[-1,1])i.tri([l+L,A+18,c+193.4],[l+L+U,A+15,c+193.4],[l+L,A+12,c+193.4],U>0?C:v)}}S(p,0,A+24,187,33,14,10),S(C,0,A+25,192,6,7,1)}else for(let P of[-1,1])for(let F=0;F<6;F++){let L=P*26,U=F*12+6;S("#316538",L,_(L,U)+1.6,U,6,3.5,12),i.part("ball","#639642",l+L,_(L,U)+4,c+U,3,4,3)}}var{PI:De,sin:ie,cos:Ke}=Math,oi=2*De,te="#ffbe3f",Fn="#fff2a3",Xe="#121733",yn="#1d4265",Sl="#f32c23",Qe="#6a3026",Ai="#a1502e",nr="#197d85",Hg="#fff1c7";function ke(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Qo(i,t,e){for(let n=0;n<8;n++){let s=n*De/4,r=(a,o)=>t(ie(a)*e*o,Ke(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Fn),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),te)}}function jh(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let f=r[c*3],d=r[c*3+1],u=r[c*3+2],h=e?-f/6:(-.58-u)/3,m=ie(l-6*h)*h;e?s.setXYZ(c,f,d+.24*m,u+.73*m):s.setXYZ(c,f+.38*m,d+.23*m+(o?.7:0)*h,u)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function Jh(i,t){let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,f=new i,d=new i,u="#ffb888",h="#d36b55",m="#221b38",g="#493254",x="#956080",p="#15244a",v="#147a8c",C="#40dfd3",M="#d51a40",T="#8d183e",_="#ffefd4";function S(z,E,N=10){let k=([G,O,Z,J],Q)=>[O*ie(Q*oi/N),G,J+Z*Ke(Q*oi/N)];for(let G=1;G<E.length;G++)for(let O=0;O<N;O++){let Z=E[G-1],J=E[G];ke(z,k(Z,O),k(Z,O+1),k(J,O+1),k(J,O),Z[4])}}function w(z,E,N,k,G){let O=z.finish();return O.position.set(N,k,G),E.add(O),O}S(l,[[2.43,0,0,0,p],[2.64,.61,.43,0,p],[3,.56,.39,0,yn],[3.27,.51,.38,0,p],[4.13,.72,.46,0,yn],[4.48,.79,.39,0,p],[4.6,.31,.27,0,u],[5,.26,.26,0]],12);for(let z of[-1,1]){l.tri([0,3.38,.45],[z*.44,4.49,.4],[0,4.5,.5],_),l.tri([0,3.38,.45],[z*.66,4.11,.3],[z*.44,4.49,.4],v),l.bar(te,[0,3.38,.46],[z*.44,4.49,.41],.034),l.part("round",v,z*.74,4.35,0,.36,.23,.38),l.part("ball",te,z*.74,4.45,.02,.35,.15,.39);for(let J=0;J<3;J++)l.part("ball",te,z*(.18+.09*J),3.49+.2*J,.425,.059,.064,.052);for(let J=-3;J<=3;J++){let Q=J*.46,ut=(xt,H)=>[z*(.74+.356*Ke(xt)),4.4-H,.38*ie(xt)];l.tri(ut(Q-.23,0),ut(Q+.23,0),ut(Q,.34+.04*Ke(J*De)),J%2?te:Fn)}let E=new i,N=new i,k=new i,G=new i;S(E,[[-1.72,.168,.16,.08,Xe],[-1.55,.197,.19,.065,p],[-1.26,.19,.202,.034,yn],[-1.13,.207,.204,.017,p],[-.64,.263,.294,0,p],[-.23,.288,.336,0,Xe],[.12,.217,.22,0]]),S(N,[[-1.58,.17,.184,0,Qe],[-1.41,.16,.194,0,Ai],[-1.29,.19,.21,0,Xe],[-1.22,.2,.222,0,Qe],[-.83,.249,.262,-.047,Qe],[-.54,.231,.25,-.041,Ai],[-.5,.256,.29,-.028,te],[-.455,.27,.3,-.029,Qe],[-.322,.286,.29,-.015,Xe],[-.29,.199,.185,0,p],[.084,.185,.175,0]]),N.part("round",Qe,0,-1.525,.146,.222,.215,.455),N.part("round",Xe,0,-1.672,.148,.235,.108,.476),N.part("box",te,z*.196,-1.251,0,.046,.122,.18);for(let J=0;J<4;J++){let Q=-.62-.139*J;N.bar(Ai,[z*.103,Q,.19],[-z*.103,Q-.117,.196],.026)}let O=w(E,e,z*.285,3.38,0);O.rotation.z=z*.034,s.push(O),a.push(w(N,O,0,-1.61,.065)),S(k,[[-1.14,.16,.181,0,yn],[-1.025,.193,.194,0,Xe],[-.94,.196,.208,0,yn],[-.89,.23,.23,0,p],[-.54,.211,.216,0,yn],[-.28,.279,.285,0,p],[0,.25,.25,0,p],[.16,.1,.13,0]]),S(G,[[-1.063,.127,.16,0,Qe],[-.824,.123,.153,0,te],[-.793,.14,.165,0,nr],[-.439,.211,.203,0,te],[-.398,.22,.209,0,Qe],[-.293,.227,.224,0,p],[-.244,.174,.17,0,yn],[.097,.183,.172,0]]);for(let J=0;J<3;J++)G.part("ball",Fn,z*.18,-.467-.11*J,.042,.04,.046,.045);G.part("round",Qe,0,-1.01,0,.146,.203,.194),G.part("ball",te,z*.138,-.989,0,.042,.103,.104);for(let J=0;J<4;J++){let Q=.13-.083*J;G.bar(u,[0,-1.102,Q],[-z*.056,-1.303+.024*Math.abs(J-1),Q+.024],.044)}G.bar(u,[-z*.076,-.953,.126],[-z*.123,-1.114,.191],.069);let Z=w(k,n,z*.763,4.332,0);Z.rotation.z=z*.113,r.push(Z),o.push(w(G,Z,0,-1.012,0))}S(l,[[2.79,.65,.48,0,T],[2.96,.662,.5,0,M],[3.15,.6,.48,0,Qe],[3.38,.6,.46,0,te],[3.42,.56,.44,0]]),l.part("box",te,.05,3.265,.5,.48,.27,.084),l.part("box",Qe,.05,3.265,.56,.31,.132,.06),l.bar(Qe,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Qe,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Ai,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",te,.61,3.06,-.61,.076,.08,.053),S(l,[[4.27,.49,.51,0,T],[4.47,.74,.62,0,M],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,T],[4.71,.25,.24,0]]),l.part("ball",M,.46,4.57,-.49,.3,.28,.27),l.part("ball",p,-.26,4.48,.59,.26,.245,.13),Qo(l,(z,E)=>[z-.26,E+4.48,.74],.225);let y=z=>[-.87+.96*z,2.68+1.096*z,-.565-.057*z];for(let[z,E,N,k]of[[0,1,.169,Qe],[0,.1,.192,te],[.8,.85,.19,te],[.92,1,.192,te],[1,1.11,.131,_],[1.11,1.16,.132,Fn]])l.bar(k,y(z),y(E),N);l.part("ball",M,-.435,3.16,-.725,.111,.109,.05);for(let z=0;z<16;z++){let E=z/15;l.part("ball",z%2?te:Fn,.16+.51*E,3.211-.142*ie(De*E)+.322*E,.51-.263*E*E,.043,.038,.05)}l.part("round",C,.396,3.106,.48,.061,.116,.065);let b=w(l,n,0,0,0);S(c,[[.03,.08,.1,.36,h],[.17,.36,.36,.29,u],[.41,.638,.568,.16,u],[.8,.765,.702,.07,u],[1.19,.739,.72,.02,u],[1.5,.55,.5,0,m],[1.66,0,0,0]],16),c.part("round",m,0,.964,-.191,.84,.911,.78);let A=(z,E,N=0)=>[z,E,.783-.58*z*z+N];for(let z of[-1,1]){let G=function(O,Z,J,Q,ut,xt){let H=tt=>N(O+Ke(tt)*J,Z+ie(tt)*Q,ut);for(let tt=0;tt<14;tt++)f.tri(N(O,Z,ut+.012),H(tt*oi/14),H((tt+1)*oi/14),xt)};c.part("ball",u,z*.716,.61,.047,.15,.215,.15),c.part("ball",te,z*.79,.437,.12,.088,.096,.086),c.part("cliff",C,z*.79,.28,.12,.065,.21,.072);let E=(O,Z,J=0)=>A(z*O,Z,J),N=(O,Z,J=0)=>E(O,Z,J+.021),k=(O,Z,J=0)=>N(.108+.417*O,.066*O-.035+(Z?.145:-.117)*ie(De*O)**.68,J);for(let O=0;O<10;O++){let Z=O/10,J=(O+1)/10;ke(f,k(Z,0),k(J,0),k(J,1),k(Z,1),"#fff9eb");let Q=ut=>{let xt=k(ut,1,.083);return xt[1]+=.022+.038*ut,xt};ke(f,k(Z,1,.082),k(J,1,.082),Q(J),Q(Z),Xe)}G(.301,.005,.131,.15,.016,Xe),G(.301,-.009,.111,.117,.032,"#007483"),G(.301,-.051,.097,.067,.048,C),G(.301,.034,.062,.094,.061,Xe),G(.3-z*.061,.07,.041,.045,.097,"#fffff5"),G(.348,-.063,.021,.02,.087,Fn),f.tri(N(.399,.13,.082),N(.472,.067,.08),N(.599,.142,.051),Xe),f.tri(N(.429,.119,.083),N(.508,.059,.081),N(.557,.179,.049),Xe),c.tri(E(.101,.969,.014),E(.432,1.065,.013),E(.285,.969,.025),m),c.tri(E(.285,.969,.025),E(.432,1.065,.013),E(.592,1.02,.003),m);for(let O=0;O<3;O++){let Z=.38+O*.056;c.tri(E(Z,.569,.01),E(Z+.029,.616,.011),E(Z+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],h),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let z=0;z<8;z++){let E=(O,Z)=>A(.357*O-.174,.365+.063*(2*O-1)**2+.023*O-(1-O)*O*Z,-.024),N=z/8,k=(z+1)/8;ke(c,E(N,0),E(k,0),E(k,.302),E(N,.302),"#7f283d");let G=O=>{let Z=E(O,.138);return Z[2]+=.014,Z};c.tri(E(N,0),E(k,0),G((N+k)/2),_)}function R(z,E,N,k,G,O){let[Z,J,Q]=z,ut=[Z+(E[0]-Z)*.39+k,J+(E[1]-J)*.42,Q+(E[2]-Q)*.39+G],xt=W=>[ut[0]+W*N*G/.22,ut[1],ut[2]-W*N*k/.22],H=xt(-1),tt=xt(1),it=[ut[0]+k*.43,ut[1],ut[2]+G*.43];c.tri(z,H,it,O),c.tri(z,it,tt,m),c.tri(H,E,it,m),c.tri(it,E,tt,O),c.tri(H,z,tt,m),c.tri(H,tt,E,m);let ot=W=>it.map((It,St)=>It+(E[St]-It)*W+(St===0?k:St===2?G:0)*.046);c.tri(H,ot(.06),ot(.19),x)}for(let z=-5;z<=5;z++){let E=De+z*.324;R([.68*ie(E),1.42,.67*Ke(E)-.13],[1.02*ie(E+.19),.13+.23*Ke(z*2),1.05*Ke(E+.19)-.09],.251,.213*ie(E),.213*Ke(E),z%3?g:x)}for(let[z,E,N]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])R([z,1.61,.51],[E,N,.86-.88*E*E],.191,.05,.226,g);S(c,[[1.37,.92,.85,0,T],[1.64,.918,.86,0,M],[1.75,.89,.847,0,p],[2.05,.808,.741,0,Xe],[2.16,.04,.04,0]],14);let I=(z,E,N=0)=>{let k=.5+.5*Ke(3*z),G=.73+E*(.94-.47*k);return[G*ie(z),1.371+N+.585*E*E*k+.117*ie(z),G*Ke(z)]};for(let z=0;z<30;z++){let E=oi*z/30,N=oi*(z+1)/30;for(let k of[.5,1])ke(c,I(E,k-.5),I(N,k-.5),I(N,k),I(E,k),k<1?yn:Xe);ke(c,I(E,1),I(N,1),I(N,1,.08),I(E,1,.08),te)}for(let z of[-1,1]){let E=z<0?-1.018:1.209;c.part("round",v,0,1.864,E,.369,.345,.112),Qo(c,(N,k)=>[N,1.864+k,E+z*.128],.348)}for(let z=0;z<30;z++){let E=z*oi/30,N=(z+1)*oi/30;ke(c,I(E,.851,.028),I(N,.851,.028),I(N,.906,.028),I(E,.906,.028),M),z%2===0&&c.tri(I(E,.85,.031),I(N,.85,.031),I((E+N)/2,.72,.031),te)}let D=(z,E)=>[-.69-1.89*z+.206*ie(z*De)+E,1.626+3.19*z-1.97*z*z+E*.887,-.476+.273*ie(z*De)];for(let z=0;z<16;z++){let E=z/16,N=(z+1)/16;c.bar(Fn,D(E,0),D(N,0),.025);for(let k of[-1,1]){let G=.393*k*ie(E*De),O=.393*k*ie(N*De);ke(c,D(E,0),D(N,0),D(N,O),D(E,z%3?G:G*.39),z>12?_:k<0?v:C),c.tri(D(E,.16*G),D(N,O),D(N,.71*O),k<0?C:_)}}for(let z=0;z<10;z++){let E=(G,O)=>[-.89-1.47*G+.28*ie(De*G)+O*.4,1.72+.52*G+.44*ie(De*G)+O,-.66-.39*G],N=z/10,k=(z+1)/10;ke(c,E(N,0),E(k,0),E(k,.22*ie(De*k)),E(N,.22*ie(De*N)),z>7?Fn:M),c.tri(E(N,0),E(k,0),E(k,-.14*ie(De*k)),te)}for(let z of[-1,1])for(let E=0;E<4;E++){let N=E*.091;R([z*(.578+N),1.369,.463-N],[z*(.622+N),.496-E*.136,.521-N],.136,z*.064,.12,g)}let P=w(c,b,0,4.718,0),F=w(f,P,0,.768,0);P.scale.set(.717,.722,.721);for(let z of[-1,1]){let E=(k,G)=>[z*(.057+k*(.581+.58*G)+G*.17),2.965-G*(1.59-.36*k),-.59-.54*G+k*k*.616];for(let k=0;k<6;k++){let G=k/6,O=(k+1)/6;for(let[Z,J,Q]of[[0,.69,p],[.69,.889,v],[.889,.942,te],[.942,1,Xe]])ke(d,E(G,Z),E(O,Z),E(O,J),E(G,J),Q);d.tri(E(G,.69),E(O,.69),E((G+O)/2,.852),C)}let N=(k,G)=>[.46+k*(z===1?2.44:.85),4.558-.82*k+.16*ie(k*7)+G*(1-k*.36)-(z<0?.47*k:0),-.59-k*(z===1?2.4:2.93)];for(let k=0;k<14;k++){let G=k/14,O=(k+1)/14;ke(d,N(G,-.26),N(G,.26),N(O,.26),N(O,-.26),k===12?te:z===1?M:T),ke(d,N(G,.26),N(G,.31),N(O,.31),N(O,.26),k===12?_:"#ff7151")}}let L=(z,E,N=0)=>[-.655+z*.934-E*(1.32-.61*z)+.13*ie(E*De),4.547-E*(2.77-.63*z+.162*Ke(z*6*De))-.145*z,-.633-E*(1.61+.22*ie(z*De))+.094*Ke(z*6*De)*E-N];for(let z=0;z<18;z++){let E=z/18,N=(z+1)/18,k=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let G=1;G<k.length;G++){let O=k[G-1],Z=k[G],J=[p,yn,v][z%3];ke(d,L(E,O),L(N,O),L(N,Z),L(E,Z),z===0||z===17?te:G<5?J:G===5?nr:G===6?C:G===7?te:Xe)}z%3===0&&d.tri(L(E,.865,.018),L(N,.865,.018),L((E+N)/2,.574,.018),Fn)}Qo(d,(z,E)=>L(.49+.71*z,.424-.37*E,.088),.44),jh(n,d,!1);let U=n.userData.tick;return e.userData.tick=(z,E,N)=>{if(!e.visible)return;U(z,E),F.scale.y=1-.972*Math.max(0,1-Math.abs(z%4.38-3.91)*12),P.rotation.y=(E?.036:.164)*ie(z*1.42),P.rotation.z=.039*ie(z*1.32)+(E?.045*s[0].rotation.x:0),P.rotation.x=E?.038*ie(z*9):.047*ie(z*1.84),b.position.y=.029*ie(z*2.55);let k=E?N===void 0?s[0].rotation.x/.69:ie(N):0,G=.69*Math.abs(k),O=Math.min(1,Math.max(0,(G-.28)/.22)),Z=1.61*(1-Ke(G))+1.67*(1-Ke(.31*G))+.046*G+.19*Math.abs(k)*O;n.position.y=.54-Z;for(let J=0;J<2;J++){let Q=.69*(J?-k:k);s[J].position.y=3.38-Z,a[J].rotation.x=Q<0?-Q*.69:Q*.36,o[J].rotation.x=-.186-(E?.31*Math.max(0,-r[J].rotation.x):.032*ie(z*1.93+J))}},{group:e,legs:s,arms:r}}function $h(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,d,u)=>{let[h,m,g]=s[f];return[d*m*(.62+u*.38),-1.3+u*(g+1.3),h]},a=[Qe,Ai,Qe,Ai,te,yn,yn,te];for(let f=0;f<s.length;f++){for(let d of[-1,1])if(f){for(let h=0;h<8;h++)ke(n,r(f-1,d,h/8),r(f,d,h/8),r(f,d,(h+1)/8),r(f-1,d,(h+1)/8),a[h]);let u=(h,m)=>{let g=r(h,d,1);return g[1]+=m,g};n.bar(yn,u(f-1,0),u(f-1,1.02),.127),n.bar(Ai,u(f-1,1),u(f,1),.145),n.bar(te,u(f-1,.5),u(f,.5),.053)}if(f)ke(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let d=0;d<8;d++)ke(n,r(0,-1,d/8),r(0,1,d/8),r(0,1,(d+1)/8),r(0,-1,(d+1)/8),a[d])}n.part("box",yn,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",te,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",nr,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let d of[.88,1.71])n.part("box",Fn,f*d,4.04,-8.59,.67,1.21,.12),n.part("box",te,f*d,4.03,-8.68,.78,.093,.08),n.part("box",Fn,f*2.36,4.05,-7+1.57*(d-1.3),.09,1.14,.84);n.part("box",te,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Qe,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",Xe,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(te,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let d=1;d<6;d++){let[u,h,m]=r(d,f,.75);n.part("round",te,u,h,m,.16,.29,.29),n.part("round",Xe,u+f*.09,h,m,.14,.2,.2)}}n.part("round",nr,0,2.36,-8.77,.96,.98,.15),Qo(n,(f,d)=>[f,2.36+d,-8.97],.95),n.bar(Ai,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",te,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",Xe,f*.67,5.56,11.32,.18,.24,.25);for(let d=0;d<3;d++)n.tri([f*.41,5.5,10.31],[f*(2.94-d*.54),7.3-.47*d,8.56-d*.44],[f*.48,4.79,10.45-d*.4],d%2?te:Fn)}n.part("cylinder",Qe,0,9.62,0,.25,16.8,.25),n.bar(Ai,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(Qe,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(te,[f*5,14.41,0],[0,16.57,0],.071);for(let d=0;d<8;d++){let u=d/8,h=(d+1)/8,m=p=>[f*3.37*p,15.75-p*13.35,4.86*p],g=m(u),x=m(h);n.bar(Xe,g,x,.061),n.tri(g,x,[g[0]+f*.44,g[1]-.9,g[2]-.99],d%2?te:Sl)}}let o=(f,d,u=0)=>[f,d,.36+2.34*ie((d-5.44)*De/9)-u];for(let f=0;f<18;f++){let d=5.44+.5*f;for(let[u,h]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let m=f===1||f===16?te:f===0||f===17||u!==-4.21?nr:Hg;ke(n,o(u,d),o(h,d),o(h,d+.5),o(u,d+.5),m)}}let l=(f,d)=>o(d*ie(f),9.95+Ke(f)*d,.112);for(let f=0;f<32;f++){let d=oi*f/32,u=oi*(f+1)/32;ke(n,l(d,2.09),l(u,2.09),l(u,2.44),l(d,2.44),Sl)}for(let f=0;f<8;f++){let d=f*De/4;for(let u of[-1,1]){let h=(x,p)=>o(x*ie(d)+p*Ke(d),9.95+x*Ke(d)-p*ie(d),.26),m=f%2?1.99:3.31,g=u<0?yn:nr;n.tri(h(0,0),h(.79,u*.49),h(.79,0),g),ke(n,h(.79,0),h(.79,u*.49),h(.5*m+.395,u*.245),h(.5*m+.395,0),g),n.tri(h(.5*m+.395,u*.245),h(.5*m+.395,0),h(m,0),g)}}n.part("ball",te,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let f=0;f<10;f++){let d=f/10,u=d+.1,h=(m,g)=>[-6*m,16.63+g*(.95-.32*m)+.16*ie(5*m),0];ke(c,h(d,-1),h(u,-1),h(u,1),h(d,1),f===2?te:Sl)}return jh(e,c,!0),e}function ta(i,t,e,n,s,r,a){let[o,l,c,f,d]=Zn(t),u=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),h=[];for(let v of[-1,1])for(let C of[-1,1])h.push([v*24,C*24,C>0?Math.PI:0]),(!u||v===C)&&h.push([v*51,C*(22+4*r()),C>0?Math.PI:0]),!u&&r()>.28&&h.push([v*(22+4*r()),C*51,-v*Math.PI/2]);let m=t.sites.find(v=>v.x===e&&v.z===n&&["port","town"].includes(v.kind)),g=Kh(t);if(m)Gg(i,t,e,n,s,a,m);else if(g>.42)for(let v of[-1,1])for(let C of[-1,1]){let M=e+v*50,T=n+C*49;(g>.79||v===C)&&roadDistance(t,M,T)>16&&coastDistance(t,M,T)>30&&h.push([v*50,C*49,C>0?Math.PI:0])}let x=(t.style+Math.floor(r()*h.length))%h.length;for(let[v,[C,M,T]]of h.entries()){let _=e+C,S=n+M,w=v===x?1.05:.87+.13*r();dn(i,t,_,s(_,S),S,T,w,a,v===x),i.blocks.push([_,S,w*10.6+.6])}if(!a)return;let p=Qs(t)==="giant"?6:0;m&&Rh(i,t,e,n,s,u);for(let v of[-1,1]){let C=n+v*35,M=s(e,C);for(let _ of[-1,1]){let S=e+13*_,w=s(S,C);i.part("cylinder",l,S,w+7+p/2,C,.45,16+p,.45),i.part("ball",d,S,w+15+p,C,.9,1.41,.9),i.part("roof",c,S,w+16.5+p,C,1.72,1.5,1.72),i.blocks.push([S,C,1.25])}if(u)continue;let T=(_,S=0)=>[e-13+_*26,M+14+p-7*_*(1-_)-S,C+.18*S];for(let _=0;_<10;_++)i.bar(l,T(_/10),T((_+1)/10),.1),i.tri(T((_+.1)/10),T((_+.9)/10),T((_+.5)/10,2.7),[f,o,d][_%3])}}function Kh(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function Gg(i,t,e,n,s,r,a){let o=a.kind==="town",l=Kh(t),c=Math.round((o?32:17)*l),f=[];for(let m of[1,-1])for(let g of[-1,1])f.push([51*m,51*g,g>0?Math.PI:0]);for(let m=0;m<(o?3:2);m++){let g=78+m*26;for(let x of[0,1])for(let p of[-1,1])for(let v of[-1,1])!o&&x===1||f.push(x?[v*24,p*g,v*-Math.PI/2]:[p*g,v*24,v>0?Math.PI:0])}if(o)for(let m of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])f.push([g*m,x*51,x>0?Math.PI:0],[x*51,g*m,-x*Math.PI/2]);let d=0,u=[0,0,0,0],h=new Map;for(let[m,g,x]of f){if(d>=c)break;let p=e+m,v=n+g;if(coastDistance(t,p,v)<32||roadDistance(t,p,v)<17||t.sites.some(S=>S!==a&&Math.hypot(p-S.x,v-S.z)<(S.kind==="capital"?294:180)))continue;let C=s(p,v);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,w])=>Math.abs(C-s(p+S,v+w))>2.7))continue;let M=.81+.12*Math.abs(Math.sin(p*71+v));dn(i,t,p,C,v,x,M,r),i.blocks.push([p,v,10.6*M+.6]),d++;let T=Math.abs(m)>Math.abs(g)?m:g,_=(T===m?0:2)+(T>0?1:0);if(u[_]=Math.max(u[_],Math.abs(T)),r&&Math.min(Math.abs(m),Math.abs(g))===51){let S=Math.abs(m)>=Math.abs(g)?0:1,w=S+","+Math.sign(m)+","+Math.sign(g),y=S?g:m;h.set(w,{axis:S,along:y,side:Math.sign(S?m:g)})}}for(let{axis:m,along:g,side:x}of h.values()){let p=(v,C)=>{let M=Math.sign(g)*v,T=x*37.5+C,_=e+(m?T:M),S=n+(m?M:T);return[_,s(_,S)+.17,S]};for(let v=5;v<Math.abs(g);v+=4){let C=p(v,-1.8),M=p(v,1.8),T=p(v+4,1.8),_=p(v+4,-1.8);i.tri(C,M,T,"#ab885f"),i.tri(C,T,_,"#ab885f")}}r&&u.forEach((m,g)=>{let x=(p,v)=>{let C=g%2?p:-p,M=e+(g<2?C:v),T=n+(g<2?v:C);return[M,s(M,T)+.14,T]};for(let p=65;p<m;p+=4){let v=x(p,-5),C=x(p,5),M=x(p+4,5),T=x(p+4,-5),_=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(v,C,M,_),i.tri(M,T,v,_)}})}function Qh(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,f]=Zn(t);for(let d=0;d<e.n;d++)for(let u of[-1,1]){let[h,m]=e.point(36+d*e.step,u*22),g=.78+.12*Math.abs(Math.sin(h+m));if(dn(i,t,h,n(h,m),m,r-u*Math.PI/2,g,s,d===e.n-1&&u===1),i.blocks.push([h,m,10.6*g+.6]),!s)continue;let x=36+d*e.step,p=(_,S)=>{let[w,y]=e.point(x+_,u*S);return[w,n(w,y)+.13,y]},v=p(-2,4),C=p(2,4),M=p(2,16),T=p(-2,16);if(i.tri(v,C,M,"#b79064"),i.tri(v,M,T,"#b79064"),d===0||d===e.n-1){let[_,S,w]=p(-7,8);i.part("cylinder",o,_,S+3,w,.22,6,.22),i.part("ball",f,_,S+6,w,.81,1,.81),i.part("roof",l,_,S+7,w,1,.7,1)}}}function tu(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:f,max:d,min:u}=Math,h=2*f,m=s(e,n),g="#f4b23c",x="#ffe985",p="#a05b33",v="#ffeecc",C="#233856",M="#1e8a97",[T,_,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[C,M,"#f97889"],w=(E,N,k)=>[e+E,m+N,n+k],y=(E,N,k,G,O,Z,J,Q,ut=0)=>i.part(E,N,...w(k,G,O),Z,J,Q,ut),b=(E,N,k)=>i.blocks.push([e+E,n+N,k]),A=(E,N)=>s(e+E,n+N)-m,R=(E,N,k,G,O,Z=O,J=O)=>y(a?"round":"ball",E,N,k,G,O,Z,J),I=(E,N,k,G=3)=>y("cylinder",E,0,N,0,k,G,k),D=(E,N,k,G,O,Z,J,Q=0)=>y("box",E,N,k,G,O,Z,J,Q),P=(E,N,k,G)=>i.bar(E,w(...N),w(...k),G),F=(E,N,k,G)=>i.tri(w(...N),w(...k),w(...G),E);function L(E,N,k,G,O){let Z=u(A(N,k)-6,G-3);y("cliff",E,N,(G+Z)/2,k,O,G-Z,O),b(N,k,O+.9)}function U(E,N,k,G,O=0,Z=0,J=0,Q=h){let ut=a?32:12,xt=a?6:3;function H(tt,it){let ot=J+(Q-J)*tt/ut,W=h*it/xt,It=k+G*c(W),St=c(ot)*It,wt=l(ot)*It,at=l(W)*G,bt=wt*c(Z)-at*l(Z),mt=wt*l(Z)+at*c(Z);return[St*c(O)-mt*l(O),N+bt,St*l(O)+mt*c(O)]}for(let tt=0;tt<ut;tt++)for(let it=0;it<xt;it++){let ot=H(tt,it),W=H(tt+1,it+1);F(E,ot,H(tt,it+1),W),F(E,ot,W,H(tt+1,it))}}function z(E,N,k,G,O,Z,J){F(Z,E,N,O),F(Z,N,G,O),F(J,E,O,k),F(J,O,G,k)}switch(o){case"orrery":{L(T,0,0,25,19),I(g,24,20),I(M,29,14,7),R(x,0,82,0,18);for(let E=0;E<3;E++){let N=30+11*E,k=.5*E+.07*t.style,G=E===1?-.8:.39+E*.42;if(U(E===1?_:g,82,N,1.8,k,G),R(E===2?S:_,N*c(k),82,N*l(k),5+E),a){R(v,-N*c(k),82,-N*l(k),3);for(let O=0;O<12;O++){let Z=O*h/12;y("ball",E===0?x:g,c(Z)*N*c(k)-l(Z)*N*l(G)*l(k),82+l(Z)*N*c(G),c(Z)*N*l(k)+l(Z)*N*l(G)*c(k),2,2,2)}}}if(a)for(let E=0;E<8;E++){let N=c(E*f/4)*46,k=l(E*f/4)*46;L(T,N,k,18,4),y("cone",g,N,24,k,5,14,5),R(x,N,32,k,1.8)}break}case"fossil":{for(let E=0;E<8;E++){let N=-49+13*E,k=l(E*.65)*7,G=.68+.44*l(E*.45),O=A(k,N);R(v,k,O+36*G,N,5*G,5*G,10);for(let Z of[-1,1]){let J=k+22*Z*G,Q=A(J,N);b(J,N,3.1);let ut=[J,Q-3,N],xt=[k+Z*28*G,O+21*G,N],H=[k,O+36*G,N];a?(P("#e9cd9d",ut,xt,2.65*G),P(v,xt,H,3.3*G),y("ball",v,...xt,4*G,4*G,4*G),y("cone",v,k+4*Z,O+42*G,N,3,15*G,3)):(F(v,ut,xt,[J-5*Z,O+19*G,N+3]),F(v,xt,H,[J-5*Z,O+19*G,N+3]))}}R(v,-5,25,52,20,19,17),R("#dbb980",-5,16,64,11,9,13),b(-5,55,17);for(let E of[-1,1])if(R(C,-5+E*10,26,64,6,7,6),P(v,[-5+11*E,35,49],[-5+19*E,62,29],4.5),a)for(let N=0;N<5;N++)y("cone",v,-5+9*E,10,52+N*4,2,9,2);break}case"falls":{let E=["#445c74","#617f83","#526573"];for(let N=-3;N<=3;N++){let k=N*17,G=-30+N*N*3,O=108-N*N*8+l(N*4)*10;if(L(E[(N+3)%3],k,G,O,19),y("cliff","#69af47",k,O,G,16,5,15),a)for(let Z=0;Z<7;Z++){let J=Z*h/7,Q=k+12*c(J),ut=G+12*l(J);y("ball",Z%2?"#408146":"#91c940",Q,O+3,ut,6,6,6),N&&P("#377c4a",[Q,O,ut],[Q+2,O-23*r(),ut+5],1)}}for(let[N,k,G]of[[109,-14,8],[69,-1,15],[34,10,20]]){let O=N>90?68:N>40?33:2;if(O>2&&(D("#416273",0,O/2,k-4,G*2+11,O,28),b(0,k,15)),D("#4bbad8",0,(N+O)/2,k,G*2,N-O,6),a)for(let Z=-5;Z<=5;Z++){let J=Z*G*.2;D(Z%2?"#85ecfa":"#b9fbff",J,(N+O)/2,k+3.2,.5+r(),N-O,.8),y("ball","#e4ffff",J,O+1,k+5,4,r()*6+1,5)}}y("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let E of[-1,1])if(L(T,18*E,0,28,11),P(g,[E*18,21,0],[E*48,81,0],6),P(x,[E*48,81,0],[E*30,108,0],5),R(_,E*30,108,0,8),a)for(let N=1;N<7;N++){let k=35+N*7,G=E*(25+N*3.5);z([G,k,0],[G+10*E,k+14,1],[G+7*E,k,0],[G+18*E,k+20,0],[G+9*E,k+6,3],v,S)}if(D(p,0,86,0,88,5,6),D(g,0,22,0,47,10,11),a)for(let E=-8;E<=8;E++){let N=E*4;P(x,[N,22+d(0,Math.abs(N)-17)*2,0],[N,89,0],.44),y("ball",_,N,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let E=o==="icegate",N=E?"#70bfdc":"#cea279",k=E?"#d5ffff":"#f9dca1";U(N,40,39,7,0,0,0,f),U(k,40,45,2,0,0,0,f);for(let G of[-1,1])if(L(N,39*G,0,43,10),D(k,39*G,40,0,22,5,23),L(N,58*G,-14,60,8),y("cone",k,58*G,77,-14,9,35,9),a)for(let O=0;O<7;O++){let Z=G*(24+O*5),J=15+O*3,Q=A(Z,J)+8+r()*37;L(N,Z,J,Q,4),y(E?"cone":"box",k,Z,Q+2,J,7,E?25:5,7),E||y("ball","#699755",Z,Q+6,J,5,2,5)}if(E){U("#affaff",49,16,1.6);for(let G=0;G<6;G++)P(v,[0,49,0],[c(G*f/3)*19,49+l(G*f/3)*19,0],1.4)}else if(R(x,0,80,0,10),U(g,80,15,2),a)for(let G=0;G<11;G++){let O=G*f/10;P(g,[c(O)*16,80+l(O)*16,0],[c(O)*28,80+l(O)*28,0],1.6)}break}case"orchid":case"lotus":{let E=o==="orchid",N=E?88:24;L("#317953",0,0,N,E?7:13);for(let k=0;k<18;k++){let G=k*2.4,O=k%3,Z=63-O*15,J=N-16+O*9,Q=(ut,xt,H)=>[ut*c(G+H),xt,ut*l(G+H)];if(z([0,J,0],Q(Z*.66,J+10,-.48),Q(Z*.66,J+10,.48),Q(Z,J+18+O*11,0),Q(Z*.64,J+3,0),O===0?"#429b69":S,O===0?"#207052":O===1?"#d24b86":v),a&&O!==0){let ut=Q(12+r()*9,N+20+r()*14,0);P(g,[0,N,0],ut,.82),R(x,...ut,2.6)}if(E&&O===0){let ut=Q(45,J+10,0),xt=Q(45,J-23,0);P("#68a558",ut,xt,.9),R(_,...xt,4,8,4)}}R(g,0,N+5,0,15,12,15),R(x,0,N+23,0,9,14,9);break}case"windmill":{L(v,0,0,72,21),I(T,71,21),y("cone",_,0,84,0,22,28,22),I(g,46,23,4),R(g,0,99,0,3),R(p,0,62,22,6);let E=i.rotor=new i.constructor;for(let N=0;N<4;N++){let k=N*f/2+.4+t.style*.22,G=(O,Z)=>[O*c(k)-Z*l(k),O*l(k)+Z*c(k),0];E.bar(p,G(1,0),G(52,0),1.6);for(let O=0;O<6;O++){let Z=10+7*O,J=O===4?S:v;E.tri(G(Z,0),G(Z+7,0),G(Z,12),J),E.tri(G(Z+7,0),G(Z+7,12),G(Z,12),J),a&&E.bar(g,G(Z,0),G(Z,12),.4)}}if(a)for(let N=0;N<16;N++){let k=N*f/8;D(T,l(k)*18,56,c(k)*18,4,7,1,k),D(x,l(k)*18.6,56,c(k)*18.6,2,5,1,k),y("cylinder",p,l(k)*22,49,c(k)*22,.52,6,.52)}break}case"forge":{L("#582c3a",0,0,32,28),I("#fa5825",32,29),D(C,0,42,0,61,18,29),D("#713944",0,51,0,65,3,32);for(let E of[-1,1])F(C,[30*E,35,15],[30*E,52,15],[54*E,52,0]),F(C,[30*E,35,-15],[30*E,52,-15],[54*E,52,0]),F("#fb8447",[30*E,52,15],[30*E,52,-15],[54*E,52,0]),L("#532b3e",E*43,-22,68,11),y("cone","#ff6c24",43*E,83,-22,8,38,8);if(D("#441c36",0,71,0,26,28,27),D(g,0,72,0,28,9,29),P(p,[0,77,0],[45,119,0],5),R(g,45,119,0,7),a)for(let E=0;E<42;E++){let N=r()*h,k=23+r()*32;y("ball",E%2?x:"#ff6827",c(N)*k,30+r()*47,l(N)*k,1.5,2.4,1.5)}break}case"nautilus":{L("#ed8564",0,0,27,21);let E=a?56:19;for(let N=0;N<E;N++){let k=N/E,G=-k*2.22*h,O=6+42*k*k,Z=6+19*k,J=c(G)*O,Q=54+l(G)*O;R(N%2?v:S,J,Q,0,Z,Z,Z*1.19),a&&N%4===0&&P(g,[J,Q,0],[J+c(G)*Z*1.4,Q+l(G)*Z*1.4,0],2)}if(R("#dcffff",0,54,14,10),a)for(let N=0;N<14;N++){let k=N*h/14,G=c(k)*43,O=l(k)*31;R(N%2?_:"#ffa080",G,A(G,O)+1,O,6,6+r()*11,5)}break}case"kites":{for(let E=-1;E<=1;E++){let N=E*19,k=E*33,G=115-E*E*37+E*7,O=E===0?S:E===1?_:M;L(p,N-21,k,G,2.6),R(g,N-21,G,k,4),R(O,N+9,G-8,k,24,11,10);for(let Z of[-1,1])if(F(O,[N+20,G-8,k],[N+49,G-8+Z*18,k],[N+39,G-8,k+3]),F(g,[N+6,G-8,k+Z*7],[N+18,G-11,k+Z*6],[N+24,G-16,k+Z*18]),R(v,N-4,G-6,k+Z*8,4),R(C,N-5,G-6,k+Z*10,2.5),a)for(let J=0;J<5;J++)P(J%2?v:g,[N+7+J*4,G-2,k+Z*6],[N+4+J*4,G-9,k+Z*9],1);a&&P(g,[N-21,G,k],[N-14,G-8,k],.7)}break}case"hourglass":{L(T,0,0,12,33),I(g,13,36),I(T,100,36,7),I(g,96,36);let E=a?30:10;for(let N=0;N<E;N++){let k=N*h/E,G=(N+1)*h/E;F(N%2?"#ffbe53":x,[0,51,0],[c(k)*26,94,l(k)*26],[c(G)*26,94,l(G)*26]),a&&y("ball",g,c(k)*32,104,l(k)*32,2,4,2)}y("cone",g,0,27,0,27,30,27),P(x,[0,37,0],[0,56,0],1.5);for(let N=0;N<6;N++){let k=N*h/6;P(p,[c(k)*31,12,l(k)*31],[c(k)*31,102,l(k)*31],3.5),R(_,c(k)*31,108,l(k)*31,5)}y("cone",T,0,110,0,25,15,25),R(x,0,120,0,5);break}case"moth":{L(T,0,0,44,9),R(C,0,62,0,7,29,7),R(g,0,87,0,9);for(let E of[-1,1]){P(g,[0,85,0],[E*16,109,0],1.3),R(x,E*16,109,0,3);for(let N of[-1,1]){let k=(O,Z,J)=>[E*O,66+N*Z,J],G=51+17*N;if(z(k(0,0,0),k(25,55,-5),k(G,6,-7),k(G,49,-15),k(G*.66,20,9),T,_),z(k(8,5,2),k(27,43,1),k(G-8,10,0),k(G-3,41,-10),k(G*.66,20,11),S,g),R(T,...k(G*.66,20,12),9,10,4),R(_,...k(G*.66,20,15),6,7,3),a)for(let O=0;O<6;O++)y("ball",x,...k(G*O/8,7*O,-1),2,2,2)}}break}}}var{sin:ft,cos:vt,sqrt:su,hypot:li,atan2:bx,pow:eu,abs:Xt,max:ze,min:On,PI:sn}=Math,Le=2*sn,ds=(...i)=>new K(...i),ci=i=>new Wt(i),Wg={box:new rs,ball:new Er(1,0),round:new Er(1,1),cylinder:new Ys(1,1,1,10),cone:new Tr(1,1,9),roof:new Tr(1,1,4,1,!1,sn/4),cliff:new Ys(.79,1,1,8)},rr=new Oo({vertexColors:!0,flatShading:!0,side:Gn}),Nr=rr.clone();Nr.flatShading=!1;var sa={value:0},us=rr.clone(),Il={value:ds()};us.onBeforeCompile=i=>{i.uniforms.focus=Il,i.uniforms.brushMap=Fr,i.uniforms.clock=sa,i.vertexShader=`varying vec3 surface;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`uniform sampler2D brushMap; uniform float clock; uniform vec3 focus; varying vec3 surface;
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
 if(t<1. && edge<3.5 && fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>smoothstep(2.,3.5,edge))discard;
 `)};function Xg(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,f=a*c/256,d=r*c/256,u=Math.floor(f),h=Math.floor(d),m=(C,M)=>n[(C+c)%c+(M+c)%c*256+l*64],g=f-u,x=d-h,p=g*g*(3-2*g),v=x*x*(3-2*x);t[o+l]=255*((1-v)*((1-p)*m(u,h)+p*m(u+1,h))+v*((1-p)*m(u,h+1)+p*m(u+1,h+1)))}}let s=new Ws(t,256,256);return s.magFilter=Dn,s.minFilter=_i,s.wrapS=s.wrapT=ss,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Fr=Xg(),ru=rr.clone();ru.onBeforeCompile=i=>{us.onBeforeCompile(i),i.uniforms.grain=Fr,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var ou=new Ws(new Uint8Array(4),1,1);ou.needsUpdate=!0;Nr.onBeforeCompile=function(i){i.uniforms.grain=Fr,i.uniforms.routes={value:this.userData.routes||ou},i.uniforms.cell={value:this.userData.cell||new Qt},i.uniforms.clock=sa,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var kn=new Be,qg=ds(0,1,0),ea=ds(),wl=new Map;function An(i){return i.isColor?i:(wl.has(i)||wl.set(i,ci(i)),wl.get(i))}var Me=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=An(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let f=Wg[t],d=f.index,u=f.attributes.position,h=An(e);kn.position.set(n,s,r),kn.scale.set(a,o,l),typeof c=="number"?kn.rotation.set(0,c,0):kn.quaternion.copy(c),kn.updateMatrix();let m=d?d.count:u.count;for(let g=0;g<m;g++)ea.fromBufferAttribute(u,d?d.getX(g):g).applyMatrix4(kn.matrix),this.push(ea.x,ea.y,ea.z,h)}bar(t,e,n,s){let r=ds(...n).sub(ds(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ei().setFromUnitVectors(qg,r.normalize()))}finish(t=rr){let e=new Ze;e.setAttribute("position",new de(this.p,3)),e.setAttribute("color",new de(this.c,3)),this.sprays&&(e.setAttribute("uv",new ln(Fh(this),2)),t=vl(t)),e.computeVertexNormals();let n=new Ne(e,t);return n.castShadow=n.receiveShadow=!0,n}},Zt=i=>(i=ze(0,On(1,i)),i*i*(3-2*i)),ia=384,ai=12;function Tl(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=ft(1.4*s+ft(r*1.7))*vt(r-.7*ft(s)),o=ft(s*.47+r*.51)+vt(r*.68-s*.22)+a*.7,l=ft(.014*t+n)*vt(e*.012)+.5*vt(t*.022-e*.018),c=ft(.008*t+.003*e+n)+ft(e*.009+n),f=Zt((o+.3)*.49),d=Zt((li(t,e)-120)/410),u;switch(i.relief){case"grassland":u=27+20*ft(s*.69)+14*vt(r*.98)+9*a;break;case"estuary":u=8+11*f+4*c;break;case"badlands":u=164*Zt((o-.3)*2.2)+57*Zt((o-1.1)*3)+34*a;break;case"glacier":u=64*f+93*Zt((Xt(ft(s*.54+r*.26))-.5)*3);break;case"ravine":u=142*Zt(Xt(ft(.55*s+.25*ft(r)))*1.5)+26*a;break;case"kopjes":u=21*f+144*Zt((o-1.32)*2.7);break;case"cordillera":u=64*f+45*(Zt(o+1.2)+Zt(o+.2)+Zt(o-.8))+86*Xt(c);break;case"limestone":u=90*f+40*Zt((c-.4)*1.7);break;case"alpine":u=(i.type==="ridge"?640:360)*f*f+68*Xt(c);break;case"karst":u=240*Zt((o-.94)*1.9)+60*f+46*a;break;case"table":u=125*Zt((o+.58)*2.1)+98*Zt((o-1.12)*1.6);break;case"crater":u=260*eu(ze(0,1-Xt(li(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*f;break;case"terrace":u=43*(Zt(o*2+2.3)+Zt(o*2+.3)+Zt(o*2-1.7))+21*a;break;case"lagoon":u=30*f+80*Zt(o-1.12);break;case"dunes":u=31*(1+ft(r*2.8+ft(2*s)))+86*f;break;default:u=130*f+42*a}let h=Nn(i,t,e),m=Xt(ft(s*1.63+a+.4*c));return u+=h.dark*(58*m*m-17+14*l)+h.red*92*eu(m,6)+h.magic*(32+29*a+18*c),i.alien&&(u*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+ze(0,u+12)*d+5*l+(i.type==="sky"?i.alien?190:305:0)}function Pl(i,t,e,n){if(n<0)return ze(-6,n*.16);let s=On(i.type==="sky"?535:305,On(i.w,i.h)*.59),r=Tl(i,t,e),a=0,o=0;for(let c of i.districts){if(Xt(c.x-t)>324||Xt(c.z-e)>324)continue;if(c.kind==="ward"){let u=t-c.x,h=e-c.z,m=Math.max(Math.abs(u*c.dz-h*c.dx),Math.abs(u*c.dx+h*c.dz)-c.end/2);if(m<145){c.level??=Tl(i,c.x,c.z);let g=Zt((145-m)/86);a*=Zt((m-59)/50),r+=(c.level-r)*g}continue}let f=c.kind==="capital"?ze(Xt(c.x-t),Xt(c.z-e)):li(c.x-t,c.z-e);if(c.kind==="port"){if(f<145)return On(5,n*.1)+r*Zt((f-130)/194)*Zt((n-42)/305);r*=Zt((f-130)/194);continue}if(f>=324)continue;c.level===void 0&&(c.level=Tl(i,c.x,c.z));let d=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Zt((e-c.z-32)/10)-Zt((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let u=Xt(t-c.x),h=Xt(e-c.z),m=c.kind==="center",g=On(i.w,i.h)<900,x=m?ze(u-(i.type==="canal"?185:160),h-191):c.kind==="farm"?ze(u,h)-96:ze(ze(u,h)-(g?76:150),On(u,h)-73),p=Zt(1-x/(g?44:87))*Zt((n-8)/62);p>a&&(c.bench??=c.level*Zt((coastDistance(i,c.x,c.z)-42)/s),a=p,o=c.bench+d)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let u=ze(Xt(t-c.x)-73,Xt(e-c.z-54)-127),h=Zt(1-u/92)*Zt((n-8)/94);h>a&&(c.bench??=c.level*Zt((coastDistance(i,c.x,c.z)-42)/s),a=h,o=c.bench)}r+=(c.level+d-r)*Zt((324-f)/(c.kind==="capital"?110:155))}let l=r*Zt((n-42)/s);return On(5,n*.126)+l+(o-l)*a}function qe(i,t,e){let n=Math.floor(t/ai)*ai,s=Math.floor(e/ai)*ai,r=(t-n)/ai,a=(e-s)/ai,o=(f,d)=>Pl(i,f,d,coastDistance(i,f,d)),l=o(n,s),c=o(n+ai,s+ai);return ze(.08,l*(1-ze(r,a))+c*On(r,a)+Xt(r-a)*(r>a?o(n+ai,s):o(n,s+ai)))}function na(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=qe(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of Yg)s!==i&&Xt(t-s.x)<1.25*s.w&&Xt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=ze(n,qe(s,t-s.x,e-s.y)));return n}var Yg=worlds.filter(i=>i.type==="ridge"),Zg={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function jg(i,t,e,n){let s=n?32:8,r=s+1,a=ia/s,o=t*ia,l=e*ia,c=[],f=[],d=[],u=[],[h,m,g]=Zg[i.biome].map(An),x=An(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new Wt,v=-10;for(let _=0;_<=s;_++)for(let S=0;S<=s;S++){let w=o+S*a,y=l+_*a,b=coastDistance(i,w,y),A=Pl(i,w,y,b);v=ze(v,A);let R=.5+.27*ft(w*.013+i.id)*vt(y*.011)+.19*ft(w*.024-y*.018);p.copy(h).lerp(m,R).lerp(g,Zt((A-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(An("#e8faff"),Zt((A-322)/84));let I=Nn(i,w,y);if(p.lerp(I.stone,I.power*(.24+.23*R)).multiplyScalar(1-.67*I.dark),I.red>.01&&p.lerp(I.glow,.3*I.red*Zt((ft(w*.031+ft(.019*y)+y*.023)-.88)*9)),p.lerp(x,1-Zt((b-32)/41)),c.push(w,A,y),f.push(p.r,p.g,p.b),d.push(b,i.paving),S&&_){let D=S+_*r;u.push(D-r-1,D-1,D,D,D-r,D-r-1)}}if(v<=0)return null;for(let _=0;_<s;_++)for(let[S,w]of[[_,1],[_*r,r],[s*r+_,1],[_*r+s,r]]){let y=c.length/3;for(let b of[S,S+w])c.push(c[3*b],c[3*b+1]-110,c[3*b+2]),f.push(...f.slice(b*3,b*3+3)),d.push(d[b*2],d[b*2+1]);u.push(S,S+w,y,y,y+1,S+w)}let C=new Ze;for(let[_,S,w]of[["position",c,3],["color",f,3],["uv",d,2]])C.setAttribute(_,new de(S,w));C.setIndex(u),C.computeVertexNormals();let M=Nr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let _=document.createElement("canvas");_.width=_.height=n?384:96;let S=_.getContext("2d");S.scale(_.width/384,_.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),M=Nr.clone(),M.onBeforeCompile=Nr.onBeforeCompile;let w=new Hi(_);w.flipY=!1,M.userData={routes:w,cell:new Qt(o,l)}}let T=new Ne(C,M);return T.receiveShadow=n,T}function au(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let l=0;l<10;l++){let c=l*2.4,f=(7+r()*5)*s,d=(l%2?1:3.6)*s,u=[a+vt(c)*f*.54,o+d,n+ft(c)*f*.54],h=[a+vt(c)*f,o+d-3.8*s,n+ft(c)*f];for(let m of[-1,1]){let g=[u[0]-ft(c)*m*1.7*s,u[1]-1.3*s,u[2]+vt(c)*m*1.7*s],x=m>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],u,g,x),i.tri(g,u,h,x);for(let p=1;p<8;p++){let v=p/8,C=m*s*(1.2+1.45*ft(v*sn)),M=(T,_,S)=>[a+vt(c)*T*f-ft(c)*_,o+d*ft(T*sn)-S*s+T*(d-3.8*s),n+ft(c)*T*f+vt(c)*_];i.tri(M(v-.09,0,0),M(v+.09,0,0),M(v+.16,C,2+ft(p)*.5),x)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+vt(l*2)*s,o-s,n+ft(l*2)*s,s,s,s)}function El(i,t,e,n,s,r){let[a,,o,l]=Zn(t);i.blocks.push([e,s,7*r+1]);let c=(f,d,u,h,m,g,x,p)=>i.part(f,d,e+u*r,n+h*r,s+m*r,g*r,x*r,p*r);for(let f=0;f<5;f++)c("cylinder",f%2?l:a,0,3+f*7,0,7-f*.6,7.1,7-f*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<Le;f+=sn/4)c("cylinder","#283549",4*vt(f),39,4*ft(f),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let f=0;f<3;f++)c("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function Jg(i,t,e,n,s,r){switch(t.type){case"town":case"palm":El(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Le;c+=sn/4)i.bar("#51cfee",[e+vt(c)*o,l+11,s+ft(c)*o],[e+vt(c)*(o+6),l-2,s+ft(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Le;l+=sn/16){let c=e+ft(l+.1)*o,f=s+vt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,f,1.6,1.5,1.6)}}for(let a=sn/8;a<Le;a+=sn/4){let o=e+ft(a)*51,l=s+vt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}El(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let f=c*Le/36+.039*ft(c+o),d=[76,58,41,31,24,15,0][o]*(1+.083*vt(f*7)+.076*ft(f*5+o*.61));l.push([e+ft(f)*d,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+vt(f)*d])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,f=a[o-1][l],d=a[o-1][c],u=a[o][c],h=a[o][l],m=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,d,h,m),o<6&&i.tri(d,u,h,m),o<5&&l%9===3){let g=(x,p,v)=>[x[0]+(p[0]-x[0])*v,x[1]+.85,x[2]+(p[2]-x[2])*v];i.bar("#fc531f",g(f,d,.5),g(h,u,.5),.92),i.bar("#ffb938",g(f,d,.5),g(h,u,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+ft(o)*7,8+o,10+o,9+o);break}case"pine":El(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?vt(o*2)*48:0),c=s+(o?ft(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+f*.42-12,c,23,f+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+f*.92,c,19,9,19,o),!o&&a&&dn(i,t,l,n+f*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",f=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],d=[e,n-5,s],u=[e-3,n+34,s+1],h=[e+5,n+54,s-2];i.bar(c,d,u,9),i.bar(c,u,h,6);for(let g=0;g<10;g++){let x=g*2.4+t.id,p=vt(x),v=ft(x),C=o?35-g*2:32+6*ft(g*7),M=a?48+ft(g)*15:o?44+g*6:55+g*3,T=[e+p*13,n+6,s+v*13],_=[e+p*C*.64,n+M-15,s+v*C*.64],S=[e+p*C,n+M,s+v*C];if(i.bar(c,[e,n+19,s],T,4),i.bar(c,T,[e+p*30,n-6,s+v*30],2.5),i.bar(c,g<4?u:h,_,3.7),i.bar(c,_,S,2.4),sr(i,f,...S,25,o?10:16,23,x,!0,l),a||!o&&g%2===0){let w=[S[0]+v*9,S[1]-22-g,S[2]-p*9];i.bar(c,S,w,.44),i.part("round",a?"#ff6d39":"#fff490",...w,1.3,3,1.3)}}let m=[e-6,n+(o?109:a?71:91),s];i.bar(c,h,m,4),sr(i,f,...m,o?15:32,19,28,t.id,!0,l);break}default:dn(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function $g(i,t,e,n,s,r,a){let o="#5f3240",l=(r()-.5)*7*s,c=[t+l*.81,e+7*s,n-1],f=[t+l*.35,e+10*s,n],d=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],c,1.09*s),i.bar(o,c,f,.74*s);for(let u=0;u<6;u++){let h=u*2.4,m=vt(h)*s*5,g=ft(h)*s*5,x=t+l+m,p=e+(11+r()*5)*s,v=n+g,C=[x-.36*m,p-3*s,v-.26*g];i.bar(o,u%2?c:f,C,.53*s),i.bar(o,C,[x,p,v],.34*s),sr(i,d,x,p,v,s*6.4,s*4,s*6,h,!0,!0);for(let M=0;M<41;M++){let T=M*2.4,_=2+r()*4,S=x+vt(T)*_,w=v+ft(T)*_,y=p+ft(M*7)*1.6+1;if(M>=9)continue;M<5&&sr(i,d,S,y,w,2.87,1.66,2.83,T,!1);let b=x+vt(T)*_*1.23,A=v+ft(T)*_*1.23;for(let R=0;R<3;R++){let I=y-2.41+ft(M*1.38+R)*1.52,D=b+.53*R,P=A+vt(R*3)*.71,F=d[1+(M+R)%3];i.tri([D-.52,I,P],[D+.29,I-.63,P+.37],[D+.68,I+.14,P],F),i.tri([D-.52,I,P],[D-.36,I+.45,P+.5],[D+.68,I+.14,P],F)}if(M%3===0){let R=[S,y,w],I=[S+.55,y-3.66,w-.54];i.tri(R,[S+1.6,y+.5,w+.8],I,"#d9588d");for(let D=0;D<5;D++){let P=y-D*.82,F=ft(M+D)*.57;i.tri([S+F-.4,P,w],[S+F+.66,P+.28,w+.45],[S+F,P-1,w+.25],d[1+D%3])}}}}}function Kg(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function Qg(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",t+f*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",t+(f+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+f*o*.72],[t+c*o*1.05,l+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Rl(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function cu(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+vt(l)*4*s,f=n+ft(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,f],s*.68),i.bar(a,[c,e+(o+3)*s,f],[c,e+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,f,s,s,s)}}function nu(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*vt(a),e+16.6*s,n+5*s*ft(a),1.2*s,s,1.2*s)}function t2(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(dn(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):Qg(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])Kg(i,l,qe(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let f=49-c*12,d=8*ft(.04*f)+l*(10+r()*3),u=qe(t,d,f);i.part("box","#654353",d,u+2,f,.75,6,.75),i.part("box","#ffad46",d,u+5,f,1.7,2,1.7),i.part("roof","#224055",d,u+6.6,f,2.1,1.4,2.1),c%3===0&&$g(i,d+17*l,u,f,1.12,r,!0)}}else if(o==="sky"){dn(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Le/16,f=e+vt(c)*29,d=s+ft(c)*29,u=l%4?24:37;i.part("cylinder","#fff1cb",f,n+u/2-4,d,2.6,u+8,2.6),i.part("cylinder","#d79842",f,n+u,d,3.4,3,3.4),i.part("cone","#158b9b",f,n+u+8,d,4,15,4)}for(let l=0;l<50;l++){let[c,f]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){nu(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)nu(i,e+vt(l)*40,n,s+ft(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Le/8,f=e+vt(c)*32,d=s+ft(c)*32;cu(i,f,n,d,2.1,r),i.part("cylinder","#e6c087",f,n+8,d,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+ft(l*2.4)*l*4,f=s+vt(l*2.4)*l*4,d=100-l*6;Rl(i,c,n-3,f,d,l%2?"#69bbda":"#9473da"),i.blocks.push([c,f,d*.18])}else return!1;return!0}var ir=rr.clone();ir.onBeforeCompile=i=>{i.uniforms.breeze=sa,i.uniforms.washMap=Fr,i.uniforms.focus=Il,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
 `),i.fragmentShader=`uniform sampler2D washMap; varying vec3 foliage; uniform vec3 focus;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var Al=new Map;function sr(i,t,e,n,s,r,a,o,l,c,f=!1){let d=c?13:7,u=(h,m)=>{let g=h*Le/d,x=g+l,v=(1+.16*ft(x*3+l)+.074*vt(x*5+m)+.09*ft(g*7-m))*[.16,.89,1,.76,.31][m];return[e+vt(g)*r*v,n+a*([-.72,-.41,.09,.51,.79][m]+.13*ft(g*3+l)+.09*vt(g*6-l)),s+ft(g)*o*v]};for(let h=0;h<d;h++){for(let p=0;p<4;p++){let v=u(h,p),C=u(h+1,p),M=u(h+1,p+1),T=u(h,p+1),_=p===3?2:p===2?1:0;i.tri(v,T,M,t[_]),i.tri(v,M,C,t[p===3&&ft(h+l)>.24?3:_])}if(i.tri(u(h,4),[e,n+a*.93,s],u(h+1,4),t[3]),i.tri(u(h+1,0),[e,n-a*.81,s],u(h,0),t[0]),!c)continue;let m=h*Le/d,g=vt(m),x=ft(m);for(let p=1;p<=3;p++){let v=u(h,p),C=.9+.22*vt(h*7+p*2+l);tr(i,v[0]+g*.42,v[1],v[2]+x*.42,m+.43*ft(h+p),r*C,a*C*(p===1?-1:1),t[p],f)}}}function e2(i,t,e,n){let s=new Me,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",c=i==="volcano"||i==="ridge";if(i==="bamboo")for(let f=0;f<(n?6:3);f++){let d=ft(f*2.4)*3,u=vt(f*2.4)*3,h=16+8*e();if(s.part("cliff",f%2?"#447832":"#6a9d48",d,h/2-1,u,.49,h+2,.49),n)for(let m=2;m<h;m+=4)s.part("cylinder","#b5c360",d,m,u,.54,.23,.54);for(let m=0;m<9;m++){let g=m*2.4,x=h-m*.88;s.tri([d,x,u],[d+5*vt(g),x+1.8,u+5*ft(g)],[d+1.9*vt(g)-ft(g),x+1.9,u+1.9*ft(g)+vt(g)],m%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let d=0;d<4;d++){let u=(f?4:18)*(1-d*.19);s.part("cliff",f?"#71b4db":"#b74629",d*2,u*.39,ft(d)*3,3,u,3,d),s.part("cliff",f?"#effbff":"#f78d51",d*2,u*.89,ft(d)*3,2.56,u*.18,2.6,d)}}else if(i==="cypress"){if(s.part("cliff","#643b26",0,2,0,.85,7,.85),n)for(let f=0;f<27;f++){let d=f*2.4,u=3.4-.004*(f-11)**2;tr(s,u*vt(d),4+f*.79,u*ft(d),d,4.7,6,f>16?"#62ac54":"#248353")}s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7)}else if(i==="prairie")for(let f=0;f<9;f++){let d=vt(f*2.4)*2,u=ft(f*2.4)*2,h=1+e()*3;s.tri([d-.25,-1,u],[d+.25,-1,u+.3],[d+1,h,u],"#bb8c29"),s.part("ball","#ffda78",d+1,h,u,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let f=i==="marsh",d=i==="cloudwood",u=f?9:d?25:16;s.bar("#683f36",[0,f?3:-3,0],[2,u*.72,0],1.8);for(let h=0;h<(n?7:4);h++){let m=h*2.4,g=vt(m)*7,x=ft(m)*7;if(s.bar("#744732",[2,u*.6,0],[g,u,x],.73),f&&s.bar("#6f4529",[0,6,0],[g,-2,x],.68),s.part("ball",f?"#197758":d?"#216858":"#76812a",g,u,x,7,d?9:2.7,7),s.part("ball",f?"#55b262":d?"#459458":"#bcaf31",g,u+2,x,6.8,d?8:2,7),n)for(let p=0;p<11;p++){let v=m+p*2.4;tr(s,g+6*vt(v),u+ft(v*4)*1.3,x+6*ft(v),v,7,f?-6:d?10:4,f?"#64bb55":d?"#6ea655":"#dda531")}n&&d&&s.bar("#497236",[g,u,x],[g+1,u-e()*18,x+2],.35)}}else if(c){let f=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",f,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let d=0;d<6;d++)s.part("ball","#562738",vt(d)*5,1,ft(d)*5,2,4*e(),3)}else if(i==="crystal"){if(Rl(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)Rl(s,vt(f)*4,-2,ft(f)*4,7+e()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])s.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),s.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),s.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)cu(s,0,0,0,1.5,e);else if(o){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let d=0;d<16;d++){let u=d*2.4,h=2+e()*5;s.part("ball","#ffedc3",vt(u)*h,14+4.85*su(1-h*h/64),ft(u)*h,1,.45,1)}}}else if(l){let f=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let d=0;d<(n?5:2);d++){let u=n?d:d*3,h=7-u,m=8+3.7*u,g=n?11:8;for(let x=0;x<g;x++){let p=x*Le/g+d*2.4,v=h*(1+.18*ft(14*x+d)),C=(y,b,A)=>[v*b*vt(p+y),m+A,v*b*ft(p+y)],M=C(0,1.18,-6.6+ft(x)),T=C(0,0,6.4),_=C(-sn/g,.82,-4.4),S=C(sn/g,.82,-4.4),w=r?"#c4e6ef":f;if(s.tri(T,_,M,w),s.tri(T,M,S,r?"#99c3df":f),n){s.tri(_,M,C(0,0,-4),f),s.tri(S,M,C(0,0,-4),f);for(let y of[-1,1])s.tri(C(0,.32,2),C(.24*y,.69,-3.6),C(.19*y,1.09,-5.6),r?"#edfaff":d%2?"#388462":"#297068")}}}}else if(["palm","canal","desert"].includes(i))au(s,0,0,0,1.35,e);else{let f=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],d=a?"#662d46":"#4e3441",u=i==="forest"?26:14,h=[1.65,u*.43,.35],m=[-.52,u*.67,.6];n?(s.bar(d,[0,-3,0],h,1.39),s.bar(d,h,m,1.03)):s.bar(d,[0,-3,0],m,1.19);for(let g=0;g<(n?7:3);g++){let x=g*2.4+t*.74,p=vt(x),v=ft(x),C=g===0?1:4+e()*4,M=p*C,T=v*C,_=u+(g===0?6:e()*6-2);if(n){let S=[M*.74,_-4.1,T*.62];if(s.bar(d,g%2?h:m,S,.59),s.bar(d,S,[M,_,T],.38),s.bar(d,S,[M-3*v,_-.48,T+3*p],.24),sr(s,f,M,_,T,6.65,5.48,5.72,x,!0,a),sr(s,f,M-3.94*v,_-1.31,T+3.94*p,3.85,3.2,4,x+3,!1),a)for(let w=0;w<6;w++){let y=M+vt(w)*5.6,b=T+ft(w)*5.1;s.tri([y-.64,_-1,b],[y+.6,_,b+.47],[y+.96,_-3-e()*2,b+.74],f[w%2+1])}}else{let S=[M*.54,_,T*.54];s.tri([-.3,u*.48,0],[1.1,u*.49,1],S,d);let w=g===0?f[2]:f[1];s.part("ball",w,...S,8.8,5.2,8.3,x);for(let y=0;y<4;y++){let b=x+y*1.57;tr(s,S[0]+7*vt(b),_+1,S[2]+7*ft(b),b,11,9,f[1+y%2],a)}g||s.part("ball",f[3],S[0]+1,_+2,S[2],7.6,4,7,x)}}if(n)for(let g=0;g<6;g++)s.bar(d,[vt(g)*3.5,-.7,ft(g)*3.5],[.99,4,0],.56)}return s.finish(ir).geometry}function n2(i,t){let e=new Me,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,f=t()*6-3,d=.32+t()*.84;e.tri([c-.17,-.4,f],[c+.21,-.32,f+.08],[c+.42,d,f+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let f=c*.66,d=1.32-t()*.64,u=ft(c);for(let h=0;h<5;h++){let m=h*Le/5;e.tri([f,d,u],[f+vt(m)*.48,d+.35,u+ft(m)*.48],[f+vt(m+1)*.5,d+.22,u+ft(m+1)*.5],c===0?"#fffbe1":l)}e.tri([f-.12,d+.12,u],[f+.17,d+.12,u+.08],[f,d+.37,u+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,f=t()*6-3,d=t()*Le,u=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,f,u,u*.61,u*.81,d);else{let h=vt(d)*u,m=ft(d)*u,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-h,.06,f-m],[c+m*.5,.12,f-h*.5],[c+h,.06,f+m],g),e.tri([c-h,.06,f-m],[c-m*.5,.07,f+h*.5],[c+h,.06,f+m],g)}}return e.finish(ir).geometry}function i2(i,t){let e=new Me,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,c=11+o*1.82,f=a[1+Math.floor(o/2)],d=[vt(l)*6,c-3,ft(l)*6],u=[vt(l)*8,c,ft(l)*8];if(e.bar(r,f,d,.78),e.bar(r,d,u,.44),n)e.bar(r,d,[d[0]*1.56,c-2,d[2]*1.56],.27),e.part("cone",r,u[0],c+2,u[2],.52,5,.52),t&&(e.bar("#443842",u,[u[0],c-4,u[2]],.08),e.part("ball","#ffb879",u[0],c-4,u[2],.46,.94,.46));else{if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",u[0],c,u[2],5.6,s?5:2.75,5.6),t)for(let h=0;h<10;h++){let m=h*.628+l;tr(e,u[0]+5*vt(m),c+ft(h*2),u[2]+5*ft(m),m,5.7,-5,s?"#ffd99b":"#79ecf7",s)}if(t)for(let h=0;h<3;h++){let m=u[0]+h-1,g=u[2]+2*ft(h),x=c-3-h;e.bar("#9fdfdf",[m,c,g],[m,x,g],.095),e.part("ball","#fff4a4",m,x,g,.42,.83,.42)}}}return e.finish(ir).geometry}function iu(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],l=[],c=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),f=s?c||i.type==="snow"?33:115:c?7:i.type==="forest"?30:16;for(let p=0;p<f;p++){let v=(t+a())*r,C=(e+a())*r,M=.65+a()*.86,T=a()*Le,_=ft(v*.015+i.id)*vt(C*.012)+.41*ft(C*.027+v*.023);if(_<-.53||coastDistance(i,v,C)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Xt(v)>26&&Xt(v)<171&&Xt(C)<181||roadDistance(i,v,C)<(s?5.5:15)||i.districts.some(A=>{let R=v-A.x,I=C-A.z;if(A.kind==="ward")return Xt(R*A.dz-I*A.dx)<40&&Xt(R*A.dx+I*A.dz)<A.end/2+23;if(!s&&A.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Xt(v)<183&&Xt(C)<189)return!0;if(A.kind==="capital")return Xt(R)<212&&Xt(I)<212||Xt(R)<46&&I>0&&I<320;if(A.kind==="town"||A.kind==="port"){let D=A.kind==="town"?148:122;if(Xt(R)<D&&Xt(I)<70||Xt(I)<D&&Xt(R)<70)return!0}return["port","manor","farm"].includes(A.kind)?Xt(R)<94&&Xt(I)<106:s?A.kind==="town"&&Xt(R)<69&&Xt(I)<69:R*R+I*I<(A.kind==="town"?100:120)**2||Xt(R)<34&&I>0&&I<211}))continue;let w=n===0?Pl(i,v,C,coastDistance(i,v,C)):qe(i,v,C);kn.position.set(v,w,C),kn.rotation.set(0,T,0);let y=M*(s?.91:1.02+.42*_);kn.scale.set(y,y*(s?1:1.1+.25*ft(v)),y);let b=Nn(i,v,C);l.push(b.dark,b.magic,b.play),kn.scale.y*=1+.32*b.magic+.29*b.dark,kn.updateMatrix(),o.push(...kn.matrix.elements)}if(!o.length)return null;let d=Nn(i,(t+.5)*r,(e+.5)*r),u=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,h=d.play>.48?"candy":d.dark>.39?"thorn":"gem",m=u?h+n:i.biome+":"+i.style+":"+n;Al.has(m)||Al.set(m,u?i2(h,n===2):s?n2(i,rand(571)):e2(i.biome,i.style,rand(159+i.style),n===2));let g=Al.get(m),x=new Do(g,g.attributes.uv?vl(ir):ir,o.length/16);return x.instanceMatrix.array.set(o),x.instanceColor=new Xs(new Float32Array(l),3),x.castShadow=n===2,x.receiveShadow=n>=2,x}function s2(i){let t=[],e=new Me,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let d=f*2.4+i.id*.37,u=.21+n()*.61,h=vt(d)*i.w*u,m=ft(d)*i.h*u;f||(h=-On(451,i.w*.23),m=-On(874,i.h*.31));let g=coastDistance(i,h,m);if(g<270||i.sites.some(A=>li(h-A.x,m-A.z)<450)||roadDistance(i,h,m)<360)continue;let x=On(g*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],v=s||i.biome==="tundra"||p==="horn"&&x>470&&i.relief==="cordillera",C=On(roadDistance(i,h,m)*.74,g*.72,...i.sites.map(A=>(li(h-A.x,m-A.z)-(A.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),M=n()*Le,T=n()*.44-.22,_=n()*Le,S=qe(i,h,m)+x*.9,w={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],y=[],b=18;t.push([h,m,C*(p==="spine"?.36:.68)+2]);for(let A=0;A<w.length;A++){let R=[],I=[0,.15,.36,.56,.75,.9,.97,1][A];for(let D=0;D<b;D++){let P=D*Le/b,F=.14*ft(5*P+M+I)+.095*vt(8*P-2*I)+.11*ft(3*P+M),L=w[A]*(.94+F+.05*n()),U=C*(L*vt(P)+I*T),z=C*L*ft(P)*(p==="spine"?.5:.87),E=h+U*vt(_)-z*ft(_),N=m+z*vt(_)+U*ft(_),k=S-x*(1-I)*.93;A?A<7&&(k+=x*((n()-.5)*.072+.09*F+.038*ft(4*P+M))):k=Math.min(k,qe(i,E,N))-32,p==="caldera"&&A>5&&(k-=x*(A===6?.17:.26)),R.push([E,k,N])}if(A===1)for(let[D,,P]of R)t.push([h+.89*(D-h),m+.89*(P-m),C*.25+2]);y.push(R)}for(let A=1;A<y.length;A++)for(let R=0;R<b;R++){let I=(R+1)%b,D=y[A-1][R],P=y[A-1][I],F=y[A][I],L=y[A][R],U=A/7,z=.5+.5*vt(5*R+M),E=An(r).clone().lerp(An(a),.24+.46*U+.25*z);p==="mesa"&&E.multiplyScalar(A%2?.97:.71),v?E.lerp(An("#f1f9ff"),Zt((U-.53+.23*vt(3*R+M))*3.8)):p==="caldera"&&A>5?E.lerp(An("#ff6225"),A===7?.94:.35):p!=="horn"&&p!=="spine"&&E.lerp(An(o),Zt((U-.72)*3.9)*.84),e.tri(D,L,P,E),A<7&&e.tri(P,L,F,E)}}if(!e.p.length)return null;let c=e.finish(ru);return c.userData.blocks=t,c.castShadow=!1,c}function Cl(i,t,e,n,s){let[r,a,o]=[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,f=130/c,d=l?2:s.paving===0?1:6,u=12/d;for(let h=0;h<2;h++){let m=(g,x)=>{let p=t+(h?g:x),v=e+(h?x:g);return[p,n(p,v)+.105,v]};for(let g=-c/2;g<c/2;g++){let x=g*f;if(!(h&&Xt(x+f/2)<5))for(let p=0;p<d;p++){let v=p*u-6,C=d>2&&(p===0||p===d-1)?o:(p+g)%3?r:a,M=x+f-(l?.15:.04),T=m(x,v),_=m(M,v),S=m(M,v+u-.04),w=m(x,v+u-.04);i.tri(T,_,S,C),i.tri(S,w,T,C)}}}}function r2(i,t,e,n){let s=new Me,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>qe(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,f=a(l,c);if(i.alien?Mh(s,i,l,f,c):t2(s,i,l,f,c,r,n)||Jg(s,i,l,f,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(dn(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let d=i.type==="sakura"?2:3;for(let u of[-1,1])for(let h=0;h<d;h++){let m=u*(87+(i.type==="canal"?24:0)),g=(h-1)*119;coastDistance(i,m,g)<134||(ta(s,i,m,g,a,rand(32191+i.id*179+h*691+u),n),n&&Cl(s,m,g,a,i))}}if(i.type==="sakura"&&n)for(let d=0;d<2;d++){let u=37-36*d;for(let h=-10;h<10;h++){let m=h*2,g=f+22+.032*m*m;if(s.bar("#623944",[m,g,u],[m+2,f+22+.032*(m+2)**2,u],.083),h%2===0){s.part("round",h%4?"#f73929":"#ff9d30",m,g-1.3,u,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",m,g-1.3+x,u,.45,.33,.45);s.part("cone","#ffc960",m,g-2.86,u,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?Zh(s,i,t,a,r,n,ta,Cl):t.kind==="ward"?Qh(s,i,t,a,n):t.kind==="town"?(ta(s,i,t.x,t.z,a,r,n),n&&Cl(s,t.x,t.z,a,i)):tu(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(us);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new Me;if(!Ih(c,i,t,l))continue;let f=c.finish(us);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(us);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function o2(i,t,e){let n=new Me,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let f=(t+s())*144,d=(e+s())*144,u=coastDistance(i,f,d);if(u<1||u>68||i.port&&Xt(f-i.port.x)<26&&Xt(d-i.port.shore)<130||roadDistance(i,f,d)<14)continue;let h=qe(i,f,d),m=Nn(i,f,d);if(ft(f*.044+i.id)+vt(d*.059)>.73||r&&s()<.37){let x=.45+s()*1.34;for(let p=0;p<5;p++){let v=f+ft(p*2.4)*p*x,C=d+vt(p*2.4)*p*x,M=qe(i,v,C),T=(2.1-.39*p)*x;n.part("ball",p%2?"#807976":o,v,M-.16,C,T,.58*T,.74*T,p),r&&n.part("ball","#e5faff",v,M+.19*T,C,T*.95,.46*T,.72*T,p)}}else if(u>27&&!r&&!a){u>42&&s()<.15&&["palm","coral"].includes(i.biome)&&au(n,f,h,d,.72,s);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let v=p*2.4,C=f+2.8*ft(v)*s(),M=d+2.8*vt(v)*s(),T=h+1+s()*2.2;n.tri([C-.26,h-.52,M],[C+.21,h-.5,M+.15],[C+2*ft(v),T,M+vt(v)],p%4?x:"#ead88b")}if(m.magic>.38)for(let p=0;p<3;p++)n.part("ball",m.glow,f+ft(p*3)*2,h+2.16,d+vt(p*3)*2,.46,.44,.42)}else if(u>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,h+.04,d-1],[f+3,h+.19,d+1],.43),n.bar("#bb9465",[f,h+.21,d],[f-1,h+.54,d+2],.25);else if(u<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let v=p*Le/5;n.tri([f-.19*vt(v),h+.1,d+.19*ft(v)],[f+.19*vt(v),h+.12,d-.19*ft(v)],[f+ft(v)*.85,h+.11,d+vt(v)*.85],x)}n.part("ball",x,f,h+.09,d,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(us);return l.castShadow=!1,l}function a2(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&li(n-o,s-l)<20)){n=o,s=l;for(let f of worlds){let p=function(_,S){if(!g.has(_)){let w=S();g.set(_,w),w&&(w.position.set(f.x,0,f.y),i.add(w))}return x.add(_),g.get(_)},C=function(_,S,w){let y=Math.floor((d-S)/_),b=Math.floor((d+S)/_),A=Math.floor((u-S)/_),R=Math.floor((u+S)/_);for(let I=y;I<=b;I++)for(let D=A;D<=R;D++){let P=(I+.5)*_,F=(D+.5)*_,L=li(P-d,F-u);L>S||Xt(P)>1.25*f.w+_||Xt(F)>1.25*f.h+_||w(I,D,L)}},d=o-f.x,u=l-f.y,h=e.get(f);if(Xt(d)>1.25*f.w+2900||Xt(u)>1.25*f.h+2900){if(h){for(let _ of h.parts.values())r(_);e.delete(f)}continue}planRoads(f);let m=h||{parts:new Map,blocks:[]},g=m.parts,x=new Set;m.rotors=[],m.fleet=[],m.blocks=[],e.set(f,m);let v=p("p",()=>s2(f));if(v)for(let _ of v.userData.blocks)Xt(d-_[0])<510&&Xt(u-_[1])<510&&m.blocks.push(_);for(let _=0;_<f.districts.length;_++){let S=f.districts[_],w=li(d-S.x,u-S.z);if(w>(S.kind==="ward"?1320:2300))continue;let y=w<(S.kind==="capital"?525:390),b=p("s"+_+":"+y,()=>r2(f,S,_,y));y&&m.blocks.push(...b.userData.blocks),b.userData.fleet&&m.fleet.push(...b.userData.fleet),b.userData.rotor&&m.rotors.push(b.userData.rotor)}C(ia,2620,(_,S,w)=>{let y=w<645;p("g"+_+":"+S+":"+y,()=>jg(f,_,S,y))});let M=t.mode==="lite",T=t.mode==="ultra";C(144,M?650:T?1030:870,(_,S,w)=>{let y=w<(M?105:T?225:160)?2:0;p("t"+_+":"+S+":"+y,()=>iu(f,_,S,y))}),Xt(coastDistance(f,d,u))<510&&C(144,335,(_,S)=>p("beach"+_+":"+S,()=>o2(f,_,S))),C(48,M?74:T?142:113,(_,S)=>p("f"+_+":"+S,()=>iu(f,_,S,3)));for(let[_,S]of g)x.has(_)||(r(S),g.delete(_))}}}return{nearby:e,stream:a}}var c2=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function l2(i){let t=new le,e=[],n=new Me;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let M of[-1,1]){n.part("round","#10263d",M*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",M*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[M*2,0,-5],[M*4,2,-10],.57);let T=new Me;T.tri([0,0,-6],[17*M,.4,1],[0,0,6],"#25a8b7"),T.tri([0,0,-6],[17*M,.4,1],[13*M,.5,-3],"#ffb23e"),T.tri([0,0,6],[17*M,.4,1],[7*M,.2,6],"#154771");for(let S=0;S<5;S++)T.part("ball","#ffe69e",(3+2*S)*M,.11*S,-2+.5*S,.63,.26,1.2);let _=T.finish();_.position.x=1.4*M,t.add(_),e.push(_)}t.add(n.finish()),i.add(t);let s=new le,r=new Me,a=new Me;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let M of[-1,1])for(let T of[-1,1])r.part("cliff","#318579",4*M,3,2.35*T,1.63,8,1.54);for(let M=0;M<8;M++)r.part("ball","#47a085",6+M*1.85,7-M*.45,0,3,3-M*.32,3-M*.32),r.part("cone","#ff945f",M*2,12-M*.85,0,1.6-M*.14,4-M*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let M of[-1,1])a.part("round","#173345",-6.7,15.7,M*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,M*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,M],[-3,20,3*M],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=rr.clone();for(let M of[s,t])M.traverse(T=>{T.isMesh&&(T.material=l)});let c=rand(4841),f=430,d=new Ze,u=new ln(new Float32Array(3*f),3),h=Array.from({length:f},()=>[c()*86,c()*48,c()*86]);d.setAttribute("position",u);let m=new wr(d,new qs({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));m.material.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},m.frustumCulled=!1,i.add(m);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(M,T)=>M-T*Math.floor(M/T)-T*.5,p=-9999,v=0,C=!1;return(M,T,_,S,w,y,b)=>{let A=y.power*b;l.color.setRGB(1,1,1).lerp(y.stone,.73*A),l.emissive.copy(y.glow).multiplyScalar(.057*A);let R=T?.type;if(s.visible=["pine","forest","spore","cactus"].includes(R),s.visible){let E=M*.21,N=22+4*vt(E),k=103+4*ft(E);s.position.set(T.x+N,qe(T,N,k),T.y+k),s.rotation.y=.28+.15*ft(E),o.rotation.z=.24+.36*ft(M*.8),o.rotation.x=.17*vt(E)}li(_-p,w-v)>330&&(p=_,v=w,C=!T);let I=M*.19,D=p+ft(I)*84,P=v-(C?142:34)-vt(I)*56,F=islandAt(D,P),L=1-Zt((li(D-_,P-w)-58)/48),U=C?4+8*ft(2*I)+L*(S+52):S+55+13*ft(I);if(t.position.set(D,ze(U,F?qe(F,D-F.x,P-F.y)+35:0),P),t.rotation.set(.09*vt(2*I),-sn/2-I,.17*ft(I),"YXZ"),e[0].rotation.z=ft(M*2)*.39,e[1].rotation.z=-e[0].rotation.z,m.visible=!!g[R]||A>.015,!m.visible)return;m.material.opacity=g[R]?.84:A*.83,m.material.size=.33+.24*y.magic*b,m.material.color.setHex(g[R]||16772524).lerp(y.glow,A);let z=["snow","sakura","sky","crystal"].includes(R);for(let E=0;E<f;E++){let[N,k,G]=h[E],O=1.2+A*3.4;u.setXYZ(E,_+x(N-_+ft(M+E)*O+M*2,86),S+14+x(k-S+M*(z?-3:2)+A*ft(M*.81+E)*3,48),w+x(G-w+vt(M+E)*O,86))}u.needsUpdate=!0}}var lu=`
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
`,f2=lu+`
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
}`,h2=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,u2=lu+`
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
}`,Ur={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function d2(i){let t=new Ze,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new de(e,3));let s={clock:{value:0},force:{value:0}},r=new No(t,new fn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Io({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Go;let e=new Gs,n=new an(61,1,.34,6500);e.fog=new Po(13494772,57e-5);let s=new Ho(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new zo(16776703,10205642,1.85),a=new Vo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=l2(e),f=Oh(t,e,n,o,l),d=ci(13494772),u=ci(16755322),h=ci(3690377),m=ci(16772816),g=ci(9555967),x=ci(16750417),p=d2(e),v={grain:Fr,cloudRoll:kh(rand(819)),solar:{value:ds()},luna:{value:ds()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:ci(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:ci(16777215)},zenith:{value:ci(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Ur.clear[4]}},C=new Ne(new Fo(5260,42,24),new fn({side:cn,vertexShader:c2,fragmentShader:f2,uniforms:v,depthWrite:!1})),M=new Ne(new Vi(2,2,96,96),new fn({vertexShader:h2,fragmentShader:u2,uniforms:v}));M.frustumCulled=!1,M.rotation.x=-sn/2,e.add(C,M);let T=rand(905),_=new Ze,S=[];for(let ot=0;ot<120;ot++)S.push((T()<.5?1:-1)*(1+T()*2),T(),T());_.setAttribute("position",new de(S,3));let w=new wr(_,new qs({size:.56,color:15466495,transparent:!0,opacity:.82}));w.frustumCulled=!1,e.add(w);let y=Jh(Me,{Group:le}),b=$h(Me,{Group:le});e.add(y.group,b);let A=new Me;for(let ot=0;ot<4;ot++){let W=ot*1.53+.32,It=ft(W)*781,St=vt(W)*781,wt=125+ot*20;A.part("ball","#776355",It,wt,St,58,32,49),A.part("cylinder","#88bd4a",It,wt+20,St,44,7,44);for(let at=0;at<7;at++)A.part("round","#fffdfa",It+vt(at)*31,wt-9,St+ft(at)*31,26,12,24),A.part("cone","#317b4c",It+vt(at)*26,wt+33,St+ft(at)*26,8,26,8);A.part("cylinder","#ffdf9d",It,wt+38,St,10,31,10),A.part("cone","#198287",It,wt+66,St,13,29,13)}let R=A.finish();e.add(R);let I=new Me;for(let ot=0;ot<45;ot++){let W=ot*2.4,It=69+T()*270,St=38+T()*117,wt=ft(W)*It,at=vt(W)*It;I.part("round",ot%3?"#ff6b32":"#ffb44e",wt,St,at,1.65,2.7,1.65),I.part("cylinder","#77333d",wt,St-2,at,1.27,.42,1.27),I.part("ball","#fff3ad",wt,St-2.3,at,.74,.85,.74),I.part("box","#e34530",wt,St-3.61,at,.25,2,.13)}let D=I.finish(us);D.castShadow=!1,e.add(D);let P=[];for(let ot=0;ot<9;ot++){let W=new le;for(let It of[-1,1]){let St=new Me;St.tri([0,0,0],[It*2,.5,0],[0,0,1.1],"#fffefa"),St.tri([It*2,.5,0],[It*3.4,.22,.6],[0,0,1.1],"#fffbec"),W.add(St.finish())}P.push(W),e.add(W)}let F={mode:"balanced"},{nearby:L,stream:U}=a2(e,F),z=Sh(e,Me,qe),E=Bh(e,Me,qe),N=Xh(e,Me,qe,worlds,climateAt),k=Nh(e,Me,qe,worlds),G=Dh(e,Me,qe),O=Yh(e,Me,qe),Z=Hh(Me,e,qe,L),J=sn,Q=1,ut=0,xt=0,H=0;function tt(){let ot=F.mode==="lite",W=F.mode==="ultra",It=ot?82e4:W?4e6:185e4;Q=Math.min(W?ze(1.35,devicePixelRatio||1):devicePixelRatio||1,ot?.87:W?2.35:1.55,su(It/(innerWidth*innerHeight))),t.setPixelRatio(Q),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}tt(),addEventListener("resize",tt);function it(ot,W,It,St,wt){let at=player.x,bt=player.y,mt=ot/1e3,X=na(W,at,bt),{weather:B,strength:st,offshore:pt,coast:gt}=W?{weather:W.weather,strength:1}:climateAt(at,bt),[dt,kt,Et,Lt,ne]=Ur[B]||Ur.clear,_t=Lt*st,Ut=B==="aurora"?st:0,zt=vt(mt*Le/360),Nt=l.value=Zt((.08-zt)*2.3),Pt=o.value=Zt(1-Xt(zt-.08)*2.1),Kt=mt*Le/360,qt=v.solar.value.set(.47-.38*ft(Kt),.41*zt+.044,-.88).normalize(),ce=v.luna.value.set(-.36+.4*ft(Kt),-.42*zt+.03,-.9).normalize();s.intensity=(2.32-Nt*1.16)*(1-_t*.61),s.color.copy(m).lerp(x,Pt).lerp(g,Nt),r.intensity=1.91-.97*Nt-.31*Pt,r.color.setHex(16776703).lerp(g,Nt).lerp(An(dt),st*.25),e.fog.color.copy(d).lerp(An(dt),st).lerp(u,Pt*.91).lerp(h,Nt*.94),e.fog.density=Ur.clear[4]+(ne-Ur.clear[4])*st;let $=W||gt,q=$?Nn($,at-$.x,bt-$.y):Dr,Y=W?1:1-Zt(pt/650),j=q.dark*Y,rt=q.magic*Y,ht=q.power*Y;a.position.set(at,X+6,bt),a.intensity=(3+41*Nt)*j,c(mt,W,at,X,bt,q,Y),v.gloom.value=j,v.spell.value=rt,v.joy.value=q.play*Y,v.ember.value=q.red*Y,v.realmSky.value.copy(q.sky).multiplyScalar(1-.83*Nt).convertLinearToSRGB(),e.fog.color.lerp(q.fog,ht*.89).multiplyScalar(1-ht*.66*Nt),e.fog.density+=q.mist*Y,s.intensity*=1-.63*j+.17*rt,s.color.lerp(q.glow,ht*.31),r.color.lerp(q.fog,ht*.48),r.intensity*=1-.41*j+.15*rt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(An(kt)).multiplyScalar(1-Nt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=st*Et,v.storm.value=_t,v.t.value=mt,v.curtain.value=Ut*(.56+.44*Nt),v.bow.value=(1-j)*(B==="bloom"||B==="rain"?st:0)*(1-Nt),p(mt,_t),U(at,bt),G(mt,W,at,bt,F.mode),it.visitor=k.update(mt,W,at,bt,F.mode),N(mt,W,at,X,bt),E(mt,W,at,bt),it.action=z(mt,W,at,bt);for(let Tt of L.values())Tt.fleet.forEach((Ft,Re)=>Ft.position.y=.26*ft(mt*1.6+Re*2));Z(mt,W,at,bt,q,F.mode),O(mt,W,at,bt,Nt,dir,pt);for(let Tt of L.values())for(let Ft of Tt.rotors)Ft.rotation.z=mt*.44;M.position.set(at,0,bt),C.position.set(at,X,bt),R.position.set(at,ze(X+40,W?.type==="sky"?525:154)+ft(mt*.3)*6,bt),D.visible=!!W&&["spore","sakura","town"].includes(W.type),D.visible&&D.position.set(W.x+ft(mt*.13)*21,23+ft(mt*.31)*7,W.y+vt(mt*.11)*19),R.visible=W?.type==="sky"||B==="bloom"&&st>.45,s.target.position.set(at,X,bt),s.position.copy(qt).lerp(ce,Nt),s.position.y=ze(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Tt=0;Tt<P.length;Tt++){let Ft=P[Tt],Re=mt*.11+Tt*.74;Ft.position.set(at+ft(Re)*(90+12*Tt),38+X+ft(Tt*5)*12,bt+vt(Re)*131),Ft.rotation.y=Re,Ft.children[0].rotation.z=ft(mt*4+Tt)*.4,Ft.children[1].rotation.z=-Ft.children[0].rotation.z}sa.value=mt,y.group.userData.tick(mt,walking,gait),b.userData.tick(mt,walking),(walking||dir===-sn/2)&&(J=sn/2-dir),y.group.visible=!!W&&!wt,b.visible=!W&&!wt,y.group.position.set(at,X+(walking?.19*Xt(ft(gait)):0),bt),y.group.rotation.y=J;for(let Tt=0;Tt<2;Tt++){let Ft=walking?ft(gait+Tt*sn):0;y.legs[Tt].rotation.x=Ft*.69,y.arms[Tt].rotation.x=-Ft*.52}let yt=ft(at*.086+bt*.044+mt*1.45)+.57*vt(at*.14-bt*.094-mt*1.93);b.position.set(at,.16+yt*(.26+.23*_t),bt),b.rotation.set(.03*ft(mt),J,.055*ft(1.5*mt),"YXZ");let Ot=(W?25:42)/zoom,Ct=W?5.5:9;if(w.visible=walking&&!W,w.visible){w.position.set(at,0,bt),w.rotation.y=J;let Tt=_.attributes.position;for(let Ft=0;Ft<120;Ft++){let Re=(S[Ft*3+2]+mt*1.3)%1;Tt.setXYZ(Ft,S[Ft*3]*(1+Re*1.9),.15+S[Ft*3+1]*(1-Re),-3-23*Re)}Tt.needsUpdate=!0}if(wt)n.position.set(at,X+Ct,bt),n.lookAt(at+ft(It),X+Ct+Math.tan(.28-St),bt-vt(It));else{let Tt=at-ft(It)*Ot*vt(St),Ft=bt+vt(It)*Ot*vt(St),Re=islandAt(Tt,Ft);n.position.set(Tt,ze(X+Ct+ft(St)*Ot,2+na(Re,Tt,Ft)),Ft),n.lookAt(at,X+Ct+Ot*.173,bt)}Il.value.set(at,X+3,bt),f();let Rt=ot-ut;ut=ot,Rt>0&&Rt<2e3&&(H+=Rt,++xt===25&&(F.mode!=="ultra"&&H/25>32&&Q>.77&&(Q*=.83,t.setPixelRatio(Q)),H=xt=0))}return it.grade=(ot,W,It,St,wt)=>Math.abs(na(ot,W+St*10,It+wt*10)-na(ot,W,It))*.1,it.landAt=ot=>{let W=islandAt(ot.x,ot.y);if(!W)return;U(ot.x,ot.y,!0);let It=L.get(W).blocks.slice();if(W.type==="ridge"){for(let[wt,at]of L)if(wt!==W&&wt.type==="ridge")for(let[bt,mt,X]of at.blocks)It.push([bt+wt.x-W.x,mt+wt.y-W.y,X])}let St=(wt,at)=>!It.some(([bt,mt,X])=>(wt-W.x-bt)**2+(at-W.y-mt)**2<X*X);if(!St(ot.x,ot.y))for(let wt=3;wt<ze(W.w,W.h);wt+=3)for(let at=0;at<36;at++){let bt=ot.x+ft(at*Le/36)*wt,mt=ot.y+vt(at*Le/36)*wt;if(St(bt,mt)&&islandAt(bt,mt)===W){ot.x=bt,ot.y=mt;return}}},it.blocked=(ot,W)=>{let It=islandAt(ot,W),St=L.get(It);if(!St)return!1;function wt(at,bt){return bt.blocks.some(([mt,X,B])=>{let st=at.x+mt,pt=at.y+X,gt=(ot-st)**2+(W-pt)**2;return gt<B*B&&gt<(player.x-st)**2+(player.y-pt)**2})}if(wt(It,St))return!0;if(It.type==="ridge"){for(let[at,bt]of L)if(at!==It&&at.type==="ridge"&&wt(at,bt))return!0}return!1},it.legend=Ko,it.sightings=N.sites,it.quality=ot=>{if(!["lite","balanced","ultra"].includes(ot)||ot===F.mode)return;F.mode=ot,H=xt=0;let W=ot==="ultra"?2048:ot==="lite"?512:1024;s.shadow.mapSize.set(W,W),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=ot!=="lite",tt(),U(player.x,player.y,!0)},it.operate=z.activate,it.skySpecies=yl,it.visitors=k,it.population=ot=>[Ph(ot),Ko(ot)].filter(Boolean).join(" \xB7 "),it.realm=Nn,it.routeNames=Ah,it};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
