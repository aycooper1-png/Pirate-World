/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var Tf=0,sl=1,Ef=2;var fo=1,Af=2,Yn=3,mi=0,ke=1,Mn=2,di=0,rs=1,rl=2,ol=3,al=4,Cf=5,Ii=100,Rf=101,If=102,Pf=103,Df=104,Lf=200,Uf=201,Nf=202,Ff=203,ra=204,oa=205,Of=206,zf=207,kf=208,Bf=209,Vf=210,Hf=211,Gf=212,Wf=213,Xf=214,aa=0,ca=1,la=2,ls=3,ha=4,fa=5,ua=6,da=7,Sc=0,qf=1,Yf=2,pi=0,Zf=1,Jf=2,$f=3,jf=4,Kf=5,Qf=6,tu=7;var mh=300,hs=301,fs=302,pa=303,ma=304,uo=306,Ui=1e3,Li=1001,ga=1002,sn=1003,eu=1004;var cr=1005;var dn=1006,Eo=1007;var Jn=1008;var Kn=1009,gh=1010,xh=1011,qs=1012,wc=1013,Qn=1014,Dn=1015,Qs=1016,Tc=1017,Ec=1018,us=1020,_h=35902,vh=1021,yh=1022,Sn=1023,bh=1024,Mh=1025,os=1026,ds=1027,Ac=1028,Cc=1029,Sh=1030,Rc=1031;var Ic=1033,Nr=33776,Fr=33777,Or=33778,zr=33779,xa=35840,_a=35841,va=35842,ya=35843,ba=36196,Ma=37492,Sa=37496,wa=37808,Ta=37809,Ea=37810,Aa=37811,Ca=37812,Ra=37813,Ia=37814,Pa=37815,Da=37816,La=37817,Ua=37818,Na=37819,Fa=37820,Oa=37821,kr=36492,za=36494,ka=36495,wh=36283,Ba=36284,Va=36285,Ha=36286;var Br=2300,Ga=2301,Ao=2302,cl=2400,ll=2401,hl=2402;var nu=3200,iu=3201;var Th=0,su=1,ui="",fn="srgb",Ss="srgb-linear",po="linear",ae="srgb";var Gi=7680;var fl=519,ru=512,ou=513,au=514,Eh=515,cu=516,lu=517,hu=518,fu=519,ul=35044;var dl="300 es",$n=2e3,Vr=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,Wa=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function Ro(i,t,e){return(1-e)*i+e*t}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],M=s[2],b=s[5],S=s[8];return r[0]=a*x+o*v+l*M,r[3]=a*m+o*y+l*b,r[6]=a*p+o*_+l*S,r[1]=h*x+c*v+d*M,r[4]=h*m+c*y+d*b,r[7]=h*p+c*_+d*S,r[2]=u*x+f*v+g*M,r[5]=u*m+f*y+g*b,r[8]=u*p+f*_+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*h-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Io=new Zt;function Ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=Hr("canvas");return i.style.display="block",i}var pl={};function Gs(i){i in pl||(pl[i]=!0,console.warn(i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ml=[.64,.33,.3,.6,.15,.06],gl=[.2126,.7152,.0722],xl=[.3127,.329],_l=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Ss]:{primaries:ml,whitePoint:xl,transfer:po,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:gl,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:ml,whitePoint:xl,transfer:ae,toXYZ:_l,fromXYZ:vl,luminanceCoefficients:gl,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var Wi,Xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Hr("canvas")),Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _u=0,Je=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=dn,a=Jn,o=Sn,l=Kn,h=i.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=tr(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=mh;Je.DEFAULT_ANISOTROPY=1;var ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,_=(f+1)/2,M=(p+1)/2,b=(c+u)/4,S=(d+x)/4,D=(g+m)/4;return y>_&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=S/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=D/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=S/r,s=D/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-c)/v,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||h!==f||c!==g){let m=1-o,p=l*u+h*f+c*g+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),b=Math.atan2(M,p*v);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let _=o*v;if(l=l*m+u*_,h=h*m+f*_,c=c*m+g*_,d=d*m+x*_,m===1-o){let M=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=M,h*=M,c*=M,d*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*f-h*u,t[e+1]=l*g+c*u+h*d-o*f,t[e+2]=h*g+c*f+o*u-l*d,t[e+3]=c*g-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new j,yl=new Ln,ti=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),hr.subVectors(this.max,Ns),Xi.subVectors(t.a,Ns),qi.subVectors(t.b,Ns),Yi.subVectors(t.c,Ns),oi.subVectors(qi,Xi),ai.subVectors(Yi,qi),Si.subVectors(Xi,Yi);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Si.z,Si.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Si.y,Si.x,0];return!Lo(e,Xi,qi,Yi,hr)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,Xi,qi,Yi,hr))?!1:(fr.crossVectors(oi,ai),e=[fr.x,fr.y,fr.z],Lo(e,Xi,qi,Yi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new j,new j,new j,new j,new j,new j,new j,new j],vn=new j,lr=new ti,Xi=new j,qi=new j,Yi=new j,oi=new j,ai=new j,Si=new j,Ns=new j,hr=new j,fr=new j,wi=new j;function Lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),h=e.dot(wi),c=n.dot(wi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var vu=new ti,Fs=new j,Uo=new j,ei=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Uo)),this.expandByPoint(Fs.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new j,No=new j,ur=new j,ci=new j,Fo=new j,dr=new j,Oo=new j,Ys=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){No.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(No);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=ci.dot(this.direction),l=-ci.dot(ur),h=ci.lengthSq(),c=Math.abs(1-a*a),d,u,f,g;if(c>0)if(d=a*l-o,u=a*o-l,g=r*c,d>=0)if(u>=-g)if(u<=g){let x=1/c;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(No).addScaledVector(ur,u),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Fo.subVectors(e,t),dr.subVectors(n,t),Oo.crossVectors(Fo,dr);let a=this.direction.dot(Oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);let l=o*this.direction.dot(dr.crossVectors(ci,dr));if(l<0)return null;let h=o*this.direction.dot(Fo.cross(ci));if(h<0||l+h>a)return null;let c=-o*ci.dot(Oo);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,l,h,c,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,u,f,g,x,m)}set(t,e,n,s,r,a,o,l,h,c,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*d,g=o*c,x=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=u-x*h,e[9]=-o*l,e[2]=x-u*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,g=h*c,x=h*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,g=h*c,x=h*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=x-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*d,g=o*c,x=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=u*h+x,e[1]=l*d,e[5]=x*h+u,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+x,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,bu)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),li.crossVectors(n,en),li.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),li.crossVectors(n,en)),li.normalize(),pr.crossVectors(en,li),s[0]=li.x,s[4]=pr.x,s[8]=en.x,s[1]=li.y,s[5]=pr.y,s[9]=en.y,s[2]=li.z,s[6]=pr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],M=n[15],b=s[0],S=s[4],D=s[8],w=s[12],T=s[1],C=s[5],O=s[9],R=s[13],U=s[2],H=s[6],A=s[10],N=s[14],F=s[3],q=s[7],E=s[11],z=s[15];return r[0]=a*b+o*T+l*U+h*F,r[4]=a*S+o*C+l*H+h*q,r[8]=a*D+o*O+l*A+h*E,r[12]=a*w+o*R+l*N+h*z,r[1]=c*b+d*T+u*U+f*F,r[5]=c*S+d*C+u*H+f*q,r[9]=c*D+d*O+u*A+f*E,r[13]=c*w+d*R+u*N+f*z,r[2]=g*b+x*T+m*U+p*F,r[6]=g*S+x*C+m*H+p*q,r[10]=g*D+x*O+m*A+p*E,r[14]=g*w+x*R+m*N+p*z,r[3]=v*b+y*T+_*U+M*F,r[7]=v*S+y*C+_*H+M*q,r[11]=v*D+y*O+_*A+M*E,r[15]=v*w+y*R+_*N+M*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*h*d-r*o*u+n*h*u+s*o*f-n*l*f)+x*(+e*l*f-e*h*u+r*a*u-s*a*f+s*h*c-r*l*c)+m*(+e*h*d-e*o*f-r*a*d+n*a*f+r*o*c-n*h*c)+p*(-s*o*c-e*l*d+e*o*u+s*a*d-n*a*u+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*h-x*u*h+x*l*f-o*m*f-d*l*p+o*u*p,y=g*u*h-c*m*h-g*l*f+a*m*f+c*l*p-a*u*p,_=c*x*h-g*d*h+g*o*f-a*x*f-c*o*p+a*d*p,M=g*d*l-c*x*l-g*o*u+a*x*u+c*o*m-a*d*m,b=e*v+n*y+s*_+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=v*S,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*S,t[2]=(o*m*r-x*l*r+x*s*h-n*m*h-o*s*p+n*l*p)*S,t[3]=(d*l*r-o*u*r-d*s*h+n*u*h+o*s*f-n*l*f)*S,t[4]=y*S,t[5]=(c*m*r-g*u*r+g*s*f-e*m*f-c*s*p+e*u*p)*S,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*p-e*l*p)*S,t[7]=(a*u*r-c*l*r+c*s*h-e*u*h-a*s*f+e*l*f)*S,t[8]=_*S,t[9]=(g*d*r-c*x*r-g*n*f+e*x*f+c*n*p-e*d*p)*S,t[10]=(a*x*r-g*o*r+g*n*h-e*x*h-a*n*p+e*o*p)*S,t[11]=(c*o*r-a*d*r-c*n*h+e*d*h+a*n*f-e*o*f)*S,t[12]=M*S,t[13]=(c*x*s-g*d*s+g*n*u-e*x*u-c*n*m+e*d*m)*S,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*S,t[15]=(a*d*s-c*o*s+c*n*l-e*d*l-a*n*u+e*o*u)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,g=r*d,x=a*c,m=a*d,p=o*d,v=l*h,y=l*c,_=l*d,M=n.x,b=n.y,S=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+y)*S,s[9]=(m-v)*S,s[10]=(1-(u+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let h=1/r,c=1/a,d=1/o;return yn.elements[0]*=h,yn.elements[1]*=h,yn.elements[2]*=h,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(o===$n)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(a-r),u=(e+t)*h,f=(n+s)*c,g,x;if(o===$n)g=(a+r)*d,x=-2*d;else if(o===Vr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new j,yn=new he,yu=new j(0,0,0),bu=new j(1,1,1),li=new j,pr=new j,en=new j,bl=new he,Ml=new Ln,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mu=0,Sl=new j,Ji=new Ln,Wn=new he,mr=new j,Os=new j,Su=new j,wu=new Ln,wl=new j(1,0,0),Tl=new j(0,1,0),El=new j(0,0,1),Al={type:"added"},Tu={type:"removed"},$i={type:"childadded",child:null},zo={type:"childremoved",child:null},Se=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Un,n=new Ln,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(El,t)}translateOnAxis(t,e){return Sl.copy(t).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(El,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Os,mr,this.up):Wn.lookAt(mr,Os,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tu),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new j(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new j,Xn=new j,ko=new j,qn=new j,ji=new j,Ki=new j,Cl=new j,Bo=new j,Vo=new j,Ho=new j,Go=new ce,Wo=new ce,Xo=new ce,Pi=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Xn.subVectors(n,e),ko.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(ko),h=Xn.dot(Xn),c=Xn.dot(ko),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),Ki.subVectors(r,n),Bo.subVectors(t,n);let l=ji.dot(Bo),h=Ki.dot(Bo);if(l<=0&&h<=0)return e.copy(n);Vo.subVectors(t,s);let c=ji.dot(Vo),d=Ki.dot(Vo);if(c>=0&&d<=c)return e.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ji,a);Ho.subVectors(t,r);let f=ji.dot(Ho),g=Ki.dot(Ho);if(g>=0&&f<=g)return e.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Ki,o);let m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Cl.subVectors(r,s),o=(d-c)/(d-c+(f-g)),e.copy(s).addScaledVector(Cl,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},gr={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=uu(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qo(a,r,t+1/3),this.g=qo(a,r,t),this.b=qo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ne.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ze(Oe.r*255,0,255))*65536+Math.round(Ze(Oe.g*255,0,255))*256+Math.round(Ze(Oe.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=fn){ne.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(gr);let n=Ro(hi.h,gr.h,e),s=Ro(hi.s,gr.s,e),r=Ro(hi.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new zt;zt.NAMES=Ch;var Eu=0,ni=class extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=tr(),this.name="",this.blending=rs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=oa,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qr=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new j,xr=new $t,Be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}};var Yr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Au=0,hn=new he,Yo=new Se,Qi=new j,nn=new ti,zs=new ti,Ce=new j,Re=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(nn.min,zs.min),nn.expandByPoint(Ce),Ce.addVectors(nn.max,zs.max),nn.expandByPoint(Ce)):(nn.expandByPoint(zs.min),nn.expandByPoint(zs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ce.fromBufferAttribute(o,h),l&&(Qi.fromBufferAttribute(t,h),Ce.add(Qi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new j,l[D]=new j;let h=new j,c=new j,d=new j,u=new $t,f=new $t,g=new $t,x=new j,m=new j;function p(D,w,T){h.fromBufferAttribute(n,D),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,T),c.sub(h),d.sub(h),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),o[D].add(x),o[w].add(x),o[T].add(x),l[D].add(m),l[w].add(m),l[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,w=v.length;D<w;++D){let T=v[D],C=T.start,O=T.count;for(let R=C,U=C+O;R<U;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new j,_=new j,M=new j,b=new j;function S(D){M.fromBufferAttribute(s,D),b.copy(M);let w=o[D];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let C=_.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,C)}for(let D=0,w=v.length;D<w;++D){let T=v[D],C=T.start,O=T.count;for(let R=C,U=C+O;R<U;R+=3)S(t.getX(R+0)),S(t.getX(R+1)),S(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,h=new j,c=new j,d=new j;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*c;for(let p=0;p<c;p++)u[g++]=h[f++]}return new Be(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new he,Ti=new Ys,_r=new ei,Il=new j,vr=new j,yr=new j,br=new j,Zo=new j,Mr=new j,Pl=new j,Sr=new j,be=class extends Se{constructor(t=new Re,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(Zo.fromBufferAttribute(d,t),a?Mr.addScaledVector(Zo,c):Mr.addScaledVector(Zo.sub(e),c))}e.add(Mr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(_r.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(_r,Il)===null||Ti.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let b=o.getX(_),S=o.getX(_+1),D=o.getX(_+2);s=wr(this,p,t,n,h,c,d,b,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=wr(this,a,t,n,h,c,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,M=y;_<M;_+=3){let b=_,S=_+1,D=_+2;s=wr(this,p,t,n,h,c,d,b,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=wr(this,a,t,n,h,c,d,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cu(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Sr);return h<e.near||h>e.far?null:{distance:h,point:Sr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,vr),i.getVertexPosition(l,yr),i.getVertexPosition(h,br);let c=Cu(i,t,e,n,vr,yr,br,Pl);if(c){let d=new j;Pi.getBarycoord(Pl,vr,yr,br,d),s&&(c.uv=Pi.getInterpolatedAttribute(s,o,l,h,d,new $t)),r&&(c.uv1=Pi.getInterpolatedAttribute(r,o,l,h,d,new $t)),a&&(c.normal=Pi.getInterpolatedAttribute(a,o,l,h,d,new j),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new j,materialIndex:0};Pi.getNormal(vr,yr,br,u.normal),c.face=u,c.barycoord=d}return c}var Ni=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(d,2));function g(x,m,p,v,y,_,M,b,S,D,w){let T=_/S,C=M/D,O=_/2,R=M/2,U=b/2,H=S+1,A=D+1,N=0,F=0,q=new j;for(let E=0;E<A;E++){let z=E*C-R;for(let V=0;V<H;V++){let Y=V*T-O;q[x]=Y*v,q[m]=z*y,q[p]=U,h.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=b>0?1:-1,c.push(q.x,q.y,q.z),d.push(V/S),d.push(1-E/D),N+=1}}for(let E=0;E<D;E++)for(let z=0;z<S;z++){let V=u+z+H*E,Y=u+z+H*(E+1),W=u+(z+1)+H*(E+1),Z=u+(z+1)+H*E;l.push(V,Y,Z),l.push(Y,W,Z),F+=6}o.addGroup(f,F,w),f+=F,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Ru(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Iu={clone:ps,merge:He},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ms=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new j,Dl=new $t,Ll=new $t,ze=class extends ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Ll),e.subVectors(Ll,Dl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,Za=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ts,es,t,e);s.layers=this.layers,this.add(s);let r=new ze(ts,es,t,e);r.layers=this.layers,this.add(r);let a=new ze(ts,es,t,e);a.layers=this.layers,this.add(a);let o=new ze(ts,es,t,e);o.layers=this.layers,this.add(o);let l=new ze(ts,es,t,e);l.layers=this.layers,this.add(l);let h=new ze(ts,es,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jr=class extends Je{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ja=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:di});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=dn),new Za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jo=new j,Lu=new j,Uu=new Zt,Zn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jo.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uu.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new ei,Tr=new j,Zs=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,u-h,m-f,_-p).normalize(),n[1].setComponents(l+r,u+h,m+f,_+p).normalize(),n[2].setComponents(l+a,u+c,m+g,_+v).normalize(),n[3].setComponents(l-a,u-c,m-g,_-v).normalize(),n[4].setComponents(l-o,u-d,m-x,_-y).normalize(),e===$n)n[5].setComponents(l+o,u+d,m+x,_+y).normalize();else if(e===Vr)n[5].setComponents(o,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tr.x=s.normal.x>0?t.max.x:t.min.x,Tr.y=s.normal.y>0?t.max.y:t.min.y,Tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ih(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nu(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var xi=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let v=p*u-a;for(let y=0;y<h;y++){let _=y*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+h*p,_=v+h*(p+1),M=v+1+h*(p+1),b=v+1+h*p;f.push(y,_,b),f.push(_,M,b)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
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
#endif`,$u=`#ifdef USE_BUMPMAP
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rd=`#define PI 3.141592653589793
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
} // validated`,od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Nd=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`#if defined( USE_POINTS_UV )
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
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yp=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,cm=`#define TOON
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
}`,lm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Fu,alphahash_pars_fragment:Ou,alphamap_fragment:zu,alphamap_pars_fragment:ku,alphatest_fragment:Bu,alphatest_pars_fragment:Vu,aomap_fragment:Hu,aomap_pars_fragment:Gu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Zu,iridescence_fragment:Ju,bumpmap_pars_fragment:$u,clipping_planes_fragment:ju,clipping_planes_pars_fragment:Ku,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:td,color_fragment:ed,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:od,defaultnormal_vertex:ad,displacementmap_pars_vertex:cd,displacementmap_vertex:ld,emissivemap_fragment:hd,emissivemap_pars_fragment:fd,colorspace_fragment:ud,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Cd,envmap_vertex:_d,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:bd,fog_pars_fragment:Md,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:wd,lights_lambert_fragment:Td,lights_lambert_pars_fragment:Ed,lights_pars_begin:Ad,lights_toon_fragment:Rd,lights_toon_pars_fragment:Id,lights_phong_fragment:Pd,lights_phong_pars_fragment:Dd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:Fd,lights_fragment_end:Od,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:Vd,map_fragment:Hd,map_pars_fragment:Gd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Zd,morphcolor_vertex:Jd,morphnormal_vertex:$d,morphtarget_pars_vertex:jd,morphtarget_vertex:Kd,normal_fragment_begin:Qd,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:ap,iridescence_pars_fragment:cp,opaque_fragment:lp,packing:hp,premultiplied_alpha_fragment:fp,project_vertex:up,dithering_fragment:dp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:yp,skinbase_vertex:bp,skinning_pars_vertex:Mp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Tp,specularmap_pars_fragment:Ep,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:Rp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Dp,uv_vertex:Lp,worldpos_vertex:Up,background_vert:Np,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:zp,cube_vert:kp,cube_frag:Bp,depth_vert:Vp,depth_frag:Hp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:Zp,meshbasic_vert:Jp,meshbasic_frag:$p,meshlambert_vert:jp,meshlambert_frag:Kp,meshmatcap_vert:Qp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:cm,points_vert:lm,points_frag:hm,shadow_vert:fm,shadow_frag:um,sprite_vert:dm,sprite_frag:pm},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},un={basic:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([wt.points,wt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([wt.common,wt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([wt.sprite,wt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:He([wt.common,wt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:He([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};un.physical={uniforms:He([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Er={r:0,b:0,g:0},Ai=new Un,mm=new he;function gm(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===uo)?(c===void 0&&(c=new be(new Ni(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ps(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ai.copy(y.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Ai)),c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ae,(d!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new be(new xi(2,2),new Ve({name:"BackgroundMaterial",uniforms:ps(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function p(v,y){v.getRGB(Er,Rh(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(T,C,O,R,U){let H=!1,A=d(R,O,C);r!==A&&(r=A,h(r.object)),H=f(T,R,O,U),H&&g(T,R,O,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(T,C,O,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function c(T){return i.deleteVertexArray(T)}function d(T,C,O){let R=O.wireframe===!0,U=n[T.id];U===void 0&&(U={},n[T.id]=U);let H=U[C.id];H===void 0&&(H={},U[C.id]=H);let A=H[R];return A===void 0&&(A=u(l()),H[R]=A),A}function u(T){let C=[],O=[],R=[];for(let U=0;U<e;U++)C[U]=0,O[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:R,object:T,attributes:{},index:null}}function f(T,C,O,R){let U=r.attributes,H=C.attributes,A=0,N=O.getAttributes();for(let F in N)if(N[F].location>=0){let E=U[F],z=H[F];if(z===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),E===void 0||E.attribute!==z||z&&E.data!==z.data)return!0;A++}return r.attributesNum!==A||r.index!==R}function g(T,C,O,R){let U={},H=C.attributes,A=0,N=O.getAttributes();for(let F in N)if(N[F].location>=0){let E=H[F];E===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(E=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(E=T.instanceColor));let z={};z.attribute=E,E&&E.data&&(z.data=E.data),U[F]=z,A++}r.attributes=U,r.attributesNum=A,r.index=R}function x(){let T=r.newAttributes;for(let C=0,O=T.length;C<O;C++)T[C]=0}function m(T){p(T,0)}function p(T,C){let O=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;O[T]=1,R[T]===0&&(i.enableVertexAttribArray(T),R[T]=1),U[T]!==C&&(i.vertexAttribDivisor(T,C),U[T]=C)}function v(){let T=r.newAttributes,C=r.enabledAttributes;for(let O=0,R=C.length;O<R;O++)C[O]!==T[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function y(T,C,O,R,U,H,A){A===!0?i.vertexAttribIPointer(T,C,O,U,H):i.vertexAttribPointer(T,C,O,R,U,H)}function _(T,C,O,R){x();let U=R.attributes,H=O.getAttributes(),A=C.defaultAttributeValues;for(let N in H){let F=H[N];if(F.location>=0){let q=U[N];if(q===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let E=q.normalized,z=q.itemSize,V=t.get(q);if(V===void 0)continue;let Y=V.buffer,W=V.type,Z=V.bytesPerElement,G=W===i.INT||W===i.UNSIGNED_INT||q.gpuType===wc;if(q.isInterleavedBufferAttribute){let $=q.data,it=$.stride,lt=q.offset;if($.isInstancedInterleavedBuffer){for(let P=0;P<F.locationSize;P++)p(F.location+P,$.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let P=0;P<F.locationSize;P++)m(F.location+P);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let P=0;P<F.locationSize;P++)y(F.location+P,z/F.locationSize,W,E,it*Z,(lt+z/F.locationSize*P)*Z,G)}else{if(q.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)p(F.location+$,q.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let $=0;$<F.locationSize;$++)y(F.location+$,z/F.locationSize,W,E,z*Z,z/F.locationSize*$*Z,G)}}else if(A!==void 0){let E=A[N];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(F.location,E);break;case 3:i.vertexAttrib3fv(F.location,E);break;case 4:i.vertexAttrib4fv(F.location,E);break;default:i.vertexAttrib1fv(F.location,E)}}}}v()}function M(){D();for(let T in n){let C=n[T];for(let O in C){let R=C[O];for(let U in R)c(R[U].object),delete R[U];delete C[O]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let O in C){let R=C[O];for(let U in R)c(R[U].object),delete R[U];delete C[O]}delete n[T.id]}function S(T){for(let C in n){let O=n[C];if(O[T.id]===void 0)continue;let R=O[T.id];for(let U in R)c(R[U].object),delete R[U];delete O[T.id]}}function D(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function _m(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,n,1)}function l(h,c,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=c[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Sn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let D=S===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Kn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Dn&&!D)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=c(g,u,y,f);for(let M=0;M!==y;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bm(i){let t=new WeakMap;function e(a,o){return o===pa?a.mapping=hs:o===ma&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pa||o===ma)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ja(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=class extends ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ss=4,Ul=[.125,.215,.35,.446,.526,.582],Di=20,$o=new $r,Nl=new zt,jo=null,Ko=0,Qo=0,ta=!1,Ri=(1+Math.sqrt(5))/2,ns=1/Ri,Fl=[new j(-Ri,ns,0),new j(Ri,ns,0),new j(-ns,0,Ri),new j(ns,0,Ri),new j(0,Ri,-ns),new j(0,Ri,ns),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Ko,Qo),this._renderer.xr.enabled=ta,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Qs,format:Sn,colorSpace:Ss,depthBuffer:!1},s=Ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=Sm(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,$o)}_sceneToCubeUV(t,e,n,s){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(Nl),c.toneMapping=pi,c.autoClear=!1;let f=new qr({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new be(new Ni,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Nl),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let y=this._cubeSize;Ar(s,v*y,p>2?y:0,y,y),c.setRenderTarget(s),x&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===hs||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,$o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fl[(s-r-1)%Fl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new be(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let p=[],v=0;for(let S=0;S<Di;++S){let D=S/x,w=Math.exp(-D*D/2);p.push(w),S===0?v+=w:S<m&&(v+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let _=this._sizeLods[s],M=3*_*(s>y-ss?s-y+ss:0),b=4*(this._cubeSize-_);Ar(e,M,b,3*_,2*_),l.setRenderTarget(e),l.render(d,$o)}};function Mm(i){let t=[],e=[],n=[],s=i,r=i-ss+1+Ul.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ss?l=Ul[a-i+ss-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){let S=b%3*2/3-1,D=b>2?0:-1,w=[S,D,0,S+2/3,D,0,S+2/3,D+1,0,S,D,0,S+2/3,D+1,0,S,D+1,0];v.set(w,x*g*b),y.set(u,m*g*b);let T=[b,b,b,b,b,b];_.set(T,p*g*b)}let M=new Re;M.setAttribute("position",new Be(v,x)),M.setAttribute("uv",new Be(y,m)),M.setAttribute("faceIndex",new Be(_,p)),t.push(M),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ol(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sm(i,t,e){let n=new Float32Array(Di),s=new j(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function zl(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function kl(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function wm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===pa||l===ma,c=l===hs||l===fs;if(h||c){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new jr(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new jr(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],b=v[y+1],S=v[y+2];u.push(M,b,b,S,S,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,b=y+1,S=y+2;u.push(M,b,b,S,S,M)}}else return;let m=new(Ah(u)?Zr:Yr)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Am(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function h(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function c(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)h(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Cm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rm(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*M*4*d),S=new Wr(b,_,M,d);S.type=Dn,S.needsUpdate=!0;let D=y*4;for(let T=0;T<d;T++){let C=m[T],O=p[T],R=v[T],U=_*M*4*T;for(let H=0;H<C.count;H++){let A=H*D;f===!0&&(s.fromBufferAttribute(C,H),b[U+A+0]=s.x,b[U+A+1]=s.y,b[U+A+2]=s.z,b[U+A+3]=0),g===!0&&(s.fromBufferAttribute(O,H),b[U+A+4]=s.x,b[U+A+5]=s.y,b[U+A+6]=s.z,b[U+A+7]=0),x===!0&&(s.fromBufferAttribute(R,H),b[U+A+8]=s.x,b[U+A+9]=s.y,b[U+A+10]=s.z,b[U+A+11]=R.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new $t(_,M)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Im(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var gs=class extends Je{constructor(t,e,n,s,r,a,o,l,h,c=os){if(c!==os&&c!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===os&&(n=Qn),n===void 0&&c===ds&&(n=us),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ph=new Je,Bl=new gs(1,1),Dh=new Wr,Lh=new Ya,Uh=new Jr,Vl=[],Hl=[],Gl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mo(i,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),Te(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Te(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Gl.set(n),i.uniformMatrix4fv(this.addr,!1,Gl),Te(e,n)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=Eh,r=Bl):r=Ph,e.setTexture2D(t||r,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uh,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Dm;case 35665:return Lm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Bm;case 35669:case 35673:return Vm;case 5125:return Hm;case 36294:return Gm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}function jm(i,t){i.uniform1fv(this.addr,t)}function Km(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function a0(i,t){i.uniform4iv(this.addr,t)}function c0(i,t){i.uniform1uiv(this.addr,t)}function l0(i,t){i.uniform2uiv(this.addr,t)}function h0(i,t){i.uniform3uiv(this.addr,t)}function f0(i,t){i.uniform4uiv(this.addr,t)}function u0(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ph,r[a])}function d0(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lh,r[a])}function p0(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Uh,r[a])}function m0(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dh,r[a])}function g0(i){switch(i){case 5126:return jm;case 35664:return Km;case 35665:return Qm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return c0;case 36294:return l0;case 36295:return h0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var $a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}},ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ea=/(\w+)(\])?(\[|\.)?/g;function ql(i,t){i.seq.push(t),i.map[t.id]=t}function x0(i,t,e){let n=i.name,s=n.length;for(ea.lastIndex=0;;){let r=ea.exec(n),a=ea.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){ql(e,h===void 0?new $a(o,i,t):new ja(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ka(o),ql(e,d)),e=d}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);x0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _0=37297,v0=0;function y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zl=new Zt;function b0(i){ne._getMatrix(Zl,ne.workingColorSpace,i);let t=`mat3( ${Zl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y0(i.getShaderSource(t),a)}else return s}function M0(i,t){let e=b0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S0(i,t){let e;switch(t){case Zf:e="Linear";break;case Jf:e="Reinhard";break;case $f:e="Cineon";break;case jf:e="ACESFilmic";break;case Qf:e="AgX";break;case tu:e="Neutral";break;case Kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cr=new j;function w0(){ne.getLuminanceCoefficients(Cr);let i=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function E0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ws(i){return i!==""}function $l(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(C0,I0)}var R0=new Map;function I0(i,t){let e=Xt[t];if(e===void 0){let n=R0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(i){return i.replace(P0,D0)}function D0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function L0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Af?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case fs:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function F0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case qf:t="ENVMAP_BLENDING_MIX";break;case Yf:t="ENVMAP_BLENDING_ADD";break}return t}function O0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=L0(e),h=U0(e),c=N0(e),d=F0(e),u=O0(e),f=T0(e),g=E0(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==pi?S0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,M0("linearToOutputTexel",e.outputColorSpace),w0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),a=Qa(a),a=$l(a,e),a=jl(a,e),o=Qa(o),o=$l(o,e),o=jl(o,e),a=Kl(a),o=Kl(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,_=v+p+o,M=Yl(s,s.VERTEX_SHADER,y),b=Yl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(M).trim(),U=s.getShaderInfoLog(b).trim(),H=!0,A=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,b);else{let N=Jl(s,M,"vertex"),F=Jl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+N+`
`+F)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(R===""||U==="")&&(A=!1);A&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:R,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(M),s.deleteShader(b),D=new cs(s,x),w=A0(s,x)}let D;this.getUniforms=function(){return D===void 0&&S(this),D};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,_0)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var k0=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ec(t),e.set(t,n)),n}},ec=class{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}};function B0(i,t,e,n,s,r,a){let o=new Xr,l=new tc,h=new Set,c=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,T,C,O,R){let U=O.fog,H=R.geometry,A=w.isMeshStandardMaterial?O.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||A),F=N&&N.mapping===uo?N.image.height:null,q=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let E=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,z=E!==void 0?E.length:0,V=0;H.morphAttributes.position!==void 0&&(V=1),H.morphAttributes.normal!==void 0&&(V=2),H.morphAttributes.color!==void 0&&(V=3);let Y,W,Z,G;if(q){let qt=un[q];Y=qt.vertexShader,W=qt.fragmentShader}else Y=w.vertexShader,W=w.fragmentShader,l.update(w),Z=l.getVertexShaderID(w),G=l.getFragmentShaderID(w);let $=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),lt=R.isInstancedMesh===!0,P=R.isBatchedMesh===!0,X=!!w.map,tt=!!w.matcap,at=!!N,k=!!w.aoMap,ht=!!w.lightMap,dt=!!w.bumpMap,vt=!!w.normalMap,xt=!!w.displacementMap,Ot=!!w.emissiveMap,Mt=!!w.metalnessMap,B=!!w.roughnessMap,I=w.anisotropy>0,et=w.clearcoat>0,ft=w.dispersion>0,pt=w.iridescence>0,ct=w.sheen>0,It=w.transmission>0,yt=I&&!!w.anisotropyMap,Ct=et&&!!w.clearcoatMap,Kt=et&&!!w.clearcoatNormalMap,mt=et&&!!w.clearcoatRoughnessMap,At=pt&&!!w.iridescenceMap,Ft=pt&&!!w.iridescenceThicknessMap,Bt=ct&&!!w.sheenColorMap,Rt=ct&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Nt=!!w.specularColorMap,ee=!!w.specularIntensityMap,J=It&&!!w.transmissionMap,bt=It&&!!w.thicknessMap,ot=!!w.gradientMap,ut=!!w.alphaMap,Tt=w.alphaTest>0,St=!!w.alphaHash,Ht=!!w.extensions,Vt=pi;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Jt={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:Y,fragmentShader:W,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:P,batchingColor:P&&R._colorsTexture!==null,instancing:lt,instancingColor:lt&&R.instanceColor!==null,instancingMorph:lt&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ss,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:tt,envMap:at,envMapMode:at&&N.mapping,envMapCubeUVHeight:F,aoMap:k,lightMap:ht,bumpMap:dt,normalMap:vt,displacementMap:u&&xt,emissiveMap:Ot,normalMapObjectSpace:vt&&w.normalMapType===su,normalMapTangentSpace:vt&&w.normalMapType===Th,metalnessMap:Mt,roughnessMap:B,anisotropy:I,anisotropyMap:yt,clearcoat:et,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:mt,dispersion:ft,iridescence:pt,iridescenceMap:At,iridescenceThicknessMap:Ft,sheen:ct,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:jt,specularColorMap:Nt,specularIntensityMap:ee,transmission:It,transmissionMap:J,thicknessMap:bt,gradientMap:ot,opaque:w.transparent===!1&&w.blending===rs&&w.alphaToCoverage===!1,alphaMap:ut,alphaTest:Tt,alphaHash:St,combine:w.combine,mapUv:X&&x(w.map.channel),aoMapUv:k&&x(w.aoMap.channel),lightMapUv:ht&&x(w.lightMap.channel),bumpMapUv:dt&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:xt&&x(w.displacementMap.channel),emissiveMapUv:Ot&&x(w.emissiveMap.channel),metalnessMapUv:Mt&&x(w.metalnessMap.channel),roughnessMapUv:B&&x(w.roughnessMap.channel),anisotropyMapUv:yt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ct&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(w.sheenRoughnessMap.channel),specularMapUv:jt&&x(w.specularMap.channel),specularColorMapUv:Nt&&x(w.specularColorMap.channel),specularIntensityMapUv:ee&&x(w.specularIntensityMap.channel),transmissionMapUv:J&&x(w.transmissionMap.channel),thicknessMapUv:bt&&x(w.thicknessMap.channel),alphaMapUv:ut&&x(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||I),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(X||ut),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:it,skinning:R.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mn,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||P)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Jt.vertexUv1s=h.has(1),Jt.vertexUv2s=h.has(2),Jt.vertexUv3s=h.has(3),h.clear(),Jt}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)T.push(C),T.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(T,w),y(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function v(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function y(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let T=g[w.type],C;if(T){let O=un[T];C=Iu.clone(O.uniforms)}else C=w.uniforms;return C}function M(w,T){let C;for(let O=0,R=c.length;O<R;O++){let U=c[O];if(U.cacheKey===T){C=U,++C.usedTimes;break}}return C===void 0&&(C=new z0(i,T,w,r),c.push(C)),C}function b(w){if(--w.usedTimes===0){let T=c.indexOf(w);c[T]=c[c.length-1],c.pop(),w.destroy()}}function S(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:D}}function V0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||H0),n.length>1&&n.sort(u||th),s.length>1&&s.sort(u||th)}function c(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function G0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new eh,i.set(n,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function W0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new zt};break;case"SpotLight":e={position:new j,direction:new j,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function X0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q0=0;function Y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z0(i){let t=new W0,e=X0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new j);let s=new j,r=new he,a=new he;function o(h){let c=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,M=0,b=0,S=0;h.sort(Y0);for(let w=0,T=h.length;w<T;w++){let C=h[w],O=C.color,R=C.intensity,U=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=O.r*R,d+=O.g*R,u+=O.b*R;else if(C.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(C.sh.coefficients[A],R);S++}else if(C.isDirectionalLight){let A=t.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=A,f++}else if(C.isSpotLight){let A=t.get(C);A.position.setFromMatrixPosition(C.matrixWorld),A.color.copy(O).multiplyScalar(R),A.distance=U,A.coneCos=Math.cos(C.angle),A.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),A.decay=C.decay,n.spot[x]=A;let N=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,N.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=N.matrix,C.castShadow){let F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=H,_++}x++}else if(C.isRectAreaLight){let A=t.get(C);A.color.copy(O).multiplyScalar(R),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=A,m++}else if(C.isPointLight){let A=t.get(C);if(A.color.copy(C.color).multiplyScalar(C.intensity),A.distance=C.distance,A.decay=C.decay,C.castShadow){let N=C.shadow,F=e.get(C);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=A,g++}else if(C.isHemisphereLight){let A=t.get(C);A.skyColor.copy(C.color).multiplyScalar(R),A.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[p]=A,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=S,n.version=q0++)}function l(h,c){let d=0,u=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,v=h.length;p<v;p++){let y=h[p];if(y.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function nh(i){let t=new Z0(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function J0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nh(i),t.set(s,[o])):r>=a.length?(o=new nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nc=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`;function K0(i,t,e){let n=new Zs,s=new $t,r=new $t,a=new ce,o=new nc({depthPacking:iu}),l=new ic,h={},c=e.maxTextureSize,d={[mi]:ke,[ke]:mi,[Mn]:Mn},u=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:$0,fragmentShader:j0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let p=this.type;this.render=function(b,S,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(di),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let R=p!==Yn&&this.type===Yn,U=p===Yn&&this.type!==Yn;for(let H=0,A=b.length;H<A;H++){let N=b[H],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/q.y),s.y=r.y*q.y,F.mapSize.y=r.y)),F.map===null||R===!0||U===!0){let z=this.type!==Yn?{minFilter:sn,magFilter:sn}:{};F.map!==null&&F.map.dispose(),F.map=new wn(s.x,s.y,z),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let E=F.getViewportCount();for(let z=0;z<E;z++){let V=F.getViewport(z);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),O.viewport(a),F.updateMatrices(N,z),n=F.getFrustum(),_(S,D,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===Yn&&v(F,D),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,C)};function v(b,S){let D=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,D,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,D,f,x,null)}function y(b,S,D,w){let T=null,C=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=D.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=T.uuid,R=S.uuid,U=h[O];U===void 0&&(U={},h[O]=U);let H=U[R];H===void 0&&(H=T.clone(),U[R]=H,S.addEventListener("dispose",M)),T=H}if(T.visible=S.visible,T.wireframe=S.wireframe,w===Yn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:d[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=D}return T}function _(b,S,D,w,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Yn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let R=t.update(b),U=b.material;if(Array.isArray(U)){let H=R.groups;for(let A=0,N=H.length;A<N;A++){let F=H[A],q=U[F.materialIndex];if(q&&q.visible){let E=y(b,q,w,T);b.onBeforeShadow(i,b,S,D,R,E,F),i.renderBufferDirect(D,null,R,E,b,F),b.onAfterShadow(i,b,S,D,R,E,F)}}}else if(U.visible){let H=y(b,U,w,T);b.onBeforeShadow(i,b,S,D,R,H,null),i.renderBufferDirect(D,null,R,H,b,null),b.onAfterShadow(i,b,S,D,R,H,null)}}let O=b.children;for(let R=0,U=O.length;R<U;R++)_(O[R],S,D,w,T)}function M(b){b.target.removeEventListener("dispose",M);for(let D in h){let w=h[D],T=b.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var Q0={[aa]:ca,[la]:ua,[ha]:da,[ls]:fa,[ca]:aa,[ua]:la,[da]:ha,[fa]:ls};function tg(i,t){function e(){let J=!1,bt=new ce,ot=null,ut=new ce(0,0,0,0);return{setMask:function(Tt){ot!==Tt&&!J&&(i.colorMask(Tt,Tt,Tt,Tt),ot=Tt)},setLocked:function(Tt){J=Tt},setClear:function(Tt,St,Ht,Vt,Jt){Jt===!0&&(Tt*=Vt,St*=Vt,Ht*=Vt),bt.set(Tt,St,Ht,Vt),ut.equals(bt)===!1&&(i.clearColor(Tt,St,Ht,Vt),ut.copy(bt))},reset:function(){J=!1,ot=null,ut.set(-1,0,0,0)}}}function n(){let J=!1,bt=!1,ot=null,ut=null,Tt=null;return{setReversed:function(St){if(bt!==St){let Ht=t.get("EXT_clip_control");bt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Vt=Tt;Tt=null,this.setClear(Vt)}bt=St},getReversed:function(){return bt},setTest:function(St){St?$(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(St){ot!==St&&!J&&(i.depthMask(St),ot=St)},setFunc:function(St){if(bt&&(St=Q0[St]),ut!==St){switch(St){case aa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=St}},setLocked:function(St){J=St},setClear:function(St){Tt!==St&&(bt&&(St=1-St),i.clearDepth(St),Tt=St)},reset:function(){J=!1,ot=null,ut=null,Tt=null,bt=!1}}}function s(){let J=!1,bt=null,ot=null,ut=null,Tt=null,St=null,Ht=null,Vt=null,Jt=null;return{setTest:function(qt){J||(qt?$(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(qt){bt!==qt&&!J&&(i.stencilMask(qt),bt=qt)},setFunc:function(qt,xn,Bn){(ot!==qt||ut!==xn||Tt!==Bn)&&(i.stencilFunc(qt,xn,Bn),ot=qt,ut=xn,Tt=Bn)},setOp:function(qt,xn,Bn){(St!==qt||Ht!==xn||Vt!==Bn)&&(i.stencilOp(qt,xn,Bn),St=qt,Ht=xn,Vt=Bn)},setLocked:function(qt){J=qt},setClear:function(qt){Jt!==qt&&(i.clearStencil(qt),Jt=qt)},reset:function(){J=!1,bt=null,ot=null,ut=null,Tt=null,St=null,Ht=null,Vt=null,Jt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,M=null,b=null,S=new zt(0,0,0),D=0,w=!1,T=null,C=null,O=null,R=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,N=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),A=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),A=N>=2);let q=null,E={},z=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),Y=new ce().fromArray(z),W=new ce().fromArray(V);function Z(J,bt,ot,ut){let Tt=new Uint8Array(4),St=i.createTexture();i.bindTexture(J,St),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ot;Ht++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(bt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return St}let G={};G[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(ls),dt(!1),vt(sl),$(i.CULL_FACE),k(di);function $(J){c[J]!==!0&&(i.enable(J),c[J]=!0)}function it(J){c[J]!==!1&&(i.disable(J),c[J]=!1)}function lt(J,bt){return d[J]!==bt?(i.bindFramebuffer(J,bt),d[J]=bt,J===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),J===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function P(J,bt){let ot=f,ut=!1;if(J){ot=u.get(bt),ot===void 0&&(ot=[],u.set(bt,ot));let Tt=J.textures;if(ot.length!==Tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=Tt.length;St<Ht;St++)ot[St]=i.COLOR_ATTACHMENT0+St;ot.length=Tt.length,ut=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ut=!0);ut&&i.drawBuffers(ot)}function X(J){return g!==J?(i.useProgram(J),g=J,!0):!1}let tt={[Ii]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};tt[Pf]=i.MIN,tt[Df]=i.MAX;let at={[Lf]:i.ZERO,[Uf]:i.ONE,[Nf]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[oa]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(J,bt,ot,ut,Tt,St,Ht,Vt,Jt,qt){if(J===di){x===!0&&(it(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),J!==Cf){if(J!==m||qt!==w){if((p!==Ii||_!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,_=Ii),qt)switch(J){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,y=null,M=null,b=null,S.set(0,0,0),D=0,m=J,w=qt}return}Tt=Tt||bt,St=St||ot,Ht=Ht||ut,(bt!==p||Tt!==_)&&(i.blendEquationSeparate(tt[bt],tt[Tt]),p=bt,_=Tt),(ot!==v||ut!==y||St!==M||Ht!==b)&&(i.blendFuncSeparate(at[ot],at[ut],at[St],at[Ht]),v=ot,y=ut,M=St,b=Ht),(Vt.equals(S)===!1||Jt!==D)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Jt),S.copy(Vt),D=Jt),m=J,w=!1}function ht(J,bt){J.side===Mn?it(i.CULL_FACE):$(i.CULL_FACE);let ot=J.side===ke;bt&&(ot=!ot),dt(ot),J.blending===rs&&J.transparent===!1?k(di):k(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let ut=J.stencilWrite;o.setTest(ut),ut&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ot(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(J){T!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),T=J)}function vt(J){J!==Tf?($(i.CULL_FACE),J!==C&&(J===sl?i.cullFace(i.BACK):J===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),C=J}function xt(J){J!==O&&(A&&i.lineWidth(J),O=J)}function Ot(J,bt,ot){J?($(i.POLYGON_OFFSET_FILL),(R!==bt||U!==ot)&&(i.polygonOffset(bt,ot),R=bt,U=ot)):it(i.POLYGON_OFFSET_FILL)}function Mt(J){J?$(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function B(J){J===void 0&&(J=i.TEXTURE0+H-1),q!==J&&(i.activeTexture(J),q=J)}function I(J,bt,ot){ot===void 0&&(q===null?ot=i.TEXTURE0+H-1:ot=q);let ut=E[ot];ut===void 0&&(ut={type:void 0,texture:void 0},E[ot]=ut),(ut.type!==J||ut.texture!==bt)&&(q!==ot&&(i.activeTexture(ot),q=ot),i.bindTexture(J,bt||G[J]),ut.type=J,ut.texture=bt)}function et(){let J=E[q];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Bt(J){Y.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),Y.copy(J))}function Rt(J){W.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),W.copy(J))}function jt(J,bt){let ot=h.get(bt);ot===void 0&&(ot=new WeakMap,h.set(bt,ot));let ut=ot.get(J);ut===void 0&&(ut=i.getUniformBlockIndex(bt,J.name),ot.set(J,ut))}function Nt(J,bt){let ut=h.get(bt).get(J);l.get(bt)!==ut&&(i.uniformBlockBinding(bt,ut,J.__bindingPointIndex),l.set(bt,ut))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},q=null,E={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,M=null,b=null,S=new zt(0,0,0),D=0,w=!1,T=null,C=null,O=null,R=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:it,bindFramebuffer:lt,drawBuffers:P,useProgram:X,setBlending:k,setMaterial:ht,setFlipSided:dt,setCullFace:vt,setLineWidth:xt,setPolygonOffset:Ot,setScissorTest:Mt,activeTexture:B,bindTexture:I,unbindTexture:et,compressedTexImage2D:ft,compressedTexImage3D:pt,texImage2D:At,texImage3D:Ft,updateUBOMapping:jt,uniformBlockBinding:Nt,texStorage2D:Kt,texStorage3D:mt,texSubImage2D:ct,texSubImage3D:It,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ct,scissor:Bt,viewport:Rt,reset:ee}}function ih(i,t,e,n){let s=eg(n);switch(e){case vh:return i*t;case bh:return i*t;case Mh:return i*t*2;case Ac:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Sh:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Ic:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case ya:return Math.max(i,16)*Math.max(t,8)/4;case xa:case va:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case Kn:case gh:return{byteLength:1,components:1};case qs:case xh:case Qs:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case Qn:case wc:case Dn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ng(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,I){return f?new OffscreenCanvas(B,I):Hr("canvas")}function x(B,I,et){let ft=1,pt=Mt(B);if((pt.width>et||pt.height>et)&&(ft=et/Math.max(pt.width,pt.height)),ft<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ct=Math.floor(ft*pt.width),It=Math.floor(ft*pt.height);d===void 0&&(d=g(ct,It));let yt=I?g(ct,It):d;return yt.width=ct,yt.height=It,yt.getContext("2d").drawImage(B,0,0,ct,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ct+"x"+It+")."),yt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,I,et,ft,pt=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ct=I;if(I===i.RED&&(et===i.FLOAT&&(ct=i.R32F),et===i.HALF_FLOAT&&(ct=i.R16F),et===i.UNSIGNED_BYTE&&(ct=i.R8)),I===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.R8UI),et===i.UNSIGNED_SHORT&&(ct=i.R16UI),et===i.UNSIGNED_INT&&(ct=i.R32UI),et===i.BYTE&&(ct=i.R8I),et===i.SHORT&&(ct=i.R16I),et===i.INT&&(ct=i.R32I)),I===i.RG&&(et===i.FLOAT&&(ct=i.RG32F),et===i.HALF_FLOAT&&(ct=i.RG16F),et===i.UNSIGNED_BYTE&&(ct=i.RG8)),I===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RG8UI),et===i.UNSIGNED_SHORT&&(ct=i.RG16UI),et===i.UNSIGNED_INT&&(ct=i.RG32UI),et===i.BYTE&&(ct=i.RG8I),et===i.SHORT&&(ct=i.RG16I),et===i.INT&&(ct=i.RG32I)),I===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),et===i.UNSIGNED_INT&&(ct=i.RGB32UI),et===i.BYTE&&(ct=i.RGB8I),et===i.SHORT&&(ct=i.RGB16I),et===i.INT&&(ct=i.RGB32I)),I===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),et===i.UNSIGNED_INT&&(ct=i.RGBA32UI),et===i.BYTE&&(ct=i.RGBA8I),et===i.SHORT&&(ct=i.RGBA16I),et===i.INT&&(ct=i.RGBA32I)),I===i.RGB&&et===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),I===i.RGBA){let It=pt?po:ne.getTransfer(ft);et===i.FLOAT&&(ct=i.RGBA32F),et===i.HALF_FLOAT&&(ct=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ct=It===ae?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(B,I){let et;return B?I===null||I===Qn||I===us?et=i.DEPTH24_STENCIL8:I===Dn?et=i.DEPTH32F_STENCIL8:I===qs&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Qn||I===us?et=i.DEPTH_COMPONENT24:I===Dn?et=i.DEPTH_COMPONENT32F:I===qs&&(et=i.DEPTH_COMPONENT16),et}function M(B,I){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==sn&&B.minFilter!==dn?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function b(B){let I=B.target;I.removeEventListener("dispose",b),D(I),I.isVideoTexture&&c.delete(I)}function S(B){let I=B.target;I.removeEventListener("dispose",S),T(I)}function D(B){let I=n.get(B);if(I.__webglInit===void 0)return;let et=B.source,ft=u.get(et);if(ft){let pt=ft[I.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&w(B),Object.keys(ft).length===0&&u.delete(et)}n.remove(B)}function w(B){let I=n.get(B);i.deleteTexture(I.__webglTexture);let et=B.source,ft=u.get(et);delete ft[I.__cacheKey],a.memory.textures--}function T(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(I.__webglFramebuffer[ft]))for(let pt=0;pt<I.__webglFramebuffer[ft].length;pt++)i.deleteFramebuffer(I.__webglFramebuffer[ft][pt]);else i.deleteFramebuffer(I.__webglFramebuffer[ft]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[ft])}else{if(Array.isArray(I.__webglFramebuffer))for(let ft=0;ft<I.__webglFramebuffer.length;ft++)i.deleteFramebuffer(I.__webglFramebuffer[ft]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ft=0;ft<I.__webglColorRenderbuffer.length;ft++)I.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[ft]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let et=B.textures;for(let ft=0,pt=et.length;ft<pt;ft++){let ct=n.get(et[ft]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[ft])}n.remove(B)}let C=0;function O(){C=0}function R(){let B=C;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),C+=1,B}function U(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function H(B,I){let et=n.get(B);if(B.isVideoTexture&&xt(B),B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){let ft=B.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(et,B,I);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+I)}function A(B,I){let et=n.get(B);if(B.version>0&&et.__version!==B.version){W(et,B,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+I)}function N(B,I){let et=n.get(B);if(B.version>0&&et.__version!==B.version){W(et,B,I);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+I)}function F(B,I){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Z(et,B,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+I)}let q={[Ui]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},E={[sn]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},z={[ru]:i.NEVER,[fu]:i.ALWAYS,[ou]:i.LESS,[Eh]:i.LEQUAL,[au]:i.EQUAL,[hu]:i.GEQUAL,[cu]:i.GREATER,[lu]:i.NOTEQUAL};function V(B,I){if(I.type===Dn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===dn||I.magFilter===Eo||I.magFilter===cr||I.magFilter===Jn||I.minFilter===dn||I.minFilter===Eo||I.minFilter===cr||I.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,q[I.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,q[I.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,q[I.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,E[I.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,E[I.minFilter]),I.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,z[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===sn||I.minFilter!==cr&&I.minFilter!==Jn||I.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Y(B,I){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",b));let ft=I.source,pt=u.get(ft);pt===void 0&&(pt={},u.set(ft,pt));let ct=U(I);if(ct!==B.__cacheKey){pt[ct]===void 0&&(pt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),pt[ct].usedTimes++;let It=pt[B.__cacheKey];It!==void 0&&(pt[B.__cacheKey].usedTimes--,It.usedTimes===0&&w(I)),B.__cacheKey=ct,B.__webglTexture=pt[ct].texture}return et}function W(B,I,et){let ft=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ft=i.TEXTURE_3D);let pt=Y(B,I),ct=I.source;e.bindTexture(ft,B.__webglTexture,i.TEXTURE0+et);let It=n.get(ct);if(ct.version!==It.__version||pt===!0){e.activeTexture(i.TEXTURE0+et);let yt=ne.getPrimaries(ne.workingColorSpace),Ct=I.colorSpace===ui?null:ne.getPrimaries(I.colorSpace),Kt=I.colorSpace===ui||yt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let mt=x(I.image,!1,s.maxTextureSize);mt=Ot(I,mt);let At=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),Bt=y(I.internalFormat,At,Ft,I.colorSpace,I.isVideoTexture);V(ft,I);let Rt,jt=I.mipmaps,Nt=I.isVideoTexture!==!0,ee=It.__version===void 0||pt===!0,J=ct.dataReady,bt=M(I,mt);if(I.isDepthTexture)Bt=_(I.format===ds,I.type),ee&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,Bt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,mt.width,mt.height,0,At,Ft,null));else if(I.isDataTexture)if(jt.length>0){Nt&&ee&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,jt[0].width,jt[0].height);for(let ot=0,ut=jt.length;ot<ut;ot++)Rt=jt[ot],Nt?J&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,At,Ft,Rt.data):e.texImage2D(i.TEXTURE_2D,ot,Bt,Rt.width,Rt.height,0,At,Ft,Rt.data);I.generateMipmaps=!1}else Nt?(ee&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,mt.width,mt.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,At,Ft,mt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,mt.width,mt.height,0,At,Ft,mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Nt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,jt[0].width,jt[0].height,mt.depth);for(let ot=0,ut=jt.length;ot<ut;ot++)if(Rt=jt[ot],I.format!==Sn)if(At!==null)if(Nt){if(J)if(I.layerUpdates.size>0){let Tt=ih(Rt.width,Rt.height,I.format,I.type);for(let St of I.layerUpdates){let Ht=Rt.data.subarray(St*Tt/Rt.data.BYTES_PER_ELEMENT,(St+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,Rt.width,Rt.height,1,At,Ht)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Rt.width,Rt.height,mt.depth,At,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Bt,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Rt.width,Rt.height,mt.depth,At,Ft,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Bt,Rt.width,Rt.height,mt.depth,0,At,Ft,Rt.data)}else{Nt&&ee&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,jt[0].width,jt[0].height);for(let ot=0,ut=jt.length;ot<ut;ot++)Rt=jt[ot],I.format!==Sn?At!==null?Nt?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?J&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,At,Ft,Rt.data):e.texImage2D(i.TEXTURE_2D,ot,Bt,Rt.width,Rt.height,0,At,Ft,Rt.data)}else if(I.isDataArrayTexture)if(Nt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,mt.width,mt.height,mt.depth),J)if(I.layerUpdates.size>0){let ot=ih(mt.width,mt.height,I.format,I.type);for(let ut of I.layerUpdates){let Tt=mt.data.subarray(ut*ot/mt.data.BYTES_PER_ELEMENT,(ut+1)*ot/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,mt.width,mt.height,1,At,Ft,Tt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,Ft,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,mt.width,mt.height,mt.depth,0,At,Ft,mt.data);else if(I.isData3DTexture)Nt?(ee&&e.texStorage3D(i.TEXTURE_3D,bt,Bt,mt.width,mt.height,mt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,Ft,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,mt.width,mt.height,mt.depth,0,At,Ft,mt.data);else if(I.isFramebufferTexture){if(ee)if(Nt)e.texStorage2D(i.TEXTURE_2D,bt,Bt,mt.width,mt.height);else{let ot=mt.width,ut=mt.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Bt,ot,ut,0,At,Ft,null),ot>>=1,ut>>=1}}else if(jt.length>0){if(Nt&&ee){let ot=Mt(jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Bt,ot.width,ot.height)}for(let ot=0,ut=jt.length;ot<ut;ot++)Rt=jt[ot],Nt?J&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,At,Ft,Rt):e.texImage2D(i.TEXTURE_2D,ot,Bt,At,Ft,Rt);I.generateMipmaps=!1}else if(Nt){if(ee){let ot=Mt(mt);e.texStorage2D(i.TEXTURE_2D,bt,Bt,ot.width,ot.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ft,mt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,At,Ft,mt);m(I)&&p(ft),It.__version=ct.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Z(B,I,et){if(I.image.length!==6)return;let ft=Y(B,I),pt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let ct=n.get(pt);if(pt.version!==ct.__version||ft===!0){e.activeTexture(i.TEXTURE0+et);let It=ne.getPrimaries(ne.workingColorSpace),yt=I.colorSpace===ui?null:ne.getPrimaries(I.colorSpace),Ct=I.colorSpace===ui||It===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Kt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,At=[];for(let ut=0;ut<6;ut++)!Kt&&!mt?At[ut]=x(I.image[ut],!0,s.maxCubemapSize):At[ut]=mt?I.image[ut].image:I.image[ut],At[ut]=Ot(I,At[ut]);let Ft=At[0],Bt=r.convert(I.format,I.colorSpace),Rt=r.convert(I.type),jt=y(I.internalFormat,Bt,Rt,I.colorSpace),Nt=I.isVideoTexture!==!0,ee=ct.__version===void 0||ft===!0,J=pt.dataReady,bt=M(I,Ft);V(i.TEXTURE_CUBE_MAP,I);let ot;if(Kt){Nt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Ft.width,Ft.height);for(let ut=0;ut<6;ut++){ot=At[ut].mipmaps;for(let Tt=0;Tt<ot.length;Tt++){let St=ot[Tt];I.format!==Sn?Bt!==null?Nt?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,St.width,St.height,Bt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,jt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,0,0,St.width,St.height,Bt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt,jt,St.width,St.height,0,Bt,Rt,St.data)}}}else{if(ot=I.mipmaps,Nt&&ee){ot.length>0&&bt++;let ut=Mt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(mt){Nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,At[ut].width,At[ut].height,Bt,Rt,At[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,jt,At[ut].width,At[ut].height,0,Bt,Rt,At[ut].data);for(let Tt=0;Tt<ot.length;Tt++){let Ht=ot[Tt].image[ut].image;Nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Ht.width,Ht.height,Bt,Rt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,jt,Ht.width,Ht.height,0,Bt,Rt,Ht.data)}}else{Nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Bt,Rt,At[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,jt,Bt,Rt,At[ut]);for(let Tt=0;Tt<ot.length;Tt++){let St=ot[Tt];Nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,0,0,Bt,Rt,St.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt+1,jt,Bt,Rt,St.image[ut])}}}m(I)&&p(i.TEXTURE_CUBE_MAP),ct.__version=pt.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function G(B,I,et,ft,pt,ct){let It=r.convert(et.format,et.colorSpace),yt=r.convert(et.type),Ct=y(et.internalFormat,It,yt,et.colorSpace),Kt=n.get(I),mt=n.get(et);if(mt.__renderTarget=I,!Kt.__hasExternalTextures){let At=Math.max(1,I.width>>ct),Ft=Math.max(1,I.height>>ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ct,Ct,At,Ft,I.depth,0,It,yt,null):e.texImage2D(pt,ct,Ct,At,Ft,0,It,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),vt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,pt,mt.__webglTexture,0,dt(I)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,pt,mt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(B,I,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),I.depthBuffer){let ft=I.depthTexture,pt=ft&&ft.isDepthTexture?ft.type:null,ct=_(I.stencilBuffer,pt),It=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=dt(I);vt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ct,I.width,I.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ct,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,B)}else{let ft=I.textures;for(let pt=0;pt<ft.length;pt++){let ct=ft[pt],It=r.convert(ct.format,ct.colorSpace),yt=r.convert(ct.type),Ct=y(ct.internalFormat,It,yt,ct.colorSpace),Kt=dt(I);et&&vt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ct,I.width,I.height):vt(I)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ct,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(I.depthTexture);ft.__renderTarget=I,(!ft.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),H(I.depthTexture,0);let pt=ft.__webglTexture,ct=dt(I);if(I.depthTexture.format===os)vt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(I.depthTexture.format===ds)vt(I)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function lt(B){let I=n.get(B),et=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let ft=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ft){let pt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ft.removeEventListener("dispose",pt)};ft.addEventListener("dispose",pt),I.__depthDisposeCallback=pt}I.__boundDepthTexture=ft}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");it(I.__webglFramebuffer,B)}else if(et){I.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ft]),I.__webglDepthbuffer[ft]===void 0)I.__webglDepthbuffer[ft]=i.createRenderbuffer(),$(I.__webglDepthbuffer[ft],B,!1);else{let pt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=I.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),$(I.__webglDepthbuffer,B,!1);else{let ft=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(B,I,et){let ft=n.get(B);I!==void 0&&G(ft.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&lt(B)}function X(B){let I=B.texture,et=n.get(B),ft=n.get(I);B.addEventListener("dispose",S);let pt=B.textures,ct=B.isWebGLCubeRenderTarget===!0,It=pt.length>1;if(It||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=I.version,a.memory.textures++),ct){et.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0){et.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<I.mipmaps.length;Ct++)et.__webglFramebuffer[yt][Ct]=i.createFramebuffer()}else et.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){et.__webglFramebuffer=[];for(let yt=0;yt<I.mipmaps.length;yt++)et.__webglFramebuffer[yt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(It)for(let yt=0,Ct=pt.length;yt<Ct;yt++){let Kt=n.get(pt[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&vt(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let yt=0;yt<pt.length;yt++){let Ct=pt[yt];et.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[yt]);let Kt=r.convert(Ct.format,Ct.colorSpace),mt=r.convert(Ct.type),At=y(Ct.internalFormat,Kt,mt,Ct.colorSpace,B.isXRRenderTarget===!0),Ft=dt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,At,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,et.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),$(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),V(i.TEXTURE_CUBE_MAP,I);for(let yt=0;yt<6;yt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ct=0;Ct<I.mipmaps.length;Ct++)G(et.__webglFramebuffer[yt][Ct],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else G(et.__webglFramebuffer[yt],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(I)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let yt=0,Ct=pt.length;yt<Ct;yt++){let Kt=pt[yt],mt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),V(i.TEXTURE_2D,Kt),G(et.__webglFramebuffer,B,Kt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ft.__webglTexture),V(yt,I),I.mipmaps&&I.mipmaps.length>0)for(let Ct=0;Ct<I.mipmaps.length;Ct++)G(et.__webglFramebuffer[Ct],B,I,i.COLOR_ATTACHMENT0,yt,Ct);else G(et.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0,yt,0);m(I)&&p(yt),e.unbindTexture()}B.depthBuffer&&lt(B)}function tt(B){let I=B.textures;for(let et=0,ft=I.length;et<ft;et++){let pt=I[et];if(m(pt)){let ct=v(B),It=n.get(pt).__webglTexture;e.bindTexture(ct,It),p(ct),e.unbindTexture()}}}let at=[],k=[];function ht(B){if(B.samples>0){if(vt(B)===!1){let I=B.textures,et=B.width,ft=B.height,pt=i.COLOR_BUFFER_BIT,ct=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(B),yt=I.length>1;if(yt)for(let Ct=0;Ct<I.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<I.length;Ct++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Kt=n.get(I[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,et,ft,0,0,et,ft,pt,i.NEAREST),l===!0&&(at.length=0,k.length=0,at.push(i.COLOR_ATTACHMENT0+Ct),B.depthBuffer&&B.resolveDepthBuffer===!1&&(at.push(ct),k.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<I.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Kt=n.get(I[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function dt(B){return Math.min(s.maxSamples,B.samples)}function vt(B){let I=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function xt(B){let I=a.render.frame;c.get(B)!==I&&(c.set(B,I),B.update())}function Ot(B,I){let et=B.colorSpace,ft=B.format,pt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Ss&&et!==ui&&(ne.getTransfer(et)===ae?(ft!==Sn||pt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),I}function Mt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=R,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=A,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=P,this.setupRenderTarget=X,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=G,this.useMultisampledRTT=vt}function ig(i,t){function e(n,s=ui){let r,a=ne.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===yh)return i.RGB;if(n===Sn)return i.RGBA;if(n===bh)return i.LUMINANCE;if(n===Mh)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Sh)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===zr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===_a||n===va||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Ma)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===Da||n===La||n===Ua||n===Na||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===za||n===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Ba||n===Va||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},me=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null,x=new rc,m=e.getContextAttributes(),p=null,v=null,y=[],_=[],M=new $t,b=null,S=new ze;S.viewport=new ce;let D=new ze;D.viewport=new ce;let w=[S,D],T=new sc,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=y[W];return Z===void 0&&(Z=new Xs,y[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=y[W];return Z===void 0&&(Z=new Xs,y[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=y[W];return Z===void 0&&(Z=new Xs,y[W]=Z),Z.getHandSpace()};function R(W){let Z=_.indexOf(W.inputSource);if(Z===-1)return;let G=y[Z];G!==void 0&&(G.update(W.inputSource,W.frame,h||a),G.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let W=0;W<y.length;W++){let Z=_[W];Z!==null&&(_[W]=null,y[W].disconnect(Z))}C=null,O=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,v=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,G=null,$=null;m.depth&&($=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?ds:os,G=m.stencil?us:Qn);let it={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(it),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new wn(u.textureWidth,u.textureHeight,{format:Sn,type:Kn,depthTexture:new gs(u.textureWidth,u.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(W){for(let Z=0;Z<W.removed.length;Z++){let G=W.removed[Z],$=_.indexOf(G);$>=0&&(_[$]=null,y[$].disconnect(G))}for(let Z=0;Z<W.added.length;Z++){let G=W.added[Z],$=_.indexOf(G);if($===-1){for(let lt=0;lt<y.length;lt++)if(lt>=_.length){_.push(G),$=lt;break}else if(_[lt]===null){_[lt]=G,$=lt;break}if($===-1)break}let it=y[$];it&&it.connect(G)}}let A=new j,N=new j;function F(W,Z,G){A.setFromMatrixPosition(Z.matrixWorld),N.setFromMatrixPosition(G.matrixWorld);let $=A.distanceTo(N),it=Z.projectionMatrix.elements,lt=G.projectionMatrix.elements,P=it[14]/(it[10]-1),X=it[14]/(it[10]+1),tt=(it[9]+1)/it[5],at=(it[9]-1)/it[5],k=(it[8]-1)/it[0],ht=(lt[8]+1)/lt[0],dt=P*k,vt=P*ht,xt=$/(-k+ht),Ot=xt*-k;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(xt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),it[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Mt=P+xt,B=X+xt,I=dt-Ot,et=vt+($-Ot),ft=tt*X/B*Mt,pt=at*X/B*Mt;W.projectionMatrix.makePerspective(I,et,ft,pt,Mt,B),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,G=W.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(G=x.depthFar)),T.near=D.near=S.near=Z,T.far=D.far=S.far=G,(C!==T.near||O!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,O=T.far),S.layers.mask=W.layers.mask|2,D.layers.mask=W.layers.mask|4,T.layers.mask=S.layers.mask|D.layers.mask;let $=W.parent,it=T.cameras;q(T,$);for(let lt=0;lt<it.length;lt++)q(it[lt],$);it.length===2?F(T,S,D):T.projectionMatrix.copy(S.projectionMatrix),E(W,T,$)};function E(W,Z,G){G===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(G.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Wa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(T)};let z=null;function V(W,Z){if(c=Z.getViewerPose(h||a),g=Z,c!==null){let G=c.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let $=!1;G.length!==T.cameras.length&&(T.cameras.length=0,$=!0);for(let lt=0;lt<G.length;lt++){let P=G[lt],X=null;if(f!==null)X=f.getViewport(P);else{let at=d.getViewSubImage(u,P);X=at.viewport,lt===0&&(t.setRenderTargetTextures(v,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(v))}let tt=w[lt];tt===void 0&&(tt=new ze,tt.layers.enable(lt),tt.viewport=new ce,w[lt]=tt),tt.matrix.fromArray(P.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(P.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(X.x,X.y,X.width,X.height),lt===0&&(T.matrix.copy(tt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),$===!0&&T.cameras.push(tt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")){let lt=d.getDepthInformation(G[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let G=0;G<y.length;G++){let $=_[G],it=y[G];$!==null&&it!==void 0&&it.update($,Z,h||a)}z&&z(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Y=new Ih;Y.setAnimationLoop(V),this.setAnimationLoop=function(W){z=W},this.dispose=function(){}}},Ci=new Un,ag=new he;function cg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Ci)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function h(v,y){let _=s[v.id];_===void 0&&(g(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(v,M);let b=t.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function c(v){let y=d();v.__bindingPointIndex=y;let _=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,S=_.length;b<S;b++){let D=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,T=D.length;w<T;w++){let C=D[w];if(f(C,b,w,M)===!0){let O=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],U=0;for(let H=0;H<R.length;H++){let A=R[H],N=x(A);typeof A=="number"||typeof A=="boolean"?(C.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,O+U,C.__data)):A.isMatrix3?(C.__data[0]=A.elements[0],C.__data[1]=A.elements[1],C.__data[2]=A.elements[2],C.__data[3]=0,C.__data[4]=A.elements[3],C.__data[5]=A.elements[4],C.__data[6]=A.elements[5],C.__data[7]=0,C.__data[8]=A.elements[6],C.__data[9]=A.elements[7],C.__data[10]=A.elements[8],C.__data[11]=0):(A.toArray(C.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,_,M){let b=v.value,S=y+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let D=M[S];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return M[S]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let S=0,D=y.length;S<D;S++){let w=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,C=w.length;T<C;T++){let O=w[T],R=Array.isArray(O.value)?O.value:[O.value];for(let U=0,H=R.length;U<H;U++){let A=R[U],N=x(A),F=_%M,q=F%N.boundary,E=F+q;_+=q,E!==0&&M-E<N.storage&&(_+=M-E),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=N.storage}}}let b=_%M;return b>0&&(_+=M-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Kr=class{constructor(t={}){let{canvas:e=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=pi,this.toneMappingExposure=1;let _=this,M=!1,b=0,S=0,D=null,w=-1,T=null,C=new ce,O=new ce,R=null,U=new zt(0),H=0,A=e.width,N=e.height,F=1,q=null,E=null,z=new ce(0,0,A,N),V=new ce(0,0,A,N),Y=!1,W=new Zs,Z=!1,G=!1,$=new he,it=new he,lt=new j,P=new ce,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function at(){return D===null?F:1}let k=n;function ht(L,K){return e.getContext(L,K)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let K="webgl2";if(k=ht(K,L),k===null)throw ht(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let dt,vt,xt,Ot,Mt,B,I,et,ft,pt,ct,It,yt,Ct,Kt,mt,At,Ft,Bt,Rt,jt,Nt,ee,J;function bt(){dt=new Tm(k),dt.init(),Nt=new ig(k,dt),vt=new vm(k,dt,t,Nt),xt=new tg(k,dt),vt.reverseDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),Ot=new Cm(k),Mt=new V0,B=new ng(k,dt,xt,Mt,vt,Nt,Ot),I=new bm(_),et=new wm(_),ft=new Nu(k),ee=new xm(k,ft),pt=new Em(k,ft,Ot,ee),ct=new Im(k,pt,ft,Ot),Bt=new Rm(k,vt,B),mt=new ym(Mt),It=new B0(_,I,et,dt,vt,ee,mt),yt=new cg(_,Mt),Ct=new G0,Kt=new J0(dt),Ft=new gm(_,I,et,xt,ct,f,l),At=new K0(_,ct,vt),J=new lg(k,Ot,vt,xt),Rt=new _m(k,dt,Ot),jt=new Am(k,dt,Ot),Ot.programs=It.programs,_.capabilities=vt,_.extensions=dt,_.properties=Mt,_.renderLists=Ct,_.shadowMap=At,_.state=xt,_.info=Ot}bt();let ot=new oc(_,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(A,N,!1))},this.getSize=function(L){return L.set(A,N)},this.setSize=function(L,K,nt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=L,N=K,e.width=Math.floor(L*F),e.height=Math.floor(K*F),nt===!0&&(e.style.width=L+"px",e.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(A*F,N*F).floor()},this.setDrawingBufferSize=function(L,K,nt){A=L,N=K,F=nt,e.width=Math.floor(L*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,K,nt,st){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,K,nt,st),xt.viewport(C.copy(z).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(V)},this.setScissor=function(L,K,nt,st){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,K,nt,st),xt.scissor(O.copy(V).multiplyScalar(F).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){xt.setScissorTest(Y=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){E=L},this.getClearColor=function(L){return L.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(L=!0,K=!0,nt=!0){let st=0;if(L){let Q=!1;if(D!==null){let _t=D.texture.format;Q=_t===Ic||_t===Rc||_t===Cc}if(Q){let _t=D.texture.type,Et=_t===Kn||_t===Qn||_t===qs||_t===us||_t===Tc||_t===Ec,Pt=Ft.getClearColor(),Dt=Ft.getClearAlpha(),Gt=Pt.r,Yt=Pt.g,Lt=Pt.b;Et?(g[0]=Gt,g[1]=Yt,g[2]=Lt,g[3]=Dt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Gt,x[1]=Yt,x[2]=Lt,x[3]=Dt,k.clearBufferiv(k.COLOR,0,x))}else st|=k.COLOR_BUFFER_BIT}K&&(st|=k.DEPTH_BUFFER_BIT),nt&&(st|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ct.dispose(),Kt.dispose(),Mt.dispose(),I.dispose(),et.dispose(),ct.dispose(),ee.dispose(),J.dispose(),It.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",$c),ot.removeEventListener("sessionend",jc),Mi.stop()};function ut(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Ot.autoReset,K=At.enabled,nt=At.autoUpdate,st=At.needsUpdate,Q=At.type;bt(),Ot.autoReset=L,At.enabled=K,At.autoUpdate=nt,At.needsUpdate=st,At.type=Q}function St(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ht(L){let K=L.target;K.removeEventListener("dispose",Ht),Vt(K)}function Vt(L){Jt(L),Mt.remove(L)}function Jt(L){let K=Mt.get(L).programs;K!==void 0&&(K.forEach(function(nt){It.releaseProgram(nt)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,nt,st,Q,_t){K===null&&(K=X);let Et=Q.isMesh&&Q.matrixWorld.determinant()<0,Pt=Mf(L,K,nt,st,Q);xt.setMaterial(st,Et);let Dt=nt.index,Gt=1;if(st.wireframe===!0){if(Dt=pt.getWireframeAttribute(nt),Dt===void 0)return;Gt=2}let Yt=nt.drawRange,Lt=nt.attributes.position,ie=Yt.start*Gt,fe=(Yt.start+Yt.count)*Gt;_t!==null&&(ie=Math.max(ie,_t.start*Gt),fe=Math.min(fe,(_t.start+_t.count)*Gt)),Dt!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Dt.count)):Lt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Lt.count));let ue=fe-ie;if(ue<0||ue===1/0)return;ee.setup(Q,st,Pt,nt,Dt);let qe,se=Rt;if(Dt!==null&&(qe=ft.get(Dt),se=jt,se.setIndex(qe)),Q.isMesh)st.wireframe===!0?(xt.setLineWidth(st.wireframeLinewidth*at()),se.setMode(k.LINES)):se.setMode(k.TRIANGLES);else if(Q.isLine){let Ut=st.linewidth;Ut===void 0&&(Ut=1),xt.setLineWidth(Ut*at()),Q.isLineSegments?se.setMode(k.LINES):Q.isLineLoop?se.setMode(k.LINE_LOOP):se.setMode(k.LINE_STRIP)}else Q.isPoints?se.setMode(k.POINTS):Q.isSprite&&se.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)se.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))se.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ut=Q._multiDrawStarts,Vn=Q._multiDrawCounts,re=Q._multiDrawCount,_n=Dt?ft.get(Dt).bytesPerElement:1,Hi=Mt.get(st).currentProgram.getUniforms();for(let tn=0;tn<re;tn++)Hi.setValue(k,"_gl_DrawID",tn),se.render(Ut[tn]/_n,Vn[tn])}else if(Q.isInstancedMesh)se.renderInstances(ie,ue,Q.count);else if(nt.isInstancedBufferGeometry){let Ut=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Vn=Math.min(nt.instanceCount,Ut);se.renderInstances(ie,ue,Vn)}else se.render(ie,ue)};function qt(L,K,nt){L.transparent===!0&&L.side===Mn&&L.forceSinglePass===!1?(L.side=ke,L.needsUpdate=!0,ar(L,K,nt),L.side=mi,L.needsUpdate=!0,ar(L,K,nt),L.side=Mn):ar(L,K,nt)}this.compile=function(L,K,nt=null){nt===null&&(nt=L),p=Kt.get(nt),p.init(K),y.push(p),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),L!==nt&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(p.pushLight(Q),Q.castShadow&&p.pushShadow(Q))}),p.setupLights();let st=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let _t=Q.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){let Pt=_t[Et];qt(Pt,nt,Q),st.add(Pt)}else qt(_t,nt,Q),st.add(_t)}),y.pop(),p=null,st},this.compileAsync=function(L,K,nt=null){let st=this.compile(L,K,nt);return new Promise(Q=>{function _t(){if(st.forEach(function(Et){Mt.get(Et).currentProgram.isReady()&&st.delete(Et)}),st.size===0){Q(L);return}setTimeout(_t,10)}dt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let xn=null;function Bn(L){xn&&xn(L)}function $c(){Mi.stop()}function jc(){Mi.start()}let Mi=new Ih;Mi.setAnimationLoop(Bn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(L){xn=L,ot.setAnimationLoop(L),L===null?Mi.stop():Mi.start()},ot.addEventListener("sessionstart",$c),ot.addEventListener("sessionend",jc),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(K),K=ot.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,K,D),p=Kt.get(L,y.length),p.init(K),y.push(p),it.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(it),G=this.localClippingEnabled,Z=mt.init(this.clippingPlanes,G),m=Ct.get(L,v.length),m.init(),v.push(m),ot.enabled===!0&&ot.isPresenting===!0){let _t=_.xr.getDepthSensingMesh();_t!==null&&To(_t,K,-1/0,_.sortObjects)}To(L,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,E),tt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,tt&&Ft.addToRenderList(m,L),this.info.render.frame++,Z===!0&&mt.beginShadows();let nt=p.state.shadowsArray;At.render(nt,L,K),Z===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,Q=m.transmissive;if(p.setupLights(),K.isArrayCamera){let _t=K.cameras;if(Q.length>0)for(let Et=0,Pt=_t.length;Et<Pt;Et++){let Dt=_t[Et];Qc(st,Q,L,Dt)}tt&&Ft.render(L);for(let Et=0,Pt=_t.length;Et<Pt;Et++){let Dt=_t[Et];Kc(m,L,Dt,Dt.viewport)}}else Q.length>0&&Qc(st,Q,L,K),tt&&Ft.render(L),Kc(m,L,K);D!==null&&(B.updateMultisampleRenderTarget(D),B.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(_,L,K),ee.resetDefaultState(),w=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],Z===!0&&mt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function To(L,K,nt,st){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||W.intersectsSprite(L)){st&&P.setFromMatrixPosition(L.matrixWorld).applyMatrix4(it);let Et=ct.update(L),Pt=L.material;Pt.visible&&m.push(L,Et,Pt,nt,P.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||W.intersectsObject(L))){let Et=ct.update(L),Pt=L.material;if(st&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),P.copy(L.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),P.copy(Et.boundingSphere.center)),P.applyMatrix4(L.matrixWorld).applyMatrix4(it)),Array.isArray(Pt)){let Dt=Et.groups;for(let Gt=0,Yt=Dt.length;Gt<Yt;Gt++){let Lt=Dt[Gt],ie=Pt[Lt.materialIndex];ie&&ie.visible&&m.push(L,Et,ie,nt,P.z,Lt)}}else Pt.visible&&m.push(L,Et,Pt,nt,P.z,null)}}let _t=L.children;for(let Et=0,Pt=_t.length;Et<Pt;Et++)To(_t[Et],K,nt,st)}function Kc(L,K,nt,st){let Q=L.opaque,_t=L.transmissive,Et=L.transparent;p.setupLightsView(nt),Z===!0&&mt.setGlobalState(_.clippingPlanes,nt),st&&xt.viewport(C.copy(st)),Q.length>0&&or(Q,K,nt),_t.length>0&&or(_t,K,nt),Et.length>0&&or(Et,K,nt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Qc(L,K,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new wn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Qs:Kn,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let _t=p.state.transmissionRenderTarget[st.id],Et=st.viewport||C;_t.setSize(Et.z,Et.w);let Pt=_.getRenderTarget();_.setRenderTarget(_t),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Ft.render(nt);let Dt=_.toneMapping;_.toneMapping=pi;let Gt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),Z===!0&&mt.setGlobalState(_.clippingPlanes,st),or(L,nt,st),B.updateMultisampleRenderTarget(_t),B.updateRenderTargetMipmap(_t),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Lt=0,ie=K.length;Lt<ie;Lt++){let fe=K[Lt],ue=fe.object,qe=fe.geometry,se=fe.material,Ut=fe.group;if(se.side===Mn&&ue.layers.test(st.layers)){let Vn=se.side;se.side=ke,se.needsUpdate=!0,tl(ue,nt,st,qe,se,Ut),se.side=Vn,se.needsUpdate=!0,Yt=!0}}Yt===!0&&(B.updateMultisampleRenderTarget(_t),B.updateRenderTargetMipmap(_t))}_.setRenderTarget(Pt),_.setClearColor(U,H),Gt!==void 0&&(st.viewport=Gt),_.toneMapping=Dt}function or(L,K,nt){let st=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,_t=L.length;Q<_t;Q++){let Et=L[Q],Pt=Et.object,Dt=Et.geometry,Gt=st===null?Et.material:st,Yt=Et.group;Pt.layers.test(nt.layers)&&tl(Pt,K,nt,Dt,Gt,Yt)}}function tl(L,K,nt,st,Q,_t){L.onBeforeRender(_,K,nt,st,Q,_t),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(_,K,nt,st,L,_t),Q.transparent===!0&&Q.side===Mn&&Q.forceSinglePass===!1?(Q.side=ke,Q.needsUpdate=!0,_.renderBufferDirect(nt,K,st,Q,L,_t),Q.side=mi,Q.needsUpdate=!0,_.renderBufferDirect(nt,K,st,Q,L,_t),Q.side=Mn):_.renderBufferDirect(nt,K,st,Q,L,_t),L.onAfterRender(_,K,nt,st,Q,_t)}function ar(L,K,nt){K.isScene!==!0&&(K=X);let st=Mt.get(L),Q=p.state.lights,_t=p.state.shadowsArray,Et=Q.state.version,Pt=It.getParameters(L,Q.state,_t,K,nt),Dt=It.getProgramCacheKey(Pt),Gt=st.programs;st.environment=L.isMeshStandardMaterial?K.environment:null,st.fog=K.fog,st.envMap=(L.isMeshStandardMaterial?et:I).get(L.envMap||st.environment),st.envMapRotation=st.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",Ht),Gt=new Map,st.programs=Gt);let Yt=Gt.get(Dt);if(Yt!==void 0){if(st.currentProgram===Yt&&st.lightsStateVersion===Et)return nl(L,Pt),Yt}else Pt.uniforms=It.getUniforms(L),L.onBeforeCompile(Pt,_),Yt=It.acquireProgram(Pt,Dt),Gt.set(Dt,Yt),st.uniforms=Pt.uniforms;let Lt=st.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Lt.clippingPlanes=mt.uniform),nl(L,Pt),st.needsLights=wf(L),st.lightsStateVersion=Et,st.needsLights&&(Lt.ambientLightColor.value=Q.state.ambient,Lt.lightProbe.value=Q.state.probe,Lt.directionalLights.value=Q.state.directional,Lt.directionalLightShadows.value=Q.state.directionalShadow,Lt.spotLights.value=Q.state.spot,Lt.spotLightShadows.value=Q.state.spotShadow,Lt.rectAreaLights.value=Q.state.rectArea,Lt.ltc_1.value=Q.state.rectAreaLTC1,Lt.ltc_2.value=Q.state.rectAreaLTC2,Lt.pointLights.value=Q.state.point,Lt.pointLightShadows.value=Q.state.pointShadow,Lt.hemisphereLights.value=Q.state.hemi,Lt.directionalShadowMap.value=Q.state.directionalShadowMap,Lt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Lt.spotShadowMap.value=Q.state.spotShadowMap,Lt.spotLightMatrix.value=Q.state.spotLightMatrix,Lt.spotLightMap.value=Q.state.spotLightMap,Lt.pointShadowMap.value=Q.state.pointShadowMap,Lt.pointShadowMatrix.value=Q.state.pointShadowMatrix),st.currentProgram=Yt,st.uniformsList=null,Yt}function el(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=cs.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function nl(L,K){let nt=Mt.get(L);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}function Mf(L,K,nt,st,Q){K.isScene!==!0&&(K=X),B.resetTextureUnits();let _t=K.fog,Et=st.isMeshStandardMaterial?K.environment:null,Pt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ss,Dt=(st.isMeshStandardMaterial?et:I).get(st.envMap||Et),Gt=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Yt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Lt=!!nt.morphAttributes.position,ie=!!nt.morphAttributes.normal,fe=!!nt.morphAttributes.color,ue=pi;st.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ue=_.toneMapping);let qe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,se=qe!==void 0?qe.length:0,Ut=Mt.get(st),Vn=p.state.lights;if(Z===!0&&(G===!0||L!==T)){let ln=L===T&&st.id===w;mt.setState(st,L,ln)}let re=!1;st.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Vn.state.version||Ut.outputColorSpace!==Pt||Q.isBatchedMesh&&Ut.batching===!1||!Q.isBatchedMesh&&Ut.batching===!0||Q.isBatchedMesh&&Ut.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ut.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ut.instancing===!1||!Q.isInstancedMesh&&Ut.instancing===!0||Q.isSkinnedMesh&&Ut.skinning===!1||!Q.isSkinnedMesh&&Ut.skinning===!0||Q.isInstancedMesh&&Ut.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ut.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ut.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ut.instancingMorph===!1&&Q.morphTexture!==null||Ut.envMap!==Dt||st.fog===!0&&Ut.fog!==_t||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==mt.numPlanes||Ut.numIntersection!==mt.numIntersection)||Ut.vertexAlphas!==Gt||Ut.vertexTangents!==Yt||Ut.morphTargets!==Lt||Ut.morphNormals!==ie||Ut.morphColors!==fe||Ut.toneMapping!==ue||Ut.morphTargetsCount!==se)&&(re=!0):(re=!0,Ut.__version=st.version);let _n=Ut.currentProgram;re===!0&&(_n=ar(st,K,Q));let Hi=!1,tn=!1,Ds=!1,de=_n.getUniforms(),Pn=Ut.uniforms;if(xt.useProgram(_n.program)&&(Hi=!0,tn=!0,Ds=!0),st.id!==w&&(w=st.id,tn=!0),Hi||T!==L){xt.buffers.depth.getReversed()?($.copy(L.projectionMatrix),mu($),gu($),de.setValue(k,"projectionMatrix",$)):de.setValue(k,"projectionMatrix",L.projectionMatrix),de.setValue(k,"viewMatrix",L.matrixWorldInverse);let si=de.map.cameraPosition;si!==void 0&&si.setValue(k,lt.setFromMatrixPosition(L.matrixWorld)),vt.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&de.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,tn=!0,Ds=!0)}if(Q.isSkinnedMesh){de.setOptional(k,Q,"bindMatrix"),de.setOptional(k,Q,"bindMatrixInverse");let ln=Q.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),de.setValue(k,"boneTexture",ln.boneTexture,B))}Q.isBatchedMesh&&(de.setOptional(k,Q,"batchingTexture"),de.setValue(k,"batchingTexture",Q._matricesTexture,B),de.setOptional(k,Q,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",Q._indirectTexture,B),de.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",Q._colorsTexture,B));let Ls=nt.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&Bt.update(Q,nt,_n),(tn||Ut.receiveShadow!==Q.receiveShadow)&&(Ut.receiveShadow=Q.receiveShadow,de.setValue(k,"receiveShadow",Q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Pn.envMap.value=Dt,Pn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&K.environment!==null&&(Pn.envMapIntensity.value=K.environmentIntensity),tn&&(de.setValue(k,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Sf(Pn,Ds),_t&&st.fog===!0&&yt.refreshFogUniforms(Pn,_t),yt.refreshMaterialUniforms(Pn,st,F,N,p.state.transmissionRenderTarget[L.id]),cs.upload(k,el(Ut),Pn,B)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(cs.upload(k,el(Ut),Pn,B),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&de.setValue(k,"center",Q.center),de.setValue(k,"modelViewMatrix",Q.modelViewMatrix),de.setValue(k,"normalMatrix",Q.normalMatrix),de.setValue(k,"modelMatrix",Q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let ln=st.uniformsGroups;for(let si=0,ri=ln.length;si<ri;si++){let il=ln[si];J.update(il,_n),J.bind(il,_n)}}return _n}function Sf(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function wf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,K,nt){Mt.get(L.texture).__webglTexture=K,Mt.get(L.depthTexture).__webglTexture=nt;let st=Mt.get(L);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=nt===void 0,st.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,K){let nt=Mt.get(L);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,nt=0){D=L,b=K,S=nt;let st=!0,Q=null,_t=!1,Et=!1;if(L){let Dt=Mt.get(L);if(Dt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(k.FRAMEBUFFER,null),st=!1;else if(Dt.__webglFramebuffer===void 0)B.setupRenderTarget(L);else if(Dt.__hasExternalTextures)B.rebindTextures(L,Mt.get(L.texture).__webglTexture,Mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Lt=L.depthTexture;if(Dt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(L.width!==Lt.image.width||L.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(L)}}let Gt=L.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);let Yt=Mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[K])?Q=Yt[K][nt]:Q=Yt[K],_t=!0):L.samples>0&&B.useMultisampledRTT(L)===!1?Q=Mt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?Q=Yt[nt]:Q=Yt,C.copy(L.viewport),O.copy(L.scissor),R=L.scissorTest}else C.copy(z).multiplyScalar(F).floor(),O.copy(V).multiplyScalar(F).floor(),R=Y;if(xt.bindFramebuffer(k.FRAMEBUFFER,Q)&&st&&xt.drawBuffers(L,Q),xt.viewport(C),xt.scissor(O),xt.setScissorTest(R),_t){let Dt=Mt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Dt.__webglTexture,nt)}else if(Et){let Dt=Mt.get(L.texture),Gt=K||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.__webglTexture,nt||0,Gt)}w=-1},this.readRenderTargetPixels=function(L,K,nt,st,Q,_t,Et){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){xt.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let Dt=L.texture,Gt=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-st&&nt>=0&&nt<=L.height-Q&&k.readPixels(K,nt,st,Q,Nt.convert(Gt),Nt.convert(Yt),_t)}finally{let Dt=D!==null?Mt.get(D).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,K,nt,st,Q,_t,Et){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){let Dt=L.texture,Gt=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=L.width-st&&nt>=0&&nt<=L.height-Q){xt.bindFramebuffer(k.FRAMEBUFFER,Pt);let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(K,nt,st,Q,Nt.convert(Gt),Nt.convert(Yt),0);let ie=D!==null?Mt.get(D).__webglFramebuffer:null;xt.bindFramebuffer(k.FRAMEBUFFER,ie);let fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await pu(k,fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.deleteBuffer(Lt),k.deleteSync(fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,K=null,nt=0){L.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,L=arguments[1]);let st=Math.pow(2,-nt),Q=Math.floor(L.image.width*st),_t=Math.floor(L.image.height*st),Et=K!==null?K.x:0,Pt=K!==null?K.y:0;B.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,nt,0,0,Et,Pt,Q,_t),xt.unbindTexture()},this.copyTextureToTexture=function(L,K,nt=null,st=null,Q=0){L.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,L=arguments[1],K=arguments[2],Q=arguments[3]||0,nt=null);let _t,Et,Pt,Dt,Gt,Yt,Lt,ie,fe,ue=L.isCompressedTexture?L.mipmaps[Q]:L.image;nt!==null?(_t=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Dt=nt.min.x,Gt=nt.min.y,Yt=nt.isBox3?nt.min.z:0):(_t=ue.width,Et=ue.height,Pt=ue.depth||1,Dt=0,Gt=0,Yt=0),st!==null?(Lt=st.x,ie=st.y,fe=st.z):(Lt=0,ie=0,fe=0);let qe=Nt.convert(K.format),se=Nt.convert(K.type),Ut;K.isData3DTexture?(B.setTexture3D(K,0),Ut=k.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(B.setTexture2DArray(K,0),Ut=k.TEXTURE_2D_ARRAY):(B.setTexture2D(K,0),Ut=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,K.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,K.unpackAlignment);let Vn=k.getParameter(k.UNPACK_ROW_LENGTH),re=k.getParameter(k.UNPACK_IMAGE_HEIGHT),_n=k.getParameter(k.UNPACK_SKIP_PIXELS),Hi=k.getParameter(k.UNPACK_SKIP_ROWS),tn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Yt);let Ds=L.isDataArrayTexture||L.isData3DTexture,de=K.isDataArrayTexture||K.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Pn=Mt.get(L),Ls=Mt.get(K),ln=Mt.get(Pn.__renderTarget),si=Mt.get(Ls.__renderTarget);xt.bindFramebuffer(k.READ_FRAMEBUFFER,ln.__webglFramebuffer),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<Pt;ri++)Ds&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,Q,Yt+ri),L.isDepthTexture?(de&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(K).__webglTexture,Q,fe+ri),k.blitFramebuffer(Dt,Gt,_t,Et,Lt,ie,_t,Et,k.DEPTH_BUFFER_BIT,k.NEAREST)):de?k.copyTexSubImage3D(Ut,Q,Lt,ie,fe+ri,Dt,Gt,_t,Et):k.copyTexSubImage2D(Ut,Q,Lt,ie,fe+ri,Dt,Gt,_t,Et);xt.bindFramebuffer(k.READ_FRAMEBUFFER,null),xt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else de?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Ut,Q,Lt,ie,fe,_t,Et,Pt,qe,se,ue.data):K.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,Q,Lt,ie,fe,_t,Et,Pt,qe,ue.data):k.texSubImage3D(Ut,Q,Lt,ie,fe,_t,Et,Pt,qe,se,ue):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Q,Lt,ie,_t,Et,qe,se,ue.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Q,Lt,ie,ue.width,ue.height,qe,ue.data):k.texSubImage2D(k.TEXTURE_2D,Q,Lt,ie,_t,Et,qe,se,ue);k.pixelStorei(k.UNPACK_ROW_LENGTH,Vn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re),k.pixelStorei(k.UNPACK_SKIP_PIXELS,_n),k.pixelStorei(k.UNPACK_SKIP_ROWS,Hi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,tn),Q===0&&K.generateMipmaps&&k.generateMipmap(Ut),xt.unbindTexture()},this.copyTextureToTexture3D=function(L,K,nt=null,st=null,Q=0){return L.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,st=arguments[1]||null,L=arguments[2],K=arguments[3],Q=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,K,nt,st,Q)},this.initRenderTarget=function(L){Mt.get(L).__webglFramebuffer===void 0&&B.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?B.setTextureCube(L,0):L.isData3DTexture?B.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?B.setTexture2DArray(L,0):B.setTexture2D(L,0),xt.unbindTexture()},this.resetState=function(){b=0,S=0,D=null,xt.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},Qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _s=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,h=sn,c=sn,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new he,sh=new he,Rr=[],rh=new ti,hg=new he,ks=new be,Bs=new ei,to=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),rh.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(rh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Bs.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),sh.multiplyMatrices(n,is),ks.matrixWorld=sh,ks.raycast(t,Rr);for(let a=0,o=Rr.length;a<o;a++){let l=Rr[a];l.instanceId=r,l.object=this,e.push(l)}Rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Ac,Dn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ac=class extends ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eo=new j,no=new j,oh=new he,Vs=new Ys,Ir=new ei,na=new j,ah=new j,cc=class extends Se{constructor(t=new Re,e=new ac){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)eo.fromBufferAttribute(e,s-1),no.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=eo.distanceTo(no);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,t.ray.intersectsSphere(Ir)===!1)return;oh.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(oh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=h){let p=c.getX(x),v=c.getX(x+1),y=Pr(this,t,Vs,l,p,v);y&&e.push(y)}if(this.isLineLoop){let x=c.getX(g-1),m=c.getX(f),p=Pr(this,t,Vs,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=h){let p=Pr(this,t,Vs,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Pr(this,t,Vs,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(eo.fromBufferAttribute(a,s),no.fromBufferAttribute(a,r),e.distanceSqToSegment(eo,no,na,ah)>n)return;na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);if(!(l<t.near||l>t.far))return{distance:l,point:ah.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ch=new j,lh=new j,io=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ch.fromBufferAttribute(e,s),lh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ch.distanceTo(lh);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ys=class extends ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hh=new he,lc=new Ys,Dr=new ei,Lr=new j,Js=class extends Se{constructor(t=new Re,e=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;hh.copy(s).invert(),lc.copy(t.ray).applyMatrix4(hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,x=f;g<x;g++){let m=h.getX(g);Lr.fromBufferAttribute(d,m),fh(Lr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)Lr.fromBufferAttribute(d,g),fh(Lr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(i,t,e,n,s,r,a){let o=lc.distanceSqToPoint(i);if(o<e){let l=new j;lc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _i=class extends Je{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bs=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(f,2));function v(){let _=new j,M=new j,b=0,S=(e-t)/n;for(let D=0;D<=r;D++){let w=[],T=D/r,C=T*(e-t)+t;for(let O=0;O<=s;O++){let R=O/s,U=R*l+o,H=Math.sin(U),A=Math.cos(U);M.x=C*H,M.y=-T*n+m,M.z=C*A,d.push(M.x,M.y,M.z),_.set(H,S,A).normalize(),u.push(_.x,_.y,_.z),f.push(R,1-T),w.push(g++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let T=x[w][D],C=x[w+1][D],O=x[w+1][D+1],R=x[w][D+1];(t>0||w!==0)&&(c.push(T,C,R),b+=3),(e>0||w!==r-1)&&(c.push(C,O,R),b+=3)}h.addGroup(p,b,0),p+=b}function y(_){let M=g,b=new $t,S=new j,D=0,w=_===!0?t:e,T=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let U=O/s*l+o,H=Math.cos(U),A=Math.sin(U);S.x=w*A,S.y=m*T,S.z=w*H,d.push(S.x,S.y,S.z),u.push(0,T,0),b.x=H*.5+.5,b.y=A*.5*T+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){let R=M+O,U=C+O;_===!0?c.push(U,U+1,R):c.push(U+1,U,R),D+=3}h.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$s=class i extends bs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new j,_=new j,M=new j;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],_),f(e[b+2],M),l(y,_,M,v)}function l(v,y,_,M){let b=M+1,S=[];for(let D=0;D<=b;D++){S[D]=[];let w=v.clone().lerp(_,D/b),T=y.clone().lerp(_,D/b),C=b-D;for(let O=0;O<=C;O++)O===0&&D===b?S[D][O]=w:S[D][O]=w.clone().lerp(T,O/C)}for(let D=0;D<b;D++)for(let w=0;w<2*(b-D)-1;w++){let T=Math.floor(w/2);w%2===0?(u(S[D][T+1]),u(S[D+1][T]),u(S[D][T])):(u(S[D][T+1]),u(S[D+1][T+1]),u(S[D+1][T]))}}function h(v){let y=new j;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function c(){let v=new j;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(_,1-M)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],M=a[v+4],b=Math.max(y,_,M),S=Math.min(y,_,M);b>.9&&S<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new j,y=new j,_=new j,M=new j,b=new $t,S=new $t,D=new $t;for(let w=0,T=0;w<r.length;w+=9,T+=6){v.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(a[T+0],a[T+1]),S.set(a[T+2],a[T+3]),D.set(a[T+4],a[T+5]),M.copy(v).add(y).add(_).divideScalar(3);let C=m(M);x(b,T+0,v,C),x(S,T+2,y,C),x(D,T+4,_,C)}}function x(v,y,_,M){M<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var js=class i extends hc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var so=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new j,u=new j,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let b=M/e;d.x=-t*Math.cos(s+b*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(b+_,1-y),v.push(h++)}c.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=c[p][v+1],_=c[p][v],M=c[p+1][v],b=c[p+1][v+1];(p!==0||a>0)&&f.push(y,_,b),(p!==n-1||l<Math.PI)&&f.push(_,M,b)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ro=class extends ni{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ur(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cl,endingEnd:cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:r=t,o=2*e-n;break;case hl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ll:a=t,l=2*n-e;break;case hl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let M=0;M!==o;++M)r[M]=p*a[c+M]+v*a[h+M]+y*a[l+M]+_*a[d+M];return r}},uc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},dc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ga;var Fi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Br;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Tn{};pc.prototype.ValueTypeName="color";var mc=class extends Tn{};mc.prototype.ValueTypeName="number";var gc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)Ln.slerpFlat(r,0,a,h-o,a,h,l);return r}},oo=class extends Tn{InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Br;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Tn{};xc.prototype.ValueTypeName="vector";var _c=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},ug=new _c,vc=class{constructor(t){this.manager=t!==void 0?t:ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ao=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ia=new he,uh=new j,dh=new j,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dh),e.updateMatrixWorld(),ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ph=new he,Hs=new j,sa=new j,yc=class extends co{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $t(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),sa.copy(n.position),sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sa),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph)}},lo=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bc=class extends co{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dc="\\[\\]\\.:\\/",dg=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",pg="[^"+Dc.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",Lc),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),vg=new RegExp("^"+mg+gg+xg+_g+"$"),yg=["material","materials","bones","map"],Mc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Mc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Uc=new WeakMap,bg;function Mg(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(s,r,a,o,l,h){t.save(),t.translate(s,r),t.rotate(a),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.quadraticCurveTo(-l*.82,-o*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.fill(),t.restore()}for(let s=0;s<2;s++){t.save(),t.translate(s===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let r=0;r<18;r++){let a=(e()-.5)*2.72,o=45+e()*47,l=128+Math.sin(a)*o,h=138-Math.cos(a)*o;n(128,162,a,o+13,18,117);for(let c=0;c<9;c++){let d=e()*6.28,u=l+Math.sin(d)*e()*26,f=h+Math.cos(d)*e()*24;if(s===1){let g=5+e()*9;for(let x=0;x<5;x++)n(u,f,d+x*1.257,g,g*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(u,f,g*.18,0,6.29),t.fill()}else n(u,f,a+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}return new _i(i)}function Nc(i){if(!Uc.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*.23;`)},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=bg??=Mg(),t.alphaTest=.39,Uc.set(i,t)}return Uc.get(i)}function Ts(i,t,e,n,s,r,a,o,l=!1){let h=Math.cos(s),c=Math.sin(s),d=(p,v)=>[t-c*r*p+h*r*v*.46,e+a*v,n+h*r*p+c*r*v*.46],u=i.p.length/3,f=d(-.5,-.42),g=d(.5,-.42),x=d(-.5,.58),m=d(.5,.58);i.tri(f,x,g,o),i.tri(g,x,m,o),(i.sprays??=[]).push([u,l?.5:0])}function Fh(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n]of i.sprays)t.set([n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function Sg(){let i=un.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=Xt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var wg=`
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
}`;function Oh(i,t,e,n,s){Sg(),i.info.autoReset=!1;let r=new gs(1,1,Qn),a=new wn(1,1,{depthTexture:r}),o=new xs,l=new ms,h=new $t,c=new Ve({uniforms:{picture:{value:a.texture},zMap:{value:r},pixel:{value:h},dusk:n,night:s},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:wg,depthWrite:!1,depthTest:!1}),d=new be(new xi(2,2),c);return d.frustumCulled=!1,o.add(d),()=>{let{width:u,height:f}=i.domElement;!u||!f||((a.width!==u||a.height!==f)&&(a.setSize(u,f),h.set(1/u,1/f)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(o,l))}}function zh(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let h=(l+.36*i())*e/12,c=l%3===0?72+i()*54:19+i()*27,d=68+i()*98;for(let u=0;u<18;u++){let f=i()*2-1,g=(1-f*f)*c*(.5+.54*i()),x=14+i()*25+c*.12;r.push([h+d*f,213-g,x*1.21,x]);for(let m=0;m<3;m++)r.push([h+d*f+i()*x*1.6-x*.8,213-g-x*.74,x*.51,x*(.22+i()*.3)])}}function a(l,h,c,d,u){s.fillStyle=u;for(let f of[0,-e,e])l+f+c<0||l+f-c>e||(s.beginPath(),s.ellipse(l+f,h,c,d,-.1,0,Math.PI*2),s.fill())}for(let[l,h,c,d]of r)a(l+1,h-2,c+1,d+1,"#ffff00");for(let[l,h,c,d]of r)a(l,h,c,d,"#ff0000");for(let[l,h,c,d]of r)a(l-4,h+6,c*.96,d*.91,"#db0000");for(let[l,h,c,d]of r)a(l-8,h+15,c*.94,d*.86,"#9b0000");for(let[l,h,c,d]of r)a(l-9,h+21,c*.88,d*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new _i(t);return o.wrapS=Ui,{value:o}}var{sin:ge,cos:Ge,PI:Tg,hypot:Eg}=Math,Ag={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function kh(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*Tg/n;switch(i){case"rise":return[s*19+ge(r)*6,25+14*ge(r),7*Ge(r)];case"pair":return[26*ge(r),21+5*Ge(r),12*Ge(r)];case"glide":return[22*ge(r*.56),23+4*ge(r),9*Ge(r*.56)];case"chase":return[36*ge(t*.7-e*.53),23+8*ge(t*1.4-e*1.06),13*Ge(t*.7-e*.53)];case"ring":return[25*Ge(r),30+17*ge(r),5*ge(2*r)];case"spiral":return[24*Ge(r),29+6*s+5*ge(r),11*ge(r)];case"sweep":return[32*ge(t*.53)+s*11,14+15*Ge(t*.53)**2+3*s,s*8+8*Ge(t*.53)];case"sway":return[14*ge(r),20+7*Ge(2*r),8*Ge(r)];case"coil":return[21*Ge(r),25+13*ge(2*r),12*ge(r)];case"march":return[s*15+14*ge(t*.4),18+2*ge(r*2),s*4+6*Ge(t*.4)]}}function Cg(i,t){let e=new me,n=new i,s=(..._)=>_.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",h="#ff6152",c={carp:h,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],d=s("lion","wolf","stag"),u=s("finch","heron"),f=s("beetle","dragonfly","bee","moth"),g=(_,...M)=>n.part("round",_,...M),x=(_,...M)=>n.bar(_,...M),m=_=>{let M=_.finish();M.castShadow=!1,e.add(M)},p=d?1.6:u?.85:0,v=d?3:u?2.8:1.8;if(g(c,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(d||u)&&x(c,[1,0,0],[v,p,0],.68),g(c,v,p,0,u?.92:1.27,u?.93:1.23,u?.91:1.33),t==="lion"&&g("#ff792d",2,1.53,0,1.51,2,1.92),d&&g(r,v+1,p-.34,0,.77,.51,.66),u&&x(a,[v+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&g(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){g("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let _=-3;_<=3;_++){let M=[_*.67,-.68,0],b=[_*.75-1,-3-ge(_),ge(_)],S=[_*.86,-6-1.6*Ge(_),ge(_)];x(r,M,b,.1),x(a,b,S,.09),g(a,...S,.19,.26,.19)}}if(t==="bee")for(let _ of[-1.6,-.45])g(o,_,0,0,.47,1.48,1.52);if(t==="beetle"&&x(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let _=0;_<11;_++){let M=(11-_)*.09;g(_%3?c:a,-2-_*.84,ge(_*.68),0,.86,M,M)}for(let _ of[-1,1]){let M=_*(u?.74:1.09);if(g(o,v+.51,p+.23,M,.28,.31,.21),g(r,v+.62,p+.32,M*1.11,.085,.09,.09),d){n.part("cone",c,v,p+1,_*.8,.46,1.75,.5);for(let b of[-1,1])x(y(),[b*1.45,-.53,_*.65],[b*2.92,-1.94,_*.68],.32);if(t==="stag"){x(a,[v,p+1,M],[v-2.8,p+4.1,M*2],.19);for(let b=1;b<=3;b++)x(r,[v-.7*b,p+1+.8*b,M*(1+.25*b)],[v-.7*b+.3,p+2.9+.72*b,M*(1+.26*b)],.12)}}t==="frog"&&g(c,-1.42,.08,1.71*_,1.2,.95,1.05),f&&x(a,[v,.75,_*.54],[v+1.73,2.33,_*1.55],.09),(s("carp","whale")||u)&&(n.tri([-2,0,0],[-5.9,t==="carp"?_*2:0,t==="carp"?0:3*_],[-4,.2,_*.25],t==="carp"?h:c),x(r,[-2,0,0],[-4,.2,_*.25],.28))}function y(){return t==="wolf"?o:c}m(n);for(let _ of[-1,1]){let M=new i,b=s("ray","bat","moth")?8:f||u?6.7:4;for(let S=0;S<4;S++){let D=1.85-S*1.18,w=b*(1-S*.12),T=t==="bat"?o:f?r:c,C=[D,.33,.47*_],O=[D-1.65,.2,.43*_],R=[D-(t==="dragonfly"?S:1.7),.53,w*_],U=[D-2.9,.12,(w-1.46)*_];M.tri(C,O,R,T),M.tri(O,U,R,S%2?a:r),M.bar(S%2?r:a,C,R,.075)}m(M)}return e}function Bh(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,h)=>{let c=discovery(o),d=c?.site;if(!d||Eg(l-o.x-d.x,h-o.y-d.z)>385){n&&r();return}let u=Ag[c.formation];if(n!==c){r(),n=c;let f=Cg(t,c.animal);for(let g=0;g<u;g++){let x=g?f.clone():f;x.scale.setScalar(1.38*(u===1?1.85:u===2?1.24:.93)*(c.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[f,g]of s.entries()){let[x,m,p]=kh(c.formation,a,f,u),[v,,y]=kh(c.formation,a+.08,f,u),_=d.x+x,M=d.z+(o.name==="Heron Ring"?-76:76)+p;g.position.set(o.x+_,e(o,_,M)+m,o.y+M),g.rotation.set(.15*ge(a+f),Math.atan2(p-y,v-x),.09*Ge(a+f),"YXZ");let b=.23+.44*ge(a*(c.animal==="whale"?1.21:3.67)+f);g.children[1].rotation.x=b,g.children[2].rotation.x=-b}}}var{sin:Qt,cos:Nn,PI:Hh,hypot:Es,atan2:Fc}=Math,_e="#ffbd35",Ie="#fff5cb",$e="#132039",zi="#83ffed",Vh="#a52e46",Oc={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function go(i){return Object.keys(Oc).find(t=>Oc[t].includes(i.id))}var Rg={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function Ig(i,t){let e=[];for(let[n,s]of Object.entries(Rg))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[h,c]=a.points[l],d=Es(h,c),u=n==="mermaid"?195:390,f=a.x+h*(1+u/d),g=a.y+c*(1+u/d);if(!(t(f,g).offshore<u*.81||e.some(x=>Es(x.x-f,x.z-g)<900))){e.push({id:r,x:f,z:g,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function En(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function Pg(i,t,e){let n=new me,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",h=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let u=0;u<5;u++)r(o,1.12+u*.33,5.28-u*.66,-.53,.66,.94,.69);s.part("cliff",h,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",_e,0,6.63,0,1.28,.22,1.2);for(let u of[-1,1])r($e,u*.44,5.97,1.21,.16,.232,.093),r(Ie,u*.42,6.07,1.28,.061,.061,.05),s.part("cone",_e,u*.73,7.2,.57,.21,1.13,.23),s.bar(h,[u*.78,4.7,0],[u*1.43,3.42,.21],.31),s.bar(l,[u*1.43,3.42,.21],[u*1.56,2,.74],.24),r(zi,u*.99,5.54,.9,.13,.3,.13);for(let u=-2;u<=2;u++)r(_e,u*.35,4.21+.11*Math.abs(u),.84,.14,.14,.14);s.part("ball",zi,0,7.34,.84,.35,.79,.26);for(let u=0;u<7;u++)r(u%2?h:"#36bfc7",-.32*u,2.26-.22*u,.64+u*.68,1.21-u*.12,.81-u*.06,1.04);let c=new i;for(let u of[-1,1])c.tri([-.46,0,0],[u*2.21,1,2.25],[.53,0,.33],zi);let d=En(n,c);d.position.set(-1.94,1,4.6),a.push(u=>d.rotation.x=Qt(u*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(_e,o*4,7.7,8.64,2.35,2.57,1.33),r($e,o*4,7.7,9.81,.83,1.93,.61),r(Ie,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",Vh,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,h=o*Hh/4,c=[0,-4,0];for(let u=1;u<=10;u++){let f=[0,-4+u*2.6,10*Qt(u*.33)];l.bar(u%2?Vh:"#882957",c,f,3.4-.3*u),l.part("ball","#fa926c",0,f[1],f[2]-3.4+.3*u,1.45-.103*u,1.3-.08*u,.55),c=f}let d=En(n,l);d.position.set(Qt(h)*12,-2,Nn(h)*12),a.push(u=>d.rotation.set(.23*Qt(.71*u+o),h,.32*Nn(.88*u+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,h=5.2-o*.19;l.part("round","#186875",0,0,0,h,h,4.2),l.part("ball",zi,0,.45,0,h*1.03,h*.8,1.13),l.part("cone",_e,0,h+.9,0,h*.4,4,h*.35);let c=En(n,l);a.push(d=>c.position.set(4*Qt(d+o*.5),13*Math.exp(-o*.3)+4.5*Qt(d*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(Ie,[o*3,3,-1],[o*6,11,-7],1.12),r(_e,o*4.1,2.24,4.48,1.7,1.4,1.2),r($e,o*4.2,2.2,5.47,.56,1,.53),r(Ie,o*4.23,2.56,5.96,.26,.32,.19),s.bar(_e,[o*3,-1,9],[o*12,-3,14],.39),s.bar(_e,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?zi:"#0897a5");for(let l=0;l<4;l++)s.part("cone",Ie,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(_e,6*o,4,34,1.55,1.68,1.25),r($e,6.5*o,4,34.4,1.03,1.39,1.12),r(Ie,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=Qt(o*3)*11,h=Nn(o*1.4)*11,c=22+Qt(o)*4;s.bar("#815034",[l,12,h],[l+2,c,h],.83);for(let d=0;d<8;d++)s.tri([l+2,c,h],[l+2+7*Nn(d*.79),c-1,h+7*Qt(d*.79)],[l+2+3*Nn(d*.79+.5),c+2,h+3*Qt(d*.79+.5)],d%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let h=new i,c=new i;for(let u of[-1,1]){if(s.tri([u*2,0,3],[u*(o?9:6),-.95,-4],[u*2,-1,-3],l),r(o?zi:_e,2.27*u,.23,6.39,.49,.55,.55),r($e,2.4*u,.26,6.47,.41,.45,.46),r(Ie,2.66*u,.43,6.73,.115,.14,.13),o)for(let f=0;f<7;f++){let g=4-f*1.48,x=1.22+.42*Qt(f*1.35),m=3.3*Math.sqrt(1-(g/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",u*m,x,g,.14,.24,.46)}if(h.tri([0,0,1],o?[u*6,0,-3]:[0,u*5,-3],[0,0,-2],l),!o)for(let f=0;f<3;f++)s.bar($e,[u*3.09,.77,f*.6+1],[u*3,-.76,f*.6+1.3],.095);if(o)for(let f=0;f<11;f++)c.part("ball","#c1faff",u*.025*f*f,1.3*f-.087*f*f,Qt(f)*.49,.19+f*.026,.53,.22+f*.04)}let d=En(n,h);if(d.position.z=-12,a.push(u=>{o?d.rotation.x=.5*Qt(u):d.rotation.y=.74*Qt(u*2.53)}),o){let u=En(n,c);u.position.set(0,2.55,3),a.push(f=>u.scale.setScalar(Math.max(.001,1.74*Qt(f*.79)-.72))),n.scale.setScalar(2.17)}}return En(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function Dg(i,t){let e=new me,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?_e:Ie,h=(f,...g)=>n.part("round",f,...g);if(h(o,0,0,0,1.38,1.58,3.29),n.bar(o,[0,0,1.4],[0,2.61,3],1),h(l,0,1.53,1.83,1.13,2.08,.84),h(r?Ie:o,0,2.85,3.15,1.14,1.26,1.57),r?(n.part("ball",_e,0,2.57,4.61,.89,.7,1.17),n.part("cone",_e,0,2.19,5.21,.38,1.22,.43)):h(a?"#f5cfcf":o,0,2.33,4.41,.87,.78,1.14),a){n.part("cone",_e,0,5.12,3.8,.34,3,.37);for(let f=0;f<5;f++)n.part("cylinder",Ie,0,4.15+.44*f,3.8,.31-.049*f,.08,.33-.051*f)}for(let f=0;f<6;f++){let g=3.88-f*.58,x=2.56-f*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][f%3]:s?_e:Ie;for(let p of[-1,1]){let v=[0,g,x],y=[p*.9,g-.42,x-.12],_=[p*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(v,y,_,m),n.tri(y,_,[p*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let c=[];for(let f of[-1,1]){if(h($e,f*.95,3.1,3.83,.26,.37,.29),h(a?"#2094be":_e,f*1.03,3.04,3.93,.194,.272,.211),h($e,f*1.07,3.12,3.98,.141,.213,.17),h("#ffffff",f*1.137,3.22,4.103,.079,.093,.073),n.tri([f*.67,3.39,4.28],[f*1.21,3.41,3.61],[f*1.36,s?3.88:3.59,3.4],$e),!r){h($e,f*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?_e:zi,f*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){n.bar(Ie,[f*.56,3.69,2.64],[f*1.56,4.79,1.39],.29),n.bar(Ie,[f*1.56,4.79,1.39],[f*1.88,5.63,.24],.174);for(let g=0;g<4;g++)n.tri([f*.93,3-g*.36,2.94],[f*.83,3.56-g*.36,2.16],[f*2.43,3.94-g*.69,1.48],g%2?_e:"#e55736")}n.part("cone",s?Ie:o,f*.67,4,2.64,.41,1.79,.52);for(let g=0;g<2;g++){let x=new i;x.bar(o,[0,0,0],[0,-1.7,g?-.34:.31],.41),x.bar(o,[0,-1.7,g?-.34:.31],[0,-3.05,0],.27),x.part("ball",s?$e:_e,0,-3.12,.19,.42,.33,.54);let m=En(e,x);m.position.set(f*.84,-.4,g?1.94:-1.96),c.push(p=>m.rotation.x=a?f*(g?1:-1)*.36*Qt(p*3):.91+.12*Qt(p*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let p=b=>[f*(4+7*Qt(b*.26)),1.52*Qt(b*.48),3-b*.95],v=b=>[0,0,1.6-.42*b],y=p(m),_=p(m+1);g.tri(v(m),y,v(m+1),o),g.tri(v(m+1),y,_,s?"#da5242":"#90432c"),g.tri(y,[y[0]+f*1.22,y[1]-.15,y[2]-1.17],_,r?Ie:_e);let M=[f*3.96,.49,1.17];if(r){let b=[y[0]+f*.91,y[1]-.02,y[2]-.74];g.tri(M,y,b,"#e59a46"),g.tri(M,b,_,m%2?Ie:"#ffd99a")}else g.tri(v(m),[y[0]*.72,y[1]*.72+.04,y[2]*.72],v(m+1),"#ee6d35");m%2===0&&g.bar(s?$e:_e,v(m),y,.094)}let x=En(e,g);x.position.y=.84,c.push(m=>x.rotation.z=f*(.22+.6*Qt(m*(s?1.8:2.7))))}}let d=new i;for(let f=0;f<(s?12:6);f++){let g=.85-f*(s?.052:.09);d.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][f%3]:o,0,a?-f*.51:.19*f,-f*(a?.27:.78),g,g,.98),s&&d.part("cone",_e,0,.19*f+g,-f*.78,.47,1.42,.47)}let u=En(e,d);return u.position.z=-2.46,En(e,n),e.userData.tick=f=>{u.rotation.y=.36*Qt(f*1.86);for(let g of c)g(f)},e}function Lg(i,t){let e=[];for(let s=0;s<14;s++){let r=new me;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?$e:Ie),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],$e),En(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,h=Math.floor(l),c=l-h,d=Qt(h*517+n)*Hh,u=Nn(d),f=Qt(d),g=7+Math.floor(8*(.5+.499*Qt(h*183+n)));for(let[x,m]of e.entries()){if(m.visible=x<g&&c<.39,!m.visible)continue;let p=(c-.19)*1570-6*x,v=(x%2?1:-1)*(3+x*3)+Qt(h+n)*60;m.position.set(r+u*p-f*v,a+36+Qt(x*4.2)*6+1.37*Qt(s+x),o+f*p+u*v),m.rotation.y=Fc(u,f),m.children[0].rotation.z=.66*Qt(s*10+x),m.children[1].rotation.z=-m.children[0].rotation.z}}}function Gh(i,t,e,n,s){let r=Ig(n,s),a=Lg(i,t),o=new Map;function l(f,g=0){let x=f==="mermaid"?f+g:f;if(!o.has(x)){let p=f in Oc?Dg(t,f):Pg(t,f,g);i.add(p),o.set(x,p)}let m=o.get(x);return m.visible=!0,m}let h,c;function d(f,g){let x=Math.floor(f/1500),m=Math.floor(g/1500),p=Math.imul(x,73856093)^Math.imul(m,19349663);if(p!==h){h=p,c=null;let v=Math.abs(Math.sin(p*1e-4)*12345)%1,y=x*1500+750,_=m*1500+750;v<.36&&s(y,_).offshore>480&&!r.some(M=>Es(y-M.x,_-M.z)<1100)&&(c={kind:v<.16?"shark":v<.26?"whale":v<.3?"kraken":v<.34?"serpent":"isleback",x:y,z:_,size:.72+Math.abs(p)%10*.074})}return r.find(v=>Es(v.x-f,v.z-g)<580)||c}function u(f,g,x,m,p){a(f,x,m,p);for(let D of o.values())D.visible=!1;if(g?.culture){let D=go(g);if(!D)return;let w=g.sites.find(q=>q.kind==="town"&&Es(q.x+g.x-x,q.z+g.y-p)<252);if(!w)return;let T=l(D),C=D==="unicorn",O=D==="dragon",R=f*(C?.39:O?.18:.26)+(C?-.71:g.id*.07),U=C?3.2:O?64:52,H=C?9:38,A=w.x+U*Qt(R),N=w.z+(C?20:-22)+H*Nn(R),F=C?1.04:O?2.37:1.74;T.scale.setScalar(F),T.position.set(g.x+A,e(g,A,N)+(C?3.87:O?58+6*Qt(R*2):49+4*Qt(R*2)),g.y+N),T.rotation.set(0,Fc(U*Nn(R),-H*Qt(R)),C?0:-.2,"YXZ"),T.userData.tick(f);return}if(g)return;let v=d(x,p);if(!v)return;let y=Es(v.x-x,v.z-p);if(y>560)return;let{kind:_,size:M}=v,b=l(_,v.id),S=f*(_==="shark"?.34:.13);if(_==="mermaid")b.position.set(v.x,.19*Qt(f*1.72),v.z),b.rotation.y=.25*Qt(f*.71);else{let D=_==="shark"||_==="whale"||_==="serpent";b.scale.setScalar(M*(_==="whale"?2.17:1));let w=D?31*Qt(S):0,T=D?12*Nn(S):0;b.position.set(v.x+w,(_==="shark"?-1.45:0)+M*.92*Qt(f*1.14)-Math.max(0,y-410)*.35,v.z+T),b.rotation.y=D?Fc(31*Nn(S),-12*Qt(S)):.29*Qt(f*.44)}b.userData.tick(f)}return u.sites=r,u}var As=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,h,c])=>({name:i,stone:new zt(t),fog:new zt(e),sky:new zt(n),glow:new zt(s),dark:r,magic:a,play:o,red:l,mist:h,speed:c,power:Math.min(1,r+a)})),er=As[0],Wh=["104","405","210","540","012","074","620","746","081","502","018","041"],Ug={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857"},zc=new Map;function Ng(i,t,e){if(e===0||i===t)return As[i];if(e===512)return As[t];let n=(i*10+t)*513+e;if(zc.has(n))return zc.get(n);let s=e/512,r=s*s*(3-2*s),a=As[i],o=As[t],l={name:r<.5?a.name:o.name};for(let h of["stone","fog","sky","glow"])l[h]=a[h].clone().lerp(o[h],r);for(let h of["dark","magic","play","red","mist","speed","power"])l[h]=a[h]+(o[h]-a[h])*r;return zc.set(n,l),l}function Xh(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=Ug[i.id]||Wh[(i.id*7+Math.floor(i.id/5))%Wh.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function pn(i,t,e){if(!i?.culture)return er;let{u:n,v:s,order:r}=i.zones??=Xh(i),a=t/i.w,o=e/i.h,l=o*n-a*s,h=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),c=Math.min(512,Math.round(Math.abs(h)*1100));return Ng(r[1],r[h>0?0:2],c)}function qh(i){if(!i.culture)return"";let{order:t}=i.zones??=Xh(i);return t.map(e=>As[e].name).join(" \xB7 ")}var Fg={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Fn(i){if(!i.paint){let t=Fg[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function je(i,t,e,n,s,r,a,o,l=!1,h="house"){let c=t.culture,d=pn(t,e,s),[u,f,g,x,m]=Fn(t).map((P,X)=>{let tt=new zt(P);return X===4?tt.lerp(d.glow,d.power*.88):tt.lerp(d.stone,d.power*(X===1?.14:.42)).multiplyScalar(1-d.dark*.68)}),p="#28253a",v=new zt("#ffb752").lerp(d.glow,d.power).multiplyScalar(1+d.power*.65),y=(...P)=>P.includes(c),{sin:_,cos:M,PI:b}=Math,S=M(r),D=_(r),w=t.wet||y("malay"),T=y("arctic","ger"),C=w?2.35:t.cold?.75:.28,O=(P,X,tt)=>[e+a*(P*S+tt*D),n+a*(X+C),s+a*(tt*S-P*D)],R=(P,X,tt,at,k,ht,dt,vt)=>i.part(P,X,...O(tt,at,k),a*ht,a*dt,a*vt,r),U=(...P)=>R("box",...P),H=(P,X,tt,at,k,ht)=>R("cylinder",P,X,tt,at,k,ht,k),A=(P,X,tt,at)=>i.bar(P,O(...X),O(...tt),a*at),N=(P,X,tt,at)=>i.tri(O(...X),O(...tt),O(...at),P),F=(P,X,tt,at,k)=>{N(P,X,tt,at),N(P,tt,at,k)},q=h==="shed"?1:c==="loft"?l?6:3+t.id%2:y("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||y("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,E=q*8+1,z=(P,X,tt)=>R("roof",tt,0,P+X*.32,0,X*1.38,X*.64,X*1.32),V=(P,X,tt,at=9,k=9)=>{for(let ht of[-1,1])N(u,[-7,P,7*ht],[7,P,7*ht],[0,P+X,7*ht]),F(tt,[at*ht,P,-k],[at*ht,P,k],[0,P+X,-k],[0,P+X,k]),o&&A(f,[at*ht,P,k],[0,P+X,k],.39);U(f,0,P+X,0,.75,.75,k*2+.4)},Y=d.dark,W=d.magic,Z=d.play,G=.5+.5*_(e*31+s*.37);if(o&&Y>.08)for(let P of[-1,1]){let X=6.6*P,tt=Math.min(13,E),at=y("longhouse","arctic","hale")?10.2:8.1,k=Y*(4+G*7);A(f,[X,0,at],[X+P*Y,tt*.64,at+.35],.36),A(f,[X+P*Y,tt*.64,at+.35],[X-.9*P,tt,at],.32),A(f,[X-.9*P,tt,at],[X+2*P*Y,tt+k,at+.6],.26),N(f,[X,tt+k*.4,at],[X+P*Y,tt+k*.62,at],[X-P*3*Y,tt+k*1.13,at]),Y>.35&&(A(f,[X,tt,at],[X-P*1.8,tt-2,at+.43],.12),R("ball",v,X-P*1.8,tt-2.5,at+.43,.52*Y,1.14*Y,.52*Y))}if(o&&W>.07){let P=y("longhouse","arctic","hale")?10.45:8.35;for(let X of[-1,1]){let tt=6.4+W*(2+G*4);A(m,[X*3.5,.2,P],[X*3.5,6.4,P],.18),A(m,[X*3.5,6.4,P],[0,tt,P],.19),Z>.18&&R("ball",X===1?v:x,X*3.5,7,P,1.16*Z,1.48*Z,1.16*Z)}R("ball",v,0,6.4+W*(2+G*4),P,.85*W,1.65*W,.85*W)}if(w){U(f,0,-.32,0,16,.72,15);for(let P of[-6,0,6])for(let X of[-6,6])U(f,P,-3,X,1,6,1);if(o)for(let P=0;P<4;P++)U(f,0,-.55*P-.32,7.7+P*.78,4.6,.62,.95)}else U(t.cold?"#798da2":f,0,-1.6,0,15.2,3.35,14.2);if(c==="shelter"){for(let P of[-1,1])R("ball",u,5*P,3,0,4,7,8);R("ball",g,0,9,-1,11,5,10),U(p,0,4,-4,11,8,4),o&&(N(x,[-6,0,7],[0,9,4],[1,0,8]),A(f,[6,0,8],[0,10,4],.43),A(f,[-6,0,8],[0,10,4],.43),R("cone",v,3,1.1,6,1.2,2.6,1.2));return}if(T){if(c==="ger"){H(u,0,3.6,0,8,7.2),R("cone",g,0,10,0,8.6,6.5,8.6),H(f,0,13,0,1.9,1.1);for(let P of[1,6.4,7.1])H(P===6.4?x:f,0,P,0,8.15,.45);if(o)for(let P=0;P<12;P++)A(f,[7.9*_(P*b/6),7,7.9*M(P*b/6)],[0,13,0],.1)}else{if(R("round",g,0,.25,0,9.3,10,9.3),o)for(let P=1;P<5;P++)H(u,0,P*1.75,0,9.15*Math.sqrt(1-(P*.17)**2),.31);U(u,0,2.3,7,6.4,4.6,6),R("round",g,0,4,7,3.35,2.1,3.6)}U(f,0,2.8,c==="ger"?8:10,4.6,5.8,.6),U(c==="ger"?m:p,0,2.4,c==="ger"?8.4:10.4,3.4,4.9,.4);return}if(c==="longhouse"){U(u,0,3,0,12,6,20);for(let P=0;P<8;P++){let X=(tt,at)=>[6.3*M(tt*b/8),6+6*_(tt*b/8),at];F(P%2?u:g,X(P,-10),X(P,10),X(P+1,-10),X(P+1,10));for(let tt of[-1,1])N(u,X(P,tt*10),X(P+1,tt*10),[0,6,tt*10]);if(o)for(let tt=-10;tt<=10;tt+=5)A(f,X(P,tt),X(P+1,tt),.18)}U(p,0,3,10,4,6,.5);return}if(c==="hale"){U("#494944",0,-.25,0,16,.84,15);for(let P of[-1,1])for(let X of[-6,0,6])H(f,6*P,4,X,.45,8);if(U(u,0,3,-6,13,6,1),V(6,10,g,10,10),o)for(let P=-9;P<=9;P+=2)for(let X of[-1,1])A(m,[0,16,P],[X*10,5.4,P],.16);return}U(u,0,E/2,0,15,E,14);let $=t.wet?10.3:9;if(o){U(f,0,.72,0,15.45,1.44,14.44),U(t.cold?"#dee9f5":m,0,1.46,0,15.66,.22,14.67),U(f,0,E-.33,0,15.93,.49,14.83);for(let P=0;P<q;P++){let X=P*8+4;P&&U(f,0,X-4,0,15.4,.55,14.4);for(let tt of[-1,1]){let at=y("loft","white")?4.35:y("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;U(f,tt*4.65,X,7.11,at+.6,4.45,.33),U(d.power>.35?v:t.dry?p:(P+t.id)%2?v:"#6fb5cf",tt*4.65,X,7.34,at,3.9,.19);let k=(xt,Ot,Mt)=>[tt*xt,X+Ot,Mt],ht=(xt,Ot,Mt,B,I,et)=>F(et,k(xt,B,Ot),k(xt,I,Ot),k(xt,B,Mt),k(xt,I,Mt)),dt=at*.56;U(f,tt*7.6,X,0,.4,4.5,at+.5);let vt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(ht(7.83,-dt,dt,-1.94,1.94,p),ht(7.85,-dt+.15,dt-.15,-1.45,1.81,vt),N(t.dry?"#825943":"#b4d9e2",k(7.88,1.8,-dt+.16),k(7.88,.16,-dt+.16),k(7.88,1.8,dt-.16)),ht(7.91,-.093,.093,-1.93,1.92,f),ht(7.91,-dt,dt,.45,.66,f),at>2&&(U(t.cold?"#f2f4ff":m,tt*7.84,X-2.15,0,1.21,.28,at+1.31),U(f,tt*7.81,X+2.28,0,.96,.43,at+1.1)),P===0&&!t.cold&&!t.dry&&y("edo","han","guild","tudor","paraty","salon","colonial","roma")){U(f,tt*8,X-2.51,0,1.26,.76,at+.53);for(let xt=0;xt<6;xt++){let Ot=(xt-2.5)*.56,Mt=-1.97+_(e+xt)*.24;N(xt%2?"#418457":"#65ad42",k(8.2,-2.12,Ot-.42),k(8.2,-2.15,Ot+.41),k(8.65,Mt+.59,Ot)),N(xt%3?"#ff6277":"#ffc358",k(8.73,Mt,Ot-.29),k(8.73,Mt+.37,Ot+.24),k(8.73,Mt-.24,Ot+.17))}}U(f,tt*4,X,-7.15,at,4,.45),at>2&&U(f,tt*4.65,X,7.5,.25,4,.2),y("tudor","guild","edo","han","loft","rus","colonial","salon")&&U(f,tt*7.2,X,7.12,.55,9,.62)}}U(f,0,3.1,7.12,4.7,6.4,.64),U(c==="swahili"?f:x,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&U(g,0,7.35,8.4,13,.45,3.3),t.cold&&(U(m,0,3,8.2,5,6.5,2.4),U(f,0,2.7,9.53,3.6,5.7,.3))}let it=(P,X=g,tt=16)=>U(X,0,P,0,tt,.91,tt-.5),lt=(P,X,tt)=>{for(let at=0;at<X;at++){let k=16-at*12/X;U(at%2?tt:u,0,P+2+at*4,0,k,4,k),it(P+4+at*4,at%2?m:f,k+.7)}};switch(c){case"nile":it(E,x),it(E+1,m,17);for(let P of[-1,1]){let X=P*6;U(u,X,E*.52,7.7,4,E+3,3),U(f,X,E+2,7.7,4.5,.7,3.5),l&&(H(m,X,E+6,7.7,.76,9),R("cone",m,X,E+11,7.7,1,2,1))}U(x,0,7,8,9,1,1),R("ball",m,0,8,8,.95,.95,.5);break;case"sumer":if(lt(E,l?5:2,g),o)for(let P=-2;P<=2;P++)U(f,P*3,E-1,7.6,1,.9,1.45);break;case"babel":it(E,m),it(E-2,x),it(1,m);for(let P=-3;P<=3;P++)U(P%2?g:x,P*2,E+1,6,1.3,2,2);for(let P of[-1,1]){U(g,P*6,E/2+2,7.7,3,E+5,3);for(let X=3;X<E+4;X+=4)R("ball",m,P*6,X,9.24,1,.72,.24)}l&&lt(E+2,3,x);break;case"hellas":case"roma":case"salon":it(E,m,18);for(let P of[-7,-3,3,7])H(m,P,E/2,9,.53,E),U(m,P,E-.65,9,1.65,1,1.65),H(m,P,.5,9,.89,.85);if(U(m,0,E,8,18,1.4,5),c==="hellas")V(E+1,4.2,g,9.6,10.4),N(m,[-9,E+1,10.3],[9,E+1,10.3],[0,E+5,10.3]),N(x,[-6,E+1.55,10.4],[6,E+1.55,10.4],[0,E+4.3,10.4]);else if(c==="roma"){if(z(E+1,10,g),o)for(let P of[-5,0,5])R("round",f,P,E-2.6,7.8,2,2.35,.52),R("round",m,P,E-2.9,8,1.53,2,.55);l&&R("round","#28857e",0,E+5,0,6,8,6)}else{U(g,0,E+2,0,14,4,13),z(E+4,8,g);for(let P of[-4,0,4])U(m,P,E+2,6.7,2.3,3,1);l&&R("round",x,0,E+8,0,4,5,4)}break;case"pueblo":it(E,u),U(u,-2,E+3,-2,10,7,10),U(f,-2,E+3,3.2,2.2,3.4,.3);for(let P=-3;P<=3;P++)H(g,P*2,E,7,.38,1.5);if(o){for(let P of[3,5])A(f,[P,0,10],[P,E+3,6.5],.23);for(let P=1;P<10;P++)U(f,4,P,10-P*.29,2.4,.25,.4)}break;case"sahel":it(E,u);for(let P of[-6,-2.5,2.5,6]){U(g,P,E/2,7.3,1.2,E+3,1.8),R("cone",u,P,E+2,7.3,1.15,3,1.15);for(let X=2;X<E;X+=3)U(f,P,X,8.5,.48,.46,2.4)}l&&R("cliff",g,0,E+6,0,4,13,4);break;case"swahili":case"stone":case"wind":it(E,u);for(let P of[-1,1])U(f,P*2.4,3.6,7.7,.7,7.3,.82);if(U(f,0,7.4,7.7,5.8,.8,.8),c==="swahili"){if(o)for(let P of[-1,1])for(let X=1;X<=5;X++)R("ball",m,P*1.25,X,7.88,.14,.14,.17);U(f,0,E,8,16,.8,4);for(let P=-7;P<=7;P++)U(f,P,E+1,9.8,.28,2,.31)}else if(c==="wind"){U(u,3,E+6,0,6,13,5);for(let P=-1;P<=1;P++)U(p,3+1.6*P,E+8,2.6,.98,6,.32);U(f,3,E+12,0,7,1,6),R("round",g,-3,E,0,4,4,4)}else if(R("round",g,0,E,0,7,4.3,6),o)for(let P=1;P<E;P+=1.4)U("#c5ab87",0,P,0,15.08,.14,14.05);break;case"white":for(let P=0;P<=q;P++)U(u,0,P*8+.3,1,16,1,18),R("cylinder",u,5,P*8+.3,7,3.1,1,3.1),P<q&&U("#274b61",0,P*8+5,7.6,14,1.9,.3);U(u,-3,E+1,0,6,3,9);break;case"loft":if(it(E,f),it(E+.8,g,17),o)for(let P=0;P<q;P++){U(f,0,P*8+1,8.4,6,.36,2);for(let X of[-2.6,2.6])A(f,[X,P*8+1,9],[X,(P+1)*8+1,9],.17);A(f,[-2.6,P*8+1,9],[2.6,(P+1)*8+1,9],.25)}if(l||e%3>1){for(let P of[-1,1])for(let X of[-1,1])U(f,2.5*P,E+3,2.5*X,.6,6,.6);H("#995136",0,E+8,0,4,7);for(let P of[5,10])H(f,0,E+P,0,4.2,.44);R("cone",g,0,E+13,0,4.5,3,4.5)}else H(u,4,E+7,-4,1.4,16);break;case"han":case"edo":for(let P=0;P<(c==="han"?2:1)+(l?1:0);P++){let X=E+P*5,tt=$-P*1.4;P&&U(u,0,X-2,0,1.46*tt,5,1.4*tt),U(f,0,X,0,2*tt,1,2*tt),z(X+.4,tt,g);for(let at of[-1,1])for(let k of[-1,1])N(g,[at*tt,X,k*4],[at*4,X,k*tt],[at*(tt+1),X+(c==="han"?4:2),k*(tt+1)]),o&&U(x,at*.8*tt,X-.65,k*.8*tt,2,1.3,2)}if(o){for(let P of[-1,1])if(R("round",x,P*3,6.5,8.2,.72,1.23,.72),c==="edo")for(let X=0;X<5;X++)U(f,P*(3.2+X*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":lt(E,l?5:2,c==="khmer"?g:x);for(let P=-2;P<=2;P++)P&&U(f,P*3.2,E/2,7.6,1,E,1.3),o&&R("ball",m,P*2,E+2,7.3,.95,1.21,.82);R("round",m,0,E+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":V(E,c==="ranch"?4:6,g,9.5,$),U(g,0,7.5,8.7,17,.68,4.7);for(let P of[-7,-3,3,7])U(c==="paraty"?f:m,P,3.65,10.5,.54,7.4,.54);if(c==="ranch"){if(U(f,5,E+3,-3,2.2,9,2.2),o)for(let P=1;P<9;P++)U(m,0,P,-7.05,15,.12,.14)}else if(c==="paraty"){for(let P of[-1,1])for(let X of[-1,1])U(x,4.65*P+X*1.98,4,7.54,1.1,4.2,.48);it(E,f)}else U(m,-5,E+3,-3,2.4,11,2.4);break;case"andean":V(E,9,g,9.3,$);for(let P=1;P<9;P+=1.8)U(f,0,P,0,15.2,.14,14.15);for(let P of[-1,1])A(f,[2.35*P,0,8.15],[1.58*P,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":V(E,c==="oar"?5:10,g,10,10);for(let P of[-1,1])A(f,[P*9,E,10],[-P*2,E+(c==="oar"?7:13),10],.44),c==="fjord"&&R("cylinder",x,P*4,5,8,1.8,.6,1.8),c==="oar"&&A(m,[P*7,1,8],[P*4,E+4,9],.32),c==="malay"&&N(x,[P*8,E,10],[0,E+10,10],[P*5,E+9,10]);break;case"rus":if(V(E,10,g),o)for(let P=1;P<E;P+=1.3)U(f,0,P,0,15.5,.38,14.2);l&&(H(m,0,E+10,0,3.4,8),R("round",x,0,E+15,0,5,5,5),R("cone",x,0,E+20,0,4,8,4),H(m,0,E+24,0,.26,5));break;case"tudor":case"guild":V(E,11,g);for(let P of[-1,1])A(f,[7*P,E,7.5],[0,E+9,7.5],.35);if(c==="tudor"){for(let P=-2;P<=2;P++)U(f,2.1*P,E+2,7.4,.55,5,.61);for(let P of[-1,1])A(f,[7*P,8,7.8],[2*P,E,7.8],.34)}else l&&(H(f,0,E+10,0,3,9),R("cone",g,0,E+21,0,4,14,4));break}}var{cos:rn,sin:Ke,PI:vi,hypot:Og}=Math,ii="#67412e",Ee="#fff0bd",An="#efb64d",_o="#292336",Yh=["#f04b31","#ffba25","#92bf43","#9e5585"],kc=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function xo(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Jh(i,t,e,n,s,r){let[,a,o,l]=Fn(t),c=pn(t,e,n).glow.clone().multiplyScalar(1.55);for(let d of[-1,1])for(let u of[-1,1]){let f=e+d*10.7,g=n+u*13.6,x=s(f,g);if(roadDistance(t,f,g)<6||coastDistance(t,f,g)<18)continue;let m=(M,b,S)=>[f+d*M,x+b,g+S],p=(M,b,S,D,w,...T)=>i.part(M,b,...m(S,D,w),...T),v=(M,...b)=>p("box",M,...b),y=(t.id+3*d+u+8)%5,_=d===u?l:kc[y];if(r&&d!==u){for(let M of[-1,1]){p("cliff",a,0,1,M*1.34,1,2.5,1);for(let b of[.35,1.73])p("cylinder",_o,0,b,M*1.34,1.02,.19,1.02)}i.blocks.push([f,g,2.45]);continue}for(let M of[-1,1])i.bar(a,m(-2,0,M*3.6),m(-2,5.8,M*3.6),.15),i.bar(a,m(2,0,M*3.6),m(2,7.3,M*3.6),.17),i.bar(ii,m(-2,5.8,M*3.6),m(2,7.3,M*3.6),.15);for(let M=0;M<8;M++){let b=M-4,S=M%2?Ee:_;xo(i,m(-2.4,5.7,b),m(2.45,7.51,b),m(2.45,7.51,b+1),m(-2.4,5.7,b+1),S),i.tri(m(-2.4,5.7,b),m(-2.4,5.7,b+1),m(-2.4,5,b+.5),S)}v(a,-.9,.92,0,2.3,2,7);for(let M of[.32,1.91])v(An,-2.11,M,0,.15,.12,7.1);for(let M=-1;M<=1;M++){v("#b07642",-1,2.1,M*2.23,2,.42,2.11);let b=Yh[(y+M+1)%4];for(let S=0;S<5;S++)p("ball",b,-1+.49*rn(S*1.57),S===4?2.99:2.53,M*2.23+.5*Ke(S*1.57),.41,.39,.4)}p("ball",c,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([f,g,3.97])}for(let d of[-1,1])for(let u of[-1,1]){let f=e+d*11.5,g=n+u*47,x=s(f,g);if(!(roadDistance(t,f,g)<7||coastDistance(t,f,g)<15)){i.part("cliff",a,f,x+1,g,1.8,2.4,1.8),i.part("cylinder",An,f,x+2,g,1.61,.15,1.61),r||(i.bar(a,[f,x+1,g],[f,x+9,g],.21),i.part("round",c,f,x+9,g,.81,1.3,.81),i.part("roof",o,f,x+10.4,g,1.41,1,1.41));for(let m=0;m<9;m++){let p=m*2.4,v=f+rn(p)*1.38,y=g+Ke(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",v,x+2.4,y,.89,.78,.89),i.part("ball",m%2?Ee:Yh[t.id%4],v,x+3.15,y,.47,.5,.46)}i.blocks.push([f,g,2.06])}}}function $h(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let h of[-5,0,5])for(let c of[-11,0,11])if(coastDistance(t,s+h,r+c)>-4)return!1;let a=kc[(t.id+n+1)%5],o=(h,c,d)=>[h+s,c,d+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let h=1;h<l.length;h++){let c=(d,u,f)=>{let[g,x,m]=l[d];return o(x*u*(.73+.27*f),-1.3+f*(m+1.3),g)};for(let d of[-1,1]){for(let u=0;u<4;u++)xo(i,c(h,d,u/4),c(h-1,d,u/4),c(h-1,d,(u+1)/4),c(h,d,(u+1)/4),[ii,a,Ee,a][u]);i.bar(An,c(h,d,1),c(h-1,d,1),.14)}xo(i,c(h,1,1),c(h,-1,1),c(h-1,-1,1),c(h-1,1,1),"#bf8749")}i.bar(ii,o(0,1,0),o(0,19,0),.26),i.bar(ii,o(0,4,-8),o(0,4,7),.17);for(let h of[-1,1]){i.bar(_o,o(0,17,0),o(0,3.3,h*9),.069);for(let c=0;c<6;c++){let d=(u,f)=>o(n*Ke(u*vi/6)*1.14,4+u*2.08,h*(.3+f*(6-u)));xo(i,d(c,0),d(c,1),d(c+1,1),d(c+1,0),c===3||h<0&&c===1?a:Ee)}i.bar(ii,o(0,2.8,h*7),o(-n*7.2,2.5,h*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Zh={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},zg={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Cs(i){return Object.keys(Zh).find(t=>Zh[t].includes(i.id))||"human"}function jh(i){return zg[Cs(i)]||""}var kg=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]];function Bg(i,t,e,n){let s=new me,r=new i,a=n==="centaur",o=n==="reef",l=n==="dwarf",h=n==="giant",c=o?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,d=kg[c][(t+e.id)%6],u=["#543325","#232339","#853d30","#dfb770"][t%4],f=kc[(t+e.id)%5],g=["#713321","#b36b32","#e4c5a7"][t%3],x=n==="broad"?1.62:n==="slender"?.68:l?1.25:1,m=n==="stride"?4.9:l?1.29:a?2.65:1.8,p=m-1.8+(a?.65:0),v=n==="reach"?2.98:1.4,y=(G,$,it,lt,P,X,tt,at)=>{if(G==="ball"&&P>.5&&X<.34&&at<.17){let k=ht=>[it+X*rn(ht),lt+p+tt*Ke(ht),P];for(let ht=0;ht<6;ht++)r.tri([it,lt+p,P+at],k(ht*vi/3),k((ht+1)*vi/3),$)}else r.part(G,$,it,lt+p,P,X,tt,at)},_=(G,$,it,lt)=>{let P=[$[0]+lt,$[1],$[2]],X=[it[0]+lt,it[1],it[2]];for(let tt=1;tt<=6;tt++){let at=lt*rn(tt*vi/3),k=lt*Ke(tt*vi/3),ht=[$[0]+at,$[1],$[2]+k],dt=[it[0]+at,it[1],it[2]+k];r.tri(P,ht,X,G),r.tri(X,ht,dt,G),P=ht,X=dt}},M=["#d4495e","#4677b4","#309588","#ec9051","#8063a7"][(t+e.id)%5],b=["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],S=o?"#205167":u,D=["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],w=o?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",T=(G,$=8)=>{for(let it=1;it<G.length;it++){let lt=([k,ht,dt,,vt=0],xt)=>[ht*Ke(xt),k+p,vt+dt*rn(xt)],P=G[it-1],X=G[it],tt=lt(P,0),at=lt(X,0);for(let k=1;k<=$;k++){let ht=2*vi*k/$,dt=lt(P,ht),vt=lt(X,ht);r.tri(tt,dt,at,P[3]),r.tri(dt,vt,at,P[3]),tt=dt,at=vt}}},C=(G,$,it,lt)=>r.tri([$[0],$[1]+p,$[2]],[it[0],it[1]+p,it[2]],[lt[0],lt[1]+p,lt[2]],G),O=(e.id+3*t)%7,R=!l&&!a&&(O===1||O===5),U=a?2.1:l?1.65:R?.66:e.cold?1.29:1.5,H=x*(R?1.21:t%3===1?1.09:.94);T([[U,H,.79*x,b],[U+.11,H,.8*x,D],[U+.19,.98*H,.79*x,M],[2.22,.78*x,.67*x,b],[2.5,.76*x,.66*x,M],[3.23,.93*x,.71*x,M],[3.58,.74*x,.5*x,Ee],[3.84,.26,.27]]),n==="broad"&&y("round",M,0,2.88,0,1.54,.91,1.2),y("ball",An,0,2.36,.69*x,.21,.17,.12);for(let G=0;G<8;G++){let $=(it,lt,P)=>[H*P*Ke(vi*it/4),U+lt,.83*x*P*rn(vi*it/4)];C(G%2?D:Ee,$(G,.18,1.01),$(G+1,.18,1.01),$(G+.5,R?.51:.31,.946))}if(O===3||R)for(let G of[-1,1])C(b,[G*.62*x,3.57,.57*x],[G*.26*x,3.44,.75*x],[-G*.48*x,2.29,.66*x]),C(D,[G*.77*x,2.51,.09*x],[G*.73*x,2.21,.31*x],[0,2.35,.81*x]);y("ball",e.cold?Ee:b,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let G of[-1,1])C(D,[G*.87*x,3.58,.4],[G*.44*x,3.67,.72],[0,3.13,.78*x]),C(Ee,[G*.44*x,3.67,.72],[0,3.55,.79],[0,3.13,.78*x]),C(D,[0,3.22,.79*x],[G*.25,2.77,.77*x],[G*.07,2.87,.8*x]);y("ball",An,0,3.2,.84*x,.17,.17,.12);let A=o?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];T([[3.77,.18,.27,d,.4],[4.01,.57,.58,d,.25],[4.34,.89,.87,d,.095],[4.74,1,.94,d,.045],[5.16,.94,.88,d],[5.6,.28,.22]],10),T([[3.92,.55,.28,S,-.52],[4.71,1.08,.84,S,-.32],[5.32,1.15,1.07,S,-.13],[5.81,.82,.76,S,-.13],[6.03,0,0,S,-.13]],10);let N=(G,$,it,lt,P,X,tt)=>{let at=[G-tt,$,it],k=[G+tt,$,it],ht=[G+.31*lt,$+P*.34,it+X*.34+(it>0?.15:-.15)],dt=[G+lt,$+P,it+X];C(S,at,ht,dt),C(S,k,dt,ht),C(S,at,k,ht),C(A,at,[ht[0],ht[1]+.09,ht[2]],ht)};for(let G=-3;G<=3;G++){let $=.295*G,it=-1.22+$*$*.6;N($,5.29,it,O===2?.43:.2*Ke(G),O===2?-1.94+.6*Math.abs($):-1.03+.18*Ke(t+G),-.16,.26)}if(O===1||O===4)for(let G of O===1?[1,-1]:[1]){y("ball",S,G*.93,5.26,-.66,.51,.56,.52),y("ball",D,G*.96,4.99,-.76,.46,.19,.45);for(let $=-1;$<=1;$++)N(G*.99+$*.19,4.99,-.82,G*(.38+$*.16),-1.71+.35*$,-.38,.33)}let F=r.p.length;for(let G of[-1,1])y("ball",Ee,G*.37,4.52,.92,.238,.241,.084),y("ball","#282139",G*.349,4.54,.997,.165,.222,.058),y("ball",w,G*.349,4.456,1.032,.124,.113,.039),y("ball","#fffdf0",G*.349-.047,4.623,1.054,.068,.079,.025),C("#291e30",[G*.15,4.675,1.042],[G*.66,4.73,.978],[G*.435,4.82,1.028]);let q=r.p.length;for(let G of[-1,1]){if(y("ball",d,G*.96,4.44,0,.17,.26,.16),O%2===0&&y("ball",An,G*.995,4.24,.12,.083,.16,.092),C(S,[G*.14,4.87,.994],[G*.6,4.98-.055*(O%3),.835],[G*.32,4.955,.967]),y("ball",c===1?"#9d5257":"#e98c82",G*.61,4.275,.73,.132,.064,.053),C(S,[G*.66,5.36,.65],[G*1.063,5.12,.27],[G*.865,4.24,.59]),C(S,[G*.66,5.36,.65],[G*.865,4.24,.59],[G*.73,4.81,.76]),o){for(let $=0;$<3;$++){let it=4.23+p+$*.26;r.tri([G*.69,it,.17],[G*1.64,it+.29+$*.21,-.36],[G*.71,it+.39,0],"#ff945b"),y("ball",Ee,G*.57,4.36+$*.12,.64,.057,.042,.047)}y("ball",An,G*.84,4.09,0,.13,.23,.13),r.tri([0,2+p,-2.1],[G*1.05,2.4+p,-3.18],[0,2.06+p,-2.93],d)}(h||l||a)&&y("ball",An,G*.89,3.55,0,.42,.29,.51)}if(!l&&!h){C("#6e293b",[-.17,4.134,.925],[0,4.085-O%3*.074,.924],[.17,4.147,.925]),O%3&&C("#ff8984",[-.091,4.079,.931],[0,4.089-O%3*.065,.933],[.091,4.079,.931]);for(let G=-2;G<=2;G++){let $=G*.345;N($,5.46,1.017-$*$*.57,O===2?.255:-.16+.04*G,-.53+.14*rn(G+O),.066,.29)}}if(n==="plume"){for(let G of[-1,1])for(let $=0;$<5;$++){let it=G*(1.4+$*.35),lt=4.6-$*.44;r.bar($%2?Ee:"#8acce9",[G*.44,3.21,-.63],[it,lt,-1.73],.26),r.tri([G*.44,3.21,-.63],[it,lt,-1.73],[it+G*.23,lt+.79,-1.98],Ee)}y("cylinder",An,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let G of[-1,1]){r.bar(ii,[G*.49,5,0],[G*.91,6.92,-.14],.14),r.bar(ii,[G*.75,6.09,0],[G*1.54,6.45,0],.11);for(let[$,it]of[[.91,6.92],[1.54,6.45],[.48,5.93]])y("round",e.cold?Ee:"#80bf53",G*$,it,0,.43,.34,.41);y("ball","#fec451",G*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let G=-2;G<=2;G++)y("cone",G%2?"#55f1ed":"#c38bff",G*.38,5.86-.17*Math.abs(G),0,.34,2.1-.3*Math.abs(G),.34);for(let G of[-1,1])y("cliff","#6386b6",G*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){y("round",Ee,0,5.38,0,1.77,.31,1.61),y("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let G=0;G<8;G++)y("ball",Ee,1.37*Ke(G*.785),6.16,1.22*rn(G*.785),.24,.17,.24)}else if(o)y("cone","#ed6345",0,5.65,0,.43,1.37,.65),y("ball",d,0,2.16,-1.38,.49,.51,1.37);else if(h||l)if(y("round",u,0,3.99,.66,.79,.62,.47),y("ball",d,0,4.26,.97,.23,.17,.19),y("cliff",l?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),y("cylinder",An,0,5.17,0,1.12,.15,1.08),h)for(let G of[-1,1])y("cone",Ee,G*.85,5.83,0,.24,1.26,.24);else y("ball","#ffdd59",0,5.49,1,.28,.27,.16);else e.cold?(y("round",M,0,5.56,-.13,1.14,.72,1.05),y("ball",Ee,0,6.22,-.13,.32,.35,.31),y("cylinder",Ee,0,5.23,0,1.17,.24,1.15)):(t%2||e.dry)&&(y("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),y("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),y("cylinder",M,0,5.41,0,1.18,.16,1.18));a&&(r.part("round",g,0,2.78,-1.46,1.06,1.08,2.43),r.part("ball",g,0,2.79,-3,1.04,1.14,1.2),r.part("cliff",f,0,3.25,-1.58,1.16,1,1.18),r.part("cylinder",An,0,3.49,-1.58,1.17,.12,1.18),r.bar(u,[0,3.06,-3.66],[0,1.23,-4.78],.38));let E=Array(r.p.length).fill(0);for(let G=F;G<q;G+=3)E[G]=3,E[G+1]=4.54+p;function z(G,$,it){for(;E.length<r.p.length;)E.push(G,$,it)}for(let G of[-1,1]){for(let lt of a?[0,-3]:[0]){let P=G*(a?.64:.4*x);_(a?g:_o,[P,m,lt],[P,.31,lt],a?.28:.265),a||(_(ii,[P,.2,lt],[P,.79,lt],.316),r.part("ball",D,P,.79,lt,.346,.097,.351)),r.part("ball",a?_o:ii,P,.24,lt+.1,.36,.28,.52),a&&r.part("ball",Ee,P,.68,lt,.3,.32,.32),z(lt?-G:G,m,lt)}let $=-G*x,it=3.57+p;r.part("ball",M,$*.84,it-.24,0,.406,.408,.416),_(M,[$*.81,it-.17,0],[$*1.13,it-v*.72,0],.31),r.part("ball",D,$*1.11,it-v*.7,0,.38,.151,.362),_(d,[$*1.13,it-v*.72,0],[$*1.15,it-v,.2],.235),r.part("ball",e.cold?b:d,$*1.15,it-v,.2,.302,.357,.289),z(G,it,0)}let V=r.finish(),Y=V.material.clone(),W={value:0},Z={value:0};return V.geometry.setAttribute("hinge",new le(E,3)),Y.onBeforeCompile=G=>{G.uniforms.stride=W,G.uniforms.blink=Z,G.vertexShader=`attribute vec3 hinge; uniform float stride,blink;
`+G.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float a=hinge.x>2.?0.:hinge.x*stride;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
   if(hinge.x>2.) transformed.y=mix(transformed.y,hinge.y,blink);
  `)},V.material=Y,V.castShadow=!1,s.add(V),s.userData.stride=W,s.userData.blink=Z,s.scale.setScalar((.88+.048*(t%4))*(h?2.13:l?.69:a?1.18:1)),s}function Vg(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Cs(i)==="giant"?.5:1)))}function Kh(i,t,e){let n=[],s,r;return(a,o,l,h)=>{let c=o?.districts.find(u=>["town","port","capital","farm","ward"].includes(u.kind)&&Og(l-o.x-u.x,h-o.y-u.z)<(u.kind==="capital"?255:174));if(c&&s!==o){for(let u of n)i.remove(u),u.children[0].geometry.dispose(),u.children[0].material.dispose();s=o,r=Cs(o)==="giant",n=[]}let d=c?Vg(o,c):0;for(;n.length<d;){let u=Bg(t,n.length,o,Cs(o));n.push(u),i.add(u)}for(let[u,f]of n.entries()){if(f.visible=u<d,!f.visible)continue;let g=c.kind==="ward",x=c.kind==="farm",m=c.kind==="capital",p=g?c.end/2-3:x?44:m?94:u<6?45:c.kind==="port"?54:62,v=a*4.1/p+u*2.4+1.02,y=(r?3:4)*rn(v),_=p*Ke(v),M=m?u%3!==0:!x&&!g&&u%2,b=c.x+(M?_:y),S=c.z+(M?y:_);g&&([b,S]=c.point(p+6+_,y)),m&&(M?S+=u%3===1?-24:104:S+=43),x&&(S+=21);let D=Ke(5.2*a/f.scale.x+u)*(.11+.37*Math.abs(rn(v)));f.position.set(o.x+b,e(o,b,S)+.14,o.y+S),f.rotation.y=M?Math.atan2(p*rn(v),-4*Ke(v)):Math.atan2(-4*Ke(v),p*rn(v))+(g?Math.atan2(c.dx,c.dz):0),f.children[0].position.y=.075*Math.abs(D),f.userData.stride.value=D,f.userData.blink.value=Math.max(0,.95-Math.abs((a+u*1.37)%(3.36+.31*(u%5))-2.24)*11),f.scale.y=f.scale.x*(1+.012*rn(4*a+u))}}}var{sin:on,cos:Cn,hypot:Hg,PI:Qh}=Math;function tf(i,t,e){function n(v){let y=new t,_=v?"#172238":"#407599",M="#e1fdff";y.part("round",_,0,0,0,1.12,1,3),y.part("round",M,0,-.41,.55,.92,.67,2.43),v||y.part("ball",_,0,-.17,2.99,.49,.29,.86),y.part("ball",_,0,0,-2.47,.59,.48,1.85),y.tri([0,.9,.55],[0,v?3:1.87,-1.14],[0,.71,-1.28],_);for(let b of[-1,1])y.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],_),y.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],_),y.part("ball",v?M:"#142336",b*.87,.16,1.77,.105,v?.27:.09,v?.53:.13);return y.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let v of[-1,1])r.tri([0,0,.45],[v*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,v*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let v of[-1,1]){for(let y=-1;y<=1;y++)l.bar("#cd361c",[v*.42,.34,y*.24],[v*1.22,0,y*.53],.094);l.part("ball","#ff7431",v*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",v*.25,.74,.31,.11,.15,.11)}let h=l.finish();function c(v){let y=new me,_=["#ff9930","#66edf7","#36253c"][v];for(let M of[-1,1]){let b=new t,S=[.66,.98,1.67][v];b.tri([0,0,.34],[M*S,0,.64],[M*S*.7,0,-.22],_),b.tri([0,0,.36],[M*S*.71,0,-.22],[0,0,-.62],_),b.tri([0,0,.34],[M*S,0,.64],[M*S*.92,0,.83],v===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,v===1?.81:.44),y.add(b.finish())}return y}let d=[c(0),c(1),c(2)],u=[...s,...o,h,...d];for(let v of u)i.add(v),v.visible=!1;let f,g,x,m,p;return(v,y,_,M,b,S,D)=>{for(let F of u)F.visible=!1;if(y?.type==="ridge")return;let w=Hg(_-f,M-g);if((y!==x||f===void 0||w>(y?48:168))&&(p=v,f=_,g=M,x=y,m=S),!y){if(D<220)return;let F=7*Math.max(0,1-(v-p)*2,((w||0)-96)/60),q=Cn(f*8e-4+g*4e-4)>.32;for(let[E,z]of o.entries()){let V=(v+f*.003+g*.005+100)%8.3-E*.107;if(V>1.28||V<0)continue;let Y=23+9*V+E*.8,W=9+6*on(E*2.3),Z=9.6*V*(1.28-V)-.37-F;z.visible=Z>-.64,z.position.set(f+Y*Cn(m)-W*on(m),Z,g+Y*on(m)+W*Cn(m)),z.rotation.set(-Math.atan2(9.6*(1.28-2*V),9),Qh/2-m,0,"YXZ")}for(let E=0;E<3;E++){if(E===2?!q:E<2&&q)continue;let z=s[E],V=v*(E===2?.64:1.34)+E*.49,Y=34+25*on(V*.51)+E*5,W=18*Cn(V*.51)-E*7,Z=on(V)*(E===2?2.7:3.64)-F;Z<-.95||(z.position.set(f+Y*Cn(m)-W*on(m),Z,g+Y*on(m)+W*Cn(m)),z.rotation.set(-.55*Cn(V),Qh/2-m+Math.atan2(18*on(V*.51),25*Cn(V*.51)),0,"YXZ"),z.visible=!0)}return}let T=f-y.x,C=g-y.y;if(coastDistance(y,T,C)<36){let F=T+5*Cn(v*.81),q=C+5*on(v*.63);coastDistance(y,F,q)>2&&!quay(y,F,q)&&!y.cold&&(h.visible=!0,h.position.set(y.x+F,e(y,F,q),y.y+q));return}if(y.cold)return;let R=b>.47?2:y.wet?1:0,U=v*(R===2?1.28:.71),H=d[R],A=T+10*on(U),N=C+7*Cn(U*.71);H.position.set(y.x+A,e(y,A,N)+(R===2?11:2.5)+on(U*2),y.y+N),H.visible=!0,H.rotation.y=Math.atan2(10*Cn(U),-4.97*on(U*.71)),H.children[0].rotation.z=.83*on(v*(R===1?36:13)),H.children[1].rotation.z=-H.children[0].rotation.z}}var Gg={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Qe="#201d32",Me="#fff1cb",ef="#ffb436",{sin:Pe,cos:Rn,hypot:nr,PI:sf}=Math;function nf(i,t,e){let[n,s]=t.split(":"),r="#"+s,a=(...m)=>m.includes(n),o=new me,l=new i,h=[new i,new i],c=(m,...p)=>l.part("ball",m,...p),d=(m,...p)=>l.part("round",m,...p),u=(...m)=>l.bar(...m);if(o.name=n,e){let m=a("ibis","crane","heron"),p=a("hornbill","macaw","puffin"),v=m?1.8:.69,y=a("glowmoth"),_=y?"#6fffe0":a("macaw","jay","roller")?"#1648a0":a("eagle","owl","pigeon")?Me:Qe;d(r,0,0,0,.95,.39,.41),c(Me,.19,-.15,0,.72,.29,.36),u(r,[.34,0,0],[v,.31,0],.16),c(r,v,.31,0,.39,.36,.35),y||c(p?ef:m?"#e34928":Qe,v+.44,.26,0,m||p?.57:.27,p?.29:.11,.15),c(a("macaw")?"#277fe6":r,-.96,0,0,.65,.13,.39);for(let M of[-1,1]){y&&u(Qe,[v,.48,0],[1.17,.97,.42*M],.027),c(Me,v+.12,.39,.28*M,.21,.17,.09),c(Qe,v+.14,.39,.34*M,.106,.124,.083),c("#ffffff",v+.18,.43,.41*M,.039,.039,.03),m&&u(Qe,[-.44,0,.12*M],[-2.1,-.13,.13*M],.045);let b=h[+(M>0)],S=[.46,0,0],D=[-.75,0,0],w=[.25,.25,1.45*M],T=[-.94,.18,1.52*M],C=[-.5,.04,2.65*M];if(y){for(let O of[-1,1])b.part("round",_,O*.67,.05,M*1.16,.89,.13,O>0?1.39:1.07),b.part("ball","#155c80",O*.77,.07,M*1.58,.57,.16,.62),b.part("ball",Me,O*.75,.08,M*1.55,.34,.18,.38);continue}b.tri(S,D,w,r),b.tri(D,T,w,a("macaw")?ef:r),b.tri(w,T,C,_);for(let O=0;O<6;O++){let R=[-.16-O*.13,.21,M*1.38],U=[-.48-O*.24,.02,M*(2.84-O*.23)],H=[U[0]+.08,.12,U[2]-M*.32];b.tri(R,[R[0]+.29,.24,M*1.53],H,_),b.tri(R,H,U,O%2?_:r),b.tri(R,U,[H[0]-.31,.09,H[2]],_)}}o.scale.setScalar(a("condor","eagle","vulture")?1.33:a("robin","swallow","honeycreeper")?.64:.93)}else{let m=a("elephant","mammoth"),p=a("shellback","pangolin","monitor","tortoise","gecko"),v=a("sheep","alpaca","poodle"),y=a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),_=p?.42:y?1.93:1.29,M=_+(y?1.33:p?.14:.56),b=y?1.38:1.14,S=a("sunhare","snowhare","redpanda")?.63:m?1.52:a("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:a("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;o.scale.setScalar(S);let D=a("panda","fox","raccoon","horse","yak")?Qe:r,w=a("deer","gazelle","elk","fox","cat","coyote"),T=y||a("goat","ibex","longhorn","sheep","bison","yak","muskox"),C=p?.76:1,O=p?.45:m||v?1.03:w?.66:.83;d(r,0,_,0,1.48,O,.79),(w||a("hare","dog","redpanda","raccoon","snowhare","sunhare"))&&(d(Me,.16,_-O*.49,0,1.09,O*.61,.64),c(Me,b-.14,M-.49,0,.42,.56,.49)),u(r,[.61,_,0],[b,M,0],y?.42:.52),d(r,b,M,0,.73,.69*C,.68),c(a("lion","fox","cat","dog","horse","panda","llama")?Me:r,b+.48,M-.17,0,.48,.35,.44),m||c(Qe,b+.87,M-.11,0,.14,.13,.23);for(let R of[-1,1]){for(let H of[-1,1]){let A=h[+(R*H>0)],N=H*(p?1.02:.82),F=R*(p?.66:.39),q=N+(H<0?-.13:.08),E=p?.15:m?.32:y?.13:.2;A.part("ball",D,N,_*.74,F,E*1.75,_*.48,E*1.5),A.bar(D,[q,_*.64,F],[N,.13,F],E),T&&!p&&A.part("ball",Me,N,.31,F,E*1.19,.19,E*1.19),A.part("ball",Qe,N+.05,.13,F,m?.33:.24,.16,m?.34:.2)}a("raccoon","panda","badger")&&c(Qe,b+.27,M+.09,R*.49,.31,.26,.18);let U=a("fox","cat","lion","monitor","gecko")?"#ee9d2e":a("snowhare","dog","redpanda")?"#4abfc3":"#b76b36";if(c(Qe,b+.43,M+.11,R*.52,.17,.215,.148),c(U,b+.49,M+.08,R*.599,.118,.154,.085),c(Qe,b+.51,M+.12,R*.619,.09,.13,.079),c("#ffffff",b+.568,M+.183,R*.676,.055,.055,.046),!p&&!m&&(c(Me,b+.39,M-.112,R*.504,.224,.115,.122),l.tri([b+.65,M-.095,R*.525],[b+.12,M-.01,R*.627],[b+.26,M-.21,R*.638],Me)),m)c(r,.78,M,R*.62,.52,.75,.34),u(Me,[1.48,M-.28,R*.41],[2.38,M-.64,R*.52],.12),u(Me,[2.38,M-.64,R*.52],[2.67,M-.36,R*.56],.08);else if(!p)if(a("fox","cat","dog","coyote","horse","donkey","hare")){let H=a("hare")?1.25:a("donkey")?.86:.62,A=[b-.19,M+.38+H*.89,R*.56],N=[b+.1,M+.46,R*.18],F=[b+.05,M+.37,R*.61],q=[b-.38,M+.36,R*.37];l.tri(N,F,A,r),l.tri(F,q,A,D),l.tri(q,N,A,r),l.tri([b+.11,M+.52,R*.27],[b+.09,M+.47,R*.54],[b-.098,M+.38+H*.69,R*.515],"#ee927e")}else c(D,b-.23,M+.48,R*.42,.24,.25,.23);if(a("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let H=a("longhorn","yak","muskox","bison"),A=[b-.38,M+(H?.62:1.38),R*(H?1.63:.67)];if(u(Me,[b,M+.26,R*.36],A,.12),(H||a("deer","elk"))&&u(Me,A,[b-.16,A[1]+.52,A[2]+R*.18],.074),a("deer","elk"))for(let N=0;N<2;N++)u(Me,[b-.18,M+.81+N*.27,R*.54],[b+.21,M+1.19+N*.31,R*.65],.074)}if(a("gazelle","deer","longhorn","gecko","monitor","boar"))for(let H=0;H<4;H++)c(Me,H*.46-.75,_+.2*(H%2),R*.7,.15,.13,.1)}if(m&&(u(r,[1.7,M,0],[2,.36,0],.25),u(r,[2,.36,0],[2.49,.47,0],.19)),a("sunhare","snowhare")){for(let R of[-1,1])c(r,b-.13,M+.97,R*.38,.25,.86,.24),c("#fba083",b+.02,M+1,R*.38,.14,.69,.15);c(Me,-1.39,_+.27,0,.49,.51,.49)}if(a("pangolin")){for(let R=-3;R<=3;R++)for(let U of[-1,0,1])l.part("cone",R%2?"#945939":"#d89349",R*.38,_+.77-U*U*.28,U*.51,.42,.82,.46);u(r,[-1,_,0],[-2.8,.38,0],.39)}if(a("glowmoth"))for(let R of[-1,1])c("#30cfbe",.22,.39,R*.87,.93,.19,.89),c("#fff68c",.28,.53,R*1.09,.34,.1,.35),u(Qe,[.83,.53,0],[1.44,1.13,.45*R],.05);if(a("redpanda")){for(let R of[-1,1])c(Me,b+.21,M+.28,R*.54,.27,.18,.16);for(let R=0;R<7;R++)c(R%2?Me:r,-1.34-R*.27,_+.13*R,0,.39,.37,.37)}if(a("shellback")){c("#008377",-.15,_+.39,0,1.29,.91,.89);for(let R=-1;R<=1;R++)l.part("cone","#ffb47d",R*.5,_+1.29,0,.23,.81,.27)}if(v)for(let R=-1;R<=1;R++)c(r,R*.69,_+.43,0,.74,.76,.91);if(a("camel","bison","yak","muskox")&&c(r,a("camel")?-.2:.58,_+.59,0,.82,.83,.74),a("lion")){d("#84391f",.72,M,0,.51,.99,.99);for(let R=0;R<12;R++){let U=R*sf/6;l.tri([1,M+.61*Rn(U-.42),.61*Pe(U-.42)],[1,M+.61*Rn(U+.42),.61*Pe(U+.42)],[.48,M+1.28*Rn(U),1.28*Pe(U)],R%2?"#c25a24":"#89341e")}}if(a("tortoise")){d("#754123",-.17,_+.18,0,1.28,.73,.99);for(let R of[-1,1])for(let U=-1;U<=1;U++)c("#cc943d",U*.61-.19,_+.67-.15*U*U,R*.46,.36,.18,.32)}if(a("horse","donkey")&&u(Qe,[.24,_+.55,0],[1,M+.36,0],.28),a("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let R=p?.22:a("horse","donkey")?.54:_+1.02;for(let U=0;U<6;U++){let H=a("raccoon")&&U%2?Qe:a("fox")&&U>3?Me:a("horse","donkey")?D:r,A=a("fox","raccoon")?.21+.21*Pe(U*.6):.19;c(H,-1.18-U*.25,_+(R-_)*U/5-.31*Pe(U*.63),.17*Pe(U*.7),.35,A,A)}}}o.add(l.finish(),h[0].finish(),h[1].finish());let f=o.children[0].material.clone();for(let m of o.children)m.material=f;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++)g.part("cone","#ffdf99",m*.46,.52,0,.18,1.2-.25*Math.abs(m),.17);let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:a("monitor","tortoise","gecko")?.81:a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,o.add(x),o.userData.base=o.scale.x,o}function rf(i,t,e,n){let s,r=[],a,o=[],l,h;function c(g){for(let x of r){t.remove(x),x.children[0].material.dispose(),x.children[3].material.dispose();for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?Gg[g.culture].split(" ").map((x,m)=>nf(i,x,m===2)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let p=nf(i,x,x.startsWith("glowmoth"));p.userData.base*=m,r.push(p)}}for(let x of r)x.visible=!1,t.add(x)}function d(g,x,m){l=x,h=m;let p=Math.round(x/384)*384,v=Math.round(m/384)*384,y=155,_=!1;for(let S of g.districts){let D=nr(x-S.x,m-S.z);D<y&&(p=S.x,v=S.z,y=D,_=S.kind==="town")}if(!_&&y===155&&(nr(p-x,v-m)>155||g.sites.some(S=>nr(p-S.x,v-S.z)<305))){a="empty",o=[];return}let M=p+","+v;if(M===a)return;a=M,o=[];let b=n.get(g)?.blocks||[];for(let S of[-1,1])for(let[D,w]of[[8,S<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let T=p+D*S,C=v+w;if(coastDistance(g,T,C)<10||b.some(([R,U,H])=>(R-T)**2+(U-C)**2<(H+5.5)**2))continue;let O=e(g,T,C);if(!(Math.abs(O-e(g,T+3,C+3))>1.7||Math.abs(O-e(g,T-3,C-3))>1.7)){o[+(S>0)]=[T,C];break}}o[2]=[p,v,_];for(let[S,D]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let w=p+S,T=v+D;if(!(coastDistance(g,w,T)<17||b.some(([C,O,R])=>nr(C-w,O-T)<R+10))&&!(Math.abs(e(g,w+5,T)-e(g,w-5,T))>3)){o[3]=[w,T],o[4]=[w+4,T+2];break}}}let u=0,f;return(g,x,m,p,v=er)=>{u+=Math.min(.25,Math.max(0,g-(f??g)))*v.speed,f=g;let y=u,_=x?.culture?x:null;if(_!==s&&c(_),!_)return;let M=m-_.x,b=p-_.y;(!a||nr(l-M,h-b)>12)&&d(_,M,b);for(let S=0;S<r.length;S++){let D=r[S],w=o[S];if(D.visible=!!w,!w)continue;let[T,C]=w,[O,R,U,H]=D.children,{dark:A,magic:N,play:F,power:q}=v,E=.5+.5*Pe(2*y+S),z=O.material;if(z.color.setRGB(1,1,1).lerp(v.stone,q*.61),z.emissive&&z.emissive.copy(v.glow).multiplyScalar((.018+.058*E)*q),H.visible=q>.07,H.scale.setScalar(q*(.86+.17*E)),H.material.emissive&&H.material.emissive.copy(v.glow).multiplyScalar(.46+.54*E),D.scale.set(1+F*.21,1+A*.41+F*.12*Pe(y*6),1+F*.21).multiplyScalar(D.userData.base),S===2||D.name==="glowmoth"){let V=y*.38+_.id+S,Y=S>2?4:w[2]?6:22,W=T+Y*Pe(V),Z=C+(S>2?4:22)*Rn(V);D.position.set(_.x+W,e(_,W,Z)+(S>2?4:w[2]?10:32)+2*Pe(2*V),_.y+Z),D.rotation.set(.16,Math.atan2(22*Pe(V),Y*Rn(V)),.04*Rn(V),"YXZ"),R.rotation.x=Pe(7*y)*(.44+.29*Rn(V*3)),U.rotation.x=-R.rotation.x}else{let V=y*(S?.53:.42)+(S>2?S*.3:S*sf)+_.id*.5,Y=T+1.84*Pe(V),W=C+2.53*Rn(V),Z=Pe(y*(S?6:5)+S);D.position.set(_.x+Y,e(_,Y,W),_.y+W),D.rotation.y=Math.atan2(2.53*Pe(V),1.84*Rn(V)),D.position.y+=N*(.46+.42*Pe(y*3+S))+F*Math.abs(Z)*.74,O.position.y=.056*Z*Z,O.rotation.z=.047*Pe(2*V),R.position.x=.18*Z,U.position.x=-R.position.x,R.position.y=.13*Math.max(0,Rn(y*(S?6:5)+S)),U.position.y=.13*Math.max(0,-Rn(y*(S?6:5)+S))}}}}function of(i,t,e,n,s,r,a,o){let{x:l,z:h}=e,c=e.kind==="capital",d=["forest","pine","snow","crystal"].includes(t.type),u=["han","edo"].includes(t.culture),f=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[g,x,m,p,v]=Fn(t),y="#ffbd40",_="#774434",M="#384157",b=(H,A)=>n(l+H,h+A),S=(H,A,N,F,q,E,z)=>i.part("box",H,l+A,N,h+F,q,E,z),D=(H,A,N)=>i.blocks.push([l+H,h+A,N]),w=(H,A,N,F,q,E)=>i.part("cylinder",H,l+A,N,h+F,q,E,q);function T(H,A,N){w(_,H,A+5,N,.28,12),i.tri([l+H,A+11,h+N],[l+H+11,A+9,h+N+2],[l+H,A+5,h+N],"#e43528")}if(e.kind==="port"){a(i,t,l,h,n,s,r),r&&o(i,l,h,n,t);let H=e.shore-h,A=e.sign;S(_,0,1.85,H+26*A,14,1,100);for(let N=-24;N<76;N+=2){let F=H+A*N;if(r&&S(N%4?"#ba814c":"#cf9359",0,2.39,F+1*A,14,.12,1.92),N%12===0)for(let q of[-1,1])w(_,6.8*q,0,F,.73,8),r&&w("#f7d392",6.8*q,3.4,F,.81,.72)}for(let N of[-1,1]){let F=N*24,q=A*86,E=b(F,q);je(i,t,l+F,E,h+q,-N*Math.PI/2,1.08,r,!1,"shed"),D(F,q,12);for(let z=0;z<4;z++){let V=N*(12+5*(z%2)),Y=(101+5*Math.floor(z/2))*A;S("#ce8842",V,b(V,Y)+1.8,Y,4,4,4),S(_,V,b(V,Y)+2,Y,4.2,.5,4.2)}T(N*6,4,H+A*72)}return}if(e.kind==="farm"){let H=b(0,-45);je(i,t,l,H,h-45,0,1.36,r,!1,"shed"),D(0,-45,17);for(let A of[-1,1]){for(let N=0;N<5;N++){let F=A*(17+N*13);S(d?"#935933":"#ae733f",F,b(F,23)+.08,23,11,.3,96);for(let q=0;q<7;q++){let E=q*14-20,z=b(F,E);if(w(_,F,z+3,E,.85,8),i.part(d?"cone":"ball",d?"#235b49":t.dry?"#71973a":"#5f9c31",l+F,z+8,h+E,5,d?17:5,5),r&&!d)for(let V=-1;V<=1;V++)i.part("ball","#ff7531",l+F+V*2,z+7,h+E+4,.88,.88,.88)}}for(let N of[1,3])S(_,A*44,b(0,75)+N,75,68,.5,.7);for(let N=0;N<=6;N++)S(_,A*(10+N*11),b(0,75)+1.9,75,1,4,1)}return}let C=b(0,0);function O(H,A,N,F){let q=b(H,A);if(w(g,H,q+N/2-2,A,F,N+5),D(H,A,F+.7),w(x,H,q+N,A,F*1.1,3),i.part(f?"round":u?"roof":"cone",m,l+H,q+N+(f?2:F),h+A,F*1.29,F*(f?1.22:2.3),F*1.29),r)for(let E=0;E<8;E++){let z=E*Math.PI/4;i.part("box",M,l+H+Math.sin(z)*F,q+N-7,h+A+Math.cos(z)*F,1.7,6,.75,z)}T(H,q+N+F*(f?1.18:1.88),A)}let R=c?-104:-30,U=c?2.5:1.82;if(je(i,t,l,b(0,R),h+R,0,U,r,!0),D(0,R,U*10.5),c){for(let H of[-1,1])O(H*43,R,46,11);for(let H of[-1,1]){for(let A of[-24,104]){let N=H*98;a(i,t,l+N,h+A,n,s,r),r&&o(i,l+N,h+A,n,t)}S(g,H*187,C+12,0,8,25,374),S(g,H*100,C+12,187,174,25,8),S(g,H*94,C+12,-187,188,25,8);for(let A=-180;A<=180;A+=8)if(D(H*187,A,6),D(A,-187,6),Math.abs(A)>13&&D(A,187,6),S(x,H*187,C+26,A,9,5,4),H>0)for(let N of[-187,187])S(x,A,C+26,N,4,5,9);for(let A of[-187,187])O(H*187,A,42,13);O(H*22,187,39,12)}if(r)for(let H of[-1,1]){for(let A of[4,21,23])S(x,H*105,C+A,191.1,153,A===21?.64:1.31,.94),S(x,H*191.1,C+A,0,.94,A===21?.64:1.31,362);for(let A=0;A<4;A++){let N=H*(48+A*36);S(x,N,C+10,191,4.7,26,3.5),S(m,N,C+22,191,6,1.38,4.52),S(p,N,C+16,192.95,2.76,9,.46),i.tri([l+N-1.38,C+11.5,h+193.2],[l+N,C+8.44,h+193.2],[l+N+1.38,C+11.5,h+193.2],p);for(let F of[-1,1])i.tri([l+N,C+18,h+193.4],[l+N+F,C+15,h+193.4],[l+N,C+12,h+193.4],F>0?y:v)}}S(p,0,C+24,187,33,14,10),S(y,0,C+25,192,6,7,1)}else for(let H of[-1,1])for(let A=0;A<6;A++){let N=H*26,F=A*12+6;S("#316538",N,b(N,F)+1.6,F,6,3.5,12),i.part("ball","#639642",l+N,b(N,F)+4,h+F,3,4,3)}}var{PI:We,sin:oe,cos:an}=Math,yi=2*We,te="#ffbe3f",bi="#fff2a3",De="#121733",In="#1d4265",Bc="#f32c23",Xe="#6a3026",ki="#a1502e",vo="#197d85",Wg="#fff1c7";function Le(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Vc(i,t,e){for(let n=0;n<8;n++){let s=n*We/4,r=(a,o)=>t(oe(a)*e*o,an(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),bi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),te)}}function af(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let h=0;h<s.count;h++){let c=r[h*3],d=r[h*3+1],u=r[h*3+2],f=e?-c/6:(-.58-u)/3,g=oe(l-6*f)*f;e?s.setXYZ(h,c,d+.24*g,u+.73*g):s.setXYZ(h,c+.38*g,d+.23*g+(o?.7:0)*f,u)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function cf(i,t){let e=new t.Group,n=[],s=[],r=[],a=new i,o=new i,l=new i,h=new i,c="#ffb888",d="#d36b55",u="#221b38",f="#493254",g="#956080",x="#15244a",m="#147a8c",p="#40dfd3",v="#d51a40",y="#8d183e",_="#ffefd4";function M(A,N,F=10){let q=([E,z,V,Y],W)=>[z*oe(W*yi/F),E,Y+V*an(W*yi/F)];for(let E=1;E<N.length;E++)for(let z=0;z<F;z++){let V=N[E-1],Y=N[E];Le(A,q(V,z),q(V,z+1),q(Y,z+1),q(Y,z),V[4])}}function b(A,N,F,q,E){let z=A.finish();return z.position.set(F,q,E),N.add(z),z}M(a,[[2.43,0,0,0,x],[2.64,.61,.43,0,x],[3,.56,.39,0,In],[3.27,.51,.38,0,x],[4.13,.72,.46,0,In],[4.48,.79,.39,0,x],[4.6,.31,.27,0,c],[5,.26,.26,0]],12);for(let A of[-1,1]){a.tri([0,3.38,.45],[A*.44,4.49,.4],[0,4.5,.5],_),a.tri([0,3.38,.45],[A*.66,4.11,.3],[A*.44,4.49,.4],m),a.bar(te,[0,3.38,.46],[A*.44,4.49,.41],.034),a.part("round",m,A*.74,4.35,0,.36,.23,.38),a.part("ball",te,A*.74,4.45,.02,.35,.15,.39);for(let V=0;V<3;V++)a.part("ball",te,A*(.18+.09*V),3.49+.2*V,.425,.059,.064,.052);for(let V=-3;V<=3;V++){let Y=V*.46,W=(Z,G)=>[A*(.74+.356*an(Z)),4.4-G,.38*oe(Z)];a.tri(W(Y-.23,0),W(Y+.23,0),W(Y,.34+.04*an(V*We)),V%2?te:bi)}let N=new i,F=new i,q=new i;M(N,[[-1.49,.19,.19,.04,De],[-1.18,.24,.24,.04,In],[-.61,.3,.33,0,x],[-.23,.32,.33,0,De],[.11,.22,.22,0]]),M(F,[[-1.37,.22,.23,0,Xe],[-.94,.2,.22,0,Xe],[-.47,.28,.27,-.02,ki],[-.42,.3,.28,-.02,te],[-.34,.31,.29,-.02,Xe],[-.22,.33,.32,-.02,De],[-.19,.22,.21,0,x],[.09,.2,.19,0]]),F.part("round",Xe,0,-1.27,.14,.279,.231,.485),F.part("ball",De,0,-1.415,.14,.31,.113,.53),F.part("box",te,A*.23,-.95,0,.071,.16,.22);let E=b(N,e,A*.32,2.84,0);E.rotation.z=A*.055,n.push(E),r.push(b(F,E,0,-1.32,.04)),M(q,[[-1.78,.146,.15,.23,De],[-1.71,.19,.18,.22,te],[-1.63,.214,.2,.21,m],[-1.36,.25,.23,.12,te],[-1.3,.26,.25,.11,x],[-.94,.193,.2,0,In],[-.49,.269,.28,0,x],[-.19,.315,.32,0,In],[.02,.278,.28,0,x],[.16,.15,.17,0]]),q.part("round",Xe,0,-1.89,.24,.218,.274,.215),q.part("ball",c,0,-2.04,.32,.18,.16,.197),q.part("ball",c,-A*.13,-1.86,.44,.092,.18,.107);let z=b(q,e,A*.765,4.31,0);z.rotation.z=A*.156,s.push(z)}M(a,[[2.79,.65,.48,0,y],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Xe],[3.38,.6,.46,0,te],[3.42,.56,.44,0]]),a.part("box",te,.05,3.265,.5,.48,.27,.084),a.part("box",Xe,.05,3.265,.56,.31,.132,.06),a.bar(Xe,[-.57,4.41,-.39],[.52,3.15,-.41],.105),a.part("box",Xe,.55,2.99,-.39,.53,.54,.35,-.36),a.part("box",ki,.55,3.12,-.41,.56,.29,.4,-.36),a.part("ball",te,.61,3.06,-.61,.076,.08,.053),M(a,[[4.27,.49,.51,0,y],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,y],[4.71,.25,.24,0]]),a.part("ball",v,.46,4.57,-.49,.3,.28,.27),a.part("ball",x,-.26,4.48,.59,.26,.245,.13),Vc(a,(A,N)=>[A-.26,N+4.48,.74],.225);let S=A=>[-.87+.96*A,2.68+1.096*A,-.565-.057*A];for(let[A,N,F,q]of[[0,1,.169,Xe],[0,.1,.192,te],[.8,.85,.19,te],[.92,1,.192,te],[1,1.11,.131,_],[1.11,1.16,.132,bi]])a.bar(q,S(A),S(N),F);a.part("ball",v,-.435,3.16,-.725,.111,.109,.05);let D=b(a,e,0,0,0);M(o,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,c],[.41,.638,.568,.16,c],[.8,.765,.702,.07,c],[1.19,.739,.72,.02,c],[1.5,.55,.5,0,u],[1.66,0,0,0]],16),o.part("round",u,0,.964,-.191,.84,.911,.78);let w=(A,N,F=0)=>[A,N,.783-.58*A*A+F];for(let A of[-1,1]){o.part("ball",c,A*.716,.61,.047,.15,.215,.15),o.part("ball",te,A*.79,.437,.12,.088,.096,.086),o.part("cliff",p,A*.79,.28,.12,.065,.21,.072);let N=(q,E,z=0)=>w(A*q,E,z),F=(q,E,z=0)=>N(q,E,z+.021);Le(l,F(.11,-.12),F(.416,-.105),F(.51,.166),F(.153,.137),_);for(let[q,E,z,V,Y,W]of[[De,.292,.018,.044,.143,.188],["#006b77",.292,.005,.076,.125,.16],[p,.292,-.071,.104,.1,.068],[De,.292,.048,.126,.07,.134],["#fffdf1",.256,.114,.164,.045,.046]])l.part("ball",q,...F(E,z,V),Y,W,.035);l.tri(F(.09,.09,.075),F(.48,.213,.08),F(.565,.213,.052),De),l.bar(De,F(.133,.121,.078),F(.47,.166,.081),.033),o.tri(N(.107,.992,.028),N(.49,1.095,.027),N(.235,.982,.046),u),o.tri(N(.369,.551),N(.529,.612,-.027),N(.527,.545,-.024),"#ed866d"),o.tri(N(.401,.555,.016),N(.43,.548,.018),N(.458,.586,.013),_),l.tri(F(.37,-.069,.111),F(.294,-.136,.118),F(.308,-.05,.118),"#adfff6"),l.tri(F(.366,.183,.079),F(.511,.154,.084),F(.533,.251,.056),De),l.tri(F(.328,.109,.171),F(.356,.068,.167),F(.385,.114,.16),_)}o.tri([0,.681,.761],[-.041,.561,.785],[.037,.574,.813],d),o.tri([-.139,.397,.726],[.022,.325,.743],[.167,.415,.722],"#80283b"),o.tri([-.068,.394,.744],[.02,.367,.751],[.136,.409,.741],_);function T(A,N,F,q,E,z){let[V,Y,W]=A,Z=[V+(N[0]-V)*.39+q,Y+(N[1]-Y)*.42,W+(N[2]-W)*.39+E],G=X=>[Z[0]+X*F*E/.22,Z[1],Z[2]-X*F*q/.22],$=G(-1),it=G(1),lt=[Z[0]+q*.43,Z[1],Z[2]+E*.43];o.tri(A,$,lt,z),o.tri(A,lt,it,u),o.tri($,N,lt,u),o.tri(lt,N,it,z),o.tri($,A,it,u),o.tri($,it,N,u);let P=X=>lt.map((tt,at)=>tt+(N[at]-tt)*X+(at===0?q:at===2?E:0)*.046);o.tri($,P(.06),P(.19),g)}for(let A=-5;A<=5;A++){let N=We+A*.324;T([.68*oe(N),1.42,.67*an(N)-.13],[1.02*oe(N+.19),.13+.23*an(A*2),1.05*an(N+.19)-.09],.251,.213*oe(N),.213*an(N),A%3?f:g)}for(let[A,N,F]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])T([A,1.61,.51],[N,F,.86-.88*N*N],.191,.05,.226,f);M(o,[[1.37,.92,.85,0,y],[1.64,.918,.86,0,v],[1.75,.89,.847,0,x],[2.05,.808,.741,0,De],[2.16,.04,.04,0]],14);let C=(A,N,F=0)=>{let q=.5+.5*an(3*A),E=.73+N*(.94-.47*q);return[E*oe(A),1.371+F+.585*N*N*q+.117*oe(A),E*an(A)]};for(let A=0;A<30;A++){let N=yi*A/30,F=yi*(A+1)/30;for(let q of[.5,1])Le(o,C(N,q-.5),C(F,q-.5),C(F,q),C(N,q),q<1?In:De);Le(o,C(N,1),C(F,1),C(F,1,.08),C(N,1,.08),te)}for(let A of[-1,1]){let N=A<0?-1.018:1.209;o.part("round",m,0,1.864,N,.369,.345,.112),Vc(o,(F,q)=>[F,1.864+q,N+A*.128],.348)}for(let A=0;A<30;A++){let N=A*yi/30,F=(A+1)*yi/30;Le(o,C(N,.851,.028),C(F,.851,.028),C(F,.906,.028),C(N,.906,.028),v),A%2===0&&o.tri(C(N,.85,.031),C(F,.85,.031),C((N+F)/2,.72,.031),te)}let O=(A,N)=>[-.69-1.89*A+.206*oe(A*We)+N,1.626+3.19*A-1.97*A*A+N*.887,-.476+.273*oe(A*We)];for(let A=0;A<16;A++){let N=A/16,F=(A+1)/16;o.bar(bi,O(N,0),O(F,0),.025);for(let q of[-1,1]){let E=.393*q*oe(N*We),z=.393*q*oe(F*We);Le(o,O(N,0),O(F,0),O(F,z),O(N,A%3?E:E*.39),A>12?_:q<0?m:p),o.tri(O(N,.16*E),O(F,z),O(F,.71*z),q<0?p:_)}}for(let A=0;A<10;A++){let N=(E,z)=>[-.89-1.47*E+.28*oe(We*E)+z*.4,1.72+.52*E+.44*oe(We*E)+z,-.66-.39*E],F=A/10,q=(A+1)/10;Le(o,N(F,0),N(q,0),N(q,.22*oe(We*q)),N(F,.22*oe(We*F)),A>7?bi:v),o.tri(N(F,0),N(q,0),N(q,-.14*oe(We*q)),te)}let R=b(o,D,0,4.621,0),U=b(l,R,0,.766,0);for(let A of[-1,1]){let N=(q,E)=>[A*(.057+q*(.581+.58*E)+E*.17),2.965-E*(1.59-.36*q),-.59-.54*E+q*q*.616];for(let q=0;q<6;q++){let E=q/6,z=(q+1)/6;for(let[V,Y,W]of[[0,.69,x],[.69,.889,m],[.889,.942,te],[.942,1,De]])Le(h,N(E,V),N(z,V),N(z,Y),N(E,Y),W);h.tri(N(E,.69),N(z,.69),N((E+z)/2,.852),p)}let F=(q,E)=>[.46+q*(A===1?2.44:.85),4.558-.82*q+.16*oe(q*7)+E*(1-q*.36)-(A<0?.47*q:0),-.59-q*(A===1?2.4:2.93)];for(let q=0;q<14;q++){let E=q/14,z=(q+1)/14;Le(h,F(E,-.26),F(E,.26),F(z,.26),F(z,-.26),q===12?te:A===1?v:y),Le(h,F(E,.26),F(E,.31),F(z,.31),F(z,.26),q===12?_:"#ff7151")}}af(e,h,!1);let H=e.userData.tick;return e.userData.tick=(A,N)=>{if(e.visible){H(A,N),U.scale.y=1-.972*Math.max(0,1-Math.abs(A%4.38-3.91)*12),R.rotation.y=(N?.036:.164)*oe(A*1.42),R.rotation.z=.039*oe(A*1.32)+(N?.045*n[0].rotation.x:0),R.rotation.x=N?.038*oe(A*9):.047*oe(A*1.84),D.position.y=.029*oe(A*2.55);for(let F=0;F<2;F++)r[F].rotation.x=N?Math.max(0,n[F].rotation.x)*.52:0}},{group:e,legs:n,arms:s}}function lf(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(c,d,u)=>{let[f,g,x]=s[c];return[d*g*(.62+u*.38),-1.3+u*(x+1.3),f]},a=[Xe,ki,Xe,ki,te,In,In,te];for(let c=0;c<s.length;c++){for(let d of[-1,1])if(c){for(let f=0;f<8;f++)Le(n,r(c-1,d,f/8),r(c,d,f/8),r(c,d,(f+1)/8),r(c-1,d,(f+1)/8),a[f]);let u=(f,g)=>{let x=r(f,d,1);return x[1]+=g,x};n.bar(In,u(c-1,0),u(c-1,1.02),.127),n.bar(ki,u(c-1,1),u(c,1),.145),n.bar(te,u(c-1,.5),u(c,.5),.053)}if(c)Le(n,r(c-1,-1,1),r(c-1,1,1),r(c,1,1),r(c,-1,1),c%2?"#ce8044":"#b96935");else for(let d=0;d<8;d++)Le(n,r(0,-1,d/8),r(0,1,d/8),r(0,1,(d+1)/8),r(0,-1,(d+1)/8),a[d])}n.part("box",In,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",te,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",vo,0,5.93,-6.58,4.02,1.36,3.47);for(let c of[-1,1]){for(let d of[.88,1.71])n.part("box",bi,c*d,4.04,-8.59,.67,1.21,.12),n.part("box",te,c*d,4.03,-8.68,.78,.093,.08),n.part("box",bi,c*2.36,4.05,-7+1.57*(d-1.3),.09,1.14,.84);n.part("box",te,c*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Xe,c*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",c*2.75,6,-7.88,.5,.63,.5),n.part("cone",De,c*2.75,6.57,-7.88,.58,.54,.58),n.bar(te,[0,1.31,-8.75],[c*2.1,2.37,-8.75],.12);for(let d=1;d<6;d++){let[u,f,g]=r(d,c,.75);n.part("round",te,u,f,g,.16,.29,.29),n.part("round",De,u+c*.09,f,g,.14,.2,.2)}}n.part("round",vo,0,2.36,-8.77,.96,.98,.15),Vc(n,(c,d)=>[c,2.36+d,-8.97],.95),n.bar(ki,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",te,0,5.31,10.76,.83,.94,1.6);for(let c of[-1,1]){n.part("ball",De,c*.67,5.56,11.32,.18,.24,.25);for(let d=0;d<3;d++)n.tri([c*.41,5.5,10.31],[c*(2.94-d*.54),7.3-.47*d,8.56-d*.44],[c*.48,4.79,10.45-d*.4],d%2?te:bi)}n.part("cylinder",Xe,0,9.62,0,.25,16.8,.25),n.bar(ki,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let c of[-1,1]){n.bar(Xe,[c*5.02,14.41,0],[c*3.28,2.17,-4.56],.068),n.bar(te,[c*5,14.41,0],[0,16.57,0],.071);for(let d=0;d<8;d++){let u=d/8,f=(d+1)/8,g=p=>[c*3.37*p,15.75-p*13.35,4.86*p],x=g(u),m=g(f);n.bar(De,x,m,.061),n.tri(x,m,[x[0]+c*.44,x[1]-.9,x[2]-.99],d%2?te:Bc)}}let o=(c,d,u=0)=>[c,d,.36+2.34*oe((d-5.44)*We/9)-u];for(let c=0;c<18;c++){let d=5.44+.5*c;for(let[u,f]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let g=c===1||c===16?te:c===0||c===17||u!==-4.21?vo:Wg;Le(n,o(u,d),o(f,d),o(f,d+.5),o(u,d+.5),g)}}let l=(c,d)=>o(d*oe(c),9.95+an(c)*d,.112);for(let c=0;c<32;c++){let d=yi*c/32,u=yi*(c+1)/32;Le(n,l(d,2.09),l(u,2.09),l(u,2.44),l(d,2.44),Bc)}for(let c=0;c<8;c++){let d=c*We/4;for(let u of[-1,1]){let f=(m,p)=>o(m*oe(d)+p*an(d),9.95+m*an(d)-p*oe(d),.26),g=c%2?1.99:3.31,x=u<0?In:vo;n.tri(f(0,0),f(.79,u*.49),f(.79,0),x),Le(n,f(.79,0),f(.79,u*.49),f(.5*g+.395,u*.245),f(.5*g+.395,0),x),n.tri(f(.5*g+.395,u*.245),f(.5*g+.395,0),f(g,0),x)}}n.part("ball",te,0,17.98,0,.34,.34,.34),e.add(n.finish());let h=new i;for(let c=0;c<10;c++){let d=c/10,u=d+.1,f=(g,x)=>[-6*g,16.63+x*(.95-.32*g)+.16*oe(5*g),0];Le(h,f(d,-1),f(u,-1),f(u,1),f(d,1),c===2?te:Bc)}return af(e,h,!0),e}function yo(i,t,e,n,s,r,a){let[o,l,h,c,d]=Fn(t),u=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),f=[];for(let v of[-1,1])for(let y of[-1,1])f.push([v*24,y*24,y>0?Math.PI:0]),(!u||v===y)&&f.push([v*51,y*(22+4*r()),y>0?Math.PI:0]),!u&&r()>.28&&f.push([v*(22+4*r()),y*51,-v*Math.PI/2]);let g=t.sites.find(v=>v.x===e&&v.z===n&&["port","town"].includes(v.kind)),x=hf(t);if(g)Xg(i,t,e,n,s,a,g);else if(x>.42)for(let v of[-1,1])for(let y of[-1,1]){let _=e+v*50,M=n+y*49;(x>.79||v===y)&&roadDistance(t,_,M)>16&&coastDistance(t,_,M)>30&&f.push([v*50,y*49,y>0?Math.PI:0])}let m=(t.style+Math.floor(r()*f.length))%f.length;for(let[v,[y,_,M]]of f.entries()){let b=e+y,S=n+_,D=v===m?1.05:.87+.13*r();je(i,t,b,s(b,S),S,M,D,a,v===m),i.blocks.push([b,S,D*10.6+.6])}if(!a)return;let p=Cs(t)==="giant"?6:0;g&&Jh(i,t,e,n,s,u);for(let v of[-1,1]){let y=n+v*35,_=s(e,y);for(let b of[-1,1]){let S=e+13*b,D=s(S,y);i.part("cylinder",l,S,D+7+p/2,y,.45,16+p,.45),i.part("ball",d,S,D+15+p,y,.9,1.41,.9),i.part("roof",h,S,D+16.5+p,y,1.72,1.5,1.72),i.blocks.push([S,y,1.25])}if(u)continue;let M=(b,S=0)=>[e-13+b*26,_+14+p-7*b*(1-b)-S,y+.18*S];for(let b=0;b<10;b++)i.bar(l,M(b/10),M((b+1)/10),.1),i.tri(M((b+.1)/10),M((b+.9)/10),M((b+.5)/10,2.7),[c,o,d][b%3])}}function hf(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function Xg(i,t,e,n,s,r,a){let o=a.kind==="town",l=hf(t),h=Math.round((o?32:17)*l),c=[];for(let g of[1,-1])for(let x of[-1,1])c.push([51*g,51*x,x>0?Math.PI:0]);for(let g=0;g<(o?3:2);g++){let x=78+g*26;for(let m of[0,1])for(let p of[-1,1])for(let v of[-1,1])!o&&m===1||c.push(m?[v*24,p*x,v*-Math.PI/2]:[p*x,v*24,v>0?Math.PI:0])}if(o)for(let g of[78,104,130])for(let x of[-1,1])for(let m of[-1,1])c.push([x*g,m*51,m>0?Math.PI:0],[m*51,x*g,-m*Math.PI/2]);let d=0,u=[0,0,0,0],f=new Map;for(let[g,x,m]of c){if(d>=h)break;let p=e+g,v=n+x;if(coastDistance(t,p,v)<32||roadDistance(t,p,v)<17||t.sites.some(S=>S!==a&&Math.hypot(p-S.x,v-S.z)<(S.kind==="capital"?294:180)))continue;let y=s(p,v);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,D])=>Math.abs(y-s(p+S,v+D))>2.7))continue;let _=.81+.12*Math.abs(Math.sin(p*71+v));je(i,t,p,y,v,m,_,r),i.blocks.push([p,v,10.6*_+.6]),d++;let M=Math.abs(g)>Math.abs(x)?g:x,b=(M===g?0:2)+(M>0?1:0);if(u[b]=Math.max(u[b],Math.abs(M)),r&&Math.min(Math.abs(g),Math.abs(x))===51){let S=Math.abs(g)>=Math.abs(x)?0:1,D=S+","+Math.sign(g)+","+Math.sign(x),w=S?x:g;f.set(D,{axis:S,along:w,side:Math.sign(S?g:x)})}}for(let{axis:g,along:x,side:m}of f.values()){let p=(v,y)=>{let _=Math.sign(x)*v,M=m*37.5+y,b=e+(g?M:_),S=n+(g?_:M);return[b,s(b,S)+.17,S]};for(let v=5;v<Math.abs(x);v+=4){let y=p(v,-1.8),_=p(v,1.8),M=p(v+4,1.8),b=p(v+4,-1.8);i.tri(y,_,M,"#ab885f"),i.tri(y,M,b,"#ab885f")}}r&&u.forEach((g,x)=>{let m=(p,v)=>{let y=x%2?p:-p,_=e+(x<2?y:v),M=n+(x<2?v:y);return[_,s(_,M)+.14,M]};for(let p=65;p<g;p+=4){let v=m(p,-5),y=m(p,5),_=m(p+4,5),M=m(p+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(v,y,_,b),i.tri(_,M,v,b)}})}function ff(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,h,c]=Fn(t);for(let d=0;d<e.n;d++)for(let u of[-1,1]){let[f,g]=e.point(36+d*e.step,u*22),x=.78+.12*Math.abs(Math.sin(f+g));if(je(i,t,f,n(f,g),g,r-u*Math.PI/2,x,s,d===e.n-1&&u===1),i.blocks.push([f,g,10.6*x+.6]),!s)continue;let m=36+d*e.step,p=(b,S)=>{let[D,w]=e.point(m+b,u*S);return[D,n(D,w)+.13,w]},v=p(-2,4),y=p(2,4),_=p(2,16),M=p(-2,16);if(i.tri(v,y,_,"#b79064"),i.tri(v,_,M,"#b79064"),d===0||d===e.n-1){let[b,S,D]=p(-7,8);i.part("cylinder",o,b,S+3,D,.22,6,.22),i.part("ball",c,b,S+6,D,.81,1,.81),i.part("roof",l,b,S+7,D,1,.7,1)}}}function uf(i,t,e,n,s,r,a,o){let{sin:l,cos:h,PI:c,max:d,min:u}=Math,f=2*c,g=s(e,n),x="#f4b23c",m="#ffe985",p="#a05b33",v="#ffeecc",y="#233856",_="#1e8a97",[M,b,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[y,_,"#f97889"],D=(E,z,V)=>[e+E,g+z,n+V],w=(E,z,V,Y,W,Z,G,$,it=0)=>i.part(E,z,...D(V,Y,W),Z,G,$,it),T=(E,z,V)=>i.blocks.push([e+E,n+z,V]),C=(E,z)=>s(e+E,n+z)-g,O=(E,z,V,Y,W,Z=W,G=W)=>w(a?"round":"ball",E,z,V,Y,W,Z,G),R=(E,z,V,Y=3)=>w("cylinder",E,0,z,0,V,Y,V),U=(E,z,V,Y,W,Z,G,$=0)=>w("box",E,z,V,Y,W,Z,G,$),H=(E,z,V,Y)=>i.bar(E,D(...z),D(...V),Y),A=(E,z,V,Y)=>i.tri(D(...z),D(...V),D(...Y),E);function N(E,z,V,Y,W){let Z=u(C(z,V)-6,Y-3);w("cliff",E,z,(Y+Z)/2,V,W,Y-Z,W),T(z,V,W+.9)}function F(E,z,V,Y,W=0,Z=0,G=0,$=f){let it=a?32:12,lt=a?6:3;function P(X,tt){let at=G+($-G)*X/it,k=f*tt/lt,ht=V+Y*h(k),dt=h(at)*ht,vt=l(at)*ht,xt=l(k)*Y,Ot=vt*h(Z)-xt*l(Z),Mt=vt*l(Z)+xt*h(Z);return[dt*h(W)-Mt*l(W),z+Ot,dt*l(W)+Mt*h(W)]}for(let X=0;X<it;X++)for(let tt=0;tt<lt;tt++){let at=P(X,tt),k=P(X+1,tt+1);A(E,at,P(X,tt+1),k),A(E,at,k,P(X+1,tt))}}function q(E,z,V,Y,W,Z,G){A(Z,E,z,W),A(Z,z,Y,W),A(G,E,W,V),A(G,W,Y,V)}switch(o){case"orrery":{N(M,0,0,25,19),R(x,24,20),R(_,29,14,7),O(m,0,82,0,18);for(let E=0;E<3;E++){let z=30+11*E,V=.5*E+.07*t.style,Y=E===1?-.8:.39+E*.42;if(F(E===1?b:x,82,z,1.8,V,Y),O(E===2?S:b,z*h(V),82,z*l(V),5+E),a){O(v,-z*h(V),82,-z*l(V),3);for(let W=0;W<12;W++){let Z=W*f/12;w("ball",E===0?m:x,h(Z)*z*h(V)-l(Z)*z*l(Y)*l(V),82+l(Z)*z*h(Y),h(Z)*z*l(V)+l(Z)*z*l(Y)*h(V),2,2,2)}}}if(a)for(let E=0;E<8;E++){let z=h(E*c/4)*46,V=l(E*c/4)*46;N(M,z,V,18,4),w("cone",x,z,24,V,5,14,5),O(m,z,32,V,1.8)}break}case"fossil":{for(let E=0;E<8;E++){let z=-49+13*E,V=l(E*.65)*7,Y=.68+.44*l(E*.45),W=C(V,z);O(v,V,W+36*Y,z,5*Y,5*Y,10);for(let Z of[-1,1]){let G=V+22*Z*Y,$=C(G,z);T(G,z,3.1);let it=[G,$-3,z],lt=[V+Z*28*Y,W+21*Y,z],P=[V,W+36*Y,z];a?(H("#e9cd9d",it,lt,2.65*Y),H(v,lt,P,3.3*Y),w("ball",v,...lt,4*Y,4*Y,4*Y),w("cone",v,V+4*Z,W+42*Y,z,3,15*Y,3)):(A(v,it,lt,[G-5*Z,W+19*Y,z+3]),A(v,lt,P,[G-5*Z,W+19*Y,z+3]))}}O(v,-5,25,52,20,19,17),O("#dbb980",-5,16,64,11,9,13),T(-5,55,17);for(let E of[-1,1])if(O(y,-5+E*10,26,64,6,7,6),H(v,[-5+11*E,35,49],[-5+19*E,62,29],4.5),a)for(let z=0;z<5;z++)w("cone",v,-5+9*E,10,52+z*4,2,9,2);break}case"falls":{let E=["#445c74","#617f83","#526573"];for(let z=-3;z<=3;z++){let V=z*17,Y=-30+z*z*3,W=108-z*z*8+l(z*4)*10;if(N(E[(z+3)%3],V,Y,W,19),w("cliff","#69af47",V,W,Y,16,5,15),a)for(let Z=0;Z<7;Z++){let G=Z*f/7,$=V+12*h(G),it=Y+12*l(G);w("ball",Z%2?"#408146":"#91c940",$,W+3,it,6,6,6),z&&H("#377c4a",[$,W,it],[$+2,W-23*r(),it+5],1)}}for(let[z,V,Y]of[[109,-14,8],[69,-1,15],[34,10,20]]){let W=z>90?68:z>40?33:2;if(W>2&&(U("#416273",0,W/2,V-4,Y*2+11,W,28),T(0,V,15)),U("#4bbad8",0,(z+W)/2,V,Y*2,z-W,6),a)for(let Z=-5;Z<=5;Z++){let G=Z*Y*.2;U(Z%2?"#85ecfa":"#b9fbff",G,(z+W)/2,V+3.2,.5+r(),z-W,.8),w("ball","#e4ffff",G,W+1,V+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let E of[-1,1])if(N(M,18*E,0,28,11),H(x,[E*18,21,0],[E*48,81,0],6),H(m,[E*48,81,0],[E*30,108,0],5),O(b,E*30,108,0,8),a)for(let z=1;z<7;z++){let V=35+z*7,Y=E*(25+z*3.5);q([Y,V,0],[Y+10*E,V+14,1],[Y+7*E,V,0],[Y+18*E,V+20,0],[Y+9*E,V+6,3],v,S)}if(U(p,0,86,0,88,5,6),U(x,0,22,0,47,10,11),a)for(let E=-8;E<=8;E++){let z=E*4;H(m,[z,22+d(0,Math.abs(z)-17)*2,0],[z,89,0],.44),w("ball",b,z,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let E=o==="icegate",z=E?"#70bfdc":"#cea279",V=E?"#d5ffff":"#f9dca1";F(z,40,39,7,0,0,0,c),F(V,40,45,2,0,0,0,c);for(let Y of[-1,1])if(N(z,39*Y,0,43,10),U(V,39*Y,40,0,22,5,23),N(z,58*Y,-14,60,8),w("cone",V,58*Y,77,-14,9,35,9),a)for(let W=0;W<7;W++){let Z=Y*(24+W*5),G=15+W*3,$=C(Z,G)+8+r()*37;N(z,Z,G,$,4),w(E?"cone":"box",V,Z,$+2,G,7,E?25:5,7),E||w("ball","#699755",Z,$+6,G,5,2,5)}if(E){F("#affaff",49,16,1.6);for(let Y=0;Y<6;Y++)H(v,[0,49,0],[h(Y*c/3)*19,49+l(Y*c/3)*19,0],1.4)}else if(O(m,0,80,0,10),F(x,80,15,2),a)for(let Y=0;Y<11;Y++){let W=Y*c/10;H(x,[h(W)*16,80+l(W)*16,0],[h(W)*28,80+l(W)*28,0],1.6)}break}case"orchid":case"lotus":{let E=o==="orchid",z=E?88:24;N("#317953",0,0,z,E?7:13);for(let V=0;V<18;V++){let Y=V*2.4,W=V%3,Z=63-W*15,G=z-16+W*9,$=(it,lt,P)=>[it*h(Y+P),lt,it*l(Y+P)];if(q([0,G,0],$(Z*.66,G+10,-.48),$(Z*.66,G+10,.48),$(Z,G+18+W*11,0),$(Z*.64,G+3,0),W===0?"#429b69":S,W===0?"#207052":W===1?"#d24b86":v),a&&W!==0){let it=$(12+r()*9,z+20+r()*14,0);H(x,[0,z,0],it,.82),O(m,...it,2.6)}if(E&&W===0){let it=$(45,G+10,0),lt=$(45,G-23,0);H("#68a558",it,lt,.9),O(b,...lt,4,8,4)}}O(x,0,z+5,0,15,12,15),O(m,0,z+23,0,9,14,9);break}case"windmill":{N(v,0,0,72,21),R(M,71,21),w("cone",b,0,84,0,22,28,22),R(x,46,23,4),O(x,0,99,0,3),O(p,0,62,22,6);let E=i.rotor=new i.constructor;for(let z=0;z<4;z++){let V=z*c/2+.4+t.style*.22,Y=(W,Z)=>[W*h(V)-Z*l(V),W*l(V)+Z*h(V),0];E.bar(p,Y(1,0),Y(52,0),1.6);for(let W=0;W<6;W++){let Z=10+7*W,G=W===4?S:v;E.tri(Y(Z,0),Y(Z+7,0),Y(Z,12),G),E.tri(Y(Z+7,0),Y(Z+7,12),Y(Z,12),G),a&&E.bar(x,Y(Z,0),Y(Z,12),.4)}}if(a)for(let z=0;z<16;z++){let V=z*c/8;U(M,l(V)*18,56,h(V)*18,4,7,1,V),U(m,l(V)*18.6,56,h(V)*18.6,2,5,1,V),w("cylinder",p,l(V)*22,49,h(V)*22,.52,6,.52)}break}case"forge":{N("#582c3a",0,0,32,28),R("#fa5825",32,29),U(y,0,42,0,61,18,29),U("#713944",0,51,0,65,3,32);for(let E of[-1,1])A(y,[30*E,35,15],[30*E,52,15],[54*E,52,0]),A(y,[30*E,35,-15],[30*E,52,-15],[54*E,52,0]),A("#fb8447",[30*E,52,15],[30*E,52,-15],[54*E,52,0]),N("#532b3e",E*43,-22,68,11),w("cone","#ff6c24",43*E,83,-22,8,38,8);if(U("#441c36",0,71,0,26,28,27),U(x,0,72,0,28,9,29),H(p,[0,77,0],[45,119,0],5),O(x,45,119,0,7),a)for(let E=0;E<42;E++){let z=r()*f,V=23+r()*32;w("ball",E%2?m:"#ff6827",h(z)*V,30+r()*47,l(z)*V,1.5,2.4,1.5)}break}case"nautilus":{N("#ed8564",0,0,27,21);let E=a?56:19;for(let z=0;z<E;z++){let V=z/E,Y=-V*2.22*f,W=6+42*V*V,Z=6+19*V,G=h(Y)*W,$=54+l(Y)*W;O(z%2?v:S,G,$,0,Z,Z,Z*1.19),a&&z%4===0&&H(x,[G,$,0],[G+h(Y)*Z*1.4,$+l(Y)*Z*1.4,0],2)}if(O("#dcffff",0,54,14,10),a)for(let z=0;z<14;z++){let V=z*f/14,Y=h(V)*43,W=l(V)*31;O(z%2?b:"#ffa080",Y,C(Y,W)+1,W,6,6+r()*11,5)}break}case"kites":{for(let E=-1;E<=1;E++){let z=E*19,V=E*33,Y=115-E*E*37+E*7,W=E===0?S:E===1?b:_;N(p,z-21,V,Y,2.6),O(x,z-21,Y,V,4),O(W,z+9,Y-8,V,24,11,10);for(let Z of[-1,1])if(A(W,[z+20,Y-8,V],[z+49,Y-8+Z*18,V],[z+39,Y-8,V+3]),A(x,[z+6,Y-8,V+Z*7],[z+18,Y-11,V+Z*6],[z+24,Y-16,V+Z*18]),O(v,z-4,Y-6,V+Z*8,4),O(y,z-5,Y-6,V+Z*10,2.5),a)for(let G=0;G<5;G++)H(G%2?v:x,[z+7+G*4,Y-2,V+Z*6],[z+4+G*4,Y-9,V+Z*9],1);a&&H(x,[z-21,Y,V],[z-14,Y-8,V],.7)}break}case"hourglass":{N(M,0,0,12,33),R(x,13,36),R(M,100,36,7),R(x,96,36);let E=a?30:10;for(let z=0;z<E;z++){let V=z*f/E,Y=(z+1)*f/E;A(z%2?"#ffbe53":m,[0,51,0],[h(V)*26,94,l(V)*26],[h(Y)*26,94,l(Y)*26]),a&&w("ball",x,h(V)*32,104,l(V)*32,2,4,2)}w("cone",x,0,27,0,27,30,27),H(m,[0,37,0],[0,56,0],1.5);for(let z=0;z<6;z++){let V=z*f/6;H(p,[h(V)*31,12,l(V)*31],[h(V)*31,102,l(V)*31],3.5),O(b,h(V)*31,108,l(V)*31,5)}w("cone",M,0,110,0,25,15,25),O(m,0,120,0,5);break}case"moth":{N(M,0,0,44,9),O(y,0,62,0,7,29,7),O(x,0,87,0,9);for(let E of[-1,1]){H(x,[0,85,0],[E*16,109,0],1.3),O(m,E*16,109,0,3);for(let z of[-1,1]){let V=(W,Z,G)=>[E*W,66+z*Z,G],Y=51+17*z;if(q(V(0,0,0),V(25,55,-5),V(Y,6,-7),V(Y,49,-15),V(Y*.66,20,9),M,b),q(V(8,5,2),V(27,43,1),V(Y-8,10,0),V(Y-3,41,-10),V(Y*.66,20,11),S,x),O(M,...V(Y*.66,20,12),9,10,4),O(b,...V(Y*.66,20,15),6,7,3),a)for(let W=0;W<6;W++)w("ball",m,...V(Y*W/8,7*W,-1),2,2,2)}}break}}}var{sin:rt,cos:gt,sqrt:gf,hypot:kn,atan2:rx,pow:df,abs:kt,max:Ae,min:mn,PI:Ue}=Math,ve=2*Ue,Vi=(...i)=>new j(...i),zn=i=>new zt(i),qg={box:new Ni,ball:new js(1,0),round:new js(1,1),cylinder:new bs(1,1,1,10),cone:new $s(1,1,9),roof:new $s(1,1,4,1,!1,Ue/4),cliff:new bs(.79,1,1,8)},Ps=new ro({vertexColors:!0,flatShading:!0,side:Mn}),sr=Ps.clone();sr.flatShading=!1;var wo={value:0},Bi=Ps.clone(),Zc={value:Vi()};Bi.onBeforeCompile=i=>{i.uniforms.focus=Zc,i.uniforms.brushMap=rr,i.uniforms.clock=wo,i.vertexShader=`varying vec3 surface;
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
 `)};function Yg(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let h=8<<l,c=a*h/256,d=r*h/256,u=Math.floor(c),f=Math.floor(d),g=(y,_)=>n[(y+h)%h+(_+h)%h*256+l*64],x=c-u,m=d-f,p=x*x*(3-2*x),v=m*m*(3-2*m);t[o+l]=255*((1-v)*((1-p)*g(u,f)+p*g(u+1,f))+v*((1-p)*g(u,f+1)+p*g(u+1,f+1)))}}let s=new _s(t,256,256);return s.magFilter=dn,s.minFilter=Jn,s.wrapS=s.wrapT=Ui,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var rr=Yg(),xf=Ps.clone();xf.onBeforeCompile=i=>{Bi.onBeforeCompile(i),i.uniforms.grain=rr,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var _f=new _s(new Uint8Array(4),1,1);_f.needsUpdate=!0;sr.onBeforeCompile=function(i){i.uniforms.grain=rr,i.uniforms.routes={value:this.userData.routes||_f},i.uniforms.cell={value:this.userData.cell||new $t},i.uniforms.clock=wo,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var gn=new Se,Zg=Vi(0,1,0),bo=Vi(),Hc=new Map;function cn(i){return i.isColor?i:(Hc.has(i)||Hc.set(i,zn(i)),Hc.get(i))}var xe=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=cn(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,h=0){let c=qg[t],d=c.index,u=c.attributes.position,f=cn(e);gn.position.set(n,s,r),gn.scale.set(a,o,l),typeof h=="number"?gn.rotation.set(0,h,0):gn.quaternion.copy(h),gn.updateMatrix();let g=d?d.count:u.count;for(let x=0;x<g;x++)bo.fromBufferAttribute(u,d?d.getX(x):x).applyMatrix4(gn.matrix),this.push(bo.x,bo.y,bo.z,f)}bar(t,e,n,s){let r=Vi(...n).sub(Vi(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new Ln().setFromUnitVectors(Zg,r.normalize()))}finish(t=Ps){let e=new Re;e.setAttribute("position",new le(this.p,3)),e.setAttribute("color",new le(this.c,3)),this.sprays&&(e.setAttribute("uv",new Be(Fh(this),2)),t=Nc(t)),e.computeVertexNormals();let n=new be(e,t);return n.castShadow=n.receiveShadow=!0,n}},Wt=i=>(i=Ae(0,mn(1,i)),i*i*(3-2*i)),So=384,On=12;function Gc(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=rt(1.4*s+rt(r*1.7))*gt(r-.7*rt(s)),o=rt(s*.47+r*.51)+gt(r*.68-s*.22)+a*.7,l=rt(.014*t+n)*gt(e*.012)+.5*gt(t*.022-e*.018),h=rt(.008*t+.003*e+n)+rt(e*.009+n),c=Wt((o+.3)*.49),d=Wt((kn(t,e)-120)/410),u;switch(i.relief){case"grassland":u=27+20*rt(s*.69)+14*gt(r*.98)+9*a;break;case"estuary":u=8+11*c+4*h;break;case"badlands":u=164*Wt((o-.3)*2.2)+57*Wt((o-1.1)*3)+34*a;break;case"glacier":u=64*c+93*Wt((kt(rt(s*.54+r*.26))-.5)*3);break;case"ravine":u=142*Wt(kt(rt(.55*s+.25*rt(r)))*1.5)+26*a;break;case"kopjes":u=21*c+144*Wt((o-1.32)*2.7);break;case"cordillera":u=64*c+45*(Wt(o+1.2)+Wt(o+.2)+Wt(o-.8))+86*kt(h);break;case"limestone":u=90*c+40*Wt((h-.4)*1.7);break;case"alpine":u=(i.type==="ridge"?640:360)*c*c+68*kt(h);break;case"karst":u=240*Wt((o-.94)*1.9)+60*c+46*a;break;case"table":u=125*Wt((o+.58)*2.1)+98*Wt((o-1.12)*1.6);break;case"crater":u=260*df(Ae(0,1-kt(kn(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*c;break;case"terrace":u=43*(Wt(o*2+2.3)+Wt(o*2+.3)+Wt(o*2-1.7))+21*a;break;case"lagoon":u=30*c+80*Wt(o-1.12);break;case"dunes":u=31*(1+rt(r*2.8+rt(2*s)))+86*c;break;default:u=130*c+42*a}let f=pn(i,t,e),g=kt(rt(s*1.63+a+.4*h));return u+=f.dark*(58*g*g-17+14*l)+f.red*92*df(g,6)+f.magic*(32+29*a+18*h),21+Ae(0,u+12)*d+5*l+(i.type==="sky"?305:0)}function Jc(i,t,e,n){if(n<0)return Ae(-6,n*.16);let s=mn(i.type==="sky"?535:305,mn(i.w,i.h)*.59),r=Gc(i,t,e),a=0,o=0;for(let h of i.districts){if(kt(h.x-t)>324||kt(h.z-e)>324)continue;if(h.kind==="ward"){let u=t-h.x,f=e-h.z,g=Math.max(Math.abs(u*h.dz-f*h.dx),Math.abs(u*h.dx+f*h.dz)-h.end/2);if(g<145){h.level??=Gc(i,h.x,h.z);let x=Wt((145-g)/86);a*=Wt((g-59)/50),r+=(h.level-r)*x}continue}let c=h.kind==="capital"?Ae(kt(h.x-t),kt(h.z-e)):kn(h.x-t,h.z-e);if(h.kind==="port"){if(c<145)return mn(5,n*.1)+r*Wt((c-130)/194)*Wt((n-42)/305);r*=Wt((c-130)/194);continue}if(c>=324)continue;h.level===void 0&&(h.level=Gc(i,h.x,h.z));let d=h.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Wt((e-h.z-32)/10)-Wt((h.z-e-32)/10)):0;if(h.kind==="town"||h.kind==="farm"||h.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let u=kt(t-h.x),f=kt(e-h.z),g=h.kind==="center",x=mn(i.w,i.h)<900,m=g?Ae(u-(i.type==="canal"?185:160),f-191):h.kind==="farm"?Ae(u,f)-96:Ae(Ae(u,f)-(x?76:150),mn(u,f)-73),p=Wt(1-m/(x?44:87))*Wt((n-8)/62);p>a&&(h.bench??=h.level*Wt((coastDistance(i,h.x,h.z)-42)/s),a=p,o=h.bench+d)}if(i.type==="sky"&&["harp","kites","falls"].includes(h.kind)){let u=Ae(kt(t-h.x)-73,kt(e-h.z-54)-127),f=Wt(1-u/92)*Wt((n-8)/94);f>a&&(h.bench??=h.level*Wt((coastDistance(i,h.x,h.z)-42)/s),a=f,o=h.bench)}r+=(h.level+d-r)*Wt((324-c)/(h.kind==="capital"?110:155))}let l=r*Wt((n-42)/s);return mn(5,n*.126)+l+(o-l)*a}function Ne(i,t,e){let n=Math.floor(t/On)*On,s=Math.floor(e/On)*On,r=(t-n)/On,a=(e-s)/On,o=(c,d)=>Jc(i,c,d,coastDistance(i,c,d)),l=o(n,s),h=o(n+On,s+On);return Ae(.08,l*(1-Ae(r,a))+h*mn(r,a)+kt(r-a)*(r>a?o(n+On,s):o(n,s+On)))}function Mo(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Ne(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of Jg)s!==i&&kt(t-s.x)<1.25*s.w&&kt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=Ae(n,Ne(s,t-s.x,e-s.y)));return n}var Jg=worlds.filter(i=>i.type==="ridge"),$g={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function jg(i,t,e,n){let s=n?32:8,r=s+1,a=So/s,o=t*So,l=e*So,h=[],c=[],d=[],u=[],[f,g,x]=$g[i.biome].map(cn),m=cn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new zt,v=-10;for(let b=0;b<=s;b++)for(let S=0;S<=s;S++){let D=o+S*a,w=l+b*a,T=coastDistance(i,D,w),C=Jc(i,D,w,T);v=Ae(v,C);let O=.5+.27*rt(D*.013+i.id)*gt(w*.011)+.19*rt(D*.024-w*.018);p.copy(f).lerp(g,O).lerp(x,Wt((C-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(cn("#e8faff"),Wt((C-322)/84));let R=pn(i,D,w);if(p.lerp(R.stone,R.power*(.24+.23*O)).multiplyScalar(1-.67*R.dark),R.red>.01&&p.lerp(R.glow,.3*R.red*Wt((rt(D*.031+rt(.019*w)+w*.023)-.88)*9)),p.lerp(m,1-Wt((T-32)/41)),h.push(D,C,w),c.push(p.r,p.g,p.b),d.push(T,i.paving),S&&b){let U=S+b*r;u.push(U-r-1,U-1,U,U,U-r,U-r-1)}}if(v<=0)return null;for(let b=0;b<s;b++)for(let[S,D]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let w=h.length/3;for(let T of[S,S+D])h.push(h[3*T],h[3*T+1]-110,h[3*T+2]),c.push(...c.slice(T*3,T*3+3)),d.push(d[T*2],d[T*2+1]);u.push(S,S+D,w,w,w+1,S+D)}let y=new Re;for(let[b,S,D]of[["position",h,3],["color",c,3],["uv",d,2]])y.setAttribute(b,new le(S,D));y.setIndex(u),y.computeVertexNormals();let _=sr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let S=b.getContext("2d");S.scale(b.width/384,b.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),_=sr.clone(),_.onBeforeCompile=sr.onBeforeCompile;let D=new _i(b);D.flipY=!1,_.userData={routes:D,cell:new $t(o,l)}}let M=new be(y,_);return M.receiveShadow=n,M}function vf(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let l=0;l<10;l++){let h=l*2.4,c=(7+r()*5)*s,d=(l%2?1:3.6)*s,u=[a+gt(h)*c*.54,o+d,n+rt(h)*c*.54],f=[a+gt(h)*c,o+d-3.8*s,n+rt(h)*c];for(let g of[-1,1]){let x=[u[0]-rt(h)*g*1.7*s,u[1]-1.3*s,u[2]+gt(h)*g*1.7*s],m=g>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],u,x,m),i.tri(x,u,f,m);for(let p=1;p<8;p++){let v=p/8,y=g*s*(1.2+1.45*rt(v*Ue)),_=(M,b,S)=>[a+gt(h)*M*c-rt(h)*b,o+d*rt(M*Ue)-S*s+M*(d-3.8*s),n+rt(h)*M*c+gt(h)*b];i.tri(_(v-.09,0,0),_(v+.09,0,0),_(v+.16,y,2+rt(p)*.5),m)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+gt(l*2)*s,o-s,n+rt(l*2)*s,s,s,s)}function Wc(i,t,e,n,s,r){let[a,,o,l]=Fn(t);i.blocks.push([e,s,7*r+1]);let h=(c,d,u,f,g,x,m,p)=>i.part(c,d,e+u*r,n+f*r,s+g*r,x*r,m*r,p*r);for(let c=0;c<5;c++)h("cylinder",c%2?l:a,0,3+c*7,0,7-c*.6,7.1,7-c*.6);h("cylinder","#253847",0,35,0,7,2,7),h("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let c=0;c<ve;c+=Ue/4)h("cylinder","#283549",4*gt(c),39,4*rt(c),.28,7,.28);h("cone",o,0,46,0,6.7,7,6.7),h("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let c=0;c<3;c++)h("box","#244055",0,3+c*14,6.9-c*1.18,2,4,1)}function Kg(i,t,e,n,s,r){switch(t.type){case"town":case"palm":Wc(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let h=0;h<ve;h+=Ue/4)i.bar("#51cfee",[e+gt(h)*o,l+11,s+rt(h)*o],[e+gt(h)*(o+6),l-2,s+rt(h)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<ve;l+=Ue/16){let h=e+rt(l+.1)*o,c=s+gt(l+.1)*o;i.part("cylinder","#d08a55",h,n+a*12+4,c,1.15,10,1.15),i.part("ball","#ffeea3",h,n+a*12+10,c,1.6,1.5,1.6)}}for(let a=Ue/8;a<ve;a+=Ue/4){let o=e+rt(a)*51,l=s+gt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}Wc(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let h=0;h<36;h++){let c=h*ve/36+.039*rt(h+o),d=[76,58,41,31,24,15,0][o]*(1+.083*gt(c*7)+.076*rt(c*5+o*.61));l.push([e+rt(c)*d,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+gt(c)*d])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let h=(l+1)%36,c=a[o-1][l],d=a[o-1][h],u=a[o][h],f=a[o][l],g=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(c,d,f,g),o<6&&i.tri(d,u,f,g),o<5&&l%9===3){let x=(m,p,v)=>[m[0]+(p[0]-m[0])*v,m[1]+.85,m[2]+(p[2]-m[2])*v];i.bar("#fc531f",x(c,d,.5),x(f,u,.5),.92),i.bar("#ffb938",x(c,d,.5),x(f,u,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+rt(o)*7,8+o,10+o,9+o);break}case"pine":Wc(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?gt(o*2)*48:0),h=s+(o?rt(o*2)*42:0),c=o?32+r()*61:117;i.blocks.push([l,h,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+c*.42-12,h,23,c+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+c*.92,h,19,9,19,o),!o&&a&&je(i,t,l,n+c*.92+5,h,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",h=a?"#372238":o?"#683929":"#654032",c=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],d=[e,n-5,s],u=[e-3,n+34,s+1],f=[e+5,n+54,s-2];i.bar(h,d,u,9),i.bar(h,u,f,6);for(let x=0;x<10;x++){let m=x*2.4+t.id,p=gt(m),v=rt(m),y=o?35-x*2:32+6*rt(x*7),_=a?48+rt(x)*15:o?44+x*6:55+x*3,M=[e+p*13,n+6,s+v*13],b=[e+p*y*.64,n+_-15,s+v*y*.64],S=[e+p*y,n+_,s+v*y];if(i.bar(h,[e,n+19,s],M,4),i.bar(h,M,[e+p*30,n-6,s+v*30],2.5),i.bar(h,x<4?u:f,b,3.7),i.bar(h,b,S,2.4),Is(i,c,...S,25,o?10:16,23,m,!0,l),a||!o&&x%2===0){let D=[S[0]+v*9,S[1]-22-x,S[2]-p*9];i.bar(h,S,D,.44),i.part("round",a?"#ff6d39":"#fff490",...D,1.3,3,1.3)}}let g=[e-6,n+(o?109:a?71:91),s];i.bar(h,f,g,4),Is(i,c,...g,o?15:32,19,28,t.id,!0,l);break}default:je(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function Qg(i,t,e,n,s,r,a){let o="#5f3240",l=(r()-.5)*7*s,h=[t+l*.81,e+7*s,n-1],c=[t+l*.35,e+10*s,n],d=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],h,1.09*s),i.bar(o,h,c,.74*s);for(let u=0;u<6;u++){let f=u*2.4,g=gt(f)*s*5,x=rt(f)*s*5,m=t+l+g,p=e+(11+r()*5)*s,v=n+x,y=[m-.36*g,p-3*s,v-.26*x];i.bar(o,u%2?h:c,y,.53*s),i.bar(o,y,[m,p,v],.34*s),Is(i,d,m,p,v,s*6.4,s*4,s*6,f,!0,!0);for(let _=0;_<41;_++){let M=_*2.4,b=2+r()*4,S=m+gt(M)*b,D=v+rt(M)*b,w=p+rt(_*7)*1.6+1;if(_>=9)continue;_<5&&Is(i,d,S,w,D,2.87,1.66,2.83,M,!1);let T=m+gt(M)*b*1.23,C=v+rt(M)*b*1.23;for(let O=0;O<3;O++){let R=w-2.41+rt(_*1.38+O)*1.52,U=T+.53*O,H=C+gt(O*3)*.71,A=d[1+(_+O)%3];i.tri([U-.52,R,H],[U+.29,R-.63,H+.37],[U+.68,R+.14,H],A),i.tri([U-.52,R,H],[U-.36,R+.45,H+.5],[U+.68,R+.14,H],A)}if(_%3===0){let O=[S,w,D],R=[S+.55,w-3.66,D-.54];i.tri(O,[S+1.6,w+.5,D+.8],R,"#d9588d");for(let U=0;U<5;U++){let H=w-U*.82,A=rt(_+U)*.57;i.tri([S+A-.4,H,D],[S+A+.66,H+.28,D+.45],[S+A,H-1,D+.25],d[1+U%3])}}}}}function t1(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function e1(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let h of[-1,1])for(let c=-2;c<=2;c++)i.part("box","#8d2323",t+c*o*.34,l+4*s,n+h*o*.73,s,10*s,s),i.part("box","#772536",t+h*o*.73,l+4*s,n+c*o*.34,s,10*s,s),c<2&&i.part("box","#ffa53a",t+(c+.5)*o*.34,l+4*s,n+h*o*.74,o*.21,s*4,s);for(let h of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+h*o*.84,2*o,1.3*s,s);for(let c of[-1,1])i.bar("#205169",[t+h*o*.72,l+10*s,n+c*o*.72],[t+h*o*1.05,l+13*s,n+c*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Yc(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function yf(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,h=t+gt(l)*4*s,c=n+rt(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[h,e+(o+3)*s,c],s*.68),i.bar(a,[h,e+(o+3)*s,c],[h,e+(o+7)*s,c],s*.65),i.part("ball","#ffdf98",h,e+(o+7)*s,c,s,s,s)}}function pf(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*gt(a),e+16.6*s,n+5*s*rt(a),1.2*s,s,1.2*s)}function n1(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(je(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):e1(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,h]of[[8,31],[-6,-6],[0,-41]])t1(i,l,Ne(t,l,h),h,1);if(a)for(let l of[-1,1])for(let h=0;h<8;h++){let c=49-h*12,d=8*rt(.04*c)+l*(10+r()*3),u=Ne(t,d,c);i.part("box","#654353",d,u+2,c,.75,6,.75),i.part("box","#ffad46",d,u+5,c,1.7,2,1.7),i.part("roof","#224055",d,u+6.6,c,2.1,1.4,2.1),h%3===0&&Qg(i,d+17*l,u,c,1.12,r,!0)}}else if(o==="sky"){je(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let h=l*ve/16,c=e+gt(h)*29,d=s+rt(h)*29,u=l%4?24:37;i.part("cylinder","#fff1cb",c,n+u/2-4,d,2.6,u+8,2.6),i.part("cylinder","#d79842",c,n+u,d,3.4,3,3.4),i.part("cone","#158b9b",c,n+u+8,d,4,15,4)}for(let l=0;l<50;l++){let[h,c]=t.points[l*2];i.part("round","#fff7ed",h*.74,279,c*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){pf(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)pf(i,e+gt(l)*40,n,s+rt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let h=l*ve/8,c=e+gt(h)*32,d=s+rt(h)*32;yf(i,c,n,d,2.1,r),i.part("cylinder","#e6c087",c,n+8,d,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let h=e+rt(l*2.4)*l*4,c=s+gt(l*2.4)*l*4,d=100-l*6;Yc(i,h,n-3,c,d,l%2?"#69bbda":"#9473da"),i.blocks.push([h,c,d*.18])}else return!1;return!0}var Rs=Ps.clone();Rs.onBeforeCompile=i=>{i.uniforms.breeze=wo,i.uniforms.washMap=rr,i.uniforms.focus=Zc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var Xc=new Map;function Is(i,t,e,n,s,r,a,o,l,h,c=!1){let d=h?13:7,u=(f,g)=>{let x=f*ve/d,m=x+l,v=(1+.16*rt(m*3+l)+.074*gt(m*5+g)+.09*rt(x*7-g))*[.16,.89,1,.76,.31][g];return[e+gt(x)*r*v,n+a*([-.72,-.41,.09,.51,.79][g]+.13*rt(x*3+l)+.09*gt(x*6-l)),s+rt(x)*o*v]};for(let f=0;f<d;f++){for(let p=0;p<4;p++){let v=u(f,p),y=u(f+1,p),_=u(f+1,p+1),M=u(f,p+1),b=p===3?2:p===2?1:0;i.tri(v,M,_,t[b]),i.tri(v,_,y,t[p===3&&rt(f+l)>.24?3:b])}if(i.tri(u(f,4),[e,n+a*.93,s],u(f+1,4),t[3]),i.tri(u(f+1,0),[e,n-a*.81,s],u(f,0),t[0]),!h)continue;let g=f*ve/d,x=gt(g),m=rt(g);for(let p=1;p<=3;p++){let v=u(f,p),y=.9+.22*gt(f*7+p*2+l);Ts(i,v[0]+x*.42,v[1],v[2]+m*.42,g+.43*rt(f+p),r*y,a*y*(p===1?-1:1),t[p],c)}}}function i1(i,t,e,n){let s=new xe,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",h=i==="volcano"||i==="ridge";if(i==="bamboo")for(let c=0;c<(n?6:3);c++){let d=rt(c*2.4)*3,u=gt(c*2.4)*3,f=16+8*e();if(s.part("cliff",c%2?"#447832":"#6a9d48",d,f/2-1,u,.49,f+2,.49),n)for(let g=2;g<f;g+=4)s.part("cylinder","#b5c360",d,g,u,.54,.23,.54);for(let g=0;g<9;g++){let x=g*2.4,m=f-g*.88;s.tri([d,m,u],[d+5*gt(x),m+1.8,u+5*rt(x)],[d+1.9*gt(x)-rt(x),m+1.9,u+1.9*rt(x)+gt(x)],g%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let c=i==="tundra";for(let d=0;d<4;d++){let u=(c?4:18)*(1-d*.19);s.part("cliff",c?"#71b4db":"#b74629",d*2,u*.39,rt(d)*3,3,u,3,d),s.part("cliff",c?"#effbff":"#f78d51",d*2,u*.89,rt(d)*3,2.56,u*.18,2.6,d)}}else if(i==="cypress"){if(s.part("cliff","#643b26",0,2,0,.85,7,.85),n)for(let c=0;c<27;c++){let d=c*2.4,u=3.4-.004*(c-11)**2;Ts(s,u*gt(d),4+c*.79,u*rt(d),d,4.7,6,c>16?"#62ac54":"#248353")}s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7)}else if(i==="prairie")for(let c=0;c<9;c++){let d=gt(c*2.4)*2,u=rt(c*2.4)*2,f=1+e()*3;s.tri([d-.25,-1,u],[d+.25,-1,u+.3],[d+1,f,u],"#bb8c29"),s.part("ball","#ffda78",d+1,f,u,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let c=i==="marsh",d=i==="cloudwood",u=c?9:d?25:16;s.bar("#683f36",[0,c?3:-3,0],[2,u*.72,0],1.8);for(let f=0;f<(n?7:4);f++){let g=f*2.4,x=gt(g)*7,m=rt(g)*7;if(s.bar("#744732",[2,u*.6,0],[x,u,m],.73),c&&s.bar("#6f4529",[0,6,0],[x,-2,m],.68),s.part("ball",c?"#197758":d?"#216858":"#76812a",x,u,m,7,d?9:2.7,7),s.part("ball",c?"#55b262":d?"#459458":"#bcaf31",x,u+2,m,6.8,d?8:2,7),n)for(let p=0;p<11;p++){let v=g+p*2.4;Ts(s,x+6*gt(v),u+rt(v*4)*1.3,m+6*rt(v),v,7,c?-6:d?10:4,c?"#64bb55":d?"#6ea655":"#dda531")}n&&d&&s.bar("#497236",[x,u,m],[x+1,u-e()*18,m+2],.35)}}else if(h){let c=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",c,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let d=0;d<6;d++)s.part("ball","#562738",gt(d)*5,1,rt(d)*5,2,4*e(),3)}else if(i==="crystal"){if(Yc(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let c=0;c<5;c++)Yc(s,gt(c)*4,-2,rt(c)*4,7+e()*9,c%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let c of[-1,1])s.bar("#379851",[0,4+c,0],[4*c,6+c,0],1),s.bar("#61b356",[4*c,6+c,0],[4*c,11+c,0],1),s.part("round","#fd5866",4*c,11+c,0,1.1,.92,1.25)}else if(i==="coral"&&n)yf(s,0,0,0,1.5,e);else if(o){let c=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",c,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let d=0;d<16;d++){let u=d*2.4,f=2+e()*5;s.part("ball","#ffedc3",gt(u)*f,14+4.85*gf(1-f*f/64),rt(u)*f,1,.45,1)}}}else if(l){let c=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let d=0;d<(n?5:2);d++){let u=n?d:d*3,f=7-u,g=8+3.7*u,x=n?11:8;for(let m=0;m<x;m++){let p=m*ve/x+d*2.4,v=f*(1+.18*rt(14*m+d)),y=(w,T,C)=>[v*T*gt(p+w),g+C,v*T*rt(p+w)],_=y(0,1.18,-6.6+rt(m)),M=y(0,0,6.4),b=y(-Ue/x,.82,-4.4),S=y(Ue/x,.82,-4.4),D=r?"#c4e6ef":c;if(s.tri(M,b,_,D),s.tri(M,_,S,r?"#99c3df":c),n){s.tri(b,_,y(0,0,-4),c),s.tri(S,_,y(0,0,-4),c);for(let w of[-1,1])s.tri(y(0,.32,2),y(.24*w,.69,-3.6),y(.19*w,1.09,-5.6),r?"#edfaff":d%2?"#388462":"#297068")}}}}else if(["palm","canal","desert"].includes(i))vf(s,0,0,0,1.35,e);else{let c=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],d=a?"#662d46":"#4e3441",u=i==="forest"?26:14,f=[1.65,u*.43,.35],g=[-.52,u*.67,.6];n?(s.bar(d,[0,-3,0],f,1.39),s.bar(d,f,g,1.03)):s.bar(d,[0,-3,0],g,1.19);for(let x=0;x<(n?7:3);x++){let m=x*2.4+t*.74,p=gt(m),v=rt(m),y=x===0?1:4+e()*4,_=p*y,M=v*y,b=u+(x===0?6:e()*6-2);if(n){let S=[_*.74,b-4.1,M*.62];if(s.bar(d,x%2?f:g,S,.59),s.bar(d,S,[_,b,M],.38),s.bar(d,S,[_-3*v,b-.48,M+3*p],.24),Is(s,c,_,b,M,6.65,5.48,5.72,m,!0,a),Is(s,c,_-3.94*v,b-1.31,M+3.94*p,3.85,3.2,4,m+3,!1),a)for(let D=0;D<6;D++){let w=_+gt(D)*5.6,T=M+rt(D)*5.1;s.tri([w-.64,b-1,T],[w+.6,b,T+.47],[w+.96,b-3-e()*2,T+.74],c[D%2+1])}}else{let S=[_*.54,b,M*.54];s.tri([-.3,u*.48,0],[1.1,u*.49,1],S,d);let D=x===0?c[2]:c[1];s.part("ball",D,...S,8.8,5.2,8.3,m);for(let w=0;w<4;w++){let T=m+w*1.57;Ts(s,S[0]+7*gt(T),b+1,S[2]+7*rt(T),T,11,9,c[1+w%2],a)}x||s.part("ball",c[3],S[0]+1,b+2,S[2],7.6,4,7,m)}}if(n)for(let x=0;x<6;x++)s.bar(d,[gt(x)*3.5,-.7,rt(x)*3.5],[.99,4,0],.56)}return s.finish(Rs).geometry}function s1(i,t){let e=new xe,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let h=t()*6-3,c=t()*6-3,d=.32+t()*.84;e.tri([h-.17,-.4,c],[h+.21,-.32,c+.08],[h+.42,d,c+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let h=0;h<3;h++){let c=h*.66,d=1.32-t()*.64,u=rt(h);for(let f=0;f<5;f++){let g=f*ve/5;e.tri([c,d,u],[c+gt(g)*.48,d+.35,u+rt(g)*.48],[c+gt(g+1)*.5,d+.22,u+rt(g+1)*.5],h===0?"#fffbe1":l)}e.tri([c-.12,d+.12,u],[c+.17,d+.12,u+.08],[c,d+.37,u+.14],"#ffd749")}}for(let l=0;l<5;l++){let h=t()*6-3,c=t()*6-3,d=t()*ve,u=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",h,.04,c,u,u*.61,u*.81,d);else{let f=gt(d)*u,g=rt(d)*u,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([h-f,.06,c-g],[h+g*.5,.12,c-f*.5],[h+f,.06,c+g],x),e.tri([h-f,.06,c-g],[h-g*.5,.07,c+f*.5],[h+f,.06,c+g],x)}}return e.finish(Rs).geometry}function r1(i,t){let e=new xe,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,h=11+o*1.82,c=a[1+Math.floor(o/2)],d=[gt(l)*6,h-3,rt(l)*6],u=[gt(l)*8,h,rt(l)*8];if(e.bar(r,c,d,.78),e.bar(r,d,u,.44),n)e.bar(r,d,[d[0]*1.56,h-2,d[2]*1.56],.27),e.part("cone",r,u[0],h+2,u[2],.52,5,.52),t&&(e.bar("#443842",u,[u[0],h-4,u[2]],.08),e.part("ball","#ffb879",u[0],h-4,u[2],.46,.94,.46));else{if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",u[0],h,u[2],5.6,s?5:2.75,5.6),t)for(let f=0;f<10;f++){let g=f*.628+l;Ts(e,u[0]+5*gt(g),h+rt(f*2),u[2]+5*rt(g),g,5.7,-5,s?"#ffd99b":"#79ecf7",s)}if(t)for(let f=0;f<3;f++){let g=u[0]+f-1,x=u[2]+2*rt(f),m=h-3-f;e.bar("#9fdfdf",[g,h,x],[g,m,x],.095),e.part("ball","#fff4a4",g,m,x,.42,.83,.42)}}}return e.finish(Rs).geometry}function mf(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],l=[],h=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),c=s?h||i.type==="snow"?33:115:h?7:i.type==="forest"?30:16;for(let p=0;p<c;p++){let v=(t+a())*r,y=(e+a())*r,_=.65+a()*.86,M=a()*ve,b=rt(v*.015+i.id)*gt(y*.012)+.41*rt(y*.027+v*.023);if(b<-.53||coastDistance(i,v,y)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&kt(v)>26&&kt(v)<171&&kt(y)<181||roadDistance(i,v,y)<(s?5.5:15)||i.districts.some(C=>{let O=v-C.x,R=y-C.z;if(C.kind==="ward")return kt(O*C.dz-R*C.dx)<40&&kt(O*C.dx+R*C.dz)<C.end/2+23;if(!s&&C.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&kt(v)<183&&kt(y)<189)return!0;if(C.kind==="capital")return kt(O)<212&&kt(R)<212||kt(O)<46&&R>0&&R<320;if(C.kind==="town"||C.kind==="port"){let U=C.kind==="town"?148:122;if(kt(O)<U&&kt(R)<70||kt(R)<U&&kt(O)<70)return!0}return["port","manor","farm"].includes(C.kind)?kt(O)<94&&kt(R)<106:s?C.kind==="town"&&kt(O)<69&&kt(R)<69:O*O+R*R<(C.kind==="town"?100:120)**2||kt(O)<34&&R>0&&R<211}))continue;let D=n===0?Jc(i,v,y,coastDistance(i,v,y)):Ne(i,v,y);gn.position.set(v,D,y),gn.rotation.set(0,M,0);let w=_*(s?.91:1.02+.42*b);gn.scale.set(w,w*(s?1:1.1+.25*rt(v)),w);let T=pn(i,v,y);l.push(T.dark,T.magic,T.play),gn.scale.y*=1+.32*T.magic+.29*T.dark,gn.updateMatrix(),o.push(...gn.matrix.elements)}if(!o.length)return null;let d=pn(i,(t+.5)*r,(e+.5)*r),u=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,f=d.play>.48?"candy":d.dark>.39?"thorn":"gem",g=u?f+n:i.biome+":"+i.style+":"+n;Xc.has(g)||Xc.set(g,u?r1(f,n===2):s?s1(i,rand(571)):i1(i.biome,i.style,rand(159+i.style),n===2));let x=Xc.get(g),m=new to(x,x.attributes.uv?Nc(Rs):Rs,o.length/16);return m.instanceMatrix.array.set(o),m.instanceColor=new vs(new Float32Array(l),3),m.castShadow=n===2,m.receiveShadow=n>=2,m}function o1(i){let t=[],e=new xe,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let c=0;c<l;c++){let d=c*2.4+i.id*.37,u=.21+n()*.61,f=gt(d)*i.w*u,g=rt(d)*i.h*u;c||(f=-mn(451,i.w*.23),g=-mn(874,i.h*.31));let x=coastDistance(i,f,g);if(x<270||i.sites.some(C=>kn(f-C.x,g-C.z)<450)||roadDistance(i,f,g)<360)continue;let m=mn(x*.95,(c?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&c%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(c+i.id)%5],v=s||i.biome==="tundra"||p==="horn"&&m>470&&i.relief==="cordillera",y=mn(roadDistance(i,f,g)*.74,x*.72,...i.sites.map(C=>(kn(f-C.x,g-C.z)-(C.kind==="capital"?275:165))*.72),m*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),_=n()*ve,M=n()*.44-.22,b=n()*ve,S=Ne(i,f,g)+m*.9,D={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],w=[],T=18;t.push([f,g,y*(p==="spine"?.36:.68)+2]);for(let C=0;C<D.length;C++){let O=[],R=[0,.15,.36,.56,.75,.9,.97,1][C];for(let U=0;U<T;U++){let H=U*ve/T,A=.14*rt(5*H+_+R)+.095*gt(8*H-2*R)+.11*rt(3*H+_),N=D[C]*(.94+A+.05*n()),F=y*(N*gt(H)+R*M),q=y*N*rt(H)*(p==="spine"?.5:.87),E=f+F*gt(b)-q*rt(b),z=g+q*gt(b)+F*rt(b),V=S-m*(1-R)*.93;C?C<7&&(V+=m*((n()-.5)*.072+.09*A+.038*rt(4*H+_))):V=Math.min(V,Ne(i,E,z))-32,p==="caldera"&&C>5&&(V-=m*(C===6?.17:.26)),O.push([E,V,z])}if(C===1)for(let[U,,H]of O)t.push([f+.89*(U-f),g+.89*(H-g),y*.25+2]);w.push(O)}for(let C=1;C<w.length;C++)for(let O=0;O<T;O++){let R=(O+1)%T,U=w[C-1][O],H=w[C-1][R],A=w[C][R],N=w[C][O],F=C/7,q=.5+.5*gt(5*O+_),E=cn(r).clone().lerp(cn(a),.24+.46*F+.25*q);p==="mesa"&&E.multiplyScalar(C%2?.97:.71),v?E.lerp(cn("#f1f9ff"),Wt((F-.53+.23*gt(3*O+_))*3.8)):p==="caldera"&&C>5?E.lerp(cn("#ff6225"),C===7?.94:.35):p!=="horn"&&p!=="spine"&&E.lerp(cn(o),Wt((F-.72)*3.9)*.84),e.tri(U,N,H,E),C<7&&e.tri(H,N,A,E)}}if(!e.p.length)return null;let h=e.finish(xf);return h.userData.blocks=t,h.castShadow=!1,h}function qc(i,t,e,n,s){let[r,a,o]=[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,h=l?52:26,c=130/h,d=l?2:s.paving===0?1:6,u=12/d;for(let f=0;f<2;f++){let g=(x,m)=>{let p=t+(f?x:m),v=e+(f?m:x);return[p,n(p,v)+.105,v]};for(let x=-h/2;x<h/2;x++){let m=x*c;if(!(f&&kt(m+c/2)<5))for(let p=0;p<d;p++){let v=p*u-6,y=d>2&&(p===0||p===d-1)?o:(p+x)%3?r:a,_=m+c-(l?.15:.04),M=g(m,v),b=g(_,v),S=g(_,v+u-.04),D=g(m,v+u-.04);i.tri(M,b,S,y),i.tri(S,D,M,y)}}}}function a1(i,t,e,n){let s=new xe,r=rand(i.id*7919+e*3517+6931),a=(l,h)=>Ne(i,l,h);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,h=i.id?0:-74,c=a(l,h);if(n1(s,i,l,c,h,r,n)||Kg(s,i,l,c,h,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(je(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let d=i.type==="sakura"?2:3;for(let u of[-1,1])for(let f=0;f<d;f++){let g=u*(87+(i.type==="canal"?24:0)),x=(f-1)*119;coastDistance(i,g,x)<134||(yo(s,i,g,x,a,rand(32191+i.id*179+f*691+u),n),n&&qc(s,g,x,a,i))}}if(i.type==="sakura"&&n)for(let d=0;d<2;d++){let u=37-36*d;for(let f=-10;f<10;f++){let g=f*2,x=c+22+.032*g*g;if(s.bar("#623944",[g,x,u],[g+2,c+22+.032*(g+2)**2,u],.083),f%2===0){s.part("round",f%4?"#f73929":"#ff9d30",g,x-1.3,u,.8,1.17,.8);for(let m of[-1,1])s.part("cylinder","#722934",g,x-1.3+m,u,.45,.33,.45);s.part("cone","#ffc960",g,x-2.86,u,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?of(s,i,t,a,r,n,yo,qc):t.kind==="ward"?ff(s,i,t,a,n):t.kind==="town"?(yo(s,i,t.x,t.z,a,r,n),n&&qc(s,t.x,t.z,a,i)):uf(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Bi);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let h=new xe;if(!$h(h,i,t,l))continue;let c=h.finish(Bi);c.castShadow=n,o.add(c),o.userData.fleet.push(c)}}if(s.rotor){let l=s.rotor.finish(Bi);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function c1(i,t,e){let n=new xe,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let h=0;h<96;h++){let c=(t+s())*144,d=(e+s())*144,u=coastDistance(i,c,d);if(u<1||u>68||i.port&&kt(c-i.port.x)<26&&kt(d-i.port.shore)<130||roadDistance(i,c,d)<14)continue;let f=Ne(i,c,d),g=pn(i,c,d);if(rt(c*.044+i.id)+gt(d*.059)>.73||r&&s()<.37){let m=.45+s()*1.34;for(let p=0;p<5;p++){let v=c+rt(p*2.4)*p*m,y=d+gt(p*2.4)*p*m,_=Ne(i,v,y),M=(2.1-.39*p)*m;n.part("ball",p%2?"#807976":o,v,_-.16,y,M,.58*M,.74*M,p),r&&n.part("ball","#e5faff",v,_+.19*M,y,M*.95,.46*M,.72*M,p)}}else if(u>27&&!r&&!a){u>42&&s()<.15&&["palm","coral"].includes(i.biome)&&vf(n,c,f,d,.72,s);let m=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let v=p*2.4,y=c+2.8*rt(v)*s(),_=d+2.8*gt(v)*s(),M=f+1+s()*2.2;n.tri([y-.26,f-.52,_],[y+.21,f-.5,_+.15],[y+2*rt(v),M,_+gt(v)],p%4?m:"#ead88b")}if(g.magic>.38)for(let p=0;p<3;p++)n.part("ball",g.glow,c+rt(p*3)*2,f+2.16,d+gt(p*3)*2,.46,.44,.42)}else if(u>10&&!r&&s()<.16)n.bar("#9a7550",[c-3,f+.04,d-1],[c+3,f+.19,d+1],.43),n.bar("#bb9465",[c,f+.21,d],[c-1,f+.54,d+2],.25);else if(u<26&&!r){let m=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let v=p*ve/5;n.tri([c-.19*gt(v),f+.1,d+.19*rt(v)],[c+.19*gt(v),f+.12,d-.19*rt(v)],[c+rt(v)*.85,f+.11,d+gt(v)*.85],m)}n.part("ball",m,c,f+.09,d,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(Bi);return l.castShadow=!1,l}function l1(i){let t=new Map,e=-1e6,n=0;function s(a){a&&(i.remove(a),a.isInstancedMesh?a.dispose():a.traverse(o=>{o.material.userData.routes&&(o.material.userData.routes.dispose(),o.material.dispose()),o.geometry.dispose()}))}function r(a,o,l=!1){if(!(!l&&kn(e-a,n-o)<20)){e=a,n=o;for(let h of worlds){let m=function(y,_){if(!g.has(y)){let M=_();g.set(y,M),M&&(M.position.set(h.x,0,h.y),i.add(M))}return x.add(y),g.get(y)},v=function(y,_,M){let b=Math.floor((c-_)/y),S=Math.floor((c+_)/y),D=Math.floor((d-_)/y),w=Math.floor((d+_)/y);for(let T=b;T<=S;T++)for(let C=D;C<=w;C++){let O=(T+.5)*y,R=(C+.5)*y,U=kn(O-c,R-d);U>_||kt(O)>1.25*h.w+y||kt(R)>1.25*h.h+y||M(T,C,U)}},c=a-h.x,d=o-h.y,u=t.get(h);if(kt(c)>1.25*h.w+2900||kt(d)>1.25*h.h+2900){if(u){for(let y of u.parts.values())s(y);t.delete(h)}continue}planRoads(h);let f=u||{parts:new Map,blocks:[]},g=f.parts,x=new Set;f.rotors=[],f.fleet=[],f.blocks=[],t.set(h,f);let p=m("p",()=>o1(h));if(p)for(let y of p.userData.blocks)kt(c-y[0])<510&&kt(d-y[1])<510&&f.blocks.push(y);for(let y=0;y<h.districts.length;y++){let _=h.districts[y],M=kn(c-_.x,d-_.z);if(M>(_.kind==="ward"?1320:2300))continue;let b=M<(_.kind==="capital"?525:390),S=m("s"+y+":"+b,()=>a1(h,_,y,b));b&&f.blocks.push(...S.userData.blocks),S.userData.fleet&&f.fleet.push(...S.userData.fleet),S.userData.rotor&&f.rotors.push(S.userData.rotor)}v(So,2620,(y,_,M)=>{let b=M<645;m("g"+y+":"+_+":"+b,()=>jg(h,y,_,b))}),v(144,870,(y,_,M)=>{let b=M<160?2:0;m("t"+y+":"+_+":"+b,()=>mf(h,y,_,b))}),kt(coastDistance(h,c,d))<510&&v(144,335,(y,_)=>m("beach"+y+":"+_,()=>c1(h,y,_))),v(48,113,(y,_)=>m("f"+y+":"+_,()=>mf(h,y,_,3)));for(let[y,_]of g)x.has(y)||(s(_),g.delete(y))}}}return{nearby:t,stream:r}}var h1=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function f1(i){let t=new me,e=[],n=new xe;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let _ of[-1,1]){n.part("round","#10263d",_*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",_*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[_*2,0,-5],[_*4,2,-10],.57);let M=new xe;M.tri([0,0,-6],[17*_,.4,1],[0,0,6],"#25a8b7"),M.tri([0,0,-6],[17*_,.4,1],[13*_,.5,-3],"#ffb23e"),M.tri([0,0,6],[17*_,.4,1],[7*_,.2,6],"#154771");for(let S=0;S<5;S++)M.part("ball","#ffe69e",(3+2*S)*_,.11*S,-2+.5*S,.63,.26,1.2);let b=M.finish();b.position.x=1.4*_,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new me,r=new xe,a=new xe;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let _ of[-1,1])for(let M of[-1,1])r.part("cliff","#318579",4*_,3,2.35*M,1.63,8,1.54);for(let _=0;_<8;_++)r.part("ball","#47a085",6+_*1.85,7-_*.45,0,3,3-_*.32,3-_*.32),r.part("cone","#ff945f",_*2,12-_*.85,0,1.6-_*.14,4-_*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let _ of[-1,1])a.part("round","#173345",-6.7,15.7,_*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,_*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,_],[-3,20,3*_],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=Ps.clone();for(let _ of[s,t])_.traverse(M=>{M.isMesh&&(M.material=l)});let h=rand(4841),c=430,d=new Re,u=new Be(new Float32Array(3*c),3),f=Array.from({length:c},()=>[h()*86,h()*48,h()*86]);d.setAttribute("position",u);let g=new Js(d,new ys({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));g.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},g.frustumCulled=!1,i.add(g);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},m=(_,M)=>_-M*Math.floor(_/M)-M*.5,p=-9999,v=0,y=!1;return(_,M,b,S,D,w,T)=>{let C=w.power*T;l.color.setRGB(1,1,1).lerp(w.stone,.73*C),l.emissive.copy(w.glow).multiplyScalar(.057*C);let O=M?.type;if(s.visible=["pine","forest","spore","cactus"].includes(O),s.visible){let E=_*.21,z=22+4*gt(E),V=103+4*rt(E);s.position.set(M.x+z,Ne(M,z,V),M.y+V),s.rotation.y=.28+.15*rt(E),o.rotation.z=.24+.36*rt(_*.8),o.rotation.x=.17*gt(E)}kn(b-p,D-v)>330&&(p=b,v=D,y=!M);let R=_*.19,U=p+rt(R)*84,H=v-(y?142:34)-gt(R)*56,A=islandAt(U,H),N=1-Wt((kn(U-b,H-D)-58)/48),F=y?4+8*rt(2*R)+N*(S+52):S+55+13*rt(R);if(t.position.set(U,Ae(F,A?Ne(A,U-A.x,H-A.y)+35:0),H),t.rotation.set(.09*gt(2*R),-Ue/2-R,.17*rt(R),"YXZ"),e[0].rotation.z=rt(_*2)*.39,e[1].rotation.z=-e[0].rotation.z,g.visible=!!x[O]||C>.015,!g.visible)return;g.material.opacity=x[O]?.84:C*.83,g.material.size=.33+.24*w.magic*T,g.material.color.setHex(x[O]||16772524).lerp(w.glow,C);let q=["snow","sakura","sky","crystal"].includes(O);for(let E=0;E<c;E++){let[z,V,Y]=f[E],W=1.2+C*3.4;u.setXYZ(E,b+m(z-b+rt(_+E)*W+_*2,86),S+14+m(V-S+_*(q?-3:2)+C*rt(_*.81+E)*3,48),D+m(Y-D+gt(_+E)*W,86))}u.needsUpdate=!0}}var bf=`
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
`,u1=bf+`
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
}`,d1=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,p1=bf+`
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
}`,ir={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function m1(i){let t=new Re,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,h=n()*120;e.push(o,l,h,o,l,h)}t.setAttribute("position",new le(e,3));let s={clock:{value:0},force:{value:0}},r=new io(t,new Ve({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Kr({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=fo;let e=new xs,n=new ze(61,1,.34,6500);e.fog=new Qr(13494772,57e-5);let s=new ho(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new ao(16776703,10205642,1.85),a=new lo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},h=f1(e),c=Oh(t,e,n,o,l),d=zn(13494772),u=zn(16755322),f=zn(3690377),g=zn(16772816),x=zn(9555967),m=zn(16750417),p=m1(e),v={grain:rr,cloudRoll:zh(rand(819)),solar:{value:Vi()},luna:{value:Vi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:zn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:zn(16777215)},zenith:{value:zn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:ir.clear[4]}},y=new be(new so(5260,42,24),new Ve({side:ke,vertexShader:h1,fragmentShader:u1,uniforms:v,depthWrite:!1})),_=new be(new xi(2,2,96,96),new Ve({vertexShader:d1,fragmentShader:p1,uniforms:v}));_.frustumCulled=!1,_.rotation.x=-Ue/2,e.add(y,_);let M=rand(905),b=new Re,S=[];for(let P=0;P<120;P++)S.push((M()<.5?1:-1)*(1+M()*2),M(),M());b.setAttribute("position",new le(S,3));let D=new Js(b,new ys({size:.56,color:15466495,transparent:!0,opacity:.82}));D.frustumCulled=!1,e.add(D);let w=cf(xe,{Group:me}),T=lf(xe,{Group:me});e.add(w.group,T);let C=new xe;for(let P=0;P<4;P++){let X=P*1.53+.32,tt=rt(X)*781,at=gt(X)*781,k=125+P*20;C.part("ball","#776355",tt,k,at,58,32,49),C.part("cylinder","#88bd4a",tt,k+20,at,44,7,44);for(let ht=0;ht<7;ht++)C.part("round","#fffdfa",tt+gt(ht)*31,k-9,at+rt(ht)*31,26,12,24),C.part("cone","#317b4c",tt+gt(ht)*26,k+33,at+rt(ht)*26,8,26,8);C.part("cylinder","#ffdf9d",tt,k+38,at,10,31,10),C.part("cone","#198287",tt,k+66,at,13,29,13)}let O=C.finish();e.add(O);let R=new xe;for(let P=0;P<45;P++){let X=P*2.4,tt=69+M()*270,at=38+M()*117,k=rt(X)*tt,ht=gt(X)*tt;R.part("round",P%3?"#ff6b32":"#ffb44e",k,at,ht,1.65,2.7,1.65),R.part("cylinder","#77333d",k,at-2,ht,1.27,.42,1.27),R.part("ball","#fff3ad",k,at-2.3,ht,.74,.85,.74),R.part("box","#e34530",k,at-3.61,ht,.25,2,.13)}let U=R.finish(Bi);U.castShadow=!1,e.add(U);let H=[];for(let P=0;P<9;P++){let X=new me;for(let tt of[-1,1]){let at=new xe;at.tri([0,0,0],[tt*2,.5,0],[0,0,1.1],"#fffefa"),at.tri([tt*2,.5,0],[tt*3.4,.22,.6],[0,0,1.1],"#fffbec"),X.add(at.finish())}H.push(X),e.add(X)}let{nearby:A,stream:N}=l1(e),F=Bh(e,xe,Ne),q=Gh(e,xe,Ne,worlds,climateAt),E=Kh(e,xe,Ne),z=tf(e,xe,Ne),V=rf(xe,e,Ne,A),Y=Ue,W=1,Z=0,G=0,$=0;function it(){W=Math.min(devicePixelRatio||1,1.55,gf(185e4/(innerWidth*innerHeight))),t.setPixelRatio(W),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}it(),addEventListener("resize",it);function lt(P,X,tt,at,k){let ht=player.x,dt=player.y,vt=P/1e3,xt=Mo(X,ht,dt),{weather:Ot,strength:Mt,offshore:B,coast:I}=X?{weather:X.weather,strength:1}:climateAt(ht,dt),[et,ft,pt,ct,It]=ir[Ot]||ir.clear,yt=ct*Mt,Ct=Ot==="aurora"?Mt:0,Kt=gt(vt*ve/360),mt=l.value=Wt((.08-Kt)*2.3),At=o.value=Wt(1-kt(Kt-.08)*2.1),Ft=vt*ve/360,Bt=v.solar.value.set(.47-.38*rt(Ft),.41*Kt+.044,-.88).normalize(),Rt=v.luna.value.set(-.36+.4*rt(Ft),-.42*Kt+.03,-.9).normalize();s.intensity=(2.32-mt*1.16)*(1-yt*.61),s.color.copy(g).lerp(m,At).lerp(x,mt),r.intensity=1.91-.97*mt-.31*At,r.color.setHex(16776703).lerp(x,mt).lerp(cn(et),Mt*.25),e.fog.color.copy(d).lerp(cn(et),Mt).lerp(u,At*.91).lerp(f,mt*.94),e.fog.density=ir.clear[4]+(It-ir.clear[4])*Mt;let jt=X||I,Nt=jt?pn(jt,ht-jt.x,dt-jt.y):er,ee=X?1:1-Wt(B/650),J=Nt.dark*ee,bt=Nt.magic*ee,ot=Nt.power*ee;a.position.set(ht,xt+6,dt),a.intensity=(3+41*mt)*J,h(vt,X,ht,xt,dt,Nt,ee),v.gloom.value=J,v.spell.value=bt,v.joy.value=Nt.play*ee,v.ember.value=Nt.red*ee,v.realmSky.value.copy(Nt.sky).multiplyScalar(1-.83*mt).convertLinearToSRGB(),e.fog.color.lerp(Nt.fog,ot*.89).multiplyScalar(1-ot*.66*mt),e.fog.density+=Nt.mist*ee,s.intensity*=1-.63*J+.17*bt,s.color.lerp(Nt.glow,ot*.31),r.color.lerp(Nt.fog,ot*.48),r.intensity*=1-.41*J+.15*bt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(cn(ft)).multiplyScalar(1-mt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=Mt*pt,v.storm.value=yt,v.t.value=vt,v.curtain.value=Ct*(.56+.44*mt),v.bow.value=(1-J)*(Ot==="bloom"||Ot==="rain"?Mt:0)*(1-mt),p(vt,yt),N(ht,dt),E(vt,X,ht,dt),q(vt,X,ht,xt,dt),F(vt,X,ht,dt);for(let Vt of A.values())Vt.fleet.forEach((Jt,qt)=>Jt.position.y=.26*rt(vt*1.6+qt*2));V(vt,X,ht,dt,Nt),z(vt,X,ht,dt,mt,dir,B);for(let Vt of A.values())for(let Jt of Vt.rotors)Jt.rotation.z=vt*.44;_.position.set(ht,0,dt),y.position.set(ht,xt,dt),O.position.set(ht,Ae(xt+40,X?.type==="sky"?525:154)+rt(vt*.3)*6,dt),U.visible=!!X&&["spore","sakura","town"].includes(X.type),U.visible&&U.position.set(X.x+rt(vt*.13)*21,23+rt(vt*.31)*7,X.y+gt(vt*.11)*19),O.visible=X?.type==="sky"||Ot==="bloom"&&Mt>.45,s.target.position.set(ht,xt,dt),s.position.copy(Bt).lerp(Rt,mt),s.position.y=Ae(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Vt=0;Vt<H.length;Vt++){let Jt=H[Vt],qt=vt*.11+Vt*.74;Jt.position.set(ht+rt(qt)*(90+12*Vt),38+xt+rt(Vt*5)*12,dt+gt(qt)*131),Jt.rotation.y=qt,Jt.children[0].rotation.z=rt(vt*4+Vt)*.4,Jt.children[1].rotation.z=-Jt.children[0].rotation.z}wo.value=vt,w.group.userData.tick(vt,walking),T.userData.tick(vt,walking),(walking||dir===-Ue/2)&&(Y=Ue/2-dir),w.group.visible=!!X&&!k,T.visible=!X&&!k,w.group.position.set(ht,xt+(walking?.19*kt(rt(gait)):0),dt),w.group.rotation.y=Y;for(let Vt=0;Vt<2;Vt++){let Jt=walking?rt(gait+Vt*Ue):0;w.legs[Vt].rotation.x=Jt*.69,w.arms[Vt].rotation.x=-Jt*.52}let ut=rt(ht*.086+dt*.044+vt*1.45)+.57*gt(ht*.14-dt*.094-vt*1.93);T.position.set(ht,.16+ut*(.26+.23*yt),dt),T.rotation.set(.03*rt(vt),Y,.055*rt(1.5*vt),"YXZ");let Tt=(X?25:42)/zoom,St=X?5.5:9;if(D.visible=walking&&!X,D.visible){D.position.set(ht,0,dt),D.rotation.y=Y;let Vt=b.attributes.position;for(let Jt=0;Jt<120;Jt++){let qt=(S[Jt*3+2]+vt*1.3)%1;Vt.setXYZ(Jt,S[Jt*3]*(1+qt*1.9),.15+S[Jt*3+1]*(1-qt),-3-23*qt)}Vt.needsUpdate=!0}if(k)n.position.set(ht,xt+St,dt),n.lookAt(ht+rt(tt),xt+St+Math.tan(.28-at),dt-gt(tt));else{let Vt=ht-rt(tt)*Tt*gt(at),Jt=dt+gt(tt)*Tt*gt(at),qt=islandAt(Vt,Jt);n.position.set(Vt,Ae(xt+St+rt(at)*Tt,2+Mo(qt,Vt,Jt)),Jt),n.lookAt(ht,xt+St+Tt*.173,dt)}Zc.value.set(ht,xt+3,dt),c();let Ht=P-Z;Z=P,Ht>0&&Ht<2e3&&($+=Ht,++G===25&&($/25>32&&W>.77&&(W*=.83,t.setPixelRatio(W)),$=G=0))}return lt.grade=(P,X,tt,at,k)=>Math.abs(Mo(P,X+at*10,tt+k*10)-Mo(P,X,tt))*.1,lt.landAt=P=>{let X=islandAt(P.x,P.y);if(!X)return;N(P.x,P.y,!0);let tt=A.get(X).blocks.slice();if(X.type==="ridge"){for(let[k,ht]of A)if(k!==X&&k.type==="ridge")for(let[dt,vt,xt]of ht.blocks)tt.push([dt+k.x-X.x,vt+k.y-X.y,xt])}let at=(k,ht)=>!tt.some(([dt,vt,xt])=>(k-X.x-dt)**2+(ht-X.y-vt)**2<xt*xt);if(!at(P.x,P.y))for(let k=3;k<Ae(X.w,X.h);k+=3)for(let ht=0;ht<36;ht++){let dt=P.x+rt(ht*ve/36)*k,vt=P.y+gt(ht*ve/36)*k;if(at(dt,vt)&&islandAt(dt,vt)===X){P.x=dt,P.y=vt;return}}},lt.blocked=(P,X)=>{let tt=islandAt(P,X),at=A.get(tt);if(!at)return!1;function k(ht,dt){return dt.blocks.some(([vt,xt,Ot])=>{let Mt=ht.x+vt,B=ht.y+xt,I=(P-Mt)**2+(X-B)**2;return I<Ot*Ot&&I<(player.x-Mt)**2+(player.y-B)**2})}if(k(tt,at))return!0;if(tt.type==="ridge"){for(let[ht,dt]of A)if(ht!==tt&&ht.type==="ridge"&&k(ht,dt))return!0}return!1},lt.legend=go,lt.sightings=q.sites,lt.population=P=>[jh(P),go(P)].filter(Boolean).join(" \xB7 "),lt.realm=pn,lt.routeNames=qh,lt};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
