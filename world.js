/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var mu=0,Vl=1,gu=2;var Ho=1,xu=2,vi=3,Hi=0,on=1,Xn=2,Bi=0,Ds=1,Hl=2,Gl=3,Wl=4,_u=5,ns=100,vu=101,yu=102,bu=103,Mu=104,Su=200,wu=201,Tu=202,Eu=203,za=204,Ba=205,Au=206,Cu=207,Ru=208,Iu=209,Pu=210,Du=211,Lu=212,Uu=213,Nu=214,Va=0,Ha=1,Ga=2,Fs=3,Wa=4,Xa=5,qa=6,Ya=7,il=0,Fu=1,Ou=2,Vi=0,ku=1,zu=2,Bu=3,Vu=4,Hu=5,Gu=6,Wu=7;var Qf=300,Os=301,ks=302,Za=303,ja=304,Go=306,os=1e3,rs=1001,Ja=1002,Tn=1003,Xu=1004;var kr=1005;var Ln=1006,oa=1007;var bi=1008;var wi=1009,th=1010,eh=1011,br=1012,sl=1013,Ti=1014,ni=1015,Cr=1016,rl=1017,ol=1018,zs=1020,nh=35902,ih=1021,sh=1022,qn=1023,rh=1024,oh=1025,Ls=1026,Bs=1027,al=1028,cl=1029,ah=1030,ll=1031;var fl=1033,ho=33776,uo=33777,po=33778,mo=33779,$a=35840,Ka=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,fc=37814,hc=37815,uc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,go=36492,_c=36494,vc=36495,ch=36283,yc=36284,bc=36285,Mc=36286;var xo=2300,Sc=2301,aa=2302,Xl=2400,ql=2401,Yl=2402;var qu=3200,Yu=3201;var lh=0,Zu=1,zi="",Pn="srgb",Js="srgb-linear",Wo="linear",_e="srgb";var gs=7680;var Zl=519,ju=512,Ju=513,$u=514,fh=515,Ku=516,Qu=517,td=518,ed=519,jl=35044;var Jl="300 es",Mi=2e3,_o=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ca=Math.PI/180,wc=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function xn(i,t,e){return Math.max(t,Math.min(e,i))}function nd(i,t){return(i%t+t)%t}function la(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],R=s[4],b=s[7],A=s[2],v=s[5],S=s[8];return r[0]=a*x+o*T+l*A,r[3]=a*g+o*R+l*v,r[6]=a*p+o*b+l*S,r[1]=c*x+f*T+d*A,r[4]=c*g+f*R+d*v,r[7]=c*p+f*b+d*S,r[2]=h*x+u*T+m*A,r[5]=h*g+u*R+m*v,r[8]=h*p+u*b+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,m=e*d+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new Qt;function hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=vo("canvas");return i.style.display="block",i}var $l={};function _r(i){i in $l||($l[i]=!0,console.warn(i))}function sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function od(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?Wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kl=[.64,.33,.3,.6,.15,.06],Ql=[.2126,.7152,.0722],tf=[.3127,.329],ef=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Js]:{primaries:Kl,whitePoint:tf,transfer:Wo,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Ql,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:Kl,whitePoint:tf,transfer:_e,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:Ql,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});var xs,Tc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=vo("canvas")),xs.width=t.width,xs.height=t.height;let n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ad=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ha(s[a].image)):r.push(ha(s[a]))}else r=ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,_n=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rs,s=rs,r=Ln,a=bi,o=qn,l=wi,c=i.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Rr(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Qf;_n.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(u+1)/2,A=(p+1)/2,v=(f+h)/4,S=(d+x)/4,w=(m+g)/4;return R>b&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=v/n,r=S/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=v/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=w/r),this.set(n,s,r,e),this}let T=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(d-x)/T,this.z=(h-f)/T,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Ec{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==h||c!==u||f!==m){let g=1-o,p=l*h+c*u+f*m+d*x,T=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let A=Math.sqrt(R),v=Math.atan2(A,p*T);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A}let b=o*T;if(l=l*g+h*b,c=c*g+u*b,f=f*g+m*b,d=d*g+x*b,g===1-o){let A=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=A,c*=A,f*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+f*d+l*u-c*h,t[e+1]=l*m+f*h+c*d-o*u,t[e+2]=c*m+f*u+o*h-l*d,t[e+3]=f*m-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ua.copy(this).projectOnVector(t),this.sub(ua)}reflect(t){return this.sub(ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ua=new nt,sf=new ii,Ei=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),Br.subVectors(this.max,fr),_s.subVectors(t.a,fr),vs.subVectors(t.b,fr),ys.subVectors(t.c,fr),Li.subVectors(vs,_s),Ui.subVectors(ys,vs),ji.subVectors(_s,ys);let e=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-ji.y,ji.x,0];return!da(e,_s,vs,ys,Br)||(e=[1,0,0,0,1,0,0,0,1],!da(e,_s,vs,ys,Br))?!1:(Vr.crossVectors(Li,Ui),e=[Vr.x,Vr.y,Vr.z],da(e,_s,vs,ys,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Hn=new nt,zr=new Ei,_s=new nt,vs=new nt,ys=new nt,Li=new nt,Ui=new nt,ji=new nt,fr=new nt,Br=new nt,Vr=new nt,Ji=new nt;function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),f=n.dot(Ji);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ld=new Ei,hr=new nt,pa=new nt,Ai=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(pa)),this.expandByPoint(hr.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new nt,ma=new nt,Hr=new nt,Ni=new nt,ga=new nt,Gr=new nt,xa=new nt,Mr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Ni.dot(this.direction),l=-Ni.dot(Hr),c=Ni.lengthSq(),f=Math.abs(1-a*a),d,h,u,m;if(f>0)if(d=a*l-o,h=a*o-l,m=r*f,d>=0)if(h>=-m)if(h<=m){let x=1/f;d*=x,h*=x,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ma).addScaledVector(Hr,h),u}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),Gr.subVectors(n,t),xa.crossVectors(ga,Gr);let a=this.direction.dot(xa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,t);let l=o*this.direction.dot(Gr.crossVectors(Ni,Gr));if(l<0)return null;let c=o*this.direction.dot(ga.cross(Ni));if(c<0||l+c>a)return null;let f=-o*Ni.dot(xa);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,a,o,l,c,f,d,h,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,h,u,m,x,g)}set(t,e,n,s,r,a,o,l,c,f,d,h,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,m=o*f,x=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,m=c*f,x=c*d;e[0]=h+x*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-m,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,m=c*f,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,u=a*d,m=o*f,x=o*d;e[0]=l*f,e[4]=m*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*f,e[4]=x-h*d,e[8]=m*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*d+m,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=a*f,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,hd)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Fi.crossVectors(n,Sn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Fi.crossVectors(n,Sn)),Fi.normalize(),Wr.crossVectors(Sn,Fi),s[0]=Fi.x,s[4]=Wr.x,s[8]=Sn.x,s[1]=Fi.y,s[5]=Wr.y,s[9]=Sn.y,s[2]=Fi.z,s[6]=Wr.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],R=n[7],b=n[11],A=n[15],v=s[0],S=s[4],w=s[8],_=s[12],M=s[1],P=s[5],O=s[9],C=s[13],L=s[2],z=s[6],k=s[10],V=s[14],N=s[3],D=s[7],y=s[11],U=s[15];return r[0]=a*v+o*M+l*L+c*N,r[4]=a*S+o*P+l*z+c*D,r[8]=a*w+o*O+l*k+c*y,r[12]=a*_+o*C+l*V+c*U,r[1]=f*v+d*M+h*L+u*N,r[5]=f*S+d*P+h*z+u*D,r[9]=f*w+d*O+h*k+u*y,r[13]=f*_+d*C+h*V+u*U,r[2]=m*v+x*M+g*L+p*N,r[6]=m*S+x*P+g*z+p*D,r[10]=m*w+x*O+g*k+p*y,r[14]=m*_+x*C+g*V+p*U,r[3]=T*v+R*M+b*L+A*N,r[7]=T*S+R*P+b*z+A*D,r[11]=T*w+R*O+b*k+A*y,r[15]=T*_+R*C+b*V+A*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*u-n*l*u)+x*(+e*l*u-e*c*h+r*a*h-s*a*u+s*c*f-r*l*f)+g*(+e*c*d-e*o*u-r*a*d+n*a*u+r*o*f-n*c*f)+p*(-s*o*f-e*l*d+e*o*h+s*a*d-n*a*h+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],T=d*g*c-x*h*c+x*l*u-o*g*u-d*l*p+o*h*p,R=m*h*c-f*g*c-m*l*u+a*g*u+f*l*p-a*h*p,b=f*x*c-m*d*c+m*o*u-a*x*u-f*o*p+a*d*p,A=m*d*l-f*x*l-m*o*h+a*x*h+f*o*g-a*d*g,v=e*T+n*R+s*b+r*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=T*S,t[1]=(x*h*r-d*g*r-x*s*u+n*g*u+d*s*p-n*h*p)*S,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*S,t[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*u-n*l*u)*S,t[4]=R*S,t[5]=(f*g*r-m*h*r+m*s*u-e*g*u-f*s*p+e*h*p)*S,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*S,t[7]=(a*h*r-f*l*r+f*s*c-e*h*c-a*s*u+e*l*u)*S,t[8]=b*S,t[9]=(m*d*r-f*x*r-m*n*u+e*x*u+f*n*p-e*d*p)*S,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*S,t[11]=(f*o*r-a*d*r-f*n*c+e*d*c+a*n*u-e*o*u)*S,t[12]=A*S,t[13]=(f*x*s-m*d*s+m*n*h-e*x*h-f*n*g+e*d*g)*S,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*S,t[15]=(a*d*s-f*o*s+f*n*l-e*d*l-a*n*h+e*o*h)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,m=r*d,x=a*f,g=a*d,p=o*d,T=l*c,R=l*f,b=l*d,A=n.x,v=n.y,S=n.z;return s[0]=(1-(x+p))*A,s[1]=(u+b)*A,s[2]=(m-R)*A,s[3]=0,s[4]=(u-b)*v,s[5]=(1-(h+p))*v,s[6]=(g+T)*v,s[7]=0,s[8]=(m+R)*S,s[9]=(g-T)*S,s[10]=(1-(h+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let c=1/r,f=1/a,d=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=f,Gn.elements[5]*=f,Gn.elements[6]*=f,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Mi){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),u,m;if(o===Mi)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===_o)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi){let l=this.elements,c=1/(e-t),f=1/(n-s),d=1/(a-r),h=(e+t)*c,u=(n+s)*f,m,x;if(o===Mi)m=(a+r)*d,x=-2*d;else if(o===_o)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new nt,Gn=new ye,fd=new nt(0,0,0),hd=new nt(1,1,1),Fi=new nt,Wr=new nt,Sn=new nt,rf=new ye,of=new ii,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,af=new nt,Ms=new ii,gi=new ye,Xr=new nt,ur=new nt,dd=new nt,pd=new ii,cf=new nt(1,0,0),lf=new nt(0,1,0),ff=new nt(0,0,1),hf={type:"added"},md={type:"removed"},Ss={type:"childadded",child:null},_a={type:"childremoved",child:null},Ve=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new si,n=new ii,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Qt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(ur,Xr,this.up):gi.lookAt(Xr,ur,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(gi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),_a.child=t,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new nt(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new nt,xi=new nt,va=new nt,_i=new nt,ws=new nt,Ts=new nt,uf=new nt,ya=new nt,ba=new nt,Ma=new nt,Sa=new ve,wa=new ve,Ta=new ve,is=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),xi.subVectors(n,e),va.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(xi),l=Wn.dot(va),c=xi.dot(xi),f=xi.dot(va),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,m=(a*f-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),wa.setScalar(0),Ta.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ta.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ta,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),xi.subVectors(t,e),Wn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Wn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),ya.subVectors(t,n);let l=ws.dot(ya),c=Ts.dot(ya);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);let f=ws.dot(ba),d=Ts.dot(ba);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(ws,a);Ma.subVectors(t,r);let u=ws.dot(Ma),m=Ts.dot(Ma);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ts,o);let g=f*m-u*d;if(g<=0&&d-f>=0&&u-m>=0)return uf.subVectors(r,s),o=(d-f)/(d-f+(u-m)),e.copy(s).addScaledVector(uf,o);let p=1/(g+x+h);return a=x*p,o=h*p,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=nd(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ea(a,r,t+1/3),this.g=Ea(a,r,t),this.b=Ea(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return le.fromWorkingColorSpace(sn.copy(this),t),Math.round(xn(sn.r*255,0,255))*65536+Math.round(xn(sn.g*255,0,255))*256+Math.round(xn(sn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Pn){le.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(qr);let n=la(Oi.h,qr.h,e),s=la(Oi.s,qr.s,e),r=la(Oi.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=uh;var gd=0,Ci=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Rr(),this.name="",this.blending=Ds,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ba,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},So=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new nt,Yr=new te,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}};var wo=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},xd=0,In=new ye,Aa=new Ve,Es=new nt,wn=new Ei,dr=new Ei,Ye=new nt,Ze=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?To:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(wn.min,dr.min),wn.expandByPoint(Ye),Ye.addVectors(wn.max,dr.max),wn.expandByPoint(Ye)):(wn.expandByPoint(dr.min),wn.expandByPoint(dr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ye.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Ye.add(Es)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new nt,l[w]=new nt;let c=new nt,f=new nt,d=new nt,h=new te,u=new te,m=new te,x=new nt,g=new nt;function p(w,_,M){c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),d.fromBufferAttribute(n,M),h.fromBufferAttribute(r,w),u.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),f.sub(c),d.sub(c),u.sub(h),m.sub(h);let P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(P),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(P),o[w].add(x),o[_].add(x),o[M].add(x),l[w].add(g),l[_].add(g),l[M].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,_=T.length;w<_;++w){let M=T[w],P=M.start,O=M.count;for(let C=P,L=P+O;C<L;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let R=new nt,b=new nt,A=new nt,v=new nt;function S(w){A.fromBufferAttribute(s,w),v.copy(A);let _=o[w];R.copy(_),R.sub(A.multiplyScalar(A.dot(_))).normalize(),b.crossVectors(v,_);let P=b.dot(l[w])<0?-1:1;a.setXYZW(w,R.x,R.y,R.z,P)}for(let w=0,_=T.length;w<_;++w){let M=T[w],P=M.start,O=M.count;for(let C=P,L=P+O;C<L;C+=3)S(t.getX(C+0)),S(t.getX(C+1)),S(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,l=new nt,c=new nt,f=new nt,d=new nt;if(t)for(let h=0,u=t.count;h<u;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let p=0;p<f;p++)h[m++]=c[u++]}return new an(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new ye,$i=new Mr,Zr=new Ai,pf=new nt,jr=new nt,Jr=new nt,$r=new nt,Ca=new nt,Kr=new nt,mf=new nt,Qr=new nt,ke=class extends Ve{constructor(t=new Ze,e=new So){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(Ca.fromBufferAttribute(d,t),a?Kr.addScaledVector(Ca,f):Kr.addScaledVector(Ca.sub(e),f))}e.add(Kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Zr.containsPoint($i.origin)===!1&&($i.intersectSphere(Zr,pf)===null||$i.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),$i.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],T=Math.max(g.start,u.start),R=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=T,A=R;b<A;b+=3){let v=o.getX(b),S=o.getX(b+1),w=o.getX(b+2);s=to(this,p,t,n,c,f,d,v,S,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let T=o.getX(g),R=o.getX(g+1),b=o.getX(g+2);s=to(this,a,t,n,c,f,d,T,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],T=Math.max(g.start,u.start),R=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=T,A=R;b<A;b+=3){let v=b,S=b+1,w=b+2;s=to(this,p,t,n,c,f,d,v,S,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let T=g,R=g+1,b=g+2;s=to(this,a,t,n,c,f,d,T,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _d(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:i}}function to(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,jr),i.getVertexPosition(l,Jr),i.getVertexPosition(c,$r);let f=_d(i,t,e,n,jr,Jr,$r,mf);if(f){let d=new nt;is.getBarycoord(mf,jr,Jr,$r,d),s&&(f.uv=is.getInterpolatedAttribute(s,o,l,c,d,new te)),r&&(f.uv1=is.getInterpolatedAttribute(r,o,l,c,d,new te)),a&&(f.normal=is.getInterpolatedAttribute(a,o,l,c,d,new nt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new nt,materialIndex:0};is.getNormal(jr,Jr,$r,h.normal),f.face=h,f.barycoord=d}return f}var as=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function m(x,g,p,T,R,b,A,v,S,w,_){let M=b/S,P=A/w,O=b/2,C=A/2,L=v/2,z=S+1,k=w+1,V=0,N=0,D=new nt;for(let y=0;y<k;y++){let U=y*P-C;for(let I=0;I<z;I++){let F=I*M-O;D[x]=F*T,D[g]=U*R,D[p]=L,c.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[p]=v>0?1:-1,f.push(D.x,D.y,D.z),d.push(I/S),d.push(1-y/w),V+=1}}for(let y=0;y<w;y++)for(let U=0;U<S;U++){let I=h+U+z*y,F=h+U+z*(y+1),E=h+(U+1)+z*(y+1),B=h+(U+1)+z*y;l.push(I,F,B),l.push(F,E,B),N+=6}o.addGroup(u,N,_),u+=N,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var yd={clone:Vs,merge:fn},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hs=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new nt,gf=new te,xf=new te,rn=class extends Hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wc*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,Cc=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new rn(As,Cs,t,e);r.layers=this.layers,this.add(r);let a=new rn(As,Cs,t,e);a.layers=this.layers,this.add(a);let o=new rn(As,Cs,t,e);o.layers=this.layers,this.add(o);let l=new rn(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new rn(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eo=class extends _n{constructor(t,e,n,s,r,a,o,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Bi});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Ln),new Cc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ra=new nt,Sd=new nt,wd=new Qt,yi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ra.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ra),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Ra).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Ai,eo=new nt,Sr=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],h=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],T=s[13],R=s[14],b=s[15];if(n[0].setComponents(l-r,h-c,g-u,b-p).normalize(),n[1].setComponents(l+r,h+c,g+u,b+p).normalize(),n[2].setComponents(l+a,h+f,g+m,b+T).normalize(),n[3].setComponents(l-a,h-f,g-m,b-T).normalize(),n[4].setComponents(l-o,h-d,g-x,b-R).normalize(),e===Mi)n[5].setComponents(l+o,h+d,g+x,b+R).normalize();else if(e===_o)n[5].setComponents(o,d,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ph(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Td(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<d.length;u++){let m=d[h],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wi=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,u=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let T=p*h-a;for(let R=0;R<c;R++){let b=R*d-r;m.push(b,-T,0),x.push(0,0,1),g.push(R/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let R=T+c*p,b=T+c*(p+1),A=T+1+c*(p+1),v=T+1+c*p;u.push(R,b,v),u.push(b,A,v)}this.setIndex(u),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jd=`#define PI 3.141592653589793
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
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,wp=`struct PhysicalMaterial {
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
}`,Tp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Ed,alphahash_pars_fragment:Ad,alphamap_fragment:Cd,alphamap_pars_fragment:Rd,alphatest_fragment:Id,alphatest_pars_fragment:Pd,aomap_fragment:Dd,aomap_pars_fragment:Ld,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:kd,iridescence_fragment:zd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:Zd,common:jd,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Kd,displacementmap_vertex:Qd,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:fp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:xp,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:bp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Tp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Pp,map_fragment:Dp,map_pars_fragment:Lp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:kp,morphcolor_vertex:zp,morphnormal_vertex:Bp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Hp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:$p,iridescence_pars_fragment:Kp,opaque_fragment:Qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:f0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:_0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:b0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:w0,background_vert:T0,background_frag:E0,backgroundCube_vert:A0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:I0,depth_vert:P0,depth_frag:D0,distanceRGBA_vert:L0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:B0,meshlambert_vert:V0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:j0,meshphysical_frag:J0,meshtoon_vert:$0,meshtoon_frag:K0,points_vert:Q0,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Dn={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:fn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var no={r:0,b:0,g:0},Qi=new si,rm=new ye;function om(i,t,e,n,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,f,d=null,h=0,u=null;function m(T){let R=T.isScene===!0?T.background:null;return R&&R.isTexture&&(R=(T.backgroundBlurriness>0?e:t).get(R)),R}function x(T){let R=!1,b=m(T);b===null?p(o,l):b&&b.isColor&&(p(b,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,R){let b=m(R);b&&(b.isCubeTexture||b.mapping===Go)?(f===void 0&&(f=new ke(new as(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Vs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,v,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Qi.copy(R.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Qi)),f.material.toneMapped=le.getTransfer(b.colorSpace)!==_e,(d!==b||h!==b.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,d=b,h=b.version,u=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ke(new Wi(2,2),new cn({name:"BackgroundMaterial",uniforms:Vs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=le.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,R){T.getRGB(no,dh(i)),n.buffers.color.setClear(no.r,no.g,no.b,R,a)}return{getClearColor:function(){return o},setClearColor:function(T,R=1){o.set(T),l=R,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:x,addToRenderList:g}}function am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(M,P,O,C,L){let z=!1,k=d(C,O,P);r!==k&&(r=k,c(r.object)),z=u(M,C,O,L),z&&m(M,C,O,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(M,P,O,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function f(M){return i.deleteVertexArray(M)}function d(M,P,O){let C=O.wireframe===!0,L=n[M.id];L===void 0&&(L={},n[M.id]=L);let z=L[P.id];z===void 0&&(z={},L[P.id]=z);let k=z[C];return k===void 0&&(k=h(l()),z[C]=k),k}function h(M){let P=[],O=[],C=[];for(let L=0;L<e;L++)P[L]=0,O[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:C,object:M,attributes:{},index:null}}function u(M,P,O,C){let L=r.attributes,z=P.attributes,k=0,V=O.getAttributes();for(let N in V)if(V[N].location>=0){let y=L[N],U=z[N];if(U===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),y===void 0||y.attribute!==U||U&&y.data!==U.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function m(M,P,O,C){let L={},z=P.attributes,k=0,V=O.getAttributes();for(let N in V)if(V[N].location>=0){let y=z[N];y===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(y=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(y=M.instanceColor));let U={};U.attribute=y,y&&y.data&&(U.data=y.data),L[N]=U,k++}r.attributes=L,r.attributesNum=k,r.index=C}function x(){let M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){let O=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;O[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),L[M]!==P&&(i.vertexAttribDivisor(M,P),L[M]=P)}function T(){let M=r.newAttributes,P=r.enabledAttributes;for(let O=0,C=P.length;O<C;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function R(M,P,O,C,L,z,k){k===!0?i.vertexAttribIPointer(M,P,O,L,z):i.vertexAttribPointer(M,P,O,C,L,z)}function b(M,P,O,C){x();let L=C.attributes,z=O.getAttributes(),k=P.defaultAttributeValues;for(let V in z){let N=z[V];if(N.location>=0){let D=L[V];if(D===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),D!==void 0){let y=D.normalized,U=D.itemSize,I=t.get(D);if(I===void 0)continue;let F=I.buffer,E=I.type,B=I.bytesPerElement,X=E===i.INT||E===i.UNSIGNED_INT||D.gpuType===sl;if(D.isInterleavedBufferAttribute){let Z=D.data,K=Z.stride,tt=D.offset;if(Z.isInstancedInterleavedBuffer){for(let H=0;H<N.locationSize;H++)p(N.location+H,Z.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let H=0;H<N.locationSize;H++)g(N.location+H);i.bindBuffer(i.ARRAY_BUFFER,F);for(let H=0;H<N.locationSize;H++)R(N.location+H,U/N.locationSize,E,y,K*B,(tt+U/N.locationSize*H)*B,X)}else{if(D.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z,D.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<N.locationSize;Z++)g(N.location+Z);i.bindBuffer(i.ARRAY_BUFFER,F);for(let Z=0;Z<N.locationSize;Z++)R(N.location+Z,U/N.locationSize,E,y,U*B,U/N.locationSize*Z*B,X)}}else if(k!==void 0){let y=k[V];if(y!==void 0)switch(y.length){case 2:i.vertexAttrib2fv(N.location,y);break;case 3:i.vertexAttrib3fv(N.location,y);break;case 4:i.vertexAttrib4fv(N.location,y);break;default:i.vertexAttrib1fv(N.location,y)}}}}T()}function A(){w();for(let M in n){let P=n[M];for(let O in P){let C=P[O];for(let L in C)f(C[L].object),delete C[L];delete P[O]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let O in P){let C=P[O];for(let L in C)f(C[L].object),delete C[L];delete P[O]}delete n[M.id]}function S(M){for(let P in n){let O=n[P];if(O[M.id]===void 0)continue;let C=O[M.id];for(let L in C)f(C[L].object),delete C[L];delete O[M.id]}}function w(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function cm(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let u=0;for(let m=0;m<d;m++)u+=f[m];e.update(u,n,1)}function l(c,f,d,h){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],f[m],h[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=f[x]*h[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==qn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let w=S===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==wi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ni&&!w)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:b,vertexTextures:A,maxSamples:v}}function fm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let T=r?0:n,R=T*4,b=p.clippingState||null;l.value=b,b=f(m,h,R,u);for(let A=0;A!==R;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,b=u;R!==x;++R,b+=4)a.copy(d[R]).applyMatrix4(T,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function hm(i){let t=new WeakMap;function e(a,o){return o===Za?a.mapping=Os:o===ja&&(a.mapping=ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Za||o===ja)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ao=class extends Hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,_f=[.125,.215,.35,.446,.526,.582],ss=20,Ia=new Ao,vf=new Vt,Pa=null,Da=0,La=0,Ua=!1,es=(1+Math.sqrt(5))/2,Rs=1/es,yf=[new nt(-es,Rs,0),new nt(es,Rs,0),new nt(-Rs,0,es),new nt(Rs,0,es),new nt(0,es,-Rs),new nt(0,es,Rs),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,Da,La),this._renderer.xr.enabled=Ua,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Cr,format:qn,colorSpace:Js,depthBuffer:!1},s=bf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=dm(r,t,e)}return s}_compileMaterial(t){let e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(vf),f.toneMapping=Vi,f.autoClear=!1;let u=new So({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new ke(new as,u),x=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,x=!0):(u.color.copy(vf),x=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let R=this._cubeSize;io(s,T*R,p>2?R:0,R,R),f.setRenderTarget(s),x&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Os||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;io(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yf[(s-r-1)%yf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new ke(this._lodPlanes[s],c),h=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ss-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let p=[],T=0;for(let S=0;S<ss;++S){let w=S/x,_=Math.exp(-w*w/2);p.push(_),S===0?T+=_:S<g&&(T+=2*_)}for(let S=0;S<p.length;S++)p[S]=p[S]/T;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:R}=this;h.dTheta.value=m,h.mipInt.value=R-n;let b=this._sizeLods[s],A=3*b*(s>R-Ps?s-R+Ps:0),v=4*(this._cubeSize-b);io(e,A,v,3*b,2*b),l.setRenderTarget(e),l.render(d,Ia)}};function um(i){let t=[],e=[],n=[],s=i,r=i-Ps+1+_f.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ps?l=_f[a-i+Ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*u),R=new Float32Array(g*m*u),b=new Float32Array(p*m*u);for(let v=0;v<u;v++){let S=v%3*2/3-1,w=v>2?0:-1,_=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];T.set(_,x*m*v),R.set(h,g*m*v);let M=[v,v,v,v,v,v];b.set(M,p*m*v)}let A=new Ze;A.setAttribute("position",new an(T,x)),A.setAttribute("uv",new an(R,g)),A.setAttribute("faceIndex",new an(b,p)),t.push(A),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bf(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function io(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dm(i,t,e){let n=new Float32Array(ss),s=new nt(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Mf(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Sf(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function pm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Za||l===ja,f=l===Os||l===ks;if(c||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Co(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return c&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new Co(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)t.update(h[m],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let h=[],u=d.index,m=d.attributes.position,x=0;if(u!==null){let T=u.array;x=u.version;for(let R=0,b=T.length;R<b;R+=3){let A=T[R+0],v=T[R+1],S=T[R+2];h.push(A,v,v,S,S,A)}}else if(m!==void 0){let T=m.array;x=m.version;for(let R=0,b=T.length/3-1;R<b;R+=3){let A=R+0,v=R+1,S=R+2;h.push(A,v,v,S,S,A)}}else return;let g=new(hh(h)?To:wo)(h,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function xm(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,h*a,m),e.update(u,n,m))}function f(h,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function d(h,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=u[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function _m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let _=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;u===!0&&(R=1),m===!0&&(R=2),x===!0&&(R=3);let b=o.attributes.position.count*R,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*A*4*d),S=new bo(v,b,A,d);S.type=ni,S.needsUpdate=!0;let w=R*4;for(let M=0;M<d;M++){let P=g[M],O=p[M],C=T[M],L=b*A*4*M;for(let z=0;z<P.count;z++){let k=z*w;u===!0&&(s.fromBufferAttribute(P,z),v[L+k+0]=s.x,v[L+k+1]=s.y,v[L+k+2]=s.z,v[L+k+3]=0),m===!0&&(s.fromBufferAttribute(O,z),v[L+k+4]=s.x,v[L+k+5]=s.y,v[L+k+6]=s.z,v[L+k+7]=0),x===!0&&(s.fromBufferAttribute(C,z),v[L+k+8]=s.x,v[L+k+9]=s.y,v[L+k+10]=s.z,v[L+k+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new te(b,A)},n.set(o,h),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ym(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Gs=class extends _n{constructor(t,e,n,s,r,a,o,l,c,f=Ls){if(f!==Ls&&f!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ls&&(n=Ti),n===void 0&&f===Bs&&(n=zs),super(null,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mh=new _n,wf=new Gs(1,1),gh=new bo,xh=new Ac,_h=new Eo,Tf=[],Ef=[],Af=new Float32Array(16),Cf=new Float32Array(9),Rf=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Ge(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Ge(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),Ge(e,n)}}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wf.compareFunction=fh,r=wf):r=mh,e.setTexture2D(t||r,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xh,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_h,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function Bm(i){switch(i){case 5126:return bm;case 35664:return Mm;case 35665:return Sm;case 35666:return wm;case 35674:return Tm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Im;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}function Vm(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zm(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function Jm(i,t){i.uniform3iv(this.addr,t)}function $m(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function t1(i,t){i.uniform3uiv(this.addr,t)}function e1(i,t){i.uniform4uiv(this.addr,t)}function n1(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mh,r[a])}function i1(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xh,r[a])}function s1(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_h,r[a])}function r1(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gh,r[a])}function o1(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Gm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return Jm;case 35669:case 35673:return $m;case 5125:return Km;case 36294:return Qm;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o1(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function a1(i,t,e){let n=i.name,s=n.length;for(Na.lastIndex=0;;){let r=Na.exec(n),a=Na.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){If(e,c===void 0?new Ic(o,i,t):new Pc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Dc(o),If(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);a1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c1=37297,l1=0;function f1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Df=new Qt;function h1(i){le._getMatrix(Df,le.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Wo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+f1(i.getShaderSource(t),a)}else return s}function u1(i,t){let e=h1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d1(i,t){let e;switch(t){case ku:e="Linear";break;case zu:e="Reinhard";break;case Bu:e="Cineon";break;case Vu:e="ACESFilmic";break;case Gu:e="AgX";break;case Wu:e="Neutral";break;case Hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new nt;function p1(){le.getLuminanceCoefficients(so);let i=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function g1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vr(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(_1,y1)}var v1=new Map;function y1(i,t){let e=Jt[t];if(e===void 0){let n=v1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(b1,M1)}function M1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function S1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ho?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function w1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case ks:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function E1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case il:t="ENVMAP_BLENDING_MULTIPLY";break;case Fu:t="ENVMAP_BLENDING_MIX";break;case Ou:t="ENVMAP_BLENDING_ADD";break}return t}function A1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S1(e),c=w1(e),f=T1(e),d=E1(e),h=A1(e),u=m1(e),m=g1(r),x=s.createProgram(),g,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(g=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?d1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,u1("linearToOutputTexel",e.outputColorSpace),p1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=Lc(a),a=Uf(a,e),a=Nf(a,e),o=Lc(o),o=Uf(o,e),o=Nf(o,e),a=Ff(a),o=Ff(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=T+g+a,b=T+p+o,A=Pf(s,s.VERTEX_SHADER,R),v=Pf(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(A).trim(),L=s.getShaderInfoLog(v).trim(),z=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,v);else{let V=Lf(s,A,"vertex"),N=Lf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+V+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||L==="")&&(k=!1);k&&(P.diagnostics={runnable:z,programLog:O,vertexShader:{log:C,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(A),s.deleteShader(v),w=new Ns(s,x),_=x1(s,x)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,c1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=v,this}var R1=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=R1++,this.code=t,this.usedTimes=0}};function I1(i,t,e,n,s,r,a){let o=new Mo,l=new Uc,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,P,O,C){let L=O.fog,z=C.geometry,k=_.isMeshStandardMaterial?O.environment:null,V=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),N=V&&V.mapping===Go?V.image.height:null,D=m[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,U=y!==void 0?y.length:0,I=0;z.morphAttributes.position!==void 0&&(I=1),z.morphAttributes.normal!==void 0&&(I=2),z.morphAttributes.color!==void 0&&(I=3);let F,E,B,X;if(D){let It=Dn[D];F=It.vertexShader,E=It.fragmentShader}else F=_.vertexShader,E=_.fragmentShader,l.update(_),B=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let Z=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),tt=C.isInstancedMesh===!0,H=C.isBatchedMesh===!0,j=!!_.map,et=!!_.matcap,ot=!!V,W=!!_.aoMap,at=!!_.lightMap,pt=!!_.bumpMap,vt=!!_.normalMap,mt=!!_.displacementMap,yt=!!_.emissiveMap,_t=!!_.metalnessMap,Y=!!_.roughnessMap,G=_.anisotropy>0,ct=_.clearcoat>0,gt=_.dispersion>0,bt=_.iridescence>0,xt=_.sheen>0,Nt=_.transmission>0,At=G&&!!_.anisotropyMap,Lt=ct&&!!_.clearcoatMap,re=ct&&!!_.clearcoatNormalMap,Mt=ct&&!!_.clearcoatRoughnessMap,Pt=bt&&!!_.iridescenceMap,Wt=bt&&!!_.iridescenceThicknessMap,Ht=xt&&!!_.sheenColorMap,Et=xt&&!!_.sheenRoughnessMap,$t=!!_.specularMap,Yt=!!_.specularColorMap,ue=!!_.specularIntensityMap,it=Nt&&!!_.transmissionMap,$=Nt&&!!_.thicknessMap,J=!!_.gradientMap,Q=!!_.alphaMap,lt=_.alphaTest>0,dt=!!_.alphaHash,wt=!!_.extensions,Ft=Vi;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Rt={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:F,fragmentShader:E,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:H,batchingColor:H&&C._colorsTexture!==null,instancing:tt,instancingColor:tt&&C.instanceColor!==null,instancingMorph:tt&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Js,alphaToCoverage:!!_.alphaToCoverage,map:j,matcap:et,envMap:ot,envMapMode:ot&&V.mapping,envMapCubeUVHeight:N,aoMap:W,lightMap:at,bumpMap:pt,normalMap:vt,displacementMap:h&&mt,emissiveMap:yt,normalMapObjectSpace:vt&&_.normalMapType===Zu,normalMapTangentSpace:vt&&_.normalMapType===lh,metalnessMap:_t,roughnessMap:Y,anisotropy:G,anisotropyMap:At,clearcoat:ct,clearcoatMap:Lt,clearcoatNormalMap:re,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:bt,iridescenceMap:Pt,iridescenceThicknessMap:Wt,sheen:xt,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:$t,specularColorMap:Yt,specularIntensityMap:ue,transmission:Nt,transmissionMap:it,thicknessMap:$,gradientMap:J,opaque:_.transparent===!1&&_.blending===Ds&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:lt,alphaHash:dt,combine:_.combine,mapUv:j&&x(_.map.channel),aoMapUv:W&&x(_.aoMap.channel),lightMapUv:at&&x(_.lightMap.channel),bumpMapUv:pt&&x(_.bumpMap.channel),normalMapUv:vt&&x(_.normalMap.channel),displacementMapUv:mt&&x(_.displacementMap.channel),emissiveMapUv:yt&&x(_.emissiveMap.channel),metalnessMapUv:_t&&x(_.metalnessMap.channel),roughnessMapUv:Y&&x(_.roughnessMap.channel),anisotropyMapUv:At&&x(_.anisotropyMap.channel),clearcoatMapUv:Lt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(_.sheenRoughnessMap.channel),specularMapUv:$t&&x(_.specularMap.channel),specularColorMapUv:Yt&&x(_.specularColorMap.channel),specularIntensityMapUv:ue&&x(_.specularIntensityMap.channel),transmissionMapUv:it&&x(_.transmissionMap.channel),thicknessMapUv:$&&x(_.thicknessMap.channel),alphaMapUv:Q&&x(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(vt||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(j||Q),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:K,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:I,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:j&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xn,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:wt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&_.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(T(M,_),R(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function T(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function R(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let M=m[_.type],P;if(M){let O=Dn[M];P=yd.clone(O.uniforms)}else P=_.uniforms;return P}function A(_,M){let P;for(let O=0,C=f.length;O<C;O++){let L=f[O];if(L.cacheKey===M){P=L,++P.usedTimes;break}}return P===void 0&&(P=new C1(i,M,_,r),f.push(P)),P}function v(_){if(--_.usedTimes===0){let M=f.indexOf(_);f[M]=f[f.length-1],f.pop(),_.destroy()}}function S(_){l.remove(_)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:v,releaseShaderCache:S,programs:f,dispose:w}}function P1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,u,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,h,u,m,x,g){let p=a(d,h,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,h,u,m,x,g){let p=a(d,h,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,h){e.length>1&&e.sort(d||D1),n.length>1&&n.sort(h||kf),s.length>1&&s.sort(h||kf)}function f(){for(let d=t,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function L1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function U1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new Vt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function N1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F1=0;function O1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k1(i){let t=new U1,e=N1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let s=new nt,r=new ye,a=new ye;function o(c){let f=0,d=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,T=0,R=0,b=0,A=0,v=0,S=0;c.sort(O1);for(let _=0,M=c.length;_<M;_++){let P=c[_],O=P.color,C=P.intensity,L=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=O.r*C,d+=O.g*C,h+=O.b*C;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],C);S++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=z,n.directionalShadowMatrix[u]=P.shadow.matrix,T++}n.directional[u]=k,u++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(O).multiplyScalar(C),k.distance=L,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;let V=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,V.updateMatrices(P),P.castShadow&&v++),n.spotLightMatrix[x]=V.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=z,b++}x++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(O).multiplyScalar(C),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=k,g++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=P.shadow.matrix,R++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(C),k.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.directionalLength!==u||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==T||w.numPointShadows!==R||w.numSpotShadows!==b||w.numSpotMaps!==A||w.numLightProbes!==S)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=b+A-v,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=S,w.directionalLength=u,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=T,w.numPointShadows=R,w.numSpotShadows=b,w.numSpotMaps=A,w.numLightProbes=S,n.version=F1++)}function l(c,f){let d=0,h=0,u=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let R=c[p];if(R.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(R.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(R.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(R.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(g),h++}else if(R.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Bf(i){let t=new k1(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function z1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bf(i),t.set(s,[o])):r>=a.length?(o=new Bf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fc=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oc=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
}`;function H1(i,t,e){let n=new Sr,s=new te,r=new te,a=new ve,o=new Fc({depthPacking:Yu}),l=new Oc,c={},f=e.maxTextureSize,d={[Hi]:on,[on]:Hi,[Xn]:Xn},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:B1,fragmentShader:V1}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let p=this.type;this.render=function(v,S,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Bi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=p!==vi&&this.type===vi,L=p===vi&&this.type!==vi;for(let z=0,k=v.length;z<k;z++){let V=v[z],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let D=N.getFrameExtents();if(s.multiply(D),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/D.x),s.x=r.x*D.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/D.y),s.y=r.y*D.y,N.mapSize.y=r.y)),N.map===null||C===!0||L===!0){let U=this.type!==vi?{minFilter:Tn,magFilter:Tn}:{};N.map!==null&&N.map.dispose(),N.map=new Yn(s.x,s.y,U),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let y=N.getViewportCount();for(let U=0;U<y;U++){let I=N.getViewport(U);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),O.viewport(a),N.updateMatrices(V,U),n=N.getFrustum(),b(S,w,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===vi&&T(N,w),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,M,P)};function T(v,S){let w=t.update(x);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Yn(s.x,s.y)),h.uniforms.shadow_pass.value=v.map.texture,h.uniforms.resolution.value=v.mapSize,h.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(S,null,w,h,x,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(S,null,w,u,x,null)}function R(v,S,w,_){let M=null,P=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)M=P;else if(M=w.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=M.uuid,C=S.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let z=L[C];z===void 0&&(z=M.clone(),L[C]=z,S.addEventListener("dispose",A)),M=z}if(M.visible=S.visible,M.wireframe=S.wireframe,_===vi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=w}return M}function b(v,S,w,_,M){if(v.visible===!1)return;if(v.layers.test(S.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===vi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let C=t.update(v),L=v.material;if(Array.isArray(L)){let z=C.groups;for(let k=0,V=z.length;k<V;k++){let N=z[k],D=L[N.materialIndex];if(D&&D.visible){let y=R(v,D,_,M);v.onBeforeShadow(i,v,S,w,C,y,N),i.renderBufferDirect(w,null,C,y,v,N),v.onAfterShadow(i,v,S,w,C,y,N)}}}else if(L.visible){let z=R(v,L,_,M);v.onBeforeShadow(i,v,S,w,C,z,null),i.renderBufferDirect(w,null,C,z,v,null),v.onAfterShadow(i,v,S,w,C,z,null)}}let O=v.children;for(let C=0,L=O.length;C<L;C++)b(O[C],S,w,_,M)}function A(v){v.target.removeEventListener("dispose",A);for(let w in c){let _=c[w],M=v.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var G1={[Va]:Ha,[Ga]:qa,[Wa]:Ya,[Fs]:Xa,[Ha]:Va,[qa]:Ga,[Ya]:Wa,[Xa]:Fs};function W1(i,t){function e(){let it=!1,$=new ve,J=null,Q=new ve(0,0,0,0);return{setMask:function(lt){J!==lt&&!it&&(i.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){it=lt},setClear:function(lt,dt,wt,Ft,Rt){Rt===!0&&(lt*=Ft,dt*=Ft,wt*=Ft),$.set(lt,dt,wt,Ft),Q.equals($)===!1&&(i.clearColor(lt,dt,wt,Ft),Q.copy($))},reset:function(){it=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let it=!1,$=!1,J=null,Q=null,lt=null;return{setReversed:function(dt){if($!==dt){let wt=t.get("EXT_clip_control");$?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let Ft=lt;lt=null,this.setClear(Ft)}$=dt},getReversed:function(){return $},setTest:function(dt){dt?Z(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(dt){J!==dt&&!it&&(i.depthMask(dt),J=dt)},setFunc:function(dt){if($&&(dt=G1[dt]),Q!==dt){switch(dt){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){it=dt},setClear:function(dt){lt!==dt&&($&&(dt=1-dt),i.clearDepth(dt),lt=dt)},reset:function(){it=!1,J=null,Q=null,lt=null,$=!1}}}function s(){let it=!1,$=null,J=null,Q=null,lt=null,dt=null,wt=null,Ft=null,Rt=null;return{setTest:function(It){it||(It?Z(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(It){$!==It&&!it&&(i.stencilMask(It),$=It)},setFunc:function(It,Bt,Ut){(J!==It||Q!==Bt||lt!==Ut)&&(i.stencilFunc(It,Bt,Ut),J=It,Q=Bt,lt=Ut)},setOp:function(It,Bt,Ut){(dt!==It||wt!==Bt||Ft!==Ut)&&(i.stencilOp(It,Bt,Ut),dt=It,wt=Bt,Ft=Ut)},setLocked:function(It){it=It},setClear:function(It){Rt!==It&&(i.clearStencil(It),Rt=It)},reset:function(){it=!1,$=null,J=null,Q=null,lt=null,dt=null,wt=null,Ft=null,Rt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,T=null,R=null,b=null,A=null,v=null,S=new Vt(0,0,0),w=0,_=!1,M=null,P=null,O=null,C=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=V>=2);let D=null,y={},U=i.getParameter(i.SCISSOR_BOX),I=i.getParameter(i.VIEWPORT),F=new ve().fromArray(U),E=new ve().fromArray(I);function B(it,$,J,Q){let lt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(it,dt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<J;wt++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D($+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return dt}let X={};X[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Fs),pt(!1),vt(Vl),Z(i.CULL_FACE),W(Bi);function Z(it){f[it]!==!0&&(i.enable(it),f[it]=!0)}function K(it){f[it]!==!1&&(i.disable(it),f[it]=!1)}function tt(it,$){return d[it]!==$?(i.bindFramebuffer(it,$),d[it]=$,it===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),it===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function H(it,$){let J=u,Q=!1;if(it){J=h.get($),J===void 0&&(J=[],h.set($,J));let lt=it.textures;if(J.length!==lt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,wt=lt.length;dt<wt;dt++)J[dt]=i.COLOR_ATTACHMENT0+dt;J.length=lt.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function j(it){return m!==it?(i.useProgram(it),m=it,!0):!1}let et={[ns]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};et[bu]=i.MIN,et[Mu]=i.MAX;let ot={[Su]:i.ZERO,[wu]:i.ONE,[Tu]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Au]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Nu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(it,$,J,Q,lt,dt,wt,Ft,Rt,It){if(it===Bi){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),it!==_u){if(it!==g||It!==_){if((p!==ns||b!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,b=ns),It)switch(it){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}T=null,R=null,A=null,v=null,S.set(0,0,0),w=0,g=it,_=It}return}lt=lt||$,dt=dt||J,wt=wt||Q,($!==p||lt!==b)&&(i.blendEquationSeparate(et[$],et[lt]),p=$,b=lt),(J!==T||Q!==R||dt!==A||wt!==v)&&(i.blendFuncSeparate(ot[J],ot[Q],ot[dt],ot[wt]),T=J,R=Q,A=dt,v=wt),(Ft.equals(S)===!1||Rt!==w)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Rt),S.copy(Ft),w=Rt),g=it,_=!1}function at(it,$){it.side===Xn?K(i.CULL_FACE):Z(i.CULL_FACE);let J=it.side===on;$&&(J=!J),pt(J),it.blending===Ds&&it.transparent===!1?W(Bi):W(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),a.setFunc(it.depthFunc),a.setTest(it.depthTest),a.setMask(it.depthWrite),r.setMask(it.colorWrite);let Q=it.stencilWrite;o.setTest(Q),Q&&(o.setMask(it.stencilWriteMask),o.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),o.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),yt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(it){M!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),M=it)}function vt(it){it!==mu?(Z(i.CULL_FACE),it!==P&&(it===Vl?i.cullFace(i.BACK):it===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),P=it}function mt(it){it!==O&&(k&&i.lineWidth(it),O=it)}function yt(it,$,J){it?(Z(i.POLYGON_OFFSET_FILL),(C!==$||L!==J)&&(i.polygonOffset($,J),C=$,L=J)):K(i.POLYGON_OFFSET_FILL)}function _t(it){it?Z(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Y(it){it===void 0&&(it=i.TEXTURE0+z-1),D!==it&&(i.activeTexture(it),D=it)}function G(it,$,J){J===void 0&&(D===null?J=i.TEXTURE0+z-1:J=D);let Q=y[J];Q===void 0&&(Q={type:void 0,texture:void 0},y[J]=Q),(Q.type!==it||Q.texture!==$)&&(D!==J&&(i.activeTexture(J),D=J),i.bindTexture(it,$||X[it]),Q.type=it,Q.texture=$)}function ct(){let it=y[D];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function xt(){try{i.texSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Ht(it){F.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),F.copy(it))}function Et(it){E.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),E.copy(it))}function $t(it,$){let J=c.get($);J===void 0&&(J=new WeakMap,c.set($,J));let Q=J.get(it);Q===void 0&&(Q=i.getUniformBlockIndex($,it.name),J.set(it,Q))}function Yt(it,$){let Q=c.get($).get(it);l.get($)!==Q&&(i.uniformBlockBinding($,Q,it.__bindingPointIndex),l.set($,Q))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},D=null,y={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,T=null,R=null,b=null,A=null,v=null,S=new Vt(0,0,0),w=0,_=!1,M=null,P=null,O=null,C=null,L=null,F.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:K,bindFramebuffer:tt,drawBuffers:H,useProgram:j,setBlending:W,setMaterial:at,setFlipSided:pt,setCullFace:vt,setLineWidth:mt,setPolygonOffset:yt,setScissorTest:_t,activeTexture:Y,bindTexture:G,unbindTexture:ct,compressedTexImage2D:gt,compressedTexImage3D:bt,texImage2D:Pt,texImage3D:Wt,updateUBOMapping:$t,uniformBlockBinding:Yt,texStorage2D:re,texStorage3D:Mt,texSubImage2D:xt,texSubImage3D:Nt,compressedTexSubImage2D:At,compressedTexSubImage3D:Lt,scissor:Ht,viewport:Et,reset:ue}}function Vf(i,t,e,n){let s=X1(n);switch(e){case ih:return i*t;case rh:return i*t;case oh:return i*t*2;case al:return i*t/s.components*s.byteLength;case cl:return i*t/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tc:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ch:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(i){switch(i){case wi:case th:return{byteLength:1,components:1};case br:case eh:case Cr:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case Ti:case sl:case ni:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(Y,G){return u?new OffscreenCanvas(Y,G):vo("canvas")}function x(Y,G,ct){let gt=1,bt=_t(Y);if((bt.width>ct||bt.height>ct)&&(gt=ct/Math.max(bt.width,bt.height)),gt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let xt=Math.floor(gt*bt.width),Nt=Math.floor(gt*bt.height);d===void 0&&(d=m(xt,Nt));let At=G?m(xt,Nt):d;return At.width=xt,At.height=Nt,At.getContext("2d").drawImage(Y,0,0,xt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+xt+"x"+Nt+")."),At}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),Y;return Y}function g(Y){return Y.generateMipmaps}function p(Y){i.generateMipmap(Y)}function T(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(Y,G,ct,gt,bt=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let xt=G;if(G===i.RED&&(ct===i.FLOAT&&(xt=i.R32F),ct===i.HALF_FLOAT&&(xt=i.R16F),ct===i.UNSIGNED_BYTE&&(xt=i.R8)),G===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(xt=i.R8UI),ct===i.UNSIGNED_SHORT&&(xt=i.R16UI),ct===i.UNSIGNED_INT&&(xt=i.R32UI),ct===i.BYTE&&(xt=i.R8I),ct===i.SHORT&&(xt=i.R16I),ct===i.INT&&(xt=i.R32I)),G===i.RG&&(ct===i.FLOAT&&(xt=i.RG32F),ct===i.HALF_FLOAT&&(xt=i.RG16F),ct===i.UNSIGNED_BYTE&&(xt=i.RG8)),G===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(xt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(xt=i.RG16UI),ct===i.UNSIGNED_INT&&(xt=i.RG32UI),ct===i.BYTE&&(xt=i.RG8I),ct===i.SHORT&&(xt=i.RG16I),ct===i.INT&&(xt=i.RG32I)),G===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(xt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(xt=i.RGB16UI),ct===i.UNSIGNED_INT&&(xt=i.RGB32UI),ct===i.BYTE&&(xt=i.RGB8I),ct===i.SHORT&&(xt=i.RGB16I),ct===i.INT&&(xt=i.RGB32I)),G===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(xt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(xt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(xt=i.RGBA32UI),ct===i.BYTE&&(xt=i.RGBA8I),ct===i.SHORT&&(xt=i.RGBA16I),ct===i.INT&&(xt=i.RGBA32I)),G===i.RGB&&ct===i.UNSIGNED_INT_5_9_9_9_REV&&(xt=i.RGB9_E5),G===i.RGBA){let Nt=bt?Wo:le.getTransfer(gt);ct===i.FLOAT&&(xt=i.RGBA32F),ct===i.HALF_FLOAT&&(xt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(xt=Nt===_e?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT_4_4_4_4&&(xt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(xt=i.RGB5_A1)}return(xt===i.R16F||xt===i.R32F||xt===i.RG16F||xt===i.RG32F||xt===i.RGBA16F||xt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function b(Y,G){let ct;return Y?G===null||G===Ti||G===zs?ct=i.DEPTH24_STENCIL8:G===ni?ct=i.DEPTH32F_STENCIL8:G===br&&(ct=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Ti||G===zs?ct=i.DEPTH_COMPONENT24:G===ni?ct=i.DEPTH_COMPONENT32F:G===br&&(ct=i.DEPTH_COMPONENT16),ct}function A(Y,G){return g(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Tn&&Y.minFilter!==Ln?Math.log2(Math.max(G.width,G.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?G.mipmaps.length:1}function v(Y){let G=Y.target;G.removeEventListener("dispose",v),w(G),G.isVideoTexture&&f.delete(G)}function S(Y){let G=Y.target;G.removeEventListener("dispose",S),M(G)}function w(Y){let G=n.get(Y);if(G.__webglInit===void 0)return;let ct=Y.source,gt=h.get(ct);if(gt){let bt=gt[G.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&_(Y),Object.keys(gt).length===0&&h.delete(ct)}n.remove(Y)}function _(Y){let G=n.get(Y);i.deleteTexture(G.__webglTexture);let ct=Y.source,gt=h.get(ct);delete gt[G.__cacheKey],a.memory.textures--}function M(Y){let G=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(G.__webglFramebuffer[gt]))for(let bt=0;bt<G.__webglFramebuffer[gt].length;bt++)i.deleteFramebuffer(G.__webglFramebuffer[gt][bt]);else i.deleteFramebuffer(G.__webglFramebuffer[gt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[gt])}else{if(Array.isArray(G.__webglFramebuffer))for(let gt=0;gt<G.__webglFramebuffer.length;gt++)i.deleteFramebuffer(G.__webglFramebuffer[gt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let gt=0;gt<G.__webglColorRenderbuffer.length;gt++)G.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[gt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let ct=Y.textures;for(let gt=0,bt=ct.length;gt<bt;gt++){let xt=n.get(ct[gt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(ct[gt])}n.remove(Y)}let P=0;function O(){P=0}function C(){let Y=P;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),P+=1,Y}function L(Y){let G=[];return G.push(Y.wrapS),G.push(Y.wrapT),G.push(Y.wrapR||0),G.push(Y.magFilter),G.push(Y.minFilter),G.push(Y.anisotropy),G.push(Y.internalFormat),G.push(Y.format),G.push(Y.type),G.push(Y.generateMipmaps),G.push(Y.premultiplyAlpha),G.push(Y.flipY),G.push(Y.unpackAlignment),G.push(Y.colorSpace),G.join()}function z(Y,G){let ct=n.get(Y);if(Y.isVideoTexture&&mt(Y),Y.isRenderTargetTexture===!1&&Y.version>0&&ct.__version!==Y.version){let gt=Y.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(ct,Y,G);return}}e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+G)}function k(Y,G){let ct=n.get(Y);if(Y.version>0&&ct.__version!==Y.version){E(ct,Y,G);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+G)}function V(Y,G){let ct=n.get(Y);if(Y.version>0&&ct.__version!==Y.version){E(ct,Y,G);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+G)}function N(Y,G){let ct=n.get(Y);if(Y.version>0&&ct.__version!==Y.version){B(ct,Y,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+G)}let D={[os]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},y={[Tn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},U={[ju]:i.NEVER,[ed]:i.ALWAYS,[Ju]:i.LESS,[fh]:i.LEQUAL,[$u]:i.EQUAL,[td]:i.GEQUAL,[Ku]:i.GREATER,[Qu]:i.NOTEQUAL};function I(Y,G){if(G.type===ni&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===Ln||G.magFilter===oa||G.magFilter===kr||G.magFilter===bi||G.minFilter===Ln||G.minFilter===oa||G.minFilter===kr||G.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,D[G.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,D[G.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,D[G.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,y[G.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,y[G.minFilter]),G.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,U[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Tn||G.minFilter!==kr&&G.minFilter!==bi||G.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function F(Y,G){let ct=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,G.addEventListener("dispose",v));let gt=G.source,bt=h.get(gt);bt===void 0&&(bt={},h.set(gt,bt));let xt=L(G);if(xt!==Y.__cacheKey){bt[xt]===void 0&&(bt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ct=!0),bt[xt].usedTimes++;let Nt=bt[Y.__cacheKey];Nt!==void 0&&(bt[Y.__cacheKey].usedTimes--,Nt.usedTimes===0&&_(G)),Y.__cacheKey=xt,Y.__webglTexture=bt[xt].texture}return ct}function E(Y,G,ct){let gt=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(gt=i.TEXTURE_3D);let bt=F(Y,G),xt=G.source;e.bindTexture(gt,Y.__webglTexture,i.TEXTURE0+ct);let Nt=n.get(xt);if(xt.version!==Nt.__version||bt===!0){e.activeTexture(i.TEXTURE0+ct);let At=le.getPrimaries(le.workingColorSpace),Lt=G.colorSpace===zi?null:le.getPrimaries(G.colorSpace),re=G.colorSpace===zi||At===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Mt=x(G.image,!1,s.maxTextureSize);Mt=yt(G,Mt);let Pt=r.convert(G.format,G.colorSpace),Wt=r.convert(G.type),Ht=R(G.internalFormat,Pt,Wt,G.colorSpace,G.isVideoTexture);I(gt,G);let Et,$t=G.mipmaps,Yt=G.isVideoTexture!==!0,ue=Nt.__version===void 0||bt===!0,it=xt.dataReady,$=A(G,Mt);if(G.isDepthTexture)Ht=b(G.format===Bs,G.type),ue&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Ht,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,Mt.width,Mt.height,0,Pt,Wt,null));else if(G.isDataTexture)if($t.length>0){Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,$,Ht,$t[0].width,$t[0].height);for(let J=0,Q=$t.length;J<Q;J++)Et=$t[J],Yt?it&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Pt,Wt,Et.data):e.texImage2D(i.TEXTURE_2D,J,Ht,Et.width,Et.height,0,Pt,Wt,Et.data);G.generateMipmaps=!1}else Yt?(ue&&e.texStorage2D(i.TEXTURE_2D,$,Ht,Mt.width,Mt.height),it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Pt,Wt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,Mt.width,Mt.height,0,Pt,Wt,Mt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Yt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Ht,$t[0].width,$t[0].height,Mt.depth);for(let J=0,Q=$t.length;J<Q;J++)if(Et=$t[J],G.format!==qn)if(Pt!==null)if(Yt){if(it)if(G.layerUpdates.size>0){let lt=Vf(Et.width,Et.height,G.format,G.type);for(let dt of G.layerUpdates){let wt=Et.data.subarray(dt*lt/Et.data.BYTES_PER_ELEMENT,(dt+1)*lt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,dt,Et.width,Et.height,1,Pt,wt)}G.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,Mt.depth,Pt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ht,Et.width,Et.height,Mt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,Mt.depth,Pt,Wt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ht,Et.width,Et.height,Mt.depth,0,Pt,Wt,Et.data)}else{Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,$,Ht,$t[0].width,$t[0].height);for(let J=0,Q=$t.length;J<Q;J++)Et=$t[J],G.format!==qn?Pt!==null?Yt?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Pt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?it&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Pt,Wt,Et.data):e.texImage2D(i.TEXTURE_2D,J,Ht,Et.width,Et.height,0,Pt,Wt,Et.data)}else if(G.isDataArrayTexture)if(Yt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$,Ht,Mt.width,Mt.height,Mt.depth),it)if(G.layerUpdates.size>0){let J=Vf(Mt.width,Mt.height,G.format,G.type);for(let Q of G.layerUpdates){let lt=Mt.data.subarray(Q*J/Mt.data.BYTES_PER_ELEMENT,(Q+1)*J/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,Mt.width,Mt.height,1,Pt,Wt,lt)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Wt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,Mt.width,Mt.height,Mt.depth,0,Pt,Wt,Mt.data);else if(G.isData3DTexture)Yt?(ue&&e.texStorage3D(i.TEXTURE_3D,$,Ht,Mt.width,Mt.height,Mt.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,Wt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,Mt.width,Mt.height,Mt.depth,0,Pt,Wt,Mt.data);else if(G.isFramebufferTexture){if(ue)if(Yt)e.texStorage2D(i.TEXTURE_2D,$,Ht,Mt.width,Mt.height);else{let J=Mt.width,Q=Mt.height;for(let lt=0;lt<$;lt++)e.texImage2D(i.TEXTURE_2D,lt,Ht,J,Q,0,Pt,Wt,null),J>>=1,Q>>=1}}else if($t.length>0){if(Yt&&ue){let J=_t($t[0]);e.texStorage2D(i.TEXTURE_2D,$,Ht,J.width,J.height)}for(let J=0,Q=$t.length;J<Q;J++)Et=$t[J],Yt?it&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt,Wt,Et):e.texImage2D(i.TEXTURE_2D,J,Ht,Pt,Wt,Et);G.generateMipmaps=!1}else if(Yt){if(ue){let J=_t(Mt);e.texStorage2D(i.TEXTURE_2D,$,Ht,J.width,J.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Pt,Wt,Mt);g(G)&&p(gt),Nt.__version=xt.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function B(Y,G,ct){if(G.image.length!==6)return;let gt=F(Y,G),bt=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+ct);let xt=n.get(bt);if(bt.version!==xt.__version||gt===!0){e.activeTexture(i.TEXTURE0+ct);let Nt=le.getPrimaries(le.workingColorSpace),At=G.colorSpace===zi?null:le.getPrimaries(G.colorSpace),Lt=G.colorSpace===zi||Nt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let re=G.isCompressedTexture||G.image[0].isCompressedTexture,Mt=G.image[0]&&G.image[0].isDataTexture,Pt=[];for(let Q=0;Q<6;Q++)!re&&!Mt?Pt[Q]=x(G.image[Q],!0,s.maxCubemapSize):Pt[Q]=Mt?G.image[Q].image:G.image[Q],Pt[Q]=yt(G,Pt[Q]);let Wt=Pt[0],Ht=r.convert(G.format,G.colorSpace),Et=r.convert(G.type),$t=R(G.internalFormat,Ht,Et,G.colorSpace),Yt=G.isVideoTexture!==!0,ue=xt.__version===void 0||gt===!0,it=bt.dataReady,$=A(G,Wt);I(i.TEXTURE_CUBE_MAP,G);let J;if(re){Yt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$,$t,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){J=Pt[Q].mipmaps;for(let lt=0;lt<J.length;lt++){let dt=J[lt];G.format!==qn?Ht!==null?Yt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,dt.width,dt.height,Ht,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,$t,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,dt.width,dt.height,Ht,Et,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,$t,dt.width,dt.height,0,Ht,Et,dt.data)}}}else{if(J=G.mipmaps,Yt&&ue){J.length>0&&$++;let Q=_t(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Mt){Yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt[Q].width,Pt[Q].height,Ht,Et,Pt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Pt[Q].width,Pt[Q].height,0,Ht,Et,Pt[Q].data);for(let lt=0;lt<J.length;lt++){let wt=J[lt].image[Q].image;Yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,wt.width,wt.height,Ht,Et,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,$t,wt.width,wt.height,0,Ht,Et,wt.data)}}else{Yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ht,Et,Pt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Ht,Et,Pt[Q]);for(let lt=0;lt<J.length;lt++){let dt=J[lt];Yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,Ht,Et,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,$t,Ht,Et,dt.image[Q])}}}g(G)&&p(i.TEXTURE_CUBE_MAP),xt.__version=bt.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function X(Y,G,ct,gt,bt,xt){let Nt=r.convert(ct.format,ct.colorSpace),At=r.convert(ct.type),Lt=R(ct.internalFormat,Nt,At,ct.colorSpace),re=n.get(G),Mt=n.get(ct);if(Mt.__renderTarget=G,!re.__hasExternalTextures){let Pt=Math.max(1,G.width>>xt),Wt=Math.max(1,G.height>>xt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,xt,Lt,Pt,Wt,G.depth,0,Nt,At,null):e.texImage2D(bt,xt,Lt,Pt,Wt,0,Nt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,bt,Mt.__webglTexture,0,pt(G)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,bt,Mt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(Y,G,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),G.depthBuffer){let gt=G.depthTexture,bt=gt&&gt.isDepthTexture?gt.type:null,xt=b(G.stencilBuffer,bt),Nt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=pt(G);vt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,xt,G.width,G.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,xt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,xt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,Y)}else{let gt=G.textures;for(let bt=0;bt<gt.length;bt++){let xt=gt[bt],Nt=r.convert(xt.format,xt.colorSpace),At=r.convert(xt.type),Lt=R(xt.internalFormat,Nt,At,xt.colorSpace),re=pt(G);ct&&vt(G)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Lt,G.width,G.height):vt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Lt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(Y,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=n.get(G.depthTexture);gt.__renderTarget=G,(!gt.__webglTexture||G.depthTexture.image.width!==G.width||G.depthTexture.image.height!==G.height)&&(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),z(G.depthTexture,0);let bt=gt.__webglTexture,xt=pt(G);if(G.depthTexture.format===Ls)vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(G.depthTexture.format===Bs)vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,xt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function tt(Y){let G=n.get(Y),ct=Y.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Y.depthTexture){let gt=Y.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),gt){let bt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,gt.removeEventListener("dispose",bt)};gt.addEventListener("dispose",bt),G.__depthDisposeCallback=bt}G.__boundDepthTexture=gt}if(Y.depthTexture&&!G.__autoAllocateDepthBuffer){if(ct)throw new Error("target.depthTexture not supported in Cube render targets");K(G.__webglFramebuffer,Y)}else if(ct){G.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[gt]),G.__webglDepthbuffer[gt]===void 0)G.__webglDepthbuffer[gt]=i.createRenderbuffer(),Z(G.__webglDepthbuffer[gt],Y,!1);else{let bt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=G.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,xt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),Z(G.__webglDepthbuffer,Y,!1);else{let gt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(Y,G,ct){let gt=n.get(Y);G!==void 0&&X(gt.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&tt(Y)}function j(Y){let G=Y.texture,ct=n.get(Y),gt=n.get(G);Y.addEventListener("dispose",S);let bt=Y.textures,xt=Y.isWebGLCubeRenderTarget===!0,Nt=bt.length>1;if(Nt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=G.version,a.memory.textures++),xt){ct.__webglFramebuffer=[];for(let At=0;At<6;At++)if(G.mipmaps&&G.mipmaps.length>0){ct.__webglFramebuffer[At]=[];for(let Lt=0;Lt<G.mipmaps.length;Lt++)ct.__webglFramebuffer[At][Lt]=i.createFramebuffer()}else ct.__webglFramebuffer[At]=i.createFramebuffer()}else{if(G.mipmaps&&G.mipmaps.length>0){ct.__webglFramebuffer=[];for(let At=0;At<G.mipmaps.length;At++)ct.__webglFramebuffer[At]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let At=0,Lt=bt.length;At<Lt;At++){let re=n.get(bt[At]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&vt(Y)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let At=0;At<bt.length;At++){let Lt=bt[At];ct.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[At]);let re=r.convert(Lt.format,Lt.colorSpace),Mt=r.convert(Lt.type),Pt=R(Lt.internalFormat,re,Mt,Lt.colorSpace,Y.isXRRenderTarget===!0),Wt=pt(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Pt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,ct.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(ct.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),I(i.TEXTURE_CUBE_MAP,G);for(let At=0;At<6;At++)if(G.mipmaps&&G.mipmaps.length>0)for(let Lt=0;Lt<G.mipmaps.length;Lt++)X(ct.__webglFramebuffer[At][Lt],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Lt);else X(ct.__webglFramebuffer[At],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(G)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let At=0,Lt=bt.length;At<Lt;At++){let re=bt[At],Mt=n.get(re);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),I(i.TEXTURE_2D,re),X(ct.__webglFramebuffer,Y,re,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),g(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(At=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),I(At,G),G.mipmaps&&G.mipmaps.length>0)for(let Lt=0;Lt<G.mipmaps.length;Lt++)X(ct.__webglFramebuffer[Lt],Y,G,i.COLOR_ATTACHMENT0,At,Lt);else X(ct.__webglFramebuffer,Y,G,i.COLOR_ATTACHMENT0,At,0);g(G)&&p(At),e.unbindTexture()}Y.depthBuffer&&tt(Y)}function et(Y){let G=Y.textures;for(let ct=0,gt=G.length;ct<gt;ct++){let bt=G[ct];if(g(bt)){let xt=T(Y),Nt=n.get(bt).__webglTexture;e.bindTexture(xt,Nt),p(xt),e.unbindTexture()}}}let ot=[],W=[];function at(Y){if(Y.samples>0){if(vt(Y)===!1){let G=Y.textures,ct=Y.width,gt=Y.height,bt=i.COLOR_BUFFER_BIT,xt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(Y),At=G.length>1;if(At)for(let Lt=0;Lt<G.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Lt=0;Lt<G.length;Lt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let re=n.get(G[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,ct,gt,0,0,ct,gt,bt,i.NEAREST),l===!0&&(ot.length=0,W.length=0,ot.push(i.COLOR_ATTACHMENT0+Lt),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(ot.push(xt),W.push(xt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Lt=0;Lt<G.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Lt]);let re=n.get(G[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&l){let G=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function pt(Y){return Math.min(s.maxSamples,Y.samples)}function vt(Y){let G=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function mt(Y){let G=a.render.frame;f.get(Y)!==G&&(f.set(Y,G),Y.update())}function yt(Y,G){let ct=Y.colorSpace,gt=Y.format,bt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||ct!==Js&&ct!==zi&&(le.getTransfer(ct)===_e?(gt!==qn||bt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ct)),G}function _t(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=H,this.setupRenderTarget=j,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=X,this.useMultisampledRTT=vt}function Y1(i,t){function e(n,s=zi){let r,a=le.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===qn)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===oh)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===po||n===mo)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===fc||n===hc||n===uc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===yc||n===bc||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z1={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:j1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null,x=new zc,g=e.getContextAttributes(),p=null,T=null,R=[],b=[],A=new te,v=null,S=new rn;S.viewport=new ve;let w=new rn;w.viewport=new ve;let _=[S,w],M=new kc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let B=R[E];return B===void 0&&(B=new yr,R[E]=B),B.getTargetRaySpace()},this.getControllerGrip=function(E){let B=R[E];return B===void 0&&(B=new yr,R[E]=B),B.getGripSpace()},this.getHand=function(E){let B=R[E];return B===void 0&&(B=new yr,R[E]=B),B.getHandSpace()};function C(E){let B=b.indexOf(E.inputSource);if(B===-1)return;let X=R[B];X!==void 0&&(X.update(E.inputSource,E.frame,c||a),X.dispatchEvent({type:E.type,data:E.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let E=0;E<R.length;E++){let B=b[E];B!==null&&(b[E]=null,R[E].disconnect(B))}P=null,O=null,x.reset(),t.setRenderTarget(p),u=null,h=null,d=null,s=null,T=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Yn(u.framebufferWidth,u.framebufferHeight,{format:qn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let B=null,X=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=g.stencil?Bs:Ls,X=g.stencil?zs:Ti);let K={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(K),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Yn(h.textureWidth,h.textureHeight,{format:qn,type:wi,depthTexture:new Gs(h.textureWidth,h.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(E){for(let B=0;B<E.removed.length;B++){let X=E.removed[B],Z=b.indexOf(X);Z>=0&&(b[Z]=null,R[Z].disconnect(X))}for(let B=0;B<E.added.length;B++){let X=E.added[B],Z=b.indexOf(X);if(Z===-1){for(let tt=0;tt<R.length;tt++)if(tt>=b.length){b.push(X),Z=tt;break}else if(b[tt]===null){b[tt]=X,Z=tt;break}if(Z===-1)break}let K=R[Z];K&&K.connect(X)}}let k=new nt,V=new nt;function N(E,B,X){k.setFromMatrixPosition(B.matrixWorld),V.setFromMatrixPosition(X.matrixWorld);let Z=k.distanceTo(V),K=B.projectionMatrix.elements,tt=X.projectionMatrix.elements,H=K[14]/(K[10]-1),j=K[14]/(K[10]+1),et=(K[9]+1)/K[5],ot=(K[9]-1)/K[5],W=(K[8]-1)/K[0],at=(tt[8]+1)/tt[0],pt=H*W,vt=H*at,mt=Z/(-W+at),yt=mt*-W;if(B.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(yt),E.translateZ(mt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),K[10]===-1)E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let _t=H+mt,Y=j+mt,G=pt-yt,ct=vt+(Z-yt),gt=et*j/Y*_t,bt=ot*j/Y*_t;E.projectionMatrix.makePerspective(G,ct,gt,bt,_t,Y),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function D(E,B){B===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(B.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let B=E.near,X=E.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(X=x.depthFar)),M.near=w.near=S.near=B,M.far=w.far=S.far=X,(P!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,O=M.far),S.layers.mask=E.layers.mask|2,w.layers.mask=E.layers.mask|4,M.layers.mask=S.layers.mask|w.layers.mask;let Z=E.parent,K=M.cameras;D(M,Z);for(let tt=0;tt<K.length;tt++)D(K[tt],Z);K.length===2?N(M,S,w):M.projectionMatrix.copy(S.projectionMatrix),y(E,M,Z)};function y(E,B,X){X===null?E.matrix.copy(B.matrixWorld):(E.matrix.copy(X.matrixWorld),E.matrix.invert(),E.matrix.multiply(B.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(B.projectionMatrix),E.projectionMatrixInverse.copy(B.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=wc*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(E){l=E,h!==null&&(h.fixedFoveation=E),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=E)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let U=null;function I(E,B){if(f=B.getViewerPose(c||a),m=B,f!==null){let X=f.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let Z=!1;X.length!==M.cameras.length&&(M.cameras.length=0,Z=!0);for(let tt=0;tt<X.length;tt++){let H=X[tt],j=null;if(u!==null)j=u.getViewport(H);else{let ot=d.getViewSubImage(h,H);j=ot.viewport,tt===0&&(t.setRenderTargetTextures(T,ot.colorTexture,h.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(T))}let et=_[tt];et===void 0&&(et=new rn,et.layers.enable(tt),et.viewport=new ve,_[tt]=et),et.matrix.fromArray(H.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(H.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(j.x,j.y,j.width,j.height),tt===0&&(M.matrix.copy(et.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Z===!0&&M.cameras.push(et)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let tt=d.getDepthInformation(X[0]);tt&&tt.isValid&&tt.texture&&x.init(t,tt,s.renderState)}}for(let X=0;X<R.length;X++){let Z=b[X],K=R[X];Z!==null&&K!==void 0&&K.update(Z,B,c||a)}U&&U(E,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let F=new ph;F.setAnimationLoop(I),this.setAnimationLoop=function(E){U=E},this.dispose=function(){}}},ts=new si,$1=new ye;function K1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,R,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,T,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=t.get(p),R=T.envMap,b=T.envMapRotation;R&&(g.envMap.value=R,ts.copy(b),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(ts)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=R*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,R){let b=R.program;n.uniformBlockBinding(T,b)}function c(T,R){let b=s[T.id];b===void 0&&(m(T),b=f(T),s[T.id]=b,T.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(T,A);let v=t.render.frame;r[T.id]!==v&&(h(T),r[T.id]=v)}function f(T){let R=d();T.__bindingPointIndex=R;let b=i.createBuffer(),A=T.__size,v=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,b),b}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){let R=s[T.id],b=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,S=b.length;v<S;v++){let w=Array.isArray(b[v])?b[v]:[b[v]];for(let _=0,M=w.length;_<M;_++){let P=w[_];if(u(P,v,_,A)===!0){let O=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],L=0;for(let z=0;z<C.length;z++){let k=C[z],V=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+L,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,R,b,A){let v=T.value,S=R+"_"+b;if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:A[S]=v.clone(),!0;{let w=A[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return A[S]=v,!0}else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function m(T){let R=T.uniforms,b=0,A=16;for(let S=0,w=R.length;S<w;S++){let _=Array.isArray(R[S])?R[S]:[R[S]];for(let M=0,P=_.length;M<P;M++){let O=_[M],C=Array.isArray(O.value)?O.value:[O.value];for(let L=0,z=C.length;L<z;L++){let k=C[L],V=x(k),N=b%A,D=N%V.boundary,y=N+D;b+=D,y!==0&&A-y<V.storage&&(b+=A-y),O.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=V.storage}}}let v=b%A;return v>0&&(b+=A-v),T.__size=b,T.__cache={},this}function x(T){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=48,R.storage=48):T.isMatrix4?(R.boundary=64,R.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),R}function g(T){let R=T.target;R.removeEventListener("dispose",g);let b=a.indexOf(R.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=Vi,this.toneMappingExposure=1;let b=this,A=!1,v=0,S=0,w=null,_=-1,M=null,P=new ve,O=new ve,C=null,L=new Vt(0),z=0,k=e.width,V=e.height,N=1,D=null,y=null,U=new ve(0,0,k,V),I=new ve(0,0,k,V),F=!1,E=new Sr,B=!1,X=!1,Z=new ye,K=new ye,tt=new nt,H=new ve,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ot(){return w===null?N:1}let W=n;function at(q,st){return e.getContext(q,st)}try{let q={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),W===null){let st="webgl2";if(W=at(st,q),W===null)throw at(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(q){throw console.error("THREE.WebGLRenderer: "+q.message),q}let pt,vt,mt,yt,_t,Y,G,ct,gt,bt,xt,Nt,At,Lt,re,Mt,Pt,Wt,Ht,Et,$t,Yt,ue,it;function $(){pt=new mm(W),pt.init(),Yt=new Y1(W,pt),vt=new lm(W,pt,t,Yt),mt=new W1(W,pt),vt.reverseDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),yt=new _m(W),_t=new P1,Y=new q1(W,pt,mt,_t,vt,Yt,yt),G=new hm(b),ct=new pm(b),gt=new Td(W),ue=new am(W,gt),bt=new gm(W,gt,yt,ue),xt=new ym(W,bt,gt,yt),Ht=new vm(W,vt,Y),Mt=new fm(_t),Nt=new I1(b,G,ct,pt,vt,ue,Mt),At=new K1(b,_t),Lt=new L1,re=new z1(pt),Wt=new om(b,G,ct,mt,xt,u,l),Pt=new H1(b,xt,vt),it=new Q1(W,yt,vt,mt),Et=new cm(W,pt,yt),$t=new xm(W,pt,yt),yt.programs=Nt.programs,b.capabilities=vt,b.extensions=pt,b.properties=_t,b.renderLists=Lt,b.shadowMap=Pt,b.state=mt,b.info=yt}$();let J=new Bc(b,W);this.xr=J,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let q=pt.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=pt.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(q){q!==void 0&&(N=q,this.setSize(k,V,!1))},this.getSize=function(q){return q.set(k,V)},this.setSize=function(q,st,ft=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=q,V=st,e.width=Math.floor(q*N),e.height=Math.floor(st*N),ft===!0&&(e.style.width=q+"px",e.style.height=st+"px"),this.setViewport(0,0,q,st)},this.getDrawingBufferSize=function(q){return q.set(k*N,V*N).floor()},this.setDrawingBufferSize=function(q,st,ft){k=q,V=st,N=ft,e.width=Math.floor(q*ft),e.height=Math.floor(st*ft),this.setViewport(0,0,q,st)},this.getCurrentViewport=function(q){return q.copy(P)},this.getViewport=function(q){return q.copy(U)},this.setViewport=function(q,st,ft,ht){q.isVector4?U.set(q.x,q.y,q.z,q.w):U.set(q,st,ft,ht),mt.viewport(P.copy(U).multiplyScalar(N).round())},this.getScissor=function(q){return q.copy(I)},this.setScissor=function(q,st,ft,ht){q.isVector4?I.set(q.x,q.y,q.z,q.w):I.set(q,st,ft,ht),mt.scissor(O.copy(I).multiplyScalar(N).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(q){mt.setScissorTest(F=q)},this.setOpaqueSort=function(q){D=q},this.setTransparentSort=function(q){y=q},this.getClearColor=function(q){return q.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(q=!0,st=!0,ft=!0){let ht=0;if(q){let rt=!1;if(w!==null){let Tt=w.texture.format;rt=Tt===fl||Tt===ll||Tt===cl}if(rt){let Tt=w.texture.type,Dt=Tt===wi||Tt===Ti||Tt===br||Tt===zs||Tt===rl||Tt===ol,Ot=Wt.getClearColor(),kt=Wt.getClearAlpha(),Zt=Ot.r,Kt=Ot.g,zt=Ot.b;Dt?(m[0]=Zt,m[1]=Kt,m[2]=zt,m[3]=kt,W.clearBufferuiv(W.COLOR,0,m)):(x[0]=Zt,x[1]=Kt,x[2]=zt,x[3]=kt,W.clearBufferiv(W.COLOR,0,x))}else ht|=W.COLOR_BUFFER_BIT}st&&(ht|=W.DEPTH_BUFFER_BIT),ft&&(ht|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Lt.dispose(),re.dispose(),_t.dispose(),G.dispose(),ct.dispose(),xt.dispose(),ue.dispose(),it.dispose(),Nt.dispose(),J.dispose(),J.removeEventListener("sessionstart",ae),J.removeEventListener("sessionend",Qe),Zi.stop()};function Q(q){q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let q=yt.autoReset,st=Pt.enabled,ft=Pt.autoUpdate,ht=Pt.needsUpdate,rt=Pt.type;$(),yt.autoReset=q,Pt.enabled=st,Pt.autoUpdate=ft,Pt.needsUpdate=ht,Pt.type=rt}function dt(q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function wt(q){let st=q.target;st.removeEventListener("dispose",wt),Ft(st)}function Ft(q){Rt(q),_t.remove(q)}function Rt(q){let st=_t.get(q).programs;st!==void 0&&(st.forEach(function(ft){Nt.releaseProgram(ft)}),q.isShaderMaterial&&Nt.releaseShaderCache(q))}this.renderBufferDirect=function(q,st,ft,ht,rt,Tt){st===null&&(st=j);let Dt=rt.isMesh&&rt.matrixWorld.determinant()<0,Ot=uu(q,st,ft,ht,rt);mt.setMaterial(ht,Dt);let kt=ft.index,Zt=1;if(ht.wireframe===!0){if(kt=bt.getWireframeAttribute(ft),kt===void 0)return;Zt=2}let Kt=ft.drawRange,zt=ft.attributes.position,he=Kt.start*Zt,Se=(Kt.start+Kt.count)*Zt;Tt!==null&&(he=Math.max(he,Tt.start*Zt),Se=Math.min(Se,(Tt.start+Tt.count)*Zt)),kt!==null?(he=Math.max(he,0),Se=Math.min(Se,kt.count)):zt!=null&&(he=Math.max(he,0),Se=Math.min(Se,zt.count));let we=Se-he;if(we<0||we===1/0)return;ue.setup(rt,ht,Ot,ft,kt);let mn,me=Et;if(kt!==null&&(mn=gt.get(kt),me=$t,me.setIndex(mn)),rt.isMesh)ht.wireframe===!0?(mt.setLineWidth(ht.wireframeLinewidth*ot()),me.setMode(W.LINES)):me.setMode(W.TRIANGLES);else if(rt.isLine){let Gt=ht.linewidth;Gt===void 0&&(Gt=1),mt.setLineWidth(Gt*ot()),rt.isLineSegments?me.setMode(W.LINES):rt.isLineLoop?me.setMode(W.LINE_LOOP):me.setMode(W.LINE_STRIP)}else rt.isPoints?me.setMode(W.POINTS):rt.isSprite&&me.setMode(W.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)me.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))me.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let Gt=rt._multiDrawStarts,di=rt._multiDrawCounts,ge=rt._multiDrawCount,Vn=kt?gt.get(kt).bytesPerElement:1,ms=_t.get(ht).currentProgram.getUniforms();for(let Mn=0;Mn<ge;Mn++)ms.setValue(W,"_gl_DrawID",Mn),me.render(Gt[Mn]/Vn,di[Mn])}else if(rt.isInstancedMesh)me.renderInstances(he,we,rt.count);else if(ft.isInstancedBufferGeometry){let Gt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,di=Math.min(ft.instanceCount,Gt);me.renderInstances(he,we,di)}else me.render(he,we)};function It(q,st,ft){q.transparent===!0&&q.side===Xn&&q.forceSinglePass===!1?(q.side=on,q.needsUpdate=!0,Or(q,st,ft),q.side=Hi,q.needsUpdate=!0,Or(q,st,ft),q.side=Xn):Or(q,st,ft)}this.compile=function(q,st,ft=null){ft===null&&(ft=q),p=re.get(ft),p.init(st),R.push(p),ft.traverseVisible(function(rt){rt.isLight&&rt.layers.test(st.layers)&&(p.pushLight(rt),rt.castShadow&&p.pushShadow(rt))}),q!==ft&&q.traverseVisible(function(rt){rt.isLight&&rt.layers.test(st.layers)&&(p.pushLight(rt),rt.castShadow&&p.pushShadow(rt))}),p.setupLights();let ht=new Set;return q.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Tt=rt.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let Ot=Tt[Dt];It(Ot,ft,rt),ht.add(Ot)}else It(Tt,ft,rt),ht.add(Tt)}),R.pop(),p=null,ht},this.compileAsync=function(q,st,ft=null){let ht=this.compile(q,st,ft);return new Promise(rt=>{function Tt(){if(ht.forEach(function(Dt){_t.get(Dt).currentProgram.isReady()&&ht.delete(Dt)}),ht.size===0){rt(q);return}setTimeout(Tt,10)}pt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Bt=null;function Ut(q){Bt&&Bt(q)}function ae(){Zi.stop()}function Qe(){Zi.start()}let Zi=new ph;Zi.setAnimationLoop(Ut),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(q){Bt=q,J.setAnimationLoop(q),q===null?Zi.stop():Zi.start()},J.addEventListener("sessionstart",ae),J.addEventListener("sessionend",Qe),this.render=function(q,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(st),st=J.getCamera()),q.isScene===!0&&q.onBeforeRender(b,q,st,w),p=re.get(q,R.length),p.init(st),R.push(p),K.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),E.setFromProjectionMatrix(K),X=this.localClippingEnabled,B=Mt.init(this.clippingPlanes,X),g=Lt.get(q,T.length),g.init(),T.push(g),J.enabled===!0&&J.isPresenting===!0){let Tt=b.xr.getDepthSensingMesh();Tt!==null&&ra(Tt,st,-1/0,b.sortObjects)}ra(q,st,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(D,y),et=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,et&&Wt.addToRenderList(g,q),this.info.render.frame++,B===!0&&Mt.beginShadows();let ft=p.state.shadowsArray;Pt.render(ft,q,st),B===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ht=g.opaque,rt=g.transmissive;if(p.setupLights(),st.isArrayCamera){let Tt=st.cameras;if(rt.length>0)for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++){let kt=Tt[Dt];Fl(ht,rt,q,kt)}et&&Wt.render(q);for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++){let kt=Tt[Dt];Nl(g,q,kt,kt.viewport)}}else rt.length>0&&Fl(ht,rt,q,st),et&&Wt.render(q),Nl(g,q,st);w!==null&&(Y.updateMultisampleRenderTarget(w),Y.updateRenderTargetMipmap(w)),q.isScene===!0&&q.onAfterRender(b,q,st),ue.resetDefaultState(),_=-1,M=null,R.pop(),R.length>0?(p=R[R.length-1],B===!0&&Mt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function ra(q,st,ft,ht){if(q.visible===!1)return;if(q.layers.test(st.layers)){if(q.isGroup)ft=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(st);else if(q.isLight)p.pushLight(q),q.castShadow&&p.pushShadow(q);else if(q.isSprite){if(!q.frustumCulled||E.intersectsSprite(q)){ht&&H.setFromMatrixPosition(q.matrixWorld).applyMatrix4(K);let Dt=xt.update(q),Ot=q.material;Ot.visible&&g.push(q,Dt,Ot,ft,H.z,null)}}else if((q.isMesh||q.isLine||q.isPoints)&&(!q.frustumCulled||E.intersectsObject(q))){let Dt=xt.update(q),Ot=q.material;if(ht&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),H.copy(q.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),H.copy(Dt.boundingSphere.center)),H.applyMatrix4(q.matrixWorld).applyMatrix4(K)),Array.isArray(Ot)){let kt=Dt.groups;for(let Zt=0,Kt=kt.length;Zt<Kt;Zt++){let zt=kt[Zt],he=Ot[zt.materialIndex];he&&he.visible&&g.push(q,Dt,he,ft,H.z,zt)}}else Ot.visible&&g.push(q,Dt,Ot,ft,H.z,null)}}let Tt=q.children;for(let Dt=0,Ot=Tt.length;Dt<Ot;Dt++)ra(Tt[Dt],st,ft,ht)}function Nl(q,st,ft,ht){let rt=q.opaque,Tt=q.transmissive,Dt=q.transparent;p.setupLightsView(ft),B===!0&&Mt.setGlobalState(b.clippingPlanes,ft),ht&&mt.viewport(P.copy(ht)),rt.length>0&&Fr(rt,st,ft),Tt.length>0&&Fr(Tt,st,ft),Dt.length>0&&Fr(Dt,st,ft),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Fl(q,st,ft,ht){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new Yn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Cr:wi,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[ht.id],Dt=ht.viewport||P;Tt.setSize(Dt.z,Dt.w);let Ot=b.getRenderTarget();b.setRenderTarget(Tt),b.getClearColor(L),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),et&&Wt.render(ft);let kt=b.toneMapping;b.toneMapping=Vi;let Zt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),B===!0&&Mt.setGlobalState(b.clippingPlanes,ht),Fr(q,ft,ht),Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let zt=0,he=st.length;zt<he;zt++){let Se=st[zt],we=Se.object,mn=Se.geometry,me=Se.material,Gt=Se.group;if(me.side===Xn&&we.layers.test(ht.layers)){let di=me.side;me.side=on,me.needsUpdate=!0,Ol(we,ft,ht,mn,me,Gt),me.side=di,me.needsUpdate=!0,Kt=!0}}Kt===!0&&(Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt))}b.setRenderTarget(Ot),b.setClearColor(L,z),Zt!==void 0&&(ht.viewport=Zt),b.toneMapping=kt}function Fr(q,st,ft){let ht=st.isScene===!0?st.overrideMaterial:null;for(let rt=0,Tt=q.length;rt<Tt;rt++){let Dt=q[rt],Ot=Dt.object,kt=Dt.geometry,Zt=ht===null?Dt.material:ht,Kt=Dt.group;Ot.layers.test(ft.layers)&&Ol(Ot,st,ft,kt,Zt,Kt)}}function Ol(q,st,ft,ht,rt,Tt){q.onBeforeRender(b,st,ft,ht,rt,Tt),q.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),rt.onBeforeRender(b,st,ft,ht,q,Tt),rt.transparent===!0&&rt.side===Xn&&rt.forceSinglePass===!1?(rt.side=on,rt.needsUpdate=!0,b.renderBufferDirect(ft,st,ht,rt,q,Tt),rt.side=Hi,rt.needsUpdate=!0,b.renderBufferDirect(ft,st,ht,rt,q,Tt),rt.side=Xn):b.renderBufferDirect(ft,st,ht,rt,q,Tt),q.onAfterRender(b,st,ft,ht,rt,Tt)}function Or(q,st,ft){st.isScene!==!0&&(st=j);let ht=_t.get(q),rt=p.state.lights,Tt=p.state.shadowsArray,Dt=rt.state.version,Ot=Nt.getParameters(q,rt.state,Tt,st,ft),kt=Nt.getProgramCacheKey(Ot),Zt=ht.programs;ht.environment=q.isMeshStandardMaterial?st.environment:null,ht.fog=st.fog,ht.envMap=(q.isMeshStandardMaterial?ct:G).get(q.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&q.envMap===null?st.environmentRotation:q.envMapRotation,Zt===void 0&&(q.addEventListener("dispose",wt),Zt=new Map,ht.programs=Zt);let Kt=Zt.get(kt);if(Kt!==void 0){if(ht.currentProgram===Kt&&ht.lightsStateVersion===Dt)return zl(q,Ot),Kt}else Ot.uniforms=Nt.getUniforms(q),q.onBeforeCompile(Ot,b),Kt=Nt.acquireProgram(Ot,kt),Zt.set(kt,Kt),ht.uniforms=Ot.uniforms;let zt=ht.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(zt.clippingPlanes=Mt.uniform),zl(q,Ot),ht.needsLights=pu(q),ht.lightsStateVersion=Dt,ht.needsLights&&(zt.ambientLightColor.value=rt.state.ambient,zt.lightProbe.value=rt.state.probe,zt.directionalLights.value=rt.state.directional,zt.directionalLightShadows.value=rt.state.directionalShadow,zt.spotLights.value=rt.state.spot,zt.spotLightShadows.value=rt.state.spotShadow,zt.rectAreaLights.value=rt.state.rectArea,zt.ltc_1.value=rt.state.rectAreaLTC1,zt.ltc_2.value=rt.state.rectAreaLTC2,zt.pointLights.value=rt.state.point,zt.pointLightShadows.value=rt.state.pointShadow,zt.hemisphereLights.value=rt.state.hemi,zt.directionalShadowMap.value=rt.state.directionalShadowMap,zt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,zt.spotShadowMap.value=rt.state.spotShadowMap,zt.spotLightMatrix.value=rt.state.spotLightMatrix,zt.spotLightMap.value=rt.state.spotLightMap,zt.pointShadowMap.value=rt.state.pointShadowMap,zt.pointShadowMatrix.value=rt.state.pointShadowMatrix),ht.currentProgram=Kt,ht.uniformsList=null,Kt}function kl(q){if(q.uniformsList===null){let st=q.currentProgram.getUniforms();q.uniformsList=Ns.seqWithValue(st.seq,q.uniforms)}return q.uniformsList}function zl(q,st){let ft=_t.get(q);ft.outputColorSpace=st.outputColorSpace,ft.batching=st.batching,ft.batchingColor=st.batchingColor,ft.instancing=st.instancing,ft.instancingColor=st.instancingColor,ft.instancingMorph=st.instancingMorph,ft.skinning=st.skinning,ft.morphTargets=st.morphTargets,ft.morphNormals=st.morphNormals,ft.morphColors=st.morphColors,ft.morphTargetsCount=st.morphTargetsCount,ft.numClippingPlanes=st.numClippingPlanes,ft.numIntersection=st.numClipIntersection,ft.vertexAlphas=st.vertexAlphas,ft.vertexTangents=st.vertexTangents,ft.toneMapping=st.toneMapping}function uu(q,st,ft,ht,rt){st.isScene!==!0&&(st=j),Y.resetTextureUnits();let Tt=st.fog,Dt=ht.isMeshStandardMaterial?st.environment:null,Ot=w===null?b.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Js,kt=(ht.isMeshStandardMaterial?ct:G).get(ht.envMap||Dt),Zt=ht.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Kt=!!ft.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),zt=!!ft.morphAttributes.position,he=!!ft.morphAttributes.normal,Se=!!ft.morphAttributes.color,we=Vi;ht.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(we=b.toneMapping);let mn=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,me=mn!==void 0?mn.length:0,Gt=_t.get(ht),di=p.state.lights;if(B===!0&&(X===!0||q!==M)){let Rn=q===M&&ht.id===_;Mt.setState(ht,q,Rn)}let ge=!1;ht.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==di.state.version||Gt.outputColorSpace!==Ot||rt.isBatchedMesh&&Gt.batching===!1||!rt.isBatchedMesh&&Gt.batching===!0||rt.isBatchedMesh&&Gt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Gt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Gt.instancing===!1||!rt.isInstancedMesh&&Gt.instancing===!0||rt.isSkinnedMesh&&Gt.skinning===!1||!rt.isSkinnedMesh&&Gt.skinning===!0||rt.isInstancedMesh&&Gt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Gt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Gt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Gt.instancingMorph===!1&&rt.morphTexture!==null||Gt.envMap!==kt||ht.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Mt.numPlanes||Gt.numIntersection!==Mt.numIntersection)||Gt.vertexAlphas!==Zt||Gt.vertexTangents!==Kt||Gt.morphTargets!==zt||Gt.morphNormals!==he||Gt.morphColors!==Se||Gt.toneMapping!==we||Gt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Gt.__version=ht.version);let Vn=Gt.currentProgram;ge===!0&&(Vn=Or(ht,st,rt));let ms=!1,Mn=!1,ar=!1,Te=Vn.getUniforms(),ei=Gt.uniforms;if(mt.useProgram(Vn.program)&&(ms=!0,Mn=!0,ar=!0),ht.id!==_&&(_=ht.id,Mn=!0),ms||M!==q){mt.buffers.depth.getReversed()?(Z.copy(q.projectionMatrix),rd(Z),od(Z),Te.setValue(W,"projectionMatrix",Z)):Te.setValue(W,"projectionMatrix",q.projectionMatrix),Te.setValue(W,"viewMatrix",q.matrixWorldInverse);let Pi=Te.map.cameraPosition;Pi!==void 0&&Pi.setValue(W,tt.setFromMatrixPosition(q.matrixWorld)),vt.logarithmicDepthBuffer&&Te.setValue(W,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Te.setValue(W,"isOrthographic",q.isOrthographicCamera===!0),M!==q&&(M=q,Mn=!0,ar=!0)}if(rt.isSkinnedMesh){Te.setOptional(W,rt,"bindMatrix"),Te.setOptional(W,rt,"bindMatrixInverse");let Rn=rt.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Te.setValue(W,"boneTexture",Rn.boneTexture,Y))}rt.isBatchedMesh&&(Te.setOptional(W,rt,"batchingTexture"),Te.setValue(W,"batchingTexture",rt._matricesTexture,Y),Te.setOptional(W,rt,"batchingIdTexture"),Te.setValue(W,"batchingIdTexture",rt._indirectTexture,Y),Te.setOptional(W,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Te.setValue(W,"batchingColorTexture",rt._colorsTexture,Y));let cr=ft.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Ht.update(rt,ft,Vn),(Mn||Gt.receiveShadow!==rt.receiveShadow)&&(Gt.receiveShadow=rt.receiveShadow,Te.setValue(W,"receiveShadow",rt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(ei.envMap.value=kt,ei.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&st.environment!==null&&(ei.envMapIntensity.value=st.environmentIntensity),Mn&&(Te.setValue(W,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&du(ei,ar),Tt&&ht.fog===!0&&At.refreshFogUniforms(ei,Tt),At.refreshMaterialUniforms(ei,ht,N,V,p.state.transmissionRenderTarget[q.id]),Ns.upload(W,kl(Gt),ei,Y)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ns.upload(W,kl(Gt),ei,Y),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Te.setValue(W,"center",rt.center),Te.setValue(W,"modelViewMatrix",rt.modelViewMatrix),Te.setValue(W,"normalMatrix",rt.normalMatrix),Te.setValue(W,"modelMatrix",rt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){let Rn=ht.uniformsGroups;for(let Pi=0,Di=Rn.length;Pi<Di;Pi++){let Bl=Rn[Pi];it.update(Bl,Vn),it.bind(Bl,Vn)}}return Vn}function du(q,st){q.ambientLightColor.needsUpdate=st,q.lightProbe.needsUpdate=st,q.directionalLights.needsUpdate=st,q.directionalLightShadows.needsUpdate=st,q.pointLights.needsUpdate=st,q.pointLightShadows.needsUpdate=st,q.spotLights.needsUpdate=st,q.spotLightShadows.needsUpdate=st,q.rectAreaLights.needsUpdate=st,q.hemisphereLights.needsUpdate=st}function pu(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(q,st,ft){_t.get(q.texture).__webglTexture=st,_t.get(q.depthTexture).__webglTexture=ft;let ht=_t.get(q);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ft===void 0,ht.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(q,st){let ft=_t.get(q);ft.__webglFramebuffer=st,ft.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(q,st=0,ft=0){w=q,v=st,S=ft;let ht=!0,rt=null,Tt=!1,Dt=!1;if(q){let kt=_t.get(q);if(kt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(W.FRAMEBUFFER,null),ht=!1;else if(kt.__webglFramebuffer===void 0)Y.setupRenderTarget(q);else if(kt.__hasExternalTextures)Y.rebindTextures(q,_t.get(q.texture).__webglTexture,_t.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let zt=q.depthTexture;if(kt.__boundDepthTexture!==zt){if(zt!==null&&_t.has(zt)&&(q.width!==zt.image.width||q.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(q)}}let Zt=q.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Dt=!0);let Kt=_t.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(Kt[st])?rt=Kt[st][ft]:rt=Kt[st],Tt=!0):q.samples>0&&Y.useMultisampledRTT(q)===!1?rt=_t.get(q).__webglMultisampledFramebuffer:Array.isArray(Kt)?rt=Kt[ft]:rt=Kt,P.copy(q.viewport),O.copy(q.scissor),C=q.scissorTest}else P.copy(U).multiplyScalar(N).floor(),O.copy(I).multiplyScalar(N).floor(),C=F;if(mt.bindFramebuffer(W.FRAMEBUFFER,rt)&&ht&&mt.drawBuffers(q,rt),mt.viewport(P),mt.scissor(O),mt.setScissorTest(C),Tt){let kt=_t.get(q.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt.__webglTexture,ft)}else if(Dt){let kt=_t.get(q.texture),Zt=st||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,kt.__webglTexture,ft||0,Zt)}_=-1},this.readRenderTargetPixels=function(q,st,ft,ht,rt,Tt,Dt){if(!(q&&q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=_t.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){mt.bindFramebuffer(W.FRAMEBUFFER,Ot);try{let kt=q.texture,Zt=kt.format,Kt=kt.type;if(!vt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=q.width-ht&&ft>=0&&ft<=q.height-rt&&W.readPixels(st,ft,ht,rt,Yt.convert(Zt),Yt.convert(Kt),Tt)}finally{let kt=w!==null?_t.get(w).__webglFramebuffer:null;mt.bindFramebuffer(W.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(q,st,ft,ht,rt,Tt,Dt){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=_t.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){let kt=q.texture,Zt=kt.format,Kt=kt.type;if(!vt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(st>=0&&st<=q.width-ht&&ft>=0&&ft<=q.height-rt){mt.bindFramebuffer(W.FRAMEBUFFER,Ot);let zt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(st,ft,ht,rt,Yt.convert(Zt),Yt.convert(Kt),0);let he=w!==null?_t.get(w).__webglFramebuffer:null;mt.bindFramebuffer(W.FRAMEBUFFER,he);let Se=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await sd(W,Se,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,zt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.deleteBuffer(zt),W.deleteSync(Se),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(q,st=null,ft=0){q.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),st=arguments[0]||null,q=arguments[1]);let ht=Math.pow(2,-ft),rt=Math.floor(q.image.width*ht),Tt=Math.floor(q.image.height*ht),Dt=st!==null?st.x:0,Ot=st!==null?st.y:0;Y.setTexture2D(q,0),W.copyTexSubImage2D(W.TEXTURE_2D,ft,0,0,Dt,Ot,rt,Tt),mt.unbindTexture()},this.copyTextureToTexture=function(q,st,ft=null,ht=null,rt=0){q.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,q=arguments[1],st=arguments[2],rt=arguments[3]||0,ft=null);let Tt,Dt,Ot,kt,Zt,Kt,zt,he,Se,we=q.isCompressedTexture?q.mipmaps[rt]:q.image;ft!==null?(Tt=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Ot=ft.isBox3?ft.max.z-ft.min.z:1,kt=ft.min.x,Zt=ft.min.y,Kt=ft.isBox3?ft.min.z:0):(Tt=we.width,Dt=we.height,Ot=we.depth||1,kt=0,Zt=0,Kt=0),ht!==null?(zt=ht.x,he=ht.y,Se=ht.z):(zt=0,he=0,Se=0);let mn=Yt.convert(st.format),me=Yt.convert(st.type),Gt;st.isData3DTexture?(Y.setTexture3D(st,0),Gt=W.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(Y.setTexture2DArray(st,0),Gt=W.TEXTURE_2D_ARRAY):(Y.setTexture2D(st,0),Gt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,st.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,st.unpackAlignment);let di=W.getParameter(W.UNPACK_ROW_LENGTH),ge=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Vn=W.getParameter(W.UNPACK_SKIP_PIXELS),ms=W.getParameter(W.UNPACK_SKIP_ROWS),Mn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,we.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,kt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Zt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Kt);let ar=q.isDataArrayTexture||q.isData3DTexture,Te=st.isDataArrayTexture||st.isData3DTexture;if(q.isRenderTargetTexture||q.isDepthTexture){let ei=_t.get(q),cr=_t.get(st),Rn=_t.get(ei.__renderTarget),Pi=_t.get(cr.__renderTarget);mt.bindFramebuffer(W.READ_FRAMEBUFFER,Rn.__webglFramebuffer),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Di=0;Di<Ot;Di++)ar&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.get(q).__webglTexture,rt,Kt+Di),q.isDepthTexture?(Te&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.get(st).__webglTexture,rt,Se+Di),W.blitFramebuffer(kt,Zt,Tt,Dt,zt,he,Tt,Dt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Te?W.copyTexSubImage3D(Gt,rt,zt,he,Se+Di,kt,Zt,Tt,Dt):W.copyTexSubImage2D(Gt,rt,zt,he,Se+Di,kt,Zt,Tt,Dt);mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Te?q.isDataTexture||q.isData3DTexture?W.texSubImage3D(Gt,rt,zt,he,Se,Tt,Dt,Ot,mn,me,we.data):st.isCompressedArrayTexture?W.compressedTexSubImage3D(Gt,rt,zt,he,Se,Tt,Dt,Ot,mn,we.data):W.texSubImage3D(Gt,rt,zt,he,Se,Tt,Dt,Ot,mn,me,we):q.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,rt,zt,he,Tt,Dt,mn,me,we.data):q.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,rt,zt,he,we.width,we.height,mn,we.data):W.texSubImage2D(W.TEXTURE_2D,rt,zt,he,Tt,Dt,mn,me,we);W.pixelStorei(W.UNPACK_ROW_LENGTH,di),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ge),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Vn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ms),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Mn),rt===0&&st.generateMipmaps&&W.generateMipmap(Gt),mt.unbindTexture()},this.copyTextureToTexture3D=function(q,st,ft=null,ht=null,rt=0){return q.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,ht=arguments[1]||null,q=arguments[2],st=arguments[3],rt=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(q,st,ft,ht,rt)},this.initRenderTarget=function(q){_t.get(q).__webglFramebuffer===void 0&&Y.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Y.setTextureCube(q,0):q.isData3DTexture?Y.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Y.setTexture2DArray(q,0):Y.setTexture2D(q,0),mt.unbindTexture()},this.resetState=function(){v=0,S=0,w=null,mt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}},Io=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xs=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Tn,f=Tn,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ye,Hf=new ye,ro=[],Gf=new Ei,tg=new ye,pr=new ke,mr=new Ai,Po=class extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Gf.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),mr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Hf.multiplyMatrices(n,Is),pr.matrixWorld=Hf,pr.raycast(t,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,e.push(l)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,al,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vc=class extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new nt,Lo=new nt,Wf=new ye,gr=new Mr,oo=new Ai,Fa=new nt,Xf=new nt,Hc=class extends Ve{constructor(t=new Ze,e=new Vc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Do.fromBufferAttribute(e,s-1),Lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Do.distanceTo(Lo);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Wf.copy(s).invert(),gr.copy(t.ray).applyMatrix4(Wf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=f.getX(x),T=f.getX(x+1),R=ao(this,t,gr,l,p,T);R&&e.push(R)}if(this.isLineLoop){let x=f.getX(m-1),g=f.getX(u),p=ao(this,t,gr,l,x,g);p&&e.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=ao(this,t,gr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ao(this,t,gr,l,m-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Do.fromBufferAttribute(a,s),Lo.fromBufferAttribute(a,r),e.distanceSqToSegment(Do,Lo,Fa,Xf)>n)return;Fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fa);if(!(l<t.near||l>t.far))return{distance:l,point:Xf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var qf=new nt,Yf=new nt,Uo=class extends Hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qf.fromBufferAttribute(e,s),Yf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo(Yf);t.setAttribute("lineDistance",new xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ys=class extends Ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zf=new ye,Gc=new Mr,co=new Ai,lo=new nt,wr=class extends Ve{constructor(t=new Ze,e=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Zf.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=h,x=u;m<x;m++){let g=c.getX(m);lo.fromBufferAttribute(d,g),jf(lo,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=h,x=u;m<x;m++)lo.fromBufferAttribute(d,m),jf(lo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jf(i,t,e,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<e){let l=new nt;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xi=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zs=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],m=0,x=[],g=n/2,p=0;T(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function T(){let b=new nt,A=new nt,v=0,S=(e-t)/n;for(let w=0;w<=r;w++){let _=[],M=w/r,P=M*(e-t)+t;for(let O=0;O<=s;O++){let C=O/s,L=C*l+o,z=Math.sin(L),k=Math.cos(L);A.x=P*z,A.y=-M*n+g,A.z=P*k,d.push(A.x,A.y,A.z),b.set(z,S,k).normalize(),h.push(b.x,b.y,b.z),u.push(C,1-M),_.push(m++)}x.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let M=x[_][w],P=x[_+1][w],O=x[_+1][w+1],C=x[_][w+1];(t>0||_!==0)&&(f.push(M,P,C),v+=3),(e>0||_!==r-1)&&(f.push(P,O,C),v+=3)}c.addGroup(p,v,0),p+=v}function R(b){let A=m,v=new te,S=new nt,w=0,_=b===!0?t:e,M=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*M,0),h.push(0,M,0),u.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let L=O/s*l+o,z=Math.cos(L),k=Math.sin(L);S.x=_*k,S.y=g*M,S.z=_*z,d.push(S.x,S.y,S.z),h.push(0,M,0),v.x=z*.5+.5,v.y=k*.5*M+.5,u.push(v.x,v.y),m++}for(let O=0;O<s;O++){let C=A+O,L=P+O;b===!0?f.push(L,L+1,C):f.push(L+1,L,C),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tr=class i extends Zs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wc=class i extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let R=new nt,b=new nt,A=new nt;for(let v=0;v<e.length;v+=3)u(e[v+0],R),u(e[v+1],b),u(e[v+2],A),l(R,b,A,T)}function l(T,R,b,A){let v=A+1,S=[];for(let w=0;w<=v;w++){S[w]=[];let _=T.clone().lerp(b,w/v),M=R.clone().lerp(b,w/v),P=v-w;for(let O=0;O<=P;O++)O===0&&w===v?S[w][O]=_:S[w][O]=_.clone().lerp(M,O/P)}for(let w=0;w<v;w++)for(let _=0;_<2*(v-w)-1;_++){let M=Math.floor(_/2);_%2===0?(h(S[w][M+1]),h(S[w+1][M]),h(S[w][M])):(h(S[w][M+1]),h(S[w+1][M+1]),h(S[w+1][M]))}}function c(T){let R=new nt;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(T),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function f(){let T=new nt;for(let R=0;R<r.length;R+=3){T.x=r[R+0],T.y=r[R+1],T.z=r[R+2];let b=g(T)/2/Math.PI+.5,A=p(T)/Math.PI+.5;a.push(b,1-A)}m(),d()}function d(){for(let T=0;T<a.length;T+=6){let R=a[T+0],b=a[T+2],A=a[T+4],v=Math.max(R,b,A),S=Math.min(R,b,A);v>.9&&S<.1&&(R<.2&&(a[T+0]+=1),b<.2&&(a[T+2]+=1),A<.2&&(a[T+4]+=1))}}function h(T){r.push(T.x,T.y,T.z)}function u(T,R){let b=T*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function m(){let T=new nt,R=new nt,b=new nt,A=new nt,v=new te,S=new te,w=new te;for(let _=0,M=0;_<r.length;_+=9,M+=6){T.set(r[_+0],r[_+1],r[_+2]),R.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),v.set(a[M+0],a[M+1]),S.set(a[M+2],a[M+3]),w.set(a[M+4],a[M+5]),A.copy(T).add(R).add(b).divideScalar(3);let P=g(A);x(v,M+0,T,P),x(S,M+2,R,P),x(w,M+4,b,P)}}function x(T,R,b,A){A<0&&T.x===1&&(a[R]=T.x-1),b.x===0&&b.z===0&&(a[R]=A/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Er=class i extends Wc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var No=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new nt,h=new nt,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let T=[],R=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let v=A/e;d.x=-t*Math.cos(s+v*r)*Math.sin(a+R*o),d.y=t*Math.cos(a+R*o),d.z=t*Math.sin(s+v*r)*Math.sin(a+R*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(v+b,1-R),T.push(c++)}f.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){let R=f[p][T+1],b=f[p][T],A=f[p+1][T],v=f[p+1][T+1];(p!==0||a>0)&&u.push(R,b,v),(p!==n-1||l<Math.PI)&&u.push(b,A,v)}this.setIndex(u),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fo=class extends Ci{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Yl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*n-e;break;case Yl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,T=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,R=(-1-u)*g+(1.5+u)*x+.5*m,b=u*g-u*x;for(let A=0;A!==o;++A)r[A]=p*a[f+A]+T*a[c+A]+R*a[l+A]+b*a[d+A];return r}},qc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},Yc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xo:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&eg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[h+m]||x!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Sc;var cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=xo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Zn{};Zc.prototype.ValueTypeName="color";var jc=class extends Zn{};jc.prototype.ValueTypeName="number";var Jc=class extends js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oo=class extends Zn{InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Zn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=xo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Zn{};$c.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null}}},ng=new Kc,Qc=class{constructor(t){this.manager=t!==void 0?t:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ko=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new ye,Jf=new nt,$f=new nt,zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kf=new ye,xr=new nt,ka=new nt,tl=class extends zo{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new nt(1,0,0),new nt(-1,0,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,1,0),new nt(0,-1,0)],this._cubeUps=[new nt(0,1,0),new nt(0,1,0),new nt(0,1,0),new nt(0,1,0),new nt(0,0,1),new nt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(xr),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-xr.x,-xr.y,-xr.z),Kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kf)}},Bo=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},el=class extends zo{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new el}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ul="\\[\\]\\.:\\/",ig=new RegExp("["+ul+"]","g"),dl="[^"+ul+"]",sg="[^"+ul.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",dl),og=/(WCOD+)?/.source.replace("WCOD",sg),ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),lg=new RegExp("^"+rg+og+ag+cg+"$"),fg=["material","materials","bones","map"],nl=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=lg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=nl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fs={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in fs)fs[i]=fs[i].map(t=>new Vt(t));function yh(i,t,e,n,s,r,a){let[o,l,c,f]=fs[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(f,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function bh(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:fs[t][2]},s.uniforms.skyEdge={value:fs[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function Mh(i,t,e,n,s){let[,,r,a]=fs[t.alien],o=5+t.id%6,l=(c,f)=>{let d=e+f*Math.cos(c),h=n+f*Math.sin(c);return[d,s(d,h)+.16,h]};for(let c=0;c<o*8;c++){let f=Math.PI*2*c/(o*8),d=Math.PI*2*(c+1)/(o*8),h=(u,m,x)=>{i.tri(l(f,u),l(d,u),l(f,u+m),x),i.tri(l(d,u),l(d,u+m),l(f,u+m),x)};h(4.24,.046,r),h(4.55,.033,a),c%4===0&&i.tri(l(f,4.1),l(d,4.1),l((f+d)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{PI:vn,sin:ee,cos:ie,floor:hg,abs:pl}=Math,ln=vn*2,ug={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},Sh=Object.fromEntries(Object.entries(ug).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),dg=Object.fromEntries(Object.entries(Sh).map(([i,t])=>[i,new Vt(t[4]).multiplyScalar(2.2)])),Ir=i=>Sh[i];function pg(i,t,e,n,s,r){let a=ie(s),o=ee(s),l=(b,A,v)=>[t+r*(a*b+o*v),e+r*A,n+r*(a*v-o*b)],c=(b,A,v,S,w,_,M,P,O=0)=>i.part(b,A,...l(v,S,w),r*_,r*M,r*P,s+O),f=(...b)=>c("box",...b);function d(b,A,v,S,w,_=w,M=w){if(w>.74)return c("ball",b,A,v,S,w,_,M);let P=[A,v+_,S],O=[A-w,v-_*.51,S+M],C=[A+w,v-_*.51,S+M],L=[A,v-_*.51,S-M];u(b,P,O,C),u(b,P,C,L),u(b,P,L,O),u(b,L,C,O)}let h=(b,A,v,S,w,_)=>c("cylinder",b,A,v,S,w,_,w),u=(b,A,v,S)=>i.tri(l(...A),l(...v),l(...S),b),m=(b,A,v,S,w)=>{u(b,A,v,S),u(b,A,S,w)};function x(b,[A,v,S],[w,_,M],P){let O=Math.abs(v-_)>Math.abs(A-w),C=(L,z,k,V)=>[L+(O?V:0),z+(O?0:V),k];m(b,C(A,v,S,-P),C(A,v,S,P),C(w,_,M,P),C(w,_,M,-P)),Math.abs(M-S)>Math.abs(_-v)+Math.abs(w-A)?m(b,[A-P,v,S],[A+P,v,S],[w+P,_,M],[w-P,_,M]):m(b,[A,v,S-P],[A,v,S+P],[w,_,M+P],[w,_,M-P])}function g(b,A,v,S,w,_,M,P=0,O=0,C=ln,L=20){let z=(k,V)=>{let N=(w+V)*ie(k),D=(_+V)*ee(k);return[A+N*ie(P)+D*ee(O)*ee(P),v+D*ie(O),S-N*ee(P)+D*ee(O)*ie(P)]};for(let k=0;k<L;k++){let V=k*C/L,N=V+C/L;m(b,z(V,M),z(V,-M),z(N,-M),z(N,M))}}function p(b,A,v,S=10,w=0){let _;for(let[M,P,O,C=0,L=0,z=1]of v){let k=[];for(let V=0;V<S;V++){let N=ln*V/S,D=P*(1+w*(ee(3*N+M*.13)+.5*ie(5*N-M*.1)));k.push([b+C+D*ee(N),M,A+L+z*D*ie(N)])}if(_)for(let V=0;V<S;V++){let N=(V+1)%S;P?m(O,_[V],_[N],k[N],k[V]):u(O,_[V],_[N],k[V])}_=k}}function T(b,A,v,S,w,_,M,P,O,C,L=0,z=!1){let k=(V,N,D=1)=>{let y=w+(_-w)*N/C,U=M+(P-M)*V/O,I=A*D*ie(y)*ee(U),F=A*D*ee(y);return[I*ie(L)-F*ee(L),b+I*ee(L)+F*ie(L),A*D*ie(y)*ie(U)]};for(let V=0;V<C;V++)for(let N=0;N<O;N++){let D=z?.04:0;m((N+3*V)%5?v:S,k(N,V),k(N+1-D,V),k(N+1-D,V+1-D),k(N,V+1-D)),z&&(N*7+V*3)%4===0&&m(z,k(N+.14,V+.24,1.01),k(N+.33,V+.24,1.01),k(N+.33,V+.35,1.01),k(N+.14,V+.35,1.01))}}function R(b,A,v,S,w,_,M){m(_,[b-S,A,v],[b+S,A,v],[b+S,A+w,v],[b-S,A+w,v]);for(let P=0;P<6;P++){let O=C=>[b+S*ie(C),A+w+S*ee(C),v];u(_,[b,A+w,v],O(P*vn/6),O((P+1)*vn/6))}M&&g(M,b,A+w,v+.03,S,S,S*.13,0,0,vn,8)}return{part:c,box:f,post:h,orb:d,tri:u,panel:m,spar:x,halo:g,loft:p,shell:T,arch:R}}function ml(i,t,e,n,s,r,a,o,l=!1,c="house"){let f=t.alien,[d,h,u,m,x]=Ir(f),g=dg[f],{part:p,box:T,post:R,orb:b,tri:A,panel:v,spar:S,halo:w,loft:_,shell:M,arch:P}=pg(i,e,n,s,r,a),O=c==="heart",C=c==="shed",L=hg(pl(ee(e*.131+s*.817))*4),z=O?17:C?7:l?14:8+L*1.41,k=O?24:o?10:7,V=[-1,1],N="#fffce4",D="#ffbd55",y=new Vt("#ffdb82").multiplyScalar(2.1),U=(E,B,X=0)=>{for(let Z=0;Z<E;Z++){let K=Z*ln/E+X;B(ee(K),ie(K),Z,K)}};if(t.wet||f==="thal"){R(h,0,.12,0,8.3,1.07);for(let E of V)for(let B of V)T(h,5*E,-2,5*B,1.65,5,1.65)}else R(h,0,-1.25,0,8,3.7);function I(E,B=C?3:1.72){if(o){T(h,0,2.05,E-1.78,B*2,3.6,3.51);for(let X=0;X<6;X++){let Z=(K,tt)=>[B*ie(K*vn/6),3.86+B*ee(K*vn/6),E-tt];v(u,Z(X,0),Z(X+1,0),Z(X+1,3.47),Z(X,3.47))}P(0,.42,E,B,3.44,h,m);for(let X of V)S(m,[X*B,.36,E+.08],[X*B,3.94,E+.08],.22),S(g,[X*.31,1.9,E+.07],[X*.31,3,E+.07],.072);T(d,0,.31,E+.47,B*2+.9,.59,1.66)}}function F(E=5.65){_(0,0,[[.4,E+1.4],[1,E+.5,u],[5.2,E*.81,h],[6.12,E+.4,m],[6.51,E+.4,x],[7,0,u]],k),I(E+.5)}switch(f){case"velshari":{let X=function(K,tt,H,j){return[K*H,E+tt*H*.2+j,tt*H]};F();let E=O?15:z+1,B=O?9:8.25;_(0,0,[[6,4],[7,2,d],[E,1.24,u]],k),p(o?"round":"ball","#198eaa",0,E,0,4,4,4),U(O?37:o?9:4,(K,tt,H)=>{let j=1.03*ee(H*2.46),et=ie(j),ot=K*et,W=tt*et,at=4.73+1.64*pl(ie(H*1.9));o&&b(H%2?"#64a978":"#acce86",3.65*ot,E+3.65*ee(j),3.65*W,.88,.82,.89),S(H%3?D:g,[3.54*ot,E+3.54*ee(j),3.54*W],[at*ot,E+at*ee(j),at*W],.18)});let Z=O?64:o?24:16;U(Z,(K,tt,H,j)=>{let et=ee(j+ln/Z),ot=ie(j+ln/Z),W=(pt,vt)=>X(K,tt,pt,vt),at=(pt,vt)=>X(et,ot,pt,vt);if(v("#6984a9",W(B,-.65),W(B,.65),at(B,.65),at(B,-.65)),v("#c2d4ff",W(B,.65),W(B-1,.65),at(B-1,.65),at(B,.65)),v(h,W(B,-.65),W(B-1,-.65),at(B-1,-.65),at(B,-.65)),o){let pt=vt=>X(ee(j+ln/Z*.68),ie(j+ln/Z*.68),B+.07,vt);v(y,W(B+.07,-.4),W(B+.07,.27),pt(.27),pt(-.4))}H%(Z/8)||S("#b4ceff",W(3.7,0),W(B,0),.107)});for(let K of V)(O||l)&&_(K*5.37,-3,[[.45,2],[E*.59,1.2,u],[E+.4,.71,m],[E+1,.91,g],[E+5.4,0,m]],6);if(O)for(let K of V){w("#a2d2ff",K*8,14+K*7,2,3.47,3.47,.051,.24,.35),T(m,K*8,14+K*7,2,2,.8,.89);for(let tt of V)S(d,[K*8,14+K*7,2],[K*8+3.33*tt,14+K*7,2-.8*tt],.035)}break}case"lumen":{let E=O?18:z+2,B=O?12:8.78;(O||l)&&(M(E-1,B*.73,"#384796","#c080da",.16,1.56,0,ln,O?28:12,O?6:3,0,g),w(y,0,E+.44,0,B*.75,B*.75,.131,0,1.54,ln,36)),_(0,0,[[.46,4.5],[1.6,3,m],[4,1.85,u],[E-3,1.35,d],[E,4,N]],k),I(4.3),p(o?"round":"ball",y,0,E,0,3.6,2.32,3.6);let X=O?36:o?11:5;U(X,(Z,K,tt,H)=>{let j=E-4.7+1.85*ie(H*3+L),et=.7+.3*ee(H*7),ot=[0,E+1,0];for(let at=1;at<=4;at++){let pt=H+at*.135,vt=[B*at*.25*ee(pt),E+1+1.9*ee(vn*at*.25)+(j-E-1)*at*at/16,B*at*.25*ie(pt)];if(S(N,ot,vt,.053),o&&at<4&&(O||at===2)&&b([d,u,g][(at+tt)%3],...vt,.67*et,.95*et,.67*et),O||at===4){let mt=2*vn/X;S("#ffc3c9",vt,[B*at*.25*ee(pt+mt),vt[1]+1.85*(ie((H+mt)*3+L)-ie(H*3+L))*at*at/16,B*at*.25*ie(pt+mt)],.031)}ot=vt}let W=Math.max(1,j-1.8-pl(ie(tt*4))*6);S(m,ot,[ot[0]*.97,W,ot[2]*.97],.049),o&&b(y,ot[0]*.97,W,ot[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let E=f==="stone",B=O?4:l?3:z>10?2:1,X=5.25,Z=1+B*X,K=E?8.23:7.9,tt=5.79;for(let H=0;H<B;H++){let j=1+X*H,et=K-H*(E?.14:.71),ot=tt-H*.47;if(_(0,0,[[j-.6,et,h,0,-1,.68],[j+2.48,et-.24,H%2?h:u,0,-1,.68],[j+2.82,et-.09,d,0,-1,.68],[j+X-.57,et-.6,H%2?u:h,0,-1,.68],[j+X-.55,0,d,0,-1]],8,.042),T(h,0,j+2.17,ot-.97,et*1.52,4.97,2.94),T(d,0,j,ot+.38,et*1.74,.52,2.96),E)for(let W of V){let at=W*3.52;if(P(at,j+.32,ot+.58,2.26,1.44,"#ff9639","#6e3823"),o){P(at,j+.32,ot+.65,1.65,1,y);for(let pt=-1;pt<=1;pt++)S(h,[at+pt*1.45,j+.3,ot+.71],[at+pt*1.45,j+3.1,ot+.71],.107);S(h,[at-2.22,j+1.71,ot+.74],[at+2.22,j+1.71,ot+.74],.109)}}else{for(let W=-2;W<=2;W++){let at=et*.274*W;P(at,j+.32,ot+.58,et*.105,2.42,W%2?y:"#ff9039")}if(o||l){let W=et*.61;S(h,[W,j,ot+1.65],[W,j+6.74,ot+1.65],.105),A(m,[W,j+6.73,ot+1.65],[W+2.9,j+5.64,ot+1],[W,j+4.76,ot+1.65])}}}if(E){for(let j of V)S(h,[j*1,1,7.45],[j*1,Z+4,5.5],.16),S(m,[j*3,Z,1],[-j*.88,Z+5,1],.24);T(m,0,Z+5,1,3,.67,1.23);let H=Z*.69+1.3;T(h,0,H,6.49,1.78,3.22,1.39),T(y,0,H,7.21,1.34,1.26,.14)}else _(0,0,[[Z-.69,K-B*.73],[Z+1,4.39,u,-1,-1],[Z+3+L,0,d,-2,-2]],7,.1);I(7.41,E?1.22:1.39);break}case"myco":{let B=function(X,Z,K,tt,H){let j=H?k:8;_(X,Z,[[.32,tt*.72],[K*.27,tt*.39,h],[K*.61,tt*.2,u,.4],[K*.83,tt*.43,d],[K*.92,tt*.84,u],[K,tt,h],[K+.31,tt,g],[K+tt*.24,tt*.66,"#873ed9"],[K+tt*.34,0,h]],j,.073),H&&o&&U(O?24:9,(et,ot,W,at)=>{let pt=[et*1.92,K*.58,ot*1.92],vt=[et*4.26,K*.84,ot*4.26],mt=[et*8.04,K+.09,ot*8.04];S(W%2?m:h,pt,vt,.179),S(h,vt,mt,.18);let yt=W%2?g:"#36e6ff";if(S(yt,vt,[ee(at+.28)*7.76,K,ie(at+.28)*7.76],.064),b(yt,et*5.92,K*.9,ot*5.92,.21,.45,.21),O){let _t=at+1.43;S(m,[et*2,K*.32,ot*2],[ee(_t)*2.58,K*.73,ie(_t)*2.58],.123),S("#8dfdff",[et*6.55,1,ot*6.55],[et*2.4,K*.5,ot*2.4],.054)}})},E=1.32*z;B(0,0,E,7.8,!0),U(O?6:o?3:2,(X,Z,K)=>{let tt=E*(.3+.13*(K%3)),H=O?8:5.38;if(B(X*H,Z*H,tt,O?4:2.85,!1),O){let j=(K+.5)*vn/3+1,et=[ee(j)*7,tt*.86,ie(j)*7];S(g,[X*H,tt,Z*H],et,.068),S(g,et,[ee(j+.524)*H,E*(.3+.13*((K+1)%3)),ie(j+.524)*H],.068)}},1),I(5.83);break}case"thal":{let B=function(X,Z,K,tt,H){if(_(X,Z,[[0,tt],[1,tt,"#fa6232"],[2,tt*.95,h],[K*.47,tt*.66,"#173a51"],[K*.59,tt*.57,h],[K*.61,tt*.61,d],[K*.86,tt*.33,h],[K,tt*.22,u],[K+.5,0,m]],H,.106),o&&H>8)for(let j=1;j<=3;j++)U(O?9:3,(et,ot,W)=>{let at=K*.23*j,pt=tt*(1-.19*j),vt=W%2?g:y;b("#2181c5",et*pt,at,ot*pt,pt*.56,pt*.43,pt*.56),b(vt,et*pt*1.47,at+.11,ot*pt*1.47,.34,.33,.34)},j*1.1)},E=z*1.42;B(0,-1,E,5.43,k);for(let X of V)B(X*5.34,-2,E*(.6+.19*X),2.93,7);if(o&&U(O?30:14,(X,Z,K,tt)=>{if(Z>.93)return;let H=X*7.26,j=Z*7.26,et=2.45+1.84*ee(K*1.74);S("#f2d9bb",[H,0,j],[H+.39,et,j],.08),S("#f2d9bb",[H+.39,et,j],[H+.18,et+.58,j+.2],.08),b("#ff455d",H+.18,et+.57,j+.2,.28,.54,.28)}),I(5.12),O)for(let X=0;X<3;X++)w(g,0,E+X*1.35,0,3+X*1.5,3+X*1.5,.067,0,1.43);break}case"arb":{let E=z+4;_(0,0,[[.32,7.7],[2,6.64,m],[6,5.71,"#33415b"],[E*.8,1.76,h],[E,0,d]],k);let B=O?18:o?9:5;U(B,(X,Z,K)=>{let tt=E*(K%2?.92:1.4),H=[6.92*X,1,6.92*Z],j=[4.81*X,tt*.63,4.81*Z],et=[6.09*X,tt,6.09*Z],ot=[j[0]-Z*1.11,j[1],j[2]+X*1.11],W=[j[0]+Z*1.11,j[1],j[2]-X*1.11];A("#29334b",H,ot,W),A("#596889",ot,W,et),S(m,H,j,.104),S(m,j,et,.095),o&&(S("#59cfff",[H[0],2,H[2]],ot,.06),b(y,...j,.28,.57,.28))},vn/B),I(7.17),p(o?"round":"ball",g,0,E,0,3.96,3.96,3.96);for(let X of V)M(E,5.11+X*.55,"#15283a",h,-.18,.18,.21,ln-.4,O?30:14,2,.65*X,o?g:!1);O&&U(6,(X,Z,K)=>{_(8.19*X,8.19*Z,[[1,1.4],[11,.78,h],[12,1.1,m],[12.4,.93,g],[18,0,"#354466"]],6)},vn/6);break}case"rem":{let E=z*.78;_(0,0,[[.5,6],[E*.49,7.47,"#363645",-.3,0,.86],[E*.78,7.26,d,.55,0,.9],[E*1.19,6.38,u,-.87],[E*1.49,4.58,"#484253",.46],[E*1.62,0,h,2]],k,.143),o&&U(O?18:9,(X,Z,K,tt)=>{let H=[X*7.66,1,Z*7.66],j=[X*8.2,E*.68,Z*8.2],et=[X*5.3+.3,E*1.44,Z*5.3];S(m,H,j,.046),S(m,j,et,.054),S(m,j,[ee(tt+ln/(O?18:9))*8.2,E*.68,ie(tt+ln/(O?18:9))*8.2],.057),b(g,...j,.176,.19,.176),b(h,6*X,E*(.69+.38*ee(K*5)),6*Z,1.23,1.76,1.47)});let B=E*1.05+1.33;if(b(h,0,B,6.31,3.01,3.05,1.42),b("#e71c1b",0,B,7.28,2.26,2.24,.93),b(g,0,B,7.94,1.4,1.33,.53),w(m,0,B,7.42,2.66,2.66,.19),I(7.84),O)for(let X=0;X<9;X++)for(let Z=0;Z<3;Z++){let K=X*1.26,tt=Z*1.65,H=22+X*.72+Z*1.21;b(h,K,H,tt,.76,.5,.62),b(g,K,H,tt+.52,.19);for(let j of V)S(d,[K,H,tt],[K-.48,H-.58,tt+j*.91],.063)}break}case"choir":{let E=z*.47;_(0,0,[[.5,7.56],[E,7.91,u],[E+2,7.26,d],[E+4.34,5.25,"#639dff"],[E+5.56,0,x]],k),I(8);let B=O?9:o?5:3;for(let X=0;X<B;X++){let Z=X*vn/B,K=z*(.73+.32*ie(X*2.44+L)),tt=6.93,H=.39*ee(X*1.65+L),j=(W,at)=>[tt*ie(W)*ie(Z)+at*ee(Z),E+K*ee(W),-tt*ie(W)*ee(Z)+at*ie(Z)],et=O?32:o?12:8,ot;for(let W=0;W<=et;W++){let at=W*vn/et,pt=K*ee(at)*H,vt=j(at,pt);W&&S(X%2?g:y,ot,vt,O?.21:.11),o&&W%3===0&&b(g,...vt,.19),W&&o&&S("#69beff",j(at-vn/et,pt-.45*ie(at*11)),j(at,pt+.45*ie(at*11)),.06),ot=vt}}if(O){p("round",y,0,E+6,0,1.84,1.94,1.84);for(let X=0;X<7;X++){let Z;for(let K=0;K<29;K++){let tt=K*.39,H=K*.19+X*ln/7,j=[tt*ee(H),E+6+tt*ie(H),2*ee(K*.41)];K&&S(X%2?g:y,Z,j,.081),Z=j}}}break}case"arch":{F(5.03);let E=z+2,B=7.51;O&&(w(y,0,8,0,4,4,.21,0,1.54),U(7,(Z,K)=>S("#83b7ff",[Z*4,8,K*4],[Z*1.6,E-6,K*1.6],.067))),p(o?"round":"ball",y,0,E,0,3.78,3.78,3.78);let X=O?36:o?12:8;for(let Z=0;Z<(o?2:1);Z++){let K=B-1.77*Z,tt=Z?"#ba4327":"#631f23",H=.81-Z*.39,j=Z?.61:.32;M(E,K,tt,Z?"#ea7632":"#461629",-1.52,1.52,H,ln-H,X,O?12:o?7:4,j,o?y:!1);for(let et of V)M(E,K,tt,m,et*H*.85,et*1.52,-H,H,O?9:4,O?4:2,j)}w(m,0,E,0,8.92,8.92,.18,.18,1.33),o&&w("#80deff",0,E,0,8.47,8.47,.074,.18,1.33),O&&(w(h,0,E+5,0,11,11,.61,0,1.48,ln,48),w(y,0,E+5,0,11,11,.12,0,1.45,ln,48),U(16,(Z,K)=>S(m,[Z*7,E+1,K*7],[Z*11,E+5,K*11],.079)));break}}}function wh(i,t,e,n,s){i.blocks.push([e,s,23]),ml(i,t,e,n,s,0,2.6,!0,!0,"heart")}var{sin:Xt,cos:pe,PI:hs,hypot:mg,min:gg,max:T2}=Math,yn=hs*2,xg={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function Th(i,t,e){let n,s,r=-20,a=0,o=(l,c,f,d)=>{let h=c?.alien&&c.sites.find(p=>p.kind==="farm"),u=h?mg(f-c.x-h.x,d-c.y-h.z):1/0;if(s&&(c!==n||u>360)&&(i.remove(s.root),s.root.traverse(p=>{p.geometry&&p.geometry.dispose()}),n=s=null),u>360)return"";s||(n=c,r=-20,s=_g(t,c.alien),s.root.position.set(c.x+h.x,e(c,h.x,h.z),c.y+h.z),i.add(s.root)),a=l;let m=l-r,x=m>=0&&m<6,g=x?m/6:l%18/18;return s.tick(g,l,x?Xt(hs*g):0),u<94?xg[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function _g(i,t){let e=new de,n=new i,s=new i,r=new i,[a,o,l,c,f]=Ir(t),d=new Vt(f).multiplyScalar(2.8),h=new Vt("#ffbb48").multiplyScalar(2.5),u=new Vt("#48ebff").multiplyScalar(2.6),m=(w,_,M,P,O,C,L=C,z=C)=>w.part("round",_,M,P,O,C,L,z),x=(w,_,M,P,O,C,L,z,k=0)=>w.part("box",_,M,P,O,C,L,z,k);function g(w,_,M,P,O=40){for(let C=0;C<O;C++){let L=yn*C/O,z=yn*(C+1)/O;w.tri(M(L,-P),M(L,P),M(z,P),_),w.tri(M(L,-P),M(z,P),M(z,-P),_)}}let p=(w,_,M,P,O=M)=>g(w,_,(C,L)=>[(M+L)*pe(C),P+(O+L)*Xt(C),0],.31),T=(w,_,M,P)=>g(w,_,(O,C)=>[(M+C)*pe(O),P,(M+C)*Xt(O)],.48),R=w=>{let _=w.finish();return _.castShadow=!1,e.add(_),_},b=(w,_,M,P,O=1)=>{w.position.set(_,M,P),w.scale.setScalar(O)},A;for(let w of[-1,1])for(let _ of[-16,18]){let M=w*17;n.part("cylinder",o,M,1,_,3,4,3);for(let P=0;P<6;P++){let O=yn*P/6,C=pe(O),L=Xt(O);n.bar(a,[M+3.2*C,.25,_+3.2*L],[M+1.48*C,4.4,_+1.48*L],.29),n.bar(c,[M+1.48*C,4.4,_+1.48*L],[M+.43*C,6.2,_+.43*L],.11)}n.part("cylinder",c,M,3,_,3.3,.7,3.3),m(n,d,M,4.2,_,1.25,1.8,1.25)}switch(t){case"velshari":for(let w of[18.7,19.4,19.7])g(s,w>19?u:c,(_,M)=>[(w+M)*pe(_),(w+M)*Xt(_)*.68,.38*Xt(6*_)],.068,88);p(s,u,19,0,11),p(s,c,18.4,0,10.5);for(let w=0;w<12;w++){let _=w*yn/12;s.bar(c,[0,0,5],[19*pe(_),11*Xt(_),0],.09)}m(s,c,0,0,5,6,1.8,2.8);for(let w=-2;w<=2;w++)x(s,l,2*w,.6,7,1.6,1.7,1.5);r.part("cone",u,0,0,0,2.2,6,2.2),A=(w,_,M,P,O)=>{b(w,6*Xt(M*yn),22+3*Xt(P),-2,1+.25*O),w.rotation.y=.63*Xt(M*yn),b(_,0,9,13,1+.5*O),_.rotation.y=P};break;case"lumen":for(let w=0;w<16;w++){let _=w*yn/16;s.bar(c,[0,0,0],[10*pe(_),4,10*Xt(_)],.059),s.bar(a,[0,7,0],[10*pe(_),4,10*Xt(_)],.079)}for(let w=-5;w<=5;w++){let _=(M,P)=>[M*2,P+M*M*.15,pe(M*.3)*3];s.tri(_(w,0),_(w+1,0),[0,9,0],w%2?a:"#fffce9"),m(r,w%2?h:d,2*w,1.7*pe(w),0,1.15),w<5&&r.bar(c,[2*w,1.7*pe(w),0],[2*w+2,1.7*pe(w+1),0],.2)}for(let w of[-1,1])m(s,c,4*w,-1,0,1.9,2.6,1.9);A=(w,_,M,P,O)=>{b(w,0,14+23*M*M,-3,1-.64*M**8),w.rotation.z=.16*Xt(P),b(_,0,8,3,1+.2*O),_.rotation.y=.22*Xt(P)};break;case"stone":for(let w of[-1,1]){for(let _=0;_<10;_++){let M=-15+_*3,P=6+(M+16)*24/29;n.bar(l,[M,0,w*2],[M,P,w*2],.31),n.bar(c,[M,P-1,w*2],[M+3,0,w*2],.13)}n.bar(o,[-16,6,w*2],[13,30,w*2],1);for(let _=0;_<12;_++)m(n,u,-16+2.6*_,6.8+2.15*_,w*2,.57);n.bar(c,[w*13,0,0],[w*13,18+w*10.76,0],1.1)}m(s,h,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let w=0;w<6;w++)r.part("cone",u,pe(w)*3,1,Xt(w)*3,1.7,6+w%3,1.7);A=(w,_,M,P,O)=>{let C=M*M;b(w,-16+50*C,7+41.38*C,0,1-C**6),w.rotation.z=.692,b(_,12,6,11,1+.23*O),_.rotation.y=P*.4};break;case"myco":for(let w=0;w<12;w++){let _=14*pe(w*2.4),M=10*Xt(w*2.4);for(let P=0;P<5;P++){let O=C=>[_*C/5,.45+.23*Xt(C*1.7+w),M*C/5+Xt(C*1.6+w)];s.bar(c,O(P),O(P+1),.12),s.bar(d,O(P),[O(P)[0]+Xt(P),.4,O(P)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[_,1,M],.28),s.bar(a,[_,0,M],[_,5+w%4,M],.5),m(s,w%2?l:d,_,5+w%4,M,2.2,1.2,2.2),r.part("ball",d,.6*_,w,.6*M,.42,.6,.42)}for(let w of[-1,1])m(n,c,w*3,4,0,3,4,5);A=(w,_,M,P,O)=>{b(w,0,.4,0,.2+.85*Xt(hs*M)),b(_,0,6+M*17,0,1+.3*O),_.rotation.y=P};break;case"thal":for(let w=0;w<3;w++){let _=w*yn/3;n.bar(l,[pe(_)*7,0,Xt(_)*7],[pe(_)*4,11,Xt(_)*4],.9)}for(let w=0;w<8;w++)g(n,w%2?u:c,(_,M)=>[(5.4+M)*pe(_)*pe(w*.39),12+(5.4+M)*Xt(_),(5.4+M)*pe(_)*Xt(w*.39)],.063);m(n,l,0,12,0,5),p(n,d,5.6,12);for(let w of[s,r])p(w,u,14,0),T(w,d,14,0);A=(w,_,M,P,O)=>{for(let[C,L]of[[w,0],[_,.5]]){let z=(3*M+L)%1;b(C,0,12,3+15*z,.19+z),C.rotation.y=.36*Xt(P)}};break;case"skaari":for(let w of[-1,1]){for(let _=-5;_<=5;_++){let M=3.16-.043*_*_;x(s,_===-2?"#be3737":"#8a99ba",_*1.9,0,M*w,1.76,2.52,.52),x(s,u,_*1.9,.55,(M+.3)*w,.72,.21,.16)}for(let _=0;_<4;_++)s.part("cone",_%2?h:"#d05531",-11-_,0,w*2,1-.21*_,1.2,1-.21*_)}m(s,o,0,0,0,13,2.4,3),x(s,c,-2,1,0,13,2,6),x(s,u,1,2,2,26,.56,.7);for(let w of[-1,1])s.tri([7,0,0],[-11,0,10*w],[-6,0,0],a),m(s,h,-11,0,w*2,3,1,1);m(r,u,0,0,0,5,.47,.47),A=(w,_,M,P,O)=>{let C=50*M-25;b(w,C,22+2*Xt(P),0),w.rotation.x=.3*Xt(P),b(_,C+14+33*M,24+2*Xt(P),2,M<.6?1:.04)};break;case"arb":for(let w=0;w<8;w++)g(r,w%2?h:c,(_,M)=>[(5.35+w*.43+M)*pe(_),.16*Xt(4*_+w),(5.35+w*.43+M)*Xt(_)],.114,68);p(n,h,5.33,18),m(n,"#09061d",0,18,0,5.1);for(let w=0;w<6;w++){let _=w*yn/6;x(s,o,13*pe(_),13*Xt(_),0,3.6,3.6,3.6),x(s,d,13*pe(_),13*Xt(_),1.9,2,.61,.34)}p(s,d,13,0),T(r,h,8,0),T(r,d,6.2,0),A=(w,_,M,P,O)=>{b(w,0,18,0,1-.27*O),w.rotation.z=M*yn,b(_,0,18,0),_.rotation.set(.32,0,P*.46)};break;case"rem":for(let w=0;w<18;w++){let _=w*yn/18;x(s,o,4*pe(_),2*Xt(_*3),4*Xt(_),2,3,2,_),m(r,d,8*pe(_),3*Xt(_*3),8*Xt(_),.55)}for(let w of[-1,1])for(let _=-1;_<=1;_++)s.bar(a,[3*w,0,_*2],[w*8,-4,_*6],.48),s.bar(o,[w*8,-4,_*6],[w*9,-9,_*7],.39);for(let w=-4;w<=4;w++)for(let _=-2;_<=2;_++)w*w+_*_<18&&x(s,(w+_)%4?"#576477":d,w*.93,_*.97,4.4-.088*w*w,.81,.86,.62);m(s,d,0,1,5,1.4),A=(w,_,M,P,O)=>{b(w,0,10+M**4*24,0,gg(1,.12+2*M)),b(_,0,12,0,1.7-M),_.rotation.y=P*2,w.rotation.y=.41*Xt(P)};break;case"choir":for(let w=0;w<9;w++)g(s,w%3?"#ff721c":h,(_,M)=>[(8+w*.67+M)*pe(_),(7+.58*w+M)*Xt(_)+.5*Xt(6*_+w*.41),Xt(_*2+w*.53)*5],.12,72);m(n,h,0,16,0,6.8);for(let w=-4;w<=4;w++)x(n,l,4*w,29-w*w*.28,-3,3.1,4,1,.15*w);for(let w of[-1,1])g(s,h,(_,M)=>[12*pe(_)+M,8*Xt(_)+2*Xt(6*_+w)+M,2*pe(6*_+w)],.45,84);m(r,u,0,0,0,1.7),A=(w,_,M,P,O)=>{b(w,0,18,0,1+.41*O),w.rotation.z=P*.34,b(_,12*pe(M*yn),18+9*Xt(M*yn),3)};break;case"arch":for(let w=0;w<6;w++){let _=M=>[pe(M*hs/3)*4,0,Xt(M*hs/3)*4];s.tri(_(w),_(w+1),[0,8,0],w%2?c:h),s.tri(_(w+1),_(w),[0,-8,0],w%2?"#dc8030":h),m(r,w%2?f:u,12*pe(w*hs/3),12*Xt(w*hs/3),0,1.3)}for(let w=0;w<3;w++){let _=w*1.047;g(r,h,(M,P)=>[(13+P)*pe(M),(13+P)*Xt(M)*pe(_),(13+P)*Xt(M)*Xt(_)],.097,64)}p(r,d,12,0),T(r,c,15,0),A=(w,_,M,P,O)=>{b(w,0,17+2*Xt(P),0,1+.28*O),w.rotation.y=P,b(_,0,17,0),_.rotation.set(.3,M*yn,P*.27)};break}R(n);let v=R(s),S=R(r);return{root:e,tick:(w,_,M)=>A(v,S,w,_,M)}}var{sin:be,cos:Re,PI:gl}=Math,Un=2*gl,ri="#161431",Ks="#334563",jn="#fff1c1",Nn="#edac39",oi="#ffe890",hn="#4feafe",qo="#fe4654";var Fn=[-1,1];function Eh(i,t,e,n="balanced"){let s=new i,r=new de,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,f=t*2.4,d=[];function h(C=0,L=0,z=0){for(;d.length<s.p.length;)d.push(C,L,z)}let u=(C,L,z,k,V,N=V,D=V)=>s.part("ball",C,L,z,k,V,N,D),m=(C,L,z,k,V,N=V,D=V)=>s.part(o?"ball":"round",C,L,z,k,V,N,D);function x(C,L,z,k,V=k,N=c){let D=new nt(...L),y=new nt(...z).sub(D).normalize(),U=new nt().crossVectors(y,Math.abs(y.y)>.88?new nt(1,0,0):new nt(0,1,0)).normalize(),I=new nt().crossVectors(y,U),F=(X,Z,K)=>X.map((tt,H)=>tt+K*(U.getComponent(H)*Re(Z)+I.getComponent(H)*be(Z))),E=F(L,0,k),B=F(z,0,V);for(let X=1;X<=N;X++){let Z=F(L,X*Un/N,k),K=F(z,X*Un/N,V);s.tri(E,B,Z,C),s.tri(B,K,Z,C),E=Z,B=K}}function g(C,L,z,k=z,V=4){for(let N=1;N<L.length;N++){let D=(k-z)/(L.length-1);x(C,L[N-1],L[N],z+(N-1)*D,z+N*D,V)}}function p(C,L,z=.04,k=o?14:24){for(let V=0;V<k;V++){let N=V*Un/k,D=(V+1)*Un/k;s.tri(L(N,-z),L(N,z),L(D,z),C),s.tri(L(N,-z),L(D,z),L(D,-z),C)}}function T(C,L,z,k){u(ri,C,L,z,k,k*1.26,k),u("#ffb243",C*1.055,L,z+k*.36,k*.82,k*.94,k*.84),u(ri,C*1.09,L,z+k,.38*k,.81*k,.36*k),u(jn,C*1.11,L+.39*k,z+1.19*k,.24*k),h(3,L,.18)}let R=[];function b(C,L,z=c+2,k=!1){let V,N=new nt(1,0,0),D=L.map(([y,U,I])=>new nt(y,U,I));for(let y=0;y<L.length;y++){let[U,I,F,E,B=E,X=C]=L[y],Z=k?new nt(0,1,0):D[Math.min(L.length-1,y+1)].clone().sub(D[Math.max(0,y-1)]).normalize();N.addScaledVector(Z,-N.dot(Z)),N.lengthSq()<.001&&N.set(0,0,1).cross(Z),N.normalize();let K=new nt().crossVectors(Z,N),tt=L[Math.max(0,y-1)],H=L[Math.min(L.length-1,y+1)],j=D[Math.max(0,y-1)].distanceTo(D[Math.min(L.length-1,y+1)])||1,et=(H[3]-tt[3])/j,ot=[];for(let W=0;W<z;W++){let at=Un*W/z,pt=Re(at),vt=be(at),mt=D[y].clone().addScaledVector(N,pt*E).addScaledVector(K,vt*B),yt=N.clone().multiplyScalar(pt).addScaledVector(K,vt*E/Math.max(B,.001)).addScaledVector(Z,-et).normalize();ot.push({p:mt.toArray(),normal:yt})}if(V){let pt=function(vt,mt,yt){s.tri(vt.p,mt.p,yt.p,X);for(let{normal:_t}of[vt,mt,yt])at.push(_t.x,_t.y,_t.z)},W=s.p.length,at=[];for(let vt=0;vt<z;vt++){let mt=(vt+1)%z;L[y-1][3]&&pt(V[vt],V[mt],ot[vt]),E&&pt(V[mt],ot[mt],ot[vt])}R.push([W,at])}V=ot}}function A(C,L,z,k,V,N=0,D=Nn){let y=(E,B)=>L.map((X,Z)=>X+(z[Z]-X)*E+(Z===1?V*4*E*(1-E):0)+(Z===N?B*k:0)),U=L,I=L,F=L;for(let E=1;E<=4;E++){let B=E/4,X=be(B*gl),Z=y(B,X),K=y(B,0),tt=y(B,-X);K[2]+=.042*X,E>1&&(s.tri(U,I,K,C),s.tri(I,F,K,D)),E<4&&(s.tri(U,K,Z,C),s.tri(K,F,tt,D)),U=Z,I=K,F=tt}}let v=0;if(a==="velshari"||a==="skaari"){let C=a==="velshari",L=C?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],z=C?"#301559":"#151222",k=C?"#b495fc":"#c68644",V=["#f4432f","#fc5b1a","#b92443"][t%3],N=o?7:l?14:10;b(L,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let D=C?2.08:2.29;b(C?L:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,D-.21,.292],[0,5.7,D,.34]],N);for(let y=0;y<7;y++){let U=3.55+y*.286,I=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][y];b(C?Nn:k,[[0,U+.01,I-.18,.213,.14],[0,U,I,.187,.081],[0,U+.076,I+.045,.133,.046],[0,U+.14,I+.037,0]],5)}b(L,[[0,5.65,D-.58,0],[0,5.73,D-.34,.37,.34],[0,5.76,D,.473,.44],[0,5.72,D+.36,.38,.34],[0,5.61,D+.63,.18,.21],[0,5.58,D+.72,0]],N),b("#b58253",[[0,5.71,D+.29,.36,.23],[0,5.64,D+.63,.31,.212],[0,5.54,D+1.02,.221,.153],[0,5.45,D+1.34,.112,.103],[0,5.35,D+1.41,.068,.096,z],[0,5.14,D+1.45,0,0,z]],8),b(C?z:"#502526",[[0,5.51,D+.28,.32,.16],[0,5.42,D+.65,.3,.105],[0,5.365,D+1.08,.218,.085],[0,5.39,D+1.39,0]],6);for(let y=0;y<6;y++){let U=(C?-.52:.09)+y*(C?.255:.184),I=[(y%2-.5)*.54,5.82+1.73*be(U),D-.24-1.92*Re(U)];A(V,[0,5.81,D-.23],I,.125,.066,1,C?Nn:"#8c2617"),A(Nn,[0,5.91,D-.23],I,.095,.04,0,V)}if(C)u(Nn,0,3.08,1.6,.3,.41,.17),h(),u(hn,0,3.08,1.69,.23,.321,.16),h(0,0,1.25);else{b(L,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let y=0;y<13;y++){let U=1.01-y*.39,I=1.15-y*.053;A(k,[0,3.28,U],[0,3.41+I,U-.45],.128,.09,1,z),y>3&&x(z,[0,3.02+y*.018,U],[0,3.03+y*.018,U-.084],.585-(y-4)*.051)}}h();for(let y of Fn){T(y*.414,5.86,D+.12,.142);for(let I=0;I<4;I++)A(C?"#3264aa":z,[y*.48,5.85,D],[y*.54,5.9-I*.214,D-.87+.097*I],.066,.02,1,C?hn:k);for(let I=0;I<(C?7:17);I++){let F=I/(C?7:17),E=1.34-F*(C?1.6:4.3),B=C?4.37-.85*F:5.73-3.4*F;A(C?"#9e2642":I%2?"#5b3b37":"#cc9063",[y*(.19+.29*F),3.28,E],[y*(.41+.27*F),B,E-1.26],.161,.23,1,I%2?z:k),C||(A(Ks,[y*.45,3.43,E],[y*(.98-.46*F),B-.8,E-1.68],.214,.213,1,I%3?z:"#b88057"),A("#4279a7",[y*.65,3.32,E],[y*(1.16-.51*F),B-1.42,E-2.11],.198,.12,1,I%2?z:"#75423a"))}if(C&&m("#5f317b",y*.58,3.46,1.14,.281,.283,.324),g(z,[[y*.44,5.99,D-.08],[y*.51,6.04,D+.23],[y*.46,5.98,D+.42]],.056,.025),!C){for(let I=0;I<4;I++)x(jn,[y*(.32-.023*I),5.49,D+.45+.126*I],[y*(.31-.023*I),5.32,D+.5+.126*I],.061,0,3);m(Ks,y*.67,3.37,.67,.34,.46,.46),u("#778bb4",y*.81,3.48,.64,.25,.37,.38),g(z,[[y*.14,3.51,-.51],[y*.77,3.22,-.51],[y*.7,2.73,-.51],[y*.23,2.39,-.51]],.09);for(let I=0;I<3;I++)p(Nn,(F,E)=>[y*.784,3.13+(.094+E)*be(F),-.74-I*.245+(.094+E)*Re(F)],.033,10)}if(g(C?Nn:z,[[0,3,1.58],[y*.58,3.55,1],[y*.68,3.35,.55],[y*.77,3.01,.44],[y*.6,2.61,.6],[0,2.41,.84]],C?.046:.093),h(),C)for(let I=0;I<(o?8:19);I++)u([hn,"#f682ce",oi][I%3],y*(.764-.016*(I%7-2)**2),3+.24*be(I*7),.54-I%7*.286,.051+.025*be(I+1));h(0,0,.73);for(let I of C?[-1,1]:[-1]){let F=C?I*1.12:-.27,E=[y*.66,.148,F-.14];b(L,[[y*.48,2.96,F,C?.292:.428],[y*.58,2.63,F+.064,C?.339:.485],[y*.62,2.24,F+.29,C?.22:.364],[y*.67,1.81,F+.36,C?.158:.216],[y*.69,1.39,F+.11,.142,.14,z],[y*.7,1.02,F-.21,.1],[y*.69,.79,F-.29,.108],[...E,.095]],c+1);for(let B=0;B<5;B++){let X=B*.139;A(C?"#50357d":"#275983",[y*(C?.819:.93),2.948-X,F+X*.4],[y*(C?.85:1.04),2.681-X,F-.722+X*.557],.119,.082,1,B%2?z:k)}u(z,...E,.131,.135,.218);for(let B=-1;B<=1;B++)b(C?z:jn,[[...E,.094],[E[0]+B*.16,.133,F+.105,.068],[E[0]+B*.293,.051,F+.39,0]],4);C||b(ri,[[...E,.083],[y*.49,.32,F-.04,.131],[y*.48,.49,F+.124,.09],[y*.5,.41,F+.31,0]],5),h(y*I,2.66)}let U=[y*1.09,2.62+y*(C?.1:.266),2.53];b(L,[[y*.45,3.38,1.31,.251],[y*.72,3.11,1.61,.169],[y*1.04,2.98,1.78,.19],[...U,.082]],6);for(let I=0;I<5;I++){let F=I*.185;A(C?"#345594":"#30638c",[y*1.166,2.96-.236*F,1.79+F],[y*1.309,2.79-.323*F,.946+F*1.64],.146,.069,1,I%2?z:k)}for(let I=-1;I<=1;I++){let F=U[0]+I*.164,E=U[1]+I*.128;b("#29172a",[[...U,.084],[F,E-.15,2.69,.081],[F,E-.43,2.76,.06],[F,E-.6,2.66,.046],[F,E-.54,2.42,0]],5)}h(C?y*2:0,3.6)}for(let y=-2;y<=2;y++){let U=[0,2.97,C?-1.54:-4.21],I=[y*.472,C?1.38+.48*y:1.81+y*.234,(C?-4.73:-5.85)+y*y*.194],F=C?["#382746","#a03959","#504688","#447dbc","#214b72"][y+2]:z;if(A(F,U,I,C?.158:.074,C?.469:.06,1,C?z:"#ab7252"),A(F,U,I,C?.19:.113,C?.469:.06,0,C?z:"#ab7252"),C){u(Nn,...I,.071,.098,.064);for(let E of Fn)u("#16b7b4",I[0]+E*.074,I[1],I[2],.063,.071,.067)}}h(7)}else if(a==="lumen"||a==="myco"){let C=a==="lumen",L=C?5:5.8,z=C?2.01:2.86,k=C?1.55:1.05,V=C?"#ffab2d":"#ff84b2",N=C?"#508ee1":"#7245ee",D=C?"#142e64":"#481267",y=C?"#6dbaff":"#ef72f8",U=(E,B,X)=>[B*Re(E),X,B*be(E)],I=o?12:l?24:18;v=C?.22:0;let F=[[0,L+k,y],[.31,L+.96*k,N],[.59,L+.81*k,N],[.83,L+.56*k,D],[.97,L+.27*k,D],[1,L,D],[.99,L-.064,y],[.76,L-.19,N],[.44,L-.45,V],[.21,L-.55,jn],[0,L-.63,V]];b(D,F.reverse().map(([E,B,X])=>[0,B,0,E*z,E*z,X]),I,!0),h(0,0,.28),p(y,(E,B)=>U(E,z+.018,L+B),.038,32),m(V,0,L-.51,0,.577,.36,.577),h(0,0,.92),C&&(b(V,[[0,L-.97,0,0],[0,L-.799,0,.565,.565,jn],[0,L-.599,0,1.083],[0,L-.326,0,1.552],[0,L-.14,0,1.764]],I,!0),h(0,0,1.04));for(let E=0;E<I;E++){let B=Un*E/I,X=Un/I;if(C){let K=(tt,H)=>U(B+H*X,1.037*z*be(.265+tt*.412),L+1.036*k*Re(.265+tt*.412));for(let tt=0;tt<3;tt++){let H=.5*(tt%2);g("#c38b60",[K(tt,H),K(tt+.34,H),K(tt+1,H+.5)],.018,.017,3),x("#c38b60",K(tt+.34,H),K(tt+1,H-.5),.017,.017,3)}h(0,0,.31)}let Z=U(B,z*.59,L-(C?.61:.44));if(g(C?"#704023":"#271032",[[0,L-(C?.96:.71),0],U(B,.49,L-(C?.846:.68)),Z,U(B-.134,z,L-.04)],.092,.022,4),x(D,Z,U(B+.134,z,L-.04),.041,.026,4),h(),u(C?oi:hn,...U(B,z*.85,L-.26),.069),u(jn,...Z,.061),h(0,0,1.12),C){let K=E%2===0,tt=o?8:14,H=j=>U(B+(K?1:-1)*j*.39,1.45-j/tt*.98+.22*be(j*.79),L-.22-j/tt*(3.5+.65*Re(4*B)));if(o&&!K)continue;for(let j=0;j<tt;j++)x(K?Nn:oi,H(j),H(j+1),.022,.018,3),j%4===1&&u(oi,...H(j),.047);u(jn,...H(tt),.074),h(6,B,.63)}else{let K=[U(B,1.69,.045),U(B,.81,.59),U(B+.31,.42,1.26),U(B+.7,.37,2.49),U(B+.71,.55,3.89),Z];b(E%3?D:"#752b72",K.map((tt,H)=>[...tt,[.04,.24,.19,.15,.114,.064][H]]),4),g("#391548",[K[4],U(B+.53,1.15,4.41),U(B+.44,2.29,5.63)],.085,.023,3),h();for(let tt=0;tt<4;tt++)u(tt%2?hn:y,...U(B+.37,.45+.26*Re(tt*2),1.91+tt*.92+be(B*3)),.058);h(0,0,.87)}}if(C){for(let E=0;E<3;E++)p(E===0?oi:Nn,(B,X)=>U(B,1.14-E*.24+X,4.54-E*.24),.044);x(oi,[0,4.52,0],[0,1.35,0],.046,.013);for(let E=0;E<5;E++)u(jn,0,4.19-E*.66,0,.126,.174,.126);h(0,0,.74)}else{b(D,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let E=0;E<6;E++){let B=E*Un/6,X=1.11*Re(B),Z=1.11*be(B),K=.53+.7*(E%2);b(D,[[X,.03,Z,.134],[X,K,Z,.058],[X,K+.12,Z,.54,.54,N],[X,K+.25,Z,.396],[X,K+.354,Z,0]],7)}h(),p(y,(E,B)=>U(E,3.09+B,6.13+.39*Re(E)),.022,36),h(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let D=function(I,F,E,B,X,Z,K){let tt=(ot,W,at)=>[I+ot*X*Re(B)+W*Z*be(B),F-ot*X*be(B)+W*Z*Re(B),E+at*K],H=tt(0,.48,-1.1),j=tt(0,.63,-.18),et=tt(0,0,1);for(let ot of Fn){let W=tt(ot,.09,.33),at=tt(ot*.92,.28,-.42),pt=tt(ot*.9,-.11,-.43);s.tri(et,W,j,ot===1?z:L),s.tri(W,at,j,ot===1?z:k),s.tri(j,at,H,z),s.tri(W,at,pt,L),s.tri(at,pt,H,ri)}},C=a==="stone",L=C?"#403736":"#171529",z=C?"#846957":"#464456",k=C?"#c69866":"#838999",V=C?hn:qo,N=C?2.08:3.92,y=C?1.51:1.14,U=C?1.04:.65;b(L,[[0,N,-2.15,0],[0,N,-1.39,y*.81,U*.68],[0,N,0,y,U],[0,N,1.04,y*.88,U*.85],[0,N,1.66,y*.48,U*.61],[0,N,1.82,0]],10);for(let I=-3;I<=3;I++){let F=I*.52,E=1-.047*I*I;for(let B=-4;B<=4;B++){if(!C&&B%2)continue;let X=B*.35+.106*(I%2);D(be(X)*y*E,N+Re(X)*E*U,I*.52,X,.36,.37,.54)}if(C){let B=N+U*E;x(z,[0,B,F],[0,B+.91-I*I*.053,F-.62],.26,0,5);for(let X of Fn)x(V,[X*.33,B,F],[X*.42,B+.41,F-.32],.096,0,4)}}h();for(let I of Fn)for(let F=-1;F<=1;F++){let E=[I*(C?1.59:2.84-.64*F*F),.075,F*(C?1.94:2.66)],B=[I*(C?1.44:1.98-.42*F*F),C?1.14:3.02,F*(C?1.45:1.96)],X=[I*.71,N-.27,F*.74],Z=[I*(C?1.37:1.49-.46*F*F),C?1.77:2.22,F*(C?1.32:1.58)],K=[I*(C?1.53:2.44-.55*F*F),C?.47:1.78,F*(C?1.64:2.31)];if(C){b(L,[[...X,.43],[...Z,.51],[...B,.352],[...K,.284],[...E,.338]],7);for(let[tt,H,j]of[Z,B,K])D(tt+I*.29,H,j,I*1.22,.464,.346,.454);for(let tt=-1;tt<=1;tt++)x(z,[E[0]+tt*.178,.19,E[2]],[E[0]+tt*.25,.046,E[2]+.53],.148,0,5)}else{x(L,X,Z,.233,.141),x(z,Z,B,.172,.119),b(Ks,[[...B,.1],[...B.map((tt,H)=>tt*.75+K[H]*.25),.224],[...K,.12],[...E,0]],6);for(let tt of[Z,B,K])u(L,...tt,.18);for(let tt of[Z,B])u(qo,tt[0]+I*.156,tt[1],tt[2],.058,.08,.08)}h(I*(F?1:-1),C?1.98:2.28)}if(C){b(L,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let I=0;I<4;I++)D(0,2.84-I*.24,1.46+I*.437,0,.49-I*.074,.39,.44),x(z,[0,2.84-I*.24,1.46+I*.437],[0,3.56-I*.37,1.05+I*.43],.184,0);for(let I of Fn){b(L,[[I*.29,2,1.86,.319],[I*.41,1.67,2.42,.201],[I*.36,1.19,2.75,.114],[I*.31,.89,2.74,0]],6);for(let F=0;F<3;F++)D(I*(.69-.087*F),2.43-F*.137,1.54+F*.309,I,.26,.31,.343);u(ri,I*.486,2.07,2.39,.141,.126,.243),h(),u(hn,I*.564,2.117,2.47,.081,.068,.124),h(0,0,.87)}}else{g(Ks,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let I of Fn)for(let F=0;F<3;F++){let E=I*(.784+F*.125),B=1.08-.51*F;u(Ks,E,N,B,.294),u(qo,E+I*.16,N,B+.138,.131)}x(Ks,[0,N,1.18],[0,N,1.87],.634,.53,12),x(ri,[0,N,1.85],[0,N,1.89],.48,.48,12),p(k,(I,F)=>[(.486+F)*Re(I),N+(.486+F)*be(I),1.89],.03),m("#680620",0,N,1.79,.491,.491,.261),h(),m(qo,0,N,1.98,.31,.31,.169),u(jn,0,N,2.13,.109),h(0,0,1.3)}}else if(a==="thal"){v=.16;let C=["#26285b","#343269","#263969"][t%3],L="#6c8ac9";b(C,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let z of Fn){for(let k=0;k<4;k++){let V=.179+k*.182;g(L,[[z*V,4.63-.378*V,1.13],[z*(V+.13),5.21-.543*V,.068],[z*(V+.24),5.58-.565*V,-.916],[z*(V+.059),5.22-.47*V,-1.84]],.041,.023,3),u(k%2?hn:"#f26eff",z*(V+.24),5.58-.565*V,-.916,.068)}h(0,0,.34),T(z*.549,4.03,1.207,.184),g(L,[[z*.18,3.95,1.539],[z*.664,4.19,1.23],[z*.945,4.26,.736]],.084,.044),h()}for(let z=0;z<8;z++){let k=z*Un/8+.34,V=1.83-1.41*be(k),N=2.76+.54*Re(k*2),D=(F,E,B=0)=>[F*Re(k+B),E,F*be(k+B)],y=[[0,3.69,0],D(.86,3.44),D(1.63,3.05,.132),D(N,2.01+.71*V,.21),D(N+.69,V+.62,.33),D(N+.77,V+.22,.47),D(N+.48,V,.59),D(N+.05,V+.21,.71),D(N-.16,V+.52,.74)],U=y.map((F,E)=>[...F,[.46,.42,.349,.248,.172,.125,.096,.058,0][E]]),I=[U[0],U[1]];for(let F=1;F<U.length-1;F++)for(let E of[.23,.77])I.push(U[F].map((B,X)=>B*(1-E)+U[F+1][X]*E));I.push(U.at(-1)),b(C,I,c+1);for(let F=1;F<7;F++){let[E,B,X]=y[F],Z=.387-.048*F;u("#d58668",E,B-Z,X,Z*.54,Z*.27,Z*.56),u(F%2?oi:hn,E+Z*.78*Re(k+.75),B+Z*.61,X+Z*.78*be(k+.75),.081-.007*F)}h(6,k,.23)}}else if(a==="arb"||a==="arch"){let C=a==="arb",L=C?"#878696":"#437abb",z=C?"#191933":"#275193",k=C?"#cb9754":"#8cefff",V=C?"#505775":"#508dd8";v=C?0:.147;let N=o?8:12;if(b(z,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),b(C?ri:L,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),b(L,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),b(C?V:k,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),C){b(z,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let D=0;D<12;D++){let y=D*Un/12;x(D%3===0?k:V,[1.049*Re(y),.124,.774*be(y)],[.553*Re(y),2.76,.425*be(y)],.034,.02,4)}}h(0,0,C?0:.33);for(let D of Fn){for(let I=0;I<5;I++){let F=4.35-.294*I;g(k,[[0,F-.24,.568-I*.036],[D*(.469-.056*I),F,.459-I*.032],[D*(.812-.09*I),F+.064,.104]],.029,.018,3)}if(g(C?Nn:hn,[[D*.627,4.47,.36],[D*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),C){for(let I=0;I<3;I++){let F=4.55-I*.306;b(I%2?ri:V,[[D*.392,F-.093,0,.26,.35],[D*.773,F,0,.274,.51],[D*1.052,F+.06,0,.178,.374],[D*1.31,F+.41,.06,0]],7),g(k,[[D*.391,F-.118,.26],[D*.76,F+.053,.51],[D*1.31,F+.41,.06]],.047,.012)}b(ri,[[D*.29,4.47,-.072,.332,.37],[D*.443,4.996,-.172,.151,.373],[D*.55,5.36,-.327,0]],6),g(k,[[D*.185,4.31,.471],[D*.405,4.88,.221],[D*.55,5.36,-.327]],.043,.024),g(k,[[D*.129,5.51,.53],[D*.398,5.77,.432],[D*.617,6.04,-.237]],.02,.063,4),u(V,D*.444,6.019,.058,.114,.262,.304),u("#131322",D*.236,5.892,.568,.207,.163,.121)}h(0,0,C?0:.71),u(C?oi:jn,D*.241,5.911,.671,C?.061:.101,.054,.041),h(3,5.911,1.23);let y=C?[D*1.546,2.798+.31*D,.751]:[D*1.996,2.671,.56],U=[D*1.224,3.269,.123];b(z,[[D*.738,4.31,0,.229],[D*.976,4.166,0,.298],[...U,.169],[...y.map((I,F)=>.58*I+.42*U[F]),C?.297:.207],[...y,.142]],7),C&&b(z,[[y[0],1.338,.619,.302,.155],[y[0],y[1],.734,.225]],7),g(k,[[D*.966,4.274,.237],[D*1.28,3.26,.303],[y[0],y[1],.93]],.028,.016),u(L,...y,.173,.234,.16);for(let I=-1;I<=2;I++){let[F,E,B]=y;b(L,[[F+.066*I,E-.061,B+.081,.045],[F+.093*I,E-.249,B+.15,.039],[F+.117*I,E-.33,B+.201,.021]],4)}if(h(0,0,C?0:.531),C){if(D===1){x(ri,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let I of Fn)b(k,[[1.55,4.666,.77,.061],[1.55+I*.319,5.066,.77,.083],[1.55+I*.217,5.466,.77,.067],[1.55+I*.386,5.917,.77,0]],5);h(),u(hn,1.55,5.218,.77,.136,.286,.136)}}else{b(z,[[D*.246,2.62,0,.271],[D*.334,2.18,0,.28],[D*.398,1.541,.12,.17],[D*.444,1.139,0,.204],[D*.516,.318,0,.111]],7),u(L,D*.514,.28,.114,.137,.127,.29),g(hn,[[D*.124,2.479,.221],[D*.51,1.51,.186],[D*.507,.379,.113]],.029,.016,3),h(D,2.59,.69);let I=(F,E)=>[(3.2+E)*Re(F),4.08+D*.946*Re(F)+.43*be(F),(2.95+E)*be(F)];p(Nn,I,.107,40),p("#74523e",(F,E)=>{let B=I(F,.104);return B[1]+=E,B},.096,40);for(let F=0;F<24;F++){let E=F*Un/24;u(hn,...I(E,.134),.052),F%2===0&&x(k,I(E,.106),I(E,-.274),.028,.018,3)}h(D*5,4.08,.29)}}for(let D=0;D<4;D++)u(hn,0,4.143-D*.458,.556-.032*D,.087,.172,.067);h(0,0,.92)}else if(a==="choir"){v=.224;for(let C of Fn){let L=(z,k)=>{let V=4.98*z+(C<0?gl:0);return[(3.48*z+k)*Re(V),3.79+(3.48*z+k)*be(V)*.79,.51*be(V*2)+.33]};for(let z=0;z<54;z++){let k=z/54,V=(z+1)/54,N=.225*(1-k*.83);s.tri(L(k,N),L(k,-N),L(V,N),"#ff8d2c"),s.tri(L(k,-N),L(V,-N),L(V,N),"#ffdf67")}}h(4,3.79,1.4),m(oi,0,3.79,0,.48),m(jn,0,3.79,.242,.313),h(0,0,1.73);for(let C of Fn){let L=o?8:l?18:14,z=o?30:48;for(let k=0;k<L;k++){let V=k%4===0?oi:C===1?hn:k%3===0?"#bc59fe":"#387cdf",N=(D,y)=>{let U=Un*k/L+D*(C===1?4.03:-2.94),I=.141+D*3.38+y;return[I*Re(U),3.79+I*be(U)*.864,I*.37*be(2*U+D*4)]};for(let D=0;D<z;D++){let y=D/z,U=(D+1)/z,I=(k%4===0?.072:.034)*(1-.68*y);s.tri(N(y,I),N(y,-I),N(U,I),V),s.tri(N(U,I),N(y,-I),N(U,-I),V),D%9===0&&u(V,...N(y,.04),.044)}}h(C*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);h();let S=s.finish(),w=S.material.clone();w.flatShading=!1;for(let[C,L]of R)S.geometry.attributes.normal.array.set(L,C);let _={value:0},M={value:0},P={value:0},O={value:0};return S.geometry.setAttribute("motion",new xe(d,3)),w.onBeforeCompile=C=>{Object.assign(C.uniforms,{stride:_,blink:M,gesture:P,clock:O,drift:{value:v},offset:{value:f}}),C.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+C.vertexShader.replace("#include <begin_vertex>",`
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
  `),C.fragmentShader=`varying float radiance;
`+C.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},S.material=w,S.castShadow=!1,r.add(S),r.userData={stride:_,gesture:P,clock:O,blink:M,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var Qs=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,f])=>({name:i,stone:new Vt(t),fog:new Vt(e),sky:new Vt(n),glow:new Vt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:f,power:Math.min(1,r+a)})),Pr=Qs[0],Ah=["104","405","210","540","012","074","620","746","081","502","018","041"],vg={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},xl=new Map;function yg(i,t,e){if(e===0||i===t)return Qs[i];if(e===512)return Qs[t];let n=(i*10+t)*513+e;if(xl.has(n))return xl.get(n);let s=e/512,r=s*s*(3-2*s),a=Qs[i],o=Qs[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return xl.set(n,l),l}function Ch(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=vg[i.id]||Ah[(i.id*7+Math.floor(i.id/5))%Ah.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function On(i,t,e){if(!i?.culture)return Pr;let{u:n,v:s,order:r}=i.zones??=Ch(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),f=Math.min(512,Math.round(Math.abs(c)*1100));return yg(r[1],r[c>0?0:2],f)}function Rh(i){if(!i.culture)return"";let{order:t}=i.zones??=Ch(i);return t.map(e=>Qs[e].name).join(" \xB7 ")}var bg={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Jn(i){if(i.alien)return Ir(i.alien);if(!i.paint){let t=bg[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function un(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return ml(i,t,e,n,s,r,a,o,l,c);let f=t.culture,d=On(t,e,s),[h,u,m,x,g]=Jn(t).map((H,j)=>{let et=new Vt(H);return j===4?et.lerp(d.glow,d.power*.88):et.lerp(d.stone,d.power*(j===1?.14:.42)).multiplyScalar(1-d.dark*.68)}),p="#28253a",T=new Vt("#ffb752").lerp(d.glow,d.power).multiplyScalar(1+d.power*.65),R=(...H)=>H.includes(f),{sin:b,cos:A,PI:v}=Math,S=A(r),w=b(r),_=t.wet||R("malay"),M=R("arctic","ger"),P=_?2.35:t.cold?.75:.28,O=(H,j,et)=>[e+a*(H*S+et*w),n+a*(j+P),s+a*(et*S-H*w)],C=(H,j,et,ot,W,at,pt,vt)=>i.part(H,j,...O(et,ot,W),a*at,a*pt,a*vt,r),L=(...H)=>C("box",...H),z=(H,j,et,ot,W,at)=>C("cylinder",H,j,et,ot,W,at,W),k=(H,j,et,ot)=>i.bar(H,O(...j),O(...et),a*ot),V=(H,j,et,ot)=>i.tri(O(...j),O(...et),O(...ot),H),N=(H,j,et,ot,W)=>{V(H,j,et,ot),V(H,et,ot,W)},D=c==="shed"?1:f==="loft"?l?6:3+t.id%2:R("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||R("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,y=D*8+1,U=(H,j,et)=>C("roof",et,0,H+j*.32,0,j*1.38,j*.64,j*1.32),I=(H,j,et,ot=9,W=9)=>{for(let at of[-1,1])V(h,[-7,H,7*at],[7,H,7*at],[0,H+j,7*at]),N(et,[ot*at,H,-W],[ot*at,H,W],[0,H+j,-W],[0,H+j,W]),o&&k(u,[ot*at,H,W],[0,H+j,W],.39);L(u,0,H+j,0,.75,.75,W*2+.4)},F=d.dark,E=d.magic,B=d.play,X=.5+.5*b(e*31+s*.37);if(o&&F>.08)for(let H of[-1,1]){let j=6.6*H,et=Math.min(13,y),ot=R("longhouse","arctic","hale")?10.2:8.1,W=F*(4+X*7);k(u,[j,0,ot],[j+H*F,et*.64,ot+.35],.36),k(u,[j+H*F,et*.64,ot+.35],[j-.9*H,et,ot],.32),k(u,[j-.9*H,et,ot],[j+2*H*F,et+W,ot+.6],.26),V(u,[j,et+W*.4,ot],[j+H*F,et+W*.62,ot],[j-H*3*F,et+W*1.13,ot]),F>.35&&(k(u,[j,et,ot],[j-H*1.8,et-2,ot+.43],.12),C("ball",T,j-H*1.8,et-2.5,ot+.43,.52*F,1.14*F,.52*F))}if(o&&E>.07){let H=R("longhouse","arctic","hale")?10.45:8.35;for(let j of[-1,1]){let et=6.4+E*(2+X*4);k(g,[j*3.5,.2,H],[j*3.5,6.4,H],.18),k(g,[j*3.5,6.4,H],[0,et,H],.19),B>.18&&C("ball",j===1?T:x,j*3.5,7,H,1.16*B,1.48*B,1.16*B)}C("ball",T,0,6.4+E*(2+X*4),H,.85*E,1.65*E,.85*E)}if(_){L(u,0,-.32,0,16,.72,15);for(let H of[-6,0,6])for(let j of[-6,6])L(u,H,-3,j,1,6,1);if(o)for(let H=0;H<4;H++)L(u,0,-.55*H-.32,7.7+H*.78,4.6,.62,.95)}else L(t.cold?"#798da2":u,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let H of[-1,1])C("ball",h,5*H,3,0,4,7,8);C("ball",m,0,9,-1,11,5,10),L(p,0,4,-4,11,8,4),o&&(V(x,[-6,0,7],[0,9,4],[1,0,8]),k(u,[6,0,8],[0,10,4],.43),k(u,[-6,0,8],[0,10,4],.43),C("cone",T,3,1.1,6,1.2,2.6,1.2));return}if(M){if(f==="ger"){z(h,0,3.6,0,8,7.2),C("cone",m,0,10,0,8.6,6.5,8.6),z(u,0,13,0,1.9,1.1);for(let H of[1,6.4,7.1])z(H===6.4?x:u,0,H,0,8.15,.45);if(o)for(let H=0;H<12;H++)k(u,[7.9*b(H*v/6),7,7.9*A(H*v/6)],[0,13,0],.1)}else{if(C("round",m,0,.25,0,9.3,10,9.3),o)for(let H=1;H<5;H++)z(h,0,H*1.75,0,9.15*Math.sqrt(1-(H*.17)**2),.31);L(h,0,2.3,7,6.4,4.6,6),C("round",m,0,4,7,3.35,2.1,3.6)}L(u,0,2.8,f==="ger"?8:10,4.6,5.8,.6),L(f==="ger"?g:p,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){L(h,0,3,0,12,6,20);for(let H=0;H<8;H++){let j=(et,ot)=>[6.3*A(et*v/8),6+6*b(et*v/8),ot];N(H%2?h:m,j(H,-10),j(H,10),j(H+1,-10),j(H+1,10));for(let et of[-1,1])V(h,j(H,et*10),j(H+1,et*10),[0,6,et*10]);if(o)for(let et=-10;et<=10;et+=5)k(u,j(H,et),j(H+1,et),.18)}L(p,0,3,10,4,6,.5);return}if(f==="hale"){L("#494944",0,-.25,0,16,.84,15);for(let H of[-1,1])for(let j of[-6,0,6])z(u,6*H,4,j,.45,8);if(L(h,0,3,-6,13,6,1),I(6,10,m,10,10),o)for(let H=-9;H<=9;H+=2)for(let j of[-1,1])k(g,[0,16,H],[j*10,5.4,H],.16);return}L(h,0,y/2,0,15,y,14);let Z=t.wet?10.3:9;if(o){L(u,0,.72,0,15.45,1.44,14.44),L(t.cold?"#dee9f5":g,0,1.46,0,15.66,.22,14.67),L(u,0,y-.33,0,15.93,.49,14.83);for(let H=0;H<D;H++){let j=H*8+4;H&&L(u,0,j-4,0,15.4,.55,14.4);for(let et of[-1,1]){let ot=R("loft","white")?4.35:R("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;L(u,et*4.65,j,7.11,ot+.6,4.45,.33),L(d.power>.35?T:t.dry?p:(H+t.id)%2?T:"#6fb5cf",et*4.65,j,7.34,ot,3.9,.19);let W=(mt,yt,_t)=>[et*mt,j+yt,_t],at=(mt,yt,_t,Y,G,ct)=>N(ct,W(mt,Y,yt),W(mt,G,yt),W(mt,Y,_t),W(mt,G,_t)),pt=ot*.56;L(u,et*7.6,j,0,.4,4.5,ot+.5);let vt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(at(7.83,-pt,pt,-1.94,1.94,p),at(7.85,-pt+.15,pt-.15,-1.45,1.81,vt),V(t.dry?"#825943":"#b4d9e2",W(7.88,1.8,-pt+.16),W(7.88,.16,-pt+.16),W(7.88,1.8,pt-.16)),at(7.91,-.093,.093,-1.93,1.92,u),at(7.91,-pt,pt,.45,.66,u),ot>2&&(L(t.cold?"#f2f4ff":g,et*7.84,j-2.15,0,1.21,.28,ot+1.31),L(u,et*7.81,j+2.28,0,.96,.43,ot+1.1)),H===0&&!t.cold&&!t.dry&&R("edo","han","guild","tudor","paraty","salon","colonial","roma")){L(u,et*8,j-2.51,0,1.26,.76,ot+.53);for(let mt=0;mt<6;mt++){let yt=(mt-2.5)*.56,_t=-1.97+b(e+mt)*.24;V(mt%2?"#418457":"#65ad42",W(8.2,-2.12,yt-.42),W(8.2,-2.15,yt+.41),W(8.65,_t+.59,yt)),V(mt%3?"#ff6277":"#ffc358",W(8.73,_t,yt-.29),W(8.73,_t+.37,yt+.24),W(8.73,_t-.24,yt+.17))}}L(u,et*4,j,-7.15,ot,4,.45),ot>2&&L(u,et*4.65,j,7.5,.25,4,.2),R("tudor","guild","edo","han","loft","rus","colonial","salon")&&L(u,et*7.2,j,7.12,.55,9,.62)}}L(u,0,3.1,7.12,4.7,6.4,.64),L(f==="swahili"?u:x,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&L(m,0,7.35,8.4,13,.45,3.3),t.cold&&(L(g,0,3,8.2,5,6.5,2.4),L(u,0,2.7,9.53,3.6,5.7,.3))}let K=(H,j=m,et=16)=>L(j,0,H,0,et,.91,et-.5),tt=(H,j,et)=>{for(let ot=0;ot<j;ot++){let W=16-ot*12/j;L(ot%2?et:h,0,H+2+ot*4,0,W,4,W),K(H+4+ot*4,ot%2?g:u,W+.7)}};switch(f){case"nile":K(y,x),K(y+1,g,17);for(let H of[-1,1]){let j=H*6;L(h,j,y*.52,7.7,4,y+3,3),L(u,j,y+2,7.7,4.5,.7,3.5),l&&(z(g,j,y+6,7.7,.76,9),C("cone",g,j,y+11,7.7,1,2,1))}L(x,0,7,8,9,1,1),C("ball",g,0,8,8,.95,.95,.5);break;case"sumer":if(tt(y,l?5:2,m),o)for(let H=-2;H<=2;H++)L(u,H*3,y-1,7.6,1,.9,1.45);break;case"babel":K(y,g),K(y-2,x),K(1,g);for(let H=-3;H<=3;H++)L(H%2?m:x,H*2,y+1,6,1.3,2,2);for(let H of[-1,1]){L(m,H*6,y/2+2,7.7,3,y+5,3);for(let j=3;j<y+4;j+=4)C("ball",g,H*6,j,9.24,1,.72,.24)}l&&tt(y+2,3,x);break;case"hellas":case"roma":case"salon":K(y,g,18);for(let H of[-7,-3,3,7])z(g,H,y/2,9,.53,y),L(g,H,y-.65,9,1.65,1,1.65),z(g,H,.5,9,.89,.85);if(L(g,0,y,8,18,1.4,5),f==="hellas")I(y+1,4.2,m,9.6,10.4),V(g,[-9,y+1,10.3],[9,y+1,10.3],[0,y+5,10.3]),V(x,[-6,y+1.55,10.4],[6,y+1.55,10.4],[0,y+4.3,10.4]);else if(f==="roma"){if(U(y+1,10,m),o)for(let H of[-5,0,5])C("round",u,H,y-2.6,7.8,2,2.35,.52),C("round",g,H,y-2.9,8,1.53,2,.55);l&&C("round","#28857e",0,y+5,0,6,8,6)}else{L(m,0,y+2,0,14,4,13),U(y+4,8,m);for(let H of[-4,0,4])L(g,H,y+2,6.7,2.3,3,1);l&&C("round",x,0,y+8,0,4,5,4)}break;case"pueblo":K(y,h),L(h,-2,y+3,-2,10,7,10),L(u,-2,y+3,3.2,2.2,3.4,.3);for(let H=-3;H<=3;H++)z(m,H*2,y,7,.38,1.5);if(o){for(let H of[3,5])k(u,[H,0,10],[H,y+3,6.5],.23);for(let H=1;H<10;H++)L(u,4,H,10-H*.29,2.4,.25,.4)}break;case"sahel":K(y,h);for(let H of[-6,-2.5,2.5,6]){L(m,H,y/2,7.3,1.2,y+3,1.8),C("cone",h,H,y+2,7.3,1.15,3,1.15);for(let j=2;j<y;j+=3)L(u,H,j,8.5,.48,.46,2.4)}l&&C("cliff",m,0,y+6,0,4,13,4);break;case"swahili":case"stone":case"wind":K(y,h);for(let H of[-1,1])L(u,H*2.4,3.6,7.7,.7,7.3,.82);if(L(u,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let H of[-1,1])for(let j=1;j<=5;j++)C("ball",g,H*1.25,j,7.88,.14,.14,.17);L(u,0,y,8,16,.8,4);for(let H=-7;H<=7;H++)L(u,H,y+1,9.8,.28,2,.31)}else if(f==="wind"){L(h,3,y+6,0,6,13,5);for(let H=-1;H<=1;H++)L(p,3+1.6*H,y+8,2.6,.98,6,.32);L(u,3,y+12,0,7,1,6),C("round",m,-3,y,0,4,4,4)}else if(C("round",m,0,y,0,7,4.3,6),o)for(let H=1;H<y;H+=1.4)L("#c5ab87",0,H,0,15.08,.14,14.05);break;case"white":for(let H=0;H<=D;H++)L(h,0,H*8+.3,1,16,1,18),C("cylinder",h,5,H*8+.3,7,3.1,1,3.1),H<D&&L("#274b61",0,H*8+5,7.6,14,1.9,.3);L(h,-3,y+1,0,6,3,9);break;case"loft":if(K(y,u),K(y+.8,m,17),o)for(let H=0;H<D;H++){L(u,0,H*8+1,8.4,6,.36,2);for(let j of[-2.6,2.6])k(u,[j,H*8+1,9],[j,(H+1)*8+1,9],.17);k(u,[-2.6,H*8+1,9],[2.6,(H+1)*8+1,9],.25)}if(l||e%3>1){for(let H of[-1,1])for(let j of[-1,1])L(u,2.5*H,y+3,2.5*j,.6,6,.6);z("#995136",0,y+8,0,4,7);for(let H of[5,10])z(u,0,y+H,0,4.2,.44);C("cone",m,0,y+13,0,4.5,3,4.5)}else z(h,4,y+7,-4,1.4,16);break;case"han":case"edo":for(let H=0;H<(f==="han"?2:1)+(l?1:0);H++){let j=y+H*5,et=Z-H*1.4;H&&L(h,0,j-2,0,1.46*et,5,1.4*et),L(u,0,j,0,2*et,1,2*et),U(j+.4,et,m);for(let ot of[-1,1])for(let W of[-1,1])V(m,[ot*et,j,W*4],[ot*4,j,W*et],[ot*(et+1),j+(f==="han"?4:2),W*(et+1)]),o&&L(x,ot*.8*et,j-.65,W*.8*et,2,1.3,2)}if(o){for(let H of[-1,1])if(C("round",x,H*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let j=0;j<5;j++)L(u,H*(3.2+j*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":tt(y,l?5:2,f==="khmer"?m:x);for(let H=-2;H<=2;H++)H&&L(u,H*3.2,y/2,7.6,1,y,1.3),o&&C("ball",g,H*2,y+2,7.3,.95,1.21,.82);C("round",g,0,y+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":I(y,f==="ranch"?4:6,m,9.5,Z),L(m,0,7.5,8.7,17,.68,4.7);for(let H of[-7,-3,3,7])L(f==="paraty"?u:g,H,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(L(u,5,y+3,-3,2.2,9,2.2),o)for(let H=1;H<9;H++)L(g,0,H,-7.05,15,.12,.14)}else if(f==="paraty"){for(let H of[-1,1])for(let j of[-1,1])L(x,4.65*H+j*1.98,4,7.54,1.1,4.2,.48);K(y,u)}else L(g,-5,y+3,-3,2.4,11,2.4);break;case"andean":I(y,9,m,9.3,Z);for(let H=1;H<9;H+=1.8)L(u,0,H,0,15.2,.14,14.15);for(let H of[-1,1])k(u,[2.35*H,0,8.15],[1.58*H,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":I(y,f==="oar"?5:10,m,10,10);for(let H of[-1,1])k(u,[H*9,y,10],[-H*2,y+(f==="oar"?7:13),10],.44),f==="fjord"&&C("cylinder",x,H*4,5,8,1.8,.6,1.8),f==="oar"&&k(g,[H*7,1,8],[H*4,y+4,9],.32),f==="malay"&&V(x,[H*8,y,10],[0,y+10,10],[H*5,y+9,10]);break;case"rus":if(I(y,10,m),o)for(let H=1;H<y;H+=1.3)L(u,0,H,0,15.5,.38,14.2);l&&(z(g,0,y+10,0,3.4,8),C("round",x,0,y+15,0,5,5,5),C("cone",x,0,y+20,0,4,8,4),z(g,0,y+24,0,.26,5));break;case"tudor":case"guild":I(y,11,m);for(let H of[-1,1])k(u,[7*H,y,7.5],[0,y+9,7.5],.35);if(f==="tudor"){for(let H=-2;H<=2;H++)L(u,2.1*H,y+2,7.4,.55,5,.61);for(let H of[-1,1])k(u,[7*H,8,7.8],[2*H,y,7.8],.34)}else l&&(z(u,0,y+10,0,3,9),C("cone",m,0,y+21,0,4,14,4));break}}var{cos:Me,sin:ce,PI:Ie,hypot:B2}=Math,Ri="#67412e",Ue="#fff0bd",je="#efb64d",ai="#292336",Yo=["#f04b31","#ffba25","#92bf43","#9e5585"],Zo=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function En(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Ph(i,t,e,n,s,r){let[,a,o,l]=Jn(t),f=On(t,e,n).glow.clone().multiplyScalar(1.55);for(let d of[-1,1])for(let h of[-1,1]){let u=e+d*10.7,m=n+h*13.6,x=s(u,m);if(roadDistance(t,u,m)<6||coastDistance(t,u,m)<18)continue;let g=(A,v,S)=>[u+d*A,x+v,m+S],p=(A,v,S,w,_,...M)=>i.part(A,v,...g(S,w,_),...M),T=(A,...v)=>p("box",A,...v);if(t.alien){p("cylinder",a,0,1,0,2.2,2.8,2.2),p("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let A=-1;A<=1;A++){let v=A?3.4:4.25;p(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",A?o:f,0,v,A*1.45,.78,A?.7:1.44,.78)}i.blocks.push([u,m,2.45]);continue}let R=(t.id+3*d+h+8)%5,b=d===h?l:Zo[R];if(r&&d!==h){for(let A of[-1,1]){p("cliff",a,0,1,A*1.34,1,2.5,1);for(let v of[.35,1.73])p("cylinder",ai,0,v,A*1.34,1.02,.19,1.02)}i.blocks.push([u,m,2.45]);continue}for(let A of[-1,1])i.bar(a,g(-2,0,A*3.6),g(-2,5.8,A*3.6),.15),i.bar(a,g(2,0,A*3.6),g(2,7.3,A*3.6),.17),i.bar(Ri,g(-2,5.8,A*3.6),g(2,7.3,A*3.6),.15);for(let A=0;A<8;A++){let v=A-4,S=A%2?Ue:b;En(i,g(-2.4,5.7,v),g(2.45,7.51,v),g(2.45,7.51,v+1),g(-2.4,5.7,v+1),S),i.tri(g(-2.4,5.7,v),g(-2.4,5.7,v+1),g(-2.4,5,v+.5),S)}T(a,-.9,.92,0,2.3,2,7);for(let A of[.32,1.91])T(je,-2.11,A,0,.15,.12,7.1);for(let A=-1;A<=1;A++){T("#b07642",-1,2.1,A*2.23,2,.42,2.11);let v=Yo[(R+A+1)%4];for(let S=0;S<5;S++)p("ball",v,-1+.49*Me(S*1.57),S===4?2.99:2.53,A*2.23+.5*ce(S*1.57),.41,.39,.4)}p("ball",f,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([u,m,3.97])}for(let d of[-1,1])for(let h of[-1,1]){let u=e+d*11.5,m=n+h*47,x=s(u,m);if(!(roadDistance(t,u,m)<7||coastDistance(t,u,m)<15)){i.part("cliff",a,u,x+1,m,1.8,2.4,1.8),i.part("cylinder",je,u,x+2,m,1.61,.15,1.61),r||(i.bar(a,[u,x+1,m],[u,x+9,m],.21),i.part("round",f,u,x+9,m,.81,1.3,.81),i.part("roof",o,u,x+10.4,m,1.41,1,1.41));for(let g=0;g<9;g++){let p=g*2.4,T=u+Me(p)*1.38,R=m+ce(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",T,x+2.4,R,.89,.78,.89),i.part("ball",g%2?Ue:Yo[t.id%4],T,x+3.15,R,.47,.5,.46)}i.blocks.push([u,m,2.06])}}}function Dh(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(t,s+c,r+f)>-4)return!1;let a=Zo[(t.id+n+1)%5],o=(c,f,d)=>[c+s,f,d+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let f=(d,h,u)=>{let[m,x,g]=l[d];return o(x*h*(.73+.27*u),-1.3+u*(g+1.3),m)};for(let d of[-1,1]){for(let h=0;h<4;h++)En(i,f(c,d,h/4),f(c-1,d,h/4),f(c-1,d,(h+1)/4),f(c,d,(h+1)/4),[Ri,a,Ue,a][h]);i.bar(je,f(c,d,1),f(c-1,d,1),.14)}En(i,f(c,1,1),f(c,-1,1),f(c-1,-1,1),f(c-1,1,1),"#bf8749")}i.bar(Ri,o(0,1,0),o(0,19,0),.26),i.bar(Ri,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(ai,o(0,17,0),o(0,3.3,c*9),.069);for(let f=0;f<6;f++){let d=(h,u)=>o(n*ce(h*Ie/6)*1.14,4+h*2.08,c*(.3+u*(6-h)));En(i,d(f,0),d(f,1),d(f+1,1),d(f+1,0),f===3||c<0&&f===1?a:Ue)}i.bar(Ri,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Ih={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},Mg={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function tr(i){return i.alien?i.culture:Object.keys(Ih).find(t=>Ih[t].includes(i.id))||"human"}function Lh(i){return i.alien?i.tradition:Mg[tr(i)]||""}var Sg=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],_l={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function vl(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=_l[r?.kind]||_l.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],f=!s&&t>0&&(t+e.id)%6===2,d=!s&&t>1&&(t+e.id)%7===4&&!f&&c!=="watch",h=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,u=["han","edo","chola","khmer","malay"].includes(e.culture),m=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),x=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),g=e.wet||["rain","squall"].includes(e.weather),p=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[T,R,b,A,v]=Jn(e),S=a==="ultra",w=a==="lite",_=new de,M=new i,P=n==="centaur",O=n==="reef",C=n==="dwarf",L=n==="giant",z=O?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,k=Sg[z][(t+e.id)%6],V=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),N=Zo[(t+e.id)%5],D=["#713321","#b36b32","#e4c5a7"][t%3],y=n==="broad"?1.62:n==="slender"?.68:C?1.25:P||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],U=n==="stride"?4.9:C?1.29:P?2.65:1.8,I=U-1.8+(P?.65:0),F=n==="reach"?2.98:1.4,E=($,J,Q,lt,dt,wt,Ft,Rt)=>{if($==="ball"&&dt>.5&&wt<.34&&Rt<.17){let It=Bt=>[Q+wt*Me(Bt),lt+I+Ft*ce(Bt),dt];for(let Bt=0;Bt<6;Bt++)M.tri([Q,lt+I,dt+Rt],It(Bt*Ie/3),It((Bt+1)*Ie/3),J)}else M.part($,J,Q,lt+I,dt,wt,Ft,Rt)},B=($,J,Q,lt,dt=lt)=>{let wt=[J[0]+lt,J[1],J[2]],Ft=[Q[0]+dt,Q[1],Q[2]];for(let Rt=1;Rt<=6;Rt++){let It=lt*Me(Rt*Ie/3),Bt=lt*ce(Rt*Ie/3),Ut=[J[0]+It,J[1],J[2]+Bt],ae=[Q[0]+It*dt/lt,Q[1],Q[2]+Bt*dt/lt];M.tri(wt,Ut,Ft,$),M.tri(Ft,Ut,ae,$),wt=Ut,Ft=ae}},X=s?.coat||(c==="watch"?b:c==="envoy"?A:[A,Zo[o%5],b,T,"#287780","#754875","#ca4149"][(o+3*t)%7]),Z=c==="porter"?R:m||u?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],K=O?"#205167":V,tt=h>=2?v:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],H=O?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",j=($,J=8)=>{for(let Q=1;Q<$.length;Q++){let lt=([It,Bt,Ut,,ae=0],Qe)=>[Bt*ce(Qe),It+I,ae+Ut*Me(Qe)],dt=$[Q-1],wt=$[Q],Ft=lt(dt,0),Rt=lt(wt,0);for(let It=1;It<=J;It++){let Bt=2*Ie*It/J,Ut=lt(dt,Bt),ae=lt(wt,Bt);M.tri(Ft,Ut,Rt,dt[3]),M.tri(Ut,ae,Rt,dt[3]),Ft=Ut,Rt=ae}}},et=($,J,Q,lt)=>M.tri([J[0],J[1]+I,J[2]],[Q[0],Q[1]+I,Q[2]],[lt[0],lt[1]+I,lt[2]],$),ot=!C&&!P&&!L&&n!=="moss",W=d?.715:ot?.596:P?.69:C?.87:.74,at=n==="stride"?1.11:ot?1.55:P?1:C?1.08:1.32,pt=ot?d?.75:.81:P?.92:.96,vt=$=>$<U?$*at:U*at+($-U),mt=s?s.style%7:(o+3*t)%7,yt=!C&&!P&&!d&&(m||h===3||mt===1||mt===5||p&&t%2),_t=P?2.1:C?1.65:yt?.66:e.cold?1.29:1.5,Y=y*(yt?1.21:t%3===1?1.09:.94);j([[_t,Y,.79*y,Z],[_t+.11,Y,.8*y,tt],[_t+.19,.98*Y,.79*y,X],[2.05,.85*y,.67*y,X],[2.22,.75*y,.59*y,Z],[2.5,.71*y,.57*y,X],[2.74,.7*y,.56*y,X],[3.23,.93*y,.71*y,X],[3.58,.74*y,.5*y,Ue],[3.84,.26,.27]]),n==="broad"&&E("round",X,0,2.88,0,1.54,.91,1.2),E("ball",je,0,2.36,.69*y,.21,.17,.12);for(let $=0;$<8;$++){let J=(Q,lt,dt)=>[Y*dt*ce(Ie*Q/4),_t+lt,.83*y*dt*Me(Ie*Q/4)];et($%2?tt:Ue,J($,.18,1.01),J($+1,.18,1.01),J($+.5,yt?.51:.31,.946))}if(mt===3||yt||u)for(let $ of[-1,1])et(Z,[$*.62*y,3.57,.57*y],[$*.26*y,3.44,.75*y],[-$*.48*y,2.29,.66*y]),et(tt,[$*.77*y,2.51,.09*y],[$*.73*y,2.21,.31*y],[0,2.35,.81*y]);E("ball",e.cold?Ue:Z,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let $ of[-1,1])et(tt,[$*.87*y,3.58,.4],[$*.44*y,3.67,.72],[0,3.13,.78*y]),et(Ue,[$*.44*y,3.67,.72],[0,3.55,.79],[0,3.13,.78*y]),et(tt,[0,3.22,.79*y],[$*.25,2.77,.77*y],[$*.07,2.87,.8*y]);if(E("ball",je,0,3.2,.84*y,.17,.17,.12),s||g||h>=2||mt===4)for(let $ of[-1,1]){let J=(Q,lt)=>[$*(.045+Q*(.86+lt*.44))*y,3.52+I-lt*(s?2.28:1.81)+Q*lt*.32,(-.69-.55*lt+.44*Q*Q+.08*Me(Q*12))*y];for(let Q=0;Q<6;Q++){let lt=Q/6,dt=(Q+1)/6;En(M,J(lt,0),J(dt,0),J(dt,.9),J(lt,.9),Q%3?X:Z),En(M,J(lt,.9),J(dt,.9),J(dt,1),J(lt,1),tt),M.tri(J(lt,.91),J(dt,.91),J((lt+dt)/2,.74),je)}}if(c==="artisan"||c==="gardener"){let $=c==="gardener"?"#fff1bd":R;for(let J of[-1,1]){let Q=(lt,dt,wt)=>[J*lt*y,dt+I,wt*y];En(M,Q(0,2.29,.81),Q(.51,2.29,.64),Q(.73,_t+.08,.71),Q(0,_t+.08,.95),$),En(M,Q(0,2.96,.81),Q(.3,3.06,.78),Q(.45,2.45,.64),Q(0,2.45,.82),$),M.tri(Q(0,2.09,.89),Q(.5,2.08,.79),Q(.25,1.79,.88),Z)}}else if(h>=2)for(let $ of[-1,1]){E("ball",c==="watch"?"#465677":tt,$*.89*y,3.48,0,.56,.34,.57);for(let J=-2;J<=2;J++){let Q=(lt,dt)=>[$*(.88*y+.58*Me(lt)),dt,.62*ce(lt)];et(je,Q(J*.49-.26,3.53),Q(J*.49+.26,3.53),Q(J*.49,3.05+.08*Me(J*3)))}}else if(!s){let $=c==="porter",J=y*(g?1.21:.92);E("box",R,0,2.76,-J,$?1.47:1.16,$?1.56:.83,.67),E("box",tt,0,2.96,-J-.34,$?1.48:1.19,.19,.065),E("ball",je,0,2.93,-J-.41,.14,.16,.072),$&&M.bar(Ue,[-.89,3.61+I,-J],[.89,3.61+I,-J],.22)}if(u||m||h===3){let $=.84*y;for(let J of[-1,1]){let Q=(lt,dt)=>[J*$*(.24+.24*lt+.29*dt),2.48+I-dt*(yt?1.65:1.12),y*(.76+.19*dt-.11*lt)];En(M,Q(0,0),Q(1,0),Q(1,.87),Q(0,.97),Z),En(M,Q(0,.97),Q(1,.87),Q(1,.91),Q(0,1),tt)}}if(S||h===3)for(let $=0;$<7;$++){let J=($-3)*.34;E("ball",$%2?v:je,.91*y*ce(J),3.26-.17*Me(J),.83*y*Me(J),.068,.097,.068)}j([[3.55,.33,.31,k],[4.04,.29,.29,k]]);let G=M.p.length,ct=f?"#fff3e3":O?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];j([[3.77,.08,.21,k,.43],[3.94,.49,.54,k,.27],[4.18,.76,.78,k,.126],[4.4,.91,.86,k,.096],[4.74,1,.94,k,.045],[5.16,.94,.88,k],[5.6,.28,.22]],16),j([[3.92,.55,.28,K,-.52],[4.71,1.08,.84,K,-.32],[5.32,1.15,1.07,K,-.13],[5.81,.82,.76,K,-.13],[6.03,0,0,K,-.13]],10);let gt=($,J,Q,lt,dt,wt,Ft)=>{let Rt=[$-Ft,J,Q],It=[$+Ft,J,Q],Bt=[$+.31*lt,J+dt*.34,Q+wt*.34+(Q>0?.15:-.15)],Ut=[$+lt,J+dt,Q+wt];et(K,Rt,Bt,Ut),et(K,It,Ut,Bt),et(K,Rt,It,Bt),et(ct,Rt,[Bt[0],Bt[1]+.09,Bt[2]],Bt)};for(let $=-3;$<=3;$++){let J=.295*$,Q=-1.22+J*J*.6;gt(J,5.29,Q,mt===2?.43:.2*ce($),mt===2?-1.94+.6*Math.abs(J):-1.03+.18*ce(t+$),-.16,.26)}if(mt===1||mt===4)for(let $ of mt===1?[1,-1]:[1]){E("ball",K,$*.93,5.26,-.66,.51,.56,.52),E("ball",tt,$*.96,4.99,-.76,.46,.19,.45);for(let J=-1;J<=1;J++)gt($*.99+J*.19,4.99,-.82,$*(.38+J*.16),-1.71+.35*J,-.38,.33)}let bt=d?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],xt=d||o%3===1,Nt=M.p.length;for(let $ of[-1,1]){let J=(lt,dt,wt=0)=>[$*lt,4.53+(dt-4.53)*(xt?1.18:f?.68:.91)+I,1.004-.5*lt*lt+wt],Q=c==="watch"?.088:(mt%3-1)*.065;for(let lt=0;lt<6;lt++){let dt=(Ft,Rt)=>J(.115+Ft*.092,4.53+Q*Ft/6+Rt*.159*ce(Ie*Ft/6),.019);En(M,dt(lt,-1),dt(lt+1,-1),dt(lt+1,1),dt(lt,1),"#fff9ed");let wt=Ft=>J(.115+Ft*.092,4.558+Q*Ft/6+.19*ce(Ie*Ft/6),.049);En(M,wt(lt),wt(lt+1),dt(lt+1,1),dt(lt,1),ai)}M.tri(J(.54,4.66,.06),J(.75,4.639+Q,.04),J(.65,4.52+Q,.04),ai);for(let[lt,dt,wt,Ft,Rt]of[[ai,4.53,.148,.178,.059],[H,4.51,.122,.139,.083],[ai,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let It=lt==="#ffffff"?.36-$*.052:.36,Bt=Ut=>J(It+wt*Me(Ut*Ie/4),dt+Ft*ce(Ut*Ie/4),Rt);for(let Ut=0;Ut<8;Ut++)M.tri(J(It,dt,Rt+.008),Bt(Ut),Bt(Ut+1),lt)}}let At=M.p.length;et(k,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),et("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let $ of[-1,1])if(et("#762e46",[$*.216,4.105+bt,.928],[0,4.11,.945],[0,4.092-.33*bt,.947]),f){et("#824545",[$*.6,4.38,.827],[$*.81,4.42,.659],[$*.57,4.347,.842]);for(let J=0;J<3;J++)gt($*(.19+.152*J),4.098,.924-J*.085,$*.12,-.64+J*.14,-.16,.201)}else if(xt)for(let J=0;J<3;J++)E("ball","#ba604b",$*(.32+J*.083),4.31+.027*ce(J*2),.934-.037*J,.029,.024,.018);if(mt===5||mt===6||mt===3)for(let $=-4;$<=4;$++){let J=$*.348,Q=$%2?.3:-.28,lt=(dt,wt)=>[ce(J+dt)*(1.13+.19*wt)+.31*ce(wt*4+Q)*wt,5.41-wt*(mt===3?2.47:3.37)+wt*Q,-Me(J+dt)*(1.17+.87*wt)-.3*wt];for(let dt=0;dt<4;dt++){let wt=dt*.25,Ft=wt+.25;for(let Rt of[-1,1])En(M,lt(0,wt),lt(Rt*.24*(1-wt*wt),wt),lt(Rt*.24*(1-Ft*Ft),Ft),lt(0,Ft),Rt===1&&dt===1?ct:K)}}for(let $ of[-1,1]){if(E("ball",k,$*.96,4.44,0,.17,.26,.16),mt%2===0&&E("ball",je,$*.995,4.24,.12,.083,.16,.092),et(K,[$*.14,4.87,.994],[$*.6,4.98-.055*(mt%3),.835],[$*.32,4.955,.967]),E("ball",z===1?"#9d5257":"#e98c82",$*.61,4.275,.73,.132,.064,.053),et(K,[$*.66,5.36,.65],[$*1.063,5.12,.27],[$*.865,4.24,.59]),et(K,[$*.66,5.36,.65],[$*.865,4.24,.59],[$*.73,4.81,.76]),O){for(let J=0;J<3;J++){let Q=4.23+I+J*.26;M.tri([$*.69,Q,.17],[$*1.64,Q+.29+J*.21,-.36],[$*.71,Q+.39,0],"#ff945b"),E("ball",Ue,$*.57,4.36+J*.12,.64,.057,.042,.047)}E("ball",je,$*.84,4.09,0,.13,.23,.13),M.tri([0,2+I,-2.1],[$*1.05,2.4+I,-3.18],[0,2.06+I,-2.93],k)}(L||C||P)&&E("ball",je,$*.89,3.55,0,.42,.29,.51)}if(!C&&!L){bt>.08&&et("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let $=-2;$<=2;$++){let J=$*.345;gt(J,5.46,1.017-J*J*.57,mt===2?.255:-.16+.04*$,-.53+.14*Me($+mt),.066,.29)}}if(n==="plume"){for(let $ of[-1,1])for(let J=0;J<5;J++){let Q=$*(1.4+J*.35),lt=4.6-J*.44;M.bar(J%2?Ue:"#8acce9",[$*.44,3.21,-.63],[Q,lt,-1.73],.26),M.tri([$*.44,3.21,-.63],[Q,lt,-1.73],[Q+$*.23,lt+.79,-1.98],Ue)}E("cylinder",je,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let $ of[-1,1]){M.bar(Ri,[$*.49,5,0],[$*.91,6.92,-.14],.14),M.bar(Ri,[$*.75,6.09,0],[$*1.54,6.45,0],.11);for(let[J,Q]of[[.91,6.92],[1.54,6.45],[.48,5.93]])E("round",e.cold?Ue:"#80bf53",$*J,Q,0,.43,.34,.41);E("ball","#fec451",$*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let $=-2;$<=2;$++)E("cone",$%2?"#55f1ed":"#c38bff",$*.38,5.86-.17*Math.abs($),0,.34,2.1-.3*Math.abs($),.34);for(let $ of[-1,1])E("cliff","#6386b6",$*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){E("round",Ue,0,5.38,0,1.77,.31,1.61),E("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let $=0;$<8;$++)E("ball",Ue,1.37*ce($*.785),6.16,1.22*Me($*.785),.24,.17,.24)}else if(O)E("cone","#ed6345",0,5.65,0,.43,1.37,.65),E("ball",k,0,2.16,-1.38,.49,.51,1.37);else if(L||C)if(E("round",V,0,3.99,.66,.79,.62,.47),E("ball",k,0,4.26,.97,.23,.17,.19),E("cliff",C?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),E("cylinder",je,0,5.17,0,1.12,.15,1.08),L)for(let $ of[-1,1])E("cone",Ue,$*.85,5.83,0,.24,1.26,.24);else E("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(p)E("round",X,0,5.56,-.13,1.14,.72,1.05),E("ball",Ue,0,6.22,-.13,.32,.35,.31),E("cylinder",Ue,0,5.23,0,1.17,.24,1.15);else if(!s&&(u&&(g||t%2)||c==="gardener")){j([[5.14,1.02,1.01,Z],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let $=0;$<12;$++){let J=$*Ie/6;et(R,[0,6.24,0],[2.03*ce(J),5.08,2.03*Me(J)],[2.03*ce(J+.055),5.08,2.03*Me(J+.055)])}}else if(!s&&(m||e.dry)){j([[5.08,1.11,1.09,A],[5.26,1.31,1.26,Ue],[5.61,1.36,1.29,T],[6.01,1.04,1.05,Ue],[6.31,0,0]],10),E("ball",v,0,5.41,1.29,.24,.27,.097);for(let $ of[-1,1])et(T,[$*.71,5.52,-.94],[$*1.27,5.6,-.36],[$*1.41,3.34,-1.64])}else!s&&x?j([[5.19,1.57,1.53,Z],[5.34,1.58,1.56,ai],[5.36,1.18,1.16,tt],[5.62,1.17,1.16,Z],[h>1?6.99:6.22,1.19,1.18,Z],[h>1?7:6.23,0,0]],10):!s&&u?(E("round",K,.03,6.22,-.41,.61,.69,.66),E("cliff",tt,0,5.94,-.41,.56,.26,.6),M.bar(je,[-1.25,5.73+I,-.49],[1.36,6.26+I,-.43],.066),E("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(E("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),E("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),E("cylinder",X,0,5.41,0,1.18,.16,1.18));if(!s&&(h>=2||S)&&!L&&!C){let $=o%2?1:-1;for(let J=0;J<3;J++){let Q=$*(.96+J*.18),lt=5.36-J*.25;E("ball",J===1?je:tt,Q,lt,.77,.21,.21,.19),et(tt,[Q-.2,lt,.83],[Q+.19,lt,.82],[Q+$*(.79+.26*J),lt+1.69-J*.27,.1])}}if(s){let $=s.style%4;for(let J=-$-1;J<=$+1;J++){let Q=J*.33,lt=.21,dt=(Ft,Rt)=>[ce(Q+Ft)*(1.15+Rt*.18),5.33+I+Rt,Me(Q+Ft)*(1.14+Rt*.24)],wt=dt(.18,.68+.28*Me(J*2)+.14*$);M.tri(dt(-lt,0),wt,dt(0,.23),je),M.tri(dt(0,.23),wt,dt(lt,0),X)}E("round",tt,0,5.48,1.25,.14,.21,.085)}let Lt=M.p.length,re=Lt;P&&(M.part("round",D,0,2.78,-1.46,1.06,1.08,2.43),M.part("ball",D,0,2.79,-3,1.04,1.14,1.2),M.part("cliff",N,0,3.25,-1.58,1.16,1,1.18),M.part("cylinder",je,0,3.49,-1.58,1.17,.12,1.18),M.bar(V,[0,3.06,-3.66],[0,1.23,-4.78],.38));let Mt=Array(M.p.length).fill(0);for(let $=Nt;$<At;$+=3)Mt[$]=3,Mt[$+1]=4.54+I;function Pt($,J,Q){for(;Mt.length<M.p.length;)Mt.push($,J,Q)}for(let $ of[-1,1]){for(let Rt of P?[0,-3]:[0]){let It=$*(P?.64:.4*y),Bt=P?D:ai,Ut=[It,U*.53,Rt+.074];B(Bt,[It,U,Rt],Ut,P?.35:.323,P?.24:.216),B(Bt,Ut,[It,.31,Rt],P?.24:.218,.18),P||(B(Ri,[It,.2,Rt],[It,.79,Rt],.21,.266),M.part("ball",tt,It,.79,Rt,.283,.082,.286)),M.part("ball",P?ai:Ri,It,.24,Rt+.1,.36,.28,.52),P&&M.part("ball",Ue,It,.68,Rt,.3,.32,.32),Pt(Rt?-$:$,U,Rt)}let J=-$*y,Q=3.57+I,lt=F*(ot?1.34:1.14),dt=[J*1.16,Q-lt*.55,-.075],wt=[J*1.21,Q-lt,.19];M.part("ball",X,J*.84,Q-.24,0,.36,.39,.345),B(X,[J*.82,Q-.16,0],dt,.336,.224),B(Z,dt,[J*1.17,Q-lt*.65,.012],.266,.267),B(tt,[J*1.17,Q-lt*.65,.012],[J*1.177,Q-lt*.7,.04],.27,.274),B(e.cold?X:k,[J*1.17,Q-lt*.68,.02],wt,.206,.128);let Ft=e.cold?Z:k;if(M.part("ball",Ft,...wt,.17,.255,.19),M.part("ball",Ft,wt[0]+$*.112,wt[1]-.024,.31,.088,.123,.105),!w&&$===1&&!s){let[Rt,It,Bt]=wt;if(c==="neighbor")M.part("ball",Yo[(t+e.id)%4],Rt,It-.18,Bt+.16,.22,.23,.22),M.tri([Rt,It-.32,Bt+.19],[Rt+.32,It-.34,Bt+.21],[Rt+.21,It-.51,Bt+.18],"#8bb649");else if(c==="watch"||c==="scholar")M.bar(R,[Rt,It-.94,Bt],[Rt,It+1.42,Bt],.057),M.part("ball",c==="watch"?"#ffcd62":A,Rt,It+1.54,Bt,.24,.42,.24),M.part("cone",Z,Rt,It+1.98,Bt,.31,.33,.31);else if(c==="gardener"||c==="trader"){M.part("cliff","#b4703d",Rt,It-.42,Bt+.38,.47,.58,.44);for(let Ut=0;Ut<3;Ut++)M.part("ball",Yo[(Ut+t)%4],Rt+Me(Ut*2)*.24,It-.12,Bt+.38+ce(Ut*2)*.24,.18,.19,.18)}else c==="artisan"&&M.part("box",ai,Rt,It-.21,Bt+.27,.26,.26,.63)}Pt(2*$,Q,0)}let Wt=3.77+I;for(let $=0;$<M.p.length;$+=3){let J=$>=G&&$<Lt;if(P&&$>=re&&!Mt[$])continue;let Q=J?W:pt;M.p[$]*=Q,M.p[$+2]*=Q,M.p[$+1]=J?vt(Wt)+.09+(M.p[$+1]-Wt)*W:vt(M.p[$+1]),Mt[$]&&(Mt[$+1]=J?vt(Wt)+.09+(Mt[$+1]-Wt)*W:vt(Mt[$+1]),Mt[$+2]*=Q)}let Ht=M.finish(),Et=Ht.material.clone(),$t={value:0},Yt={value:0},ue={value:0};Ht.geometry.setAttribute("hinge",new xe(Mt,3)),Et.onBeforeCompile=$=>{$.uniforms.stride=$t,$.uniforms.blink=Yt,$.uniforms.wave=ue,$.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+$.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Ht.material=Et,Ht.castShadow=!1,_.add(Ht),_.userData.stride=$t,_.userData.blink=Yt,_.userData.trade=c,_.userData.gesture=ue;let it=s?.88+.048*(t%4):d?.754:f?.89:.927+.038*(o%5);return _.scale.setScalar(it*(L?2.13:C?.69:P?1.18:1)),_}function wg(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(tr(i)==="giant"?.5:1)))}function Uh(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,f,d,h=n,u)=>{let m,x=1/0;if(c)for(let v of c.districts){if(!_l[v.kind])continue;let S=f-c.x-v.x,w=d-c.y-v.z,_=v.kind==="capital"?255:174,M=(S*S+w*w)/(_*_);if(M>=1)continue;let P=M*(v===r?.81:1);P<x&&(x=P,m=v)}if(!m){for(let v of s)v.visible=!1;return}if(r!==m||o!==h){for(let v of s)i.remove(v),v.children[0].geometry.dispose(),v.children[0].material.dispose();r=m,o=h,a=tr(c)==="giant",s=[]}let g=m.kind==="ward",p=m.kind==="farm",T=m.kind==="capital",R=wg(c,m),b=Me(l*Ie/180),A=h==="lite"?Math.max(3,Math.ceil(R*.64)):R;for(;s.length<A;){let v=c.alien?Eh(t,s.length,c,h):vl(t,s.length,c,tr(c),null,m,h);c.alien&&bh(v.children[0],c.alien),s.push(v),i.add(v)}for(let v=0;v<A;v++){let S=s[v],w=S.userData,_=w.trade;if(S.visible=v<2||_==="watch"||b>-.12-.085*((v+c.id)%7),!S.visible)continue;let M=_==="neighbor",P=m.kind==="town"&&v>=2&&(_==="trader"||_==="gardener"||_==="artisan"),O=g?m.end/2-3:M?28:p?44:T?94:P?9+Math.floor(v/2)*1.92:v<2?45:v<6?49:m.kind==="port"?48+v*.72:51+Math.floor(v/2)*1.67,C=!M&&(T?v%3!==0:!p&&!g&&!P&&v%2),L=O*Ie/4.1,z=M?8:P?7.5:_==="watch"?1.8:3.7,k=((M?2:v)*2.4+1.02+Ie/2)/Ie,V=l+k*L+Math.floor(k)*z,N=Math.floor(V/(L+z)),D=V-N*(L+z),y=N*Ie-Ie/2+Math.min(1,D/L)*Ie,U=Math.max(0,Math.min(1,(D-L)*3,(L+z-D)*3)),I=M?(v===2?-1:1)*(a?3.15:2.46):P?(v%2?1:-1)*(5.33+.42*U):(a?3:4)*Me(y),F=O*ce(y);if(m.kind==="town"&&v>0)for(let j=0;j<v;j++){if(!s[j].visible)continue;let et=s[j].position,ot=et.x-c.x-m.x,W=et.z-c.y-m.z,at=F-(C?ot:W),pt=I-(C?W:ot);if(at*at+pt*pt<3.24){let vt=Math.abs(I)>4.5?-Math.sign(I):pt>=0?1:-1;I=Math.max(-5.8,Math.min(5.8,I+vt*(1.8-Math.sqrt(at*at+pt*pt))))}}let E=m.x+(C?F:I),B=m.z+(C?I:F);g&&([E,B]=m.point(O+6+F,I)),T&&(C?B+=v%3===1?-24:104:B+=43),p&&(B+=21);let X=c.alien&&v===0&&m.kind==="town";X&&(E=m.x,B=m.z+45);let Z=X?0:ce(5.2*l/S.scale.x+v)*(.11+.37*Math.abs(Me(y)))*(1-U),K=C?Math.atan2(O*Me(y),-4*ce(y)):Math.atan2(-4*ce(y),O*Me(y))+(g?Math.atan2(m.dx,m.dz):0),tt=M?-Math.sign(I)*Ie/2+(g?Math.atan2(m.dx,m.dz):0):P?Math.sign(I)*Ie/2:K+.83;S.position.set(c.x+E,e(c,E,B)+.14,c.y+B),S.rotation.y=K+U*Math.atan2(ce(tt-K),Me(tt-K)),X&&u&&u.copy(S.position),X&&(S.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*ce(.68*l)),S.children[0].position.y=.075*Math.abs(Z),w.stride.value=Z,w.clock&&(w.clock.value=l);let H=M&&h!=="lite"&&Math.abs(ce((l+3)*Ie/180))<.43;w.gesture.value=U*(H?.65+1.98*Math.max(0,ce(2*l+v)):M?.66+.49*ce(4*l+v*3):_==="artisan"?.85+.47*ce(l*7):P?1.04+.26*ce(l*3):.44+.16*ce(l*4)),w.blink.value=Math.max(0,.95-Math.abs((l+v*1.37)%(3.36+.31*(v%5))-2.24)*11),S.scale.y=S.scale.x*(1+.012*Me(4*l+v))}}}var{sin:$n,cos:us,PI:Jo,hypot:jo,atan2:yl}=Math,Tg=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],Eg=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],Ag=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),Nh=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},Fh=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function Oh(i,t,e,n){let s=Tg.map(([A,v,S,w,_,M],P)=>{let O=n[A],C=n[Ag.get(A)];return{...Nh(O),name:v,role:S,coat:"#"+w,hair:"#"+_,kind:M,style:P,line:Eg[P],trip:C&&{away:Nh(C),a:Fh(O),b:Fh(C)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let A of s)A.boat||(o.set(A.id,A),A.trip&&(o.set(A.trip.away.id,A),l.push(A)));function c(A,v){if(A.boat){let z=v*.084;return{x:A.x+66*us(z),z:A.z+36*$n(z),yaw:yl(-66*$n(z),36*us(z)),sailing:!0,to:7}}let S=A,w=(v+A.style*37)%360;if(A.trip){let{away:z,a:k,b:V}=A.trip;if(w>=90&&w<180||w>=270){let N=w<180,D=w%90/90,y=N?D:1-D;return{x:k.x+(V.x-k.x)*y,z:k.z+(V.z-k.z)*y,yaw:yl(V.x-k.x,V.z-k.z)+(N?0:Jo),sailing:!0,to:N?z.id:A.id}}w>=180&&(S=z)}let _=34+A.style%7*4,M=(v+A.style*7)%_,P=M<5,O=Math.max(0,M-5)/(_-5)*Jo*2+A.style,C=1.1+A.style%4*.4,L=16+A.style%6*2;return{x:S.x+C*us(O),z:S.z+L*$n(O),yaw:yl(-C*$n(O),L*us(O)),id:S.id,rest:P}}function f(A,v){let S=c(A,T(A,v));return(S.sailing?A.boat?"Off ":"Sailing to ":"")+n[S.to??S.id].name}let d,h,u,m,x,g,p;function T(A,v){if(A!==x||v<g||v>=g+21)return v;let S=v-g;if(S<7)return g;let w=(S-7)/14;return v-7*(1-w)*(1-w)*(1+2*w)}function R(A,v,S=!1){let w=c(A,v),{x:_,z:M,yaw:P,sailing:O}=w,C=O?56:A.kind==="giant"?18:10;return S&&(x=A,g=v),{x:_+(O?33:0),y:M+(O?C:Math.sign(us(P)||1)*C),yaw:O?-.53:us(P)>=0?0:Jo,pitch:O?.29:A.kind==="dwarf"?.59:A.kind==="giant"?.2:.47}}function b(A,v,S,w,_){d&&(d.visible=!1);let M,P;if(v){if(M=o.get(v.id),!M||(P=c(M,T(M,A)),P.id!==v.id||jo(S-P.x,w-P.z)>173))return""}else{let C=520;for(let L of l){let z=c(L,T(L,A));if(!z.sailing)continue;let k=jo(S-z.x,w-z.z);k<C&&(C=k,P=z,M=L)}if(!M)return""}let O=!!P.sailing;if((h!==M||O!==u||p!==_)&&(d&&(i.remove(d),d.traverse(C=>{C.isMesh&&C.geometry.dispose()}),m&&m.children[0].material.dispose()),m=M.boat?null:vl(t,12+M.style,n[M.id],M.kind,M,null,_),d=O?Cg(t,M.coat):m,O&&m&&(m.position.set(0,4.1,7),d.add(m)),i.add(d),h=M,u=O,p=_),d.visible=!0,d.rotation.y=P.yaw,O?(d.position.set(P.x,.35*$n(1.55*A),P.z),d.rotation.z=.045*$n(A*1.2)):d.position.set(P.x,e(v,P.x-v.x,P.z-v.y)+.12,P.z),m){let C=M===x&&A>=g&&A<g+7;m.userData.gesture.value=C?1.6+.46*$n(A*6):P.rest?.47+.27*$n(A*3+M.style):0,m.userData.stride.value=O||P.rest||C?0:.36*$n(4.4*A)*jo(.14*$n(P.yaw),us(P.yaw)),m.userData.blink.value=Math.max(0,1-Math.abs((A+M.style)%4.4-1.21)*13)}return jo(S-P.x,w-P.z)<(O?115:32)?M.name+" \xB7 "+M.role:""}return{list:s,update:b,meet:R,route:c,where:f,get current(){return h}}}function Cg(i,t="#eb5943"){let e=new de,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(h,u)=>[a*(.32+u*(10-7*h)),6+18*h,3-7*h+4*$n(h*Jo)*u],c=o/8,f=c+.125,d=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(f,1),d),n.tri(l(f,1),l(f,0),l(c,0),d)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}var bl=new WeakMap,Rg;function Ig(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(s,r,a,o,l,c){t.save(),t.translate(s,r),t.rotate(a),t.fillStyle="rgb("+c+","+c+","+c+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.quadraticCurveTo(-l*.82,-o*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.fill(),t.restore()}for(let s=0;s<2;s++){t.save(),t.translate(s===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let r=0;r<18;r++){let a=(e()-.5)*2.72,o=45+e()*47,l=128+Math.sin(a)*o,c=138-Math.cos(a)*o;n(128,162,a,o+13,18,117);for(let f=0;f<9;f++){let d=e()*6.28,h=l+Math.sin(d)*e()*26,u=c+Math.cos(d)*e()*24;if(s===1){let m=5+e()*9;for(let x=0;x<5;x++)n(h,u,d+x*1.257,m,m*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(h,u,m*.18,0,6.29),t.fill()}else n(h,u,a+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}return new Xi(i)}function Ml(i){if(!bl.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*.23;`)},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=Rg??=Ig(),t.alphaTest=.39,bl.set(i,t)}return bl.get(i)}function er(i,t,e,n,s,r,a,o,l=!1){let c=Math.cos(s),f=Math.sin(s),d=(p,T)=>[t-f*r*p+c*r*T*.46,e+a*T,n+c*r*p+f*r*T*.46],h=i.p.length/3,u=d(-.5,-.42),m=d(.5,-.42),x=d(-.5,.58),g=d(.5,.58);i.tri(u,x,m,o),i.tri(m,x,g,o),(i.sprays??=[]).push([h,l?.5:0])}function kh(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n]of i.sprays)t.set([n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function Pg(){let i=Dn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=Jt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var Dg=`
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
}`;function zh(i,t,e,n,s,r){Pg(),i.info.autoReset=!1;let a=new Gs(1,1,Ti),o=new Yn(1,1,{depthTexture:a}),l=new Ws,c=new Hs,f=new te,d=new cn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Dg,depthWrite:!1,depthTest:!1}),h=new ke(new Wi(2,2),d);return h.frustumCulled=!1,l.add(h),()=>{let{width:u,height:m}=i.domElement;!u||!m||((o.width!==u||o.height!==m)&&(o.setSize(u,m),f.set(1/u,1/m)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function Bh(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,f=l%3===0?72+i()*54:19+i()*27,d=68+i()*98;for(let h=0;h<18;h++){let u=i()*2-1,m=(1-u*u)*f*(.5+.54*i()),x=14+i()*25+f*.12;r.push([c+d*u,213-m,x*1.21,x]);for(let g=0;g<3;g++)r.push([c+d*u+i()*x*1.6-x*.8,213-m-x*.74,x*.51,x*(.22+i()*.3)])}}function a(l,c,f,d,h){s.fillStyle=h;for(let u of[0,-e,e])l+u+f<0||l+u-f>e||(s.beginPath(),s.ellipse(l+u,c,f,d,-.1,0,Math.PI*2),s.fill())}for(let[l,c,f,d]of r)a(l+1,c-2,f+1,d+1,"#ffff00");for(let[l,c,f,d]of r)a(l,c,f,d,"#ff0000");for(let[l,c,f,d]of r)a(l-4,c+6,f*.96,d*.91,"#db0000");for(let[l,c,f,d]of r)a(l-8,c+15,f*.94,d*.86,"#9b0000");for(let[l,c,f,d]of r)a(l-9,c+21,f*.88,d*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Xi(t);return o.wrapS=os,{value:o}}var{sin:Pe,cos:dn,PI:Lg,hypot:Ug}=Math,Ng={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function Vh(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*Lg/n;switch(i){case"rise":return[s*19+Pe(r)*6,25+14*Pe(r),7*dn(r)];case"pair":return[26*Pe(r),21+5*dn(r),12*dn(r)];case"glide":return[22*Pe(r*.56),23+4*Pe(r),9*dn(r*.56)];case"chase":return[36*Pe(t*.7-e*.53),23+8*Pe(t*1.4-e*1.06),13*dn(t*.7-e*.53)];case"ring":return[25*dn(r),30+17*Pe(r),5*Pe(2*r)];case"spiral":return[24*dn(r),29+6*s+5*Pe(r),11*Pe(r)];case"sweep":return[32*Pe(t*.53)+s*11,14+15*dn(t*.53)**2+3*s,s*8+8*dn(t*.53)];case"sway":return[14*Pe(r),20+7*dn(2*r),8*dn(r)];case"coil":return[21*dn(r),25+13*Pe(2*r),12*Pe(r)];case"march":return[s*15+14*Pe(t*.4),18+2*Pe(r*2),s*4+6*dn(t*.4)]}}function Fg(i,t){let e=new de,n=new i,s=(...b)=>b.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",f={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],d=s("lion","wolf","stag"),h=s("finch","heron"),u=s("beetle","dragonfly","bee","moth"),m=(b,...A)=>n.part("round",b,...A),x=(b,...A)=>n.bar(b,...A),g=b=>{let A=b.finish();A.castShadow=!1,e.add(A)},p=d?1.6:h?.85:0,T=d?3:h?2.8:1.8;if(m(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(d||h)&&x(f,[1,0,0],[T,p,0],.68),m(f,T,p,0,h?.92:1.27,h?.93:1.23,h?.91:1.33),t==="lion"&&m("#ff792d",2,1.53,0,1.51,2,1.92),d&&m(r,T+1,p-.34,0,.77,.51,.66),h&&x(a,[T+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&m(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){m("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let b=-3;b<=3;b++){let A=[b*.67,-.68,0],v=[b*.75-1,-3-Pe(b),Pe(b)],S=[b*.86,-6-1.6*dn(b),Pe(b)];x(r,A,v,.1),x(a,v,S,.09),m(a,...S,.19,.26,.19)}}if(t==="bee")for(let b of[-1.6,-.45])m(o,b,0,0,.47,1.48,1.52);if(t==="beetle"&&x(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let b=0;b<11;b++){let A=(11-b)*.09;m(b%3?f:a,-2-b*.84,Pe(b*.68),0,.86,A,A)}for(let b of[-1,1]){let A=b*(h?.74:1.09);if(m(o,T+.51,p+.23,A,.28,.31,.21),m(r,T+.62,p+.32,A*1.11,.085,.09,.09),d){n.part("cone",f,T,p+1,b*.8,.46,1.75,.5);for(let v of[-1,1])x(R(),[v*1.45,-.53,b*.65],[v*2.92,-1.94,b*.68],.32);if(t==="stag"){x(a,[T,p+1,A],[T-2.8,p+4.1,A*2],.19);for(let v=1;v<=3;v++)x(r,[T-.7*v,p+1+.8*v,A*(1+.25*v)],[T-.7*v+.3,p+2.9+.72*v,A*(1+.26*v)],.12)}}t==="frog"&&m(f,-1.42,.08,1.71*b,1.2,.95,1.05),u&&x(a,[T,.75,b*.54],[T+1.73,2.33,b*1.55],.09),(s("carp","whale")||h)&&(n.tri([-2,0,0],[-5.9,t==="carp"?b*2:0,t==="carp"?0:3*b],[-4,.2,b*.25],t==="carp"?c:f),x(r,[-2,0,0],[-4,.2,b*.25],.28))}function R(){return t==="wolf"?o:f}g(n);for(let b of[-1,1]){let A=new i,v=s("ray","bat","moth")?8:u||h?6.7:4;for(let S=0;S<4;S++){let w=1.85-S*1.18,_=v*(1-S*.12),M=t==="bat"?o:u?r:f,P=[w,.33,.47*b],O=[w-1.65,.2,.43*b],C=[w-(t==="dragonfly"?S:1.7),.53,_*b],L=[w-2.9,.12,(_-1.46)*b];A.tri(P,O,C,M),A.tri(O,L,C,S%2?a:r),A.bar(S%2?r:a,P,C,.075)}g(A)}return e}function Hh(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let f=discovery(o),d=f?.site;if(!d||Ug(l-o.x-d.x,c-o.y-d.z)>385){n&&r();return}let h=Ng[f.formation];if(n!==f){r(),n=f;let u=Fg(t,f.animal);for(let m=0;m<h;m++){let x=m?u.clone():u;x.scale.setScalar(1.38*(h===1?1.85:h===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[u,m]of s.entries()){let[x,g,p]=Vh(f.formation,a,u,h),[T,,R]=Vh(f.formation,a+.08,u,h),b=d.x+x,A=d.z+(o.name==="Heron Ring"?-76:76)+p;m.position.set(o.x+b,e(o,b,A)+g,o.y+A),m.rotation.set(.15*Pe(a+u),Math.atan2(p-R,T-x),.09*dn(a+u),"YXZ");let v=.23+.44*Pe(a*(f.animal==="whale"?1.21:3.67)+u);m.children[1].rotation.x=v,m.children[2].rotation.x=-v}}}var Og={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Ce="#201d32",De="#fff1cb",qi="#ffb436",{sin:fe,cos:We,hypot:Dr,PI:Kn}=Math;function Je(i,t,e,n,s,r){let a;for(let[o,l,c,f,d,h]of e){let u=[];for(let m=0;m<n;m++){let x=2*Kn*m/n,g=f*We(x),p=d*fe(x);u.push(t==="x"?[o,l+p,c+g]:t==="y"?[o+g,l,c+p]:[o+g,l+p,c])}if(a)for(let m=0;m<n;m++){let x=(m+1)%n,g=r&&fe((m+.5)*2*Kn/n)<-.66?r:h||s;i.tri(a[m],u[m],u[x],g),i.tri(a[m],u[x],a[x],g)}a=u}}function Sl(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var kg={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function zg(i,t,e){let n=new de,s=new i,r=[new i,new i],a=n.name=Sl(t),[o,l,c]=kg[a],f=a==="Frost owl",d=a==="Petal fox",h=a==="Dusk wyvern",u=a==="Cloud ray",m=a==="Lantern koi",x=a==="Sun scarab",g=e==="ultra",p=e==="lite",T=(w,_,M,P,O,C,L)=>s.part("ball",w,_,M,P,O,C,L),R=(w,_,M,P)=>{for(let O=1;O<_.length;O++){let[C,L]=_[O-1],[z,k]=_[O];w.tri(C,L,z,M),w.tri(L,z,k,P)}},b=f||x?.78:1,A=u?.46:x?.73:1;Je(s,"x",[[-1.63*b,0,0,.016,.016],[-1.19*b,.02,0,.29,.34*A],[-.45*b,.09,0,.66,.63*A],[.36,.09,0,.69,.71*A],[.97,.07,0,.49,.54*A],[1.28,.03,0,.06,.08]],p?6:10,o,c);let v=f?.69:1,S=u?.09:f?.62:.4;if((f||d||h)&&(T(o,v,S,0,.76,.71,.74),T(f?qi:c,v+.61,S-.18,0,.36,.22,.32),f||T(Ce,v+.93,S-.11,0,.09,.08,.13)),x){T(qi,.03,1.25,0,.57,.57,.57),T(c,.04,1.25,0,.49,.46,.59);for(let w=0;w<10;w++){let _=(P,O)=>[.03+O*We(P),1.25+O*fe(P),0],M=w*.2*Kn;s.tri(_(M-.17,.49),_(M+.17,.49),_(M,.84),qi)}}(u||h)&&R(s,Array.from({length:7},(w,_)=>{let M=-1-_*.61,P=.48*fe(_*.84),O=.21-.028*_;return[[M,P-O,0],[M,P+O,0]]}),o,l);for(let w of[-1,1]){let _=r[+(w>0)],M=w*(f||d||h?.48:.43),P=v+(f?.42:d||h?.38:-.12),O=f?.27:x?.13:.2;if(T(c,P,S,M,O*1.4,O*1.42,O),T(Ce,P+.06,S,M+w*.081,O,O*1.16,O*.81),T("#ffffff",P+.12,S+.073,M+w*(O*.66+.083),.062,.068,.059),d||f||h){let V=[v-(h?.93:.38),S+(d?1.24:.86),w*.76],N=[v+.32,S+.39,w*.18],D=[v+.24,S+.22,w*.69];s.tri(N,D,V,o),s.tri(D,V,[v-.61,S+.19,w*.16],l),s.tri([v+.32,S+.42,w*.29],[v+.27,S+.33,w*.59],[V[0]+.19,V[1]-.33,w*.63],c)}if(m||d){let V=Array.from({length:7},(N,D)=>{let y=fe(D*.61)*.74+D*.09,U=-.93-D*.38,I=w*(.16+D*.23),F=.07+fe(D*Kn/6)*(d?.47:.68);return[[U,y+F,I],[U,y-F,I]]});R(s,V.slice(0,5),o,l),R(s,V.slice(4),c,l)}if(m||h||u)for(let V=0;V<(p?2:5);V++)T(V%2?qi:c,.45-V*.29,.24,w*(.66-V*.04),.083,.113,.091);if(d)for(let V of[-.67,.51])T(o,V,-.41,w*.29,.22,.31,.21),T(De,V+.19,-.57,w*.29,.27,.16,.2);if(x)for(let V=0;V<3;V++){let N=.54-V*.46;s.tri([N,.1,w*.31],[N-.16,-.28,w*1.01],[N-.33,-.68,w*.68],qi)}let C=u?3.65:m?1.89:d?1.92:2.78,L=x?.6:f?.88:m?.59:.78,z=p?5:g?13:8,k=(V,N)=>{let D=L*(.55+.68*fe(V*Kn))*(1-V*V);return[(h?.84*fe(V*Kn)-V:u?.55*fe(V*Kn)-V*.49:d?-.74*V:-.41*V*V)+N*D,.13+.48*fe(V*Kn)+.12*N+V*V*(u?.72:.16),w*(.29+C*V)]};for(let V=0;V<z;V++){let N=V/z,D=(V+1)/z,y=k(N,1),U=k(D,1),I=k(N,-1),F=k(D,-1),E=h?o:u||d||x?l:c;_.tri(y,U,I,E),_.tri(U,I,F,l);let B=k((D+N)/2,-1);B[0]-=(f?.78:u?.19:.58)*(.58+fe(Kn*N)),B[2]+=w*(f?.57:.21),_.tri(I,F,B,h?o:V%2?c:l),p||_.tri(y,U,k(D,.78),c),(g||V===3)&&_.tri(k(N,.32),k(D,.09),k(N,-.41),qi)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:u?1.14:d?1.07:.96,beat:x?11:d?6:u?1.9:h?2.7:4},n}function Gh(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...p)=>p.includes(s),l=new de,c=new i,f=[new i,new i],d=(p,...T)=>c.part("ball",p,...T),h=(p,...T)=>c.part(n==="lite"?"ball":"round",p,...T),u=(...p)=>c.bar(...p);if(l.name=s,e){let p=o("ibis","crane","heron"),T=o("hornbill","macaw","puffin"),R=p?1.8:.69,b=o("glowmoth"),A=b?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?De:Ce;Je(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[R,.31,0,.17,.17]],10,a,De),h(a,R,.31,0,.39,.36,.35),b||d(T?qi:p?"#e34928":Ce,R+.44,.26,0,p||T?.57:.27,T?.29:.11,.15),d(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let v of[-1,1]){b&&u(Ce,[R,.48,0],[1.17,.97,.42*v],.027),d(De,R+.12,.39,.28*v,.21,.17,.09),d(Ce,R+.14,.39,.34*v,.106,.124,.083),d("#ffffff",R+.18,.43,.41*v,.039,.039,.03),p&&u(Ce,[-.44,0,.12*v],[-2.1,-.13,.13*v],.045);let S=f[+(v>0)],w=[.46,0,0],_=[-.75,0,0],M=[.25,.25,1.45*v],P=[-.94,.18,1.52*v],O=[-.5,.04,2.65*v];if(b){for(let C of[-1,1])S.part("round",A,C*.67,.05,v*1.16,.89,.13,C>0?1.39:1.07),S.part("ball","#155c80",C*.77,.07,v*1.58,.57,.16,.62),S.part("ball",De,C*.75,.08,v*1.55,.34,.18,.38);continue}S.tri(w,_,M,a),S.tri(_,P,M,o("macaw")?qi:a),S.tri(M,P,O,A);for(let C=0;C<6;C++){let L=[-.16-C*.13,.21,v*1.38],z=[-.48-C*.24,.02,v*(2.84-C*.23)],k=[z[0]+.08,.12,z[2]-v*.32];S.tri(L,[L[0]+.29,.24,v*1.53],k,A),S.tri(L,k,z,C%2?A:a),S.tri(L,z,[k[0]-.31,.09,k[2]],A)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let p=o("elephant","mammoth"),T=o("shellback","pangolin","monitor","tortoise","gecko"),R=o("sheep","alpaca","poodle"),b=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),A=T?.42:b?1.93:1.29,v=A+(b?1.33:T?.14:.56),S=b?1.38:1.14,w=o("sunhare","snowhare","redpanda")?.63:p?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(w);let _=o("panda","fox","raccoon","horse","yak")?Ce:a,M=o("deer","gazelle","elk","fox","cat","coyote"),P=b||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),O=T?.76:1,C=T?.45:p||R?1.03:M?.66:.83,L=M||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),z=M?.635:.79;Je(c,"x",[[-1.48,A,0,.01,.02],[-1.32,A+.02,0,z*.64,C*.68],[-.99,A+.05,0,z*.94,C],[-.61,A+.05,0,z*.98,C*.9],[-.28,A+.06,0,z*.91,C*.82],[.26,A-.02,0,z,C*.98],[.73,A,0,z,C*1.05],[1.13,A,0,z*.76,C*.78],[1.37,A,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,L?De:null),T||Je(c,"y",[[.69,A-C*.38,0,.58,z*.79],[.77,A+.22,0,.66,z*.91],[S-.39,A+(v-A)*.49,0,b?.51:.52,.43],[S-.22,v-.12,0,.4,.4],[S,v+.21,0,.29,.3]],10,a);let k=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),V=P?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Je(c,"x",[[S-.63,v,0,.025,.025],[S-.48,v+.03,0,.44,.47*O],[S-.22,v+.04,0,.62,.63*O],[S+.13,v+.02,0,.67,.68*O],[S+.37,v-.01,0,.61,.58*O],[S+.54,v-.11,0,.5,.43*O],[S+.72,v-V+.015,0,.35,.27],[S+.92,v-V,0,.26,.19,L?De:a],[S+1,v-V,0,.02,.02,L?De:a]],n==="lite"?8:n==="ultra"?16:12,a,L?De:null),p||h(Ce,S+.94,v-V+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let U of[-1,1]){let I=f[+(N*U>0)],F=U*(T?1.02:.82),E=N*(T?.66:.39),B=T?.15:p?.32:b?.13:.2,X=p||T?.22:1,Z=(tt,H,j,et)=>[F+tt*X,A*H,E,j*B,j*B*.87,et],K=P&&!T?De:_;Je(I,"y",[Z(0,1.19,1.06),Z(U<0?-.06:0,.98,b?2.6:1.65),Z(U<0?.08:-.08,.74,b?2.08:1.48),Z(U<0?.12:-.06,.62,1.5),Z(U<0?-.18:.03,.44,1.02),Z(U<0?-.16:.02,.37,1.14,_),Z(-.06,.21,.77,K),Z(-.06,.14,.9,K),[F+.04,.16,E,p?.34:.19,p?.34:.15,Ce],[F+.06,.02,E,p?.35:.22,p?.34:.17,Ce],[F+.06,.015,E,.01,.01,Ce]],7,a)}o("raccoon","panda","badger")&&d(Ce,S+.27,v+.09,N*.49,.31,.26,.18);let D=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",y=k?1.31:P?.82:1;if(h(Ce,S+.43,v+.11,N*.52,.181*y,.223*y,.148),c.tri([S+.57,v+.23,N*.56],[S+.39,v+.31,N*.601],[S+.13,v+.39,N*.665],Ce),c.tri([S+.31,v+.16,N*.651],[S+.41,v+.32,N*.598],[S+.13,v+.39,N*.665],Ce),h(D,S+.49,v+.08,N*.599,.143*y,.168*y,.094),d(Ce,S+.51,v+.12,N*.633,.095*y,.12*y,.083),d("#ffffff",S+.568,v+.183,N*.698,.062,.062,.046),d("#fff4bd",S+.45,v-.003,N*.688,.037,.035,.024),k&&(d("#ed9e83",S+.21,v-.132,N*.639,.13,.068,.049),c.tri([S+.64,v-.25,N*.46],[S+.85,v-.25,N*.33],[S+.6,v-.186,N*.48],Ce)),P&&!T){let U=[S-.37,v-.01,N*.54];for(let I=0;I<(n==="ultra"?7:4);I++){let F=U[0]-.15*I,E=v-I*(v-A)*.19;c.tri([F,E+.21,N*.22],[F+.12,E-.26,N*.27],[F-.46,E-.36,N*.22],o("horse","donkey")?Ce:a)}}if(!T&&!p&&(d(De,S+.39,v-.112,N*.504,.224,.115,.122),c.tri([S+.65,v-.095,N*.525],[S+.12,v-.01,N*.627],[S+.26,v-.21,N*.638],De)),p)d(a,.78,v,N*.62,.52,.75,.34),u(De,[1.48,v-.28,N*.41],[2.38,v-.64,N*.52],.12),u(De,[2.38,v-.64,N*.52],[2.67,v-.36,N*.56],.08);else if(!T)if(o("panda","redpanda","bear"))h(_,S-.17,v+.55,N*.48,.243,.294,.255),d("#945453",S-.01,v+.59,N*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let U=[S-.49,v+.84,N*1.05],I=[S-.19,v+.36,N*.29],F=[S-.15,v+.38,N*.88],E=[S-.26,v+.77,N*.63],B=[S-.54,v+.54,N*.66];c.tri(I,F,E,a),c.tri(F,E,U,a),c.tri(B,U,F,a),c.tri(B,E,U,a),c.tri([S-.14,v+.44,N*.53],[S-.15,v+.45,N*.79],[S-.38,v+.762,N*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let U=o("hare")?1.25:o("donkey")?.86:.62,I=[S-.19,v+.38+U*.89,N*.56],F=[S+.1,v+.46,N*.18],E=[S+.05,v+.37,N*.61],B=[S-.38,v+.36,N*.37];c.tri(F,E,I,a),c.tri(E,B,I,_),c.tri(B,F,I,a),c.tri([S+.11,v+.52,N*.27],[S+.09,v+.47,N*.54],[S-.098,v+.38+U*.69,N*.515],"#ee927e")}else d(_,S-.23,v+.48,N*.42,.24,.25,.23);if(o("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let U=o("longhorn","yak","muskox","bison"),I=[S-.38,v+(U?.62:1.38),N*(U?1.63:.67)];if(u(De,[S,v+.26,N*.36],I,.12),(U||o("deer","elk"))&&u(De,I,[S-.16,I[1]+.52,I[2]+N*.18],.074),o("deer","elk"))for(let F=0;F<2;F++)u(De,[S-.18,v+.81+F*.27,N*.54],[S+.21,v+1.19+F*.31,N*.65],.074)}if(o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let U=0;U<9;U++){let I=U%2?.43:.19;d(De,U*.205-1.02,A+C*I,N*z*(.966-.43*I*I),.115,.079,.05)}}if(p&&(u(a,[1.7,v,0],[2,.36,0],.25),u(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Je(c,"x",[[-1.08,A+.34,0,.19,.22],[-1.49,A+.16,0,.24,.18],[-1.66,A-.21,0,.01,.01]],8,a,De),o("sunhare","snowhare")){for(let N of[-1,1])d(a,S-.13,v+.97,N*.38,.25,.86,.24),d("#fba083",S+.02,v+1,N*.38,.14,.69,.15);d(De,-1.39,A+.27,0,.49,.51,.49)}if(o("pangolin")){for(let N=-3;N<=3;N++)for(let D of[-1,0,1])c.part("cone",N%2?"#945939":"#d89349",N*.38,A+.77-D*D*.28,D*.51,.42,.82,.46);u(a,[-1,A,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let N of[-1,1])d("#30cfbe",.22,.39,N*.87,.93,.19,.89),d("#fff68c",.28,.53,N*1.09,.34,.1,.35),u(Ce,[.83,.53,0],[1.44,1.13,.45*N],.05);if(o("redpanda")){for(let N of[-1,1])d(De,S+.21,v+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)d(N%2?De:a,-1.34-N*.27,A+.13*N,0,.39,.37,.37)}if(o("shellback")){d("#008377",-.15,A+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)c.part("cone","#ffb47d",N*.5,A+1.29,0,.23,.81,.27)}if(R)for(let N=-1;N<=1;N++)d(a,N*.69,A+.43,0,.74,.76,.91);if(o("panda")){for(let N of[-1,1])for(let D of[-1,1])d(Ce,.78*D,A*.73,N*.47,.39,.51,.36);Je(c,"x",[[.34,A,0,.823,.86],[.63,A,0,.84,.93],[.94,A,0,.8,.85]],10,Ce)}if(o("camel","bison","yak","muskox")&&d(a,o("camel")?-.2:.58,A+.59,0,.82,.83,.74),o("lion")){h("#84391f",.72,v,0,.51,.99,.99);for(let N=0;N<12;N++){let D=N*Kn/6;c.tri([1,v+.61*We(D-.42),.61*fe(D-.42)],[1,v+.61*We(D+.42),.61*fe(D+.42)],[.48,v+1.28*We(D),1.28*fe(D)],N%2?"#c25a24":"#89341e")}}if(o("tortoise")){h("#754123",-.17,A+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let D=-1;D<=1;D++)d("#cc943d",D*.61-.19,A+.67-.15*D*D,N*.46,.36,.18,.32)}if(o("horse","donkey")&&u(Ce,[.24,A+.55,0],[1,v+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=T?.22:o("horse","donkey")?.54:A+1.02,D=[];for(let y=0;y<8;y++){let U=o("raccoon")&&y%2?Ce:o("fox")&&y>3?De:o("horse","donkey")?_:a,I=o("fox","raccoon")?.21+.21*fe(y*.6):.19,F=y===7?.012:y===6?.12:I;D.push([-1.18-y*.23,A+(N-A)*y/7-.31*fe(y*.5),.17*fe(y*.7),F,F,U])}Je(c,"x",D,8,a)}}l.add(c.finish(),f[0].finish(),f[1].finish());let m=l.children[0].material.clone();for(let p of l.children)p.material=m;let x=new i;if(e)for(let p of[-1,1])x.tri([0,0,0],[p*.5,.13,-1.2],[p*.32,0,-3.2],"#a9ffff");else for(let p=-1;p<=1;p++){let T=p*.41;x.tri([T-.13,.12,0],[T+.13,.12,0],[T-.35,.48+.17*We(p*3),0],"#ffe39c"),x.part("ball","#fff3c3",T-.35,.5+.17*We(p*3),0,.09,.09,.09)}let g=x.finish();return g.material=g.material.clone(),g.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(g),l.userData.base=l.scale.x,l}function Wh(i,t,e,n){let s,r=[],a,o=[],l,c,f;function d(x){for(let g of r){t.remove(g),g.children[3]&&(g.children[0].material.dispose(),g.children[3].material.dispose());for(let p of g.children)p.geometry.dispose()}if(s=x,a=null,o=[],r=x?Og[x.fauna||x.culture].split(" ").map((g,p)=>Gh(i,g,p===2,f)):[],x){let g=x.cold?"snowhare:fff7ea":x.dry?"sunhare:f6c777":["coral","palm","canal"].includes(x.type)?"shellback:57b7af":["forest","sakura","pine"].includes(x.type)?"redpanda:de5626":["spore","crystal","sky"].includes(x.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let p of[1,.61]){let T=Gh(i,g,g.startsWith("glowmoth"),f);T.userData.base*=p,r.push(T)}}x&&r.push(zg(i,x,f));for(let g of r)g.visible=!1,t.add(g)}function h(x,g,p){l=g,c=p;let T=Math.round(g/384)*384,R=Math.round(p/384)*384,b=155,A=!1;for(let _ of x.districts){let M=Dr(g-_.x,p-_.z);M<b&&(T=_.x,R=_.z,b=M,A=_.kind==="town")}if(!A&&b===155&&(Dr(T-g,R-p)>155||x.sites.some(_=>Dr(T-_.x,R-_.z)<305))){a="empty",o=[];return}let v=T+","+R;if(v===a)return;a=v,o=[];let S=n.get(x)?.blocks||[];for(let _ of[-1,1])for(let[M,P]of[[8,_<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let O=T+M*_,C=R+P;if(coastDistance(x,O,C)<10||S.some(([z,k,V])=>(z-O)**2+(k-C)**2<(V+5.5)**2))continue;let L=e(x,O,C);if(!(Math.abs(L-e(x,O+3,C+3))>1.7||Math.abs(L-e(x,O-3,C-3))>1.7)){o[+(_>0)]=[O,C];break}}o[2]=[T,R,A];let w=x.name.endsWith(" Ring");o[5]=w?[4,x.name==="Heron Ring"?-112:112]:[T,R+(A?31:0)];for(let[_,M]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let P=T+_,O=R+M;if(!(coastDistance(x,P,O)<17||S.some(([C,L,z])=>Dr(C-P,L-O)<z+10))&&!(Math.abs(e(x,P+5,O)-e(x,P-5,O))>3)){o[3]=[P,O],o[4]=[P+4,O+2];break}}}let u=0,m;return(x,g,p,T,R=Pr,b="balanced")=>{u+=Math.min(.25,Math.max(0,x-(m??x)))*R.speed,m=x;let A=u,v=g?.culture?g:null;if((v!==s||b!==f)&&(f=b,d(v)),!v)return;let S=p-v.x,w=T-v.y;(!a||Dr(l-S,c-w)>12)&&h(v,S,w);for(let _=0;_<r.length;_++){let M=r[_],P=o[_];if(M.visible=!!P,!P)continue;let[O,C]=P,[L,z,k,V]=M.children;if(_===5){let E=A*.55,B=O+2.6*We(E),X=C+8*fe(E),Z=fe(M.userData.beat*A),K=e(v,B,X)+7.65+1.09*fe(2*E)+.16*Z;M.position.set(v.x+B,K,v.y+X),M.rotation.set(.19*We(E),Math.atan2(-8*We(E),-2.6*fe(E)),-.095*fe(2*E),"YXZ");let tt=Z*(.31+.24*We(1.6*A))-.18;z.rotation.x=tt,k.rotation.x=-tt,M.scale.setScalar(M.userData.base*(1+.1*R.play));continue}let{dark:N,magic:D,play:y,power:U}=R,I=.5+.5*fe(2*A+_),F=L.material;if(F.color.setRGB(1,1,1).lerp(R.stone,U*.61),F.emissive&&F.emissive.copy(R.glow).multiplyScalar((.018+.058*I)*U),V.visible=U>.07,V.scale.setScalar(U*(.86+.17*I)),V.material.emissive&&V.material.emissive.copy(R.glow).multiplyScalar(.46+.54*I),M.scale.set(1+y*.21,1+N*.41+y*.12*fe(A*6),1+y*.21).multiplyScalar(M.userData.base),_===2||M.name==="glowmoth"){let E=A*.38+v.id+_,B=_>2?4:P[2]?6:22,X=O+B*fe(E),Z=C+(_>2?4:22)*We(E);M.position.set(v.x+X,e(v,X,Z)+(_>2?4:P[2]?10:32)+2*fe(2*E),v.y+Z),M.rotation.set(.16,Math.atan2(22*fe(E),B*We(E)),.04*We(E),"YXZ"),z.rotation.x=fe(7*A)*(.44+.29*We(E*3)),k.rotation.x=-z.rotation.x}else{let E=A*(_?.53:.42)+(_>2?_*.3:_*Kn)+v.id*.5,B=O+1.84*fe(E),X=C+2.53*We(E),Z=fe(A*(_?6:5)+_);M.position.set(v.x+B,e(v,B,X),v.y+X),M.rotation.y=Math.atan2(2.53*fe(E),1.84*We(E)),M.position.y+=D*(.46+.42*fe(A*3+_))+y*Math.abs(Z)*.74,L.position.y=.056*Z*Z,L.rotation.z=.047*fe(2*E),z.position.x=.18*Z,k.position.x=-z.position.x,z.position.y=.13*Math.max(0,We(A*(_?6:5)+_)),k.position.y=.13*Math.max(0,-We(A*(_?6:5)+_))}}}}var{sin:se,cos:ci,PI:qh,hypot:nr,atan2:wl}=Math,Le="#ffbd35",tn="#fff5cb",pn="#132039",ds="#83ffed",Xh="#a52e46",Tl={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function $o(i){return Object.keys(Tl).find(t=>Tl[t].includes(i.id))}var Bg={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function Vg(i,t){let e=[];for(let[n,s]of Object.entries(Bg))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,f]=a.points[l],d=nr(c,f),h=n==="mermaid"?195:390,u=a.x+c*(1+h/d),m=a.y+f*(1+h/d);if(!(t(u,m).offshore<h*.81||e.some(x=>nr(x.x-u,x.z-m)<900))){e.push({id:r,x:u,z:m,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function Qn(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function Hg(i,t,e){let n=new de,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let h=0;h<5;h++)r(o,1.12+h*.33,5.28-h*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Le,0,6.63,0,1.28,.22,1.2);for(let h of[-1,1])r(pn,h*.44,5.97,1.21,.16,.232,.093),r(tn,h*.42,6.07,1.28,.061,.061,.05),s.part("cone",Le,h*.73,7.2,.57,.21,1.13,.23),s.bar(c,[h*.78,4.7,0],[h*1.43,3.42,.21],.31),s.bar(l,[h*1.43,3.42,.21],[h*1.56,2,.74],.24),r(ds,h*.99,5.54,.9,.13,.3,.13);for(let h=-2;h<=2;h++)r(Le,h*.35,4.21+.11*Math.abs(h),.84,.14,.14,.14);s.part("ball",ds,0,7.34,.84,.35,.79,.26);for(let h=0;h<7;h++)r(h%2?c:"#36bfc7",-.32*h,2.26-.22*h,.64+h*.68,1.21-h*.12,.81-h*.06,1.04);let f=new i;for(let h of[-1,1])f.tri([-.46,0,0],[h*2.21,1,2.25],[.53,0,.33],ds);let d=Qn(n,f);d.position.set(-1.94,1,4.6),a.push(h=>d.rotation.x=se(h*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Le,o*4,7.7,8.64,2.35,2.57,1.33),r(pn,o*4,7.7,9.81,.83,1.93,.61),r(tn,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",Xh,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*qh/4,f=[0,-4,0];for(let h=1;h<=10;h++){let u=[0,-4+h*2.6,10*se(h*.33)];l.bar(h%2?Xh:"#882957",f,u,3.4-.3*h),l.part("ball","#fa926c",0,u[1],u[2]-3.4+.3*h,1.45-.103*h,1.3-.08*h,.55),f=u}let d=Qn(n,l);d.position.set(se(c)*12,-2,ci(c)*12),a.push(h=>d.rotation.set(.23*se(.71*h+o),c,.32*ci(.88*h+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",ds,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",Le,0,c+.9,0,c*.4,4,c*.35);let f=Qn(n,l);a.push(d=>f.position.set(4*se(d+o*.5),13*Math.exp(-o*.3)+4.5*se(d*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(tn,[o*3,3,-1],[o*6,11,-7],1.12),r(Le,o*4.1,2.24,4.48,1.7,1.4,1.2),r(pn,o*4.2,2.2,5.47,.56,1,.53),r(tn,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Le,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Le,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?ds:"#0897a5");for(let l=0;l<4;l++)s.part("cone",tn,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Le,6*o,4,34,1.55,1.68,1.25),r(pn,6.5*o,4,34.4,1.03,1.39,1.12),r(tn,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=se(o*3)*11,c=ci(o*1.4)*11,f=22+se(o)*4;s.bar("#815034",[l,12,c],[l+2,f,c],.83);for(let d=0;d<8;d++)s.tri([l+2,f,c],[l+2+7*ci(d*.79),f-1,c+7*se(d*.79)],[l+2+3*ci(d*.79+.5),f+2,c+3*se(d*.79+.5)],d%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,f=new i;for(let h of[-1,1]){if(s.tri([h*2,0,3],[h*(o?9:6),-.95,-4],[h*2,-1,-3],l),r(o?ds:Le,2.27*h,.23,6.39,.49,.55,.55),r(pn,2.4*h,.26,6.47,.41,.45,.46),r(tn,2.66*h,.43,6.73,.115,.14,.13),o)for(let u=0;u<7;u++){let m=4-u*1.48,x=1.22+.42*se(u*1.35),g=3.3*Math.sqrt(1-(m/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",h*g,x,m,.14,.24,.46)}if(c.tri([0,0,1],o?[h*6,0,-3]:[0,h*5,-3],[0,0,-2],l),!o)for(let u=0;u<3;u++)s.bar(pn,[h*3.09,.77,u*.6+1],[h*3,-.76,u*.6+1.3],.095);if(o)for(let u=0;u<11;u++)f.part("ball","#c1faff",h*.025*u*u,1.3*u-.087*u*u,se(u)*.49,.19+u*.026,.53,.22+u*.04)}let d=Qn(n,c);if(d.position.z=-12,a.push(h=>{o?d.rotation.x=.5*se(h):d.rotation.y=.74*se(h*2.53)}),o){let h=Qn(n,f);h.position.set(0,2.55,3),a.push(u=>h.scale.setScalar(Math.max(.001,1.74*se(u*.79)-.72))),n.scale.setScalar(2.17)}}return Qn(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function Gg(i,t){let e=new de,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?Le:tn,c=(m,...x)=>n.part("round",m,...x),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(Je(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),Je(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Je(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?tn:o),r&&(n.part("ball",Le,0,2.57,4.61,.89,.7,1.17),n.part("cone",Le,0,2.19,5.21,.38,1.22,.43)),a){let m=[];for(let x=0;x<=24;x++){let g=.36*(1-x/24)*(x%4===1?.79:1);m.push([0,3.84+x*.12,3.74+x*.031,g,g,x%4===1?tn:x%4===2?"#e68532":Le])}Je(n,"y",m,8,Le);for(let x of[-1,1])for(let g=0;g<6;g++){let p=3.88-g*.44,T=2.5-g*.364,R=x*(.66-.035*g);Je(n,"z",[[0,p-.23,T+.43,.45,.38],[R,p,T,.54,.51],[R*1.36,p-.15,T-.55,.51,.45],[R*1.25,p-.57,T-1.05,.42,.34],[R*.91,p-1.06,T-1.33,.26,.26],[R*.89,p-1.4,T-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][g%3],"#6451b1")}}if(!a)for(let m=0;m<6;m++){let x=3.88-m*.58,g=2.56-m*.39,p=a?["#9f6eff","#44b9ed","#f692bb"][m%3]:s?Le:tn;for(let T of[-1,1]){let R=[0,x,g],b=[T*.9,x-.42,g-.12],A=[T*(s?.15:.83),x+(s?.95:-.78),g-(s?1.37:1.83)];n.tri(R,b,A,p),n.tri(b,A,[T*.57,x-1,g+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let d=[];for(let m of[-1,1]){if(c(pn,m*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":Le,m*1.03,3.04,3.93,.194,.272,.211),c(pn,m*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",m*1.137,3.22,4.103,.079,.093,.073),n.tri([m*.67,3.39,4.28],[m*1.21,3.41,3.61],[m*1.36,s?3.88:3.59,3.4],pn),!r){c(pn,m*.43,2.49,5.34,.092,.089,.115);for(let x=0;x<3;x++)n.part("ball",s?Le:ds,m*1.097,2.66+.096*x,3.38-.24*x,.073,.087,.105)}if(s){n.bar(tn,[m*.56,3.69,2.64],[m*1.56,4.79,1.39],.29),n.bar(tn,[m*1.56,4.79,1.39],[m*1.88,5.63,.24],.174);for(let x=0;x<4;x++)n.tri([m*.93,3-x*.36,2.94],[m*.83,3.56-x*.36,2.16],[m*2.43,3.94-x*.69,1.48],x%2?Le:"#e55736")}Je(n,"y",[[m*.67,3.49,2.64,.4,.45],[m*.72,4,2.68,.39,.29],[m*.88,4.64,2.61,.22,.21],[m*.99,4.98,2.58,.01,.01]],8,s?tn:o),n.tri([m*.56,3.94,2.98],[m*.94,3.93,2.97],[m*.942,4.78,2.75],s?pn:"#ef9a90");for(let x=0;x<2;x++){let g=new i,p=s?pn:Le;Je(g,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,x?-.13:.21,.51,.68],[0,-1.16,x?-.11:.33,.396,.44],[0,-1.7,x?.09:-.24,.289,.36],[0,-1.91,x?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,p],[0,-3.37,.24,.44,.57,p],[0,-3.38,.23,.02,.02,p]],9,o);let T=Qn(e,g);T.position.set(m*.84,-.4,x?1.94:-1.96),d.push(R=>T.rotation.x=a?m*(x?1:-1)*.36*se(R*3):.91+.12*se(R*2+x))}if(!a){let x=new i;for(let p=0;p<9;p++){let T=S=>[m*(4+7*se(S*.26)),1.52*se(S*.48),3-S*.95],R=S=>[0,0,1.6-.42*S],b=T(p),A=T(p+1);x.tri(R(p),b,R(p+1),o),x.tri(R(p+1),b,A,s?"#da5242":"#90432c"),x.tri(b,[b[0]+m*1.22,b[1]-.15,b[2]-1.17],A,r?tn:Le);let v=[m*3.96,.49,1.17];if(r){let S=[b[0]+m*.91,b[1]-.02,b[2]-.74];x.tri(v,b,S,"#e59a46"),x.tri(v,S,A,p%2?tn:"#ffd99a")}else x.tri(R(p),[b[0]*.72,b[1]*.72+.04,b[2]*.72],R(p+1),"#ee6d35");p%2===0&&x.bar(s?pn:Le,R(p),b,.094)}let g=Qn(e,x);g.position.y=.84,d.push(p=>g.rotation.z=m*(.22+.6*se(p*(s?1.8:2.7))))}}let h=new i;if(a)for(let m=-1;m<=1;m++){let x=.41*m;Je(h,"y",[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],[1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],[x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][m+1])}else for(let m=0;m<(s?12:6);m++){let x=.85-m*(s?.052:.09);h.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][m%3]:o,0,a?-m*.51:.19*m,-m*(a?.27:.78),x,x,.98),s&&h.part("cone",Le,0,.19*m+x,-m*.78,.47,1.42,.47)}let u=Qn(e,h);return u.position.z=-2.46,Qn(e,n),e.userData.tick=m=>{u.rotation.y=.36*se(m*1.86);for(let x of d)x(m)},e}function Wg(i,t){let e=[];for(let s=0;s<14;s++){let r=new de;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?pn:tn),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],pn),Qn(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),f=l-c,d=se(c*517+n)*qh,h=ci(d),u=se(d),m=7+Math.floor(8*(.5+.499*se(c*183+n)));for(let[x,g]of e.entries()){if(g.visible=x<m&&f<.39,!g.visible)continue;let p=(f-.19)*1570-6*x,T=(x%2?1:-1)*(3+x*3)+se(c+n)*60;g.position.set(r+h*p-u*T,a+36+se(x*4.2)*6+1.37*se(s+x),o+u*p+h*T),g.rotation.y=wl(h,u),g.children[0].rotation.z=.66*se(s*10+x),g.children[1].rotation.z=-g.children[0].rotation.z}}}function Yh(i,t,e,n,s){let r=Vg(n,s),a=Wg(i,t),o=new Map;function l(u,m=0){let x=u==="mermaid"?u+m:u;if(!o.has(x)){let p=u in Tl?Gg(t,u):Hg(t,u,m);i.add(p),o.set(x,p)}let g=o.get(x);return g.visible=!0,g}let c,f;function d(u,m){let x=Math.floor(u/1500),g=Math.floor(m/1500),p=Math.imul(x,73856093)^Math.imul(g,19349663);if(p!==c){c=p,f=null;let T=Math.abs(Math.sin(p*1e-4)*12345)%1,R=x*1500+750,b=g*1500+750;T<.36&&s(R,b).offshore>480&&!r.some(A=>nr(R-A.x,b-A.z)<1100)&&(f={kind:T<.16?"shark":T<.26?"whale":T<.3?"kraken":T<.34?"serpent":"isleback",x:R,z:b,size:.72+Math.abs(p)%10*.074})}return r.find(T=>nr(T.x-u,T.z-m)<580)||f}function h(u,m,x,g,p){a(u,x,g,p);for(let w of o.values())w.visible=!1;if(m?.culture){let w=$o(m);if(!w)return;let _=m.sites.find(D=>D.kind==="town"&&nr(D.x+m.x-x,D.z+m.y-p)<252);if(!_)return;let M=l(w),P=w==="unicorn",O=w==="dragon",C=u*(P?.39:O?.18:.26)+(P?-.71:m.id*.07),L=P?3.2:O?64:52,z=P?9:38,k=_.x+L*se(C),V=_.z+(P?20:-22)+z*ci(C),N=P?1.04:O?2.37:1.74;M.scale.setScalar(N),M.position.set(m.x+k,e(m,k,V)+(P?3.87:O?58+6*se(C*2):49+4*se(C*2)),m.y+V),M.rotation.set(0,wl(L*ci(C),-z*se(C)),P?0:-.2,"YXZ"),M.userData.tick(u);return}if(m)return;let T=d(x,p);if(!T)return;let R=nr(T.x-x,T.z-p);if(R>560)return;let{kind:b,size:A}=T,v=l(b,T.id),S=u*(b==="shark"?.34:.13);if(b==="mermaid")v.position.set(T.x,.19*se(u*1.72),T.z),v.rotation.y=.25*se(u*.71);else{let w=b==="shark"||b==="whale"||b==="serpent";v.scale.setScalar(A*(b==="whale"?2.17:1));let _=w?31*se(S):0,M=w?12*ci(S):0;v.position.set(T.x+_,(b==="shark"?-1.45:0)+A*.92*se(u*1.14)-Math.max(0,R-410)*.35,T.z+M),v.rotation.y=w?wl(31*ci(S),-12*se(S)):.29*se(u*.44)}v.userData.tick(u)}return h.sites=r,h}var{sin:An,cos:ti,hypot:Xg,PI:Zh}=Math;function jh(i,t,e){function n(T){let R=new t,b=T?"#172238":"#407599",A="#e1fdff";R.part("round",b,0,0,0,1.12,1,3),R.part("round",A,0,-.41,.55,.92,.67,2.43),T||R.part("ball",b,0,-.17,2.99,.49,.29,.86),R.part("ball",b,0,0,-2.47,.59,.48,1.85),R.tri([0,.9,.55],[0,T?3:1.87,-1.14],[0,.71,-1.28],b);for(let v of[-1,1])R.tri([0,0,-3],[v*1.74,0,-4.3],[0,0,-4.14],b),R.tri([v*.8,0,1.1],[v*2,-.65,-.67],[v*.9,-.47,-.47],b),R.part("ball",T?A:"#142336",v*.87,.16,1.77,.105,T?.27:.09,T?.53:.13);return R.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let T of[-1,1])r.tri([0,0,.45],[T*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,T*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let T of[-1,1]){for(let R=-1;R<=1;R++)l.bar("#cd361c",[T*.42,.34,R*.24],[T*1.22,0,R*.53],.094);l.part("ball","#ff7431",T*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",T*.25,.74,.31,.11,.15,.11)}let c=l.finish();function f(T){let R=new de,b=["#ff9930","#66edf7","#36253c"][T];for(let A of[-1,1]){let v=new t,S=[.66,.98,1.67][T];v.tri([0,0,.34],[A*S,0,.64],[A*S*.7,0,-.22],b),v.tri([0,0,.36],[A*S*.71,0,-.22],[0,0,-.62],b),v.tri([0,0,.34],[A*S,0,.64],[A*S*.92,0,.83],T===1?"#dafefe":"#372036"),v.part("ball","#272535",0,0,0,.08,.09,T===1?.81:.44),R.add(v.finish())}return R}let d=[f(0),f(1),f(2)],h=[...s,...o,c,...d];for(let T of h)i.add(T),T.visible=!1;let u,m,x,g,p;return(T,R,b,A,v,S,w)=>{for(let N of h)N.visible=!1;if(R?.type==="ridge")return;let _=Xg(b-u,A-m);if((R!==x||u===void 0||_>(R?48:168))&&(p=T,u=b,m=A,x=R,g=S),!R){if(w<220)return;let N=7*Math.max(0,1-(T-p)*2,((_||0)-96)/60),D=ti(u*8e-4+m*4e-4)>.32;for(let[y,U]of o.entries()){let I=(T+u*.003+m*.005+100)%8.3-y*.107;if(I>1.28||I<0)continue;let F=23+9*I+y*.8,E=9+6*An(y*2.3),B=9.6*I*(1.28-I)-.37-N;U.visible=B>-.64,U.position.set(u+F*ti(g)-E*An(g),B,m+F*An(g)+E*ti(g)),U.rotation.set(-Math.atan2(9.6*(1.28-2*I),9),Zh/2-g,0,"YXZ")}for(let y=0;y<3;y++){if(y===2?!D:y<2&&D)continue;let U=s[y],I=T*(y===2?.64:1.34)+y*.49,F=34+25*An(I*.51)+y*5,E=18*ti(I*.51)-y*7,B=An(I)*(y===2?2.7:3.64)-N;B<-.95||(U.position.set(u+F*ti(g)-E*An(g),B,m+F*An(g)+E*ti(g)),U.rotation.set(-.55*ti(I),Zh/2-g+Math.atan2(18*An(I*.51),25*ti(I*.51)),0,"YXZ"),U.visible=!0)}return}let M=u-R.x,P=m-R.y;if(coastDistance(R,M,P)<36){let N=M+5*ti(T*.81),D=P+5*An(T*.63);coastDistance(R,N,D)>2&&!quay(R,N,D)&&!R.cold&&(c.visible=!0,c.position.set(R.x+N,e(R,N,D),R.y+D));return}if(R.cold)return;let C=v>.47?2:R.wet?1:0,L=T*(C===2?1.28:.71),z=d[C],k=M+10*An(L),V=P+7*ti(L*.71);z.position.set(R.x+k,e(R,k,V)+(C===2?11:2.5)+An(L*2),R.y+V),z.visible=!0,z.rotation.y=Math.atan2(10*ti(L),-4.97*An(L*.71)),z.children[0].rotation.z=.83*An(T*(C===1?36:13)),z.children[1].rotation.z=-z.children[0].rotation.z}}function Jh(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,f=e.kind==="capital",d=["forest","pine","snow","crystal"].includes(t.type),h=["han","edo"].includes(t.culture),u=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[m,x,g,p,T]=Jn(t),R="#ffbd40",b="#774434",A="#384157",v=(z,k)=>n(l+z,c+k),S=(z,k,V,N,D,y,U)=>i.part("box",z,l+k,V,c+N,D,y,U),w=(z,k,V)=>i.blocks.push([l+z,c+k,V]),_=(z,k,V,N,D,y)=>i.part("cylinder",z,l+k,V,c+N,D,y,D);function M(z,k,V){_(b,z,k+5,V,.28,12),i.tri([l+z,k+11,c+V],[l+z+11,k+9,c+V+2],[l+z,k+5,c+V],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let z=e.shore-c,k=e.sign;S(b,0,1.85,z+26*k,14,1,100);for(let V=-24;V<76;V+=2){let N=z+k*V;if(r&&S(V%4?"#ba814c":"#cf9359",0,2.39,N+1*k,14,.12,1.92),V%12===0)for(let D of[-1,1])_(b,6.8*D,0,N,.73,8),r&&_("#f7d392",6.8*D,3.4,N,.81,.72)}for(let V of[-1,1]){let N=V*24,D=k*86,y=v(N,D);un(i,t,l+N,y,c+D,-V*Math.PI/2,1.08,r,!1,"shed"),w(N,D,12);for(let U=0;U<4;U++){let I=V*(12+5*(U%2)),F=(101+5*Math.floor(U/2))*k;S("#ce8842",I,v(I,F)+1.8,F,4,4,4),S(b,I,v(I,F)+2,F,4.2,.5,4.2)}M(V*6,4,z+k*72)}return}if(e.kind==="farm"){let z=v(0,-45);if(un(i,t,l,z,c-45,0,1.36,r,!1,"shed"),w(0,-45,17),t.alien){for(let k of[-39,39])for(let V of[-9,26])un(i,t,l+k,v(k,V),c+V,-Math.sign(k)*Math.PI/2,.92,r,!1,"shed"),w(k,V,11);return}for(let k of[-1,1]){for(let V=0;V<5;V++){let N=k*(17+V*13);S(d?"#935933":"#ae733f",N,v(N,23)+.08,23,11,.3,96);for(let D=0;D<7;D++){let y=D*14-20,U=v(N,y);if(_(b,N,U+3,y,.85,8),i.part(d?"cone":"ball",d?"#235b49":t.dry?"#71973a":"#5f9c31",l+N,U+8,c+y,5,d?17:5,5),r&&!d)for(let I=-1;I<=1;I++)i.part("ball","#ff7531",l+N+I*2,U+7,c+y+4,.88,.88,.88)}}for(let V of[1,3])S(b,k*44,v(0,75)+V,75,68,.5,.7);for(let V=0;V<=6;V++)S(b,k*(10+V*11),v(0,75)+1.9,75,1,4,1)}return}let P=v(0,0);function O(z,k,V,N){let D=v(z,k);if(_(m,z,D+V/2-2,k,N,V+5),w(z,k,N+.7),_(x,z,D+V,k,N*1.1,3),i.part(u?"round":h?"roof":"cone",g,l+z,D+V+(u?2:N),c+k,N*1.29,N*(u?1.22:2.3),N*1.29),r)for(let y=0;y<8;y++){let U=y*Math.PI/4;i.part("box",A,l+z+Math.sin(U)*N,D+V-7,c+k+Math.cos(U)*N,1.7,6,.75,U)}M(z,D+V+N*(u?1.18:1.88),k)}let C=f?-104:-30,L=f?2.5:1.82;if(un(i,t,l,v(0,C),c+C,0,L,r,!0),w(0,C,L*10.5),f){for(let z of[-1,1])O(z*43,C,46,11);for(let z of[-1,1]){for(let k of[-24,104]){let V=z*98;a(i,t,l+V,c+k,n,s,r),r&&o(i,l+V,c+k,n,t)}S(m,z*187,P+12,0,8,25,374),S(m,z*100,P+12,187,174,25,8),S(m,z*94,P+12,-187,188,25,8);for(let k=-180;k<=180;k+=8)if(w(z*187,k,6),w(k,-187,6),Math.abs(k)>13&&w(k,187,6),S(x,z*187,P+26,k,9,5,4),z>0)for(let V of[-187,187])S(x,k,P+26,V,4,5,9);for(let k of[-187,187])O(z*187,k,42,13);O(z*22,187,39,12)}if(r)for(let z of[-1,1]){for(let k of[4,21,23])S(x,z*105,P+k,191.1,153,k===21?.64:1.31,.94),S(x,z*191.1,P+k,0,.94,k===21?.64:1.31,362);for(let k=0;k<4;k++){let V=z*(48+k*36);S(x,V,P+10,191,4.7,26,3.5),S(g,V,P+22,191,6,1.38,4.52),S(p,V,P+16,192.95,2.76,9,.46),i.tri([l+V-1.38,P+11.5,c+193.2],[l+V,P+8.44,c+193.2],[l+V+1.38,P+11.5,c+193.2],p);for(let N of[-1,1])i.tri([l+V,P+18,c+193.4],[l+V+N,P+15,c+193.4],[l+V,P+12,c+193.4],N>0?R:T)}}S(p,0,P+24,187,33,14,10),S(R,0,P+25,192,6,7,1)}else for(let z of[-1,1])for(let k=0;k<6;k++){let V=z*26,N=k*12+6;S("#316538",V,v(V,N)+1.6,N,6,3.5,12),i.part("ball","#639642",l+V,v(V,N)+4,c+N,3,4,3)}}var{PI:Ne,sin:oe,cos:$e}=Math,li=2*Ne,ne="#ffbe3f",kn="#fff2a3",Xe="#121733",bn="#1d4265",El="#f32c23",Ke="#6a3026",Ii="#a1502e",ir="#197d85",qg="#fff1c7";function ze(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Ko(i,t,e){for(let n=0;n<8;n++){let s=n*Ne/4,r=(a,o)=>t(oe(a)*e*o,$e(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),kn),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),ne)}}function $h(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let f=r[c*3],d=r[c*3+1],h=r[c*3+2],u=e?-f/6:(-.58-h)/3,m=oe(l-6*u)*u;e?s.setXYZ(c,f,d+.24*m,h+.73*m):s.setXYZ(c,f+.38*m,d+.23*m+(o?.7:0)*u,h)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function Kh(i,t){let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,f=new i,d=new i,h="#ffb888",u="#d36b55",m="#221b38",x="#493254",g="#956080",p="#15244a",T="#147a8c",R="#40dfd3",b="#d51a40",A="#8d183e",v="#ffefd4";function S(D,y,U=10){let I=([F,E,B,X],Z)=>[E*oe(Z*li/U),F,X+B*$e(Z*li/U)];for(let F=1;F<y.length;F++)for(let E=0;E<U;E++){let B=y[F-1],X=y[F];ze(D,I(B,E),I(B,E+1),I(X,E+1),I(X,E),B[4])}}function w(D,y,U,I,F){let E=D.finish();return E.position.set(U,I,F),y.add(E),E}S(l,[[2.43,0,0,0,p],[2.64,.61,.43,0,p],[3,.56,.39,0,bn],[3.27,.51,.38,0,p],[4.13,.72,.46,0,bn],[4.48,.79,.39,0,p],[4.6,.31,.27,0,h],[5,.26,.26,0]],12);for(let D of[-1,1]){l.tri([0,3.38,.45],[D*.44,4.49,.4],[0,4.5,.5],v),l.tri([0,3.38,.45],[D*.66,4.11,.3],[D*.44,4.49,.4],T),l.bar(ne,[0,3.38,.46],[D*.44,4.49,.41],.034),l.part("round",T,D*.74,4.35,0,.36,.23,.38),l.part("ball",ne,D*.74,4.45,.02,.35,.15,.39);for(let X=0;X<3;X++)l.part("ball",ne,D*(.18+.09*X),3.49+.2*X,.425,.059,.064,.052);for(let X=-3;X<=3;X++){let Z=X*.46,K=(tt,H)=>[D*(.74+.356*$e(tt)),4.4-H,.38*oe(tt)];l.tri(K(Z-.23,0),K(Z+.23,0),K(Z,.34+.04*$e(X*Ne)),X%2?ne:kn)}let y=new i,U=new i,I=new i,F=new i;S(y,[[-1.72,.168,.16,.08,Xe],[-1.55,.197,.19,.065,p],[-1.26,.19,.202,.034,bn],[-1.13,.207,.204,.017,p],[-.64,.263,.294,0,p],[-.23,.288,.336,0,Xe],[.12,.217,.22,0]]),S(U,[[-1.58,.17,.184,0,Ke],[-1.41,.16,.194,0,Ii],[-1.29,.19,.21,0,Xe],[-1.22,.2,.222,0,Ke],[-.83,.249,.262,-.047,Ke],[-.54,.231,.25,-.041,Ii],[-.5,.256,.29,-.028,ne],[-.455,.27,.3,-.029,Ke],[-.322,.286,.29,-.015,Xe],[-.29,.199,.185,0,p],[.084,.185,.175,0]]),U.part("round",Ke,0,-1.525,.146,.222,.215,.455),U.part("round",Xe,0,-1.672,.148,.235,.108,.476),U.part("box",ne,D*.196,-1.251,0,.046,.122,.18);for(let X=0;X<4;X++){let Z=-.62-.139*X;U.bar(Ii,[D*.103,Z,.19],[-D*.103,Z-.117,.196],.026)}let E=w(y,e,D*.285,3.38,0);E.rotation.z=D*.034,s.push(E),a.push(w(U,E,0,-1.61,.065)),S(I,[[-1.14,.16,.181,0,bn],[-1.025,.193,.194,0,Xe],[-.94,.196,.208,0,bn],[-.89,.23,.23,0,p],[-.54,.211,.216,0,bn],[-.28,.279,.285,0,p],[0,.25,.25,0,p],[.16,.1,.13,0]]),S(F,[[-1.063,.127,.16,0,Ke],[-.824,.123,.153,0,ne],[-.793,.14,.165,0,ir],[-.439,.211,.203,0,ne],[-.398,.22,.209,0,Ke],[-.293,.227,.224,0,p],[-.244,.174,.17,0,bn],[.097,.183,.172,0]]);for(let X=0;X<3;X++)F.part("ball",kn,D*.18,-.467-.11*X,.042,.04,.046,.045);F.part("round",Ke,0,-1.01,0,.146,.203,.194),F.part("ball",ne,D*.138,-.989,0,.042,.103,.104);for(let X=0;X<4;X++){let Z=.13-.083*X;F.bar(h,[0,-1.102,Z],[-D*.056,-1.303+.024*Math.abs(X-1),Z+.024],.044)}F.bar(h,[-D*.076,-.953,.126],[-D*.123,-1.114,.191],.069);let B=w(I,n,D*.763,4.332,0);B.rotation.z=D*.113,r.push(B),o.push(w(F,B,0,-1.012,0))}S(l,[[2.79,.65,.48,0,A],[2.96,.662,.5,0,b],[3.15,.6,.48,0,Ke],[3.38,.6,.46,0,ne],[3.42,.56,.44,0]]),l.part("box",ne,.05,3.265,.5,.48,.27,.084),l.part("box",Ke,.05,3.265,.56,.31,.132,.06),l.bar(Ke,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Ke,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Ii,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",ne,.61,3.06,-.61,.076,.08,.053),S(l,[[4.27,.49,.51,0,A],[4.47,.74,.62,0,b],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,A],[4.71,.25,.24,0]]),l.part("ball",b,.46,4.57,-.49,.3,.28,.27),l.part("ball",p,-.26,4.48,.59,.26,.245,.13),Ko(l,(D,y)=>[D-.26,y+4.48,.74],.225);let _=D=>[-.87+.96*D,2.68+1.096*D,-.565-.057*D];for(let[D,y,U,I]of[[0,1,.169,Ke],[0,.1,.192,ne],[.8,.85,.19,ne],[.92,1,.192,ne],[1,1.11,.131,v],[1.11,1.16,.132,kn]])l.bar(I,_(D),_(y),U);l.part("ball",b,-.435,3.16,-.725,.111,.109,.05);for(let D=0;D<16;D++){let y=D/15;l.part("ball",D%2?ne:kn,.16+.51*y,3.211-.142*oe(Ne*y)+.322*y,.51-.263*y*y,.043,.038,.05)}l.part("round",R,.396,3.106,.48,.061,.116,.065);let M=w(l,n,0,0,0);S(c,[[.03,.08,.1,.36,u],[.17,.36,.36,.29,h],[.41,.638,.568,.16,h],[.8,.765,.702,.07,h],[1.19,.739,.72,.02,h],[1.5,.55,.5,0,m],[1.66,0,0,0]],16),c.part("round",m,0,.964,-.191,.84,.911,.78);let P=(D,y,U=0)=>[D,y,.783-.58*D*D+U];for(let D of[-1,1]){let F=function(E,B,X,Z,K,tt){let H=j=>U(E+$e(j)*X,B+oe(j)*Z,K);for(let j=0;j<14;j++)f.tri(U(E,B,K+.012),H(j*li/14),H((j+1)*li/14),tt)};c.part("ball",h,D*.716,.61,.047,.15,.215,.15),c.part("ball",ne,D*.79,.437,.12,.088,.096,.086),c.part("cliff",R,D*.79,.28,.12,.065,.21,.072);let y=(E,B,X=0)=>P(D*E,B,X),U=(E,B,X=0)=>y(E,B,X+.021),I=(E,B,X=0)=>U(.108+.417*E,.066*E-.035+(B?.145:-.117)*oe(Ne*E)**.68,X);for(let E=0;E<10;E++){let B=E/10,X=(E+1)/10;ze(f,I(B,0),I(X,0),I(X,1),I(B,1),"#fff9eb");let Z=K=>{let tt=I(K,1,.083);return tt[1]+=.022+.038*K,tt};ze(f,I(B,1,.082),I(X,1,.082),Z(X),Z(B),Xe)}F(.301,.005,.131,.15,.016,Xe),F(.301,-.009,.111,.117,.032,"#007483"),F(.301,-.051,.097,.067,.048,R),F(.301,.034,.062,.094,.061,Xe),F(.3-D*.061,.07,.041,.045,.097,"#fffff5"),F(.348,-.063,.021,.02,.087,kn),f.tri(U(.399,.13,.082),U(.472,.067,.08),U(.599,.142,.051),Xe),f.tri(U(.429,.119,.083),U(.508,.059,.081),U(.557,.179,.049),Xe),c.tri(y(.101,.969,.014),y(.432,1.065,.013),y(.285,.969,.025),m),c.tri(y(.285,.969,.025),y(.432,1.065,.013),y(.592,1.02,.003),m);for(let E=0;E<3;E++){let B=.38+E*.056;c.tri(y(B,.569,.01),y(B+.029,.616,.011),y(B+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],u),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let D=0;D<8;D++){let y=(E,B)=>P(.357*E-.174,.365+.063*(2*E-1)**2+.023*E-(1-E)*E*B,-.024),U=D/8,I=(D+1)/8;ze(c,y(U,0),y(I,0),y(I,.302),y(U,.302),"#7f283d");let F=E=>{let B=y(E,.138);return B[2]+=.014,B};c.tri(y(U,0),y(I,0),F((U+I)/2),v)}function O(D,y,U,I,F,E){let[B,X,Z]=D,K=[B+(y[0]-B)*.39+I,X+(y[1]-X)*.42,Z+(y[2]-Z)*.39+F],tt=W=>[K[0]+W*U*F/.22,K[1],K[2]-W*U*I/.22],H=tt(-1),j=tt(1),et=[K[0]+I*.43,K[1],K[2]+F*.43];c.tri(D,H,et,E),c.tri(D,et,j,m),c.tri(H,y,et,m),c.tri(et,y,j,E),c.tri(H,D,j,m),c.tri(H,j,y,m);let ot=W=>et.map((at,pt)=>at+(y[pt]-at)*W+(pt===0?I:pt===2?F:0)*.046);c.tri(H,ot(.06),ot(.19),g)}for(let D=-5;D<=5;D++){let y=Ne+D*.324;O([.68*oe(y),1.42,.67*$e(y)-.13],[1.02*oe(y+.19),.13+.23*$e(D*2),1.05*$e(y+.19)-.09],.251,.213*oe(y),.213*$e(y),D%3?x:g)}for(let[D,y,U]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])O([D,1.61,.51],[y,U,.86-.88*y*y],.191,.05,.226,x);S(c,[[1.37,.92,.85,0,A],[1.64,.918,.86,0,b],[1.75,.89,.847,0,p],[2.05,.808,.741,0,Xe],[2.16,.04,.04,0]],14);let C=(D,y,U=0)=>{let I=.5+.5*$e(3*D),F=.73+y*(.94-.47*I);return[F*oe(D),1.371+U+.585*y*y*I+.117*oe(D),F*$e(D)]};for(let D=0;D<30;D++){let y=li*D/30,U=li*(D+1)/30;for(let I of[.5,1])ze(c,C(y,I-.5),C(U,I-.5),C(U,I),C(y,I),I<1?bn:Xe);ze(c,C(y,1),C(U,1),C(U,1,.08),C(y,1,.08),ne)}for(let D of[-1,1]){let y=D<0?-1.018:1.209;c.part("round",T,0,1.864,y,.369,.345,.112),Ko(c,(U,I)=>[U,1.864+I,y+D*.128],.348)}for(let D=0;D<30;D++){let y=D*li/30,U=(D+1)*li/30;ze(c,C(y,.851,.028),C(U,.851,.028),C(U,.906,.028),C(y,.906,.028),b),D%2===0&&c.tri(C(y,.85,.031),C(U,.85,.031),C((y+U)/2,.72,.031),ne)}let L=(D,y)=>[-.69-1.89*D+.206*oe(D*Ne)+y,1.626+3.19*D-1.97*D*D+y*.887,-.476+.273*oe(D*Ne)];for(let D=0;D<16;D++){let y=D/16,U=(D+1)/16;c.bar(kn,L(y,0),L(U,0),.025);for(let I of[-1,1]){let F=.393*I*oe(y*Ne),E=.393*I*oe(U*Ne);ze(c,L(y,0),L(U,0),L(U,E),L(y,D%3?F:F*.39),D>12?v:I<0?T:R),c.tri(L(y,.16*F),L(U,E),L(U,.71*E),I<0?R:v)}}for(let D=0;D<10;D++){let y=(F,E)=>[-.89-1.47*F+.28*oe(Ne*F)+E*.4,1.72+.52*F+.44*oe(Ne*F)+E,-.66-.39*F],U=D/10,I=(D+1)/10;ze(c,y(U,0),y(I,0),y(I,.22*oe(Ne*I)),y(U,.22*oe(Ne*U)),D>7?kn:b),c.tri(y(U,0),y(I,0),y(I,-.14*oe(Ne*I)),ne)}for(let D of[-1,1])for(let y=0;y<4;y++){let U=y*.091;O([D*(.578+U),1.369,.463-U],[D*(.622+U),.496-y*.136,.521-U],.136,D*.064,.12,x)}let z=w(c,M,0,4.718,0),k=w(f,z,0,.768,0);z.scale.set(.717,.722,.721);for(let D of[-1,1]){let y=(I,F)=>[D*(.057+I*(.581+.58*F)+F*.17),2.965-F*(1.59-.36*I),-.59-.54*F+I*I*.616];for(let I=0;I<6;I++){let F=I/6,E=(I+1)/6;for(let[B,X,Z]of[[0,.69,p],[.69,.889,T],[.889,.942,ne],[.942,1,Xe]])ze(d,y(F,B),y(E,B),y(E,X),y(F,X),Z);d.tri(y(F,.69),y(E,.69),y((F+E)/2,.852),R)}let U=(I,F)=>[.46+I*(D===1?2.44:.85),4.558-.82*I+.16*oe(I*7)+F*(1-I*.36)-(D<0?.47*I:0),-.59-I*(D===1?2.4:2.93)];for(let I=0;I<14;I++){let F=I/14,E=(I+1)/14;ze(d,U(F,-.26),U(F,.26),U(E,.26),U(E,-.26),I===12?ne:D===1?b:A),ze(d,U(F,.26),U(F,.31),U(E,.31),U(E,.26),I===12?v:"#ff7151")}}let V=(D,y,U=0)=>[-.655+D*.934-y*(1.32-.61*D)+.13*oe(y*Ne),4.547-y*(2.77-.63*D+.162*$e(D*6*Ne))-.145*D,-.633-y*(1.61+.22*oe(D*Ne))+.094*$e(D*6*Ne)*y-U];for(let D=0;D<18;D++){let y=D/18,U=(D+1)/18,I=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let F=1;F<I.length;F++){let E=I[F-1],B=I[F],X=[p,bn,T][D%3];ze(d,V(y,E),V(U,E),V(U,B),V(y,B),D===0||D===17?ne:F<5?X:F===5?ir:F===6?R:F===7?ne:Xe)}D%3===0&&d.tri(V(y,.865,.018),V(U,.865,.018),V((y+U)/2,.574,.018),kn)}Ko(d,(D,y)=>V(.49+.71*D,.424-.37*y,.088),.44),$h(n,d,!1);let N=n.userData.tick;return e.userData.tick=(D,y,U)=>{if(!e.visible)return;N(D,y),k.scale.y=1-.972*Math.max(0,1-Math.abs(D%4.38-3.91)*12),z.rotation.y=(y?.036:.164)*oe(D*1.42),z.rotation.z=.039*oe(D*1.32)+(y?.045*s[0].rotation.x:0),z.rotation.x=y?.038*oe(D*9):.047*oe(D*1.84),M.position.y=.029*oe(D*2.55);let I=y?U===void 0?s[0].rotation.x/.69:oe(U):0,F=.69*Math.abs(I),E=Math.min(1,Math.max(0,(F-.28)/.22)),B=1.61*(1-$e(F))+1.67*(1-$e(.31*F))+.046*F+.19*Math.abs(I)*E;n.position.y=.54-B;for(let X=0;X<2;X++){let Z=.69*(X?-I:I);s[X].position.y=3.38-B,a[X].rotation.x=Z<0?-Z*.69:Z*.36,o[X].rotation.x=-.186-(y?.31*Math.max(0,-r[X].rotation.x):.032*oe(D*1.93+X))}},{group:e,legs:s,arms:r}}function Qh(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,d,h)=>{let[u,m,x]=s[f];return[d*m*(.62+h*.38),-1.3+h*(x+1.3),u]},a=[Ke,Ii,Ke,Ii,ne,bn,bn,ne];for(let f=0;f<s.length;f++){for(let d of[-1,1])if(f){for(let u=0;u<8;u++)ze(n,r(f-1,d,u/8),r(f,d,u/8),r(f,d,(u+1)/8),r(f-1,d,(u+1)/8),a[u]);let h=(u,m)=>{let x=r(u,d,1);return x[1]+=m,x};n.bar(bn,h(f-1,0),h(f-1,1.02),.127),n.bar(Ii,h(f-1,1),h(f,1),.145),n.bar(ne,h(f-1,.5),h(f,.5),.053)}if(f)ze(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let d=0;d<8;d++)ze(n,r(0,-1,d/8),r(0,1,d/8),r(0,1,(d+1)/8),r(0,-1,(d+1)/8),a[d])}n.part("box",bn,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",ne,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",ir,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let d of[.88,1.71])n.part("box",kn,f*d,4.04,-8.59,.67,1.21,.12),n.part("box",ne,f*d,4.03,-8.68,.78,.093,.08),n.part("box",kn,f*2.36,4.05,-7+1.57*(d-1.3),.09,1.14,.84);n.part("box",ne,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Ke,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",Xe,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(ne,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let d=1;d<6;d++){let[h,u,m]=r(d,f,.75);n.part("round",ne,h,u,m,.16,.29,.29),n.part("round",Xe,h+f*.09,u,m,.14,.2,.2)}}n.part("round",ir,0,2.36,-8.77,.96,.98,.15),Ko(n,(f,d)=>[f,2.36+d,-8.97],.95),n.bar(Ii,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",ne,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",Xe,f*.67,5.56,11.32,.18,.24,.25);for(let d=0;d<3;d++)n.tri([f*.41,5.5,10.31],[f*(2.94-d*.54),7.3-.47*d,8.56-d*.44],[f*.48,4.79,10.45-d*.4],d%2?ne:kn)}n.part("cylinder",Ke,0,9.62,0,.25,16.8,.25),n.bar(Ii,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(Ke,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(ne,[f*5,14.41,0],[0,16.57,0],.071);for(let d=0;d<8;d++){let h=d/8,u=(d+1)/8,m=p=>[f*3.37*p,15.75-p*13.35,4.86*p],x=m(h),g=m(u);n.bar(Xe,x,g,.061),n.tri(x,g,[x[0]+f*.44,x[1]-.9,x[2]-.99],d%2?ne:El)}}let o=(f,d,h=0)=>[f,d,.36+2.34*oe((d-5.44)*Ne/9)-h];for(let f=0;f<18;f++){let d=5.44+.5*f;for(let[h,u]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let m=f===1||f===16?ne:f===0||f===17||h!==-4.21?ir:qg;ze(n,o(h,d),o(u,d),o(u,d+.5),o(h,d+.5),m)}}let l=(f,d)=>o(d*oe(f),9.95+$e(f)*d,.112);for(let f=0;f<32;f++){let d=li*f/32,h=li*(f+1)/32;ze(n,l(d,2.09),l(h,2.09),l(h,2.44),l(d,2.44),El)}for(let f=0;f<8;f++){let d=f*Ne/4;for(let h of[-1,1]){let u=(g,p)=>o(g*oe(d)+p*$e(d),9.95+g*$e(d)-p*oe(d),.26),m=f%2?1.99:3.31,x=h<0?bn:ir;n.tri(u(0,0),u(.79,h*.49),u(.79,0),x),ze(n,u(.79,0),u(.79,h*.49),u(.5*m+.395,h*.245),u(.5*m+.395,0),x),n.tri(u(.5*m+.395,h*.245),u(.5*m+.395,0),u(m,0),x)}}n.part("ball",ne,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let f=0;f<10;f++){let d=f/10,h=d+.1,u=(m,x)=>[-6*m,16.63+x*(.95-.32*m)+.16*oe(5*m),0];ze(c,u(d,-1),u(h,-1),u(h,1),u(d,1),f===2?ne:El)}return $h(e,c,!0),e}function Qo(i,t,e,n,s,r,a){let[o,l,c,f,d]=Jn(t),h=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),u=[];for(let T of[-1,1])for(let R of[-1,1])u.push([T*24,R*24,R>0?Math.PI:0]),(!h||T===R)&&u.push([T*51,R*(22+4*r()),R>0?Math.PI:0]),!h&&r()>.28&&u.push([T*(22+4*r()),R*51,-T*Math.PI/2]);let m=t.sites.find(T=>T.x===e&&T.z===n&&["port","town"].includes(T.kind)),x=tu(t);if(m)Yg(i,t,e,n,s,a,m);else if(x>.42)for(let T of[-1,1])for(let R of[-1,1]){let b=e+T*50,A=n+R*49;(x>.79||T===R)&&roadDistance(t,b,A)>16&&coastDistance(t,b,A)>30&&u.push([T*50,R*49,R>0?Math.PI:0])}let g=(t.style+Math.floor(r()*u.length))%u.length;for(let[T,[R,b,A]]of u.entries()){let v=e+R,S=n+b,w=T===g?1.05:.87+.13*r();un(i,t,v,s(v,S),S,A,w,a,T===g),i.blocks.push([v,S,w*10.6+.6])}if(!a)return;let p=tr(t)==="giant"?6:0;m?.kind==="town"&&t.alien&&Mh(i,t,e,n+45,s),m&&Ph(i,t,e,n,s,h);for(let T of[-1,1]){let R=n+T*35,b=s(e,R);for(let v of[-1,1]){let S=e+13*v,w=s(S,R);i.part("cylinder",l,S,w+7+p/2,R,.45,16+p,.45),i.part("ball",d,S,w+15+p,R,.9,1.41,.9),i.part("roof",c,S,w+16.5+p,R,1.72,1.5,1.72),i.blocks.push([S,R,1.25])}if(h||t.alien)continue;let A=(v,S=0)=>[e-13+v*26,b+14+p-7*v*(1-v)-S,R+.18*S];for(let v=0;v<10;v++)i.bar(l,A(v/10),A((v+1)/10),.1),i.tri(A((v+.1)/10),A((v+.9)/10),A((v+.5)/10,2.7),[f,o,d][v%3])}}function tu(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function Yg(i,t,e,n,s,r,a){let o=a.kind==="town",l=tu(t),c=Math.round((o?32:17)*l),f=[];for(let m of[1,-1])for(let x of[-1,1])f.push([51*m,51*x,x>0?Math.PI:0]);for(let m=0;m<(o?3:2);m++){let x=78+m*26;for(let g of[0,1])for(let p of[-1,1])for(let T of[-1,1])!o&&g===1||f.push(g?[T*24,p*x,T*-Math.PI/2]:[p*x,T*24,T>0?Math.PI:0])}if(o)for(let m of[78,104,130])for(let x of[-1,1])for(let g of[-1,1])f.push([x*m,g*51,g>0?Math.PI:0],[g*51,x*m,-g*Math.PI/2]);let d=0,h=[0,0,0,0],u=new Map;for(let[m,x,g]of f){if(d>=c)break;let p=e+m,T=n+x;if(coastDistance(t,p,T)<32||roadDistance(t,p,T)<17||t.sites.some(S=>S!==a&&Math.hypot(p-S.x,T-S.z)<(S.kind==="capital"?294:180)))continue;let R=s(p,T);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,w])=>Math.abs(R-s(p+S,T+w))>2.7))continue;let b=.81+.12*Math.abs(Math.sin(p*71+T));un(i,t,p,R,T,g,b,r),i.blocks.push([p,T,10.6*b+.6]),d++;let A=Math.abs(m)>Math.abs(x)?m:x,v=(A===m?0:2)+(A>0?1:0);if(h[v]=Math.max(h[v],Math.abs(A)),r&&Math.min(Math.abs(m),Math.abs(x))===51){let S=Math.abs(m)>=Math.abs(x)?0:1,w=S+","+Math.sign(m)+","+Math.sign(x),_=S?x:m;u.set(w,{axis:S,along:_,side:Math.sign(S?m:x)})}}for(let{axis:m,along:x,side:g}of u.values()){let p=(T,R)=>{let b=Math.sign(x)*T,A=g*37.5+R,v=e+(m?A:b),S=n+(m?b:A);return[v,s(v,S)+.17,S]};for(let T=5;T<Math.abs(x);T+=4){let R=p(T,-1.8),b=p(T,1.8),A=p(T+4,1.8),v=p(T+4,-1.8);i.tri(R,b,A,"#ab885f"),i.tri(R,A,v,"#ab885f")}}r&&h.forEach((m,x)=>{let g=(p,T)=>{let R=x%2?p:-p,b=e+(x<2?R:T),A=n+(x<2?T:R);return[b,s(b,A)+.14,A]};for(let p=65;p<m;p+=4){let T=g(p,-5),R=g(p,5),b=g(p+4,5),A=g(p+4,-5),v=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(T,R,b,v),i.tri(b,A,T,v)}})}function eu(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,f]=Jn(t);for(let d=0;d<e.n;d++)for(let h of[-1,1]){let[u,m]=e.point(36+d*e.step,h*22),x=.78+.12*Math.abs(Math.sin(u+m));if(un(i,t,u,n(u,m),m,r-h*Math.PI/2,x,s,d===e.n-1&&h===1),i.blocks.push([u,m,10.6*x+.6]),!s)continue;let g=36+d*e.step,p=(v,S)=>{let[w,_]=e.point(g+v,h*S);return[w,n(w,_)+.13,_]},T=p(-2,4),R=p(2,4),b=p(2,16),A=p(-2,16);if(i.tri(T,R,b,"#b79064"),i.tri(T,b,A,"#b79064"),d===0||d===e.n-1){let[v,S,w]=p(-7,8);i.part("cylinder",o,v,S+3,w,.22,6,.22),i.part("ball",f,v,S+6,w,.81,1,.81),i.part("roof",l,v,S+7,w,1,.7,1)}}}function nu(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:f,max:d,min:h}=Math,u=2*f,m=s(e,n),x="#f4b23c",g="#ffe985",p="#a05b33",T="#ffeecc",R="#233856",b="#1e8a97",[A,v,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[R,b,"#f97889"],w=(y,U,I)=>[e+y,m+U,n+I],_=(y,U,I,F,E,B,X,Z,K=0)=>i.part(y,U,...w(I,F,E),B,X,Z,K),M=(y,U,I)=>i.blocks.push([e+y,n+U,I]),P=(y,U)=>s(e+y,n+U)-m,O=(y,U,I,F,E,B=E,X=E)=>_(a?"round":"ball",y,U,I,F,E,B,X),C=(y,U,I,F=3)=>_("cylinder",y,0,U,0,I,F,I),L=(y,U,I,F,E,B,X,Z=0)=>_("box",y,U,I,F,E,B,X,Z),z=(y,U,I,F)=>i.bar(y,w(...U),w(...I),F),k=(y,U,I,F)=>i.tri(w(...U),w(...I),w(...F),y);function V(y,U,I,F,E){let B=h(P(U,I)-6,F-3);_("cliff",y,U,(F+B)/2,I,E,F-B,E),M(U,I,E+.9)}function N(y,U,I,F,E=0,B=0,X=0,Z=u){let K=a?32:12,tt=a?6:3;function H(j,et){let ot=X+(Z-X)*j/K,W=u*et/tt,at=I+F*c(W),pt=c(ot)*at,vt=l(ot)*at,mt=l(W)*F,yt=vt*c(B)-mt*l(B),_t=vt*l(B)+mt*c(B);return[pt*c(E)-_t*l(E),U+yt,pt*l(E)+_t*c(E)]}for(let j=0;j<K;j++)for(let et=0;et<tt;et++){let ot=H(j,et),W=H(j+1,et+1);k(y,ot,H(j,et+1),W),k(y,ot,W,H(j+1,et))}}function D(y,U,I,F,E,B,X){k(B,y,U,E),k(B,U,F,E),k(X,y,E,I),k(X,E,F,I)}switch(o){case"orrery":{V(A,0,0,25,19),C(x,24,20),C(b,29,14,7),O(g,0,82,0,18);for(let y=0;y<3;y++){let U=30+11*y,I=.5*y+.07*t.style,F=y===1?-.8:.39+y*.42;if(N(y===1?v:x,82,U,1.8,I,F),O(y===2?S:v,U*c(I),82,U*l(I),5+y),a){O(T,-U*c(I),82,-U*l(I),3);for(let E=0;E<12;E++){let B=E*u/12;_("ball",y===0?g:x,c(B)*U*c(I)-l(B)*U*l(F)*l(I),82+l(B)*U*c(F),c(B)*U*l(I)+l(B)*U*l(F)*c(I),2,2,2)}}}if(a)for(let y=0;y<8;y++){let U=c(y*f/4)*46,I=l(y*f/4)*46;V(A,U,I,18,4),_("cone",x,U,24,I,5,14,5),O(g,U,32,I,1.8)}break}case"fossil":{for(let y=0;y<8;y++){let U=-49+13*y,I=l(y*.65)*7,F=.68+.44*l(y*.45),E=P(I,U);O(T,I,E+36*F,U,5*F,5*F,10);for(let B of[-1,1]){let X=I+22*B*F,Z=P(X,U);M(X,U,3.1);let K=[X,Z-3,U],tt=[I+B*28*F,E+21*F,U],H=[I,E+36*F,U];a?(z("#e9cd9d",K,tt,2.65*F),z(T,tt,H,3.3*F),_("ball",T,...tt,4*F,4*F,4*F),_("cone",T,I+4*B,E+42*F,U,3,15*F,3)):(k(T,K,tt,[X-5*B,E+19*F,U+3]),k(T,tt,H,[X-5*B,E+19*F,U+3]))}}O(T,-5,25,52,20,19,17),O("#dbb980",-5,16,64,11,9,13),M(-5,55,17);for(let y of[-1,1])if(O(R,-5+y*10,26,64,6,7,6),z(T,[-5+11*y,35,49],[-5+19*y,62,29],4.5),a)for(let U=0;U<5;U++)_("cone",T,-5+9*y,10,52+U*4,2,9,2);break}case"falls":{let y=["#445c74","#617f83","#526573"];for(let U=-3;U<=3;U++){let I=U*17,F=-30+U*U*3,E=108-U*U*8+l(U*4)*10;if(V(y[(U+3)%3],I,F,E,19),_("cliff","#69af47",I,E,F,16,5,15),a)for(let B=0;B<7;B++){let X=B*u/7,Z=I+12*c(X),K=F+12*l(X);_("ball",B%2?"#408146":"#91c940",Z,E+3,K,6,6,6),U&&z("#377c4a",[Z,E,K],[Z+2,E-23*r(),K+5],1)}}for(let[U,I,F]of[[109,-14,8],[69,-1,15],[34,10,20]]){let E=U>90?68:U>40?33:2;if(E>2&&(L("#416273",0,E/2,I-4,F*2+11,E,28),M(0,I,15)),L("#4bbad8",0,(U+E)/2,I,F*2,U-E,6),a)for(let B=-5;B<=5;B++){let X=B*F*.2;L(B%2?"#85ecfa":"#b9fbff",X,(U+E)/2,I+3.2,.5+r(),U-E,.8),_("ball","#e4ffff",X,E+1,I+5,4,r()*6+1,5)}}_("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let y of[-1,1])if(V(A,18*y,0,28,11),z(x,[y*18,21,0],[y*48,81,0],6),z(g,[y*48,81,0],[y*30,108,0],5),O(v,y*30,108,0,8),a)for(let U=1;U<7;U++){let I=35+U*7,F=y*(25+U*3.5);D([F,I,0],[F+10*y,I+14,1],[F+7*y,I,0],[F+18*y,I+20,0],[F+9*y,I+6,3],T,S)}if(L(p,0,86,0,88,5,6),L(x,0,22,0,47,10,11),a)for(let y=-8;y<=8;y++){let U=y*4;z(g,[U,22+d(0,Math.abs(U)-17)*2,0],[U,89,0],.44),_("ball",v,U,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let y=o==="icegate",U=y?"#70bfdc":"#cea279",I=y?"#d5ffff":"#f9dca1";N(U,40,39,7,0,0,0,f),N(I,40,45,2,0,0,0,f);for(let F of[-1,1])if(V(U,39*F,0,43,10),L(I,39*F,40,0,22,5,23),V(U,58*F,-14,60,8),_("cone",I,58*F,77,-14,9,35,9),a)for(let E=0;E<7;E++){let B=F*(24+E*5),X=15+E*3,Z=P(B,X)+8+r()*37;V(U,B,X,Z,4),_(y?"cone":"box",I,B,Z+2,X,7,y?25:5,7),y||_("ball","#699755",B,Z+6,X,5,2,5)}if(y){N("#affaff",49,16,1.6);for(let F=0;F<6;F++)z(T,[0,49,0],[c(F*f/3)*19,49+l(F*f/3)*19,0],1.4)}else if(O(g,0,80,0,10),N(x,80,15,2),a)for(let F=0;F<11;F++){let E=F*f/10;z(x,[c(E)*16,80+l(E)*16,0],[c(E)*28,80+l(E)*28,0],1.6)}break}case"orchid":case"lotus":{let y=o==="orchid",U=y?88:24;V("#317953",0,0,U,y?7:13);for(let I=0;I<18;I++){let F=I*2.4,E=I%3,B=63-E*15,X=U-16+E*9,Z=(K,tt,H)=>[K*c(F+H),tt,K*l(F+H)];if(D([0,X,0],Z(B*.66,X+10,-.48),Z(B*.66,X+10,.48),Z(B,X+18+E*11,0),Z(B*.64,X+3,0),E===0?"#429b69":S,E===0?"#207052":E===1?"#d24b86":T),a&&E!==0){let K=Z(12+r()*9,U+20+r()*14,0);z(x,[0,U,0],K,.82),O(g,...K,2.6)}if(y&&E===0){let K=Z(45,X+10,0),tt=Z(45,X-23,0);z("#68a558",K,tt,.9),O(v,...tt,4,8,4)}}O(x,0,U+5,0,15,12,15),O(g,0,U+23,0,9,14,9);break}case"windmill":{V(T,0,0,72,21),C(A,71,21),_("cone",v,0,84,0,22,28,22),C(x,46,23,4),O(x,0,99,0,3),O(p,0,62,22,6);let y=i.rotor=new i.constructor;for(let U=0;U<4;U++){let I=U*f/2+.4+t.style*.22,F=(E,B)=>[E*c(I)-B*l(I),E*l(I)+B*c(I),0];y.bar(p,F(1,0),F(52,0),1.6);for(let E=0;E<6;E++){let B=10+7*E,X=E===4?S:T;y.tri(F(B,0),F(B+7,0),F(B,12),X),y.tri(F(B+7,0),F(B+7,12),F(B,12),X),a&&y.bar(x,F(B,0),F(B,12),.4)}}if(a)for(let U=0;U<16;U++){let I=U*f/8;L(A,l(I)*18,56,c(I)*18,4,7,1,I),L(g,l(I)*18.6,56,c(I)*18.6,2,5,1,I),_("cylinder",p,l(I)*22,49,c(I)*22,.52,6,.52)}break}case"forge":{V("#582c3a",0,0,32,28),C("#fa5825",32,29),L(R,0,42,0,61,18,29),L("#713944",0,51,0,65,3,32);for(let y of[-1,1])k(R,[30*y,35,15],[30*y,52,15],[54*y,52,0]),k(R,[30*y,35,-15],[30*y,52,-15],[54*y,52,0]),k("#fb8447",[30*y,52,15],[30*y,52,-15],[54*y,52,0]),V("#532b3e",y*43,-22,68,11),_("cone","#ff6c24",43*y,83,-22,8,38,8);if(L("#441c36",0,71,0,26,28,27),L(x,0,72,0,28,9,29),z(p,[0,77,0],[45,119,0],5),O(x,45,119,0,7),a)for(let y=0;y<42;y++){let U=r()*u,I=23+r()*32;_("ball",y%2?g:"#ff6827",c(U)*I,30+r()*47,l(U)*I,1.5,2.4,1.5)}break}case"nautilus":{V("#ed8564",0,0,27,21);let y=a?56:19;for(let U=0;U<y;U++){let I=U/y,F=-I*2.22*u,E=6+42*I*I,B=6+19*I,X=c(F)*E,Z=54+l(F)*E;O(U%2?T:S,X,Z,0,B,B,B*1.19),a&&U%4===0&&z(x,[X,Z,0],[X+c(F)*B*1.4,Z+l(F)*B*1.4,0],2)}if(O("#dcffff",0,54,14,10),a)for(let U=0;U<14;U++){let I=U*u/14,F=c(I)*43,E=l(I)*31;O(U%2?v:"#ffa080",F,P(F,E)+1,E,6,6+r()*11,5)}break}case"kites":{for(let y=-1;y<=1;y++){let U=y*19,I=y*33,F=115-y*y*37+y*7,E=y===0?S:y===1?v:b;V(p,U-21,I,F,2.6),O(x,U-21,F,I,4),O(E,U+9,F-8,I,24,11,10);for(let B of[-1,1])if(k(E,[U+20,F-8,I],[U+49,F-8+B*18,I],[U+39,F-8,I+3]),k(x,[U+6,F-8,I+B*7],[U+18,F-11,I+B*6],[U+24,F-16,I+B*18]),O(T,U-4,F-6,I+B*8,4),O(R,U-5,F-6,I+B*10,2.5),a)for(let X=0;X<5;X++)z(X%2?T:x,[U+7+X*4,F-2,I+B*6],[U+4+X*4,F-9,I+B*9],1);a&&z(x,[U-21,F,I],[U-14,F-8,I],.7)}break}case"hourglass":{V(A,0,0,12,33),C(x,13,36),C(A,100,36,7),C(x,96,36);let y=a?30:10;for(let U=0;U<y;U++){let I=U*u/y,F=(U+1)*u/y;k(U%2?"#ffbe53":g,[0,51,0],[c(I)*26,94,l(I)*26],[c(F)*26,94,l(F)*26]),a&&_("ball",x,c(I)*32,104,l(I)*32,2,4,2)}_("cone",x,0,27,0,27,30,27),z(g,[0,37,0],[0,56,0],1.5);for(let U=0;U<6;U++){let I=U*u/6;z(p,[c(I)*31,12,l(I)*31],[c(I)*31,102,l(I)*31],3.5),O(v,c(I)*31,108,l(I)*31,5)}_("cone",A,0,110,0,25,15,25),O(g,0,120,0,5);break}case"moth":{V(A,0,0,44,9),O(R,0,62,0,7,29,7),O(x,0,87,0,9);for(let y of[-1,1]){z(x,[0,85,0],[y*16,109,0],1.3),O(g,y*16,109,0,3);for(let U of[-1,1]){let I=(E,B,X)=>[y*E,66+U*B,X],F=51+17*U;if(D(I(0,0,0),I(25,55,-5),I(F,6,-7),I(F,49,-15),I(F*.66,20,9),A,v),D(I(8,5,2),I(27,43,1),I(F-8,10,0),I(F-3,41,-10),I(F*.66,20,11),S,x),O(A,...I(F*.66,20,12),9,10,4),O(v,...I(F*.66,20,15),6,7,3),a)for(let E=0;E<6;E++)_("ball",g,...I(F*E/8,7*E,-1),2,2,2)}}break}}}var{sin:ut,cos:St,sqrt:ou,hypot:ui,atan2:Ix,pow:iu,abs:qt,max:Be,min:zn,PI:en}=Math,Fe=2*en,Yi=(...i)=>new nt(...i),hi=i=>new Vt(i),Zg={box:new as,ball:new Er(1,0),round:new Er(1,1),cylinder:new Zs(1,1,1,10),cone:new Tr(1,1,9),roof:new Tr(1,1,4,1,!1,en/4),cliff:new Zs(.79,1,1,8)},or=new Fo({vertexColors:!0,flatShading:!0,side:Xn}),Ur=or.clone();Ur.flatShading=!1;var sa={value:0},ia={value:Yi(0,-1e4,0)},ps=or.clone(),Ll={value:Yi()};ps.onBeforeCompile=i=>{i.uniforms.guard=ia,i.uniforms.focus=Ll,i.uniforms.brushMap=Nr,i.uniforms.clock=sa,i.vertexShader=`varying vec3 surface;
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
 `)};function jg(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,f=a*c/256,d=r*c/256,h=Math.floor(f),u=Math.floor(d),m=(R,b)=>n[(R+c)%c+(b+c)%c*256+l*64],x=f-h,g=d-u,p=x*x*(3-2*x),T=g*g*(3-2*g);t[o+l]=255*((1-T)*((1-p)*m(h,u)+p*m(h+1,u))+T*((1-p)*m(h,u+1)+p*m(h+1,u+1)))}}let s=new Xs(t,256,256);return s.magFilter=Ln,s.minFilter=bi,s.wrapS=s.wrapT=os,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Nr=jg(),au=or.clone();au.onBeforeCompile=i=>{ps.onBeforeCompile(i),i.uniforms.grain=Nr,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var cu=new Xs(new Uint8Array(4),1,1);cu.needsUpdate=!0;Ur.onBeforeCompile=function(i){i.uniforms.grain=Nr,i.uniforms.routes={value:this.userData.routes||cu},i.uniforms.cell={value:this.userData.cell||new te},i.uniforms.clock=sa,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var Bn=new Ve,Jg=Yi(0,1,0),ta=Yi(),Al=new Map;function Cn(i){return i.isColor?i:(Al.has(i)||Al.set(i,hi(i)),Al.get(i))}var Ee=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=Cn(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let f=Zg[t],d=f.index,h=f.attributes.position,u=Cn(e);Bn.position.set(n,s,r),Bn.scale.set(a,o,l),typeof c=="number"?Bn.rotation.set(0,c,0):Bn.quaternion.copy(c),Bn.updateMatrix();let m=d?d.count:h.count;for(let x=0;x<m;x++)ta.fromBufferAttribute(h,d?d.getX(x):x).applyMatrix4(Bn.matrix),this.push(ta.x,ta.y,ta.z,u)}bar(t,e,n,s){let r=Yi(...n).sub(Yi(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ii().setFromUnitVectors(Jg,r.normalize()))}finish(t=or){let e=new Ze;e.setAttribute("position",new xe(this.p,3)),e.setAttribute("color",new xe(this.c,3)),this.sprays&&(e.setAttribute("uv",new an(kh(this),2)),t=Ml(t)),e.computeVertexNormals();let n=new ke(e,t);return n.castShadow=n.receiveShadow=!0,n}},jt=i=>(i=Be(0,zn(1,i)),i*i*(3-2*i)),na=384,fi=12;function Cl(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=ut(1.4*s+ut(r*1.7))*St(r-.7*ut(s)),o=ut(s*.47+r*.51)+St(r*.68-s*.22)+a*.7,l=ut(.014*t+n)*St(e*.012)+.5*St(t*.022-e*.018),c=ut(.008*t+.003*e+n)+ut(e*.009+n),f=jt((o+.3)*.49),d=jt((ui(t,e)-120)/410),h;switch(i.relief){case"grassland":h=27+20*ut(s*.69)+14*St(r*.98)+9*a;break;case"estuary":h=8+11*f+4*c;break;case"badlands":h=164*jt((o-.3)*2.2)+57*jt((o-1.1)*3)+34*a;break;case"glacier":h=64*f+93*jt((qt(ut(s*.54+r*.26))-.5)*3);break;case"ravine":h=142*jt(qt(ut(.55*s+.25*ut(r)))*1.5)+26*a;break;case"kopjes":h=21*f+144*jt((o-1.32)*2.7);break;case"cordillera":h=64*f+45*(jt(o+1.2)+jt(o+.2)+jt(o-.8))+86*qt(c);break;case"limestone":h=90*f+40*jt((c-.4)*1.7);break;case"alpine":h=(i.type==="ridge"?640:360)*f*f+68*qt(c);break;case"karst":h=240*jt((o-.94)*1.9)+60*f+46*a;break;case"table":h=125*jt((o+.58)*2.1)+98*jt((o-1.12)*1.6);break;case"crater":h=260*iu(Be(0,1-qt(ui(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*f;break;case"terrace":h=43*(jt(o*2+2.3)+jt(o*2+.3)+jt(o*2-1.7))+21*a;break;case"lagoon":h=30*f+80*jt(o-1.12);break;case"dunes":h=31*(1+ut(r*2.8+ut(2*s)))+86*f;break;default:h=130*f+42*a}let u=On(i,t,e),m=qt(ut(s*1.63+a+.4*c));return h+=u.dark*(58*m*m-17+14*l)+u.red*92*iu(m,6)+u.magic*(32+29*a+18*c),i.alien&&(h*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+Be(0,h+12)*d+5*l+(i.type==="sky"?i.alien?190:305:0)}function Ul(i,t,e,n){if(n<0)return Be(-6,n*.16);let s=zn(i.type==="sky"?535:305,zn(i.w,i.h)*.59),r=Cl(i,t,e),a=0,o=0;for(let c of i.districts){if(qt(c.x-t)>324||qt(c.z-e)>324)continue;if(c.kind==="ward"){let h=t-c.x,u=e-c.z,m=Math.max(Math.abs(h*c.dz-u*c.dx),Math.abs(h*c.dx+u*c.dz)-c.end/2);if(m<145){c.level??=Cl(i,c.x,c.z);let x=jt((145-m)/86);a*=jt((m-59)/50),r+=(c.level-r)*x}continue}let f=c.kind==="capital"?Be(qt(c.x-t),qt(c.z-e)):ui(c.x-t,c.z-e);if(c.kind==="port"){if(f<145)return zn(5,n*.1)+r*jt((f-130)/194)*jt((n-42)/305);r*=jt((f-130)/194);continue}if(f>=324)continue;c.level===void 0&&(c.level=Cl(i,c.x,c.z));let d=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(jt((e-c.z-32)/10)-jt((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let h=qt(t-c.x),u=qt(e-c.z),m=c.kind==="center",x=zn(i.w,i.h)<900,g=m?Be(h-(i.type==="canal"?185:160),u-191):c.kind==="farm"?Be(h,u)-96:Be(Be(h,u)-(x?76:150),zn(h,u)-73),p=jt(1-g/(x?44:87))*jt((n-8)/62);p>a&&(c.bench??=c.level*jt((coastDistance(i,c.x,c.z)-42)/s),a=p,o=c.bench+d)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let h=Be(qt(t-c.x)-73,qt(e-c.z-54)-127),u=jt(1-h/92)*jt((n-8)/94);u>a&&(c.bench??=c.level*jt((coastDistance(i,c.x,c.z)-42)/s),a=u,o=c.bench)}r+=(c.level+d-r)*jt((324-f)/(c.kind==="capital"?110:155))}let l=r*jt((n-42)/s);return zn(5,n*.126)+l+(o-l)*a}function qe(i,t,e){let n=Math.floor(t/fi)*fi,s=Math.floor(e/fi)*fi,r=(t-n)/fi,a=(e-s)/fi,o=(f,d)=>Ul(i,f,d,coastDistance(i,f,d)),l=o(n,s),c=o(n+fi,s+fi);return Be(.08,l*(1-Be(r,a))+c*zn(r,a)+qt(r-a)*(r>a?o(n+fi,s):o(n,s+fi)))}function ea(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=qe(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of $g)s!==i&&qt(t-s.x)<1.25*s.w&&qt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=Be(n,qe(s,t-s.x,e-s.y)));return n}var $g=worlds.filter(i=>i.type==="ridge"),Kg={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function Qg(i,t,e,n){let s=n?32:8,r=s+1,a=na/s,o=t*na,l=e*na,c=[],f=[],d=[],h=[],[u,m,x]=Kg[i.biome].map(Cn),g=Cn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new Vt,T=-10;for(let v=0;v<=s;v++)for(let S=0;S<=s;S++){let w=o+S*a,_=l+v*a,M=coastDistance(i,w,_),P=Ul(i,w,_,M);T=Be(T,P);let O=.5+.27*ut(w*.013+i.id)*St(_*.011)+.19*ut(w*.024-_*.018);p.copy(u).lerp(m,O).lerp(x,jt((P-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(Cn("#e8faff"),jt((P-322)/84));let C=On(i,w,_);if(p.lerp(C.stone,C.power*(.24+.23*O)).multiplyScalar(1-.67*C.dark),C.red>.01&&p.lerp(C.glow,.3*C.red*jt((ut(w*.031+ut(.019*_)+_*.023)-.88)*9)),p.lerp(g,1-jt((M-32)/41)),c.push(w,P,_),f.push(p.r,p.g,p.b),d.push(M,i.paving),S&&v){let L=S+v*r;h.push(L-r-1,L-1,L,L,L-r,L-r-1)}}if(T<=0)return null;for(let v=0;v<s;v++)for(let[S,w]of[[v,1],[v*r,r],[s*r+v,1],[v*r+s,r]]){let _=c.length/3;for(let M of[S,S+w])c.push(c[3*M],c[3*M+1]-110,c[3*M+2]),f.push(...f.slice(M*3,M*3+3)),d.push(d[M*2],d[M*2+1]);h.push(S,S+w,_,_,_+1,S+w)}let R=new Ze;for(let[v,S,w]of[["position",c,3],["color",f,3],["uv",d,2]])R.setAttribute(v,new xe(S,w));R.setIndex(h),R.computeVertexNormals();let b=Ur;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let v=document.createElement("canvas");v.width=v.height=n?384:96;let S=v.getContext("2d");S.scale(v.width/384,v.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),b=Ur.clone(),b.onBeforeCompile=Ur.onBeforeCompile;let w=new Xi(v);w.flipY=!1,b.userData={routes:w,cell:new te(o,l)}}let A=new ke(R,b);return A.receiveShadow=n,A}function lu(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let l=0;l<10;l++){let c=l*2.4,f=(7+r()*5)*s,d=(l%2?1:3.6)*s,h=[a+St(c)*f*.54,o+d,n+ut(c)*f*.54],u=[a+St(c)*f,o+d-3.8*s,n+ut(c)*f];for(let m of[-1,1]){let x=[h[0]-ut(c)*m*1.7*s,h[1]-1.3*s,h[2]+St(c)*m*1.7*s],g=m>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],h,x,g),i.tri(x,h,u,g);for(let p=1;p<8;p++){let T=p/8,R=m*s*(1.2+1.45*ut(T*en)),b=(A,v,S)=>[a+St(c)*A*f-ut(c)*v,o+d*ut(A*en)-S*s+A*(d-3.8*s),n+ut(c)*A*f+St(c)*v];i.tri(b(T-.09,0,0),b(T+.09,0,0),b(T+.16,R,2+ut(p)*.5),g)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+St(l*2)*s,o-s,n+ut(l*2)*s,s,s,s)}function Rl(i,t,e,n,s,r){let[a,,o,l]=Jn(t);i.blocks.push([e,s,7*r+1]);let c=(f,d,h,u,m,x,g,p)=>i.part(f,d,e+h*r,n+u*r,s+m*r,x*r,g*r,p*r);for(let f=0;f<5;f++)c("cylinder",f%2?l:a,0,3+f*7,0,7-f*.6,7.1,7-f*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<Fe;f+=en/4)c("cylinder","#283549",4*St(f),39,4*ut(f),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let f=0;f<3;f++)c("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function t2(i,t,e,n,s,r){switch(t.type){case"town":case"palm":Rl(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Fe;c+=en/4)i.bar("#51cfee",[e+St(c)*o,l+11,s+ut(c)*o],[e+St(c)*(o+6),l-2,s+ut(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Fe;l+=en/16){let c=e+ut(l+.1)*o,f=s+St(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,f,1.6,1.5,1.6)}}for(let a=en/8;a<Fe;a+=en/4){let o=e+ut(a)*51,l=s+St(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}Rl(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let f=c*Fe/36+.039*ut(c+o),d=[76,58,41,31,24,15,0][o]*(1+.083*St(f*7)+.076*ut(f*5+o*.61));l.push([e+ut(f)*d,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+St(f)*d])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,f=a[o-1][l],d=a[o-1][c],h=a[o][c],u=a[o][l],m=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,d,u,m),o<6&&i.tri(d,h,u,m),o<5&&l%9===3){let x=(g,p,T)=>[g[0]+(p[0]-g[0])*T,g[1]+.85,g[2]+(p[2]-g[2])*T];i.bar("#fc531f",x(f,d,.5),x(u,h,.5),.92),i.bar("#ffb938",x(f,d,.5),x(u,h,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+ut(o)*7,8+o,10+o,9+o);break}case"pine":Rl(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?St(o*2)*48:0),c=s+(o?ut(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+f*.42-12,c,23,f+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+f*.92,c,19,9,19,o),!o&&a&&un(i,t,l,n+f*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",f=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],d=[e,n-5,s],h=[e-3,n+34,s+1],u=[e+5,n+54,s-2];i.bar(c,d,h,9),i.bar(c,h,u,6);for(let x=0;x<10;x++){let g=x*2.4+t.id,p=St(g),T=ut(g),R=o?35-x*2:32+6*ut(x*7),b=a?48+ut(x)*15:o?44+x*6:55+x*3,A=[e+p*13,n+6,s+T*13],v=[e+p*R*.64,n+b-15,s+T*R*.64],S=[e+p*R,n+b,s+T*R];if(i.bar(c,[e,n+19,s],A,4),i.bar(c,A,[e+p*30,n-6,s+T*30],2.5),i.bar(c,x<4?h:u,v,3.7),i.bar(c,v,S,2.4),rr(i,f,...S,25,o?10:16,23,g,!0,l),a||!o&&x%2===0){let w=[S[0]+T*9,S[1]-22-x,S[2]-p*9];i.bar(c,S,w,.44),i.part("round",a?"#ff6d39":"#fff490",...w,1.3,3,1.3)}}let m=[e-6,n+(o?109:a?71:91),s];i.bar(c,u,m,4),rr(i,f,...m,o?15:32,19,28,t.id,!0,l);break}default:un(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function e2(i,t,e,n,s,r,a){let o="#5f3240",l=(r()-.5)*7*s,c=[t+l*.81,e+7*s,n-1],f=[t+l*.35,e+10*s,n],d=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],c,1.09*s),i.bar(o,c,f,.74*s);for(let h=0;h<6;h++){let u=h*2.4,m=St(u)*s*5,x=ut(u)*s*5,g=t+l+m,p=e+(11+r()*5)*s,T=n+x,R=[g-.36*m,p-3*s,T-.26*x];i.bar(o,h%2?c:f,R,.53*s),i.bar(o,R,[g,p,T],.34*s),rr(i,d,g,p,T,s*6.4,s*4,s*6,u,!0,!0);for(let b=0;b<41;b++){let A=b*2.4,v=2+r()*4,S=g+St(A)*v,w=T+ut(A)*v,_=p+ut(b*7)*1.6+1;if(b>=9)continue;b<5&&rr(i,d,S,_,w,2.87,1.66,2.83,A,!1);let M=g+St(A)*v*1.23,P=T+ut(A)*v*1.23;for(let O=0;O<3;O++){let C=_-2.41+ut(b*1.38+O)*1.52,L=M+.53*O,z=P+St(O*3)*.71,k=d[1+(b+O)%3];i.tri([L-.52,C,z],[L+.29,C-.63,z+.37],[L+.68,C+.14,z],k),i.tri([L-.52,C,z],[L-.36,C+.45,z+.5],[L+.68,C+.14,z],k)}if(b%3===0){let O=[S,_,w],C=[S+.55,_-3.66,w-.54];i.tri(O,[S+1.6,_+.5,w+.8],C,"#d9588d");for(let L=0;L<5;L++){let z=_-L*.82,k=ut(b+L)*.57;i.tri([S+k-.4,z,w],[S+k+.66,z+.28,w+.45],[S+k,z-1,w+.25],d[1+L%3])}}}}}function n2(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function i2(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",t+f*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",t+(f+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+f*o*.72],[t+c*o*1.05,l+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Dl(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function fu(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+St(l)*4*s,f=n+ut(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,f],s*.68),i.bar(a,[c,e+(o+3)*s,f],[c,e+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,f,s,s,s)}}function su(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*St(a),e+16.6*s,n+5*s*ut(a),1.2*s,s,1.2*s)}function s2(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(un(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):i2(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])n2(i,l,qe(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let f=49-c*12,d=8*ut(.04*f)+l*(10+r()*3),h=qe(t,d,f);i.part("box","#654353",d,h+2,f,.75,6,.75),i.part("box","#ffad46",d,h+5,f,1.7,2,1.7),i.part("roof","#224055",d,h+6.6,f,2.1,1.4,2.1),c%3===0&&e2(i,d+17*l,h,f,1.12,r,!0)}}else if(o==="sky"){un(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Fe/16,f=e+St(c)*29,d=s+ut(c)*29,h=l%4?24:37;i.part("cylinder","#fff1cb",f,n+h/2-4,d,2.6,h+8,2.6),i.part("cylinder","#d79842",f,n+h,d,3.4,3,3.4),i.part("cone","#158b9b",f,n+h+8,d,4,15,4)}for(let l=0;l<50;l++){let[c,f]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){su(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)su(i,e+St(l)*40,n,s+ut(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Fe/8,f=e+St(c)*32,d=s+ut(c)*32;fu(i,f,n,d,2.1,r),i.part("cylinder","#e6c087",f,n+8,d,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+ut(l*2.4)*l*4,f=s+St(l*2.4)*l*4,d=100-l*6;Dl(i,c,n-3,f,d,l%2?"#69bbda":"#9473da"),i.blocks.push([c,f,d*.18])}else return!1;return!0}var sr=or.clone();sr.onBeforeCompile=i=>{i.uniforms.breeze=sa,i.uniforms.washMap=Nr,i.uniforms.guard=ia,i.uniforms.focus=Ll,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var Il=new Map;function rr(i,t,e,n,s,r,a,o,l,c,f=!1){let d=c?13:7,h=(u,m)=>{let x=u*Fe/d,g=x+l,T=(1+.16*ut(g*3+l)+.074*St(g*5+m)+.09*ut(x*7-m))*[.16,.89,1,.76,.31][m];return[e+St(x)*r*T,n+a*([-.72,-.41,.09,.51,.79][m]+.13*ut(x*3+l)+.09*St(x*6-l)),s+ut(x)*o*T]};for(let u=0;u<d;u++){for(let p=0;p<4;p++){let T=h(u,p),R=h(u+1,p),b=h(u+1,p+1),A=h(u,p+1),v=p===3?2:p===2?1:0;i.tri(T,A,b,t[v]),i.tri(T,b,R,t[p===3&&ut(u+l)>.24?3:v])}if(i.tri(h(u,4),[e,n+a*.93,s],h(u+1,4),t[3]),i.tri(h(u+1,0),[e,n-a*.81,s],h(u,0),t[0]),!c)continue;let m=u*Fe/d,x=St(m),g=ut(m);for(let p=1;p<=3;p++){let T=h(u,p),R=.9+.22*St(u*7+p*2+l);er(i,T[0]+x*.42,T[1],T[2]+g*.42,m+.43*ut(u+p),r*R,a*R*(p===1?-1:1),t[p],f)}}}function r2(i,t,e,n){let s=new Ee,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",c=i==="volcano"||i==="ridge";if(i==="bamboo")for(let f=0;f<(n?6:3);f++){let d=ut(f*2.4)*3,h=St(f*2.4)*3,u=16+8*e();if(s.part("cliff",f%2?"#447832":"#6a9d48",d,u/2-1,h,.49,u+2,.49),n)for(let m=2;m<u;m+=4)s.part("cylinder","#b5c360",d,m,h,.54,.23,.54);for(let m=0;m<9;m++){let x=m*2.4,g=u-m*.88;s.tri([d,g,h],[d+5*St(x),g+1.8,h+5*ut(x)],[d+1.9*St(x)-ut(x),g+1.9,h+1.9*ut(x)+St(x)],m%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let d=0;d<4;d++){let h=(f?4:18)*(1-d*.19);s.part("cliff",f?"#71b4db":"#b74629",d*2,h*.39,ut(d)*3,3,h,3,d),s.part("cliff",f?"#effbff":"#f78d51",d*2,h*.89,ut(d)*3,2.56,h*.18,2.6,d)}}else if(i==="cypress"){if(s.part("cliff","#643b26",0,2,0,.85,7,.85),n)for(let f=0;f<27;f++){let d=f*2.4,h=3.4-.004*(f-11)**2;er(s,h*St(d),4+f*.79,h*ut(d),d,4.7,6,f>16?"#62ac54":"#248353")}s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7)}else if(i==="prairie")for(let f=0;f<9;f++){let d=St(f*2.4)*2,h=ut(f*2.4)*2,u=1+e()*3;s.tri([d-.25,-1,h],[d+.25,-1,h+.3],[d+1,u,h],"#bb8c29"),s.part("ball","#ffda78",d+1,u,h,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let f=i==="marsh",d=i==="cloudwood",h=f?9:d?25:16;s.bar("#683f36",[0,f?3:-3,0],[2,h*.72,0],1.8);for(let u=0;u<(n?7:4);u++){let m=u*2.4,x=St(m)*7,g=ut(m)*7;if(s.bar("#744732",[2,h*.6,0],[x,h,g],.73),f&&s.bar("#6f4529",[0,6,0],[x,-2,g],.68),s.part("ball",f?"#197758":d?"#216858":"#76812a",x,h,g,7,d?9:2.7,7),s.part("ball",f?"#55b262":d?"#459458":"#bcaf31",x,h+2,g,6.8,d?8:2,7),n)for(let p=0;p<11;p++){let T=m+p*2.4;er(s,x+6*St(T),h+ut(T*4)*1.3,g+6*ut(T),T,7,f?-6:d?10:4,f?"#64bb55":d?"#6ea655":"#dda531")}n&&d&&s.bar("#497236",[x,h,g],[x+1,h-e()*18,g+2],.35)}}else if(c){let f=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",f,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let d=0;d<6;d++)s.part("ball","#562738",St(d)*5,1,ut(d)*5,2,4*e(),3)}else if(i==="crystal"){if(Dl(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)Dl(s,St(f)*4,-2,ut(f)*4,7+e()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])s.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),s.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),s.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)fu(s,0,0,0,1.5,e);else if(o){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let d=0;d<16;d++){let h=d*2.4,u=2+e()*5;s.part("ball","#ffedc3",St(h)*u,14+4.85*ou(1-u*u/64),ut(h)*u,1,.45,1)}}}else if(l){let f=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let d=0;d<(n?5:2);d++){let h=n?d:d*3,u=7-h,m=8+3.7*h,x=n?11:8;for(let g=0;g<x;g++){let p=g*Fe/x+d*2.4,T=u*(1+.18*ut(14*g+d)),R=(_,M,P)=>[T*M*St(p+_),m+P,T*M*ut(p+_)],b=R(0,1.18,-6.6+ut(g)),A=R(0,0,6.4),v=R(-en/x,.82,-4.4),S=R(en/x,.82,-4.4),w=r?"#c4e6ef":f;if(s.tri(A,v,b,w),s.tri(A,b,S,r?"#99c3df":f),n){s.tri(v,b,R(0,0,-4),f),s.tri(S,b,R(0,0,-4),f);for(let _ of[-1,1])s.tri(R(0,.32,2),R(.24*_,.69,-3.6),R(.19*_,1.09,-5.6),r?"#edfaff":d%2?"#388462":"#297068")}}}}else if(["palm","canal","desert"].includes(i))lu(s,0,0,0,1.35,e);else{let f=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],d=a?"#662d46":"#4e3441",h=i==="forest"?26:14,u=[1.65,h*.43,.35],m=[-.52,h*.67,.6];n?(s.bar(d,[0,-3,0],u,1.39),s.bar(d,u,m,1.03)):s.bar(d,[0,-3,0],m,1.19);for(let x=0;x<(n?7:3);x++){let g=x*2.4+t*.74,p=St(g),T=ut(g),R=x===0?1:4+e()*4,b=p*R,A=T*R,v=h+(x===0?6:e()*6-2);if(n){let S=[b*.74,v-4.1,A*.62];if(s.bar(d,x%2?u:m,S,.59),s.bar(d,S,[b,v,A],.38),s.bar(d,S,[b-3*T,v-.48,A+3*p],.24),rr(s,f,b,v,A,6.65,5.48,5.72,g,!0,a),rr(s,f,b-3.94*T,v-1.31,A+3.94*p,3.85,3.2,4,g+3,!1),a)for(let w=0;w<6;w++){let _=b+St(w)*5.6,M=A+ut(w)*5.1;s.tri([_-.64,v-1,M],[_+.6,v,M+.47],[_+.96,v-3-e()*2,M+.74],f[w%2+1])}}else{let S=[b*.54,v,A*.54];s.tri([-.3,h*.48,0],[1.1,h*.49,1],S,d);let w=x===0?f[2]:f[1];s.part("ball",w,...S,8.8,5.2,8.3,g);for(let _=0;_<4;_++){let M=g+_*1.57;er(s,S[0]+7*St(M),v+1,S[2]+7*ut(M),M,11,9,f[1+_%2],a)}x||s.part("ball",f[3],S[0]+1,v+2,S[2],7.6,4,7,g)}}if(n)for(let x=0;x<6;x++)s.bar(d,[St(x)*3.5,-.7,ut(x)*3.5],[.99,4,0],.56)}return s.finish(sr).geometry}function o2(i,t){let e=new Ee,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,f=t()*6-3,d=.32+t()*.84;e.tri([c-.17,-.4,f],[c+.21,-.32,f+.08],[c+.42,d,f+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let f=c*.66,d=1.32-t()*.64,h=ut(c);for(let u=0;u<5;u++){let m=u*Fe/5;e.tri([f,d,h],[f+St(m)*.48,d+.35,h+ut(m)*.48],[f+St(m+1)*.5,d+.22,h+ut(m+1)*.5],c===0?"#fffbe1":l)}e.tri([f-.12,d+.12,h],[f+.17,d+.12,h+.08],[f,d+.37,h+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,f=t()*6-3,d=t()*Fe,h=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,f,h,h*.61,h*.81,d);else{let u=St(d)*h,m=ut(d)*h,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-u,.06,f-m],[c+m*.5,.12,f-u*.5],[c+u,.06,f+m],x),e.tri([c-u,.06,f-m],[c-m*.5,.07,f+u*.5],[c+u,.06,f+m],x)}}return e.finish(sr).geometry}function a2(i,t){let e=new Ee,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,c=11+o*1.82,f=a[1+Math.floor(o/2)],d=[St(l)*6,c-3,ut(l)*6],h=[St(l)*8,c,ut(l)*8];if(e.bar(r,f,d,.78),e.bar(r,d,h,.44),n)e.bar(r,d,[d[0]*1.56,c-2,d[2]*1.56],.27),e.part("cone",r,h[0],c+2,h[2],.52,5,.52),t&&(e.bar("#443842",h,[h[0],c-4,h[2]],.08),e.part("ball","#ffb879",h[0],c-4,h[2],.46,.94,.46));else{if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",h[0],c,h[2],5.6,s?5:2.75,5.6),t)for(let u=0;u<10;u++){let m=u*.628+l;er(e,h[0]+5*St(m),c+ut(u*2),h[2]+5*ut(m),m,5.7,-5,s?"#ffd99b":"#79ecf7",s)}if(t)for(let u=0;u<3;u++){let m=h[0]+u-1,x=h[2]+2*ut(u),g=c-3-u;e.bar("#9fdfdf",[m,c,x],[m,g,x],.095),e.part("ball","#fff4a4",m,g,x,.42,.83,.42)}}}return e.finish(sr).geometry}function ru(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],l=[],c=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),f=s?c||i.type==="snow"?33:115:c?7:i.type==="forest"?30:16;for(let p=0;p<f;p++){let T=(t+a())*r,R=(e+a())*r,b=.65+a()*.86,A=a()*Fe,v=ut(T*.015+i.id)*St(R*.012)+.41*ut(R*.027+T*.023);if(v<-.53||coastDistance(i,T,R)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&qt(T)>26&&qt(T)<171&&qt(R)<181||roadDistance(i,T,R)<(s?5.5:15)||i.districts.some(P=>{let O=T-P.x,C=R-P.z;if(P.kind==="ward")return qt(O*P.dz-C*P.dx)<40&&qt(O*P.dx+C*P.dz)<P.end/2+23;if(!s&&P.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&qt(T)<183&&qt(R)<189)return!0;if(P.kind==="capital")return qt(O)<212&&qt(C)<212||qt(O)<46&&C>0&&C<320;if(P.kind==="town"||P.kind==="port"){let L=P.kind==="town"?148:122;if(qt(O)<L&&qt(C)<70||qt(C)<L&&qt(O)<70)return!0}return["port","manor","farm"].includes(P.kind)?qt(O)<94&&qt(C)<106:s?P.kind==="town"&&qt(O)<69&&qt(C)<69:O*O+C*C<(P.kind==="town"?100:120)**2||qt(O)<34&&C>0&&C<211}))continue;let w=n===0?Ul(i,T,R,coastDistance(i,T,R)):qe(i,T,R);Bn.position.set(T,w,R),Bn.rotation.set(0,A,0);let _=b*(s?.91:1.02+.42*v);Bn.scale.set(_,_*(s?1:1.1+.25*ut(T)),_);let M=On(i,T,R);l.push(M.dark,M.magic,M.play),Bn.scale.y*=1+.32*M.magic+.29*M.dark,Bn.updateMatrix(),o.push(...Bn.matrix.elements)}if(!o.length)return null;let d=On(i,(t+.5)*r,(e+.5)*r),h=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,u=d.play>.48?"candy":d.dark>.39?"thorn":"gem",m=h?u+n:i.biome+":"+i.style+":"+n;Il.has(m)||Il.set(m,h?a2(u,n===2):s?o2(i,rand(571)):r2(i.biome,i.style,rand(159+i.style),n===2));let x=Il.get(m),g=new Po(x,x.attributes.uv?Ml(sr):sr,o.length/16);return g.instanceMatrix.array.set(o),g.instanceColor=new qs(new Float32Array(l),3),g.castShadow=n===2,g.receiveShadow=n>=2,g}function c2(i){let t=[],e=new Ee,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let d=f*2.4+i.id*.37,h=.21+n()*.61,u=St(d)*i.w*h,m=ut(d)*i.h*h;f||(u=-zn(451,i.w*.23),m=-zn(874,i.h*.31));let x=coastDistance(i,u,m);if(x<270||i.sites.some(P=>ui(u-P.x,m-P.z)<450)||roadDistance(i,u,m)<360)continue;let g=zn(x*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],T=s||i.biome==="tundra"||p==="horn"&&g>470&&i.relief==="cordillera",R=zn(roadDistance(i,u,m)*.74,x*.72,...i.sites.map(P=>(ui(u-P.x,m-P.z)-(P.kind==="capital"?275:165))*.72),g*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),b=n()*Fe,A=n()*.44-.22,v=n()*Fe,S=qe(i,u,m)+g*.9,w={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],_=[],M=18;t.push([u,m,R*(p==="spine"?.36:.68)+2]);for(let P=0;P<w.length;P++){let O=[],C=[0,.15,.36,.56,.75,.9,.97,1][P];for(let L=0;L<M;L++){let z=L*Fe/M,k=.14*ut(5*z+b+C)+.095*St(8*z-2*C)+.11*ut(3*z+b),V=w[P]*(.94+k+.05*n()),N=R*(V*St(z)+C*A),D=R*V*ut(z)*(p==="spine"?.5:.87),y=u+N*St(v)-D*ut(v),U=m+D*St(v)+N*ut(v),I=S-g*(1-C)*.93;P?P<7&&(I+=g*((n()-.5)*.072+.09*k+.038*ut(4*z+b))):I=Math.min(I,qe(i,y,U))-32,p==="caldera"&&P>5&&(I-=g*(P===6?.17:.26)),O.push([y,I,U])}if(P===1)for(let[L,,z]of O)t.push([u+.89*(L-u),m+.89*(z-m),R*.25+2]);_.push(O)}for(let P=1;P<_.length;P++)for(let O=0;O<M;O++){let C=(O+1)%M,L=_[P-1][O],z=_[P-1][C],k=_[P][C],V=_[P][O],N=P/7,D=.5+.5*St(5*O+b),y=Cn(r).clone().lerp(Cn(a),.24+.46*N+.25*D);p==="mesa"&&y.multiplyScalar(P%2?.97:.71),T?y.lerp(Cn("#f1f9ff"),jt((N-.53+.23*St(3*O+b))*3.8)):p==="caldera"&&P>5?y.lerp(Cn("#ff6225"),P===7?.94:.35):p!=="horn"&&p!=="spine"&&y.lerp(Cn(o),jt((N-.72)*3.9)*.84),e.tri(L,V,z,y),P<7&&e.tri(z,V,k,y)}}if(!e.p.length)return null;let c=e.finish(au);return c.userData.blocks=t,c.castShadow=!1,c}function Pl(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,f=130/c,d=l?2:s.paving===0?1:6,h=12/d;for(let u=0;u<2;u++){let m=(x,g)=>{let p=t+(u?x:g),T=e+(u?g:x);return[p,n(p,T)+.105,T]};for(let x=-c/2;x<c/2;x++){let g=x*f;if(!(u&&qt(g+f/2)<5))for(let p=0;p<d;p++){let T=p*h-6,R=d>2&&(p===0||p===d-1)?o:(p+x)%3?r:a,b=g+f-(l?.15:.04),A=m(g,T),v=m(b,T),S=m(b,T+h-.04),w=m(g,T+h-.04);i.tri(A,v,S,R),i.tri(S,w,A,R)}}}}function l2(i,t,e,n){let s=new Ee,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>qe(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,f=a(l,c);if(i.alien?wh(s,i,l,f,c):s2(s,i,l,f,c,r,n)||t2(s,i,l,f,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(un(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let d=i.type==="sakura"?2:3;for(let h of[-1,1])for(let u=0;u<d;u++){let m=h*(87+(i.type==="canal"?24:0)),x=(u-1)*119;coastDistance(i,m,x)<134||(Qo(s,i,m,x,a,rand(32191+i.id*179+u*691+h),n),n&&Pl(s,m,x,a,i))}}if(i.type==="sakura"&&n)for(let d=0;d<2;d++){let h=37-36*d;for(let u=-10;u<10;u++){let m=u*2,x=f+22+.032*m*m;if(s.bar("#623944",[m,x,h],[m+2,f+22+.032*(m+2)**2,h],.083),u%2===0){s.part("round",u%4?"#f73929":"#ff9d30",m,x-1.3,h,.8,1.17,.8);for(let g of[-1,1])s.part("cylinder","#722934",m,x-1.3+g,h,.45,.33,.45);s.part("cone","#ffc960",m,x-2.86,h,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?Jh(s,i,t,a,r,n,Qo,Pl):t.kind==="ward"?eu(s,i,t,a,n):t.kind==="town"?(Qo(s,i,t.x,t.z,a,r,n),n&&Pl(s,t.x,t.z,a,i)):nu(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(ps);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new Ee;if(!Dh(c,i,t,l))continue;let f=c.finish(ps);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(ps);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function f2(i,t,e){let n=new Ee,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let f=(t+s())*144,d=(e+s())*144,h=coastDistance(i,f,d);if(h<1||h>68||i.port&&qt(f-i.port.x)<26&&qt(d-i.port.shore)<130||roadDistance(i,f,d)<14)continue;let u=qe(i,f,d),m=On(i,f,d);if(ut(f*.044+i.id)+St(d*.059)>.73||r&&s()<.37){let g=.45+s()*1.34;for(let p=0;p<5;p++){let T=f+ut(p*2.4)*p*g,R=d+St(p*2.4)*p*g,b=qe(i,T,R),A=(2.1-.39*p)*g;n.part("ball",p%2?"#807976":o,T,b-.16,R,A,.58*A,.74*A,p),r&&n.part("ball","#e5faff",T,b+.19*A,R,A*.95,.46*A,.72*A,p)}}else if(h>27&&!r&&!a){h>42&&s()<.15&&["palm","coral"].includes(i.biome)&&lu(n,f,u,d,.72,s);let g=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let T=p*2.4,R=f+2.8*ut(T)*s(),b=d+2.8*St(T)*s(),A=u+1+s()*2.2;n.tri([R-.26,u-.52,b],[R+.21,u-.5,b+.15],[R+2*ut(T),A,b+St(T)],p%4?g:"#ead88b")}if(m.magic>.38)for(let p=0;p<3;p++)n.part("ball",m.glow,f+ut(p*3)*2,u+2.16,d+St(p*3)*2,.46,.44,.42)}else if(h>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,u+.04,d-1],[f+3,u+.19,d+1],.43),n.bar("#bb9465",[f,u+.21,d],[f-1,u+.54,d+2],.25);else if(h<26&&!r){let g=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let T=p*Fe/5;n.tri([f-.19*St(T),u+.1,d+.19*ut(T)],[f+.19*St(T),u+.12,d-.19*ut(T)],[f+ut(T)*.85,u+.11,d+St(T)*.85],g)}n.part("ball",g,f,u+.09,d,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(ps);return l.castShadow=!1,l}function h2(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&ui(n-o,s-l)<20)){n=o,s=l;for(let f of worlds){let p=function(v,S){if(!x.has(v)){let w=S();x.set(v,w),w&&(w.position.set(f.x,0,f.y),i.add(w))}return g.add(v),x.get(v)},R=function(v,S,w){let _=Math.floor((d-S)/v),M=Math.floor((d+S)/v),P=Math.floor((h-S)/v),O=Math.floor((h+S)/v);for(let C=_;C<=M;C++)for(let L=P;L<=O;L++){let z=(C+.5)*v,k=(L+.5)*v,V=ui(z-d,k-h);V>S||qt(z)>1.25*f.w+v||qt(k)>1.25*f.h+v||w(C,L,V)}},d=o-f.x,h=l-f.y,u=e.get(f);if(qt(d)>1.25*f.w+2900||qt(h)>1.25*f.h+2900){if(u){for(let v of u.parts.values())r(v);e.delete(f)}continue}planRoads(f);let m=u||{parts:new Map,blocks:[]},x=m.parts,g=new Set;m.rotors=[],m.fleet=[],m.blocks=[],e.set(f,m);let T=p("p",()=>c2(f));if(T)for(let v of T.userData.blocks)qt(d-v[0])<510&&qt(h-v[1])<510&&m.blocks.push(v);for(let v=0;v<f.districts.length;v++){let S=f.districts[v],w=ui(d-S.x,h-S.z);if(w>(S.kind==="ward"?1320:2300))continue;let _=w<(S.kind==="capital"?525:390),M=p("s"+v+":"+_,()=>l2(f,S,v,_));_&&m.blocks.push(...M.userData.blocks),M.userData.fleet&&m.fleet.push(...M.userData.fleet),M.userData.rotor&&m.rotors.push(M.userData.rotor)}R(na,2620,(v,S,w)=>{let _=w<645;p("g"+v+":"+S+":"+_,()=>Qg(f,v,S,_))});let b=t.mode==="lite",A=t.mode==="ultra";R(144,b?650:A?1030:870,(v,S,w)=>{let _=w<(b?105:A?225:160)?2:0;p("t"+v+":"+S+":"+_,()=>ru(f,v,S,_))}),qt(coastDistance(f,d,h))<510&&R(144,335,(v,S)=>p("beach"+v+":"+S,()=>f2(f,v,S))),R(48,b?74:A?142:113,(v,S)=>p("f"+v+":"+S,()=>ru(f,v,S,3)));for(let[v,S]of x)g.has(v)||(r(S),x.delete(v))}}}return{nearby:e,stream:a}}var u2=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function d2(i){let t=new de,e=[],n=new Ee;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let b of[-1,1]){n.part("round","#10263d",b*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",b*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[b*2,0,-5],[b*4,2,-10],.57);let A=new Ee;A.tri([0,0,-6],[17*b,.4,1],[0,0,6],"#25a8b7"),A.tri([0,0,-6],[17*b,.4,1],[13*b,.5,-3],"#ffb23e"),A.tri([0,0,6],[17*b,.4,1],[7*b,.2,6],"#154771");for(let S=0;S<5;S++)A.part("ball","#ffe69e",(3+2*S)*b,.11*S,-2+.5*S,.63,.26,1.2);let v=A.finish();v.position.x=1.4*b,t.add(v),e.push(v)}t.add(n.finish()),i.add(t);let s=new de,r=new Ee,a=new Ee;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let b of[-1,1])for(let A of[-1,1])r.part("cliff","#318579",4*b,3,2.35*A,1.63,8,1.54);for(let b=0;b<8;b++)r.part("ball","#47a085",6+b*1.85,7-b*.45,0,3,3-b*.32,3-b*.32),r.part("cone","#ff945f",b*2,12-b*.85,0,1.6-b*.14,4-b*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let b of[-1,1])a.part("round","#173345",-6.7,15.7,b*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,b*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,b],[-3,20,3*b],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=or.clone();for(let b of[s,t])b.traverse(A=>{A.isMesh&&(A.material=l)});let c=rand(4841),f=430,d=new Ze,h=new an(new Float32Array(3*f),3),u=Array.from({length:f},()=>[c()*86,c()*48,c()*86]);d.setAttribute("position",h);let m=new wr(d,new Ys({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));m.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},m.frustumCulled=!1,i.add(m);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},g=(b,A)=>b-A*Math.floor(b/A)-A*.5,p=-9999,T=0,R=!1;return(b,A,v,S,w,_,M)=>{let P=_.power*M;l.color.setRGB(1,1,1).lerp(_.stone,.73*P),l.emissive.copy(_.glow).multiplyScalar(.057*P);let O=A?.type;if(s.visible=["pine","forest","spore","cactus"].includes(O),s.visible){let y=b*.21,U=22+4*St(y),I=103+4*ut(y);s.position.set(A.x+U,qe(A,U,I),A.y+I),s.rotation.y=.28+.15*ut(y),o.rotation.z=.24+.36*ut(b*.8),o.rotation.x=.17*St(y)}ui(v-p,w-T)>330&&(p=v,T=w,R=!A);let C=b*.19,L=p+ut(C)*84,z=T-(R?142:34)-St(C)*56,k=islandAt(L,z),V=1-jt((ui(L-v,z-w)-58)/48),N=R?4+8*ut(2*C)+V*(S+52):S+55+13*ut(C);if(t.position.set(L,Be(N,k?qe(k,L-k.x,z-k.y)+35:0),z),t.rotation.set(.09*St(2*C),-en/2-C,.17*ut(C),"YXZ"),e[0].rotation.z=ut(b*2)*.39,e[1].rotation.z=-e[0].rotation.z,m.visible=!!x[O]||P>.015,!m.visible)return;m.material.opacity=x[O]?.84:P*.83,m.material.size=.33+.24*_.magic*M,m.material.color.setHex(x[O]||16772524).lerp(_.glow,P);let D=["snow","sakura","sky","crystal"].includes(O);for(let y=0;y<f;y++){let[U,I,F]=u[y],E=1.2+P*3.4;h.setXYZ(y,v+g(U-v+ut(b+y)*E+b*2,86),S+14+g(I-S+b*(D?-3:2)+P*ut(b*.81+y)*3,48),w+g(F-w+St(b+y)*E,86))}h.needsUpdate=!0}}var hu=`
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
`,p2=hu+`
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
}`,m2=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,g2=hu+`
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
}`,Lr={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function x2(i){let t=new Ze,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new xe(e,3));let s={clock:{value:0},force:{value:0}},r=new Uo(t,new cn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Ro({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Ho;let e=new Ws,n=new rn(61,1,.34,6500);e.fog=new Io(13494772,57e-5);let s=new Vo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new ko(16776703,10205642,1.85),a=new Bo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=d2(e),f={value:0},d=zh(t,e,n,o,l,f),h=hi(13494772),u=hi(16755322),m=hi(3690377),x=hi(16772816),g=hi(9555967),p=hi(16750417),T=x2(e),R={grain:Nr,cloudRoll:Bh(rand(819)),solar:{value:Yi()},luna:{value:Yi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:hi(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:hi(16777215)},zenith:{value:hi(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Lr.clear[4]}},b=new ke(new No(5260,42,24),new cn({side:on,vertexShader:u2,fragmentShader:p2,uniforms:R,depthWrite:!1})),A=new ke(new Wi(2,2,96,96),new cn({vertexShader:m2,fragmentShader:g2,uniforms:R}));A.frustumCulled=!1,A.rotation.x=-en/2,e.add(b,A);let v=rand(905),S=new Ze,w=[];for(let W=0;W<120;W++)w.push((v()<.5?1:-1)*(1+v()*2),v(),v());S.setAttribute("position",new xe(w,3));let _=new wr(S,new Ys({size:.56,color:15466495,transparent:!0,opacity:.82}));_.frustumCulled=!1,e.add(_);let M=Kh(Ee,{Group:de}),P=Qh(Ee,{Group:de});e.add(M.group,P);let O=new Ee;for(let W=0;W<4;W++){let at=W*1.53+.32,pt=ut(at)*781,vt=St(at)*781,mt=125+W*20;O.part("ball","#776355",pt,mt,vt,58,32,49),O.part("cylinder","#88bd4a",pt,mt+20,vt,44,7,44);for(let yt=0;yt<7;yt++)O.part("round","#fffdfa",pt+St(yt)*31,mt-9,vt+ut(yt)*31,26,12,24),O.part("cone","#317b4c",pt+St(yt)*26,mt+33,vt+ut(yt)*26,8,26,8);O.part("cylinder","#ffdf9d",pt,mt+38,vt,10,31,10),O.part("cone","#198287",pt,mt+66,vt,13,29,13)}let C=O.finish();e.add(C);let L=new Ee;for(let W=0;W<45;W++){let at=W*2.4,pt=69+v()*270,vt=38+v()*117,mt=ut(at)*pt,yt=St(at)*pt;L.part("round",W%3?"#ff6b32":"#ffb44e",mt,vt,yt,1.65,2.7,1.65),L.part("cylinder","#77333d",mt,vt-2,yt,1.27,.42,1.27),L.part("ball","#fff3ad",mt,vt-2.3,yt,.74,.85,.74),L.part("box","#e34530",mt,vt-3.61,yt,.25,2,.13)}let z=L.finish(ps);z.castShadow=!1,e.add(z);let k=[];for(let W=0;W<9;W++){let at=new de;for(let pt of[-1,1]){let vt=new Ee;vt.tri([0,0,0],[pt*2,.5,0],[0,0,1.1],"#fffefa"),vt.tri([pt*2,.5,0],[pt*3.4,.22,.6],[0,0,1.1],"#fffbec"),at.add(vt.finish())}k.push(at),e.add(at)}let V={mode:"balanced"},{nearby:N,stream:D}=h2(e,V),y=Th(e,Ee,qe),U=Hh(e,Ee,qe),I=Yh(e,Ee,qe,worlds,climateAt),F=Oh(e,Ee,qe,worlds),E=Uh(e,Ee,qe),B=jh(e,Ee,qe),X=Wh(Ee,e,qe,N),Z=en,K=1,tt=0,H=0,j=0;function et(){let W=V.mode==="lite",at=V.mode==="ultra",pt=W?82e4:at?4e6:185e4;K=Math.min(at?Be(1.35,devicePixelRatio||1):devicePixelRatio||1,W?.87:at?2.35:1.55,ou(pt/(innerWidth*innerHeight))),t.setPixelRatio(K),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}et(),addEventListener("resize",et);function ot(W,at,pt,vt,mt){let yt=player.x,_t=player.y,Y=W/1e3,G=ea(at,yt,_t),{weather:ct,strength:gt,offshore:bt,coast:xt}=at?{weather:at.weather,strength:1}:climateAt(yt,_t),[Nt,At,Lt,re,Mt]=Lr[ct]||Lr.clear,Pt=re*gt,Wt=ct==="aurora"?gt:0,Ht=St(Y*Fe/360),Et=l.value=jt((.08-Ht)*2.3),$t=o.value=jt(1-qt(Ht-.08)*2.1),Yt=Y*Fe/360,ue=R.solar.value.set(.47-.38*ut(Yt),.41*Ht+.044,-.88).normalize(),it=R.luna.value.set(-.36+.4*ut(Yt),-.42*Ht+.03,-.9).normalize();s.intensity=(2.32-Et*1.16)*(1-Pt*.61),s.color.copy(x).lerp(p,$t).lerp(g,Et),r.intensity=1.91-.97*Et-.31*$t,r.color.setHex(16776703).lerp(g,Et).lerp(Cn(Nt),gt*.25),e.fog.color.copy(h).lerp(Cn(Nt),gt).lerp(u,$t*.91).lerp(m,Et*.94),e.fog.density=Lr.clear[4]+(Mt-Lr.clear[4])*gt;let $=at||xt,J=$?On($,yt-$.x,_t-$.y):Pr,Q=at?1:1-jt(bt/650),lt=J.dark*Q,dt=J.magic*Q,wt=J.power*Q;a.position.set(yt,G+6,_t),a.intensity=(3+41*Et)*lt,c(Y,at,yt,G,_t,J,Q),R.gloom.value=lt,R.spell.value=dt,R.joy.value=J.play*Q,R.ember.value=J.red*Q,R.realmSky.value.copy(J.sky).multiplyScalar(1-.83*Et).convertLinearToSRGB(),e.fog.color.lerp(J.fog,wt*.89).multiplyScalar(1-wt*.66*Et),e.fog.density+=J.mist*Q,s.intensity*=1-.63*lt+.17*dt,s.color.lerp(J.glow,wt*.31),r.color.lerp(J.fog,wt*.48),r.intensity*=1-.41*lt+.15*dt,R.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),R.zenith.value.copy(Cn(At)).multiplyScalar(1-Et*.92).convertLinearToSRGB(),R.fogfall.value=e.fog.density,R.veil.value=gt*Lt,R.storm.value=Pt,R.t.value=Y,R.curtain.value=Wt*(.56+.44*Et),R.bow.value=(1-lt)*(ct==="bloom"||ct==="rain"?gt:0)*(1-Et),f.value=$?.alien?Q:0,f.value&&(yh($.alien,Q,e,r,s,R,Et),R.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),R.fogfall.value=e.fog.density),T(Y,Pt),D(yt,_t),ia.value.y=-1e4,E(Y,at,yt,_t,V.mode,ia.value),ot.visitor=F.update(Y,at,yt,_t,V.mode),I(Y,at,yt,G,_t),U(Y,at,yt,_t),ot.action=y(Y,at,yt,_t);for(let Ut of N.values())Ut.fleet.forEach((ae,Qe)=>ae.position.y=.26*ut(Y*1.6+Qe*2));X(Y,at,yt,_t,J,V.mode),B(Y,at,yt,_t,Et,dir,bt);for(let Ut of N.values())for(let ae of Ut.rotors)ae.rotation.z=Y*.44;A.position.set(yt,0,_t),b.position.set(yt,G,_t),C.position.set(yt,Be(G+40,at?.type==="sky"?525:154)+ut(Y*.3)*6,_t),z.visible=!!at&&["spore","sakura","town"].includes(at.type),z.visible&&z.position.set(at.x+ut(Y*.13)*21,23+ut(Y*.31)*7,at.y+St(Y*.11)*19),C.visible=at?.type==="sky"||ct==="bloom"&&gt>.45,s.target.position.set(yt,G,_t),s.position.copy(ue).lerp(it,Et),s.position.y=Be(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ut=0;Ut<k.length;Ut++){let ae=k[Ut],Qe=Y*.11+Ut*.74;ae.position.set(yt+ut(Qe)*(90+12*Ut),38+G+ut(Ut*5)*12,_t+St(Qe)*131),ae.rotation.y=Qe,ae.children[0].rotation.z=ut(Y*4+Ut)*.4,ae.children[1].rotation.z=-ae.children[0].rotation.z}sa.value=Y,M.group.userData.tick(Y,walking,gait),P.userData.tick(Y,walking),(walking||dir===-en/2)&&(Z=en/2-dir),M.group.visible=!!at&&!mt,P.visible=!at&&!mt,M.group.position.set(yt,G+(walking?.19*qt(ut(gait)):0),_t),M.group.rotation.y=Z;for(let Ut=0;Ut<2;Ut++){let ae=walking?ut(gait+Ut*en):0;M.legs[Ut].rotation.x=ae*.69,M.arms[Ut].rotation.x=-ae*.52}let Ft=ut(yt*.086+_t*.044+Y*1.45)+.57*St(yt*.14-_t*.094-Y*1.93);P.position.set(yt,.16+Ft*(.26+.23*Pt),_t),P.rotation.set(.03*ut(Y),Z,.055*ut(1.5*Y),"YXZ");let Rt=(at?25:42)/zoom,It=at?5.5:9;if(_.visible=walking&&!at,_.visible){_.position.set(yt,0,_t),_.rotation.y=Z;let Ut=S.attributes.position;for(let ae=0;ae<120;ae++){let Qe=(w[ae*3+2]+Y*1.3)%1;Ut.setXYZ(ae,w[ae*3]*(1+Qe*1.9),.15+w[ae*3+1]*(1-Qe),-3-23*Qe)}Ut.needsUpdate=!0}if(mt)n.position.set(yt,G+It,_t),n.lookAt(yt+ut(pt),G+It+Math.tan(.28-vt),_t-St(pt));else{let Ut=yt-ut(pt)*Rt*St(vt),ae=_t+St(pt)*Rt*St(vt),Qe=islandAt(Ut,ae);n.position.set(Ut,Be(G+It+ut(vt)*Rt,2+ea(Qe,Ut,ae)),ae),n.lookAt(yt,G+It+Rt*.173,_t)}Ll.value.set(yt,G+3,_t),d();let Bt=W-tt;tt=W,Bt>0&&Bt<2e3&&(j+=Bt,++H===25&&(V.mode!=="ultra"&&j/25>32&&K>.77&&(K*=.83,t.setPixelRatio(K)),j=H=0))}return ot.grade=(W,at,pt,vt,mt)=>Math.abs(ea(W,at+vt*10,pt+mt*10)-ea(W,at,pt))*.1,ot.landAt=W=>{let at=islandAt(W.x,W.y);if(!at)return;D(W.x,W.y,!0);let pt=N.get(at).blocks.slice();if(at.type==="ridge"){for(let[mt,yt]of N)if(mt!==at&&mt.type==="ridge")for(let[_t,Y,G]of yt.blocks)pt.push([_t+mt.x-at.x,Y+mt.y-at.y,G])}let vt=(mt,yt)=>!pt.some(([_t,Y,G])=>(mt-at.x-_t)**2+(yt-at.y-Y)**2<G*G);if(!vt(W.x,W.y))for(let mt=3;mt<Be(at.w,at.h);mt+=3)for(let yt=0;yt<36;yt++){let _t=W.x+ut(yt*Fe/36)*mt,Y=W.y+St(yt*Fe/36)*mt;if(vt(_t,Y)&&islandAt(_t,Y)===at){W.x=_t,W.y=Y;return}}},ot.blocked=(W,at)=>{let pt=islandAt(W,at),vt=N.get(pt);if(!vt)return!1;function mt(yt,_t){return _t.blocks.some(([Y,G,ct])=>{let gt=yt.x+Y,bt=yt.y+G,xt=(W-gt)**2+(at-bt)**2;return xt<ct*ct&&xt<(player.x-gt)**2+(player.y-bt)**2})}if(mt(pt,vt))return!0;if(pt.type==="ridge"){for(let[yt,_t]of N)if(yt!==pt&&yt.type==="ridge"&&mt(yt,_t))return!0}return!1},ot.legend=$o,ot.sightings=I.sites,ot.quality=W=>{if(!["lite","balanced","ultra"].includes(W)||W===V.mode)return;V.mode=W,j=H=0;let at=W==="ultra"?2048:W==="lite"?512:1024;s.shadow.mapSize.set(at,at),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=W!=="lite",et(),D(player.x,player.y,!0)},ot.operate=y.activate,ot.skySpecies=Sl,ot.visitors=F,ot.population=W=>[Lh(W),$o(W)].filter(Boolean).join(" \xB7 "),ot.realm=On,ot.routeNames=Rh,ot};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
