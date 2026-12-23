/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var ad=0,Sf=1,cd=2;var ha=1,Il=2,Pi=3,Ki=0,pn=1,On=2,Ji=0,Zs=1,Ef=2,Tf=3,Af=4,ld=5,xs=100,fd=101,hd=102,ud=103,dd=104,pd=200,md=201,gd=202,xd=203,dc=204,pc=205,vd=206,yd=207,_d=208,bd=209,Md=210,wd=211,Sd=212,Ed=213,Td=214,mc=0,gc=1,xc=2,Ks=3,vc=4,yc=5,_c=6,bc=7,Dl=0,Ad=1,Cd=2,$i=0,Rd=1,Pd=2,Id=3,Dd=4,Ld=5,Ud=6,Nd=7;var Fh=300,Qs=301,er=302,Mc=303,wc=304,ua=306,qn=1e3,_s=1001,Sc=1002,kn=1003,Fd=1004;var ao=1005;var Rn=1006,Ua=1007;var zn=1008;var Ui=1009,Oh=1010,zh=1011,Fr=1012,Ll=1013,ri=1014,pi=1015,Wr=1016,Ul=1017,Nl=1018,tr=1020,kh=35902,Bh=1021,Vh=1022,si=1023,Hh=1024,Gh=1025,js=1026,nr=1027,Fl=1028,Ol=1029,Wh=1030,zl=1031;var kl=1033,Fo=33776,Oo=33777,zo=33778,ko=33779,Ec=35840,Tc=35841,Ac=35842,Cc=35843,Rc=36196,Pc=37492,Ic=37496,Dc=37808,Lc=37809,Uc=37810,Nc=37811,Fc=37812,Oc=37813,zc=37814,kc=37815,Bc=37816,Vc=37817,Hc=37818,Gc=37819,Wc=37820,Xc=37821,Bo=36492,qc=36494,Yc=36495,Xh=36283,Zc=36284,jc=36285,Jc=36286;var Vo=2300,$c=2301,Na=2302,Cf=2400,Rf=2401,Pf=2402;var Od=3200,zd=3201;var Bl=0,kd=1,ji="",Tn="srgb",cr="srgb-linear",da="linear",bt="srgb";var Ds=7680;var If=519,Bd=512,Vd=513,Hd=514,qh=515,Gd=516,Wd=517,Xd=518,qd=519,Df=35044;var Lf="300 es",Di=2e3,Ho=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,Kc=180/Math.PI;function Xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function An(i,e,t){return Math.max(e,Math.min(t,i))}function Yd(i,e){return(i%e+e)%e}function Oa(i,e,t){return(1-t)*i+t*e}function Sr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(An(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],w=s[1],R=s[4],v=s[7],T=s[2],_=s[5],S=s[8];return r[0]=a*x+o*w+l*T,r[3]=a*g+o*R+l*_,r[6]=a*p+o*v+l*S,r[1]=c*x+f*w+d*T,r[4]=c*g+f*R+d*_,r[7]=c*p+f*v+d*S,r[2]=h*x+u*w+m*T,r[5]=h*g+u*R+m*_,r[8]=h*p+u*v+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,m=t*d+n*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-f*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new et;function Yh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=Go("canvas");return i.style.display="block",i}var Uf={};function Lr(i){i in Uf||(Uf[i]=!0,console.warn(i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $d(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ht={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nf=[.64,.33,.3,.6,.15,.06],Ff=[.2126,.7152,.0722],Of=[.3127,.329],zf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[cr]:{primaries:Nf,whitePoint:Of,transfer:da,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:Ff,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:Nf,whitePoint:Of,transfer:bt,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:Ff,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var Ls,Qc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=Go("canvas")),Ls.width=e.width,Ls.height=e.height;let n=Ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,mn=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_s,s=_s,r=Rn,a=zn,o=si,l=Ui,c=i.DEFAULT_ANISOTROPY,f=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Xr(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Fh;mn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,v=(u+1)/2,T=(p+1)/2,_=(f+h)/4,S=(d+x)/4,E=(m+g)/4;return R>v&&R>T?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=_/n,r=S/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=_/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=S/r,s=E/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-x)/w,this.z=(h-f)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=u,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==h||c!==u||f!==m){let g=1-o,p=l*h+c*u+f*m+d*x,w=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let T=Math.sqrt(R),_=Math.atan2(T,p*w);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T}let v=o*w;if(l=l*g+h*v,c=c*g+u*v,f=f*g+m*v,d=d*g+x*v,g===1-o){let T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+f*d+l*u-c*h,e[t+1]=l*m+f*h+c*d-o*u,e[t+2]=c*m+f*u+o*h-l*d,e[t+3]=f*m-o*d-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"YXZ":this._x=h*f*d+c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"ZXY":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d-h*u*m;break;case"ZYX":this._x=h*f*d-c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d+h*u*m;break;case"YZX":this._x=h*f*d+c*u*m,this._y=c*u*d+h*f*m,this._z=c*f*m-h*u*d,this._w=c*f*d-h*u*m;break;case"XZY":this._x=h*f*d-c*u*m,this._y=c*u*d-h*f*m,this._z=c*f*m+h*u*d,this._w=c*f*d+h*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(An(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(An(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new ee,Bf=new St,Ni=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),lo.subVectors(this.max,Er),Us.subVectors(e.a,Er),Ns.subVectors(e.b,Er),Fs.subVectors(e.c,Er),Gi.subVectors(Ns,Us),Wi.subVectors(Fs,Ns),fs.subVectors(Us,Fs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-fs.z,fs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,fs.z,0,-fs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-fs.y,fs.x,0];return!Va(t,Us,Ns,Fs,lo)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Us,Ns,Fs,lo))?!1:(fo.crossVectors(Gi,Wi),t=[fo.x,fo.y,fo.z],Va(t,Us,Ns,Fs,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ti=new ee,co=new Ni,Us=new ee,Ns=new ee,Fs=new ee,Gi=new ee,Wi=new ee,fs=new ee,Er=new ee,lo=new ee,fo=new ee,hs=new ee;function Va(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),f=n.dot(hs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ep=new Ni,Tr=new ee,Ha=new ee,Fi=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ep.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Ha)),this.expandByPoint(Tr.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new ee,Ga=new ee,ho=new ee,Xi=new ee,Wa=new ee,uo=new ee,Xa=new ee,Or=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ga.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Ga);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=Xi.dot(this.direction),l=-Xi.dot(ho),c=Xi.lengthSq(),f=Math.abs(1-a*a),d,h,u,m;if(f>0)if(d=a*l-o,h=a*o-l,m=r*f,d>=0)if(h>=-m)if(h<=m){let x=1/f;d*=x,h*=x,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ga).addScaledVector(ho,h),u}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){Wa.subVectors(t,e),uo.subVectors(n,e),Xa.crossVectors(Wa,uo);let a=this.direction.dot(Xa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let l=o*this.direction.dot(uo.crossVectors(Xi,uo));if(l<0)return null;let c=o*this.direction.dot(Wa.cross(Xi));if(c<0||l+c>a)return null;let f=-o*Xi.dot(Xa);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,a,o,l,c,f,d,h,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,d,h,u,m,x,g)}set(e,t,n,s,r,a,o,l,c,f,d,h,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*f,u=a*d,m=o*f,x=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=u+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,u=l*d,m=c*f,x=c*d;t[0]=h+x*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=u*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,u=l*d,m=c*f,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*f,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,u=a*d,m=o*f,x=o*d;t[0]=l*f,t[4]=m*c-u,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=x-h*d,t[8]=m*d+u,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=u*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,u=a*c,m=o*l,x=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+x,t[5]=a*f,t[9]=u*d-m,t[2]=m*d-u,t[6]=o*f,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),qi.crossVectors(n,Nn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),qi.crossVectors(n,Nn)),qi.normalize(),po.crossVectors(Nn,qi),s[0]=qi.x,s[4]=po.x,s[8]=Nn.x,s[1]=qi.y,s[5]=po.y,s[9]=Nn.y,s[2]=qi.z,s[6]=po.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],w=n[3],R=n[7],v=n[11],T=n[15],_=s[0],S=s[4],E=s[8],y=s[12],M=s[1],I=s[5],k=s[9],C=s[13],L=s[2],z=s[6],F=s[10],V=s[14],N=s[3],D=s[7],b=s[11],U=s[15];return r[0]=a*_+o*M+l*L+c*N,r[4]=a*S+o*I+l*z+c*D,r[8]=a*E+o*k+l*F+c*b,r[12]=a*y+o*C+l*V+c*U,r[1]=f*_+d*M+h*L+u*N,r[5]=f*S+d*I+h*z+u*D,r[9]=f*E+d*k+h*F+u*b,r[13]=f*y+d*C+h*V+u*U,r[2]=m*_+x*M+g*L+p*N,r[6]=m*S+x*I+g*z+p*D,r[10]=m*E+x*k+g*F+p*b,r[14]=m*y+x*C+g*V+p*U,r[3]=w*_+R*M+v*L+T*N,r[7]=w*S+R*I+v*z+T*D,r[11]=w*E+R*k+v*F+T*b,r[15]=w*y+R*C+v*V+T*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*u-n*l*u)+x*(+t*l*u-t*c*h+r*a*h-s*a*u+s*c*f-r*l*f)+g*(+t*c*d-t*o*u-r*a*d+n*a*u+r*o*f-n*c*f)+p*(-s*o*f-t*l*d+t*o*h+s*a*d-n*a*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],w=d*g*c-x*h*c+x*l*u-o*g*u-d*l*p+o*h*p,R=m*h*c-f*g*c-m*l*u+a*g*u+f*l*p-a*h*p,v=f*x*c-m*d*c+m*o*u-a*x*u-f*o*p+a*d*p,T=m*d*l-f*x*l-m*o*h+a*x*h+f*o*g-a*d*g,_=t*w+n*R+s*v+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=w*S,e[1]=(x*h*r-d*g*r-x*s*u+n*g*u+d*s*p-n*h*p)*S,e[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*S,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*u-n*l*u)*S,e[4]=R*S,e[5]=(f*g*r-m*h*r+m*s*u-t*g*u-f*s*p+t*h*p)*S,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*S,e[7]=(a*h*r-f*l*r+f*s*c-t*h*c-a*s*u+t*l*u)*S,e[8]=v*S,e[9]=(m*d*r-f*x*r-m*n*u+t*x*u+f*n*p-t*d*p)*S,e[10]=(a*x*r-m*o*r+m*n*c-t*x*c-a*n*p+t*o*p)*S,e[11]=(f*o*r-a*d*r-f*n*c+t*d*c+a*n*u-t*o*u)*S,e[12]=T*S,e[13]=(f*x*s-m*d*s+m*n*h-t*x*h-f*n*g+t*d*g)*S,e[14]=(m*o*s-a*x*s-m*n*l+t*x*l+a*n*g-t*o*g)*S,e[15]=(a*d*s-f*o*s+f*n*l-t*d*l-a*n*h+t*o*h)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,m=r*d,x=a*f,g=a*d,p=o*d,w=l*c,R=l*f,v=l*d,T=n.x,_=n.y,S=n.z;return s[0]=(1-(x+p))*T,s[1]=(u+v)*T,s[2]=(m-R)*T,s[3]=0,s[4]=(u-v)*_,s[5]=(1-(h+p))*_,s[6]=(g+w)*_,s[7]=0,s[8]=(m+R)*S,s[9]=(g-w)*S,s[10]=(1-(h+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,f=1/a,d=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Di){let l=this.elements,c=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),u,m;if(o===Di)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ho)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Di){let l=this.elements,c=1/(t-e),f=1/(n-s),d=1/(a-r),h=(t+e)*c,u=(n+s)*f,m,x;if(o===Di)m=(a+r)*d,x=-2*d;else if(o===Ho)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new ee,ni=new wt,tp=new ee(0,0,0),np=new ee(1,1,1),qi=new ee,po=new ee,Nn=new ee,Vf=new wt,Hf=new St,kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ip=0,Gf=new ee,zs=new St,Ai=new wt,mo=new ee,Ar=new ee,sp=new ee,rp=new St,Wf=new ee(1,0,0),Xf=new ee(0,1,0),qf=new ee(0,0,1),Yf={type:"added"},op={type:"removed"},ks={type:"childadded",child:null},qa={type:"childremoved",child:null},qt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new kt,n=new St,s=new ee(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new et}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ar,mo,this.up):Ai.lookAt(mo,Ar,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ai),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new ee(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new ee,Ci=new ee,Ya=new ee,Ri=new ee,Bs=new ee,Vs=new ee,Zf=new ee,Za=new ee,ja=new ee,Ja=new ee,$a=new Mt,Ka=new Mt,Qa=new Mt,vs=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ci.subVectors(n,t),Ya.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ci),l=ii.dot(Ya),c=Ci.dot(Ci),f=Ci.dot(Ya),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,m=(a*f-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $a.setScalar(0),Ka.setScalar(0),Qa.setScalar(0),$a.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(Ka,r.y),a.addScaledVector(Qa,r.z),a}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ci.subVectors(e,t),ii.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ii.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Vs.subVectors(r,n),Za.subVectors(e,n);let l=Bs.dot(Za),c=Vs.dot(Za);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);let f=Bs.dot(ja),d=Vs.dot(ja);if(f>=0&&d<=f)return t.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Bs,a);Ja.subVectors(e,r);let u=Bs.dot(Ja),m=Vs.dot(Ja);if(m>=0&&u<=m)return t.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Vs,o);let g=f*m-u*d;if(g<=0&&d-f>=0&&u-m>=0)return Zf.subVectors(r,s),o=(d-f)/(d-f+(u-m)),t.copy(s).addScaledVector(Zf,o);let p=1/(g+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Bs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},go={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Yd(e,1),t=An(t,0,1),n=An(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ec(a,r,e+1/3),this.g=ec(a,r,e),this.b=ec(a,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ht.fromWorkingColorSpace(un.copy(this),e),Math.round(An(un.r*255,0,255))*65536+Math.round(An(un.g*255,0,255))*256+Math.round(An(un.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Tn){ht.fromWorkingColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(go);let n=Oa(Yi.h,go.h,t),s=Oa(Yi.s,go.s,t),r=Oa(Yi.l,go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Re;Re.NAMES=Zh;var ap=0,mi=class extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Xr(),this.name="",this.blending=Zs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qo=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new ee,xo=new Ze,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Df,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Df&&(e.usage=this.usage),e}};var Yo=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zo=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cp=0,Xn=new wt,tc=new qt,Hs=new ee,Fn=new Ni,Cr=new Ni,en=new ee,Bt=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?Zo:Yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Fn.min,Cr.min),Fn.expandByPoint(en),en.addVectors(Fn.max,Cr.max),Fn.expandByPoint(en)):(Fn.expandByPoint(Cr.min),Fn.expandByPoint(Cr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)en.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),en.add(Hs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new ee,l[E]=new ee;let c=new ee,f=new ee,d=new ee,h=new Ze,u=new Ze,m=new Ze,x=new ee,g=new ee;function p(E,y,M){c.fromBufferAttribute(n,E),f.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),h.fromBufferAttribute(r,E),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),f.sub(c),d.sub(c),u.sub(h),m.sub(h);let I=1/(u.x*m.y-m.x*u.y);isFinite(I)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(I),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(I),o[E].add(x),o[y].add(x),o[M].add(x),l[E].add(g),l[y].add(g),l[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,y=w.length;E<y;++E){let M=w[E],I=M.start,k=M.count;for(let C=I,L=I+k;C<L;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let R=new ee,v=new ee,T=new ee,_=new ee;function S(E){T.fromBufferAttribute(s,E),_.copy(T);let y=o[E];R.copy(y),R.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(_,y);let I=v.dot(l[E])<0?-1:1;a.setXYZW(E,R.x,R.y,R.z,I)}for(let E=0,y=w.length;E<y;++E){let M=w[E],I=M.start,k=M.count;for(let C=I,L=I+k;C<L;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,l=new ee,c=new ee,f=new ee,d=new ee;if(e)for(let h=0,u=e.count;h<u;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let p=0;p<f;p++)h[m++]=c[u++]}return new zt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=e(h,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new wt,us=new Or,vo=new Fi,Jf=new ee,yo=new ee,_o=new ee,bo=new ee,nc=new ee,Mo=new ee,$f=new ee,wo=new ee,yt=class extends qt{constructor(e=new Bt,t=new qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(nc.fromBufferAttribute(d,e),a?Mo.addScaledVector(nc,f):Mo.addScaledVector(nc.sub(t),f))}t.add(Mo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(vo.containsPoint(us.origin)===!1&&(us.intersectSphere(vo,Jf)===null||us.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(jf.copy(r).invert(),us.copy(e.ray).applyMatrix4(jf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],w=Math.max(g.start,u.start),R=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=w,T=R;v<T;v+=3){let _=o.getX(v),S=o.getX(v+1),E=o.getX(v+2);s=So(this,p,e,n,c,f,d,_,S,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let w=o.getX(g),R=o.getX(g+1),v=o.getX(g+2);s=So(this,a,e,n,c,f,d,w,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],w=Math.max(g.start,u.start),R=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=w,T=R;v<T;v+=3){let _=v,S=v+1,E=v+2;s=So(this,p,e,n,c,f,d,_,S,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let w=g,R=g+1,v=g+2;s=So(this,a,e,n,c,f,d,w,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function lp(i,e,t,n,s,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ki,o),l===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wo);return c<t.near||c>t.far?null:{distance:c,point:wo.clone(),object:i}}function So(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,yo),i.getVertexPosition(l,_o),i.getVertexPosition(c,bo);let f=lp(i,e,t,n,yo,_o,bo,$f);if(f){let d=new ee;vs.getBarycoord($f,yo,_o,bo,d),s&&(f.uv=vs.getInterpolatedAttribute(s,o,l,c,d,new Ze)),r&&(f.uv1=vs.getInterpolatedAttribute(r,o,l,c,d,new Ze)),a&&(f.normal=vs.getInterpolatedAttribute(a,o,l,c,d,new ee),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new ee,materialIndex:0};vs.getNormal(yo,_o,bo,h.normal),f.face=h,f.barycoord=d}return f}var bs=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function m(x,g,p,w,R,v,T,_,S,E,y){let M=v/S,I=T/E,k=v/2,C=T/2,L=_/2,z=S+1,F=E+1,V=0,N=0,D=new ee;for(let b=0;b<F;b++){let U=b*I-C;for(let P=0;P<z;P++){let O=P*M-k;D[x]=O*w,D[g]=U*R,D[p]=L,c.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[p]=_>0?1:-1,f.push(D.x,D.y,D.z),d.push(P/S),d.push(1-b/E),V+=1}}for(let b=0;b<E;b++)for(let U=0;U<S;U++){let P=h+U+z*b,O=h+U+z*(b+1),A=h+(U+1)+z*(b+1),B=h+(U+1)+z*b;l.push(P,O,B),l.push(O,A,B),N+=6}o.addGroup(u,N,y),u+=N,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function fp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var hp={clone:sr,merge:xn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends mi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},es=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new ee,Kf=new Ze,Qf=new Ze,dn=class extends es{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Qf),t.subVectors(Qf,Kf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Ws=1,nl=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new dn(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new dn(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new dn(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new dn(Gs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new dn(Gs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(d,h,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jo=class extends mn{constructor(e,t,n,s,r,a,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=Rn),new nl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ic=new ee,pp=new ee,mp=new et,Ii=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ic.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mp.getNormalMatrix(e),s=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Fi,Eo=new ee,zr=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],h=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],w=s[13],R=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,g-u,v-p).normalize(),n[1].setComponents(l+r,h+c,g+u,v+p).normalize(),n[2].setComponents(l+a,h+f,g+m,v+w).normalize(),n[3].setComponents(l-a,h-f,g-m,v-w).normalize(),n[4].setComponents(l-o,h-d,g-x,v-R).normalize(),t===Di)n[5].setComponents(l+o,h+d,g+x,v+R).normalize();else if(t===Ho)n[5].setComponents(o,d,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gp(i){let e=new WeakMap;function t(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<d.length;u++){let m=d[h],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gi=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=e/o,h=t/l,u=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let w=p*h-a;for(let R=0;R<c;R++){let v=R*d-r;m.push(v,-w,0),x.push(0,0,1),g.push(R/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let R=w+c*p,v=w+c*(p+1),T=w+1+c*(p+1),_=w+1+c*p;u.push(R,v,_),u.push(v,T,_)}this.setIndex(u),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,H0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:xp,alphahash_pars_fragment:vp,alphamap_fragment:yp,alphamap_pars_fragment:_p,alphatest_fragment:bp,alphatest_pars_fragment:Mp,aomap_fragment:wp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Cp,bsdfs:Rp,iridescence_fragment:Pp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:zp,color_vertex:kp,common:Bp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:jp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:$p,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:lm,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:cm,lights_toon_fragment:fm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Mm,map_fragment:wm,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Pm,morphnormal_vertex:Im,morphtarget_pars_vertex:Dm,morphtarget_vertex:Lm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:jm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:o0,specularmap_pars_fragment:a0,tonemapping_fragment:c0,tonemapping_pars_fragment:l0,transmission_fragment:f0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:v0,backgroundCube_frag:y0,cube_vert:_0,cube_frag:b0,depth_vert:M0,depth_frag:w0,distanceRGBA_vert:S0,distanceRGBA_frag:E0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:D0,meshlambert_frag:L0,meshmatcap_vert:U0,meshmatcap_frag:N0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:B0,meshphysical_frag:V0,meshtoon_vert:H0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:j0},Ae={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Cn={basic:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:xn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:xn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Re(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:xn([Ae.points,Ae.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:xn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:xn([Ae.common,Ae.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:xn([Ae.sprite,Ae.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:xn([Ae.common,Ae.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:xn([Ae.lights,Ae.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Cn.physical={uniforms:xn([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var To={r:0,b:0,g:0},ps=new kt,J0=new wt;function $0(i,e,t,n,s,r,a){let o=new Re(0),l=r===!0?0:1,c,f,d=null,h=0,u=null;function m(w){let R=w.isScene===!0?w.background:null;return R&&R.isTexture&&(R=(w.backgroundBlurriness>0?t:e).get(R)),R}function x(w){let R=!1,v=m(w);v===null?p(o,l):v&&v.isColor&&(p(v,1),R=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,R){let v=m(R);v&&(v.isCubeTexture||v.mapping===ua)?(f===void 0&&(f=new yt(new bs(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:sr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ps.copy(R.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(ps)),f.material.toneMapped=ht.getTransfer(v.colorSpace)!==bt,(d!==v||h!==v.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,d=v,h=v.version,u=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new yt(new gi(2,2),new tn({name:"BackgroundMaterial",uniforms:sr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=ht.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,R){w.getRGB(To,jh(i)),n.buffers.color.setClear(To.r,To.g,To.b,R,a)}return{getClearColor:function(){return o},setClearColor:function(w,R=1){o.set(w),l=R,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:g}}function K0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(M,I,k,C,L){let z=!1,F=d(C,k,I);r!==F&&(r=F,c(r.object)),z=u(M,C,k,L),z&&m(M,C,k,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(M,I,k,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function f(M){return i.deleteVertexArray(M)}function d(M,I,k){let C=k.wireframe===!0,L=n[M.id];L===void 0&&(L={},n[M.id]=L);let z=L[I.id];z===void 0&&(z={},L[I.id]=z);let F=z[C];return F===void 0&&(F=h(l()),z[C]=F),F}function h(M){let I=[],k=[],C=[];for(let L=0;L<t;L++)I[L]=0,k[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:C,object:M,attributes:{},index:null}}function u(M,I,k,C){let L=r.attributes,z=I.attributes,F=0,V=k.getAttributes();for(let N in V)if(V[N].location>=0){let b=L[N],U=z[N];if(U===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(U=M.instanceColor)),b===void 0||b.attribute!==U||U&&b.data!==U.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function m(M,I,k,C){let L={},z=I.attributes,F=0,V=k.getAttributes();for(let N in V)if(V[N].location>=0){let b=z[N];b===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(b=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(b=M.instanceColor));let U={};U.attribute=b,b&&b.data&&(U.data=b.data),L[N]=U,F++}r.attributes=L,r.attributesNum=F,r.index=C}function x(){let M=r.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let k=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;k[M]=1,C[M]===0&&(i.enableVertexAttribArray(M),C[M]=1),L[M]!==I&&(i.vertexAttribDivisor(M,I),L[M]=I)}function w(){let M=r.newAttributes,I=r.enabledAttributes;for(let k=0,C=I.length;k<C;k++)I[k]!==M[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function R(M,I,k,C,L,z,F){F===!0?i.vertexAttribIPointer(M,I,k,L,z):i.vertexAttribPointer(M,I,k,C,L,z)}function v(M,I,k,C){x();let L=C.attributes,z=k.getAttributes(),F=I.defaultAttributeValues;for(let V in z){let N=z[V];if(N.location>=0){let D=L[V];if(D===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),D!==void 0){let b=D.normalized,U=D.itemSize,P=e.get(D);if(P===void 0)continue;let O=P.buffer,A=P.type,B=P.bytesPerElement,W=A===i.INT||A===i.UNSIGNED_INT||D.gpuType===Ll;if(D.isInterleavedBufferAttribute){let Z=D.data,K=Z.stride,te=D.offset;if(Z.isInstancedInterleavedBuffer){for(let H=0;H<N.locationSize;H++)p(N.location+H,Z.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let H=0;H<N.locationSize;H++)g(N.location+H);i.bindBuffer(i.ARRAY_BUFFER,O);for(let H=0;H<N.locationSize;H++)R(N.location+H,U/N.locationSize,A,b,K*B,(te+U/N.locationSize*H)*B,W)}else{if(D.isInstancedBufferAttribute){for(let Z=0;Z<N.locationSize;Z++)p(N.location+Z,D.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<N.locationSize;Z++)g(N.location+Z);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Z=0;Z<N.locationSize;Z++)R(N.location+Z,U/N.locationSize,A,b,U*B,U/N.locationSize*Z*B,W)}}else if(F!==void 0){let b=F[V];if(b!==void 0)switch(b.length){case 2:i.vertexAttrib2fv(N.location,b);break;case 3:i.vertexAttrib3fv(N.location,b);break;case 4:i.vertexAttrib4fv(N.location,b);break;default:i.vertexAttrib1fv(N.location,b)}}}}w()}function T(){E();for(let M in n){let I=n[M];for(let k in I){let C=I[k];for(let L in C)f(C[L].object),delete C[L];delete I[k]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let k in I){let C=I[k];for(let L in C)f(C[L].object),delete C[L];delete I[k]}delete n[M.id]}function S(M){for(let I in n){let k=n[I];if(k[M.id]===void 0)continue;let C=k[M.id];for(let L in C)f(C[L].object),delete C[L];delete k[M.id]}}function E(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Q0(i,e,t){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let u=0;for(let m=0;m<d;m++)u+=f[m];t.update(u,n,1)}function l(c,f,d,h){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)a(c[m],f[m],h[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=f[x]*h[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function e1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==si&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ui&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==pi&&!E)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:v,vertexTextures:T,maxSamples:_}}function t1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ii,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,u){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let w=r?0:n,R=w*4,v=p.clippingState||null;l.value=v,v=f(m,h,R,u);for(let T=0;T!==R;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,u,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,v=u;R!==x;++R,v+=4)a.copy(d[R]).applyMatrix4(w,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function n1(i){let e=new WeakMap;function t(a,o){return o===Mc?a.mapping=Qs:o===wc&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mc||o===wc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new il(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Jo=class extends es{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=4,eh=[.125,.215,.35,.446,.526,.582],ys=20,sc=new Jo,th=new Re,rc=null,oc=0,ac=0,cc=!1,gs=(1+Math.sqrt(5))/2,Xs=1/gs,nh=[new ee(-gs,Xs,0),new ee(gs,Xs,0),new ee(-Xs,0,gs),new ee(Xs,0,gs),new ee(0,gs,-Xs),new ee(0,gs,Xs),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)],$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=cc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Wr,format:si,colorSpace:cr,depthBuffer:!1},s=ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(r)),this._blurMaterial=s1(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,sc)}_sceneToCubeUV(e,t,n,s){let o=new dn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(th),f.toneMapping=$i,f.autoClear=!1;let u=new qo({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new yt(new bs,u),x=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,x=!0):(u.color.copy(th),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let R=this._cubeSize;Ao(s,w*R,p>2?R:0,R,R),f.setRenderTarget(s),x&&f.render(m,o),f.render(e,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,sc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(s-r-1)%nh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new yt(this._lodPlanes[s],c),h=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ys-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);let p=[],w=0;for(let S=0;S<ys;++S){let E=S/x,y=Math.exp(-E*E/2);p.push(y),S===0?w+=y:S<g&&(w+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:R}=this;h.dTheta.value=m,h.mipInt.value=R-n;let v=this._sizeLods[s],T=3*v*(s>R-Ys?s-R+Ys:0),_=4*(this._cubeSize-v);Ao(t,T,_,3*v,2*v),l.setRenderTarget(t),l.render(d,sc)}};function i1(i){let e=[],t=[],n=[],s=i,r=i-Ys+1+eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ys?l=eh[a-i+Ys-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*u),R=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let _=0;_<u;_++){let S=_%3*2/3-1,E=_>2?0:-1,y=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];w.set(y,x*m*_),R.set(h,g*m*_);let M=[_,_,_,_,_,_];v.set(M,p*m*_)}let T=new Bt;T.setAttribute("position",new zt(w,x)),T.setAttribute("uv",new zt(R,g)),T.setAttribute("faceIndex",new zt(v,p)),e.push(T),s>Ys&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ih(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function s1(i,e,t){let n=new Float32Array(ys),s=new ee(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function sh(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function rh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function r1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Mc||l===wc,f=l===Qs||l===er;if(c||f){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new $o(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return c&&u&&u.height>0||f&&u&&s(u)?(t===null&&(t=new $o(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function o1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a1(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(d){let h=[],u=d.index,m=d.attributes.position,x=0;if(u!==null){let w=u.array;x=u.version;for(let R=0,v=w.length;R<v;R+=3){let T=w[R+0],_=w[R+1],S=w[R+2];h.push(T,_,_,S,S,T)}}else if(m!==void 0){let w=m.array;x=m.version;for(let R=0,v=w.length/3-1;R<v;R+=3){let T=R+0,_=R+1,S=R+2;h.push(T,_,_,S,S,T)}}else return;let g=new(Yh(h)?Zo:Yo)(h,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function c1(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,h*a,m),t.update(u,n,m))}function f(h,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function d(h,u,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=u[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function l1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f1(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let y=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],R=0;u===!0&&(R=1),m===!0&&(R=2),x===!0&&(R=3);let v=o.attributes.position.count*R,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*T*4*d),S=new ir(_,v,T,d);S.type=pi,S.needsUpdate=!0;let E=R*4;for(let M=0;M<d;M++){let I=g[M],k=p[M],C=w[M],L=v*T*4*M;for(let z=0;z<I.count;z++){let F=z*E;u===!0&&(s.fromBufferAttribute(I,z),_[L+F+0]=s.x,_[L+F+1]=s.y,_[L+F+2]=s.z,_[L+F+3]=0),m===!0&&(s.fromBufferAttribute(k,z),_[L+F+4]=s.x,_[L+F+5]=s.y,_[L+F+6]=s.z,_[L+F+7]=0),x===!0&&(s.fromBufferAttribute(C,z),_[L+F+8]=s.x,_[L+F+9]=s.y,_[L+F+10]=s.z,_[L+F+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:S,size:new Ze(v,T)},n.set(o,h),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function h1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ts=class extends mn{constructor(e,t,n,s,r,a,o,l,c,f=js){if(f!==js&&f!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===js&&(n=ri),n===void 0&&f===nr&&(n=tr),super(null,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$h=new mn,oh=new ts(1,1),Kh=new ir,Qh=new tl,eu=new jo,ah=[],ch=[],lh=new Float32Array(16),fh=new Float32Array(9),hh=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pa(i,e){let t=ch[e];t===void 0&&(t=new Int32Array(e),ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Jt(t,n)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;fh.set(n),i.uniformMatrix3fv(this.addr,!1,fh),Jt(t,n)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),Jt(t,n)}}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(oh.compareFunction=qh,r=oh):r=$h,t.setTexture2D(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qh,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eu,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kh,s)}function I1(i){switch(i){case 5126:return u1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return b1;case 35669:case 35673:return M1;case 5125:return w1;case 36294:return S1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(i,e){i.uniform1fv(this.addr,e)}function L1(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function U1(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function N1(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function F1(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O1(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z1(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function V1(i,e){i.uniform3iv(this.addr,e)}function H1(i,e){i.uniform4iv(this.addr,e)}function G1(i,e){i.uniform1uiv(this.addr,e)}function W1(i,e){i.uniform2uiv(this.addr,e)}function X1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function Y1(i,e,t){let n=this.cache,s=e.length,r=pa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$h,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=pa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qh,r[a])}function j1(i,e,t){let n=this.cache,s=e.length,r=pa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||eu,r[a])}function J1(i,e,t){let n=this.cache,s=e.length,r=pa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kh,r[a])}function $1(i){switch(i){case 5126:return D1;case 35664:return L1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return B1;case 35668:case 35672:return V1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return J1}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$1(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function uh(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uh(t,c===void 0?new sl(o,i,e):new rl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ol(o),uh(t,d)),t=d}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);K1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q1=37297,eg=0;function tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ph=new et;function ng(i){ht._getMatrix(ph,ht.workingColorSpace,i);let e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case da:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+tg(i.getShaderSource(e),a)}else return s}function ig(i,e){let t=ng(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sg(i,e){let t;switch(e){case Rd:t="Linear";break;case Pd:t="Reinhard";break;case Id:t="Cineon";break;case Dd:t="ACESFilmic";break;case Ud:t="AgX";break;case Nd:t="Neutral";break;case Ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Co=new ee;function rg(){ht.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(lg,hg)}var fg=new Map;function hg(i,e){let t=Je[e];if(t===void 0){let n=fg.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(ug,dg)}function dg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ha?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function mg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function xg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ad:e="ENVMAP_BLENDING_MIX";break;case Cd:e="ENVMAP_BLENDING_ADD";break}return e}function vg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pg(t),c=mg(t),f=gg(t),d=xg(t),h=vg(t),u=og(t),m=ag(r),x=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ur).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(g=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Je.tonemapping_pars_fragment:"",t.toneMapping!==$i?sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ig("linearToOutputTexel",t.outputColorSpace),rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=al(a),a=gh(a,t),a=xh(a,t),o=al(o),o=gh(o,t),o=xh(o,t),a=vh(a),o=vh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=w+g+a,v=w+p+o,T=dh(s,s.VERTEX_SHADER,R),_=dh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,_),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(_).trim(),z=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,_);else{let V=mh(s,T,"vertex"),N=mh(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+V+`
`+N)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(C===""||L==="")&&(F=!1);F&&(I.diagnostics={runnable:z,programLog:k,vertexShader:{log:C,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(T),s.deleteShader(_),E=new $s(s,x),y=cg(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Q1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=_,this}var _g=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=_g++,this.code=e,this.usedTimes=0}};function bg(i,e,t,n,s,r,a){let o=new Xo,l=new cl,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,I,k,C){let L=k.fog,z=C.geometry,F=y.isMeshStandardMaterial?k.environment:null,V=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),N=V&&V.mapping===ua?V.image.height:null,D=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let b=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,U=b!==void 0?b.length:0,P=0;z.morphAttributes.position!==void 0&&(P=1),z.morphAttributes.normal!==void 0&&(P=2),z.morphAttributes.color!==void 0&&(P=3);let O,A,B,W;if(D){let Ce=Cn[D];O=Ce.vertexShader,A=Ce.fragmentShader}else O=y.vertexShader,A=y.fragmentShader,l.update(y),B=l.getVertexShaderID(y),W=l.getFragmentShaderID(y);let Z=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),te=C.isInstancedMesh===!0,H=C.isBatchedMesh===!0,j=!!y.map,ne=!!y.matcap,fe=!!V,q=!!y.aoMap,ae=!!y.lightMap,le=!!y.bumpMap,ye=!!y.normalMap,ge=!!y.displacementMap,we=!!y.emissiveMap,pe=!!y.metalnessMap,Y=!!y.roughnessMap,G=y.anisotropy>0,re=y.clearcoat>0,ve=y.dispersion>0,_e=y.iridescence>0,xe=y.sheen>0,Ne=y.transmission>0,Te=G&&!!y.anisotropyMap,Le=re&&!!y.clearcoatMap,ot=re&&!!y.clearcoatNormalMap,be=re&&!!y.clearcoatRoughnessMap,Ue=_e&&!!y.iridescenceMap,Oe=_e&&!!y.iridescenceThicknessMap,Ge=xe&&!!y.sheenColorMap,Pe=xe&&!!y.sheenRoughnessMap,We=!!y.specularMap,Ye=!!y.specularColorMap,pt=!!y.specularIntensityMap,ie=Ne&&!!y.transmissionMap,$=Ne&&!!y.thicknessMap,J=!!y.gradientMap,Q=!!y.alphaMap,ce=y.alphaTest>0,de=!!y.alphaHash,Me=!!y.extensions,Fe=$i;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Ie={shaderID:D,shaderType:y.type,shaderName:y.name,vertexShader:O,fragmentShader:A,defines:y.defines,customVertexShaderID:B,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:H,batchingColor:H&&C._colorsTexture!==null,instancing:te,instancingColor:te&&C.instanceColor!==null,instancingMorph:te&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:cr,alphaToCoverage:!!y.alphaToCoverage,map:j,matcap:ne,envMap:fe,envMapMode:fe&&V.mapping,envMapCubeUVHeight:N,aoMap:q,lightMap:ae,bumpMap:le,normalMap:ye,displacementMap:h&&ge,emissiveMap:we,normalMapObjectSpace:ye&&y.normalMapType===kd,normalMapTangentSpace:ye&&y.normalMapType===Bl,metalnessMap:pe,roughnessMap:Y,anisotropy:G,anisotropyMap:Te,clearcoat:re,clearcoatMap:Le,clearcoatNormalMap:ot,clearcoatRoughnessMap:be,dispersion:ve,iridescence:_e,iridescenceMap:Ue,iridescenceThicknessMap:Oe,sheen:xe,sheenColorMap:Ge,sheenRoughnessMap:Pe,specularMap:We,specularColorMap:Ye,specularIntensityMap:pt,transmission:Ne,transmissionMap:ie,thicknessMap:$,gradientMap:J,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:ce,alphaHash:de,combine:y.combine,mapUv:j&&x(y.map.channel),aoMapUv:q&&x(y.aoMap.channel),lightMapUv:ae&&x(y.lightMap.channel),bumpMapUv:le&&x(y.bumpMap.channel),normalMapUv:ye&&x(y.normalMap.channel),displacementMapUv:ge&&x(y.displacementMap.channel),emissiveMapUv:we&&x(y.emissiveMap.channel),metalnessMapUv:pe&&x(y.metalnessMap.channel),roughnessMapUv:Y&&x(y.roughnessMap.channel),anisotropyMapUv:Te&&x(y.anisotropyMap.channel),clearcoatMapUv:Le&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(y.sheenRoughnessMap.channel),specularMapUv:We&&x(y.specularMap.channel),specularColorMapUv:Ye&&x(y.specularColorMap.channel),specularIntensityMapUv:pt&&x(y.specularIntensityMap.channel),transmissionMapUv:ie&&x(y.transmissionMap.channel),thicknessMapUv:$&&x(y.thicknessMap.channel),alphaMapUv:Q&&x(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||G),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(j||Q),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:K,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:P,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:j&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===On,flipSided:y.side===pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Me&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&y.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(w(M,y),R(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function R(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let M=m[y.type],I;if(M){let k=Cn[M];I=hp.clone(k.uniforms)}else I=y.uniforms;return I}function T(y,M){let I;for(let k=0,C=f.length;k<C;k++){let L=f[k];if(L.cacheKey===M){I=L,++I.usedTimes;break}}return I===void 0&&(I=new yg(i,M,y,r),f.push(I)),I}function _(y){if(--y.usedTimes===0){let M=f.indexOf(y);f[M]=f[f.length-1],f.pop(),y.destroy()}}function S(y){l.remove(y)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:_,releaseShaderCache:S,programs:f,dispose:E}}function Mg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,u,m,x,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,h,u,m,x,g){let p=a(d,h,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(d,h,u,m,x,g){let p=a(d,h,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||wg),n.length>1&&n.sort(h||_h),s.length>1&&s.sort(h||_h)}function f(){for(let d=e,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bh,i.set(n,[a])):s>=r.length?(a=new bh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new Re};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function Tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ag=0;function Cg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Rg(i){let e=new Eg,t=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ee);let s=new ee,r=new wt,a=new wt;function o(c){let f=0,d=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,w=0,R=0,v=0,T=0,_=0,S=0;c.sort(Cg);for(let y=0,M=c.length;y<M;y++){let I=c[y],k=I.color,C=I.intensity,L=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=k.r*C,d+=k.g*C,h+=k.b*C;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],C);S++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,N=t.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=z,n.directionalShadowMatrix[u]=I.shadow.matrix,w++}n.directional[u]=F,u++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(k).multiplyScalar(C),F.distance=L,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[x]=F;let V=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,V.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[x]=V.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=z,v++}x++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(k).multiplyScalar(C),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=F,g++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let V=I.shadow,N=t.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=I.shadow.matrix,R++}n.point[m]=F,m++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(C),F.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==u||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==w||E.numPointShadows!==R||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==S)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=v+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=S,E.directionalLength=u,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=w,E.numPointShadows=R,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=S,n.version=Ag++)}function l(c,f){let d=0,h=0,u=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let R=c[p];if(R.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(R.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(R.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(R.width*.5,0,0),v.halfHeight.set(0,R.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(R.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(R.matrixWorld),v.position.applyMatrix4(g),h++}else if(R.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(R.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let e=new Rg(i),t=[],n=[];function s(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Pg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Mh(i),e.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fl=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hl=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`;function Lg(i,e,t){let n=new zr,s=new Ze,r=new Ze,a=new Mt,o=new fl({depthPacking:zd}),l=new hl,c={},f=t.maxTextureSize,d={[Ki]:pn,[pn]:Ki,[On]:On},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Ig,fragmentShader:Dg}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(_,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ji),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let C=p!==Pi&&this.type===Pi,L=p===Pi&&this.type!==Pi;for(let z=0,F=_.length;z<F;z++){let V=_[z],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let D=N.getFrameExtents();if(s.multiply(D),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/D.x),s.x=r.x*D.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/D.y),s.y=r.y*D.y,N.mapSize.y=r.y)),N.map===null||C===!0||L===!0){let U=this.type!==Pi?{minFilter:kn,magFilter:kn}:{};N.map!==null&&N.map.dispose(),N.map=new Bn(s.x,s.y,U),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let b=N.getViewportCount();for(let U=0;U<b;U++){let P=N.getViewport(U);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),k.viewport(a),N.updateMatrices(V,U),n=N.getFrustum(),v(S,E,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Pi&&w(N,E),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,I)};function w(_,S){let E=e.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Bn(s.x,s.y)),h.uniforms.shadow_pass.value=_.map.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(S,null,E,h,x,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(S,null,E,u,x,null)}function R(_,S,E,y){let M=null,I=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)M=I;else if(M=E.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let k=M.uuid,C=S.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let z=L[C];z===void 0&&(z=M.clone(),L[C]=z,S.addEventListener("dispose",T)),M=z}if(M.visible=S.visible,M.wireframe=S.wireframe,y===Pi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=E}return M}function v(_,S,E,y,M){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Pi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let C=e.update(_),L=_.material;if(Array.isArray(L)){let z=C.groups;for(let F=0,V=z.length;F<V;F++){let N=z[F],D=L[N.materialIndex];if(D&&D.visible){let b=R(_,D,y,M);_.onBeforeShadow(i,_,S,E,C,b,N),i.renderBufferDirect(E,null,C,b,_,N),_.onAfterShadow(i,_,S,E,C,b,N)}}}else if(L.visible){let z=R(_,L,y,M);_.onBeforeShadow(i,_,S,E,C,z,null),i.renderBufferDirect(E,null,C,z,_,null),_.onAfterShadow(i,_,S,E,C,z,null)}}let k=_.children;for(let C=0,L=k.length;C<L;C++)v(k[C],S,E,y,M)}function T(_){_.target.removeEventListener("dispose",T);for(let E in c){let y=c[E],M=_.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Ug={[mc]:gc,[xc]:_c,[vc]:bc,[Ks]:yc,[gc]:mc,[_c]:xc,[bc]:vc,[yc]:Ks};function Ng(i,e){function t(){let ie=!1,$=new Mt,J=null,Q=new Mt(0,0,0,0);return{setMask:function(ce){J!==ce&&!ie&&(i.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){ie=ce},setClear:function(ce,de,Me,Fe,Ie){Ie===!0&&(ce*=Fe,de*=Fe,Me*=Fe),$.set(ce,de,Me,Fe),Q.equals($)===!1&&(i.clearColor(ce,de,Me,Fe),Q.copy($))},reset:function(){ie=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let ie=!1,$=!1,J=null,Q=null,ce=null;return{setReversed:function(de){if($!==de){let Me=e.get("EXT_clip_control");$?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);let Fe=ce;ce=null,this.setClear(Fe)}$=de},getReversed:function(){return $},setTest:function(de){de?Z(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(de){J!==de&&!ie&&(i.depthMask(de),J=de)},setFunc:function(de){if($&&(de=Ug[de]),Q!==de){switch(de){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=de}},setLocked:function(de){ie=de},setClear:function(de){ce!==de&&($&&(de=1-de),i.clearDepth(de),ce=de)},reset:function(){ie=!1,J=null,Q=null,ce=null,$=!1}}}function s(){let ie=!1,$=null,J=null,Q=null,ce=null,de=null,Me=null,Fe=null,Ie=null;return{setTest:function(Ce){ie||(Ce?Z(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ce){$!==Ce&&!ie&&(i.stencilMask(Ce),$=Ce)},setFunc:function(Ce,ze,$e){(J!==Ce||Q!==ze||ce!==$e)&&(i.stencilFunc(Ce,ze,$e),J=Ce,Q=ze,ce=$e)},setOp:function(Ce,ze,$e){(de!==Ce||Me!==ze||Fe!==$e)&&(i.stencilOp(Ce,ze,$e),de=Ce,Me=ze,Fe=$e)},setLocked:function(Ce){ie=Ce},setClear:function(Ce){Ie!==Ce&&(i.clearStencil(Ce),Ie=Ce)},reset:function(){ie=!1,$=null,J=null,Q=null,ce=null,de=null,Me=null,Fe=null,Ie=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,w=null,R=null,v=null,T=null,_=null,S=new Re(0,0,0),E=0,y=!1,M=null,I=null,k=null,C=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=V>=2);let D=null,b={},U=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),O=new Mt().fromArray(U),A=new Mt().fromArray(P);function B(ie,$,J,Q){let ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(ie,de),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<J;Me++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D($+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}let W={};W[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Ks),le(!1),ye(Sf),Z(i.CULL_FACE),q(Ji);function Z(ie){f[ie]!==!0&&(i.enable(ie),f[ie]=!0)}function K(ie){f[ie]!==!1&&(i.disable(ie),f[ie]=!1)}function te(ie,$){return d[ie]!==$?(i.bindFramebuffer(ie,$),d[ie]=$,ie===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),ie===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function H(ie,$){let J=u,Q=!1;if(ie){J=h.get($),J===void 0&&(J=[],h.set($,J));let ce=ie.textures;if(J.length!==ce.length||J[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Me=ce.length;de<Me;de++)J[de]=i.COLOR_ATTACHMENT0+de;J.length=ce.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function j(ie){return m!==ie?(i.useProgram(ie),m=ie,!0):!1}let ne={[xs]:i.FUNC_ADD,[fd]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};ne[ud]=i.MIN,ne[dd]=i.MAX;let fe={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[vd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function q(ie,$,J,Q,ce,de,Me,Fe,Ie,Ce){if(ie===Ji){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),ie!==ld){if(ie!==g||Ce!==y){if((p!==xs||v!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,v=xs),Ce)switch(ie){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ef:i.blendFunc(i.ONE,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ef:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Af:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}w=null,R=null,T=null,_=null,S.set(0,0,0),E=0,g=ie,y=Ce}return}ce=ce||$,de=de||J,Me=Me||Q,($!==p||ce!==v)&&(i.blendEquationSeparate(ne[$],ne[ce]),p=$,v=ce),(J!==w||Q!==R||de!==T||Me!==_)&&(i.blendFuncSeparate(fe[J],fe[Q],fe[de],fe[Me]),w=J,R=Q,T=de,_=Me),(Fe.equals(S)===!1||Ie!==E)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Ie),S.copy(Fe),E=Ie),g=ie,y=!1}function ae(ie,$){ie.side===On?K(i.CULL_FACE):Z(i.CULL_FACE);let J=ie.side===pn;$&&(J=!J),le(J),ie.blending===Zs&&ie.transparent===!1?q(Ji):q(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),a.setFunc(ie.depthFunc),a.setTest(ie.depthTest),a.setMask(ie.depthWrite),r.setMask(ie.colorWrite);let Q=ie.stencilWrite;o.setTest(Q),Q&&(o.setMask(ie.stencilWriteMask),o.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),o.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),we(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(ie){M!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),M=ie)}function ye(ie){ie!==ad?(Z(i.CULL_FACE),ie!==I&&(ie===Sf?i.cullFace(i.BACK):ie===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=ie}function ge(ie){ie!==k&&(F&&i.lineWidth(ie),k=ie)}function we(ie,$,J){ie?(Z(i.POLYGON_OFFSET_FILL),(C!==$||L!==J)&&(i.polygonOffset($,J),C=$,L=J)):K(i.POLYGON_OFFSET_FILL)}function pe(ie){ie?Z(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Y(ie){ie===void 0&&(ie=i.TEXTURE0+z-1),D!==ie&&(i.activeTexture(ie),D=ie)}function G(ie,$,J){J===void 0&&(D===null?J=i.TEXTURE0+z-1:J=D);let Q=b[J];Q===void 0&&(Q={type:void 0,texture:void 0},b[J]=Q),(Q.type!==ie||Q.texture!==$)&&(D!==J&&(i.activeTexture(J),D=J),i.bindTexture(ie,$||W[ie]),Q.type=ie,Q.texture=$)}function re(){let ie=b[D];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function ve(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function _e(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function xe(){try{i.texSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function be(){try{i.texStorage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ge(ie){O.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),O.copy(ie))}function Pe(ie){A.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),A.copy(ie))}function We(ie,$){let J=c.get($);J===void 0&&(J=new WeakMap,c.set($,J));let Q=J.get(ie);Q===void 0&&(Q=i.getUniformBlockIndex($,ie.name),J.set(ie,Q))}function Ye(ie,$){let Q=c.get($).get(ie);l.get($)!==Q&&(i.uniformBlockBinding($,Q,ie.__bindingPointIndex),l.set($,Q))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},D=null,b={},d={},h=new WeakMap,u=[],m=null,x=!1,g=null,p=null,w=null,R=null,v=null,T=null,_=null,S=new Re(0,0,0),E=0,y=!1,M=null,I=null,k=null,C=null,L=null,O.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:K,bindFramebuffer:te,drawBuffers:H,useProgram:j,setBlending:q,setMaterial:ae,setFlipSided:le,setCullFace:ye,setLineWidth:ge,setPolygonOffset:we,setScissorTest:pe,activeTexture:Y,bindTexture:G,unbindTexture:re,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:Ue,texImage3D:Oe,updateUBOMapping:We,uniformBlockBinding:Ye,texStorage2D:ot,texStorage3D:be,texSubImage2D:xe,texSubImage3D:Ne,compressedTexSubImage2D:Te,compressedTexSubImage3D:Le,scissor:Ge,viewport:Pe,reset:pt}}function wh(i,e,t,n){let s=Fg(n);switch(t){case Bh:return i*e;case Hh:return i*e;case Gh:return i*e*2;case Fl:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case Wh:return i*e*2/s.components*s.byteLength;case zl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case kl:return i*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bo:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xh:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fg(i){switch(i){case Ui:case Oh:return{byteLength:1,components:1};case Fr:case zh:case Wr:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case ri:case Ll:case pi:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Og(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(Y,G){return u?new OffscreenCanvas(Y,G):Go("canvas")}function x(Y,G,re){let ve=1,_e=pe(Y);if((_e.width>re||_e.height>re)&&(ve=re/Math.max(_e.width,_e.height)),ve<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let xe=Math.floor(ve*_e.width),Ne=Math.floor(ve*_e.height);d===void 0&&(d=m(xe,Ne));let Te=G?m(xe,Ne):d;return Te.width=xe,Te.height=Ne,Te.getContext("2d").drawImage(Y,0,0,xe,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+xe+"x"+Ne+")."),Te}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),Y;return Y}function g(Y){return Y.generateMipmaps}function p(Y){i.generateMipmap(Y)}function w(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(Y,G,re,ve,_e=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let xe=G;if(G===i.RED&&(re===i.FLOAT&&(xe=i.R32F),re===i.HALF_FLOAT&&(xe=i.R16F),re===i.UNSIGNED_BYTE&&(xe=i.R8)),G===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(xe=i.R8UI),re===i.UNSIGNED_SHORT&&(xe=i.R16UI),re===i.UNSIGNED_INT&&(xe=i.R32UI),re===i.BYTE&&(xe=i.R8I),re===i.SHORT&&(xe=i.R16I),re===i.INT&&(xe=i.R32I)),G===i.RG&&(re===i.FLOAT&&(xe=i.RG32F),re===i.HALF_FLOAT&&(xe=i.RG16F),re===i.UNSIGNED_BYTE&&(xe=i.RG8)),G===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(xe=i.RG8UI),re===i.UNSIGNED_SHORT&&(xe=i.RG16UI),re===i.UNSIGNED_INT&&(xe=i.RG32UI),re===i.BYTE&&(xe=i.RG8I),re===i.SHORT&&(xe=i.RG16I),re===i.INT&&(xe=i.RG32I)),G===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),re===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),re===i.UNSIGNED_INT&&(xe=i.RGB32UI),re===i.BYTE&&(xe=i.RGB8I),re===i.SHORT&&(xe=i.RGB16I),re===i.INT&&(xe=i.RGB32I)),G===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),re===i.UNSIGNED_INT&&(xe=i.RGBA32UI),re===i.BYTE&&(xe=i.RGBA8I),re===i.SHORT&&(xe=i.RGBA16I),re===i.INT&&(xe=i.RGBA32I)),G===i.RGB&&re===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),G===i.RGBA){let Ne=_e?da:ht.getTransfer(ve);re===i.FLOAT&&(xe=i.RGBA32F),re===i.HALF_FLOAT&&(xe=i.RGBA16F),re===i.UNSIGNED_BYTE&&(xe=Ne===bt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function v(Y,G){let re;return Y?G===null||G===ri||G===tr?re=i.DEPTH24_STENCIL8:G===pi?re=i.DEPTH32F_STENCIL8:G===Fr&&(re=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===ri||G===tr?re=i.DEPTH_COMPONENT24:G===pi?re=i.DEPTH_COMPONENT32F:G===Fr&&(re=i.DEPTH_COMPONENT16),re}function T(Y,G){return g(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==kn&&Y.minFilter!==Rn?Math.log2(Math.max(G.width,G.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?G.mipmaps.length:1}function _(Y){let G=Y.target;G.removeEventListener("dispose",_),E(G),G.isVideoTexture&&f.delete(G)}function S(Y){let G=Y.target;G.removeEventListener("dispose",S),M(G)}function E(Y){let G=n.get(Y);if(G.__webglInit===void 0)return;let re=Y.source,ve=h.get(re);if(ve){let _e=ve[G.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&y(Y),Object.keys(ve).length===0&&h.delete(re)}n.remove(Y)}function y(Y){let G=n.get(Y);i.deleteTexture(G.__webglTexture);let re=Y.source,ve=h.get(re);delete ve[G.__cacheKey],a.memory.textures--}function M(Y){let G=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(G.__webglFramebuffer[ve]))for(let _e=0;_e<G.__webglFramebuffer[ve].length;_e++)i.deleteFramebuffer(G.__webglFramebuffer[ve][_e]);else i.deleteFramebuffer(G.__webglFramebuffer[ve]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[ve])}else{if(Array.isArray(G.__webglFramebuffer))for(let ve=0;ve<G.__webglFramebuffer.length;ve++)i.deleteFramebuffer(G.__webglFramebuffer[ve]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let ve=0;ve<G.__webglColorRenderbuffer.length;ve++)G.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[ve]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let re=Y.textures;for(let ve=0,_e=re.length;ve<_e;ve++){let xe=n.get(re[ve]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(re[ve])}n.remove(Y)}let I=0;function k(){I=0}function C(){let Y=I;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),I+=1,Y}function L(Y){let G=[];return G.push(Y.wrapS),G.push(Y.wrapT),G.push(Y.wrapR||0),G.push(Y.magFilter),G.push(Y.minFilter),G.push(Y.anisotropy),G.push(Y.internalFormat),G.push(Y.format),G.push(Y.type),G.push(Y.generateMipmaps),G.push(Y.premultiplyAlpha),G.push(Y.flipY),G.push(Y.unpackAlignment),G.push(Y.colorSpace),G.join()}function z(Y,G){let re=n.get(Y);if(Y.isVideoTexture&&ge(Y),Y.isRenderTargetTexture===!1&&Y.version>0&&re.__version!==Y.version){let ve=Y.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(re,Y,G);return}}t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+G)}function F(Y,G){let re=n.get(Y);if(Y.version>0&&re.__version!==Y.version){A(re,Y,G);return}t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+G)}function V(Y,G){let re=n.get(Y);if(Y.version>0&&re.__version!==Y.version){A(re,Y,G);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+G)}function N(Y,G){let re=n.get(Y);if(Y.version>0&&re.__version!==Y.version){B(re,Y,G);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+G)}let D={[qn]:i.REPEAT,[_s]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},b={[kn]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},U={[Bd]:i.NEVER,[qd]:i.ALWAYS,[Vd]:i.LESS,[qh]:i.LEQUAL,[Hd]:i.EQUAL,[Xd]:i.GEQUAL,[Gd]:i.GREATER,[Wd]:i.NOTEQUAL};function P(Y,G){if(G.type===pi&&e.has("OES_texture_float_linear")===!1&&(G.magFilter===Rn||G.magFilter===Ua||G.magFilter===ao||G.magFilter===zn||G.minFilter===Rn||G.minFilter===Ua||G.minFilter===ao||G.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,D[G.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,D[G.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,D[G.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,b[G.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,b[G.minFilter]),G.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,U[G.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===kn||G.minFilter!==ao&&G.minFilter!==zn||G.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function O(Y,G){let re=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,G.addEventListener("dispose",_));let ve=G.source,_e=h.get(ve);_e===void 0&&(_e={},h.set(ve,_e));let xe=L(G);if(xe!==Y.__cacheKey){_e[xe]===void 0&&(_e[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,re=!0),_e[xe].usedTimes++;let Ne=_e[Y.__cacheKey];Ne!==void 0&&(_e[Y.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(G)),Y.__cacheKey=xe,Y.__webglTexture=_e[xe].texture}return re}function A(Y,G,re){let ve=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(ve=i.TEXTURE_3D);let _e=O(Y,G),xe=G.source;t.bindTexture(ve,Y.__webglTexture,i.TEXTURE0+re);let Ne=n.get(xe);if(xe.version!==Ne.__version||_e===!0){t.activeTexture(i.TEXTURE0+re);let Te=ht.getPrimaries(ht.workingColorSpace),Le=G.colorSpace===ji?null:ht.getPrimaries(G.colorSpace),ot=G.colorSpace===ji||Te===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let be=x(G.image,!1,s.maxTextureSize);be=we(G,be);let Ue=r.convert(G.format,G.colorSpace),Oe=r.convert(G.type),Ge=R(G.internalFormat,Ue,Oe,G.colorSpace,G.isVideoTexture);P(ve,G);let Pe,We=G.mipmaps,Ye=G.isVideoTexture!==!0,pt=Ne.__version===void 0||_e===!0,ie=xe.dataReady,$=T(G,be);if(G.isDepthTexture)Ge=v(G.format===nr,G.type),pt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ge,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,Ge,be.width,be.height,0,Ue,Oe,null));else if(G.isDataTexture)if(We.length>0){Ye&&pt&&t.texStorage2D(i.TEXTURE_2D,$,Ge,We[0].width,We[0].height);for(let J=0,Q=We.length;J<Q;J++)Pe=We[J],Ye?ie&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ue,Oe,Pe.data):t.texImage2D(i.TEXTURE_2D,J,Ge,Pe.width,Pe.height,0,Ue,Oe,Pe.data);G.generateMipmaps=!1}else Ye?(pt&&t.texStorage2D(i.TEXTURE_2D,$,Ge,be.width,be.height),ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,Ue,Oe,be.data)):t.texImage2D(i.TEXTURE_2D,0,Ge,be.width,be.height,0,Ue,Oe,be.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Ye&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,Ge,We[0].width,We[0].height,be.depth);for(let J=0,Q=We.length;J<Q;J++)if(Pe=We[J],G.format!==si)if(Ue!==null)if(Ye){if(ie)if(G.layerUpdates.size>0){let ce=wh(Pe.width,Pe.height,G.format,G.type);for(let de of G.layerUpdates){let Me=Pe.data.subarray(de*ce/Pe.data.BYTES_PER_ELEMENT,(de+1)*ce/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,de,Pe.width,Pe.height,1,Ue,Me)}G.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,be.depth,Ue,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ge,Pe.width,Pe.height,be.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pe.width,Pe.height,be.depth,Ue,Oe,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,Ge,Pe.width,Pe.height,be.depth,0,Ue,Oe,Pe.data)}else{Ye&&pt&&t.texStorage2D(i.TEXTURE_2D,$,Ge,We[0].width,We[0].height);for(let J=0,Q=We.length;J<Q;J++)Pe=We[J],G.format!==si?Ue!==null?Ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ue,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,J,Ge,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?ie&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Pe.width,Pe.height,Ue,Oe,Pe.data):t.texImage2D(i.TEXTURE_2D,J,Ge,Pe.width,Pe.height,0,Ue,Oe,Pe.data)}else if(G.isDataArrayTexture)if(Ye){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$,Ge,be.width,be.height,be.depth),ie)if(G.layerUpdates.size>0){let J=wh(be.width,be.height,G.format,G.type);for(let Q of G.layerUpdates){let ce=be.data.subarray(Q*J/be.data.BYTES_PER_ELEMENT,(Q+1)*J/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,be.width,be.height,1,Ue,Oe,ce)}G.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,Oe,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,be.width,be.height,be.depth,0,Ue,Oe,be.data);else if(G.isData3DTexture)Ye?(pt&&t.texStorage3D(i.TEXTURE_3D,$,Ge,be.width,be.height,be.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,Oe,be.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,be.width,be.height,be.depth,0,Ue,Oe,be.data);else if(G.isFramebufferTexture){if(pt)if(Ye)t.texStorage2D(i.TEXTURE_2D,$,Ge,be.width,be.height);else{let J=be.width,Q=be.height;for(let ce=0;ce<$;ce++)t.texImage2D(i.TEXTURE_2D,ce,Ge,J,Q,0,Ue,Oe,null),J>>=1,Q>>=1}}else if(We.length>0){if(Ye&&pt){let J=pe(We[0]);t.texStorage2D(i.TEXTURE_2D,$,Ge,J.width,J.height)}for(let J=0,Q=We.length;J<Q;J++)Pe=We[J],Ye?ie&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ue,Oe,Pe):t.texImage2D(i.TEXTURE_2D,J,Ge,Ue,Oe,Pe);G.generateMipmaps=!1}else if(Ye){if(pt){let J=pe(be);t.texStorage2D(i.TEXTURE_2D,$,Ge,J.width,J.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Oe,be)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Ue,Oe,be);g(G)&&p(ve),Ne.__version=xe.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function B(Y,G,re){if(G.image.length!==6)return;let ve=O(Y,G),_e=G.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+re);let xe=n.get(_e);if(_e.version!==xe.__version||ve===!0){t.activeTexture(i.TEXTURE0+re);let Ne=ht.getPrimaries(ht.workingColorSpace),Te=G.colorSpace===ji?null:ht.getPrimaries(G.colorSpace),Le=G.colorSpace===ji||Ne===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ot=G.isCompressedTexture||G.image[0].isCompressedTexture,be=G.image[0]&&G.image[0].isDataTexture,Ue=[];for(let Q=0;Q<6;Q++)!ot&&!be?Ue[Q]=x(G.image[Q],!0,s.maxCubemapSize):Ue[Q]=be?G.image[Q].image:G.image[Q],Ue[Q]=we(G,Ue[Q]);let Oe=Ue[0],Ge=r.convert(G.format,G.colorSpace),Pe=r.convert(G.type),We=R(G.internalFormat,Ge,Pe,G.colorSpace),Ye=G.isVideoTexture!==!0,pt=xe.__version===void 0||ve===!0,ie=_e.dataReady,$=T(G,Oe);P(i.TEXTURE_CUBE_MAP,G);let J;if(ot){Ye&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$,We,Oe.width,Oe.height);for(let Q=0;Q<6;Q++){J=Ue[Q].mipmaps;for(let ce=0;ce<J.length;ce++){let de=J[ce];G.format!==si?Ge!==null?Ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,de.width,de.height,Ge,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,We,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,0,0,de.width,de.height,Ge,Pe,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce,We,de.width,de.height,0,Ge,Pe,de.data)}}}else{if(J=G.mipmaps,Ye&&pt){J.length>0&&$++;let Q=pe(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(be){Ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ue[Q].width,Ue[Q].height,Ge,Pe,Ue[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Ue[Q].width,Ue[Q].height,0,Ge,Pe,Ue[Q].data);for(let ce=0;ce<J.length;ce++){let Me=J[ce].image[Q].image;Ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,Me.width,Me.height,Ge,Pe,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,We,Me.width,Me.height,0,Ge,Pe,Me.data)}}else{Ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ge,Pe,Ue[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Ge,Pe,Ue[Q]);for(let ce=0;ce<J.length;ce++){let de=J[ce];Ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,0,0,Ge,Pe,de.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce+1,We,Ge,Pe,de.image[Q])}}}g(G)&&p(i.TEXTURE_CUBE_MAP),xe.__version=_e.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function W(Y,G,re,ve,_e,xe){let Ne=r.convert(re.format,re.colorSpace),Te=r.convert(re.type),Le=R(re.internalFormat,Ne,Te,re.colorSpace),ot=n.get(G),be=n.get(re);if(be.__renderTarget=G,!ot.__hasExternalTextures){let Ue=Math.max(1,G.width>>xe),Oe=Math.max(1,G.height>>xe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,xe,Le,Ue,Oe,G.depth,0,Ne,Te,null):t.texImage2D(_e,xe,Le,Ue,Oe,0,Ne,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,Y),ye(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,_e,be.__webglTexture,0,le(G)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,_e,be.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(Y,G,re){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),G.depthBuffer){let ve=G.depthTexture,_e=ve&&ve.isDepthTexture?ve.type:null,xe=v(G.stencilBuffer,_e),Ne=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=le(G);ye(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,xe,G.width,G.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,xe,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,xe,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,Y)}else{let ve=G.textures;for(let _e=0;_e<ve.length;_e++){let xe=ve[_e],Ne=r.convert(xe.format,xe.colorSpace),Te=r.convert(xe.type),Le=R(xe.internalFormat,Ne,Te,xe.colorSpace),ot=le(G);re&&ye(G)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Le,G.width,G.height):ye(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Le,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Le,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(Y,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,Y),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=n.get(G.depthTexture);ve.__renderTarget=G,(!ve.__webglTexture||G.depthTexture.image.width!==G.width||G.depthTexture.image.height!==G.height)&&(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),z(G.depthTexture,0);let _e=ve.__webglTexture,xe=le(G);if(G.depthTexture.format===js)ye(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(G.depthTexture.format===nr)ye(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function te(Y){let G=n.get(Y),re=Y.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Y.depthTexture){let ve=Y.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),ve){let _e=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,ve.removeEventListener("dispose",_e)};ve.addEventListener("dispose",_e),G.__depthDisposeCallback=_e}G.__boundDepthTexture=ve}if(Y.depthTexture&&!G.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");K(G.__webglFramebuffer,Y)}else if(re){G.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[ve]),G.__webglDepthbuffer[ve]===void 0)G.__webglDepthbuffer[ve]=i.createRenderbuffer(),Z(G.__webglDepthbuffer[ve],Y,!1);else{let _e=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=G.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),Z(G.__webglDepthbuffer,Y,!1);else{let ve=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(Y,G,re){let ve=n.get(Y);G!==void 0&&W(ve.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&te(Y)}function j(Y){let G=Y.texture,re=n.get(Y),ve=n.get(G);Y.addEventListener("dispose",S);let _e=Y.textures,xe=Y.isWebGLCubeRenderTarget===!0,Ne=_e.length>1;if(Ne||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=G.version,a.memory.textures++),xe){re.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(G.mipmaps&&G.mipmaps.length>0){re.__webglFramebuffer[Te]=[];for(let Le=0;Le<G.mipmaps.length;Le++)re.__webglFramebuffer[Te][Le]=i.createFramebuffer()}else re.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(G.mipmaps&&G.mipmaps.length>0){re.__webglFramebuffer=[];for(let Te=0;Te<G.mipmaps.length;Te++)re.__webglFramebuffer[Te]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let Te=0,Le=_e.length;Te<Le;Te++){let ot=n.get(_e[Te]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&ye(Y)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Te=0;Te<_e.length;Te++){let Le=_e[Te];re.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[Te]);let ot=r.convert(Le.format,Le.colorSpace),be=r.convert(Le.type),Ue=R(Le.internalFormat,ot,be,Le.colorSpace,Y.isXRRenderTarget===!0),Oe=le(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ue,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,re.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(re.__webglDepthRenderbuffer,Y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),P(i.TEXTURE_CUBE_MAP,G);for(let Te=0;Te<6;Te++)if(G.mipmaps&&G.mipmaps.length>0)for(let Le=0;Le<G.mipmaps.length;Le++)W(re.__webglFramebuffer[Te][Le],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Le);else W(re.__webglFramebuffer[Te],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(G)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Te=0,Le=_e.length;Te<Le;Te++){let ot=_e[Te],be=n.get(ot);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),P(i.TEXTURE_2D,ot),W(re.__webglFramebuffer,Y,ot,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),g(ot)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Te=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ve.__webglTexture),P(Te,G),G.mipmaps&&G.mipmaps.length>0)for(let Le=0;Le<G.mipmaps.length;Le++)W(re.__webglFramebuffer[Le],Y,G,i.COLOR_ATTACHMENT0,Te,Le);else W(re.__webglFramebuffer,Y,G,i.COLOR_ATTACHMENT0,Te,0);g(G)&&p(Te),t.unbindTexture()}Y.depthBuffer&&te(Y)}function ne(Y){let G=Y.textures;for(let re=0,ve=G.length;re<ve;re++){let _e=G[re];if(g(_e)){let xe=w(Y),Ne=n.get(_e).__webglTexture;t.bindTexture(xe,Ne),p(xe),t.unbindTexture()}}}let fe=[],q=[];function ae(Y){if(Y.samples>0){if(ye(Y)===!1){let G=Y.textures,re=Y.width,ve=Y.height,_e=i.COLOR_BUFFER_BIT,xe=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(Y),Te=G.length>1;if(Te)for(let Le=0;Le<G.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<G.length;Le++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ot=n.get(G[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,re,ve,0,0,re,ve,_e,i.NEAREST),l===!0&&(fe.length=0,q.length=0,fe.push(i.COLOR_ATTACHMENT0+Le),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(fe.push(xe),q.push(xe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Le=0;Le<G.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ot=n.get(G[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&l){let G=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function le(Y){return Math.min(s.maxSamples,Y.samples)}function ye(Y){let G=n.get(Y);return Y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function ge(Y){let G=a.render.frame;f.get(Y)!==G&&(f.set(Y,G),Y.update())}function we(Y,G){let re=Y.colorSpace,ve=Y.format,_e=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||re!==cr&&re!==ji&&(ht.getTransfer(re)===bt?(ve!==si||_e!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),G}function pe(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=H,this.setupRenderTarget=j,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ye}function zg(i,e){function t(n,s=ji){let r,a=ht.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===si)return i.RGBA;if(n===Hh)return i.LUMINANCE;if(n===Gh)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===zo||n===ko)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Pc)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Oc||n===zc||n===kc||n===Bc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===Zc||n===jc||n===Jc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ul=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},at=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Bg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Qi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,m=null,x=new dl,g=t.getContextAttributes(),p=null,w=null,R=[],v=[],T=new Ze,_=null,S=new dn;S.viewport=new Mt;let E=new dn;E.viewport=new Mt;let y=[S,E],M=new ul,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let B=R[A];return B===void 0&&(B=new Nr,R[A]=B),B.getTargetRaySpace()},this.getControllerGrip=function(A){let B=R[A];return B===void 0&&(B=new Nr,R[A]=B),B.getGripSpace()},this.getHand=function(A){let B=R[A];return B===void 0&&(B=new Nr,R[A]=B),B.getHandSpace()};function C(A){let B=v.indexOf(A.inputSource);if(B===-1)return;let W=R[B];W!==void 0&&(W.update(A.inputSource,A.frame,c||a),W.dispatchEvent({type:A.type,data:A.inputSource}))}function L(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let A=0;A<R.length;A++){let B=v[A];B!==null&&(v[A]=null,R[A].disconnect(B))}I=null,k=null,x.reset(),e.setRenderTarget(p),u=null,h=null,d=null,s=null,w=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Bn(u.framebufferWidth,u.framebufferHeight,{format:si,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let B=null,W=null,Z=null;g.depth&&(Z=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=g.stencil?nr:js,W=g.stencil?tr:ri);let K={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(K),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Bn(h.textureWidth,h.textureHeight,{format:si,type:Ui,depthTexture:new ts(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(A){for(let B=0;B<A.removed.length;B++){let W=A.removed[B],Z=v.indexOf(W);Z>=0&&(v[Z]=null,R[Z].disconnect(W))}for(let B=0;B<A.added.length;B++){let W=A.added[B],Z=v.indexOf(W);if(Z===-1){for(let te=0;te<R.length;te++)if(te>=v.length){v.push(W),Z=te;break}else if(v[te]===null){v[te]=W,Z=te;break}if(Z===-1)break}let K=R[Z];K&&K.connect(W)}}let F=new ee,V=new ee;function N(A,B,W){F.setFromMatrixPosition(B.matrixWorld),V.setFromMatrixPosition(W.matrixWorld);let Z=F.distanceTo(V),K=B.projectionMatrix.elements,te=W.projectionMatrix.elements,H=K[14]/(K[10]-1),j=K[14]/(K[10]+1),ne=(K[9]+1)/K[5],fe=(K[9]-1)/K[5],q=(K[8]-1)/K[0],ae=(te[8]+1)/te[0],le=H*q,ye=H*ae,ge=Z/(-q+ae),we=ge*-q;if(B.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(we),A.translateZ(ge),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),K[10]===-1)A.projectionMatrix.copy(B.projectionMatrix),A.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let pe=H+ge,Y=j+ge,G=le-we,re=ye+(Z-we),ve=ne*j/Y*pe,_e=fe*j/Y*pe;A.projectionMatrix.makePerspective(G,re,ve,_e,pe,Y),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function D(A,B){B===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(B.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let B=A.near,W=A.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(W=x.depthFar)),M.near=E.near=S.near=B,M.far=E.far=S.far=W,(I!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,k=M.far),S.layers.mask=A.layers.mask|2,E.layers.mask=A.layers.mask|4,M.layers.mask=S.layers.mask|E.layers.mask;let Z=A.parent,K=M.cameras;D(M,Z);for(let te=0;te<K.length;te++)D(K[te],Z);K.length===2?N(M,S,E):M.projectionMatrix.copy(S.projectionMatrix),b(A,M,Z)};function b(A,B,W){W===null?A.matrix.copy(B.matrixWorld):(A.matrix.copy(W.matrixWorld),A.matrix.invert(),A.matrix.multiply(B.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(B.projectionMatrix),A.projectionMatrixInverse.copy(B.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Kc*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(A){l=A,h!==null&&(h.fixedFoveation=A),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=A)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let U=null;function P(A,B){if(f=B.getViewerPose(c||a),m=B,f!==null){let W=f.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Z=!1;W.length!==M.cameras.length&&(M.cameras.length=0,Z=!0);for(let te=0;te<W.length;te++){let H=W[te],j=null;if(u!==null)j=u.getViewport(H);else{let fe=d.getViewSubImage(h,H);j=fe.viewport,te===0&&(e.setRenderTargetTextures(w,fe.colorTexture,h.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(w))}let ne=y[te];ne===void 0&&(ne=new dn,ne.layers.enable(te),ne.viewport=new Mt,y[te]=ne),ne.matrix.fromArray(H.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(H.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(j.x,j.y,j.width,j.height),te===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Z===!0&&M.cameras.push(ne)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let te=d.getDepthInformation(W[0]);te&&te.isValid&&te.texture&&x.init(e,te,s.renderState)}}for(let W=0;W<R.length;W++){let Z=v[W],K=R[W];Z!==null&&K!==void 0&&K.update(Z,B,c||a)}U&&U(A,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),m=null}let O=new Jh;O.setAnimationLoop(P),this.setAnimationLoop=function(A){U=A},this.dispose=function(){}}},ms=new kt,Hg=new wt;function Gg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,R,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,w,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),R=w.envMap,v=w.envMapRotation;R&&(g.envMap.value=R,ms.copy(v),ms.x*=-1,ms.y*=-1,ms.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ms)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,R){let v=R.program;n.uniformBlockBinding(w,v)}function c(w,R){let v=s[w.id];v===void 0&&(m(w),v=f(w),s[w.id]=v,w.addEventListener("dispose",g));let T=R.program;n.updateUBOMapping(w,T);let _=e.render.frame;r[w.id]!==_&&(h(w),r[w.id]=_)}function f(w){let R=d();w.__bindingPointIndex=R;let v=i.createBuffer(),T=w.__size,_=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,v),v}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let R=s[w.id],v=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let _=0,S=v.length;_<S;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let y=0,M=E.length;y<M;y++){let I=E[y];if(u(I,_,y,T)===!0){let k=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],L=0;for(let z=0;z<C.length;z++){let F=C[z],V=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,k+L,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,R,v,T){let _=w.value,S=R+"_"+v;if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:T[S]=_.clone(),!0;{let E=T[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[S]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function m(w){let R=w.uniforms,v=0,T=16;for(let S=0,E=R.length;S<E;S++){let y=Array.isArray(R[S])?R[S]:[R[S]];for(let M=0,I=y.length;M<I;M++){let k=y[M],C=Array.isArray(k.value)?k.value:[k.value];for(let L=0,z=C.length;L<z;L++){let F=C[L],V=x(F),N=v%T,D=N%V.boundary,b=N+D;v+=D,b!==0&&T-b<V.storage&&(v+=T-b),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=V.storage}}}let _=v%T;return _>0&&(v+=T-_),w.__size=v,w.__cache={},this}function x(w){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),R}function g(w){let R=w.target;R.removeEventListener("dispose",g);let v=a.indexOf(R.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ko=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=$i,this.toneMappingExposure=1;let v=this,T=!1,_=0,S=0,E=null,y=-1,M=null,I=new Mt,k=new Mt,C=null,L=new Re(0),z=0,F=t.width,V=t.height,N=1,D=null,b=null,U=new Mt(0,0,F,V),P=new Mt(0,0,F,V),O=!1,A=new zr,B=!1,W=!1,Z=new wt,K=new wt,te=new ee,H=new Mt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function fe(){return E===null?N:1}let q=n;function ae(X,se){return t.getContext(X,se)}try{let X={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",de,!1),q===null){let se="webgl2";if(q=ae(se,X),q===null)throw ae(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(X){throw console.error("THREE.WebGLRenderer: "+X.message),X}let le,ye,ge,we,pe,Y,G,re,ve,_e,xe,Ne,Te,Le,ot,be,Ue,Oe,Ge,Pe,We,Ye,pt,ie;function $(){le=new o1(q),le.init(),Ye=new zg(q,le),ye=new e1(q,le,e,Ye),ge=new Ng(q,le),ye.reverseDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),we=new l1(q),pe=new Mg,Y=new Og(q,le,ge,pe,ye,Ye,we),G=new n1(v),re=new r1(v),ve=new gp(q),pt=new K0(q,ve),_e=new a1(q,ve,we,pt),xe=new h1(q,_e,ve,we),Ge=new f1(q,ye,Y),be=new t1(pe),Ne=new bg(v,G,re,le,ye,pt,be),Te=new Gg(v,pe),Le=new Sg,ot=new Pg(le),Oe=new $0(v,G,re,ge,xe,u,l),Ue=new Lg(v,xe,ye),ie=new Wg(q,we,ye,ge),Pe=new Q0(q,le,we),We=new c1(q,le,we),we.programs=Ne.programs,v.capabilities=ye,v.extensions=le,v.properties=pe,v.renderLists=Le,v.shadowMap=Ue,v.state=ge,v.info=we}$();let J=new pl(v,q);this.xr=J,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let X=le.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=le.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(X){X!==void 0&&(N=X,this.setSize(F,V,!1))},this.getSize=function(X){return X.set(F,V)},this.setSize=function(X,se,he=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=X,V=se,t.width=Math.floor(X*N),t.height=Math.floor(se*N),he===!0&&(t.style.width=X+"px",t.style.height=se+"px"),this.setViewport(0,0,X,se)},this.getDrawingBufferSize=function(X){return X.set(F*N,V*N).floor()},this.setDrawingBufferSize=function(X,se,he){F=X,V=se,N=he,t.width=Math.floor(X*he),t.height=Math.floor(se*he),this.setViewport(0,0,X,se)},this.getCurrentViewport=function(X){return X.copy(I)},this.getViewport=function(X){return X.copy(U)},this.setViewport=function(X,se,he,ue){X.isVector4?U.set(X.x,X.y,X.z,X.w):U.set(X,se,he,ue),ge.viewport(I.copy(U).multiplyScalar(N).round())},this.getScissor=function(X){return X.copy(P)},this.setScissor=function(X,se,he,ue){X.isVector4?P.set(X.x,X.y,X.z,X.w):P.set(X,se,he,ue),ge.scissor(k.copy(P).multiplyScalar(N).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(X){ge.setScissorTest(O=X)},this.setOpaqueSort=function(X){D=X},this.setTransparentSort=function(X){b=X},this.getClearColor=function(X){return X.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(X=!0,se=!0,he=!0){let ue=0;if(X){let oe=!1;if(E!==null){let Ee=E.texture.format;oe=Ee===kl||Ee===zl||Ee===Ol}if(oe){let Ee=E.texture.type,De=Ee===Ui||Ee===ri||Ee===Fr||Ee===tr||Ee===Ul||Ee===Nl,ke=Oe.getClearColor(),Be=Oe.getClearAlpha(),je=ke.r,Qe=ke.g,Ve=ke.b;De?(m[0]=je,m[1]=Qe,m[2]=Ve,m[3]=Be,q.clearBufferuiv(q.COLOR,0,m)):(x[0]=je,x[1]=Qe,x[2]=Ve,x[3]=Be,q.clearBufferiv(q.COLOR,0,x))}else ue|=q.COLOR_BUFFER_BIT}se&&(ue|=q.DEPTH_BUFFER_BIT),he&&(ue|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Le.dispose(),ot.dispose(),pe.dispose(),G.dispose(),re.dispose(),xe.dispose(),pt.dispose(),ie.dispose(),Ne.dispose(),J.dispose(),J.removeEventListener("sessionstart",lt),J.removeEventListener("sessionend",_t),Zt.stop()};function Q(X){X.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let X=we.autoReset,se=Ue.enabled,he=Ue.autoUpdate,ue=Ue.needsUpdate,oe=Ue.type;$(),we.autoReset=X,Ue.enabled=se,Ue.autoUpdate=he,Ue.needsUpdate=ue,Ue.type=oe}function de(X){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function Me(X){let se=X.target;se.removeEventListener("dispose",Me),Fe(se)}function Fe(X){Ie(X),pe.remove(X)}function Ie(X){let se=pe.get(X).programs;se!==void 0&&(se.forEach(function(he){Ne.releaseProgram(he)}),X.isShaderMaterial&&Ne.releaseShaderCache(X))}this.renderBufferDirect=function(X,se,he,ue,oe,Ee){se===null&&(se=j);let De=oe.isMesh&&oe.matrixWorld.determinant()<0,ke=sd(X,se,he,ue,oe);ge.setMaterial(ue,De);let Be=he.index,je=1;if(ue.wireframe===!0){if(Be=_e.getWireframeAttribute(he),Be===void 0)return;je=2}let Qe=he.drawRange,Ve=he.attributes.position,mt=Qe.start*je,At=(Qe.start+Qe.count)*je;Ee!==null&&(mt=Math.max(mt,Ee.start*je),At=Math.min(At,(Ee.start+Ee.count)*je)),Be!==null?(mt=Math.max(mt,0),At=Math.min(At,Be.count)):Ve!=null&&(mt=Math.max(mt,0),At=Math.min(At,Ve.count));let Ct=At-mt;if(Ct<0||Ct===1/0)return;pt.setup(oe,ue,ke,he,Be);let Sn,xt=Pe;if(Be!==null&&(Sn=ve.get(Be),xt=We,xt.setIndex(Sn)),oe.isMesh)ue.wireframe===!0?(ge.setLineWidth(ue.wireframeLinewidth*fe()),xt.setMode(q.LINES)):xt.setMode(q.TRIANGLES);else if(oe.isLine){let He=ue.linewidth;He===void 0&&(He=1),ge.setLineWidth(He*fe()),oe.isLineSegments?xt.setMode(q.LINES):oe.isLineLoop?xt.setMode(q.LINE_LOOP):xt.setMode(q.LINE_STRIP)}else oe.isPoints?xt.setMode(q.POINTS):oe.isSprite&&xt.setMode(q.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)xt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))xt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let He=oe._multiDrawStarts,Si=oe._multiDrawCounts,vt=oe._multiDrawCount,ei=Be?ve.get(Be).bytesPerElement:1,Is=pe.get(ue).currentProgram.getUniforms();for(let Un=0;Un<vt;Un++)Is.setValue(q,"_gl_DrawID",Un),xt.render(He[Un]/ei,Si[Un])}else if(oe.isInstancedMesh)xt.renderInstances(mt,Ct,oe.count);else if(he.isInstancedBufferGeometry){let He=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Si=Math.min(he.instanceCount,He);xt.renderInstances(mt,Ct,Si)}else xt.render(mt,Ct)};function Ce(X,se,he){X.transparent===!0&&X.side===On&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,oo(X,se,he),X.side=Ki,X.needsUpdate=!0,oo(X,se,he),X.side=On):oo(X,se,he)}this.compile=function(X,se,he=null){he===null&&(he=X),p=ot.get(he),p.init(se),R.push(p),he.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),X!==he&&X.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let ue=new Set;return X.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ee=oe.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){let ke=Ee[De];Ce(ke,he,oe),ue.add(ke)}else Ce(Ee,he,oe),ue.add(Ee)}),R.pop(),p=null,ue},this.compileAsync=function(X,se,he=null){let ue=this.compile(X,se,he);return new Promise(oe=>{function Ee(){if(ue.forEach(function(De){pe.get(De).currentProgram.isReady()&&ue.delete(De)}),ue.size===0){oe(X);return}setTimeout(Ee,10)}le.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ze=null;function $e(X){ze&&ze(X)}function lt(){Zt.stop()}function _t(){Zt.start()}let Zt=new Jh;Zt.setAnimationLoop($e),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(X){ze=X,J.setAnimationLoop(X),X===null?Zt.stop():Zt.start()},J.addEventListener("sessionstart",lt),J.addEventListener("sessionend",_t),this.render=function(X,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(se),se=J.getCamera()),X.isScene===!0&&X.onBeforeRender(v,X,se,E),p=ot.get(X,R.length),p.init(se),R.push(p),K.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),A.setFromProjectionMatrix(K),W=this.localClippingEnabled,B=be.init(this.clippingPlanes,W),g=Le.get(X,w.length),g.init(),w.push(g),J.enabled===!0&&J.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&La(Ee,se,-1/0,v.sortObjects)}La(X,se,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(D,b),ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ne&&Oe.addToRenderList(g,X),this.info.render.frame++,B===!0&&be.beginShadows();let he=p.state.shadowsArray;Ue.render(he,X,se),B===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,oe=g.transmissive;if(p.setupLights(),se.isArrayCamera){let Ee=se.cameras;if(oe.length>0)for(let De=0,ke=Ee.length;De<ke;De++){let Be=Ee[De];yf(ue,oe,X,Be)}ne&&Oe.render(X);for(let De=0,ke=Ee.length;De<ke;De++){let Be=Ee[De];vf(g,X,Be,Be.viewport)}}else oe.length>0&&yf(ue,oe,X,se),ne&&Oe.render(X),vf(g,X,se);E!==null&&(Y.updateMultisampleRenderTarget(E),Y.updateRenderTargetMipmap(E)),X.isScene===!0&&X.onAfterRender(v,X,se),pt.resetDefaultState(),y=-1,M=null,R.pop(),R.length>0?(p=R[R.length-1],B===!0&&be.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function La(X,se,he,ue){if(X.visible===!1)return;if(X.layers.test(se.layers)){if(X.isGroup)he=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(se);else if(X.isLight)p.pushLight(X),X.castShadow&&p.pushShadow(X);else if(X.isSprite){if(!X.frustumCulled||A.intersectsSprite(X)){ue&&H.setFromMatrixPosition(X.matrixWorld).applyMatrix4(K);let De=xe.update(X),ke=X.material;ke.visible&&g.push(X,De,ke,he,H.z,null)}}else if((X.isMesh||X.isLine||X.isPoints)&&(!X.frustumCulled||A.intersectsObject(X))){let De=xe.update(X),ke=X.material;if(ue&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),H.copy(X.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),H.copy(De.boundingSphere.center)),H.applyMatrix4(X.matrixWorld).applyMatrix4(K)),Array.isArray(ke)){let Be=De.groups;for(let je=0,Qe=Be.length;je<Qe;je++){let Ve=Be[je],mt=ke[Ve.materialIndex];mt&&mt.visible&&g.push(X,De,mt,he,H.z,Ve)}}else ke.visible&&g.push(X,De,ke,he,H.z,null)}}let Ee=X.children;for(let De=0,ke=Ee.length;De<ke;De++)La(Ee[De],se,he,ue)}function vf(X,se,he,ue){let oe=X.opaque,Ee=X.transmissive,De=X.transparent;p.setupLightsView(he),B===!0&&be.setGlobalState(v.clippingPlanes,he),ue&&ge.viewport(I.copy(ue)),oe.length>0&&ro(oe,se,he),Ee.length>0&&ro(Ee,se,he),De.length>0&&ro(De,se,he),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function yf(X,se,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new Bn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Wr:Ui,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[ue.id],De=ue.viewport||I;Ee.setSize(De.z,De.w);let ke=v.getRenderTarget();v.setRenderTarget(Ee),v.getClearColor(L),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Oe.render(he);let Be=v.toneMapping;v.toneMapping=$i;let je=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),B===!0&&be.setGlobalState(v.clippingPlanes,ue),ro(X,he,ue),Y.updateMultisampleRenderTarget(Ee),Y.updateRenderTargetMipmap(Ee),le.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ve=0,mt=se.length;Ve<mt;Ve++){let At=se[Ve],Ct=At.object,Sn=At.geometry,xt=At.material,He=At.group;if(xt.side===On&&Ct.layers.test(ue.layers)){let Si=xt.side;xt.side=pn,xt.needsUpdate=!0,_f(Ct,he,ue,Sn,xt,He),xt.side=Si,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Y.updateMultisampleRenderTarget(Ee),Y.updateRenderTargetMipmap(Ee))}v.setRenderTarget(ke),v.setClearColor(L,z),je!==void 0&&(ue.viewport=je),v.toneMapping=Be}function ro(X,se,he){let ue=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Ee=X.length;oe<Ee;oe++){let De=X[oe],ke=De.object,Be=De.geometry,je=ue===null?De.material:ue,Qe=De.group;ke.layers.test(he.layers)&&_f(ke,se,he,Be,je,Qe)}}function _f(X,se,he,ue,oe,Ee){X.onBeforeRender(v,se,he,ue,oe,Ee),X.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),oe.onBeforeRender(v,se,he,ue,X,Ee),oe.transparent===!0&&oe.side===On&&oe.forceSinglePass===!1?(oe.side=pn,oe.needsUpdate=!0,v.renderBufferDirect(he,se,ue,oe,X,Ee),oe.side=Ki,oe.needsUpdate=!0,v.renderBufferDirect(he,se,ue,oe,X,Ee),oe.side=On):v.renderBufferDirect(he,se,ue,oe,X,Ee),X.onAfterRender(v,se,he,ue,oe,Ee)}function oo(X,se,he){se.isScene!==!0&&(se=j);let ue=pe.get(X),oe=p.state.lights,Ee=p.state.shadowsArray,De=oe.state.version,ke=Ne.getParameters(X,oe.state,Ee,se,he),Be=Ne.getProgramCacheKey(ke),je=ue.programs;ue.environment=X.isMeshStandardMaterial?se.environment:null,ue.fog=se.fog,ue.envMap=(X.isMeshStandardMaterial?re:G).get(X.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&X.envMap===null?se.environmentRotation:X.envMapRotation,je===void 0&&(X.addEventListener("dispose",Me),je=new Map,ue.programs=je);let Qe=je.get(Be);if(Qe!==void 0){if(ue.currentProgram===Qe&&ue.lightsStateVersion===De)return Mf(X,ke),Qe}else ke.uniforms=Ne.getUniforms(X),X.onBeforeCompile(ke,v),Qe=Ne.acquireProgram(ke,Be),je.set(Be,Qe),ue.uniforms=ke.uniforms;let Ve=ue.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(Ve.clippingPlanes=be.uniform),Mf(X,ke),ue.needsLights=od(X),ue.lightsStateVersion=De,ue.needsLights&&(Ve.ambientLightColor.value=oe.state.ambient,Ve.lightProbe.value=oe.state.probe,Ve.directionalLights.value=oe.state.directional,Ve.directionalLightShadows.value=oe.state.directionalShadow,Ve.spotLights.value=oe.state.spot,Ve.spotLightShadows.value=oe.state.spotShadow,Ve.rectAreaLights.value=oe.state.rectArea,Ve.ltc_1.value=oe.state.rectAreaLTC1,Ve.ltc_2.value=oe.state.rectAreaLTC2,Ve.pointLights.value=oe.state.point,Ve.pointLightShadows.value=oe.state.pointShadow,Ve.hemisphereLights.value=oe.state.hemi,Ve.directionalShadowMap.value=oe.state.directionalShadowMap,Ve.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ve.spotShadowMap.value=oe.state.spotShadowMap,Ve.spotLightMatrix.value=oe.state.spotLightMatrix,Ve.spotLightMap.value=oe.state.spotLightMap,Ve.pointShadowMap.value=oe.state.pointShadowMap,Ve.pointShadowMatrix.value=oe.state.pointShadowMatrix),ue.currentProgram=Qe,ue.uniformsList=null,Qe}function bf(X){if(X.uniformsList===null){let se=X.currentProgram.getUniforms();X.uniformsList=$s.seqWithValue(se.seq,X.uniforms)}return X.uniformsList}function Mf(X,se){let he=pe.get(X);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.batchingColor=se.batchingColor,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.instancingMorph=se.instancingMorph,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}function sd(X,se,he,ue,oe){se.isScene!==!0&&(se=j),Y.resetTextureUnits();let Ee=se.fog,De=ue.isMeshStandardMaterial?se.environment:null,ke=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:cr,Be=(ue.isMeshStandardMaterial?re:G).get(ue.envMap||De),je=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Qe=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ve=!!he.morphAttributes.position,mt=!!he.morphAttributes.normal,At=!!he.morphAttributes.color,Ct=$i;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let Sn=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,xt=Sn!==void 0?Sn.length:0,He=pe.get(ue),Si=p.state.lights;if(B===!0&&(W===!0||X!==M)){let Wn=X===M&&ue.id===y;be.setState(ue,X,Wn)}let vt=!1;ue.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Si.state.version||He.outputColorSpace!==ke||oe.isBatchedMesh&&He.batching===!1||!oe.isBatchedMesh&&He.batching===!0||oe.isBatchedMesh&&He.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&He.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&He.instancing===!1||!oe.isInstancedMesh&&He.instancing===!0||oe.isSkinnedMesh&&He.skinning===!1||!oe.isSkinnedMesh&&He.skinning===!0||oe.isInstancedMesh&&He.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&He.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&He.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&He.instancingMorph===!1&&oe.morphTexture!==null||He.envMap!==Be||ue.fog===!0&&He.fog!==Ee||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==Qe||He.morphTargets!==Ve||He.morphNormals!==mt||He.morphColors!==At||He.toneMapping!==Ct||He.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,He.__version=ue.version);let ei=He.currentProgram;vt===!0&&(ei=oo(ue,se,oe));let Is=!1,Un=!1,Mr=!1,Rt=ei.getUniforms(),di=He.uniforms;if(ge.useProgram(ei.program)&&(Is=!0,Un=!0,Mr=!0),ue.id!==y&&(y=ue.id,Un=!0),Is||M!==X){ge.buffers.depth.getReversed()?(Z.copy(X.projectionMatrix),Jd(Z),$d(Z),Rt.setValue(q,"projectionMatrix",Z)):Rt.setValue(q,"projectionMatrix",X.projectionMatrix),Rt.setValue(q,"viewMatrix",X.matrixWorldInverse);let Vi=Rt.map.cameraPosition;Vi!==void 0&&Vi.setValue(q,te.setFromMatrixPosition(X.matrixWorld)),ye.logarithmicDepthBuffer&&Rt.setValue(q,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Rt.setValue(q,"isOrthographic",X.isOrthographicCamera===!0),M!==X&&(M=X,Un=!0,Mr=!0)}if(oe.isSkinnedMesh){Rt.setOptional(q,oe,"bindMatrix"),Rt.setOptional(q,oe,"bindMatrixInverse");let Wn=oe.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Rt.setValue(q,"boneTexture",Wn.boneTexture,Y))}oe.isBatchedMesh&&(Rt.setOptional(q,oe,"batchingTexture"),Rt.setValue(q,"batchingTexture",oe._matricesTexture,Y),Rt.setOptional(q,oe,"batchingIdTexture"),Rt.setValue(q,"batchingIdTexture",oe._indirectTexture,Y),Rt.setOptional(q,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Rt.setValue(q,"batchingColorTexture",oe._colorsTexture,Y));let wr=he.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Ge.update(oe,he,ei),(Un||He.receiveShadow!==oe.receiveShadow)&&(He.receiveShadow=oe.receiveShadow,Rt.setValue(q,"receiveShadow",oe.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(di.envMap.value=Be,di.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&se.environment!==null&&(di.envMapIntensity.value=se.environmentIntensity),Un&&(Rt.setValue(q,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&rd(di,Mr),Ee&&ue.fog===!0&&Te.refreshFogUniforms(di,Ee),Te.refreshMaterialUniforms(di,ue,N,V,p.state.transmissionRenderTarget[X.id]),$s.upload(q,bf(He),di,Y)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&($s.upload(q,bf(He),di,Y),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Rt.setValue(q,"center",oe.center),Rt.setValue(q,"modelViewMatrix",oe.modelViewMatrix),Rt.setValue(q,"normalMatrix",oe.normalMatrix),Rt.setValue(q,"modelMatrix",oe.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Wn=ue.uniformsGroups;for(let Vi=0,Hi=Wn.length;Vi<Hi;Vi++){let wf=Wn[Vi];ie.update(wf,ei),ie.bind(wf,ei)}}return ei}function rd(X,se){X.ambientLightColor.needsUpdate=se,X.lightProbe.needsUpdate=se,X.directionalLights.needsUpdate=se,X.directionalLightShadows.needsUpdate=se,X.pointLights.needsUpdate=se,X.pointLightShadows.needsUpdate=se,X.spotLights.needsUpdate=se,X.spotLightShadows.needsUpdate=se,X.rectAreaLights.needsUpdate=se,X.hemisphereLights.needsUpdate=se}function od(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(X,se,he){pe.get(X.texture).__webglTexture=se,pe.get(X.depthTexture).__webglTexture=he;let ue=pe.get(X);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=he===void 0,ue.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(X,se){let he=pe.get(X);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(X,se=0,he=0){E=X,_=se,S=he;let ue=!0,oe=null,Ee=!1,De=!1;if(X){let Be=pe.get(X);if(Be.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(q.FRAMEBUFFER,null),ue=!1;else if(Be.__webglFramebuffer===void 0)Y.setupRenderTarget(X);else if(Be.__hasExternalTextures)Y.rebindTextures(X,pe.get(X.texture).__webglTexture,pe.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let Ve=X.depthTexture;if(Be.__boundDepthTexture!==Ve){if(Ve!==null&&pe.has(Ve)&&(X.width!==Ve.image.width||X.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(X)}}let je=X.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(De=!0);let Qe=pe.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(Qe[se])?oe=Qe[se][he]:oe=Qe[se],Ee=!0):X.samples>0&&Y.useMultisampledRTT(X)===!1?oe=pe.get(X).__webglMultisampledFramebuffer:Array.isArray(Qe)?oe=Qe[he]:oe=Qe,I.copy(X.viewport),k.copy(X.scissor),C=X.scissorTest}else I.copy(U).multiplyScalar(N).floor(),k.copy(P).multiplyScalar(N).floor(),C=O;if(ge.bindFramebuffer(q.FRAMEBUFFER,oe)&&ue&&ge.drawBuffers(X,oe),ge.viewport(I),ge.scissor(k),ge.setScissorTest(C),Ee){let Be=pe.get(X.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+se,Be.__webglTexture,he)}else if(De){let Be=pe.get(X.texture),je=se||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Be.__webglTexture,he||0,je)}y=-1},this.readRenderTargetPixels=function(X,se,he,ue,oe,Ee,De){if(!(X&&X.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=pe.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){ge.bindFramebuffer(q.FRAMEBUFFER,ke);try{let Be=X.texture,je=Be.format,Qe=Be.type;if(!ye.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=X.width-ue&&he>=0&&he<=X.height-oe&&q.readPixels(se,he,ue,oe,Ye.convert(je),Ye.convert(Qe),Ee)}finally{let Be=E!==null?pe.get(E).__webglFramebuffer:null;ge.bindFramebuffer(q.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(X,se,he,ue,oe,Ee,De){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=pe.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){let Be=X.texture,je=Be.format,Qe=Be.type;if(!ye.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=X.width-ue&&he>=0&&he<=X.height-oe){ge.bindFramebuffer(q.FRAMEBUFFER,ke);let Ve=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ve),q.bufferData(q.PIXEL_PACK_BUFFER,Ee.byteLength,q.STREAM_READ),q.readPixels(se,he,ue,oe,Ye.convert(je),Ye.convert(Qe),0);let mt=E!==null?pe.get(E).__webglFramebuffer:null;ge.bindFramebuffer(q.FRAMEBUFFER,mt);let At=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await jd(q,At,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ve),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ee),q.deleteBuffer(Ve),q.deleteSync(At),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(X,se=null,he=0){X.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,X=arguments[1]);let ue=Math.pow(2,-he),oe=Math.floor(X.image.width*ue),Ee=Math.floor(X.image.height*ue),De=se!==null?se.x:0,ke=se!==null?se.y:0;Y.setTexture2D(X,0),q.copyTexSubImage2D(q.TEXTURE_2D,he,0,0,De,ke,oe,Ee),ge.unbindTexture()},this.copyTextureToTexture=function(X,se,he=null,ue=null,oe=0){X.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,X=arguments[1],se=arguments[2],oe=arguments[3]||0,he=null);let Ee,De,ke,Be,je,Qe,Ve,mt,At,Ct=X.isCompressedTexture?X.mipmaps[oe]:X.image;he!==null?(Ee=he.max.x-he.min.x,De=he.max.y-he.min.y,ke=he.isBox3?he.max.z-he.min.z:1,Be=he.min.x,je=he.min.y,Qe=he.isBox3?he.min.z:0):(Ee=Ct.width,De=Ct.height,ke=Ct.depth||1,Be=0,je=0,Qe=0),ue!==null?(Ve=ue.x,mt=ue.y,At=ue.z):(Ve=0,mt=0,At=0);let Sn=Ye.convert(se.format),xt=Ye.convert(se.type),He;se.isData3DTexture?(Y.setTexture3D(se,0),He=q.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Y.setTexture2DArray(se,0),He=q.TEXTURE_2D_ARRAY):(Y.setTexture2D(se,0),He=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,se.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,se.unpackAlignment);let Si=q.getParameter(q.UNPACK_ROW_LENGTH),vt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ei=q.getParameter(q.UNPACK_SKIP_PIXELS),Is=q.getParameter(q.UNPACK_SKIP_ROWS),Un=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ct.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Be),q.pixelStorei(q.UNPACK_SKIP_ROWS,je),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qe);let Mr=X.isDataArrayTexture||X.isData3DTexture,Rt=se.isDataArrayTexture||se.isData3DTexture;if(X.isRenderTargetTexture||X.isDepthTexture){let di=pe.get(X),wr=pe.get(se),Wn=pe.get(di.__renderTarget),Vi=pe.get(wr.__renderTarget);ge.bindFramebuffer(q.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Hi=0;Hi<ke;Hi++)Mr&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.get(X).__webglTexture,oe,Qe+Hi),X.isDepthTexture?(Rt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.get(se).__webglTexture,oe,At+Hi),q.blitFramebuffer(Be,je,Ee,De,Ve,mt,Ee,De,q.DEPTH_BUFFER_BIT,q.NEAREST)):Rt?q.copyTexSubImage3D(He,oe,Ve,mt,At+Hi,Be,je,Ee,De):q.copyTexSubImage2D(He,oe,Ve,mt,At+Hi,Be,je,Ee,De);ge.bindFramebuffer(q.READ_FRAMEBUFFER,null),ge.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Rt?X.isDataTexture||X.isData3DTexture?q.texSubImage3D(He,oe,Ve,mt,At,Ee,De,ke,Sn,xt,Ct.data):se.isCompressedArrayTexture?q.compressedTexSubImage3D(He,oe,Ve,mt,At,Ee,De,ke,Sn,Ct.data):q.texSubImage3D(He,oe,Ve,mt,At,Ee,De,ke,Sn,xt,Ct):X.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,oe,Ve,mt,Ee,De,Sn,xt,Ct.data):X.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,oe,Ve,mt,Ct.width,Ct.height,Sn,Ct.data):q.texSubImage2D(q.TEXTURE_2D,oe,Ve,mt,Ee,De,Sn,xt,Ct);q.pixelStorei(q.UNPACK_ROW_LENGTH,Si),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,vt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ei),q.pixelStorei(q.UNPACK_SKIP_ROWS,Is),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Un),oe===0&&se.generateMipmaps&&q.generateMipmap(He),ge.unbindTexture()},this.copyTextureToTexture3D=function(X,se,he=null,ue=null,oe=0){return X.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,ue=arguments[1]||null,X=arguments[2],se=arguments[3],oe=arguments[4]||0),Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(X,se,he,ue,oe)},this.initRenderTarget=function(X){pe.get(X).__webglFramebuffer===void 0&&Y.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?Y.setTextureCube(X,0):X.isData3DTexture?Y.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?Y.setTexture2DArray(X,0):Y.setTexture2D(X,0),ge.unbindTexture()},this.resetState=function(){_=0,S=0,E=null,ge.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}},Qo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ro=new ee,Sh=new ee,ea=class extends qt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ro.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Ro);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Ro.setFromMatrixPosition(e.matrixWorld),Sh.setFromMatrixPosition(this.matrixWorld);let n=Ro.distanceTo(Sh)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}};var rr=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kn,f=kn,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new wt,Eh=new wt,Po=[],Th=new Ni,Xg=new wt,Rr=new yt,Pr=new Fi,kr=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Th.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Th)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qs),Pr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Eh.multiplyMatrices(n,qs),Rr.matrixWorld=Eh,Rr.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,Fl,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ml=class extends mi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ta=new ee,na=new ee,Ah=new wt,Ir=new Or,Io=new Fi,fc=new ee,Ch=new ee,gl=class extends qt{constructor(e=new Bt,t=new ml){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ta.fromBufferAttribute(t,s-1),na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ta.distanceTo(na);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Ah.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Ah);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=f.getX(x),w=f.getX(x+1),R=Do(this,e,Ir,l,p,w);R&&t.push(R)}if(this.isLineLoop){let x=f.getX(m-1),g=f.getX(u),p=Do(this,e,Ir,l,x,g);p&&t.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=u,g=m-1;x<g;x+=c){let p=Do(this,e,Ir,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Do(this,e,Ir,l,m-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Do(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ta.fromBufferAttribute(a,s),na.fromBufferAttribute(a,r),t.distanceSqToSegment(ta,na,fc,Ch)>n)return;fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fc);if(!(l<e.near||l>e.far))return{distance:l,point:Ch.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Rh=new ee,Ph=new ee,ia=class extends gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rh.fromBufferAttribute(t,s),Ph.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rh.distanceTo(Ph);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var or=class extends mi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ih=new wt,xl=new Or,Lo=new Fi,Uo=new ee,Br=class extends qt{constructor(e=new Bt,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Ih.copy(s).invert(),xl.copy(e.ray).applyMatrix4(Ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=h,x=u;m<x;m++){let g=c.getX(m);Uo.fromBufferAttribute(d,g),Dh(Uo,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=h,x=u;m<x;m++)Uo.fromBufferAttribute(d,m),Dh(Uo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dh(i,e,t,n,s,r,a){let o=xl.distanceSqToPoint(i);if(o<t){let l=new ee;xl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var is=class extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],m=0,x=[],g=n/2,p=0;w(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function w(){let v=new ee,T=new ee,_=0,S=(t-e)/n;for(let E=0;E<=r;E++){let y=[],M=E/r,I=M*(t-e)+e;for(let k=0;k<=s;k++){let C=k/s,L=C*l+o,z=Math.sin(L),F=Math.cos(L);T.x=I*z,T.y=-M*n+g,T.z=I*F,d.push(T.x,T.y,T.z),v.set(z,S,F).normalize(),h.push(v.x,v.y,v.z),u.push(C,1-M),y.push(m++)}x.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=x[y][E],I=x[y+1][E],k=x[y+1][E+1],C=x[y][E+1];(e>0||y!==0)&&(f.push(M,I,C),_+=3),(t>0||y!==r-1)&&(f.push(I,k,C),_+=3)}c.addGroup(p,_,0),p+=_}function R(v){let T=m,_=new Ze,S=new ee,E=0,y=v===!0?e:t,M=v===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*M,0),h.push(0,M,0),u.push(.5,.5),m++;let I=m;for(let k=0;k<=s;k++){let L=k/s*l+o,z=Math.cos(L),F=Math.sin(L);S.x=y*F,S.y=g*M,S.z=y*z,d.push(S.x,S.y,S.z),h.push(0,M,0),_.x=z*.5+.5,_.y=F*.5*M+.5,u.push(_.x,_.y),m++}for(let k=0;k<s;k++){let C=T+k,L=I+k;v===!0?f.push(L,L+1,C):f.push(L+1,L,C),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vr=class i extends Oi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vl=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let R=new ee,v=new ee,T=new ee;for(let _=0;_<t.length;_+=3)u(t[_+0],R),u(t[_+1],v),u(t[_+2],T),l(R,v,T,w)}function l(w,R,v,T){let _=T+1,S=[];for(let E=0;E<=_;E++){S[E]=[];let y=w.clone().lerp(v,E/_),M=R.clone().lerp(v,E/_),I=_-E;for(let k=0;k<=I;k++)k===0&&E===_?S[E][k]=y:S[E][k]=y.clone().lerp(M,k/I)}for(let E=0;E<_;E++)for(let y=0;y<2*(_-E)-1;y++){let M=Math.floor(y/2);y%2===0?(h(S[E][M+1]),h(S[E+1][M]),h(S[E][M])):(h(S[E][M+1]),h(S[E+1][M+1]),h(S[E+1][M]))}}function c(w){let R=new ee;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(w),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function f(){let w=new ee;for(let R=0;R<r.length;R+=3){w.x=r[R+0],w.y=r[R+1],w.z=r[R+2];let v=g(w)/2/Math.PI+.5,T=p(w)/Math.PI+.5;a.push(v,1-T)}m(),d()}function d(){for(let w=0;w<a.length;w+=6){let R=a[w+0],v=a[w+2],T=a[w+4],_=Math.max(R,v,T),S=Math.min(R,v,T);_>.9&&S<.1&&(R<.2&&(a[w+0]+=1),v<.2&&(a[w+2]+=1),T<.2&&(a[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function u(w,R){let v=w*3;R.x=e[v+0],R.y=e[v+1],R.z=e[v+2]}function m(){let w=new ee,R=new ee,v=new ee,T=new ee,_=new Ze,S=new Ze,E=new Ze;for(let y=0,M=0;y<r.length;y+=9,M+=6){w.set(r[y+0],r[y+1],r[y+2]),R.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),_.set(a[M+0],a[M+1]),S.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),T.copy(w).add(R).add(v).divideScalar(3);let I=g(T);x(_,M+0,w,I),x(S,M+2,R,I),x(E,M+4,v,I)}}function x(w,R,v,T){T<0&&w.x===1&&(a[R]=w.x-1),v.x===0&&v.z===0&&(a[R]=T/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Hr=class i extends vl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sa=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new ee,h=new ee,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],R=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let _=T/t;d.x=-e*Math.cos(s+_*r)*Math.sin(a+R*o),d.y=e*Math.cos(a+R*o),d.z=e*Math.sin(s+_*r)*Math.sin(a+R*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(_+v,1-R),w.push(c++)}f.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let R=f[p][w+1],v=f[p][w],T=f[p+1][w],_=f[p+1][w+1];(p!==0||a>0)&&u.push(R,v,_),(p!==n-1||l<Math.PI)&&u.push(v,T,_)}this.setIndex(u),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ws=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends mi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function No(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:r=e,o=2*t-n;break;case Pf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rf:a=e,l=2*n-t;break;case Pf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,w=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,R=(-1-u)*g+(1.5+u)*x+.5*m,v=u*g-u*x;for(let T=0;T!==o;++T)r[T]=p*a[f+T]+w*a[c+T]+R*a[l+T]+v*a[d+T];return r}},_l=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(n-t)/(s-t),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},bl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)t[h+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=$c;var Ss=class extends oi{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Vo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends oi{};Ml.prototype.ValueTypeName="color";var wl=class extends oi{};wl.prototype.ValueTypeName="number";var Sl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)St.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends oi{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends oi{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Vo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends oi{};El.prototype.ValueTypeName="vector";var Tl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null}}},Yg=new Tl,Al=class{constructor(e){this.manager=e!==void 0?e:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},aa=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hc=new wt,Lh=new ee,Uh=new ee,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nh=new wt,Dr=new ee,uc=new ee,Cl=class extends ca{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dr),uc.copy(n.position),uc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uc),n.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh)}},la=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rl=class extends ca{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hl="\\[\\]\\.:\\/",Zg=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",jg="[^"+Hl.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Gl),$g=/(WCOD+)?/.source.replace("WCOD",jg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),e2=new RegExp("^"+Jg+$g+Kg+Qg+"$"),t2=["material","materials","bones","map"],Pl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=e2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Pl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ts={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in Ts)Ts[i]=Ts[i].map(e=>new Re(e));function tu(i,e,t,n,s,r,a){let[o,l,c,f]=Ts[i];t.fog.color.lerp(o,e*.86).multiplyScalar(1-.56*a*e),t.fog.density+=(.00385-t.fog.density)*e,n.color.lerp(f,.47*e),n.intensity*=1-.52*e,s.color.lerp(c,.51*e),s.intensity*=1-.27*e,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),e),r.veil.value+=(.86-r.veil.value)*e}function nu(i,e){let t=i.material,n=t.onBeforeCompile;t.flatShading=!1,t.customProgramCacheKey=()=>"emissary-21",t.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:Ts[e][2]},s.uniforms.skyEdge={value:Ts[e][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function iu(i,e,t,n,s){let[,,r,a]=Ts[e.alien],o=5+e.id%6,l=(c,f)=>{let d=t+f*Math.cos(c),h=n+f*Math.sin(c);return[d,s(d,h)+.16,h]};for(let c=0;c<o*8;c++){let f=Math.PI*2*c/(o*8),d=Math.PI*2*(c+1)/(o*8),h=(u,m,x)=>{i.tri(l(f,u),l(d,u),l(f,u+m),x),i.tri(l(d,u),l(d,u+m),l(f,u+m),x)};h(4.24,.046,r),h(4.55,.033,a),c%4===0&&i.tri(l(f,4.1),l(d,4.1),l((f+d)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{PI:Pn,sin:tt,cos:it,floor:n2,abs:Wl}=Math,gn=Pn*2,i2={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},su=Object.fromEntries(Object.entries(i2).map(([i,e])=>[i,e.split(" ").map(t=>"#"+t)])),s2=Object.fromEntries(Object.entries(su).map(([i,e])=>[i,new Re(e[4]).multiplyScalar(2.2)])),qr=i=>su[i];function r2(i,e,t,n,s,r){let a=it(s),o=tt(s),l=(v,T,_)=>[e+r*(a*v+o*_),t+r*T,n+r*(a*_-o*v)],c=(v,T,_,S,E,y,M,I,k=0)=>i.part(v,T,...l(_,S,E),r*y,r*M,r*I,s+k),f=(...v)=>c("box",...v);function d(v,T,_,S,E,y=E,M=E){if(E>.74)return c("ball",v,T,_,S,E,y,M);let I=[T,_+y,S],k=[T-E,_-y*.51,S+M],C=[T+E,_-y*.51,S+M],L=[T,_-y*.51,S-M];u(v,I,k,C),u(v,I,C,L),u(v,I,L,k),u(v,L,C,k)}let h=(v,T,_,S,E,y)=>c("cylinder",v,T,_,S,E,y,E),u=(v,T,_,S)=>i.tri(l(...T),l(..._),l(...S),v),m=(v,T,_,S,E)=>{u(v,T,_,S),u(v,T,S,E)};function x(v,[T,_,S],[E,y,M],I){let k=Math.abs(_-y)>Math.abs(T-E),C=(L,z,F,V)=>[L+(k?V:0),z+(k?0:V),F];m(v,C(T,_,S,-I),C(T,_,S,I),C(E,y,M,I),C(E,y,M,-I)),Math.abs(M-S)>Math.abs(y-_)+Math.abs(E-T)?m(v,[T-I,_,S],[T+I,_,S],[E+I,y,M],[E-I,y,M]):m(v,[T,_,S-I],[T,_,S+I],[E,y,M+I],[E,y,M-I])}function g(v,T,_,S,E,y,M,I=0,k=0,C=gn,L=20){let z=(F,V)=>{let N=(E+V)*it(F),D=(y+V)*tt(F);return[T+N*it(I)+D*tt(k)*tt(I),_+D*it(k),S-N*tt(I)+D*tt(k)*it(I)]};for(let F=0;F<L;F++){let V=F*C/L,N=V+C/L;m(v,z(V,M),z(V,-M),z(N,-M),z(N,M))}}function p(v,T,_,S=10,E=0){let y;for(let[M,I,k,C=0,L=0,z=1]of _){let F=[];for(let V=0;V<S;V++){let N=gn*V/S,D=I*(1+E*(tt(3*N+M*.13)+.5*it(5*N-M*.1)));F.push([v+C+D*tt(N),M,T+L+z*D*it(N)])}if(y)for(let V=0;V<S;V++){let N=(V+1)%S;I?m(k,y[V],y[N],F[N],F[V]):u(k,y[V],y[N],F[V])}y=F}}function w(v,T,_,S,E,y,M,I,k,C,L=0,z=!1){let F=(V,N,D=1)=>{let b=E+(y-E)*N/C,U=M+(I-M)*V/k,P=T*D*it(b)*tt(U),O=T*D*tt(b);return[P*it(L)-O*tt(L),v+P*tt(L)+O*it(L),T*D*it(b)*it(U)]};for(let V=0;V<C;V++)for(let N=0;N<k;N++){let D=z?.04:0;m((N+3*V)%5?_:S,F(N,V),F(N+1-D,V),F(N+1-D,V+1-D),F(N,V+1-D)),z&&(N*7+V*3)%4===0&&m(z,F(N+.14,V+.24,1.01),F(N+.33,V+.24,1.01),F(N+.33,V+.35,1.01),F(N+.14,V+.35,1.01))}}function R(v,T,_,S,E,y,M){m(y,[v-S,T,_],[v+S,T,_],[v+S,T+E,_],[v-S,T+E,_]);for(let I=0;I<6;I++){let k=C=>[v+S*it(C),T+E+S*tt(C),_];u(y,[v,T+E,_],k(I*Pn/6),k((I+1)*Pn/6))}M&&g(M,v,T+E,_+.03,S,S,S*.13,0,0,Pn,8)}return{part:c,box:f,post:h,orb:d,tri:u,panel:m,spar:x,halo:g,loft:p,shell:w,arch:R}}function Xl(i,e,t,n,s,r,a,o,l=!1,c="house"){let f=e.alien,[d,h,u,m,x]=qr(f),g=s2[f],{part:p,box:w,post:R,orb:v,tri:T,panel:_,spar:S,halo:E,loft:y,shell:M,arch:I}=r2(i,t,n,s,r,a),k=c==="heart",C=c==="shed",L=n2(Wl(tt(t*.131+s*.817))*4),z=k?17:C?7:l?14:8+L*1.41,F=k?24:o?10:7,V=[-1,1],N="#fffce4",D="#ffbd55",b=new Re("#ffdb82").multiplyScalar(2.1),U=(A,B,W=0)=>{for(let Z=0;Z<A;Z++){let K=Z*gn/A+W;B(tt(K),it(K),Z,K)}};if(e.wet||f==="thal"){R(h,0,.12,0,8.3,1.07);for(let A of V)for(let B of V)w(h,5*A,-2,5*B,1.65,5,1.65)}else R(h,0,-1.25,0,8,3.7);function P(A,B=C?3:1.72){if(o){w(h,0,2.05,A-1.78,B*2,3.6,3.51);for(let W=0;W<6;W++){let Z=(K,te)=>[B*it(K*Pn/6),3.86+B*tt(K*Pn/6),A-te];_(u,Z(W,0),Z(W+1,0),Z(W+1,3.47),Z(W,3.47))}I(0,.42,A,B,3.44,h,m);for(let W of V)S(m,[W*B,.36,A+.08],[W*B,3.94,A+.08],.22),S(g,[W*.31,1.9,A+.07],[W*.31,3,A+.07],.072);w(d,0,.31,A+.47,B*2+.9,.59,1.66)}}function O(A=5.65){y(0,0,[[.4,A+1.4],[1,A+.5,u],[5.2,A*.81,h],[6.12,A+.4,m],[6.51,A+.4,x],[7,0,u]],F),P(A+.5)}switch(f){case"velshari":{let W=function(K,te,H,j){return[K*H,A+te*H*.2+j,te*H]};O();let A=k?15:z+1,B=k?9:8.25;y(0,0,[[6,4],[7,2,d],[A,1.24,u]],F),p(o?"round":"ball","#198eaa",0,A,0,4,4,4),U(k?37:o?9:4,(K,te,H)=>{let j=1.03*tt(H*2.46),ne=it(j),fe=K*ne,q=te*ne,ae=4.73+1.64*Wl(it(H*1.9));o&&v(H%2?"#64a978":"#acce86",3.65*fe,A+3.65*tt(j),3.65*q,.88,.82,.89),S(H%3?D:g,[3.54*fe,A+3.54*tt(j),3.54*q],[ae*fe,A+ae*tt(j),ae*q],.18)});let Z=k?64:o?24:16;U(Z,(K,te,H,j)=>{let ne=tt(j+gn/Z),fe=it(j+gn/Z),q=(le,ye)=>W(K,te,le,ye),ae=(le,ye)=>W(ne,fe,le,ye);if(_("#6984a9",q(B,-.65),q(B,.65),ae(B,.65),ae(B,-.65)),_("#c2d4ff",q(B,.65),q(B-1,.65),ae(B-1,.65),ae(B,.65)),_(h,q(B,-.65),q(B-1,-.65),ae(B-1,-.65),ae(B,-.65)),o){let le=ye=>W(tt(j+gn/Z*.68),it(j+gn/Z*.68),B+.07,ye);_(b,q(B+.07,-.4),q(B+.07,.27),le(.27),le(-.4))}H%(Z/8)||S("#b4ceff",q(3.7,0),q(B,0),.107)});for(let K of V)(k||l)&&y(K*5.37,-3,[[.45,2],[A*.59,1.2,u],[A+.4,.71,m],[A+1,.91,g],[A+5.4,0,m]],6);if(k)for(let K of V){E("#a2d2ff",K*8,14+K*7,2,3.47,3.47,.051,.24,.35),w(m,K*8,14+K*7,2,2,.8,.89);for(let te of V)S(d,[K*8,14+K*7,2],[K*8+3.33*te,14+K*7,2-.8*te],.035)}break}case"lumen":{let A=k?18:z+2,B=k?12:8.78;(k||l)&&(M(A-1,B*.73,"#384796","#c080da",.16,1.56,0,gn,k?28:12,k?6:3,0,g),E(b,0,A+.44,0,B*.75,B*.75,.131,0,1.54,gn,36)),y(0,0,[[.46,4.5],[1.6,3,m],[4,1.85,u],[A-3,1.35,d],[A,4,N]],F),P(4.3),p(o?"round":"ball",b,0,A,0,3.6,2.32,3.6);let W=k?36:o?11:5;U(W,(Z,K,te,H)=>{let j=A-4.7+1.85*it(H*3+L),ne=.7+.3*tt(H*7),fe=[0,A+1,0];for(let ae=1;ae<=4;ae++){let le=H+ae*.135,ye=[B*ae*.25*tt(le),A+1+1.9*tt(Pn*ae*.25)+(j-A-1)*ae*ae/16,B*ae*.25*it(le)];if(S(N,fe,ye,.053),o&&ae<4&&(k||ae===2)&&v([d,u,g][(ae+te)%3],...ye,.67*ne,.95*ne,.67*ne),k||ae===4){let ge=2*Pn/W;S("#ffc3c9",ye,[B*ae*.25*tt(le+ge),ye[1]+1.85*(it((H+ge)*3+L)-it(H*3+L))*ae*ae/16,B*ae*.25*it(le+ge)],.031)}fe=ye}let q=Math.max(1,j-1.8-Wl(it(te*4))*6);S(m,fe,[fe[0]*.97,q,fe[2]*.97],.049),o&&v(b,fe[0]*.97,q,fe[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let A=f==="stone",B=k?4:l?3:z>10?2:1,W=5.25,Z=1+B*W,K=A?8.23:7.9,te=5.79;for(let H=0;H<B;H++){let j=1+W*H,ne=K-H*(A?.14:.71),fe=te-H*.47;if(y(0,0,[[j-.6,ne,h,0,-1,.68],[j+2.48,ne-.24,H%2?h:u,0,-1,.68],[j+2.82,ne-.09,d,0,-1,.68],[j+W-.57,ne-.6,H%2?u:h,0,-1,.68],[j+W-.55,0,d,0,-1]],8,.042),w(h,0,j+2.17,fe-.97,ne*1.52,4.97,2.94),w(d,0,j,fe+.38,ne*1.74,.52,2.96),A)for(let q of V){let ae=q*3.52;if(I(ae,j+.32,fe+.58,2.26,1.44,"#ff9639","#6e3823"),o){I(ae,j+.32,fe+.65,1.65,1,b);for(let le=-1;le<=1;le++)S(h,[ae+le*1.45,j+.3,fe+.71],[ae+le*1.45,j+3.1,fe+.71],.107);S(h,[ae-2.22,j+1.71,fe+.74],[ae+2.22,j+1.71,fe+.74],.109)}}else{for(let q=-2;q<=2;q++){let ae=ne*.274*q;I(ae,j+.32,fe+.58,ne*.105,2.42,q%2?b:"#ff9039")}if(o||l){let q=ne*.61;S(h,[q,j,fe+1.65],[q,j+6.74,fe+1.65],.105),T(m,[q,j+6.73,fe+1.65],[q+2.9,j+5.64,fe+1],[q,j+4.76,fe+1.65])}}}if(A){for(let j of V)S(h,[j*1,1,7.45],[j*1,Z+4,5.5],.16),S(m,[j*3,Z,1],[-j*.88,Z+5,1],.24);w(m,0,Z+5,1,3,.67,1.23);let H=Z*.69+1.3;w(h,0,H,6.49,1.78,3.22,1.39),w(b,0,H,7.21,1.34,1.26,.14)}else y(0,0,[[Z-.69,K-B*.73],[Z+1,4.39,u,-1,-1],[Z+3+L,0,d,-2,-2]],7,.1);P(7.41,A?1.22:1.39);break}case"myco":{let B=function(W,Z,K,te,H){let j=H?F:8;y(W,Z,[[.32,te*.72],[K*.27,te*.39,h],[K*.61,te*.2,u,.4],[K*.83,te*.43,d],[K*.92,te*.84,u],[K,te,h],[K+.31,te,g],[K+te*.24,te*.66,"#873ed9"],[K+te*.34,0,h]],j,.073),H&&o&&U(k?24:9,(ne,fe,q,ae)=>{let le=[ne*1.92,K*.58,fe*1.92],ye=[ne*4.26,K*.84,fe*4.26],ge=[ne*8.04,K+.09,fe*8.04];S(q%2?m:h,le,ye,.179),S(h,ye,ge,.18);let we=q%2?g:"#36e6ff";if(S(we,ye,[tt(ae+.28)*7.76,K,it(ae+.28)*7.76],.064),v(we,ne*5.92,K*.9,fe*5.92,.21,.45,.21),k){let pe=ae+1.43;S(m,[ne*2,K*.32,fe*2],[tt(pe)*2.58,K*.73,it(pe)*2.58],.123),S("#8dfdff",[ne*6.55,1,fe*6.55],[ne*2.4,K*.5,fe*2.4],.054)}})},A=1.32*z;B(0,0,A,7.8,!0),U(k?6:o?3:2,(W,Z,K)=>{let te=A*(.3+.13*(K%3)),H=k?8:5.38;if(B(W*H,Z*H,te,k?4:2.85,!1),k){let j=(K+.5)*Pn/3+1,ne=[tt(j)*7,te*.86,it(j)*7];S(g,[W*H,te,Z*H],ne,.068),S(g,ne,[tt(j+.524)*H,A*(.3+.13*((K+1)%3)),it(j+.524)*H],.068)}},1),P(5.83);break}case"thal":{let B=function(W,Z,K,te,H){if(y(W,Z,[[0,te],[1,te,"#fa6232"],[2,te*.95,h],[K*.47,te*.66,"#173a51"],[K*.59,te*.57,h],[K*.61,te*.61,d],[K*.86,te*.33,h],[K,te*.22,u],[K+.5,0,m]],H,.106),o&&H>8)for(let j=1;j<=3;j++)U(k?9:3,(ne,fe,q)=>{let ae=K*.23*j,le=te*(1-.19*j),ye=q%2?g:b;v("#2181c5",ne*le,ae,fe*le,le*.56,le*.43,le*.56),v(ye,ne*le*1.47,ae+.11,fe*le*1.47,.34,.33,.34)},j*1.1)},A=z*1.42;B(0,-1,A,5.43,F);for(let W of V)B(W*5.34,-2,A*(.6+.19*W),2.93,7);if(o&&U(k?30:14,(W,Z,K,te)=>{if(Z>.93)return;let H=W*7.26,j=Z*7.26,ne=2.45+1.84*tt(K*1.74);S("#f2d9bb",[H,0,j],[H+.39,ne,j],.08),S("#f2d9bb",[H+.39,ne,j],[H+.18,ne+.58,j+.2],.08),v("#ff455d",H+.18,ne+.57,j+.2,.28,.54,.28)}),P(5.12),k)for(let W=0;W<3;W++)E(g,0,A+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let A=z+4;y(0,0,[[.32,7.7],[2,6.64,m],[6,5.71,"#33415b"],[A*.8,1.76,h],[A,0,d]],F);let B=k?18:o?9:5;U(B,(W,Z,K)=>{let te=A*(K%2?.92:1.4),H=[6.92*W,1,6.92*Z],j=[4.81*W,te*.63,4.81*Z],ne=[6.09*W,te,6.09*Z],fe=[j[0]-Z*1.11,j[1],j[2]+W*1.11],q=[j[0]+Z*1.11,j[1],j[2]-W*1.11];T("#29334b",H,fe,q),T("#596889",fe,q,ne),S(m,H,j,.104),S(m,j,ne,.095),o&&(S("#59cfff",[H[0],2,H[2]],fe,.06),v(b,...j,.28,.57,.28))},Pn/B),P(7.17),p(o?"round":"ball",g,0,A,0,3.96,3.96,3.96);for(let W of V)M(A,5.11+W*.55,"#15283a",h,-.18,.18,.21,gn-.4,k?30:14,2,.65*W,o?g:!1);k&&U(6,(W,Z,K)=>{y(8.19*W,8.19*Z,[[1,1.4],[11,.78,h],[12,1.1,m],[12.4,.93,g],[18,0,"#354466"]],6)},Pn/6);break}case"rem":{let A=z*.78;y(0,0,[[.5,6],[A*.49,7.47,"#363645",-.3,0,.86],[A*.78,7.26,d,.55,0,.9],[A*1.19,6.38,u,-.87],[A*1.49,4.58,"#484253",.46],[A*1.62,0,h,2]],F,.143),o&&U(k?18:9,(W,Z,K,te)=>{let H=[W*7.66,1,Z*7.66],j=[W*8.2,A*.68,Z*8.2],ne=[W*5.3+.3,A*1.44,Z*5.3];S(m,H,j,.046),S(m,j,ne,.054),S(m,j,[tt(te+gn/(k?18:9))*8.2,A*.68,it(te+gn/(k?18:9))*8.2],.057),v(g,...j,.176,.19,.176),v(h,6*W,A*(.69+.38*tt(K*5)),6*Z,1.23,1.76,1.47)});let B=A*1.05+1.33;if(v(h,0,B,6.31,3.01,3.05,1.42),v("#e71c1b",0,B,7.28,2.26,2.24,.93),v(g,0,B,7.94,1.4,1.33,.53),E(m,0,B,7.42,2.66,2.66,.19),P(7.84),k)for(let W=0;W<9;W++)for(let Z=0;Z<3;Z++){let K=W*1.26,te=Z*1.65,H=22+W*.72+Z*1.21;v(h,K,H,te,.76,.5,.62),v(g,K,H,te+.52,.19);for(let j of V)S(d,[K,H,te],[K-.48,H-.58,te+j*.91],.063)}break}case"choir":{let A=z*.47;y(0,0,[[.5,7.56],[A,7.91,u],[A+2,7.26,d],[A+4.34,5.25,"#639dff"],[A+5.56,0,x]],F),P(8);let B=k?9:o?5:3;for(let W=0;W<B;W++){let Z=W*Pn/B,K=z*(.73+.32*it(W*2.44+L)),te=6.93,H=.39*tt(W*1.65+L),j=(q,ae)=>[te*it(q)*it(Z)+ae*tt(Z),A+K*tt(q),-te*it(q)*tt(Z)+ae*it(Z)],ne=k?32:o?12:8,fe;for(let q=0;q<=ne;q++){let ae=q*Pn/ne,le=K*tt(ae)*H,ye=j(ae,le);q&&S(W%2?g:b,fe,ye,k?.21:.11),o&&q%3===0&&v(g,...ye,.19),q&&o&&S("#69beff",j(ae-Pn/ne,le-.45*it(ae*11)),j(ae,le+.45*it(ae*11)),.06),fe=ye}}if(k){p("round",b,0,A+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let Z;for(let K=0;K<29;K++){let te=K*.39,H=K*.19+W*gn/7,j=[te*tt(H),A+6+te*it(H),2*tt(K*.41)];K&&S(W%2?g:b,Z,j,.081),Z=j}}}break}case"arch":{O(5.03);let A=z+2,B=7.51;k&&(E(b,0,8,0,4,4,.21,0,1.54),U(7,(Z,K)=>S("#83b7ff",[Z*4,8,K*4],[Z*1.6,A-6,K*1.6],.067))),p(o?"round":"ball",b,0,A,0,3.78,3.78,3.78);let W=k?36:o?12:8;for(let Z=0;Z<(o?2:1);Z++){let K=B-1.77*Z,te=Z?"#ba4327":"#631f23",H=.81-Z*.39,j=Z?.61:.32;M(A,K,te,Z?"#ea7632":"#461629",-1.52,1.52,H,gn-H,W,k?12:o?7:4,j,o?b:!1);for(let ne of V)M(A,K,te,m,ne*H*.85,ne*1.52,-H,H,k?9:4,k?4:2,j)}E(m,0,A,0,8.92,8.92,.18,.18,1.33),o&&E("#80deff",0,A,0,8.47,8.47,.074,.18,1.33),k&&(E(h,0,A+5,0,11,11,.61,0,1.48,gn,48),E(b,0,A+5,0,11,11,.12,0,1.45,gn,48),U(16,(Z,K)=>S(m,[Z*7,A+1,K*7],[Z*11,A+5,K*11],.079)));break}}}function ru(i,e,t,n,s){i.blocks.push([t,s,23]),Xl(i,e,t,n,s,0,2.6,!0,!0,"heart")}var{sin:Xe,cos:gt,PI:As,hypot:o2,min:a2,max:Ax}=Math,In=As*2,c2={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function ou(i,e,t){let n,s,r=-20,a=0,o=(l,c,f,d)=>{let h=c?.alien&&c.sites.find(p=>p.kind==="farm"),u=h?o2(f-c.x-h.x,d-c.y-h.z):1/0;if(s&&(c!==n||u>360)&&(i.remove(s.root),s.root.traverse(p=>{p.geometry&&p.geometry.dispose()}),n=s=null),u>360)return"";s||(n=c,r=-20,s=l2(e,c.alien),s.root.position.set(c.x+h.x,t(c,h.x,h.z),c.y+h.z),i.add(s.root)),a=l;let m=l-r,x=m>=0&&m<6,g=x?m/6:l%18/18;return s.tick(g,l,x?Xe(As*g):0),u<94?c2[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function l2(i,e){let t=new at,n=new i,s=new i,r=new i,[a,o,l,c,f]=qr(e),d=new Re(f).multiplyScalar(2.8),h=new Re("#ffbb48").multiplyScalar(2.5),u=new Re("#48ebff").multiplyScalar(2.6),m=(E,y,M,I,k,C,L=C,z=C)=>E.part("round",y,M,I,k,C,L,z),x=(E,y,M,I,k,C,L,z,F=0)=>E.part("box",y,M,I,k,C,L,z,F);function g(E,y,M,I,k=40){for(let C=0;C<k;C++){let L=In*C/k,z=In*(C+1)/k;E.tri(M(L,-I),M(L,I),M(z,I),y),E.tri(M(L,-I),M(z,I),M(z,-I),y)}}let p=(E,y,M,I,k=M)=>g(E,y,(C,L)=>[(M+L)*gt(C),I+(k+L)*Xe(C),0],.31),w=(E,y,M,I)=>g(E,y,(k,C)=>[(M+C)*gt(k),I,(M+C)*Xe(k)],.48),R=E=>{let y=E.finish();return y.castShadow=!1,t.add(y),y},v=(E,y,M,I,k=1)=>{E.position.set(y,M,I),E.scale.setScalar(k)},T;for(let E of[-1,1])for(let y of[-16,18]){let M=E*17;n.part("cylinder",o,M,1,y,3,4,3);for(let I=0;I<6;I++){let k=In*I/6,C=gt(k),L=Xe(k);n.bar(a,[M+3.2*C,.25,y+3.2*L],[M+1.48*C,4.4,y+1.48*L],.29),n.bar(c,[M+1.48*C,4.4,y+1.48*L],[M+.43*C,6.2,y+.43*L],.11)}n.part("cylinder",c,M,3,y,3.3,.7,3.3),m(n,d,M,4.2,y,1.25,1.8,1.25)}switch(e){case"velshari":for(let E of[18.7,19.4,19.7])g(s,E>19?u:c,(y,M)=>[(E+M)*gt(y),(E+M)*Xe(y)*.68,.38*Xe(6*y)],.068,88);p(s,u,19,0,11),p(s,c,18.4,0,10.5);for(let E=0;E<12;E++){let y=E*In/12;s.bar(c,[0,0,5],[19*gt(y),11*Xe(y),0],.09)}m(s,c,0,0,5,6,1.8,2.8);for(let E=-2;E<=2;E++)x(s,l,2*E,.6,7,1.6,1.7,1.5);r.part("cone",u,0,0,0,2.2,6,2.2),T=(E,y,M,I,k)=>{v(E,6*Xe(M*In),22+3*Xe(I),-2,1+.25*k),E.rotation.y=.63*Xe(M*In),v(y,0,9,13,1+.5*k),y.rotation.y=I};break;case"lumen":for(let E=0;E<16;E++){let y=E*In/16;s.bar(c,[0,0,0],[10*gt(y),4,10*Xe(y)],.059),s.bar(a,[0,7,0],[10*gt(y),4,10*Xe(y)],.079)}for(let E=-5;E<=5;E++){let y=(M,I)=>[M*2,I+M*M*.15,gt(M*.3)*3];s.tri(y(E,0),y(E+1,0),[0,9,0],E%2?a:"#fffce9"),m(r,E%2?h:d,2*E,1.7*gt(E),0,1.15),E<5&&r.bar(c,[2*E,1.7*gt(E),0],[2*E+2,1.7*gt(E+1),0],.2)}for(let E of[-1,1])m(s,c,4*E,-1,0,1.9,2.6,1.9);T=(E,y,M,I,k)=>{v(E,0,14+23*M*M,-3,1-.64*M**8),E.rotation.z=.16*Xe(I),v(y,0,8,3,1+.2*k),y.rotation.y=.22*Xe(I)};break;case"stone":for(let E of[-1,1]){for(let y=0;y<10;y++){let M=-15+y*3,I=6+(M+16)*24/29;n.bar(l,[M,0,E*2],[M,I,E*2],.31),n.bar(c,[M,I-1,E*2],[M+3,0,E*2],.13)}n.bar(o,[-16,6,E*2],[13,30,E*2],1);for(let y=0;y<12;y++)m(n,u,-16+2.6*y,6.8+2.15*y,E*2,.57);n.bar(c,[E*13,0,0],[E*13,18+E*10.76,0],1.1)}m(s,h,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let E=0;E<6;E++)r.part("cone",u,gt(E)*3,1,Xe(E)*3,1.7,6+E%3,1.7);T=(E,y,M,I,k)=>{let C=M*M;v(E,-16+50*C,7+41.38*C,0,1-C**6),E.rotation.z=.692,v(y,12,6,11,1+.23*k),y.rotation.y=I*.4};break;case"myco":for(let E=0;E<12;E++){let y=14*gt(E*2.4),M=10*Xe(E*2.4);for(let I=0;I<5;I++){let k=C=>[y*C/5,.45+.23*Xe(C*1.7+E),M*C/5+Xe(C*1.6+E)];s.bar(c,k(I),k(I+1),.12),s.bar(d,k(I),[k(I)[0]+Xe(I),.4,k(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[y,1,M],.28),s.bar(a,[y,0,M],[y,5+E%4,M],.5),m(s,E%2?l:d,y,5+E%4,M,2.2,1.2,2.2),r.part("ball",d,.6*y,E,.6*M,.42,.6,.42)}for(let E of[-1,1])m(n,c,E*3,4,0,3,4,5);T=(E,y,M,I,k)=>{v(E,0,.4,0,.2+.85*Xe(As*M)),v(y,0,6+M*17,0,1+.3*k),y.rotation.y=I};break;case"thal":for(let E=0;E<3;E++){let y=E*In/3;n.bar(l,[gt(y)*7,0,Xe(y)*7],[gt(y)*4,11,Xe(y)*4],.9)}for(let E=0;E<8;E++)g(n,E%2?u:c,(y,M)=>[(5.4+M)*gt(y)*gt(E*.39),12+(5.4+M)*Xe(y),(5.4+M)*gt(y)*Xe(E*.39)],.063);m(n,l,0,12,0,5),p(n,d,5.6,12);for(let E of[s,r])p(E,u,14,0),w(E,d,14,0);T=(E,y,M,I,k)=>{for(let[C,L]of[[E,0],[y,.5]]){let z=(3*M+L)%1;v(C,0,12,3+15*z,.19+z),C.rotation.y=.36*Xe(I)}};break;case"skaari":for(let E of[-1,1]){for(let y=-5;y<=5;y++){let M=3.16-.043*y*y;x(s,y===-2?"#be3737":"#8a99ba",y*1.9,0,M*E,1.76,2.52,.52),x(s,u,y*1.9,.55,(M+.3)*E,.72,.21,.16)}for(let y=0;y<4;y++)s.part("cone",y%2?h:"#d05531",-11-y,0,E*2,1-.21*y,1.2,1-.21*y)}m(s,o,0,0,0,13,2.4,3),x(s,c,-2,1,0,13,2,6),x(s,u,1,2,2,26,.56,.7);for(let E of[-1,1])s.tri([7,0,0],[-11,0,10*E],[-6,0,0],a),m(s,h,-11,0,E*2,3,1,1);m(r,u,0,0,0,5,.47,.47),T=(E,y,M,I,k)=>{let C=50*M-25;v(E,C,22+2*Xe(I),0),E.rotation.x=.3*Xe(I),v(y,C+14+33*M,24+2*Xe(I),2,M<.6?1:.04)};break;case"arb":for(let E=0;E<8;E++)g(r,E%2?h:c,(y,M)=>[(5.35+E*.43+M)*gt(y),.16*Xe(4*y+E),(5.35+E*.43+M)*Xe(y)],.114,68);p(n,h,5.33,18),m(n,"#09061d",0,18,0,5.1);for(let E=0;E<6;E++){let y=E*In/6;x(s,o,13*gt(y),13*Xe(y),0,3.6,3.6,3.6),x(s,d,13*gt(y),13*Xe(y),1.9,2,.61,.34)}p(s,d,13,0),w(r,h,8,0),w(r,d,6.2,0),T=(E,y,M,I,k)=>{v(E,0,18,0,1-.27*k),E.rotation.z=M*In,v(y,0,18,0),y.rotation.set(.32,0,I*.46)};break;case"rem":for(let E=0;E<18;E++){let y=E*In/18;x(s,o,4*gt(y),2*Xe(y*3),4*Xe(y),2,3,2,y),m(r,d,8*gt(y),3*Xe(y*3),8*Xe(y),.55)}for(let E of[-1,1])for(let y=-1;y<=1;y++)s.bar(a,[3*E,0,y*2],[E*8,-4,y*6],.48),s.bar(o,[E*8,-4,y*6],[E*9,-9,y*7],.39);for(let E=-4;E<=4;E++)for(let y=-2;y<=2;y++)E*E+y*y<18&&x(s,(E+y)%4?"#576477":d,E*.93,y*.97,4.4-.088*E*E,.81,.86,.62);m(s,d,0,1,5,1.4),T=(E,y,M,I,k)=>{v(E,0,10+M**4*24,0,a2(1,.12+2*M)),v(y,0,12,0,1.7-M),y.rotation.y=I*2,E.rotation.y=.41*Xe(I)};break;case"choir":for(let E=0;E<9;E++)g(s,E%3?"#ff721c":h,(y,M)=>[(8+E*.67+M)*gt(y),(7+.58*E+M)*Xe(y)+.5*Xe(6*y+E*.41),Xe(y*2+E*.53)*5],.12,72);m(n,h,0,16,0,6.8);for(let E=-4;E<=4;E++)x(n,l,4*E,29-E*E*.28,-3,3.1,4,1,.15*E);for(let E of[-1,1])g(s,h,(y,M)=>[12*gt(y)+M,8*Xe(y)+2*Xe(6*y+E)+M,2*gt(6*y+E)],.45,84);m(r,u,0,0,0,1.7),T=(E,y,M,I,k)=>{v(E,0,18,0,1+.41*k),E.rotation.z=I*.34,v(y,12*gt(M*In),18+9*Xe(M*In),3)};break;case"arch":for(let E=0;E<6;E++){let y=M=>[gt(M*As/3)*4,0,Xe(M*As/3)*4];s.tri(y(E),y(E+1),[0,8,0],E%2?c:h),s.tri(y(E+1),y(E),[0,-8,0],E%2?"#dc8030":h),m(r,E%2?f:u,12*gt(E*As/3),12*Xe(E*As/3),0,1.3)}for(let E=0;E<3;E++){let y=E*1.047;g(r,h,(M,I)=>[(13+I)*gt(M),(13+I)*Xe(M)*gt(y),(13+I)*Xe(M)*Xe(y)],.097,64)}p(r,d,12,0),w(r,c,15,0),T=(E,y,M,I,k)=>{v(E,0,17+2*Xe(I),0,1+.28*k),E.rotation.y=I,v(y,0,17,0),y.rotation.set(.3,M*In,I*.27)};break}R(n);let _=R(s),S=R(r);return{root:t,tick:(E,y,M)=>T(_,S,E,y,M)}}var{sin:Et,cos:Lt,PI:ql}=Math,Yn=2*ql,xi="#161431",fr="#334563",ai="#fff1c1",Zn="#edac39",vi="#ffe890",vn="#4feafe",ma="#fe4654";var jn=[-1,1];function au(i,e,t,n="balanced"){let s=new i,r=new at,a=t.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,f=e*2.4,d=[];function h(C=0,L=0,z=0){for(;d.length<s.p.length;)d.push(C,L,z)}let u=(C,L,z,F,V,N=V,D=V)=>s.part("ball",C,L,z,F,V,N,D),m=(C,L,z,F,V,N=V,D=V)=>s.part(o?"ball":"round",C,L,z,F,V,N,D);function x(C,L,z,F,V=F,N=c){let D=new ee(...L),b=new ee(...z).sub(D).normalize(),U=new ee().crossVectors(b,Math.abs(b.y)>.88?new ee(1,0,0):new ee(0,1,0)).normalize(),P=new ee().crossVectors(b,U),O=(W,Z,K)=>W.map((te,H)=>te+K*(U.getComponent(H)*Lt(Z)+P.getComponent(H)*Et(Z))),A=O(L,0,F),B=O(z,0,V);for(let W=1;W<=N;W++){let Z=O(L,W*Yn/N,F),K=O(z,W*Yn/N,V);s.tri(A,B,Z,C),s.tri(B,K,Z,C),A=Z,B=K}}function g(C,L,z,F=z,V=4){for(let N=1;N<L.length;N++){let D=(F-z)/(L.length-1);x(C,L[N-1],L[N],z+(N-1)*D,z+N*D,V)}}function p(C,L,z=.04,F=o?14:24){for(let V=0;V<F;V++){let N=V*Yn/F,D=(V+1)*Yn/F;s.tri(L(N,-z),L(N,z),L(D,z),C),s.tri(L(N,-z),L(D,z),L(D,-z),C)}}function w(C,L,z,F){u(xi,C,L,z,F,F*1.26,F),u("#ffb243",C*1.055,L,z+F*.36,F*.82,F*.94,F*.84),u(xi,C*1.09,L,z+F,.38*F,.81*F,.36*F),u(ai,C*1.11,L+.39*F,z+1.19*F,.24*F),h(3,L,.18)}let R=[];function v(C,L,z=c+2,F=!1){let V,N=new ee(1,0,0),D=L.map(([b,U,P])=>new ee(b,U,P));for(let b=0;b<L.length;b++){let[U,P,O,A,B=A,W=C]=L[b],Z=F?new ee(0,1,0):D[Math.min(L.length-1,b+1)].clone().sub(D[Math.max(0,b-1)]).normalize();N.addScaledVector(Z,-N.dot(Z)),N.lengthSq()<.001&&N.set(0,0,1).cross(Z),N.normalize();let K=new ee().crossVectors(Z,N),te=L[Math.max(0,b-1)],H=L[Math.min(L.length-1,b+1)],j=D[Math.max(0,b-1)].distanceTo(D[Math.min(L.length-1,b+1)])||1,ne=(H[3]-te[3])/j,fe=[];for(let q=0;q<z;q++){let ae=Yn*q/z,le=Lt(ae),ye=Et(ae),ge=D[b].clone().addScaledVector(N,le*A).addScaledVector(K,ye*B),we=N.clone().multiplyScalar(le).addScaledVector(K,ye*A/Math.max(B,.001)).addScaledVector(Z,-ne).normalize();fe.push({p:ge.toArray(),normal:we})}if(V){let le=function(ye,ge,we){s.tri(ye.p,ge.p,we.p,W);for(let{normal:pe}of[ye,ge,we])ae.push(pe.x,pe.y,pe.z)},q=s.p.length,ae=[];for(let ye=0;ye<z;ye++){let ge=(ye+1)%z;L[b-1][3]&&le(V[ye],V[ge],fe[ye]),A&&le(V[ge],fe[ge],fe[ye])}R.push([q,ae])}V=fe}}function T(C,L,z,F,V,N=0,D=Zn){let b=(A,B)=>L.map((W,Z)=>W+(z[Z]-W)*A+(Z===1?V*4*A*(1-A):0)+(Z===N?B*F:0)),U=L,P=L,O=L;for(let A=1;A<=4;A++){let B=A/4,W=Et(B*ql),Z=b(B,W),K=b(B,0),te=b(B,-W);K[2]+=.042*W,A>1&&(s.tri(U,P,K,C),s.tri(P,O,K,D)),A<4&&(s.tri(U,K,Z,C),s.tri(K,O,te,D)),U=Z,P=K,O=te}}let _=0;if(a==="velshari"||a==="skaari"){let C=a==="velshari",L=C?["#4b348d","#584698","#403887"][e%3]:["#283858","#34435c","#253053"][e%3],z=C?"#301559":"#151222",F=C?"#b495fc":"#c68644",V=["#f4432f","#fc5b1a","#b92443"][e%3],N=o?7:l?14:10;v(L,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let D=C?2.08:2.29;v(C?L:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,D-.21,.292],[0,5.7,D,.34]],N);for(let b=0;b<7;b++){let U=3.55+b*.286,P=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][b];v(C?Zn:F,[[0,U+.01,P-.18,.213,.14],[0,U,P,.187,.081],[0,U+.076,P+.045,.133,.046],[0,U+.14,P+.037,0]],5)}v(L,[[0,5.65,D-.58,0],[0,5.73,D-.34,.37,.34],[0,5.76,D,.473,.44],[0,5.72,D+.36,.38,.34],[0,5.61,D+.63,.18,.21],[0,5.58,D+.72,0]],N),v("#b58253",[[0,5.71,D+.29,.36,.23],[0,5.64,D+.63,.31,.212],[0,5.54,D+1.02,.221,.153],[0,5.45,D+1.34,.112,.103],[0,5.35,D+1.41,.068,.096,z],[0,5.14,D+1.45,0,0,z]],8),v(C?z:"#502526",[[0,5.51,D+.28,.32,.16],[0,5.42,D+.65,.3,.105],[0,5.365,D+1.08,.218,.085],[0,5.39,D+1.39,0]],6);for(let b=0;b<6;b++){let U=(C?-.52:.09)+b*(C?.255:.184),P=[(b%2-.5)*.54,5.82+1.73*Et(U),D-.24-1.92*Lt(U)];T(V,[0,5.81,D-.23],P,.125,.066,1,C?Zn:"#8c2617"),T(Zn,[0,5.91,D-.23],P,.095,.04,0,V)}if(C)u(Zn,0,3.08,1.6,.3,.41,.17),h(),u(vn,0,3.08,1.69,.23,.321,.16),h(0,0,1.25);else{v(L,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let b=0;b<13;b++){let U=1.01-b*.39,P=1.15-b*.053;T(F,[0,3.28,U],[0,3.41+P,U-.45],.128,.09,1,z),b>3&&x(z,[0,3.02+b*.018,U],[0,3.03+b*.018,U-.084],.585-(b-4)*.051)}}h();for(let b of jn){w(b*.414,5.86,D+.12,.142);for(let P=0;P<4;P++)T(C?"#3264aa":z,[b*.48,5.85,D],[b*.54,5.9-P*.214,D-.87+.097*P],.066,.02,1,C?vn:F);for(let P=0;P<(C?7:17);P++){let O=P/(C?7:17),A=1.34-O*(C?1.6:4.3),B=C?4.37-.85*O:5.73-3.4*O;T(C?"#9e2642":P%2?"#5b3b37":"#cc9063",[b*(.19+.29*O),3.28,A],[b*(.41+.27*O),B,A-1.26],.161,.23,1,P%2?z:F),C||(T(fr,[b*.45,3.43,A],[b*(.98-.46*O),B-.8,A-1.68],.214,.213,1,P%3?z:"#b88057"),T("#4279a7",[b*.65,3.32,A],[b*(1.16-.51*O),B-1.42,A-2.11],.198,.12,1,P%2?z:"#75423a"))}if(C&&m("#5f317b",b*.58,3.46,1.14,.281,.283,.324),g(z,[[b*.44,5.99,D-.08],[b*.51,6.04,D+.23],[b*.46,5.98,D+.42]],.056,.025),!C){for(let P=0;P<4;P++)x(ai,[b*(.32-.023*P),5.49,D+.45+.126*P],[b*(.31-.023*P),5.32,D+.5+.126*P],.061,0,3);m(fr,b*.67,3.37,.67,.34,.46,.46),u("#778bb4",b*.81,3.48,.64,.25,.37,.38),g(z,[[b*.14,3.51,-.51],[b*.77,3.22,-.51],[b*.7,2.73,-.51],[b*.23,2.39,-.51]],.09);for(let P=0;P<3;P++)p(Zn,(O,A)=>[b*.784,3.13+(.094+A)*Et(O),-.74-P*.245+(.094+A)*Lt(O)],.033,10)}if(g(C?Zn:z,[[0,3,1.58],[b*.58,3.55,1],[b*.68,3.35,.55],[b*.77,3.01,.44],[b*.6,2.61,.6],[0,2.41,.84]],C?.046:.093),h(),C)for(let P=0;P<(o?8:19);P++)u([vn,"#f682ce",vi][P%3],b*(.764-.016*(P%7-2)**2),3+.24*Et(P*7),.54-P%7*.286,.051+.025*Et(P+1));h(0,0,.73);for(let P of C?[-1,1]:[-1]){let O=C?P*1.12:-.27,A=[b*.66,.148,O-.14];v(L,[[b*.48,2.96,O,C?.292:.428],[b*.58,2.63,O+.064,C?.339:.485],[b*.62,2.24,O+.29,C?.22:.364],[b*.67,1.81,O+.36,C?.158:.216],[b*.69,1.39,O+.11,.142,.14,z],[b*.7,1.02,O-.21,.1],[b*.69,.79,O-.29,.108],[...A,.095]],c+1);for(let B=0;B<5;B++){let W=B*.139;T(C?"#50357d":"#275983",[b*(C?.819:.93),2.948-W,O+W*.4],[b*(C?.85:1.04),2.681-W,O-.722+W*.557],.119,.082,1,B%2?z:F)}u(z,...A,.131,.135,.218);for(let B=-1;B<=1;B++)v(C?z:ai,[[...A,.094],[A[0]+B*.16,.133,O+.105,.068],[A[0]+B*.293,.051,O+.39,0]],4);C||v(xi,[[...A,.083],[b*.49,.32,O-.04,.131],[b*.48,.49,O+.124,.09],[b*.5,.41,O+.31,0]],5),h(b*P,2.66)}let U=[b*1.09,2.62+b*(C?.1:.266),2.53];v(L,[[b*.45,3.38,1.31,.251],[b*.72,3.11,1.61,.169],[b*1.04,2.98,1.78,.19],[...U,.082]],6);for(let P=0;P<5;P++){let O=P*.185;T(C?"#345594":"#30638c",[b*1.166,2.96-.236*O,1.79+O],[b*1.309,2.79-.323*O,.946+O*1.64],.146,.069,1,P%2?z:F)}for(let P=-1;P<=1;P++){let O=U[0]+P*.164,A=U[1]+P*.128;v("#29172a",[[...U,.084],[O,A-.15,2.69,.081],[O,A-.43,2.76,.06],[O,A-.6,2.66,.046],[O,A-.54,2.42,0]],5)}h(C?b*2:0,3.6)}for(let b=-2;b<=2;b++){let U=[0,2.97,C?-1.54:-4.21],P=[b*.472,C?1.38+.48*b:1.81+b*.234,(C?-4.73:-5.85)+b*b*.194],O=C?["#382746","#a03959","#504688","#447dbc","#214b72"][b+2]:z;if(T(O,U,P,C?.158:.074,C?.469:.06,1,C?z:"#ab7252"),T(O,U,P,C?.19:.113,C?.469:.06,0,C?z:"#ab7252"),C){u(Zn,...P,.071,.098,.064);for(let A of jn)u("#16b7b4",P[0]+A*.074,P[1],P[2],.063,.071,.067)}}h(7)}else if(a==="lumen"||a==="myco"){let C=a==="lumen",L=C?5:5.8,z=C?2.01:2.86,F=C?1.55:1.05,V=C?"#ffab2d":"#ff84b2",N=C?"#508ee1":"#7245ee",D=C?"#142e64":"#481267",b=C?"#6dbaff":"#ef72f8",U=(A,B,W)=>[B*Lt(A),W,B*Et(A)],P=o?12:l?24:18;_=C?.22:0;let O=[[0,L+F,b],[.31,L+.96*F,N],[.59,L+.81*F,N],[.83,L+.56*F,D],[.97,L+.27*F,D],[1,L,D],[.99,L-.064,b],[.76,L-.19,N],[.44,L-.45,V],[.21,L-.55,ai],[0,L-.63,V]];v(D,O.reverse().map(([A,B,W])=>[0,B,0,A*z,A*z,W]),P,!0),h(0,0,.28),p(b,(A,B)=>U(A,z+.018,L+B),.038,32),m(V,0,L-.51,0,.577,.36,.577),h(0,0,.92),C&&(v(V,[[0,L-.97,0,0],[0,L-.799,0,.565,.565,ai],[0,L-.599,0,1.083],[0,L-.326,0,1.552],[0,L-.14,0,1.764]],P,!0),h(0,0,1.04));for(let A=0;A<P;A++){let B=Yn*A/P,W=Yn/P;if(C){let K=(te,H)=>U(B+H*W,1.037*z*Et(.265+te*.412),L+1.036*F*Lt(.265+te*.412));for(let te=0;te<3;te++){let H=.5*(te%2);g("#c38b60",[K(te,H),K(te+.34,H),K(te+1,H+.5)],.018,.017,3),x("#c38b60",K(te+.34,H),K(te+1,H-.5),.017,.017,3)}h(0,0,.31)}let Z=U(B,z*.59,L-(C?.61:.44));if(g(C?"#704023":"#271032",[[0,L-(C?.96:.71),0],U(B,.49,L-(C?.846:.68)),Z,U(B-.134,z,L-.04)],.092,.022,4),x(D,Z,U(B+.134,z,L-.04),.041,.026,4),h(),u(C?vi:vn,...U(B,z*.85,L-.26),.069),u(ai,...Z,.061),h(0,0,1.12),C){let K=A%2===0,te=o?8:14,H=j=>U(B+(K?1:-1)*j*.39,1.45-j/te*.98+.22*Et(j*.79),L-.22-j/te*(3.5+.65*Lt(4*B)));if(o&&!K)continue;for(let j=0;j<te;j++)x(K?Zn:vi,H(j),H(j+1),.022,.018,3),j%4===1&&u(vi,...H(j),.047);u(ai,...H(te),.074),h(6,B,.63)}else{let K=[U(B,1.69,.045),U(B,.81,.59),U(B+.31,.42,1.26),U(B+.7,.37,2.49),U(B+.71,.55,3.89),Z];v(A%3?D:"#752b72",K.map((te,H)=>[...te,[.04,.24,.19,.15,.114,.064][H]]),4),g("#391548",[K[4],U(B+.53,1.15,4.41),U(B+.44,2.29,5.63)],.085,.023,3),h();for(let te=0;te<4;te++)u(te%2?vn:b,...U(B+.37,.45+.26*Lt(te*2),1.91+te*.92+Et(B*3)),.058);h(0,0,.87)}}if(C){for(let A=0;A<3;A++)p(A===0?vi:Zn,(B,W)=>U(B,1.14-A*.24+W,4.54-A*.24),.044);x(vi,[0,4.52,0],[0,1.35,0],.046,.013);for(let A=0;A<5;A++)u(ai,0,4.19-A*.66,0,.126,.174,.126);h(0,0,.74)}else{v(D,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let A=0;A<6;A++){let B=A*Yn/6,W=1.11*Lt(B),Z=1.11*Et(B),K=.53+.7*(A%2);v(D,[[W,.03,Z,.134],[W,K,Z,.058],[W,K+.12,Z,.54,.54,N],[W,K+.25,Z,.396],[W,K+.354,Z,0]],7)}h(),p(b,(A,B)=>U(A,3.09+B,6.13+.39*Lt(A)),.022,36),h(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let D=function(P,O,A,B,W,Z,K){let te=(fe,q,ae)=>[P+fe*W*Lt(B)+q*Z*Et(B),O-fe*W*Et(B)+q*Z*Lt(B),A+ae*K],H=te(0,.48,-1.1),j=te(0,.63,-.18),ne=te(0,0,1);for(let fe of jn){let q=te(fe,.09,.33),ae=te(fe*.92,.28,-.42),le=te(fe*.9,-.11,-.43);s.tri(ne,q,j,fe===1?z:L),s.tri(q,ae,j,fe===1?z:F),s.tri(j,ae,H,z),s.tri(q,ae,le,L),s.tri(ae,le,H,xi)}},C=a==="stone",L=C?"#403736":"#171529",z=C?"#846957":"#464456",F=C?"#c69866":"#838999",V=C?vn:ma,N=C?2.08:3.92,b=C?1.51:1.14,U=C?1.04:.65;v(L,[[0,N,-2.15,0],[0,N,-1.39,b*.81,U*.68],[0,N,0,b,U],[0,N,1.04,b*.88,U*.85],[0,N,1.66,b*.48,U*.61],[0,N,1.82,0]],10);for(let P=-3;P<=3;P++){let O=P*.52,A=1-.047*P*P;for(let B=-4;B<=4;B++){if(!C&&B%2)continue;let W=B*.35+.106*(P%2);D(Et(W)*b*A,N+Lt(W)*A*U,P*.52,W,.36,.37,.54)}if(C){let B=N+U*A;x(z,[0,B,O],[0,B+.91-P*P*.053,O-.62],.26,0,5);for(let W of jn)x(V,[W*.33,B,O],[W*.42,B+.41,O-.32],.096,0,4)}}h();for(let P of jn)for(let O=-1;O<=1;O++){let A=[P*(C?1.59:2.84-.64*O*O),.075,O*(C?1.94:2.66)],B=[P*(C?1.44:1.98-.42*O*O),C?1.14:3.02,O*(C?1.45:1.96)],W=[P*.71,N-.27,O*.74],Z=[P*(C?1.37:1.49-.46*O*O),C?1.77:2.22,O*(C?1.32:1.58)],K=[P*(C?1.53:2.44-.55*O*O),C?.47:1.78,O*(C?1.64:2.31)];if(C){v(L,[[...W,.43],[...Z,.51],[...B,.352],[...K,.284],[...A,.338]],7);for(let[te,H,j]of[Z,B,K])D(te+P*.29,H,j,P*1.22,.464,.346,.454);for(let te=-1;te<=1;te++)x(z,[A[0]+te*.178,.19,A[2]],[A[0]+te*.25,.046,A[2]+.53],.148,0,5)}else{x(L,W,Z,.233,.141),x(z,Z,B,.172,.119),v(fr,[[...B,.1],[...B.map((te,H)=>te*.75+K[H]*.25),.224],[...K,.12],[...A,0]],6);for(let te of[Z,B,K])u(L,...te,.18);for(let te of[Z,B])u(ma,te[0]+P*.156,te[1],te[2],.058,.08,.08)}h(P*(O?1:-1),C?1.98:2.28)}if(C){v(L,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let P=0;P<4;P++)D(0,2.84-P*.24,1.46+P*.437,0,.49-P*.074,.39,.44),x(z,[0,2.84-P*.24,1.46+P*.437],[0,3.56-P*.37,1.05+P*.43],.184,0);for(let P of jn){v(L,[[P*.29,2,1.86,.319],[P*.41,1.67,2.42,.201],[P*.36,1.19,2.75,.114],[P*.31,.89,2.74,0]],6);for(let O=0;O<3;O++)D(P*(.69-.087*O),2.43-O*.137,1.54+O*.309,P,.26,.31,.343);u(xi,P*.486,2.07,2.39,.141,.126,.243),h(),u(vn,P*.564,2.117,2.47,.081,.068,.124),h(0,0,.87)}}else{g(fr,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let P of jn)for(let O=0;O<3;O++){let A=P*(.784+O*.125),B=1.08-.51*O;u(fr,A,N,B,.294),u(ma,A+P*.16,N,B+.138,.131)}x(fr,[0,N,1.18],[0,N,1.87],.634,.53,12),x(xi,[0,N,1.85],[0,N,1.89],.48,.48,12),p(F,(P,O)=>[(.486+O)*Lt(P),N+(.486+O)*Et(P),1.89],.03),m("#680620",0,N,1.79,.491,.491,.261),h(),m(ma,0,N,1.98,.31,.31,.169),u(ai,0,N,2.13,.109),h(0,0,1.3)}}else if(a==="thal"){_=.16;let C=["#26285b","#343269","#263969"][e%3],L="#6c8ac9";v(C,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let z of jn){for(let F=0;F<4;F++){let V=.179+F*.182;g(L,[[z*V,4.63-.378*V,1.13],[z*(V+.13),5.21-.543*V,.068],[z*(V+.24),5.58-.565*V,-.916],[z*(V+.059),5.22-.47*V,-1.84]],.041,.023,3),u(F%2?vn:"#f26eff",z*(V+.24),5.58-.565*V,-.916,.068)}h(0,0,.34),w(z*.549,4.03,1.207,.184),g(L,[[z*.18,3.95,1.539],[z*.664,4.19,1.23],[z*.945,4.26,.736]],.084,.044),h()}for(let z=0;z<8;z++){let F=z*Yn/8+.34,V=1.83-1.41*Et(F),N=2.76+.54*Lt(F*2),D=(O,A,B=0)=>[O*Lt(F+B),A,O*Et(F+B)],b=[[0,3.69,0],D(.86,3.44),D(1.63,3.05,.132),D(N,2.01+.71*V,.21),D(N+.69,V+.62,.33),D(N+.77,V+.22,.47),D(N+.48,V,.59),D(N+.05,V+.21,.71),D(N-.16,V+.52,.74)],U=b.map((O,A)=>[...O,[.46,.42,.349,.248,.172,.125,.096,.058,0][A]]),P=[U[0],U[1]];for(let O=1;O<U.length-1;O++)for(let A of[.23,.77])P.push(U[O].map((B,W)=>B*(1-A)+U[O+1][W]*A));P.push(U.at(-1)),v(C,P,c+1);for(let O=1;O<7;O++){let[A,B,W]=b[O],Z=.387-.048*O;u("#d58668",A,B-Z,W,Z*.54,Z*.27,Z*.56),u(O%2?vi:vn,A+Z*.78*Lt(F+.75),B+Z*.61,W+Z*.78*Et(F+.75),.081-.007*O)}h(6,F,.23)}}else if(a==="arb"||a==="arch"){let C=a==="arb",L=C?"#878696":"#437abb",z=C?"#191933":"#275193",F=C?"#cb9754":"#8cefff",V=C?"#505775":"#508dd8";_=C?0:.147;let N=o?8:12;if(v(z,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),v(C?xi:L,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(L,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),v(C?V:F,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),C){v(z,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let D=0;D<12;D++){let b=D*Yn/12;x(D%3===0?F:V,[1.049*Lt(b),.124,.774*Et(b)],[.553*Lt(b),2.76,.425*Et(b)],.034,.02,4)}}h(0,0,C?0:.33);for(let D of jn){for(let P=0;P<5;P++){let O=4.35-.294*P;g(F,[[0,O-.24,.568-P*.036],[D*(.469-.056*P),O,.459-P*.032],[D*(.812-.09*P),O+.064,.104]],.029,.018,3)}if(g(C?Zn:vn,[[D*.627,4.47,.36],[D*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),C){for(let P=0;P<3;P++){let O=4.55-P*.306;v(P%2?xi:V,[[D*.392,O-.093,0,.26,.35],[D*.773,O,0,.274,.51],[D*1.052,O+.06,0,.178,.374],[D*1.31,O+.41,.06,0]],7),g(F,[[D*.391,O-.118,.26],[D*.76,O+.053,.51],[D*1.31,O+.41,.06]],.047,.012)}v(xi,[[D*.29,4.47,-.072,.332,.37],[D*.443,4.996,-.172,.151,.373],[D*.55,5.36,-.327,0]],6),g(F,[[D*.185,4.31,.471],[D*.405,4.88,.221],[D*.55,5.36,-.327]],.043,.024),g(F,[[D*.129,5.51,.53],[D*.398,5.77,.432],[D*.617,6.04,-.237]],.02,.063,4),u(V,D*.444,6.019,.058,.114,.262,.304),u("#131322",D*.236,5.892,.568,.207,.163,.121)}h(0,0,C?0:.71),u(C?vi:ai,D*.241,5.911,.671,C?.061:.101,.054,.041),h(3,5.911,1.23);let b=C?[D*1.546,2.798+.31*D,.751]:[D*1.996,2.671,.56],U=[D*1.224,3.269,.123];v(z,[[D*.738,4.31,0,.229],[D*.976,4.166,0,.298],[...U,.169],[...b.map((P,O)=>.58*P+.42*U[O]),C?.297:.207],[...b,.142]],7),C&&v(z,[[b[0],1.338,.619,.302,.155],[b[0],b[1],.734,.225]],7),g(F,[[D*.966,4.274,.237],[D*1.28,3.26,.303],[b[0],b[1],.93]],.028,.016),u(L,...b,.173,.234,.16);for(let P=-1;P<=2;P++){let[O,A,B]=b;v(L,[[O+.066*P,A-.061,B+.081,.045],[O+.093*P,A-.249,B+.15,.039],[O+.117*P,A-.33,B+.201,.021]],4)}if(h(0,0,C?0:.531),C){if(D===1){x(xi,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let P of jn)v(F,[[1.55,4.666,.77,.061],[1.55+P*.319,5.066,.77,.083],[1.55+P*.217,5.466,.77,.067],[1.55+P*.386,5.917,.77,0]],5);h(),u(vn,1.55,5.218,.77,.136,.286,.136)}}else{v(z,[[D*.246,2.62,0,.271],[D*.334,2.18,0,.28],[D*.398,1.541,.12,.17],[D*.444,1.139,0,.204],[D*.516,.318,0,.111]],7),u(L,D*.514,.28,.114,.137,.127,.29),g(vn,[[D*.124,2.479,.221],[D*.51,1.51,.186],[D*.507,.379,.113]],.029,.016,3),h(D,2.59,.69);let P=(O,A)=>[(3.2+A)*Lt(O),4.08+D*.946*Lt(O)+.43*Et(O),(2.95+A)*Et(O)];p(Zn,P,.107,40),p("#74523e",(O,A)=>{let B=P(O,.104);return B[1]+=A,B},.096,40);for(let O=0;O<24;O++){let A=O*Yn/24;u(vn,...P(A,.134),.052),O%2===0&&x(F,P(A,.106),P(A,-.274),.028,.018,3)}h(D*5,4.08,.29)}}for(let D=0;D<4;D++)u(vn,0,4.143-D*.458,.556-.032*D,.087,.172,.067);h(0,0,.92)}else if(a==="choir"){_=.224;for(let C of jn){let L=(z,F)=>{let V=4.98*z+(C<0?ql:0);return[(3.48*z+F)*Lt(V),3.79+(3.48*z+F)*Et(V)*.79,.51*Et(V*2)+.33]};for(let z=0;z<54;z++){let F=z/54,V=(z+1)/54,N=.225*(1-F*.83);s.tri(L(F,N),L(F,-N),L(V,N),"#ff8d2c"),s.tri(L(F,-N),L(V,-N),L(V,N),"#ffdf67")}}h(4,3.79,1.4),m(vi,0,3.79,0,.48),m(ai,0,3.79,.242,.313),h(0,0,1.73);for(let C of jn){let L=o?8:l?18:14,z=o?30:48;for(let F=0;F<L;F++){let V=F%4===0?vi:C===1?vn:F%3===0?"#bc59fe":"#387cdf",N=(D,b)=>{let U=Yn*F/L+D*(C===1?4.03:-2.94),P=.141+D*3.38+b;return[P*Lt(U),3.79+P*Et(U)*.864,P*.37*Et(2*U+D*4)]};for(let D=0;D<z;D++){let b=D/z,U=(D+1)/z,P=(F%4===0?.072:.034)*(1-.68*b);s.tri(N(b,P),N(b,-P),N(U,P),V),s.tri(N(U,P),N(b,-P),N(U,-P),V),D%9===0&&u(V,...N(b,.04),.044)}}h(C*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);h();let S=s.finish(),E=S.material.clone();E.flatShading=!1;for(let[C,L]of R)S.geometry.attributes.normal.array.set(L,C);let y={value:0},M={value:0},I={value:0},k={value:0};return S.geometry.setAttribute("motion",new ut(d,3)),E.onBeforeCompile=C=>{Object.assign(C.uniforms,{stride:y,blink:M,gesture:I,clock:k,drift:{value:_},offset:{value:f}}),C.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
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
  `)},S.material=E,S.castShadow=!1,r.add(S),r.userData={stride:y,gesture:I,clock:k,blink:M,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][e%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(e%4))),r}var hr=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,e,t,n,s,r,a,o,l,c,f])=>({name:i,stone:new Re(e),fog:new Re(t),sky:new Re(n),glow:new Re(s),dark:r,magic:a,play:o,red:l,mist:c,speed:f,power:Math.min(1,r+a)})),Yr=hr[0],cu=["104","405","210","540","012","074","620","746","081","502","018","041"],f2={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Yl=new Map;function h2(i,e,t){if(t===0||i===e)return hr[i];if(t===512)return hr[e];let n=(i*10+e)*513+t;if(Yl.has(n))return Yl.get(n);let s=t/512,r=s*s*(3-2*s),a=hr[i],o=hr[e],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return Yl.set(n,l),l}function lu(i){let e=i.sites.find(s=>s.kind==="town"),t=e?Math.atan2(e.z/i.h,e.x/i.w):i.id*2.4,n=f2[i.id]||cu[(i.id*7+Math.floor(i.id/5))%cu.length];return{u:Math.cos(t),v:Math.sin(t),order:n.split("").map(Number)}}function Jn(i,e,t){if(!i?.culture)return Yr;let{u:n,v:s,order:r}=i.zones??=lu(i),a=e/i.w,o=t/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),f=Math.min(512,Math.round(Math.abs(c)*1100));return h2(r[1],r[c>0?0:2],f)}function fu(i){if(!i.culture)return"";let{order:e}=i.zones??=lu(i);return e.map(t=>hr[t].name).join(" \xB7 ")}var st=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-world.look")==="real"}catch{return!1}})(),Zl={value:1},Dn={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},ga=10,rs=512;function uu(i,e){if(!st)return{value:null};let t=new Uint8Array(rs*rs*4*ga);for(let r=0;r<t.length;r+=4)t.set(e,r);let n=new ir(t,rs,rs,ga);n.wrapS=n.wrapT=qn,n.magFilter=Rn,n.minFilter=zn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=rs,r.height=rs*ga;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),t.set(a.getImageData(0,0,rs,rs*ga).data),n.needsUpdate=!0},s.src=i,{value:n}}var jl=uu("textures/surface.jpg",[128,128,128,255]),Jl=uu("textures/normal.jpg",[128,128,255,255]),ur=`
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
`,Zr=i=>{i.uniforms.surfaces=jl,i.uniforms.reliefs=Jl},hu={};function du(i){if(i.mat!==void 0)return i.mat;i.getHSL(hu);let{h:e,s:t,l:n}=hu,s=-1;return i.r>1||i.g>1||e>.07&&e<.17&&t>.85&&n>.55?s=-1:(e<.11||e>.95)&&n<.47&&t>.12&&!(e>.88&&n>.33)||e>.88&&n<.33?s=Dn.wood:e>.19&&e<.47&&t>.25&&n<.62?s=Dn.leaf:t<.22&&n<.6?s=Dn.rock:s=Dn.sand,i.mat=s}var pu=i=>["loft","guild"].includes(i)?Dn.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?Dn.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?Dn.wood:Dn.sand;function u2(){let i=Cn.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var d2=`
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
}`;function mu(i,e,t,n,s,r){u2(),i.info.autoReset=!1;let a=new ts(1,1,ri),o=new Bn(1,1,{depthTexture:a}),l=new ns,c=new es,f=new Ze,d=new yt(new gi(2,2),new tn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:f},dusk:n,night:s,other:r,cost:Zl},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:d2,depthWrite:!1,depthTest:!1}));return d.frustumCulled=!1,l.add(d),()=>{let{width:h,height:u}=i.domElement;!h||!u||((o.width!==h||o.height!==u)&&(o.setSize(h,u),f.set(1/h,1/u)),i.info.reset(),i.setRenderTarget(o),i.render(e,t),i.setRenderTarget(null),i.render(l,c))}}var p2={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ci(i){if(i.alien)return qr(i.alien);if(!i.paint){let e=p2[i.culture].split(" ").map(n=>"#"+n),t=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");e[0]=t(e[0],i.id*17%31-15),e[2]=t(e[2],i.id*23%39-19),i.paint=e}return i.paint}function yn(i,e,t,n,s,r,a,o,l=!1,c="house"){if(e.alien)return Xl(i,e,t,n,s,r,a,o,l,c);let f=e.culture,d=Jn(e,t,s),[h,u,m,x,g]=ci(e).map((H,j)=>{let ne=new Re(H);return j===4?ne.lerp(d.glow,d.power*.88):ne.lerp(d.stone,d.power*(j===1?.14:.42)).multiplyScalar(1-d.dark*.68)});st&&(h.mat=pu(f),u.mat=Dn.wood,m.mat=Dn.tile);let p="#28253a",w=new Re("#ffb752").lerp(d.glow,d.power).multiplyScalar(1+d.power*.65),R=(...H)=>H.includes(f),{sin:v,cos:T,PI:_}=Math,S=T(r),E=v(r),y=e.wet||R("malay"),M=R("arctic","ger"),I=y?2.35:e.cold?.75:.28,k=(H,j,ne)=>[t+a*(H*S+ne*E),n+a*(j+I),s+a*(ne*S-H*E)],C=(H,j,ne,fe,q,ae,le,ye)=>i.part(H,j,...k(ne,fe,q),a*ae,a*le,a*ye,r),L=(...H)=>C("box",...H),z=(H,j,ne,fe,q,ae)=>C("cylinder",H,j,ne,fe,q,ae,q),F=(H,j,ne,fe)=>i.bar(H,k(...j),k(...ne),a*fe),V=(H,j,ne,fe)=>i.tri(k(...j),k(...ne),k(...fe),H),N=(H,j,ne,fe,q)=>{V(H,j,ne,fe),V(H,ne,fe,q)},D=c==="shed"?1:f==="loft"?l?6:3+e.id%2:R("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||R("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,b=D*8+1,U=(H,j,ne)=>C("roof",ne,0,H+j*.32,0,j*1.38,j*.64,j*1.32),P=(H,j,ne,fe=9,q=9)=>{for(let ae of[-1,1])V(h,[-7,H,7*ae],[7,H,7*ae],[0,H+j,7*ae]),N(ne,[fe*ae,H,-q],[fe*ae,H,q],[0,H+j,-q],[0,H+j,q]),o&&F(u,[fe*ae,H,q],[0,H+j,q],.39);L(u,0,H+j,0,.75,.75,q*2+.4)},O=d.dark,A=d.magic,B=d.play,W=.5+.5*v(t*31+s*.37);if(o&&O>.08)for(let H of[-1,1]){let j=6.6*H,ne=Math.min(13,b),fe=R("longhouse","arctic","hale")?10.2:8.1,q=O*(4+W*7);F(u,[j,0,fe],[j+H*O,ne*.64,fe+.35],.36),F(u,[j+H*O,ne*.64,fe+.35],[j-.9*H,ne,fe],.32),F(u,[j-.9*H,ne,fe],[j+2*H*O,ne+q,fe+.6],.26),V(u,[j,ne+q*.4,fe],[j+H*O,ne+q*.62,fe],[j-H*3*O,ne+q*1.13,fe]),O>.35&&(F(u,[j,ne,fe],[j-H*1.8,ne-2,fe+.43],.12),C("ball",w,j-H*1.8,ne-2.5,fe+.43,.52*O,1.14*O,.52*O))}if(o&&A>.07){let H=R("longhouse","arctic","hale")?10.45:8.35;for(let j of[-1,1]){let ne=6.4+A*(2+W*4);F(g,[j*3.5,.2,H],[j*3.5,6.4,H],.18),F(g,[j*3.5,6.4,H],[0,ne,H],.19),B>.18&&C("ball",j===1?w:x,j*3.5,7,H,1.16*B,1.48*B,1.16*B)}C("ball",w,0,6.4+A*(2+W*4),H,.85*A,1.65*A,.85*A)}if(y){L(u,0,-.32,0,16,.72,15);for(let H of[-6,0,6])for(let j of[-6,6])L(u,H,-3,j,1,6,1);if(o)for(let H=0;H<4;H++)L(u,0,-.55*H-.32,7.7+H*.78,4.6,.62,.95)}else L(e.cold?"#798da2":u,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let H of[-1,1])C("ball",h,5*H,3,0,4,7,8);C("ball",m,0,9,-1,11,5,10),L(p,0,4,-4,11,8,4),o&&(V(x,[-6,0,7],[0,9,4],[1,0,8]),F(u,[6,0,8],[0,10,4],.43),F(u,[-6,0,8],[0,10,4],.43),C("cone",w,3,1.1,6,1.2,2.6,1.2));return}if(M){if(f==="ger"){z(h,0,3.6,0,8,7.2),C("cone",m,0,10,0,8.6,6.5,8.6),z(u,0,13,0,1.9,1.1);for(let H of[1,6.4,7.1])z(H===6.4?x:u,0,H,0,8.15,.45);if(o)for(let H=0;H<12;H++)F(u,[7.9*v(H*_/6),7,7.9*T(H*_/6)],[0,13,0],.1)}else{if(C("round",m,0,.25,0,9.3,10,9.3),o)for(let H=1;H<5;H++)z(h,0,H*1.75,0,9.15*Math.sqrt(1-(H*.17)**2),.31);L(h,0,2.3,7,6.4,4.6,6),C("round",m,0,4,7,3.35,2.1,3.6)}L(u,0,2.8,f==="ger"?8:10,4.6,5.8,.6),L(f==="ger"?g:p,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){L(h,0,3,0,12,6,20);for(let H=0;H<8;H++){let j=(ne,fe)=>[6.3*T(ne*_/8),6+6*v(ne*_/8),fe];N(H%2?h:m,j(H,-10),j(H,10),j(H+1,-10),j(H+1,10));for(let ne of[-1,1])V(h,j(H,ne*10),j(H+1,ne*10),[0,6,ne*10]);if(o)for(let ne=-10;ne<=10;ne+=5)F(u,j(H,ne),j(H+1,ne),.18)}L(p,0,3,10,4,6,.5);return}if(f==="hale"){L("#494944",0,-.25,0,16,.84,15);for(let H of[-1,1])for(let j of[-6,0,6])z(u,6*H,4,j,.45,8);if(L(h,0,3,-6,13,6,1),P(6,10,m,10,10),o)for(let H=-9;H<=9;H+=2)for(let j of[-1,1])F(g,[0,16,H],[j*10,5.4,H],.16);return}L(h,0,b/2,0,15,b,14);let Z=e.wet?10.3:9;if(o){L(u,0,.72,0,15.45,1.44,14.44),L(e.cold?"#dee9f5":g,0,1.46,0,15.66,.22,14.67),L(u,0,b-.33,0,15.93,.49,14.83);for(let H=0;H<D;H++){let j=H*8+4;H&&L(u,0,j-4,0,15.4,.55,14.4);for(let ne of[-1,1]){let fe=R("loft","white")?4.35:R("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;L(u,ne*4.65,j,7.11,fe+.6,4.45,.33),L(d.power>.35?w:e.dry?p:(H+e.id)%2?w:"#6fb5cf",ne*4.65,j,7.34,fe,3.9,.19);let q=(ge,we,pe)=>[ne*ge,j+we,pe],ae=(ge,we,pe,Y,G,re)=>N(re,q(ge,Y,we),q(ge,G,we),q(ge,Y,pe),q(ge,G,pe)),le=fe*.56;L(u,ne*7.6,j,0,.4,4.5,fe+.5);let ye=e.cold?"#b8dceb":e.dry?"#364461":"#517796";if(ae(7.83,-le,le,-1.94,1.94,p),ae(7.85,-le+.15,le-.15,-1.45,1.81,ye),V(e.dry?"#825943":"#b4d9e2",q(7.88,1.8,-le+.16),q(7.88,.16,-le+.16),q(7.88,1.8,le-.16)),ae(7.91,-.093,.093,-1.93,1.92,u),ae(7.91,-le,le,.45,.66,u),fe>2&&(L(e.cold?"#f2f4ff":g,ne*7.84,j-2.15,0,1.21,.28,fe+1.31),L(u,ne*7.81,j+2.28,0,.96,.43,fe+1.1)),H===0&&!e.cold&&!e.dry&&R("edo","han","guild","tudor","paraty","salon","colonial","roma")){L(u,ne*8,j-2.51,0,1.26,.76,fe+.53);for(let ge=0;ge<6;ge++){let we=(ge-2.5)*.56,pe=-1.97+v(t+ge)*.24;V(ge%2?"#418457":"#65ad42",q(8.2,-2.12,we-.42),q(8.2,-2.15,we+.41),q(8.65,pe+.59,we)),V(ge%3?"#ff6277":"#ffc358",q(8.73,pe,we-.29),q(8.73,pe+.37,we+.24),q(8.73,pe-.24,we+.17))}}L(u,ne*4,j,-7.15,fe,4,.45),fe>2&&L(u,ne*4.65,j,7.5,.25,4,.2),R("tudor","guild","edo","han","loft","rus","colonial","salon")&&L(u,ne*7.2,j,7.12,.55,9,.62)}}L(u,0,3.1,7.12,4.7,6.4,.64),L(f==="swahili"?u:x,0,2.8,7.55,3.55,5.8,.28),(e.dry||e.wet)&&L(m,0,7.35,8.4,13,.45,3.3),e.cold&&(L(g,0,3,8.2,5,6.5,2.4),L(u,0,2.7,9.53,3.6,5.7,.3))}let K=(H,j=m,ne=16)=>L(j,0,H,0,ne,.91,ne-.5),te=(H,j,ne)=>{for(let fe=0;fe<j;fe++){let q=16-fe*12/j;L(fe%2?ne:h,0,H+2+fe*4,0,q,4,q),K(H+4+fe*4,fe%2?g:u,q+.7)}};switch(f){case"nile":K(b,x),K(b+1,g,17);for(let H of[-1,1]){let j=H*6;L(h,j,b*.52,7.7,4,b+3,3),L(u,j,b+2,7.7,4.5,.7,3.5),l&&(z(g,j,b+6,7.7,.76,9),C("cone",g,j,b+11,7.7,1,2,1))}L(x,0,7,8,9,1,1),C("ball",g,0,8,8,.95,.95,.5);break;case"sumer":if(te(b,l?5:2,m),o)for(let H=-2;H<=2;H++)L(u,H*3,b-1,7.6,1,.9,1.45);break;case"babel":K(b,g),K(b-2,x),K(1,g);for(let H=-3;H<=3;H++)L(H%2?m:x,H*2,b+1,6,1.3,2,2);for(let H of[-1,1]){L(m,H*6,b/2+2,7.7,3,b+5,3);for(let j=3;j<b+4;j+=4)C("ball",g,H*6,j,9.24,1,.72,.24)}l&&te(b+2,3,x);break;case"hellas":case"roma":case"salon":K(b,g,18);for(let H of[-7,-3,3,7])z(g,H,b/2,9,.53,b),L(g,H,b-.65,9,1.65,1,1.65),z(g,H,.5,9,.89,.85);if(L(g,0,b,8,18,1.4,5),f==="hellas")P(b+1,4.2,m,9.6,10.4),V(g,[-9,b+1,10.3],[9,b+1,10.3],[0,b+5,10.3]),V(x,[-6,b+1.55,10.4],[6,b+1.55,10.4],[0,b+4.3,10.4]);else if(f==="roma"){if(U(b+1,10,m),o)for(let H of[-5,0,5])C("round",u,H,b-2.6,7.8,2,2.35,.52),C("round",g,H,b-2.9,8,1.53,2,.55);l&&C("round","#28857e",0,b+5,0,6,8,6)}else{L(m,0,b+2,0,14,4,13),U(b+4,8,m);for(let H of[-4,0,4])L(g,H,b+2,6.7,2.3,3,1);l&&C("round",x,0,b+8,0,4,5,4)}break;case"pueblo":K(b,h),L(h,-2,b+3,-2,10,7,10),L(u,-2,b+3,3.2,2.2,3.4,.3);for(let H=-3;H<=3;H++)z(m,H*2,b,7,.38,1.5);if(o){for(let H of[3,5])F(u,[H,0,10],[H,b+3,6.5],.23);for(let H=1;H<10;H++)L(u,4,H,10-H*.29,2.4,.25,.4)}break;case"sahel":K(b,h);for(let H of[-6,-2.5,2.5,6]){L(m,H,b/2,7.3,1.2,b+3,1.8),C("cone",h,H,b+2,7.3,1.15,3,1.15);for(let j=2;j<b;j+=3)L(u,H,j,8.5,.48,.46,2.4)}l&&C("cliff",m,0,b+6,0,4,13,4);break;case"swahili":case"stone":case"wind":K(b,h);for(let H of[-1,1])L(u,H*2.4,3.6,7.7,.7,7.3,.82);if(L(u,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let H of[-1,1])for(let j=1;j<=5;j++)C("ball",g,H*1.25,j,7.88,.14,.14,.17);L(u,0,b,8,16,.8,4);for(let H=-7;H<=7;H++)L(u,H,b+1,9.8,.28,2,.31)}else if(f==="wind"){L(h,3,b+6,0,6,13,5);for(let H=-1;H<=1;H++)L(p,3+1.6*H,b+8,2.6,.98,6,.32);L(u,3,b+12,0,7,1,6),C("round",m,-3,b,0,4,4,4)}else if(C("round",m,0,b,0,7,4.3,6),o)for(let H=1;H<b;H+=1.4)L("#c5ab87",0,H,0,15.08,.14,14.05);break;case"white":for(let H=0;H<=D;H++)L(h,0,H*8+.3,1,16,1,18),C("cylinder",h,5,H*8+.3,7,3.1,1,3.1),H<D&&L("#274b61",0,H*8+5,7.6,14,1.9,.3);L(h,-3,b+1,0,6,3,9);break;case"loft":if(K(b,u),K(b+.8,m,17),o)for(let H=0;H<D;H++){L(u,0,H*8+1,8.4,6,.36,2);for(let j of[-2.6,2.6])F(u,[j,H*8+1,9],[j,(H+1)*8+1,9],.17);F(u,[-2.6,H*8+1,9],[2.6,(H+1)*8+1,9],.25)}if(l||t%3>1){for(let H of[-1,1])for(let j of[-1,1])L(u,2.5*H,b+3,2.5*j,.6,6,.6);z("#995136",0,b+8,0,4,7);for(let H of[5,10])z(u,0,b+H,0,4.2,.44);C("cone",m,0,b+13,0,4.5,3,4.5)}else z(h,4,b+7,-4,1.4,16);break;case"han":case"edo":for(let H=0;H<(f==="han"?2:1)+(l?1:0);H++){let j=b+H*5,ne=Z-H*1.4;H&&L(h,0,j-2,0,1.46*ne,5,1.4*ne),L(u,0,j,0,2*ne,1,2*ne),U(j+.4,ne,m);for(let fe of[-1,1])for(let q of[-1,1])V(m,[fe*ne,j,q*4],[fe*4,j,q*ne],[fe*(ne+1),j+(f==="han"?4:2),q*(ne+1)]),o&&L(x,fe*.8*ne,j-.65,q*.8*ne,2,1.3,2)}if(o){for(let H of[-1,1])if(C("round",x,H*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let j=0;j<5;j++)L(u,H*(3.2+j*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":te(b,l?5:2,f==="khmer"?m:x);for(let H=-2;H<=2;H++)H&&L(u,H*3.2,b/2,7.6,1,b,1.3),o&&C("ball",g,H*2,b+2,7.3,.95,1.21,.82);C("round",g,0,b+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":P(b,f==="ranch"?4:6,m,9.5,Z),L(m,0,7.5,8.7,17,.68,4.7);for(let H of[-7,-3,3,7])L(f==="paraty"?u:g,H,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(L(u,5,b+3,-3,2.2,9,2.2),o)for(let H=1;H<9;H++)L(g,0,H,-7.05,15,.12,.14)}else if(f==="paraty"){for(let H of[-1,1])for(let j of[-1,1])L(x,4.65*H+j*1.98,4,7.54,1.1,4.2,.48);K(b,u)}else L(g,-5,b+3,-3,2.4,11,2.4);break;case"andean":P(b,9,m,9.3,Z);for(let H=1;H<9;H+=1.8)L(u,0,H,0,15.2,.14,14.15);for(let H of[-1,1])F(u,[2.35*H,0,8.15],[1.58*H,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":P(b,f==="oar"?5:10,m,10,10);for(let H of[-1,1])F(u,[H*9,b,10],[-H*2,b+(f==="oar"?7:13),10],.44),f==="fjord"&&C("cylinder",x,H*4,5,8,1.8,.6,1.8),f==="oar"&&F(g,[H*7,1,8],[H*4,b+4,9],.32),f==="malay"&&V(x,[H*8,b,10],[0,b+10,10],[H*5,b+9,10]);break;case"rus":if(P(b,10,m),o)for(let H=1;H<b;H+=1.3)L(u,0,H,0,15.5,.38,14.2);l&&(z(g,0,b+10,0,3.4,8),C("round",x,0,b+15,0,5,5,5),C("cone",x,0,b+20,0,4,8,4),z(g,0,b+24,0,.26,5));break;case"tudor":case"guild":P(b,11,m);for(let H of[-1,1])F(u,[7*H,b,7.5],[0,b+9,7.5],.35);if(f==="tudor"){for(let H=-2;H<=2;H++)L(u,2.1*H,b+2,7.4,.55,5,.61);for(let H of[-1,1])F(u,[7*H,8,7.8],[2*H,b,7.8],.34)}else l&&(z(u,0,b+10,0,3,9),C("cone",m,0,b+21,0,4,14,4));break}}var{cos:Tt,sin:ft,PI:Ut,hypot:Wx}=Math,zi="#67412e",Vt="#fff0bd",nn="#efb64d",yi="#292336",xa=["#f04b31","#ffba25","#92bf43","#9e5585"],va=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Vn(i,e,t,n,s,r){i.tri(e,t,n,r),i.tri(e,n,s,r)}function xu(i,e,t,n,s,r){let[,a,o,l]=ci(e),f=Jn(e,t,n).glow.clone().multiplyScalar(1.55);for(let d of[-1,1])for(let h of[-1,1]){let u=t+d*10.7,m=n+h*13.6,x=s(u,m);if(roadDistance(e,u,m)<6||coastDistance(e,u,m)<18)continue;let g=(T,_,S)=>[u+d*T,x+_,m+S],p=(T,_,S,E,y,...M)=>i.part(T,_,...g(S,E,y),...M),w=(T,..._)=>p("box",T,..._);if(e.alien){p("cylinder",a,0,1,0,2.2,2.8,2.2),p("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let T=-1;T<=1;T++){let _=T?3.4:4.25;p(e.alien==="rem"?"box":e.alien==="myco"?"round":"ball",T?o:f,0,_,T*1.45,.78,T?.7:1.44,.78)}i.blocks.push([u,m,2.45]);continue}let R=(e.id+3*d+h+8)%5,v=d===h?l:va[R];if(r&&d!==h){for(let T of[-1,1]){p("cliff",a,0,1,T*1.34,1,2.5,1);for(let _ of[.35,1.73])p("cylinder",yi,0,_,T*1.34,1.02,.19,1.02)}i.blocks.push([u,m,2.45]);continue}for(let T of[-1,1])i.bar(a,g(-2,0,T*3.6),g(-2,5.8,T*3.6),.15),i.bar(a,g(2,0,T*3.6),g(2,7.3,T*3.6),.17),i.bar(zi,g(-2,5.8,T*3.6),g(2,7.3,T*3.6),.15);for(let T=0;T<8;T++){let _=T-4,S=T%2?Vt:v;Vn(i,g(-2.4,5.7,_),g(2.45,7.51,_),g(2.45,7.51,_+1),g(-2.4,5.7,_+1),S),i.tri(g(-2.4,5.7,_),g(-2.4,5.7,_+1),g(-2.4,5,_+.5),S)}w(a,-.9,.92,0,2.3,2,7);for(let T of[.32,1.91])w(nn,-2.11,T,0,.15,.12,7.1);for(let T=-1;T<=1;T++){w("#b07642",-1,2.1,T*2.23,2,.42,2.11);let _=xa[(R+T+1)%4];for(let S=0;S<5;S++)p("ball",_,-1+.49*Tt(S*1.57),S===4?2.99:2.53,T*2.23+.5*ft(S*1.57),.41,.39,.4)}p("ball",f,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([u,m,3.97])}for(let d of[-1,1])for(let h of[-1,1]){let u=t+d*11.5,m=n+h*47,x=s(u,m);if(!(roadDistance(e,u,m)<7||coastDistance(e,u,m)<15)){i.part("cliff",a,u,x+1,m,1.8,2.4,1.8),i.part("cylinder",nn,u,x+2,m,1.61,.15,1.61),r||(i.bar(a,[u,x+1,m],[u,x+9,m],.21),i.part("round",f,u,x+9,m,.81,1.3,.81),i.part("roof",o,u,x+10.4,m,1.41,1,1.41));for(let g=0;g<9;g++){let p=g*2.4,w=u+Tt(p)*1.38,R=m+ft(p)*1.38;i.part("ball",e.cold?"#84a9a9":"#477333",w,x+2.4,R,.89,.78,.89),i.part("ball",g%2?Vt:xa[e.id%4],w,x+3.15,R,.47,.5,.46)}i.blocks.push([u,m,2.06])}}}function vu(i,e,t,n){let s=t.x+n*14,r=t.shore+t.sign*(n===1?49:25);for(let c of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(e,s+c,r+f)>-4)return!1;let a=va[(e.id+n+1)%5],o=(c,f,d)=>[c+s,f,d+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let f=(d,h,u)=>{let[m,x,g]=l[d];return o(x*h*(.73+.27*u),-1.3+u*(g+1.3),m)};for(let d of[-1,1]){for(let h=0;h<4;h++)Vn(i,f(c,d,h/4),f(c-1,d,h/4),f(c-1,d,(h+1)/4),f(c,d,(h+1)/4),[zi,a,Vt,a][h]);i.bar(nn,f(c,d,1),f(c-1,d,1),.14)}Vn(i,f(c,1,1),f(c,-1,1),f(c-1,-1,1),f(c-1,1,1),"#bf8749")}i.bar(zi,o(0,1,0),o(0,19,0),.26),i.bar(zi,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(yi,o(0,17,0),o(0,3.3,c*9),.069);for(let f=0;f<6;f++){let d=(h,u)=>o(n*ft(h*Ut/6)*1.14,4+h*2.08,c*(.3+u*(6-h)));Vn(i,d(f,0),d(f,1),d(f+1,1),d(f+1,0),f===3||c<0&&f===1?a:Vt)}i.bar(zi,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var gu={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},m2={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function dr(i){return i.alien?i.culture:Object.keys(gu).find(e=>gu[e].includes(i.id))||"human"}function yu(i){return i.alien?i.tradition:m2[dr(i)]||""}var g2=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],$l={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function Kl(i,e,t,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+t.id*199+e*313)%991,l=$l[r?.kind]||$l.town,c=s?"traveler":e===2||e===3?"neighbor":l[(e+t.id)%l.length],f=!s&&e>0&&(e+t.id)%6===2,d=!s&&e>1&&(e+t.id)%7===4&&!f&&c!=="watch",h=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,u=["han","edo","chola","khmer","malay"].includes(t.culture),m=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(t.culture),x=["loft","salon","tudor","colonial","guild","white","stone"].includes(t.culture),g=t.wet||["rain","squall"].includes(t.weather),p=t.cold||["arctic","fjord","rus","ger"].includes(t.culture),[w,R,v,T,_]=ci(t),S=a==="ultra",E=a==="lite",y=new at,M=new i,I=n==="centaur",k=n==="reef",C=n==="dwarf",L=n==="giant",z=k?4:[32,45,73,79,96,99,114].includes(t.id)?3:[3,18,24,30,36,47,67,78,106].includes(t.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(t.id)?1:0,F=g2[z][(e+t.id)%6],V=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),N=va[(e+t.id)%5],D=["#713321","#b36b32","#e4c5a7"][e%3],b=n==="broad"?1.62:n==="slender"?.68:C?1.25:I||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],U=n==="stride"?4.9:C?1.29:I?2.65:1.8,P=U-1.8+(I?.65:0),O=n==="reach"?2.98:1.4,A=($,J,Q,ce,de,Me,Fe,Ie)=>{if($==="ball"&&de>.5&&Me<.34&&Ie<.17){let Ce=ze=>[Q+Me*Tt(ze),ce+P+Fe*ft(ze),de];for(let ze=0;ze<6;ze++)M.tri([Q,ce+P,de+Ie],Ce(ze*Ut/3),Ce((ze+1)*Ut/3),J)}else M.part($,J,Q,ce+P,de,Me,Fe,Ie)},B=($,J,Q,ce,de=ce)=>{let Me=[J[0]+ce,J[1],J[2]],Fe=[Q[0]+de,Q[1],Q[2]];for(let Ie=1;Ie<=6;Ie++){let Ce=ce*Tt(Ie*Ut/3),ze=ce*ft(Ie*Ut/3),$e=[J[0]+Ce,J[1],J[2]+ze],lt=[Q[0]+Ce*de/ce,Q[1],Q[2]+ze*de/ce];M.tri(Me,$e,Fe,$),M.tri(Fe,$e,lt,$),Me=$e,Fe=lt}},W=s?.coat||(c==="watch"?v:c==="envoy"?T:[T,va[o%5],v,w,"#287780","#754875","#ca4149"][(o+3*e)%7]),Z=c==="porter"?R:m||u?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(e+t.id)%5],K=k?"#205167":V,te=h>=2?_:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(e+t.style)%4],H=k?"#1a9898":t.cold?"#5585b9":e%2?"#3e908b":"#ab633c",j=($,J=8)=>{for(let Q=1;Q<$.length;Q++){let ce=([Ce,ze,$e,,lt=0],_t)=>[ze*ft(_t),Ce+P,lt+$e*Tt(_t)],de=$[Q-1],Me=$[Q],Fe=ce(de,0),Ie=ce(Me,0);for(let Ce=1;Ce<=J;Ce++){let ze=2*Ut*Ce/J,$e=ce(de,ze),lt=ce(Me,ze);M.tri(Fe,$e,Ie,de[3]),M.tri($e,lt,Ie,de[3]),Fe=$e,Ie=lt}}},ne=($,J,Q,ce)=>M.tri([J[0],J[1]+P,J[2]],[Q[0],Q[1]+P,Q[2]],[ce[0],ce[1]+P,ce[2]],$),fe=!C&&!I&&!L&&n!=="moss",q=d?.715:fe?.596:I?.69:C?.87:.74,ae=n==="stride"?1.11:fe?1.55:I?1:C?1.08:1.32,le=fe?d?.75:.81:I?.92:.96,ye=$=>$<U?$*ae:U*ae+($-U),ge=s?s.style%7:(o+3*e)%7,we=!C&&!I&&!d&&(m||h===3||ge===1||ge===5||p&&e%2),pe=I?2.1:C?1.65:we?.66:t.cold?1.29:1.5,Y=b*(we?1.21:e%3===1?1.09:.94);j([[pe,Y,.79*b,Z],[pe+.11,Y,.8*b,te],[pe+.19,.98*Y,.79*b,W],[2.05,.85*b,.67*b,W],[2.22,.75*b,.59*b,Z],[2.5,.71*b,.57*b,W],[2.74,.7*b,.56*b,W],[3.23,.93*b,.71*b,W],[3.58,.74*b,.5*b,Vt],[3.84,.26,.27]]),n==="broad"&&A("round",W,0,2.88,0,1.54,.91,1.2),A("ball",nn,0,2.36,.69*b,.21,.17,.12);for(let $=0;$<8;$++){let J=(Q,ce,de)=>[Y*de*ft(Ut*Q/4),pe+ce,.83*b*de*Tt(Ut*Q/4)];ne($%2?te:Vt,J($,.18,1.01),J($+1,.18,1.01),J($+.5,we?.51:.31,.946))}if(ge===3||we||u)for(let $ of[-1,1])ne(Z,[$*.62*b,3.57,.57*b],[$*.26*b,3.44,.75*b],[-$*.48*b,2.29,.66*b]),ne(te,[$*.77*b,2.51,.09*b],[$*.73*b,2.21,.31*b],[0,2.35,.81*b]);A("ball",t.cold?Vt:Z,0,3.64,0,t.cold?1.06:.85,t.cold?.37:.24,.77);for(let $ of[-1,1])ne(te,[$*.87*b,3.58,.4],[$*.44*b,3.67,.72],[0,3.13,.78*b]),ne(Vt,[$*.44*b,3.67,.72],[0,3.55,.79],[0,3.13,.78*b]),ne(te,[0,3.22,.79*b],[$*.25,2.77,.77*b],[$*.07,2.87,.8*b]);if(A("ball",nn,0,3.2,.84*b,.17,.17,.12),s||g||h>=2||ge===4)for(let $ of[-1,1]){let J=(Q,ce)=>[$*(.045+Q*(.86+ce*.44))*b,3.52+P-ce*(s?2.28:1.81)+Q*ce*.32,(-.69-.55*ce+.44*Q*Q+.08*Tt(Q*12))*b];for(let Q=0;Q<6;Q++){let ce=Q/6,de=(Q+1)/6;Vn(M,J(ce,0),J(de,0),J(de,.9),J(ce,.9),Q%3?W:Z),Vn(M,J(ce,.9),J(de,.9),J(de,1),J(ce,1),te),M.tri(J(ce,.91),J(de,.91),J((ce+de)/2,.74),nn)}}if(c==="artisan"||c==="gardener"){let $=c==="gardener"?"#fff1bd":R;for(let J of[-1,1]){let Q=(ce,de,Me)=>[J*ce*b,de+P,Me*b];Vn(M,Q(0,2.29,.81),Q(.51,2.29,.64),Q(.73,pe+.08,.71),Q(0,pe+.08,.95),$),Vn(M,Q(0,2.96,.81),Q(.3,3.06,.78),Q(.45,2.45,.64),Q(0,2.45,.82),$),M.tri(Q(0,2.09,.89),Q(.5,2.08,.79),Q(.25,1.79,.88),Z)}}else if(h>=2)for(let $ of[-1,1]){A("ball",c==="watch"?"#465677":te,$*.89*b,3.48,0,.56,.34,.57);for(let J=-2;J<=2;J++){let Q=(ce,de)=>[$*(.88*b+.58*Tt(ce)),de,.62*ft(ce)];ne(nn,Q(J*.49-.26,3.53),Q(J*.49+.26,3.53),Q(J*.49,3.05+.08*Tt(J*3)))}}else if(!s){let $=c==="porter",J=b*(g?1.21:.92);A("box",R,0,2.76,-J,$?1.47:1.16,$?1.56:.83,.67),A("box",te,0,2.96,-J-.34,$?1.48:1.19,.19,.065),A("ball",nn,0,2.93,-J-.41,.14,.16,.072),$&&M.bar(Vt,[-.89,3.61+P,-J],[.89,3.61+P,-J],.22)}if(u||m||h===3){let $=.84*b;for(let J of[-1,1]){let Q=(ce,de)=>[J*$*(.24+.24*ce+.29*de),2.48+P-de*(we?1.65:1.12),b*(.76+.19*de-.11*ce)];Vn(M,Q(0,0),Q(1,0),Q(1,.87),Q(0,.97),Z),Vn(M,Q(0,.97),Q(1,.87),Q(1,.91),Q(0,1),te)}}if(S||h===3)for(let $=0;$<7;$++){let J=($-3)*.34;A("ball",$%2?_:nn,.91*b*ft(J),3.26-.17*Tt(J),.83*b*Tt(J),.068,.097,.068)}j([[3.55,.33,.31,F],[4.04,.29,.29,F]]);let G=M.p.length,re=f?"#fff3e3":k?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][e%4];j([[3.77,.08,.21,F,.43],[3.94,.49,.54,F,.27],[4.18,.76,.78,F,.126],[4.4,.91,.86,F,.096],[4.74,1,.94,F,.045],[5.16,.94,.88,F],[5.6,.28,.22]],16),j([[3.92,.55,.28,K,-.52],[4.71,1.08,.84,K,-.32],[5.32,1.15,1.07,K,-.13],[5.81,.82,.76,K,-.13],[6.03,0,0,K,-.13]],10);let ve=($,J,Q,ce,de,Me,Fe)=>{let Ie=[$-Fe,J,Q],Ce=[$+Fe,J,Q],ze=[$+.31*ce,J+de*.34,Q+Me*.34+(Q>0?.15:-.15)],$e=[$+ce,J+de,Q+Me];ne(K,Ie,ze,$e),ne(K,Ce,$e,ze),ne(K,Ie,Ce,ze),ne(re,Ie,[ze[0],ze[1]+.09,ze[2]],ze)};for(let $=-3;$<=3;$++){let J=.295*$,Q=-1.22+J*J*.6;ve(J,5.29,Q,ge===2?.43:.2*ft($),ge===2?-1.94+.6*Math.abs(J):-1.03+.18*ft(e+$),-.16,.26)}if(ge===1||ge===4)for(let $ of ge===1?[1,-1]:[1]){A("ball",K,$*.93,5.26,-.66,.51,.56,.52),A("ball",te,$*.96,4.99,-.76,.46,.19,.45);for(let J=-1;J<=1;J++)ve($*.99+J*.19,4.99,-.82,$*(.38+J*.16),-1.71+.35*J,-.38,.33)}let _e=d?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],xe=d||o%3===1,Ne=M.p.length;for(let $ of[-1,1]){let J=(ce,de,Me=0)=>[$*ce,4.53+(de-4.53)*(xe?1.18:f?.68:.91)+P,1.004-.5*ce*ce+Me],Q=c==="watch"?.088:(ge%3-1)*.065;for(let ce=0;ce<6;ce++){let de=(Fe,Ie)=>J(.115+Fe*.092,4.53+Q*Fe/6+Ie*.159*ft(Ut*Fe/6),.019);Vn(M,de(ce,-1),de(ce+1,-1),de(ce+1,1),de(ce,1),"#fff9ed");let Me=Fe=>J(.115+Fe*.092,4.558+Q*Fe/6+.19*ft(Ut*Fe/6),.049);Vn(M,Me(ce),Me(ce+1),de(ce+1,1),de(ce,1),yi)}M.tri(J(.54,4.66,.06),J(.75,4.639+Q,.04),J(.65,4.52+Q,.04),yi);for(let[ce,de,Me,Fe,Ie]of[[yi,4.53,.148,.178,.059],[H,4.51,.122,.139,.083],[yi,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Ce=ce==="#ffffff"?.36-$*.052:.36,ze=$e=>J(Ce+Me*Tt($e*Ut/4),de+Fe*ft($e*Ut/4),Ie);for(let $e=0;$e<8;$e++)M.tri(J(Ce,de,Ie+.008),ze($e),ze($e+1),ce)}}let Te=M.p.length;ne(F,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),ne("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let $ of[-1,1])if(ne("#762e46",[$*.216,4.105+_e,.928],[0,4.11,.945],[0,4.092-.33*_e,.947]),f){ne("#824545",[$*.6,4.38,.827],[$*.81,4.42,.659],[$*.57,4.347,.842]);for(let J=0;J<3;J++)ve($*(.19+.152*J),4.098,.924-J*.085,$*.12,-.64+J*.14,-.16,.201)}else if(xe)for(let J=0;J<3;J++)A("ball","#ba604b",$*(.32+J*.083),4.31+.027*ft(J*2),.934-.037*J,.029,.024,.018);if(ge===5||ge===6||ge===3)for(let $=-4;$<=4;$++){let J=$*.348,Q=$%2?.3:-.28,ce=(de,Me)=>[ft(J+de)*(1.13+.19*Me)+.31*ft(Me*4+Q)*Me,5.41-Me*(ge===3?2.47:3.37)+Me*Q,-Tt(J+de)*(1.17+.87*Me)-.3*Me];for(let de=0;de<4;de++){let Me=de*.25,Fe=Me+.25;for(let Ie of[-1,1])Vn(M,ce(0,Me),ce(Ie*.24*(1-Me*Me),Me),ce(Ie*.24*(1-Fe*Fe),Fe),ce(0,Fe),Ie===1&&de===1?re:K)}}for(let $ of[-1,1]){if(A("ball",F,$*.96,4.44,0,.17,.26,.16),ge%2===0&&A("ball",nn,$*.995,4.24,.12,.083,.16,.092),ne(K,[$*.14,4.87,.994],[$*.6,4.98-.055*(ge%3),.835],[$*.32,4.955,.967]),A("ball",z===1?"#9d5257":"#e98c82",$*.61,4.275,.73,.132,.064,.053),ne(K,[$*.66,5.36,.65],[$*1.063,5.12,.27],[$*.865,4.24,.59]),ne(K,[$*.66,5.36,.65],[$*.865,4.24,.59],[$*.73,4.81,.76]),k){for(let J=0;J<3;J++){let Q=4.23+P+J*.26;M.tri([$*.69,Q,.17],[$*1.64,Q+.29+J*.21,-.36],[$*.71,Q+.39,0],"#ff945b"),A("ball",Vt,$*.57,4.36+J*.12,.64,.057,.042,.047)}A("ball",nn,$*.84,4.09,0,.13,.23,.13),M.tri([0,2+P,-2.1],[$*1.05,2.4+P,-3.18],[0,2.06+P,-2.93],F)}(L||C||I)&&A("ball",nn,$*.89,3.55,0,.42,.29,.51)}if(!C&&!L){_e>.08&&ne("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let $=-2;$<=2;$++){let J=$*.345;ve(J,5.46,1.017-J*J*.57,ge===2?.255:-.16+.04*$,-.53+.14*Tt($+ge),.066,.29)}}if(n==="plume"){for(let $ of[-1,1])for(let J=0;J<5;J++){let Q=$*(1.4+J*.35),ce=4.6-J*.44;M.bar(J%2?Vt:"#8acce9",[$*.44,3.21,-.63],[Q,ce,-1.73],.26),M.tri([$*.44,3.21,-.63],[Q,ce,-1.73],[Q+$*.23,ce+.79,-1.98],Vt)}A("cylinder",nn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let $ of[-1,1]){M.bar(zi,[$*.49,5,0],[$*.91,6.92,-.14],.14),M.bar(zi,[$*.75,6.09,0],[$*1.54,6.45,0],.11);for(let[J,Q]of[[.91,6.92],[1.54,6.45],[.48,5.93]])A("round",t.cold?Vt:"#80bf53",$*J,Q,0,.43,.34,.41);A("ball","#fec451",$*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let $=-2;$<=2;$++)A("cone",$%2?"#55f1ed":"#c38bff",$*.38,5.86-.17*Math.abs($),0,.34,2.1-.3*Math.abs($),.34);for(let $ of[-1,1])A("cliff","#6386b6",$*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){A("round",Vt,0,5.38,0,1.77,.31,1.61),A("round",t.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let $=0;$<8;$++)A("ball",Vt,1.37*ft($*.785),6.16,1.22*Tt($*.785),.24,.17,.24)}else if(k)A("cone","#ed6345",0,5.65,0,.43,1.37,.65),A("ball",F,0,2.16,-1.38,.49,.51,1.37);else if(L||C)if(A("round",V,0,3.99,.66,.79,.62,.47),A("ball",F,0,4.26,.97,.23,.17,.19),A("cliff",C?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),A("cylinder",nn,0,5.17,0,1.12,.15,1.08),L)for(let $ of[-1,1])A("cone",Vt,$*.85,5.83,0,.24,1.26,.24);else A("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(p)A("round",W,0,5.56,-.13,1.14,.72,1.05),A("ball",Vt,0,6.22,-.13,.32,.35,.31),A("cylinder",Vt,0,5.23,0,1.17,.24,1.15);else if(!s&&(u&&(g||e%2)||c==="gardener")){j([[5.14,1.02,1.01,Z],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let $=0;$<12;$++){let J=$*Ut/6;ne(R,[0,6.24,0],[2.03*ft(J),5.08,2.03*Tt(J)],[2.03*ft(J+.055),5.08,2.03*Tt(J+.055)])}}else if(!s&&(m||t.dry)){j([[5.08,1.11,1.09,T],[5.26,1.31,1.26,Vt],[5.61,1.36,1.29,w],[6.01,1.04,1.05,Vt],[6.31,0,0]],10),A("ball",_,0,5.41,1.29,.24,.27,.097);for(let $ of[-1,1])ne(w,[$*.71,5.52,-.94],[$*1.27,5.6,-.36],[$*1.41,3.34,-1.64])}else!s&&x?j([[5.19,1.57,1.53,Z],[5.34,1.58,1.56,yi],[5.36,1.18,1.16,te],[5.62,1.17,1.16,Z],[h>1?6.99:6.22,1.19,1.18,Z],[h>1?7:6.23,0,0]],10):!s&&u?(A("round",K,.03,6.22,-.41,.61,.69,.66),A("cliff",te,0,5.94,-.41,.56,.26,.6),M.bar(nn,[-1.25,5.73+P,-.49],[1.36,6.26+P,-.43],.066),A("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(e%2||t.dry)&&(A("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),A("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),A("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(h>=2||S)&&!L&&!C){let $=o%2?1:-1;for(let J=0;J<3;J++){let Q=$*(.96+J*.18),ce=5.36-J*.25;A("ball",J===1?nn:te,Q,ce,.77,.21,.21,.19),ne(te,[Q-.2,ce,.83],[Q+.19,ce,.82],[Q+$*(.79+.26*J),ce+1.69-J*.27,.1])}}if(s){let $=s.style%4;for(let J=-$-1;J<=$+1;J++){let Q=J*.33,ce=.21,de=(Fe,Ie)=>[ft(Q+Fe)*(1.15+Ie*.18),5.33+P+Ie,Tt(Q+Fe)*(1.14+Ie*.24)],Me=de(.18,.68+.28*Tt(J*2)+.14*$);M.tri(de(-ce,0),Me,de(0,.23),nn),M.tri(de(0,.23),Me,de(ce,0),W)}A("round",te,0,5.48,1.25,.14,.21,.085)}let Le=M.p.length,ot=Le;I&&(M.part("round",D,0,2.78,-1.46,1.06,1.08,2.43),M.part("ball",D,0,2.79,-3,1.04,1.14,1.2),M.part("cliff",N,0,3.25,-1.58,1.16,1,1.18),M.part("cylinder",nn,0,3.49,-1.58,1.17,.12,1.18),M.bar(V,[0,3.06,-3.66],[0,1.23,-4.78],.38));let be=Array(M.p.length).fill(0);for(let $=Ne;$<Te;$+=3)be[$]=3,be[$+1]=4.54+P;function Ue($,J,Q){for(;be.length<M.p.length;)be.push($,J,Q)}for(let $ of[-1,1]){for(let Ie of I?[0,-3]:[0]){let Ce=$*(I?.64:.4*b),ze=I?D:yi,$e=[Ce,U*.53,Ie+.074];B(ze,[Ce,U,Ie],$e,I?.35:.323,I?.24:.216),B(ze,$e,[Ce,.31,Ie],I?.24:.218,.18),I||(B(zi,[Ce,.2,Ie],[Ce,.79,Ie],.21,.266),M.part("ball",te,Ce,.79,Ie,.283,.082,.286)),M.part("ball",I?yi:zi,Ce,.24,Ie+.1,.36,.28,.52),I&&M.part("ball",Vt,Ce,.68,Ie,.3,.32,.32),Ue(Ie?-$:$,U,Ie)}let J=-$*b,Q=3.57+P,ce=O*(fe?1.34:1.14),de=[J*1.16,Q-ce*.55,-.075],Me=[J*1.21,Q-ce,.19];M.part("ball",W,J*.84,Q-.24,0,.36,.39,.345),B(W,[J*.82,Q-.16,0],de,.336,.224),B(Z,de,[J*1.17,Q-ce*.65,.012],.266,.267),B(te,[J*1.17,Q-ce*.65,.012],[J*1.177,Q-ce*.7,.04],.27,.274),B(t.cold?W:F,[J*1.17,Q-ce*.68,.02],Me,.206,.128);let Fe=t.cold?Z:F;if(M.part("ball",Fe,...Me,.17,.255,.19),M.part("ball",Fe,Me[0]+$*.112,Me[1]-.024,.31,.088,.123,.105),!E&&$===1&&!s){let[Ie,Ce,ze]=Me;if(c==="neighbor")M.part("ball",xa[(e+t.id)%4],Ie,Ce-.18,ze+.16,.22,.23,.22),M.tri([Ie,Ce-.32,ze+.19],[Ie+.32,Ce-.34,ze+.21],[Ie+.21,Ce-.51,ze+.18],"#8bb649");else if(c==="watch"||c==="scholar")M.bar(R,[Ie,Ce-.94,ze],[Ie,Ce+1.42,ze],.057),M.part("ball",c==="watch"?"#ffcd62":T,Ie,Ce+1.54,ze,.24,.42,.24),M.part("cone",Z,Ie,Ce+1.98,ze,.31,.33,.31);else if(c==="gardener"||c==="trader"){M.part("cliff","#b4703d",Ie,Ce-.42,ze+.38,.47,.58,.44);for(let $e=0;$e<3;$e++)M.part("ball",xa[($e+e)%4],Ie+Tt($e*2)*.24,Ce-.12,ze+.38+ft($e*2)*.24,.18,.19,.18)}else c==="artisan"&&M.part("box",yi,Ie,Ce-.21,ze+.27,.26,.26,.63)}Ue(2*$,Q,0)}let Oe=3.77+P;for(let $=0;$<M.p.length;$+=3){let J=$>=G&&$<Le;if(I&&$>=ot&&!be[$])continue;let Q=J?q:le;M.p[$]*=Q,M.p[$+2]*=Q,M.p[$+1]=J?ye(Oe)+.09+(M.p[$+1]-Oe)*q:ye(M.p[$+1]),be[$]&&(be[$+1]=J?ye(Oe)+.09+(be[$+1]-Oe)*q:ye(be[$+1]),be[$+2]*=Q)}let Ge=M.finish(),Pe=Ge.material.clone(),We={value:0},Ye={value:0},pt={value:0};Ge.geometry.setAttribute("hinge",new ut(be,3)),Pe.onBeforeCompile=$=>{$.uniforms.stride=We,$.uniforms.blink=Ye,$.uniforms.wave=pt,$.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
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
  `)},Ge.material=Pe,Ge.castShadow=!1,y.add(Ge),y.userData.stride=We,y.userData.blink=Ye,y.userData.trade=c,y.userData.gesture=pt;let ie=s?.88+.048*(e%4):d?.754:f?.89:.927+.038*(o%5);return y.scale.setScalar(ie*(L?2.13:C?.69:I?1.18:1)),y}function x2(i,e){let t=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=e.kind==="ward"?e.n+1:e.kind==="farm"?4:e.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(e.kind==="port"?2:0);return Math.max(3,Math.round(s*(t?.65:n?1.19:1)*(dr(i)==="giant"?.5:1)))}function _u(i,e,t,n="balanced"){let s=[],r,a,o;return(l,c,f,d,h=n,u)=>{let m,x=1/0;if(c)for(let _ of c.districts){if(!$l[_.kind])continue;let S=f-c.x-_.x,E=d-c.y-_.z,y=_.kind==="capital"?255:174,M=(S*S+E*E)/(y*y);if(M>=1)continue;let I=M*(_===r?.81:1);I<x&&(x=I,m=_)}if(!m){for(let _ of s)_.visible=!1;return}if(r!==m||o!==h){for(let _ of s)i.remove(_),_.children[0].geometry.dispose(),_.children[0].material.dispose();r=m,o=h,a=dr(c)==="giant",s=[]}let g=m.kind==="ward",p=m.kind==="farm",w=m.kind==="capital",R=x2(c,m),v=Tt(l*Ut/180),T=h==="lite"?Math.max(3,Math.ceil(R*.64)):R;for(;s.length<T;){let _=c.alien?au(e,s.length,c,h):Kl(e,s.length,c,dr(c),null,m,h);c.alien&&nu(_.children[0],c.alien),s.push(_),i.add(_)}for(let _=0;_<T;_++){let S=s[_],E=S.userData,y=E.trade;if(S.visible=_<2||y==="watch"||v>-.12-.085*((_+c.id)%7),!S.visible)continue;let M=y==="neighbor",I=m.kind==="town"&&_>=2&&(y==="trader"||y==="gardener"||y==="artisan"),k=g?m.end/2-3:M?28:p?44:w?94:I?9+Math.floor(_/2)*1.92:_<2?45:_<6?49:m.kind==="port"?48+_*.72:51+Math.floor(_/2)*1.67,C=!M&&(w?_%3!==0:!p&&!g&&!I&&_%2),L=k*Ut/4.1,z=M?8:I?7.5:y==="watch"?1.8:3.7,F=((M?2:_)*2.4+1.02+Ut/2)/Ut,V=l+F*L+Math.floor(F)*z,N=Math.floor(V/(L+z)),D=V-N*(L+z),b=N*Ut-Ut/2+Math.min(1,D/L)*Ut,U=Math.max(0,Math.min(1,(D-L)*3,(L+z-D)*3)),P=M?(_===2?-1:1)*(a?3.15:2.46):I?(_%2?1:-1)*(5.33+.42*U):(a?3:4)*Tt(b),O=k*ft(b);if(m.kind==="town"&&_>0)for(let j=0;j<_;j++){if(!s[j].visible)continue;let ne=s[j].position,fe=ne.x-c.x-m.x,q=ne.z-c.y-m.z,ae=O-(C?fe:q),le=P-(C?q:fe);if(ae*ae+le*le<3.24){let ye=Math.abs(P)>4.5?-Math.sign(P):le>=0?1:-1;P=Math.max(-5.8,Math.min(5.8,P+ye*(1.8-Math.sqrt(ae*ae+le*le))))}}let A=m.x+(C?O:P),B=m.z+(C?P:O);g&&([A,B]=m.point(k+6+O,P)),w&&(C?B+=_%3===1?-24:104:B+=43),p&&(B+=21);let W=c.alien&&_===0&&m.kind==="town";W&&(A=m.x,B=m.z+45);let Z=W?0:ft(5.2*l/S.scale.x+_)*(.11+.37*Math.abs(Tt(b)))*(1-U),K=C?Math.atan2(k*Tt(b),-4*ft(b)):Math.atan2(-4*ft(b),k*Tt(b))+(g?Math.atan2(m.dx,m.dz):0),te=M?-Math.sign(P)*Ut/2+(g?Math.atan2(m.dx,m.dz):0):I?Math.sign(P)*Ut/2:K+.83;S.position.set(c.x+A,t(c,A,B)+.14,c.y+B),S.rotation.y=K+U*Math.atan2(ft(te-K),Tt(te-K)),W&&u&&u.copy(S.position),W&&(S.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*ft(.68*l)),S.children[0].position.y=.075*Math.abs(Z),E.stride.value=Z,E.clock&&(E.clock.value=l);let H=M&&h!=="lite"&&Math.abs(ft((l+3)*Ut/180))<.43;E.gesture.value=U*(H?.65+1.98*Math.max(0,ft(2*l+_)):M?.66+.49*ft(4*l+_*3):y==="artisan"?.85+.47*ft(l*7):I?1.04+.26*ft(l*3):.44+.16*ft(l*4)),E.blink.value=Math.max(0,.95-Math.abs((l+_*1.37)%(3.36+.31*(_%5))-2.24)*11),S.scale.y=S.scale.x*(1+.012*Tt(4*l+_))}}}var{sin:li,cos:Cs,PI:_a,hypot:ya,atan2:Ql}=Math,v2=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],y2=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],_2=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),bu=i=>{let e=i.sites.find(t=>t.kind==="town");return{id:i.id,x:i.x+e.x,z:i.y+e.z}},Mu=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function wu(i,e,t,n){let s=v2.map(([T,_,S,E,y,M],I)=>{let k=n[T],C=n[_2.get(T)];return{...bu(k),name:_,role:S,coat:"#"+E,hair:"#"+y,kind:M,style:I,line:y2[I],trip:C&&{away:bu(C),a:Mu(k),b:Mu(C)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let T of s)T.boat||(o.set(T.id,T),T.trip&&(o.set(T.trip.away.id,T),l.push(T)));function c(T,_){if(T.boat){let z=_*.084;return{x:T.x+66*Cs(z),z:T.z+36*li(z),yaw:Ql(-66*li(z),36*Cs(z)),sailing:!0,to:7}}let S=T,E=(_+T.style*37)%360;if(T.trip){let{away:z,a:F,b:V}=T.trip;if(E>=90&&E<180||E>=270){let N=E<180,D=E%90/90,b=N?D:1-D;return{x:F.x+(V.x-F.x)*b,z:F.z+(V.z-F.z)*b,yaw:Ql(V.x-F.x,V.z-F.z)+(N?0:_a),sailing:!0,to:N?z.id:T.id}}E>=180&&(S=z)}let y=34+T.style%7*4,M=(_+T.style*7)%y,I=M<5,k=Math.max(0,M-5)/(y-5)*_a*2+T.style,C=1.1+T.style%4*.4,L=16+T.style%6*2;return{x:S.x+C*Cs(k),z:S.z+L*li(k),yaw:Ql(-C*li(k),L*Cs(k)),id:S.id,rest:I}}function f(T,_){let S=c(T,w(T,_));return(S.sailing?T.boat?"Off ":"Sailing to ":"")+n[S.to??S.id].name}let d,h,u,m,x,g,p;function w(T,_){if(T!==x||_<g||_>=g+21)return _;let S=_-g;if(S<7)return g;let E=(S-7)/14;return _-7*(1-E)*(1-E)*(1+2*E)}function R(T,_,S=!1){let E=c(T,_),{x:y,z:M,yaw:I,sailing:k}=E,C=k?56:T.kind==="giant"?18:10;return S&&(x=T,g=_),{x:y+(k?33:0),y:M+(k?C:Math.sign(Cs(I)||1)*C),yaw:k?-.53:Cs(I)>=0?0:_a,pitch:k?.29:T.kind==="dwarf"?.59:T.kind==="giant"?.2:.47}}function v(T,_,S,E,y){d&&(d.visible=!1);let M,I;if(_){if(M=o.get(_.id),!M||(I=c(M,w(M,T)),I.id!==_.id||ya(S-I.x,E-I.z)>173))return""}else{let C=520;for(let L of l){let z=c(L,w(L,T));if(!z.sailing)continue;let F=ya(S-z.x,E-z.z);F<C&&(C=F,I=z,M=L)}if(!M)return""}let k=!!I.sailing;if((h!==M||k!==u||p!==y)&&(d&&(i.remove(d),d.traverse(C=>{C.isMesh&&C.geometry.dispose()}),m&&m.children[0].material.dispose()),m=M.boat?null:Kl(e,12+M.style,n[M.id],M.kind,M,null,y),d=k?b2(e,M.coat):m,k&&m&&(m.position.set(0,4.1,7),d.add(m)),i.add(d),h=M,u=k,p=y),d.visible=!0,d.rotation.y=I.yaw,k?(d.position.set(I.x,.35*li(1.55*T),I.z),d.rotation.z=.045*li(T*1.2)):d.position.set(I.x,t(_,I.x-_.x,I.z-_.y)+.12,I.z),m){let C=M===x&&T>=g&&T<g+7;m.userData.gesture.value=C?1.6+.46*li(T*6):I.rest?.47+.27*li(T*3+M.style):0,m.userData.stride.value=k||I.rest||C?0:.36*li(4.4*T)*ya(.14*li(I.yaw),Cs(I.yaw)),m.userData.blink.value=Math.max(0,1-Math.abs((T+M.style)%4.4-1.21)*13)}return ya(S-I.x,E-I.z)<(k?115:32)?M.name+" \xB7 "+M.role:""}return{list:s,update:v,meet:R,route:c,where:f,get current(){return h}}}function b2(i,e="#eb5943"){let t=new at,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(h,u)=>[a*(.32+u*(10-7*h)),6+18*h,3-7*h+4*li(h*_a)*u],c=o/8,f=c+.125,d=o===0||o===7?s:o===4?r:e;n.tri(l(c,0),l(c,1),l(f,1),d),n.tri(l(f,1),l(f,0),l(c,0),d)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),t.add(n.finish()),t}var ef=new WeakMap,M2;function w2(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=rand(6451);e.fillStyle="white",e.fillRect(0,448,64,64);function n(r,a,o,l,c,f){e.save(),e.translate(r,a),e.rotate(o),e.fillStyle="rgb("+f+","+f+","+f+")",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(c,-l*.32,1,-l),e.quadraticCurveTo(-c*.82,-l*.64,0,0),e.fill(),e.fillStyle="rgba(255,255,246,.45)",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(c,-l*.32,1,-l),e.fill(),e.restore()}function s(){for(let r=0;r<2;r++){e.save(),e.translate(r===1?256:0,0),e.beginPath(),e.rect(6,6,244,244),e.clip(),e.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let l=(t()-.5)*2.9,c=52+t()*52,f=128+Math.sin(l)*c,d=160-Math.cos(l)*c;e.lineWidth=2,e.beginPath(),e.moveTo(128,170),e.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,f,d),e.stroke();for(let h=0;h<44;h++){let u=.25+t()*.85,m=(t()-.5)*34;a.push([128+Math.sin(l)*c*u+m*Math.cos(l),165-Math.cos(l)*c*u+m*Math.sin(l)+(t()-.5)*16,l])}}a.forEach(([o,l,c],f)=>{let d=95+Math.floor(150*f/a.length*(.55+.45*t()));if(r===1){for(let h=0;h<5;h++)n(o,l,f+h*1.257,7+t()*2,6,d+20);e.fillStyle="rgb("+d+","+(d-40)+","+(d-40)+")",e.beginPath(),e.arc(o,l,1.4,0,6.29),e.fill()}else n(o,l,c+(t()-.5)*2.6,10+t()*8,5+t()*3,d)}),e.restore()}}if(st)s();else for(let r=0;r<2;r++){e.save(),e.translate(r===1?256:0,0),e.beginPath(),e.rect(6,6,244,244),e.clip();for(let a=0;a<18;a++){let o=(t()-.5)*2.72,l=45+t()*47,c=128+Math.sin(o)*l,f=138-Math.cos(o)*l;n(128,162,o,l+13,18,117);for(let d=0;d<9;d++){let h=t()*6.28,u=c+Math.sin(h)*t()*26,m=f+Math.cos(h)*t()*24;if(r===1){let x=5+t()*9;for(let g=0;g<5;g++)n(u,m,h+g*1.257,x,x*.87,150+Math.floor(t()*105));e.fillStyle="#fff3be",e.beginPath(),e.arc(u,m,x*.18,0,6.29),e.fill()}else n(u,m,o+(t()-.5)*3,18+t()*26,11+t()*12,126+Math.floor(t()*129))}}e.restore()}if(!st)for(let r=0;r<2;r++){e.save(),e.translate(176+224*r,384);let a=(c,f,d,h,u,m)=>{e.fillStyle=m,e.beginPath(),e.ellipse(c,f,d,h,u,0,Math.PI*2),e.fill()},o=c=>`rgb(${c},${c},${Math.min(255,c+9)})`;a(0,3,77,60,0,o(126));let l=[];for(let c=0;c<14;c++){let f=c*6.283/14;l.push([Math.cos(f)*(58+8*t()),Math.sin(f)*(54+9*t()),23+9*t()])}l.push([-34,17,39],[26,12,44],[-6,-25,45],[45,-28,28],[-46,-31,27]);for(let[c,f,d]of l){let h=161-f*.68+t()*18;a(c,f,d,d*.88,0,o(h-39));for(let u=0;u<10;u++){let m=u*.628,x=c+Math.cos(m)*d*.81,g=f+Math.sin(m)*d*.71;a(x,g,d*.32,d*.27,m,o(h-30-17*Math.sin(m)))}a(c-2,f-d*.15,d*.91,d*.68,-.18,o(h));for(let u=0;u<9;u++){let m=3+u*.4,x=Math.cos(m),g=Math.sin(m);a(c+d*x*.69,f+d*g*.58-d*.12,d*.28,d*.28,0,o(h+15-17*g))}for(let u=0;u<8;u++){let m=c+(t()-.5)*d*1.52,x=f+(t()-.66)*d*1.36;if(r&&u%3===0){for(let g=0;g<5;g++){let p=g*1.257;a(m+3*Math.cos(p),x+3*Math.sin(p),3.6,2.6,p,"#fff6f1")}a(m,x,1.9,1.9,0,"#ffa879")}else{let g=o(u%3?h+52:h-29);a(m-3,x,5,2.4,.62,g),a(m+3,x-1,4.6,2.1,-.83,g)}}}e.restore()}return new is(i)}function tf(i){if(!ef.has(i)){let e=i.clone();if(e.onBeforeCompile=t=>{i.onBeforeCompile(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*`+(st?".05":".23")+";")},!st){let t=e.onBeforeCompile;e.onBeforeCompile=n=>{t(n),n.vertexShader=`attribute vec4 leafOffset;
`+n.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     if(leafOffset.w!=0.){
      mat3 frame=mat3(modelViewMatrix);
      #ifdef USE_INSTANCING
       frame=frame*mat3(instanceMatrix);
      #endif
      vec3 right=normalize(vec3(frame[0].x,frame[1].x,frame[2].x));
      vec3 high=normalize(vec3(frame[0].y,frame[1].y,frame[2].y));
      transformed+=right*leafOffset.w+high*leafOffset.y-leafOffset.xyz;
     }`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
      if(leafOffset.w!=0.)transformedNormal=normalize(vec3(0.,.68,1.));`),n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
     if(vMapUv.x>.124 && vMapUv.y<.48) totalEmissiveRadiance+=.43*diffuseColor.rgb;`)}}e.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",e.map=M2??=w2(),e.alphaTest=.39,ef.set(i,e)}return ef.get(i)}function Su(i){let e=new Float32Array(2*i.p.length/3);for(let[t,n,s]of i.sprays)e.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*t);return e}function jr(i,e,t,n,s,r,a,o,l,c=!1){let f=Math.cos(s),d=Math.sin(s),h=c?.5625:.125,u=i.p.length/3,m=[];for(let[x,g]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let p=r*(x-.5),w=a*(g-.5);i.push(e+p*f,t+w,n+p*d,g?l:o),m.push(h+.4375*x,.03125+.4375*g),(i.offsets??=[]).push(i.p.length/3-1,p*f,w,p*d,p)}(i.sprays??=[]).push([u,null,m])}function Eu(i){let e=new Float32Array(i.p.length/3*4),t=i.offsets||[];for(let n=0;n<t.length;n+=5)e.set(t.slice(n+1,n+5),t[n]*4);return e}function S2(){let i=Cn.lambert;if(i.fragmentShader.includes("paintBand"))return;let e=Je.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
 float paintBand=.22*dotNL+.47*smoothstep(.07,.19,dotNL)+.26*smoothstep(.57,.7,dotNL);
 float rim=1.-saturate(dot(geometryNormal,geometryViewDir));
 vec3 irradiance=directLight.color*paintBand;
 reflectedLight.directDiffuse+=directLight.color*vec3(.126,.098,.069)*smoothstep(.63,.94,rim)*smoothstep(.11,.46,dotNL);
 `);i.fragmentShader=i.fragmentShader.replace("#include <lights_lambert_pars_fragment>",e).replace("#include <opaque_fragment>",`
 vec3 fill=reflectedLight.indirectDiffuse;
 float back=1.-smoothstep(.04,.34,length(reflectedLight.directDiffuse)/(length(diffuseColor.rgb)+.001));
 outgoingLight+=fill*vec3(-.12,-.02,.21)*back+vec3(.006,.009,.023)*back;
 #include <opaque_fragment>
 `).replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>",`
 #include <fog_fragment>
 gl_FragColor=sRGBTransferOETF(gl_FragColor);
 `)}var E2=`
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
}`;function Tu(i,e,t,n,s,r){S2(),i.info.autoReset=!1;let a=new ts(1,1,ri),o=new Bn(1,1,{depthTexture:a}),l=new ns,c=new es,f=new Ze,d=new tn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:E2,depthWrite:!1,depthTest:!1}),h=new yt(new gi(2,2),d);return h.frustumCulled=!1,l.add(h),()=>{let{width:u,height:m}=i.domElement;!u||!m||((o.width!==u||o.height!==m)&&(o.setSize(u,m),f.set(1/u,1/m)),i.info.reset(),i.setRenderTarget(o),i.render(e,t),i.setRenderTarget(null),i.render(l,c))}}function Au(i){let e=document.createElement("canvas"),t=2048,n=256;e.width=t,e.height=n;let s=e.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*t/12,f=l%3===0?72+i()*54:19+i()*27,d=68+i()*98;for(let h=0;h<18;h++){let u=i()*2-1,m=(1-u*u)*f*(.5+.54*i()),x=14+i()*25+f*.12;r.push([c+d*u,213-m,x*1.21,x]);for(let g=0;g<3;g++)r.push([c+d*u+i()*x*1.6-x*.8,213-m-x*.74,x*.51,x*(.22+i()*.3)])}}function a(l,c,f,d,h){s.fillStyle=h;for(let u of[0,-t,t])l+u+f<0||l+u-f>t||(s.beginPath(),s.ellipse(l+u,c,f,d,-.1,0,Math.PI*2),s.fill())}for(let[l,c,f,d]of r)a(l+1,c-2,f+1,d+1,"#ffff00");for(let[l,c,f,d]of r)a(l,c,f,d,"#ff0000");for(let[l,c,f,d]of r)a(l-4,c+6,f*.96,d*.91,"#db0000");for(let[l,c,f,d]of r)a(l-8,c+15,f*.94,d*.86,"#9b0000");for(let[l,c,f,d]of r)a(l-9,c+21,f*.88,d*.83,"#400000");for(let l=0;l<170;l++)a(i()*t,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new is(e);return o.wrapS=qn,{value:o}}function Cu({watch:i,focus:e,wind:t,grain:n,blankRoad:s}){return{built:(c=!1)=>f=>{f.uniforms.guard=i,f.uniforms.focus=e,f.uniforms.brushMap=n,f.uniforms.clock=t,Zr(f),f.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),f.fragmentShader="const bool SOLID="+c+`;
`+ur+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
`+f.fragmentShader.replace("#include <color_fragment>",`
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{Zr(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=ur+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){Zr(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new Ze},c.uniforms.clock=t,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=ur+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>f=>{Zr(f),f.uniforms.breeze=t,f.uniforms.washMap=n,f.uniforms.guard=i,f.uniforms.focus=e,f.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
`+f.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vec3 origin=instanceMatrix[3].xyz;
  float gust=sin(breeze*1.9+origin.z*.127+origin.x*.18+position.y*.15);
  float bark=max(0.,position.y);
  transformed.x+=gust*min(.84,position.y*.045)*(1.+instanceColor.g);
  transformed.x+=instanceColor.r*min(4.,bark*.16)*sin(bark*.32+origin.x);
  transformed.y+=instanceColor.b*sin(breeze*2.2+origin.z)*min(1.4,bark*.065);
  transformed.xz*=1.-.24*instanceColor.r*step(mat,8.5);
  transformed.z+=sin(1.4*breeze+origin.x*.11)*position.y*.018;
  foliage=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  trunk=(modelMatrix*vec4(origin,1.)).xyz;own=position;stuff=mat;bend=instanceColor;lay=mat3(instanceMatrix)*normal;
  heart=(modelMatrix*vec4(origin,1.)).xyz+vec3(0.,min(position.y,12.)*.82*length(instanceMatrix[1].xyz),0.);
 `),f.vertexShader=f.vertexShader.replace("#include <color_vertex>",`
  vColor.xyz=color.xyz;
  float canopy=smoothstep(0.,8.,position.y);
  float real=step(8.5,mat);vColor.xyz=mix(vColor.xyz,vec3(.35,.8,.75),instanceColor.g*.25*canopy*(1.-.4*real));
  vColor.xyz=mix(vColor.xyz,vec3(.9,.29,.47),instanceColor.b*.29*canopy);
  vColor.xyz*=vec3(1.)-instanceColor.r*vec3(.68,.82,.73)*(1.-.45*real);
 `),c&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),f.fragmentShader=ur+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
`+f.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 r=focus-cameraPosition,rel=foliage-cameraPosition;
 float d=dot(rel,r)/max(dot(r,r),.001);
 if(d<1.&&length(rel-d*r)<5.5)discard;
 // a tree standing between the camera and the pirate steps aside whole
 if(stuff<11.5||stuff>13.5){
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
  if(stuff>11.5&&stuff<12.5)leaf*=1.15+2.1*smoothstep(-.1,1.3,own.y);else leaf*=vec3(.95,.88,.86);
  leaf*=mix(1.,.42+.62*smoothstep(1.,10.,length((foliage-heart)*vec3(1.,1.2,1.))),grade);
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
  #include <opaque_fragment>`)}}}var Ru=i=>i+`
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
}`,Pu=i=>i+ur+`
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
}`;var Jr=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(e-t)*n+t}};var pr=class{constructor(e=new ee,t=new kt,n=0,s=0,r=0,a=0,o=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var $r={Single:"single",Double:"double"},mr={Deciduous:"deciduous",Evergreen:"evergreen"};var Kr=class{constructor(){this.seed=0,this.type=mr.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:$r.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let n in e)if(e.hasOwnProperty(n)&&t.hasOwnProperty(n)){let s=e[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,t[n]):t[n]=s}}};var ba=class extends at{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new ws({color:e.color,roughness:.8}),this.hCylinderGeo=new Oi(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Oi(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let s=0;s<t;s++){let r=s*e.spacing,a=new yt(this.hCylinderGeo,this.material);a.position.set(e.position.x,e.position.y+r,e.position.z),this.add(a)}let n=Math.floor(e.width/e.spacing)+1;for(let s=0;s<n;s++){let r=-e.width/2+s*e.spacing,a=new yt(this.vCylinderGeo,this.material);a.position.set(e.position.x+r,e.position.y+e.height/2,e.position.z),this.add(a)}}getNearestPoint(e){let t=this.options,n=t.position.x,s=t.position.y,r=t.position.z,a=n-t.width/2,o=n+t.width/2,l=s,c=s+t.height,f=Math.max(a,Math.min(o,e.x)),d=Math.max(l,Math.min(c,e.y)),h=Math.round((d-l)/t.spacing)*t.spacing+l,u=Math.max(l,Math.min(c,h)),m=Math.round((f-a)/t.spacing)*t.spacing+a,x=Math.max(a,Math.min(o,m)),g=new ee(f,u,r),p=new ee(x,d,r),w=e.distanceTo(g),R=e.distanceTo(p);return w<R?g:p}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Ma=class i extends at{rng;options;branchQueue=[];constructor(e=new Kr){super(),this.name="Tree",this.branchesMesh=new yt,this.leavesMesh=new yt,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){throw Error("Presets are not bundled")}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:$r.Single}}];generate(){this.#i(),this.#t();let e=this.#n();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=i.defaultLODLevels){this.#i(),this.#t();let t=this.#r(),n=this.#o();this.lod=new ea,this.lod.name="TreeLOD",[...e].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new yt,c=new yt),l.geometry=this.#e(o.branches),l.material=t,c.geometry=this.#e(o.leaves),c.material=n;for(let d of[l,c])d.castShadow=!0,d.receiveShadow=!0;let f=new at;f.add(l,c),this.lod.addLevel(f,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#n(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new Jr(this.options.seed),this.branchQueue.push(new pr(new ee,new kt,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#a(e)}}#n(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),n=e.segmentFactor??1,s=Math.max(1,Math.floor(e.leafStride??1)),r=e.leafScale??1,a=e.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,t,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#a(e){let t=e.orientation.clone(),n=e.origin.clone(),s=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=e.sectionCount;a++){let o=e.radius;a===e.sectionCount&&e.level===this.options.branch.levels?o=.001:this.options.type===mr.Deciduous?o*=1-this.options.branch.taper[e.level]*(a/e.sectionCount):this.options.type===mr.Evergreen&&(o*=1-a/e.sectionCount),r.push({origin:n.clone(),orientation:t.clone(),radius:o}),n.add(new ee(0,s,0).applyEuler(t));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(l,-l),t.z+=this.rng.random(l,-l);let c=new St().setFromEuler(t),f=new St().setFromAxisAngle(new ee(0,1,0),this.options.branch.twist[e.level]);c.multiply(f);let d=new ee(0,1,0).applyQuaternion(c),h=new ee().copy(this.options.branch.force.direction).normalize(),u=new ee().crossVectors(d,h),m=u.length();if(m>1e-6){u.divideScalar(m);let x=Math.atan2(m,d.dot(h)),g=this.options.branch.force.strength/o,p=Math.max(-x,Math.min(x,g));c.premultiply(new St().setFromAxisAngle(u,p))}if(this.options.trellis.enabled){let x=this.calculateTrellisForce(n,o);if(x){let g=new St().setFromUnitVectors(new ee(0,1,0),x.direction);c.rotateTowards(g,x.strength)}}t.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let a=r[r.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new pr(a.origin,a.orientation,this.options.branch.length[e.level+1],a.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#s(a.origin,a.orientation)}e.level===this.options.branch.levels?this.generateLeaves(r):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,r)}generateChildBranches(e,t,n){let s=this.rng.random(),r=this.options.branch.start[t],a=(1-r)/e,o=this.shuffledIndices(e);for(let l=0;l<e;l++){let c=r+(l+this.rng.random())*a,f=Math.floor(c*(n.length-1)),d,h;d=n[f],f===n.length-1?h=d:h=n[f+1];let u=(c-f/(n.length-1))/(1/(n.length-1)),m=new ee().lerpVectors(d.origin,h.origin,u),x=this.options.branch.radius[t]*((1-u)*d.radius+u*h.radius),g=new St().setFromEuler(d.orientation),p=new St().setFromEuler(h.orientation),w=new kt().setFromQuaternion(p.slerp(g,u)),R=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+R)/e),T=new St().setFromAxisAngle(new ee(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),_=new St().setFromAxisAngle(new ee(0,1,0),v),S=new St().setFromEuler(w),E=new kt().setFromQuaternion(S.multiply(_.multiply(T))),y=this.options.branch.length[t]*(this.options.type===mr.Evergreen?1-c:1);this.branchQueue.push(new pr(m,E,y,x,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(e.length-1)),f,d;f=e[c],c===e.length-1?d=f:d=e[c+1];let h=(l-c/(e.length-1))/(1/(e.length-1)),u=new ee().lerpVectors(f.origin,d.origin,h),m=new St().setFromEuler(f.orientation),x=new St().setFromEuler(d.orientation),g=new kt().setFromQuaternion(x.slerp(m,h)),p=this.rng.random(.5,-.5),w=2*Math.PI*(t+(a[o]+p)/n),R=new St().setFromAxisAngle(new ee(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new St().setFromAxisAngle(new ee(0,1,0),w),T=new St().setFromEuler(g),_=new kt().setFromQuaternion(T.multiply(v.multiply(R)));this.#s(u,_)}}#s(e,t){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:n})}#c(e,t,n,s){let r=e.verts.length/3,{origin:a,orientation:o}=t,l=t.size*n,c=l,f=l,d=h=>{let u=[new ee(-c/2,f,0),new ee(-c/2,0,0),new ee(c/2,0,0),new ee(c/2,f,0)].map(v=>v.applyEuler(new kt(0,h,0)).applyEuler(o).add(a));e.verts.push(u[0].x,u[0].y,u[0].z,u[1].x,u[1].y,u[1].z,u[2].x,u[2].y,u[2].z,u[3].x,u[3].y,u[3].z);let m=new ee(0,0,1).applyEuler(o),x=this.options.leaves.roundedNormals,g=x?new ee().copy(m).add(u[0]).sub(a).normalize():m,p=x?new ee().copy(m).add(u[1]).sub(a).normalize():m,w=x?new ee().copy(m).add(u[2]).sub(a).normalize():m,R=x?new ee().copy(m).add(u[3]).sub(a).normalize():m;e.normals.push(g.x,g.y,g.z,p.x,p.y,p.z,w.x,w.y,w.z,R.x,R.y,R.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};d(0),s===$r.Double&&d(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(n,s)=>s);for(let n=e-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}#l(e,t,n,s){let{sections:r,segmentCount:a,baseRadius:o}=t,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),f=[];for(let p=0;p<r.length;p+=n)f.push(r[p]);(r.length-1)%n!==0&&f.push(r[r.length-1]);let d=e.verts.length/3;for(let p=0;p<f.length;p++){let w=f[p],R;for(let v=0;v<l;v++){let T=2*Math.PI*v/l,_=new ee(Math.cos(T),0,Math.sin(T)).multiplyScalar(w.radius).applyEuler(w.orientation).add(w.origin),S=new ee(Math.cos(T),0,Math.sin(T)).applyEuler(w.orientation).normalize(),E=new Ze(v/l*c,p%2===0?0:1);e.verts.push(...Object.values(_)),e.normals.push(...Object.values(S)),e.uvs.push(...Object.values(E)),v===0&&(R={vertex:_,normal:S,uv:E})}e.verts.push(...Object.values(R.vertex)),e.normals.push(...Object.values(R.normal)),e.uvs.push(c,R.uv.y)}let h,u,m,x,g=l+1;for(let p=0;p<f.length-1;p++)for(let w=0;w<l;w++)h=d+p*g+w,u=d+p*g+(w+1),m=h+g,x=u+g,e.indices.push(h,m,u,u,m,x)}#e(e){let t=new Bt;return t.setAttribute("position",new zt(new Float32Array(e.verts),3)),t.setAttribute("normal",new zt(new Float32Array(e.normals),3)),t.setAttribute("uv",new zt(new Float32Array(e.uvs),2)),t.setIndex(new zt(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#r(){let e=new ws({name:"branches",flatShading:this.options.bark.flatShading,color:new Re(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=qn,r.wrapT=qn,r.repeat.x=1,r.repeat.y=1/t.y,r):null;n.color&&(e.map=s(n.color)),n.ao&&(e.aoMap=s(n.ao)),n.normal&&(e.normalMap=s(n.normal)),n.roughness&&(e.roughnessMap=s(n.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let e=new ws({name:"leaves",map:this.options.leaves.map??null,color:new Re(this.options.leaves.tint),side:On,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new ee(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
        uniform float uTime;
        uniform vec3 uWindStrength;
        uniform float uWindFrequency;
        uniform float uWindScale;
        `+t.vertexShader,t.vertexShader=t.vertexShader.replace("void main() {",`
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
          
        void main() {`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`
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
        `),t.fragmentShader=`uniform bool uCustomNormals;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",Je.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new ba(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,n=t.position.x,s=t.position.y,r=t.position.z,a=n-t.width/2,o=n+t.width/2,l=s,c=s+t.height,f=Math.max(a,Math.min(o,e.x)),d=Math.max(l,Math.min(c,e.y)),h=Math.round((d-l)/t.spacing)*t.spacing+l,u=Math.max(l,Math.min(c,h)),m=Math.round((f-a)/t.spacing)*t.spacing+a,x=Math.max(a,Math.min(o,m)),g=new ee(f,u,r),p=new ee(x,d,r),w=e.distanceTo(g),R=e.distanceTo(p);return w<R?g:p}calculateTrellisForce(e,t){let n=this.options.trellis,s=this.getNearestTrellisPoint(e),r=e.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new ee().subVectors(s,e).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/t;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:Qr,cos:eo,PI:Iu}=Math,Du=(()=>{if(!st)return null;let i=new mn;i.colorSpace=Tn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=zn;{let t=new Image;t.onload=()=>{i.dispose(),i.image=t,i.needsUpdate=!0},t.src="textures/foliage.webp"}let e=document.createElement("canvas");return e.width=e.height=2,i.image=e,i.needsUpdate=!0,i})(),T2={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},wa=.004,nf=(i,e,t)=>{let[n,s]=T2[i];return[(n+wa+e*(1-2*wa))/3,(s+wa+t*(1-2*wa))/2]},A2={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function C2(i,e){let t=A2[i],n=new Ma,s=n.options,r=t.kids.length,a=(o,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??l]));return s.seed=e,s.type=t.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...t.ang],30),children:a(t.kids,0),gnarliness:a(t.gnarl,.1),length:a([t.h*(t.evergreen?1:r>1?r-1:1),...t.len],2),radius:a(t.evergreen?[t.r,.34]:[t.r,.62,.6],.6),sections:a(t.evergreen?[9,4]:[7,5,3],2),segments:a(t.evergreen?[7,3]:[8,5,3],3),start:a([0,...t.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=t.up,Object.assign(s.leaves,{count:t.n,start:t.evergreen?.12:.2,size:t.leaf||1,sizeVariance:.35,angle:t.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,t]}function _n(i,e,t,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0}={}){let[l,c]=C2(i,e),f=l.skeleton.branches,d=f.slice();t?l.skeleton.branches=f.filter(y=>y.baseRadius>.09):l.skeleton.branches=f.filter((y,M)=>M===0||!c.cell&&y.baseRadius>.42);let{branches:h,leaves:u}=l.createGeometry(t?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:7,leafScale:2.05,billboard:"single"});l.skeleton.branches=d;let m=[],x=[],g=[],p=[],w=[],R=Array.isArray(n)?new Re().setRGB(...n):new Re(n),v=c.h*.5,T=y=>o&&y>v?v+(y-v)*o:y,_=y=>o&&y>v?.86:1,S=new Re(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),E=(y,M)=>{let I=y.attributes.position,k=y.attributes.normal,C=y.attributes.uv,L=y.index;for(let z=0;z<L.count;z++){let F=L.getX(z),V=I.getY(F);if(m.push(I.getX(F)*s*_(V),T(V)*s-1.2,I.getZ(F)*s*_(V)),w.push(k.getX(F),k.getY(F),k.getZ(F)),M){let N=(Math.imul(F>>2,2654435761)>>>0)/4294967296,D=.82+.36*N;x.push(R.r*D,R.g*D*(r?1:.96+.08*N),R.b*D),g.push(...nf(c.cell,C.getX(F),C.getY(F))),p.push((r?11:10)+(a?.3:0))}else x.push(S.r,S.g,S.b),g.push(0,0),p.push(Dn.bark)}};return E(h,!1),c.cell&&E(u,!0),sf(m,w,x,g,p)}function sf(i,e,t,n,s){let r=new Bt;for(let[a,o,l]of[["position",i,3],["normal",e,3],["color",t,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new ut(o,l));return r.userData.photo=!0,r}function Lu(i,{tint:e="#ffffff",tall:t=1,flower:n=null,dye:s=!1}={}){let r=[],a=[],o=[],l=[],c=[],f=Array.isArray(e)?new Re().setRGB(...e):new Re(e),d=(h,u,m,x,g,p,w,R=0,v=0)=>{let T=eo(m)*x/2,_=Qr(m)*x/2,S=[h-T,v,u-_],E=[h+T,v,u+_],y=[h-T+R,v+g,u-_],M=[h+T+R,v+g,u+_];for(let[I,k,C]of[[S,0,0],[E,1,0],[y,0,1],[y,0,1],[E,1,0],[M,1,1]])r.push(...I),a.push(0,1,0),o.push(w.r,w.g,w.b),l.push(...nf(p,k,C)),c.push(s?12.3:12)};for(let h=0;h<7;h++){let u=(i()-.5)*7,m=(i()-.5)*7,x=(1.05+i()*.95)*t,g=i()*Iu,p=.8+i()*.4,w=f.clone().multiplyScalar(p);d(u,m,g,2.5*t+i(),x,"grass",w,(i()-.5)*.4,-.12),d(u,m,g+1.3,2.3*t+i(),x*.92,"grass",w,(i()-.5)*.4,-.12)}if(n)for(let h=0;h<4;h++){let u=(i()-.5)*6.4,m=(i()-.5)*6.4,x=.9+i()*.5,g=.21+i()*.1,p=new Re(n),w=new Re("#d8a83c");for(let v=0;v<5;v++){let T=v*1.2566+h,_=T+.95;for(let[S,E,y,M]of[[u,x,m,w],[u+eo(T)*g,x+.05,m+Qr(T)*g,p],[u+eo(_)*g,x+.05,m+Qr(_)*g,p]])r.push(S,E,y),a.push(0,1,0),o.push(M.r,M.g,M.b),l.push(0,0),c.push(13)}let R=new Re("#4d6a2c");for(let[v,T,_]of[[u-.03,0,m],[u+.03,0,m],[u,x,m]])r.push(v,T,_),a.push(0,1,0),o.push(R.r,R.g,R.b),l.push(0,0),c.push(13)}return sf(r,a,o,l,c)}function Uu(i,e,t){let n=[],s=[],r=[],a=[],o=[],l=new Re(t),c=e?210:70,f=new St,d=new kt;for(let h=0;h<c;h++){let u=(h+.5)/c,m=1-1.72*u,x=Math.sqrt(Math.max(0,1-m*m)),g=h*2.39996,p=.62+.38*(h*7%10)/10,w=[eo(g)*x*21*p,m*19*p,Qr(g)*x*21*p],R=(e?9.5:16)*(.8+.4*(h*13%7)/7),v=new ee(eo(g)*(x+.35),m*.8+.35,Qr(g)*(x+.35)).normalize();f.setFromUnitVectors(new ee(0,1,0),v);let T=.7+.5*(h*11%9)/9;for(let _=0;_<2;_++){d.set(0,g+_*Iu/2,0);let S=new ee(1,0,0).applyEuler(d).applyQuaternion(f).multiplyScalar(R/2),E=v.clone().multiplyScalar(R),y=(M,I)=>[w[0]+S.x*M+E.x*I,w[1]+S.y*M+E.y*I,w[2]+S.z*M+E.z*I];for(let[M,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...y(M,I)),s.push(v.x,v.y,v.z),r.push(l.r*T,l.g*T,l.b*T),a.push(...nf(i,M*.5+.5,I)),o.push(10)}}return sf(n,s,r,a,o)}var{sin:Nt,cos:bn,PI:R2,hypot:P2}=Math,I2={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function Nu(i,e,t,n){let s=t-(n-1)/2,r=e*.53+t*2*R2/n;switch(i){case"rise":return[s*19+Nt(r)*6,25+14*Nt(r),7*bn(r)];case"pair":return[26*Nt(r),21+5*bn(r),12*bn(r)];case"glide":return[22*Nt(r*.56),23+4*Nt(r),9*bn(r*.56)];case"chase":return[36*Nt(e*.7-t*.53),23+8*Nt(e*1.4-t*1.06),13*bn(e*.7-t*.53)];case"ring":return[25*bn(r),30+17*Nt(r),5*Nt(2*r)];case"spiral":return[24*bn(r),29+6*s+5*Nt(r),11*Nt(r)];case"sweep":return[32*Nt(e*.53)+s*11,14+15*bn(e*.53)**2+3*s,s*8+8*bn(e*.53)];case"sway":return[14*Nt(r),20+7*bn(2*r),8*bn(r)];case"coil":return[21*bn(r),25+13*Nt(2*r),12*Nt(r)];case"march":return[s*15+14*Nt(e*.4),18+2*Nt(r*2),s*4+6*bn(e*.4)]}}function D2(i,e){let t=new at,n=new i,s=(...v)=>v.includes(e),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",f={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[e],d=s("lion","wolf","stag"),h=s("finch","heron"),u=s("beetle","dragonfly","bee","moth"),m=(v,...T)=>n.part("round",v,...T),x=(v,...T)=>n.bar(v,...T),g=v=>{let T=v.finish();T.castShadow=!1,t.add(T)},p=d?1.6:h?.85:0,w=d?3:h?2.8:1.8;if(m(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(d||h)&&x(f,[1,0,0],[w,p,0],.68),m(f,w,p,0,h?.92:1.27,h?.93:1.23,h?.91:1.33),e==="lion"&&m("#ff792d",2,1.53,0,1.51,2,1.92),d&&m(r,w+1,p-.34,0,.77,.51,.66),h&&x(a,[w+.46,p,0],[e==="heron"?6.5:4.47,p-.14,0],.19),e==="whale"&&m(r,.35,-.81,0,2.7,.87,1.45),e==="shell"){m("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let T=[v*.67,-.68,0],_=[v*.75-1,-3-Nt(v),Nt(v)],S=[v*.86,-6-1.6*bn(v),Nt(v)];x(r,T,_,.1),x(a,_,S,.09),m(a,...S,.19,.26,.19)}}if(e==="bee")for(let v of[-1.6,-.45])m(o,v,0,0,.47,1.48,1.52);if(e==="beetle"&&x(a,[2.3,.4,0],[4.2,2.4,0],.27),e==="dragonfly"||e==="snake"||e==="ray")for(let v=0;v<11;v++){let T=(11-v)*.09;m(v%3?f:a,-2-v*.84,Nt(v*.68),0,.86,T,T)}for(let v of[-1,1]){let T=v*(h?.74:1.09);if(m(o,w+.51,p+.23,T,.28,.31,.21),m(r,w+.62,p+.32,T*1.11,.085,.09,.09),d){n.part("cone",f,w,p+1,v*.8,.46,1.75,.5);for(let _ of[-1,1])x(R(),[_*1.45,-.53,v*.65],[_*2.92,-1.94,v*.68],.32);if(e==="stag"){x(a,[w,p+1,T],[w-2.8,p+4.1,T*2],.19);for(let _=1;_<=3;_++)x(r,[w-.7*_,p+1+.8*_,T*(1+.25*_)],[w-.7*_+.3,p+2.9+.72*_,T*(1+.26*_)],.12)}}e==="frog"&&m(f,-1.42,.08,1.71*v,1.2,.95,1.05),u&&x(a,[w,.75,v*.54],[w+1.73,2.33,v*1.55],.09),(s("carp","whale")||h)&&(n.tri([-2,0,0],[-5.9,e==="carp"?v*2:0,e==="carp"?0:3*v],[-4,.2,v*.25],e==="carp"?c:f),x(r,[-2,0,0],[-4,.2,v*.25],.28))}function R(){return e==="wolf"?o:f}g(n);for(let v of[-1,1]){let T=new i,_=s("ray","bat","moth")?8:u||h?6.7:4;for(let S=0;S<4;S++){let E=1.85-S*1.18,y=_*(1-S*.12),M=e==="bat"?o:u?r:f,I=[E,.33,.47*v],k=[E-1.65,.2,.43*v],C=[E-(e==="dragonfly"?S:1.7),.53,y*v],L=[E-2.9,.12,(y-1.46)*v];T.tri(I,k,C,M),T.tri(k,L,C,S%2?a:r),T.bar(S%2?r:a,I,C,.075)}g(T)}return t}function Fu(i,e,t){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let f=discovery(o),d=f?.site;if(!d||P2(l-o.x-d.x,c-o.y-d.z)>385){n&&r();return}let h=I2[f.formation];if(n!==f){r(),n=f;let u=D2(e,f.animal);for(let m=0;m<h;m++){let x=m?u.clone():u;x.scale.setScalar(1.38*(h===1?1.85:h===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[u,m]of s.entries()){let[x,g,p]=Nu(f.formation,a,u,h),[w,,R]=Nu(f.formation,a+.08,u,h),v=d.x+x,T=d.z+(o.name==="Heron Ring"?-76:76)+p;m.position.set(o.x+v,t(o,v,T)+g,o.y+T),m.rotation.set(.15*Nt(a+u),Math.atan2(p-R,w-x),.09*bn(a+u),"YXZ");let _=.23+.44*Nt(a*(f.animal==="whale"?1.21:3.67)+u);m.children[1].rotation.x=_,m.children[2].rotation.x=-_}}}var L2={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Dt="#201d32",Ft="#fff1cb",os="#ffb436",{sin:dt,cos:$t,hypot:to,PI:fi}=Math;function sn(i,e,t,n,s,r){let a;for(let[o,l,c,f,d,h]of t){let u=[];for(let m=0;m<n;m++){let x=2*fi*m/n,g=f*$t(x),p=d*dt(x);u.push(e==="x"?[o,l+p,c+g]:e==="y"?[o+g,l,c+p]:[o+g,l+p,c])}if(a)for(let m=0;m<n;m++){let x=(m+1)%n,g=r&&dt((m+.5)*2*fi/n)<-.66?r:h||s;i.tri(a[m],u[m],u[x],g),i.tri(a[m],u[x],a[x],g)}a=u}}function rf(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var U2={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function N2(i,e,t){let n=new at,s=new i,r=[new i,new i],a=n.name=rf(e),[o,l,c]=U2[a],f=a==="Frost owl",d=a==="Petal fox",h=a==="Dusk wyvern",u=a==="Cloud ray",m=a==="Lantern koi",x=a==="Sun scarab",g=t==="ultra",p=t==="lite",w=(E,y,M,I,k,C,L)=>s.part("ball",E,y,M,I,k,C,L),R=(E,y,M,I)=>{for(let k=1;k<y.length;k++){let[C,L]=y[k-1],[z,F]=y[k];E.tri(C,L,z,M),E.tri(L,z,F,I)}},v=f||x?.78:1,T=u?.46:x?.73:1;sn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*T],[-.45*v,.09,0,.66,.63*T],[.36,.09,0,.69,.71*T],[.97,.07,0,.49,.54*T],[1.28,.03,0,.06,.08]],p?6:10,o,c);let _=f?.69:1,S=u?.09:f?.62:.4;if((f||d||h)&&(w(o,_,S,0,.76,.71,.74),w(f?os:c,_+.61,S-.18,0,.36,.22,.32),f||w(Dt,_+.93,S-.11,0,.09,.08,.13)),x){w(os,.03,1.25,0,.57,.57,.57),w(c,.04,1.25,0,.49,.46,.59);for(let E=0;E<10;E++){let y=(I,k)=>[.03+k*$t(I),1.25+k*dt(I),0],M=E*.2*fi;s.tri(y(M-.17,.49),y(M+.17,.49),y(M,.84),os)}}(u||h)&&R(s,Array.from({length:7},(E,y)=>{let M=-1-y*.61,I=.48*dt(y*.84),k=.21-.028*y;return[[M,I-k,0],[M,I+k,0]]}),o,l);for(let E of[-1,1]){let y=r[+(E>0)],M=E*(f||d||h?.48:.43),I=_+(f?.42:d||h?.38:-.12),k=f?.27:x?.13:.2;if(w(c,I,S,M,k*1.4,k*1.42,k),w(Dt,I+.06,S,M+E*.081,k,k*1.16,k*.81),w("#ffffff",I+.12,S+.073,M+E*(k*.66+.083),.062,.068,.059),d||f||h){let V=[_-(h?.93:.38),S+(d?1.24:.86),E*.76],N=[_+.32,S+.39,E*.18],D=[_+.24,S+.22,E*.69];s.tri(N,D,V,o),s.tri(D,V,[_-.61,S+.19,E*.16],l),s.tri([_+.32,S+.42,E*.29],[_+.27,S+.33,E*.59],[V[0]+.19,V[1]-.33,E*.63],c)}if(m||d){let V=Array.from({length:7},(N,D)=>{let b=dt(D*.61)*.74+D*.09,U=-.93-D*.38,P=E*(.16+D*.23),O=.07+dt(D*fi/6)*(d?.47:.68);return[[U,b+O,P],[U,b-O,P]]});R(s,V.slice(0,5),o,l),R(s,V.slice(4),c,l)}if(m||h||u)for(let V=0;V<(p?2:5);V++)w(V%2?os:c,.45-V*.29,.24,E*(.66-V*.04),.083,.113,.091);if(d)for(let V of[-.67,.51])w(o,V,-.41,E*.29,.22,.31,.21),w(Ft,V+.19,-.57,E*.29,.27,.16,.2);if(x)for(let V=0;V<3;V++){let N=.54-V*.46;s.tri([N,.1,E*.31],[N-.16,-.28,E*1.01],[N-.33,-.68,E*.68],os)}let C=u?3.65:m?1.89:d?1.92:2.78,L=x?.6:f?.88:m?.59:.78,z=p?5:g?13:8,F=(V,N)=>{let D=L*(.55+.68*dt(V*fi))*(1-V*V);return[(h?.84*dt(V*fi)-V:u?.55*dt(V*fi)-V*.49:d?-.74*V:-.41*V*V)+N*D,.13+.48*dt(V*fi)+.12*N+V*V*(u?.72:.16),E*(.29+C*V)]};for(let V=0;V<z;V++){let N=V/z,D=(V+1)/z,b=F(N,1),U=F(D,1),P=F(N,-1),O=F(D,-1),A=h?o:u||d||x?l:c;y.tri(b,U,P,A),y.tri(U,P,O,l);let B=F((D+N)/2,-1);B[0]-=(f?.78:u?.19:.58)*(.58+dt(fi*N)),B[2]+=E*(f?.57:.21),y.tri(P,O,B,h?o:V%2?c:l),p||y.tri(b,U,F(D,.78),c),(g||V===3)&&y.tri(F(N,.32),F(D,.09),F(N,-.41),os)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:u?1.14:d?1.07:.96,beat:x?11:d?6:u?1.9:h?2.7:4},n}function Ou(i,e,t,n){let[s,r]=e.split(":"),a="#"+r,o=(...p)=>p.includes(s),l=new at,c=new i,f=[new i,new i],d=(p,...w)=>c.part("ball",p,...w),h=(p,...w)=>c.part(n==="lite"?"ball":"round",p,...w),u=(...p)=>c.bar(...p);if(l.name=s,t){let p=o("ibis","crane","heron"),w=o("hornbill","macaw","puffin"),R=p?1.8:.69,v=o("glowmoth"),T=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?Ft:Dt;sn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[R,.31,0,.17,.17]],10,a,Ft),h(a,R,.31,0,.39,.36,.35),v||d(w?os:p?"#e34928":Dt,R+.44,.26,0,p||w?.57:.27,w?.29:.11,.15),d(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let _ of[-1,1]){v&&u(Dt,[R,.48,0],[1.17,.97,.42*_],.027),d(Ft,R+.12,.39,.28*_,.21,.17,.09),d(Dt,R+.14,.39,.34*_,.106,.124,.083),d("#ffffff",R+.18,.43,.41*_,.039,.039,.03),p&&u(Dt,[-.44,0,.12*_],[-2.1,-.13,.13*_],.045);let S=f[+(_>0)],E=[.46,0,0],y=[-.75,0,0],M=[.25,.25,1.45*_],I=[-.94,.18,1.52*_],k=[-.5,.04,2.65*_];if(v){for(let C of[-1,1])S.part("round",T,C*.67,.05,_*1.16,.89,.13,C>0?1.39:1.07),S.part("ball","#155c80",C*.77,.07,_*1.58,.57,.16,.62),S.part("ball",Ft,C*.75,.08,_*1.55,.34,.18,.38);continue}S.tri(E,y,M,a),S.tri(y,I,M,o("macaw")?os:a),S.tri(M,I,k,T);for(let C=0;C<6;C++){let L=[-.16-C*.13,.21,_*1.38],z=[-.48-C*.24,.02,_*(2.84-C*.23)],F=[z[0]+.08,.12,z[2]-_*.32];S.tri(L,[L[0]+.29,.24,_*1.53],F,T),S.tri(L,F,z,C%2?T:a),S.tri(L,z,[F[0]-.31,.09,F[2]],T)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let p=o("elephant","mammoth"),w=o("shellback","pangolin","monitor","tortoise","gecko"),R=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),T=w?.42:v?1.93:1.29,_=T+(v?1.33:w?.14:.56),S=v?1.38:1.14,E=o("sunhare","snowhare","redpanda")?.63:p?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(E);let y=o("panda","fox","raccoon","horse","yak")?Dt:a,M=o("deer","gazelle","elk","fox","cat","coyote"),I=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),k=w?.76:1,C=w?.45:p||R?1.03:M?.66:.83,L=M||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),z=M?.635:.79;sn(c,"x",[[-1.48,T,0,.01,.02],[-1.32,T+.02,0,z*.64,C*.68],[-.99,T+.05,0,z*.94,C],[-.61,T+.05,0,z*.98,C*.9],[-.28,T+.06,0,z*.91,C*.82],[.26,T-.02,0,z,C*.98],[.73,T,0,z,C*1.05],[1.13,T,0,z*.76,C*.78],[1.37,T,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,L?Ft:null),w||sn(c,"y",[[.69,T-C*.38,0,.58,z*.79],[.77,T+.22,0,.66,z*.91],[S-.39,T+(_-T)*.49,0,v?.51:.52,.43],[S-.22,_-.12,0,.4,.4],[S,_+.21,0,.29,.3]],10,a);let F=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),V=I?.34:o("cat","hare","snowhare","sunhare")?.19:.24;sn(c,"x",[[S-.63,_,0,.025,.025],[S-.48,_+.03,0,.44,.47*k],[S-.22,_+.04,0,.62,.63*k],[S+.13,_+.02,0,.67,.68*k],[S+.37,_-.01,0,.61,.58*k],[S+.54,_-.11,0,.5,.43*k],[S+.72,_-V+.015,0,.35,.27],[S+.92,_-V,0,.26,.19,L?Ft:a],[S+1,_-V,0,.02,.02,L?Ft:a]],n==="lite"?8:n==="ultra"?16:12,a,L?Ft:null),p||h(Dt,S+.94,_-V+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let U of[-1,1]){let P=f[+(N*U>0)],O=U*(w?1.02:.82),A=N*(w?.66:.39),B=w?.15:p?.32:v?.13:.2,W=p||w?.22:1,Z=(te,H,j,ne)=>[O+te*W,T*H,A,j*B,j*B*.87,ne],K=I&&!w?Ft:y;sn(P,"y",[Z(0,1.19,1.06),Z(U<0?-.06:0,.98,v?2.6:1.65),Z(U<0?.08:-.08,.74,v?2.08:1.48),Z(U<0?.12:-.06,.62,1.5),Z(U<0?-.18:.03,.44,1.02),Z(U<0?-.16:.02,.37,1.14,y),Z(-.06,.21,.77,K),Z(-.06,.14,.9,K),[O+.04,.16,A,p?.34:.19,p?.34:.15,Dt],[O+.06,.02,A,p?.35:.22,p?.34:.17,Dt],[O+.06,.015,A,.01,.01,Dt]],7,a)}o("raccoon","panda","badger")&&d(Dt,S+.27,_+.09,N*.49,.31,.26,.18);let D=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",b=F?1.31:I?.82:1;if(h(Dt,S+.43,_+.11,N*.52,.181*b,.223*b,.148),c.tri([S+.57,_+.23,N*.56],[S+.39,_+.31,N*.601],[S+.13,_+.39,N*.665],Dt),c.tri([S+.31,_+.16,N*.651],[S+.41,_+.32,N*.598],[S+.13,_+.39,N*.665],Dt),h(D,S+.49,_+.08,N*.599,.143*b,.168*b,.094),d(Dt,S+.51,_+.12,N*.633,.095*b,.12*b,.083),d("#ffffff",S+.568,_+.183,N*.698,.062,.062,.046),d("#fff4bd",S+.45,_-.003,N*.688,.037,.035,.024),F&&(d("#ed9e83",S+.21,_-.132,N*.639,.13,.068,.049),c.tri([S+.64,_-.25,N*.46],[S+.85,_-.25,N*.33],[S+.6,_-.186,N*.48],Dt)),I&&!w){let U=[S-.37,_-.01,N*.54];for(let P=0;P<(n==="ultra"?7:4);P++){let O=U[0]-.15*P,A=_-P*(_-T)*.19;c.tri([O,A+.21,N*.22],[O+.12,A-.26,N*.27],[O-.46,A-.36,N*.22],o("horse","donkey")?Dt:a)}}if(!w&&!p&&(d(Ft,S+.39,_-.112,N*.504,.224,.115,.122),c.tri([S+.65,_-.095,N*.525],[S+.12,_-.01,N*.627],[S+.26,_-.21,N*.638],Ft)),p)d(a,.78,_,N*.62,.52,.75,.34),u(Ft,[1.48,_-.28,N*.41],[2.38,_-.64,N*.52],.12),u(Ft,[2.38,_-.64,N*.52],[2.67,_-.36,N*.56],.08);else if(!w)if(o("panda","redpanda","bear"))h(y,S-.17,_+.55,N*.48,.243,.294,.255),d("#945453",S-.01,_+.59,N*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let U=[S-.49,_+.84,N*1.05],P=[S-.19,_+.36,N*.29],O=[S-.15,_+.38,N*.88],A=[S-.26,_+.77,N*.63],B=[S-.54,_+.54,N*.66];c.tri(P,O,A,a),c.tri(O,A,U,a),c.tri(B,U,O,a),c.tri(B,A,U,a),c.tri([S-.14,_+.44,N*.53],[S-.15,_+.45,N*.79],[S-.38,_+.762,N*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let U=o("hare")?1.25:o("donkey")?.86:.62,P=[S-.19,_+.38+U*.89,N*.56],O=[S+.1,_+.46,N*.18],A=[S+.05,_+.37,N*.61],B=[S-.38,_+.36,N*.37];c.tri(O,A,P,a),c.tri(A,B,P,y),c.tri(B,O,P,a),c.tri([S+.11,_+.52,N*.27],[S+.09,_+.47,N*.54],[S-.098,_+.38+U*.69,N*.515],"#ee927e")}else d(y,S-.23,_+.48,N*.42,.24,.25,.23);if(o("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let U=o("longhorn","yak","muskox","bison"),P=[S-.38,_+(U?.62:1.38),N*(U?1.63:.67)];if(u(Ft,[S,_+.26,N*.36],P,.12),(U||o("deer","elk"))&&u(Ft,P,[S-.16,P[1]+.52,P[2]+N*.18],.074),o("deer","elk"))for(let O=0;O<2;O++)u(Ft,[S-.18,_+.81+O*.27,N*.54],[S+.21,_+1.19+O*.31,N*.65],.074)}if(o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let U=0;U<9;U++){let P=U%2?.43:.19;d(Ft,U*.205-1.02,T+C*P,N*z*(.966-.43*P*P),.115,.079,.05)}}if(p&&(u(a,[1.7,_,0],[2,.36,0],.25),u(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&sn(c,"x",[[-1.08,T+.34,0,.19,.22],[-1.49,T+.16,0,.24,.18],[-1.66,T-.21,0,.01,.01]],8,a,Ft),o("sunhare","snowhare")){for(let N of[-1,1])d(a,S-.13,_+.97,N*.38,.25,.86,.24),d("#fba083",S+.02,_+1,N*.38,.14,.69,.15);d(Ft,-1.39,T+.27,0,.49,.51,.49)}if(o("pangolin")){for(let N=-3;N<=3;N++)for(let D of[-1,0,1])c.part("cone",N%2?"#945939":"#d89349",N*.38,T+.77-D*D*.28,D*.51,.42,.82,.46);u(a,[-1,T,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let N of[-1,1])d("#30cfbe",.22,.39,N*.87,.93,.19,.89),d("#fff68c",.28,.53,N*1.09,.34,.1,.35),u(Dt,[.83,.53,0],[1.44,1.13,.45*N],.05);if(o("redpanda")){for(let N of[-1,1])d(Ft,S+.21,_+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)d(N%2?Ft:a,-1.34-N*.27,T+.13*N,0,.39,.37,.37)}if(o("shellback")){d("#008377",-.15,T+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)c.part("cone","#ffb47d",N*.5,T+1.29,0,.23,.81,.27)}if(R)for(let N=-1;N<=1;N++)d(a,N*.69,T+.43,0,.74,.76,.91);if(o("panda")){for(let N of[-1,1])for(let D of[-1,1])d(Dt,.78*D,T*.73,N*.47,.39,.51,.36);sn(c,"x",[[.34,T,0,.823,.86],[.63,T,0,.84,.93],[.94,T,0,.8,.85]],10,Dt)}if(o("camel","bison","yak","muskox")&&d(a,o("camel")?-.2:.58,T+.59,0,.82,.83,.74),o("lion")){h("#84391f",.72,_,0,.51,.99,.99);for(let N=0;N<12;N++){let D=N*fi/6;c.tri([1,_+.61*$t(D-.42),.61*dt(D-.42)],[1,_+.61*$t(D+.42),.61*dt(D+.42)],[.48,_+1.28*$t(D),1.28*dt(D)],N%2?"#c25a24":"#89341e")}}if(o("tortoise")){h("#754123",-.17,T+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let D=-1;D<=1;D++)d("#cc943d",D*.61-.19,T+.67-.15*D*D,N*.46,.36,.18,.32)}if(o("horse","donkey")&&u(Dt,[.24,T+.55,0],[1,_+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=w?.22:o("horse","donkey")?.54:T+1.02,D=[];for(let b=0;b<8;b++){let U=o("raccoon")&&b%2?Dt:o("fox")&&b>3?Ft:o("horse","donkey")?y:a,P=o("fox","raccoon")?.21+.21*dt(b*.6):.19,O=b===7?.012:b===6?.12:P;D.push([-1.18-b*.23,T+(N-T)*b/7-.31*dt(b*.5),.17*dt(b*.7),O,O,U])}sn(c,"x",D,8,a)}}l.add(c.finish(),f[0].finish(),f[1].finish());let m=l.children[0].material.clone();for(let p of l.children)p.material=m;let x=new i;if(t)for(let p of[-1,1])x.tri([0,0,0],[p*.5,.13,-1.2],[p*.32,0,-3.2],"#a9ffff");else for(let p=-1;p<=1;p++){let w=p*.41;x.tri([w-.13,.12,0],[w+.13,.12,0],[w-.35,.48+.17*$t(p*3),0],"#ffe39c"),x.part("ball","#fff3c3",w-.35,.5+.17*$t(p*3),0,.09,.09,.09)}let g=x.finish();return g.material=g.material.clone(),g.position.y=t?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(g),l.userData.base=l.scale.x,l}function zu(i,e,t,n){let s,r=[],a,o=[],l,c,f;function d(x){for(let g of r){e.remove(g),g.children[3]&&(g.children[0].material.dispose(),g.children[3].material.dispose());for(let p of g.children)p.geometry.dispose()}if(s=x,a=null,o=[],r=x?L2[x.fauna||x.culture].split(" ").map((g,p)=>Ou(i,g,p===2,f)):[],x){let g=x.cold?"snowhare:fff7ea":x.dry?"sunhare:f6c777":["coral","palm","canal"].includes(x.type)?"shellback:57b7af":["forest","sakura","pine"].includes(x.type)?"redpanda:de5626":["spore","crystal","sky"].includes(x.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let p of[1,.61]){let w=Ou(i,g,g.startsWith("glowmoth"),f);w.userData.base*=p,r.push(w)}}x&&r.push(N2(i,x,f));for(let g of r)g.visible=!1,e.add(g)}function h(x,g,p){l=g,c=p;let w=Math.round(g/384)*384,R=Math.round(p/384)*384,v=155,T=!1;for(let y of x.districts){let M=to(g-y.x,p-y.z);M<v&&(w=y.x,R=y.z,v=M,T=y.kind==="town")}if(!T&&v===155&&(to(w-g,R-p)>155||x.sites.some(y=>to(w-y.x,R-y.z)<305))){a="empty",o=[];return}let _=w+","+R;if(_===a)return;a=_,o=[];let S=n.get(x)?.blocks||[];for(let y of[-1,1])for(let[M,I]of[[8,y<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let k=w+M*y,C=R+I;if(coastDistance(x,k,C)<10||S.some(([z,F,V])=>(z-k)**2+(F-C)**2<(V+5.5)**2))continue;let L=t(x,k,C);if(!(Math.abs(L-t(x,k+3,C+3))>1.7||Math.abs(L-t(x,k-3,C-3))>1.7)){o[+(y>0)]=[k,C];break}}o[2]=[w,R,T];let E=x.name.endsWith(" Ring");o[5]=E?[4,x.name==="Heron Ring"?-112:112]:[w,R+(T?31:0)];for(let[y,M]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=w+y,k=R+M;if(!(coastDistance(x,I,k)<17||S.some(([C,L,z])=>to(C-I,L-k)<z+10))&&!(Math.abs(t(x,I+5,k)-t(x,I-5,k))>3)){o[3]=[I,k],o[4]=[I+4,k+2];break}}}let u=0,m;return(x,g,p,w,R=Yr,v="balanced")=>{u+=Math.min(.25,Math.max(0,x-(m??x)))*R.speed,m=x;let T=u,_=g?.culture?g:null;if((_!==s||v!==f)&&(f=v,d(_)),!_)return;let S=p-_.x,E=w-_.y;(!a||to(l-S,c-E)>12)&&h(_,S,E);for(let y=0;y<r.length;y++){let M=r[y],I=o[y];if(M.visible=!!I,!I)continue;let[k,C]=I,[L,z,F,V]=M.children;if(y===5){let A=T*.55,B=k+2.6*$t(A),W=C+8*dt(A),Z=dt(M.userData.beat*T),K=t(_,B,W)+7.65+1.09*dt(2*A)+.16*Z;M.position.set(_.x+B,K,_.y+W),M.rotation.set(.19*$t(A),Math.atan2(-8*$t(A),-2.6*dt(A)),-.095*dt(2*A),"YXZ");let te=Z*(.31+.24*$t(1.6*T))-.18;z.rotation.x=te,F.rotation.x=-te,M.scale.setScalar(M.userData.base*(1+.1*R.play));continue}let{dark:N,magic:D,play:b,power:U}=R,P=.5+.5*dt(2*T+y),O=L.material;if(O.color.setRGB(1,1,1).lerp(R.stone,U*.61),O.emissive&&O.emissive.copy(R.glow).multiplyScalar((.018+.058*P)*U),V.visible=U>.07,V.scale.setScalar(U*(.86+.17*P)),V.material.emissive&&V.material.emissive.copy(R.glow).multiplyScalar(.46+.54*P),M.scale.set(1+b*.21,1+N*.41+b*.12*dt(T*6),1+b*.21).multiplyScalar(M.userData.base),y===2||M.name==="glowmoth"){let A=T*.38+_.id+y,B=y>2?4:I[2]?6:22,W=k+B*dt(A),Z=C+(y>2?4:22)*$t(A);M.position.set(_.x+W,t(_,W,Z)+(y>2?4:I[2]?10:32)+2*dt(2*A),_.y+Z),M.rotation.set(.16,Math.atan2(22*dt(A),B*$t(A)),.04*$t(A),"YXZ"),z.rotation.x=dt(7*T)*(.44+.29*$t(A*3)),F.rotation.x=-z.rotation.x}else{let A=T*(y?.53:.42)+(y>2?y*.3:y*fi)+_.id*.5,B=k+1.84*dt(A),W=C+2.53*$t(A),Z=dt(T*(y?6:5)+y);M.position.set(_.x+B,t(_,B,W),_.y+W),M.rotation.y=Math.atan2(2.53*dt(A),1.84*$t(A)),M.position.y+=D*(.46+.42*dt(T*3+y))+b*Math.abs(Z)*.74,L.position.y=.056*Z*Z,L.rotation.z=.047*dt(2*A),z.position.x=.18*Z,F.position.x=-z.position.x,z.position.y=.13*Math.max(0,$t(T*(y?6:5)+y)),F.position.y=.13*Math.max(0,-$t(T*(y?6:5)+y))}}}}var{sin:rt,cos:_i,PI:Bu,hypot:gr,atan2:of}=Math,Ot="#ffbd35",ln="#fff5cb",Mn="#132039",Rs="#83ffed",ku="#a52e46",af={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Sa(i){return Object.keys(af).find(e=>af[e].includes(i.id))}var F2={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function O2(i,e){let t=[];for(let[n,s]of Object.entries(F2))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,f]=a.points[l],d=gr(c,f),h=n==="mermaid"?195:390,u=a.x+c*(1+h/d),m=a.y+f*(1+h/d);if(!(e(u,m).offshore<h*.81||t.some(x=>gr(x.x-u,x.z-m)<900))){t.push({id:r,x:u,z:m,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return t}function hi(i,e){let t=e.finish();return t.castShadow=!1,i.add(t),t}function z2(i,e,t){let n=new at,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(e==="mermaid"){let o=t===22?"#aa3860":"#342558",l=t===22?"#ecab85":"#88472e",c=t===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let h=0;h<5;h++)r(o,1.12+h*.33,5.28-h*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Ot,0,6.63,0,1.28,.22,1.2);for(let h of[-1,1])r(Mn,h*.44,5.97,1.21,.16,.232,.093),r(ln,h*.42,6.07,1.28,.061,.061,.05),s.part("cone",Ot,h*.73,7.2,.57,.21,1.13,.23),s.bar(c,[h*.78,4.7,0],[h*1.43,3.42,.21],.31),s.bar(l,[h*1.43,3.42,.21],[h*1.56,2,.74],.24),r(Rs,h*.99,5.54,.9,.13,.3,.13);for(let h=-2;h<=2;h++)r(Ot,h*.35,4.21+.11*Math.abs(h),.84,.14,.14,.14);s.part("ball",Rs,0,7.34,.84,.35,.79,.26);for(let h=0;h<7;h++)r(h%2?c:"#36bfc7",-.32*h,2.26-.22*h,.64+h*.68,1.21-h*.12,.81-h*.06,1.04);let f=new i;for(let h of[-1,1])f.tri([-.46,0,0],[h*2.21,1,2.25],[.53,0,.33],Rs);let d=hi(n,f);d.position.set(-1.94,1,4.6),a.push(h=>d.rotation.x=rt(h*1.73)*.32),n.scale.setScalar(1.32)}else if(e==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Ot,o*4,7.7,8.64,2.35,2.57,1.33),r(Mn,o*4,7.7,9.81,.83,1.93,.61),r(ln,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",ku,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*Bu/4,f=[0,-4,0];for(let h=1;h<=10;h++){let u=[0,-4+h*2.6,10*rt(h*.33)];l.bar(h%2?ku:"#882957",f,u,3.4-.3*h),l.part("ball","#fa926c",0,u[1],u[2]-3.4+.3*h,1.45-.103*h,1.3-.08*h,.55),f=u}let d=hi(n,l);d.position.set(rt(c)*12,-2,_i(c)*12),a.push(h=>d.rotation.set(.23*rt(.71*h+o),c,.32*_i(.88*h+o),"YXZ"))}}else if(e==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",Rs,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",Ot,0,c+.9,0,c*.4,4,c*.35);let f=hi(n,l);a.push(d=>f.position.set(4*rt(d+o*.5),13*Math.exp(-o*.3)+4.5*rt(d*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(ln,[o*3,3,-1],[o*6,11,-7],1.12),r(Ot,o*4.1,2.24,4.48,1.7,1.4,1.2),r(Mn,o*4.2,2.2,5.47,.56,1,.53),r(ln,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Ot,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Ot,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?Rs:"#0897a5");for(let l=0;l<4;l++)s.part("cone",ln,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(e==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Ot,6*o,4,34,1.55,1.68,1.25),r(Mn,6.5*o,4,34.4,1.03,1.39,1.12),r(ln,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=rt(o*3)*11,c=_i(o*1.4)*11,f=22+rt(o)*4;s.bar("#815034",[l,12,c],[l+2,f,c],.83);for(let d=0;d<8;d++)s.tri([l+2,f,c],[l+2+7*_i(d*.79),f-1,c+7*rt(d*.79)],[l+2+3*_i(d*.79+.5),f+2,c+3*rt(d*.79+.5)],d%2?"#5fba48":"#b2d946")}}else{let o=e==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,f=new i;for(let h of[-1,1]){if(s.tri([h*2,0,3],[h*(o?9:6),-.95,-4],[h*2,-1,-3],l),r(o?Rs:Ot,2.27*h,.23,6.39,.49,.55,.55),r(Mn,2.4*h,.26,6.47,.41,.45,.46),r(ln,2.66*h,.43,6.73,.115,.14,.13),o)for(let u=0;u<7;u++){let m=4-u*1.48,x=1.22+.42*rt(u*1.35),g=3.3*Math.sqrt(1-(m/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",h*g,x,m,.14,.24,.46)}if(c.tri([0,0,1],o?[h*6,0,-3]:[0,h*5,-3],[0,0,-2],l),!o)for(let u=0;u<3;u++)s.bar(Mn,[h*3.09,.77,u*.6+1],[h*3,-.76,u*.6+1.3],.095);if(o)for(let u=0;u<11;u++)f.part("ball","#c1faff",h*.025*u*u,1.3*u-.087*u*u,rt(u)*.49,.19+u*.026,.53,.22+u*.04)}let d=hi(n,c);if(d.position.z=-12,a.push(h=>{o?d.rotation.x=.5*rt(h):d.rotation.y=.74*rt(h*2.53)}),o){let h=hi(n,f);h.position.set(0,2.55,3),a.push(u=>h.scale.setScalar(Math.max(.001,1.74*rt(u*.79)-.72))),n.scale.setScalar(2.17)}}return hi(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function k2(i,e){let t=new at,n=new i,s=e==="dragon",r=e==="griffin",a=e==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?Ot:ln,c=(m,...x)=>n.part("round",m,...x),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(sn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),sn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),sn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?ln:o),r&&(n.part("ball",Ot,0,2.57,4.61,.89,.7,1.17),n.part("cone",Ot,0,2.19,5.21,.38,1.22,.43)),a){let m=[];for(let x=0;x<=24;x++){let g=.36*(1-x/24)*(x%4===1?.79:1);m.push([0,3.84+x*.12,3.74+x*.031,g,g,x%4===1?ln:x%4===2?"#e68532":Ot])}sn(n,"y",m,8,Ot);for(let x of[-1,1])for(let g=0;g<6;g++){let p=3.88-g*.44,w=2.5-g*.364,R=x*(.66-.035*g);sn(n,"z",[[0,p-.23,w+.43,.45,.38],[R,p,w,.54,.51],[R*1.36,p-.15,w-.55,.51,.45],[R*1.25,p-.57,w-1.05,.42,.34],[R*.91,p-1.06,w-1.33,.26,.26],[R*.89,p-1.4,w-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][g%3],"#6451b1")}}if(!a)for(let m=0;m<6;m++){let x=3.88-m*.58,g=2.56-m*.39,p=a?["#9f6eff","#44b9ed","#f692bb"][m%3]:s?Ot:ln;for(let w of[-1,1]){let R=[0,x,g],v=[w*.9,x-.42,g-.12],T=[w*(s?.15:.83),x+(s?.95:-.78),g-(s?1.37:1.83)];n.tri(R,v,T,p),n.tri(v,T,[w*.57,x-1,g+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let d=[];for(let m of[-1,1]){if(c(Mn,m*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":Ot,m*1.03,3.04,3.93,.194,.272,.211),c(Mn,m*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",m*1.137,3.22,4.103,.079,.093,.073),n.tri([m*.67,3.39,4.28],[m*1.21,3.41,3.61],[m*1.36,s?3.88:3.59,3.4],Mn),!r){c(Mn,m*.43,2.49,5.34,.092,.089,.115);for(let x=0;x<3;x++)n.part("ball",s?Ot:Rs,m*1.097,2.66+.096*x,3.38-.24*x,.073,.087,.105)}if(s){n.bar(ln,[m*.56,3.69,2.64],[m*1.56,4.79,1.39],.29),n.bar(ln,[m*1.56,4.79,1.39],[m*1.88,5.63,.24],.174);for(let x=0;x<4;x++)n.tri([m*.93,3-x*.36,2.94],[m*.83,3.56-x*.36,2.16],[m*2.43,3.94-x*.69,1.48],x%2?Ot:"#e55736")}sn(n,"y",[[m*.67,3.49,2.64,.4,.45],[m*.72,4,2.68,.39,.29],[m*.88,4.64,2.61,.22,.21],[m*.99,4.98,2.58,.01,.01]],8,s?ln:o),n.tri([m*.56,3.94,2.98],[m*.94,3.93,2.97],[m*.942,4.78,2.75],s?Mn:"#ef9a90");for(let x=0;x<2;x++){let g=new i,p=s?Mn:Ot;sn(g,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,x?-.13:.21,.51,.68],[0,-1.16,x?-.11:.33,.396,.44],[0,-1.7,x?.09:-.24,.289,.36],[0,-1.91,x?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,p],[0,-3.37,.24,.44,.57,p],[0,-3.38,.23,.02,.02,p]],9,o);let w=hi(t,g);w.position.set(m*.84,-.4,x?1.94:-1.96),d.push(R=>w.rotation.x=a?m*(x?1:-1)*.36*rt(R*3):.91+.12*rt(R*2+x))}if(!a){let x=new i;for(let p=0;p<9;p++){let w=S=>[m*(4+7*rt(S*.26)),1.52*rt(S*.48),3-S*.95],R=S=>[0,0,1.6-.42*S],v=w(p),T=w(p+1);x.tri(R(p),v,R(p+1),o),x.tri(R(p+1),v,T,s?"#da5242":"#90432c"),x.tri(v,[v[0]+m*1.22,v[1]-.15,v[2]-1.17],T,r?ln:Ot);let _=[m*3.96,.49,1.17];if(r){let S=[v[0]+m*.91,v[1]-.02,v[2]-.74];x.tri(_,v,S,"#e59a46"),x.tri(_,S,T,p%2?ln:"#ffd99a")}else x.tri(R(p),[v[0]*.72,v[1]*.72+.04,v[2]*.72],R(p+1),"#ee6d35");p%2===0&&x.bar(s?Mn:Ot,R(p),v,.094)}let g=hi(t,x);g.position.y=.84,d.push(p=>g.rotation.z=m*(.22+.6*rt(p*(s?1.8:2.7))))}}let h=new i;if(a)for(let m=-1;m<=1;m++){let x=.41*m;sn(h,"y",[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],[1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],[x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][m+1])}else for(let m=0;m<(s?12:6);m++){let x=.85-m*(s?.052:.09);h.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][m%3]:o,0,a?-m*.51:.19*m,-m*(a?.27:.78),x,x,.98),s&&h.part("cone",Ot,0,.19*m+x,-m*.78,.47,1.42,.47)}let u=hi(t,h);return u.position.z=-2.46,hi(t,n),t.userData.tick=m=>{u.rotation.y=.36*rt(m*1.86);for(let x of d)x(m)},t}function B2(i,e){let t=[];for(let s=0;s<14;s++){let r=new at;for(let a of[-1,1]){let o=new e;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?Mn:ln),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],Mn),hi(r,o)}i.add(r),t.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),f=l-c,d=rt(c*517+n)*Bu,h=_i(d),u=rt(d),m=7+Math.floor(8*(.5+.499*rt(c*183+n)));for(let[x,g]of t.entries()){if(g.visible=x<m&&f<.39,!g.visible)continue;let p=(f-.19)*1570-6*x,w=(x%2?1:-1)*(3+x*3)+rt(c+n)*60;g.position.set(r+h*p-u*w,a+36+rt(x*4.2)*6+1.37*rt(s+x),o+u*p+h*w),g.rotation.y=of(h,u),g.children[0].rotation.z=.66*rt(s*10+x),g.children[1].rotation.z=-g.children[0].rotation.z}}}function Vu(i,e,t,n,s){let r=O2(n,s),a=B2(i,e),o=new Map;function l(u,m=0){let x=u==="mermaid"?u+m:u;if(!o.has(x)){let p=u in af?k2(e,u):z2(e,u,m);i.add(p),o.set(x,p)}let g=o.get(x);return g.visible=!0,g}let c,f;function d(u,m){let x=Math.floor(u/1500),g=Math.floor(m/1500),p=Math.imul(x,73856093)^Math.imul(g,19349663);if(p!==c){c=p,f=null;let w=Math.abs(Math.sin(p*1e-4)*12345)%1,R=x*1500+750,v=g*1500+750;w<.36&&s(R,v).offshore>480&&!r.some(T=>gr(R-T.x,v-T.z)<1100)&&(f={kind:w<.16?"shark":w<.26?"whale":w<.3?"kraken":w<.34?"serpent":"isleback",x:R,z:v,size:.72+Math.abs(p)%10*.074})}return r.find(w=>gr(w.x-u,w.z-m)<580)||f}function h(u,m,x,g,p){a(u,x,g,p);for(let E of o.values())E.visible=!1;if(m?.culture){let E=Sa(m);if(!E)return;let y=m.sites.find(D=>D.kind==="town"&&gr(D.x+m.x-x,D.z+m.y-p)<252);if(!y)return;let M=l(E),I=E==="unicorn",k=E==="dragon",C=u*(I?.39:k?.18:.26)+(I?-.71:m.id*.07),L=I?3.2:k?64:52,z=I?9:38,F=y.x+L*rt(C),V=y.z+(I?20:-22)+z*_i(C),N=I?1.04:k?2.37:1.74;M.scale.setScalar(N),M.position.set(m.x+F,t(m,F,V)+(I?3.87:k?58+6*rt(C*2):49+4*rt(C*2)),m.y+V),M.rotation.set(0,of(L*_i(C),-z*rt(C)),I?0:-.2,"YXZ"),M.userData.tick(u);return}if(m)return;let w=d(x,p);if(!w)return;let R=gr(w.x-x,w.z-p);if(R>560)return;let{kind:v,size:T}=w,_=l(v,w.id),S=u*(v==="shark"?.34:.13);if(v==="mermaid")_.position.set(w.x,.19*rt(u*1.72),w.z),_.rotation.y=.25*rt(u*.71);else{let E=v==="shark"||v==="whale"||v==="serpent";_.scale.setScalar(T*(v==="whale"?2.17:1));let y=E?31*rt(S):0,M=E?12*_i(S):0;_.position.set(w.x+y,(v==="shark"?-1.45:0)+T*.92*rt(u*1.14)-Math.max(0,R-410)*.35,w.z+M),_.rotation.y=E?of(31*_i(S),-12*rt(S)):.29*rt(u*.44)}_.userData.tick(u)}return h.sites=r,h}var{sin:Hn,cos:ui,hypot:V2,PI:Hu}=Math;function Gu(i,e,t){function n(w){let R=new e,v=w?"#172238":"#407599",T="#e1fdff";R.part("round",v,0,0,0,1.12,1,3),R.part("round",T,0,-.41,.55,.92,.67,2.43),w||R.part("ball",v,0,-.17,2.99,.49,.29,.86),R.part("ball",v,0,0,-2.47,.59,.48,1.85),R.tri([0,.9,.55],[0,w?3:1.87,-1.14],[0,.71,-1.28],v);for(let _ of[-1,1])R.tri([0,0,-3],[_*1.74,0,-4.3],[0,0,-4.14],v),R.tri([_*.8,0,1.1],[_*2,-.65,-.67],[_*.9,-.47,-.47],v),R.part("ball",w?T:"#142336",_*.87,.16,1.77,.105,w?.27:.09,w?.53:.13);return R.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new e;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let w of[-1,1])r.tri([0,0,.45],[w*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,w*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new e;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let w of[-1,1]){for(let R=-1;R<=1;R++)l.bar("#cd361c",[w*.42,.34,R*.24],[w*1.22,0,R*.53],.094);l.part("ball","#ff7431",w*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",w*.25,.74,.31,.11,.15,.11)}let c=l.finish();function f(w){let R=new at,v=["#ff9930","#66edf7","#36253c"][w];for(let T of[-1,1]){let _=new e,S=[.66,.98,1.67][w];_.tri([0,0,.34],[T*S,0,.64],[T*S*.7,0,-.22],v),_.tri([0,0,.36],[T*S*.71,0,-.22],[0,0,-.62],v),_.tri([0,0,.34],[T*S,0,.64],[T*S*.92,0,.83],w===1?"#dafefe":"#372036"),_.part("ball","#272535",0,0,0,.08,.09,w===1?.81:.44),R.add(_.finish())}return R}let d=[f(0),f(1),f(2)],h=[...s,...o,c,...d];for(let w of h)i.add(w),w.visible=!1;let u,m,x,g,p;return(w,R,v,T,_,S,E)=>{for(let N of h)N.visible=!1;if(R?.type==="ridge")return;let y=V2(v-u,T-m);if((R!==x||u===void 0||y>(R?48:168))&&(p=w,u=v,m=T,x=R,g=S),!R){if(E<220)return;let N=7*Math.max(0,1-(w-p)*2,((y||0)-96)/60),D=ui(u*8e-4+m*4e-4)>.32;for(let[b,U]of o.entries()){let P=(w+u*.003+m*.005+100)%8.3-b*.107;if(P>1.28||P<0)continue;let O=23+9*P+b*.8,A=9+6*Hn(b*2.3),B=9.6*P*(1.28-P)-.37-N;U.visible=B>-.64,U.position.set(u+O*ui(g)-A*Hn(g),B,m+O*Hn(g)+A*ui(g)),U.rotation.set(-Math.atan2(9.6*(1.28-2*P),9),Hu/2-g,0,"YXZ")}for(let b=0;b<3;b++){if(b===2?!D:b<2&&D)continue;let U=s[b],P=w*(b===2?.64:1.34)+b*.49,O=34+25*Hn(P*.51)+b*5,A=18*ui(P*.51)-b*7,B=Hn(P)*(b===2?2.7:3.64)-N;B<-.95||(U.position.set(u+O*ui(g)-A*Hn(g),B,m+O*Hn(g)+A*ui(g)),U.rotation.set(-.55*ui(P),Hu/2-g+Math.atan2(18*Hn(P*.51),25*ui(P*.51)),0,"YXZ"),U.visible=!0)}return}let M=u-R.x,I=m-R.y;if(coastDistance(R,M,I)<36){let N=M+5*ui(w*.81),D=I+5*Hn(w*.63);coastDistance(R,N,D)>2&&!quay(R,N,D)&&!R.cold&&(c.visible=!0,c.position.set(R.x+N,t(R,N,D),R.y+D));return}if(R.cold)return;let C=_>.47?2:R.wet?1:0,L=w*(C===2?1.28:.71),z=d[C],F=M+10*Hn(L),V=I+7*ui(L*.71);z.position.set(R.x+F,t(R,F,V)+(C===2?11:2.5)+Hn(L*2),R.y+V),z.visible=!0,z.rotation.y=Math.atan2(10*ui(L),-4.97*Hn(L*.71)),z.children[0].rotation.z=.83*Hn(w*(C===1?36:13)),z.children[1].rotation.z=-z.children[0].rotation.z}}function Wu(i,e,t,n,s,r,a,o){let{x:l,z:c}=t,f=t.kind==="capital",d=["forest","pine","snow","crystal"].includes(e.type),h=["han","edo"].includes(e.culture),u=["chola","stone","swahili","roma","wind","rus"].includes(e.culture),[m,x,g,p,w]=ci(e),R="#ffbd40",v="#774434",T="#384157",_=(z,F)=>n(l+z,c+F),S=(z,F,V,N,D,b,U)=>i.part("box",z,l+F,V,c+N,D,b,U),E=(z,F,V)=>i.blocks.push([l+z,c+F,V]),y=(z,F,V,N,D,b)=>i.part("cylinder",z,l+F,V,c+N,D,b,D);function M(z,F,V){y(v,z,F+5,V,.28,12),i.tri([l+z,F+11,c+V],[l+z+11,F+9,c+V+2],[l+z,F+5,c+V],"#e43528")}if(t.kind==="port"){a(i,e,l,c,n,s,r),r&&o(i,l,c,n,e);let z=t.shore-c,F=t.sign;S(v,0,1.85,z+26*F,14,1,100);for(let V=-24;V<76;V+=2){let N=z+F*V;if(r&&S(V%4?"#ba814c":"#cf9359",0,2.39,N+1*F,14,.12,1.92),V%12===0)for(let D of[-1,1])y(v,6.8*D,0,N,.73,8),r&&y("#f7d392",6.8*D,3.4,N,.81,.72)}for(let V of[-1,1]){let N=V*24,D=F*86,b=_(N,D);yn(i,e,l+N,b,c+D,-V*Math.PI/2,1.08,r,!1,"shed"),E(N,D,12);for(let U=0;U<4;U++){let P=V*(12+5*(U%2)),O=(101+5*Math.floor(U/2))*F;S("#ce8842",P,_(P,O)+1.8,O,4,4,4),S(v,P,_(P,O)+2,O,4.2,.5,4.2)}M(V*6,4,z+F*72)}return}if(t.kind==="farm"){let z=_(0,-45);if(yn(i,e,l,z,c-45,0,1.36,r,!1,"shed"),E(0,-45,17),e.alien){for(let F of[-39,39])for(let V of[-9,26])yn(i,e,l+F,_(F,V),c+V,-Math.sign(F)*Math.PI/2,.92,r,!1,"shed"),E(F,V,11);return}for(let F of[-1,1]){for(let V=0;V<5;V++){let N=F*(17+V*13);S(d?"#935933":"#ae733f",N,_(N,23)+.08,23,11,.3,96);for(let D=0;D<7;D++){let b=D*14-20,U=_(N,b);if(y(v,N,U+3,b,.85,8),i.part(d?"cone":"ball",d?"#235b49":e.dry?"#71973a":"#5f9c31",l+N,U+8,c+b,5,d?17:5,5),r&&!d)for(let P=-1;P<=1;P++)i.part("ball","#ff7531",l+N+P*2,U+7,c+b+4,.88,.88,.88)}}for(let V of[1,3])S(v,F*44,_(0,75)+V,75,68,.5,.7);for(let V=0;V<=6;V++)S(v,F*(10+V*11),_(0,75)+1.9,75,1,4,1)}return}let I=_(0,0);function k(z,F,V,N){let D=_(z,F);if(y(m,z,D+V/2-2,F,N,V+5),E(z,F,N+.7),y(x,z,D+V,F,N*1.1,3),i.part(u?"round":h?"roof":"cone",g,l+z,D+V+(u?2:N),c+F,N*1.29,N*(u?1.22:2.3),N*1.29),r)for(let b=0;b<8;b++){let U=b*Math.PI/4;i.part("box",T,l+z+Math.sin(U)*N,D+V-7,c+F+Math.cos(U)*N,1.7,6,.75,U)}M(z,D+V+N*(u?1.18:1.88),F)}let C=f?-104:-30,L=f?2.5:1.82;if(yn(i,e,l,_(0,C),c+C,0,L,r,!0),E(0,C,L*10.5),f){for(let z of[-1,1])k(z*43,C,46,11);for(let z of[-1,1]){for(let F of[-24,104]){let V=z*98;a(i,e,l+V,c+F,n,s,r),r&&o(i,l+V,c+F,n,e)}S(m,z*187,I+12,0,8,25,374),S(m,z*100,I+12,187,174,25,8),S(m,z*94,I+12,-187,188,25,8);for(let F=-180;F<=180;F+=8)if(E(z*187,F,6),E(F,-187,6),Math.abs(F)>13&&E(F,187,6),S(x,z*187,I+26,F,9,5,4),z>0)for(let V of[-187,187])S(x,F,I+26,V,4,5,9);for(let F of[-187,187])k(z*187,F,42,13);k(z*22,187,39,12)}if(r)for(let z of[-1,1]){for(let F of[4,21,23])S(x,z*105,I+F,191.1,153,F===21?.64:1.31,.94),S(x,z*191.1,I+F,0,.94,F===21?.64:1.31,362);for(let F=0;F<4;F++){let V=z*(48+F*36);S(x,V,I+10,191,4.7,26,3.5),S(g,V,I+22,191,6,1.38,4.52),S(p,V,I+16,192.95,2.76,9,.46),i.tri([l+V-1.38,I+11.5,c+193.2],[l+V,I+8.44,c+193.2],[l+V+1.38,I+11.5,c+193.2],p);for(let N of[-1,1])i.tri([l+V,I+18,c+193.4],[l+V+N,I+15,c+193.4],[l+V,I+12,c+193.4],N>0?R:w)}}S(p,0,I+24,187,33,14,10),S(R,0,I+25,192,6,7,1)}else for(let z of[-1,1])for(let F=0;F<6;F++){let V=z*26,N=F*12+6;S("#316538",V,_(V,N)+1.6,N,6,3.5,12),i.part("ball","#639642",l+V,_(V,N)+4,c+N,3,4,3)}}var{PI:Ht,sin:ct,cos:rn}=Math,bi=2*Ht,nt="#ffbe3f",$n="#fff2a3",Kt="#121733",Ln="#1d4265",cf="#f32c23",on="#6a3026",ki="#a1502e",xr="#197d85",H2="#fff1c7";function Yt(i,e,t,n,s,r){i.tri(e,t,n,r),i.tri(n,s,e,r)}function Ea(i,e,t){for(let n=0;n<8;n++){let s=n*Ht/4,r=(a,o)=>e(ct(a)*t*o,rn(a)*t*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),$n),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),nt)}}function Xu(i,e,t){let n=e.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let f=r[c*3],d=r[c*3+1],h=r[c*3+2],u=t?-f/6:(-.58-h)/3,m=ct(l-6*u)*u;t?s.setXYZ(c,f,d+.24*m,h+.73*m):s.setXYZ(c,f+.38*m,d+.23*m+(o?.7:0)*u,h)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function qu(i,e){let t=new e.Group,n=new e.Group,s=[],r=[],a=[],o=[];t.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,f=new i,d=new i,h="#ffb888",u="#d36b55",m="#221b38",x="#493254",g="#956080",p="#15244a",w="#147a8c",R="#40dfd3",v="#d51a40",T="#8d183e",_="#ffefd4";function S(D,b,U=10){let P=([O,A,B,W],Z)=>[A*ct(Z*bi/U),O,W+B*rn(Z*bi/U)];for(let O=1;O<b.length;O++)for(let A=0;A<U;A++){let B=b[O-1],W=b[O];Yt(D,P(B,A),P(B,A+1),P(W,A+1),P(W,A),B[4])}}function E(D,b,U,P,O){let A=D.finish();return A.position.set(U,P,O),b.add(A),A}S(l,[[2.43,0,0,0,p],[2.64,.61,.43,0,p],[3,.56,.39,0,Ln],[3.27,.51,.38,0,p],[4.13,.72,.46,0,Ln],[4.48,.79,.39,0,p],[4.6,.31,.27,0,h],[5,.26,.26,0]],12);for(let D of[-1,1]){l.tri([0,3.38,.45],[D*.44,4.49,.4],[0,4.5,.5],_),l.tri([0,3.38,.45],[D*.66,4.11,.3],[D*.44,4.49,.4],w),l.bar(nt,[0,3.38,.46],[D*.44,4.49,.41],.034),l.part("round",w,D*.74,4.35,0,.36,.23,.38),l.part("ball",nt,D*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)l.part("ball",nt,D*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let Z=W*.46,K=(te,H)=>[D*(.74+.356*rn(te)),4.4-H,.38*ct(te)];l.tri(K(Z-.23,0),K(Z+.23,0),K(Z,.34+.04*rn(W*Ht)),W%2?nt:$n)}let b=new i,U=new i,P=new i,O=new i;S(b,[[-1.72,.168,.16,.08,Kt],[-1.55,.197,.19,.065,p],[-1.26,.19,.202,.034,Ln],[-1.13,.207,.204,.017,p],[-.64,.263,.294,0,p],[-.23,.288,.336,0,Kt],[.12,.217,.22,0]]),S(U,[[-1.58,.17,.184,0,on],[-1.41,.16,.194,0,ki],[-1.29,.19,.21,0,Kt],[-1.22,.2,.222,0,on],[-.83,.249,.262,-.047,on],[-.54,.231,.25,-.041,ki],[-.5,.256,.29,-.028,nt],[-.455,.27,.3,-.029,on],[-.322,.286,.29,-.015,Kt],[-.29,.199,.185,0,p],[.084,.185,.175,0]]),U.part("round",on,0,-1.525,.146,.222,.215,.455),U.part("round",Kt,0,-1.672,.148,.235,.108,.476),U.part("box",nt,D*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let Z=-.62-.139*W;U.bar(ki,[D*.103,Z,.19],[-D*.103,Z-.117,.196],.026)}let A=E(b,t,D*.285,3.38,0);A.rotation.z=D*.034,s.push(A),a.push(E(U,A,0,-1.61,.065)),S(P,[[-1.14,.16,.181,0,Ln],[-1.025,.193,.194,0,Kt],[-.94,.196,.208,0,Ln],[-.89,.23,.23,0,p],[-.54,.211,.216,0,Ln],[-.28,.279,.285,0,p],[0,.25,.25,0,p],[.16,.1,.13,0]]),S(O,[[-1.063,.127,.16,0,on],[-.824,.123,.153,0,nt],[-.793,.14,.165,0,xr],[-.439,.211,.203,0,nt],[-.398,.22,.209,0,on],[-.293,.227,.224,0,p],[-.244,.174,.17,0,Ln],[.097,.183,.172,0]]);for(let W=0;W<3;W++)O.part("ball",$n,D*.18,-.467-.11*W,.042,.04,.046,.045);O.part("round",on,0,-1.01,0,.146,.203,.194),O.part("ball",nt,D*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let Z=.13-.083*W;O.bar(h,[0,-1.102,Z],[-D*.056,-1.303+.024*Math.abs(W-1),Z+.024],.044)}O.bar(h,[-D*.076,-.953,.126],[-D*.123,-1.114,.191],.069);let B=E(P,n,D*.763,4.332,0);B.rotation.z=D*.113,r.push(B),o.push(E(O,B,0,-1.012,0))}S(l,[[2.79,.65,.48,0,T],[2.96,.662,.5,0,v],[3.15,.6,.48,0,on],[3.38,.6,.46,0,nt],[3.42,.56,.44,0]]),l.part("box",nt,.05,3.265,.5,.48,.27,.084),l.part("box",on,.05,3.265,.56,.31,.132,.06),l.bar(on,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",on,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",ki,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",nt,.61,3.06,-.61,.076,.08,.053),S(l,[[4.27,.49,.51,0,T],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,T],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",p,-.26,4.48,.59,.26,.245,.13),Ea(l,(D,b)=>[D-.26,b+4.48,.74],.225);let y=D=>[-.87+.96*D,2.68+1.096*D,-.565-.057*D];for(let[D,b,U,P]of[[0,1,.169,on],[0,.1,.192,nt],[.8,.85,.19,nt],[.92,1,.192,nt],[1,1.11,.131,_],[1.11,1.16,.132,$n]])l.bar(P,y(D),y(b),U);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let D=0;D<16;D++){let b=D/15;l.part("ball",D%2?nt:$n,.16+.51*b,3.211-.142*ct(Ht*b)+.322*b,.51-.263*b*b,.043,.038,.05)}l.part("round",R,.396,3.106,.48,.061,.116,.065);let M=E(l,n,0,0,0);S(c,[[.03,.08,.1,.36,u],[.17,.36,.36,.29,h],[.41,.638,.568,.16,h],[.8,.765,.702,.07,h],[1.19,.739,.72,.02,h],[1.5,.55,.5,0,m],[1.66,0,0,0]],16),c.part("round",m,0,.964,-.191,.84,.911,.78);let I=(D,b,U=0)=>[D,b,.783-.58*D*D+U];for(let D of[-1,1]){let O=function(A,B,W,Z,K,te){let H=j=>U(A+rn(j)*W,B+ct(j)*Z,K);for(let j=0;j<14;j++)f.tri(U(A,B,K+.012),H(j*bi/14),H((j+1)*bi/14),te)};c.part("ball",h,D*.716,.61,.047,.15,.215,.15),c.part("ball",nt,D*.79,.437,.12,.088,.096,.086),c.part("cliff",R,D*.79,.28,.12,.065,.21,.072);let b=(A,B,W=0)=>I(D*A,B,W),U=(A,B,W=0)=>b(A,B,W+.021),P=(A,B,W=0)=>U(.108+.417*A,.066*A-.035+(B?.145:-.117)*ct(Ht*A)**.68,W);for(let A=0;A<10;A++){let B=A/10,W=(A+1)/10;Yt(f,P(B,0),P(W,0),P(W,1),P(B,1),"#fff9eb");let Z=K=>{let te=P(K,1,.083);return te[1]+=.022+.038*K,te};Yt(f,P(B,1,.082),P(W,1,.082),Z(W),Z(B),Kt)}O(.301,.005,.131,.15,.016,Kt),O(.301,-.009,.111,.117,.032,"#007483"),O(.301,-.051,.097,.067,.048,R),O(.301,.034,.062,.094,.061,Kt),O(.3-D*.061,.07,.041,.045,.097,"#fffff5"),O(.348,-.063,.021,.02,.087,$n),f.tri(U(.399,.13,.082),U(.472,.067,.08),U(.599,.142,.051),Kt),f.tri(U(.429,.119,.083),U(.508,.059,.081),U(.557,.179,.049),Kt),c.tri(b(.101,.969,.014),b(.432,1.065,.013),b(.285,.969,.025),m),c.tri(b(.285,.969,.025),b(.432,1.065,.013),b(.592,1.02,.003),m);for(let A=0;A<3;A++){let B=.38+A*.056;c.tri(b(B,.569,.01),b(B+.029,.616,.011),b(B+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],u),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let D=0;D<8;D++){let b=(A,B)=>I(.357*A-.174,.365+.063*(2*A-1)**2+.023*A-(1-A)*A*B,-.024),U=D/8,P=(D+1)/8;Yt(c,b(U,0),b(P,0),b(P,.302),b(U,.302),"#7f283d");let O=A=>{let B=b(A,.138);return B[2]+=.014,B};c.tri(b(U,0),b(P,0),O((U+P)/2),_)}function k(D,b,U,P,O,A){let[B,W,Z]=D,K=[B+(b[0]-B)*.39+P,W+(b[1]-W)*.42,Z+(b[2]-Z)*.39+O],te=q=>[K[0]+q*U*O/.22,K[1],K[2]-q*U*P/.22],H=te(-1),j=te(1),ne=[K[0]+P*.43,K[1],K[2]+O*.43];c.tri(D,H,ne,A),c.tri(D,ne,j,m),c.tri(H,b,ne,m),c.tri(ne,b,j,A),c.tri(H,D,j,m),c.tri(H,j,b,m);let fe=q=>ne.map((ae,le)=>ae+(b[le]-ae)*q+(le===0?P:le===2?O:0)*.046);c.tri(H,fe(.06),fe(.19),g)}for(let D=-5;D<=5;D++){let b=Ht+D*.324;k([.68*ct(b),1.42,.67*rn(b)-.13],[1.02*ct(b+.19),.13+.23*rn(D*2),1.05*rn(b+.19)-.09],.251,.213*ct(b),.213*rn(b),D%3?x:g)}for(let[D,b,U]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])k([D,1.61,.51],[b,U,.86-.88*b*b],.191,.05,.226,x);S(c,[[1.37,.92,.85,0,T],[1.64,.918,.86,0,v],[1.75,.89,.847,0,p],[2.05,.808,.741,0,Kt],[2.16,.04,.04,0]],14);let C=(D,b,U=0)=>{let P=.5+.5*rn(3*D),O=.73+b*(.94-.47*P);return[O*ct(D),1.371+U+.585*b*b*P+.117*ct(D),O*rn(D)]};for(let D=0;D<30;D++){let b=bi*D/30,U=bi*(D+1)/30;for(let P of[.5,1])Yt(c,C(b,P-.5),C(U,P-.5),C(U,P),C(b,P),P<1?Ln:Kt);Yt(c,C(b,1),C(U,1),C(U,1,.08),C(b,1,.08),nt)}for(let D of[-1,1]){let b=D<0?-1.018:1.209;c.part("round",w,0,1.864,b,.369,.345,.112),Ea(c,(U,P)=>[U,1.864+P,b+D*.128],.348)}for(let D=0;D<30;D++){let b=D*bi/30,U=(D+1)*bi/30;Yt(c,C(b,.851,.028),C(U,.851,.028),C(U,.906,.028),C(b,.906,.028),v),D%2===0&&c.tri(C(b,.85,.031),C(U,.85,.031),C((b+U)/2,.72,.031),nt)}let L=(D,b)=>[-.69-1.89*D+.206*ct(D*Ht)+b,1.626+3.19*D-1.97*D*D+b*.887,-.476+.273*ct(D*Ht)];for(let D=0;D<16;D++){let b=D/16,U=(D+1)/16;c.bar($n,L(b,0),L(U,0),.025);for(let P of[-1,1]){let O=.393*P*ct(b*Ht),A=.393*P*ct(U*Ht);Yt(c,L(b,0),L(U,0),L(U,A),L(b,D%3?O:O*.39),D>12?_:P<0?w:R),c.tri(L(b,.16*O),L(U,A),L(U,.71*A),P<0?R:_)}}for(let D=0;D<10;D++){let b=(O,A)=>[-.89-1.47*O+.28*ct(Ht*O)+A*.4,1.72+.52*O+.44*ct(Ht*O)+A,-.66-.39*O],U=D/10,P=(D+1)/10;Yt(c,b(U,0),b(P,0),b(P,.22*ct(Ht*P)),b(U,.22*ct(Ht*U)),D>7?$n:v),c.tri(b(U,0),b(P,0),b(P,-.14*ct(Ht*P)),nt)}for(let D of[-1,1])for(let b=0;b<4;b++){let U=b*.091;k([D*(.578+U),1.369,.463-U],[D*(.622+U),.496-b*.136,.521-U],.136,D*.064,.12,x)}let z=E(c,M,0,4.718,0),F=E(f,z,0,.768,0);z.scale.set(.717,.722,.721);for(let D of[-1,1]){let b=(P,O)=>[D*(.057+P*(.581+.58*O)+O*.17),2.965-O*(1.59-.36*P),-.59-.54*O+P*P*.616];for(let P=0;P<6;P++){let O=P/6,A=(P+1)/6;for(let[B,W,Z]of[[0,.69,p],[.69,.889,w],[.889,.942,nt],[.942,1,Kt]])Yt(d,b(O,B),b(A,B),b(A,W),b(O,W),Z);d.tri(b(O,.69),b(A,.69),b((O+A)/2,.852),R)}let U=(P,O)=>[.46+P*(D===1?2.44:.85),4.558-.82*P+.16*ct(P*7)+O*(1-P*.36)-(D<0?.47*P:0),-.59-P*(D===1?2.4:2.93)];for(let P=0;P<14;P++){let O=P/14,A=(P+1)/14;Yt(d,U(O,-.26),U(O,.26),U(A,.26),U(A,-.26),P===12?nt:D===1?v:T),Yt(d,U(O,.26),U(O,.31),U(A,.31),U(A,.26),P===12?_:"#ff7151")}}let V=(D,b,U=0)=>[-.655+D*.934-b*(1.32-.61*D)+.13*ct(b*Ht),4.547-b*(2.77-.63*D+.162*rn(D*6*Ht))-.145*D,-.633-b*(1.61+.22*ct(D*Ht))+.094*rn(D*6*Ht)*b-U];for(let D=0;D<18;D++){let b=D/18,U=(D+1)/18,P=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let O=1;O<P.length;O++){let A=P[O-1],B=P[O],W=[p,Ln,w][D%3];Yt(d,V(b,A),V(U,A),V(U,B),V(b,B),D===0||D===17?nt:O<5?W:O===5?xr:O===6?R:O===7?nt:Kt)}D%3===0&&d.tri(V(b,.865,.018),V(U,.865,.018),V((b+U)/2,.574,.018),$n)}Ea(d,(D,b)=>V(.49+.71*D,.424-.37*b,.088),.44),Xu(n,d,!1);let N=n.userData.tick;return t.userData.tick=(D,b,U)=>{if(!t.visible)return;N(D,b),F.scale.y=1-.972*Math.max(0,1-Math.abs(D%4.38-3.91)*12),z.rotation.y=(b?.036:.164)*ct(D*1.42),z.rotation.z=.039*ct(D*1.32)+(b?.045*s[0].rotation.x:0),z.rotation.x=b?.038*ct(D*9):.047*ct(D*1.84),M.position.y=.029*ct(D*2.55);let P=b?U===void 0?s[0].rotation.x/.69:ct(U):0,O=.69*Math.abs(P),A=Math.min(1,Math.max(0,(O-.28)/.22)),B=1.61*(1-rn(O))+1.67*(1-rn(.31*O))+.046*O+.19*Math.abs(P)*A;n.position.y=.54-B;for(let W=0;W<2;W++){let Z=.69*(W?-P:P);s[W].position.y=3.38-B,a[W].rotation.x=Z<0?-Z*.69:Z*.36,o[W].rotation.x=-.186-(b?.31*Math.max(0,-r[W].rotation.x):.032*ct(D*1.93+W))}},{group:t,legs:s,arms:r}}function Yu(i,e){let t=new e.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,d,h)=>{let[u,m,x]=s[f];return[d*m*(.62+h*.38),-1.3+h*(x+1.3),u]},a=[on,ki,on,ki,nt,Ln,Ln,nt];for(let f=0;f<s.length;f++){for(let d of[-1,1])if(f){for(let u=0;u<8;u++)Yt(n,r(f-1,d,u/8),r(f,d,u/8),r(f,d,(u+1)/8),r(f-1,d,(u+1)/8),a[u]);let h=(u,m)=>{let x=r(u,d,1);return x[1]+=m,x};n.bar(Ln,h(f-1,0),h(f-1,1.02),.127),n.bar(ki,h(f-1,1),h(f,1),.145),n.bar(nt,h(f-1,.5),h(f,.5),.053)}if(f)Yt(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let d=0;d<8;d++)Yt(n,r(0,-1,d/8),r(0,1,d/8),r(0,1,(d+1)/8),r(0,-1,(d+1)/8),a[d])}n.part("box",Ln,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",nt,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",xr,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let d of[.88,1.71])n.part("box",$n,f*d,4.04,-8.59,.67,1.21,.12),n.part("box",nt,f*d,4.03,-8.68,.78,.093,.08),n.part("box",$n,f*2.36,4.05,-7+1.57*(d-1.3),.09,1.14,.84);n.part("box",nt,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",on,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",Kt,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(nt,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let d=1;d<6;d++){let[h,u,m]=r(d,f,.75);n.part("round",nt,h,u,m,.16,.29,.29),n.part("round",Kt,h+f*.09,u,m,.14,.2,.2)}}n.part("round",xr,0,2.36,-8.77,.96,.98,.15),Ea(n,(f,d)=>[f,2.36+d,-8.97],.95),n.bar(ki,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",nt,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",Kt,f*.67,5.56,11.32,.18,.24,.25);for(let d=0;d<3;d++)n.tri([f*.41,5.5,10.31],[f*(2.94-d*.54),7.3-.47*d,8.56-d*.44],[f*.48,4.79,10.45-d*.4],d%2?nt:$n)}n.part("cylinder",on,0,9.62,0,.25,16.8,.25),n.bar(ki,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(on,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(nt,[f*5,14.41,0],[0,16.57,0],.071);for(let d=0;d<8;d++){let h=d/8,u=(d+1)/8,m=p=>[f*3.37*p,15.75-p*13.35,4.86*p],x=m(h),g=m(u);n.bar(Kt,x,g,.061),n.tri(x,g,[x[0]+f*.44,x[1]-.9,x[2]-.99],d%2?nt:cf)}}let o=(f,d,h=0)=>[f,d,.36+2.34*ct((d-5.44)*Ht/9)-h];for(let f=0;f<18;f++){let d=5.44+.5*f;for(let[h,u]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let m=f===1||f===16?nt:f===0||f===17||h!==-4.21?xr:H2;Yt(n,o(h,d),o(u,d),o(u,d+.5),o(h,d+.5),m)}}let l=(f,d)=>o(d*ct(f),9.95+rn(f)*d,.112);for(let f=0;f<32;f++){let d=bi*f/32,h=bi*(f+1)/32;Yt(n,l(d,2.09),l(h,2.09),l(h,2.44),l(d,2.44),cf)}for(let f=0;f<8;f++){let d=f*Ht/4;for(let h of[-1,1]){let u=(g,p)=>o(g*ct(d)+p*rn(d),9.95+g*rn(d)-p*ct(d),.26),m=f%2?1.99:3.31,x=h<0?Ln:xr;n.tri(u(0,0),u(.79,h*.49),u(.79,0),x),Yt(n,u(.79,0),u(.79,h*.49),u(.5*m+.395,h*.245),u(.5*m+.395,0),x),n.tri(u(.5*m+.395,h*.245),u(.5*m+.395,0),u(m,0),x)}}n.part("ball",nt,0,17.98,0,.34,.34,.34),t.add(n.finish());let c=new i;for(let f=0;f<10;f++){let d=f/10,h=d+.1,u=(m,x)=>[-6*m,16.63+x*(.95-.32*m)+.16*ct(5*m),0];Yt(c,u(d,-1),u(h,-1),u(h,1),u(d,1),f===2?nt:cf)}return Xu(t,c,!0),t}function Ta(i,e,t,n,s,r,a){let[o,l,c,f,d]=ci(e),h=["arctic","ger","shelter","longhouse","hale"].includes(e.culture),u=[];for(let w of[-1,1])for(let R of[-1,1])u.push([w*24,R*24,R>0?Math.PI:0]),(!h||w===R)&&u.push([w*51,R*(22+4*r()),R>0?Math.PI:0]),!h&&r()>.28&&u.push([w*(22+4*r()),R*51,-w*Math.PI/2]);let m=e.sites.find(w=>w.x===t&&w.z===n&&["port","town"].includes(w.kind)),x=Zu(e);if(m)G2(i,e,t,n,s,a,m);else if(x>.42)for(let w of[-1,1])for(let R of[-1,1]){let v=t+w*50,T=n+R*49;(x>.79||w===R)&&roadDistance(e,v,T)>16&&coastDistance(e,v,T)>30&&u.push([w*50,R*49,R>0?Math.PI:0])}let g=(e.style+Math.floor(r()*u.length))%u.length;for(let[w,[R,v,T]]of u.entries()){let _=t+R,S=n+v,E=w===g?1.05:.87+.13*r();yn(i,e,_,s(_,S),S,T,E,a,w===g),i.blocks.push([_,S,E*10.6+.6])}if(!a)return;let p=dr(e)==="giant"?6:0;m?.kind==="town"&&e.alien&&iu(i,e,t,n+45,s),m&&xu(i,e,t,n,s,h);for(let w of[-1,1]){let R=n+w*35,v=s(t,R);for(let _ of[-1,1]){let S=t+13*_,E=s(S,R);i.part("cylinder",l,S,E+7+p/2,R,.45,16+p,.45),i.part("ball",d,S,E+15+p,R,.9,1.41,.9),i.part("roof",c,S,E+16.5+p,R,1.72,1.5,1.72),i.blocks.push([S,R,1.25])}if(h||e.alien)continue;let T=(_,S=0)=>[t-13+_*26,v+14+p-7*_*(1-_)-S,R+.18*S];for(let _=0;_<10;_++)i.bar(l,T(_/10),T((_+1)/10),.1),i.tri(T((_+.1)/10),T((_+.9)/10),T((_+.5)/10,2.7),[f,o,d][_%3])}}function Zu(i){let e=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),t=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(e?1.28:t?.47:.92)*(.18+.82*n)}function G2(i,e,t,n,s,r,a){let o=a.kind==="town",l=Zu(e),c=Math.round((o?32:17)*l),f=[];for(let m of[1,-1])for(let x of[-1,1])f.push([51*m,51*x,x>0?Math.PI:0]);for(let m=0;m<(o?3:2);m++){let x=78+m*26;for(let g of[0,1])for(let p of[-1,1])for(let w of[-1,1])!o&&g===1||f.push(g?[w*24,p*x,w*-Math.PI/2]:[p*x,w*24,w>0?Math.PI:0])}if(o)for(let m of[78,104,130])for(let x of[-1,1])for(let g of[-1,1])f.push([x*m,g*51,g>0?Math.PI:0],[g*51,x*m,-g*Math.PI/2]);let d=0,h=[0,0,0,0],u=new Map;for(let[m,x,g]of f){if(d>=c)break;let p=t+m,w=n+x;if(coastDistance(e,p,w)<32||roadDistance(e,p,w)<17||e.sites.some(S=>S!==a&&Math.hypot(p-S.x,w-S.z)<(S.kind==="capital"?294:180)))continue;let R=s(p,w);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,E])=>Math.abs(R-s(p+S,w+E))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(p*71+w));yn(i,e,p,R,w,g,v,r),i.blocks.push([p,w,10.6*v+.6]),d++;let T=Math.abs(m)>Math.abs(x)?m:x,_=(T===m?0:2)+(T>0?1:0);if(h[_]=Math.max(h[_],Math.abs(T)),r&&Math.min(Math.abs(m),Math.abs(x))===51){let S=Math.abs(m)>=Math.abs(x)?0:1,E=S+","+Math.sign(m)+","+Math.sign(x),y=S?x:m;u.set(E,{axis:S,along:y,side:Math.sign(S?m:x)})}}for(let{axis:m,along:x,side:g}of u.values()){let p=(w,R)=>{let v=Math.sign(x)*w,T=g*37.5+R,_=t+(m?T:v),S=n+(m?v:T);return[_,s(_,S)+.17,S]};for(let w=5;w<Math.abs(x);w+=4){let R=p(w,-1.8),v=p(w,1.8),T=p(w+4,1.8),_=p(w+4,-1.8);i.tri(R,v,T,"#ab885f"),i.tri(R,T,_,"#ab885f")}}r&&h.forEach((m,x)=>{let g=(p,w)=>{let R=x%2?p:-p,v=t+(x<2?R:w),T=n+(x<2?w:R);return[v,s(v,T)+.14,T]};for(let p=65;p<m;p+=4){let w=g(p,-5),R=g(p,5),v=g(p+4,5),T=g(p+4,-5),_=["#bc905d","#e2b468","#948b84","#b67542"][e.paving];i.tri(w,R,v,_),i.tri(v,T,w,_)}})}function ju(i,e,t,n,s){let r=Math.atan2(t.dx,t.dz),[a,o,l,c,f]=ci(e);for(let d=0;d<t.n;d++)for(let h of[-1,1]){let[u,m]=t.point(36+d*t.step,h*22),x=.78+.12*Math.abs(Math.sin(u+m));if(yn(i,e,u,n(u,m),m,r-h*Math.PI/2,x,s,d===t.n-1&&h===1),i.blocks.push([u,m,10.6*x+.6]),!s)continue;let g=36+d*t.step,p=(_,S)=>{let[E,y]=t.point(g+_,h*S);return[E,n(E,y)+.13,y]},w=p(-2,4),R=p(2,4),v=p(2,16),T=p(-2,16);if(i.tri(w,R,v,"#b79064"),i.tri(w,v,T,"#b79064"),d===0||d===t.n-1){let[_,S,E]=p(-7,8);i.part("cylinder",o,_,S+3,E,.22,6,.22),i.part("ball",f,_,S+6,E,.81,1,.81),i.part("roof",l,_,S+7,E,1,.7,1)}}}function Ju(i,e,t,n,s,r,a,o){let{sin:l,cos:c,PI:f,max:d,min:h}=Math,u=2*f,m=s(t,n),x="#f4b23c",g="#ffe985",p="#a05b33",w="#ffeecc",R="#233856",v="#1e8a97",[T,_,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][e.style%5]||[R,v,"#f97889"],E=(b,U,P)=>[t+b,m+U,n+P],y=(b,U,P,O,A,B,W,Z,K=0)=>i.part(b,U,...E(P,O,A),B,W,Z,K),M=(b,U,P)=>i.blocks.push([t+b,n+U,P]),I=(b,U)=>s(t+b,n+U)-m,k=(b,U,P,O,A,B=A,W=A)=>y(a?"round":"ball",b,U,P,O,A,B,W),C=(b,U,P,O=3)=>y("cylinder",b,0,U,0,P,O,P),L=(b,U,P,O,A,B,W,Z=0)=>y("box",b,U,P,O,A,B,W,Z),z=(b,U,P,O)=>i.bar(b,E(...U),E(...P),O),F=(b,U,P,O)=>i.tri(E(...U),E(...P),E(...O),b);function V(b,U,P,O,A){let B=h(I(U,P)-6,O-3);y("cliff",b,U,(O+B)/2,P,A,O-B,A),M(U,P,A+.9)}function N(b,U,P,O,A=0,B=0,W=0,Z=u){let K=a?32:12,te=a?6:3;function H(j,ne){let fe=W+(Z-W)*j/K,q=u*ne/te,ae=P+O*c(q),le=c(fe)*ae,ye=l(fe)*ae,ge=l(q)*O,we=ye*c(B)-ge*l(B),pe=ye*l(B)+ge*c(B);return[le*c(A)-pe*l(A),U+we,le*l(A)+pe*c(A)]}for(let j=0;j<K;j++)for(let ne=0;ne<te;ne++){let fe=H(j,ne),q=H(j+1,ne+1);F(b,fe,H(j,ne+1),q),F(b,fe,q,H(j+1,ne))}}function D(b,U,P,O,A,B,W){F(B,b,U,A),F(B,U,O,A),F(W,b,A,P),F(W,A,O,P)}switch(o){case"orrery":{V(T,0,0,25,19),C(x,24,20),C(v,29,14,7),k(g,0,82,0,18);for(let b=0;b<3;b++){let U=30+11*b,P=.5*b+.07*e.style,O=b===1?-.8:.39+b*.42;if(N(b===1?_:x,82,U,1.8,P,O),k(b===2?S:_,U*c(P),82,U*l(P),5+b),a){k(w,-U*c(P),82,-U*l(P),3);for(let A=0;A<12;A++){let B=A*u/12;y("ball",b===0?g:x,c(B)*U*c(P)-l(B)*U*l(O)*l(P),82+l(B)*U*c(O),c(B)*U*l(P)+l(B)*U*l(O)*c(P),2,2,2)}}}if(a)for(let b=0;b<8;b++){let U=c(b*f/4)*46,P=l(b*f/4)*46;V(T,U,P,18,4),y("cone",x,U,24,P,5,14,5),k(g,U,32,P,1.8)}break}case"fossil":{for(let b=0;b<8;b++){let U=-49+13*b,P=l(b*.65)*7,O=.68+.44*l(b*.45),A=I(P,U);k(w,P,A+36*O,U,5*O,5*O,10);for(let B of[-1,1]){let W=P+22*B*O,Z=I(W,U);M(W,U,3.1);let K=[W,Z-3,U],te=[P+B*28*O,A+21*O,U],H=[P,A+36*O,U];a?(z("#e9cd9d",K,te,2.65*O),z(w,te,H,3.3*O),y("ball",w,...te,4*O,4*O,4*O),y("cone",w,P+4*B,A+42*O,U,3,15*O,3)):(F(w,K,te,[W-5*B,A+19*O,U+3]),F(w,te,H,[W-5*B,A+19*O,U+3]))}}k(w,-5,25,52,20,19,17),k("#dbb980",-5,16,64,11,9,13),M(-5,55,17);for(let b of[-1,1])if(k(R,-5+b*10,26,64,6,7,6),z(w,[-5+11*b,35,49],[-5+19*b,62,29],4.5),a)for(let U=0;U<5;U++)y("cone",w,-5+9*b,10,52+U*4,2,9,2);break}case"falls":{let b=["#445c74","#617f83","#526573"];for(let U=-3;U<=3;U++){let P=U*17,O=-30+U*U*3,A=108-U*U*8+l(U*4)*10;if(V(b[(U+3)%3],P,O,A,19),y("cliff","#69af47",P,A,O,16,5,15),a)for(let B=0;B<7;B++){let W=B*u/7,Z=P+12*c(W),K=O+12*l(W);y("ball",B%2?"#408146":"#91c940",Z,A+3,K,6,6,6),U&&z("#377c4a",[Z,A,K],[Z+2,A-23*r(),K+5],1)}}for(let[U,P,O]of[[109,-14,8],[69,-1,15],[34,10,20]]){let A=U>90?68:U>40?33:2;if(A>2&&(L("#416273",0,A/2,P-4,O*2+11,A,28),M(0,P,15)),L("#4bbad8",0,(U+A)/2,P,O*2,U-A,6),a)for(let B=-5;B<=5;B++){let W=B*O*.2;L(B%2?"#85ecfa":"#b9fbff",W,(U+A)/2,P+3.2,.5+r(),U-A,.8),y("ball","#e4ffff",W,A+1,P+5,4,r()*6+1,5)}}y("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let b of[-1,1])if(V(T,18*b,0,28,11),z(x,[b*18,21,0],[b*48,81,0],6),z(g,[b*48,81,0],[b*30,108,0],5),k(_,b*30,108,0,8),a)for(let U=1;U<7;U++){let P=35+U*7,O=b*(25+U*3.5);D([O,P,0],[O+10*b,P+14,1],[O+7*b,P,0],[O+18*b,P+20,0],[O+9*b,P+6,3],w,S)}if(L(p,0,86,0,88,5,6),L(x,0,22,0,47,10,11),a)for(let b=-8;b<=8;b++){let U=b*4;z(g,[U,22+d(0,Math.abs(U)-17)*2,0],[U,89,0],.44),y("ball",_,U,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let b=o==="icegate",U=b?"#70bfdc":"#cea279",P=b?"#d5ffff":"#f9dca1";N(U,40,39,7,0,0,0,f),N(P,40,45,2,0,0,0,f);for(let O of[-1,1])if(V(U,39*O,0,43,10),L(P,39*O,40,0,22,5,23),V(U,58*O,-14,60,8),y("cone",P,58*O,77,-14,9,35,9),a)for(let A=0;A<7;A++){let B=O*(24+A*5),W=15+A*3,Z=I(B,W)+8+r()*37;V(U,B,W,Z,4),y(b?"cone":"box",P,B,Z+2,W,7,b?25:5,7),b||y("ball","#699755",B,Z+6,W,5,2,5)}if(b){N("#affaff",49,16,1.6);for(let O=0;O<6;O++)z(w,[0,49,0],[c(O*f/3)*19,49+l(O*f/3)*19,0],1.4)}else if(k(g,0,80,0,10),N(x,80,15,2),a)for(let O=0;O<11;O++){let A=O*f/10;z(x,[c(A)*16,80+l(A)*16,0],[c(A)*28,80+l(A)*28,0],1.6)}break}case"orchid":case"lotus":{let b=o==="orchid",U=b?88:24;V("#317953",0,0,U,b?7:13);for(let P=0;P<18;P++){let O=P*2.4,A=P%3,B=63-A*15,W=U-16+A*9,Z=(K,te,H)=>[K*c(O+H),te,K*l(O+H)];if(D([0,W,0],Z(B*.66,W+10,-.48),Z(B*.66,W+10,.48),Z(B,W+18+A*11,0),Z(B*.64,W+3,0),A===0?"#429b69":S,A===0?"#207052":A===1?"#d24b86":w),a&&A!==0){let K=Z(12+r()*9,U+20+r()*14,0);z(x,[0,U,0],K,.82),k(g,...K,2.6)}if(b&&A===0){let K=Z(45,W+10,0),te=Z(45,W-23,0);z("#68a558",K,te,.9),k(_,...te,4,8,4)}}k(x,0,U+5,0,15,12,15),k(g,0,U+23,0,9,14,9);break}case"windmill":{V(w,0,0,72,21),C(T,71,21),y("cone",_,0,84,0,22,28,22),C(x,46,23,4),k(x,0,99,0,3),k(p,0,62,22,6);let b=i.rotor=new i.constructor;for(let U=0;U<4;U++){let P=U*f/2+.4+e.style*.22,O=(A,B)=>[A*c(P)-B*l(P),A*l(P)+B*c(P),0];b.bar(p,O(1,0),O(52,0),1.6);for(let A=0;A<6;A++){let B=10+7*A,W=A===4?S:w;b.tri(O(B,0),O(B+7,0),O(B,12),W),b.tri(O(B+7,0),O(B+7,12),O(B,12),W),a&&b.bar(x,O(B,0),O(B,12),.4)}}if(a)for(let U=0;U<16;U++){let P=U*f/8;L(T,l(P)*18,56,c(P)*18,4,7,1,P),L(g,l(P)*18.6,56,c(P)*18.6,2,5,1,P),y("cylinder",p,l(P)*22,49,c(P)*22,.52,6,.52)}break}case"forge":{V("#582c3a",0,0,32,28),C("#fa5825",32,29),L(R,0,42,0,61,18,29),L("#713944",0,51,0,65,3,32);for(let b of[-1,1])F(R,[30*b,35,15],[30*b,52,15],[54*b,52,0]),F(R,[30*b,35,-15],[30*b,52,-15],[54*b,52,0]),F("#fb8447",[30*b,52,15],[30*b,52,-15],[54*b,52,0]),V("#532b3e",b*43,-22,68,11),y("cone","#ff6c24",43*b,83,-22,8,38,8);if(L("#441c36",0,71,0,26,28,27),L(x,0,72,0,28,9,29),z(p,[0,77,0],[45,119,0],5),k(x,45,119,0,7),a)for(let b=0;b<42;b++){let U=r()*u,P=23+r()*32;y("ball",b%2?g:"#ff6827",c(U)*P,30+r()*47,l(U)*P,1.5,2.4,1.5)}break}case"nautilus":{V("#ed8564",0,0,27,21);let b=a?56:19;for(let U=0;U<b;U++){let P=U/b,O=-P*2.22*u,A=6+42*P*P,B=6+19*P,W=c(O)*A,Z=54+l(O)*A;k(U%2?w:S,W,Z,0,B,B,B*1.19),a&&U%4===0&&z(x,[W,Z,0],[W+c(O)*B*1.4,Z+l(O)*B*1.4,0],2)}if(k("#dcffff",0,54,14,10),a)for(let U=0;U<14;U++){let P=U*u/14,O=c(P)*43,A=l(P)*31;k(U%2?_:"#ffa080",O,I(O,A)+1,A,6,6+r()*11,5)}break}case"kites":{for(let b=-1;b<=1;b++){let U=b*19,P=b*33,O=115-b*b*37+b*7,A=b===0?S:b===1?_:v;V(p,U-21,P,O,2.6),k(x,U-21,O,P,4),k(A,U+9,O-8,P,24,11,10);for(let B of[-1,1])if(F(A,[U+20,O-8,P],[U+49,O-8+B*18,P],[U+39,O-8,P+3]),F(x,[U+6,O-8,P+B*7],[U+18,O-11,P+B*6],[U+24,O-16,P+B*18]),k(w,U-4,O-6,P+B*8,4),k(R,U-5,O-6,P+B*10,2.5),a)for(let W=0;W<5;W++)z(W%2?w:x,[U+7+W*4,O-2,P+B*6],[U+4+W*4,O-9,P+B*9],1);a&&z(x,[U-21,O,P],[U-14,O-8,P],.7)}break}case"hourglass":{V(T,0,0,12,33),C(x,13,36),C(T,100,36,7),C(x,96,36);let b=a?30:10;for(let U=0;U<b;U++){let P=U*u/b,O=(U+1)*u/b;F(U%2?"#ffbe53":g,[0,51,0],[c(P)*26,94,l(P)*26],[c(O)*26,94,l(O)*26]),a&&y("ball",x,c(P)*32,104,l(P)*32,2,4,2)}y("cone",x,0,27,0,27,30,27),z(g,[0,37,0],[0,56,0],1.5);for(let U=0;U<6;U++){let P=U*u/6;z(p,[c(P)*31,12,l(P)*31],[c(P)*31,102,l(P)*31],3.5),k(_,c(P)*31,108,l(P)*31,5)}y("cone",T,0,110,0,25,15,25),k(g,0,120,0,5);break}case"moth":{V(T,0,0,44,9),k(R,0,62,0,7,29,7),k(x,0,87,0,9);for(let b of[-1,1]){z(x,[0,85,0],[b*16,109,0],1.3),k(g,b*16,109,0,3);for(let U of[-1,1]){let P=(A,B,W)=>[b*A,66+U*B,W],O=51+17*U;if(D(P(0,0,0),P(25,55,-5),P(O,6,-7),P(O,49,-15),P(O*.66,20,9),T,_),D(P(8,5,2),P(27,43,1),P(O-8,10,0),P(O-3,41,-10),P(O*.66,20,11),S,x),k(T,...P(O*.66,20,12),9,10,4),k(_,...P(O*.66,20,15),6,7,3),a)for(let A=0;A<6;A++)y("ball",g,...P(O*A/8,7*A,-1),2,2,2)}}break}}}var{sin:me,cos:Se,sqrt:td,hypot:wi,atan2:s3,pow:$u,abs:qe,max:Gt,min:Gn,PI:fn}=Math,Wt=2*fn,Qn=(...i)=>new ee(...i),wn=i=>new Re(i),W2={box:new bs,ball:new Hr(1,0),round:new Hr(1,1),cylinder:new Oi(1,1,1,10),cone:new Vr(1,1,9),roof:new Vr(1,1,4,1,!1,fn/4),cliff:new Oi(.79,1,1,8)},Ps=new ra({vertexColors:!0,flatShading:!0,side:On}),yr=Ps.clone();yr.flatShading=!1;var so={value:0},io={value:Qn(0,-1e4,0)},as=Ps.clone(),Ia={value:Qn()};as.onBeforeCompile=i=>{i.uniforms.guard=io,i.uniforms.focus=Ia,i.uniforms.brushMap=br,i.uniforms.clock=so,i.vertexShader=`varying vec3 surface;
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
 `)};function X2(){let e=new Uint8Array(262144),t=rand(854),n=Float32Array.from({length:256*256},()=>t());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,f=a*c/256,d=r*c/256,h=Math.floor(f),u=Math.floor(d),m=(R,v)=>n[(R+c)%c+(v+c)%c*256+l*64],x=f-h,g=d-u,p=x*x*(3-2*x),w=g*g*(3-2*g);e[o+l]=255*((1-w)*((1-p)*m(h,u)+p*m(h+1,u))+w*((1-p)*m(h,u+1)+p*m(h+1,u+1)))}}let s=new rr(e,256,256);return s.magFilter=Rn,s.minFilter=zn,s.wrapS=s.wrapT=qn,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var br=X2(),pf=Ps.clone();pf.onBeforeCompile=i=>{as.onBeforeCompile(i),i.uniforms.grain=br,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var mf=new rr(new Uint8Array(4),1,1);mf.needsUpdate=!0;yr.onBeforeCompile=function(i){i.uniforms.grain=br,i.uniforms.routes={value:this.userData.routes||mf},i.uniforms.cell={value:this.userData.cell||new Ze},i.uniforms.clock=so,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var _r=st?Cu({watch:io,focus:Ia,wind:so,grain:br,blankRoad:mf}):null;st&&(as.onBeforeCompile=_r.built(),pf.onBeforeCompile=_r.cliffs,yr.onBeforeCompile=_r.land);var an=new qt,q2=Qn(0,1,0),Aa=Qn(),lf=new Map;function cn(i){return i.isColor?i:(lf.has(i)||lf.set(i,wn(i)),lf.get(i))}var Pt=class{constructor(){this.p=[],this.c=[],this.m=[]}push(e,t,n,s){this.p.push(e,t,n),this.c.push(s.r,s.g,s.b),st&&this.m.push(s.mat??du(s))}tri(e,t,n,s){let r=cn(s);for(let a of[e,t,n])this.push(...a,r)}part(e,t,n,s,r,a,o,l,c=0){let f=W2[e],d=f.index,h=f.attributes.position,u=cn(t);an.position.set(n,s,r),an.scale.set(a,o,l),typeof c=="number"?an.rotation.set(0,c,0):an.quaternion.copy(c),an.updateMatrix();let m=d?d.count:h.count;for(let x=0;x<m;x++)Aa.fromBufferAttribute(h,d?d.getX(x):x).applyMatrix4(an.matrix),this.push(Aa.x,Aa.y,Aa.z,u)}bar(e,t,n,s){let r=Qn(...n).sub(Qn(...t)),a=r.length();this.part("cylinder",e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,s,a,s,new St().setFromUnitVectors(q2,r.normalize()))}finish(e=Ps){let t=new Bt;t.setAttribute("position",new ut(this.p,3)),t.setAttribute("color",new ut(this.c,3)),st&&t.setAttribute("mat",new ut(this.m,1)),this.sprays&&(st||t.setAttribute("leafOffset",new zt(Eu(this),4)),t.setAttribute("uv",new zt(Su(this),2)),e=tf(e)),t.computeVertexNormals();let n=new yt(t,e);return n.castShadow=n.receiveShadow=!0,n}},Ke=i=>(i=Gt(0,Gn(1,i)),i*i*(3-2*i)),Ra=384,Mi=12;function ff(i,e,t){let n=i.id*.932,s=e*.0046+n,r=t*.0041-n,a=me(1.4*s+me(r*1.7))*Se(r-.7*me(s)),o=me(s*.47+r*.51)+Se(r*.68-s*.22)+a*.7,l=me(.014*e+n)*Se(t*.012)+.5*Se(e*.022-t*.018),c=me(.008*e+.003*t+n)+me(t*.009+n),f=Ke((o+.3)*.49),d=Ke((wi(e,t)-120)/410),h;switch(i.relief){case"grassland":h=27+20*me(s*.69)+14*Se(r*.98)+9*a;break;case"estuary":h=8+11*f+4*c;break;case"badlands":h=164*Ke((o-.3)*2.2)+57*Ke((o-1.1)*3)+34*a;break;case"glacier":h=64*f+93*Ke((qe(me(s*.54+r*.26))-.5)*3);break;case"ravine":h=142*Ke(qe(me(.55*s+.25*me(r)))*1.5)+26*a;break;case"kopjes":h=21*f+144*Ke((o-1.32)*2.7);break;case"cordillera":h=64*f+45*(Ke(o+1.2)+Ke(o+.2)+Ke(o-.8))+86*qe(c);break;case"limestone":h=90*f+40*Ke((c-.4)*1.7);break;case"alpine":h=(i.type==="ridge"?640:360)*f*f+68*qe(c);break;case"karst":h=240*Ke((o-.94)*1.9)+60*f+46*a;break;case"table":h=125*Ke((o+.58)*2.1)+98*Ke((o-1.12)*1.6);break;case"crater":h=260*$u(Gt(0,1-qe(wi(e/i.w,t/i.h)-.36+.045*a)*5.7),2)+52*f;break;case"terrace":h=43*(Ke(o*2+2.3)+Ke(o*2+.3)+Ke(o*2-1.7))+21*a;break;case"lagoon":h=30*f+80*Ke(o-1.12);break;case"dunes":h=31*(1+me(r*2.8+me(2*s)))+86*f;break;default:h=130*f+42*a}let u=Jn(i,e,t),m=qe(me(s*1.63+a+.4*c));return h+=u.dark*(58*m*m-17+14*l)+u.red*92*$u(m,6)+u.magic*(32+29*a+18*c),i.alien&&(h*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+Gt(0,h+12)*d+5*l+(i.type==="sky"?i.alien?190:305:0)}function gf(i,e,t,n){if(n<0)return Gt(-6,n*.16);let s=Gn(i.type==="sky"?535:305,Gn(i.w,i.h)*.59),r=ff(i,e,t),a=0,o=0;for(let c of i.districts){if(qe(c.x-e)>324||qe(c.z-t)>324)continue;if(c.kind==="ward"){let h=e-c.x,u=t-c.z,m=Math.max(Math.abs(h*c.dz-u*c.dx),Math.abs(h*c.dx+u*c.dz)-c.end/2);if(m<145){c.level??=ff(i,c.x,c.z);let x=Ke((145-m)/86);a*=Ke((m-59)/50),r+=(c.level-r)*x}continue}let f=c.kind==="capital"?Gt(qe(c.x-e),qe(c.z-t)):wi(c.x-e,c.z-t);if(c.kind==="port"){if(f<145)return Gn(5,n*.1)+r*Ke((f-130)/194)*Ke((n-42)/305);r*=Ke((f-130)/194);continue}if(f>=324)continue;c.level===void 0&&(c.level=ff(i,c.x,c.z));let d=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Ke((t-c.z-32)/10)-Ke((c.z-t-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let h=qe(e-c.x),u=qe(t-c.z),m=c.kind==="center",x=Gn(i.w,i.h)<900,g=m?Gt(h-(i.type==="canal"?185:160),u-191):c.kind==="farm"?Gt(h,u)-96:Gt(Gt(h,u)-(x?76:150),Gn(h,u)-73),p=Ke(1-g/(x?44:87))*Ke((n-8)/62);p>a&&(c.bench??=c.level*Ke((coastDistance(i,c.x,c.z)-42)/s),a=p,o=c.bench+d)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let h=Gt(qe(e-c.x)-73,qe(t-c.z-54)-127),u=Ke(1-h/92)*Ke((n-8)/94);u>a&&(c.bench??=c.level*Ke((coastDistance(i,c.x,c.z)-42)/s),a=u,o=c.bench)}r+=(c.level+d-r)*Ke((324-f)/(c.kind==="capital"?110:155))}let l=r*Ke((n-42)/s);return Gn(5,n*.126)+l+(o-l)*a}function Qt(i,e,t){let n=Math.floor(e/Mi)*Mi,s=Math.floor(t/Mi)*Mi,r=(e-n)/Mi,a=(t-s)/Mi,o=(f,d)=>gf(i,f,d,coastDistance(i,f,d)),l=o(n,s),c=o(n+Mi,s+Mi);return Gt(.08,l*(1-Gt(r,a))+c*Gn(r,a)+qe(r-a)*(r>a?o(n+Mi,s):o(n,s+Mi)))}function Ca(i,e,t){if(!i)return 0;if(quay(i,e-i.x,t-i.y))return 2.45;let n=Qt(i,e-i.x,t-i.y);if(i.type==="ridge")for(let s of Y2)s!==i&&qe(e-s.x)<1.25*s.w&&qe(t-s.y)<1.25*s.h&&coastDistance(s,e-s.x,t-s.y)>=0&&(n=Gt(n,Qt(s,e-s.x,t-s.y)));return n}var Y2=worlds.filter(i=>i.type==="ridge"),Z2={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function j2(i,e,t,n){let s=n?32:8,r=s+1,a=Ra/s,o=e*Ra,l=t*Ra,c=[],f=[],d=[],h=[],[u,m,x]=Z2[i.biome].map(cn),g=cn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new Re,w=-10;for(let _=0;_<=s;_++)for(let S=0;S<=s;S++){let E=o+S*a,y=l+_*a,M=coastDistance(i,E,y),I=gf(i,E,y,M);w=Gt(w,I);let k=.5+.27*me(E*.013+i.id)*Se(y*.011)+.19*me(E*.024-y*.018);p.copy(u).lerp(m,k).lerp(x,Ke((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(cn("#e8faff"),Ke((I-322)/84));let C=Jn(i,E,y);if(p.lerp(C.stone,C.power*(.24+.23*k)).multiplyScalar(1-.67*C.dark),C.red>.01&&p.lerp(C.glow,.3*C.red*Ke((me(E*.031+me(.019*y)+y*.023)-.88)*9)),p.lerp(g,1-Ke((M-32)/41)),c.push(E,I,y),f.push(p.r,p.g,p.b),d.push(M,i.paving+(st?Da(i)?8:xf(i)?16:0:0)),S&&_){let L=S+_*r;h.push(L-r-1,L-1,L,L,L-r,L-r-1)}}if(w<=0)return null;for(let _=0;_<s;_++)for(let[S,E]of[[_,1],[_*r,r],[s*r+_,1],[_*r+s,r]]){let y=c.length/3;for(let M of[S,S+E])c.push(c[3*M],c[3*M+1]-110,c[3*M+2]),f.push(...f.slice(M*3,M*3+3)),d.push(d[M*2],d[M*2+1]);h.push(S,S+E,y,y,y+1,S+E)}let R=new Bt;for(let[_,S,E]of[["position",c,3],["color",f,3],["uv",d,2]])R.setAttribute(_,new ut(S,E));R.setIndex(h),R.computeVertexNormals();let v=yr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let _=document.createElement("canvas");_.width=_.height=n?384:96;let S=_.getContext("2d");S.scale(_.width/384,_.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),v=yr.clone(),v.onBeforeCompile=yr.onBeforeCompile;let E=new is(_);E.flipY=!1,v.userData={routes:E,cell:new Ze(o,l)}}let T=new yt(R,v);return T.receiveShadow=n,T}function nd(i,e,t,n,s,r){let a=e+2*s,o=t+14*s;st?(i.bar("#854728",[e,t-1,n],[e-.3*s,t+6*s,n],.78*s),i.bar("#a76735",[e-.3*s,t+6*s,n],[a,o,n],.61*s)):Kn(i,"#974625",[[e,t-1,n],[e-.48*s,t+s,n],[e-.7*s,t+5*s,n],[e+.2*s,t+9*s,n],[a,o,n]],[1.53*s,1.04*s,.74*s,.62*s,.48*s],7);for(let l=0;l<10;l++){let c=l*2.4,f=(7+r()*5)*s,d=(l%2?1:3.6)*s,h=[a+Se(c)*f*.54,o+d,n+me(c)*f*.54],u=[a+Se(c)*f,o+d-3.8*s,n+me(c)*f];for(let m of[-1,1]){let x=[h[0]-me(c)*m*1.7*s,h[1]-1.3*s,h[2]+Se(c)*m*1.7*s],g=m>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],h,x,g),i.tri(x,h,u,g);for(let p=1;p<8;p++){let w=p/8,R=m*s*(1.2+1.45*me(w*fn)),v=(T,_,S)=>[a+Se(c)*T*f-me(c)*_,o+d*me(T*fn)-S*s+T*(d-3.8*s),n+me(c)*T*f+Se(c)*_];i.tri(v(w-.09,0,0),v(w+.09,0,0),v(w+.16,R,2+me(p)*.5),g)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+Se(l*2)*s,o-s,n+me(l*2)*s,s,s,s)}function hf(i,e,t,n,s,r){let[a,,o,l]=ci(e);i.blocks.push([t,s,7*r+1]);let c=(f,d,h,u,m,x,g,p)=>i.part(f,d,t+h*r,n+u*r,s+m*r,x*r,g*r,p*r);for(let f=0;f<5;f++)c("cylinder",f%2?l:a,0,3+f*7,0,7-f*.6,7.1,7-f*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<Wt;f+=fn/4)c("cylinder","#283549",4*Se(f),39,4*me(f),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([t,n+55*r,s],[t+11*r,n+53*r,s],[t,n+50*r,s],"#f43822");for(let f=0;f<3;f++)c("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function J2(i,e,t,n,s,r){switch(e.type){case"town":case"palm":hf(i,e,t,n,s,e.id===0?1.28:1);break;case"canal":i.blocks.push([t,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",t,l+4,s,o,13,o),i.part("cylinder","#fff2cd",t,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",t,l+11,s,o,.6,o);for(let c=0;c<Wt;c+=fn/4)i.bar("#51cfee",[t+Se(c)*o,l+11,s+me(c)*o],[t+Se(c)*(o+6),l-2,s+me(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Wt;l+=fn/16){let c=t+me(l+.1)*o,f=s+Se(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,f,1.6,1.5,1.6)}}for(let a=fn/8;a<Wt;a+=fn/4){let o=t+me(a)*51,l=s+Se(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}hf(i,e,t,n+47,s,.74);break;case"volcano":{i.blocks.push([t,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let f=c*Wt/36+.039*me(c+o),d=[76,58,41,31,24,15,0][o]*(1+.083*Se(f*7)+.076*me(f*5+o*.61));l.push([t+me(f)*d,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Se(f)*d])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,f=a[o-1][l],d=a[o-1][c],h=a[o][c],u=a[o][l],m=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,d,u,m),o<6&&i.tri(d,h,u,m),o<5&&l%9===3){let x=(g,p,w)=>[g[0]+(p[0]-g[0])*w,g[1]+.85,g[2]+(p[2]-g[2])*w];i.bar("#fc531f",x(f,d,.5),x(u,h,.5),.92),i.bar("#ffb938",x(f,d,.5),x(u,h,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",t+o*o*.68,n+87+8*o,s+me(o)*7,8+o,10+o,9+o);break}case"pine":hf(i,e,t,n,s,1.18);break;case"snow":case"ridge":{let a=e.type==="snow";for(let o=0;o<6;o++){let l=t+(o?Se(o*2)*48:0),c=s+(o?me(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+f*.42-12,c,23,f+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+f*.92,c,19,9,19,o),!o&&a&&yn(i,e,l,n+f*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([t,s,11]);let a=e.name==="Tanglewood",o=e.name==="Giantfoot",l=e.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",f=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],d=["clump:"+(a?"aspen":l?"blossom":o?"pine":"oak"),a?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],h=(p,w,R,v,T)=>st?(i.photo??=[]).push([d[0],...p,[w/25,R/19,v/25],T,d[1]]):ls(i,f,...p,w,R,v,T,!0,l),u=[t,n-5,s],m=[t-3,n+34,s+1],x=[t+5,n+54,s-2];i.bar(c,u,m,9),i.bar(c,m,x,6);for(let p=0;p<10;p++){let w=p*2.4+e.id,R=Se(w),v=me(w),T=o?35-p*2:32+6*me(p*7),_=a?48+me(p)*15:o?44+p*6:55+p*3,S=[t+R*13,n+6,s+v*13],E=[t+R*T*.64,n+_-15,s+v*T*.64],y=[t+R*T,n+_,s+v*T];if(i.bar(c,[t,n+19,s],S,4),i.bar(c,S,[t+R*30,n-6,s+v*30],2.5),i.bar(c,p<4?m:x,E,3.7),i.bar(c,E,y,2.4),h(y,25,o?10:16,23,w),a||!o&&p%2===0){let M=[y[0]+v*9,y[1]-22-p,y[2]-R*9];i.bar(c,y,M,.44),i.part("round",a?"#ff6d39":"#fff490",...M,1.3,3,1.3)}}let g=[t-6,n+(o?109:a?71:91),s];i.bar(c,x,g,4),h(g,o?15:32,19,28,e.id);break}default:yn(i,e,t,n,s,0,3.4,!0,!0),i.blocks.push([t,s,36])}}function $2(i,e,t,n,s,r,a){if(st){for(let h=0;h<253;h++)r();(i.photo??=[]).push(["blossom",e,t,n,s*(.6+.12*Math.abs(me(e*3.1+n))),e*1.7+n]);return}let o="#5f3240",l=(r()-.5)*7*s,c=[e+l*.81,t+7*s,n-1],f=[e+l*.35,t+10*s,n],d=["#bd567f","#fd92ae","#ffced4","#fff3de"];Kn(i,o,[[e,t-2,n],[e,t+.55,n],c,f],[1.86*s,1.33*s,.91*s,.56*s],9);for(let h=0;h<6;h++){let u=h*2.4,m=Se(u)*s*5,x=me(u)*s*5,g=e+l+m,p=t+(11+r()*5)*s,w=n+x,R=[g-.36*m,p-3*s,w-.26*x];Kn(i,o,[h%2?c:f,R,[g,p,w]],[.72*s,.47*s,.12*s]),ls(i,d,g,p,w,s*6.4,s*4.8,s*6,u,!0,!0);for(let v=0;v<41;v++){let T=v*2.4,_=2+r()*4;v<3&&ls(i,d,g+Se(T)*_,p-1.75+me(v*7),w+me(T)*_,3.15,2.82,3.1,T,!1,!0)}}}function K2(i,e,t,n,s){for(let r of[-1,1]){let a=e+r*9*s;i.part("cylinder","#c83224",a,t+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,t+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,t+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,t+19*s,n],[e+r*15*s,t+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",e,t+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",e,t+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",e,t+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",e,t+16*s,n,2.3*s,3.9*s,1.4*s)}function Q2(i,e,t,n,s,r){i.blocks.push([e,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=t+a*s*11;i.part("box","#ffdfaa",e,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",e+f*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",e+c*o*.73,l+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",e+(f+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",e,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[e+c*o*.72,l+10*s,n+f*o*.72],[e+c*o*1.05,l+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",e,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",e,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",e,t+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function df(i,e,t,n,s,r){i.part("cliff",r,e,t+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",e,t+s*.94,n,s*.16,s*.27,s*.16)}function id(i,e,t,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[e,t-1,n],[e,t+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=e+Se(l)*4*s,f=n+me(l)*4*s;i.bar(a,[e,t+(o+1)*s,n],[c,t+(o+3)*s,f],s*.68),i.bar(a,[c,t+(o+3)*s,f],[c,t+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",c,t+(o+7)*s,f,s,s,s)}}function Ku(i,e,t,n,s,r){i.part("cliff","#fff1bf",e,t+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",e,t+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",e,t+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",e+5*s*Se(a),t+16.6*s,n+5*s*me(a),1.2*s,s,1.2*s)}function ex(i,e,t,n,s,r,a){let o=e.type;if(o==="sakura"){if(e.culture==="han"?(yn(i,e,t,n,s,0,2.45,a,!0),i.blocks.push([t,s,26])):Q2(i,t,n,s,1.2+e.style*.17,5),e.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])K2(i,l,Qt(e,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let f=49-c*12,d=8*me(.04*f)+l*(10+r()*3),h=Qt(e,d,f);i.part("box","#654353",d,h+2,f,.75,6,.75),i.part("box","#ffad46",d,h+5,f,1.7,2,1.7),i.part("roof","#224055",d,h+6.6,f,2.1,1.4,2.1),c%3===0&&$2(i,d+17*l,h,f,1.12,r,!0)}}else if(o==="sky"){yn(i,e,t,n,s,0,1.55,a,!0),i.blocks.push([t,s,17]);for(let l=0;l<16;l++){let c=l*Wt/16,f=t+Se(c)*29,d=s+me(c)*29,h=l%4?24:37;i.part("cylinder","#fff1cb",f,n+h/2-4,d,2.6,h+8,2.6),i.part("cylinder","#d79842",f,n+h,d,3.4,3,3.4),i.part("cone","#158b9b",f,n+h+8,d,4,15,4)}for(let l=0;l<50;l++){let[c,f]=e.points[l*2];i.part("round","#fff7ed",c*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",t,n+92,s,15,15,15)}else if(o==="spore"){Ku(i,t,n,s,5,r),i.blocks.push([t,s,11]);for(let l=0;l<6;l++)Ku(i,t+Se(l)*40,n,s+me(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Wt/8,f=t+Se(c)*32,d=s+me(c)*32;id(i,f,n,d,2.1,r),i.part("cylinder","#e6c087",f,n+8,d,4,20,4)}i.part("round","#ffefcc",t,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=t+me(l*2.4)*l*4,f=s+Se(l*2.4)*l*4,d=100-l*6;df(i,c,n-3,f,d,l%2?"#69bbda":"#9473da"),i.blocks.push([c,f,d*.18])}else return!1;return!0}var cs=Ps.clone();cs.onBeforeCompile=i=>{i.uniforms.breeze=so,i.uniforms.washMap=br,i.uniforms.guard=io,i.uniforms.focus=Ia,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};st&&(cs.onBeforeCompile=_r.greens());var vr=cs.clone();st&&(vr.onBeforeCompile=_r.greens(!0),vr.customProgramCacheKey=()=>"photo-sprigs",vr.map=Du,vr.alphaTest=.42);var Da=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",xf=i=>!Da(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),tx=[.62,.58,.2],nx=[.36,.6,.56];function ix(i,e,t,n=!1){let s=e*77+i.length*13+5;if(i==="sakura")return _n("blossom",s,t,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][e%3]});if(i==="pine"||i==="snow"||i==="tundra")return _n("pine",s,t,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][e]});if(i==="cypress")return _n("column",s,t,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return _n("spread",s,t,{size:.92,tint:tx,dye:!0,flat:.36});if(i==="marsh")return _n("spread",s,t,{size:.72,tint:"#b9cbb0"});if(i==="cloudwood")return _n("oak",s,t,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return _n("ash",s,t,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return _n(e===2?"aspen":e%2?"ash":"oak",s,t,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][e]})}return null}function sx(i,e,t){let n=new Map;for(let s of e.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+t;Bi.has(a)||Bi.set(a,s.startsWith("clump:")?Uu(s.slice(6),t,r[0][6]):_n(s,21,t,{tint:"#fff2f5"}));let o=new kr(Bi.get(a),vr,r.length);r.forEach(([,l,c,f,d,h],u)=>{an.position.set(l,c,f),an.rotation.set(0,h,0),Array.isArray(d)?an.scale.set(...d):an.scale.setScalar(d),an.updateMatrix(),o.setMatrixAt(u,an.matrix)}),o.instanceColor=new Ms(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=t,i.add(o)}}var rx=i=>{let e=Da(i),t=xf(i)||i.biome==="prairie";return Lu(rand(571+i.style),{dye:e||t,tint:e?[.66,.62,.52]:t?[.8,.58,.24]:i.biome==="marsh"?"#c5d3a0":"#e9f2c4",tall:i.biome==="prairie"?1.7:e?.7:1,flower:t||e?null:i.type==="sakura"?"#f2c3d2":["#e8c544","#efeade","#c8604f","#8f7bc0","#e0a04a"][i.style]})},Bi=new Map;function Kn(i,e,t,n,s=6){let r=cn(e),a=r.clone().lerp(wn("#d4884e"),.23),o=t.map((l,c)=>{let f=Qn(...t[Gn(c+1,t.length-1)]).sub(Qn(...t[Gt(0,c-1)])).normalize(),d=Qn(0,0,1).cross(f).normalize(),h=f.clone().cross(d);return Array.from({length:s},(u,m)=>{let x=m*Wt/s;return[Qn(...l).addScaledVector(d,n[c]*Se(x)).addScaledVector(h,n[c]*me(x)).toArray(),r.clone().lerp(a,(.5+.5*Se(x+.6))**2)]})});for(let l=1;l<o.length;l++)for(let c=0;c<s;c++){let f=(c+1)%s,d=o[l-1],h=o[l];for(let[u,m]of[d[c],d[f],h[c],h[c],d[f],h[f]])i.push(...u,m)}}function ls(i,e,t,n,s,r,a,o,l,c,f=!1){let[d,h,u,m]=e.map(cn),x=(r+o)*.5;if(jr(i,t,n,s,l,2.42*x,2.22*a,d,u,f),!!c)for(let g=0;g<6;g++){let p=l+g*Wt/6,w=Se(p),R=me(p),v=me(g*4+l),T=.64+.08*v,_=g%2===0;jr(i,t+r*T*w,n+a*((_?.36:-.24)+v*.18),s+o*T*R,p+fn/2,(1.31+.19*v)*x,a*(1.25-.24*v),_?h:d,_?m:u,f)}}function ox(i,e,t,n,s,r){let a=r?"#602e46":"#503344",o=[1.42,t*.41,.35],l=[-.52,t*.68,.6];if(Kn(i,a,[[0,-3,0],[0,.45,0],o,l,[0,t+4,0]],[2.6,1.74,1.15,.84,.36],s?9:5),s)for(let c=0;c<5;c++){let f=c*2.4;Kn(i,a,[[.86,3.7,0],[1.9*Se(f),.67,1.9*me(f)],[4.6*Se(f),-.55,4.6*me(f)]],[.74,.66,.07],5)}for(let c=0;c<7;c++){let f=c*2.4+n*.74,d=Se(f),h=me(f),u=c===0?1:5.9+1.64*me(c*5+n),m=d*u,x=h*u,g=t+(c===0?6:1.6+3*me(f*1.4)),p=[m*.79-h,g-4.1,x*.77+d];c&&Kn(i,a,[c%2?o:l,p,[m,g,x]],[.81,.51,.17],s?6:3),ls(i,e,m,g,x,6.55,5.35,5.82,f,s,r),s&&c%2&&(Kn(i,a,[p,[m-3.6*h,g-1,x+3.6*d]],[.39,.11],4),ls(i,e,m-4*h,g-1.44,x+4*d,3.53,2.98,3.62,f+3,!1,r))}}function ax(i,e,t,n){let s=new Pt,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",c=i==="volcano"||i==="ridge";if(i==="bamboo")for(let f=0;f<(n?6:3);f++){let d=me(f*2.4)*3,h=Se(f*2.4)*3,u=16+8*t();if(s.part("cliff",f%2?"#447832":"#6a9d48",d,u/2-1,h,.49,u+2,.49),n)for(let m=2;m<u;m+=4)s.part("cylinder","#b5c360",d,m,h,.54,.23,.54);for(let m=0;m<9;m++){let x=m*2.4,g=u-m*.88;s.tri([d,g,h],[d+5*Se(x),g+1.8,h+5*me(x)],[d+1.9*Se(x)-me(x),g+1.9,h+1.9*me(x)+Se(x)],m%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let d=0;d<4;d++){let h=(f?4:18)*(1-d*.19);s.part("cliff",f?"#71b4db":"#b74629",d*2,h*.39,me(d)*3,3,h,3,d),s.part("cliff",f?"#effbff":"#f78d51",d*2,h*.89,me(d)*3,2.56,h*.18,2.6,d)}}else if(i==="cypress"){Kn(s,"#643b26",[[0,-2,0],[0,1,0],[.4,11,0]],[1.23,.9,.46]);let f=["#103e47","#186451","#42934b","#94ca52"];for(let d=0;d<5;d++){let h=3.65-.16*(d-1)**2;ls(s,f,.54*me(d*2),7+d*4.18,.36*Se(d),h,4.88-d*.26,h,d*1.8,n)}}else if(i==="prairie")for(let f=0;f<9;f++){let d=Se(f*2.4)*2,h=me(f*2.4)*2,u=1+t()*3;s.tri([d-.25,-1,h],[d+.25,-1,h+.3],[d+1,u,h],"#bb8c29"),s.part("ball","#ffda78",d+1,u,h,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let f=i==="marsh",d=i==="cloudwood",h=f?9:d?25:16,u=f?["#124a45","#197758","#55b262","#abcd5b"]:d?["#133c49","#216858","#459458","#acd462"]:["#77451b","#978028","#caa337","#fbdb63"],m=[2,h*.66,0];Kn(s,"#613437",[[0,-3,0],[0,3,0],m,[1,h,0]],[3,1.97,1.36,.69],n?9:5);for(let x=0;x<6;x++){let g=x*2.4,p=Se(g)*7,w=me(g)*7,R=h+1.5*me(g*3);Kn(s,"#744732",[m,[p*.74,R-3,w*.77],[p,R,w]],[.95,.64,.21],n?6:3),f&&Kn(s,"#6f4529",[[1,6,0],[p*.48,3,w*.48],[p*.64,-2,w*.64]],[.9,.67,.22],4),ls(s,u,p,R+1,w,7.4,d?8.9:3.6,7,g,n),n&&d&&s.bar("#497236",[p,R,w],[p+1,R-3-t()*12,w+2],.18)}}else if(c){let f=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",f,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let d=0;d<6;d++)s.part("ball","#562738",Se(d)*5,1,me(d)*5,2,4*t(),3)}else if(i==="crystal"){if(df(s,0,-2,0,25,e%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)df(s,Se(f)*4,-2,me(f)*4,7+t()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])s.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),s.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),s.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)id(s,0,0,0,1.5,t);else if(o){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][e];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let d=0;d<16;d++){let h=d*2.4,u=2+t()*5;s.part("ball","#ffedc3",Se(h)*u,14+4.85*td(1-u*u/64),me(h)*u,1,.45,1)}}}else if(l){let f=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][e];Kn(s,"#633831",[[0,-2,0],[0,1,0],[.29,12,0],[0,26,0]],[1.66,1.08,.66,.19]);let d=cn(f),h=d.clone().lerp(wn("#99ce69"),.31);for(let u=0;u<5;u++){let m=7.35-u*1.31,x=6+4.2*u,g=n?9:5;jr(s,0,x+1,0,u*2.4,2.14*m,9,d,r?wn("#f1fcff"):h);for(let p=0;p<g;p++){let w=p*Wt/g+u*2.4,R=m*(.79+.1*me(14*p+u));if(jr(s,R*Se(w),x-.78+.66*me(p*2+u),R*me(w),w+fn/2,m*(n?.94:1.26),4.88-u*.42,r?wn("#7695aa"):d,r?wn("#fffaff"):h),n){let v=(y,M,I)=>[R*M*Se(w+y),x+I,R*M*me(w+y)],T=v(0,0,5),_=v(0,1,-1),S=v(-.36,.74,.06),E=v(.36,.74,.06);s.tri(T,S,_,r?"#e9f9ff":f),s.tri(T,_,E,r?"#b3d8e9":f)}}}}else if(["palm","canal","desert"].includes(i))nd(s,0,0,0,1.35,t);else{let f=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][e%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][e];ox(s,f,i==="forest"?26:14,e,n,a)}return s.finish(cs).geometry}function cx(i,e){let t=new Pt,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=e()*6-3,f=e()*6-3,d=.32+e()*.84;t.tri([c-.17,-.4,f],[c+.21,-.32,f+.08],[c+.42,d,f+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let f=c*.66,d=1.32-e()*.64,h=me(c);for(let u=0;u<5;u++){let m=u*Wt/5;t.tri([f,d,h],[f+Se(m)*.48,d+.35,h+me(m)*.48],[f+Se(m+1)*.5,d+.22,h+me(m+1)*.5],c===0?"#fffbe1":l)}t.tri([f-.12,d+.12,h],[f+.17,d+.12,h+.08],[f,d+.37,h+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=e()*6-3,f=e()*6-3,d=e()*Wt,h=.13+e()*.32;if(l<2||r||s)t.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,f,h,h*.61,h*.81,d);else{let u=Se(d)*h,m=me(d)*h,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";t.tri([c-u,.06,f-m],[c+m*.5,.12,f-u*.5],[c+u,.06,f+m],x),t.tri([c-u,.06,f-m],[c-m*.5,.07,f+u*.5],[c+u,.06,f+m],x)}}return t.finish(cs).geometry}function lx(i,e){let t=new Pt,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)t.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,c=11+o*1.82,f=a[1+Math.floor(o/2)],d=[Se(l)*6,c-3,me(l)*6],h=[Se(l)*8,c,me(l)*8];if(t.bar(r,f,d,.78),t.bar(r,d,h,.44),n)t.bar(r,d,[d[0]*1.56,c-2,d[2]*1.56],.27),t.part("cone",r,h[0],c+2,h[2],.52,5,.52),e&&(t.bar("#443842",h,[h[0],c-4,h[2]],.08),t.part("ball","#ffb879",h[0],c-4,h[2],.46,.94,.46));else{let u=s?[["#ae3567","#e466a3","#ff98bf","#ffe3df"],["#c77942","#e9ad61","#ffe29a","#fffacd"],["#207680","#44bdba","#77edcd","#caffd9"]][o%3]:o%2?["#205097","#328db8","#5cd3df","#bdfcce"]:["#37357d","#5d50ad","#897cec","#e0b8ff"];if(ls(t,u,h[0],c,h[2],5.9,s?5:3.37,5.8,l,e,s),e)for(let m=0;m<3;m++){let x=h[0]+m-1,g=h[2]+2*me(m),p=c-3-m;t.bar("#9fdfdf",[x,c,g],[x,p,g],.095),t.part("ball","#fff4a4",x,p,g,.42,.83,.42)}}}return t.finish(cs).geometry}function Qu(i,e,t,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,e)+72577*t+2026),o=[],l=[],c=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),f=s?c||i.type==="snow"?33:115:c?7:i.type==="forest"?30:16;for(let R=0;R<f;R++){let v=(e+a())*r,T=(t+a())*r,_=.65+a()*.86,S=a()*Wt,E=me(v*.015+i.id)*Se(T*.012)+.41*me(T*.027+v*.023);if(E<-.53||coastDistance(i,v,T)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&qe(v)>26&&qe(v)<171&&qe(T)<181||roadDistance(i,v,T)<(s?5.5:15)||i.districts.some(C=>{let L=v-C.x,z=T-C.z;if(C.kind==="ward")return qe(L*C.dz-z*C.dx)<40&&qe(L*C.dx+z*C.dz)<C.end/2+23;if(!s&&C.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&qe(v)<183&&qe(T)<189)return!0;if(C.kind==="capital")return qe(L)<212&&qe(z)<212||qe(L)<46&&z>0&&z<320;if(C.kind==="town"||C.kind==="port"){let F=C.kind==="town"?148:122;if(qe(L)<F&&qe(z)<70||qe(z)<F&&qe(L)<70)return!0}return["port","manor","farm"].includes(C.kind)?qe(L)<94&&qe(z)<106:s?C.kind==="town"&&qe(L)<69&&qe(z)<69:L*L+z*z<(C.kind==="town"?100:120)**2||qe(L)<34&&z>0&&z<211}))continue;let M=n===0?gf(i,v,T,coastDistance(i,v,T)):Qt(i,v,T);an.position.set(v,M,T),an.rotation.set(0,S,0);let I=_*(s?.91:1.02+.42*E);an.scale.set(I,I*(s?1:1.1+.25*me(v)),I);let k=Jn(i,v,T);l.push(k.dark,k.magic,k.play),an.scale.y*=1+.32*k.magic+.29*k.dark,an.updateMatrix(),o.push(...an.matrix.elements)}if(!o.length)return null;let d=Jn(i,(e+.5)*r,(t+.5)*r),h=!s&&rand(Math.imul(e,187169)+Math.imul(t,281947)+i.id*7919+89611)()<d.power*.78,u=d.play>.48?"candy":d.dark>.39?"thorn":"gem",m=st&&Da(i),x=st&&xf(i),g=h?u+n+(m?"ice":x?"dry":""):i.biome+":"+i.style+":"+n+(m?"ice":x?"dry":"");if(st&&!Bi.has(g)){let R=n===2,v=h&&m&&u!=="thorn"?_n("pine",61,R,{size:.86,snow:!0,tint:"#c9dcd8"}):h?u==="thorn"?_n("bare",91,R,{size:.95}):u==="candy"?_n("blossom",37,R,{size:1.05}):x?_n("spread",53,R,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):_n("ash",53,R,{size:.95,tint:nx,dye:!0}):s?rx(i):ix(i.biome,i.style,R,m);v&&Bi.set(g,v)}Bi.has(g)||Bi.set(g,h?lx(u,n===2):s?cx(i,rand(571)):ax(i.biome,i.style,rand(159+i.style),n===2)),st&&!h&&!s&&i.biome==="spore"&&Bi.get(g).attributes.mat?.array.fill(14);let p=Bi.get(g),w=new kr(p,p.userData.photo?vr:p.attributes.uv?tf(cs):cs,o.length/16);return w.instanceMatrix.array.set(o),w.instanceColor=new Ms(new Float32Array(l),3),w.castShadow=n===2,w.receiveShadow=n>=2,w}function fx(i){let e=[],t=new Pt,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let d=f*2.4+i.id*.37,h=.21+n()*.61,u=Se(d)*i.w*h,m=me(d)*i.h*h;f||(u=-Gn(451,i.w*.23),m=-Gn(874,i.h*.31));let x=coastDistance(i,u,m);if(x<270||i.sites.some(I=>wi(u-I.x,m-I.z)<450)||roadDistance(i,u,m)<360)continue;let g=Gn(x*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],w=s||i.biome==="tundra"||p==="horn"&&g>470&&i.relief==="cordillera",R=Gn(roadDistance(i,u,m)*.74,x*.72,...i.sites.map(I=>(wi(u-I.x,m-I.z)-(I.kind==="capital"?275:165))*.72),g*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),v=n()*Wt,T=n()*.44-.22,_=n()*Wt,S=Qt(i,u,m)+g*.9,E={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],y=[],M=18;e.push([u,m,R*(p==="spine"?.36:.68)+2]);for(let I=0;I<E.length;I++){let k=[],C=[0,.15,.36,.56,.75,.9,.97,1][I];for(let L=0;L<M;L++){let z=L*Wt/M,F=.14*me(5*z+v+C)+.095*Se(8*z-2*C)+.11*me(3*z+v),V=E[I]*(.94+F+.05*n()),N=R*(V*Se(z)+C*T),D=R*V*me(z)*(p==="spine"?.5:.87),b=u+N*Se(_)-D*me(_),U=m+D*Se(_)+N*me(_),P=S-g*(1-C)*.93;I?I<7&&(P+=g*((n()-.5)*.072+.09*F+.038*me(4*z+v))):P=Math.min(P,Qt(i,b,U))-32,p==="caldera"&&I>5&&(P-=g*(I===6?.17:.26)),k.push([b,P,U])}if(I===1)for(let[L,,z]of k)e.push([u+.89*(L-u),m+.89*(z-m),R*.25+2]);y.push(k)}for(let I=1;I<y.length;I++)for(let k=0;k<M;k++){let C=(k+1)%M,L=y[I-1][k],z=y[I-1][C],F=y[I][C],V=y[I][k],N=I/7,D=.5+.5*Se(5*k+v),b=cn(r).clone().lerp(cn(a),.24+.46*N+.25*D);p==="mesa"&&b.multiplyScalar(I%2?.97:.71),w?b.lerp(cn("#f1f9ff"),Ke((N-.53+.23*Se(3*k+v))*3.8)):p==="caldera"&&I>5?b.lerp(cn("#ff6225"),I===7?.94:.35):p!=="horn"&&p!=="spine"&&b.lerp(cn(o),Ke((N-.72)*3.9)*.84),t.tri(L,V,z,b),I<7&&t.tri(z,V,F,b)}}if(!t.p.length)return null;let c=t.finish(pf);return c.userData.blocks=e,c.castShadow=!1,c}function uf(i,e,t,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,f=130/c,d=l?2:s.paving===0?1:6,h=12/d;for(let u=0;u<2;u++){let m=(x,g)=>{let p=e+(u?x:g),w=t+(u?g:x);return[p,n(p,w)+.105,w]};for(let x=-c/2;x<c/2;x++){let g=x*f;if(!(u&&qe(g+f/2)<5))for(let p=0;p<d;p++){let w=p*h-6,R=d>2&&(p===0||p===d-1)?o:(p+x)%3?r:a,v=g+f-(l?.15:.04),T=m(g,w),_=m(v,w),S=m(v,w+h-.04),E=m(g,w+h-.04);i.tri(T,_,S,R),i.tri(S,E,T,R)}}}}function hx(i,e,t,n){let s=new Pt,r=rand(i.id*7919+t*3517+6931),a=(l,c)=>Qt(i,l,c);if(s.blocks=[],e.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,f=a(l,c);if(i.alien?ru(s,i,l,f,c):ex(s,i,l,f,c,r,n)||J2(s,i,l,f,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(yn(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let d=i.type==="sakura"?2:3;for(let h of[-1,1])for(let u=0;u<d;u++){let m=h*(87+(i.type==="canal"?24:0)),x=(u-1)*119;coastDistance(i,m,x)<134||(Ta(s,i,m,x,a,rand(32191+i.id*179+u*691+h),n),n&&uf(s,m,x,a,i))}}if(i.type==="sakura"&&n)for(let d=0;d<2;d++){let h=37-36*d;for(let u=-10;u<10;u++){let m=u*2,x=f+22+.032*m*m;if(s.bar("#623944",[m,x,h],[m+2,f+22+.032*(m+2)**2,h],.083),u%2===0){s.part("round",u%4?"#f73929":"#ff9d30",m,x-1.3,h,.8,1.17,.8);for(let g of[-1,1])s.part("cylinder","#722934",m,x-1.3+g,h,.45,.33,.45);s.part("cone","#ffc960",m,x-2.86,h,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(e.kind)?Wu(s,i,e,a,r,n,Ta,uf):e.kind==="ward"?ju(s,i,e,a,n):e.kind==="town"?(Ta(s,i,e.x,e.z,a,r,n),n&&uf(s,e.x,e.z,a,i)):Ju(s,i,e.x,e.z,a,r,n,e.kind);let o=s.finish(as);if(o.userData.blocks=s.blocks,st&&sx(o,s,n),e.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new Pt;if(!vu(c,i,e,l))continue;let f=c.finish(as);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(as);l.position.set(e.x,a(e.x,e.z)+62,e.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function ux(i,e,t){let n=new Pt,s=rand(Math.imul(e,32179)+Math.imul(t,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let f=(e+s())*144,d=(t+s())*144,h=coastDistance(i,f,d);if(h<1||h>68||i.port&&qe(f-i.port.x)<26&&qe(d-i.port.shore)<130||roadDistance(i,f,d)<14)continue;let u=Qt(i,f,d),m=Jn(i,f,d);if(me(f*.044+i.id)+Se(d*.059)>.73||r&&s()<.37){let g=.45+s()*1.34;for(let p=0;p<5;p++){let w=f+me(p*2.4)*p*g,R=d+Se(p*2.4)*p*g,v=Qt(i,w,R),T=(2.1-.39*p)*g;n.part("ball",p%2?"#807976":o,w,v-.16,R,T,.58*T,.74*T,p),r&&n.part("ball","#e5faff",w,v+.19*T,R,T*.95,.46*T,.72*T,p)}}else if(h>27&&!r&&!a){h>42&&s()<.15&&["palm","coral"].includes(i.biome)&&nd(n,f,u,d,.72,s);let g=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let w=p*2.4,R=f+2.8*me(w)*s(),v=d+2.8*Se(w)*s(),T=u+1+s()*2.2;n.tri([R-.26,u-.52,v],[R+.21,u-.5,v+.15],[R+2*me(w),T,v+Se(w)],p%4?g:"#ead88b")}if(m.magic>.38)for(let p=0;p<3;p++)n.part("ball",m.glow,f+me(p*3)*2,u+2.16,d+Se(p*3)*2,.46,.44,.42)}else if(h>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,u+.04,d-1],[f+3,u+.19,d+1],.43),n.bar("#bb9465",[f,u+.21,d],[f-1,u+.54,d+2],.25);else if(h<26&&!r){let g=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let w=p*Wt/5;n.tri([f-.19*Se(w),u+.1,d+.19*me(w)],[f+.19*Se(w),u+.12,d-.19*me(w)],[f+me(w)*.85,u+.11,d+Se(w)*.85],g)}n.part("ball",g,f,u+.09,d,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(as);return l.castShadow=!1,l}function dx(i,e){let t=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&wi(n-o,s-l)<20)){n=o,s=l;for(let f of worlds){let p=function(_,S){if(!x.has(_)){let E=S();x.set(_,E),E&&(E.position.set(f.x,0,f.y),i.add(E))}return g.add(_),x.get(_)},R=function(_,S,E){let y=Math.floor((d-S)/_),M=Math.floor((d+S)/_),I=Math.floor((h-S)/_),k=Math.floor((h+S)/_);for(let C=y;C<=M;C++)for(let L=I;L<=k;L++){let z=(C+.5)*_,F=(L+.5)*_,V=wi(z-d,F-h);V>S||qe(z)>1.25*f.w+_||qe(F)>1.25*f.h+_||E(C,L,V)}},d=o-f.x,h=l-f.y,u=t.get(f);if(qe(d)>1.25*f.w+2900||qe(h)>1.25*f.h+2900){if(u){for(let _ of u.parts.values())r(_);t.delete(f)}continue}planRoads(f);let m=u||{parts:new Map,blocks:[]},x=m.parts,g=new Set;m.rotors=[],m.fleet=[],m.blocks=[],t.set(f,m);let w=p("p",()=>fx(f));if(w)for(let _ of w.userData.blocks)qe(d-_[0])<510&&qe(h-_[1])<510&&m.blocks.push(_);for(let _=0;_<f.districts.length;_++){let S=f.districts[_],E=wi(d-S.x,h-S.z);if(E>(S.kind==="ward"?1320:2300))continue;let y=E<(S.kind==="capital"?525:390),M=p("s"+_+":"+y,()=>hx(f,S,_,y));y&&m.blocks.push(...M.userData.blocks),M.userData.fleet&&m.fleet.push(...M.userData.fleet),M.userData.rotor&&m.rotors.push(M.userData.rotor)}R(Ra,2620,(_,S,E)=>{let y=E<645;p("g"+_+":"+S+":"+y,()=>j2(f,_,S,y))});let v=e.mode==="lite",T=e.mode==="ultra";R(144,v?650:T?1030:870,(_,S,E)=>{let y=E<(v?105:T?225:160)?2:0;p("t"+_+":"+S+":"+y,()=>Qu(f,_,S,y))}),qe(coastDistance(f,d,h))<510&&R(144,335,(_,S)=>p("beach"+_+":"+S,()=>ux(f,_,S))),R(48,v?74:T?142:113,(_,S)=>p("f"+_+":"+S,()=>Qu(f,_,S,3)));for(let[_,S]of x)g.has(_)||(r(S),x.delete(_))}}}return{nearby:t,stream:a}}var px=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function mx(i){let e=new at,t=[],n=new Pt;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let T=new Pt;T.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),T.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),T.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let S=0;S<5;S++)T.part("ball","#ffe69e",(3+2*S)*v,.11*S,-2+.5*S,.63,.26,1.2);let _=T.finish();_.position.x=1.4*v,e.add(_),t.push(_)}e.add(n.finish()),i.add(e);let s=new at,r=new Pt,a=new Pt;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let T of[-1,1])r.part("cliff","#318579",4*v,3,2.35*T,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=Ps.clone();for(let v of[s,e])v.traverse(T=>{T.isMesh&&(T.material=l)});let c=rand(4841),f=430,d=new Bt,h=new zt(new Float32Array(3*f),3),u=Array.from({length:f},()=>[c()*86,c()*48,c()*86]);d.setAttribute("position",h);let m=new Br(d,new or({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));m.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},m.frustumCulled=!1,i.add(m);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},g=(v,T)=>v-T*Math.floor(v/T)-T*.5,p=-9999,w=0,R=!1;return(v,T,_,S,E,y,M)=>{let I=y.power*M;l.color.setRGB(1,1,1).lerp(y.stone,.73*I),l.emissive.copy(y.glow).multiplyScalar(.057*I);let k=T?.type;if(s.visible=["pine","forest","spore","cactus"].includes(k),s.visible){let b=v*.21,U=22+4*Se(b),P=103+4*me(b);s.position.set(T.x+U,Qt(T,U,P),T.y+P),s.rotation.y=.28+.15*me(b),o.rotation.z=.24+.36*me(v*.8),o.rotation.x=.17*Se(b)}wi(_-p,E-w)>330&&(p=_,w=E,R=!T);let C=v*.19,L=p+me(C)*84,z=w-(R?142:34)-Se(C)*56,F=islandAt(L,z),V=1-Ke((wi(L-_,z-E)-58)/48),N=R?4+8*me(2*C)+V*(S+52):S+55+13*me(C);if(e.position.set(L,Gt(N,F?Qt(F,L-F.x,z-F.y)+35:0),z),e.rotation.set(.09*Se(2*C),-fn/2-C,.17*me(C),"YXZ"),t[0].rotation.z=me(v*2)*.39,t[1].rotation.z=-t[0].rotation.z,m.visible=!!x[k]||I>.015,!m.visible)return;m.material.opacity=x[k]?.84:I*.83,m.material.size=.33+.24*y.magic*M,m.material.color.setHex(x[k]||16772524).lerp(y.glow,I);let D=["snow","sakura","sky","crystal"].includes(k);for(let b=0;b<f;b++){let[U,P,O]=u[b],A=1.2+I*3.4;h.setXYZ(b,_+g(U-_+me(v+b)*A+v*2,86),S+14+g(P-S+v*(D?-3:2)+I*me(v*.81+b)*3,48),E+g(O-E+Se(v+b)*A,86))}h.needsUpdate=!0}}var Pa=`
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
`,gx=Pa+`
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
}`,ed=st?{sky:Ru(Pa),sea:Pu(Pa)}:null,xx=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,vx=Pa+`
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
}`,no={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function yx(i){let e=new Bt,t=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;t.push(o,l,c,o,l,c)}e.setAttribute("position",new ut(t,3));let s={clock:{value:0},force:{value:0}},r=new ia(e,new tn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let e=new Ko({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=st?Il:ha;let t=new ns,n=new dn(61,1,.34,6500);t.fog=new Qo(13494772,57e-5);let s=new fa(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new aa(16776703,10205642,1.85),a=new la(16762497,0,47,1.5);t.add(s,s.target,r,a);let o={value:0},l={value:0},c=mx(t),f={value:0},d=(st?mu:Tu)(e,t,n,o,l,f),h=wn(st?12833757:13494772),u=wn(st?14722434:16755322),m=wn(st?2503247:3690377),x=new Re,g=wn(16772816),p=wn(9555967),w=wn(16750417),R=yx(t),v={grain:br,surfaces:jl,reliefs:Jl,cloudRoll:Au(rand(819)),solar:{value:Qn()},luna:{value:Qn()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:wn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:wn(16777215)},zenith:{value:wn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:no.clear[4]}},T=new yt(new sa(5260,42,24),new tn({side:pn,vertexShader:px,fragmentShader:st?ed.sky:gx,uniforms:v,depthWrite:!1})),_=new yt(new gi(2,2,96,96),new tn({vertexShader:xx,fragmentShader:st?ed.sea:vx,uniforms:v}));_.frustumCulled=!1,_.rotation.x=-fn/2,t.add(T,_);let S=rand(905),E=new Bt,y=[];for(let ae=0;ae<120;ae++)y.push((S()<.5?1:-1)*(1+S()*2),S(),S());E.setAttribute("position",new ut(y,3));let M=new Br(E,new or({size:.56,color:15466495,transparent:!0,opacity:.82}));M.frustumCulled=!1,t.add(M);let I=qu(Pt,{Group:at}),k=Yu(Pt,{Group:at});t.add(I.group,k),st&&k.traverse(ae=>{ae.isMesh&&ae.geometry.attributes.mat&&(ae.material=Ps.clone(),ae.material.onBeforeCompile=_r.built(!0),ae.material.customProgramCacheKey=()=>"real-boat")});let C=new Pt;for(let ae=0;ae<4;ae++){let le=ae*1.53+.32,ye=me(le)*781,ge=Se(le)*781,we=125+ae*20;C.part("ball","#776355",ye,we,ge,58,32,49),C.part("cylinder","#88bd4a",ye,we+20,ge,44,7,44);for(let pe=0;pe<7;pe++)C.part("round","#fffdfa",ye+Se(pe)*31,we-9,ge+me(pe)*31,26,12,24),C.part("cone","#317b4c",ye+Se(pe)*26,we+33,ge+me(pe)*26,8,26,8);C.part("cylinder","#ffdf9d",ye,we+38,ge,10,31,10),C.part("cone","#198287",ye,we+66,ge,13,29,13)}let L=C.finish();t.add(L);let z=new Pt;for(let ae=0;ae<45;ae++){let le=ae*2.4,ye=69+S()*270,ge=38+S()*117,we=me(le)*ye,pe=Se(le)*ye;z.part("round",ae%3?"#ff6b32":"#ffb44e",we,ge,pe,1.65,2.7,1.65),z.part("cylinder","#77333d",we,ge-2,pe,1.27,.42,1.27),z.part("ball","#fff3ad",we,ge-2.3,pe,.74,.85,.74),z.part("box","#e34530",we,ge-3.61,pe,.25,2,.13)}let F=z.finish(as);F.castShadow=!1,t.add(F);let V=[];for(let ae=0;ae<9;ae++){let le=new at;for(let ye of[-1,1]){let ge=new Pt;ge.tri([0,0,0],[ye*2,.5,0],[0,0,1.1],"#fffefa"),ge.tri([ye*2,.5,0],[ye*3.4,.22,.6],[0,0,1.1],"#fffbec"),le.add(ge.finish())}V.push(le),t.add(le)}let N={mode:"balanced"},{nearby:D,stream:b}=dx(t,N),U=ou(t,Pt,Qt),P=Fu(t,Pt,Qt),O=Vu(t,Pt,Qt,worlds,climateAt),A=wu(t,Pt,Qt,worlds),B=_u(t,Pt,Qt),W=Gu(t,Pt,Qt),Z=zu(Pt,t,Qt,D),K=fn,te=1,H=0,j=0,ne=0;function fe(){let ae=N.mode==="lite",le=N.mode==="ultra",ye=ae?82e4:le?4e6:185e4;te=Math.min(le?Gt(1.35,devicePixelRatio||1):devicePixelRatio||1,ae?.87:le?2.35:1.55,td(ye/(innerWidth*innerHeight))),e.setPixelRatio(te),e.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}fe(),addEventListener("resize",fe);function q(ae,le,ye,ge,we){let pe=player.x,Y=player.y,G=ae/1e3,re=Ca(le,pe,Y),{weather:ve,strength:_e,offshore:xe,coast:Ne}=le?{weather:le.weather,strength:1}:climateAt(pe,Y),[Te,Le,ot,be,Ue]=no[ve]||no.clear,Oe=be*_e,Ge=ve==="aurora"?_e:0,Pe=Se(G*Wt/360),We=l.value=Ke((.08-Pe)*2.3),Ye=o.value=Ke(1-qe(Pe-.08)*2.1),pt=G*Wt/360,ie=v.solar.value.set(.47-.38*me(pt),.41*Pe+.044,-.88).normalize(),$=v.luna.value.set(-.36+.4*me(pt),-.42*Pe+.03,-.9).normalize();s.intensity=(2.32-We*1.16)*(1-Oe*.61),s.color.copy(g).lerp(w,Ye).lerp(p,We),r.intensity=1.91-.97*We-.31*Ye,r.color.setHex(16776703).lerp(p,We).lerp(cn(Te),_e*.25),t.fog.color.copy(h).lerp(cn(Te),_e).lerp(u,Ye*.91).lerp(m,We*.94),t.fog.density=no.clear[4]+(Ue-no.clear[4])*_e;let J=le||Ne,Q=J?Jn(J,pe-J.x,Y-J.y):Yr,ce=le?1:1-Ke(xe/650),de=Q.dark*ce,Me=Q.magic*ce,Fe=Q.power*ce;a.position.set(pe,re+6,Y),a.intensity=(3+41*We)*de,c(G,le,pe,re,Y,Q,ce),v.gloom.value=de,v.spell.value=Me,v.joy.value=Q.play*ce,v.ember.value=Q.red*ce,v.realmSky.value.copy(Q.sky).lerp(cn(9413557),st?.45:0).multiplyScalar(1-.83*We).convertLinearToSRGB(),(st?t.fog.color.lerp(x.copy(Q.fog).lerp(cn(11451590),.5),Fe*.72):t.fog.color.lerp(Q.fog,Fe*.89)).multiplyScalar(1-Fe*.66*We),t.fog.density+=Q.mist*ce,s.intensity*=1-.63*de+.17*Me,s.color.lerp(Q.glow,Fe*.31),r.color.lerp(Q.fog,Fe*.48),r.intensity*=1-.41*de+.15*Me,v.horizonTint.value.copy(t.fog.color).convertLinearToSRGB(),v.zenith.value.copy(cn(Le)).multiplyScalar(1-We*.92).convertLinearToSRGB(),v.fogfall.value=t.fog.density,v.veil.value=_e*ot,v.storm.value=Oe,v.t.value=G,v.curtain.value=Ge*(.56+.44*We),v.bow.value=(1-de)*(ve==="bloom"||ve==="rain"?_e:0)*(1-We),f.value=J?.alien?ce:0,f.value&&(tu(J.alien,ce,t,r,s,v,We),v.horizonTint.value.copy(t.fog.color).convertLinearToSRGB(),v.fogfall.value=t.fog.density),R(G,Oe),b(pe,Y),io.value.y=-1e4,B(G,le,pe,Y,N.mode,io.value),q.visitor=A.update(G,le,pe,Y,N.mode),O(G,le,pe,re,Y),P(G,le,pe,Y),q.action=U(G,le,pe,Y);for(let lt of D.values())lt.fleet.forEach((_t,Zt)=>_t.position.y=.26*me(G*1.6+Zt*2));Z(G,le,pe,Y,Q,N.mode),W(G,le,pe,Y,We,dir,xe);for(let lt of D.values())for(let _t of lt.rotors)_t.rotation.z=G*.44;_.position.set(pe,0,Y),T.position.set(pe,re,Y),L.position.set(pe,Gt(re+40,le?.type==="sky"?525:154)+me(G*.3)*6,Y),F.visible=!!le&&["spore","sakura","town"].includes(le.type),F.visible&&F.position.set(le.x+me(G*.13)*21,23+me(G*.31)*7,le.y+Se(G*.11)*19),L.visible=le?.type==="sky"||ve==="bloom"&&_e>.45,s.target.position.set(pe,re,Y),s.position.copy(ie).lerp($,We),s.position.y=Gt(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let lt=0;lt<V.length;lt++){let _t=V[lt],Zt=G*.11+lt*.74;_t.position.set(pe+me(Zt)*(90+12*lt),38+re+me(lt*5)*12,Y+Se(Zt)*131),_t.rotation.y=Zt,_t.children[0].rotation.z=me(G*4+lt)*.4,_t.children[1].rotation.z=-_t.children[0].rotation.z}so.value=G,I.group.userData.tick(G,walking,gait),k.userData.tick(G,walking),(walking||dir===-fn/2)&&(K=fn/2-dir),I.group.visible=!!le&&!we,k.visible=!le&&!we,I.group.position.set(pe,re+(walking?.19*qe(me(gait)):0),Y),I.group.rotation.y=K;for(let lt=0;lt<2;lt++){let _t=walking?me(gait+lt*fn):0;I.legs[lt].rotation.x=_t*.69,I.arms[lt].rotation.x=-_t*.52}let Ie=me(pe*.086+Y*.044+G*1.45)+.57*Se(pe*.14-Y*.094-G*1.93);k.position.set(pe,.16+Ie*(.26+.23*Oe),Y),k.rotation.set(.03*me(G),K,.055*me(1.5*G),"YXZ");let Ce=(le?25:42)/zoom,ze=le?5.5:9;if(M.visible=walking&&!le,M.visible){M.position.set(pe,0,Y),M.rotation.y=K;let lt=E.attributes.position;for(let _t=0;_t<120;_t++){let Zt=(y[_t*3+2]+G*1.3)%1;lt.setXYZ(_t,y[_t*3]*(1+Zt*1.9),.15+y[_t*3+1]*(1-Zt),-3-23*Zt)}lt.needsUpdate=!0}if(we)n.position.set(pe,re+ze,Y),n.lookAt(pe+me(ye),re+ze+Math.tan(.28-ge),Y-Se(ye));else{let lt=pe-me(ye)*Ce*Se(ge),_t=Y+Se(ye)*Ce*Se(ge),Zt=islandAt(lt,_t);n.position.set(lt,Gt(re+ze+me(ge)*Ce,2+Ca(Zt,lt,_t)),_t),n.lookAt(pe,re+ze+Ce*.173,Y)}Ia.value.set(pe,re+3,Y),d();let $e=ae-H;H=ae,$e>0&&$e<2e3&&(ne+=$e,++j===25&&(N.mode!=="ultra"&&ne/25>32&&te>.77&&(te*=.83,e.setPixelRatio(te)),ne=j=0))}return q.grade=(ae,le,ye,ge,we)=>Math.abs(Ca(ae,le+ge*10,ye+we*10)-Ca(ae,le,ye))*.1,q.landAt=ae=>{let le=islandAt(ae.x,ae.y);if(!le)return;b(ae.x,ae.y,!0);let ye=D.get(le).blocks.slice();if(le.type==="ridge"){for(let[we,pe]of D)if(we!==le&&we.type==="ridge")for(let[Y,G,re]of pe.blocks)ye.push([Y+we.x-le.x,G+we.y-le.y,re])}let ge=(we,pe)=>!ye.some(([Y,G,re])=>(we-le.x-Y)**2+(pe-le.y-G)**2<re*re);if(!ge(ae.x,ae.y))for(let we=3;we<Gt(le.w,le.h);we+=3)for(let pe=0;pe<36;pe++){let Y=ae.x+me(pe*Wt/36)*we,G=ae.y+Se(pe*Wt/36)*we;if(ge(Y,G)&&islandAt(Y,G)===le){ae.x=Y,ae.y=G;return}}},q.blocked=(ae,le)=>{let ye=islandAt(ae,le),ge=D.get(ye);if(!ge)return!1;function we(pe,Y){return Y.blocks.some(([G,re,ve])=>{let _e=pe.x+G,xe=pe.y+re,Ne=(ae-_e)**2+(le-xe)**2;return Ne<ve*ve&&Ne<(player.x-_e)**2+(player.y-xe)**2})}if(we(ye,ge))return!0;if(ye.type==="ridge"){for(let[pe,Y]of D)if(pe!==ye&&pe.type==="ridge"&&we(pe,Y))return!0}return!1},q.legend=Sa,q.sightings=O.sites,q.quality=ae=>{if(!["lite","balanced","ultra"].includes(ae)||ae===N.mode)return;N.mode=ae,ne=j=0,Zl.value=ae==="lite"?0:1;let le=ae==="ultra"?2048:ae==="lite"?512:1024;s.shadow.mapSize.set(le,le),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),e.shadowMap.enabled=ae!=="lite",fe(),b(player.x,player.y,!0)},q.operate=U.activate,q.skySpecies=rf,q.visitors=A,q.population=ae=>[yu(ae),Sa(ae)].filter(Boolean).join(" \xB7 "),q.realm=Jn,q.routeNames=fu,q};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
