/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var Of=0,gl=1,zf=2;var Mo=1,kf=2,ni=3,Ti=0,je=1,In=2,Si=0,ds=1,xl=2,_l=3,vl=4,Bf=5,zi=100,Vf=101,Hf=102,Gf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,xa=204,_a=205,Jf=206,$f=207,jf=208,Kf=209,Qf=210,tu=211,eu=212,nu=213,iu=214,va=0,ya=1,ba=2,xs=3,Ma=4,Sa=5,wa=6,Ta=7,Nc=0,su=1,ru=2,wi=0,ou=1,au=2,cu=3,lu=4,hu=5,fu=6,uu=7;var Ah=300,_s=301,vs=302,Ea=303,Aa=304,So=306,Hi=1e3,Vi=1001,Ca=1002,dn=1003,du=1004;var _r=1005;var bn=1006,zo=1007;var si=1008;var ai=1009,Ch=1010,Rh=1011,nr=1012,Fc=1013,ci=1014,Vn=1015,lr=1016,Oc=1017,zc=1018,ys=1020,Ih=35902,Ph=1021,Dh=1022,Pn=1023,Lh=1024,Uh=1025,ps=1026,bs=1027,kc=1028,Bc=1029,Nh=1030,Vc=1031;var Hc=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Ra=35840,Ia=35841,Pa=35842,Da=35843,La=36196,Ua=37492,Na=37496,Fa=37808,Oa=37809,za=37810,ka=37811,Ba=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,Jr=36492,$a=36494,ja=36495,Fh=36283,Ka=36284,Qa=36285,tc=36286;var $r=2300,ec=2301,ko=2302,yl=2400,bl=2401,Ml=2402;var pu=3200,mu=3201;var Oh=0,gu=1,Mi="",vn="srgb",Ps="srgb-linear",wo="linear",fe="srgb";var ji=7680;var Sl=519,xu=512,_u=513,vu=514,zh=515,yu=516,bu=517,Mu=518,Su=519,wl=35044;var Tl="300 es",ri=2e3,jr=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bo=Math.PI/180,nc=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function Ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],T=s[4],y=s[7],w=s[2],_=s[5],S=s[8];return r[0]=a*g+o*v+l*w,r[3]=a*x+o*T+l*_,r[6]=a*p+o*y+l*S,r[1]=c*g+h*v+f*w,r[4]=c*x+h*T+f*_,r[7]=c*p+h*y+f*S,r[2]=u*g+d*v+m*w,r[5]=u*x+d*T+m*_,r[8]=u*p+d*y+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ho=new jt;function kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=Kr("canvas");return i.style.display="block",i}var El={};function Qs(i){i in El||(El[i]=!0,console.warn(i))}function Eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Au(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?wo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Al=[.64,.33,.3,.6,.15,.06],Cl=[.2126,.7152,.0722],Rl=[.3127,.329],Il=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Ps]:{primaries:Al,whitePoint:Rl,transfer:wo,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Cl,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:Al,whitePoint:Rl,transfer:fe,toXYZ:Il,fromXYZ:Pl,luminanceCoefficients:Cl,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var Ki,ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=Kr("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ru=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Go(s[a].image)):r.push(Go(s[a]))}else r=Go(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Iu=0,an=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=bn,a=si,o=Pn,l=ai,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=hr(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Ah;an.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(d+1)/2,w=(p+1)/2,_=(h+u)/4,S=(f+g)/4,C=(m+x)/4;return T>y&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=_/n,r=S/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=_/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(f-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==m){let x=1-o,p=l*u+c*d+h*m+f*g,v=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let w=Math.sqrt(T),_=Math.atan2(w,p*v);x=Math.sin(x*_)/w,o=Math.sin(o*_)/w}let y=o*v;if(l=l*x+u*y,c=c*x+d*y,h=h*x+m*y,f=f*x+g*y,x===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new tt,Dl=new Hn,li=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),yr.subVectors(this.max,Xs),Qi.subVectors(t.a,Xs),ts.subVectors(t.b,Xs),es.subVectors(t.c,Xs),gi.subVectors(ts,Qi),xi.subVectors(es,ts),Pi.subVectors(Qi,es);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Pi.z,Pi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Pi.z,0,-Pi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Pi.y,Pi.x,0];return!Xo(e,Qi,ts,es,yr)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,Qi,ts,es,yr))?!1:(br.crossVectors(gi,xi),e=[br.x,br.y,br.z],Xo(e,Qi,ts,es,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],An=new tt,vr=new li,Qi=new tt,ts=new tt,es=new tt,gi=new tt,xi=new tt,Pi=new tt,Xs=new tt,yr=new tt,br=new tt,Di=new tt;function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pu=new li,qs=new tt,qo=new tt,hi=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(qo)),this.expandByPoint(qs.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new tt,Yo=new tt,Mr=new tt,_i=new tt,Zo=new tt,Sr=new tt,Jo=new tt,ir=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Yo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=_i.dot(this.direction),l=-_i.dot(Mr),c=_i.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yo).addScaledVector(Mr,u),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){Zo.subVectors(e,t),Sr.subVectors(n,t),Jo.crossVectors(Zo,Sr);let a=this.direction.dot(Jo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,t);let l=o*this.direction.dot(Sr.crossVectors(_i,Sr));if(l<0)return null;let c=o*this.direction.dot(Zo.cross(_i));if(c<0||l+c>a)return null;let h=-o*_i.dot(Jo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Du,t,Lu)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),vi.crossVectors(n,fn),vi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),vi.crossVectors(n,fn)),vi.normalize(),wr.crossVectors(fn,vi),s[0]=vi.x,s[4]=wr.x,s[8]=fn.x,s[1]=vi.y,s[5]=wr.y,s[9]=fn.y,s[2]=vi.z,s[6]=wr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],T=n[7],y=n[11],w=n[15],_=s[0],S=s[4],C=s[8],E=s[12],M=s[1],A=s[5],O=s[9],D=s[13],U=s[2],H=s[6],k=s[10],q=s[14],F=s[3],N=s[7],b=s[11],R=s[15];return r[0]=a*_+o*M+l*U+c*F,r[4]=a*S+o*A+l*H+c*N,r[8]=a*C+o*O+l*k+c*b,r[12]=a*E+o*D+l*q+c*R,r[1]=h*_+f*M+u*U+d*F,r[5]=h*S+f*A+u*H+d*N,r[9]=h*C+f*O+u*k+d*b,r[13]=h*E+f*D+u*q+d*R,r[2]=m*_+g*M+x*U+p*F,r[6]=m*S+g*A+x*H+p*N,r[10]=m*C+g*O+x*k+p*b,r[14]=m*E+g*D+x*q+p*R,r[3]=v*_+T*M+y*U+w*F,r[7]=v*S+T*A+y*H+w*N,r[11]=v*C+T*O+y*k+w*b,r[15]=v*E+T*D+y*q+w*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+g*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+x*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=f*x*c-g*u*c+g*l*d-o*x*d-f*l*p+o*u*p,T=m*u*c-h*x*c-m*l*d+a*x*d+h*l*p-a*u*p,y=h*g*c-m*f*c+m*o*d-a*g*d-h*o*p+a*f*p,w=m*f*l-h*g*l-m*o*u+a*g*u+h*o*x-a*f*x,_=e*v+n*T+s*y+r*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=v*S,t[1]=(g*u*r-f*x*r-g*s*d+n*x*d+f*s*p-n*u*p)*S,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*p+n*l*p)*S,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*S,t[4]=T*S,t[5]=(h*x*r-m*u*r+m*s*d-e*x*d-h*s*p+e*u*p)*S,t[6]=(m*l*r-a*x*r-m*s*c+e*x*c+a*s*p-e*l*p)*S,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*S,t[8]=y*S,t[9]=(m*f*r-h*g*r-m*n*d+e*g*d+h*n*p-e*f*p)*S,t[10]=(a*g*r-m*o*r+m*n*c-e*g*c-a*n*p+e*o*p)*S,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*S,t[12]=w*S,t[13]=(h*g*s-m*f*s+m*n*u-e*g*u-h*n*x+e*f*x)*S,t[14]=(m*o*s-a*g*s-m*n*l+e*g*l+a*n*x-e*o*x)*S,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,g=a*h,x=a*f,p=o*f,v=l*c,T=l*h,y=l*f,w=n.x,_=n.y,S=n.z;return s[0]=(1-(g+p))*w,s[1]=(d+y)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(d-y)*_,s[5]=(1-(u+p))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(m+T)*S,s[9]=(x-v)*S,s[10]=(1-(u+g))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),o=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let c=1/r,h=1/a,f=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(o===ri)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===jr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h,m,g;if(o===ri)m=(a+r)*f,g=-2*f;else if(o===jr)m=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new tt,Cn=new me,Du=new tt(0,0,0),Lu=new tt(1,1,1),vi=new tt,wr=new tt,fn=new tt,Ll=new me,Ul=new Hn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uu=0,Nl=new tt,is=new Hn,Qn=new me,Tr=new tt,Ys=new tt,Nu=new tt,Fu=new Hn,Fl=new tt(1,0,0),Ol=new tt(0,1,0),zl=new tt(0,0,1),kl={type:"added"},Ou={type:"removed"},ss={type:"childadded",child:null},$o={type:"childremoved",child:null},Ue=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Gn,n=new Hn,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Ys,Tr,this.up):Qn.lookAt(Tr,Ys,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Qn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ou),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new tt(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new tt,ti=new tt,jo=new tt,ei=new tt,rs=new tt,os=new tt,Bl=new tt,Ko=new tt,Qo=new tt,ta=new tt,ea=new ue,na=new ue,ia=new ue,ki=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),ti.subVectors(n,e),jo.subVectors(t,e);let a=Rn.dot(Rn),o=Rn.dot(ti),l=Rn.dot(jo),c=ti.dot(ti),h=ti.dot(jo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(a,ei.y),l.addScaledVector(o,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ea,r.x),a.addScaledVector(na,r.y),a.addScaledVector(ia,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),ti.subVectors(t,e),Rn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),os.subVectors(r,n),Ko.subVectors(t,n);let l=rs.dot(Ko),c=os.dot(Ko);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);let h=rs.dot(Qo),f=os.dot(Qo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);ta.subVectors(t,r);let d=rs.dot(ta),m=os.dot(ta);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(os,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Bl.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Bl,o);let p=1/(x+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(rs,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function sa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=wu(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sa(a,r,t+1/3),this.g=sa(a,r,t),this.b=sa(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return re.fromWorkingColorSpace(Je.copy(this),t),Math.round(on(Je.r*255,0,255))*65536+Math.round(on(Je.g*255,0,255))*256+Math.round(on(Je.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=vn){re.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Er);let n=Vo(yi.h,Er.h,e),s=Vo(yi.s,Er.s,e),r=Vo(yi.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Wt;Wt.NAMES=Bh;var zu=0,fi=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=hr(),this.name="",this.blending=ds,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},no=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new tt,Ar=new Qt,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wl&&(t.usage=this.usage),t}};var io=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},ku=0,_n=new me,ra=new Ue,as=new tt,un=new li,Zs=new li,ke=new tt,Be=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kh(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(un.min,Zs.min),un.expandByPoint(ke),ke.addVectors(un.max,Zs.max),un.expandByPoint(ke)):(un.expandByPoint(Zs.min),un.expandByPoint(Zs.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),ke.add(as)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new tt,l[C]=new tt;let c=new tt,h=new tt,f=new tt,u=new Qt,d=new Qt,m=new Qt,g=new tt,x=new tt;function p(C,E,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),o[C].add(g),o[E].add(g),o[M].add(g),l[C].add(x),l[E].add(x),l[M].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,E=v.length;C<E;++C){let M=v[C],A=M.start,O=M.count;for(let D=A,U=A+O;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new tt,y=new tt,w=new tt,_=new tt;function S(C){w.fromBufferAttribute(s,C),_.copy(w);let E=o[C];T.copy(E),T.sub(w.multiplyScalar(w.dot(E))).normalize(),y.crossVectors(_,E);let A=y.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,A)}for(let C=0,E=v.length;C<E;++C){let M=v[C],A=M.start,O=M.count;for(let D=A,U=A+O;D<U;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,l=new tt,c=new tt,h=new tt,f=new tt;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Ke(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=new me,Li=new ir,Cr=new hi,Hl=new tt,Rr=new tt,Ir=new tt,Pr=new tt,oa=new tt,Dr=new tt,Gl=new tt,Lr=new tt,Pe=class extends Ue{constructor(t=new Be,e=new no){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(oa.fromBufferAttribute(f,t),a?Dr.addScaledVector(oa,h):Dr.addScaledVector(oa.sub(e),h))}e.add(Dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Cr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Cr,Hl)===null||Li.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Vl.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],v=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,w=T;y<w;y+=3){let _=o.getX(y),S=o.getX(y+1),C=o.getX(y+2);s=Ur(this,p,t,n,c,h,f,_,S,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=o.getX(x),T=o.getX(x+1),y=o.getX(x+2);s=Ur(this,a,t,n,c,h,f,v,T,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],v=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,w=T;y<w;y+=3){let _=y,S=y+1,C=y+2;s=Ur(this,p,t,n,c,h,f,_,S,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=x,T=x+1,y=x+2;s=Ur(this,a,t,n,c,h,f,v,T,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Bu(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ti,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Rr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Pr);let h=Bu(i,t,e,n,Rr,Ir,Pr,Gl);if(h){let f=new tt;ki.getBarycoord(Gl,Rr,Ir,Pr,f),s&&(h.uv=ki.getInterpolatedAttribute(s,o,l,c,f,new Qt)),r&&(h.uv1=ki.getInterpolatedAttribute(r,o,l,c,f,new Qt)),a&&(h.normal=ki.getInterpolatedAttribute(a,o,l,c,f,new tt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new tt,materialIndex:0};ki.getNormal(Rr,Ir,Pr,u.normal),h.face=u,h.barycoord=f}return h}var Gi=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function m(g,x,p,v,T,y,w,_,S,C,E){let M=y/S,A=w/C,O=y/2,D=w/2,U=_/2,H=S+1,k=C+1,q=0,F=0,N=new tt;for(let b=0;b<k;b++){let R=b*A-D;for(let P=0;P<H;P++){let V=P*M-O;N[g]=V*v,N[x]=R*T,N[p]=U,c.push(N.x,N.y,N.z),N[g]=0,N[x]=0,N[p]=_>0?1:-1,h.push(N.x,N.y,N.z),f.push(P/S),f.push(1-b/C),q+=1}}for(let b=0;b<C;b++)for(let R=0;R<S;R++){let P=u+R+H*b,V=u+R+H*(b+1),I=u+(R+1)+H*(b+1),Z=u+(R+1)+H*b;l.push(P,V,Z),l.push(V,I,Z),F+=6}o.addGroup(d,F,E),d+=F,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Vu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Hu={clone:Ms,merge:tn},Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ss=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new tt,Wl=new Qt,Xl=new Qt,$e=class extends Ss{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cs=-90,ls=1,oc=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(cs,ls,t,e);s.layers=this.layers,this.add(s);let r=new $e(cs,ls,t,e);r.layers=this.layers,this.add(r);let a=new $e(cs,ls,t,e);a.layers=this.layers,this.add(a);let o=new $e(cs,ls,t,e);o.layers=this.layers,this.add(o);let l=new $e(cs,ls,t,e);l.layers=this.layers,this.add(l);let c=new $e(cs,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ro=class extends an{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ac=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Si});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=bn),new oc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},aa=new tt,Xu=new tt,qu=new jt,ii=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=aa.subVectors(n,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qu.getNormalMatrix(t),s=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new hi,Nr=new tt,sr=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],v=s[13],T=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,x-d,y-p).normalize(),n[1].setComponents(l+r,u+c,x+d,y+p).normalize(),n[2].setComponents(l+a,u+h,x+m,y+v).normalize(),n[3].setComponents(l-a,u-h,x-m,y-v).normalize(),n[4].setComponents(l-o,u-f,x-g,y-T).normalize(),e===ri)n[5].setComponents(l+o,u+f,x+g,y+T).normalize();else if(e===jr)n[5].setComponents(o,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],g=f[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ai=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*u-a;for(let T=0;T<c;T++){let y=T*f-r;m.push(y,-v,0),g.push(0,0,1),x.push(T/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,y=v+c*(p+1),w=v+1+c*(p+1),_=v+1+c*p;d.push(T,y,_),d.push(y,w,_)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ad=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vd=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kd=`uniform bool receiveShadow;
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
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`struct PhysicalMaterial {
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
}`,Yd=`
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,ym=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:$u,alphamap_pars_fragment:ju,alphatest_fragment:Ku,alphatest_pars_fragment:Qu,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:od,iridescence_fragment:ad,bumpmap_pars_fragment:cd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:ud,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:xd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:vd,displacementmap_pars_vertex:yd,displacementmap_vertex:bd,emissivemap_fragment:Md,emissivemap_pars_fragment:Sd,colorspace_fragment:wd,colorspace_pars_fragment:Td,envmap_fragment:Ed,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Cd,envmap_pars_vertex:Rd,envmap_physical_pars_fragment:Bd,envmap_vertex:Id,fog_vertex:Pd,fog_pars_vertex:Dd,fog_fragment:Ld,fog_pars_fragment:Ud,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:zd,lights_pars_begin:kd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:Zd,lights_fragment_end:Jd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Qd,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:op,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:hp,normal_fragment_begin:fp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:vp,iridescence_pars_fragment:yp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Pp,shadowmask_pars_fragment:Dp,skinbase_vertex:Lp,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Bp,transmission_fragment:Vp,transmission_pars_fragment:Hp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:Yp,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:$p,cube_vert:jp,cube_frag:Kp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:om,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:hm,meshmatcap_vert:fm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:vm,meshtoon_frag:ym,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},Ct={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},yn={basic:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:tn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:tn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:tn([Ct.points,Ct.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:tn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:tn([Ct.common,Ct.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:tn([Ct.sprite,Ct.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:tn([Ct.common,Ct.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:tn([Ct.lights,Ct.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};yn.physical={uniforms:tn([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Fr={r:0,b:0,g:0},Ni=new Gn,Am=new me;function Cm(i,t,e,n,s,r,a){let o=new Wt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(v){let T=v.isScene===!0?v.background:null;return T&&T.isTexture&&(T=(v.backgroundBlurriness>0?e:t).get(T)),T}function g(v){let T=!1,y=m(v);y===null?p(o,l):y&&y.isColor&&(p(y,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,T){let y=m(T);y&&(y.isCubeTexture||y.mapping===So)?(h===void 0&&(h=new Pe(new Gi(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ms(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(T.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(Ni)),h.material.toneMapped=re.getTransfer(y.colorSpace)!==fe,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Pe(new Ai(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ms(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=re.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,T){v.getRGB(Fr,Vh(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:g,addToRenderList:x}}function Rm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,A,O,D,U){let H=!1,k=f(D,O,A);r!==k&&(r=k,c(r.object)),H=d(M,D,O,U),H&&m(M,D,O,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(M,A,O,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,A,O){let D=O.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let H=U[A.id];H===void 0&&(H={},U[A.id]=H);let k=H[D];return k===void 0&&(k=u(l()),H[D]=k),k}function u(M){let A=[],O=[],D=[];for(let U=0;U<e;U++)A[U]=0,O[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,A,O,D){let U=r.attributes,H=A.attributes,k=0,q=O.getAttributes();for(let F in q)if(q[F].location>=0){let b=U[F],R=H[F];if(R===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(R=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(R=M.instanceColor)),b===void 0||b.attribute!==R||R&&b.data!==R.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(M,A,O,D){let U={},H=A.attributes,k=0,q=O.getAttributes();for(let F in q)if(q[F].location>=0){let b=H[F];b===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(b=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(b=M.instanceColor));let R={};R.attribute=b,b&&b.data&&(R.data=b.data),U[F]=R,k++}r.attributes=U,r.attributesNum=k,r.index=D}function g(){let M=r.newAttributes;for(let A=0,O=M.length;A<O;A++)M[A]=0}function x(M){p(M,0)}function p(M,A){let O=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;O[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==A&&(i.vertexAttribDivisor(M,A),U[M]=A)}function v(){let M=r.newAttributes,A=r.enabledAttributes;for(let O=0,D=A.length;O<D;O++)A[O]!==M[O]&&(i.disableVertexAttribArray(O),A[O]=0)}function T(M,A,O,D,U,H,k){k===!0?i.vertexAttribIPointer(M,A,O,U,H):i.vertexAttribPointer(M,A,O,D,U,H)}function y(M,A,O,D){g();let U=D.attributes,H=O.getAttributes(),k=A.defaultAttributeValues;for(let q in H){let F=H[q];if(F.location>=0){let N=U[q];if(N===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let b=N.normalized,R=N.itemSize,P=t.get(N);if(P===void 0)continue;let V=P.buffer,I=P.type,Z=P.bytesPerElement,$=I===i.INT||I===i.UNSIGNED_INT||N.gpuType===Fc;if(N.isInterleavedBufferAttribute){let it=N.data,ut=it.stride,gt=N.offset;if(it.isInstancedInterleavedBuffer){for(let B=0;B<F.locationSize;B++)p(F.location+B,it.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let B=0;B<F.locationSize;B++)x(F.location+B);i.bindBuffer(i.ARRAY_BUFFER,V);for(let B=0;B<F.locationSize;B++)T(F.location+B,R/F.locationSize,I,b,ut*Z,(gt+R/F.locationSize*B)*Z,$)}else{if(N.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)p(F.location+it,N.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let it=0;it<F.locationSize;it++)x(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,V);for(let it=0;it<F.locationSize;it++)T(F.location+it,R/F.locationSize,I,b,R*Z,R/F.locationSize*it*Z,$)}}else if(k!==void 0){let b=k[q];if(b!==void 0)switch(b.length){case 2:i.vertexAttrib2fv(F.location,b);break;case 3:i.vertexAttrib3fv(F.location,b);break;case 4:i.vertexAttrib4fv(F.location,b);break;default:i.vertexAttrib1fv(F.location,b)}}}}v()}function w(){C();for(let M in n){let A=n[M];for(let O in A){let D=A[O];for(let U in D)h(D[U].object),delete D[U];delete A[O]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let O in A){let D=A[O];for(let U in D)h(D[U].object),delete D[U];delete A[O]}delete n[M.id]}function S(M){for(let A in n){let O=n[A];if(O[M.id]===void 0)continue;let D=O[M.id];for(let U in D)h(D[U].object),delete D[U];delete O[M.id]}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function Im(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g]*u[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Pn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ai&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Vn&&!C)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:w,maxSamples:_}}function Dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,T=v*4,y=p.clippingState||null;l.value=y,y=h(m,u,T,d);for(let w=0;w!==T;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,y=d;T!==g;++T,y+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Lm(i){let t=new WeakMap;function e(a,o){return o===Ea?a.mapping=_s:o===Aa&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ea||o===Aa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ac(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oo=class extends Ss{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},us=4,ql=[.125,.215,.35,.446,.526,.582],Bi=20,ca=new oo,Yl=new Wt,la=null,ha=0,fa=0,ua=!1,Oi=(1+Math.sqrt(5))/2,hs=1/Oi,Zl=[new tt(-Oi,hs,0),new tt(Oi,hs,0),new tt(-hs,0,Oi),new tt(hs,0,Oi),new tt(0,Oi,-hs),new tt(0,Oi,hs),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ha,fa),this._renderer.xr.enabled=ua,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:lr,format:Pn,colorSpace:Ps,depthBuffer:!1},s=Jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(r)),this._blurMaterial=Nm(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){let o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Yl),h.toneMapping=wi,h.autoClear=!1;let d=new no({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Pe(new Gi,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Yl),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let T=this._cubeSize;Or(s,v*T,p>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zl[(s-r-1)%Zl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Pe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Bi;x>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Bi}`);let p=[],v=0;for(let S=0;S<Bi;++S){let C=S/g,E=Math.exp(-C*C/2);p.push(E),S===0?v+=E:S<x&&(v+=2*E)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;u.envMap.value=t.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:T}=this;u.dTheta.value=m,u.mipInt.value=T-n;let y=this._sizeLods[s],w=3*y*(s>T-us?s-T+us:0),_=4*(this._cubeSize-y);Or(e,w,_,3*y,2*y),l.setRenderTarget(e),l.render(f,ca)}};function Um(i){let t=[],e=[],n=[],s=i,r=i-us+1+ql.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-us?l=ql[a-i+us-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*d),T=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let _=0;_<d;_++){let S=_%3*2/3-1,C=_>2?0:-1,E=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];v.set(E,g*m*_),T.set(u,x*m*_);let M=[_,_,_,_,_,_];y.set(M,p*m*_)}let w=new Be;w.setAttribute("position",new Ke(v,g)),w.setAttribute("uv",new Ke(T,x)),w.setAttribute("faceIndex",new Ke(y,p)),t.push(w),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jl(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nm(i,t,e){let n=new Float32Array(Bi),s=new tt(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function $l(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function jl(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function Fm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ea||l===Aa,h=l===_s||l===vs;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ao(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ao(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Om(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let g=u.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let T=0,y=v.length;T<y;T+=3){let w=v[T+0],_=v[T+1],S=v[T+2];u.push(w,_,_,S,S,w)}}else if(m!==void 0){let v=m.array;g=m.version;for(let T=0,y=v.length/3-1;T<y;T+=3){let w=T+0,_=T+1,S=T+2;u.push(w,_,_,S,S,w)}}else return;let x=new(kh(u)?so:io)(u,1);x.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,x)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function km(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function f(u,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vm(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),g===!0&&(T=3);let y=o.attributes.position.count*T,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*w*4*f),S=new to(_,y,w,f);S.type=Vn,S.needsUpdate=!0;let C=T*4;for(let M=0;M<f;M++){let A=x[M],O=p[M],D=v[M],U=y*w*4*M;for(let H=0;H<A.count;H++){let k=H*C;d===!0&&(s.fromBufferAttribute(A,H),_[U+k+0]=s.x,_[U+k+1]=s.y,_[U+k+2]=s.z,_[U+k+3]=0),m===!0&&(s.fromBufferAttribute(O,H),_[U+k+4]=s.x,_[U+k+5]=s.y,_[U+k+6]=s.z,_[U+k+7]=0),g===!0&&(s.fromBufferAttribute(D,H),_[U+k+8]=s.x,_[U+k+9]=s.y,_[U+k+10]=s.z,_[U+k+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:S,size:new Qt(y,w)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ws=class extends an{constructor(t,e,n,s,r,a,o,l,c,h=ps){if(h!==ps&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=ci),n===void 0&&h===bs&&(n=ys),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gh=new an,Kl=new ws(1,1),Wh=new to,Xh=new rc,qh=new ro,Ql=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ql[s];if(r===void 0&&(r=new Float32Array(s),Ql[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Fe(e,n)}}function Zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Fe(e,n)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Fe(e,n)}}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function t0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function s0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=zh,r=Kl):r=Gh,e.setTexture2D(t||r,s)}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xh,s)}function o0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qh,s)}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wh,s)}function c0(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return $m;case 35667:case 35671:return jm;case 35668:case 35672:return Km;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(i,t){i.uniform1fv(this.addr,t)}function h0(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function f0(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function u0(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function d0(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p0(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m0(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g0(i,t){i.uniform1iv(this.addr,t)}function x0(i,t){i.uniform2iv(this.addr,t)}function _0(i,t){i.uniform3iv(this.addr,t)}function v0(i,t){i.uniform4iv(this.addr,t)}function y0(i,t){i.uniform1uiv(this.addr,t)}function b0(i,t){i.uniform2uiv(this.addr,t)}function M0(i,t){i.uniform3uiv(this.addr,t)}function S0(i,t){i.uniform4uiv(this.addr,t)}function w0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gh,r[a])}function T0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xh,r[a])}function E0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qh,r[a])}function A0(i,t,e){let n=this.cache,s=t.length,r=To(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wh,r[a])}function C0(i){switch(i){case 5126:return l0;case 35664:return h0;case 35665:return f0;case 35666:return u0;case 35674:return d0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return x0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return b0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return A0}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},da=/(\w+)(\])?(\[|\.)?/g;function sh(i,t){i.seq.push(t),i.map[t.id]=t}function R0(i,t,e){let n=i.name,s=n.length;for(da.lastIndex=0;;){let r=da.exec(n),a=da.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sh(e,c===void 0?new cc(o,i,t):new lc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new hc(o),sh(e,f)),e=f}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);R0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function rh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I0=37297,P0=0;function D0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var oh=new jt;function L0(i){re._getMatrix(oh,re.workingColorSpace,i);let t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ah(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+D0(i.getShaderSource(t),a)}else return s}function U0(i,t){let e=L0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N0(i,t){let e;switch(t){case ou:e="Linear";break;case au:e="Reinhard";break;case cu:e="Cineon";break;case lu:e="ACESFilmic";break;case fu:e="AgX";break;case uu:e="Neutral";break;case hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zr=new tt;function F0(){re.getLuminanceCoefficients(zr);let i=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function z0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function tr(i){return i!==""}function ch(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(B0,H0)}var V0=new Map;function H0(i,t){let e=Jt[t];if(e===void 0){let n=V0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fc(e)}var G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(G0,W0)}function W0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function q0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nc:t="ENVMAP_BLENDING_MULTIPLY";break;case su:t="ENVMAP_BLENDING_MIX";break;case ru:t="ENVMAP_BLENDING_ADD";break}return t}function J0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=X0(e),c=q0(e),h=Y0(e),f=Z0(e),u=J0(e),d=O0(e),m=z0(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(x=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==wi?N0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,U0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=fc(a),a=ch(a,e),a=lh(a,e),o=fc(o),o=ch(o,e),o=lh(o,e),a=hh(a),o=hh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=v+x+a,y=v+p+o,w=rh(s,s.VERTEX_SHADER,T),_=rh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(_).trim(),H=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,_);else{let q=ah(s,w,"vertex"),F=ah(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+q+`
`+F)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:H,programLog:O,vertexShader:{log:D,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(w),s.deleteShader(_),C=new gs(s,g),E=k0(s,g)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,I0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=_,this}var j0=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=j0++,this.code=t,this.usedTimes=0}};function K0(i,t,e,n,s,r,a){let o=new eo,l=new uc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,M,A,O,D){let U=O.fog,H=D.geometry,k=E.isMeshStandardMaterial?O.environment:null,q=(E.isMeshStandardMaterial?e:t).get(E.envMap||k),F=q&&q.mapping===So?q.image.height:null,N=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let b=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,R=b!==void 0?b.length:0,P=0;H.morphAttributes.position!==void 0&&(P=1),H.morphAttributes.normal!==void 0&&(P=2),H.morphAttributes.color!==void 0&&(P=3);let V,I,Z,$;if(N){let vt=yn[N];V=vt.vertexShader,I=vt.fragmentShader}else V=E.vertexShader,I=E.fragmentShader,l.update(E),Z=l.getVertexShaderID(E),$=l.getFragmentShaderID(E);let it=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),gt=D.isInstancedMesh===!0,B=D.isBatchedMesh===!0,Q=!!E.map,j=!!E.matcap,ot=!!q,Y=!!E.aoMap,Ut=!!E.lightMap,St=!!E.bumpMap,xt=!!E.normalMap,ft=!!E.displacementMap,Tt=!!E.emissiveMap,bt=!!E.metalnessMap,G=!!E.roughnessMap,L=E.anisotropy>0,rt=E.clearcoat>0,pt=E.dispersion>0,mt=E.iridescence>0,dt=E.sheen>0,Ot=E.transmission>0,At=L&&!!E.anisotropyMap,Dt=rt&&!!E.clearcoatMap,Kt=rt&&!!E.clearcoatNormalMap,_t=rt&&!!E.clearcoatRoughnessMap,It=mt&&!!E.iridescenceMap,Nt=mt&&!!E.iridescenceThicknessMap,Ht=dt&&!!E.sheenColorMap,Lt=dt&&!!E.sheenRoughnessMap,ee=!!E.specularMap,qt=!!E.specularColorMap,se=!!E.specularIntensityMap,K=Ot&&!!E.transmissionMap,X=Ot&&!!E.thicknessMap,W=!!E.gradientMap,J=!!E.alphaMap,st=E.alphaTest>0,ht=!!E.alphaHash,Mt=!!E.extensions,Ft=wi;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Rt={shaderID:N,shaderType:E.type,shaderName:E.name,vertexShader:V,fragmentShader:I,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:B,batchingColor:B&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ps,alphaToCoverage:!!E.alphaToCoverage,map:Q,matcap:j,envMap:ot,envMapMode:ot&&q.mapping,envMapCubeUVHeight:F,aoMap:Y,lightMap:Ut,bumpMap:St,normalMap:xt,displacementMap:u&&ft,emissiveMap:Tt,normalMapObjectSpace:xt&&E.normalMapType===gu,normalMapTangentSpace:xt&&E.normalMapType===Oh,metalnessMap:bt,roughnessMap:G,anisotropy:L,anisotropyMap:At,clearcoat:rt,clearcoatMap:Dt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:_t,dispersion:pt,iridescence:mt,iridescenceMap:It,iridescenceThicknessMap:Nt,sheen:dt,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:ee,specularColorMap:qt,specularIntensityMap:se,transmission:Ot,transmissionMap:K,thicknessMap:X,gradientMap:W,opaque:E.transparent===!1&&E.blending===ds&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:st,alphaHash:ht,combine:E.combine,mapUv:Q&&g(E.map.channel),aoMapUv:Y&&g(E.aoMap.channel),lightMapUv:Ut&&g(E.lightMap.channel),bumpMapUv:St&&g(E.bumpMap.channel),normalMapUv:xt&&g(E.normalMap.channel),displacementMapUv:ft&&g(E.displacementMap.channel),emissiveMapUv:Tt&&g(E.emissiveMap.channel),metalnessMapUv:bt&&g(E.metalnessMap.channel),roughnessMapUv:G&&g(E.roughnessMap.channel),anisotropyMapUv:At&&g(E.anisotropyMap.channel),clearcoatMapUv:Dt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(E.sheenRoughnessMap.channel),specularMapUv:ee&&g(E.specularMap.channel),specularColorMapUv:qt&&g(E.specularColorMap.channel),specularIntensityMapUv:se&&g(E.specularIntensityMap.channel),transmissionMapUv:K&&g(E.transmissionMap.channel),thicknessMapUv:X&&g(E.thicknessMap.channel),alphaMapUv:J&&g(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xt||L),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Q||J),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:P,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Q&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===fe,decodeVideoTextureEmissive:Tt&&E.emissiveMap.isVideoTexture===!0&&re.getTransfer(E.emissiveMap.colorSpace)===fe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===In,flipSided:E.side===je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Mt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&E.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let A in E.defines)M.push(A),M.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(v(M,E),T(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function T(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let M=m[E.type],A;if(M){let O=yn[M];A=Hu.clone(O.uniforms)}else A=E.uniforms;return A}function w(E,M){let A;for(let O=0,D=h.length;O<D;O++){let U=h[O];if(U.cacheKey===M){A=U,++A.usedTimes;break}}return A===void 0&&(A=new $0(i,M,E,r),h.push(A)),A}function _(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function S(E){l.remove(E)}function C(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:C}}function Q0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,m,g,x){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=g,p.group=x),t++,p}function o(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,g,x){let p=a(f,u,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||t1),n.length>1&&n.sort(u||uh),s.length>1&&s.sort(u||uh)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function e1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new Wt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function i1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s1=0;function r1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o1(i){let t=new n1,e=i1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new tt);let s=new tt,r=new me,a=new me;function o(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,v=0,T=0,y=0,w=0,_=0,S=0;c.sort(r1);for(let E=0,M=c.length;E<M;E++){let A=c[E],O=A.color,D=A.intensity,U=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=O.r*D,f+=O.g*D,u+=O.b*D;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],D);S++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,F=e.get(A);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(O).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[g]=k;let q=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,q.updateMatrices(A),A.castShadow&&_++),n.spotLightMatrix[g]=q.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=H,y++}g++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(O).multiplyScalar(D),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=k,x++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let q=A.shadow,F=e.get(A);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,F.shadowCameraNear=q.camera.near,F.shadowCameraFar=q.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=A.shadow.matrix,T++}n.point[m]=k,m++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(D),k.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==T||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+w-_,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=S,C.directionalLength=d,C.pointLength=m,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=T,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=S,n.version=s1++)}function l(c,h){let f=0,u=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let T=c[p];if(T.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(T.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(T.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(x),u++}else if(T.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function ph(i){let t=new o1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function a1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ph(i),t.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var pc=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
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
}`;function h1(i,t,e){let n=new sr,s=new Qt,r=new Qt,a=new ue,o=new pc({depthPacking:mu}),l=new mc,c={},h=e.maxTextureSize,f={[Ti]:je,[je]:Ti,[In]:In},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pe(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let p=this.type;this.render=function(_,S,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Si),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==ni&&this.type===ni,U=p===ni&&this.type!==ni;for(let H=0,k=_.length;H<k;H++){let q=_[H],F=q.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let N=F.getFrameExtents();if(s.multiply(N),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,F.mapSize.y=r.y)),F.map===null||D===!0||U===!0){let R=this.type!==ni?{minFilter:dn,magFilter:dn}:{};F.map!==null&&F.map.dispose(),F.map=new Dn(s.x,s.y,R),F.map.texture.name=q.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let b=F.getViewportCount();for(let R=0;R<b;R++){let P=F.getViewport(R);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),O.viewport(a),F.updateMatrices(q,R),n=F.getFrustum(),y(S,C,F.camera,q,this.type)}F.isPointLightShadow!==!0&&this.type===ni&&v(F,C),F.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,M,A)};function v(_,S){let C=t.update(g);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(S,null,C,u,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(S,null,C,d,g,null)}function T(_,S,C,E){let M=null,A=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=M.uuid,D=S.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let H=U[D];H===void 0&&(H=M.clone(),U[D]=H,S.addEventListener("dispose",w)),M=H}if(M.visible=S.visible,M.wireframe=S.wireframe,E===ni?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=C}return M}function y(_,S,C,E,M){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===ni)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let D=t.update(_),U=_.material;if(Array.isArray(U)){let H=D.groups;for(let k=0,q=H.length;k<q;k++){let F=H[k],N=U[F.materialIndex];if(N&&N.visible){let b=T(_,N,E,M);_.onBeforeShadow(i,_,S,C,D,b,F),i.renderBufferDirect(C,null,D,b,_,F),_.onAfterShadow(i,_,S,C,D,b,F)}}}else if(U.visible){let H=T(_,U,E,M);_.onBeforeShadow(i,_,S,C,D,H,null),i.renderBufferDirect(C,null,D,H,_,null),_.onAfterShadow(i,_,S,C,D,H,null)}}let O=_.children;for(let D=0,U=O.length;D<U;D++)y(O[D],S,C,E,M)}function w(_){_.target.removeEventListener("dispose",w);for(let C in c){let E=c[C],M=_.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var f1={[va]:ya,[ba]:wa,[Ma]:Ta,[xs]:Sa,[ya]:va,[wa]:ba,[Ta]:Ma,[Sa]:xs};function u1(i,t){function e(){let K=!1,X=new ue,W=null,J=new ue(0,0,0,0);return{setMask:function(st){W!==st&&!K&&(i.colorMask(st,st,st,st),W=st)},setLocked:function(st){K=st},setClear:function(st,ht,Mt,Ft,Rt){Rt===!0&&(st*=Ft,ht*=Ft,Mt*=Ft),X.set(st,ht,Mt,Ft),J.equals(X)===!1&&(i.clearColor(st,ht,Mt,Ft),J.copy(X))},reset:function(){K=!1,W=null,J.set(-1,0,0,0)}}}function n(){let K=!1,X=!1,W=null,J=null,st=null;return{setReversed:function(ht){if(X!==ht){let Mt=t.get("EXT_clip_control");X?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT);let Ft=st;st=null,this.setClear(Ft)}X=ht},getReversed:function(){return X},setTest:function(ht){ht?it(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ht){W!==ht&&!K&&(i.depthMask(ht),W=ht)},setFunc:function(ht){if(X&&(ht=f1[ht]),J!==ht){switch(ht){case va:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Ma:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ht}},setLocked:function(ht){K=ht},setClear:function(ht){st!==ht&&(X&&(ht=1-ht),i.clearDepth(ht),st=ht)},reset:function(){K=!1,W=null,J=null,st=null,X=!1}}}function s(){let K=!1,X=null,W=null,J=null,st=null,ht=null,Mt=null,Ft=null,Rt=null;return{setTest:function(vt){K||(vt?it(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(vt){X!==vt&&!K&&(i.stencilMask(vt),X=vt)},setFunc:function(vt,Et,Gt){(W!==vt||J!==Et||st!==Gt)&&(i.stencilFunc(vt,Et,Gt),W=vt,J=Et,st=Gt)},setOp:function(vt,Et,Gt){(ht!==vt||Mt!==Et||Ft!==Gt)&&(i.stencilOp(vt,Et,Gt),ht=vt,Mt=Et,Ft=Gt)},setLocked:function(vt){K=vt},setClear:function(vt){Rt!==vt&&(i.clearStencil(vt),Rt=vt)},reset:function(){K=!1,X=null,W=null,J=null,st=null,ht=null,Mt=null,Ft=null,Rt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,T=null,y=null,w=null,_=null,S=new Wt(0,0,0),C=0,E=!1,M=null,A=null,O=null,D=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=q>=1):F.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=q>=2);let N=null,b={},R=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),V=new ue().fromArray(R),I=new ue().fromArray(P);function Z(K,X,W,J){let st=new Uint8Array(4),ht=i.createTexture();i.bindTexture(K,ht),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<W;Mt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(X+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ht}let $={};$[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(xs),St(!1),xt(gl),it(i.CULL_FACE),Y(Si);function it(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function ut(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function gt(K,X){return f[K]!==X?(i.bindFramebuffer(K,X),f[K]=X,K===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=X),K===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=X),!0):!1}function B(K,X){let W=d,J=!1;if(K){W=u.get(X),W===void 0&&(W=[],u.set(X,W));let st=K.textures;if(W.length!==st.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Mt=st.length;ht<Mt;ht++)W[ht]=i.COLOR_ATTACHMENT0+ht;W.length=st.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function Q(K){return m!==K?(i.useProgram(K),m=K,!0):!1}let j={[zi]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};j[Gf]=i.MIN,j[Wf]=i.MAX;let ot={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[tu]:i.CONSTANT_COLOR,[eu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(K,X,W,J,st,ht,Mt,Ft,Rt,vt){if(K===Si){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),K!==Bf){if(K!==x||vt!==E){if((p!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,y=zi),vt)switch(K){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}v=null,T=null,w=null,_=null,S.set(0,0,0),C=0,x=K,E=vt}return}st=st||X,ht=ht||W,Mt=Mt||J,(X!==p||st!==y)&&(i.blendEquationSeparate(j[X],j[st]),p=X,y=st),(W!==v||J!==T||ht!==w||Mt!==_)&&(i.blendFuncSeparate(ot[W],ot[J],ot[ht],ot[Mt]),v=W,T=J,w=ht,_=Mt),(Ft.equals(S)===!1||Rt!==C)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Rt),S.copy(Ft),C=Rt),x=K,E=!1}function Ut(K,X){K.side===In?ut(i.CULL_FACE):it(i.CULL_FACE);let W=K.side===je;X&&(W=!W),St(W),K.blending===ds&&K.transparent===!1?Y(Si):Y(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),r.setMask(K.colorWrite);let J=K.stencilWrite;o.setTest(J),J&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Tt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(K){M!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),M=K)}function xt(K){K!==Of?(it(i.CULL_FACE),K!==A&&(K===gl?i.cullFace(i.BACK):K===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),A=K}function ft(K){K!==O&&(k&&i.lineWidth(K),O=K)}function Tt(K,X,W){K?(it(i.POLYGON_OFFSET_FILL),(D!==X||U!==W)&&(i.polygonOffset(X,W),D=X,U=W)):ut(i.POLYGON_OFFSET_FILL)}function bt(K){K?it(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function G(K){K===void 0&&(K=i.TEXTURE0+H-1),N!==K&&(i.activeTexture(K),N=K)}function L(K,X,W){W===void 0&&(N===null?W=i.TEXTURE0+H-1:W=N);let J=b[W];J===void 0&&(J={type:void 0,texture:void 0},b[W]=J),(J.type!==K||J.texture!==X)&&(N!==W&&(i.activeTexture(W),N=W),i.bindTexture(K,X||$[K]),J.type=K,J.texture=X)}function rt(){let K=b[N];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ht(K){V.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),V.copy(K))}function Lt(K){I.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),I.copy(K))}function ee(K,X){let W=c.get(X);W===void 0&&(W=new WeakMap,c.set(X,W));let J=W.get(K);J===void 0&&(J=i.getUniformBlockIndex(X,K.name),W.set(K,J))}function qt(K,X){let J=c.get(X).get(K);l.get(X)!==J&&(i.uniformBlockBinding(X,J,K.__bindingPointIndex),l.set(X,J))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,b={},f={},u=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,T=null,y=null,w=null,_=null,S=new Wt(0,0,0),C=0,E=!1,M=null,A=null,O=null,D=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:ut,bindFramebuffer:gt,drawBuffers:B,useProgram:Q,setBlending:Y,setMaterial:Ut,setFlipSided:St,setCullFace:xt,setLineWidth:ft,setPolygonOffset:Tt,setScissorTest:bt,activeTexture:G,bindTexture:L,unbindTexture:rt,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:It,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:_t,texSubImage2D:dt,texSubImage3D:Ot,compressedTexSubImage2D:At,compressedTexSubImage3D:Dt,scissor:Ht,viewport:Lt,reset:se}}function mh(i,t,e,n){let s=d1(n);switch(e){case Ph:return i*t;case Lh:return i*t;case Uh:return i*t*2;case kc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case Dh:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Hc:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(t,8)/2;case La:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jr:case $a:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(i){switch(i){case ai:case Ch:return{byteLength:1,components:1};case nr:case Rh:case lr:return{byteLength:2,components:1};case Oc:case zc:return{byteLength:2,components:4};case ci:case Fc:case Vn:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function p1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,L){return d?new OffscreenCanvas(G,L):Kr("canvas")}function g(G,L,rt){let pt=1,mt=bt(G);if((mt.width>rt||mt.height>rt)&&(pt=rt/Math.max(mt.width,mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let dt=Math.floor(pt*mt.width),Ot=Math.floor(pt*mt.height);f===void 0&&(f=m(dt,Ot));let At=L?m(dt,Ot):f;return At.width=dt,At.height=Ot,At.getContext("2d").drawImage(G,0,0,dt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+dt+"x"+Ot+")."),At}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),G;return G}function x(G){return G.generateMipmaps}function p(G){i.generateMipmap(G)}function v(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(G,L,rt,pt,mt=!1){if(G!==null){if(i[G]!==void 0)return i[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let dt=L;if(L===i.RED&&(rt===i.FLOAT&&(dt=i.R32F),rt===i.HALF_FLOAT&&(dt=i.R16F),rt===i.UNSIGNED_BYTE&&(dt=i.R8)),L===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(dt=i.R8UI),rt===i.UNSIGNED_SHORT&&(dt=i.R16UI),rt===i.UNSIGNED_INT&&(dt=i.R32UI),rt===i.BYTE&&(dt=i.R8I),rt===i.SHORT&&(dt=i.R16I),rt===i.INT&&(dt=i.R32I)),L===i.RG&&(rt===i.FLOAT&&(dt=i.RG32F),rt===i.HALF_FLOAT&&(dt=i.RG16F),rt===i.UNSIGNED_BYTE&&(dt=i.RG8)),L===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(dt=i.RG8UI),rt===i.UNSIGNED_SHORT&&(dt=i.RG16UI),rt===i.UNSIGNED_INT&&(dt=i.RG32UI),rt===i.BYTE&&(dt=i.RG8I),rt===i.SHORT&&(dt=i.RG16I),rt===i.INT&&(dt=i.RG32I)),L===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),rt===i.UNSIGNED_INT&&(dt=i.RGB32UI),rt===i.BYTE&&(dt=i.RGB8I),rt===i.SHORT&&(dt=i.RGB16I),rt===i.INT&&(dt=i.RGB32I)),L===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),rt===i.UNSIGNED_INT&&(dt=i.RGBA32UI),rt===i.BYTE&&(dt=i.RGBA8I),rt===i.SHORT&&(dt=i.RGBA16I),rt===i.INT&&(dt=i.RGBA32I)),L===i.RGB&&rt===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),L===i.RGBA){let Ot=mt?wo:re.getTransfer(pt);rt===i.FLOAT&&(dt=i.RGBA32F),rt===i.HALF_FLOAT&&(dt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(dt=Ot===fe?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function y(G,L){let rt;return G?L===null||L===ci||L===ys?rt=i.DEPTH24_STENCIL8:L===Vn?rt=i.DEPTH32F_STENCIL8:L===nr&&(rt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ci||L===ys?rt=i.DEPTH_COMPONENT24:L===Vn?rt=i.DEPTH_COMPONENT32F:L===nr&&(rt=i.DEPTH_COMPONENT16),rt}function w(G,L){return x(G)===!0||G.isFramebufferTexture&&G.minFilter!==dn&&G.minFilter!==bn?Math.log2(Math.max(L.width,L.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?L.mipmaps.length:1}function _(G){let L=G.target;L.removeEventListener("dispose",_),C(L),L.isVideoTexture&&h.delete(L)}function S(G){let L=G.target;L.removeEventListener("dispose",S),M(L)}function C(G){let L=n.get(G);if(L.__webglInit===void 0)return;let rt=G.source,pt=u.get(rt);if(pt){let mt=pt[L.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&E(G),Object.keys(pt).length===0&&u.delete(rt)}n.remove(G)}function E(G){let L=n.get(G);i.deleteTexture(L.__webglTexture);let rt=G.source,pt=u.get(rt);delete pt[L.__cacheKey],a.memory.textures--}function M(G){let L=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(L.__webglFramebuffer[pt]))for(let mt=0;mt<L.__webglFramebuffer[pt].length;mt++)i.deleteFramebuffer(L.__webglFramebuffer[pt][mt]);else i.deleteFramebuffer(L.__webglFramebuffer[pt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[pt])}else{if(Array.isArray(L.__webglFramebuffer))for(let pt=0;pt<L.__webglFramebuffer.length;pt++)i.deleteFramebuffer(L.__webglFramebuffer[pt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let pt=0;pt<L.__webglColorRenderbuffer.length;pt++)L.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[pt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let rt=G.textures;for(let pt=0,mt=rt.length;pt<mt;pt++){let dt=n.get(rt[pt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(rt[pt])}n.remove(G)}let A=0;function O(){A=0}function D(){let G=A;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),A+=1,G}function U(G){let L=[];return L.push(G.wrapS),L.push(G.wrapT),L.push(G.wrapR||0),L.push(G.magFilter),L.push(G.minFilter),L.push(G.anisotropy),L.push(G.internalFormat),L.push(G.format),L.push(G.type),L.push(G.generateMipmaps),L.push(G.premultiplyAlpha),L.push(G.flipY),L.push(G.unpackAlignment),L.push(G.colorSpace),L.join()}function H(G,L){let rt=n.get(G);if(G.isVideoTexture&&ft(G),G.isRenderTargetTexture===!1&&G.version>0&&rt.__version!==G.version){let pt=G.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(rt,G,L);return}}e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+L)}function k(G,L){let rt=n.get(G);if(G.version>0&&rt.__version!==G.version){I(rt,G,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+L)}function q(G,L){let rt=n.get(G);if(G.version>0&&rt.__version!==G.version){I(rt,G,L);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+L)}function F(G,L){let rt=n.get(G);if(G.version>0&&rt.__version!==G.version){Z(rt,G,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+L)}let N={[Hi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},b={[dn]:i.NEAREST,[du]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},R={[xu]:i.NEVER,[Su]:i.ALWAYS,[_u]:i.LESS,[zh]:i.LEQUAL,[vu]:i.EQUAL,[Mu]:i.GEQUAL,[yu]:i.GREATER,[bu]:i.NOTEQUAL};function P(G,L){if(L.type===Vn&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===bn||L.magFilter===zo||L.magFilter===_r||L.magFilter===si||L.minFilter===bn||L.minFilter===zo||L.minFilter===_r||L.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,N[L.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,N[L.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,N[L.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,b[L.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,b[L.minFilter]),L.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,R[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===dn||L.minFilter!==_r&&L.minFilter!==si||L.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function V(G,L){let rt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,L.addEventListener("dispose",_));let pt=L.source,mt=u.get(pt);mt===void 0&&(mt={},u.set(pt,mt));let dt=U(L);if(dt!==G.__cacheKey){mt[dt]===void 0&&(mt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),mt[dt].usedTimes++;let Ot=mt[G.__cacheKey];Ot!==void 0&&(mt[G.__cacheKey].usedTimes--,Ot.usedTimes===0&&E(L)),G.__cacheKey=dt,G.__webglTexture=mt[dt].texture}return rt}function I(G,L,rt){let pt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(pt=i.TEXTURE_3D);let mt=V(G,L),dt=L.source;e.bindTexture(pt,G.__webglTexture,i.TEXTURE0+rt);let Ot=n.get(dt);if(dt.version!==Ot.__version||mt===!0){e.activeTexture(i.TEXTURE0+rt);let At=re.getPrimaries(re.workingColorSpace),Dt=L.colorSpace===Mi?null:re.getPrimaries(L.colorSpace),Kt=L.colorSpace===Mi||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let _t=g(L.image,!1,s.maxTextureSize);_t=Tt(L,_t);let It=r.convert(L.format,L.colorSpace),Nt=r.convert(L.type),Ht=T(L.internalFormat,It,Nt,L.colorSpace,L.isVideoTexture);P(pt,L);let Lt,ee=L.mipmaps,qt=L.isVideoTexture!==!0,se=Ot.__version===void 0||mt===!0,K=dt.dataReady,X=w(L,_t);if(L.isDepthTexture)Ht=y(L.format===bs,L.type),se&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ht,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Ht,_t.width,_t.height,0,It,Nt,null));else if(L.isDataTexture)if(ee.length>0){qt&&se&&e.texStorage2D(i.TEXTURE_2D,X,Ht,ee[0].width,ee[0].height);for(let W=0,J=ee.length;W<J;W++)Lt=ee[W],qt?K&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Lt.width,Lt.height,It,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,W,Ht,Lt.width,Lt.height,0,It,Nt,Lt.data);L.generateMipmaps=!1}else qt?(se&&e.texStorage2D(i.TEXTURE_2D,X,Ht,_t.width,_t.height),K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,It,Nt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,_t.width,_t.height,0,It,Nt,_t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){qt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ht,ee[0].width,ee[0].height,_t.depth);for(let W=0,J=ee.length;W<J;W++)if(Lt=ee[W],L.format!==Pn)if(It!==null)if(qt){if(K)if(L.layerUpdates.size>0){let st=mh(Lt.width,Lt.height,L.format,L.type);for(let ht of L.layerUpdates){let Mt=Lt.data.subarray(ht*st/Lt.data.BYTES_PER_ELEMENT,(ht+1)*st/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ht,Lt.width,Lt.height,1,It,Mt)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Lt.width,Lt.height,_t.depth,It,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ht,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Lt.width,Lt.height,_t.depth,It,Nt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Ht,Lt.width,Lt.height,_t.depth,0,It,Nt,Lt.data)}else{qt&&se&&e.texStorage2D(i.TEXTURE_2D,X,Ht,ee[0].width,ee[0].height);for(let W=0,J=ee.length;W<J;W++)Lt=ee[W],L.format!==Pn?It!==null?qt?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?K&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Lt.width,Lt.height,It,Nt,Lt.data):e.texImage2D(i.TEXTURE_2D,W,Ht,Lt.width,Lt.height,0,It,Nt,Lt.data)}else if(L.isDataArrayTexture)if(qt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ht,_t.width,_t.height,_t.depth),K)if(L.layerUpdates.size>0){let W=mh(_t.width,_t.height,L.format,L.type);for(let J of L.layerUpdates){let st=_t.data.subarray(J*W/_t.data.BYTES_PER_ELEMENT,(J+1)*W/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,_t.width,_t.height,1,It,Nt,st)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,Nt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,_t.width,_t.height,_t.depth,0,It,Nt,_t.data);else if(L.isData3DTexture)qt?(se&&e.texStorage3D(i.TEXTURE_3D,X,Ht,_t.width,_t.height,_t.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,Nt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,_t.width,_t.height,_t.depth,0,It,Nt,_t.data);else if(L.isFramebufferTexture){if(se)if(qt)e.texStorage2D(i.TEXTURE_2D,X,Ht,_t.width,_t.height);else{let W=_t.width,J=_t.height;for(let st=0;st<X;st++)e.texImage2D(i.TEXTURE_2D,st,Ht,W,J,0,It,Nt,null),W>>=1,J>>=1}}else if(ee.length>0){if(qt&&se){let W=bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,X,Ht,W.width,W.height)}for(let W=0,J=ee.length;W<J;W++)Lt=ee[W],qt?K&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,It,Nt,Lt):e.texImage2D(i.TEXTURE_2D,W,Ht,It,Nt,Lt);L.generateMipmaps=!1}else if(qt){if(se){let W=bt(_t);e.texStorage2D(i.TEXTURE_2D,X,Ht,W.width,W.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Nt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Ht,It,Nt,_t);x(L)&&p(pt),Ot.__version=dt.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function Z(G,L,rt){if(L.image.length!==6)return;let pt=V(G,L),mt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+rt);let dt=n.get(mt);if(mt.version!==dt.__version||pt===!0){e.activeTexture(i.TEXTURE0+rt);let Ot=re.getPrimaries(re.workingColorSpace),At=L.colorSpace===Mi?null:re.getPrimaries(L.colorSpace),Dt=L.colorSpace===Mi||Ot===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Kt=L.isCompressedTexture||L.image[0].isCompressedTexture,_t=L.image[0]&&L.image[0].isDataTexture,It=[];for(let J=0;J<6;J++)!Kt&&!_t?It[J]=g(L.image[J],!0,s.maxCubemapSize):It[J]=_t?L.image[J].image:L.image[J],It[J]=Tt(L,It[J]);let Nt=It[0],Ht=r.convert(L.format,L.colorSpace),Lt=r.convert(L.type),ee=T(L.internalFormat,Ht,Lt,L.colorSpace),qt=L.isVideoTexture!==!0,se=dt.__version===void 0||pt===!0,K=mt.dataReady,X=w(L,Nt);P(i.TEXTURE_CUBE_MAP,L);let W;if(Kt){qt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,X,ee,Nt.width,Nt.height);for(let J=0;J<6;J++){W=It[J].mipmaps;for(let st=0;st<W.length;st++){let ht=W[st];L.format!==Pn?Ht!==null?qt?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,0,0,ht.width,ht.height,Ht,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,ee,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,0,0,ht.width,ht.height,Ht,Lt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st,ee,ht.width,ht.height,0,Ht,Lt,ht.data)}}}else{if(W=L.mipmaps,qt&&se){W.length>0&&X++;let J=bt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,X,ee,J.width,J.height)}for(let J=0;J<6;J++)if(_t){qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,It[J].width,It[J].height,Ht,Lt,It[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,It[J].width,It[J].height,0,Ht,Lt,It[J].data);for(let st=0;st<W.length;st++){let Mt=W[st].image[J].image;qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,0,0,Mt.width,Mt.height,Ht,Lt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,ee,Mt.width,Mt.height,0,Ht,Lt,Mt.data)}}else{qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ht,Lt,It[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,Ht,Lt,It[J]);for(let st=0;st<W.length;st++){let ht=W[st];qt?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,0,0,Ht,Lt,ht.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,st+1,ee,Ht,Lt,ht.image[J])}}}x(L)&&p(i.TEXTURE_CUBE_MAP),dt.__version=mt.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}function $(G,L,rt,pt,mt,dt){let Ot=r.convert(rt.format,rt.colorSpace),At=r.convert(rt.type),Dt=T(rt.internalFormat,Ot,At,rt.colorSpace),Kt=n.get(L),_t=n.get(rt);if(_t.__renderTarget=L,!Kt.__hasExternalTextures){let It=Math.max(1,L.width>>dt),Nt=Math.max(1,L.height>>dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,dt,Dt,It,Nt,L.depth,0,Ot,At,null):e.texImage2D(mt,dt,Dt,It,Nt,0,Ot,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),xt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,mt,_t.__webglTexture,0,St(L)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,mt,_t.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(G,L,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,G),L.depthBuffer){let pt=L.depthTexture,mt=pt&&pt.isDepthTexture?pt.type:null,dt=y(L.stencilBuffer,mt),Ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=St(L);xt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,dt,L.width,L.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,dt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,G)}else{let pt=L.textures;for(let mt=0;mt<pt.length;mt++){let dt=pt[mt],Ot=r.convert(dt.format,dt.colorSpace),At=r.convert(dt.type),Dt=T(dt.internalFormat,Ot,At,dt.colorSpace),Kt=St(L);rt&&xt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Dt,L.width,L.height):xt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Dt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(G,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pt=n.get(L.depthTexture);pt.__renderTarget=L,(!pt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),H(L.depthTexture,0);let mt=pt.__webglTexture,dt=St(L);if(L.depthTexture.format===ps)xt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(L.depthTexture.format===bs)xt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function gt(G){let L=n.get(G),rt=G.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==G.depthTexture){let pt=G.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),pt){let mt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,pt.removeEventListener("dispose",mt)};pt.addEventListener("dispose",mt),L.__depthDisposeCallback=mt}L.__boundDepthTexture=pt}if(G.depthTexture&&!L.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");ut(L.__webglFramebuffer,G)}else if(rt){L.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[pt]),L.__webglDepthbuffer[pt]===void 0)L.__webglDepthbuffer[pt]=i.createRenderbuffer(),it(L.__webglDepthbuffer[pt],G,!1);else{let mt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),it(L.__webglDepthbuffer,G,!1);else{let pt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(G,L,rt){let pt=n.get(G);L!==void 0&&$(pt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&gt(G)}function Q(G){let L=G.texture,rt=n.get(G),pt=n.get(L);G.addEventListener("dispose",S);let mt=G.textures,dt=G.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=L.version,a.memory.textures++),dt){rt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(L.mipmaps&&L.mipmaps.length>0){rt.__webglFramebuffer[At]=[];for(let Dt=0;Dt<L.mipmaps.length;Dt++)rt.__webglFramebuffer[At][Dt]=i.createFramebuffer()}else rt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){rt.__webglFramebuffer=[];for(let At=0;At<L.mipmaps.length;At++)rt.__webglFramebuffer[At]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let At=0,Dt=mt.length;At<Dt;At++){let Kt=n.get(mt[At]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(G.samples>0&&xt(G)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let At=0;At<mt.length;At++){let Dt=mt[At];rt.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[At]);let Kt=r.convert(Dt.format,Dt.colorSpace),_t=r.convert(Dt.type),It=T(Dt.internalFormat,Kt,_t,Dt.colorSpace,G.isXRRenderTarget===!0),Nt=St(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,It,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,rt.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),it(rt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),P(i.TEXTURE_CUBE_MAP,L);for(let At=0;At<6;At++)if(L.mipmaps&&L.mipmaps.length>0)for(let Dt=0;Dt<L.mipmaps.length;Dt++)$(rt.__webglFramebuffer[At][Dt],G,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt);else $(rt.__webglFramebuffer[At],G,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);x(L)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let At=0,Dt=mt.length;At<Dt;At++){let Kt=mt[At],_t=n.get(Kt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),P(i.TEXTURE_2D,Kt),$(rt.__webglFramebuffer,G,Kt,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),x(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(At=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,pt.__webglTexture),P(At,L),L.mipmaps&&L.mipmaps.length>0)for(let Dt=0;Dt<L.mipmaps.length;Dt++)$(rt.__webglFramebuffer[Dt],G,L,i.COLOR_ATTACHMENT0,At,Dt);else $(rt.__webglFramebuffer,G,L,i.COLOR_ATTACHMENT0,At,0);x(L)&&p(At),e.unbindTexture()}G.depthBuffer&&gt(G)}function j(G){let L=G.textures;for(let rt=0,pt=L.length;rt<pt;rt++){let mt=L[rt];if(x(mt)){let dt=v(G),Ot=n.get(mt).__webglTexture;e.bindTexture(dt,Ot),p(dt),e.unbindTexture()}}}let ot=[],Y=[];function Ut(G){if(G.samples>0){if(xt(G)===!1){let L=G.textures,rt=G.width,pt=G.height,mt=i.COLOR_BUFFER_BIT,dt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(G),At=L.length>1;if(At)for(let Dt=0;Dt<L.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<L.length;Dt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let Kt=n.get(L[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,rt,pt,0,0,rt,pt,mt,i.NEAREST),l===!0&&(ot.length=0,Y.length=0,ot.push(i.COLOR_ATTACHMENT0+Dt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(ot.push(dt),Y.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Dt=0;Dt<L.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let Kt=n.get(L[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&l){let L=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function St(G){return Math.min(s.maxSamples,G.samples)}function xt(G){let L=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ft(G){let L=a.render.frame;h.get(G)!==L&&(h.set(G,L),G.update())}function Tt(G,L){let rt=G.colorSpace,pt=G.format,mt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||rt!==Ps&&rt!==Mi&&(re.getTransfer(rt)===fe?(pt!==Pn||mt!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),L}function bt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=F,this.rebindTextures=B,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=xt}function m1(i,t){function e(n,s=Mi){let r,a=re.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Dh)return i.RGB;if(n===Pn)return i.RGBA;if(n===Lh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ia||n===Pa||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Ua)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===za||n===ka||n===Ba||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jr||n===$a||n===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Ka||n===Qa||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gc=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},g1={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(g1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,g=new xc,x=e.getContextAttributes(),p=null,v=null,T=[],y=[],w=new Qt,_=null,S=new $e;S.viewport=new ue;let C=new $e;C.viewport=new ue;let E=[S,C],M=new gc,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let Z=T[I];return Z===void 0&&(Z=new er,T[I]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(I){let Z=T[I];return Z===void 0&&(Z=new er,T[I]=Z),Z.getGripSpace()},this.getHand=function(I){let Z=T[I];return Z===void 0&&(Z=new er,T[I]=Z),Z.getHandSpace()};function D(I){let Z=y.indexOf(I.inputSource);if(Z===-1)return;let $=T[Z];$!==void 0&&($.update(I.inputSource,I.frame,c||a),$.dispatchEvent({type:I.type,data:I.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let I=0;I<T.length;I++){let Z=y[I];Z!==null&&(y[I]=null,T[I].disconnect(Z))}A=null,O=null,g.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,v=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Dn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Z=null,$=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=x.stencil?bs:ps,$=x.stencil?ys:ci);let ut={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Dn(u.textureWidth,u.textureHeight,{format:Pn,type:ai,depthTexture:new ws(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(I){for(let Z=0;Z<I.removed.length;Z++){let $=I.removed[Z],it=y.indexOf($);it>=0&&(y[it]=null,T[it].disconnect($))}for(let Z=0;Z<I.added.length;Z++){let $=I.added[Z],it=y.indexOf($);if(it===-1){for(let gt=0;gt<T.length;gt++)if(gt>=y.length){y.push($),it=gt;break}else if(y[gt]===null){y[gt]=$,it=gt;break}if(it===-1)break}let ut=T[it];ut&&ut.connect($)}}let k=new tt,q=new tt;function F(I,Z,$){k.setFromMatrixPosition(Z.matrixWorld),q.setFromMatrixPosition($.matrixWorld);let it=k.distanceTo(q),ut=Z.projectionMatrix.elements,gt=$.projectionMatrix.elements,B=ut[14]/(ut[10]-1),Q=ut[14]/(ut[10]+1),j=(ut[9]+1)/ut[5],ot=(ut[9]-1)/ut[5],Y=(ut[8]-1)/ut[0],Ut=(gt[8]+1)/gt[0],St=B*Y,xt=B*Ut,ft=it/(-Y+Ut),Tt=ft*-Y;if(Z.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Tt),I.translateZ(ft),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),ut[10]===-1)I.projectionMatrix.copy(Z.projectionMatrix),I.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let bt=B+ft,G=Q+ft,L=St-Tt,rt=xt+(it-Tt),pt=j*Q/G*bt,mt=ot*Q/G*bt;I.projectionMatrix.makePerspective(L,rt,pt,mt,bt,G),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function N(I,Z){Z===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(Z.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let Z=I.near,$=I.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&($=g.depthFar)),M.near=C.near=S.near=Z,M.far=C.far=S.far=$,(A!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,O=M.far),S.layers.mask=I.layers.mask|2,C.layers.mask=I.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let it=I.parent,ut=M.cameras;N(M,it);for(let gt=0;gt<ut.length;gt++)N(ut[gt],it);ut.length===2?F(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),b(I,M,it)};function b(I,Z,$){$===null?I.matrix.copy(Z.matrixWorld):(I.matrix.copy($.matrixWorld),I.matrix.invert(),I.matrix.multiply(Z.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(Z.projectionMatrix),I.projectionMatrixInverse.copy(Z.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=nc*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let R=null;function P(I,Z){if(h=Z.getViewerPose(c||a),m=Z,h!==null){let $=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let it=!1;$.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let gt=0;gt<$.length;gt++){let B=$[gt],Q=null;if(d!==null)Q=d.getViewport(B);else{let ot=f.getViewSubImage(u,B);Q=ot.viewport,gt===0&&(t.setRenderTargetTextures(v,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(v))}let j=E[gt];j===void 0&&(j=new $e,j.layers.enable(gt),j.viewport=new ue,E[gt]=j),j.matrix.fromArray(B.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(B.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Q.x,Q.y,Q.width,Q.height),gt===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(j)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let gt=f.getDepthInformation($[0]);gt&&gt.isValid&&gt.texture&&g.init(t,gt,s.renderState)}}for(let $=0;$<T.length;$++){let it=y[$],ut=T[$];it!==null&&ut!==void 0&&ut.update(it,Z,c||a)}R&&R(I,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let V=new Hh;V.setAnimationLoop(P),this.setAnimationLoop=function(I){R=I},this.dispose=function(){}}},Fi=new Gn,v1=new me;function y1(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Vh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,v,T):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===je&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===je&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,y=v.envMapRotation;T&&(x.envMap.value=T,Fi.copy(y),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),x.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Fi)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=T*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let y=T.program;n.uniformBlockBinding(v,y)}function c(v,T){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",x));let w=T.program;n.updateUBOMapping(v,w);let _=t.render.frame;r[v.id]!==_&&(u(v),r[v.id]=_)}function h(v){let T=f();v.__bindingPointIndex=T;let y=i.createBuffer(),w=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let T=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,S=y.length;_<S;_++){let C=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,M=C.length;E<M;E++){let A=C[E];if(d(A,_,E,w)===!0){let O=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],U=0;for(let H=0;H<D.length;H++){let k=D[H],q=g(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+U,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,T,y,w){let _=v.value,S=T+"_"+y;if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:w[S]=_.clone(),!0;{let C=w[S];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[S]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function m(v){let T=v.uniforms,y=0,w=16;for(let S=0,C=T.length;S<C;S++){let E=Array.isArray(T[S])?T[S]:[T[S]];for(let M=0,A=E.length;M<A;M++){let O=E[M],D=Array.isArray(O.value)?O.value:[O.value];for(let U=0,H=D.length;U<H;U++){let k=D[U],q=g(k),F=y%w,N=F%q.boundary,b=F+N;y+=N,b!==0&&w-b<q.storage&&(y+=w-b),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=q.storage}}}let _=y%w;return _>0&&(y+=w-_),v.__size=y,v.__cache={},this}function g(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),T}function x(v){let T=v.target;T.removeEventListener("dispose",x);let y=a.indexOf(T.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var co=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,w=!1,_=0,S=0,C=null,E=-1,M=null,A=new ue,O=new ue,D=null,U=new Wt(0),H=0,k=e.width,q=e.height,F=1,N=null,b=null,R=new ue(0,0,k,q),P=new ue(0,0,k,q),V=!1,I=new sr,Z=!1,$=!1,it=new me,ut=new me,gt=new tt,B=new ue,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ot(){return C===null?F:1}let Y=n;function Ut(z,et){return e.getContext(z,et)}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ht,!1),Y===null){let et="webgl2";if(Y=Ut(et,z),Y===null)throw Ut(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let St,xt,ft,Tt,bt,G,L,rt,pt,mt,dt,Ot,At,Dt,Kt,_t,It,Nt,Ht,Lt,ee,qt,se,K;function X(){St=new Om(Y),St.init(),qt=new m1(Y,St),xt=new Pm(Y,St,t,qt),ft=new u1(Y,St),xt.reverseDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),Tt=new Bm(Y),bt=new Q0,G=new p1(Y,St,ft,bt,xt,qt,Tt),L=new Lm(y),rt=new Fm(y),pt=new Yu(Y),se=new Rm(Y,pt),mt=new zm(Y,pt,Tt,se),dt=new Hm(Y,mt,pt,Tt),Ht=new Vm(Y,xt,G),_t=new Dm(bt),Ot=new K0(y,L,rt,St,xt,se,_t),At=new y1(y,bt),Dt=new e1,Kt=new a1(St),Nt=new Cm(y,L,rt,ft,dt,d,l),It=new h1(y,dt,xt),K=new b1(Y,Tt,xt,ft),Lt=new Im(Y,St,Tt),ee=new km(Y,St,Tt),Tt.programs=Ot.programs,y.capabilities=xt,y.extensions=St,y.properties=bt,y.renderLists=Dt,y.shadowMap=It,y.state=ft,y.info=Tt}X();let W=new _c(y,Y);this.xr=W,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let z=St.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=St.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(z){z!==void 0&&(F=z,this.setSize(k,q,!1))},this.getSize=function(z){return z.set(k,q)},this.setSize=function(z,et,at=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=z,q=et,e.width=Math.floor(z*F),e.height=Math.floor(et*F),at===!0&&(e.style.width=z+"px",e.style.height=et+"px"),this.setViewport(0,0,z,et)},this.getDrawingBufferSize=function(z){return z.set(k*F,q*F).floor()},this.setDrawingBufferSize=function(z,et,at){k=z,q=et,F=at,e.width=Math.floor(z*at),e.height=Math.floor(et*at),this.setViewport(0,0,z,et)},this.getCurrentViewport=function(z){return z.copy(A)},this.getViewport=function(z){return z.copy(R)},this.setViewport=function(z,et,at,ct){z.isVector4?R.set(z.x,z.y,z.z,z.w):R.set(z,et,at,ct),ft.viewport(A.copy(R).multiplyScalar(F).round())},this.getScissor=function(z){return z.copy(P)},this.setScissor=function(z,et,at,ct){z.isVector4?P.set(z.x,z.y,z.z,z.w):P.set(z,et,at,ct),ft.scissor(O.copy(P).multiplyScalar(F).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(z){ft.setScissorTest(V=z)},this.setOpaqueSort=function(z){N=z},this.setTransparentSort=function(z){b=z},this.getClearColor=function(z){return z.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(z=!0,et=!0,at=!0){let ct=0;if(z){let nt=!1;if(C!==null){let wt=C.texture.format;nt=wt===Hc||wt===Vc||wt===Bc}if(nt){let wt=C.texture.type,Pt=wt===ai||wt===ci||wt===nr||wt===ys||wt===Oc||wt===zc,zt=Nt.getClearColor(),kt=Nt.getClearAlpha(),Yt=zt.r,$t=zt.g,Bt=zt.b;Pt?(m[0]=Yt,m[1]=$t,m[2]=Bt,m[3]=kt,Y.clearBufferuiv(Y.COLOR,0,m)):(g[0]=Yt,g[1]=$t,g[2]=Bt,g[3]=kt,Y.clearBufferiv(Y.COLOR,0,g))}else ct|=Y.COLOR_BUFFER_BIT}et&&(ct|=Y.DEPTH_BUFFER_BIT),at&&(ct|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Dt.dispose(),Kt.dispose(),bt.dispose(),L.dispose(),rt.dispose(),dt.dispose(),se.dispose(),K.dispose(),Ot.dispose(),W.dispose(),W.removeEventListener("sessionstart",kn),W.removeEventListener("sessionend",Vs),Ii.stop()};function J(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let z=Tt.autoReset,et=It.enabled,at=It.autoUpdate,ct=It.needsUpdate,nt=It.type;X(),Tt.autoReset=z,It.enabled=et,It.autoUpdate=at,It.needsUpdate=ct,It.type=nt}function ht(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Mt(z){let et=z.target;et.removeEventListener("dispose",Mt),Ft(et)}function Ft(z){Rt(z),bt.remove(z)}function Rt(z){let et=bt.get(z).programs;et!==void 0&&(et.forEach(function(at){Ot.releaseProgram(at)}),z.isShaderMaterial&&Ot.releaseShaderCache(z))}this.renderBufferDirect=function(z,et,at,ct,nt,wt){et===null&&(et=Q);let Pt=nt.isMesh&&nt.matrixWorld.determinant()<0,zt=Uf(z,et,at,ct,nt);ft.setMaterial(ct,Pt);let kt=at.index,Yt=1;if(ct.wireframe===!0){if(kt=mt.getWireframeAttribute(at),kt===void 0)return;Yt=2}let $t=at.drawRange,Bt=at.attributes.position,ce=$t.start*Yt,xe=($t.start+$t.count)*Yt;wt!==null&&(ce=Math.max(ce,wt.start*Yt),xe=Math.min(xe,(wt.start+wt.count)*Yt)),kt!==null?(ce=Math.max(ce,0),xe=Math.min(xe,kt.count)):Bt!=null&&(ce=Math.max(ce,0),xe=Math.min(xe,Bt.count));let _e=xe-ce;if(_e<0||_e===1/0)return;se.setup(nt,ct,zt,at,kt);let sn,le=Lt;if(kt!==null&&(sn=pt.get(kt),le=ee,le.setIndex(sn)),nt.isMesh)ct.wireframe===!0?(ft.setLineWidth(ct.wireframeLinewidth*ot()),le.setMode(Y.LINES)):le.setMode(Y.TRIANGLES);else if(nt.isLine){let Vt=ct.linewidth;Vt===void 0&&(Vt=1),ft.setLineWidth(Vt*ot()),nt.isLineSegments?le.setMode(Y.LINES):nt.isLineLoop?le.setMode(Y.LINE_LOOP):le.setMode(Y.LINE_STRIP)}else nt.isPoints?le.setMode(Y.POINTS):nt.isSprite&&le.setMode(Y.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)le.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))le.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Vt=nt._multiDrawStarts,$n=nt._multiDrawCounts,he=nt._multiDrawCount,En=kt?pt.get(kt).bytesPerElement:1,$i=bt.get(ct).currentProgram.getUniforms();for(let hn=0;hn<he;hn++)$i.setValue(Y,"_gl_DrawID",hn),le.render(Vt[hn]/En,$n[hn])}else if(nt.isInstancedMesh)le.renderInstances(ce,_e,nt.count);else if(at.isInstancedBufferGeometry){let Vt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,$n=Math.min(at.instanceCount,Vt);le.renderInstances(ce,_e,$n)}else le.render(ce,_e)};function vt(z,et,at){z.transparent===!0&&z.side===In&&z.forceSinglePass===!1?(z.side=je,z.needsUpdate=!0,xr(z,et,at),z.side=Ti,z.needsUpdate=!0,xr(z,et,at),z.side=In):xr(z,et,at)}this.compile=function(z,et,at=null){at===null&&(at=z),p=Kt.get(at),p.init(et),T.push(p),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),z!==at&&z.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();let ct=new Set;return z.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let wt=nt.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){let zt=wt[Pt];vt(zt,at,nt),ct.add(zt)}else vt(wt,at,nt),ct.add(wt)}),T.pop(),p=null,ct},this.compileAsync=function(z,et,at=null){let ct=this.compile(z,et,at);return new Promise(nt=>{function wt(){if(ct.forEach(function(Pt){bt.get(Pt).currentProgram.isReady()&&ct.delete(Pt)}),ct.size===0){nt(z);return}setTimeout(wt,10)}St.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Et=null;function Gt(z){Et&&Et(z)}function kn(){Ii.stop()}function Vs(){Ii.start()}let Ii=new Hh;Ii.setAnimationLoop(Gt),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(z){Et=z,W.setAnimationLoop(z),z===null?Ii.stop():Ii.start()},W.addEventListener("sessionstart",kn),W.addEventListener("sessionend",Vs),this.render=function(z,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(et),et=W.getCamera()),z.isScene===!0&&z.onBeforeRender(y,z,et,C),p=Kt.get(z,T.length),p.init(et),T.push(p),ut.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),I.setFromProjectionMatrix(ut),$=this.localClippingEnabled,Z=_t.init(this.clippingPlanes,$),x=Dt.get(z,v.length),x.init(),v.push(x),W.enabled===!0&&W.isPresenting===!0){let wt=y.xr.getDepthSensingMesh();wt!==null&&Oo(wt,et,-1/0,y.sortObjects)}Oo(z,et,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(N,b),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&Nt.addToRenderList(x,z),this.info.render.frame++,Z===!0&&_t.beginShadows();let at=p.state.shadowsArray;It.render(at,z,et),Z===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=x.opaque,nt=x.transmissive;if(p.setupLights(),et.isArrayCamera){let wt=et.cameras;if(nt.length>0)for(let Pt=0,zt=wt.length;Pt<zt;Pt++){let kt=wt[Pt];fl(ct,nt,z,kt)}j&&Nt.render(z);for(let Pt=0,zt=wt.length;Pt<zt;Pt++){let kt=wt[Pt];hl(x,z,kt,kt.viewport)}}else nt.length>0&&fl(ct,nt,z,et),j&&Nt.render(z),hl(x,z,et);C!==null&&(G.updateMultisampleRenderTarget(C),G.updateRenderTargetMipmap(C)),z.isScene===!0&&z.onAfterRender(y,z,et),se.resetDefaultState(),E=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],Z===!0&&_t.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Oo(z,et,at,ct){if(z.visible===!1)return;if(z.layers.test(et.layers)){if(z.isGroup)at=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(et);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||I.intersectsSprite(z)){ct&&B.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ut);let Pt=dt.update(z),zt=z.material;zt.visible&&x.push(z,Pt,zt,at,B.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||I.intersectsObject(z))){let Pt=dt.update(z),zt=z.material;if(ct&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),B.copy(z.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),B.copy(Pt.boundingSphere.center)),B.applyMatrix4(z.matrixWorld).applyMatrix4(ut)),Array.isArray(zt)){let kt=Pt.groups;for(let Yt=0,$t=kt.length;Yt<$t;Yt++){let Bt=kt[Yt],ce=zt[Bt.materialIndex];ce&&ce.visible&&x.push(z,Pt,ce,at,B.z,Bt)}}else zt.visible&&x.push(z,Pt,zt,at,B.z,null)}}let wt=z.children;for(let Pt=0,zt=wt.length;Pt<zt;Pt++)Oo(wt[Pt],et,at,ct)}function hl(z,et,at,ct){let nt=z.opaque,wt=z.transmissive,Pt=z.transparent;p.setupLightsView(at),Z===!0&&_t.setGlobalState(y.clippingPlanes,at),ct&&ft.viewport(A.copy(ct)),nt.length>0&&gr(nt,et,at),wt.length>0&&gr(wt,et,at),Pt.length>0&&gr(Pt,et,at),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function fl(z,et,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new Dn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?lr:ai,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let wt=p.state.transmissionRenderTarget[ct.id],Pt=ct.viewport||A;wt.setSize(Pt.z,Pt.w);let zt=y.getRenderTarget();y.setRenderTarget(wt),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),j&&Nt.render(at);let kt=y.toneMapping;y.toneMapping=wi;let Yt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),Z===!0&&_t.setGlobalState(y.clippingPlanes,ct),gr(z,at,ct),G.updateMultisampleRenderTarget(wt),G.updateRenderTargetMipmap(wt),St.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Bt=0,ce=et.length;Bt<ce;Bt++){let xe=et[Bt],_e=xe.object,sn=xe.geometry,le=xe.material,Vt=xe.group;if(le.side===In&&_e.layers.test(ct.layers)){let $n=le.side;le.side=je,le.needsUpdate=!0,ul(_e,at,ct,sn,le,Vt),le.side=$n,le.needsUpdate=!0,$t=!0}}$t===!0&&(G.updateMultisampleRenderTarget(wt),G.updateRenderTargetMipmap(wt))}y.setRenderTarget(zt),y.setClearColor(U,H),Yt!==void 0&&(ct.viewport=Yt),y.toneMapping=kt}function gr(z,et,at){let ct=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,wt=z.length;nt<wt;nt++){let Pt=z[nt],zt=Pt.object,kt=Pt.geometry,Yt=ct===null?Pt.material:ct,$t=Pt.group;zt.layers.test(at.layers)&&ul(zt,et,at,kt,Yt,$t)}}function ul(z,et,at,ct,nt,wt){z.onBeforeRender(y,et,at,ct,nt,wt),z.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),nt.onBeforeRender(y,et,at,ct,z,wt),nt.transparent===!0&&nt.side===In&&nt.forceSinglePass===!1?(nt.side=je,nt.needsUpdate=!0,y.renderBufferDirect(at,et,ct,nt,z,wt),nt.side=Ti,nt.needsUpdate=!0,y.renderBufferDirect(at,et,ct,nt,z,wt),nt.side=In):y.renderBufferDirect(at,et,ct,nt,z,wt),z.onAfterRender(y,et,at,ct,nt,wt)}function xr(z,et,at){et.isScene!==!0&&(et=Q);let ct=bt.get(z),nt=p.state.lights,wt=p.state.shadowsArray,Pt=nt.state.version,zt=Ot.getParameters(z,nt.state,wt,et,at),kt=Ot.getProgramCacheKey(zt),Yt=ct.programs;ct.environment=z.isMeshStandardMaterial?et.environment:null,ct.fog=et.fog,ct.envMap=(z.isMeshStandardMaterial?rt:L).get(z.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&z.envMap===null?et.environmentRotation:z.envMapRotation,Yt===void 0&&(z.addEventListener("dispose",Mt),Yt=new Map,ct.programs=Yt);let $t=Yt.get(kt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===Pt)return pl(z,zt),$t}else zt.uniforms=Ot.getUniforms(z),z.onBeforeCompile(zt,y),$t=Ot.acquireProgram(zt,kt),Yt.set(kt,$t),ct.uniforms=zt.uniforms;let Bt=ct.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),pl(z,zt),ct.needsLights=Ff(z),ct.lightsStateVersion=Pt,ct.needsLights&&(Bt.ambientLightColor.value=nt.state.ambient,Bt.lightProbe.value=nt.state.probe,Bt.directionalLights.value=nt.state.directional,Bt.directionalLightShadows.value=nt.state.directionalShadow,Bt.spotLights.value=nt.state.spot,Bt.spotLightShadows.value=nt.state.spotShadow,Bt.rectAreaLights.value=nt.state.rectArea,Bt.ltc_1.value=nt.state.rectAreaLTC1,Bt.ltc_2.value=nt.state.rectAreaLTC2,Bt.pointLights.value=nt.state.point,Bt.pointLightShadows.value=nt.state.pointShadow,Bt.hemisphereLights.value=nt.state.hemi,Bt.directionalShadowMap.value=nt.state.directionalShadowMap,Bt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Bt.spotShadowMap.value=nt.state.spotShadowMap,Bt.spotLightMatrix.value=nt.state.spotLightMatrix,Bt.spotLightMap.value=nt.state.spotLightMap,Bt.pointShadowMap.value=nt.state.pointShadowMap,Bt.pointShadowMatrix.value=nt.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function dl(z){if(z.uniformsList===null){let et=z.currentProgram.getUniforms();z.uniformsList=gs.seqWithValue(et.seq,z.uniforms)}return z.uniformsList}function pl(z,et){let at=bt.get(z);at.outputColorSpace=et.outputColorSpace,at.batching=et.batching,at.batchingColor=et.batchingColor,at.instancing=et.instancing,at.instancingColor=et.instancingColor,at.instancingMorph=et.instancingMorph,at.skinning=et.skinning,at.morphTargets=et.morphTargets,at.morphNormals=et.morphNormals,at.morphColors=et.morphColors,at.morphTargetsCount=et.morphTargetsCount,at.numClippingPlanes=et.numClippingPlanes,at.numIntersection=et.numClipIntersection,at.vertexAlphas=et.vertexAlphas,at.vertexTangents=et.vertexTangents,at.toneMapping=et.toneMapping}function Uf(z,et,at,ct,nt){et.isScene!==!0&&(et=Q),G.resetTextureUnits();let wt=et.fog,Pt=ct.isMeshStandardMaterial?et.environment:null,zt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ps,kt=(ct.isMeshStandardMaterial?rt:L).get(ct.envMap||Pt),Yt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,$t=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Bt=!!at.morphAttributes.position,ce=!!at.morphAttributes.normal,xe=!!at.morphAttributes.color,_e=wi;ct.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_e=y.toneMapping);let sn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,le=sn!==void 0?sn.length:0,Vt=bt.get(ct),$n=p.state.lights;if(Z===!0&&($===!0||z!==M)){let xn=z===M&&ct.id===E;_t.setState(ct,z,xn)}let he=!1;ct.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==$n.state.version||Vt.outputColorSpace!==zt||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==kt||ct.fog===!0&&Vt.fog!==wt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==_t.numPlanes||Vt.numIntersection!==_t.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==$t||Vt.morphTargets!==Bt||Vt.morphNormals!==ce||Vt.morphColors!==xe||Vt.toneMapping!==_e||Vt.morphTargetsCount!==le)&&(he=!0):(he=!0,Vt.__version=ct.version);let En=Vt.currentProgram;he===!0&&(En=xr(ct,et,nt));let $i=!1,hn=!1,Hs=!1,ve=En.getUniforms(),Bn=Vt.uniforms;if(ft.useProgram(En.program)&&($i=!0,hn=!0,Hs=!0),ct.id!==E&&(E=ct.id,hn=!0),$i||M!==z){ft.buffers.depth.getReversed()?(it.copy(z.projectionMatrix),Au(it),Cu(it),ve.setValue(Y,"projectionMatrix",it)):ve.setValue(Y,"projectionMatrix",z.projectionMatrix),ve.setValue(Y,"viewMatrix",z.matrixWorldInverse);let pi=ve.map.cameraPosition;pi!==void 0&&pi.setValue(Y,gt.setFromMatrixPosition(z.matrixWorld)),xt.logarithmicDepthBuffer&&ve.setValue(Y,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ve.setValue(Y,"isOrthographic",z.isOrthographicCamera===!0),M!==z&&(M=z,hn=!0,Hs=!0)}if(nt.isSkinnedMesh){ve.setOptional(Y,nt,"bindMatrix"),ve.setOptional(Y,nt,"bindMatrixInverse");let xn=nt.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ve.setValue(Y,"boneTexture",xn.boneTexture,G))}nt.isBatchedMesh&&(ve.setOptional(Y,nt,"batchingTexture"),ve.setValue(Y,"batchingTexture",nt._matricesTexture,G),ve.setOptional(Y,nt,"batchingIdTexture"),ve.setValue(Y,"batchingIdTexture",nt._indirectTexture,G),ve.setOptional(Y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ve.setValue(Y,"batchingColorTexture",nt._colorsTexture,G));let Gs=at.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Ht.update(nt,at,En),(hn||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,ve.setValue(Y,"receiveShadow",nt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Bn.envMap.value=kt,Bn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&et.environment!==null&&(Bn.envMapIntensity.value=et.environmentIntensity),hn&&(ve.setValue(Y,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Nf(Bn,Hs),wt&&ct.fog===!0&&At.refreshFogUniforms(Bn,wt),At.refreshMaterialUniforms(Bn,ct,F,q,p.state.transmissionRenderTarget[z.id]),gs.upload(Y,dl(Vt),Bn,G)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(gs.upload(Y,dl(Vt),Bn,G),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ve.setValue(Y,"center",nt.center),ve.setValue(Y,"modelViewMatrix",nt.modelViewMatrix),ve.setValue(Y,"normalMatrix",nt.normalMatrix),ve.setValue(Y,"modelMatrix",nt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let xn=ct.uniformsGroups;for(let pi=0,mi=xn.length;pi<mi;pi++){let ml=xn[pi];K.update(ml,En),K.bind(ml,En)}}return En}function Nf(z,et){z.ambientLightColor.needsUpdate=et,z.lightProbe.needsUpdate=et,z.directionalLights.needsUpdate=et,z.directionalLightShadows.needsUpdate=et,z.pointLights.needsUpdate=et,z.pointLightShadows.needsUpdate=et,z.spotLights.needsUpdate=et,z.spotLightShadows.needsUpdate=et,z.rectAreaLights.needsUpdate=et,z.hemisphereLights.needsUpdate=et}function Ff(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(z,et,at){bt.get(z.texture).__webglTexture=et,bt.get(z.depthTexture).__webglTexture=at;let ct=bt.get(z);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,et){let at=bt.get(z);at.__webglFramebuffer=et,at.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(z,et=0,at=0){C=z,_=et,S=at;let ct=!0,nt=null,wt=!1,Pt=!1;if(z){let kt=bt.get(z);if(kt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(Y.FRAMEBUFFER,null),ct=!1;else if(kt.__webglFramebuffer===void 0)G.setupRenderTarget(z);else if(kt.__hasExternalTextures)G.rebindTextures(z,bt.get(z.texture).__webglTexture,bt.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Bt=z.depthTexture;if(kt.__boundDepthTexture!==Bt){if(Bt!==null&&bt.has(Bt)&&(z.width!==Bt.image.width||z.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(z)}}let Yt=z.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);let $t=bt.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray($t[et])?nt=$t[et][at]:nt=$t[et],wt=!0):z.samples>0&&G.useMultisampledRTT(z)===!1?nt=bt.get(z).__webglMultisampledFramebuffer:Array.isArray($t)?nt=$t[at]:nt=$t,A.copy(z.viewport),O.copy(z.scissor),D=z.scissorTest}else A.copy(R).multiplyScalar(F).floor(),O.copy(P).multiplyScalar(F).floor(),D=V;if(ft.bindFramebuffer(Y.FRAMEBUFFER,nt)&&ct&&ft.drawBuffers(z,nt),ft.viewport(A),ft.scissor(O),ft.setScissorTest(D),wt){let kt=bt.get(z.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt.__webglTexture,at)}else if(Pt){let kt=bt.get(z.texture),Yt=et||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,kt.__webglTexture,at||0,Yt)}E=-1},this.readRenderTargetPixels=function(z,et,at,ct,nt,wt,Pt){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=bt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){ft.bindFramebuffer(Y.FRAMEBUFFER,zt);try{let kt=z.texture,Yt=kt.format,$t=kt.type;if(!xt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=z.width-ct&&at>=0&&at<=z.height-nt&&Y.readPixels(et,at,ct,nt,qt.convert(Yt),qt.convert($t),wt)}finally{let kt=C!==null?bt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(Y.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(z,et,at,ct,nt,wt,Pt){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=bt.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){let kt=z.texture,Yt=kt.format,$t=kt.type;if(!xt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=z.width-ct&&at>=0&&at<=z.height-nt){ft.bindFramebuffer(Y.FRAMEBUFFER,zt);let Bt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.bufferData(Y.PIXEL_PACK_BUFFER,wt.byteLength,Y.STREAM_READ),Y.readPixels(et,at,ct,nt,qt.convert(Yt),qt.convert($t),0);let ce=C!==null?bt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(Y.FRAMEBUFFER,ce);let xe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Eu(Y,xe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,wt),Y.deleteBuffer(Bt),Y.deleteSync(xe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,et=null,at=0){z.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,z=arguments[1]);let ct=Math.pow(2,-at),nt=Math.floor(z.image.width*ct),wt=Math.floor(z.image.height*ct),Pt=et!==null?et.x:0,zt=et!==null?et.y:0;G.setTexture2D(z,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,at,0,0,Pt,zt,nt,wt),ft.unbindTexture()},this.copyTextureToTexture=function(z,et,at=null,ct=null,nt=0){z.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,z=arguments[1],et=arguments[2],nt=arguments[3]||0,at=null);let wt,Pt,zt,kt,Yt,$t,Bt,ce,xe,_e=z.isCompressedTexture?z.mipmaps[nt]:z.image;at!==null?(wt=at.max.x-at.min.x,Pt=at.max.y-at.min.y,zt=at.isBox3?at.max.z-at.min.z:1,kt=at.min.x,Yt=at.min.y,$t=at.isBox3?at.min.z:0):(wt=_e.width,Pt=_e.height,zt=_e.depth||1,kt=0,Yt=0,$t=0),ct!==null?(Bt=ct.x,ce=ct.y,xe=ct.z):(Bt=0,ce=0,xe=0);let sn=qt.convert(et.format),le=qt.convert(et.type),Vt;et.isData3DTexture?(G.setTexture3D(et,0),Vt=Y.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(G.setTexture2DArray(et,0),Vt=Y.TEXTURE_2D_ARRAY):(G.setTexture2D(et,0),Vt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,et.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,et.unpackAlignment);let $n=Y.getParameter(Y.UNPACK_ROW_LENGTH),he=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),En=Y.getParameter(Y.UNPACK_SKIP_PIXELS),$i=Y.getParameter(Y.UNPACK_SKIP_ROWS),hn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,_e.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,_e.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,kt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,$t);let Hs=z.isDataArrayTexture||z.isData3DTexture,ve=et.isDataArrayTexture||et.isData3DTexture;if(z.isRenderTargetTexture||z.isDepthTexture){let Bn=bt.get(z),Gs=bt.get(et),xn=bt.get(Bn.__renderTarget),pi=bt.get(Gs.__renderTarget);ft.bindFramebuffer(Y.READ_FRAMEBUFFER,xn.__webglFramebuffer),ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<zt;mi++)Hs&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bt.get(z).__webglTexture,nt,$t+mi),z.isDepthTexture?(ve&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bt.get(et).__webglTexture,nt,xe+mi),Y.blitFramebuffer(kt,Yt,wt,Pt,Bt,ce,wt,Pt,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):ve?Y.copyTexSubImage3D(Vt,nt,Bt,ce,xe+mi,kt,Yt,wt,Pt):Y.copyTexSubImage2D(Vt,nt,Bt,ce,xe+mi,kt,Yt,wt,Pt);ft.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ft.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ve?z.isDataTexture||z.isData3DTexture?Y.texSubImage3D(Vt,nt,Bt,ce,xe,wt,Pt,zt,sn,le,_e.data):et.isCompressedArrayTexture?Y.compressedTexSubImage3D(Vt,nt,Bt,ce,xe,wt,Pt,zt,sn,_e.data):Y.texSubImage3D(Vt,nt,Bt,ce,xe,wt,Pt,zt,sn,le,_e):z.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,nt,Bt,ce,wt,Pt,sn,le,_e.data):z.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,nt,Bt,ce,_e.width,_e.height,sn,_e.data):Y.texSubImage2D(Y.TEXTURE_2D,nt,Bt,ce,wt,Pt,sn,le,_e);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,$n),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,he),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,En),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,$i),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,hn),nt===0&&et.generateMipmaps&&Y.generateMipmap(Vt),ft.unbindTexture()},this.copyTextureToTexture3D=function(z,et,at=null,ct=null,nt=0){return z.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,z=arguments[2],et=arguments[3],nt=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(z,et,at,ct,nt)},this.initRenderTarget=function(z){bt.get(z).__webglFramebuffer===void 0&&G.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?G.setTextureCube(z,0):z.isData3DTexture?G.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?G.setTexture2DArray(z,0):G.setTexture2D(z,0),ft.unbindTexture()},this.resetState=function(){_=0,S=0,C=null,ft.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}},lo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ts=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Es=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=dn,h=dn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new me,gh=new me,kr=[],xh=new li,M1=new me,Js=new Pe,$s=new hi,ho=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),xh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),$s.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),gh.multiplyMatrices(n,fs),Js.matrixWorld=gh,Js.raycast(t,kr);for(let a=0,o=kr.length;a<o;a++){let l=kr[a];l.instanceId=r,l.object=this,e.push(l)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,kc,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vc=class extends fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fo=new tt,uo=new tt,_h=new me,js=new ir,Br=new hi,pa=new tt,vh=new tt,yc=class extends Ue{constructor(t=new Be,e=new vc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fo.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fo.distanceTo(uo);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;_h.copy(s).invert(),js.copy(t.ray).applyMatrix4(_h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),v=h.getX(g+1),T=Vr(this,t,js,l,p,v);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=Vr(this,t,js,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,x=m-1;g<x;g+=c){let p=Vr(this,t,js,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=Vr(this,t,js,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(fo.fromBufferAttribute(a,s),uo.fromBufferAttribute(a,r),e.distanceSqToSegment(fo,uo,pa,vh)>n)return;pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pa);if(!(l<t.near||l>t.far))return{distance:l,point:vh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var yh=new tt,bh=new tt,po=class extends yc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yh.fromBufferAttribute(e,s),bh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yh.distanceTo(bh);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cs=class extends fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mh=new me,bc=new ir,Hr=new hi,Gr=new tt,rr=class extends Ue{constructor(t=new Be,e=new Cs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;Mh.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,g=d;m<g;m++){let x=c.getX(m);Gr.fromBufferAttribute(f,x),Sh(Gr,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,g=d;m<g;m++)Gr.fromBufferAttribute(f,m),Sh(Gr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sh(i,t,e,n,s,r,a){let o=bc.distanceSqToPoint(i);if(o<e){let l=new tt;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ci=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rs=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,g=[],x=n/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function v(){let y=new tt,w=new tt,_=0,S=(e-t)/n;for(let C=0;C<=r;C++){let E=[],M=C/r,A=M*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,U=D*l+o,H=Math.sin(U),k=Math.cos(U);w.x=A*H,w.y=-M*n+x,w.z=A*k,f.push(w.x,w.y,w.z),y.set(H,S,k).normalize(),u.push(y.x,y.y,y.z),d.push(D,1-M),E.push(m++)}g.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let M=g[E][C],A=g[E+1][C],O=g[E+1][C+1],D=g[E][C+1];(t>0||E!==0)&&(h.push(M,A,D),_+=3),(e>0||E!==r-1)&&(h.push(A,O,D),_+=3)}c.addGroup(p,_,0),p+=_}function T(y){let w=m,_=new Qt,S=new tt,C=0,E=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,x*M,0),u.push(0,M,0),d.push(.5,.5),m++;let A=m;for(let O=0;O<=s;O++){let U=O/s*l+o,H=Math.cos(U),k=Math.sin(U);S.x=E*k,S.y=x*M,S.z=E*H,f.push(S.x,S.y,S.z),u.push(0,M,0),_.x=H*.5+.5,_.y=k*.5*M+.5,d.push(_.x,_.y),m++}for(let O=0;O<s;O++){let D=w+O,U=A+O;y===!0?h.push(U,U+1,D):h.push(U+1,U,D),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},or=class i extends Rs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mc=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new tt,y=new tt,w=new tt;for(let _=0;_<e.length;_+=3)d(e[_+0],T),d(e[_+1],y),d(e[_+2],w),l(T,y,w,v)}function l(v,T,y,w){let _=w+1,S=[];for(let C=0;C<=_;C++){S[C]=[];let E=v.clone().lerp(y,C/_),M=T.clone().lerp(y,C/_),A=_-C;for(let O=0;O<=A;O++)O===0&&C===_?S[C][O]=E:S[C][O]=E.clone().lerp(M,O/A)}for(let C=0;C<_;C++)for(let E=0;E<2*(_-C)-1;E++){let M=Math.floor(E/2);E%2===0?(u(S[C][M+1]),u(S[C+1][M]),u(S[C][M])):(u(S[C][M+1]),u(S[C+1][M+1]),u(S[C+1][M]))}}function c(v){let T=new tt;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(v),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let v=new tt;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let y=x(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(y,1-w)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let T=a[v+0],y=a[v+2],w=a[v+4],_=Math.max(T,y,w),S=Math.min(T,y,w);_>.9&&S<.1&&(T<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,T){let y=v*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function m(){let v=new tt,T=new tt,y=new tt,w=new tt,_=new Qt,S=new Qt,C=new Qt;for(let E=0,M=0;E<r.length;E+=9,M+=6){v.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),_.set(a[M+0],a[M+1]),S.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),w.copy(v).add(T).add(y).divideScalar(3);let A=x(w);g(_,M+0,v,A),g(S,M+2,T,A),g(C,M+4,y,A)}}function g(v,T,y,w){w<0&&v.x===1&&(a[T]=v.x-1),y.x===0&&y.z===0&&(a[T]=w/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ar=class i extends Mc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var mo=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new tt,u=new tt,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],T=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let _=w/e;f.x=-t*Math.cos(s+_*r)*Math.sin(a+T*o),f.y=t*Math.cos(a+T*o),f.z=t*Math.sin(s+_*r)*Math.sin(a+T*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),x.push(_+y,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let T=h[p][v+1],y=h[p][v],w=h[p+1][v],_=h[p+1][v+1];(p!==0||a>0)&&d.push(T,y,_),(p!==n-1||l<Math.PI)&&d.push(y,w,_)}this.setIndex(d),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(g,3)),this.setAttribute("uv",new de(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var go=class extends fi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function S1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=t,o=2*e-n;break;case Ml:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=t,l=2*n-e;break;case Ml:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,v=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,T=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+v*a[c+w]+T*a[l+w]+y*a[f+w];return r}},wc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Tc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&S1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ec;var Wi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=$r;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Ln{};Ec.prototype.ValueTypeName="color";var Ac=class extends Ln{};Ac.prototype.ValueTypeName="number";var Cc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xo=class extends Ln{InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=$r;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Ln{};Rc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},w1=new Ic,Pc=class{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_o=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ma=new me,wh=new tt,Th=new tt,vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Th),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Eh=new me,Ks=new tt,ga=new tt,Dc=class extends vo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new tt(1,0,0),new tt(-1,0,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,1,0),new tt(0,-1,0)],this._cubeUps=[new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,0,1),new tt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),ga.copy(n.position),ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ga),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},yo=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Lc=class extends vo{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wc="\\[\\]\\.:\\/",T1=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",E1="[^"+Wc.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",Xc),C1=/(WCOD+)?/.source.replace("WCOD",E1),R1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),P1=new RegExp("^"+A1+C1+R1+I1+"$"),D1=["material","materials","bones","map"],Uc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(t){let e=P1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Uc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ls=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new Wt(t),fog:new Wt(e),sky:new Wt(n),glow:new Wt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),fr=Ls[0],Zh=["104","405","210","540","012","074","620","746","081","502","018","041"],L1={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857"},qc=new Map;function U1(i,t,e){if(e===0||i===t)return Ls[i];if(e===512)return Ls[t];let n=(i*10+t)*513+e;if(qc.has(n))return qc.get(n);let s=e/512,r=s*s*(3-2*s),a=Ls[i],o=Ls[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return qc.set(n,l),l}function Jh(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=L1[i.id]||Zh[(i.id*7+Math.floor(i.id/5))%Zh.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function Mn(i,t,e){if(!i?.culture)return fr;let{u:n,v:s,order:r}=i.zones??=Jh(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return U1(r[1],r[c>0?0:2],h)}function $h(i){if(!i.culture)return"";let{order:t}=i.zones??=Jh(i);return t.map(e=>Ls[e].name).join(" \xB7 ")}var N1={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Un(i){if(!i.paint){let t=N1[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function cn(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.culture,f=Mn(t,e,s),[u,d,m,g,x]=Un(t).map((B,Q)=>{let j=new Wt(B);return Q===4?j.lerp(f.glow,f.power*.88):j.lerp(f.stone,f.power*(Q===1?.14:.42)).multiplyScalar(1-f.dark*.68)}),p="#28253a",v=new Wt("#ffb752").lerp(f.glow,f.power).multiplyScalar(1+f.power*.65),T=(...B)=>B.includes(h),{sin:y,cos:w,PI:_}=Math,S=w(r),C=y(r),E=t.wet||T("malay"),M=T("arctic","ger"),A=E?2.35:t.cold?.75:.28,O=(B,Q,j)=>[e+a*(B*S+j*C),n+a*(Q+A),s+a*(j*S-B*C)],D=(B,Q,j,ot,Y,Ut,St,xt)=>i.part(B,Q,...O(j,ot,Y),a*Ut,a*St,a*xt,r),U=(...B)=>D("box",...B),H=(B,Q,j,ot,Y,Ut)=>D("cylinder",B,Q,j,ot,Y,Ut,Y),k=(B,Q,j,ot)=>i.bar(B,O(...Q),O(...j),a*ot),q=(B,Q,j,ot)=>i.tri(O(...Q),O(...j),O(...ot),B),F=(B,Q,j,ot,Y)=>{q(B,Q,j,ot),q(B,j,ot,Y)},N=c==="shed"?1:h==="loft"?l?6:3+t.id%2:T("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||T("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,b=N*8+1,R=(B,Q,j)=>D("roof",j,0,B+Q*.32,0,Q*1.38,Q*.64,Q*1.32),P=(B,Q,j,ot=9,Y=9)=>{for(let Ut of[-1,1])q(u,[-7,B,7*Ut],[7,B,7*Ut],[0,B+Q,7*Ut]),F(j,[ot*Ut,B,-Y],[ot*Ut,B,Y],[0,B+Q,-Y],[0,B+Q,Y]),o&&k(d,[ot*Ut,B,Y],[0,B+Q,Y],.39);U(d,0,B+Q,0,.75,.75,Y*2+.4)},V=f.dark,I=f.magic,Z=f.play,$=.5+.5*y(e*31+s*.37);if(o&&V>.08)for(let B of[-1,1]){let Q=6.6*B,j=Math.min(13,b),ot=T("longhouse","arctic","hale")?10.2:8.1,Y=V*(4+$*7);k(d,[Q,0,ot],[Q+B*V,j*.64,ot+.35],.36),k(d,[Q+B*V,j*.64,ot+.35],[Q-.9*B,j,ot],.32),k(d,[Q-.9*B,j,ot],[Q+2*B*V,j+Y,ot+.6],.26),q(d,[Q,j+Y*.4,ot],[Q+B*V,j+Y*.62,ot],[Q-B*3*V,j+Y*1.13,ot]),V>.35&&(k(d,[Q,j,ot],[Q-B*1.8,j-2,ot+.43],.12),D("ball",v,Q-B*1.8,j-2.5,ot+.43,.52*V,1.14*V,.52*V))}if(o&&I>.07){let B=T("longhouse","arctic","hale")?10.45:8.35;for(let Q of[-1,1]){let j=6.4+I*(2+$*4);k(x,[Q*3.5,.2,B],[Q*3.5,6.4,B],.18),k(x,[Q*3.5,6.4,B],[0,j,B],.19),Z>.18&&D("ball",Q===1?v:g,Q*3.5,7,B,1.16*Z,1.48*Z,1.16*Z)}D("ball",v,0,6.4+I*(2+$*4),B,.85*I,1.65*I,.85*I)}if(E){U(d,0,-.32,0,16,.72,15);for(let B of[-6,0,6])for(let Q of[-6,6])U(d,B,-3,Q,1,6,1);if(o)for(let B=0;B<4;B++)U(d,0,-.55*B-.32,7.7+B*.78,4.6,.62,.95)}else U(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let B of[-1,1])D("ball",u,5*B,3,0,4,7,8);D("ball",m,0,9,-1,11,5,10),U(p,0,4,-4,11,8,4),o&&(q(g,[-6,0,7],[0,9,4],[1,0,8]),k(d,[6,0,8],[0,10,4],.43),k(d,[-6,0,8],[0,10,4],.43),D("cone",v,3,1.1,6,1.2,2.6,1.2));return}if(M){if(h==="ger"){H(u,0,3.6,0,8,7.2),D("cone",m,0,10,0,8.6,6.5,8.6),H(d,0,13,0,1.9,1.1);for(let B of[1,6.4,7.1])H(B===6.4?g:d,0,B,0,8.15,.45);if(o)for(let B=0;B<12;B++)k(d,[7.9*y(B*_/6),7,7.9*w(B*_/6)],[0,13,0],.1)}else{if(D("round",m,0,.25,0,9.3,10,9.3),o)for(let B=1;B<5;B++)H(u,0,B*1.75,0,9.15*Math.sqrt(1-(B*.17)**2),.31);U(u,0,2.3,7,6.4,4.6,6),D("round",m,0,4,7,3.35,2.1,3.6)}U(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),U(h==="ger"?x:p,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){U(u,0,3,0,12,6,20);for(let B=0;B<8;B++){let Q=(j,ot)=>[6.3*w(j*_/8),6+6*y(j*_/8),ot];F(B%2?u:m,Q(B,-10),Q(B,10),Q(B+1,-10),Q(B+1,10));for(let j of[-1,1])q(u,Q(B,j*10),Q(B+1,j*10),[0,6,j*10]);if(o)for(let j=-10;j<=10;j+=5)k(d,Q(B,j),Q(B+1,j),.18)}U(p,0,3,10,4,6,.5);return}if(h==="hale"){U("#494944",0,-.25,0,16,.84,15);for(let B of[-1,1])for(let Q of[-6,0,6])H(d,6*B,4,Q,.45,8);if(U(u,0,3,-6,13,6,1),P(6,10,m,10,10),o)for(let B=-9;B<=9;B+=2)for(let Q of[-1,1])k(x,[0,16,B],[Q*10,5.4,B],.16);return}U(u,0,b/2,0,15,b,14);let it=t.wet?10.3:9;if(o){U(d,0,.72,0,15.45,1.44,14.44),U(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),U(d,0,b-.33,0,15.93,.49,14.83);for(let B=0;B<N;B++){let Q=B*8+4;B&&U(d,0,Q-4,0,15.4,.55,14.4);for(let j of[-1,1]){let ot=T("loft","white")?4.35:T("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;U(d,j*4.65,Q,7.11,ot+.6,4.45,.33),U(f.power>.35?v:t.dry?p:(B+t.id)%2?v:"#6fb5cf",j*4.65,Q,7.34,ot,3.9,.19);let Y=(ft,Tt,bt)=>[j*ft,Q+Tt,bt],Ut=(ft,Tt,bt,G,L,rt)=>F(rt,Y(ft,G,Tt),Y(ft,L,Tt),Y(ft,G,bt),Y(ft,L,bt)),St=ot*.56;U(d,j*7.6,Q,0,.4,4.5,ot+.5);let xt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(Ut(7.83,-St,St,-1.94,1.94,p),Ut(7.85,-St+.15,St-.15,-1.45,1.81,xt),q(t.dry?"#825943":"#b4d9e2",Y(7.88,1.8,-St+.16),Y(7.88,.16,-St+.16),Y(7.88,1.8,St-.16)),Ut(7.91,-.093,.093,-1.93,1.92,d),Ut(7.91,-St,St,.45,.66,d),ot>2&&(U(t.cold?"#f2f4ff":x,j*7.84,Q-2.15,0,1.21,.28,ot+1.31),U(d,j*7.81,Q+2.28,0,.96,.43,ot+1.1)),B===0&&!t.cold&&!t.dry&&T("edo","han","guild","tudor","paraty","salon","colonial","roma")){U(d,j*8,Q-2.51,0,1.26,.76,ot+.53);for(let ft=0;ft<6;ft++){let Tt=(ft-2.5)*.56,bt=-1.97+y(e+ft)*.24;q(ft%2?"#418457":"#65ad42",Y(8.2,-2.12,Tt-.42),Y(8.2,-2.15,Tt+.41),Y(8.65,bt+.59,Tt)),q(ft%3?"#ff6277":"#ffc358",Y(8.73,bt,Tt-.29),Y(8.73,bt+.37,Tt+.24),Y(8.73,bt-.24,Tt+.17))}}U(d,j*4,Q,-7.15,ot,4,.45),ot>2&&U(d,j*4.65,Q,7.5,.25,4,.2),T("tudor","guild","edo","han","loft","rus","colonial","salon")&&U(d,j*7.2,Q,7.12,.55,9,.62)}}U(d,0,3.1,7.12,4.7,6.4,.64),U(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&U(m,0,7.35,8.4,13,.45,3.3),t.cold&&(U(x,0,3,8.2,5,6.5,2.4),U(d,0,2.7,9.53,3.6,5.7,.3))}let ut=(B,Q=m,j=16)=>U(Q,0,B,0,j,.91,j-.5),gt=(B,Q,j)=>{for(let ot=0;ot<Q;ot++){let Y=16-ot*12/Q;U(ot%2?j:u,0,B+2+ot*4,0,Y,4,Y),ut(B+4+ot*4,ot%2?x:d,Y+.7)}};switch(h){case"nile":ut(b,g),ut(b+1,x,17);for(let B of[-1,1]){let Q=B*6;U(u,Q,b*.52,7.7,4,b+3,3),U(d,Q,b+2,7.7,4.5,.7,3.5),l&&(H(x,Q,b+6,7.7,.76,9),D("cone",x,Q,b+11,7.7,1,2,1))}U(g,0,7,8,9,1,1),D("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if(gt(b,l?5:2,m),o)for(let B=-2;B<=2;B++)U(d,B*3,b-1,7.6,1,.9,1.45);break;case"babel":ut(b,x),ut(b-2,g),ut(1,x);for(let B=-3;B<=3;B++)U(B%2?m:g,B*2,b+1,6,1.3,2,2);for(let B of[-1,1]){U(m,B*6,b/2+2,7.7,3,b+5,3);for(let Q=3;Q<b+4;Q+=4)D("ball",x,B*6,Q,9.24,1,.72,.24)}l&&gt(b+2,3,g);break;case"hellas":case"roma":case"salon":ut(b,x,18);for(let B of[-7,-3,3,7])H(x,B,b/2,9,.53,b),U(x,B,b-.65,9,1.65,1,1.65),H(x,B,.5,9,.89,.85);if(U(x,0,b,8,18,1.4,5),h==="hellas")P(b+1,4.2,m,9.6,10.4),q(x,[-9,b+1,10.3],[9,b+1,10.3],[0,b+5,10.3]),q(g,[-6,b+1.55,10.4],[6,b+1.55,10.4],[0,b+4.3,10.4]);else if(h==="roma"){if(R(b+1,10,m),o)for(let B of[-5,0,5])D("round",d,B,b-2.6,7.8,2,2.35,.52),D("round",x,B,b-2.9,8,1.53,2,.55);l&&D("round","#28857e",0,b+5,0,6,8,6)}else{U(m,0,b+2,0,14,4,13),R(b+4,8,m);for(let B of[-4,0,4])U(x,B,b+2,6.7,2.3,3,1);l&&D("round",g,0,b+8,0,4,5,4)}break;case"pueblo":ut(b,u),U(u,-2,b+3,-2,10,7,10),U(d,-2,b+3,3.2,2.2,3.4,.3);for(let B=-3;B<=3;B++)H(m,B*2,b,7,.38,1.5);if(o){for(let B of[3,5])k(d,[B,0,10],[B,b+3,6.5],.23);for(let B=1;B<10;B++)U(d,4,B,10-B*.29,2.4,.25,.4)}break;case"sahel":ut(b,u);for(let B of[-6,-2.5,2.5,6]){U(m,B,b/2,7.3,1.2,b+3,1.8),D("cone",u,B,b+2,7.3,1.15,3,1.15);for(let Q=2;Q<b;Q+=3)U(d,B,Q,8.5,.48,.46,2.4)}l&&D("cliff",m,0,b+6,0,4,13,4);break;case"swahili":case"stone":case"wind":ut(b,u);for(let B of[-1,1])U(d,B*2.4,3.6,7.7,.7,7.3,.82);if(U(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let B of[-1,1])for(let Q=1;Q<=5;Q++)D("ball",x,B*1.25,Q,7.88,.14,.14,.17);U(d,0,b,8,16,.8,4);for(let B=-7;B<=7;B++)U(d,B,b+1,9.8,.28,2,.31)}else if(h==="wind"){U(u,3,b+6,0,6,13,5);for(let B=-1;B<=1;B++)U(p,3+1.6*B,b+8,2.6,.98,6,.32);U(d,3,b+12,0,7,1,6),D("round",m,-3,b,0,4,4,4)}else if(D("round",m,0,b,0,7,4.3,6),o)for(let B=1;B<b;B+=1.4)U("#c5ab87",0,B,0,15.08,.14,14.05);break;case"white":for(let B=0;B<=N;B++)U(u,0,B*8+.3,1,16,1,18),D("cylinder",u,5,B*8+.3,7,3.1,1,3.1),B<N&&U("#274b61",0,B*8+5,7.6,14,1.9,.3);U(u,-3,b+1,0,6,3,9);break;case"loft":if(ut(b,d),ut(b+.8,m,17),o)for(let B=0;B<N;B++){U(d,0,B*8+1,8.4,6,.36,2);for(let Q of[-2.6,2.6])k(d,[Q,B*8+1,9],[Q,(B+1)*8+1,9],.17);k(d,[-2.6,B*8+1,9],[2.6,(B+1)*8+1,9],.25)}if(l||e%3>1){for(let B of[-1,1])for(let Q of[-1,1])U(d,2.5*B,b+3,2.5*Q,.6,6,.6);H("#995136",0,b+8,0,4,7);for(let B of[5,10])H(d,0,b+B,0,4.2,.44);D("cone",m,0,b+13,0,4.5,3,4.5)}else H(u,4,b+7,-4,1.4,16);break;case"han":case"edo":for(let B=0;B<(h==="han"?2:1)+(l?1:0);B++){let Q=b+B*5,j=it-B*1.4;B&&U(u,0,Q-2,0,1.46*j,5,1.4*j),U(d,0,Q,0,2*j,1,2*j),R(Q+.4,j,m);for(let ot of[-1,1])for(let Y of[-1,1])q(m,[ot*j,Q,Y*4],[ot*4,Q,Y*j],[ot*(j+1),Q+(h==="han"?4:2),Y*(j+1)]),o&&U(g,ot*.8*j,Q-.65,Y*.8*j,2,1.3,2)}if(o){for(let B of[-1,1])if(D("round",g,B*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let Q=0;Q<5;Q++)U(d,B*(3.2+Q*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":gt(b,l?5:2,h==="khmer"?m:g);for(let B=-2;B<=2;B++)B&&U(d,B*3.2,b/2,7.6,1,b,1.3),o&&D("ball",x,B*2,b+2,7.3,.95,1.21,.82);D("round",x,0,b+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":P(b,h==="ranch"?4:6,m,9.5,it),U(m,0,7.5,8.7,17,.68,4.7);for(let B of[-7,-3,3,7])U(h==="paraty"?d:x,B,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(U(d,5,b+3,-3,2.2,9,2.2),o)for(let B=1;B<9;B++)U(x,0,B,-7.05,15,.12,.14)}else if(h==="paraty"){for(let B of[-1,1])for(let Q of[-1,1])U(g,4.65*B+Q*1.98,4,7.54,1.1,4.2,.48);ut(b,d)}else U(x,-5,b+3,-3,2.4,11,2.4);break;case"andean":P(b,9,m,9.3,it);for(let B=1;B<9;B+=1.8)U(d,0,B,0,15.2,.14,14.15);for(let B of[-1,1])k(d,[2.35*B,0,8.15],[1.58*B,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":P(b,h==="oar"?5:10,m,10,10);for(let B of[-1,1])k(d,[B*9,b,10],[-B*2,b+(h==="oar"?7:13),10],.44),h==="fjord"&&D("cylinder",g,B*4,5,8,1.8,.6,1.8),h==="oar"&&k(x,[B*7,1,8],[B*4,b+4,9],.32),h==="malay"&&q(g,[B*8,b,10],[0,b+10,10],[B*5,b+9,10]);break;case"rus":if(P(b,10,m),o)for(let B=1;B<b;B+=1.3)U(d,0,B,0,15.5,.38,14.2);l&&(H(x,0,b+10,0,3.4,8),D("round",g,0,b+15,0,5,5,5),D("cone",g,0,b+20,0,4,8,4),H(x,0,b+24,0,.26,5));break;case"tudor":case"guild":P(b,11,m);for(let B of[-1,1])k(d,[7*B,b,7.5],[0,b+9,7.5],.35);if(h==="tudor"){for(let B=-2;B<=2;B++)U(d,2.1*B,b+2,7.4,.55,5,.61);for(let B of[-1,1])k(d,[7*B,8,7.8],[2*B,b,7.8],.34)}else l&&(H(d,0,b+10,0,3,9),D("cone",m,0,b+21,0,4,14,4));break}}var{cos:ge,sin:oe,PI:Se,hypot:Vg}=Math,ui="#67412e",Ae="#fff0bd",Ve="#efb64d",Wn="#292336",Eo=["#f04b31","#ffba25","#92bf43","#9e5585"],Ao=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function pn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Kh(i,t,e,n,s,r){let[,a,o,l]=Un(t),h=Mn(t,e,n).glow.clone().multiplyScalar(1.55);for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*10.7,m=n+u*13.6,g=s(d,m);if(roadDistance(t,d,m)<6||coastDistance(t,d,m)<18)continue;let x=(w,_,S)=>[d+f*w,g+_,m+S],p=(w,_,S,C,E,...M)=>i.part(w,_,...x(S,C,E),...M),v=(w,..._)=>p("box",w,..._),T=(t.id+3*f+u+8)%5,y=f===u?l:Ao[T];if(r&&f!==u){for(let w of[-1,1]){p("cliff",a,0,1,w*1.34,1,2.5,1);for(let _ of[.35,1.73])p("cylinder",Wn,0,_,w*1.34,1.02,.19,1.02)}i.blocks.push([d,m,2.45]);continue}for(let w of[-1,1])i.bar(a,x(-2,0,w*3.6),x(-2,5.8,w*3.6),.15),i.bar(a,x(2,0,w*3.6),x(2,7.3,w*3.6),.17),i.bar(ui,x(-2,5.8,w*3.6),x(2,7.3,w*3.6),.15);for(let w=0;w<8;w++){let _=w-4,S=w%2?Ae:y;pn(i,x(-2.4,5.7,_),x(2.45,7.51,_),x(2.45,7.51,_+1),x(-2.4,5.7,_+1),S),i.tri(x(-2.4,5.7,_),x(-2.4,5.7,_+1),x(-2.4,5,_+.5),S)}v(a,-.9,.92,0,2.3,2,7);for(let w of[.32,1.91])v(Ve,-2.11,w,0,.15,.12,7.1);for(let w=-1;w<=1;w++){v("#b07642",-1,2.1,w*2.23,2,.42,2.11);let _=Eo[(T+w+1)%4];for(let S=0;S<5;S++)p("ball",_,-1+.49*ge(S*1.57),S===4?2.99:2.53,w*2.23+.5*oe(S*1.57),.41,.39,.4)}p("ball",h,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,m,3.97])}for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*11.5,m=n+u*47,g=s(d,m);if(!(roadDistance(t,d,m)<7||coastDistance(t,d,m)<15)){i.part("cliff",a,d,g+1,m,1.8,2.4,1.8),i.part("cylinder",Ve,d,g+2,m,1.61,.15,1.61),r||(i.bar(a,[d,g+1,m],[d,g+9,m],.21),i.part("round",h,d,g+9,m,.81,1.3,.81),i.part("roof",o,d,g+10.4,m,1.41,1,1.41));for(let x=0;x<9;x++){let p=x*2.4,v=d+ge(p)*1.38,T=m+oe(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",v,g+2.4,T,.89,.78,.89),i.part("ball",x%2?Ae:Eo[t.id%4],v,g+3.15,T,.47,.5,.46)}i.blocks.push([d,m,2.06])}}}function Qh(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Ao[(t.id+n+1)%5],o=(c,h,f)=>[c+s,h,f+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(f,u,d)=>{let[m,g,x]=l[f];return o(g*u*(.73+.27*d),-1.3+d*(x+1.3),m)};for(let f of[-1,1]){for(let u=0;u<4;u++)pn(i,h(c,f,u/4),h(c-1,f,u/4),h(c-1,f,(u+1)/4),h(c,f,(u+1)/4),[ui,a,Ae,a][u]);i.bar(Ve,h(c,f,1),h(c-1,f,1),.14)}pn(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(ui,o(0,1,0),o(0,19,0),.26),i.bar(ui,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(Wn,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let f=(u,d)=>o(n*oe(u*Se/6)*1.14,4+u*2.08,c*(.3+d*(6-u)));pn(i,f(h,0),f(h,1),f(h+1,1),f(h+1,0),h===3||c<0&&h===1?a:Ae)}i.bar(ui,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var jh={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},F1={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Us(i){return Object.keys(jh).find(t=>jh[t].includes(i.id))||"human"}function tf(i){return F1[Us(i)]||""}var O1=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],Yc={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function Zc(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=Yc[r?.kind]||Yc.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],h=!s&&t>0&&(t+e.id)%6===2,f=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",u=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),m=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),p=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[v,T,y,w,_]=Un(e),S=a==="ultra",C=a==="lite",E=new pe,M=new i,A=n==="centaur",O=n==="reef",D=n==="dwarf",U=n==="giant",H=O?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,k=O1[H][(t+e.id)%6],q=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),F=Ao[(t+e.id)%5],N=["#713321","#b36b32","#e4c5a7"][t%3],b=n==="broad"?1.62:n==="slender"?.68:D?1.25:A||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],R=n==="stride"?4.9:D?1.29:A?2.65:1.8,P=R-1.8+(A?.65:0),V=n==="reach"?2.98:1.4,I=(X,W,J,st,ht,Mt,Ft,Rt)=>{if(X==="ball"&&ht>.5&&Mt<.34&&Rt<.17){let vt=Et=>[J+Mt*ge(Et),st+P+Ft*oe(Et),ht];for(let Et=0;Et<6;Et++)M.tri([J,st+P,ht+Rt],vt(Et*Se/3),vt((Et+1)*Se/3),W)}else M.part(X,W,J,st+P,ht,Mt,Ft,Rt)},Z=(X,W,J,st,ht=st)=>{let Mt=[W[0]+st,W[1],W[2]],Ft=[J[0]+ht,J[1],J[2]];for(let Rt=1;Rt<=6;Rt++){let vt=st*ge(Rt*Se/3),Et=st*oe(Rt*Se/3),Gt=[W[0]+vt,W[1],W[2]+Et],kn=[J[0]+vt*ht/st,J[1],J[2]+Et*ht/st];M.tri(Mt,Gt,Ft,X),M.tri(Ft,Gt,kn,X),Mt=Gt,Ft=kn}},$=s?.coat||(c==="watch"?y:c==="envoy"?w:[w,Ao[o%5],y,v,"#287780","#754875","#ca4149"][(o+3*t)%7]),it=c==="porter"?T:m||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],ut=O?"#205167":q,gt=u>=2?_:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],B=O?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",Q=(X,W=8)=>{for(let J=1;J<X.length;J++){let st=([vt,Et,Gt,,kn=0],Vs)=>[Et*oe(Vs),vt+P,kn+Gt*ge(Vs)],ht=X[J-1],Mt=X[J],Ft=st(ht,0),Rt=st(Mt,0);for(let vt=1;vt<=W;vt++){let Et=2*Se*vt/W,Gt=st(ht,Et),kn=st(Mt,Et);M.tri(Ft,Gt,Rt,ht[3]),M.tri(Gt,kn,Rt,ht[3]),Ft=Gt,Rt=kn}}},j=(X,W,J,st)=>M.tri([W[0],W[1]+P,W[2]],[J[0],J[1]+P,J[2]],[st[0],st[1]+P,st[2]],X),ot=!D&&!A&&!U&&n!=="moss",Y=f?.715:ot?.596:A?.69:D?.87:.74,Ut=n==="stride"?1.11:ot?1.55:A?1:D?1.08:1.32,St=ot?f?.75:.81:A?.92:.96,xt=X=>X<R?X*Ut:R*Ut+(X-R),ft=s?s.style%7:(o+3*t)%7,Tt=!D&&!A&&!f&&(m||u===3||ft===1||ft===5||p&&t%2),bt=A?2.1:D?1.65:Tt?.66:e.cold?1.29:1.5,G=b*(Tt?1.21:t%3===1?1.09:.94);Q([[bt,G,.79*b,it],[bt+.11,G,.8*b,gt],[bt+.19,.98*G,.79*b,$],[2.05,.85*b,.67*b,$],[2.22,.75*b,.59*b,it],[2.5,.71*b,.57*b,$],[2.74,.7*b,.56*b,$],[3.23,.93*b,.71*b,$],[3.58,.74*b,.5*b,Ae],[3.84,.26,.27]]),n==="broad"&&I("round",$,0,2.88,0,1.54,.91,1.2),I("ball",Ve,0,2.36,.69*b,.21,.17,.12);for(let X=0;X<8;X++){let W=(J,st,ht)=>[G*ht*oe(Se*J/4),bt+st,.83*b*ht*ge(Se*J/4)];j(X%2?gt:Ae,W(X,.18,1.01),W(X+1,.18,1.01),W(X+.5,Tt?.51:.31,.946))}if(ft===3||Tt||d)for(let X of[-1,1])j(it,[X*.62*b,3.57,.57*b],[X*.26*b,3.44,.75*b],[-X*.48*b,2.29,.66*b]),j(gt,[X*.77*b,2.51,.09*b],[X*.73*b,2.21,.31*b],[0,2.35,.81*b]);I("ball",e.cold?Ae:it,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let X of[-1,1])j(gt,[X*.87*b,3.58,.4],[X*.44*b,3.67,.72],[0,3.13,.78*b]),j(Ae,[X*.44*b,3.67,.72],[0,3.55,.79],[0,3.13,.78*b]),j(gt,[0,3.22,.79*b],[X*.25,2.77,.77*b],[X*.07,2.87,.8*b]);if(I("ball",Ve,0,3.2,.84*b,.17,.17,.12),s||x||u>=2||ft===4)for(let X of[-1,1]){let W=(J,st)=>[X*(.045+J*(.86+st*.44))*b,3.52+P-st*(s?2.28:1.81)+J*st*.32,(-.69-.55*st+.44*J*J+.08*ge(J*12))*b];for(let J=0;J<6;J++){let st=J/6,ht=(J+1)/6;pn(M,W(st,0),W(ht,0),W(ht,.9),W(st,.9),J%3?$:it),pn(M,W(st,.9),W(ht,.9),W(ht,1),W(st,1),gt),M.tri(W(st,.91),W(ht,.91),W((st+ht)/2,.74),Ve)}}if(c==="artisan"||c==="gardener"){let X=c==="gardener"?"#fff1bd":T;for(let W of[-1,1]){let J=(st,ht,Mt)=>[W*st*b,ht+P,Mt*b];pn(M,J(0,2.29,.81),J(.51,2.29,.64),J(.73,bt+.08,.71),J(0,bt+.08,.95),X),pn(M,J(0,2.96,.81),J(.3,3.06,.78),J(.45,2.45,.64),J(0,2.45,.82),X),M.tri(J(0,2.09,.89),J(.5,2.08,.79),J(.25,1.79,.88),it)}}else if(u>=2)for(let X of[-1,1]){I("ball",c==="watch"?"#465677":gt,X*.89*b,3.48,0,.56,.34,.57);for(let W=-2;W<=2;W++){let J=(st,ht)=>[X*(.88*b+.58*ge(st)),ht,.62*oe(st)];j(Ve,J(W*.49-.26,3.53),J(W*.49+.26,3.53),J(W*.49,3.05+.08*ge(W*3)))}}else if(!s){let X=c==="porter",W=b*(x?1.21:.92);I("box",T,0,2.76,-W,X?1.47:1.16,X?1.56:.83,.67),I("box",gt,0,2.96,-W-.34,X?1.48:1.19,.19,.065),I("ball",Ve,0,2.93,-W-.41,.14,.16,.072),X&&M.bar(Ae,[-.89,3.61+P,-W],[.89,3.61+P,-W],.22)}if(d||m||u===3){let X=.84*b;for(let W of[-1,1]){let J=(st,ht)=>[W*X*(.24+.24*st+.29*ht),2.48+P-ht*(Tt?1.65:1.12),b*(.76+.19*ht-.11*st)];pn(M,J(0,0),J(1,0),J(1,.87),J(0,.97),it),pn(M,J(0,.97),J(1,.87),J(1,.91),J(0,1),gt)}}if(S||u===3)for(let X=0;X<7;X++){let W=(X-3)*.34;I("ball",X%2?_:Ve,.91*b*oe(W),3.26-.17*ge(W),.83*b*ge(W),.068,.097,.068)}Q([[3.55,.33,.31,k],[4.04,.29,.29,k]]);let L=M.p.length,rt=h?"#fff3e3":O?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];Q([[3.77,.08,.21,k,.43],[3.94,.49,.54,k,.27],[4.18,.76,.78,k,.126],[4.4,.91,.86,k,.096],[4.74,1,.94,k,.045],[5.16,.94,.88,k],[5.6,.28,.22]],16),Q([[3.92,.55,.28,ut,-.52],[4.71,1.08,.84,ut,-.32],[5.32,1.15,1.07,ut,-.13],[5.81,.82,.76,ut,-.13],[6.03,0,0,ut,-.13]],10);let pt=(X,W,J,st,ht,Mt,Ft)=>{let Rt=[X-Ft,W,J],vt=[X+Ft,W,J],Et=[X+.31*st,W+ht*.34,J+Mt*.34+(J>0?.15:-.15)],Gt=[X+st,W+ht,J+Mt];j(ut,Rt,Et,Gt),j(ut,vt,Gt,Et),j(ut,Rt,vt,Et),j(rt,Rt,[Et[0],Et[1]+.09,Et[2]],Et)};for(let X=-3;X<=3;X++){let W=.295*X,J=-1.22+W*W*.6;pt(W,5.29,J,ft===2?.43:.2*oe(X),ft===2?-1.94+.6*Math.abs(W):-1.03+.18*oe(t+X),-.16,.26)}if(ft===1||ft===4)for(let X of ft===1?[1,-1]:[1]){I("ball",ut,X*.93,5.26,-.66,.51,.56,.52),I("ball",gt,X*.96,4.99,-.76,.46,.19,.45);for(let W=-1;W<=1;W++)pt(X*.99+W*.19,4.99,-.82,X*(.38+W*.16),-1.71+.35*W,-.38,.33)}let mt=f?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],dt=f||o%3===1,Ot=M.p.length;for(let X of[-1,1]){let W=(st,ht,Mt=0)=>[X*st,4.53+(ht-4.53)*(dt?1.18:h?.68:.91)+P,1.004-.5*st*st+Mt],J=c==="watch"?.088:(ft%3-1)*.065;for(let st=0;st<6;st++){let ht=(Ft,Rt)=>W(.115+Ft*.092,4.53+J*Ft/6+Rt*.159*oe(Se*Ft/6),.019);pn(M,ht(st,-1),ht(st+1,-1),ht(st+1,1),ht(st,1),"#fff9ed");let Mt=Ft=>W(.115+Ft*.092,4.558+J*Ft/6+.19*oe(Se*Ft/6),.049);pn(M,Mt(st),Mt(st+1),ht(st+1,1),ht(st,1),Wn)}M.tri(W(.54,4.66,.06),W(.75,4.639+J,.04),W(.65,4.52+J,.04),Wn);for(let[st,ht,Mt,Ft,Rt]of[[Wn,4.53,.148,.178,.059],[B,4.51,.122,.139,.083],[Wn,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let vt=st==="#ffffff"?.36-X*.052:.36,Et=Gt=>W(vt+Mt*ge(Gt*Se/4),ht+Ft*oe(Gt*Se/4),Rt);for(let Gt=0;Gt<8;Gt++)M.tri(W(vt,ht,Rt+.008),Et(Gt),Et(Gt+1),st)}}let At=M.p.length;j(k,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),j("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let X of[-1,1])if(j("#762e46",[X*.216,4.105+mt,.928],[0,4.11,.945],[0,4.092-.33*mt,.947]),h){j("#824545",[X*.6,4.38,.827],[X*.81,4.42,.659],[X*.57,4.347,.842]);for(let W=0;W<3;W++)pt(X*(.19+.152*W),4.098,.924-W*.085,X*.12,-.64+W*.14,-.16,.201)}else if(dt)for(let W=0;W<3;W++)I("ball","#ba604b",X*(.32+W*.083),4.31+.027*oe(W*2),.934-.037*W,.029,.024,.018);if(ft===5||ft===6||ft===3)for(let X=-4;X<=4;X++){let W=X*.348,J=X%2?.3:-.28,st=(ht,Mt)=>[oe(W+ht)*(1.13+.19*Mt)+.31*oe(Mt*4+J)*Mt,5.41-Mt*(ft===3?2.47:3.37)+Mt*J,-ge(W+ht)*(1.17+.87*Mt)-.3*Mt];for(let ht=0;ht<4;ht++){let Mt=ht*.25,Ft=Mt+.25;for(let Rt of[-1,1])pn(M,st(0,Mt),st(Rt*.24*(1-Mt*Mt),Mt),st(Rt*.24*(1-Ft*Ft),Ft),st(0,Ft),Rt===1&&ht===1?rt:ut)}}for(let X of[-1,1]){if(I("ball",k,X*.96,4.44,0,.17,.26,.16),ft%2===0&&I("ball",Ve,X*.995,4.24,.12,.083,.16,.092),j(ut,[X*.14,4.87,.994],[X*.6,4.98-.055*(ft%3),.835],[X*.32,4.955,.967]),I("ball",H===1?"#9d5257":"#e98c82",X*.61,4.275,.73,.132,.064,.053),j(ut,[X*.66,5.36,.65],[X*1.063,5.12,.27],[X*.865,4.24,.59]),j(ut,[X*.66,5.36,.65],[X*.865,4.24,.59],[X*.73,4.81,.76]),O){for(let W=0;W<3;W++){let J=4.23+P+W*.26;M.tri([X*.69,J,.17],[X*1.64,J+.29+W*.21,-.36],[X*.71,J+.39,0],"#ff945b"),I("ball",Ae,X*.57,4.36+W*.12,.64,.057,.042,.047)}I("ball",Ve,X*.84,4.09,0,.13,.23,.13),M.tri([0,2+P,-2.1],[X*1.05,2.4+P,-3.18],[0,2.06+P,-2.93],k)}(U||D||A)&&I("ball",Ve,X*.89,3.55,0,.42,.29,.51)}if(!D&&!U){mt>.08&&j("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let X=-2;X<=2;X++){let W=X*.345;pt(W,5.46,1.017-W*W*.57,ft===2?.255:-.16+.04*X,-.53+.14*ge(X+ft),.066,.29)}}if(n==="plume"){for(let X of[-1,1])for(let W=0;W<5;W++){let J=X*(1.4+W*.35),st=4.6-W*.44;M.bar(W%2?Ae:"#8acce9",[X*.44,3.21,-.63],[J,st,-1.73],.26),M.tri([X*.44,3.21,-.63],[J,st,-1.73],[J+X*.23,st+.79,-1.98],Ae)}I("cylinder",Ve,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let X of[-1,1]){M.bar(ui,[X*.49,5,0],[X*.91,6.92,-.14],.14),M.bar(ui,[X*.75,6.09,0],[X*1.54,6.45,0],.11);for(let[W,J]of[[.91,6.92],[1.54,6.45],[.48,5.93]])I("round",e.cold?Ae:"#80bf53",X*W,J,0,.43,.34,.41);I("ball","#fec451",X*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let X=-2;X<=2;X++)I("cone",X%2?"#55f1ed":"#c38bff",X*.38,5.86-.17*Math.abs(X),0,.34,2.1-.3*Math.abs(X),.34);for(let X of[-1,1])I("cliff","#6386b6",X*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){I("round",Ae,0,5.38,0,1.77,.31,1.61),I("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let X=0;X<8;X++)I("ball",Ae,1.37*oe(X*.785),6.16,1.22*ge(X*.785),.24,.17,.24)}else if(O)I("cone","#ed6345",0,5.65,0,.43,1.37,.65),I("ball",k,0,2.16,-1.38,.49,.51,1.37);else if(U||D)if(I("round",q,0,3.99,.66,.79,.62,.47),I("ball",k,0,4.26,.97,.23,.17,.19),I("cliff",D?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),I("cylinder",Ve,0,5.17,0,1.12,.15,1.08),U)for(let X of[-1,1])I("cone",Ae,X*.85,5.83,0,.24,1.26,.24);else I("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(p)I("round",$,0,5.56,-.13,1.14,.72,1.05),I("ball",Ae,0,6.22,-.13,.32,.35,.31),I("cylinder",Ae,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(x||t%2)||c==="gardener")){Q([[5.14,1.02,1.01,it],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let X=0;X<12;X++){let W=X*Se/6;j(T,[0,6.24,0],[2.03*oe(W),5.08,2.03*ge(W)],[2.03*oe(W+.055),5.08,2.03*ge(W+.055)])}}else if(!s&&(m||e.dry)){Q([[5.08,1.11,1.09,w],[5.26,1.31,1.26,Ae],[5.61,1.36,1.29,v],[6.01,1.04,1.05,Ae],[6.31,0,0]],10),I("ball",_,0,5.41,1.29,.24,.27,.097);for(let X of[-1,1])j(v,[X*.71,5.52,-.94],[X*1.27,5.6,-.36],[X*1.41,3.34,-1.64])}else!s&&g?Q([[5.19,1.57,1.53,it],[5.34,1.58,1.56,Wn],[5.36,1.18,1.16,gt],[5.62,1.17,1.16,it],[u>1?6.99:6.22,1.19,1.18,it],[u>1?7:6.23,0,0]],10):!s&&d?(I("round",ut,.03,6.22,-.41,.61,.69,.66),I("cliff",gt,0,5.94,-.41,.56,.26,.6),M.bar(Ve,[-1.25,5.73+P,-.49],[1.36,6.26+P,-.43],.066),I("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(I("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),I("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),I("cylinder",$,0,5.41,0,1.18,.16,1.18));if(!s&&(u>=2||S)&&!U&&!D){let X=o%2?1:-1;for(let W=0;W<3;W++){let J=X*(.96+W*.18),st=5.36-W*.25;I("ball",W===1?Ve:gt,J,st,.77,.21,.21,.19),j(gt,[J-.2,st,.83],[J+.19,st,.82],[J+X*(.79+.26*W),st+1.69-W*.27,.1])}}if(s){let X=s.style%4;for(let W=-X-1;W<=X+1;W++){let J=W*.33,st=.21,ht=(Ft,Rt)=>[oe(J+Ft)*(1.15+Rt*.18),5.33+P+Rt,ge(J+Ft)*(1.14+Rt*.24)],Mt=ht(.18,.68+.28*ge(W*2)+.14*X);M.tri(ht(-st,0),Mt,ht(0,.23),Ve),M.tri(ht(0,.23),Mt,ht(st,0),$)}I("round",gt,0,5.48,1.25,.14,.21,.085)}let Dt=M.p.length,Kt=Dt;A&&(M.part("round",N,0,2.78,-1.46,1.06,1.08,2.43),M.part("ball",N,0,2.79,-3,1.04,1.14,1.2),M.part("cliff",F,0,3.25,-1.58,1.16,1,1.18),M.part("cylinder",Ve,0,3.49,-1.58,1.17,.12,1.18),M.bar(q,[0,3.06,-3.66],[0,1.23,-4.78],.38));let _t=Array(M.p.length).fill(0);for(let X=Ot;X<At;X+=3)_t[X]=3,_t[X+1]=4.54+P;function It(X,W,J){for(;_t.length<M.p.length;)_t.push(X,W,J)}for(let X of[-1,1]){for(let Rt of A?[0,-3]:[0]){let vt=X*(A?.64:.4*b),Et=A?N:Wn,Gt=[vt,R*.53,Rt+.074];Z(Et,[vt,R,Rt],Gt,A?.35:.323,A?.24:.216),Z(Et,Gt,[vt,.31,Rt],A?.24:.218,.18),A||(Z(ui,[vt,.2,Rt],[vt,.79,Rt],.21,.266),M.part("ball",gt,vt,.79,Rt,.283,.082,.286)),M.part("ball",A?Wn:ui,vt,.24,Rt+.1,.36,.28,.52),A&&M.part("ball",Ae,vt,.68,Rt,.3,.32,.32),It(Rt?-X:X,R,Rt)}let W=-X*b,J=3.57+P,st=V*(ot?1.34:1.14),ht=[W*1.16,J-st*.55,-.075],Mt=[W*1.21,J-st,.19];M.part("ball",$,W*.84,J-.24,0,.36,.39,.345),Z($,[W*.82,J-.16,0],ht,.336,.224),Z(it,ht,[W*1.17,J-st*.65,.012],.266,.267),Z(gt,[W*1.17,J-st*.65,.012],[W*1.177,J-st*.7,.04],.27,.274),Z(e.cold?$:k,[W*1.17,J-st*.68,.02],Mt,.206,.128);let Ft=e.cold?it:k;if(M.part("ball",Ft,...Mt,.17,.255,.19),M.part("ball",Ft,Mt[0]+X*.112,Mt[1]-.024,.31,.088,.123,.105),!C&&X===1&&!s){let[Rt,vt,Et]=Mt;if(c==="neighbor")M.part("ball",Eo[(t+e.id)%4],Rt,vt-.18,Et+.16,.22,.23,.22),M.tri([Rt,vt-.32,Et+.19],[Rt+.32,vt-.34,Et+.21],[Rt+.21,vt-.51,Et+.18],"#8bb649");else if(c==="watch"||c==="scholar")M.bar(T,[Rt,vt-.94,Et],[Rt,vt+1.42,Et],.057),M.part("ball",c==="watch"?"#ffcd62":w,Rt,vt+1.54,Et,.24,.42,.24),M.part("cone",it,Rt,vt+1.98,Et,.31,.33,.31);else if(c==="gardener"||c==="trader"){M.part("cliff","#b4703d",Rt,vt-.42,Et+.38,.47,.58,.44);for(let Gt=0;Gt<3;Gt++)M.part("ball",Eo[(Gt+t)%4],Rt+ge(Gt*2)*.24,vt-.12,Et+.38+oe(Gt*2)*.24,.18,.19,.18)}else c==="artisan"&&M.part("box",Wn,Rt,vt-.21,Et+.27,.26,.26,.63)}It(2*X,J,0)}let Nt=3.77+P;for(let X=0;X<M.p.length;X+=3){let W=X>=L&&X<Dt;if(A&&X>=Kt&&!_t[X])continue;let J=W?Y:St;M.p[X]*=J,M.p[X+2]*=J,M.p[X+1]=W?xt(Nt)+.09+(M.p[X+1]-Nt)*Y:xt(M.p[X+1]),_t[X]&&(_t[X+1]=W?xt(Nt)+.09+(_t[X+1]-Nt)*Y:xt(_t[X+1]),_t[X+2]*=J)}let Ht=M.finish(),Lt=Ht.material.clone(),ee={value:0},qt={value:0},se={value:0};Ht.geometry.setAttribute("hinge",new de(_t,3)),Lt.onBeforeCompile=X=>{X.uniforms.stride=ee,X.uniforms.blink=qt,X.uniforms.wave=se,X.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+X.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Ht.material=Lt,Ht.castShadow=!1,E.add(Ht),E.userData.stride=ee,E.userData.blink=qt,E.userData.trade=c,E.userData.gesture=se;let K=s?.88+.048*(t%4):f?.754:h?.89:.927+.038*(o%5);return E.scale.setScalar(K*(U?2.13:D?.69:A?1.18:1)),E}function z1(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Us(i)==="giant"?.5:1)))}function ef(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,h,f,u=n)=>{let d,m=1/0;if(c)for(let w of c.districts){if(!Yc[w.kind])continue;let _=h-c.x-w.x,S=f-c.y-w.z,C=w.kind==="capital"?255:174,E=(_*_+S*S)/(C*C);if(E>=1)continue;let M=E*(w===r?.81:1);M<m&&(m=M,d=w)}if(!d){for(let w of s)w.visible=!1;return}if(r!==d||o!==u){for(let w of s)i.remove(w),w.children[0].geometry.dispose(),w.children[0].material.dispose();r=d,o=u,a=Us(c)==="giant",s=[]}let g=d.kind==="ward",x=d.kind==="farm",p=d.kind==="capital",v=z1(c,d),T=ge(l*Se/180),y=u==="lite"?Math.max(3,Math.ceil(v*.64)):v;for(;s.length<y;){let w=Zc(t,s.length,c,Us(c),null,d,u);s.push(w),i.add(w)}for(let w=0;w<y;w++){let _=s[w],S=_.userData,C=S.trade;if(_.visible=w<2||C==="watch"||T>-.12-.085*((w+c.id)%7),!_.visible)continue;let E=C==="neighbor",M=d.kind==="town"&&w>=2&&(C==="trader"||C==="gardener"||C==="artisan"),A=g?d.end/2-3:E?28:x?44:p?94:M?9+Math.floor(w/2)*1.92:w<2?45:w<6?49:d.kind==="port"?48+w*.72:51+Math.floor(w/2)*1.67,O=!E&&(p?w%3!==0:!x&&!g&&!M&&w%2),D=A*Se/4.1,U=E?8:M?7.5:C==="watch"?1.8:3.7,H=((E?2:w)*2.4+1.02+Se/2)/Se,k=l+H*D+Math.floor(H)*U,q=Math.floor(k/(D+U)),F=k-q*(D+U),N=q*Se-Se/2+Math.min(1,F/D)*Se,b=Math.max(0,Math.min(1,(F-D)*3,(D+U-F)*3)),R=E?(w===2?-1:1)*(a?3.15:2.46):M?(w%2?1:-1)*(5.33+.42*b):(a?3:4)*ge(N),P=A*oe(N);if(d.kind==="town"&&w>0)for(let gt=0;gt<w;gt++){if(!s[gt].visible)continue;let B=s[gt].position,Q=B.x-c.x-d.x,j=B.z-c.y-d.z,ot=P-(O?Q:j),Y=R-(O?j:Q);if(ot*ot+Y*Y<3.24){let Ut=Math.abs(R)>4.5?-Math.sign(R):Y>=0?1:-1;R=Math.max(-5.8,Math.min(5.8,R+Ut*(1.8-Math.sqrt(ot*ot+Y*Y))))}}let V=d.x+(O?P:R),I=d.z+(O?R:P);g&&([V,I]=d.point(A+6+P,R)),p&&(O?I+=w%3===1?-24:104:I+=43),x&&(I+=21);let Z=oe(5.2*l/_.scale.x+w)*(.11+.37*Math.abs(ge(N)))*(1-b),$=O?Math.atan2(A*ge(N),-4*oe(N)):Math.atan2(-4*oe(N),A*ge(N))+(g?Math.atan2(d.dx,d.dz):0),it=E?-Math.sign(R)*Se/2+(g?Math.atan2(d.dx,d.dz):0):M?Math.sign(R)*Se/2:$+.83;_.position.set(c.x+V,e(c,V,I)+.14,c.y+I),_.rotation.y=$+b*Math.atan2(oe(it-$),ge(it-$)),_.children[0].position.y=.075*Math.abs(Z),S.stride.value=Z;let ut=E&&u!=="lite"&&Math.abs(oe((l+3)*Se/180))<.43;S.gesture.value=b*(ut?.65+1.98*Math.max(0,oe(2*l+w)):E?.66+.49*oe(4*l+w*3):C==="artisan"?.85+.47*oe(l*7):M?1.04+.26*oe(l*3):.44+.16*oe(l*4)),S.blink.value=Math.max(0,.95-Math.abs((l+w*1.37)%(3.36+.31*(w%5))-2.24)*11),_.scale.y=_.scale.x*(1+.012*ge(4*l+w))}}}var{sin:Nn,cos:qi,PI:Ro,hypot:Co,atan2:Jc}=Math,k1=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],B1=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],V1=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),nf=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},sf=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function rf(i,t,e,n){let s=k1.map(([w,_,S,C,E,M],A)=>{let O=n[w],D=n[V1.get(w)];return{...nf(O),name:_,role:S,coat:"#"+C,hair:"#"+E,kind:M,style:A,line:B1[A],trip:D&&{away:nf(D),a:sf(O),b:sf(D)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let w of s)w.boat||(o.set(w.id,w),w.trip&&(o.set(w.trip.away.id,w),l.push(w)));function c(w,_){if(w.boat){let H=_*.084;return{x:w.x+66*qi(H),z:w.z+36*Nn(H),yaw:Jc(-66*Nn(H),36*qi(H)),sailing:!0,to:7}}let S=w,C=(_+w.style*37)%360;if(w.trip){let{away:H,a:k,b:q}=w.trip;if(C>=90&&C<180||C>=270){let F=C<180,N=C%90/90,b=F?N:1-N;return{x:k.x+(q.x-k.x)*b,z:k.z+(q.z-k.z)*b,yaw:Jc(q.x-k.x,q.z-k.z)+(F?0:Ro),sailing:!0,to:F?H.id:w.id}}C>=180&&(S=H)}let E=34+w.style%7*4,M=(_+w.style*7)%E,A=M<5,O=Math.max(0,M-5)/(E-5)*Ro*2+w.style,D=1.1+w.style%4*.4,U=16+w.style%6*2;return{x:S.x+D*qi(O),z:S.z+U*Nn(O),yaw:Jc(-D*Nn(O),U*qi(O)),id:S.id,rest:A}}function h(w,_){let S=c(w,v(w,_));return(S.sailing?w.boat?"Off ":"Sailing to ":"")+n[S.to??S.id].name}let f,u,d,m,g,x,p;function v(w,_){if(w!==g||_<x||_>=x+21)return _;let S=_-x;if(S<7)return x;let C=(S-7)/14;return _-7*(1-C)*(1-C)*(1+2*C)}function T(w,_,S=!1){let C=c(w,_),{x:E,z:M,yaw:A,sailing:O}=C,D=O?56:w.kind==="giant"?18:10;return S&&(g=w,x=_),{x:E+(O?33:0),y:M+(O?D:Math.sign(qi(A)||1)*D),yaw:O?-.53:qi(A)>=0?0:Ro,pitch:O?.29:w.kind==="dwarf"?.59:w.kind==="giant"?.2:.47}}function y(w,_,S,C,E){f&&(f.visible=!1);let M,A;if(_){if(M=o.get(_.id),!M||(A=c(M,v(M,w)),A.id!==_.id||Co(S-A.x,C-A.z)>173))return""}else{let D=520;for(let U of l){let H=c(U,v(U,w));if(!H.sailing)continue;let k=Co(S-H.x,C-H.z);k<D&&(D=k,A=H,M=U)}if(!M)return""}let O=!!A.sailing;if((u!==M||O!==d||p!==E)&&(f&&(i.remove(f),f.traverse(D=>{D.isMesh&&D.geometry.dispose()}),m&&m.children[0].material.dispose()),m=M.boat?null:Zc(t,12+M.style,n[M.id],M.kind,M,null,E),f=O?H1(t,M.coat):m,O&&m&&(m.position.set(0,4.1,7),f.add(m)),i.add(f),u=M,d=O,p=E),f.visible=!0,f.rotation.y=A.yaw,O?(f.position.set(A.x,.35*Nn(1.55*w),A.z),f.rotation.z=.045*Nn(w*1.2)):f.position.set(A.x,e(_,A.x-_.x,A.z-_.y)+.12,A.z),m){let D=M===g&&w>=x&&w<x+7;m.userData.gesture.value=D?1.6+.46*Nn(w*6):A.rest?.47+.27*Nn(w*3+M.style):0,m.userData.stride.value=O||A.rest||D?0:.36*Nn(4.4*w)*Co(.14*Nn(A.yaw),qi(A.yaw)),m.userData.blink.value=Math.max(0,1-Math.abs((w+M.style)%4.4-1.21)*13)}return Co(S-A.x,C-A.z)<(O?115:32)?M.name+" \xB7 "+M.role:""}return{list:s,update:y,meet:T,route:c,where:h,get current(){return u}}}function H1(i,t="#eb5943"){let e=new pe,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(u,d)=>[a*(.32+d*(10-7*u)),6+18*u,3-7*u+4*Nn(u*Ro)*d],c=o/8,h=c+.125,f=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(h,1),f),n.tri(l(h,1),l(h,0),l(c,0),f)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}var $c=new WeakMap,G1;function W1(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(s,r,a,o,l,c){t.save(),t.translate(s,r),t.rotate(a),t.fillStyle="rgb("+c+","+c+","+c+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.quadraticCurveTo(-l*.82,-o*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.fill(),t.restore()}for(let s=0;s<2;s++){t.save(),t.translate(s===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let r=0;r<18;r++){let a=(e()-.5)*2.72,o=45+e()*47,l=128+Math.sin(a)*o,c=138-Math.cos(a)*o;n(128,162,a,o+13,18,117);for(let h=0;h<9;h++){let f=e()*6.28,u=l+Math.sin(f)*e()*26,d=c+Math.cos(f)*e()*24;if(s===1){let m=5+e()*9;for(let g=0;g<5;g++)n(u,d,f+g*1.257,m,m*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(u,d,m*.18,0,6.29),t.fill()}else n(u,d,a+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}return new Ci(i)}function jc(i){if(!$c.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*.23;`)},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=G1??=W1(),t.alphaTest=.39,$c.set(i,t)}return $c.get(i)}function Ns(i,t,e,n,s,r,a,o,l=!1){let c=Math.cos(s),h=Math.sin(s),f=(p,v)=>[t-h*r*p+c*r*v*.46,e+a*v,n+c*r*p+h*r*v*.46],u=i.p.length/3,d=f(-.5,-.42),m=f(.5,-.42),g=f(-.5,.58),x=f(.5,.58);i.tri(d,g,m,o),i.tri(m,g,x,o),(i.sprays??=[]).push([u,l?.5:0])}function of(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n]of i.sprays)t.set([n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function X1(){let i=yn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=Jt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var q1=`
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
}`;function af(i,t,e,n,s){X1(),i.info.autoReset=!1;let r=new ws(1,1,ci),a=new Dn(1,1,{depthTexture:r}),o=new Ts,l=new Ss,c=new Qt,h=new Qe({uniforms:{picture:{value:a.texture},zMap:{value:r},pixel:{value:c},dusk:n,night:s},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:q1,depthWrite:!1,depthTest:!1}),f=new Pe(new Ai(2,2),h);return f.frustumCulled=!1,o.add(f),()=>{let{width:u,height:d}=i.domElement;!u||!d||((a.width!==u||a.height!==d)&&(a.setSize(u,d),c.set(1/u,1/d)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(o,l))}}function cf(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,f=68+i()*98;for(let u=0;u<18;u++){let d=i()*2-1,m=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+f*d,213-m,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+f*d+i()*g*1.6-g*.8,213-m-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,h,f,u){s.fillStyle=u;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,f,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,f]of r)a(l+1,c-2,h+1,f+1,"#ffff00");for(let[l,c,h,f]of r)a(l,c,h,f,"#ff0000");for(let[l,c,h,f]of r)a(l-4,c+6,h*.96,f*.91,"#db0000");for(let[l,c,h,f]of r)a(l-8,c+15,h*.94,f*.86,"#9b0000");for(let[l,c,h,f]of r)a(l-9,c+21,h*.88,f*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Ci(t);return o.wrapS=Hi,{value:o}}var{sin:we,cos:en,PI:Y1,hypot:Z1}=Math,J1={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function lf(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*Y1/n;switch(i){case"rise":return[s*19+we(r)*6,25+14*we(r),7*en(r)];case"pair":return[26*we(r),21+5*en(r),12*en(r)];case"glide":return[22*we(r*.56),23+4*we(r),9*en(r*.56)];case"chase":return[36*we(t*.7-e*.53),23+8*we(t*1.4-e*1.06),13*en(t*.7-e*.53)];case"ring":return[25*en(r),30+17*we(r),5*we(2*r)];case"spiral":return[24*en(r),29+6*s+5*we(r),11*we(r)];case"sweep":return[32*we(t*.53)+s*11,14+15*en(t*.53)**2+3*s,s*8+8*en(t*.53)];case"sway":return[14*we(r),20+7*en(2*r),8*en(r)];case"coil":return[21*en(r),25+13*we(2*r),12*we(r)];case"march":return[s*15+14*we(t*.4),18+2*we(r*2),s*4+6*en(t*.4)]}}function $1(i,t){let e=new pe,n=new i,s=(...y)=>y.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],f=s("lion","wolf","stag"),u=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),m=(y,...w)=>n.part("round",y,...w),g=(y,...w)=>n.bar(y,...w),x=y=>{let w=y.finish();w.castShadow=!1,e.add(w)},p=f?1.6:u?.85:0,v=f?3:u?2.8:1.8;if(m(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(f||u)&&g(h,[1,0,0],[v,p,0],.68),m(h,v,p,0,u?.92:1.27,u?.93:1.23,u?.91:1.33),t==="lion"&&m("#ff792d",2,1.53,0,1.51,2,1.92),f&&m(r,v+1,p-.34,0,.77,.51,.66),u&&g(a,[v+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&m(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){m("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let y=-3;y<=3;y++){let w=[y*.67,-.68,0],_=[y*.75-1,-3-we(y),we(y)],S=[y*.86,-6-1.6*en(y),we(y)];g(r,w,_,.1),g(a,_,S,.09),m(a,...S,.19,.26,.19)}}if(t==="bee")for(let y of[-1.6,-.45])m(o,y,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let y=0;y<11;y++){let w=(11-y)*.09;m(y%3?h:a,-2-y*.84,we(y*.68),0,.86,w,w)}for(let y of[-1,1]){let w=y*(u?.74:1.09);if(m(o,v+.51,p+.23,w,.28,.31,.21),m(r,v+.62,p+.32,w*1.11,.085,.09,.09),f){n.part("cone",h,v,p+1,y*.8,.46,1.75,.5);for(let _ of[-1,1])g(T(),[_*1.45,-.53,y*.65],[_*2.92,-1.94,y*.68],.32);if(t==="stag"){g(a,[v,p+1,w],[v-2.8,p+4.1,w*2],.19);for(let _=1;_<=3;_++)g(r,[v-.7*_,p+1+.8*_,w*(1+.25*_)],[v-.7*_+.3,p+2.9+.72*_,w*(1+.26*_)],.12)}}t==="frog"&&m(h,-1.42,.08,1.71*y,1.2,.95,1.05),d&&g(a,[v,.75,y*.54],[v+1.73,2.33,y*1.55],.09),(s("carp","whale")||u)&&(n.tri([-2,0,0],[-5.9,t==="carp"?y*2:0,t==="carp"?0:3*y],[-4,.2,y*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,y*.25],.28))}function T(){return t==="wolf"?o:h}x(n);for(let y of[-1,1]){let w=new i,_=s("ray","bat","moth")?8:d||u?6.7:4;for(let S=0;S<4;S++){let C=1.85-S*1.18,E=_*(1-S*.12),M=t==="bat"?o:d?r:h,A=[C,.33,.47*y],O=[C-1.65,.2,.43*y],D=[C-(t==="dragonfly"?S:1.7),.53,E*y],U=[C-2.9,.12,(E-1.46)*y];w.tri(A,O,D,M),w.tri(O,U,D,S%2?a:r),w.bar(S%2?r:a,A,D,.075)}x(w)}return e}function hf(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),f=h?.site;if(!f||Z1(l-o.x-f.x,c-o.y-f.z)>385){n&&r();return}let u=J1[h.formation];if(n!==h){r(),n=h;let d=$1(t,h.animal);for(let m=0;m<u;m++){let g=m?d.clone():d;g.scale.setScalar(1.38*(u===1?1.85:u===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,m]of s.entries()){let[g,x,p]=lf(h.formation,a,d,u),[v,,T]=lf(h.formation,a+.08,d,u),y=f.x+g,w=f.z+(o.name==="Heron Ring"?-76:76)+p;m.position.set(o.x+y,e(o,y,w)+x,o.y+w),m.rotation.set(.15*we(a+d),Math.atan2(p-T,v-g),.09*en(a+d),"YXZ");let _=.23+.44*we(a*(h.animal==="whale"?1.21:3.67)+d);m.children[1].rotation.x=_,m.children[2].rotation.x=-_}}}var j1={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},be="#201d32",Te="#fff1cb",Ri="#ffb436",{sin:ae,cos:Oe,hypot:ur,PI:Fn}=Math;function He(i,t,e,n,s,r){let a;for(let[o,l,c,h,f,u]of e){let d=[];for(let m=0;m<n;m++){let g=2*Fn*m/n,x=h*Oe(g),p=f*ae(g);d.push(t==="x"?[o,l+p,c+x]:t==="y"?[o+x,l,c+p]:[o+x,l+p,c])}if(a)for(let m=0;m<n;m++){let g=(m+1)%n,x=r&&ae((m+.5)*2*Fn/n)<-.66?r:u||s;i.tri(a[m],d[m],d[g],x),i.tri(a[m],d[g],a[g],x)}a=d}}function Kc(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var K1={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function Q1(i,t,e){let n=new pe,s=new i,r=[new i,new i],a=n.name=Kc(t),[o,l,c]=K1[a],h=a==="Frost owl",f=a==="Petal fox",u=a==="Dusk wyvern",d=a==="Cloud ray",m=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",p=e==="lite",v=(C,E,M,A,O,D,U)=>s.part("ball",C,E,M,A,O,D,U),T=(C,E,M,A)=>{for(let O=1;O<E.length;O++){let[D,U]=E[O-1],[H,k]=E[O];C.tri(D,U,H,M),C.tri(U,H,k,A)}},y=h||g?.78:1,w=d?.46:g?.73:1;He(s,"x",[[-1.63*y,0,0,.016,.016],[-1.19*y,.02,0,.29,.34*w],[-.45*y,.09,0,.66,.63*w],[.36,.09,0,.69,.71*w],[.97,.07,0,.49,.54*w],[1.28,.03,0,.06,.08]],p?6:10,o,c);let _=h?.69:1,S=d?.09:h?.62:.4;if((h||f||u)&&(v(o,_,S,0,.76,.71,.74),v(h?Ri:c,_+.61,S-.18,0,.36,.22,.32),h||v(be,_+.93,S-.11,0,.09,.08,.13)),g){v(Ri,.03,1.25,0,.57,.57,.57),v(c,.04,1.25,0,.49,.46,.59);for(let C=0;C<10;C++){let E=(A,O)=>[.03+O*Oe(A),1.25+O*ae(A),0],M=C*.2*Fn;s.tri(E(M-.17,.49),E(M+.17,.49),E(M,.84),Ri)}}(d||u)&&T(s,Array.from({length:7},(C,E)=>{let M=-1-E*.61,A=.48*ae(E*.84),O=.21-.028*E;return[[M,A-O,0],[M,A+O,0]]}),o,l);for(let C of[-1,1]){let E=r[+(C>0)],M=C*(h||f||u?.48:.43),A=_+(h?.42:f||u?.38:-.12),O=h?.27:g?.13:.2;if(v(c,A,S,M,O*1.4,O*1.42,O),v(be,A+.06,S,M+C*.081,O,O*1.16,O*.81),v("#ffffff",A+.12,S+.073,M+C*(O*.66+.083),.062,.068,.059),f||h||u){let q=[_-(u?.93:.38),S+(f?1.24:.86),C*.76],F=[_+.32,S+.39,C*.18],N=[_+.24,S+.22,C*.69];s.tri(F,N,q,o),s.tri(N,q,[_-.61,S+.19,C*.16],l),s.tri([_+.32,S+.42,C*.29],[_+.27,S+.33,C*.59],[q[0]+.19,q[1]-.33,C*.63],c)}if(m||f){let q=Array.from({length:7},(F,N)=>{let b=ae(N*.61)*.74+N*.09,R=-.93-N*.38,P=C*(.16+N*.23),V=.07+ae(N*Fn/6)*(f?.47:.68);return[[R,b+V,P],[R,b-V,P]]});T(s,q.slice(0,5),o,l),T(s,q.slice(4),c,l)}if(m||u||d)for(let q=0;q<(p?2:5);q++)v(q%2?Ri:c,.45-q*.29,.24,C*(.66-q*.04),.083,.113,.091);if(f)for(let q of[-.67,.51])v(o,q,-.41,C*.29,.22,.31,.21),v(Te,q+.19,-.57,C*.29,.27,.16,.2);if(g)for(let q=0;q<3;q++){let F=.54-q*.46;s.tri([F,.1,C*.31],[F-.16,-.28,C*1.01],[F-.33,-.68,C*.68],Ri)}let D=d?3.65:m?1.89:f?1.92:2.78,U=g?.6:h?.88:m?.59:.78,H=p?5:x?13:8,k=(q,F)=>{let N=U*(.55+.68*ae(q*Fn))*(1-q*q);return[(u?.84*ae(q*Fn)-q:d?.55*ae(q*Fn)-q*.49:f?-.74*q:-.41*q*q)+F*N,.13+.48*ae(q*Fn)+.12*F+q*q*(d?.72:.16),C*(.29+D*q)]};for(let q=0;q<H;q++){let F=q/H,N=(q+1)/H,b=k(F,1),R=k(N,1),P=k(F,-1),V=k(N,-1),I=u?o:d||f||g?l:c;E.tri(b,R,P,I),E.tri(R,P,V,l);let Z=k((N+F)/2,-1);Z[0]-=(h?.78:d?.19:.58)*(.58+ae(Fn*F)),Z[2]+=C*(h?.57:.21),E.tri(P,V,Z,u?o:q%2?c:l),p||E.tri(b,R,k(N,.78),c),(x||q===3)&&E.tri(k(F,.32),k(N,.09),k(F,-.41),Ri)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:f?1.07:.96,beat:g?11:f?6:d?1.9:u?2.7:4},n}function ff(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...p)=>p.includes(s),l=new pe,c=new i,h=[new i,new i],f=(p,...v)=>c.part("ball",p,...v),u=(p,...v)=>c.part(n==="lite"?"ball":"round",p,...v),d=(...p)=>c.bar(...p);if(l.name=s,e){let p=o("ibis","crane","heron"),v=o("hornbill","macaw","puffin"),T=p?1.8:.69,y=o("glowmoth"),w=y?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?Te:be;He(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[T,.31,0,.17,.17]],10,a,Te),u(a,T,.31,0,.39,.36,.35),y||f(v?Ri:p?"#e34928":be,T+.44,.26,0,p||v?.57:.27,v?.29:.11,.15),f(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let _ of[-1,1]){y&&d(be,[T,.48,0],[1.17,.97,.42*_],.027),f(Te,T+.12,.39,.28*_,.21,.17,.09),f(be,T+.14,.39,.34*_,.106,.124,.083),f("#ffffff",T+.18,.43,.41*_,.039,.039,.03),p&&d(be,[-.44,0,.12*_],[-2.1,-.13,.13*_],.045);let S=h[+(_>0)],C=[.46,0,0],E=[-.75,0,0],M=[.25,.25,1.45*_],A=[-.94,.18,1.52*_],O=[-.5,.04,2.65*_];if(y){for(let D of[-1,1])S.part("round",w,D*.67,.05,_*1.16,.89,.13,D>0?1.39:1.07),S.part("ball","#155c80",D*.77,.07,_*1.58,.57,.16,.62),S.part("ball",Te,D*.75,.08,_*1.55,.34,.18,.38);continue}S.tri(C,E,M,a),S.tri(E,A,M,o("macaw")?Ri:a),S.tri(M,A,O,w);for(let D=0;D<6;D++){let U=[-.16-D*.13,.21,_*1.38],H=[-.48-D*.24,.02,_*(2.84-D*.23)],k=[H[0]+.08,.12,H[2]-_*.32];S.tri(U,[U[0]+.29,.24,_*1.53],k,w),S.tri(U,k,H,D%2?w:a),S.tri(U,H,[k[0]-.31,.09,k[2]],w)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let p=o("elephant","mammoth"),v=o("shellback","pangolin","monitor","tortoise","gecko"),T=o("sheep","alpaca","poodle"),y=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),w=v?.42:y?1.93:1.29,_=w+(y?1.33:v?.14:.56),S=y?1.38:1.14,C=o("sunhare","snowhare","redpanda")?.63:p?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(C);let E=o("panda","fox","raccoon","horse","yak")?be:a,M=o("deer","gazelle","elk","fox","cat","coyote"),A=y||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),O=v?.76:1,D=v?.45:p||T?1.03:M?.66:.83,U=M||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),H=M?.635:.79;He(c,"x",[[-1.48,w,0,.01,.02],[-1.32,w+.02,0,H*.64,D*.68],[-.99,w+.05,0,H*.94,D],[-.61,w+.05,0,H*.98,D*.9],[-.28,w+.06,0,H*.91,D*.82],[.26,w-.02,0,H,D*.98],[.73,w,0,H,D*1.05],[1.13,w,0,H*.76,D*.78],[1.37,w,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,U?Te:null),v||He(c,"y",[[.69,w-D*.38,0,.58,H*.79],[.77,w+.22,0,.66,H*.91],[S-.39,w+(_-w)*.49,0,y?.51:.52,.43],[S-.22,_-.12,0,.4,.4],[S,_+.21,0,.29,.3]],10,a);let k=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),q=A?.34:o("cat","hare","snowhare","sunhare")?.19:.24;He(c,"x",[[S-.63,_,0,.025,.025],[S-.48,_+.03,0,.44,.47*O],[S-.22,_+.04,0,.62,.63*O],[S+.13,_+.02,0,.67,.68*O],[S+.37,_-.01,0,.61,.58*O],[S+.54,_-.11,0,.5,.43*O],[S+.72,_-q+.015,0,.35,.27],[S+.92,_-q,0,.26,.19,U?Te:a],[S+1,_-q,0,.02,.02,U?Te:a]],n==="lite"?8:n==="ultra"?16:12,a,U?Te:null),p||u(be,S+.94,_-q+.085,0,.095,.103,.19);for(let F of[-1,1]){for(let R of[-1,1]){let P=h[+(F*R>0)],V=R*(v?1.02:.82),I=F*(v?.66:.39),Z=v?.15:p?.32:y?.13:.2,$=p||v?.22:1,it=(gt,B,Q,j)=>[V+gt*$,w*B,I,Q*Z,Q*Z*.87,j],ut=A&&!v?Te:E;He(P,"y",[it(0,1.19,1.06),it(R<0?-.06:0,.98,y?2.6:1.65),it(R<0?.08:-.08,.74,y?2.08:1.48),it(R<0?.12:-.06,.62,1.5),it(R<0?-.18:.03,.44,1.02),it(R<0?-.16:.02,.37,1.14,E),it(-.06,.21,.77,ut),it(-.06,.14,.9,ut),[V+.04,.16,I,p?.34:.19,p?.34:.15,be],[V+.06,.02,I,p?.35:.22,p?.34:.17,be],[V+.06,.015,I,.01,.01,be]],7,a)}o("raccoon","panda","badger")&&f(be,S+.27,_+.09,F*.49,.31,.26,.18);let N=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",b=k?1.31:A?.82:1;if(u(be,S+.43,_+.11,F*.52,.181*b,.223*b,.148),c.tri([S+.57,_+.23,F*.56],[S+.39,_+.31,F*.601],[S+.13,_+.39,F*.665],be),c.tri([S+.31,_+.16,F*.651],[S+.41,_+.32,F*.598],[S+.13,_+.39,F*.665],be),u(N,S+.49,_+.08,F*.599,.143*b,.168*b,.094),f(be,S+.51,_+.12,F*.633,.095*b,.12*b,.083),f("#ffffff",S+.568,_+.183,F*.698,.062,.062,.046),f("#fff4bd",S+.45,_-.003,F*.688,.037,.035,.024),k&&(f("#ed9e83",S+.21,_-.132,F*.639,.13,.068,.049),c.tri([S+.64,_-.25,F*.46],[S+.85,_-.25,F*.33],[S+.6,_-.186,F*.48],be)),A&&!v){let R=[S-.37,_-.01,F*.54];for(let P=0;P<(n==="ultra"?7:4);P++){let V=R[0]-.15*P,I=_-P*(_-w)*.19;c.tri([V,I+.21,F*.22],[V+.12,I-.26,F*.27],[V-.46,I-.36,F*.22],o("horse","donkey")?be:a)}}if(!v&&!p&&(f(Te,S+.39,_-.112,F*.504,.224,.115,.122),c.tri([S+.65,_-.095,F*.525],[S+.12,_-.01,F*.627],[S+.26,_-.21,F*.638],Te)),p)f(a,.78,_,F*.62,.52,.75,.34),d(Te,[1.48,_-.28,F*.41],[2.38,_-.64,F*.52],.12),d(Te,[2.38,_-.64,F*.52],[2.67,_-.36,F*.56],.08);else if(!v)if(o("panda","redpanda","bear"))u(E,S-.17,_+.55,F*.48,.243,.294,.255),f("#945453",S-.01,_+.59,F*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let R=[S-.49,_+.84,F*1.05],P=[S-.19,_+.36,F*.29],V=[S-.15,_+.38,F*.88],I=[S-.26,_+.77,F*.63],Z=[S-.54,_+.54,F*.66];c.tri(P,V,I,a),c.tri(V,I,R,a),c.tri(Z,R,V,a),c.tri(Z,I,R,a),c.tri([S-.14,_+.44,F*.53],[S-.15,_+.45,F*.79],[S-.38,_+.762,F*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let R=o("hare")?1.25:o("donkey")?.86:.62,P=[S-.19,_+.38+R*.89,F*.56],V=[S+.1,_+.46,F*.18],I=[S+.05,_+.37,F*.61],Z=[S-.38,_+.36,F*.37];c.tri(V,I,P,a),c.tri(I,Z,P,E),c.tri(Z,V,P,a),c.tri([S+.11,_+.52,F*.27],[S+.09,_+.47,F*.54],[S-.098,_+.38+R*.69,F*.515],"#ee927e")}else f(E,S-.23,_+.48,F*.42,.24,.25,.23);if(o("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let R=o("longhorn","yak","muskox","bison"),P=[S-.38,_+(R?.62:1.38),F*(R?1.63:.67)];if(d(Te,[S,_+.26,F*.36],P,.12),(R||o("deer","elk"))&&d(Te,P,[S-.16,P[1]+.52,P[2]+F*.18],.074),o("deer","elk"))for(let V=0;V<2;V++)d(Te,[S-.18,_+.81+V*.27,F*.54],[S+.21,_+1.19+V*.31,F*.65],.074)}if(o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let R=0;R<9;R++){let P=R%2?.43:.19;f(Te,R*.205-1.02,w+D*P,F*H*(.966-.43*P*P),.115,.079,.05)}}if(p&&(d(a,[1.7,_,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&He(c,"x",[[-1.08,w+.34,0,.19,.22],[-1.49,w+.16,0,.24,.18],[-1.66,w-.21,0,.01,.01]],8,a,Te),o("sunhare","snowhare")){for(let F of[-1,1])f(a,S-.13,_+.97,F*.38,.25,.86,.24),f("#fba083",S+.02,_+1,F*.38,.14,.69,.15);f(Te,-1.39,w+.27,0,.49,.51,.49)}if(o("pangolin")){for(let F=-3;F<=3;F++)for(let N of[-1,0,1])c.part("cone",F%2?"#945939":"#d89349",F*.38,w+.77-N*N*.28,N*.51,.42,.82,.46);d(a,[-1,w,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let F of[-1,1])f("#30cfbe",.22,.39,F*.87,.93,.19,.89),f("#fff68c",.28,.53,F*1.09,.34,.1,.35),d(be,[.83,.53,0],[1.44,1.13,.45*F],.05);if(o("redpanda")){for(let F of[-1,1])f(Te,S+.21,_+.28,F*.54,.27,.18,.16);for(let F=0;F<7;F++)f(F%2?Te:a,-1.34-F*.27,w+.13*F,0,.39,.37,.37)}if(o("shellback")){f("#008377",-.15,w+.39,0,1.29,.91,.89);for(let F=-1;F<=1;F++)c.part("cone","#ffb47d",F*.5,w+1.29,0,.23,.81,.27)}if(T)for(let F=-1;F<=1;F++)f(a,F*.69,w+.43,0,.74,.76,.91);if(o("panda")){for(let F of[-1,1])for(let N of[-1,1])f(be,.78*N,w*.73,F*.47,.39,.51,.36);He(c,"x",[[.34,w,0,.823,.86],[.63,w,0,.84,.93],[.94,w,0,.8,.85]],10,be)}if(o("camel","bison","yak","muskox")&&f(a,o("camel")?-.2:.58,w+.59,0,.82,.83,.74),o("lion")){u("#84391f",.72,_,0,.51,.99,.99);for(let F=0;F<12;F++){let N=F*Fn/6;c.tri([1,_+.61*Oe(N-.42),.61*ae(N-.42)],[1,_+.61*Oe(N+.42),.61*ae(N+.42)],[.48,_+1.28*Oe(N),1.28*ae(N)],F%2?"#c25a24":"#89341e")}}if(o("tortoise")){u("#754123",-.17,w+.18,0,1.28,.73,.99);for(let F of[-1,1])for(let N=-1;N<=1;N++)f("#cc943d",N*.61-.19,w+.67-.15*N*N,F*.46,.36,.18,.32)}if(o("horse","donkey")&&d(be,[.24,w+.55,0],[1,_+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let F=v?.22:o("horse","donkey")?.54:w+1.02,N=[];for(let b=0;b<8;b++){let R=o("raccoon")&&b%2?be:o("fox")&&b>3?Te:o("horse","donkey")?E:a,P=o("fox","raccoon")?.21+.21*ae(b*.6):.19,V=b===7?.012:b===6?.12:P;N.push([-1.18-b*.23,w+(F-w)*b/7-.31*ae(b*.5),.17*ae(b*.7),V,V,R])}He(c,"x",N,8,a)}}l.add(c.finish(),h[0].finish(),h[1].finish());let m=l.children[0].material.clone();for(let p of l.children)p.material=m;let g=new i;if(e)for(let p of[-1,1])g.tri([0,0,0],[p*.5,.13,-1.2],[p*.32,0,-3.2],"#a9ffff");else for(let p=-1;p<=1;p++){let v=p*.41;g.tri([v-.13,.12,0],[v+.13,.12,0],[v-.35,.48+.17*Oe(p*3),0],"#ffe39c"),g.part("ball","#fff3c3",v-.35,.5+.17*Oe(p*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(x),l.userData.base=l.scale.x,l}function uf(i,t,e,n){let s,r=[],a,o=[],l,c,h;function f(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let p of x.children)p.geometry.dispose()}if(s=g,a=null,o=[],r=g?j1[g.culture].split(" ").map((x,p)=>ff(i,x,p===2,h)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let p of[1,.61]){let v=ff(i,x,x.startsWith("glowmoth"),h);v.userData.base*=p,r.push(v)}}g&&r.push(Q1(i,g,h));for(let x of r)x.visible=!1,t.add(x)}function u(g,x,p){l=x,c=p;let v=Math.round(x/384)*384,T=Math.round(p/384)*384,y=155,w=!1;for(let E of g.districts){let M=ur(x-E.x,p-E.z);M<y&&(v=E.x,T=E.z,y=M,w=E.kind==="town")}if(!w&&y===155&&(ur(v-x,T-p)>155||g.sites.some(E=>ur(v-E.x,T-E.z)<305))){a="empty",o=[];return}let _=v+","+T;if(_===a)return;a=_,o=[];let S=n.get(g)?.blocks||[];for(let E of[-1,1])for(let[M,A]of[[8,E<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let O=v+M*E,D=T+A;if(coastDistance(g,O,D)<10||S.some(([H,k,q])=>(H-O)**2+(k-D)**2<(q+5.5)**2))continue;let U=e(g,O,D);if(!(Math.abs(U-e(g,O+3,D+3))>1.7||Math.abs(U-e(g,O-3,D-3))>1.7)){o[+(E>0)]=[O,D];break}}o[2]=[v,T,w];let C=g.name.endsWith(" Ring");o[5]=C?[4,g.name==="Heron Ring"?-112:112]:[v,T+(w?31:0)];for(let[E,M]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let A=v+E,O=T+M;if(!(coastDistance(g,A,O)<17||S.some(([D,U,H])=>ur(D-A,U-O)<H+10))&&!(Math.abs(e(g,A+5,O)-e(g,A-5,O))>3)){o[3]=[A,O],o[4]=[A+4,O+2];break}}}let d=0,m;return(g,x,p,v,T=fr,y="balanced")=>{d+=Math.min(.25,Math.max(0,g-(m??g)))*T.speed,m=g;let w=d,_=x?.culture?x:null;if((_!==s||y!==h)&&(h=y,f(_)),!_)return;let S=p-_.x,C=v-_.y;(!a||ur(l-S,c-C)>12)&&u(_,S,C);for(let E=0;E<r.length;E++){let M=r[E],A=o[E];if(M.visible=!!A,!A)continue;let[O,D]=A,[U,H,k,q]=M.children;if(E===5){let I=w*.55,Z=O+2.6*Oe(I),$=D+8*ae(I),it=ae(M.userData.beat*w),ut=e(_,Z,$)+7.65+1.09*ae(2*I)+.16*it;M.position.set(_.x+Z,ut,_.y+$),M.rotation.set(.19*Oe(I),Math.atan2(-8*Oe(I),-2.6*ae(I)),-.095*ae(2*I),"YXZ");let gt=it*(.31+.24*Oe(1.6*w))-.18;H.rotation.x=gt,k.rotation.x=-gt,M.scale.setScalar(M.userData.base*(1+.1*T.play));continue}let{dark:F,magic:N,play:b,power:R}=T,P=.5+.5*ae(2*w+E),V=U.material;if(V.color.setRGB(1,1,1).lerp(T.stone,R*.61),V.emissive&&V.emissive.copy(T.glow).multiplyScalar((.018+.058*P)*R),q.visible=R>.07,q.scale.setScalar(R*(.86+.17*P)),q.material.emissive&&q.material.emissive.copy(T.glow).multiplyScalar(.46+.54*P),M.scale.set(1+b*.21,1+F*.41+b*.12*ae(w*6),1+b*.21).multiplyScalar(M.userData.base),E===2||M.name==="glowmoth"){let I=w*.38+_.id+E,Z=E>2?4:A[2]?6:22,$=O+Z*ae(I),it=D+(E>2?4:22)*Oe(I);M.position.set(_.x+$,e(_,$,it)+(E>2?4:A[2]?10:32)+2*ae(2*I),_.y+it),M.rotation.set(.16,Math.atan2(22*ae(I),Z*Oe(I)),.04*Oe(I),"YXZ"),H.rotation.x=ae(7*w)*(.44+.29*Oe(I*3)),k.rotation.x=-H.rotation.x}else{let I=w*(E?.53:.42)+(E>2?E*.3:E*Fn)+_.id*.5,Z=O+1.84*ae(I),$=D+2.53*Oe(I),it=ae(w*(E?6:5)+E);M.position.set(_.x+Z,e(_,Z,$),_.y+$),M.rotation.y=Math.atan2(2.53*ae(I),1.84*Oe(I)),M.position.y+=N*(.46+.42*ae(w*3+E))+b*Math.abs(it)*.74,U.position.y=.056*it*it,U.rotation.z=.047*ae(2*I),H.position.x=.18*it,k.position.x=-H.position.x,H.position.y=.13*Math.max(0,Oe(w*(E?6:5)+E)),k.position.y=.13*Math.max(0,-Oe(w*(E?6:5)+E))}}}}var{sin:ne,cos:Xn,PI:pf,hypot:Fs,atan2:Qc}=Math,Ee="#ffbd35",qe="#fff5cb",nn="#132039",Yi="#83ffed",df="#a52e46",tl={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Io(i){return Object.keys(tl).find(t=>tl[t].includes(i.id))}var tg={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function eg(i,t){let e=[];for(let[n,s]of Object.entries(tg))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],f=Fs(c,h),u=n==="mermaid"?195:390,d=a.x+c*(1+u/f),m=a.y+h*(1+u/f);if(!(t(d,m).offshore<u*.81||e.some(g=>Fs(g.x-d,g.z-m)<900))){e.push({id:r,x:d,z:m,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function On(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function ng(i,t,e){let n=new pe,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let u=0;u<5;u++)r(o,1.12+u*.33,5.28-u*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Ee,0,6.63,0,1.28,.22,1.2);for(let u of[-1,1])r(nn,u*.44,5.97,1.21,.16,.232,.093),r(qe,u*.42,6.07,1.28,.061,.061,.05),s.part("cone",Ee,u*.73,7.2,.57,.21,1.13,.23),s.bar(c,[u*.78,4.7,0],[u*1.43,3.42,.21],.31),s.bar(l,[u*1.43,3.42,.21],[u*1.56,2,.74],.24),r(Yi,u*.99,5.54,.9,.13,.3,.13);for(let u=-2;u<=2;u++)r(Ee,u*.35,4.21+.11*Math.abs(u),.84,.14,.14,.14);s.part("ball",Yi,0,7.34,.84,.35,.79,.26);for(let u=0;u<7;u++)r(u%2?c:"#36bfc7",-.32*u,2.26-.22*u,.64+u*.68,1.21-u*.12,.81-u*.06,1.04);let h=new i;for(let u of[-1,1])h.tri([-.46,0,0],[u*2.21,1,2.25],[.53,0,.33],Yi);let f=On(n,h);f.position.set(-1.94,1,4.6),a.push(u=>f.rotation.x=ne(u*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Ee,o*4,7.7,8.64,2.35,2.57,1.33),r(nn,o*4,7.7,9.81,.83,1.93,.61),r(qe,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",df,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*pf/4,h=[0,-4,0];for(let u=1;u<=10;u++){let d=[0,-4+u*2.6,10*ne(u*.33)];l.bar(u%2?df:"#882957",h,d,3.4-.3*u),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*u,1.45-.103*u,1.3-.08*u,.55),h=d}let f=On(n,l);f.position.set(ne(c)*12,-2,Xn(c)*12),a.push(u=>f.rotation.set(.23*ne(.71*u+o),c,.32*Xn(.88*u+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",Yi,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",Ee,0,c+.9,0,c*.4,4,c*.35);let h=On(n,l);a.push(f=>h.position.set(4*ne(f+o*.5),13*Math.exp(-o*.3)+4.5*ne(f*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(qe,[o*3,3,-1],[o*6,11,-7],1.12),r(Ee,o*4.1,2.24,4.48,1.7,1.4,1.2),r(nn,o*4.2,2.2,5.47,.56,1,.53),r(qe,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Ee,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Ee,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?Yi:"#0897a5");for(let l=0;l<4;l++)s.part("cone",qe,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Ee,6*o,4,34,1.55,1.68,1.25),r(nn,6.5*o,4,34.4,1.03,1.39,1.12),r(qe,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=ne(o*3)*11,c=Xn(o*1.4)*11,h=22+ne(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let f=0;f<8;f++)s.tri([l+2,h,c],[l+2+7*Xn(f*.79),h-1,c+7*ne(f*.79)],[l+2+3*Xn(f*.79+.5),h+2,c+3*ne(f*.79+.5)],f%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let u of[-1,1]){if(s.tri([u*2,0,3],[u*(o?9:6),-.95,-4],[u*2,-1,-3],l),r(o?Yi:Ee,2.27*u,.23,6.39,.49,.55,.55),r(nn,2.4*u,.26,6.47,.41,.45,.46),r(qe,2.66*u,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let m=4-d*1.48,g=1.22+.42*ne(d*1.35),x=3.3*Math.sqrt(1-(m/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",u*x,g,m,.14,.24,.46)}if(c.tri([0,0,1],o?[u*6,0,-3]:[0,u*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(nn,[u*3.09,.77,d*.6+1],[u*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",u*.025*d*d,1.3*d-.087*d*d,ne(d)*.49,.19+d*.026,.53,.22+d*.04)}let f=On(n,c);if(f.position.z=-12,a.push(u=>{o?f.rotation.x=.5*ne(u):f.rotation.y=.74*ne(u*2.53)}),o){let u=On(n,h);u.position.set(0,2.55,3),a.push(d=>u.scale.setScalar(Math.max(.001,1.74*ne(d*.79)-.72))),n.scale.setScalar(2.17)}}return On(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function ig(i,t){let e=new pe,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?Ee:qe,c=(m,...g)=>n.part("round",m,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(He(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),He(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),He(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?qe:o),r&&(n.part("ball",Ee,0,2.57,4.61,.89,.7,1.17),n.part("cone",Ee,0,2.19,5.21,.38,1.22,.43)),a){let m=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);m.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?qe:g%4===2?"#e68532":Ee])}He(n,"y",m,8,Ee);for(let g of[-1,1])for(let x=0;x<6;x++){let p=3.88-x*.44,v=2.5-x*.364,T=g*(.66-.035*x);He(n,"z",[[0,p-.23,v+.43,.45,.38],[T,p,v,.54,.51],[T*1.36,p-.15,v-.55,.51,.45],[T*1.25,p-.57,v-1.05,.42,.34],[T*.91,p-1.06,v-1.33,.26,.26],[T*.89,p-1.4,v-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let m=0;m<6;m++){let g=3.88-m*.58,x=2.56-m*.39,p=a?["#9f6eff","#44b9ed","#f692bb"][m%3]:s?Ee:qe;for(let v of[-1,1]){let T=[0,g,x],y=[v*.9,g-.42,x-.12],w=[v*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(T,y,w,p),n.tri(y,w,[v*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let f=[];for(let m of[-1,1]){if(c(nn,m*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":Ee,m*1.03,3.04,3.93,.194,.272,.211),c(nn,m*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",m*1.137,3.22,4.103,.079,.093,.073),n.tri([m*.67,3.39,4.28],[m*1.21,3.41,3.61],[m*1.36,s?3.88:3.59,3.4],nn),!r){c(nn,m*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?Ee:Yi,m*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){n.bar(qe,[m*.56,3.69,2.64],[m*1.56,4.79,1.39],.29),n.bar(qe,[m*1.56,4.79,1.39],[m*1.88,5.63,.24],.174);for(let g=0;g<4;g++)n.tri([m*.93,3-g*.36,2.94],[m*.83,3.56-g*.36,2.16],[m*2.43,3.94-g*.69,1.48],g%2?Ee:"#e55736")}He(n,"y",[[m*.67,3.49,2.64,.4,.45],[m*.72,4,2.68,.39,.29],[m*.88,4.64,2.61,.22,.21],[m*.99,4.98,2.58,.01,.01]],8,s?qe:o),n.tri([m*.56,3.94,2.98],[m*.94,3.93,2.97],[m*.942,4.78,2.75],s?nn:"#ef9a90");for(let g=0;g<2;g++){let x=new i,p=s?nn:Ee;He(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,p],[0,-3.37,.24,.44,.57,p],[0,-3.38,.23,.02,.02,p]],9,o);let v=On(e,x);v.position.set(m*.84,-.4,g?1.94:-1.96),f.push(T=>v.rotation.x=a?m*(g?1:-1)*.36*ne(T*3):.91+.12*ne(T*2+g))}if(!a){let g=new i;for(let p=0;p<9;p++){let v=S=>[m*(4+7*ne(S*.26)),1.52*ne(S*.48),3-S*.95],T=S=>[0,0,1.6-.42*S],y=v(p),w=v(p+1);g.tri(T(p),y,T(p+1),o),g.tri(T(p+1),y,w,s?"#da5242":"#90432c"),g.tri(y,[y[0]+m*1.22,y[1]-.15,y[2]-1.17],w,r?qe:Ee);let _=[m*3.96,.49,1.17];if(r){let S=[y[0]+m*.91,y[1]-.02,y[2]-.74];g.tri(_,y,S,"#e59a46"),g.tri(_,S,w,p%2?qe:"#ffd99a")}else g.tri(T(p),[y[0]*.72,y[1]*.72+.04,y[2]*.72],T(p+1),"#ee6d35");p%2===0&&g.bar(s?nn:Ee,T(p),y,.094)}let x=On(e,g);x.position.y=.84,f.push(p=>x.rotation.z=m*(.22+.6*ne(p*(s?1.8:2.7))))}}let u=new i;if(a)for(let m=-1;m<=1;m++){let g=.41*m;He(u,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][m+1])}else for(let m=0;m<(s?12:6);m++){let g=.85-m*(s?.052:.09);u.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][m%3]:o,0,a?-m*.51:.19*m,-m*(a?.27:.78),g,g,.98),s&&u.part("cone",Ee,0,.19*m+g,-m*.78,.47,1.42,.47)}let d=On(e,u);return d.position.z=-2.46,On(e,n),e.userData.tick=m=>{d.rotation.y=.36*ne(m*1.86);for(let g of f)g(m)},e}function sg(i,t){let e=[];for(let s=0;s<14;s++){let r=new pe;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?nn:qe),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],nn),On(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,f=ne(c*517+n)*pf,u=Xn(f),d=ne(f),m=7+Math.floor(8*(.5+.499*ne(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<m&&h<.39,!x.visible)continue;let p=(h-.19)*1570-6*g,v=(g%2?1:-1)*(3+g*3)+ne(c+n)*60;x.position.set(r+u*p-d*v,a+36+ne(g*4.2)*6+1.37*ne(s+g),o+d*p+u*v),x.rotation.y=Qc(u,d),x.children[0].rotation.z=.66*ne(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function mf(i,t,e,n,s){let r=eg(n,s),a=sg(i,t),o=new Map;function l(d,m=0){let g=d==="mermaid"?d+m:d;if(!o.has(g)){let p=d in tl?ig(t,d):ng(t,d,m);i.add(p),o.set(g,p)}let x=o.get(g);return x.visible=!0,x}let c,h;function f(d,m){let g=Math.floor(d/1500),x=Math.floor(m/1500),p=Math.imul(g,73856093)^Math.imul(x,19349663);if(p!==c){c=p,h=null;let v=Math.abs(Math.sin(p*1e-4)*12345)%1,T=g*1500+750,y=x*1500+750;v<.36&&s(T,y).offshore>480&&!r.some(w=>Fs(T-w.x,y-w.z)<1100)&&(h={kind:v<.16?"shark":v<.26?"whale":v<.3?"kraken":v<.34?"serpent":"isleback",x:T,z:y,size:.72+Math.abs(p)%10*.074})}return r.find(v=>Fs(v.x-d,v.z-m)<580)||h}function u(d,m,g,x,p){a(d,g,x,p);for(let C of o.values())C.visible=!1;if(m?.culture){let C=Io(m);if(!C)return;let E=m.sites.find(N=>N.kind==="town"&&Fs(N.x+m.x-g,N.z+m.y-p)<252);if(!E)return;let M=l(C),A=C==="unicorn",O=C==="dragon",D=d*(A?.39:O?.18:.26)+(A?-.71:m.id*.07),U=A?3.2:O?64:52,H=A?9:38,k=E.x+U*ne(D),q=E.z+(A?20:-22)+H*Xn(D),F=A?1.04:O?2.37:1.74;M.scale.setScalar(F),M.position.set(m.x+k,e(m,k,q)+(A?3.87:O?58+6*ne(D*2):49+4*ne(D*2)),m.y+q),M.rotation.set(0,Qc(U*Xn(D),-H*ne(D)),A?0:-.2,"YXZ"),M.userData.tick(d);return}if(m)return;let v=f(g,p);if(!v)return;let T=Fs(v.x-g,v.z-p);if(T>560)return;let{kind:y,size:w}=v,_=l(y,v.id),S=d*(y==="shark"?.34:.13);if(y==="mermaid")_.position.set(v.x,.19*ne(d*1.72),v.z),_.rotation.y=.25*ne(d*.71);else{let C=y==="shark"||y==="whale"||y==="serpent";_.scale.setScalar(w*(y==="whale"?2.17:1));let E=C?31*ne(S):0,M=C?12*Xn(S):0;_.position.set(v.x+E,(y==="shark"?-1.45:0)+w*.92*ne(d*1.14)-Math.max(0,T-410)*.35,v.z+M),_.rotation.y=C?Qc(31*Xn(S),-12*ne(S)):.29*ne(d*.44)}_.userData.tick(d)}return u.sites=r,u}var{sin:mn,cos:zn,hypot:rg,PI:gf}=Math;function xf(i,t,e){function n(v){let T=new t,y=v?"#172238":"#407599",w="#e1fdff";T.part("round",y,0,0,0,1.12,1,3),T.part("round",w,0,-.41,.55,.92,.67,2.43),v||T.part("ball",y,0,-.17,2.99,.49,.29,.86),T.part("ball",y,0,0,-2.47,.59,.48,1.85),T.tri([0,.9,.55],[0,v?3:1.87,-1.14],[0,.71,-1.28],y);for(let _ of[-1,1])T.tri([0,0,-3],[_*1.74,0,-4.3],[0,0,-4.14],y),T.tri([_*.8,0,1.1],[_*2,-.65,-.67],[_*.9,-.47,-.47],y),T.part("ball",v?w:"#142336",_*.87,.16,1.77,.105,v?.27:.09,v?.53:.13);return T.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let v of[-1,1])r.tri([0,0,.45],[v*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,v*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let v of[-1,1]){for(let T=-1;T<=1;T++)l.bar("#cd361c",[v*.42,.34,T*.24],[v*1.22,0,T*.53],.094);l.part("ball","#ff7431",v*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",v*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(v){let T=new pe,y=["#ff9930","#66edf7","#36253c"][v];for(let w of[-1,1]){let _=new t,S=[.66,.98,1.67][v];_.tri([0,0,.34],[w*S,0,.64],[w*S*.7,0,-.22],y),_.tri([0,0,.36],[w*S*.71,0,-.22],[0,0,-.62],y),_.tri([0,0,.34],[w*S,0,.64],[w*S*.92,0,.83],v===1?"#dafefe":"#372036"),_.part("ball","#272535",0,0,0,.08,.09,v===1?.81:.44),T.add(_.finish())}return T}let f=[h(0),h(1),h(2)],u=[...s,...o,c,...f];for(let v of u)i.add(v),v.visible=!1;let d,m,g,x,p;return(v,T,y,w,_,S,C)=>{for(let F of u)F.visible=!1;if(T?.type==="ridge")return;let E=rg(y-d,w-m);if((T!==g||d===void 0||E>(T?48:168))&&(p=v,d=y,m=w,g=T,x=S),!T){if(C<220)return;let F=7*Math.max(0,1-(v-p)*2,((E||0)-96)/60),N=zn(d*8e-4+m*4e-4)>.32;for(let[b,R]of o.entries()){let P=(v+d*.003+m*.005+100)%8.3-b*.107;if(P>1.28||P<0)continue;let V=23+9*P+b*.8,I=9+6*mn(b*2.3),Z=9.6*P*(1.28-P)-.37-F;R.visible=Z>-.64,R.position.set(d+V*zn(x)-I*mn(x),Z,m+V*mn(x)+I*zn(x)),R.rotation.set(-Math.atan2(9.6*(1.28-2*P),9),gf/2-x,0,"YXZ")}for(let b=0;b<3;b++){if(b===2?!N:b<2&&N)continue;let R=s[b],P=v*(b===2?.64:1.34)+b*.49,V=34+25*mn(P*.51)+b*5,I=18*zn(P*.51)-b*7,Z=mn(P)*(b===2?2.7:3.64)-F;Z<-.95||(R.position.set(d+V*zn(x)-I*mn(x),Z,m+V*mn(x)+I*zn(x)),R.rotation.set(-.55*zn(P),gf/2-x+Math.atan2(18*mn(P*.51),25*zn(P*.51)),0,"YXZ"),R.visible=!0)}return}let M=d-T.x,A=m-T.y;if(coastDistance(T,M,A)<36){let F=M+5*zn(v*.81),N=A+5*mn(v*.63);coastDistance(T,F,N)>2&&!quay(T,F,N)&&!T.cold&&(c.visible=!0,c.position.set(T.x+F,e(T,F,N),T.y+N));return}if(T.cold)return;let D=_>.47?2:T.wet?1:0,U=v*(D===2?1.28:.71),H=f[D],k=M+10*mn(U),q=A+7*zn(U*.71);H.position.set(T.x+k,e(T,k,q)+(D===2?11:2.5)+mn(U*2),T.y+q),H.visible=!0,H.rotation.y=Math.atan2(10*zn(U),-4.97*mn(U*.71)),H.children[0].rotation.z=.83*mn(v*(D===1?36:13)),H.children[1].rotation.z=-H.children[0].rotation.z}}function _f(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",f=["forest","pine","snow","crystal"].includes(t.type),u=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[m,g,x,p,v]=Un(t),T="#ffbd40",y="#774434",w="#384157",_=(H,k)=>n(l+H,c+k),S=(H,k,q,F,N,b,R)=>i.part("box",H,l+k,q,c+F,N,b,R),C=(H,k,q)=>i.blocks.push([l+H,c+k,q]),E=(H,k,q,F,N,b)=>i.part("cylinder",H,l+k,q,c+F,N,b,N);function M(H,k,q){E(y,H,k+5,q,.28,12),i.tri([l+H,k+11,c+q],[l+H+11,k+9,c+q+2],[l+H,k+5,c+q],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let H=e.shore-c,k=e.sign;S(y,0,1.85,H+26*k,14,1,100);for(let q=-24;q<76;q+=2){let F=H+k*q;if(r&&S(q%4?"#ba814c":"#cf9359",0,2.39,F+1*k,14,.12,1.92),q%12===0)for(let N of[-1,1])E(y,6.8*N,0,F,.73,8),r&&E("#f7d392",6.8*N,3.4,F,.81,.72)}for(let q of[-1,1]){let F=q*24,N=k*86,b=_(F,N);cn(i,t,l+F,b,c+N,-q*Math.PI/2,1.08,r,!1,"shed"),C(F,N,12);for(let R=0;R<4;R++){let P=q*(12+5*(R%2)),V=(101+5*Math.floor(R/2))*k;S("#ce8842",P,_(P,V)+1.8,V,4,4,4),S(y,P,_(P,V)+2,V,4.2,.5,4.2)}M(q*6,4,H+k*72)}return}if(e.kind==="farm"){let H=_(0,-45);cn(i,t,l,H,c-45,0,1.36,r,!1,"shed"),C(0,-45,17);for(let k of[-1,1]){for(let q=0;q<5;q++){let F=k*(17+q*13);S(f?"#935933":"#ae733f",F,_(F,23)+.08,23,11,.3,96);for(let N=0;N<7;N++){let b=N*14-20,R=_(F,b);if(E(y,F,R+3,b,.85,8),i.part(f?"cone":"ball",f?"#235b49":t.dry?"#71973a":"#5f9c31",l+F,R+8,c+b,5,f?17:5,5),r&&!f)for(let P=-1;P<=1;P++)i.part("ball","#ff7531",l+F+P*2,R+7,c+b+4,.88,.88,.88)}}for(let q of[1,3])S(y,k*44,_(0,75)+q,75,68,.5,.7);for(let q=0;q<=6;q++)S(y,k*(10+q*11),_(0,75)+1.9,75,1,4,1)}return}let A=_(0,0);function O(H,k,q,F){let N=_(H,k);if(E(m,H,N+q/2-2,k,F,q+5),C(H,k,F+.7),E(g,H,N+q,k,F*1.1,3),i.part(d?"round":u?"roof":"cone",x,l+H,N+q+(d?2:F),c+k,F*1.29,F*(d?1.22:2.3),F*1.29),r)for(let b=0;b<8;b++){let R=b*Math.PI/4;i.part("box",w,l+H+Math.sin(R)*F,N+q-7,c+k+Math.cos(R)*F,1.7,6,.75,R)}M(H,N+q+F*(d?1.18:1.88),k)}let D=h?-104:-30,U=h?2.5:1.82;if(cn(i,t,l,_(0,D),c+D,0,U,r,!0),C(0,D,U*10.5),h){for(let H of[-1,1])O(H*43,D,46,11);for(let H of[-1,1]){for(let k of[-24,104]){let q=H*98;a(i,t,l+q,c+k,n,s,r),r&&o(i,l+q,c+k,n,t)}S(m,H*187,A+12,0,8,25,374),S(m,H*100,A+12,187,174,25,8),S(m,H*94,A+12,-187,188,25,8);for(let k=-180;k<=180;k+=8)if(C(H*187,k,6),C(k,-187,6),Math.abs(k)>13&&C(k,187,6),S(g,H*187,A+26,k,9,5,4),H>0)for(let q of[-187,187])S(g,k,A+26,q,4,5,9);for(let k of[-187,187])O(H*187,k,42,13);O(H*22,187,39,12)}if(r)for(let H of[-1,1]){for(let k of[4,21,23])S(g,H*105,A+k,191.1,153,k===21?.64:1.31,.94),S(g,H*191.1,A+k,0,.94,k===21?.64:1.31,362);for(let k=0;k<4;k++){let q=H*(48+k*36);S(g,q,A+10,191,4.7,26,3.5),S(x,q,A+22,191,6,1.38,4.52),S(p,q,A+16,192.95,2.76,9,.46),i.tri([l+q-1.38,A+11.5,c+193.2],[l+q,A+8.44,c+193.2],[l+q+1.38,A+11.5,c+193.2],p);for(let F of[-1,1])i.tri([l+q,A+18,c+193.4],[l+q+F,A+15,c+193.4],[l+q,A+12,c+193.4],F>0?T:v)}}S(p,0,A+24,187,33,14,10),S(T,0,A+25,192,6,7,1)}else for(let H of[-1,1])for(let k=0;k<6;k++){let q=H*26,F=k*12+6;S("#316538",q,_(q,F)+1.6,F,6,3.5,12),i.part("ball","#639642",l+q,_(q,F)+4,c+F,3,4,3)}}var{PI:Ce,sin:ie,cos:Ge}=Math,qn=2*Ce,te="#ffbe3f",Sn="#fff2a3",ze="#121733",ln="#1d4265",el="#f32c23",We="#6a3026",di="#a1502e",Os="#197d85",og="#fff1c7";function De(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Po(i,t,e){for(let n=0;n<8;n++){let s=n*Ce/4,r=(a,o)=>t(ie(a)*e*o,Ge(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Sn),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),te)}}function vf(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],f=r[c*3+1],u=r[c*3+2],d=e?-h/6:(-.58-u)/3,m=ie(l-6*d)*d;e?s.setXYZ(c,h,f+.24*m,u+.73*m):s.setXYZ(c,h+.38*m,f+.23*m+(o?.7:0)*d,u)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function yf(i,t){let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,f=new i,u="#ffb888",d="#d36b55",m="#221b38",g="#493254",x="#956080",p="#15244a",v="#147a8c",T="#40dfd3",y="#d51a40",w="#8d183e",_="#ffefd4";function S(N,b,R=10){let P=([V,I,Z,$],it)=>[I*ie(it*qn/R),V,$+Z*Ge(it*qn/R)];for(let V=1;V<b.length;V++)for(let I=0;I<R;I++){let Z=b[V-1],$=b[V];De(N,P(Z,I),P(Z,I+1),P($,I+1),P($,I),Z[4])}}function C(N,b,R,P,V){let I=N.finish();return I.position.set(R,P,V),b.add(I),I}S(l,[[2.43,0,0,0,p],[2.64,.61,.43,0,p],[3,.56,.39,0,ln],[3.27,.51,.38,0,p],[4.13,.72,.46,0,ln],[4.48,.79,.39,0,p],[4.6,.31,.27,0,u],[5,.26,.26,0]],12);for(let N of[-1,1]){l.tri([0,3.38,.45],[N*.44,4.49,.4],[0,4.5,.5],_),l.tri([0,3.38,.45],[N*.66,4.11,.3],[N*.44,4.49,.4],v),l.bar(te,[0,3.38,.46],[N*.44,4.49,.41],.034),l.part("round",v,N*.74,4.35,0,.36,.23,.38),l.part("ball",te,N*.74,4.45,.02,.35,.15,.39);for(let $=0;$<3;$++)l.part("ball",te,N*(.18+.09*$),3.49+.2*$,.425,.059,.064,.052);for(let $=-3;$<=3;$++){let it=$*.46,ut=(gt,B)=>[N*(.74+.356*Ge(gt)),4.4-B,.38*ie(gt)];l.tri(ut(it-.23,0),ut(it+.23,0),ut(it,.34+.04*Ge($*Ce)),$%2?te:Sn)}let b=new i,R=new i,P=new i,V=new i;S(b,[[-1.72,.168,.16,.08,ze],[-1.55,.197,.19,.065,p],[-1.26,.19,.202,.034,ln],[-1.13,.207,.204,.017,p],[-.64,.263,.294,0,p],[-.23,.288,.336,0,ze],[.12,.217,.22,0]]),S(R,[[-1.58,.17,.184,0,We],[-1.41,.16,.194,0,di],[-1.29,.19,.21,0,ze],[-1.22,.2,.222,0,We],[-.83,.249,.262,-.047,We],[-.54,.231,.25,-.041,di],[-.5,.256,.29,-.028,te],[-.455,.27,.3,-.029,We],[-.322,.286,.29,-.015,ze],[-.29,.199,.185,0,p],[.084,.185,.175,0]]),R.part("round",We,0,-1.525,.146,.222,.215,.455),R.part("round",ze,0,-1.672,.148,.235,.108,.476),R.part("box",te,N*.196,-1.251,0,.046,.122,.18);for(let $=0;$<4;$++){let it=-.62-.139*$;R.bar(di,[N*.103,it,.19],[-N*.103,it-.117,.196],.026)}let I=C(b,e,N*.285,3.38,0);I.rotation.z=N*.034,s.push(I),a.push(C(R,I,0,-1.61,.065)),S(P,[[-1.14,.16,.181,0,ln],[-1.025,.193,.194,0,ze],[-.94,.196,.208,0,ln],[-.89,.23,.23,0,p],[-.54,.211,.216,0,ln],[-.28,.279,.285,0,p],[0,.25,.25,0,p],[.16,.1,.13,0]]),S(V,[[-1.063,.127,.16,0,We],[-.824,.123,.153,0,te],[-.793,.14,.165,0,Os],[-.439,.211,.203,0,te],[-.398,.22,.209,0,We],[-.293,.227,.224,0,p],[-.244,.174,.17,0,ln],[.097,.183,.172,0]]);for(let $=0;$<3;$++)V.part("ball",Sn,N*.18,-.467-.11*$,.042,.04,.046,.045);V.part("round",We,0,-1.01,0,.146,.203,.194),V.part("ball",te,N*.138,-.989,0,.042,.103,.104);for(let $=0;$<4;$++){let it=.13-.083*$;V.bar(u,[0,-1.102,it],[-N*.056,-1.303+.024*Math.abs($-1),it+.024],.044)}V.bar(u,[-N*.076,-.953,.126],[-N*.123,-1.114,.191],.069);let Z=C(P,n,N*.763,4.332,0);Z.rotation.z=N*.113,r.push(Z),o.push(C(V,Z,0,-1.012,0))}S(l,[[2.79,.65,.48,0,w],[2.96,.662,.5,0,y],[3.15,.6,.48,0,We],[3.38,.6,.46,0,te],[3.42,.56,.44,0]]),l.part("box",te,.05,3.265,.5,.48,.27,.084),l.part("box",We,.05,3.265,.56,.31,.132,.06),l.bar(We,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",We,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",di,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",te,.61,3.06,-.61,.076,.08,.053),S(l,[[4.27,.49,.51,0,w],[4.47,.74,.62,0,y],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,w],[4.71,.25,.24,0]]),l.part("ball",y,.46,4.57,-.49,.3,.28,.27),l.part("ball",p,-.26,4.48,.59,.26,.245,.13),Po(l,(N,b)=>[N-.26,b+4.48,.74],.225);let E=N=>[-.87+.96*N,2.68+1.096*N,-.565-.057*N];for(let[N,b,R,P]of[[0,1,.169,We],[0,.1,.192,te],[.8,.85,.19,te],[.92,1,.192,te],[1,1.11,.131,_],[1.11,1.16,.132,Sn]])l.bar(P,E(N),E(b),R);l.part("ball",y,-.435,3.16,-.725,.111,.109,.05);for(let N=0;N<16;N++){let b=N/15;l.part("ball",N%2?te:Sn,.16+.51*b,3.211-.142*ie(Ce*b)+.322*b,.51-.263*b*b,.043,.038,.05)}l.part("round",T,.396,3.106,.48,.061,.116,.065);let M=C(l,n,0,0,0);S(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,u],[.41,.638,.568,.16,u],[.8,.765,.702,.07,u],[1.19,.739,.72,.02,u],[1.5,.55,.5,0,m],[1.66,0,0,0]],16),c.part("round",m,0,.964,-.191,.84,.911,.78);let A=(N,b,R=0)=>[N,b,.783-.58*N*N+R];for(let N of[-1,1]){let V=function(I,Z,$,it,ut,gt){let B=Q=>R(I+Ge(Q)*$,Z+ie(Q)*it,ut);for(let Q=0;Q<14;Q++)h.tri(R(I,Z,ut+.012),B(Q*qn/14),B((Q+1)*qn/14),gt)};c.part("ball",u,N*.716,.61,.047,.15,.215,.15),c.part("ball",te,N*.79,.437,.12,.088,.096,.086),c.part("cliff",T,N*.79,.28,.12,.065,.21,.072);let b=(I,Z,$=0)=>A(N*I,Z,$),R=(I,Z,$=0)=>b(I,Z,$+.021),P=(I,Z,$=0)=>R(.108+.417*I,.066*I-.035+(Z?.145:-.117)*ie(Ce*I)**.68,$);for(let I=0;I<10;I++){let Z=I/10,$=(I+1)/10;De(h,P(Z,0),P($,0),P($,1),P(Z,1),"#fff9eb");let it=ut=>{let gt=P(ut,1,.083);return gt[1]+=.022+.038*ut,gt};De(h,P(Z,1,.082),P($,1,.082),it($),it(Z),ze)}V(.301,.005,.131,.15,.016,ze),V(.301,-.009,.111,.117,.032,"#007483"),V(.301,-.051,.097,.067,.048,T),V(.301,.034,.062,.094,.061,ze),V(.3-N*.061,.07,.041,.045,.097,"#fffff5"),V(.348,-.063,.021,.02,.087,Sn),h.tri(R(.399,.13,.082),R(.472,.067,.08),R(.599,.142,.051),ze),h.tri(R(.429,.119,.083),R(.508,.059,.081),R(.557,.179,.049),ze),c.tri(b(.101,.969,.014),b(.432,1.065,.013),b(.285,.969,.025),m),c.tri(b(.285,.969,.025),b(.432,1.065,.013),b(.592,1.02,.003),m);for(let I=0;I<3;I++){let Z=.38+I*.056;c.tri(b(Z,.569,.01),b(Z+.029,.616,.011),b(Z+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let N=0;N<8;N++){let b=(I,Z)=>A(.357*I-.174,.365+.063*(2*I-1)**2+.023*I-(1-I)*I*Z,-.024),R=N/8,P=(N+1)/8;De(c,b(R,0),b(P,0),b(P,.302),b(R,.302),"#7f283d");let V=I=>{let Z=b(I,.138);return Z[2]+=.014,Z};c.tri(b(R,0),b(P,0),V((R+P)/2),_)}function O(N,b,R,P,V,I){let[Z,$,it]=N,ut=[Z+(b[0]-Z)*.39+P,$+(b[1]-$)*.42,it+(b[2]-it)*.39+V],gt=Y=>[ut[0]+Y*R*V/.22,ut[1],ut[2]-Y*R*P/.22],B=gt(-1),Q=gt(1),j=[ut[0]+P*.43,ut[1],ut[2]+V*.43];c.tri(N,B,j,I),c.tri(N,j,Q,m),c.tri(B,b,j,m),c.tri(j,b,Q,I),c.tri(B,N,Q,m),c.tri(B,Q,b,m);let ot=Y=>j.map((Ut,St)=>Ut+(b[St]-Ut)*Y+(St===0?P:St===2?V:0)*.046);c.tri(B,ot(.06),ot(.19),x)}for(let N=-5;N<=5;N++){let b=Ce+N*.324;O([.68*ie(b),1.42,.67*Ge(b)-.13],[1.02*ie(b+.19),.13+.23*Ge(N*2),1.05*Ge(b+.19)-.09],.251,.213*ie(b),.213*Ge(b),N%3?g:x)}for(let[N,b,R]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])O([N,1.61,.51],[b,R,.86-.88*b*b],.191,.05,.226,g);S(c,[[1.37,.92,.85,0,w],[1.64,.918,.86,0,y],[1.75,.89,.847,0,p],[2.05,.808,.741,0,ze],[2.16,.04,.04,0]],14);let D=(N,b,R=0)=>{let P=.5+.5*Ge(3*N),V=.73+b*(.94-.47*P);return[V*ie(N),1.371+R+.585*b*b*P+.117*ie(N),V*Ge(N)]};for(let N=0;N<30;N++){let b=qn*N/30,R=qn*(N+1)/30;for(let P of[.5,1])De(c,D(b,P-.5),D(R,P-.5),D(R,P),D(b,P),P<1?ln:ze);De(c,D(b,1),D(R,1),D(R,1,.08),D(b,1,.08),te)}for(let N of[-1,1]){let b=N<0?-1.018:1.209;c.part("round",v,0,1.864,b,.369,.345,.112),Po(c,(R,P)=>[R,1.864+P,b+N*.128],.348)}for(let N=0;N<30;N++){let b=N*qn/30,R=(N+1)*qn/30;De(c,D(b,.851,.028),D(R,.851,.028),D(R,.906,.028),D(b,.906,.028),y),N%2===0&&c.tri(D(b,.85,.031),D(R,.85,.031),D((b+R)/2,.72,.031),te)}let U=(N,b)=>[-.69-1.89*N+.206*ie(N*Ce)+b,1.626+3.19*N-1.97*N*N+b*.887,-.476+.273*ie(N*Ce)];for(let N=0;N<16;N++){let b=N/16,R=(N+1)/16;c.bar(Sn,U(b,0),U(R,0),.025);for(let P of[-1,1]){let V=.393*P*ie(b*Ce),I=.393*P*ie(R*Ce);De(c,U(b,0),U(R,0),U(R,I),U(b,N%3?V:V*.39),N>12?_:P<0?v:T),c.tri(U(b,.16*V),U(R,I),U(R,.71*I),P<0?T:_)}}for(let N=0;N<10;N++){let b=(V,I)=>[-.89-1.47*V+.28*ie(Ce*V)+I*.4,1.72+.52*V+.44*ie(Ce*V)+I,-.66-.39*V],R=N/10,P=(N+1)/10;De(c,b(R,0),b(P,0),b(P,.22*ie(Ce*P)),b(R,.22*ie(Ce*R)),N>7?Sn:y),c.tri(b(R,0),b(P,0),b(P,-.14*ie(Ce*P)),te)}for(let N of[-1,1])for(let b=0;b<4;b++){let R=b*.091;O([N*(.578+R),1.369,.463-R],[N*(.622+R),.496-b*.136,.521-R],.136,N*.064,.12,g)}let H=C(c,M,0,4.718,0),k=C(h,H,0,.768,0);H.scale.set(.717,.722,.721);for(let N of[-1,1]){let b=(P,V)=>[N*(.057+P*(.581+.58*V)+V*.17),2.965-V*(1.59-.36*P),-.59-.54*V+P*P*.616];for(let P=0;P<6;P++){let V=P/6,I=(P+1)/6;for(let[Z,$,it]of[[0,.69,p],[.69,.889,v],[.889,.942,te],[.942,1,ze]])De(f,b(V,Z),b(I,Z),b(I,$),b(V,$),it);f.tri(b(V,.69),b(I,.69),b((V+I)/2,.852),T)}let R=(P,V)=>[.46+P*(N===1?2.44:.85),4.558-.82*P+.16*ie(P*7)+V*(1-P*.36)-(N<0?.47*P:0),-.59-P*(N===1?2.4:2.93)];for(let P=0;P<14;P++){let V=P/14,I=(P+1)/14;De(f,R(V,-.26),R(V,.26),R(I,.26),R(I,-.26),P===12?te:N===1?y:w),De(f,R(V,.26),R(V,.31),R(I,.31),R(I,.26),P===12?_:"#ff7151")}}let q=(N,b,R=0)=>[-.655+N*.934-b*(1.32-.61*N)+.13*ie(b*Ce),4.547-b*(2.77-.63*N+.162*Ge(N*6*Ce))-.145*N,-.633-b*(1.61+.22*ie(N*Ce))+.094*Ge(N*6*Ce)*b-R];for(let N=0;N<18;N++){let b=N/18,R=(N+1)/18,P=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let V=1;V<P.length;V++){let I=P[V-1],Z=P[V],$=[p,ln,v][N%3];De(f,q(b,I),q(R,I),q(R,Z),q(b,Z),N===0||N===17?te:V<5?$:V===5?Os:V===6?T:V===7?te:ze)}N%3===0&&f.tri(q(b,.865,.018),q(R,.865,.018),q((b+R)/2,.574,.018),Sn)}Po(f,(N,b)=>q(.49+.71*N,.424-.37*b,.088),.44),vf(n,f,!1);let F=n.userData.tick;return e.userData.tick=(N,b,R)=>{if(!e.visible)return;F(N,b),k.scale.y=1-.972*Math.max(0,1-Math.abs(N%4.38-3.91)*12),H.rotation.y=(b?.036:.164)*ie(N*1.42),H.rotation.z=.039*ie(N*1.32)+(b?.045*s[0].rotation.x:0),H.rotation.x=b?.038*ie(N*9):.047*ie(N*1.84),M.position.y=.029*ie(N*2.55);let P=b?R===void 0?s[0].rotation.x/.69:ie(R):0,V=.69*Math.abs(P),I=Math.min(1,Math.max(0,(V-.28)/.22)),Z=1.61*(1-Ge(V))+1.67*(1-Ge(.31*V))+.046*V+.19*Math.abs(P)*I;n.position.y=.54-Z;for(let $=0;$<2;$++){let it=.69*($?-P:P);s[$].position.y=3.38-Z,a[$].rotation.x=it<0?-it*.69:it*.36,o[$].rotation.x=-.186-(b?.31*Math.max(0,-r[$].rotation.x):.032*ie(N*1.93+$))}},{group:e,legs:s,arms:r}}function bf(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,f,u)=>{let[d,m,g]=s[h];return[f*m*(.62+u*.38),-1.3+u*(g+1.3),d]},a=[We,di,We,di,te,ln,ln,te];for(let h=0;h<s.length;h++){for(let f of[-1,1])if(h){for(let d=0;d<8;d++)De(n,r(h-1,f,d/8),r(h,f,d/8),r(h,f,(d+1)/8),r(h-1,f,(d+1)/8),a[d]);let u=(d,m)=>{let g=r(d,f,1);return g[1]+=m,g};n.bar(ln,u(h-1,0),u(h-1,1.02),.127),n.bar(di,u(h-1,1),u(h,1),.145),n.bar(te,u(h-1,.5),u(h,.5),.053)}if(h)De(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let f=0;f<8;f++)De(n,r(0,-1,f/8),r(0,1,f/8),r(0,1,(f+1)/8),r(0,-1,(f+1)/8),a[f])}n.part("box",ln,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",te,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",Os,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let f of[.88,1.71])n.part("box",Sn,h*f,4.04,-8.59,.67,1.21,.12),n.part("box",te,h*f,4.03,-8.68,.78,.093,.08),n.part("box",Sn,h*2.36,4.05,-7+1.57*(f-1.3),.09,1.14,.84);n.part("box",te,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",We,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",ze,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(te,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let f=1;f<6;f++){let[u,d,m]=r(f,h,.75);n.part("round",te,u,d,m,.16,.29,.29),n.part("round",ze,u+h*.09,d,m,.14,.2,.2)}}n.part("round",Os,0,2.36,-8.77,.96,.98,.15),Po(n,(h,f)=>[h,2.36+f,-8.97],.95),n.bar(di,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",te,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",ze,h*.67,5.56,11.32,.18,.24,.25);for(let f=0;f<3;f++)n.tri([h*.41,5.5,10.31],[h*(2.94-f*.54),7.3-.47*f,8.56-f*.44],[h*.48,4.79,10.45-f*.4],f%2?te:Sn)}n.part("cylinder",We,0,9.62,0,.25,16.8,.25),n.bar(di,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(We,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(te,[h*5,14.41,0],[0,16.57,0],.071);for(let f=0;f<8;f++){let u=f/8,d=(f+1)/8,m=p=>[h*3.37*p,15.75-p*13.35,4.86*p],g=m(u),x=m(d);n.bar(ze,g,x,.061),n.tri(g,x,[g[0]+h*.44,g[1]-.9,g[2]-.99],f%2?te:el)}}let o=(h,f,u=0)=>[h,f,.36+2.34*ie((f-5.44)*Ce/9)-u];for(let h=0;h<18;h++){let f=5.44+.5*h;for(let[u,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let m=h===1||h===16?te:h===0||h===17||u!==-4.21?Os:og;De(n,o(u,f),o(d,f),o(d,f+.5),o(u,f+.5),m)}}let l=(h,f)=>o(f*ie(h),9.95+Ge(h)*f,.112);for(let h=0;h<32;h++){let f=qn*h/32,u=qn*(h+1)/32;De(n,l(f,2.09),l(u,2.09),l(u,2.44),l(f,2.44),el)}for(let h=0;h<8;h++){let f=h*Ce/4;for(let u of[-1,1]){let d=(x,p)=>o(x*ie(f)+p*Ge(f),9.95+x*Ge(f)-p*ie(f),.26),m=h%2?1.99:3.31,g=u<0?ln:Os;n.tri(d(0,0),d(.79,u*.49),d(.79,0),g),De(n,d(.79,0),d(.79,u*.49),d(.5*m+.395,u*.245),d(.5*m+.395,0),g),n.tri(d(.5*m+.395,u*.245),d(.5*m+.395,0),d(m,0),g)}}n.part("ball",te,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let f=h/10,u=f+.1,d=(m,g)=>[-6*m,16.63+g*(.95-.32*m)+.16*ie(5*m),0];De(c,d(f,-1),d(u,-1),d(u,1),d(f,1),h===2?te:el)}return vf(e,c,!0),e}function Do(i,t,e,n,s,r,a){let[o,l,c,h,f]=Un(t),u=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let v of[-1,1])for(let T of[-1,1])d.push([v*24,T*24,T>0?Math.PI:0]),(!u||v===T)&&d.push([v*51,T*(22+4*r()),T>0?Math.PI:0]),!u&&r()>.28&&d.push([v*(22+4*r()),T*51,-v*Math.PI/2]);let m=t.sites.find(v=>v.x===e&&v.z===n&&["port","town"].includes(v.kind)),g=Mf(t);if(m)ag(i,t,e,n,s,a,m);else if(g>.42)for(let v of[-1,1])for(let T of[-1,1]){let y=e+v*50,w=n+T*49;(g>.79||v===T)&&roadDistance(t,y,w)>16&&coastDistance(t,y,w)>30&&d.push([v*50,T*49,T>0?Math.PI:0])}let x=(t.style+Math.floor(r()*d.length))%d.length;for(let[v,[T,y,w]]of d.entries()){let _=e+T,S=n+y,C=v===x?1.05:.87+.13*r();cn(i,t,_,s(_,S),S,w,C,a,v===x),i.blocks.push([_,S,C*10.6+.6])}if(!a)return;let p=Us(t)==="giant"?6:0;m&&Kh(i,t,e,n,s,u);for(let v of[-1,1]){let T=n+v*35,y=s(e,T);for(let _ of[-1,1]){let S=e+13*_,C=s(S,T);i.part("cylinder",l,S,C+7+p/2,T,.45,16+p,.45),i.part("ball",f,S,C+15+p,T,.9,1.41,.9),i.part("roof",c,S,C+16.5+p,T,1.72,1.5,1.72),i.blocks.push([S,T,1.25])}if(u)continue;let w=(_,S=0)=>[e-13+_*26,y+14+p-7*_*(1-_)-S,T+.18*S];for(let _=0;_<10;_++)i.bar(l,w(_/10),w((_+1)/10),.1),i.tri(w((_+.1)/10),w((_+.9)/10),w((_+.5)/10,2.7),[h,o,f][_%3])}}function Mf(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function ag(i,t,e,n,s,r,a){let o=a.kind==="town",l=Mf(t),c=Math.round((o?32:17)*l),h=[];for(let m of[1,-1])for(let g of[-1,1])h.push([51*m,51*g,g>0?Math.PI:0]);for(let m=0;m<(o?3:2);m++){let g=78+m*26;for(let x of[0,1])for(let p of[-1,1])for(let v of[-1,1])!o&&x===1||h.push(x?[v*24,p*g,v*-Math.PI/2]:[p*g,v*24,v>0?Math.PI:0])}if(o)for(let m of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])h.push([g*m,x*51,x>0?Math.PI:0],[x*51,g*m,-x*Math.PI/2]);let f=0,u=[0,0,0,0],d=new Map;for(let[m,g,x]of h){if(f>=c)break;let p=e+m,v=n+g;if(coastDistance(t,p,v)<32||roadDistance(t,p,v)<17||t.sites.some(S=>S!==a&&Math.hypot(p-S.x,v-S.z)<(S.kind==="capital"?294:180)))continue;let T=s(p,v);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,C])=>Math.abs(T-s(p+S,v+C))>2.7))continue;let y=.81+.12*Math.abs(Math.sin(p*71+v));cn(i,t,p,T,v,x,y,r),i.blocks.push([p,v,10.6*y+.6]),f++;let w=Math.abs(m)>Math.abs(g)?m:g,_=(w===m?0:2)+(w>0?1:0);if(u[_]=Math.max(u[_],Math.abs(w)),r&&Math.min(Math.abs(m),Math.abs(g))===51){let S=Math.abs(m)>=Math.abs(g)?0:1,C=S+","+Math.sign(m)+","+Math.sign(g),E=S?g:m;d.set(C,{axis:S,along:E,side:Math.sign(S?m:g)})}}for(let{axis:m,along:g,side:x}of d.values()){let p=(v,T)=>{let y=Math.sign(g)*v,w=x*37.5+T,_=e+(m?w:y),S=n+(m?y:w);return[_,s(_,S)+.17,S]};for(let v=5;v<Math.abs(g);v+=4){let T=p(v,-1.8),y=p(v,1.8),w=p(v+4,1.8),_=p(v+4,-1.8);i.tri(T,y,w,"#ab885f"),i.tri(T,w,_,"#ab885f")}}r&&u.forEach((m,g)=>{let x=(p,v)=>{let T=g%2?p:-p,y=e+(g<2?T:v),w=n+(g<2?v:T);return[y,s(y,w)+.14,w]};for(let p=65;p<m;p+=4){let v=x(p,-5),T=x(p,5),y=x(p+4,5),w=x(p+4,-5),_=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(v,T,y,_),i.tri(y,w,v,_)}})}function Sf(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=Un(t);for(let f=0;f<e.n;f++)for(let u of[-1,1]){let[d,m]=e.point(36+f*e.step,u*22),g=.78+.12*Math.abs(Math.sin(d+m));if(cn(i,t,d,n(d,m),m,r-u*Math.PI/2,g,s,f===e.n-1&&u===1),i.blocks.push([d,m,10.6*g+.6]),!s)continue;let x=36+f*e.step,p=(_,S)=>{let[C,E]=e.point(x+_,u*S);return[C,n(C,E)+.13,E]},v=p(-2,4),T=p(2,4),y=p(2,16),w=p(-2,16);if(i.tri(v,T,y,"#b79064"),i.tri(v,y,w,"#b79064"),f===0||f===e.n-1){let[_,S,C]=p(-7,8);i.part("cylinder",o,_,S+3,C,.22,6,.22),i.part("ball",h,_,S+6,C,.81,1,.81),i.part("roof",l,_,S+7,C,1,.7,1)}}}function wf(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:f,min:u}=Math,d=2*h,m=s(e,n),g="#f4b23c",x="#ffe985",p="#a05b33",v="#ffeecc",T="#233856",y="#1e8a97",[w,_,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[T,y,"#f97889"],C=(b,R,P)=>[e+b,m+R,n+P],E=(b,R,P,V,I,Z,$,it,ut=0)=>i.part(b,R,...C(P,V,I),Z,$,it,ut),M=(b,R,P)=>i.blocks.push([e+b,n+R,P]),A=(b,R)=>s(e+b,n+R)-m,O=(b,R,P,V,I,Z=I,$=I)=>E(a?"round":"ball",b,R,P,V,I,Z,$),D=(b,R,P,V=3)=>E("cylinder",b,0,R,0,P,V,P),U=(b,R,P,V,I,Z,$,it=0)=>E("box",b,R,P,V,I,Z,$,it),H=(b,R,P,V)=>i.bar(b,C(...R),C(...P),V),k=(b,R,P,V)=>i.tri(C(...R),C(...P),C(...V),b);function q(b,R,P,V,I){let Z=u(A(R,P)-6,V-3);E("cliff",b,R,(V+Z)/2,P,I,V-Z,I),M(R,P,I+.9)}function F(b,R,P,V,I=0,Z=0,$=0,it=d){let ut=a?32:12,gt=a?6:3;function B(Q,j){let ot=$+(it-$)*Q/ut,Y=d*j/gt,Ut=P+V*c(Y),St=c(ot)*Ut,xt=l(ot)*Ut,ft=l(Y)*V,Tt=xt*c(Z)-ft*l(Z),bt=xt*l(Z)+ft*c(Z);return[St*c(I)-bt*l(I),R+Tt,St*l(I)+bt*c(I)]}for(let Q=0;Q<ut;Q++)for(let j=0;j<gt;j++){let ot=B(Q,j),Y=B(Q+1,j+1);k(b,ot,B(Q,j+1),Y),k(b,ot,Y,B(Q+1,j))}}function N(b,R,P,V,I,Z,$){k(Z,b,R,I),k(Z,R,V,I),k($,b,I,P),k($,I,V,P)}switch(o){case"orrery":{q(w,0,0,25,19),D(g,24,20),D(y,29,14,7),O(x,0,82,0,18);for(let b=0;b<3;b++){let R=30+11*b,P=.5*b+.07*t.style,V=b===1?-.8:.39+b*.42;if(F(b===1?_:g,82,R,1.8,P,V),O(b===2?S:_,R*c(P),82,R*l(P),5+b),a){O(v,-R*c(P),82,-R*l(P),3);for(let I=0;I<12;I++){let Z=I*d/12;E("ball",b===0?x:g,c(Z)*R*c(P)-l(Z)*R*l(V)*l(P),82+l(Z)*R*c(V),c(Z)*R*l(P)+l(Z)*R*l(V)*c(P),2,2,2)}}}if(a)for(let b=0;b<8;b++){let R=c(b*h/4)*46,P=l(b*h/4)*46;q(w,R,P,18,4),E("cone",g,R,24,P,5,14,5),O(x,R,32,P,1.8)}break}case"fossil":{for(let b=0;b<8;b++){let R=-49+13*b,P=l(b*.65)*7,V=.68+.44*l(b*.45),I=A(P,R);O(v,P,I+36*V,R,5*V,5*V,10);for(let Z of[-1,1]){let $=P+22*Z*V,it=A($,R);M($,R,3.1);let ut=[$,it-3,R],gt=[P+Z*28*V,I+21*V,R],B=[P,I+36*V,R];a?(H("#e9cd9d",ut,gt,2.65*V),H(v,gt,B,3.3*V),E("ball",v,...gt,4*V,4*V,4*V),E("cone",v,P+4*Z,I+42*V,R,3,15*V,3)):(k(v,ut,gt,[$-5*Z,I+19*V,R+3]),k(v,gt,B,[$-5*Z,I+19*V,R+3]))}}O(v,-5,25,52,20,19,17),O("#dbb980",-5,16,64,11,9,13),M(-5,55,17);for(let b of[-1,1])if(O(T,-5+b*10,26,64,6,7,6),H(v,[-5+11*b,35,49],[-5+19*b,62,29],4.5),a)for(let R=0;R<5;R++)E("cone",v,-5+9*b,10,52+R*4,2,9,2);break}case"falls":{let b=["#445c74","#617f83","#526573"];for(let R=-3;R<=3;R++){let P=R*17,V=-30+R*R*3,I=108-R*R*8+l(R*4)*10;if(q(b[(R+3)%3],P,V,I,19),E("cliff","#69af47",P,I,V,16,5,15),a)for(let Z=0;Z<7;Z++){let $=Z*d/7,it=P+12*c($),ut=V+12*l($);E("ball",Z%2?"#408146":"#91c940",it,I+3,ut,6,6,6),R&&H("#377c4a",[it,I,ut],[it+2,I-23*r(),ut+5],1)}}for(let[R,P,V]of[[109,-14,8],[69,-1,15],[34,10,20]]){let I=R>90?68:R>40?33:2;if(I>2&&(U("#416273",0,I/2,P-4,V*2+11,I,28),M(0,P,15)),U("#4bbad8",0,(R+I)/2,P,V*2,R-I,6),a)for(let Z=-5;Z<=5;Z++){let $=Z*V*.2;U(Z%2?"#85ecfa":"#b9fbff",$,(R+I)/2,P+3.2,.5+r(),R-I,.8),E("ball","#e4ffff",$,I+1,P+5,4,r()*6+1,5)}}E("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let b of[-1,1])if(q(w,18*b,0,28,11),H(g,[b*18,21,0],[b*48,81,0],6),H(x,[b*48,81,0],[b*30,108,0],5),O(_,b*30,108,0,8),a)for(let R=1;R<7;R++){let P=35+R*7,V=b*(25+R*3.5);N([V,P,0],[V+10*b,P+14,1],[V+7*b,P,0],[V+18*b,P+20,0],[V+9*b,P+6,3],v,S)}if(U(p,0,86,0,88,5,6),U(g,0,22,0,47,10,11),a)for(let b=-8;b<=8;b++){let R=b*4;H(x,[R,22+f(0,Math.abs(R)-17)*2,0],[R,89,0],.44),E("ball",_,R,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let b=o==="icegate",R=b?"#70bfdc":"#cea279",P=b?"#d5ffff":"#f9dca1";F(R,40,39,7,0,0,0,h),F(P,40,45,2,0,0,0,h);for(let V of[-1,1])if(q(R,39*V,0,43,10),U(P,39*V,40,0,22,5,23),q(R,58*V,-14,60,8),E("cone",P,58*V,77,-14,9,35,9),a)for(let I=0;I<7;I++){let Z=V*(24+I*5),$=15+I*3,it=A(Z,$)+8+r()*37;q(R,Z,$,it,4),E(b?"cone":"box",P,Z,it+2,$,7,b?25:5,7),b||E("ball","#699755",Z,it+6,$,5,2,5)}if(b){F("#affaff",49,16,1.6);for(let V=0;V<6;V++)H(v,[0,49,0],[c(V*h/3)*19,49+l(V*h/3)*19,0],1.4)}else if(O(x,0,80,0,10),F(g,80,15,2),a)for(let V=0;V<11;V++){let I=V*h/10;H(g,[c(I)*16,80+l(I)*16,0],[c(I)*28,80+l(I)*28,0],1.6)}break}case"orchid":case"lotus":{let b=o==="orchid",R=b?88:24;q("#317953",0,0,R,b?7:13);for(let P=0;P<18;P++){let V=P*2.4,I=P%3,Z=63-I*15,$=R-16+I*9,it=(ut,gt,B)=>[ut*c(V+B),gt,ut*l(V+B)];if(N([0,$,0],it(Z*.66,$+10,-.48),it(Z*.66,$+10,.48),it(Z,$+18+I*11,0),it(Z*.64,$+3,0),I===0?"#429b69":S,I===0?"#207052":I===1?"#d24b86":v),a&&I!==0){let ut=it(12+r()*9,R+20+r()*14,0);H(g,[0,R,0],ut,.82),O(x,...ut,2.6)}if(b&&I===0){let ut=it(45,$+10,0),gt=it(45,$-23,0);H("#68a558",ut,gt,.9),O(_,...gt,4,8,4)}}O(g,0,R+5,0,15,12,15),O(x,0,R+23,0,9,14,9);break}case"windmill":{q(v,0,0,72,21),D(w,71,21),E("cone",_,0,84,0,22,28,22),D(g,46,23,4),O(g,0,99,0,3),O(p,0,62,22,6);let b=i.rotor=new i.constructor;for(let R=0;R<4;R++){let P=R*h/2+.4+t.style*.22,V=(I,Z)=>[I*c(P)-Z*l(P),I*l(P)+Z*c(P),0];b.bar(p,V(1,0),V(52,0),1.6);for(let I=0;I<6;I++){let Z=10+7*I,$=I===4?S:v;b.tri(V(Z,0),V(Z+7,0),V(Z,12),$),b.tri(V(Z+7,0),V(Z+7,12),V(Z,12),$),a&&b.bar(g,V(Z,0),V(Z,12),.4)}}if(a)for(let R=0;R<16;R++){let P=R*h/8;U(w,l(P)*18,56,c(P)*18,4,7,1,P),U(x,l(P)*18.6,56,c(P)*18.6,2,5,1,P),E("cylinder",p,l(P)*22,49,c(P)*22,.52,6,.52)}break}case"forge":{q("#582c3a",0,0,32,28),D("#fa5825",32,29),U(T,0,42,0,61,18,29),U("#713944",0,51,0,65,3,32);for(let b of[-1,1])k(T,[30*b,35,15],[30*b,52,15],[54*b,52,0]),k(T,[30*b,35,-15],[30*b,52,-15],[54*b,52,0]),k("#fb8447",[30*b,52,15],[30*b,52,-15],[54*b,52,0]),q("#532b3e",b*43,-22,68,11),E("cone","#ff6c24",43*b,83,-22,8,38,8);if(U("#441c36",0,71,0,26,28,27),U(g,0,72,0,28,9,29),H(p,[0,77,0],[45,119,0],5),O(g,45,119,0,7),a)for(let b=0;b<42;b++){let R=r()*d,P=23+r()*32;E("ball",b%2?x:"#ff6827",c(R)*P,30+r()*47,l(R)*P,1.5,2.4,1.5)}break}case"nautilus":{q("#ed8564",0,0,27,21);let b=a?56:19;for(let R=0;R<b;R++){let P=R/b,V=-P*2.22*d,I=6+42*P*P,Z=6+19*P,$=c(V)*I,it=54+l(V)*I;O(R%2?v:S,$,it,0,Z,Z,Z*1.19),a&&R%4===0&&H(g,[$,it,0],[$+c(V)*Z*1.4,it+l(V)*Z*1.4,0],2)}if(O("#dcffff",0,54,14,10),a)for(let R=0;R<14;R++){let P=R*d/14,V=c(P)*43,I=l(P)*31;O(R%2?_:"#ffa080",V,A(V,I)+1,I,6,6+r()*11,5)}break}case"kites":{for(let b=-1;b<=1;b++){let R=b*19,P=b*33,V=115-b*b*37+b*7,I=b===0?S:b===1?_:y;q(p,R-21,P,V,2.6),O(g,R-21,V,P,4),O(I,R+9,V-8,P,24,11,10);for(let Z of[-1,1])if(k(I,[R+20,V-8,P],[R+49,V-8+Z*18,P],[R+39,V-8,P+3]),k(g,[R+6,V-8,P+Z*7],[R+18,V-11,P+Z*6],[R+24,V-16,P+Z*18]),O(v,R-4,V-6,P+Z*8,4),O(T,R-5,V-6,P+Z*10,2.5),a)for(let $=0;$<5;$++)H($%2?v:g,[R+7+$*4,V-2,P+Z*6],[R+4+$*4,V-9,P+Z*9],1);a&&H(g,[R-21,V,P],[R-14,V-8,P],.7)}break}case"hourglass":{q(w,0,0,12,33),D(g,13,36),D(w,100,36,7),D(g,96,36);let b=a?30:10;for(let R=0;R<b;R++){let P=R*d/b,V=(R+1)*d/b;k(R%2?"#ffbe53":x,[0,51,0],[c(P)*26,94,l(P)*26],[c(V)*26,94,l(V)*26]),a&&E("ball",g,c(P)*32,104,l(P)*32,2,4,2)}E("cone",g,0,27,0,27,30,27),H(x,[0,37,0],[0,56,0],1.5);for(let R=0;R<6;R++){let P=R*d/6;H(p,[c(P)*31,12,l(P)*31],[c(P)*31,102,l(P)*31],3.5),O(_,c(P)*31,108,l(P)*31,5)}E("cone",w,0,110,0,25,15,25),O(x,0,120,0,5);break}case"moth":{q(w,0,0,44,9),O(T,0,62,0,7,29,7),O(g,0,87,0,9);for(let b of[-1,1]){H(g,[0,85,0],[b*16,109,0],1.3),O(x,b*16,109,0,3);for(let R of[-1,1]){let P=(I,Z,$)=>[b*I,66+R*Z,$],V=51+17*R;if(N(P(0,0,0),P(25,55,-5),P(V,6,-7),P(V,49,-15),P(V*.66,20,9),w,_),N(P(8,5,2),P(27,43,1),P(V-8,10,0),P(V-3,41,-10),P(V*.66,20,11),S,g),O(w,...P(V*.66,20,12),9,10,4),O(_,...P(V*.66,20,15),6,7,3),a)for(let I=0;I<6;I++)E("ball",x,...P(V*I/8,7*I,-1),2,2,2)}}break}}}var{sin:lt,cos:yt,sqrt:Cf,hypot:Jn,atan2:Ax,pow:Tf,abs:Xt,max:Le,min:wn,PI:Ye}=Math,Re=2*Ye,Ji=(...i)=>new tt(...i),Zn=i=>new Wt(i),cg={box:new Gi,ball:new ar(1,0),round:new ar(1,1),cylinder:new Rs(1,1,1,10),cone:new or(1,1,9),roof:new or(1,1,4,1,!1,Ye/4),cliff:new Rs(.79,1,1,8)},Bs=new go({vertexColors:!0,flatShading:!0,side:In}),pr=Bs.clone();pr.flatShading=!1;var Fo={value:0},Zi=Bs.clone(),cl={value:Ji()};Zi.onBeforeCompile=i=>{i.uniforms.focus=cl,i.uniforms.brushMap=mr,i.uniforms.clock=Fo,i.vertexShader=`varying vec3 surface;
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
 `)};function lg(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,f=r*c/256,u=Math.floor(h),d=Math.floor(f),m=(T,y)=>n[(T+c)%c+(y+c)%c*256+l*64],g=h-u,x=f-d,p=g*g*(3-2*g),v=x*x*(3-2*x);t[o+l]=255*((1-v)*((1-p)*m(u,d)+p*m(u+1,d))+v*((1-p)*m(u,d+1)+p*m(u+1,d+1)))}}let s=new Es(t,256,256);return s.magFilter=bn,s.minFilter=si,s.wrapS=s.wrapT=Hi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var mr=lg(),Rf=Bs.clone();Rf.onBeforeCompile=i=>{Zi.onBeforeCompile(i),i.uniforms.grain=mr,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var If=new Es(new Uint8Array(4),1,1);If.needsUpdate=!0;pr.onBeforeCompile=function(i){i.uniforms.grain=mr,i.uniforms.routes={value:this.userData.routes||If},i.uniforms.cell={value:this.userData.cell||new Qt},i.uniforms.clock=Fo,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var Tn=new Ue,hg=Ji(0,1,0),Lo=Ji(),nl=new Map;function gn(i){return i.isColor?i:(nl.has(i)||nl.set(i,Zn(i)),nl.get(i))}var Me=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=gn(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=cg[t],f=h.index,u=h.attributes.position,d=gn(e);Tn.position.set(n,s,r),Tn.scale.set(a,o,l),typeof c=="number"?Tn.rotation.set(0,c,0):Tn.quaternion.copy(c),Tn.updateMatrix();let m=f?f.count:u.count;for(let g=0;g<m;g++)Lo.fromBufferAttribute(u,f?f.getX(g):g).applyMatrix4(Tn.matrix),this.push(Lo.x,Lo.y,Lo.z,d)}bar(t,e,n,s){let r=Ji(...n).sub(Ji(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new Hn().setFromUnitVectors(hg,r.normalize()))}finish(t=Bs){let e=new Be;e.setAttribute("position",new de(this.p,3)),e.setAttribute("color",new de(this.c,3)),this.sprays&&(e.setAttribute("uv",new Ke(of(this),2)),t=jc(t)),e.computeVertexNormals();let n=new Pe(e,t);return n.castShadow=n.receiveShadow=!0,n}},Zt=i=>(i=Le(0,wn(1,i)),i*i*(3-2*i)),No=384,Yn=12;function il(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=lt(1.4*s+lt(r*1.7))*yt(r-.7*lt(s)),o=lt(s*.47+r*.51)+yt(r*.68-s*.22)+a*.7,l=lt(.014*t+n)*yt(e*.012)+.5*yt(t*.022-e*.018),c=lt(.008*t+.003*e+n)+lt(e*.009+n),h=Zt((o+.3)*.49),f=Zt((Jn(t,e)-120)/410),u;switch(i.relief){case"grassland":u=27+20*lt(s*.69)+14*yt(r*.98)+9*a;break;case"estuary":u=8+11*h+4*c;break;case"badlands":u=164*Zt((o-.3)*2.2)+57*Zt((o-1.1)*3)+34*a;break;case"glacier":u=64*h+93*Zt((Xt(lt(s*.54+r*.26))-.5)*3);break;case"ravine":u=142*Zt(Xt(lt(.55*s+.25*lt(r)))*1.5)+26*a;break;case"kopjes":u=21*h+144*Zt((o-1.32)*2.7);break;case"cordillera":u=64*h+45*(Zt(o+1.2)+Zt(o+.2)+Zt(o-.8))+86*Xt(c);break;case"limestone":u=90*h+40*Zt((c-.4)*1.7);break;case"alpine":u=(i.type==="ridge"?640:360)*h*h+68*Xt(c);break;case"karst":u=240*Zt((o-.94)*1.9)+60*h+46*a;break;case"table":u=125*Zt((o+.58)*2.1)+98*Zt((o-1.12)*1.6);break;case"crater":u=260*Tf(Le(0,1-Xt(Jn(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":u=43*(Zt(o*2+2.3)+Zt(o*2+.3)+Zt(o*2-1.7))+21*a;break;case"lagoon":u=30*h+80*Zt(o-1.12);break;case"dunes":u=31*(1+lt(r*2.8+lt(2*s)))+86*h;break;default:u=130*h+42*a}let d=Mn(i,t,e),m=Xt(lt(s*1.63+a+.4*c));return u+=d.dark*(58*m*m-17+14*l)+d.red*92*Tf(m,6)+d.magic*(32+29*a+18*c),21+Le(0,u+12)*f+5*l+(i.type==="sky"?305:0)}function ll(i,t,e,n){if(n<0)return Le(-6,n*.16);let s=wn(i.type==="sky"?535:305,wn(i.w,i.h)*.59),r=il(i,t,e),a=0,o=0;for(let c of i.districts){if(Xt(c.x-t)>324||Xt(c.z-e)>324)continue;if(c.kind==="ward"){let u=t-c.x,d=e-c.z,m=Math.max(Math.abs(u*c.dz-d*c.dx),Math.abs(u*c.dx+d*c.dz)-c.end/2);if(m<145){c.level??=il(i,c.x,c.z);let g=Zt((145-m)/86);a*=Zt((m-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?Le(Xt(c.x-t),Xt(c.z-e)):Jn(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return wn(5,n*.1)+r*Zt((h-130)/194)*Zt((n-42)/305);r*=Zt((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=il(i,c.x,c.z));let f=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Zt((e-c.z-32)/10)-Zt((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let u=Xt(t-c.x),d=Xt(e-c.z),m=c.kind==="center",g=wn(i.w,i.h)<900,x=m?Le(u-(i.type==="canal"?185:160),d-191):c.kind==="farm"?Le(u,d)-96:Le(Le(u,d)-(g?76:150),wn(u,d)-73),p=Zt(1-x/(g?44:87))*Zt((n-8)/62);p>a&&(c.bench??=c.level*Zt((coastDistance(i,c.x,c.z)-42)/s),a=p,o=c.bench+f)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let u=Le(Xt(t-c.x)-73,Xt(e-c.z-54)-127),d=Zt(1-u/92)*Zt((n-8)/94);d>a&&(c.bench??=c.level*Zt((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+f-r)*Zt((324-h)/(c.kind==="capital"?110:155))}let l=r*Zt((n-42)/s);return wn(5,n*.126)+l+(o-l)*a}function Xe(i,t,e){let n=Math.floor(t/Yn)*Yn,s=Math.floor(e/Yn)*Yn,r=(t-n)/Yn,a=(e-s)/Yn,o=(h,f)=>ll(i,h,f,coastDistance(i,h,f)),l=o(n,s),c=o(n+Yn,s+Yn);return Le(.08,l*(1-Le(r,a))+c*wn(r,a)+Xt(r-a)*(r>a?o(n+Yn,s):o(n,s+Yn)))}function Uo(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Xe(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of fg)s!==i&&Xt(t-s.x)<1.25*s.w&&Xt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=Le(n,Xe(s,t-s.x,e-s.y)));return n}var fg=worlds.filter(i=>i.type==="ridge"),ug={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function dg(i,t,e,n){let s=n?32:8,r=s+1,a=No/s,o=t*No,l=e*No,c=[],h=[],f=[],u=[],[d,m,g]=ug[i.biome].map(gn),x=gn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new Wt,v=-10;for(let _=0;_<=s;_++)for(let S=0;S<=s;S++){let C=o+S*a,E=l+_*a,M=coastDistance(i,C,E),A=ll(i,C,E,M);v=Le(v,A);let O=.5+.27*lt(C*.013+i.id)*yt(E*.011)+.19*lt(C*.024-E*.018);p.copy(d).lerp(m,O).lerp(g,Zt((A-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(gn("#e8faff"),Zt((A-322)/84));let D=Mn(i,C,E);if(p.lerp(D.stone,D.power*(.24+.23*O)).multiplyScalar(1-.67*D.dark),D.red>.01&&p.lerp(D.glow,.3*D.red*Zt((lt(C*.031+lt(.019*E)+E*.023)-.88)*9)),p.lerp(x,1-Zt((M-32)/41)),c.push(C,A,E),h.push(p.r,p.g,p.b),f.push(M,i.paving),S&&_){let U=S+_*r;u.push(U-r-1,U-1,U,U,U-r,U-r-1)}}if(v<=0)return null;for(let _=0;_<s;_++)for(let[S,C]of[[_,1],[_*r,r],[s*r+_,1],[_*r+s,r]]){let E=c.length/3;for(let M of[S,S+C])c.push(c[3*M],c[3*M+1]-110,c[3*M+2]),h.push(...h.slice(M*3,M*3+3)),f.push(f[M*2],f[M*2+1]);u.push(S,S+C,E,E,E+1,S+C)}let T=new Be;for(let[_,S,C]of[["position",c,3],["color",h,3],["uv",f,2]])T.setAttribute(_,new de(S,C));T.setIndex(u),T.computeVertexNormals();let y=pr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let _=document.createElement("canvas");_.width=_.height=n?384:96;let S=_.getContext("2d");S.scale(_.width/384,_.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),y=pr.clone(),y.onBeforeCompile=pr.onBeforeCompile;let C=new Ci(_);C.flipY=!1,y.userData={routes:C,cell:new Qt(o,l)}}let w=new Pe(T,y);return w.receiveShadow=n,w}function Pf(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,f=(l%2?1:3.6)*s,u=[a+yt(c)*h*.54,o+f,n+lt(c)*h*.54],d=[a+yt(c)*h,o+f-3.8*s,n+lt(c)*h];for(let m of[-1,1]){let g=[u[0]-lt(c)*m*1.7*s,u[1]-1.3*s,u[2]+yt(c)*m*1.7*s],x=m>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],u,g,x),i.tri(g,u,d,x);for(let p=1;p<8;p++){let v=p/8,T=m*s*(1.2+1.45*lt(v*Ye)),y=(w,_,S)=>[a+yt(c)*w*h-lt(c)*_,o+f*lt(w*Ye)-S*s+w*(f-3.8*s),n+lt(c)*w*h+yt(c)*_];i.tri(y(v-.09,0,0),y(v+.09,0,0),y(v+.16,T,2+lt(p)*.5),x)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+yt(l*2)*s,o-s,n+lt(l*2)*s,s,s,s)}function sl(i,t,e,n,s,r){let[a,,o,l]=Un(t);i.blocks.push([e,s,7*r+1]);let c=(h,f,u,d,m,g,x,p)=>i.part(h,f,e+u*r,n+d*r,s+m*r,g*r,x*r,p*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<Re;h+=Ye/4)c("cylinder","#283549",4*yt(h),39,4*lt(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function pg(i,t,e,n,s,r){switch(t.type){case"town":case"palm":sl(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Re;c+=Ye/4)i.bar("#51cfee",[e+yt(c)*o,l+11,s+lt(c)*o],[e+yt(c)*(o+6),l-2,s+lt(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Re;l+=Ye/16){let c=e+lt(l+.1)*o,h=s+yt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=Ye/8;a<Re;a+=Ye/4){let o=e+lt(a)*51,l=s+yt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}sl(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*Re/36+.039*lt(c+o),f=[76,58,41,31,24,15,0][o]*(1+.083*yt(h*7)+.076*lt(h*5+o*.61));l.push([e+lt(h)*f,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+yt(h)*f])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],f=a[o-1][c],u=a[o][c],d=a[o][l],m=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,f,d,m),o<6&&i.tri(f,u,d,m),o<5&&l%9===3){let g=(x,p,v)=>[x[0]+(p[0]-x[0])*v,x[1]+.85,x[2]+(p[2]-x[2])*v];i.bar("#fc531f",g(h,f,.5),g(d,u,.5),.92),i.bar("#ffb938",g(h,f,.5),g(d,u,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+lt(o)*7,8+o,10+o,9+o);break}case"pine":sl(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?yt(o*2)*48:0),c=s+(o?lt(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&cn(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],f=[e,n-5,s],u=[e-3,n+34,s+1],d=[e+5,n+54,s-2];i.bar(c,f,u,9),i.bar(c,u,d,6);for(let g=0;g<10;g++){let x=g*2.4+t.id,p=yt(x),v=lt(x),T=o?35-g*2:32+6*lt(g*7),y=a?48+lt(g)*15:o?44+g*6:55+g*3,w=[e+p*13,n+6,s+v*13],_=[e+p*T*.64,n+y-15,s+v*T*.64],S=[e+p*T,n+y,s+v*T];if(i.bar(c,[e,n+19,s],w,4),i.bar(c,w,[e+p*30,n-6,s+v*30],2.5),i.bar(c,g<4?u:d,_,3.7),i.bar(c,_,S,2.4),ks(i,h,...S,25,o?10:16,23,x,!0,l),a||!o&&g%2===0){let C=[S[0]+v*9,S[1]-22-g,S[2]-p*9];i.bar(c,S,C,.44),i.part("round",a?"#ff6d39":"#fff490",...C,1.3,3,1.3)}}let m=[e-6,n+(o?109:a?71:91),s];i.bar(c,d,m,4),ks(i,h,...m,o?15:32,19,28,t.id,!0,l);break}default:cn(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function mg(i,t,e,n,s,r,a){let o="#5f3240",l=(r()-.5)*7*s,c=[t+l*.81,e+7*s,n-1],h=[t+l*.35,e+10*s,n],f=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],c,1.09*s),i.bar(o,c,h,.74*s);for(let u=0;u<6;u++){let d=u*2.4,m=yt(d)*s*5,g=lt(d)*s*5,x=t+l+m,p=e+(11+r()*5)*s,v=n+g,T=[x-.36*m,p-3*s,v-.26*g];i.bar(o,u%2?c:h,T,.53*s),i.bar(o,T,[x,p,v],.34*s),ks(i,f,x,p,v,s*6.4,s*4,s*6,d,!0,!0);for(let y=0;y<41;y++){let w=y*2.4,_=2+r()*4,S=x+yt(w)*_,C=v+lt(w)*_,E=p+lt(y*7)*1.6+1;if(y>=9)continue;y<5&&ks(i,f,S,E,C,2.87,1.66,2.83,w,!1);let M=x+yt(w)*_*1.23,A=v+lt(w)*_*1.23;for(let O=0;O<3;O++){let D=E-2.41+lt(y*1.38+O)*1.52,U=M+.53*O,H=A+yt(O*3)*.71,k=f[1+(y+O)%3];i.tri([U-.52,D,H],[U+.29,D-.63,H+.37],[U+.68,D+.14,H],k),i.tri([U-.52,D,H],[U-.36,D+.45,H+.5],[U+.68,D+.14,H],k)}if(y%3===0){let O=[S,E,C],D=[S+.55,E-3.66,C-.54];i.tri(O,[S+1.6,E+.5,C+.8],D,"#d9588d");for(let U=0;U<5;U++){let H=E-U*.82,k=lt(y+U)*.57;i.tri([S+k-.4,H,C],[S+k+.66,H+.28,C+.45],[S+k,H-1,C+.25],f[1+U%3])}}}}}function gg(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function xg(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function al(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function Df(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+yt(l)*4*s,h=n+lt(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function Ef(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*yt(a),e+16.6*s,n+5*s*lt(a),1.2*s,s,1.2*s)}function _g(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(cn(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):xg(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])gg(i,l,Xe(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,f=8*lt(.04*h)+l*(10+r()*3),u=Xe(t,f,h);i.part("box","#654353",f,u+2,h,.75,6,.75),i.part("box","#ffad46",f,u+5,h,1.7,2,1.7),i.part("roof","#224055",f,u+6.6,h,2.1,1.4,2.1),c%3===0&&mg(i,f+17*l,u,h,1.12,r,!0)}}else if(o==="sky"){cn(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Re/16,h=e+yt(c)*29,f=s+lt(c)*29,u=l%4?24:37;i.part("cylinder","#fff1cb",h,n+u/2-4,f,2.6,u+8,2.6),i.part("cylinder","#d79842",h,n+u,f,3.4,3,3.4),i.part("cone","#158b9b",h,n+u+8,f,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){Ef(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)Ef(i,e+yt(l)*40,n,s+lt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Re/8,h=e+yt(c)*32,f=s+lt(c)*32;Df(i,h,n,f,2.1,r),i.part("cylinder","#e6c087",h,n+8,f,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+lt(l*2.4)*l*4,h=s+yt(l*2.4)*l*4,f=100-l*6;al(i,c,n-3,h,f,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,f*.18])}else return!1;return!0}var zs=Bs.clone();zs.onBeforeCompile=i=>{i.uniforms.breeze=Fo,i.uniforms.washMap=mr,i.uniforms.focus=cl,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var rl=new Map;function ks(i,t,e,n,s,r,a,o,l,c,h=!1){let f=c?13:7,u=(d,m)=>{let g=d*Re/f,x=g+l,v=(1+.16*lt(x*3+l)+.074*yt(x*5+m)+.09*lt(g*7-m))*[.16,.89,1,.76,.31][m];return[e+yt(g)*r*v,n+a*([-.72,-.41,.09,.51,.79][m]+.13*lt(g*3+l)+.09*yt(g*6-l)),s+lt(g)*o*v]};for(let d=0;d<f;d++){for(let p=0;p<4;p++){let v=u(d,p),T=u(d+1,p),y=u(d+1,p+1),w=u(d,p+1),_=p===3?2:p===2?1:0;i.tri(v,w,y,t[_]),i.tri(v,y,T,t[p===3&&lt(d+l)>.24?3:_])}if(i.tri(u(d,4),[e,n+a*.93,s],u(d+1,4),t[3]),i.tri(u(d+1,0),[e,n-a*.81,s],u(d,0),t[0]),!c)continue;let m=d*Re/f,g=yt(m),x=lt(m);for(let p=1;p<=3;p++){let v=u(d,p),T=.9+.22*yt(d*7+p*2+l);Ns(i,v[0]+g*.42,v[1],v[2]+x*.42,m+.43*lt(d+p),r*T,a*T*(p===1?-1:1),t[p],h)}}}function vg(i,t,e,n){let s=new Me,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",c=i==="volcano"||i==="ridge";if(i==="bamboo")for(let h=0;h<(n?6:3);h++){let f=lt(h*2.4)*3,u=yt(h*2.4)*3,d=16+8*e();if(s.part("cliff",h%2?"#447832":"#6a9d48",f,d/2-1,u,.49,d+2,.49),n)for(let m=2;m<d;m+=4)s.part("cylinder","#b5c360",f,m,u,.54,.23,.54);for(let m=0;m<9;m++){let g=m*2.4,x=d-m*.88;s.tri([f,x,u],[f+5*yt(g),x+1.8,u+5*lt(g)],[f+1.9*yt(g)-lt(g),x+1.9,u+1.9*lt(g)+yt(g)],m%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let h=i==="tundra";for(let f=0;f<4;f++){let u=(h?4:18)*(1-f*.19);s.part("cliff",h?"#71b4db":"#b74629",f*2,u*.39,lt(f)*3,3,u,3,f),s.part("cliff",h?"#effbff":"#f78d51",f*2,u*.89,lt(f)*3,2.56,u*.18,2.6,f)}}else if(i==="cypress"){if(s.part("cliff","#643b26",0,2,0,.85,7,.85),n)for(let h=0;h<27;h++){let f=h*2.4,u=3.4-.004*(h-11)**2;Ns(s,u*yt(f),4+h*.79,u*lt(f),f,4.7,6,h>16?"#62ac54":"#248353")}s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7)}else if(i==="prairie")for(let h=0;h<9;h++){let f=yt(h*2.4)*2,u=lt(h*2.4)*2,d=1+e()*3;s.tri([f-.25,-1,u],[f+.25,-1,u+.3],[f+1,d,u],"#bb8c29"),s.part("ball","#ffda78",f+1,d,u,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let h=i==="marsh",f=i==="cloudwood",u=h?9:f?25:16;s.bar("#683f36",[0,h?3:-3,0],[2,u*.72,0],1.8);for(let d=0;d<(n?7:4);d++){let m=d*2.4,g=yt(m)*7,x=lt(m)*7;if(s.bar("#744732",[2,u*.6,0],[g,u,x],.73),h&&s.bar("#6f4529",[0,6,0],[g,-2,x],.68),s.part("ball",h?"#197758":f?"#216858":"#76812a",g,u,x,7,f?9:2.7,7),s.part("ball",h?"#55b262":f?"#459458":"#bcaf31",g,u+2,x,6.8,f?8:2,7),n)for(let p=0;p<11;p++){let v=m+p*2.4;Ns(s,g+6*yt(v),u+lt(v*4)*1.3,x+6*lt(v),v,7,h?-6:f?10:4,h?"#64bb55":f?"#6ea655":"#dda531")}n&&f&&s.bar("#497236",[g,u,x],[g+1,u-e()*18,x+2],.35)}}else if(c){let h=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",h,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let f=0;f<6;f++)s.part("ball","#562738",yt(f)*5,1,lt(f)*5,2,4*e(),3)}else if(i==="crystal"){if(al(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let h=0;h<5;h++)al(s,yt(h)*4,-2,lt(h)*4,7+e()*9,h%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let h of[-1,1])s.bar("#379851",[0,4+h,0],[4*h,6+h,0],1),s.bar("#61b356",[4*h,6+h,0],[4*h,11+h,0],1),s.part("round","#fd5866",4*h,11+h,0,1.1,.92,1.25)}else if(i==="coral"&&n)Df(s,0,0,0,1.5,e);else if(o){let h=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",h,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let f=0;f<16;f++){let u=f*2.4,d=2+e()*5;s.part("ball","#ffedc3",yt(u)*d,14+4.85*Cf(1-d*d/64),lt(u)*d,1,.45,1)}}}else if(l){let h=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let f=0;f<(n?5:2);f++){let u=n?f:f*3,d=7-u,m=8+3.7*u,g=n?11:8;for(let x=0;x<g;x++){let p=x*Re/g+f*2.4,v=d*(1+.18*lt(14*x+f)),T=(E,M,A)=>[v*M*yt(p+E),m+A,v*M*lt(p+E)],y=T(0,1.18,-6.6+lt(x)),w=T(0,0,6.4),_=T(-Ye/g,.82,-4.4),S=T(Ye/g,.82,-4.4),C=r?"#c4e6ef":h;if(s.tri(w,_,y,C),s.tri(w,y,S,r?"#99c3df":h),n){s.tri(_,y,T(0,0,-4),h),s.tri(S,y,T(0,0,-4),h);for(let E of[-1,1])s.tri(T(0,.32,2),T(.24*E,.69,-3.6),T(.19*E,1.09,-5.6),r?"#edfaff":f%2?"#388462":"#297068")}}}}else if(["palm","canal","desert"].includes(i))Pf(s,0,0,0,1.35,e);else{let h=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],f=a?"#662d46":"#4e3441",u=i==="forest"?26:14,d=[1.65,u*.43,.35],m=[-.52,u*.67,.6];n?(s.bar(f,[0,-3,0],d,1.39),s.bar(f,d,m,1.03)):s.bar(f,[0,-3,0],m,1.19);for(let g=0;g<(n?7:3);g++){let x=g*2.4+t*.74,p=yt(x),v=lt(x),T=g===0?1:4+e()*4,y=p*T,w=v*T,_=u+(g===0?6:e()*6-2);if(n){let S=[y*.74,_-4.1,w*.62];if(s.bar(f,g%2?d:m,S,.59),s.bar(f,S,[y,_,w],.38),s.bar(f,S,[y-3*v,_-.48,w+3*p],.24),ks(s,h,y,_,w,6.65,5.48,5.72,x,!0,a),ks(s,h,y-3.94*v,_-1.31,w+3.94*p,3.85,3.2,4,x+3,!1),a)for(let C=0;C<6;C++){let E=y+yt(C)*5.6,M=w+lt(C)*5.1;s.tri([E-.64,_-1,M],[E+.6,_,M+.47],[E+.96,_-3-e()*2,M+.74],h[C%2+1])}}else{let S=[y*.54,_,w*.54];s.tri([-.3,u*.48,0],[1.1,u*.49,1],S,f);let C=g===0?h[2]:h[1];s.part("ball",C,...S,8.8,5.2,8.3,x);for(let E=0;E<4;E++){let M=x+E*1.57;Ns(s,S[0]+7*yt(M),_+1,S[2]+7*lt(M),M,11,9,h[1+E%2],a)}g||s.part("ball",h[3],S[0]+1,_+2,S[2],7.6,4,7,x)}}if(n)for(let g=0;g<6;g++)s.bar(f,[yt(g)*3.5,-.7,lt(g)*3.5],[.99,4,0],.56)}return s.finish(zs).geometry}function yg(i,t){let e=new Me,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,f=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,f,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,f=1.32-t()*.64,u=lt(c);for(let d=0;d<5;d++){let m=d*Re/5;e.tri([h,f,u],[h+yt(m)*.48,f+.35,u+lt(m)*.48],[h+yt(m+1)*.5,f+.22,u+lt(m+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,f+.12,u],[h+.17,f+.12,u+.08],[h,f+.37,u+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,f=t()*Re,u=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,u,u*.61,u*.81,f);else{let d=yt(f)*u,m=lt(f)*u,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-m],[c+m*.5,.12,h-d*.5],[c+d,.06,h+m],g),e.tri([c-d,.06,h-m],[c-m*.5,.07,h+d*.5],[c+d,.06,h+m],g)}}return e.finish(zs).geometry}function bg(i,t){let e=new Me,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,c=11+o*1.82,h=a[1+Math.floor(o/2)],f=[yt(l)*6,c-3,lt(l)*6],u=[yt(l)*8,c,lt(l)*8];if(e.bar(r,h,f,.78),e.bar(r,f,u,.44),n)e.bar(r,f,[f[0]*1.56,c-2,f[2]*1.56],.27),e.part("cone",r,u[0],c+2,u[2],.52,5,.52),t&&(e.bar("#443842",u,[u[0],c-4,u[2]],.08),e.part("ball","#ffb879",u[0],c-4,u[2],.46,.94,.46));else{if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",u[0],c,u[2],5.6,s?5:2.75,5.6),t)for(let d=0;d<10;d++){let m=d*.628+l;Ns(e,u[0]+5*yt(m),c+lt(d*2),u[2]+5*lt(m),m,5.7,-5,s?"#ffd99b":"#79ecf7",s)}if(t)for(let d=0;d<3;d++){let m=u[0]+d-1,g=u[2]+2*lt(d),x=c-3-d;e.bar("#9fdfdf",[m,c,g],[m,x,g],.095),e.part("ball","#fff4a4",m,x,g,.42,.83,.42)}}}return e.finish(zs).geometry}function Af(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],l=[],c=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),h=s?c||i.type==="snow"?33:115:c?7:i.type==="forest"?30:16;for(let p=0;p<h;p++){let v=(t+a())*r,T=(e+a())*r,y=.65+a()*.86,w=a()*Re,_=lt(v*.015+i.id)*yt(T*.012)+.41*lt(T*.027+v*.023);if(_<-.53||coastDistance(i,v,T)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Xt(v)>26&&Xt(v)<171&&Xt(T)<181||roadDistance(i,v,T)<(s?5.5:15)||i.districts.some(A=>{let O=v-A.x,D=T-A.z;if(A.kind==="ward")return Xt(O*A.dz-D*A.dx)<40&&Xt(O*A.dx+D*A.dz)<A.end/2+23;if(!s&&A.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Xt(v)<183&&Xt(T)<189)return!0;if(A.kind==="capital")return Xt(O)<212&&Xt(D)<212||Xt(O)<46&&D>0&&D<320;if(A.kind==="town"||A.kind==="port"){let U=A.kind==="town"?148:122;if(Xt(O)<U&&Xt(D)<70||Xt(D)<U&&Xt(O)<70)return!0}return["port","manor","farm"].includes(A.kind)?Xt(O)<94&&Xt(D)<106:s?A.kind==="town"&&Xt(O)<69&&Xt(D)<69:O*O+D*D<(A.kind==="town"?100:120)**2||Xt(O)<34&&D>0&&D<211}))continue;let C=n===0?ll(i,v,T,coastDistance(i,v,T)):Xe(i,v,T);Tn.position.set(v,C,T),Tn.rotation.set(0,w,0);let E=y*(s?.91:1.02+.42*_);Tn.scale.set(E,E*(s?1:1.1+.25*lt(v)),E);let M=Mn(i,v,T);l.push(M.dark,M.magic,M.play),Tn.scale.y*=1+.32*M.magic+.29*M.dark,Tn.updateMatrix(),o.push(...Tn.matrix.elements)}if(!o.length)return null;let f=Mn(i,(t+.5)*r,(e+.5)*r),u=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<f.power*.78,d=f.play>.48?"candy":f.dark>.39?"thorn":"gem",m=u?d+n:i.biome+":"+i.style+":"+n;rl.has(m)||rl.set(m,u?bg(d,n===2):s?yg(i,rand(571)):vg(i.biome,i.style,rand(159+i.style),n===2));let g=rl.get(m),x=new ho(g,g.attributes.uv?jc(zs):zs,o.length/16);return x.instanceMatrix.array.set(o),x.instanceColor=new As(new Float32Array(l),3),x.castShadow=n===2,x.receiveShadow=n>=2,x}function Mg(i){let t=[],e=new Me,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let f=h*2.4+i.id*.37,u=.21+n()*.61,d=yt(f)*i.w*u,m=lt(f)*i.h*u;h||(d=-wn(451,i.w*.23),m=-wn(874,i.h*.31));let g=coastDistance(i,d,m);if(g<270||i.sites.some(A=>Jn(d-A.x,m-A.z)<450)||roadDistance(i,d,m)<360)continue;let x=wn(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],v=s||i.biome==="tundra"||p==="horn"&&x>470&&i.relief==="cordillera",T=wn(roadDistance(i,d,m)*.74,g*.72,...i.sites.map(A=>(Jn(d-A.x,m-A.z)-(A.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),y=n()*Re,w=n()*.44-.22,_=n()*Re,S=Xe(i,d,m)+x*.9,C={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],E=[],M=18;t.push([d,m,T*(p==="spine"?.36:.68)+2]);for(let A=0;A<C.length;A++){let O=[],D=[0,.15,.36,.56,.75,.9,.97,1][A];for(let U=0;U<M;U++){let H=U*Re/M,k=.14*lt(5*H+y+D)+.095*yt(8*H-2*D)+.11*lt(3*H+y),q=C[A]*(.94+k+.05*n()),F=T*(q*yt(H)+D*w),N=T*q*lt(H)*(p==="spine"?.5:.87),b=d+F*yt(_)-N*lt(_),R=m+N*yt(_)+F*lt(_),P=S-x*(1-D)*.93;A?A<7&&(P+=x*((n()-.5)*.072+.09*k+.038*lt(4*H+y))):P=Math.min(P,Xe(i,b,R))-32,p==="caldera"&&A>5&&(P-=x*(A===6?.17:.26)),O.push([b,P,R])}if(A===1)for(let[U,,H]of O)t.push([d+.89*(U-d),m+.89*(H-m),T*.25+2]);E.push(O)}for(let A=1;A<E.length;A++)for(let O=0;O<M;O++){let D=(O+1)%M,U=E[A-1][O],H=E[A-1][D],k=E[A][D],q=E[A][O],F=A/7,N=.5+.5*yt(5*O+y),b=gn(r).clone().lerp(gn(a),.24+.46*F+.25*N);p==="mesa"&&b.multiplyScalar(A%2?.97:.71),v?b.lerp(gn("#f1f9ff"),Zt((F-.53+.23*yt(3*O+y))*3.8)):p==="caldera"&&A>5?b.lerp(gn("#ff6225"),A===7?.94:.35):p!=="horn"&&p!=="spine"&&b.lerp(gn(o),Zt((F-.72)*3.9)*.84),e.tri(U,q,H,b),A<7&&e.tri(H,q,k,b)}}if(!e.p.length)return null;let c=e.finish(Rf);return c.userData.blocks=t,c.castShadow=!1,c}function ol(i,t,e,n,s){let[r,a,o]=[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,f=l?2:s.paving===0?1:6,u=12/f;for(let d=0;d<2;d++){let m=(g,x)=>{let p=t+(d?g:x),v=e+(d?x:g);return[p,n(p,v)+.105,v]};for(let g=-c/2;g<c/2;g++){let x=g*h;if(!(d&&Xt(x+h/2)<5))for(let p=0;p<f;p++){let v=p*u-6,T=f>2&&(p===0||p===f-1)?o:(p+g)%3?r:a,y=x+h-(l?.15:.04),w=m(x,v),_=m(y,v),S=m(y,v+u-.04),C=m(x,v+u-.04);i.tri(w,_,S,T),i.tri(S,C,w,T)}}}}function Sg(i,t,e,n){let s=new Me,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>Xe(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(_g(s,i,l,h,c,r,n)||pg(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(cn(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let f=i.type==="sakura"?2:3;for(let u of[-1,1])for(let d=0;d<f;d++){let m=u*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,m,g)<134||(Do(s,i,m,g,a,rand(32191+i.id*179+d*691+u),n),n&&ol(s,m,g,a,i))}}if(i.type==="sakura"&&n)for(let f=0;f<2;f++){let u=37-36*f;for(let d=-10;d<10;d++){let m=d*2,g=h+22+.032*m*m;if(s.bar("#623944",[m,g,u],[m+2,h+22+.032*(m+2)**2,u],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",m,g-1.3,u,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",m,g-1.3+x,u,.45,.33,.45);s.part("cone","#ffc960",m,g-2.86,u,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?_f(s,i,t,a,r,n,Do,ol):t.kind==="ward"?Sf(s,i,t,a,n):t.kind==="town"?(Do(s,i,t.x,t.z,a,r,n),n&&ol(s,t.x,t.z,a,i)):wf(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Zi);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new Me;if(!Qh(c,i,t,l))continue;let h=c.finish(Zi);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(Zi);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function wg(i,t,e){let n=new Me,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,f=(e+s())*144,u=coastDistance(i,h,f);if(u<1||u>68||i.port&&Xt(h-i.port.x)<26&&Xt(f-i.port.shore)<130||roadDistance(i,h,f)<14)continue;let d=Xe(i,h,f),m=Mn(i,h,f);if(lt(h*.044+i.id)+yt(f*.059)>.73||r&&s()<.37){let x=.45+s()*1.34;for(let p=0;p<5;p++){let v=h+lt(p*2.4)*p*x,T=f+yt(p*2.4)*p*x,y=Xe(i,v,T),w=(2.1-.39*p)*x;n.part("ball",p%2?"#807976":o,v,y-.16,T,w,.58*w,.74*w,p),r&&n.part("ball","#e5faff",v,y+.19*w,T,w*.95,.46*w,.72*w,p)}}else if(u>27&&!r&&!a){u>42&&s()<.15&&["palm","coral"].includes(i.biome)&&Pf(n,h,d,f,.72,s);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let v=p*2.4,T=h+2.8*lt(v)*s(),y=f+2.8*yt(v)*s(),w=d+1+s()*2.2;n.tri([T-.26,d-.52,y],[T+.21,d-.5,y+.15],[T+2*lt(v),w,y+yt(v)],p%4?x:"#ead88b")}if(m.magic>.38)for(let p=0;p<3;p++)n.part("ball",m.glow,h+lt(p*3)*2,d+2.16,f+yt(p*3)*2,.46,.44,.42)}else if(u>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,f-1],[h+3,d+.19,f+1],.43),n.bar("#bb9465",[h,d+.21,f],[h-1,d+.54,f+2],.25);else if(u<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let v=p*Re/5;n.tri([h-.19*yt(v),d+.1,f+.19*lt(v)],[h+.19*yt(v),d+.12,f-.19*lt(v)],[h+lt(v)*.85,d+.11,f+yt(v)*.85],x)}n.part("ball",x,h,d+.09,f,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(Zi);return l.castShadow=!1,l}function Tg(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&Jn(n-o,s-l)<20)){n=o,s=l;for(let h of worlds){let p=function(_,S){if(!g.has(_)){let C=S();g.set(_,C),C&&(C.position.set(h.x,0,h.y),i.add(C))}return x.add(_),g.get(_)},T=function(_,S,C){let E=Math.floor((f-S)/_),M=Math.floor((f+S)/_),A=Math.floor((u-S)/_),O=Math.floor((u+S)/_);for(let D=E;D<=M;D++)for(let U=A;U<=O;U++){let H=(D+.5)*_,k=(U+.5)*_,q=Jn(H-f,k-u);q>S||Xt(H)>1.25*h.w+_||Xt(k)>1.25*h.h+_||C(D,U,q)}},f=o-h.x,u=l-h.y,d=e.get(h);if(Xt(f)>1.25*h.w+2900||Xt(u)>1.25*h.h+2900){if(d){for(let _ of d.parts.values())r(_);e.delete(h)}continue}planRoads(h);let m=d||{parts:new Map,blocks:[]},g=m.parts,x=new Set;m.rotors=[],m.fleet=[],m.blocks=[],e.set(h,m);let v=p("p",()=>Mg(h));if(v)for(let _ of v.userData.blocks)Xt(f-_[0])<510&&Xt(u-_[1])<510&&m.blocks.push(_);for(let _=0;_<h.districts.length;_++){let S=h.districts[_],C=Jn(f-S.x,u-S.z);if(C>(S.kind==="ward"?1320:2300))continue;let E=C<(S.kind==="capital"?525:390),M=p("s"+_+":"+E,()=>Sg(h,S,_,E));E&&m.blocks.push(...M.userData.blocks),M.userData.fleet&&m.fleet.push(...M.userData.fleet),M.userData.rotor&&m.rotors.push(M.userData.rotor)}T(No,2620,(_,S,C)=>{let E=C<645;p("g"+_+":"+S+":"+E,()=>dg(h,_,S,E))});let y=t.mode==="lite",w=t.mode==="ultra";T(144,y?650:w?1030:870,(_,S,C)=>{let E=C<(y?105:w?225:160)?2:0;p("t"+_+":"+S+":"+E,()=>Af(h,_,S,E))}),Xt(coastDistance(h,f,u))<510&&T(144,335,(_,S)=>p("beach"+_+":"+S,()=>wg(h,_,S))),T(48,y?74:w?142:113,(_,S)=>p("f"+_+":"+S,()=>Af(h,_,S,3)));for(let[_,S]of g)x.has(_)||(r(S),g.delete(_))}}}return{nearby:e,stream:a}}var Eg=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function Ag(i){let t=new pe,e=[],n=new Me;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let y of[-1,1]){n.part("round","#10263d",y*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",y*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[y*2,0,-5],[y*4,2,-10],.57);let w=new Me;w.tri([0,0,-6],[17*y,.4,1],[0,0,6],"#25a8b7"),w.tri([0,0,-6],[17*y,.4,1],[13*y,.5,-3],"#ffb23e"),w.tri([0,0,6],[17*y,.4,1],[7*y,.2,6],"#154771");for(let S=0;S<5;S++)w.part("ball","#ffe69e",(3+2*S)*y,.11*S,-2+.5*S,.63,.26,1.2);let _=w.finish();_.position.x=1.4*y,t.add(_),e.push(_)}t.add(n.finish()),i.add(t);let s=new pe,r=new Me,a=new Me;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let y of[-1,1])for(let w of[-1,1])r.part("cliff","#318579",4*y,3,2.35*w,1.63,8,1.54);for(let y=0;y<8;y++)r.part("ball","#47a085",6+y*1.85,7-y*.45,0,3,3-y*.32,3-y*.32),r.part("cone","#ff945f",y*2,12-y*.85,0,1.6-y*.14,4-y*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let y of[-1,1])a.part("round","#173345",-6.7,15.7,y*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,y*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,y],[-3,20,3*y],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=Bs.clone();for(let y of[s,t])y.traverse(w=>{w.isMesh&&(w.material=l)});let c=rand(4841),h=430,f=new Be,u=new Ke(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);f.setAttribute("position",u);let m=new rr(f,new Cs({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));m.material.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},m.frustumCulled=!1,i.add(m);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(y,w)=>y-w*Math.floor(y/w)-w*.5,p=-9999,v=0,T=!1;return(y,w,_,S,C,E,M)=>{let A=E.power*M;l.color.setRGB(1,1,1).lerp(E.stone,.73*A),l.emissive.copy(E.glow).multiplyScalar(.057*A);let O=w?.type;if(s.visible=["pine","forest","spore","cactus"].includes(O),s.visible){let b=y*.21,R=22+4*yt(b),P=103+4*lt(b);s.position.set(w.x+R,Xe(w,R,P),w.y+P),s.rotation.y=.28+.15*lt(b),o.rotation.z=.24+.36*lt(y*.8),o.rotation.x=.17*yt(b)}Jn(_-p,C-v)>330&&(p=_,v=C,T=!w);let D=y*.19,U=p+lt(D)*84,H=v-(T?142:34)-yt(D)*56,k=islandAt(U,H),q=1-Zt((Jn(U-_,H-C)-58)/48),F=T?4+8*lt(2*D)+q*(S+52):S+55+13*lt(D);if(t.position.set(U,Le(F,k?Xe(k,U-k.x,H-k.y)+35:0),H),t.rotation.set(.09*yt(2*D),-Ye/2-D,.17*lt(D),"YXZ"),e[0].rotation.z=lt(y*2)*.39,e[1].rotation.z=-e[0].rotation.z,m.visible=!!g[O]||A>.015,!m.visible)return;m.material.opacity=g[O]?.84:A*.83,m.material.size=.33+.24*E.magic*M,m.material.color.setHex(g[O]||16772524).lerp(E.glow,A);let N=["snow","sakura","sky","crystal"].includes(O);for(let b=0;b<h;b++){let[R,P,V]=d[b],I=1.2+A*3.4;u.setXYZ(b,_+x(R-_+lt(y+b)*I+y*2,86),S+14+x(P-S+y*(N?-3:2)+A*lt(y*.81+b)*3,48),C+x(V-C+yt(y+b)*I,86))}u.needsUpdate=!0}}var Lf=`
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
`,Cg=Lf+`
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
}`,Rg=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Ig=Lf+`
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
}`,dr={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function Pg(i){let t=new Be,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new de(e,3));let s={clock:{value:0},force:{value:0}},r=new po(t,new Qe({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new co({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Mo;let e=new Ts,n=new $e(61,1,.34,6500);e.fog=new lo(13494772,57e-5);let s=new bo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new _o(16776703,10205642,1.85),a=new yo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=Ag(e),h=af(t,e,n,o,l),f=Zn(13494772),u=Zn(16755322),d=Zn(3690377),m=Zn(16772816),g=Zn(9555967),x=Zn(16750417),p=Pg(e),v={grain:mr,cloudRoll:cf(rand(819)),solar:{value:Ji()},luna:{value:Ji()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Zn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Zn(16777215)},zenith:{value:Zn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:dr.clear[4]}},T=new Pe(new mo(5260,42,24),new Qe({side:je,vertexShader:Eg,fragmentShader:Cg,uniforms:v,depthWrite:!1})),y=new Pe(new Ai(2,2,96,96),new Qe({vertexShader:Rg,fragmentShader:Ig,uniforms:v}));y.frustumCulled=!1,y.rotation.x=-Ye/2,e.add(T,y);let w=rand(905),_=new Be,S=[];for(let j=0;j<120;j++)S.push((w()<.5?1:-1)*(1+w()*2),w(),w());_.setAttribute("position",new de(S,3));let C=new rr(_,new Cs({size:.56,color:15466495,transparent:!0,opacity:.82}));C.frustumCulled=!1,e.add(C);let E=yf(Me,{Group:pe}),M=bf(Me,{Group:pe});e.add(E.group,M);let A=new Me;for(let j=0;j<4;j++){let ot=j*1.53+.32,Y=lt(ot)*781,Ut=yt(ot)*781,St=125+j*20;A.part("ball","#776355",Y,St,Ut,58,32,49),A.part("cylinder","#88bd4a",Y,St+20,Ut,44,7,44);for(let xt=0;xt<7;xt++)A.part("round","#fffdfa",Y+yt(xt)*31,St-9,Ut+lt(xt)*31,26,12,24),A.part("cone","#317b4c",Y+yt(xt)*26,St+33,Ut+lt(xt)*26,8,26,8);A.part("cylinder","#ffdf9d",Y,St+38,Ut,10,31,10),A.part("cone","#198287",Y,St+66,Ut,13,29,13)}let O=A.finish();e.add(O);let D=new Me;for(let j=0;j<45;j++){let ot=j*2.4,Y=69+w()*270,Ut=38+w()*117,St=lt(ot)*Y,xt=yt(ot)*Y;D.part("round",j%3?"#ff6b32":"#ffb44e",St,Ut,xt,1.65,2.7,1.65),D.part("cylinder","#77333d",St,Ut-2,xt,1.27,.42,1.27),D.part("ball","#fff3ad",St,Ut-2.3,xt,.74,.85,.74),D.part("box","#e34530",St,Ut-3.61,xt,.25,2,.13)}let U=D.finish(Zi);U.castShadow=!1,e.add(U);let H=[];for(let j=0;j<9;j++){let ot=new pe;for(let Y of[-1,1]){let Ut=new Me;Ut.tri([0,0,0],[Y*2,.5,0],[0,0,1.1],"#fffefa"),Ut.tri([Y*2,.5,0],[Y*3.4,.22,.6],[0,0,1.1],"#fffbec"),ot.add(Ut.finish())}H.push(ot),e.add(ot)}let k={mode:"balanced"},{nearby:q,stream:F}=Tg(e,k),N=hf(e,Me,Xe),b=mf(e,Me,Xe,worlds,climateAt),R=rf(e,Me,Xe,worlds),P=ef(e,Me,Xe),V=xf(e,Me,Xe),I=uf(Me,e,Xe,q),Z=Ye,$=1,it=0,ut=0,gt=0;function B(){let j=k.mode==="lite",ot=k.mode==="ultra",Y=j?82e4:ot?4e6:185e4;$=Math.min(ot?Le(1.35,devicePixelRatio||1):devicePixelRatio||1,j?.87:ot?2.35:1.55,Cf(Y/(innerWidth*innerHeight))),t.setPixelRatio($),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}B(),addEventListener("resize",B);function Q(j,ot,Y,Ut,St){let xt=player.x,ft=player.y,Tt=j/1e3,bt=Uo(ot,xt,ft),{weather:G,strength:L,offshore:rt,coast:pt}=ot?{weather:ot.weather,strength:1}:climateAt(xt,ft),[mt,dt,Ot,At,Dt]=dr[G]||dr.clear,Kt=At*L,_t=G==="aurora"?L:0,It=yt(Tt*Re/360),Nt=l.value=Zt((.08-It)*2.3),Ht=o.value=Zt(1-Xt(It-.08)*2.1),Lt=Tt*Re/360,ee=v.solar.value.set(.47-.38*lt(Lt),.41*It+.044,-.88).normalize(),qt=v.luna.value.set(-.36+.4*lt(Lt),-.42*It+.03,-.9).normalize();s.intensity=(2.32-Nt*1.16)*(1-Kt*.61),s.color.copy(m).lerp(x,Ht).lerp(g,Nt),r.intensity=1.91-.97*Nt-.31*Ht,r.color.setHex(16776703).lerp(g,Nt).lerp(gn(mt),L*.25),e.fog.color.copy(f).lerp(gn(mt),L).lerp(u,Ht*.91).lerp(d,Nt*.94),e.fog.density=dr.clear[4]+(Dt-dr.clear[4])*L;let se=ot||pt,K=se?Mn(se,xt-se.x,ft-se.y):fr,X=ot?1:1-Zt(rt/650),W=K.dark*X,J=K.magic*X,st=K.power*X;a.position.set(xt,bt+6,ft),a.intensity=(3+41*Nt)*W,c(Tt,ot,xt,bt,ft,K,X),v.gloom.value=W,v.spell.value=J,v.joy.value=K.play*X,v.ember.value=K.red*X,v.realmSky.value.copy(K.sky).multiplyScalar(1-.83*Nt).convertLinearToSRGB(),e.fog.color.lerp(K.fog,st*.89).multiplyScalar(1-st*.66*Nt),e.fog.density+=K.mist*X,s.intensity*=1-.63*W+.17*J,s.color.lerp(K.glow,st*.31),r.color.lerp(K.fog,st*.48),r.intensity*=1-.41*W+.15*J,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(gn(dt)).multiplyScalar(1-Nt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=L*Ot,v.storm.value=Kt,v.t.value=Tt,v.curtain.value=_t*(.56+.44*Nt),v.bow.value=(1-W)*(G==="bloom"||G==="rain"?L:0)*(1-Nt),p(Tt,Kt),F(xt,ft),P(Tt,ot,xt,ft,k.mode),Q.visitor=R.update(Tt,ot,xt,ft,k.mode),b(Tt,ot,xt,bt,ft),N(Tt,ot,xt,ft);for(let vt of q.values())vt.fleet.forEach((Et,Gt)=>Et.position.y=.26*lt(Tt*1.6+Gt*2));I(Tt,ot,xt,ft,K,k.mode),V(Tt,ot,xt,ft,Nt,dir,rt);for(let vt of q.values())for(let Et of vt.rotors)Et.rotation.z=Tt*.44;y.position.set(xt,0,ft),T.position.set(xt,bt,ft),O.position.set(xt,Le(bt+40,ot?.type==="sky"?525:154)+lt(Tt*.3)*6,ft),U.visible=!!ot&&["spore","sakura","town"].includes(ot.type),U.visible&&U.position.set(ot.x+lt(Tt*.13)*21,23+lt(Tt*.31)*7,ot.y+yt(Tt*.11)*19),O.visible=ot?.type==="sky"||G==="bloom"&&L>.45,s.target.position.set(xt,bt,ft),s.position.copy(ee).lerp(qt,Nt),s.position.y=Le(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let vt=0;vt<H.length;vt++){let Et=H[vt],Gt=Tt*.11+vt*.74;Et.position.set(xt+lt(Gt)*(90+12*vt),38+bt+lt(vt*5)*12,ft+yt(Gt)*131),Et.rotation.y=Gt,Et.children[0].rotation.z=lt(Tt*4+vt)*.4,Et.children[1].rotation.z=-Et.children[0].rotation.z}Fo.value=Tt,E.group.userData.tick(Tt,walking,gait),M.userData.tick(Tt,walking),(walking||dir===-Ye/2)&&(Z=Ye/2-dir),E.group.visible=!!ot&&!St,M.visible=!ot&&!St,E.group.position.set(xt,bt+(walking?.19*Xt(lt(gait)):0),ft),E.group.rotation.y=Z;for(let vt=0;vt<2;vt++){let Et=walking?lt(gait+vt*Ye):0;E.legs[vt].rotation.x=Et*.69,E.arms[vt].rotation.x=-Et*.52}let ht=lt(xt*.086+ft*.044+Tt*1.45)+.57*yt(xt*.14-ft*.094-Tt*1.93);M.position.set(xt,.16+ht*(.26+.23*Kt),ft),M.rotation.set(.03*lt(Tt),Z,.055*lt(1.5*Tt),"YXZ");let Mt=(ot?25:42)/zoom,Ft=ot?5.5:9;if(C.visible=walking&&!ot,C.visible){C.position.set(xt,0,ft),C.rotation.y=Z;let vt=_.attributes.position;for(let Et=0;Et<120;Et++){let Gt=(S[Et*3+2]+Tt*1.3)%1;vt.setXYZ(Et,S[Et*3]*(1+Gt*1.9),.15+S[Et*3+1]*(1-Gt),-3-23*Gt)}vt.needsUpdate=!0}if(St)n.position.set(xt,bt+Ft,ft),n.lookAt(xt+lt(Y),bt+Ft+Math.tan(.28-Ut),ft-yt(Y));else{let vt=xt-lt(Y)*Mt*yt(Ut),Et=ft+yt(Y)*Mt*yt(Ut),Gt=islandAt(vt,Et);n.position.set(vt,Le(bt+Ft+lt(Ut)*Mt,2+Uo(Gt,vt,Et)),Et),n.lookAt(xt,bt+Ft+Mt*.173,ft)}cl.value.set(xt,bt+3,ft),h();let Rt=j-it;it=j,Rt>0&&Rt<2e3&&(gt+=Rt,++ut===25&&(k.mode!=="ultra"&&gt/25>32&&$>.77&&($*=.83,t.setPixelRatio($)),gt=ut=0))}return Q.grade=(j,ot,Y,Ut,St)=>Math.abs(Uo(j,ot+Ut*10,Y+St*10)-Uo(j,ot,Y))*.1,Q.landAt=j=>{let ot=islandAt(j.x,j.y);if(!ot)return;F(j.x,j.y,!0);let Y=q.get(ot).blocks.slice();if(ot.type==="ridge"){for(let[St,xt]of q)if(St!==ot&&St.type==="ridge")for(let[ft,Tt,bt]of xt.blocks)Y.push([ft+St.x-ot.x,Tt+St.y-ot.y,bt])}let Ut=(St,xt)=>!Y.some(([ft,Tt,bt])=>(St-ot.x-ft)**2+(xt-ot.y-Tt)**2<bt*bt);if(!Ut(j.x,j.y))for(let St=3;St<Le(ot.w,ot.h);St+=3)for(let xt=0;xt<36;xt++){let ft=j.x+lt(xt*Re/36)*St,Tt=j.y+yt(xt*Re/36)*St;if(Ut(ft,Tt)&&islandAt(ft,Tt)===ot){j.x=ft,j.y=Tt;return}}},Q.blocked=(j,ot)=>{let Y=islandAt(j,ot),Ut=q.get(Y);if(!Ut)return!1;function St(xt,ft){return ft.blocks.some(([Tt,bt,G])=>{let L=xt.x+Tt,rt=xt.y+bt,pt=(j-L)**2+(ot-rt)**2;return pt<G*G&&pt<(player.x-L)**2+(player.y-rt)**2})}if(St(Y,Ut))return!0;if(Y.type==="ridge"){for(let[xt,ft]of q)if(xt!==Y&&xt.type==="ridge"&&St(xt,ft))return!0}return!1},Q.legend=Io,Q.sightings=b.sites,Q.quality=j=>{if(!["lite","balanced","ultra"].includes(j)||j===k.mode)return;k.mode=j,gt=ut=0;let ot=j==="ultra"?2048:j==="lite"?512:1024;s.shadow.mapSize.set(ot,ot),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=j!=="lite",B(),F(player.x,player.y,!0)},Q.skySpecies=Kc,Q.visitors=R,Q.population=j=>[tf(j),Io(j)].filter(Boolean).join(" \xB7 "),Q.realm=Mn,Q.routeNames=$h,Q};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
