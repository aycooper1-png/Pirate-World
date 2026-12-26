/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var ap=0,Au=1,cp=2;var fl=1,lh=2,ks=3,lr=0,Xn=1,en=2,ar=0,Eo=1,jc=2,Cu=3,Ru=4,lp=5,Br=100,fp=101,hp=102,up=103,dp=104,pp=200,mp=201,gp=202,xp=203,W1=204,X1=205,vp=206,yp=207,bp=208,_p=209,Mp=210,wp=211,Sp=212,Tp=213,Ep=214,q1=0,j1=1,Y1=2,Po=3,Z1=4,J1=5,$1=6,Q1=7,fh=0,Ap=1,Cp=2,cr=0,Rp=1,Pp=2,Ip=3,Lp=4,Dp=5,kp=6,Up=7,Pu="attached",Np="detached",X0=300,Io=301,Lo=302,K1=303,tf=304,hl=306,Vi=1e3,Gr=1001,ef=1002,Pi=1003,zp=1004;var dc=1005;var xi=1006,l1=1007;var Ri=1008;var Fs=1009,q0=1010,j0=1011,Fa=1012,hh=1013,is=1014,ns=1015,Ga=1016,uh=1017,dh=1018,Do=1020,Y0=35902,Z0=1021,J0=1022,Bi=1023,$0=1024,Q0=1025,Ao=1026,ko=1027,ph=1028,mh=1029,K0=1030,gh=1031;var xh=1033,Hc=33776,Gc=33777,Wc=33778,Xc=33779,nf=35840,sf=35841,rf=35842,of=35843,af=36196,cf=37492,lf=37496,ff=37808,hf=37809,uf=37810,df=37811,pf=37812,mf=37813,gf=37814,xf=37815,vf=37816,yf=37817,bf=37818,_f=37819,Mf=37820,wf=37821,qc=36492,Sf=36494,Tf=36495,td=36283,Ef=36284,Af=36285,Cf=36286;var Yc=2300,Rf=2301,f1=2302,Iu=2400,Lu=2401,Du=2402;var Fp=3200,Op=3201;var vh=0,Bp=1,or="",In="srgb",qo="srgb-linear",ul="linear",Fe="srgb";var lo=7680;var ku=519,Vp=512,Hp=513,Gp=514,ed=515,Wp=516,Xp=517,qp=518,jp=519,Uu=35044;var Nu="300 es",Ns=2e3,Zc=2001,fr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var h1=Math.PI/180,Pf=180/Math.PI;function jo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function mi(i,t,e){return Math.max(t,Math.min(e,i))}function Yp(i,t){return(i%t+t)%t}function u1(i,t,e){return(1-e)*i+e*t}function Ea(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],p=n[5],d=n[8],g=s[0],x=s[3],m=s[6],y=s[1],_=s[4],v=s[7],S=s[2],b=s[5],T=s[8];return r[0]=o*g+a*y+l*S,r[3]=o*x+a*_+l*b,r[6]=o*m+a*v+l*T,r[1]=c*g+f*y+u*S,r[4]=c*x+f*_+u*b,r[7]=c*m+f*v+u*T,r[2]=h*g+p*y+d*S,r[5]=h*x+p*_+d*b,r[8]=h*m+p*v+d*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*r,p=c*r-o*l,d=e*u+n*h+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=u*g,t[1]=(s*c-f*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(f*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(d1.makeScale(t,e)),this}rotate(t){return this.premultiply(d1.makeRotation(-t)),this}translate(t,e){return this.premultiply(d1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},d1=new ue;function nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Jc("canvas");return i.style.display="block",i}var zu={};function Ua(i){i in zu||(zu[i]=!0,console.warn(i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $p(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Fe&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Fe&&(i.r=Co(i.r),i.g=Co(i.g),i.b=Co(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===or?ul:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fu=[.64,.33,.3,.6,.15,.06],Ou=[.2126,.7152,.0722],Bu=[.3127,.329],Vu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[qo]:{primaries:Fu,whitePoint:Bu,transfer:ul,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:Ou,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:Fu,whitePoint:Bu,transfer:Fe,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:Ou,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});var fo,If=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fo===void 0&&(fo=Jc("canvas")),fo.width=t.width,fo.height=t.height;let n=fo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,$c=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=jo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(p1(s[o].image)):r.push(p1(s[o]))}else r=p1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function p1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?If.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t3=0,qn=class i extends fr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gr,s=Gr,r=xi,o=Ri,a=Bi,l=Fs,c=i.DEFAULT_ANISOTROPY,f=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=jo(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==X0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Gr:t.x=t.x<0?0:1;break;case ef:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Gr:t.y=t.y<0?0:1;break;case ef:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=X0;qn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],d=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(d-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(d+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(p+1)/2,S=(m+1)/2,b=(f+h)/4,T=(u+g)/4,A=(d+x)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=T/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-d)*(x-d)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(x-d)/y,this.y=(u-g)/y,this.z=(h-f)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lf=class extends fr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $c(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Lf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Df=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[o+0],p=r[o+1],d=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=d,t[e+3]=g;return}if(u!==g||l!==h||c!==p||f!==d){let x=1-a,m=l*h+c*p+f*d+u*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),b=Math.atan2(S,m*y);x=Math.sin(x*b)/S,a=Math.sin(a*b)/S}let v=a*y;if(l=l*x+h*v,c=c*x+p*v,f=f*x+d*v,u=u*x+g*v,x===1-a){let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o],h=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+f*u+l*p-c*h,t[e+1]=l*d+f*h+c*u-a*p,t[e+2]=c*d+f*p+a*h-l*u,t[e+3]=f*d-a*u-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),h=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=h*f*u+c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u-h*p*d;break;case"YXZ":this._x=h*f*u+c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u+h*p*d;break;case"ZXY":this._x=h*f*u-c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u-h*p*d;break;case"ZYX":this._x=h*f*u-c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u+h*p*d;break;case"YZX":this._x=h*f*u+c*p*d,this._y=c*p*u+h*f*d,this._z=c*f*d-h*p*u,this._w=c*f*u-h*p*d;break;case"XZY":this._x=h*f*u-c*p*d,this._y=c*p*u-h*f*d,this._z=c*f*d+h*p*u,this._w=c*f*u+h*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),u=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return m1.copy(this).projectOnVector(t),this.sub(m1)}reflect(t){return this.sub(m1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},m1=new st,Gu=new ye,xs=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),mc.subVectors(this.max,Aa),ho.subVectors(t.a,Aa),uo.subVectors(t.b,Aa),po.subVectors(t.c,Aa),tr.subVectors(uo,ho),er.subVectors(po,uo),Dr.subVectors(ho,po);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Dr.z,Dr.y,tr.z,0,-tr.x,er.z,0,-er.x,Dr.z,0,-Dr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Dr.y,Dr.x,0];return!g1(e,ho,uo,po,mc)||(e=[1,0,0,0,1,0,0,0,1],!g1(e,ho,uo,po,mc))?!1:(gc.crossVectors(tr,er),e=[gc.x,gc.y,gc.z],g1(e,ho,uo,po,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rs=[new st,new st,new st,new st,new st,new st,new st,new st],Ki=new st,pc=new xs,ho=new st,uo=new st,po=new st,tr=new st,er=new st,Dr=new st,Aa=new st,mc=new st,gc=new st,kr=new st;function g1(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){kr.fromArray(i,r);let a=s.x*Math.abs(kr.x)+s.y*Math.abs(kr.y)+s.z*Math.abs(kr.z),l=t.dot(kr),c=e.dot(kr),f=n.dot(kr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var e3=new xs,Ca=new st,x1=new st,ss=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e3.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(x1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(x1)),this.expandByPoint(Ca.copy(t.center).sub(x1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ps=new st,v1=new st,xc=new st,nr=new st,y1=new st,vc=new st,b1=new st,No=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ps.copy(this.origin).addScaledVector(this.direction,e),Ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){v1.copy(t).add(e).multiplyScalar(.5),xc.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(v1);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xc),a=nr.dot(this.direction),l=-nr.dot(xc),c=nr.lengthSq(),f=Math.abs(1-o*o),u,h,p,d;if(f>0)if(u=o*l-a,h=o*a-l,d=r*f,u>=0)if(h>=-d)if(h<=d){let g=1/f;u*=g,h*=g,p=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h<=-d?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=d?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(v1).addScaledVector(xc,h),p}intersectSphere(t,e){Ps.subVectors(t.center,this.origin);let n=Ps.dot(this.direction),s=Ps.dot(Ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ps)!==null}intersectTriangle(t,e,n,s,r){y1.subVectors(e,t),vc.subVectors(n,t),b1.crossVectors(y1,vc);let o=this.direction.dot(b1),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);let l=a*this.direction.dot(vc.crossVectors(nr,vc));if(l<0)return null;let c=a*this.direction.dot(y1.cross(nr));if(c<0||l+c>o)return null;let f=-a*nr.dot(b1);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,a,l,c,f,u,h,p,d,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,u,h,p,d,g,x)}set(t,e,n,s,r,o,a,l,c,f,u,h,p,d,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=p,m[7]=d,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mo.setFromMatrixColumn(t,0).length(),r=1/mo.setFromMatrixColumn(t,1).length(),o=1/mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*f,p=o*u,d=a*f,g=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,p=l*u,d=c*f,g=c*u;e[0]=h+g*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=p*a-d,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,p=l*u,d=c*f,g=c*u;e[0]=h-g*a,e[4]=-o*u,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*f,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,p=o*u,d=a*f,g=a*u;e[0]=l*f,e[4]=d*c-p,e[8]=h*c+g,e[1]=l*u,e[5]=g*c+h,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*f,e[4]=g-h*u,e[8]=d*u+p,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=p*u+d,e[10]=h-g*u}else if(t.order==="XZY"){let h=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+g,e[5]=o*f,e[9]=p*u-d,e[2]=d*u-p,e[6]=a*f,e[10]=g*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n3,t,i3)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),ir.crossVectors(n,Ai),ir.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),ir.crossVectors(n,Ai)),ir.normalize(),yc.crossVectors(Ai,ir),s[0]=ir.x,s[4]=yc.x,s[8]=Ai.x,s[1]=ir.y,s[5]=yc.y,s[9]=Ai.y,s[2]=ir.z,s[6]=yc.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],p=n[13],d=n[2],g=n[6],x=n[10],m=n[14],y=n[3],_=n[7],v=n[11],S=n[15],b=s[0],T=s[4],A=s[8],w=s[12],E=s[1],I=s[5],H=s[9],M=s[13],P=s[2],D=s[6],z=s[10],V=s[14],N=s[3],k=s[7],R=s[11],O=s[15];return r[0]=o*b+a*E+l*P+c*N,r[4]=o*T+a*I+l*D+c*k,r[8]=o*A+a*H+l*z+c*R,r[12]=o*w+a*M+l*V+c*O,r[1]=f*b+u*E+h*P+p*N,r[5]=f*T+u*I+h*D+p*k,r[9]=f*A+u*H+h*z+p*R,r[13]=f*w+u*M+h*V+p*O,r[2]=d*b+g*E+x*P+m*N,r[6]=d*T+g*I+x*D+m*k,r[10]=d*A+g*H+x*z+m*R,r[14]=d*w+g*M+x*V+m*O,r[3]=y*b+_*E+v*P+S*N,r[7]=y*T+_*I+v*D+S*k,r[11]=y*A+_*H+v*z+S*R,r[15]=y*w+_*M+v*V+S*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],p=t[14],d=t[3],g=t[7],x=t[11],m=t[15];return d*(+r*l*u-s*c*u-r*a*h+n*c*h+s*a*p-n*l*p)+g*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*f-r*l*f)+x*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*f-n*c*f)+m*(-s*a*f-e*l*u+e*a*h+s*o*u-n*o*h+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],p=t[11],d=t[12],g=t[13],x=t[14],m=t[15],y=u*x*c-g*h*c+g*l*p-a*x*p-u*l*m+a*h*m,_=d*h*c-f*x*c-d*l*p+o*x*p+f*l*m-o*h*m,v=f*g*c-d*u*c+d*a*p-o*g*p-f*a*m+o*u*m,S=d*u*l-f*g*l-d*a*h+o*g*h+f*a*x-o*u*x,b=e*y+n*_+s*v+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=y*T,t[1]=(g*h*r-u*x*r-g*s*p+n*x*p+u*s*m-n*h*m)*T,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*m+n*l*m)*T,t[3]=(u*l*r-a*h*r-u*s*c+n*h*c+a*s*p-n*l*p)*T,t[4]=_*T,t[5]=(f*x*r-d*h*r+d*s*p-e*x*p-f*s*m+e*h*m)*T,t[6]=(d*l*r-o*x*r-d*s*c+e*x*c+o*s*m-e*l*m)*T,t[7]=(o*h*r-f*l*r+f*s*c-e*h*c-o*s*p+e*l*p)*T,t[8]=v*T,t[9]=(d*u*r-f*g*r-d*n*p+e*g*p+f*n*m-e*u*m)*T,t[10]=(o*g*r-d*a*r+d*n*c-e*g*c-o*n*m+e*a*m)*T,t[11]=(f*a*r-o*u*r-f*n*c+e*u*c+o*n*p-e*a*p)*T,t[12]=S*T,t[13]=(f*g*s-d*u*s+d*n*h-e*g*h-f*n*x+e*u*x)*T,t[14]=(d*a*s-o*g*s-d*n*l+e*g*l+o*n*x-e*a*x)*T,t[15]=(o*u*s-f*a*s+f*n*l-e*u*l-o*n*h+e*a*h)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,u=a+a,h=r*c,p=r*f,d=r*u,g=o*f,x=o*u,m=a*u,y=l*c,_=l*f,v=l*u,S=n.x,b=n.y,T=n.z;return s[0]=(1-(g+m))*S,s[1]=(p+v)*S,s[2]=(d-_)*S,s[3]=0,s[4]=(p-v)*b,s[5]=(1-(h+m))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(d+_)*T,s[9]=(x-y)*T,s[10]=(1-(h+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mo.set(s[0],s[1],s[2]).length(),o=mo.set(s[4],s[5],s[6]).length(),a=mo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ts.copy(this);let c=1/r,f=1/o,u=1/a;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=f,ts.elements[5]*=f,ts.elements[6]*=f,ts.elements[8]*=u,ts.elements[9]*=u,ts.elements[10]*=u,e.setFromRotationMatrix(ts),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ns){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),p,d;if(a===Ns)p=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===Zc)p=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ns){let l=this.elements,c=1/(e-t),f=1/(n-s),u=1/(o-r),h=(e+t)*c,p=(n+s)*f,d,g;if(a===Ns)d=(o+r)*u,g=-2*u;else if(a===Zc)d=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mo=new st,ts=new ve,n3=new st(0,0,0),i3=new st(1,1,1),ir=new st,yc=new st,Ai=new st,Wu=new ve,Xu=new ye,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(mi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Qc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s3=0,qu=new st,go=new ye,Is=new ve,bc=new st,Ra=new st,r3=new st,o3=new ye,ju=new st(1,0,0),Yu=new st(0,1,0),Zu=new st(0,0,1),Ju={type:"added"},a3={type:"removed"},xo={type:"childadded",child:null},_1={type:"childremoved",child:null},hn=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s3++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new ln,n=new ye,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ue}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.multiply(go),this}rotateOnWorldAxis(t,e){return go.setFromAxisAngle(t,e),this.quaternion.premultiply(go),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(Ra,bc,this.up):Is.lookAt(bc,Ra,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),go.setFromRotationMatrix(Is),this.quaternion.premultiply(go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),xo.child=t,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a3),_1.child=t,this.dispatchEvent(_1),_1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,r3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,o3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new st(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=new st,Ls=new st,M1=new st,Ds=new st,vo=new st,yo=new st,$u=new st,w1=new st,S1=new st,T1=new st,E1=new Ie,A1=new Ie,C1=new Ie,Vr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),es.subVectors(t,e),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){es.subVectors(s,e),Ls.subVectors(n,e),M1.subVectors(t,e);let o=es.dot(es),a=es.dot(Ls),l=es.dot(M1),c=Ls.dot(Ls),f=Ls.dot(M1),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(c*l-a*f)*h,d=(o*f-a*l)*h;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return E1.setScalar(0),A1.setScalar(0),C1.setScalar(0),E1.fromBufferAttribute(t,e),A1.fromBufferAttribute(t,n),C1.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(E1,r.x),o.addScaledVector(A1,r.y),o.addScaledVector(C1,r.z),o}static isFrontFacing(t,e,n,s){return es.subVectors(n,e),Ls.subVectors(t,e),es.cross(Ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return es.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),es.cross(Ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vo.subVectors(s,n),yo.subVectors(r,n),w1.subVectors(t,n);let l=vo.dot(w1),c=yo.dot(w1);if(l<=0&&c<=0)return e.copy(n);S1.subVectors(t,s);let f=vo.dot(S1),u=yo.dot(S1);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(vo,o);T1.subVectors(t,r);let p=vo.dot(T1),d=yo.dot(T1);if(d>=0&&p<=d)return e.copy(r);let g=p*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(yo,a);let x=f*d-p*u;if(x<=0&&u-f>=0&&p-d>=0)return $u.subVectors(r,s),a=(u-f)/(u-f+(p-d)),e.copy(s).addScaledVector($u,a);let m=1/(x+g+h);return o=g*m,a=h*m,e.copy(n).addScaledVector(vo,o).addScaledVector(yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},_c={h:0,s:0,l:0};function R1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Yp(t,1),e=mi(e,0,1),n=mi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=R1(o,r,t+1/3),this.g=R1(o,r,t),this.b=R1(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return we.fromWorkingColorSpace(Gn.copy(this),t),Math.round(mi(Gn.r*255,0,255))*65536+Math.round(mi(Gn.g*255,0,255))*256+Math.round(mi(Gn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=In){we.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(_c);let n=u1(sr.h,_c.h,e),s=u1(sr.s,_c.s,e),r=u1(sr.l,_c.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new At;At.NAMES=id;var c3=0,vs=class extends fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c3++}),this.uuid=jo(),this.name="",this.blending=Eo,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=W1,this.blendDst=X1,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Eo&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==W1&&(n.blendSrc=this.blendSrc),this.blendDst!==X1&&(n.blendDst=this.blendDst),this.blendEquation!==Br&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new st,Mc=new ne,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mc.fromBufferAttribute(this,e),Mc.applyMatrix3(t),this.setXY(e,Mc.x,Mc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ea(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ea(e,this.array)),e}setX(t,e){return this.normalized&&(e=pi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ea(e,this.array)),e}setY(t,e){return this.normalized&&(e=pi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ea(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ea(e,this.array)),e}setW(t,e){return this.normalized&&(e=pi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pi(e,this.array),n=pi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pi(e,this.array),n=pi(n,this.array),s=pi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pi(e,this.array),n=pi(n,this.array),s=pi(s,this.array),r=pi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uu&&(t.usage=this.usage),t}};var hr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kc=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},l3=0,Oi=new ve,P1=new hn,bo=new st,Ci=new xs,Pa=new xs,Pn=new st,Ae=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l3++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?Kc:hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,n){return Oi.makeTranslation(t,e,n),this.applyMatrix4(Oi),this}scale(t,e,n){return Oi.makeScale(t,e,n),this.applyMatrix4(Oi),this}lookAt(t){return P1.lookAt(t),P1.updateMatrix(),this.applyMatrix4(P1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(Ci.min,Pa.min),Ci.expandByPoint(Pn),Pn.addVectors(Ci.max,Pa.max),Ci.expandByPoint(Pn)):(Ci.expandByPoint(Pa.min),Ci.expandByPoint(Pa.max))}Ci.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Pn.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),Pn.add(bo)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new st,l[A]=new st;let c=new st,f=new st,u=new st,h=new ne,p=new ne,d=new ne,g=new st,x=new st;function m(A,w,E){c.fromBufferAttribute(n,A),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),h.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),d.fromBufferAttribute(r,E),f.sub(c),u.sub(c),p.sub(h),d.sub(h);let I=1/(p.x*d.y-d.x*p.y);isFinite(I)&&(g.copy(f).multiplyScalar(d.y).addScaledVector(u,-p.y).multiplyScalar(I),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-d.x).multiplyScalar(I),a[A].add(g),a[w].add(g),a[E].add(g),l[A].add(x),l[w].add(x),l[E].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){let E=y[A],I=E.start,H=E.count;for(let M=I,P=I+H;M<P;M+=3)m(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let _=new st,v=new st,S=new st,b=new st;function T(A){S.fromBufferAttribute(s,A),b.copy(S);let w=a[A];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(b,w);let I=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,w=y.length;A<w;++A){let E=y[A],I=E.start,H=E.count;for(let M=I,P=I+H;M<P;M+=3)T(t.getX(M+0)),T(t.getX(M+1)),T(t.getX(M+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new st,r=new st,o=new st,a=new st,l=new st,c=new st,f=new st,u=new st;if(t)for(let h=0,p=t.count;h<p;h+=3){let d=t.getX(h+0),g=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),p=0,d=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*f;for(let m=0;m<f;m++)h[d++]=c[p++]}return new Ke(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],p=t(h,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new ve,Ur=new No,wc=new ss,Ku=new st,Sc=new st,Tc=new st,Ec=new st,I1=new st,Ac=new st,t0=new st,Cc=new st,ae=class extends hn{constructor(t=new Ae,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],u=r[l];f!==0&&(I1.fromBufferAttribute(u,t),o?Ac.addScaledVector(I1,f):Ac.addScaledVector(I1.sub(e),f))}e.add(Ac)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(wc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(wc,Ku)===null||Ur.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[x.materialIndex],y=Math.max(x.start,p.start),_=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,S=_;v<S;v+=3){let b=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);s=Rc(this,m,t,n,c,f,u,b,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let y=a.getX(x),_=a.getX(x+1),v=a.getX(x+2);s=Rc(this,o,t,n,c,f,u,y,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[x.materialIndex],y=Math.max(x.start,p.start),_=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=y,S=_;v<S;v+=3){let b=v,T=v+1,A=v+2;s=Rc(this,m,t,n,c,f,u,b,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let y=x,_=x+1,v=x+2;s=Rc(this,o,t,n,c,f,u,y,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function f3(i,t,e,n,s,r,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===lr,a),l===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cc);return c<e.near||c>e.far?null:{distance:c,point:Cc.clone(),object:i}}function Rc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Sc),i.getVertexPosition(l,Tc),i.getVertexPosition(c,Ec);let f=f3(i,t,e,n,Sc,Tc,Ec,t0);if(f){let u=new st;Vr.getBarycoord(t0,Sc,Tc,Ec,u),s&&(f.uv=Vr.getInterpolatedAttribute(s,a,l,c,u,new ne)),r&&(f.uv1=Vr.getInterpolatedAttribute(r,a,l,c,u,new ne)),o&&(f.normal=Vr.getInterpolatedAttribute(o,a,l,c,u,new st),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new st,materialIndex:0};Vr.getNormal(Sc,Tc,Ec,h.normal),f.face=h,f.barycoord=u}return f}var Wr=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(u,2));function d(g,x,m,y,_,v,S,b,T,A,w){let E=v/T,I=S/A,H=v/2,M=S/2,P=b/2,D=T+1,z=A+1,V=0,N=0,k=new st;for(let R=0;R<z;R++){let O=R*I-M;for(let U=0;U<D;U++){let L=U*E-H;k[g]=L*y,k[x]=O*_,k[m]=P,c.push(k.x,k.y,k.z),k[g]=0,k[x]=0,k[m]=b>0?1:-1,f.push(k.x,k.y,k.z),u.push(U/T),u.push(1-R/A),V+=1}}for(let R=0;R<A;R++)for(let O=0;O<T;O++){let U=h+O+D*R,L=h+O+D*(R+1),C=h+(O+1)+D*(R+1),B=h+(O+1)+D*R;l.push(U,L,B),l.push(L,C,B),N+=6}a.addGroup(p,N,w),p+=N,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ii(i){let t={};for(let e=0;e<i.length;e++){let n=zo(i[e]);for(let s in n)t[s]=n[s]}return t}function h3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var u3={clone:zo,merge:ii},d3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d3,this.fragmentShader=p3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=h3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ur=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new st,e0=new ne,n0=new ne,Wn=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(h1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pf*2*Math.atan(Math.tan(h1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,e0,n0),e.subVectors(n0,e0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(h1*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_o=-90,Mo=1,kf=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(_o,Mo,t,e);s.layers=this.layers,this.add(s);let r=new Wn(_o,Mo,t,e);r.layers=this.layers,this.add(r);let o=new Wn(_o,Mo,t,e);o.layers=this.layers,this.add(o);let a=new Wn(_o,Mo,t,e);a.layers=this.layers,this.add(a);let l=new Wn(_o,Mo,t,e);l.layers=this.layers,this.add(l);let c=new Wn(_o,Mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,h,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},tl=class extends qn{constructor(t,e,n,s,r,o,a,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Io,super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uf=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ar});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=xi),new kf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},L1=new st,m3=new st,g3=new ue,Us=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=L1.subVectors(n,e).cross(m3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(L1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g3.getNormalMatrix(t),s=this.coplanarPoint(L1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nr=new ss,Pc=new st,Oa=class{constructor(t=new Us,e=new Us,n=new Us,s=new Us,r=new Us,o=new Us){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ns){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],u=s[6],h=s[7],p=s[8],d=s[9],g=s[10],x=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,x-p,v-m).normalize(),n[1].setComponents(l+r,h+c,x+p,v+m).normalize(),n[2].setComponents(l+o,h+f,x+d,v+y).normalize(),n[3].setComponents(l-o,h-f,x-d,v-y).normalize(),n[4].setComponents(l-a,h-u,x-g,v-_).normalize(),e===Ns)n[5].setComponents(l+a,h+u,x+g,v+_).normalize();else if(e===Zc)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){return Nr.center.set(0,0,0),Nr.radius=.7071067811865476,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pc.x=s.normal.x>0?t.max.x:t.min.x,Pc.y=s.normal.y>0?t.max.y:t.min.y,Pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x3(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((p,d)=>p.start-d.start);let h=0;for(let p=1;p<u.length;p++){let d=u[h],g=u[p];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++h,u[h]=g)}u.length=h+1;for(let p=0,d=u.length;p<d;p++){let g=u[p];i.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ys=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,u=t/a,h=e/l,p=[],d=[],g=[],x=[];for(let m=0;m<f;m++){let y=m*h-o;for(let _=0;_<c;_++){let v=_*u-r;d.push(v,-y,0),g.push(0,0,1),x.push(_/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;p.push(_,v,b),p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},v3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y3=`#ifdef USE_ALPHAHASH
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
#endif`,b3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S3=`#ifdef USE_AOMAP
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
#endif`,T3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E3=`#ifdef USE_BATCHING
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
#endif`,A3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I3=`#ifdef USE_IRIDESCENCE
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
#endif`,L3=`#ifdef USE_BUMPMAP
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
#endif`,D3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V3=`#define PI 3.141592653589793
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
} // validated`,H3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G3=`vec3 transformedNormal = objectNormal;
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
#endif`,W3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y3="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J3=`#ifdef USE_ENVMAP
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
#endif`,$3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q3=`#ifdef USE_ENVMAP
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
#endif`,K3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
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
#endif`,t4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n4=`float getShadowMask() {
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
}`,i4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s4=`#ifdef USE_SKINNING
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
#endif`,r4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o4=`#ifdef USE_SKINNING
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
#endif`,a4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h4=`#ifdef USE_TRANSMISSION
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
#endif`,u4=`#ifdef USE_TRANSMISSION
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
#endif`,d4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v4=`uniform sampler2D t2D;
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
}`,y4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w4=`#include <common>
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
}`,S4=`#if DEPTH_PACKING == 3200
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
}`,T4=`#define DISTANCE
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
}`,E4=`#define DISTANCE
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
}`,A4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R4=`uniform float scale;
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
}`,P4=`uniform vec3 diffuse;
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
}`,I4=`#include <common>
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
}`,L4=`uniform vec3 diffuse;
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
}`,D4=`#define LAMBERT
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
}`,k4=`#define LAMBERT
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
}`,U4=`#define MATCAP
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
}`,N4=`#define MATCAP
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
}`,z4=`#define NORMAL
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
}`,F4=`#define NORMAL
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
}`,O4=`#define PHONG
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
}`,B4=`#define PHONG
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
}`,V4=`#define STANDARD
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
}`,H4=`#define STANDARD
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
}`,G4=`#define TOON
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
}`,W4=`#define TOON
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
}`,X4=`uniform float size;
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
}`,q4=`uniform vec3 diffuse;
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
}`,j4=`#include <common>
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
}`,Y4=`uniform vec3 color;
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
}`,Z4=`uniform float rotation;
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
}`,J4=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:v3,alphahash_pars_fragment:y3,alphamap_fragment:b3,alphamap_pars_fragment:_3,alphatest_fragment:M3,alphatest_pars_fragment:w3,aomap_fragment:S3,aomap_pars_fragment:T3,batching_pars_vertex:E3,batching_vertex:A3,begin_vertex:C3,beginnormal_vertex:R3,bsdfs:P3,iridescence_fragment:I3,bumpmap_pars_fragment:L3,clipping_planes_fragment:D3,clipping_planes_pars_fragment:k3,clipping_planes_pars_vertex:U3,clipping_planes_vertex:N3,color_fragment:z3,color_pars_fragment:F3,color_pars_vertex:O3,color_vertex:B3,common:V3,cube_uv_reflection_fragment:H3,defaultnormal_vertex:G3,displacementmap_pars_vertex:W3,displacementmap_vertex:X3,emissivemap_fragment:q3,emissivemap_pars_fragment:j3,colorspace_fragment:Y3,colorspace_pars_fragment:Z3,envmap_fragment:J3,envmap_common_pars_fragment:$3,envmap_pars_fragment:Q3,envmap_pars_vertex:K3,envmap_physical_pars_fragment:fm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:ym,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:wm,map_fragment:Sm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Am,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:km,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:zm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:jm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:t4,shadowmap_vertex:e4,shadowmask_pars_fragment:n4,skinbase_vertex:i4,skinning_pars_vertex:s4,skinning_vertex:r4,skinnormal_vertex:o4,specularmap_fragment:a4,specularmap_pars_fragment:c4,tonemapping_fragment:l4,tonemapping_pars_fragment:f4,transmission_fragment:h4,transmission_pars_fragment:u4,uv_pars_fragment:d4,uv_pars_vertex:p4,uv_vertex:m4,worldpos_vertex:g4,background_vert:x4,background_frag:v4,backgroundCube_vert:y4,backgroundCube_frag:b4,cube_vert:_4,cube_frag:M4,depth_vert:w4,depth_frag:S4,distanceRGBA_vert:T4,distanceRGBA_frag:E4,equirect_vert:A4,equirect_frag:C4,linedashed_vert:R4,linedashed_frag:P4,meshbasic_vert:I4,meshbasic_frag:L4,meshlambert_vert:D4,meshlambert_frag:k4,meshmatcap_vert:U4,meshmatcap_frag:N4,meshnormal_vert:z4,meshnormal_frag:F4,meshphong_vert:O4,meshphong_frag:B4,meshphysical_vert:V4,meshphysical_frag:H4,meshtoon_vert:G4,meshtoon_frag:W4,points_vert:X4,points_frag:q4,shadow_vert:j4,shadow_frag:Y4,sprite_vert:Z4,sprite_frag:J4},Ot={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},gi={basic:{uniforms:ii([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ii([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new At(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ii([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ii([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ii([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new At(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ii([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ii([Ot.points,Ot.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ii([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ii([Ot.common,Ot.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ii([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ii([Ot.sprite,Ot.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ii([Ot.common,Ot.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ii([Ot.lights,Ot.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};gi.physical={uniforms:ii([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Ic={r:0,b:0,g:0},zr=new ln,$4=new ve;function Q4(i,t,e,n,s,r,o){let a=new At(0),l=r===!0?0:1,c,f,u=null,h=0,p=null;function d(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,v=d(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let v=d(_);v&&(v.isCubeTexture||v.mapping===hl)?(f===void 0&&(f=new ae(new Wr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:zo(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),zr.copy(_.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4($4.makeRotationFromEuler(zr)),f.material.toneMapped=we.getTransfer(v.colorSpace)!==Fe,(u!==v||h!==v.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,u=v,h=v.version,p=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ae(new ys(2,2),new Ln({name:"BackgroundMaterial",uniforms:zo(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=we.getTransfer(v.colorSpace)!==Fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Ic,sd(i)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:x}}function K4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(E,I,H,M,P){let D=!1,z=u(M,H,I);r!==z&&(r=z,c(r.object)),D=p(E,M,H,P),D&&d(E,M,H,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(E,I,H,M),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,I,H){let M=H.wireframe===!0,P=n[E.id];P===void 0&&(P={},n[E.id]=P);let D=P[I.id];D===void 0&&(D={},P[I.id]=D);let z=D[M];return z===void 0&&(z=h(l()),D[M]=z),z}function h(E){let I=[],H=[],M=[];for(let P=0;P<e;P++)I[P]=0,H[P]=0,M[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:M,object:E,attributes:{},index:null}}function p(E,I,H,M){let P=r.attributes,D=I.attributes,z=0,V=H.getAttributes();for(let N in V)if(V[N].location>=0){let R=P[N],O=D[N];if(O===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),R===void 0||R.attribute!==O||O&&R.data!==O.data)return!0;z++}return r.attributesNum!==z||r.index!==M}function d(E,I,H,M){let P={},D=I.attributes,z=0,V=H.getAttributes();for(let N in V)if(V[N].location>=0){let R=D[N];R===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(R=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(R=E.instanceColor));let O={};O.attribute=R,R&&R.data&&(O.data=R.data),P[N]=O,z++}r.attributes=P,r.attributesNum=z,r.index=M}function g(){let E=r.newAttributes;for(let I=0,H=E.length;I<H;I++)E[I]=0}function x(E){m(E,0)}function m(E,I){let H=r.newAttributes,M=r.enabledAttributes,P=r.attributeDivisors;H[E]=1,M[E]===0&&(i.enableVertexAttribArray(E),M[E]=1),P[E]!==I&&(i.vertexAttribDivisor(E,I),P[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let H=0,M=I.length;H<M;H++)I[H]!==E[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function _(E,I,H,M,P,D,z){z===!0?i.vertexAttribIPointer(E,I,H,P,D):i.vertexAttribPointer(E,I,H,M,P,D)}function v(E,I,H,M){g();let P=M.attributes,D=H.getAttributes(),z=I.defaultAttributeValues;for(let V in D){let N=D[V];if(N.location>=0){let k=P[V];if(k===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let R=k.normalized,O=k.itemSize,U=t.get(k);if(U===void 0)continue;let L=U.buffer,C=U.type,B=U.bytesPerElement,W=C===i.INT||C===i.UNSIGNED_INT||k.gpuType===hh;if(k.isInterleavedBufferAttribute){let Y=k.data,J=Y.stride,$=k.offset;if(Y.isInstancedInterleavedBuffer){for(let F=0;F<N.locationSize;F++)m(N.location+F,Y.meshPerAttribute);E.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let F=0;F<N.locationSize;F++)x(N.location+F);i.bindBuffer(i.ARRAY_BUFFER,L);for(let F=0;F<N.locationSize;F++)_(N.location+F,O/N.locationSize,C,R,J*B,($+O/N.locationSize*F)*B,W)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<N.locationSize;Y++)m(N.location+Y,k.meshPerAttribute);E.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<N.locationSize;Y++)x(N.location+Y);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Y=0;Y<N.locationSize;Y++)_(N.location+Y,O/N.locationSize,C,R,O*B,O/N.locationSize*Y*B,W)}}else if(z!==void 0){let R=z[V];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(N.location,R);break;case 3:i.vertexAttrib3fv(N.location,R);break;case 4:i.vertexAttrib4fv(N.location,R);break;default:i.vertexAttrib1fv(N.location,R)}}}}y()}function S(){A();for(let E in n){let I=n[E];for(let H in I){let M=I[H];for(let P in M)f(M[P].object),delete M[P];delete I[H]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let H in I){let M=I[H];for(let P in M)f(M[P].object),delete M[P];delete I[H]}delete n[E.id]}function T(E){for(let I in n){let H=n[I];if(H[E.id]===void 0)continue;let M=H[E.id];for(let P in M)f(M[P].object),delete M[P];delete H[E.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function t5(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),e.update(f,n,u))}function a(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let p=0;for(let d=0;d<u;d++)p+=f[d];e.update(p,n,1)}function l(c,f,u,h){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<c.length;d++)o(c[d],f[d],h[d]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=f[g]*h[g];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e5(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Bi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Ga&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ns&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function n5(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Us,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,p){let d=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!x)r?f(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=f(d,h,_,p);for(let S=0;S!==_;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,p,d){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,d!==!0||x===null){let m=p+g*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,v=p;_!==g;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function i5(i){let t=new WeakMap;function e(o,a){return a===K1?o.mapping=Io:a===tf&&(o.mapping=Lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===K1||a===tf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Uf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fo=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},To=4,i0=[.125,.215,.35,.446,.526,.582],Hr=20,D1=new Fo,s0=new At,k1=null,U1=0,N1=0,z1=!1,Or=(1+Math.sqrt(5))/2,wo=1/Or,r0=[new st(-Or,wo,0),new st(Or,wo,0),new st(-wo,0,Or),new st(wo,0,Or),new st(0,Or,-wo),new st(0,Or,wo),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){k1=this._renderer.getRenderTarget(),U1=this._renderer.getActiveCubeFace(),N1=this._renderer.getActiveMipmapLevel(),z1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(k1,U1,N1),this._renderer.xr.enabled=z1,t.scissorTest=!1,Lc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Io||t.mapping===Lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),k1=this._renderer.getRenderTarget(),U1=this._renderer.getActiveCubeFace(),N1=this._renderer.getActiveMipmapLevel(),z1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Ga,format:Bi,colorSpace:qo,depthBuffer:!1},s=o0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s5(r)),this._blurMaterial=r5(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,D1)}_sceneToCubeUV(t,e,n,s){let a=new Wn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(s0),f.toneMapping=cr,f.autoClear=!1;let p=new Li({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),d=new ae(new Wr,p),g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(s0),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Lc(s,y*_,m>2?_:0,_,_),f.setRenderTarget(s),g&&f.render(d,a),f.render(t,a)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Io||t.mapping===Lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Lc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,D1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=r0[(s-r-1)%r0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new ae(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hr-1),g=r/d,x=isFinite(r)?1+Math.floor(f*g):Hr;x>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Hr}`);let m=[],y=0;for(let T=0;T<Hr;++T){let A=T/g,w=Math.exp(-A*A/2);m.push(w),T===0?y+=w:T<x&&(y+=2*w)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;h.envMap.value=t.texture,h.samples.value=x,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-To?s-_+To:0),b=4*(this._cubeSize-v);Lc(e,S,b,3*v,2*v),l.setRenderTarget(e),l.render(u,D1)}};function s5(i){let t=[],e=[],n=[],s=i,r=i-To+1+i0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-To?l=i0[o-i+To-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,u=1+c,h=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,d=6,g=3,x=2,m=1,y=new Float32Array(g*d*p),_=new Float32Array(x*d*p),v=new Float32Array(m*d*p);for(let b=0;b<p;b++){let T=b%3*2/3-1,A=b>2?0:-1,w=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(w,g*d*b),_.set(h,x*d*b);let E=[b,b,b,b,b,b];v.set(E,m*d*b)}let S=new Ae;S.setAttribute("position",new Ke(y,g)),S.setAttribute("uv",new Ke(_,x)),S.setAttribute("faceIndex",new Ke(v,m)),t.push(S),s>To&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function o0(i,t,e){let n=new Ii(i,t,e);return n.texture.mapping=hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function r5(i,t,e){let n=new Float32Array(Hr),s=new st(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function a0(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function c0(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function o5(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===K1||l===tf,f=l===Io||l===Lo;if(c||f){let u=t.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new el(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||f&&p&&s(p)?(e===null&&(e=new el(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function a5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ua("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c5(i,t,e,n){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let d in h.attributes)t.remove(h.attributes[d]);for(let d in h.morphAttributes){let g=h.morphAttributes[d];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let d in p){let g=p[d];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let h=[],p=u.index,d=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],b=y[_+1],T=y[_+2];h.push(S,b,b,T,T,S)}}else if(d!==void 0){let y=d.array;g=d.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,b=_+1,T=_+2;h.push(S,b,b,T,T,S)}}else return;let x=new(nd(h)?Kc:hr)(h,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function f(u){let h=r.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function l5(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*o),e.update(p,n,1)}function c(h,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,h*o,d),e.update(p,n,d))}function f(h,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=p[m];e.update(x,n,1)}function u(h,p,d,g){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<h.length;m++)c(h[m]/o,p[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,g,0,d);let m=0;for(let y=0;y<d;y++)m+=p[y]*g[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function f5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h5(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),g===!0&&(_=3);let v=a.attributes.position.count*_,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*u),T=new Uo(b,v,S,u);T.type=ns,T.needsUpdate=!0;let A=_*4;for(let E=0;E<u;E++){let I=x[E],H=m[E],M=y[E],P=v*S*4*E;for(let D=0;D<I.count;D++){let z=D*A;p===!0&&(s.fromBufferAttribute(I,D),b[P+z+0]=s.x,b[P+z+1]=s.y,b[P+z+2]=s.z,b[P+z+3]=0),d===!0&&(s.fromBufferAttribute(H,D),b[P+z+4]=s.x,b[P+z+5]=s.y,b[P+z+6]=s.z,b[P+z+7]=0),g===!0&&(s.fromBufferAttribute(M,D),b[P+z+8]=s.x,b[P+z+9]=s.y,b[P+z+10]=s.z,b[P+z+11]=M.itemSize===4?s.w:1)}}h={count:u,texture:T,size:new ne(v,S)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function u5(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var dr=class extends qn{constructor(t,e,n,s,r,o,a,l,c,f=Ao){if(f!==Ao&&f!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Ao&&(n=is),n===void 0&&f===ko&&(n=Do),super(null,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pi,this.minFilter=l!==void 0?l:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},od=new qn,l0=new dr(1,1),ad=new Uo,cd=new Df,ld=new tl,f0=[],h0=[],u0=new Float32Array(16),d0=new Float32Array(9),p0=new Float32Array(4);function Yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=f0[s];if(r===void 0&&(r=new Float32Array(s),f0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dl(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function m5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function g5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function x5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;p0.set(n),i.uniformMatrix2fv(this.addr,!1,p0),wn(e,n)}}function v5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;d0.set(n),i.uniformMatrix3fv(this.addr,!1,d0),wn(e,n)}}function y5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),wn(e,n)}}function b5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function M5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function w5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function S5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function E5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function A5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function C5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(l0.compareFunction=ed,r=l0):r=od,e.setTexture2D(t||r,s)}function R5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function P5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ld,s)}function I5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function L5(i){switch(i){case 5126:return d5;case 35664:return p5;case 35665:return m5;case 35666:return g5;case 35674:return x5;case 35675:return v5;case 35676:return y5;case 5124:case 35670:return b5;case 35667:case 35671:return _5;case 35668:case 35672:return M5;case 35669:case 35673:return w5;case 5125:return S5;case 36294:return T5;case 36295:return E5;case 36296:return A5;case 35678:case 36198:case 36298:case 36306:case 35682:return C5;case 35679:case 36299:case 36307:return R5;case 35680:case 36300:case 36308:case 36293:return P5;case 36289:case 36303:case 36311:case 36292:return I5}}function D5(i,t){i.uniform1fv(this.addr,t)}function k5(i,t){let e=Yo(t,this.size,2);i.uniform2fv(this.addr,e)}function U5(i,t){let e=Yo(t,this.size,3);i.uniform3fv(this.addr,e)}function N5(i,t){let e=Yo(t,this.size,4);i.uniform4fv(this.addr,e)}function z5(i,t){let e=Yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F5(i,t){let e=Yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O5(i,t){let e=Yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function B5(i,t){i.uniform1iv(this.addr,t)}function V5(i,t){i.uniform2iv(this.addr,t)}function H5(i,t){i.uniform3iv(this.addr,t)}function G5(i,t){i.uniform4iv(this.addr,t)}function W5(i,t){i.uniform1uiv(this.addr,t)}function X5(i,t){i.uniform2uiv(this.addr,t)}function q5(i,t){i.uniform3uiv(this.addr,t)}function j5(i,t){i.uniform4uiv(this.addr,t)}function Y5(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function Z5(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function J5(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ld,r[o])}function $5(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function Q5(i){switch(i){case 5126:return D5;case 35664:return k5;case 35665:return U5;case 35666:return N5;case 35674:return z5;case 35675:return F5;case 35676:return O5;case 5124:case 35670:return B5;case 35667:case 35671:return V5;case 35668:case 35672:return H5;case 35669:case 35673:return G5;case 5125:return W5;case 36294:return X5;case 36295:return q5;case 36296:return j5;case 35678:case 36198:case 36298:case 36306:case 35682:return Y5;case 35679:case 36299:case 36307:return Z5;case 35680:case 36300:case 36308:case 36293:return J5;case 36289:case 36303:case 36311:case 36292:return $5}}var Nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L5(e.type)}},zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q5(e.type)}},Ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},F1=/(\w+)(\])?(\[|\.)?/g;function m0(i,t){i.seq.push(t),i.map[t.id]=t}function K5(i,t,e){let n=i.name,s=n.length;for(F1.lastIndex=0;;){let r=F1.exec(n),o=F1.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){m0(e,c===void 0?new Nf(a,i,t):new zf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ff(a),m0(e,u)),e=u}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K5(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function g0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tg=37297,eg=0;function ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var x0=new ue;function ig(i){we._getMatrix(x0,we.workingColorSpace,i);let t=`mat3( ${x0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case ul:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function v0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ng(i.getShaderSource(t),o)}else return s}function sg(i,t){let e=ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rg(i,t){let e;switch(t){case Rp:e="Linear";break;case Pp:e="Reinhard";break;case Ip:e="Cineon";break;case Lp:e="ACESFilmic";break;case kp:e="AgX";break;case Up:e="Neutral";break;case Dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new st;function og(){we.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Na(i){return i!==""}function y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function b0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(i){return i.replace(fg,ug)}var hg=new Map;function ug(i,t){let e=oe[t];if(e===void 0){let n=hg.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Of(e)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(dg,pg)}function pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ks&&(t="SHADOWMAP_TYPE_VSM"),t}function gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Io:case Lo:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Lo:t="ENVMAP_MODE_REFRACTION";break}return t}function vg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Cp:t="ENVMAP_BLENDING_ADD";break}return t}function yg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mg(e),c=gg(e),f=xg(e),u=vg(e),h=yg(e),p=ag(e),d=cg(r),g=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Na).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(x=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?oe.tonemapping_pars_fragment:"",e.toneMapping!==cr?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=Of(o),o=y0(o,e),o=b0(o,e),a=Of(a),a=y0(a,e),a=b0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+x+o,v=y+m+a,S=g0(s,s.VERTEX_SHADER,_),b=g0(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),M=s.getShaderInfoLog(S).trim(),P=s.getShaderInfoLog(b).trim(),D=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,b);else{let V=v0(s,S,"vertex"),N=v0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+V+`
`+N)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(M===""||P==="")&&(z=!1);z&&(I.diagnostics={runnable:D,programLog:H,vertexShader:{log:M,prefix:x},fragmentShader:{log:P,prefix:m}})}s.deleteShader(S),s.deleteShader(b),A=new Ro(s,g),w=lg(s,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,tg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}var _g=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vf(t),e.set(t,n)),n}},Vf=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function Mg(i,t,e,n,s,r,o){let a=new Qc,l=new Bf,c=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,E,I,H,M){let P=H.fog,D=M.geometry,z=w.isMeshStandardMaterial?H.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),N=V&&V.mapping===hl?V.image.height:null,k=d[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let R=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=R!==void 0?R.length:0,U=0;D.morphAttributes.position!==void 0&&(U=1),D.morphAttributes.normal!==void 0&&(U=2),D.morphAttributes.color!==void 0&&(U=3);let L,C,B,W;if(k){let Lt=gi[k];L=Lt.vertexShader,C=Lt.fragmentShader}else L=w.vertexShader,C=w.fragmentShader,l.update(w),B=l.getVertexShaderID(w),W=l.getFragmentShaderID(w);let Y=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),$=M.isInstancedMesh===!0,F=M.isBatchedMesh===!0,X=!!w.map,Q=!!w.matcap,j=!!V,G=!!w.aoMap,nt=!!w.lightMap,lt=!!w.bumpMap,ot=!!w.normalMap,tt=!!w.displacementMap,it=!!w.emissiveMap,ft=!!w.metalnessMap,Z=!!w.roughnessMap,q=w.anisotropy>0,at=w.clearcoat>0,ht=w.dispersion>0,dt=w.iridescence>0,ut=w.sheen>0,_t=w.transmission>0,bt=q&&!!w.anisotropyMap,Et=at&&!!w.clearcoatMap,gt=at&&!!w.clearcoatNormalMap,pt=at&&!!w.clearcoatRoughnessMap,Tt=dt&&!!w.iridescenceMap,It=dt&&!!w.iridescenceThicknessMap,Dt=ut&&!!w.sheenColorMap,Pt=ut&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,Ft=!!w.specularColorMap,Gt=!!w.specularIntensityMap,ct=_t&&!!w.transmissionMap,Mt=_t&&!!w.thicknessMap,K=!!w.gradientMap,rt=!!w.alphaMap,mt=w.alphaTest>0,yt=!!w.alphaHash,Ct=!!w.extensions,Nt=cr;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ht={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:L,fragmentShader:C,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:F,batchingColor:F&&M._colorsTexture!==null,instancing:$,instancingColor:$&&M.instanceColor!==null,instancingMorph:$&&M.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:qo,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:Q,envMap:j,envMapMode:j&&V.mapping,envMapCubeUVHeight:N,aoMap:G,lightMap:nt,bumpMap:lt,normalMap:ot,displacementMap:h&&tt,emissiveMap:it,normalMapObjectSpace:ot&&w.normalMapType===Bp,normalMapTangentSpace:ot&&w.normalMapType===vh,metalnessMap:ft,roughnessMap:Z,anisotropy:q,anisotropyMap:bt,clearcoat:at,clearcoatMap:Et,clearcoatNormalMap:gt,clearcoatRoughnessMap:pt,dispersion:ht,iridescence:dt,iridescenceMap:Tt,iridescenceThicknessMap:It,sheen:ut,sheenColorMap:Dt,sheenRoughnessMap:Pt,specularMap:Ut,specularColorMap:Ft,specularIntensityMap:Gt,transmission:_t,transmissionMap:ct,thicknessMap:Mt,gradientMap:K,opaque:w.transparent===!1&&w.blending===Eo&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:yt,combine:w.combine,mapUv:X&&g(w.map.channel),aoMapUv:G&&g(w.aoMap.channel),lightMapUv:nt&&g(w.lightMap.channel),bumpMapUv:lt&&g(w.bumpMap.channel),normalMapUv:ot&&g(w.normalMap.channel),displacementMapUv:tt&&g(w.displacementMap.channel),emissiveMapUv:it&&g(w.emissiveMap.channel),metalnessMapUv:ft&&g(w.metalnessMap.channel),roughnessMapUv:Z&&g(w.roughnessMap.channel),anisotropyMapUv:bt&&g(w.anisotropyMap.channel),clearcoatMapUv:Et&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(w.sheenRoughnessMap.channel),specularMapUv:Ut&&g(w.specularMap.channel),specularColorMapUv:Ft&&g(w.specularColorMap.channel),specularIntensityMapUv:Gt&&g(w.specularIntensityMap.channel),transmissionMapUv:ct&&g(w.transmissionMap.channel),thicknessMapUv:Mt&&g(w.thicknessMap.channel),alphaMapUv:rt&&g(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||q),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!D.attributes.uv&&(X||rt),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:M.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:U,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&we.getTransfer(w.map.colorSpace)===Fe,decodeVideoTextureEmissive:it&&w.emissiveMap.isVideoTexture===!0&&we.getTransfer(w.emissiveMap.colorSpace)===Fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===Xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)E.push(I),E.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(E,w),_(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function y(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let E=d[w.type],I;if(E){let H=gi[E];I=u3.clone(H.uniforms)}else I=w.uniforms;return I}function S(w,E){let I;for(let H=0,M=f.length;H<M;H++){let P=f[H];if(P.cacheKey===E){I=P,++I.usedTimes;break}}return I===void 0&&(I=new bg(i,E,w,r),f.push(I)),I}function b(w){if(--w.usedTimes===0){let E=f.indexOf(w);f[E]=f[f.length-1],f.pop(),w.destroy()}}function T(w){l.remove(w)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:f,dispose:A}}function wg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function w0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function S0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,h,p,d,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:p,groupOrder:d,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=p,m.groupOrder=d,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function a(u,h,p,d,g,x){let m=o(u,h,p,d,g,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,h,p,d,g,x){let m=o(u,h,p,d,g,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,h){e.length>1&&e.sort(u||Sg),n.length>1&&n.sort(h||w0),s.length>1&&s.sort(h||w0)}function f(){for(let u=t,h=i.length;u<h;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new S0,i.set(n,[o])):s>=r.length?(o=new S0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new st,color:new At};break;case"SpotLight":e={position:new st,direction:new st,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cg=0;function Rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i){let t=new Eg,e=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new st);let s=new st,r=new ve,o=new ve;function a(c){let f=0,u=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,d=0,g=0,x=0,m=0,y=0,_=0,v=0,S=0,b=0,T=0;c.sort(Rg);for(let w=0,E=c.length;w<E;w++){let I=c[w],H=I.color,M=I.intensity,P=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=H.r*M,u+=H.g*M,h+=H.b*M;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],M);T++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(H).multiplyScalar(M),z.distance=P,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[g]=z;let V=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[g]=V.matrix,I.castShadow){let N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=D,v++}g++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(H).multiplyScalar(M),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=z,x++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let V=I.shadow,N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[d]=N,n.pointShadowMap[d]=D,n.pointShadowMatrix[d]=I.shadow.matrix,_++}n.point[d]=z,d++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(M),z.groundColor.copy(I.groundColor).multiplyScalar(M),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==p||A.pointLength!==d||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=x,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,A.directionalLength=p,A.pointLength=d,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=T,n.version=Cg++)}function l(c,f){let u=0,h=0,p=0,d=0,g=0,x=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),d++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(x),h++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function T0(i){let t=new Pg(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new T0(i),t.set(s,[a])):r>=o.length?(a=new T0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hf=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gf=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Lg=`void main() {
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
}`;function kg(i,t,e){let n=new Oa,s=new ne,r=new ne,o=new Ie,a=new Hf({depthPacking:Op}),l=new Gf,c={},f=e.maxTextureSize,u={[lr]:Xn,[Xn]:lr,[en]:en},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ae;d.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ae(d,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let m=this.type;this.render=function(b,T,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ar),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let M=m!==ks&&this.type===ks,P=m===ks&&this.type!==ks;for(let D=0,z=b.length;D<z;D++){let V=b[D],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||M===!0||P===!0){let O=this.type!==ks?{minFilter:Pi,magFilter:Pi}:{};N.map!==null&&N.map.dispose(),N.map=new Ii(s.x,s.y,O),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let R=N.getViewportCount();for(let O=0;O<R;O++){let U=N.getViewport(O);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),H.viewport(o),N.updateMatrices(V,O),n=N.getFrustum(),v(T,A,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===ks&&y(N,A),N.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(w,E,I)};function y(b,T){let A=t.update(g);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ii(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,A,h,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,A,p,g,null)}function _(b,T,A,w){let E=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=E.uuid,M=T.uuid,P=c[H];P===void 0&&(P={},c[H]=P);let D=P[M];D===void 0&&(D=E.clone(),P[M]=D,T.addEventListener("dispose",S)),E=D}if(E.visible=T.visible,E.wireframe=T.wireframe,w===ks?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=i.properties.get(E);H.light=A}return E}function v(b,T,A,w,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ks)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let M=t.update(b),P=b.material;if(Array.isArray(P)){let D=M.groups;for(let z=0,V=D.length;z<V;z++){let N=D[z],k=P[N.materialIndex];if(k&&k.visible){let R=_(b,k,w,E);b.onBeforeShadow(i,b,T,A,M,R,N),i.renderBufferDirect(A,null,M,R,b,N),b.onAfterShadow(i,b,T,A,M,R,N)}}}else if(P.visible){let D=_(b,P,w,E);b.onBeforeShadow(i,b,T,A,M,D,null),i.renderBufferDirect(A,null,M,D,b,null),b.onAfterShadow(i,b,T,A,M,D,null)}}let H=b.children;for(let M=0,P=H.length;M<P;M++)v(H[M],T,A,w,E)}function S(b){b.target.removeEventListener("dispose",S);for(let A in c){let w=c[A],E=b.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Ug={[q1]:j1,[Y1]:$1,[Z1]:Q1,[Po]:J1,[j1]:q1,[$1]:Y1,[Q1]:Z1,[J1]:Po};function Ng(i,t){function e(){let ct=!1,Mt=new Ie,K=null,rt=new Ie(0,0,0,0);return{setMask:function(mt){K!==mt&&!ct&&(i.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){ct=mt},setClear:function(mt,yt,Ct,Nt,Ht){Ht===!0&&(mt*=Nt,yt*=Nt,Ct*=Nt),Mt.set(mt,yt,Ct,Nt),rt.equals(Mt)===!1&&(i.clearColor(mt,yt,Ct,Nt),rt.copy(Mt))},reset:function(){ct=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let ct=!1,Mt=!1,K=null,rt=null,mt=null;return{setReversed:function(yt){if(Mt!==yt){let Ct=t.get("EXT_clip_control");Mt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);let Nt=mt;mt=null,this.setClear(Nt)}Mt=yt},getReversed:function(){return Mt},setTest:function(yt){yt?Y(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(yt){K!==yt&&!ct&&(i.depthMask(yt),K=yt)},setFunc:function(yt){if(Mt&&(yt=Ug[yt]),rt!==yt){switch(yt){case q1:i.depthFunc(i.NEVER);break;case j1:i.depthFunc(i.ALWAYS);break;case Y1:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case Z1:i.depthFunc(i.EQUAL);break;case J1:i.depthFunc(i.GEQUAL);break;case $1:i.depthFunc(i.GREATER);break;case Q1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=yt}},setLocked:function(yt){ct=yt},setClear:function(yt){mt!==yt&&(Mt&&(yt=1-yt),i.clearDepth(yt),mt=yt)},reset:function(){ct=!1,K=null,rt=null,mt=null,Mt=!1}}}function s(){let ct=!1,Mt=null,K=null,rt=null,mt=null,yt=null,Ct=null,Nt=null,Ht=null;return{setTest:function(Lt){ct||(Lt?Y(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Lt){Mt!==Lt&&!ct&&(i.stencilMask(Lt),Mt=Lt)},setFunc:function(Lt,Xt,Wt){(K!==Lt||rt!==Xt||mt!==Wt)&&(i.stencilFunc(Lt,Xt,Wt),K=Lt,rt=Xt,mt=Wt)},setOp:function(Lt,Xt,Wt){(yt!==Lt||Ct!==Xt||Nt!==Wt)&&(i.stencilOp(Lt,Xt,Wt),yt=Lt,Ct=Xt,Nt=Wt)},setLocked:function(Lt){ct=Lt},setClear:function(Lt){Ht!==Lt&&(i.clearStencil(Lt),Ht=Lt)},reset:function(){ct=!1,Mt=null,K=null,rt=null,mt=null,yt=null,Ct=null,Nt=null,Ht=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,f={},u={},h=new WeakMap,p=[],d=null,g=!1,x=null,m=null,y=null,_=null,v=null,S=null,b=null,T=new At(0,0,0),A=0,w=!1,E=null,I=null,H=null,M=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=V>=2);let k=null,R={},O=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),L=new Ie().fromArray(O),C=new Ie().fromArray(U);function B(ct,Mt,K,rt){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(ct,yt),i.texParameteri(ct,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ct,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<K;Ct++)ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Mt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let W={};W[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Po),lt(!1),ot(Au),Y(i.CULL_FACE),G(ar);function Y(ct){f[ct]!==!0&&(i.enable(ct),f[ct]=!0)}function J(ct){f[ct]!==!1&&(i.disable(ct),f[ct]=!1)}function $(ct,Mt){return u[ct]!==Mt?(i.bindFramebuffer(ct,Mt),u[ct]=Mt,ct===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),ct===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function F(ct,Mt){let K=p,rt=!1;if(ct){K=h.get(Mt),K===void 0&&(K=[],h.set(Mt,K));let mt=ct.textures;if(K.length!==mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ct=mt.length;yt<Ct;yt++)K[yt]=i.COLOR_ATTACHMENT0+yt;K.length=mt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function X(ct){return d!==ct?(i.useProgram(ct),d=ct,!0):!1}let Q={[Br]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};Q[up]=i.MIN,Q[dp]=i.MAX;let j={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[W1]:i.SRC_ALPHA,[Mp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[X1]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Sp]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[Ep]:i.ONE_MINUS_CONSTANT_ALPHA};function G(ct,Mt,K,rt,mt,yt,Ct,Nt,Ht,Lt){if(ct===ar){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(Y(i.BLEND),g=!0),ct!==lp){if(ct!==x||Lt!==w){if((m!==Br||v!==Br)&&(i.blendEquation(i.FUNC_ADD),m=Br,v=Br),Lt)switch(ct){case Eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ct);break}else switch(ct){case Eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ct);break}y=null,_=null,S=null,b=null,T.set(0,0,0),A=0,x=ct,w=Lt}return}mt=mt||Mt,yt=yt||K,Ct=Ct||rt,(Mt!==m||mt!==v)&&(i.blendEquationSeparate(Q[Mt],Q[mt]),m=Mt,v=mt),(K!==y||rt!==_||yt!==S||Ct!==b)&&(i.blendFuncSeparate(j[K],j[rt],j[yt],j[Ct]),y=K,_=rt,S=yt,b=Ct),(Nt.equals(T)===!1||Ht!==A)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Ht),T.copy(Nt),A=Ht),x=ct,w=!1}function nt(ct,Mt){ct.side===en?J(i.CULL_FACE):Y(i.CULL_FACE);let K=ct.side===Xn;Mt&&(K=!K),lt(K),ct.blending===Eo&&ct.transparent===!1?G(ar):G(ct.blending,ct.blendEquation,ct.blendSrc,ct.blendDst,ct.blendEquationAlpha,ct.blendSrcAlpha,ct.blendDstAlpha,ct.blendColor,ct.blendAlpha,ct.premultipliedAlpha),o.setFunc(ct.depthFunc),o.setTest(ct.depthTest),o.setMask(ct.depthWrite),r.setMask(ct.colorWrite);let rt=ct.stencilWrite;a.setTest(rt),rt&&(a.setMask(ct.stencilWriteMask),a.setFunc(ct.stencilFunc,ct.stencilRef,ct.stencilFuncMask),a.setOp(ct.stencilFail,ct.stencilZFail,ct.stencilZPass)),it(ct.polygonOffset,ct.polygonOffsetFactor,ct.polygonOffsetUnits),ct.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(ct){E!==ct&&(ct?i.frontFace(i.CW):i.frontFace(i.CCW),E=ct)}function ot(ct){ct!==ap?(Y(i.CULL_FACE),ct!==I&&(ct===Au?i.cullFace(i.BACK):ct===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),I=ct}function tt(ct){ct!==H&&(z&&i.lineWidth(ct),H=ct)}function it(ct,Mt,K){ct?(Y(i.POLYGON_OFFSET_FILL),(M!==Mt||P!==K)&&(i.polygonOffset(Mt,K),M=Mt,P=K)):J(i.POLYGON_OFFSET_FILL)}function ft(ct){ct?Y(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Z(ct){ct===void 0&&(ct=i.TEXTURE0+D-1),k!==ct&&(i.activeTexture(ct),k=ct)}function q(ct,Mt,K){K===void 0&&(k===null?K=i.TEXTURE0+D-1:K=k);let rt=R[K];rt===void 0&&(rt={type:void 0,texture:void 0},R[K]=rt),(rt.type!==ct||rt.texture!==Mt)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(ct,Mt||W[ct]),rt.type=ct,rt.texture=Mt)}function at(){let ct=R[k];ct!==void 0&&ct.type!==void 0&&(i.bindTexture(ct.type,null),ct.type=void 0,ct.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function Dt(ct){L.equals(ct)===!1&&(i.scissor(ct.x,ct.y,ct.z,ct.w),L.copy(ct))}function Pt(ct){C.equals(ct)===!1&&(i.viewport(ct.x,ct.y,ct.z,ct.w),C.copy(ct))}function Ut(ct,Mt){let K=c.get(Mt);K===void 0&&(K=new WeakMap,c.set(Mt,K));let rt=K.get(ct);rt===void 0&&(rt=i.getUniformBlockIndex(Mt,ct.name),K.set(ct,rt))}function Ft(ct,Mt){let rt=c.get(Mt).get(ct);l.get(Mt)!==rt&&(i.uniformBlockBinding(Mt,rt,ct.__bindingPointIndex),l.set(Mt,rt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,R={},u={},h=new WeakMap,p=[],d=null,g=!1,x=null,m=null,y=null,_=null,v=null,S=null,b=null,T=new At(0,0,0),A=0,w=!1,E=null,I=null,H=null,M=null,P=null,L.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:J,bindFramebuffer:$,drawBuffers:F,useProgram:X,setBlending:G,setMaterial:nt,setFlipSided:lt,setCullFace:ot,setLineWidth:tt,setPolygonOffset:it,setScissorTest:ft,activeTexture:Z,bindTexture:q,unbindTexture:at,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:It,updateUBOMapping:Ut,uniformBlockBinding:Ft,texStorage2D:gt,texStorage3D:pt,texSubImage2D:ut,texSubImage3D:_t,compressedTexSubImage2D:bt,compressedTexSubImage3D:Et,scissor:Dt,viewport:Pt,reset:Gt}}function E0(i,t,e,n){let s=zg(n);switch(e){case Z0:return i*t;case $0:return i*t;case Q0:return i*t*2;case ph:return i*t/s.components*s.byteLength;case mh:return i*t/s.components*s.byteLength;case K0:return i*t*2/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case J0:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case xh:return i*t*4/s.components*s.byteLength;case Hc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sf:case of:return Math.max(i,16)*Math.max(t,8)/4;case nf:case rf:return Math.max(i,8)*Math.max(t,8)/2;case af:case cf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ff:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case df:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _f:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Sf:case Tf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case td:case Ef:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Af:case Cf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case Fs:case q0:return{byteLength:1,components:1};case Fa:case j0:case Ga:return{byteLength:2,components:1};case uh:case dh:return{byteLength:2,components:4};case is:case hh:case ns:return{byteLength:4,components:1};case Y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,f=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(Z,q){return p?new OffscreenCanvas(Z,q):Jc("canvas")}function g(Z,q,at){let ht=1,dt=ft(Z);if((dt.width>at||dt.height>at)&&(ht=at/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let ut=Math.floor(ht*dt.width),_t=Math.floor(ht*dt.height);u===void 0&&(u=d(ut,_t));let bt=q?d(ut,_t):u;return bt.width=ut,bt.height=_t,bt.getContext("2d").drawImage(Z,0,0,ut,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ut+"x"+_t+")."),bt}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),Z;return Z}function x(Z){return Z.generateMipmaps}function m(Z){i.generateMipmap(Z)}function y(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(Z,q,at,ht,dt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let ut=q;if(q===i.RED&&(at===i.FLOAT&&(ut=i.R32F),at===i.HALF_FLOAT&&(ut=i.R16F),at===i.UNSIGNED_BYTE&&(ut=i.R8)),q===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.R8UI),at===i.UNSIGNED_SHORT&&(ut=i.R16UI),at===i.UNSIGNED_INT&&(ut=i.R32UI),at===i.BYTE&&(ut=i.R8I),at===i.SHORT&&(ut=i.R16I),at===i.INT&&(ut=i.R32I)),q===i.RG&&(at===i.FLOAT&&(ut=i.RG32F),at===i.HALF_FLOAT&&(ut=i.RG16F),at===i.UNSIGNED_BYTE&&(ut=i.RG8)),q===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RG8UI),at===i.UNSIGNED_SHORT&&(ut=i.RG16UI),at===i.UNSIGNED_INT&&(ut=i.RG32UI),at===i.BYTE&&(ut=i.RG8I),at===i.SHORT&&(ut=i.RG16I),at===i.INT&&(ut=i.RG32I)),q===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),at===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),at===i.UNSIGNED_INT&&(ut=i.RGB32UI),at===i.BYTE&&(ut=i.RGB8I),at===i.SHORT&&(ut=i.RGB16I),at===i.INT&&(ut=i.RGB32I)),q===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),at===i.UNSIGNED_INT&&(ut=i.RGBA32UI),at===i.BYTE&&(ut=i.RGBA8I),at===i.SHORT&&(ut=i.RGBA16I),at===i.INT&&(ut=i.RGBA32I)),q===i.RGB&&at===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),q===i.RGBA){let _t=dt?ul:we.getTransfer(ht);at===i.FLOAT&&(ut=i.RGBA32F),at===i.HALF_FLOAT&&(ut=i.RGBA16F),at===i.UNSIGNED_BYTE&&(ut=_t===Fe?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function v(Z,q){let at;return Z?q===null||q===is||q===Do?at=i.DEPTH24_STENCIL8:q===ns?at=i.DEPTH32F_STENCIL8:q===Fa&&(at=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):q===null||q===is||q===Do?at=i.DEPTH_COMPONENT24:q===ns?at=i.DEPTH_COMPONENT32F:q===Fa&&(at=i.DEPTH_COMPONENT16),at}function S(Z,q){return x(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Pi&&Z.minFilter!==xi?Math.log2(Math.max(q.width,q.height))+1:Z.mipmaps!==void 0&&Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?q.mipmaps.length:1}function b(Z){let q=Z.target;q.removeEventListener("dispose",b),A(q),q.isVideoTexture&&f.delete(q)}function T(Z){let q=Z.target;q.removeEventListener("dispose",T),E(q)}function A(Z){let q=n.get(Z);if(q.__webglInit===void 0)return;let at=Z.source,ht=h.get(at);if(ht){let dt=ht[q.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(Z),Object.keys(ht).length===0&&h.delete(at)}n.remove(Z)}function w(Z){let q=n.get(Z);i.deleteTexture(q.__webglTexture);let at=Z.source,ht=h.get(at);delete ht[q.__cacheKey],o.memory.textures--}function E(Z){let q=n.get(Z);if(Z.depthTexture&&(Z.depthTexture.dispose(),n.remove(Z.depthTexture)),Z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(q.__webglFramebuffer[ht]))for(let dt=0;dt<q.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(q.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(q.__webglFramebuffer[ht]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[ht])}else{if(Array.isArray(q.__webglFramebuffer))for(let ht=0;ht<q.__webglFramebuffer.length;ht++)i.deleteFramebuffer(q.__webglFramebuffer[ht]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let ht=0;ht<q.__webglColorRenderbuffer.length;ht++)q.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[ht]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}let at=Z.textures;for(let ht=0,dt=at.length;ht<dt;ht++){let ut=n.get(at[ht]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(at[ht])}n.remove(Z)}let I=0;function H(){I=0}function M(){let Z=I;return Z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+s.maxTextures),I+=1,Z}function P(Z){let q=[];return q.push(Z.wrapS),q.push(Z.wrapT),q.push(Z.wrapR||0),q.push(Z.magFilter),q.push(Z.minFilter),q.push(Z.anisotropy),q.push(Z.internalFormat),q.push(Z.format),q.push(Z.type),q.push(Z.generateMipmaps),q.push(Z.premultiplyAlpha),q.push(Z.flipY),q.push(Z.unpackAlignment),q.push(Z.colorSpace),q.join()}function D(Z,q){let at=n.get(Z);if(Z.isVideoTexture&&tt(Z),Z.isRenderTargetTexture===!1&&Z.version>0&&at.__version!==Z.version){let ht=Z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(at,Z,q);return}}e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+q)}function z(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){C(at,Z,q);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+q)}function V(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){C(at,Z,q);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+q)}function N(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){B(at,Z,q);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+q)}let k={[Vi]:i.REPEAT,[Gr]:i.CLAMP_TO_EDGE,[ef]:i.MIRRORED_REPEAT},R={[Pi]:i.NEAREST,[zp]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[l1]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},O={[Vp]:i.NEVER,[jp]:i.ALWAYS,[Hp]:i.LESS,[ed]:i.LEQUAL,[Gp]:i.EQUAL,[qp]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function U(Z,q){if(q.type===ns&&t.has("OES_texture_float_linear")===!1&&(q.magFilter===xi||q.magFilter===l1||q.magFilter===dc||q.magFilter===Ri||q.minFilter===xi||q.minFilter===l1||q.minFilter===dc||q.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,k[q.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,k[q.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,k[q.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,R[q.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,R[q.minFilter]),q.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,O[q.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(q.magFilter===Pi||q.minFilter!==dc&&q.minFilter!==Ri||q.type===ns&&t.has("OES_texture_float_linear")===!1)return;if(q.anisotropy>1||n.get(q).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(q.anisotropy,s.getMaxAnisotropy())),n.get(q).__currentAnisotropy=q.anisotropy}}}function L(Z,q){let at=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,q.addEventListener("dispose",b));let ht=q.source,dt=h.get(ht);dt===void 0&&(dt={},h.set(ht,dt));let ut=P(q);if(ut!==Z.__cacheKey){dt[ut]===void 0&&(dt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),dt[ut].usedTimes++;let _t=dt[Z.__cacheKey];_t!==void 0&&(dt[Z.__cacheKey].usedTimes--,_t.usedTimes===0&&w(q)),Z.__cacheKey=ut,Z.__webglTexture=dt[ut].texture}return at}function C(Z,q,at){let ht=i.TEXTURE_2D;(q.isDataArrayTexture||q.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),q.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=L(Z,q),ut=q.source;e.bindTexture(ht,Z.__webglTexture,i.TEXTURE0+at);let _t=n.get(ut);if(ut.version!==_t.__version||dt===!0){e.activeTexture(i.TEXTURE0+at);let bt=we.getPrimaries(we.workingColorSpace),Et=q.colorSpace===or?null:we.getPrimaries(q.colorSpace),gt=q.colorSpace===or||bt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let pt=g(q.image,!1,s.maxTextureSize);pt=it(q,pt);let Tt=r.convert(q.format,q.colorSpace),It=r.convert(q.type),Dt=_(q.internalFormat,Tt,It,q.colorSpace,q.isVideoTexture);U(ht,q);let Pt,Ut=q.mipmaps,Ft=q.isVideoTexture!==!0,Gt=_t.__version===void 0||dt===!0,ct=ut.dataReady,Mt=S(q,pt);if(q.isDepthTexture)Dt=v(q.format===ko,q.type),Gt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Dt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,null));else if(q.isDataTexture)if(Ut.length>0){Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,Ut[0].width,Ut[0].height);for(let K=0,rt=Ut.length;K<rt;K++)Pt=Ut[K],Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data);q.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,pt.width,pt.height),ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Tt,It,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,pt.data);else if(q.isCompressedTexture)if(q.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,Ut[0].width,Ut[0].height,pt.depth);for(let K=0,rt=Ut.length;K<rt;K++)if(Pt=Ut[K],q.format!==Bi)if(Tt!==null)if(Ft){if(ct)if(q.layerUpdates.size>0){let mt=E0(Pt.width,Pt.height,q.format,q.type);for(let yt of q.layerUpdates){let Ct=Pt.data.subarray(yt*mt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*mt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,yt,Pt.width,Pt.height,1,Tt,Ct)}q.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,pt.depth,Tt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Dt,Pt.width,Pt.height,pt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,pt.depth,Tt,It,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Dt,Pt.width,Pt.height,pt.depth,0,Tt,It,Pt.data)}else{Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,Ut[0].width,Ut[0].height);for(let K=0,rt=Ut.length;K<rt;K++)Pt=Ut[K],q.format!==Bi?Tt!==null?Ft?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data)}else if(q.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,pt.width,pt.height,pt.depth),ct)if(q.layerUpdates.size>0){let K=E0(pt.width,pt.height,q.format,q.type);for(let rt of q.layerUpdates){let mt=pt.data.subarray(rt*K/pt.data.BYTES_PER_ELEMENT,(rt+1)*K/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,Tt,It,mt)}q.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(q.isData3DTexture)Ft?(Gt&&e.texStorage3D(i.TEXTURE_3D,Mt,Dt,pt.width,pt.height,pt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(q.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Mt,Dt,pt.width,pt.height);else{let K=pt.width,rt=pt.height;for(let mt=0;mt<Mt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Dt,K,rt,0,Tt,It,null),K>>=1,rt>>=1}}else if(Ut.length>0){if(Ft&&Gt){let K=ft(Ut[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,K.width,K.height)}for(let K=0,rt=Ut.length;K<rt;K++)Pt=Ut[K],Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt,It,Pt):e.texImage2D(i.TEXTURE_2D,K,Dt,Tt,It,Pt);q.generateMipmaps=!1}else if(Ft){if(Gt){let K=ft(pt);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,K.width,K.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,It,pt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Tt,It,pt);x(q)&&m(ht),_t.__version=ut.version,q.onUpdate&&q.onUpdate(q)}Z.__version=q.version}function B(Z,q,at){if(q.image.length!==6)return;let ht=L(Z,q),dt=q.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+at);let ut=n.get(dt);if(dt.version!==ut.__version||ht===!0){e.activeTexture(i.TEXTURE0+at);let _t=we.getPrimaries(we.workingColorSpace),bt=q.colorSpace===or?null:we.getPrimaries(q.colorSpace),Et=q.colorSpace===or||_t===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let gt=q.isCompressedTexture||q.image[0].isCompressedTexture,pt=q.image[0]&&q.image[0].isDataTexture,Tt=[];for(let rt=0;rt<6;rt++)!gt&&!pt?Tt[rt]=g(q.image[rt],!0,s.maxCubemapSize):Tt[rt]=pt?q.image[rt].image:q.image[rt],Tt[rt]=it(q,Tt[rt]);let It=Tt[0],Dt=r.convert(q.format,q.colorSpace),Pt=r.convert(q.type),Ut=_(q.internalFormat,Dt,Pt,q.colorSpace),Ft=q.isVideoTexture!==!0,Gt=ut.__version===void 0||ht===!0,ct=dt.dataReady,Mt=S(q,It);U(i.TEXTURE_CUBE_MAP,q);let K;if(gt){Ft&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ut,It.width,It.height);for(let rt=0;rt<6;rt++){K=Tt[rt].mipmaps;for(let mt=0;mt<K.length;mt++){let yt=K[mt];q.format!==Bi?Dt!==null?Ft?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,0,0,yt.width,yt.height,Dt,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,Ut,yt.width,yt.height,0,Dt,Pt,yt.data)}}}else{if(K=q.mipmaps,Ft&&Gt){K.length>0&&Mt++;let rt=ft(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ut,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt[rt].width,Tt[rt].height,Dt,Pt,Tt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ut,Tt[rt].width,Tt[rt].height,0,Dt,Pt,Tt[rt].data);for(let mt=0;mt<K.length;mt++){let Ct=K[mt].image[rt].image;Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,0,0,Ct.width,Ct.height,Dt,Pt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,Ut,Ct.width,Ct.height,0,Dt,Pt,Ct.data)}}else{Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt,Pt,Tt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Ut,Dt,Pt,Tt[rt]);for(let mt=0;mt<K.length;mt++){let yt=K[mt];Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,0,0,Dt,Pt,yt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,Ut,Dt,Pt,yt.image[rt])}}}x(q)&&m(i.TEXTURE_CUBE_MAP),ut.__version=dt.version,q.onUpdate&&q.onUpdate(q)}Z.__version=q.version}function W(Z,q,at,ht,dt,ut){let _t=r.convert(at.format,at.colorSpace),bt=r.convert(at.type),Et=_(at.internalFormat,_t,bt,at.colorSpace),gt=n.get(q),pt=n.get(at);if(pt.__renderTarget=q,!gt.__hasExternalTextures){let Tt=Math.max(1,q.width>>ut),It=Math.max(1,q.height>>ut);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ut,Et,Tt,It,q.depth,0,_t,bt,null):e.texImage2D(dt,ut,Et,Tt,It,0,_t,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),ot(q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,pt.__webglTexture,0,lt(q)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(Z,q,at){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),q.depthBuffer){let ht=q.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,ut=v(q.stencilBuffer,dt),_t=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=lt(q);ot(q)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,ut,q.width,q.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ut,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,ut,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Z)}else{let ht=q.textures;for(let dt=0;dt<ht.length;dt++){let ut=ht[dt],_t=r.convert(ut.format,ut.colorSpace),bt=r.convert(ut.type),Et=_(ut.internalFormat,_t,bt,ut.colorSpace),gt=lt(q);at&&ot(q)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Et,q.width,q.height):ot(q)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Et,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,Et,q.width,q.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(Z,q){if(q&&q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(q.depthTexture&&q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(q.depthTexture);ht.__renderTarget=q,(!ht.__webglTexture||q.depthTexture.image.width!==q.width||q.depthTexture.image.height!==q.height)&&(q.depthTexture.image.width=q.width,q.depthTexture.image.height=q.height,q.depthTexture.needsUpdate=!0),D(q.depthTexture,0);let dt=ht.__webglTexture,ut=lt(q);if(q.depthTexture.format===Ao)ot(q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(q.depthTexture.format===ko)ot(q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function $(Z){let q=n.get(Z),at=Z.isWebGLCubeRenderTarget===!0;if(q.__boundDepthTexture!==Z.depthTexture){let ht=Z.depthTexture;if(q.__depthDisposeCallback&&q.__depthDisposeCallback(),ht){let dt=()=>{delete q.__boundDepthTexture,delete q.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),q.__depthDisposeCallback=dt}q.__boundDepthTexture=ht}if(Z.depthTexture&&!q.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");J(q.__webglFramebuffer,Z)}else if(at){q.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer[ht]),q.__webglDepthbuffer[ht]===void 0)q.__webglDepthbuffer[ht]=i.createRenderbuffer(),Y(q.__webglDepthbuffer[ht],Z,!1);else{let dt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=q.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),q.__webglDepthbuffer===void 0)q.__webglDepthbuffer=i.createRenderbuffer(),Y(q.__webglDepthbuffer,Z,!1);else{let ht=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=q.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(Z,q,at){let ht=n.get(Z);q!==void 0&&W(ht.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&$(Z)}function X(Z){let q=Z.texture,at=n.get(Z),ht=n.get(q);Z.addEventListener("dispose",T);let dt=Z.textures,ut=Z.isWebGLCubeRenderTarget===!0,_t=dt.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=q.version,o.memory.textures++),ut){at.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(q.mipmaps&&q.mipmaps.length>0){at.__webglFramebuffer[bt]=[];for(let Et=0;Et<q.mipmaps.length;Et++)at.__webglFramebuffer[bt][Et]=i.createFramebuffer()}else at.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(q.mipmaps&&q.mipmaps.length>0){at.__webglFramebuffer=[];for(let bt=0;bt<q.mipmaps.length;bt++)at.__webglFramebuffer[bt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(_t)for(let bt=0,Et=dt.length;bt<Et;bt++){let gt=n.get(dt[bt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(Z.samples>0&&ot(Z)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let Et=dt[bt];at.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[bt]);let gt=r.convert(Et.format,Et.colorSpace),pt=r.convert(Et.type),Tt=_(Et.internalFormat,gt,pt,Et.colorSpace,Z.isXRRenderTarget===!0),It=lt(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Tt,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,at.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(at.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),U(i.TEXTURE_CUBE_MAP,q);for(let bt=0;bt<6;bt++)if(q.mipmaps&&q.mipmaps.length>0)for(let Et=0;Et<q.mipmaps.length;Et++)W(at.__webglFramebuffer[bt][Et],Z,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Et);else W(at.__webglFramebuffer[bt],Z,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);x(q)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let bt=0,Et=dt.length;bt<Et;bt++){let gt=dt[bt],pt=n.get(gt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),U(i.TEXTURE_2D,gt),W(at.__webglFramebuffer,Z,gt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),x(gt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(bt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),U(bt,q),q.mipmaps&&q.mipmaps.length>0)for(let Et=0;Et<q.mipmaps.length;Et++)W(at.__webglFramebuffer[Et],Z,q,i.COLOR_ATTACHMENT0,bt,Et);else W(at.__webglFramebuffer,Z,q,i.COLOR_ATTACHMENT0,bt,0);x(q)&&m(bt),e.unbindTexture()}Z.depthBuffer&&$(Z)}function Q(Z){let q=Z.textures;for(let at=0,ht=q.length;at<ht;at++){let dt=q[at];if(x(dt)){let ut=y(Z),_t=n.get(dt).__webglTexture;e.bindTexture(ut,_t),m(ut),e.unbindTexture()}}}let j=[],G=[];function nt(Z){if(Z.samples>0){if(ot(Z)===!1){let q=Z.textures,at=Z.width,ht=Z.height,dt=i.COLOR_BUFFER_BIT,ut=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(Z),bt=q.length>1;if(bt)for(let Et=0;Et<q.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Et=0;Et<q.length;Et++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Et]);let gt=n.get(q[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,at,ht,0,0,at,ht,dt,i.NEAREST),l===!0&&(j.length=0,G.length=0,j.push(i.COLOR_ATTACHMENT0+Et),Z.depthBuffer&&Z.resolveDepthBuffer===!1&&(j.push(ut),G.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Et=0;Et<q.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Et]);let gt=n.get(q[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.resolveDepthBuffer===!1&&l){let q=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[q])}}}function lt(Z){return Math.min(s.maxSamples,Z.samples)}function ot(Z){let q=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&q.__useRenderToTexture!==!1}function tt(Z){let q=o.render.frame;f.get(Z)!==q&&(f.set(Z,q),Z.update())}function it(Z,q){let at=Z.colorSpace,ht=Z.format,dt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||at!==qo&&at!==or&&(we.getTransfer(at)===Fe?(ht!==Bi||dt!==Fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),q}function ft(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=H,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=F,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ot}function Og(i,t){function e(n,s=or){let r,o=we.getTransfer(s);if(n===Fs)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Y0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===q0)return i.BYTE;if(n===j0)return i.SHORT;if(n===Fa)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===ns)return i.FLOAT;if(n===Ga)return i.HALF_FLOAT;if(n===Z0)return i.ALPHA;if(n===J0)return i.RGB;if(n===Bi)return i.RGBA;if(n===$0)return i.LUMINANCE;if(n===Q0)return i.LUMINANCE_ALPHA;if(n===Ao)return i.DEPTH_COMPONENT;if(n===ko)return i.DEPTH_STENCIL;if(n===ph)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===K0)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===Hc||n===Gc||n===Wc||n===Xc)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nf||n===sf||n===rf||n===of)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===af||n===cf||n===lf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===af||n===cf)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ff||n===hf||n===uf||n===df||n===pf||n===mf||n===gf||n===xf||n===vf||n===yf||n===bf||n===_f||n===Mf||n===wf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ff)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===df)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_f)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wf)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Sf||n===Tf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===td||n===Ef||n===Af||n===Cf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ef)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Af)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wf=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&h>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:Vg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends fr{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,d=null,g=new Xf,x=e.getContextAttributes(),m=null,y=null,_=[],v=[],S=new ne,b=null,T=new Wn;T.viewport=new Ie;let A=new Wn;A.viewport=new Ie;let w=[T,A],E=new Wf,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let B=_[C];return B===void 0&&(B=new za,_[C]=B),B.getTargetRaySpace()},this.getControllerGrip=function(C){let B=_[C];return B===void 0&&(B=new za,_[C]=B),B.getGripSpace()},this.getHand=function(C){let B=_[C];return B===void 0&&(B=new za,_[C]=B),B.getHandSpace()};function M(C){let B=v.indexOf(C.inputSource);if(B===-1)return;let W=_[B];W!==void 0&&(W.update(C.inputSource,C.frame,c||o),W.dispatchEvent({type:C.type,data:C.inputSource}))}function P(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",D);for(let C=0;C<_.length;C++){let B=v[C];B!==null&&(v[C]=null,_[C].disconnect(B))}I=null,H=null,g.reset(),t.setRenderTarget(m),p=null,h=null,u=null,s=null,y=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",P),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let B={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ii(p.framebufferWidth,p.framebufferHeight,{format:Bi,type:Fs,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let B=null,W=null,Y=null;x.depth&&(Y=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=x.stencil?ko:Ao,W=x.stencil?Do:is);let J={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(J),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Ii(h.textureWidth,h.textureHeight,{format:Bi,type:Fs,depthTexture:new dr(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(C){for(let B=0;B<C.removed.length;B++){let W=C.removed[B],Y=v.indexOf(W);Y>=0&&(v[Y]=null,_[Y].disconnect(W))}for(let B=0;B<C.added.length;B++){let W=C.added[B],Y=v.indexOf(W);if(Y===-1){for(let $=0;$<_.length;$++)if($>=v.length){v.push(W),Y=$;break}else if(v[$]===null){v[$]=W,Y=$;break}if(Y===-1)break}let J=_[Y];J&&J.connect(W)}}let z=new st,V=new st;function N(C,B,W){z.setFromMatrixPosition(B.matrixWorld),V.setFromMatrixPosition(W.matrixWorld);let Y=z.distanceTo(V),J=B.projectionMatrix.elements,$=W.projectionMatrix.elements,F=J[14]/(J[10]-1),X=J[14]/(J[10]+1),Q=(J[9]+1)/J[5],j=(J[9]-1)/J[5],G=(J[8]-1)/J[0],nt=($[8]+1)/$[0],lt=F*G,ot=F*nt,tt=Y/(-G+nt),it=tt*-G;if(B.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(it),C.translateZ(tt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),J[10]===-1)C.projectionMatrix.copy(B.projectionMatrix),C.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let ft=F+tt,Z=X+tt,q=lt-it,at=ot+(Y-it),ht=Q*X/Z*ft,dt=j*X/Z*ft;C.projectionMatrix.makePerspective(q,at,ht,dt,ft,Z),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function k(C,B){B===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(B.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let B=C.near,W=C.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(W=g.depthFar)),E.near=A.near=T.near=B,E.far=A.far=T.far=W,(I!==E.near||H!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,H=E.far),T.layers.mask=C.layers.mask|2,A.layers.mask=C.layers.mask|4,E.layers.mask=T.layers.mask|A.layers.mask;let Y=C.parent,J=E.cameras;k(E,Y);for(let $=0;$<J.length;$++)k(J[$],Y);J.length===2?N(E,T,A):E.projectionMatrix.copy(T.projectionMatrix),R(C,E,Y)};function R(C,B,W){W===null?C.matrix.copy(B.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(B.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(B.projectionMatrix),C.projectionMatrixInverse.copy(B.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Pf*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(C){l=C,h!==null&&(h.fixedFoveation=C),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=C)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let O=null;function U(C,B){if(f=B.getViewerPose(c||o),d=B,f!==null){let W=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Y=!1;W.length!==E.cameras.length&&(E.cameras.length=0,Y=!0);for(let $=0;$<W.length;$++){let F=W[$],X=null;if(p!==null)X=p.getViewport(F);else{let j=u.getViewSubImage(h,F);X=j.viewport,$===0&&(t.setRenderTargetTextures(y,j.colorTexture,h.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(y))}let Q=w[$];Q===void 0&&(Q=new Wn,Q.layers.enable($),Q.viewport=new Ie,w[$]=Q),Q.matrix.fromArray(F.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(F.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(X.x,X.y,X.width,X.height),$===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Y===!0&&E.cameras.push(Q)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")){let $=u.getDepthInformation(W[0]);$&&$.isValid&&$.texture&&g.init(t,$,s.renderState)}}for(let W=0;W<_.length;W++){let Y=v[W],J=_[W];Y!==null&&J!==void 0&&J.update(Y,B,c||o)}O&&O(C,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),d=null}let L=new rd;L.setAnimationLoop(U),this.setAnimationLoop=function(C){O=C},this.dispose=function(){}}},Fr=new ln,Gg=new ve;function Wg(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,sd(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m)):m.isMeshStandardMaterial?(r(x,m),h(x,m),m.isMeshPhysicalMaterial&&p(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),d(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,y,_):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Xn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Xn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(x.envMap.value=_,Fr.copy(v),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),x.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Fr)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=_*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(d(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",x));let S=_.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function f(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,T=v.length;b<T;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,E=A.length;w<E;w++){let I=A[w];if(p(I,b,w,S)===!0){let H=I.__offset,M=Array.isArray(I.value)?I.value:[I.value],P=0;for(let D=0;D<M.length;D++){let z=M[D],V=g(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,H+P,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,v,S){let b=y.value,T=_+"_"+v;if(S[T]===void 0)return typeof b=="number"||typeof b=="boolean"?S[T]=b:S[T]=b.clone(),!0;{let A=S[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function d(y){let _=y.uniforms,v=0,S=16;for(let T=0,A=_.length;T<A;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,I=w.length;E<I;E++){let H=w[E],M=Array.isArray(H.value)?H.value:[H.value];for(let P=0,D=M.length;P<D;P++){let z=M[P],V=g(z),N=v%S,k=N%V.boundary,R=N+k;v+=k,R!==0&&S-R<V.storage&&(v+=S-R),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=V.storage}}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Oo=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=cr,this.toneMappingExposure=1;let v=this,S=!1,b=0,T=0,A=null,w=-1,E=null,I=new Ie,H=new Ie,M=null,P=new At(0),D=0,z=e.width,V=e.height,N=1,k=null,R=null,O=new Ie(0,0,z,V),U=new Ie(0,0,z,V),L=!1,C=new Oa,B=!1,W=!1,Y=new ve,J=new ve,$=new st,F=new Ie,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function j(){return A===null?N:1}let G=n;function nt(et,xt){return e.getContext(et,xt)}try{let et={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){let xt="webgl2";if(G=nt(xt,et),G===null)throw nt(xt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(et){throw console.error("THREE.WebGLRenderer: "+et.message),et}let lt,ot,tt,it,ft,Z,q,at,ht,dt,ut,_t,bt,Et,gt,pt,Tt,It,Dt,Pt,Ut,Ft,Gt,ct;function Mt(){lt=new a5(G),lt.init(),Ft=new Og(G,lt),ot=new e5(G,lt,t,Ft),tt=new Ng(G,lt),ot.reverseDepthBuffer&&h&&tt.buffers.depth.setReversed(!0),it=new f5(G),ft=new wg,Z=new Fg(G,lt,tt,ft,ot,Ft,it),q=new i5(v),at=new o5(v),ht=new x3(G),Gt=new K4(G,ht),dt=new c5(G,ht,it,Gt),ut=new u5(G,dt,ht,it),Dt=new h5(G,ot,Z),pt=new n5(ft),_t=new Mg(v,q,at,lt,ot,Gt,pt),bt=new Wg(v,ft),Et=new Tg,gt=new Ig(lt),It=new Q4(v,q,at,tt,ut,p,l),Tt=new kg(v,ut,ot),ct=new Xg(G,it,ot,tt),Pt=new t5(G,lt,it),Ut=new l5(G,lt,it),it.programs=_t.programs,v.capabilities=ot,v.extensions=lt,v.properties=ft,v.renderLists=Et,v.shadowMap=Tt,v.state=tt,v.info=it}Mt();let K=new qf(v,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let et=lt.get("WEBGL_lose_context");et&&et.loseContext()},this.forceContextRestore=function(){let et=lt.get("WEBGL_lose_context");et&&et.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(et){et!==void 0&&(N=et,this.setSize(z,V,!1))},this.getSize=function(et){return et.set(z,V)},this.setSize=function(et,xt,wt=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=et,V=xt,e.width=Math.floor(et*N),e.height=Math.floor(xt*N),wt===!0&&(e.style.width=et+"px",e.style.height=xt+"px"),this.setViewport(0,0,et,xt)},this.getDrawingBufferSize=function(et){return et.set(z*N,V*N).floor()},this.setDrawingBufferSize=function(et,xt,wt){z=et,V=xt,N=wt,e.width=Math.floor(et*wt),e.height=Math.floor(xt*wt),this.setViewport(0,0,et,xt)},this.getCurrentViewport=function(et){return et.copy(I)},this.getViewport=function(et){return et.copy(O)},this.setViewport=function(et,xt,wt,St){et.isVector4?O.set(et.x,et.y,et.z,et.w):O.set(et,xt,wt,St),tt.viewport(I.copy(O).multiplyScalar(N).round())},this.getScissor=function(et){return et.copy(U)},this.setScissor=function(et,xt,wt,St){et.isVector4?U.set(et.x,et.y,et.z,et.w):U.set(et,xt,wt,St),tt.scissor(H.copy(U).multiplyScalar(N).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(et){tt.setScissorTest(L=et)},this.setOpaqueSort=function(et){k=et},this.setTransparentSort=function(et){R=et},this.getClearColor=function(et){return et.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(et=!0,xt=!0,wt=!0){let St=0;if(et){let vt=!1;if(A!==null){let zt=A.texture.format;vt=zt===xh||zt===gh||zt===mh}if(vt){let zt=A.texture.type,Vt=zt===Fs||zt===is||zt===Fa||zt===Do||zt===uh||zt===dh,jt=It.getClearColor(),Yt=It.getClearAlpha(),re=jt.r,he=jt.g,Zt=jt.b;Vt?(d[0]=re,d[1]=he,d[2]=Zt,d[3]=Yt,G.clearBufferuiv(G.COLOR,0,d)):(g[0]=re,g[1]=he,g[2]=Zt,g[3]=Yt,G.clearBufferiv(G.COLOR,0,g))}else St|=G.COLOR_BUFFER_BIT}xt&&(St|=G.DEPTH_BUFFER_BIT),wt&&(St|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Et.dispose(),gt.dispose(),ft.dispose(),q.dispose(),at.dispose(),ut.dispose(),Gt.dispose(),ct.dispose(),_t.dispose(),K.dispose(),K.removeEventListener("sessionstart",fe),K.removeEventListener("sessionend",ei),ni.stop()};function rt(et){et.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let et=it.autoReset,xt=Tt.enabled,wt=Tt.autoUpdate,St=Tt.needsUpdate,vt=Tt.type;Mt(),it.autoReset=et,Tt.enabled=xt,Tt.autoUpdate=wt,Tt.needsUpdate=St,Tt.type=vt}function yt(et){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",et.statusMessage)}function Ct(et){let xt=et.target;xt.removeEventListener("dispose",Ct),Nt(xt)}function Nt(et){Ht(et),ft.remove(et)}function Ht(et){let xt=ft.get(et).programs;xt!==void 0&&(xt.forEach(function(wt){_t.releaseProgram(wt)}),et.isShaderMaterial&&_t.releaseShaderCache(et))}this.renderBufferDirect=function(et,xt,wt,St,vt,zt){xt===null&&(xt=X);let Vt=vt.isMesh&&vt.matrixWorld.determinant()<0,jt=sp(et,xt,wt,St,vt);tt.setMaterial(St,Vt);let Yt=wt.index,re=1;if(St.wireframe===!0){if(Yt=dt.getWireframeAttribute(wt),Yt===void 0)return;re=2}let he=wt.drawRange,Zt=wt.attributes.position,Ee=he.start*re,We=(he.start+he.count)*re;zt!==null&&(Ee=Math.max(Ee,zt.start*re),We=Math.min(We,(zt.start+zt.count)*re)),Yt!==null?(Ee=Math.max(Ee,0),We=Math.min(We,Yt.count)):Zt!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,Zt.count));let Ye=We-Ee;if(Ye<0||Ye===1/0)return;Gt.setup(vt,St,jt,wt,Yt);let di,De=Pt;if(Yt!==null&&(di=ht.get(Yt),De=Ut,De.setIndex(di)),vt.isMesh)St.wireframe===!0?(tt.setLineWidth(St.wireframeLinewidth*j()),De.setMode(G.LINES)):De.setMode(G.TRIANGLES);else if(vt.isLine){let Jt=St.linewidth;Jt===void 0&&(Jt=1),tt.setLineWidth(Jt*j()),vt.isLineSegments?De.setMode(G.LINES):vt.isLineLoop?De.setMode(G.LINE_LOOP):De.setMode(G.LINE_STRIP)}else vt.isPoints?De.setMode(G.POINTS):vt.isSprite&&De.setMode(G.TRIANGLES);if(vt.isBatchedMesh)if(vt._multiDrawInstances!==null)De.renderMultiDrawInstances(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount,vt._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))De.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let Jt=vt._multiDrawStarts,Cs=vt._multiDrawCounts,ke=vt._multiDrawCount,Qi=Yt?ht.get(Yt).bytesPerElement:1,co=ft.get(St).currentProgram.getUniforms();for(let Ei=0;Ei<ke;Ei++)co.setValue(G,"_gl_DrawID",Ei),De.render(Jt[Ei]/Qi,Cs[Ei])}else if(vt.isInstancedMesh)De.renderInstances(Ee,Ye,vt.count);else if(wt.isInstancedBufferGeometry){let Jt=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Cs=Math.min(wt.instanceCount,Jt);De.renderInstances(Ee,Ye,Cs)}else De.render(Ee,Ye)};function Lt(et,xt,wt){et.transparent===!0&&et.side===en&&et.forceSinglePass===!1?(et.side=Xn,et.needsUpdate=!0,uc(et,xt,wt),et.side=lr,et.needsUpdate=!0,uc(et,xt,wt),et.side=en):uc(et,xt,wt)}this.compile=function(et,xt,wt=null){wt===null&&(wt=et),m=gt.get(wt),m.init(xt),_.push(m),wt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),et!==wt&&et.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights();let St=new Set;return et.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let zt=vt.material;if(zt)if(Array.isArray(zt))for(let Vt=0;Vt<zt.length;Vt++){let jt=zt[Vt];Lt(jt,wt,vt),St.add(jt)}else Lt(zt,wt,vt),St.add(zt)}),_.pop(),m=null,St},this.compileAsync=function(et,xt,wt=null){let St=this.compile(et,xt,wt);return new Promise(vt=>{function zt(){if(St.forEach(function(Vt){ft.get(Vt).currentProgram.isReady()&&St.delete(Vt)}),St.size===0){vt(et);return}setTimeout(zt,10)}lt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Xt=null;function Wt(et){Xt&&Xt(et)}function fe(){ni.stop()}function ei(){ni.start()}let ni=new rd;ni.setAnimationLoop(Wt),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(et){Xt=et,K.setAnimationLoop(et),et===null?ni.stop():ni.start()},K.addEventListener("sessionstart",fe),K.addEventListener("sessionend",ei),this.render=function(et,xt){if(xt!==void 0&&xt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(xt),xt=K.getCamera()),et.isScene===!0&&et.onBeforeRender(v,et,xt,A),m=gt.get(et,_.length),m.init(xt),_.push(m),J.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),C.setFromProjectionMatrix(J),W=this.localClippingEnabled,B=pt.init(this.clippingPlanes,W),x=Et.get(et,y.length),x.init(),y.push(x),K.enabled===!0&&K.isPresenting===!0){let zt=v.xr.getDepthSensingMesh();zt!==null&&$s(zt,xt,-1/0,v.sortObjects)}$s(et,xt,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(k,R),Q=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Q&&It.addToRenderList(x,et),this.info.render.frame++,B===!0&&pt.beginShadows();let wt=m.state.shadowsArray;Tt.render(wt,et,xt),B===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=x.opaque,vt=x.transmissive;if(m.setupLights(),xt.isArrayCamera){let zt=xt.cameras;if(vt.length>0)for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let Yt=zt[Vt];Te(St,vt,et,Yt)}Q&&It.render(et);for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let Yt=zt[Vt];ao(x,et,Yt,Yt.viewport)}}else vt.length>0&&Te(St,vt,et,xt),Q&&It.render(et),ao(x,et,xt);A!==null&&(Z.updateMultisampleRenderTarget(A),Z.updateRenderTargetMipmap(A)),et.isScene===!0&&et.onAfterRender(v,et,xt),Gt.resetDefaultState(),w=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],B===!0&&pt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function $s(et,xt,wt,St){if(et.visible===!1)return;if(et.layers.test(xt.layers)){if(et.isGroup)wt=et.renderOrder;else if(et.isLOD)et.autoUpdate===!0&&et.update(xt);else if(et.isLight)m.pushLight(et),et.castShadow&&m.pushShadow(et);else if(et.isSprite){if(!et.frustumCulled||C.intersectsSprite(et)){St&&F.setFromMatrixPosition(et.matrixWorld).applyMatrix4(J);let Vt=ut.update(et),jt=et.material;jt.visible&&x.push(et,Vt,jt,wt,F.z,null)}}else if((et.isMesh||et.isLine||et.isPoints)&&(!et.frustumCulled||C.intersectsObject(et))){let Vt=ut.update(et),jt=et.material;if(St&&(et.boundingSphere!==void 0?(et.boundingSphere===null&&et.computeBoundingSphere(),F.copy(et.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),F.copy(Vt.boundingSphere.center)),F.applyMatrix4(et.matrixWorld).applyMatrix4(J)),Array.isArray(jt)){let Yt=Vt.groups;for(let re=0,he=Yt.length;re<he;re++){let Zt=Yt[re],Ee=jt[Zt.materialIndex];Ee&&Ee.visible&&x.push(et,Vt,Ee,wt,F.z,Zt)}}else jt.visible&&x.push(et,Vt,jt,wt,F.z,null)}}let zt=et.children;for(let Vt=0,jt=zt.length;Vt<jt;Vt++)$s(zt[Vt],xt,wt,St)}function ao(et,xt,wt,St){let vt=et.opaque,zt=et.transmissive,Vt=et.transparent;m.setupLightsView(wt),B===!0&&pt.setGlobalState(v.clippingPlanes,wt),St&&tt.viewport(I.copy(St)),vt.length>0&&ze(vt,xt,wt),zt.length>0&&ze(zt,xt,wt),Vt.length>0&&ze(Vt,xt,wt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Te(et,xt,wt,St){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[St.id]===void 0&&(m.state.transmissionRenderTarget[St.id]=new Ii(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Ga:Fs,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let zt=m.state.transmissionRenderTarget[St.id],Vt=St.viewport||I;zt.setSize(Vt.z,Vt.w);let jt=v.getRenderTarget();v.setRenderTarget(zt),v.getClearColor(P),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Q&&It.render(wt);let Yt=v.toneMapping;v.toneMapping=cr;let re=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),m.setupLightsView(St),B===!0&&pt.setGlobalState(v.clippingPlanes,St),ze(et,wt,St),Z.updateMultisampleRenderTarget(zt),Z.updateRenderTargetMipmap(zt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Zt=0,Ee=xt.length;Zt<Ee;Zt++){let We=xt[Zt],Ye=We.object,di=We.geometry,De=We.material,Jt=We.group;if(De.side===en&&Ye.layers.test(St.layers)){let Cs=De.side;De.side=Xn,De.needsUpdate=!0,ui(Ye,wt,St,di,De,Jt),De.side=Cs,De.needsUpdate=!0,he=!0}}he===!0&&(Z.updateMultisampleRenderTarget(zt),Z.updateRenderTargetMipmap(zt))}v.setRenderTarget(jt),v.setClearColor(P,D),re!==void 0&&(St.viewport=re),v.toneMapping=Yt}function ze(et,xt,wt){let St=xt.isScene===!0?xt.overrideMaterial:null;for(let vt=0,zt=et.length;vt<zt;vt++){let Vt=et[vt],jt=Vt.object,Yt=Vt.geometry,re=St===null?Vt.material:St,he=Vt.group;jt.layers.test(wt.layers)&&ui(jt,xt,wt,Yt,re,he)}}function ui(et,xt,wt,St,vt,zt){et.onBeforeRender(v,xt,wt,St,vt,zt),et.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,et.matrixWorld),et.normalMatrix.getNormalMatrix(et.modelViewMatrix),vt.onBeforeRender(v,xt,wt,St,et,zt),vt.transparent===!0&&vt.side===en&&vt.forceSinglePass===!1?(vt.side=Xn,vt.needsUpdate=!0,v.renderBufferDirect(wt,xt,St,vt,et,zt),vt.side=lr,vt.needsUpdate=!0,v.renderBufferDirect(wt,xt,St,vt,et,zt),vt.side=en):v.renderBufferDirect(wt,xt,St,vt,et,zt),et.onAfterRender(v,xt,wt,St,vt,zt)}function uc(et,xt,wt){xt.isScene!==!0&&(xt=X);let St=ft.get(et),vt=m.state.lights,zt=m.state.shadowsArray,Vt=vt.state.version,jt=_t.getParameters(et,vt.state,zt,xt,wt),Yt=_t.getProgramCacheKey(jt),re=St.programs;St.environment=et.isMeshStandardMaterial?xt.environment:null,St.fog=xt.fog,St.envMap=(et.isMeshStandardMaterial?at:q).get(et.envMap||St.environment),St.envMapRotation=St.environment!==null&&et.envMap===null?xt.environmentRotation:et.envMapRotation,re===void 0&&(et.addEventListener("dispose",Ct),re=new Map,St.programs=re);let he=re.get(Yt);if(he!==void 0){if(St.currentProgram===he&&St.lightsStateVersion===Vt)return Tu(et,jt),he}else jt.uniforms=_t.getUniforms(et),et.onBeforeCompile(jt,v),he=_t.acquireProgram(jt,Yt),re.set(Yt,he),St.uniforms=jt.uniforms;let Zt=St.uniforms;return(!et.isShaderMaterial&&!et.isRawShaderMaterial||et.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),Tu(et,jt),St.needsLights=op(et),St.lightsStateVersion=Vt,St.needsLights&&(Zt.ambientLightColor.value=vt.state.ambient,Zt.lightProbe.value=vt.state.probe,Zt.directionalLights.value=vt.state.directional,Zt.directionalLightShadows.value=vt.state.directionalShadow,Zt.spotLights.value=vt.state.spot,Zt.spotLightShadows.value=vt.state.spotShadow,Zt.rectAreaLights.value=vt.state.rectArea,Zt.ltc_1.value=vt.state.rectAreaLTC1,Zt.ltc_2.value=vt.state.rectAreaLTC2,Zt.pointLights.value=vt.state.point,Zt.pointLightShadows.value=vt.state.pointShadow,Zt.hemisphereLights.value=vt.state.hemi,Zt.directionalShadowMap.value=vt.state.directionalShadowMap,Zt.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,Zt.spotShadowMap.value=vt.state.spotShadowMap,Zt.spotLightMatrix.value=vt.state.spotLightMatrix,Zt.spotLightMap.value=vt.state.spotLightMap,Zt.pointShadowMap.value=vt.state.pointShadowMap,Zt.pointShadowMatrix.value=vt.state.pointShadowMatrix),St.currentProgram=he,St.uniformsList=null,he}function Su(et){if(et.uniformsList===null){let xt=et.currentProgram.getUniforms();et.uniformsList=Ro.seqWithValue(xt.seq,et.uniforms)}return et.uniformsList}function Tu(et,xt){let wt=ft.get(et);wt.outputColorSpace=xt.outputColorSpace,wt.batching=xt.batching,wt.batchingColor=xt.batchingColor,wt.instancing=xt.instancing,wt.instancingColor=xt.instancingColor,wt.instancingMorph=xt.instancingMorph,wt.skinning=xt.skinning,wt.morphTargets=xt.morphTargets,wt.morphNormals=xt.morphNormals,wt.morphColors=xt.morphColors,wt.morphTargetsCount=xt.morphTargetsCount,wt.numClippingPlanes=xt.numClippingPlanes,wt.numIntersection=xt.numClipIntersection,wt.vertexAlphas=xt.vertexAlphas,wt.vertexTangents=xt.vertexTangents,wt.toneMapping=xt.toneMapping}function sp(et,xt,wt,St,vt){xt.isScene!==!0&&(xt=X),Z.resetTextureUnits();let zt=xt.fog,Vt=St.isMeshStandardMaterial?xt.environment:null,jt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qo,Yt=(St.isMeshStandardMaterial?at:q).get(St.envMap||Vt),re=St.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,he=!!wt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Zt=!!wt.morphAttributes.position,Ee=!!wt.morphAttributes.normal,We=!!wt.morphAttributes.color,Ye=cr;St.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ye=v.toneMapping);let di=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,De=di!==void 0?di.length:0,Jt=ft.get(St),Cs=m.state.lights;if(B===!0&&(W===!0||et!==E)){let Fi=et===E&&St.id===w;pt.setState(St,et,Fi)}let ke=!1;St.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Cs.state.version||Jt.outputColorSpace!==jt||vt.isBatchedMesh&&Jt.batching===!1||!vt.isBatchedMesh&&Jt.batching===!0||vt.isBatchedMesh&&Jt.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&Jt.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&Jt.instancing===!1||!vt.isInstancedMesh&&Jt.instancing===!0||vt.isSkinnedMesh&&Jt.skinning===!1||!vt.isSkinnedMesh&&Jt.skinning===!0||vt.isInstancedMesh&&Jt.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Jt.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&Jt.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&Jt.instancingMorph===!1&&vt.morphTexture!==null||Jt.envMap!==Yt||St.fog===!0&&Jt.fog!==zt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==pt.numPlanes||Jt.numIntersection!==pt.numIntersection)||Jt.vertexAlphas!==re||Jt.vertexTangents!==he||Jt.morphTargets!==Zt||Jt.morphNormals!==Ee||Jt.morphColors!==We||Jt.toneMapping!==Ye||Jt.morphTargetsCount!==De)&&(ke=!0):(ke=!0,Jt.__version=St.version);let Qi=Jt.currentProgram;ke===!0&&(Qi=uc(St,xt,vt));let co=!1,Ei=!1,Sa=!1,Ze=Qi.getUniforms(),gs=Jt.uniforms;if(tt.useProgram(Qi.program)&&(co=!0,Ei=!0,Sa=!0),St.id!==w&&(w=St.id,Ei=!0),co||E!==et){tt.buffers.depth.getReversed()?(Y.copy(et.projectionMatrix),$p(Y),Qp(Y),Ze.setValue(G,"projectionMatrix",Y)):Ze.setValue(G,"projectionMatrix",et.projectionMatrix),Ze.setValue(G,"viewMatrix",et.matrixWorldInverse);let Qs=Ze.map.cameraPosition;Qs!==void 0&&Qs.setValue(G,$.setFromMatrixPosition(et.matrixWorld)),ot.logarithmicDepthBuffer&&Ze.setValue(G,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Ze.setValue(G,"isOrthographic",et.isOrthographicCamera===!0),E!==et&&(E=et,Ei=!0,Sa=!0)}if(vt.isSkinnedMesh){Ze.setOptional(G,vt,"bindMatrix"),Ze.setOptional(G,vt,"bindMatrixInverse");let Fi=vt.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),Ze.setValue(G,"boneTexture",Fi.boneTexture,Z))}vt.isBatchedMesh&&(Ze.setOptional(G,vt,"batchingTexture"),Ze.setValue(G,"batchingTexture",vt._matricesTexture,Z),Ze.setOptional(G,vt,"batchingIdTexture"),Ze.setValue(G,"batchingIdTexture",vt._indirectTexture,Z),Ze.setOptional(G,vt,"batchingColorTexture"),vt._colorsTexture!==null&&Ze.setValue(G,"batchingColorTexture",vt._colorsTexture,Z));let Ta=wt.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&Dt.update(vt,wt,Qi),(Ei||Jt.receiveShadow!==vt.receiveShadow)&&(Jt.receiveShadow=vt.receiveShadow,Ze.setValue(G,"receiveShadow",vt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(gs.envMap.value=Yt,gs.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&xt.environment!==null&&(gs.envMapIntensity.value=xt.environmentIntensity),Ei&&(Ze.setValue(G,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&rp(gs,Sa),zt&&St.fog===!0&&bt.refreshFogUniforms(gs,zt),bt.refreshMaterialUniforms(gs,St,N,V,m.state.transmissionRenderTarget[et.id]),Ro.upload(G,Su(Jt),gs,Z)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Ro.upload(G,Su(Jt),gs,Z),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Ze.setValue(G,"center",vt.center),Ze.setValue(G,"modelViewMatrix",vt.modelViewMatrix),Ze.setValue(G,"normalMatrix",vt.normalMatrix),Ze.setValue(G,"modelMatrix",vt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let Fi=St.uniformsGroups;for(let Qs=0,Ks=Fi.length;Qs<Ks;Qs++){let Eu=Fi[Qs];ct.update(Eu,Qi),ct.bind(Eu,Qi)}}return Qi}function rp(et,xt){et.ambientLightColor.needsUpdate=xt,et.lightProbe.needsUpdate=xt,et.directionalLights.needsUpdate=xt,et.directionalLightShadows.needsUpdate=xt,et.pointLights.needsUpdate=xt,et.pointLightShadows.needsUpdate=xt,et.spotLights.needsUpdate=xt,et.spotLightShadows.needsUpdate=xt,et.rectAreaLights.needsUpdate=xt,et.hemisphereLights.needsUpdate=xt}function op(et){return et.isMeshLambertMaterial||et.isMeshToonMaterial||et.isMeshPhongMaterial||et.isMeshStandardMaterial||et.isShadowMaterial||et.isShaderMaterial&&et.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(et,xt,wt){ft.get(et.texture).__webglTexture=xt,ft.get(et.depthTexture).__webglTexture=wt;let St=ft.get(et);St.__hasExternalTextures=!0,St.__autoAllocateDepthBuffer=wt===void 0,St.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),St.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(et,xt){let wt=ft.get(et);wt.__webglFramebuffer=xt,wt.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(et,xt=0,wt=0){A=et,b=xt,T=wt;let St=!0,vt=null,zt=!1,Vt=!1;if(et){let Yt=ft.get(et);if(Yt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(G.FRAMEBUFFER,null),St=!1;else if(Yt.__webglFramebuffer===void 0)Z.setupRenderTarget(et);else if(Yt.__hasExternalTextures)Z.rebindTextures(et,ft.get(et.texture).__webglTexture,ft.get(et.depthTexture).__webglTexture);else if(et.depthBuffer){let Zt=et.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&ft.has(Zt)&&(et.width!==Zt.image.width||et.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(et)}}let re=et.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Vt=!0);let he=ft.get(et).__webglFramebuffer;et.isWebGLCubeRenderTarget?(Array.isArray(he[xt])?vt=he[xt][wt]:vt=he[xt],zt=!0):et.samples>0&&Z.useMultisampledRTT(et)===!1?vt=ft.get(et).__webglMultisampledFramebuffer:Array.isArray(he)?vt=he[wt]:vt=he,I.copy(et.viewport),H.copy(et.scissor),M=et.scissorTest}else I.copy(O).multiplyScalar(N).floor(),H.copy(U).multiplyScalar(N).floor(),M=L;if(tt.bindFramebuffer(G.FRAMEBUFFER,vt)&&St&&tt.drawBuffers(et,vt),tt.viewport(I),tt.scissor(H),tt.setScissorTest(M),zt){let Yt=ft.get(et.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt.__webglTexture,wt)}else if(Vt){let Yt=ft.get(et.texture),re=xt||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.__webglTexture,wt||0,re)}w=-1},this.readRenderTargetPixels=function(et,xt,wt,St,vt,zt,Vt){if(!(et&&et.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=ft.get(et).__webglFramebuffer;if(et.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){tt.bindFramebuffer(G.FRAMEBUFFER,jt);try{let Yt=et.texture,re=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=et.width-St&&wt>=0&&wt<=et.height-vt&&G.readPixels(xt,wt,St,vt,Ft.convert(re),Ft.convert(he),zt)}finally{let Yt=A!==null?ft.get(A).__webglFramebuffer:null;tt.bindFramebuffer(G.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(et,xt,wt,St,vt,zt,Vt){if(!(et&&et.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=ft.get(et).__webglFramebuffer;if(et.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){let Yt=et.texture,re=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(xt>=0&&xt<=et.width-St&&wt>=0&&wt<=et.height-vt){tt.bindFramebuffer(G.FRAMEBUFFER,jt);let Zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.bufferData(G.PIXEL_PACK_BUFFER,zt.byteLength,G.STREAM_READ),G.readPixels(xt,wt,St,vt,Ft.convert(re),Ft.convert(he),0);let Ee=A!==null?ft.get(A).__webglFramebuffer:null;tt.bindFramebuffer(G.FRAMEBUFFER,Ee);let We=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Jp(G,We,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,zt),G.deleteBuffer(Zt),G.deleteSync(We),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(et,xt=null,wt=0){et.isTexture!==!0&&(Ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),xt=arguments[0]||null,et=arguments[1]);let St=Math.pow(2,-wt),vt=Math.floor(et.image.width*St),zt=Math.floor(et.image.height*St),Vt=xt!==null?xt.x:0,jt=xt!==null?xt.y:0;Z.setTexture2D(et,0),G.copyTexSubImage2D(G.TEXTURE_2D,wt,0,0,Vt,jt,vt,zt),tt.unbindTexture()},this.copyTextureToTexture=function(et,xt,wt=null,St=null,vt=0){et.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture function signature has changed."),St=arguments[0]||null,et=arguments[1],xt=arguments[2],vt=arguments[3]||0,wt=null);let zt,Vt,jt,Yt,re,he,Zt,Ee,We,Ye=et.isCompressedTexture?et.mipmaps[vt]:et.image;wt!==null?(zt=wt.max.x-wt.min.x,Vt=wt.max.y-wt.min.y,jt=wt.isBox3?wt.max.z-wt.min.z:1,Yt=wt.min.x,re=wt.min.y,he=wt.isBox3?wt.min.z:0):(zt=Ye.width,Vt=Ye.height,jt=Ye.depth||1,Yt=0,re=0,he=0),St!==null?(Zt=St.x,Ee=St.y,We=St.z):(Zt=0,Ee=0,We=0);let di=Ft.convert(xt.format),De=Ft.convert(xt.type),Jt;xt.isData3DTexture?(Z.setTexture3D(xt,0),Jt=G.TEXTURE_3D):xt.isDataArrayTexture||xt.isCompressedArrayTexture?(Z.setTexture2DArray(xt,0),Jt=G.TEXTURE_2D_ARRAY):(Z.setTexture2D(xt,0),Jt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,xt.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,xt.unpackAlignment);let Cs=G.getParameter(G.UNPACK_ROW_LENGTH),ke=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Qi=G.getParameter(G.UNPACK_SKIP_PIXELS),co=G.getParameter(G.UNPACK_SKIP_ROWS),Ei=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Yt),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,he);let Sa=et.isDataArrayTexture||et.isData3DTexture,Ze=xt.isDataArrayTexture||xt.isData3DTexture;if(et.isRenderTargetTexture||et.isDepthTexture){let gs=ft.get(et),Ta=ft.get(xt),Fi=ft.get(gs.__renderTarget),Qs=ft.get(Ta.__renderTarget);tt.bindFramebuffer(G.READ_FRAMEBUFFER,Fi.__webglFramebuffer),tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let Ks=0;Ks<jt;Ks++)Sa&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.get(et).__webglTexture,vt,he+Ks),et.isDepthTexture?(Ze&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.get(xt).__webglTexture,vt,We+Ks),G.blitFramebuffer(Yt,re,zt,Vt,Zt,Ee,zt,Vt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ze?G.copyTexSubImage3D(Jt,vt,Zt,Ee,We+Ks,Yt,re,zt,Vt):G.copyTexSubImage2D(Jt,vt,Zt,Ee,We+Ks,Yt,re,zt,Vt);tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ze?et.isDataTexture||et.isData3DTexture?G.texSubImage3D(Jt,vt,Zt,Ee,We,zt,Vt,jt,di,De,Ye.data):xt.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,vt,Zt,Ee,We,zt,Vt,jt,di,Ye.data):G.texSubImage3D(Jt,vt,Zt,Ee,We,zt,Vt,jt,di,De,Ye):et.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,vt,Zt,Ee,zt,Vt,di,De,Ye.data):et.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,vt,Zt,Ee,Ye.width,Ye.height,di,Ye.data):G.texSubImage2D(G.TEXTURE_2D,vt,Zt,Ee,zt,Vt,di,De,Ye);G.pixelStorei(G.UNPACK_ROW_LENGTH,Cs),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Qi),G.pixelStorei(G.UNPACK_SKIP_ROWS,co),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ei),vt===0&&xt.generateMipmaps&&G.generateMipmap(Jt),tt.unbindTexture()},this.copyTextureToTexture3D=function(et,xt,wt=null,St=null,vt=0){return et.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),wt=arguments[0]||null,St=arguments[1]||null,et=arguments[2],xt=arguments[3],vt=arguments[4]||0),Ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(et,xt,wt,St,vt)},this.initRenderTarget=function(et){ft.get(et).__webglFramebuffer===void 0&&Z.setupRenderTarget(et)},this.initTexture=function(et){et.isCubeTexture?Z.setTextureCube(et,0):et.isData3DTexture?Z.setTexture3D(et,0):et.isDataArrayTexture||et.isCompressedArrayTexture?Z.setTexture2DArray(et,0):Z.setTexture2D(et,0),tt.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,tt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},nl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kc=new st,A0=new st,il=class extends hn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){kc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(kc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){kc.setFromMatrixPosition(t.matrixWorld),A0.setFromMatrixPosition(this.matrixWorld);let n=kc.distanceTo(A0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},C0=new st,R0=new Ie,P0=new Ie,qg=new st,I0=new ve,Uc=new st,O1=new ss,L0=new ve,B1=new No,Bo=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pu,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new xs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Uc),this.boundingBox.expandByPoint(Uc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Uc),this.boundingSphere.expandByPoint(Uc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),O1.copy(this.boundingSphere),O1.applyMatrix4(s),t.ray.intersectsSphere(O1)!==!1&&(L0.copy(s).invert(),B1.copy(t.ray).applyMatrix4(L0),!(this.boundingBox!==null&&B1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,B1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Np?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;R0.fromBufferAttribute(s.attributes.skinIndex,t),P0.fromBufferAttribute(s.attributes.skinWeight,t),C0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=P0.getComponent(r);if(o!==0){let a=R0.getComponent(r);I0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qg.copy(C0).applyMatrix4(I0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},qr=class extends qn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pi,f=Pi,u,h){super(null,o,a,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},D0=new ve,jg=new ve,Vo=class i{constructor(t=[],e=[]){this.uuid=jo(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:jg;D0.multiplyMatrices(a,e[r]),D0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new qr(e,t,t,Bi,ns);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},jr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new ve,k0=new ve,Nc=[],U0=new xs,Yg=new ve,Ia=new ae,La=new ss,Ba=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,So),U0.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,So),La.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),k0.multiplyMatrices(n,So),Ia.matrixWorld=k0,Ia.raycast(t,Nc);for(let o=0,a=Nc.length;o<a;o++){let l=Nc[o];l.instanceId=r,l.object=this,e.push(l)}Nc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,ph,ns));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var jf=class extends vs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new st,rl=new st,N0=new ve,Da=new No,zc=new ss,V1=new st,z0=new st,Yf=class extends hn{constructor(t=new Ae,e=new jf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,t.ray.intersectsSphere(zc)===!1)return;N0.copy(s).invert(),Da.copy(t.ray).applyMatrix4(N0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=f.getX(g),y=f.getX(g+1),_=Fc(this,t,Da,l,m,y);_&&e.push(_)}if(this.isLineLoop){let g=f.getX(d-1),x=f.getX(p),m=Fc(this,t,Da,l,g,x);m&&e.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,x=d-1;g<x;g+=c){let m=Fc(this,t,Da,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Fc(this,t,Da,l,d-1,p);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fc(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,V1,z0)>n)return;V1.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(V1);if(!(l<t.near||l>t.far))return{distance:l,point:z0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var F0=new st,O0=new st,ol=class extends Yf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)F0.fromBufferAttribute(e,s),O0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+F0.distanceTo(O0);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},B0=new ve,Zf=new No,Oc=new ss,Bc=new st,Yr=class extends hn{constructor(t=new Ae,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,t.ray.intersectsSphere(Oc)===!1)return;B0.copy(s).invert(),Zf.copy(t.ray).applyMatrix4(B0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=h,g=p;d<g;d++){let x=c.getX(d);Bc.fromBufferAttribute(u,x),V0(Bc,x,l,s,t,e,this)}}else{let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=h,g=p;d<g;d++)Bc.fromBufferAttribute(u,d),V0(Bc,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function V0(i,t,e,n,s,r,o){let a=Zf.distanceSqToPoint(i);if(a<e){let l=new st;Zf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Di=class extends qn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zr=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new st,f=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],p=[],d=0,g=[],x=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function y(){let v=new st,S=new st,b=0,T=(e-t)/n;for(let A=0;A<=r;A++){let w=[],E=A/r,I=E*(e-t)+t;for(let H=0;H<=s;H++){let M=H/s,P=M*l+a,D=Math.sin(P),z=Math.cos(P);S.x=I*D,S.y=-E*n+x,S.z=I*z,u.push(S.x,S.y,S.z),v.set(D,T,z).normalize(),h.push(v.x,v.y,v.z),p.push(M,1-E),w.push(d++)}g.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let E=g[w][A],I=g[w+1][A],H=g[w+1][A+1],M=g[w][A+1];(t>0||w!==0)&&(f.push(E,I,M),b+=3),(e>0||w!==r-1)&&(f.push(I,H,M),b+=3)}c.addGroup(m,b,0),m+=b}function _(v){let S=d,b=new ne,T=new st,A=0,w=v===!0?t:e,E=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,x*E,0),h.push(0,E,0),p.push(.5,.5),d++;let I=d;for(let H=0;H<=s;H++){let P=H/s*l+a,D=Math.cos(P),z=Math.sin(P);T.x=w*z,T.y=x*E,T.z=w*D,u.push(T.x,T.y,T.z),h.push(0,E,0),b.x=D*.5+.5,b.y=z*.5*E+.5,p.push(b.x,b.y),d++}for(let H=0;H<s;H++){let M=S+H,P=I+H;v===!0?f.push(P,P+1,M):f.push(P+1,P,M),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class i extends Hi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jf=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new st,v=new st,S=new st;for(let b=0;b<e.length;b+=3)p(e[b+0],_),p(e[b+1],v),p(e[b+2],S),l(_,v,S,y)}function l(y,_,v,S){let b=S+1,T=[];for(let A=0;A<=b;A++){T[A]=[];let w=y.clone().lerp(v,A/b),E=_.clone().lerp(v,A/b),I=b-A;for(let H=0;H<=I;H++)H===0&&A===b?T[A][H]=w:T[A][H]=w.clone().lerp(E,H/I)}for(let A=0;A<b;A++)for(let w=0;w<2*(b-A)-1;w++){let E=Math.floor(w/2);w%2===0?(h(T[A][E+1]),h(T[A+1][E]),h(T[A][E])):(h(T[A][E+1]),h(T[A+1][E+1]),h(T[A+1][E]))}}function c(y){let _=new st;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let y=new st;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=x(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(v,1-S)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],S=o[y+4],b=Math.max(_,v,S),T=Math.min(_,v,S);b>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function d(){let y=new st,_=new st,v=new st,S=new st,b=new ne,T=new ne,A=new ne;for(let w=0,E=0;w<r.length;w+=9,E+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),S.copy(y).add(_).add(v).divideScalar(3);let I=x(S);g(b,E+0,y,I),g(T,E+2,_,I),g(A,E+4,v,I)}}function g(y,_,v,S){S<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=S/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mr=class i extends Jf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gr=class i extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],u=t,h=(e-t)/s,p=new st,d=new ne;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,f.push(d.x,d.y)}u+=h}for(let g=0;g<s;g++){let x=g*(n+1);for(let m=0;m<n;m++){let y=m+x,_=y,v=y+n+1,S=y+n+2,b=y+1;a.push(_,v,b),a.push(v,S,b)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var al=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new st,h=new st,p=[],d=[],g=[],x=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),d.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),x.push(b+v,1-_),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=f[m][y+1],v=f[m][y],S=f[m+1][y],b=f[m+1][y+1];(m!==0||o>0)&&p.push(_,v,b),(m!==n-1||l<Math.PI)&&p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jr=class extends vs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Os=class extends vs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ho=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$f=class extends Ho{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,a=2*e-n;break;case Du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:o=t,l=2*n-e;break;case Du:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),g=d*d,x=g*d,m=-h*x+2*h*g-h*d,y=(1+h)*x+(-1.5-2*h)*g+(-.5+h)*d+1,_=(-1-p)*x+(1.5+p)*g+.5*d,v=p*x-p*g;for(let S=0;S!==a;++S)r[S]=m*o[f+S]+y*o[c+S]+_*o[l+S]+v*o[u+S];return r}},Qf=class extends Ho{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*f;return r}},Kf=class extends Ho{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vc(e,this.TimeBufferType),this.values=Vc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vc(t.times,Array),values:Vc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $f(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yc:e=this.InterpolantFactoryMethodDiscrete;break;case Rf:e=this.InterpolantFactoryMethodLinear;break;case f1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yc;case this.InterpolantFactoryMethodLinear:return Rf;case this.InterpolantFactoryMethodSmooth:return f1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===f1,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,h=u-n,p=u+n;for(let d=0;d!==n;++d){let g=e[u+d];if(g!==e[h+d]||g!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=Rf;var $r=class extends rs{constructor(t,e,n){super(t,e,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Yc;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var th=class extends rs{};th.prototype.ValueTypeName="color";var eh=class extends rs{};eh.prototype.ValueTypeName="number";var nh=class extends Ho{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)ye.slerpFlat(r,0,o,c-a,o,c,l);return r}},cl=class extends rs{InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends rs{constructor(t,e,n){super(t,e,n)}};Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=Yc;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends rs{};ih.prototype.ValueTypeName="vector";var sh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return d}return null}}},Jg=new sh,rh=class{constructor(t){this.manager=t!==void 0?t:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Go=class extends Ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},H1=new ve,H0=new st,G0=new st,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;H0.setFromMatrixPosition(t.matrixWorld),e.position.copy(H0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),H1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(H1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var W0=new ve,ka=new st,G1=new st,oh=class extends ll{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new st(1,0,0),new st(-1,0,0),new st(0,0,1),new st(0,0,-1),new st(0,1,0),new st(0,-1,0)],this._cubeUps=[new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,0,1),new st(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ka.setFromMatrixPosition(t.matrixWorld),n.position.copy(ka),G1.copy(n.position),G1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(G1),n.updateMatrixWorld(),s.makeTranslation(-ka.x,-ka.y,-ka.z),W0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(W0)}},Wo=class extends Ha{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ah=class extends ll{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bh="\\[\\]\\.:\\/",$g=new RegExp("["+bh+"]","g"),_h="[^"+bh+"]",Qg="[^"+bh.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",_h),t6=/(WCOD+)?/.source.replace("WCOD",Qg),e6=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),n6=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),i6=new RegExp("^"+Kg+t6+e6+n6+"$"),s6=["material","materials","bones","map"],ch=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($g,"")}static parseTrackName(t){let e=i6.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s6.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=ch;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x7=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:jn,cos:Sn,sin:Be,abs:Mh,max:y7}=Math,Dn=2*jn,fd="#e69842",pl="#ffdc89",ml="#ffefd8",hd="#5de8db",r6="#a4bcff",ud="#fd6040",Kr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Wa=(i,t)=>new At(i).multiplyScalar(t);function dd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",h="head")=>i.part(u,h);function o(u,h,p,d){let g;for(let x=0;x<=h;x++){let m=x/h,y=[];for(let _=0;_<=u;_++){let v=_/u;if(y.push([p(v,m),d(v,m)]),_&&x){let S=g[_-1],b=g[_],T=y[_],A=y[_-1];i.quad(S[0],b[0],T[0],A[0],[S[1],b[1],T[1],A[1]])}}g=y}}function a([u,h,p],d,g,x=d,m=d,y=7){o(y,4,(_,v)=>[u+d*Be(v*jn)*Be(_*Dn),h-x*Sn(v*jn),p+m*Be(v*jn)*Sn(_*Dn)],(_,v)=>Wa(g,.45+.77*v))}function l(u,h,p,d,g){let x=new st(...h).sub(new st(...u)).normalize(),m=new st(0,0,1).cross(x).normalize(),y=x.clone().cross(m);o(6,1,(_,v)=>{let S=new st(...Kr(u,h,v)),b=p+(d-p)*v;return S.addScaledVector(m,b*Sn(_*Dn)).addScaledVector(y,b*Be(_*Dn)).toArray()},(_,v)=>Wa(g,.74+.35*v))}function c(u,h,p,d,g,x=0){let m=Math.atan2(h[1]-u[1],h[0]-u[0]);o(n?2:4,n?5:8,(y,_)=>{let[v,S,b]=Kr(u,h,_),T=y*2-1,A=p*T*(.045+Be(_*jn)**.76)+x*Be(_*jn);return[v-A*Be(m),S+A*Sn(m),b+.049*Be(_*jn)-.043*Mh(T)]},(y,_)=>new At(d).lerp(new At(g),_*_).multiplyScalar(.72+.37*y+.15*(y===.5)))}let f=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(h,p)=>{let d=Dn*h,g=.491+.02*p;return[f*g*Be(d),5.956+.1*Sn(d)+.074*p+.021*Be(d)**2,(g+.018+.023*Sn(d))*Sn(d)-.019]},(h,p)=>p===.5?pl:fd),a([0,6.039,.531],.079,fd,.103,.033),a([0,6.042,.554],.053,e==="gem"?hd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let h=0;h<3;h++)c([u*.344,5.983,.239],[u*(.809-.095*h),6.287+.171*h,-.029],.071,r6,ml,u*.033);r("silk","chest");for(let h=0;h<2;h++){let p=h?7:9;for(let d=0;d<p;d++){let g=d/(p-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*h],m=[u*((h?1.489:1.941)-.826*g+.293*Be(jn*g)),(h?3.551:2.96)+2.227*g,-1.66-.228*g-.158*h];c(x,m,h?.163:.217,h?"#447bb4":"#6296d8",h?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),a([u*.403,4.542,-.379],.144,pl,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let h of[-1,1]){let p=[h*.263,6.137,-.042],d=[h*.523,6.496,-.128],g=[h*.396,6.875,-.168],x=[h*.889,6.593,-.116];r("suede"),l(p,d,.117,.071,"#734236"),l(d,g,.076,.019,"#984c34"),l(d,x,.058,.016,"#995439"),l(d,[h*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,d].entries()){r();for(let _=-1;_<2;_++){let v=.918+_*1.013+.17*Be(2.6*m+s);c(y,[y[0]+h*.261*Sn(v),y[1]+.239*Be(v),y[2]+_*.099],.093,"#19604c",u,.039*h)}(m===1||m===2)&&(r("metal"),l(y,[y[0],y[1]-.14,y[2]],.009,.008,pl),a([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let h=Mh(u),p=.138-.014*h,d=[u*.129,5.994,.107-.063*h],g=[u*.308,6.971-.173*h,.163-.134*h],x=m=>{let y=Kr(d,g,.675);return[y[0]+p*Sn(Dn*m/6),y[1]-u*.021*Sn(Dn*m/6),y[2]+p*Be(Dn*m/6)]};for(let m=0;m<6;m++){let y=h===1?["#2574a0",hd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],_=x(m),v=x(m+1),S=b=>Kr(b,d,.968);i.quad(S(_),S(v),v,_,[y[0],y[0],y[m%2+1],y[1]]),i.tri(_,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",h=(g,x,m)=>[x*Be(g),m+.039*Be(4*g)*x+.097*x*Be(g),.929*x*Sn(g)-.054],p=(g,x)=>{let m=jn*x*.5;return h(Dn*g,.904*Be(m),6.058+.531*Sn(m)+.088*Be(jn*x))},d=n?24:38;o(d,8,p,(g,x)=>Wa(u,.789+.32*Sn(x*jn)+.069*Sn(9*Dn*g))),o(d*2,3,(g,x)=>h(Dn*g,.902-.569*x,6.058+.022*Be(x*jn)+.061*x),(g,x)=>Wa(ml,.61+.173*Sn(d*Dn*g)-.22*x)),o(d,2,(g,x)=>h(Dn*g,.901+.013*Be(x*jn),6.056+.052*x),()=>ml);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*Sn(g*5);o(8,1,(_,v)=>{let[S,b,T]=p(x+v*.19*y*Be(_*Dn),m+v*.888*y*Sn(_*Dn));return[S*1.008,b+.021-.009*v,T*1.008]},()=>ml)}}if(e==="reef"){let u=(h,p,d,g)=>Kr(Kr(h,p,g),Kr(p,d,g),g);for(let h of[-1,1]){let p=(d,g)=>u([h*.361,5.498+.251*d,.024],[h*(.669+.174*d),5.337+.517*d,.057],[h*(.773+.148*d),5.416+.837*d,-.38],g);r(),o(16,5,(d,g)=>p(d,g*(1-.141*Mh(Be(4*jn*d)))),(d,g)=>new At(t.skin).lerp(new At(ud),g).multiplyScalar(.88+.18*Sn(8*jn*d))),r("metal");for(let d=0;d<=4;d++)for(let g=0;g<3;g++)l(p(d/4,g/3),p(d/4,(g+1)/3),.017-.004*g,.013-.004*g,pl)}r();for(let h=0;h<5;h++)c([0,6.03,.34-h*.161],[0,6.563+.18*Be(h*.879),.137-h*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(h,p)=>{let d=.207-.147*p;return[d*Sn(Dn*h),3.144+.19*p+.161*Be(p*jn)+d*Be(Dn*h),-.166-1.164*p]},(h,p)=>Wa(t.skin,.8+.21*Be(Dn*h))),r("silk","hips");for(let h of[-1,1])c([0,3.35,-1.266],[h*.592,3.64,-1.714],.176,t.skin,ud,-.156*h)}}var{sin:Bs,cos:Xa,PI:xl}=Math,gl=2*xl;function pd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#432621",c="#7d4931",f="#b28b56",u="#8c5b36",h="#244649";i.part("leather","chest");let p=(g,x,m,y,_,v,S)=>[g+y*Bs(S),x+_,m+v*Xa(S)],d=(g,x,m,y)=>{let _=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*gl),T=m(S/g*gl);i.quad(_,v,T,b,typeof y=="function"?y(S):y),_=b,v=T}};if(r){let g=(m,y=0)=>_=>p(0,3.34,-.526-.056*m,.316+.115*m+y,m*.873,.212+.046*m+y,_);i.part("suede","chest");let x=t.plain?7:17;for(let m=0;m<x;m++){let y=(_,v)=>S=>g(_,.005*Bs(S*9+xl*m)+v)(S);d(26,y(m/x,0),y((m+.76)/x,.006),m%2?"#916137":"#8a5e3e"),d(26,y((m+.76)/x,.006),y((m+1)/x,-.001),"#7b563d")}for(let m=0;m<11;m++){let y=m*gl/11,_=(v,S)=>g(v,.018)(y+S);i.quad(_(.02,-.035),_(.02,.035),_(.992,.026),_(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])d(24,g(m,.017),g(m+.052,.021),m===.88?l:f);d(24,g(.995,.023),g(1,-.029),u),d(24,g(.984),()=>[0,4.17,-.59],"#553021"),d(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let y=m*2.4,_=-.647+.176*Bs(y),v=.322*Xa(y),S=(T,A)=>[v*(.74+T*T*.92)+A*.078*Bs(T*xl),4.18+(.355+.151*Bs(7*m))*T,_-.223*T*T+.074*Math.abs(A)*Bs(T*xl)],b=["#3e6437","#6a7936","#80914c"][m%3];for(let T=0;T<4;T++)for(let A of[-1,1])i.quad(S(T/4,A),S(T/4,0),S((T+1)/4,0),S((T+1)/4,A),A>0?b:new At(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[T,A,w]=S(1,0);for(let E=0;E<5;E++){let I=E*gl/5,H=(M,P)=>[T+M*.087*Bs(I+P),A+M*.087*Xa(I+P),w-M*.041];i.quad(H(0,0),H(.73,-.71),H(1,0),H(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(x,m,y,_,v,S)=>{let b=(T,A,w)=>[T*m,_+A*x,v+w*y];for(let T of[-1,1])i.quad(b(T,-1,-1),b(T,-1,1),b(T,1,1),b(T,1,-1),S),i.quad(b(-1,T,-1),b(-1,T,1),b(1,T,1),b(1,T,-1),S),i.quad(b(-1,-1,T),b(-1,1,T),b(1,1,T),b(1,-1,T),S)};g(.452,.45,.225,3.833,-.592,a?h:c),g(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,f);for(let x=0;x<(a?3:1);x++){let m=a?.091:.184,y=_=>v=>[_,4.27+m+(x-1)*m*.65+m*Xa(v),-.547-x*m*1.51+m*Bs(v)];d(12,y(-.531),y(.531),a?"#ffdba0":h);for(let _ of[-1,1])d(12,y(_*.531),v=>y(_*.534)(0),f),d(12,y(_*.296),v=>{let[S,b,T]=y(.36*_)(v);return[S,b+.014*Xa(v),T+.014*Bs(v)]},l)}}}var o6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function md(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,c=new Map,f=0,u="",h=(m,y="")=>{f=Math.max(0,o6.indexOf(m)),u=y};function p(m,y){let _=y;_.isColor||(l.has(_)||l.set(_,new At(_)),_=l.get(_));let v=m[0],S=m[1],b=m[2],T=m[3]??0,A=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(w)??-1;for(let H=E;H>=0;H=a[H]){let M=H*3;if(r[H]===f&&o[H]===u&&t[M]===_.r&&t[M+1]===_.g&&t[M+2]===_.b&&s[H*2]===T&&s[H*2+1]===A&&Math.abs(v-i[M])+Math.abs(S-i[M+1])+Math.abs(b-i[M+2])<1e-5)return H}let I=i.length/3;return c.set(w,I),a.push(E),i.push(v,S,b),t.push(_.r,_.g,_.b),s.push(T,A),r.push(f),o.push(u),I}let d=(m,y,_,v)=>{let[S,b,T]=Array.isArray(v)?v:[v,v,v];n.push(p(m,S),p(y,b),p(_,T))},g=(m,y,_,v,S)=>{Array.isArray(S)?(d(m,y,_,S),d(m,_,v,[S[0],S[2],S[3]])):(d(m,y,_,S),d(m,_,v,S))};function x(){let m=new Ae;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let _ of c.values())for(let v=_;v>=0;v=a[v]){let S=3*v,b=0,T=0,A=0;for(let E=_;E>=0;E=a[E]){let I=3*E;o[v]!==o[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||y[S]*y[I]+y[S+1]*y[I+1]+y[S+2]*y[I+2]<.48||(b+=y[I],T+=y[I+1],A+=y[I+2])}let w=1/(Math.hypot(b,T,A)||1);e[S]=b*w,e[S+1]=T*w,e[S+2]=A*w}return y.set(e),m.userData.bones=o,m}return{part:h,tri:d,quad:g,finish:x}}function gd(i){let t=new Os({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:pn,cos:pe,sin:te,min:xr,max:vi,abs:nn}=Math,un=2*pn,wh=new Map;function kt(i,t=1){return typeof i=="string"&&(wh.has(i)||wh.set(i,new At(i)),i=wh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Hs=(i,t,e)=>i+(t-i)*e,Sh=(i,t,e)=>i.map((n,s)=>Hs(n,t[s],e)),vl="#211b1b",Xe="#b48b54",yl="#e0bd83",a6="#dbc99f",dn="#472920",yn="#694130",Vs="#191a27",to="#34384f",Zo="#596078",Th="#1d5156",as="#915b34",Jo="#291c20",c6=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function xd(i,t){let{hero:e,job:n,female:s,skin:r,seed:o=0,plain:a,kind:l,b:c}=t,f=e||n==="watch",u=n==="trader",h=u&&c.culture==="roma",p=n==="gardener",d=p||n==="artisan"||n==="porter",g=(d||n==="sailor")&&!t.rugged,x=l==="plume"||l==="reef",m=n==="envoy"||n==="scholar",[y,_,v]=e?[to,Th,Xe]:f?["#414757","#592a29",Xe]:p?["#777640","#50432c","#b3a060"]:h?["#33505b","#412735","#c6a96b"]:u?["#264347","#523650","#c3a679"]:c6[(o+t.i+c.id)%6],S=t.guest?.coat?new At(t.guest.coat).lerp(new At(y),.51):y,b=e?36:a?14:26,T=e?20:a?8:14,A=(L="cloth",C="torso")=>i.part(L,C);function w(L,C,B=0,W=!1,Y=null,J=0){let $=(X,Q,j=0)=>{let[G,nt,lt,ot,,tt=0,it=0,ft=0]=X,Z=j+it*(.74*pe(B*Q+1.7*G)+.32*pe(3*Q-4*G)+.18*te(5*Q+.9*G)),q=W&&G<2.87&&tt*te(Q)<0?.88:1;return[tt+(nt+Z)*te(Q)*q,G+ft*pe(Q)+(Y?Y(Q,G):0),ot+(lt+Z)*pe(Q)]},F;for(let X=0;X<L.length;X++){let Q=L[X],j=L[X-1],G=Array.from({length:C},(nt,lt)=>{let ot=un*lt/C,tt=pe(B*ot+1.7*Q[0]);return{p:$(Q,ot),v:1+.067*pe(ot-.45)+xr(.24,nn(Q[6]||0)*7)*tt}});if(F&&j[4])for(let nt=0;nt<C;nt++){let lt=(nt+1)%C,ot=F[nt],tt=F[lt],it=G[lt],ft=G[nt],Z=j[4],q=J&&Q[4]?kt(Z).clone().lerp(kt(Q[4]),J):Z;i.quad(ot.p,tt.p,it.p,ft.p,[kt(Z,.953*ot.v),kt(Z,.953*tt.v),kt(q,it.v),kt(q,ft.v)])}F=G}return(X,Q,j=0)=>{let G=1;for(;G<L.length-1&&L[G][0]<Q;)G++;let nt=L[G-1],lt=L[G],ot=vi(0,xr(1,(Q-nt[0])/(lt[0]-nt[0]||1)));return Sh($(nt,X,j),$(lt,X,j),ot)}}function E([L,C,B],W,Y,J,$,F=8,X=4){let Q=(j,G)=>[L+W*pe(G)*te(j),C+Y*te(G),B+J*pe(G)*pe(j)];for(let j=0;j<X;j++){let G=pn*(j/X-.5),nt=G+pn/X,lt=kt($,.67+.54*j/X);for(let ot=0;ot<F;ot++){let tt=un*ot/F,it=tt+un/F;j&&i.tri(Q(tt,G),Q(it,G),Q(it,nt),lt),j<X-1&&i.tri(Q(it,nt),Q(tt,nt),Q(tt,G),lt)}}}function I(L,C,B){let W=L(0,0),Y=L(0,1);for(let J=1;J<=C;J++){let $=L(J/C,0),F=L(J/C,1);i.quad(W,$,F,Y,typeof B=="function"?B((J-.5)/C):B),W=$,Y=F}}function H(L,C,B=8){let W=(Y,J)=>L(C*J*te(Y),C*J*pe(Y));for(let Y=0;Y<B;Y++){let J=un*Y/B,$=W(J,Y%2?.67:1);i.tri(W(J-pn/B,.298),W(J,0),$,yl),i.tri($,W(J,0),W(J+pn/B,.298),Xe)}}let M=s?.609:.753,P=s?.451:.477,D=s?.173:.22;A("skin","neck");let z=w([[4.74,M*.589,.231,.013,kt(r,.68),0,.012,-.075],[4.93,M*.602,.284,.014,kt(r,.83),0,.011,-.066],[4.987,M*.638,.304,.004,kt(r,.97),0,.005,-.048],[5.042,M*.519,.284,-.003,kt(r,1.02),0,.007,-.033],[5.119,D*1.378,D*1.144,-.028,r,0,.006,-.021],[5.199,D*1.121,D*1.067,-.031,kt(r,.84),0,.007],[5.324,D*1.065,D*1.046,-.027,kt(r,.77),0,.008],[5.397,D*1.043,D,-.018,kt(r,.67)],[5.58,D*.656,D*.81,0]],b,4,!1,(L,C)=>-.036*pe(L*4)*vi(0,1-nn(C-4.97)*5));if(g)for(let L of[-1,1]){let C=B=>kt(r,B*.46+.54);for(let[B,W,Y]of[[0,.62,.843],[.62,1,1.09]])I((J,$)=>z(L*(.054+.898*J),4.962+.061*Hs(B,W,$)-.028*J*J,.012*te(pn*J)),9,C(Y)),I((J,$)=>z(L*(.146+.947*J+.208*Hs(B,W,$)),4.991+J*.341,.01*te(pn*J)),9,C(Y+.025))}A(f?"suede":"cloth");let V=f?Vs:kt(S,.63),N=w([[2.805,.33,.239,-.03,V],[3.09,.5,.301,-.01,V],[3.46,P,.31,-.01,S],[3.651,P+.007,.333,-.02,kt(S,.55),0,.018],[3.743,P+.061,.387,-.017,kt(S,.77),0,.021,.027],[3.815,P+.072,.379,-.004,kt(S,1.15),0,.027,-.013],[3.87,P+.047,.345,.006,kt(S,.73),0,.026,-.019],[3.937,P+.069,.366,.007,S,0,.028,-.017],[4.029,P+.054,.336,.001,kt(S,.85),0,.018,-.026],[4.108,M-.112,.344,.012,S,0,.022,-.041],[4.288,M-.059,.366,.024,kt(S,.877),0,.021,-.002],[4.38,M-.014,.382,.028,S,0,.012,.018],[4.562,M,.406,.031,kt(S,1.134),0,.009],[4.711,M+.015,.386,.011,S,0,.017,.018],[4.86,M-.01,.328,.01,kt(S,.88),0,.007],[4.939,M-.109,.274,-.01,S,0,0,g?-.052:0],[4.972,.477,.279,-.018,S,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],b,6,!1,(L,C)=>te(L*2+C*4.43)*.116*vi(0,1-nn(C-3.872)*2.3),.849);function k(L,C,B,W,Y=.015,J=b){I(($,F)=>L(un*$,typeof C=="number"?C+F*B:C(un*$)+F*B,Y),J,W)}function R(L,C,B){let[W,Y,J]=L;E([W,Y,J-.063],C*.944,C*.947,.095,dn,12,5),E(L,C,C,.045,Xe,12,5),E([W,Y,J+.024],C*.834,C*.83,.037,Vs,12,5),H(($,F)=>[W+$,Y+F,J+.064],C*.815),E([W,Y,J+.066],C*.233,C*.239,.022,B)}if(f||u||m)for(let L of[-1,1]){let C=(B,W,Y=.038)=>{let J=3.667+B*1.069,$=.091*vi(0,(B-.729)/.271)+.107*vi(0,1-9*B);return N(L*(W*(.443+.384*B)+.042+.052*B),J,Y+.026*te(pn*W)-$)};A(f?"leather":"silk");for(let B=0;B<6;B++)I((W,Y)=>C(W,(B+Y)/6),17,f?kt(L<0?to:y,.81+te(B*.61)*.32):kt(S,.782+te(B*.61)*.28));for(let B of[.022,.926])I((W,Y)=>C(W,B+Y*.052,.057),17,f?Zo:v);if(!a&&(I((B,W)=>C(.052+B*.857,.087+W*.029,.059),15,B=>kt(f?L>0?Xe:Zo:a6,.74+.26*te(B*pn))),f&&L===1)){let B=(W,Y)=>C(.591+.11*W,.268+.552*Y,.078);for(let W=0;W<2;W++)I((Y,J)=>B(.076*J+.74*Y+.182*W,.031+.321*Y),4,kt(Zo,.94))}if(f)for(let B=0;B<3;B++){let W=.151+B*.161;I((Y,J)=>C(W-.066*pe(.5*pn*Y)+J*.029,Y,.061),9,kt(Vs,1.14)),I((Y,J)=>C(W-.066*pe(.5*pn*Y)+.029+J*.011,Y,.062),9,kt(Zo,.759)),a||E(C(W+.006,.885,.068),.013,.015,.011,v,5,3)}}if(g){let L=w([[4.903,.506,.351,.009,kt(_,.71),0,0,-.123],[4.954,.503,.358,.013,_,0,0,-.117],[4.973,.484,.347,.014,v,0,0,-.107],[4.994,.472,.332,.009,kt(_,1.12),0,0,-.101],[5.006,.453,.326,.003,kt(_,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],b,5,!1,($,F)=>-.027*pe($*4)+.013*pe($*2)-.089*vi(0,-pe($)));k(L,4.936,.012,yn,.007);let C=($,F,X=0)=>N(-1.243+2.136*$+.219*F,3.557+1.244*$+.093*(1-F),.049+.017*te(pn*F)+X);A("leather");for(let[$,F,X]of[[0,.076,as],[.076,.41,yn],[.41,.924,yn],[.924,1,as]])I((Q,j)=>C(Q,Hs($,F,j)),25,X);if(!a)for(let $ of[.121,.834])for(let F=0;F<17;F++)I((X,Q)=>C(.091+.884/17*(F+X*.593),$+.031*Q,.012),1,kt(v,.91));let B=$=>C(1,$),W=$=>[B($),[.535+.166*$,4.946-.05*$,.183],[.491+.158*$,4.976-.034*$,.117],[.476+.152*$,4.989-.028*$,.01],[.449+.154*$,4.964-.026*$,-.131],[.387+.162*$,4.86,-.291],[.308+.142*$,4.52,-.351],[.265+.13*$,4.151,-.51]],Y=W(0),J=W(1);for(let $=1;$<Y.length;$++)for(let[F,X,Q]of[[0,.076,as],[.076,.41,yn],[.41,.924,yn],[.924,1,as]]){let j=(G,nt)=>G===0?B(nt):Sh(Y[G],J[G],nt);i.quad(j($-1,F),j($,F),j($,X),j($-1,X),Q)}A("metal");for(let $ of[.25,.32,.745,.792])I((F,X)=>C($+.016*X,-.092+1.184*F,.011),4,Xe);if(R(N(-.077,4.556,.019),.089,"#478982"),p){let[$,F,X]=C(.827,.5),Q=(j,G,nt,lt,ot,tt)=>{let it=(ft,Z)=>[$+G*pe(j)*ft-nt*te(j)*Z,F+G*te(j)*ft+nt*pe(j)*Z,X+ot-G*.38*pe(j)*ft+lt*ft+.012*(1-nn(Z))];for(let ft of[-1,1]){let Z=kt(tt,ft>0?1:.74);i.quad(it(0,0),it(.51,ft),it(.85,.6*ft),it(.75,0),Z),i.tri(it(.75,0),it(.85,.6*ft),it(1,0),Z)}};A("cloth");for(let j of[.298,1.44,3.76,4.73])Q(j,.213,.056,.024,.043,"#80a054");for(let j=0;j<6;j++)Q(un*j/6+.25,.135,.053,.046,.058,"#fff1c3");A("metal"),E([$,F,X+.092],.049,.049,.052,"#e5a52e")}A("leather");for(let $ of[-1,1]){let F=(X,Q)=>N(-.077+$*(.023+.44*X+.022*Q),4.556+.288*X+.037*X*X,.021);I(F,12,Jo),a||I((X,Q)=>N(-.077+$*(.025+.44*X+.007*Q),4.556+.288*X+.037*X*X,.028),12,Xe),I((X,Q)=>Sh(F(1,Q),L($*(.697+.033*Q),4.953,.009),X),4,Jo)}}if(f||u||m||t.rugged){A("silk","chest");let L=f&&!e?"#612f36":_,C=w([[4.49,.448,.396,.043,kt(L,.39),0,.016,-.031],[4.567,.543,.554,.032,kt(L,.651),0,.012,-.066],[4.643,.593,.584,.033,kt(L,1.144),0,.018,-.066],[4.696,.616,.541,.032,kt(L,.719),0,.017,-.059],[4.725,.628,.513,.031,kt(L,.53),0,.016,-.057],[4.794,.684,.564,.024,kt(L,.963),0,.014,-.057],[4.856,.731,.557,.024,kt(L,1.14),0,.025,-.052],[4.895,.699,.507,.019,kt(L,.812),0,.015,-.048],[4.934,.664,.459,.012,kt(L,.492),0,.016,-.044],[5.01,.674,.477,.018,kt(L,1.067),0,.013,-.038],[5.078,.578,.451,0,kt(L,1.28),0,.017,-.034],[5.15,.474,.378,0,kt(L,1.061),0,.014,-.023],[5.192,.326,.318,-.009,kt(L,.638),0,.01,-.017],[5.209,.158,.152,-.027,kt(L,.488)]],b,6,!1,(W,Y)=>{let J=Math.max(0,1-(Y-4.49)*1.31);return te(W+.156)*.144*J+.106*te(W)**4*J+.043*te(W*2-Y*4.068)+.026*pe(W*3-.387)*J},.89);if(k(C,W=>4.609+.009*te(4*W),.019,e?"#437e7e":kt(L,1.49),.011),u){A("leather","chest");for(let W of[4.62,4.827]){let Y=(J,$,F=0)=>C(J-.5,W+.079*$+.022*te(4*J),.023+F);I(Y,14,kt(yn,.86));for(let J of[.045,.843])I(($,F)=>Y($,J+.102*F,.006),14,as);A("metal","chest");for(let J of[-1,1])E(Y(.5+J*.399,.46,.024),.03,.036,.026,Xe);if(!a){for(let J of[1,-1])I(($,F)=>Y(.5+J*(.074+.024*F),-.16+$*1.31,.022),5,Xe);for(let J of[-.191,1.08])I(($,F)=>Y(.409+.182*$,J+F*.116,.022),4,Xe)}A("leather","chest")}}else A("metal","chest"),R(C(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||u)&&!x){A("cloth","cape");let L=($,F,X=0)=>[($-.5)*((e?1.286:1.227)+.186*F)-.044*F,4.956-.126*(2*$-1)**2-F*((e?2.093:.992)-.31*nn($-.5)+.103*te($*9))+.396*vi(0,1-nn($-.5)*9)*F**7,-.325-(e?.923:.456)*F-(u?.05*nn($-.5):0)-.023*F*te($*33+1.74*F)-.063*te(F*pn)-(.024+.085*F)*pe($*pn*6+F)-X],C="#ffdc91",B="#fff1ba",W="#c38b44",Y="#126d71",J=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let $=0;$<22;$++)for(let F=1;F<J.length;F++){let X=(G,nt)=>L(($+G)/22,J[F-1+nt]),Q=e?F===9?C:F>9||$===0||$===21?Vs:F===8?Th:kt(Y,.594+.665*(F/10)+.243*pe(.822*$+J[F])):$===0||$===21?S:F===9?v:F>9?Vs:kt(_,.54+.43*(F/10)+.12*pe(.822*$)),j=(G,nt)=>kt(Q,.953-.127*(F===1)+.185*pe(.863*(G+$)+.6*J[F-1+nt]));i.quad(X(0,0),X(0,1),X(1,1),X(1,0),[j(0,0),j(0,1),j(1,1),j(1,0)])}if(e){A("silk","cape");let $=(F,X,Q=.018)=>L(.5+F*.722,.439-X*.521,Q);for(let[F,X,Q]of[[.356,.029,C],[.316,.013,W]])I((j,G)=>$(te(un*j)*(F+G*X),pe(un*j)*(F+G*X)),56,Q);for(let F=0;F<8;F++){let X=F*pn/4,Q=F%2?.313:.508,j=(G,nt)=>$(Q*G*te(X)+pe(X)*nt*.094,Q*G*pe(X)-te(X)*nt*.094,.028);for(let G of[-1,1])I((nt,lt)=>j(nt,G*lt*(1-nt)),11,G===1?B:W)}for(let F=0;F<10;F++){let X=F*un/10,Q=X+un/10,j=G=>$(.082*te(G),.082*pe(G),.047);i.tri($(0,0,.064),j(X),j(Q),F<4?"#7dc2ac":"#214051")}for(let F of[-1,1]){let X=(Q,j,G=.016)=>L(.5+F*(.451-Q),j,G);I((Q,j)=>X(j*.011,.091+.84*Q),19,W);for(let[Q,j]of[[.083,.797],[.189,.854]]){let G=(nt,lt)=>X(Q+nt,j+lt,.024);i.tri(G(0,-.094),G(-.051,0),G(0,.063),C),i.tri(G(0,-.094),G(.051,0),G(0,.063),W)}}}}A("leather");let O=w([[3.077,.638,.452,-.017,Jo,0,0,-.026],[3.15,.653,.457,-.011,kt(yn,.81),0,.007,-.018],[3.237,.638,.461,-.009,yn,0,.012,.037],[3.342,.607,.418,-.01,dn,0,.007,.017],[3.471,P+.078,.398,-.004,Jo,0,.008,.006],[3.564,P+.086,.391,-.009,yn],[3.663,P+.074,.394,-.018,dn,0,.011,.007],[3.703,P+.062,.381,-.012,dn],[3.761,P-.024,.33,-.021]],b,5,!1,null,.744);k(O,L=>3.224-.05*te(L),.014,kt(as,.923),.017),k(O,L=>3.337+.085*te(L),.176,yn,.028);for(let L of[3.352,3.479])k(O,C=>L+.085*te(C),.012,as,.038);A("metal");let U=(L,C)=>O(L,3.431+C+.081*L,.061);for(let L of[-1,1]){A("leather");for(let C of[.354,1.322])I((B,W)=>O(L*(C+W*.093),3.266+.297*B+.063*L,.049),6,C>1?yn:dn);A("metal"),I((C,B)=>U(L*(.237+.056*B),-.134+C*.268),6,Xe),I((C,B)=>U((C-.5)*.585,L*(.096+.035*B)),7,kt(Xe,L===1?1.19:.87));for(let C=0;C<3;C++)E(U(L*(.453+.211*C),0),.024,.026,.02,C===1?Jo:Xe,6,4)}if(I((L,C)=>U(-.24+.282*L,C*.037),4,yl),e||u||d){A("leather");let L=u?1:-1,C=(B,W,Y=0)=>{let J=2.944+W*.575+.044*B**4*(1-W),$=L*(.789+.297*B+.039*(1-W)),F=Y+.126+.038*te(W*pn)-.044*B**4-.039*(.5-W)**2;return[(.663+F)*te($),J+.041*B,(.473+F)*pe($)+.037]};for(let B of[-1,1])I((W,Y)=>C(B,W,-Y*.169),7,B<0?dn:yn),I((W,Y)=>C(2*W-1,(1+B)*.5,-Y*.169),7,yn);for(let B=-4;B<4;B++){let W=(J,$)=>C((B+$)/4,J),Y=(J,$,F=0)=>{let X=(B+$)/4;return C(X,.517+.124*X*X+.489*J*(1-.251*X*X),.037-.031*J+F)};I(W,7,kt(yn,1-.047*nn(B+.5))),I(Y,5,kt(as,1-.071*nn(B+.5))),I((J,$)=>Y(.069*J,$,.006),2,dn)}I((B,W)=>C(1.007,.118+.69*W,.011-B*.14),6,kt(dn,.91));for(let B of[-.78,.78])I((W,Y)=>C(B+Y*.034,.055+W*.564,.012),7,dn);if(!a)for(let B=0;B<16;B++)I((W,Y)=>{let J=(B+W*.616)/8-1;return C(J,.593+.107*J*J+.014*Y,.043)},1,kt(v,.893));I((B,W)=>C((W-.5)*.473,.263+B*.577,.043),6,dn),I((B,W)=>C((W-.5)*.421,.257+B*.133,.053),3,as),A("metal"),E(C(0,.43,.056),.044,.049,.033,Xe)}for(let L of[-1,1]){let C=L>0?"+":"-",B="leg"+C,W="arm"+C,Y="hand"+C;A("suede",B);let J=g||t.rugged,$=g?"#613a2d":t.draped?"#544352":"#292637",F=J?.246:.206,X=J?.277:.226,Q=w([[.908,.153,.144,.004,vl,.36*L],[1.117,.162,.181,.009,$,.36*L,.014],[1.301,.171,.185,.03,kt($,.61),.351*L,.006],[1.363,.198,.242,.051,$,.354*L,.021,.021],[1.435,.198,.227,.055,kt($,.76),.351*L,.016,-.021],[1.492,F*.944,X,.056,$,.35*L,.022,.013],[1.54,F*.937,X*.818,.087,kt($,.81),.353*L,.016,.029],[1.637,F,X,.07,kt($,1.2),.35*L,.018,.022],[1.812,F,X,.055,kt($,.87),.35*L,.017,-.042],[1.868,F-.009,X,.045,kt($,.842),.346*L,.016,-.044],[1.935,F+.023,X+.019,.041,$,.347*L,.021,-.054],[1.979,F+.011,X+.025,.041,kt($,.89),.352*L,.013,-.063],[2.096,F+.027,X+.051,.027,kt($,1.17),.354*L,.013],[2.356,F+.046,X+.068,-.009,$,.35*L,.017],[2.71,J?.316:.282,J?.339:.295,-.012,kt($,.78),.334*L,.021],[2.917,.264,.307,-.012,kt($,.62),.299*L,.013],[3.055,.23,.283,-.011,$,.293*L,.007],[3.184,.234,.296,-.009,$,.265*L],[3.259,.13,.179,0,null,.225*L]],T,5,J,(gt,pt)=>(f?.049:.114)*te(gt*L+pt*5)*vi(0,1-nn(pt-1.884)*2.46),.855);A(e?"suede":"cloth",B);let j=f?-.693:g?-.884:-.727,G=u?1.577:f?2.278:g?2.529:m?2.108:2.47,nt=(gt,pt,Tt=0)=>{let It=Hs(j+.037*pt**2,4.211-.081*pt,gt),Dt=(e?.466:u?.203:.109)*gt+.055*te(7*gt+.795*L),Pt=(f||u?.062:.048)*L*pe(gt*pn*1.68),Ut=Hs(3.291,G-Dt+Pt+.069*te(11*gt+.143*L)-.081*nn(te(8*gt-.913)),pt),Ft=Q(L*It,Ut,Tt+.076+(g?.082:u?.123:.147)*pt*pt+.022*te(gt*32));Ft[0]+=L*(.021*pt*pt+.026*te(gt*19)*pt),Ft[2]+=.031*pt*te(gt*28+.3*pt);let Gt=xr(1,vi(0,(Ut-3.077)/.194)),ct=L*(.033+(.619-.107*Gt)*te(gt*pn)),Mt=(.443-.098*Gt)*pe(gt*pn),K=vi(0,xr(1,(Ut-2.664)*2.4)),rt=xr(1,nn(.5-gt)*2)**3,mt=K+(1-K)*rt*vi(0,xr(1,(Ut-2.476)*3.01));return[Hs(Ft[0],ct,mt),Ut,Hs(Ft[2],Mt+Math.sign(Mt)*Tt,mt)]},lt=e?22:a?9:16,ot=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let gt=0;gt<lt;gt++)for(let pt=1;pt<ot.length;pt++){let Tt=(Pt,Ut)=>nt((gt+Pt)/lt,ot[pt-1+Ut]),It=pt===7?f||u?v:kt(S,.71):pt===8?_:gt<lt*.26&&f?Th:gt<lt*.18&&u?_:S,Dt=(Pt,Ut)=>{let Ft=ot[pt-1+Ut],Gt=(gt+Pt)/lt*31+1.4*Ft;return kt(It,.591+.413*te(1.73*Ft)+.162*pe(Gt)+.123*te(2.13*Gt))};i.quad(Tt(0,0),Tt(0,1),Tt(1,1),Tt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(f||u){for(let gt of[.018,.043,.969])I((pt,Tt)=>nt(gt+.01*Tt,pt,.022),14,v);if(!a)for(let gt of[.065,.895]){let pt=(Tt,It,Dt=.024)=>nt(gt+Tt,.748+It,Dt);i.tri(pt(0,-.112),pt(.037,0),pt(0,.078),yl),i.tri(pt(0,-.112),pt(-.037,0),pt(0,.078),v)}for(let gt=1;gt<lt;gt++){let pt=gt/lt;i.tri(nt(pt-.026,.856,.022),nt(pt,.808,.023),nt(pt+.026,.856,.022),v)}}let tt=f?"#3e2827":g?"#66432e":"#473134",it=g?"#835737":"#704335";A("leather",B);let ft=L*.36,Z=w([[.007,0,0,.129,vl,ft],[.005,.162,.318,.134,vl,ft+L*.011],[.051,.177,.343,.143,vl,ft+L*.012],[.088,.179,.349,.15,kt(tt,1.35),ft+L*.011],[.117,.175,.345,.146,tt,ft+L*.011],[.173,.17,.332,.138,tt,ft+L*.017],[.225,.161,.28,.097,tt,ft+L*.013],[.252,.16,.241,.062,kt(tt,.81),ft+L*.006],[.339,.151,.181,.002,tt,ft,.007,.015],[.411,.176,.194,.006,kt(tt,.68),ft,.016,.018],[.487,.154,.166,-.013,tt,ft,.008,.008],[.622,.16,.162,-.026,tt,ft],[.907,.199,.207,-.021,tt,ft],[1.08,.212,.219,-.009,kt(tt,.82),ft],[1.182,.218,.228,.007,tt,ft],[1.239,.148,.157,.019,null,ft]],T,5),q=g?as:yn,at=w([[.862,.194,.196,-.018,dn,ft],[.893,.234,.231,-.015,kt(q,.72),ft,.009,-.044],[1.003,.266,.257,-.011,q,ft,.013,-.029],[1.114,.239,.251,.012,kt(q,.86),ft,.006,.039],[1.233,.269,.282,.023,q,ft,.018,.036],[1.326,.251,.27,.036,dn,ft,.003,.062],[1.343,.146,.139,.019,null,ft]],T,5,!1,(gt,pt)=>.102*te(gt*L-.48)*(.721+.167*pe(pt*6.51)));if(k(at,1.274,.018,g?yn:Xe,.017,T),!g){I((gt,pt)=>Z(-.288+pt*.576,.298+.565*gt,.012),8,dn),I((gt,pt)=>Z((gt-.5)*2.953,.168+.072*pe((gt-.5)*3.1)+.014*pt,.012),14,kt(as,.972));for(let gt=0;gt<4;gt++)for(let pt of[-1,1])I((Tt,It)=>Z(pt*(Tt-.5)*1.19,.448+.112*gt+.093*Tt+.029*It,.036),7,it),E(Z(pt*.584,.477+.109*gt,.033),.015,.021,.018,Xe,5,3)}if(k(at,gt=>1.068+.054*te(gt),.067,dn,.022,T),g)for(let gt=0;gt<4;gt++)k(Z,pt=>.498+gt*.091+.059*te(pt+pn*gt),.051,it,.019+.009*(gt%2),T);if(k(Z,gt=>.272+.041*pe(gt-L*.741),.046,dn,.019,T),E(Z(L*1.027,.339,.033),.032,.033,.039,Xe),A("metal",B),E(at(L*1.19,1.173,.031),.021,.051,.047,Xe),f){let gt=(pt,Tt,It=0)=>{let Dt=Q(1.213*pt,1.324+.524*Tt-.128*(1-nn(pt))*(1-Tt)-.073*nn(pt)*Tt,It+.038+.046*(1-nn(pt))-.017*Tt);return Dt[2]=.057+(.32+.031*te(Tt*pn)+It)*(1-.619*nn(pt)),Dt};for(let pt=-4;pt<4;pt++){I((Tt,It)=>gt((pt+It)/4,Tt),9,nn(pt+.5)>3?Zo:to);for(let Tt of[.042,.905])I((It,Dt)=>gt((pt+Dt)/4,Tt+.052*It,.013),2,Xe)}for(let pt of[-1,1])i.tri(gt(pt*.263,.631,.022),gt(0,.881,.022),gt(0,.431,.022),pt<0?v:yl),E(gt(pt*.777,.511,.02),.018,.021,.016,Xe,6,4)}let ht=g?r:u?S:f?kt(to,.76):_,dt=d&&g?null:ht;A(g?"skin":"cloth",W);let ut=w([[3.612,.143,.153,.012,ht,L*1.003],[3.756,.174,.173,-.024,ht,L*.973],[3.842,.166,.189,-.068,ht,L*.955],[3.946,.169,.159,-.041,ht,L*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,ht,L*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,ht,L*.889,.009],[4.389,.207,.218,-.033,ht,L*.849,.008],[4.542,.249,.262,-.029,dt,L*.821],[4.702,.277,.292,-.013,dt,L*.787],[4.816,.244,.257,-.01,dt,L*.753],[4.896,.156,.171,-.03,dt,L*.707],[4.91,.04,.034,-.02,null,L*.674]],T,5);if(d||!g){A("cloth",W);let gt=g?4.344:3.892,pt=u?_:S,Tt=[[0,.008,_],[.031,.054,v],[.074,.067,pt],[.153,.079,pt],[.173,.026,kt(pt,.61)],[.224,.054,pt],[.316,.036,pt],[.407,.047,pt],[.485,.051,pt],[.536,.045,pt],[.571,.028,pt]];for(let It=1;It<Tt.length;It++)I((Dt,Pt)=>{let[Ut,Ft]=Tt[It-1+Pt],Gt=vi(0,-te(Dt*un)*L),ct=Ft*(.95-.61*Gt)+.01*te(18*Dt);return ut(Dt*un,xr(4.902,gt+Ut*(g?1.018:1)+.036*pe(un*Dt)+.042*te(Dt*un*L+7*Ut)),ct)},T,Tt[It-1][2]);if(g){let It=Dt=>ut(Dt*un,xr(4.902,gt+.581278+.036*pe(un*Dt)+.042*te(Dt*un*L+3.997)),.028*(.95-.61*vi(0,-te(un*Dt)*L))+.01*te(18*Dt));I((Dt,Pt)=>Pt?[L*.641,4.954,-.019]:It(Dt),T,S)}}if(f||u){let gt=u?.342:L===1?.354:.319,pt=u?4.247:L===1?4.351:4.503,Tt=u?5.019:L===1?5.054:5.012;A(u?"silk":"suede",u?W:"pauldron"+C);let It=u?_:Vs,Dt=w([[pt-.03,.224,.257,-.022,Vs,L*.856,.008,.047],[pt,gt+.051,gt+.054,-.023,It,L*.857,.009,.042],[pt+.066,gt+.038,gt+.045,-.02,v,L*.858,.009,.041],[pt+.104,gt+.029,gt+.037,-.02,It,L*.833,.009,.032],[Tt-.249,gt+.056,gt+.051,-.017,kt(It,1.19),L*.782,.006,.036],[Tt-.129,gt,gt+.018,-.022,u?_:to,L*.726,.014,.026],[Tt-.056,gt*.887,gt*.731,-.014,It,L*.653,.016,.013],[Tt,.238,.226,-.01,It,L*.588],[Tt-.032,.008,.006,-.013,null,L*.558]],T,6,!1,(Pt,Ut)=>((u?.143:.102)*pe(Pt+L*1.02)+.04*pe(Pt*2-L*.35))*vi(0,1-(Ut-pt)*1.811));if(u){k(Dt,pt+.152,.03,v,.02,T);for(let Pt=0;Pt<T;Pt++){let Ut=un*Pt/T,Ft=(Gt,ct)=>Dt(Ut+un*Gt/T,pt+ct,.03);i.tri(Ft(-.357,.167),Ft(0,.229),Ft(.357,.167),v)}}else{A("suede","pauldron"+C);let Pt=(Ut,Ft,Gt=0)=>{let ct=2*Ut-1;return Dt(L*(1.143+1.596*ct),Hs(pt+.159+.112*nn(ct),Tt-.074-.086*ct*ct,Ft),.048+Gt+.048*(1-nn(ct)))};for(let Ut of[0,1])I((Ft,Gt)=>Pt(Ft,Ut,-.113*Gt),18,Ut?Vs:dn),I((Ft,Gt)=>Pt(Ut,Ft,-.061*Gt),4,Vs);for(let Ut=0;Ut<5;Ut++)I((Ft,Gt)=>Pt(Ft,(Ut+Gt)/5),18,kt(to,.743+Ut*.109));if(I((Ut,Ft)=>Pt(Ut,.822+.146*Ft,.006),18,kt(Zo,1.25)),A("metal","pauldron"+C),I((Ut,Ft)=>Pt(Ut,.09*Ft,.013),18,kt(v,.752)),a||I((Ut,Ft)=>Pt(Ut,.753+.026*Ft,.012),18,kt(Xe,.795)),e&&L===1)for(let Ut=0;Ut<3;Ut++){let Ft=.246+.064*Ut,Gt=(ct,Mt)=>Pt(Ft+.029*ct,.37+Mt*.137,.014);i.tri(Gt(-1,0),Gt(0,1),Gt(0,-1),v),i.tri(Gt(1,0),Gt(0,1),Gt(0,-1),Xe)}for(let Ut=0;Ut<3;Ut++)E(Dt((.181+.766*Ut)*L,pt+.109,.011),.028,.031,.026,Xe,6,3)}}let _t=f?dn:r;A("leather",W);let bt=w([[2.996,.117,.148,.126,Jo,L*1.035],[3.052,.136,.159,.107,yn,L*1.036],[3.191,.156,.163,.089,tt,L*1.033,.012,.011],[3.257,.159,.164,.061,yn,L*1.031,.01,-.013],[3.432,.19,.198,.033,tt,L*1.012,.006,.023],[3.569,.21,.209,.013,yn,L*.995,.012,.052],[3.662,.209,.213,-.007,dn,L*.992,.003,.041],[3.713,.148,.136,-.01,null,L*.99]],T,5);if(e||u){A("suede",W);let gt=(pt,Tt,It=0)=>bt(pt+L*.56,3.157+.437*Tt+.064*nn(pt),.028+.036*(1-nn(pt))+It);for(let pt=-3;pt<3;pt++)I((Tt,It)=>gt((pt+It)*.269,Tt),5,kt(e?to:_,1-.15*nn(pt+.5)));for(let pt of[.051,.873])I((Tt,It)=>gt((Tt-.5)*1.611,pt+.032*It,.019),6,v);for(let pt of[-1,1])i.tri(gt(pt*.376,.463,.019),gt(0,.678,.02),gt(0,.183,.014),pt===1?v:Xe);A("leather",W)}for(let gt of[3.098,3.503])k(bt,pt=>gt+.062*pe(pt),.074,g?yn:dn,.023,T);for(let gt=0;gt<3;gt++)E(bt(1.247*L,3.178+gt*.171,.014),.024,.028,.028,Xe,6,3);let Et=f;A(Et?"leather":"skin",Y),w([[2.704,.071,.127,.16,_t,L*1.035],[2.779,.096,.17,.158,_t,L*1.055],[2.904,.099,.167,.147,_t,L*1.055],[2.999,.1,.133,.13,_t,L*1.041],[3.073,.099,.123,.121,null,L*1.035]],e?10:7),e&&E([L*1.138,2.869,.134],.022,.066,.073,Xe,8,3),A(!Et||e?"skin":"leather","fingers"+C);for(let gt=0;gt<4;gt++){let pt=.274-.079*gt,Tt=2.473+.029*nn(gt-1)+.023*(gt===3),It=e?r:Et?dn:r;w([[Tt,.007,.008,pt+.014,It,L*.928],[Tt+.031,.029,.03,pt+.014,It,L*.946],[Tt+.101,.032,.034,pt+.014,kt(It,.87),L*1.009],[2.717,.04,.04,pt,Et?dn:It,L*1.048],[2.775,.029,.031,pt-.005,null,L*1.049]],e?7:5)}A(Et?"leather":"skin",Y),w([[2.636,.01,.012,.309,_t,L*.922],[2.729,.045,.043,.322,_t,L*.935],[2.824,.057,.051,.302,_t,L*.973],[2.936,.051,.065,.231,null,L*1.033]],e?8:6)}}var{sin:$o,cos:bl,PI:_l,pow:l6,abs:qa,exp:vd,sqrt:C7,min:f6,max:yd}=Math,Gs=(i,t,e)=>new At(i).lerp(new At(t),e);function Eh(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:o}=i,a=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=a&&(t||o||n!=="gardener"&&s%4===2),f=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,h=e?157:t?155:152+(s%4-2)*3;return{square:a,width:l,beard:c,hood:f,side:u,eye:h}}function h6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:o,elder:a,hero:l,seed:c}=i,{beard:f,hood:u,eye:h}=t,p=document.createElement("canvas"),d=l?768:i.plain?192:448;p.width=d,p.height=d*2;let g=p.getContext("2d"),x=(D,z,V)=>"#"+Gs(D,z,V).getHexString(),m=(D,z)=>"#"+new At(D).multiplyScalar(z).getHexString(),y=x(e,"#fff0c9",.26),_=x(e,"#ffe8bd",.17),v=x(e,"#a73d31",.54),S=m(x(e,"#662e39",.51),.59),b=x(e,"#b14b3e",.37),T=m(x(S,"#281824",.57),.59),A=x("#190f19",n,.043),w=m(x("#26161a",n,a?.45:.36),.59),E=(D,z,V=1)=>{g.globalAlpha=V,g.fillStyle=D,g.fill(new Path2D(z)),g.globalAlpha=1},I=(D,z,V,N,k,R=1)=>{g.fillStyle=D,g.globalAlpha=R,g.beginPath(),g.ellipse(z,V,N,k,0,0,2*_l),g.fill(),g.globalAlpha=1};function H(D,z,V,N,k,R=1,O=0){g.save(),g.translate(z,V),g.rotate(O),g.scale(N,k);let U=g.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,D),U.addColorStop(1,D+"00"),g.fillStyle=U,g.globalAlpha=R,g.fillRect(-1,-1,2,2),g.restore()}function M(D,z,...V){let N=g.createLinearGradient(0,D,0,z);return V.forEach((k,R)=>N.addColorStop(R/(V.length-1),k)),N}for(let D of[0,1]){g.setTransform(d/1e3,0,0,d/1e3,d*.5,D*d),g.fillStyle=M(93,995,S,e,e,b,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),H(_,-10,380,306,218,.61),H(S,0,269,399,138,u?.76:.25);for(let V of[-1,1]){let k=function(){return M(-24,30,x(w,n,.21),w,A)};if(g.save(),g.scale(V,1),E(S,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(y,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),H(v,226,645,163,106,.32,-.28),H(_,242,605,83,49,.461,-.25),H(S,180,521,147,95,.72,-.19),H(T,119,505,91,72,.57,-.37),E(S,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(_,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(S,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),H(T,124,800,16,9,.31),g.save(),g.translate(h,520+(a?7:0)),g.scale(r?1.02:1,o?1.24:r?1.16:a?.81:1),g.rotate(r?-.112:l?-.084:.037*$o(c*12)),E(T,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),D)E(A,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(x(b,_,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let R="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(R)),g.fillStyle=M(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),I("#201724",0,0,35,39),I(M(-32,33,"#120f1e","#15121a",s,x(s,"#f2ca78",.56)),0,0,29,33),I("#120e17",0,-2,16,20);for(let O=0;O<8;O++)I("#ffe8ad",21*bl(.5+O*.31),26*$o(.5+O*.31),1.1,2.1,.31);I("#fff5d7",-11*V,-7,5.7,5.7),I("#ffe8b3",13*V,9,2,2,.73),g.restore(),E(A,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(T,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(S,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(y,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(a||!r&&c%3===0)&&E(S,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let N=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(V===1?9:-3)),g.rotate(N+(l?.032*V:.073*V)),g.scale(r?.907:.98,r?.64:l?1:.96),E(k(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(w,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}H(_,-7,598,29,101,.67),E(b,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(S,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(T,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),H("#ffe4b1",-15,659,38,12,.67),E(S,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:f?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let z=x(v,"#762838",r?.55:.32);if(E(z,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(x(z,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),H(T,132,-12,21,9,.37,-.35),H(T,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),H("#ffce9e",-8,21,59,7,.59),g.restore(),H(T,0,850,98,21,.57),H(_,-9,908,126,66,.57),f||!r&&!o){E(w,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",f?.83:l?.23:.097);for(let N=0;N<475;N++){let k=333*$o(491.14*N),R=696+292*qa(bl(38.63*N+c));R>878-.42*qa(k)&&qa(k)<288&&I(T,k,R,1.2,3.7,.26)}}if(r){for(let V=0;V<19;V++){let N=(141+92*bl(V*114))*(V%2?1:-1),k=638+$o(V*24.4)*23;I(S,N,k,3.1,2.8,.33)}l&&I(T,-173,730,6.2,6.1,.73)}l&&(E(S,"M-203 367 L-164 486 L-173 487Z",.84),E(_,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let P=new Di(p);return P.colorSpace=In,P.anisotropy=4,P}function bd(i,t){let e=Eh(t),{width:n,square:s,eye:r}=e,o=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],a={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([u,h,p,d,g],x)=>{let m=_l*(2*x-1),y=Math.sign(m)*_l*l6(qa(m)/_l,1.38),_=f6(1,yd(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&a[u]&&([h,p,d]=a[u]);let v=h*(1+_*(s?e.beard?.021:.029:t.hero?-.222:-.265))*$o(y)*n,S=qa(v),b=6.225-915e-6*u+(s?0:.062*_**1.19),T=bl(y),w=(p+d)*.5+(p-d)*T*.5;if(T>0){let E=(H,M,P,D)=>vd(-(((S-H)/P)**2+((u-M)/D)**2)),I=1-vd(-((T/.47)**2));w+=I*(s?42:26)*$o(y)**2,w+=g*(s?t.job==="gardener"?.76:1:.684)*yd(0,1-(S/(u<648?58:t.job==="gardener"?91:72))**1.42),w+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),w+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),w+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),w+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),w-=6*E(36,795,93,9),w+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[v*915e-6,b,w*915e-6,.5+(T>0?v:v<0?-449:449)*.001,1-u*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let f;for(let u of o){let h=Array.from({length:c+1},(p,d)=>l(u,d/c));if(f)for(let p=0;p<c;p++)i.quad(f[p],h[p],h[p+1],f[p+1],"#ffffff");f=h}return h6(t,e)}var{PI:kn,sin:Qt,cos:Ce,abs:cs,sqrt:u6,max:Ws,min:Ah}=Math,qe=2*kn,Qo="#c08a4a",_d="#f3d594";function yi(i,t){return new At(i).multiplyScalar(t)}function Ch(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function Md(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,job:l,east:c}=t,{width:f,side:u,beard:h,hood:p}=Eh(t),d=p&&r,g=d?"#c3b7a7":o?"#958c83":e?r?"#54242c":"#753824":Gs(s,"#46201b",.26),x=Gs(g,"#140f1c",d?.34:.45),m=Gs(g,d?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",d?.82:e?.389:.224),y=H=>i.part(H,"head");function _(H,M,P,D){let z;for(let V=0;V<=M;V++){let N=V/M,k=[];for(let R=0;R<=H;R++){let O=R/H;if(k.push([P(O,N),D(O,N)]),z&&R){let U=[z[R-1],z[R],k[R],k[R-1]];i.quad(...U.map(L=>L[0]),U.map(L=>L[1]))}}z=k}}let v=(H,M,P,D,z,V,N,k=12,R=7)=>_(k,R,(O,U)=>[H+D*Qt(kn*U)*Qt(qe*O),M-z*Ce(kn*U),P+V*Qt(kn*U)*Ce(qe*O)],(O,U)=>yi(N,.55+.65*U));function S(H,M,P,D=10,z=5){let V,N;for(let k=0;k<=D;k++){let R=k/D,O=new st(...H(R)),U=typeof M=="function"?M(R):M,L=new st(...H(R+1e-4)).sub(new st(...H(R-1e-4))).normalize();N||(N=cs(L.y)<.93?new st(0,1,0):new st(1,0,0));let C=L.clone().cross(N).normalize();N=C.clone().cross(L).normalize();let B=Array.from({length:z},(W,Y)=>O.clone().addScaledVector(C,U*Ce(Y*qe/z)).addScaledVector(N,U*Qt(Y*qe/z)).toArray());if(V)for(let W=0;W<z;W++){let Y=(W+1)%z;i.quad(V[W],B[W],B[Y],V[Y],P)}V=B}}let b=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],T=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],A=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function w(H,M,P,D,z,V,N=x,k=.54,R=0,O=0){let U=$=>Ch(H,M,P,D,$),L=t.plain||z<.036?A:O&&e?b:T,C=L.length,B=t.plain?4:O?e?11:8:z<.04?5:e?8:6,W=[],Y=new st(...V).normalize(),J=null;for(let $=0;$<=B;$++){let F=$/B,X=new st(...U(F+1e-4)).sub(new st(...U(F-1e-4))).normalize(),Q=Y.clone().cross(X).normalize();J&&(J.dot(Q)<0&&Q.negate(),Q.lerp(J,.58).addScaledVector(X,-.58*J.dot(X)).normalize()),J=Q;let j=Q.clone().applyAxisAngle(X,R*(F-.31)),G=X.clone().cross(j).normalize(),nt=z*(.36+.867*Qt(kn*(.174+.826*F)))*(1-F**2.04)*Ah(1,.17+5*F);W.push([new st(...U(F)),j,G,nt])}_(C,B,($,F)=>{let[X,Q,j,G]=W[Math.round(F*B)],[nt,lt]=L[Math.round($*C)%C];return X.clone().addScaledVector(Q,G*nt).addScaledVector(j,G*k*lt).toArray()},($,F)=>{let[X,Q,j]=L[Math.round($*C)%C],G=Ws(0,Q),nt=Ws(0,1-cs((F-.36-.12*X+.046*Qt(H[1]*57))*4.1)),lt=cs(X+.28)<.2?.21:.035,ot=G*(lt+nt*nt*.28)*(O?1:.49);return yi(Gs(N,m,ot),j*(.58+.644*Qt(kn*(.086+.91*F))))})}for(let H of[-1,1]){y("skin");let M=H*.327*f;if(v(M,5.697,-.012,.062,.114,.068,Gs(n,"#993d2c",.19),9,5),v(M+H*.023,5.708,.03,.032,.071,.025,Gs(n,"#6f2827",.53),7,5),S(P=>[M+H*(.015+.026*Qt(P*kn)),5.782-.117*P,.042+.013*Ce(P*kn)],P=>.015*(1-.6*P),n,6,4),e&&H===-1||r&&!p||l==="sailor"){y("metal");let P=M+H*.017;v(P,5.613,.028,.02,.021,.026,_d,7,4),S(D=>[P+.033*Ce(D*qe),5.565+.052*Qt(D*qe),.028+.023*Ce(D*qe)],.008,Qo,12,4),e&&v(P,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}y("hair");let E=(H,M)=>{let P=H*qe,D=Ce(P),z=1.671-.71*D+.103*Ws(0,1-cs(D)*2)+.031*Qt(5*P),V=M*z,N=.48+.55*Ws(0,-D),k=.5+.5*Ce(P*17+2.3*M+Qt(7*P+M*5)),R=.5+.5*Qt(kn*Ah(1,M*1.32)),O=p?0:(.031*k+.022)*R*N*Ws(0,1-cs(M-.54)*3.12);return[(.364*f+O)*Qt(P)*Qt(V),5.771+(.517+O)*Ce(V),-.037+(.471+O)*Ce(P)*Qt(V)]};_(e?48:t.plain||p?22:36,10,E,(H,M)=>yi(x,(1.31-.41*M+.143*Qt(qe*17*H+M*3.1))*(.95+.19*Ce(qe*H))));let I=l==="gardener"||!e&&(c||a%5===0);if(!p&&!(e&&r)){for(let M of[-1,1]){w([M*.265,6.039,.198],[M*.353,5.957,.146],[M*.347,5.765,.148],[M*.289,5.664,.178],.078,[M,0,.47],x,.45,-M*.49),w([M*.257,5.982,.211],[M*.346,5.892,.203],[M*.316,5.831,.178],[M*.303,5.732,.217],.036,[M,0,.47],g,.58,-M*.38);for(let P=0;P<3;P++){let D=5.94+P*.077;w([M*(.267-P*.038),D+.01,.212],[M*.458,D+.079,.047],[M*.399,D+.021,-.218],[M*(.215-P*.065),D-.182,-.379],.088,[M,.23,0],P===2?g:x,.49,.39*M,P===2)}for(let P=0;P<4;P++){let D=.134+P*.286,z=Qt(D),V=Ce(D),N=M*z,k=.037*Qt(13*D+M),R=.043*Ce(17*D-M);e?(w([N*.327,5.757,-.396*V],[N*.434,5.604,-.519*V],[N*.264+R,5.481,-.376*V],[N*.266-.039,5.366+.035*P+k,-.286*V],.083,[N,0,-V],x,.328,.525*M),w([N*.244,6.172,-.231*V],[N*.457+R,6.015,-.548*V],[N*.446,5.793+k,-.578*V],[N*.291+.067,5.654+.025*P+k,-.41*V],.117,[N,.248,-V],x,.52,.671*M)):w([N*.259,6.093,-.228*V],[N*.478+R,5.918,-.638*V],[N*.406,5.606,-.518*V],[N*.261+.054,5.391+.039*P+k,-.313*V],.119,[N,.113,-V],x,.478,.596*M,P%2===1)}w([M*.237,6.017,.233],[M*.323,6.027,.251],[M*.406,5.873,.111],[M*.37,5.864,-.12],.069,[M,.153,.619],x,.539,M*.634),e&&w([M*.176,6.067,.216],[M*.221,6.129,.374],[M*.336,5.962,.168],[M*.393,5.936,.05],.089,[M,.153,.613],x,.524,M*.646)}let H=(M,P,D,z,V,N=.55,k=g,R=.21,O=[0,.65,1])=>w(...[M,P,D,z].map(([U,L,C])=>[u*U,L,C]),V,[u*O[0],O[1],O[2]],k,N,u*R,1);if(I){for(let M=-2;M<=2;M++){let P=M*.124,D=.04*M*M-.022*M;w([P,6.018-D*.32,.219-.027*M*M],[P*1.081-.084,6.395-D,.256],[P+.062,6.346-D*.74,-.322],[P*.22,6.072,-.458],.124,[P,1,.16],M===1?x:g,.62,-P*.76,1)}H([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,x,-.38),H([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),H([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),H([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,x,-.57),H([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||H([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,x,14,7);for(let M of[-1,1]){let P=M*u;for(let D=0;D<3;D++){let z=D/2;w([P*(.288-.156*z),5.983+.143*z,.141],[P*(.437-.172*z),6.175+.153*z,-.039],[P*(.363-.14*z),6.012+.23*z,-.359],[P*(.167-.163*z),5.817+.092*z,-.491],.131,[P*(1-z),.41+z,-.48],D===1?g:x,.619,-P*.55,D===1)}w([P*.253,6.125,-.194],[P*.201,6.082,-.482],[P*.006,5.912,-.549],[-P*.149,5.738,-.492],.126,[P*.59,.21,-1],x,.49,-P*.55,1)}H([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),H([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,x,.56,[-1,.682,.216]),H([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,x,.68,[0,1,.2]),H([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),H([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),H([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,x,-.24),H([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),H([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,x,-.37),H([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),H([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,x,-.25,[.823,.84,.44]),H([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),H([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,x,.5),t.plain||(H([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),H([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),H([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),H([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(I||r){v(0,6.056,-.469,.166,.173,.148,x);for(let M=0;M<4;M++){let P=M*kn*.5+.219,D=(z,V,N)=>[z*Ce(P)-V*Qt(P),6.049+z*Qt(P)+V*Ce(P),-.46+N];w(D(-.131,-.086,.073),D(-.22,.196,.024),D(.108,.239,-.186),D(.135,-.065,-.097),.11,[-Qt(P),Ce(P),-1],g,.66,.424,1)}y("metal"),S(M=>[.177*Ce(M*qe),6.029+.149*Qt(M*qe),-.389+.063*Qt(M*qe)],.021,Qo,16,5),y("hair")}}if(e&&!r){y("silk");let H=(M,P)=>{let D=qe*M,z=Ce(D),V=Qt(D),N=.382+.015*Qt(kn*P)+.005*Qt(2*qe*P+.9*V);return[N*V,5.796+.134*z+.093*P+.036*V-.018*Qt(P*kn+D*2),-.045+(N+.088)*z]};_(50,7,H,(M,P)=>yi("#992834",.73+.29*Qt(P*qe*1.8+3*Qt(8*M))+.19*P)),S(M=>H(M,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let M=0;M<2;M++){let P=D=>Ch([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*M,5.41+.416*M,-.61],[.468+.18*M,5.212+.309*M,-.48-.19*M],D);_(5,10,(D,z)=>{let[V,N,k]=P(z),R=D-.5;return[V+.105*R,N+R*.123*(M?-1:.33)+.086*R*R*z,k+R*.096+.019*Qt(qe*D+z)]},(D,z)=>yi(M?"#862331":"#a62b32",.81+.29*Ce(D*qe+z*5)))}y("metal"),S(M=>[.268+.059*Qt(M*qe),5.692+.047*Ce(M*qe),-.466+.036*Qt(M*qe)],.013,Qo,17,5),y("hair")}if(e&&r){let H="#222435",M="#4b3025",P="#802336";for(let O of[-1,1])w([.197*O,5.978,.226],[.359*O,5.819,.221],[O*.222,5.639,.254],[O*.331,5.367,.319],.07,[O,.21,.65],g,.621,.588*O,1),w([.231*O,5.951,.224],[.37*O,5.819,.196],[O*.251,5.558,.234],[O*.222,5.484,.352],.03,[O,.21,.65],x,.539,.318*O),w([.259*O,5.972,-.117],[.416*O,5.745,-.219],[.304*O,5.446,-.107],[.407*O,5.196,-.201],.141,[O,0,0],g,.55,.73*O,1),w([.221*O,5.95,-.184],[.482*O,5.688,-.312],[.29*O,5.388,-.361],[.474*O,5.256,-.408],.135,[O,0,-.6],x,.54,.554*O,1),w([.243*O,5.928,-.125],[.433*O,5.692,-.124],[.289*O,5.442,-.01],[.366*O,5.241,-.098],.078,[O,.093,.368],g,.58,.627*O,1),w([.294*O,5.815,-.134],[.439*O,5.652,-.241],[.359*O,5.376,-.129],[.471*O,5.277,-.207],.069,[O,0,.077],g,.54,.679*O,1);for(let O=-3;O<=3;O++){let U=.356*O,L=Qt(U),C=Ce(U),B=.12*Qt(17*U);w([.337*L,5.993,-.351*C],[.389*L+B,5.73,-.617*C],[.419*L+.12-B,5.448,-.536*C],[.356*L+.084-B,5.204+.068*Qt(19*U),-.381*C],.131,[L,0,-C],O%2?x:g,.571,.593,1),O%2&&w([L*.325,5.761,-.297*C],[L*.445+.13,5.628,-.627*C],[L*.462+.103,5.431,-.533*C],[L*.412-.065,5.247,-.53*C],.058,[L,0,-C],g,.607,.8,1)}w([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),w([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],x,.66,-.27),y("silk");let D=(O,U,L)=>{let C=qe*O,B=Qt(C),W=Ce(C);return[B*U,5.965+.052*B+.025*W+L,-.044+W*(U+.061)]};_(48,7,(O,U)=>D(O,.371+.018*Qt(kn*U),-.049+.19*U+.014*Qt(U*kn+qe*O)),(O,U)=>yi(P,.98+.26*Qt(O*9.4+U*12))),_(48,10,(O,U)=>{let L=u6(1-U*U),C=O*qe;return[.393*L*Qt(C),6.017+.369*U+L*(.052*Qt(C)+.025*Ce(C)),-.044+.454*L*Ce(C)]},(O,U)=>yi(H,.61+.77*U));let z=(O,U)=>{let L=O*qe,C=.5+.5*Ce(L*3-.19),B=.354+.355*U+.112*U*(1-C)-.23*U*U*C;return D(O,B,.072-.181*U+.151*U*U+.343*U**2.54*C)};y("leather"),_(72,12,z,(O,U)=>yi(H,.64+.52*U+.22*Ce(O*19))),S(O=>z(O,1),.025,M,84,7),y("silk"),S(O=>z(O,.998),.019,"#b98652",84,6),S(O=>z(O,.91),.006,Qo,84,5),y("metal");let[V,N,k]=z(.012,.814);v(V,N,k+.012,.089,.098,.026,Qo,10,5),v(V,N,k+.035,.067,.071,.018,"#163b48",10,5);for(let O=0;O<8;O++){let U=(C,B,W)=>[V+B*Qt(C),N+B*Ce(C),k+W],L=O*kn/4;i.tri(U(L-.74,.021,.058),U(L+.74,.021,.058),U(L,O%2?.049:.09,.062),O%2?Qo:_d)}v(V,N,k+.063,.02,.021,.017,"#34bcba",8,4),y("silk");let R=O=>Ch([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],O);_(8,23,(O,U)=>{let[L,C,B]=R(U),W=2*O-1,Y=W*.117*(1-.17*Ce(53*U))*Qt(kn*U)**.76;return[L+Y,C-.085*cs(Y)*4+.039*Qt(23*U)*Y,B+.62*Y]},(O,U)=>yi(Gs("#137e84","#7fc6b1",U*U),O<.5?.62:1.03)),S(R,O=>.01*(1-.92*O),"#deba73",21,5)}if(h){let H=(M,P)=>{let D=cs(M),z=1-P,V=(.335*z+.216*P+.028*Qt(kn*P))*Qt(M*1.54),k=(5.424+.317*D**1.418+.025*Ws(0,1-cs(M)*13))*z+(5.221+.218*D**2)*P,R=.036+.326*Ce(1.515*M)+.042*Qt(P*kn)-.054*P**3-.087*D*P;return[f*V,k,R]};_(e?36:20,7,(M,P)=>H(2*M-1,P),(M,P)=>yi(x,.79-.39*P+.1*Qt(68*M))),v(0,5.371,.212,.22,.135,.136,x,14,6);for(let M=-4;M<=4;M++){let P=M*.215,D=H(P,0),z=H(P,.37),V=H(P*.948,.767),N=H(P*.812,1);N[1]+=.017*Qt(M*7)+.025*cs(P)-.009,V[0]+=.021*Qt(M*7),N[0]*=.743,N[2]-=.017,D[2]-=.021,D[1]+=.008,z[2]+=.013*Qt(M*3.23),w(D,z,V,N,.064+.014*(1-cs(P)),[P*1.45,-.1,1-cs(P)],x,.487,.31,M%2===0&&e)}for(let M of[-1,1])w([.257*M,5.673,.005],[.341*M,5.548,-.064],[.278*M,5.422,.017],[M*.123,5.301,.223],.122,[M,-.436,0],x,.497,.23),w([.326*M,5.749,.106],[.354*M,5.589,.077],[.313*M,5.441,.209],[M*.112,5.321,.298],.077,[M,0,.431],x,.53,.49*M,1),w([.244*M,5.598,.153],[.312*M,5.535,.244],[.228*M,5.407,.329],[.071*M,5.282,.362],.071,[M,0,.58],x,.473,.453*M),w([.276*M,5.666,.125],[.376*M,5.578,.109],[.311*M,5.418,.256],[M*.134,5.274,.339],.073,[M,0,.433],x,.484,.69*M),w([.299*M,5.61,.186],[.291*M,5.53,.219],[.263*M,5.405,.34],[M*.107,5.286,.352],.059,[M,0,.717],x,.56,.63*M,1),w([.298*M,5.619,.155],[.299*M,5.568,.21],[.267*M,5.456,.292],[M*.231,5.439,.333],.041,[M,0,.7],x,.42,.221*M),w([.001*M,5.555,.355],[.053*M,5.558,.422],[.12*M,5.511,.388],[.204*M,5.474,.316],.047,[0,0,1],x,.661,.39*M,1),w([.009*M,5.548,.353],[.036*M,5.553,.407],[.125*M,5.507,.411],[.172*M,5.452,.329],.023,[0,0,1],x,.533,.56*M)}if(p){for(let D of[-1,1])w([D*.008,6.222,.14],[D*.091,6.045,.434],[D*.265,5.964,.34],[D*.275,5.672,.225],.093,[D*.41,.224,1],g,.607,.29*D,1),w([D*.048,6.154,.115],[D*.047,6.023,.432],[D*.236,5.928,.398],[D*.259,5.729,.259],.064,[D*.31,.29,1],x,.55,.59*D,1),w([D*.216,5.988,.196],[D*.299,5.757,.241],[D*.243,5.448,.271],[D*.346,5.214,.358],.088,[.47*D,0,1],x,.61,-.48*D,1),w([D*.251,5.946,.154],[D*.317,5.632,.297],[D*.236,5.451,.296],[D*.274,5.131+.066*D,.359],.062,[.41*D,0,1],g,.654,.48*D,1),w([D*.172,6.021,.178],[D*.264,5.848,.342],[D*.317,5.718,.345],[D*.234,5.443,.32],.038,[D*.327,0,1],g,.611,.481*D,1),w([D*.038,6.119,.21],[D*.079,6.049,.44],[D*.256,5.909,.397],[D*.247,5.823,.326],.024,[D*.4,.23,1],g,.646,.135);i.part("cloth","neck");let H=t.b?.culture==="roma"?"#412735":"#523650",M=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],P=(D,z,V=0)=>{let N=z*(M.length-1),k=Ws(0,Ah(M.length-2,Math.floor(N))),R=N-k,[O,U,L,C]=M[k].map((J,$)=>J*(1-R)+M[k+1][$]*R),B=C+(qe-2*C)*D,W=Ce(B),Y=(.038*Ce(B*7+z*4)+.021*Qt(B*4-z*5))*(1-z);return z>.9999?[0,6.371+V,-.07]:[(U+Y+V)*Qt(B),O+.024*W-.054*Ws(0,(z-.707)*3.4)*W,-.07+(L+Y+V)*W+.121*Ws(0,W)**3]};_(34,12,P,(D,z)=>yi(H,.58+.51*z+.129*Qt(D*41+4*z)+.09*Ce(D*17-z*6))),_(34,12,(D,z)=>P(D,z,-.039),()=>yi(H,.245));for(let D of[0,1]){let z=(V,N)=>P(D,V*.83333333,N);_(3,18,(V,N)=>z(N,-.04+.041*V),(V,N)=>yi(H,.22+.42*V)),S(V=>z(V,-.013),.027,yi(H,1.41),20,6),i.part("silk","neck"),S(V=>z(V,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Sl,sin:Re,cos:ki,abs:Ko,max:Ih,min:Lh,acos:wd,atan2:Ya,hypot:Tl,floor:d6}=Math,p6=Sl*2,Xs=i=>Ih(0,Lh(1,i));function je(i,t,e){let n=Xs((e-i)/(t-i));return n*n*(3-2*n)}function m6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function Sd(i,t,e,n){let{rise:s,reach:r}=t,o=n?s*Xs((i-.296)/2.784):s;return i+o-(e?r*Xs((4.52-i)/1.47):0)}function g6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand")||a.startsWith("fingers"),c=a.startsWith("leg");e.setY(r,Sd(o,t,l,c));let f=c&&o>.296&&o<3.08?1+t.rise/2.784:l&&o>3.05&&o<4.52?1+t.reach/1.47:1;if(f!==1){let u=n.getX(r),h=n.getY(r)/f,p=n.getZ(r),d=1/(Tl(u,h,p)||1);n.setXYZ(r,u*d,h*d,p*d)}}}function x6(i,t){let e={},n=[];function s(u,h,p,d,g){let x=e[u]=new Xr;x.name=u;let m=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),y=u.startsWith("shin")||u.startsWith("foot");return x.userData.anchor=new st(p,Sd(d,t,m,y),g),x.position.copy(x.userData.anchor),h&&x.position.sub(h.userData.anchor),(h||i).add(x),x.userData.index=n.length,n.push(x),x}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("cape",o,0,4.87,-.325),l=s("hem",a,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let c=s("scarf",o,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let u of[-1,1]){let h=u<0?"-":"+",p=s("thigh"+h,r,u*.335,3.08,0),d=s("shin"+h,p,u*.35,1.668,.07);s("foot"+h,d,u*.36,.296,0);let g=s("upper"+h,o,u*.755,4.765,0);s("plate"+h,o,u*.66,4.785,-.014);let x=s("forearm"+h,g,u*.951,3.853,-.06),m=s("hand"+h,x,u*1.035,3.05,.122);s("fingers"+h,m,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let f=new Vo(n);return i.bind(f),i.geometry.addEventListener("dispose",()=>f.dispose()),e}function v6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function c(f,u,h){o[l]=t[f].userData.index,a[l++]=1-h,h>0&&(o[l]=t[u].userData.index,a[l++]=h)}for(let f=0;f<r;f++){l=f*4;let u=s.getX(f),h=s.getY(f),p=s.getZ(f),d=u<0?"-":"+",g=n[f]||(h>5.19?"head":Ko(u)>.761&&h>2.43?"arm"+d:h<2.96?"leg"+d:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",je(4.96,5.39,h));break;case"torso":c("hips","chest",je(3.19,4.01,h));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,je(2.798,2.705,h));break;case"cape":h>4.56?c("chest","cape",je(4.88,4.56,h)):h>3.88?c("cape","hem",je(4.38,3.88,h)):c("hem","cape"+d,je(3.88,3.09,h)*je(.04,.53,Ko(u)));break;case"scarf":p>-.93?c("chest","scarf",je(-.29,-.93,p)):c("scarf","tip",je(-.95,-1.97,p));break;case"arm-":case"arm+":{let x=g[3];if(h>4.35){let m=je(.492,.81,Ko(u))*je(5.1,4.58,h);c("chest","upper"+x,Ih(m,je(4.78,4.4,h)))}else h>3.45?c("upper"+x,"forearm"+x,je(4.12,3.59,h)):c("forearm"+x,"hand"+x,je(3.19,2.945,h));break}case"leg-":case"leg+":{let x=g[3];h>2.19?c("hips","thigh"+x,je(3.154,2.72,h)):h>.82?c("thigh"+x,"shin"+x,je(1.95,1.386,h)):c("shin"+x,"foot"+x,je(.52,.214,h));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||d),je(3.17,2.55,h));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new hr(o,4)),i.setAttribute("skinWeight",new $t(a,4)),g6(i,e),delete i.userData.bones}var y6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],b6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function _6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Rh=new st(1,0,0),Ph=new st(0,0,1),Ml=new st,ja=new ye,wl=new ye;function M6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Tl(t.y,t.z),lowLen:Tl(e.y,e.z),highAngle:Ya(t.z,-t.y),lowAngle:Ya(-e.z,-e.y)}}function w6(i,t,e,n,s,r){let{upLen:o,lowLen:a,highAngle:l,lowAngle:c}=r,f=i["thigh"+t],u=i["shin"+t],h=i["foot"+t],p=n.pitch*s,d=.291*ki(p)+(p>0?.452:-.184)*Re(p)+n.lift*s;Ml.copy(f.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-Ml.x,x=p>0?.452:-.184,m=Ml.y-d,y=n.z-Ml.z+.291*Re(p)+x*(1-ki(p)),_=Math.sqrt(g*g+m*m-.025*.025),v=Lh(o+a-2e-4,Tl(_,y)),S=Ya(g,m)-Ya(e*.025,_),b=Ya(-y,_),T=b-wd((o*o+v*v-a*a)/(2*o*v))+l,A=b+wd((a*a+v*v-o*o)/(2*a*v))-c;wl.setFromAxisAngle(Ph,S).multiply(ja.setFromAxisAngle(Rh,T)),f.quaternion.copy(i.hips.quaternion).invert().multiply(wl),u.rotation.x=A-T,wl.multiply(u.quaternion),h.rotation.set(p,e*n.yaw,0,"YXZ"),h.quaternion.premultiply(wl.invert())}function S6(i,t,e){let n=new ye,s=new ye,r=new ye,o=new st,a=new st,l=new st(0,1,0);return t?(o.set(-.29,-.701,.586),s.setFromAxisAngle(Rh,-Sl/2).multiply(ja.setFromAxisAngle(Ph,Sl/2))):(e?o.set(-.401,-.804,.314):o.set(-.776,-.271,.479),s.setFromAxisAngle(Rh,e?-1.583:-2.684).multiply(ja.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(a.copy(i["forearm-"].position).normalize(),o.normalize()),t?o.set(.699,.381,.367):e?o.set(.079,.061,.86):o.set(-.041,.824,.184),a.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(ja.setFromUnitVectors(a,o.normalize())),s.premultiply(ja.copy(n).invert()),r.setFromAxisAngle(Ph,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function Td(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=e.job==="trader",a=e.job==="gardener",l=n?.531:a?.448:o?.332:e.job==="neighbor"?.482:.402,c=n?.343:a?.348:o?.355:.394,f=new qt,u=new Bo(i,t);f.add(u);let h=m6(e),p=x6(u,h),d=M6(p),g=e.kind==="reach",x=e.kind==="stride";v6(i,p,h),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:m,chest:y,head:_,scarf:v,tip:S,cape:b,hem:T}=p,A={},w=S6(p,n,o),E=f.userData;E.bones=p,E.stepScale=x?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let I=0;E.blink={get value(){return I},set value(V){I=Xs(V),t.userData.lids&&(t.userData.lids.value=I),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=I)}};let H=s%2?1:-1,M=n?0:s*1.413;function P(V,N,k,R=0){let O=N/p6,U=O-d6(O),L=1-k,C=V+M,B=Re(C*(n?1.78:o?1.926:1.521)),W=Re(.813*C),Y=je(.392,.93,W)-je(-.25,-.87,W),J=H*(.61+.21*ki(C*1.183))+.55*Re(.734*C-.43),$=Re(N),F=ki(N+(n?1.306:-.18)),X=n?-ki(N-.528):-Re(N-.127),Q=ki(N*2-(n?.967:.51)),j=n?.228+.146*Q:.17+(o?.067:.095)*Q,G=X*k,nt=L*J,lt=.052+.008*B+(o?.007:.013)*(1-Lh(1,Ko(J)));m.position.set((n?.054:o?.079:.105)*G+.113*nt,m.userData.anchor.y-lt*L-j*k*(x?1.24:1),L*(.015*B-.034)+.028*k*Q),m.rotation.set(.011*k*Q,(n?.204:o?.157:.133)*k*F+.127*L*H,-(o?.073:.044)*G-.031*nt,"YXZ");let ot=n?.239:a?.086:o?.011:.043,tt=(n?.482:o?.297:.367)*k*ki(N+(n?1.504:-.142)),it=(n?.206:.166)*L*H;y.rotation.set(ot*k+(r?.086:0)+.022*B+.019*k*Re(2*N-.21)+.067*R,-tt-it+L*(.057*Re(C*.83)+(n?.146:o?.092:-.125)*R),(o?.112:.091)*G-.006*nt,"YXZ"),_.rotation.set(-ot*k*.843-.018*B+.027*ki(C*1.26)+(n?.162:o?.103:.031)*R,tt*.594+L*(.192*Y+.046*H-(n?.206:o?.142:-.113)*R),-.039*G+.043*L*Re(C*1.183-.139),"YXZ");let ft=(n?N:V*6)+M;v.rotation.set(.042*Re(V*2.2+M)+k*(.26+.094*Re(ft)),.066*ki(V*2.81)+k*.14*$,-.072*Re(V*2.52)),S.rotation.set(.119*Re(V*2.6-.82)+k*.226*Re(ft-.93),.077*Re(V*2.33-.83)+k*.15*ki(ft),.061*W),b.rotation.set(.041+.058*Re(C*1.9)+k*(.302+.087*Re(2*N-.61)),.046*Re(C*1.691)+.102*k*F,.042*G),T.rotation.set(.086+.087*Re(C*1.9-.86)+k*(.167+.142*Re(2*N-1.44)),.078*Re(C*1.67-.58)+.109*k*$,.054*G);for(let Z of[-1,1]){let q=Z<0?"-":"+";p["cape"+q].rotation.set(.117*Re(C*1.92-1.31+Z*.83)+k*.174*Re(2*N-1.923+Z),.108*Re(C*2.04+Z*1.73)+.095*G,Z*.061*ki(C*1.615));let at=Z<0?U:(U+.5)%1;_6(at,n?b6:y6,A);let ht=Re(Sl*Xs((at-(n?.157:.555))/(n?.843:.445)));A.lane=l*L+k*(c+ht*(n?.065:o?.044:.079)),A.yaw=(n?.178:.127)*L+k*((n?.025:.08)+ht*.122),A.z=A.z*k*E.stepScale+L*H*Z*(n?.242:o?.212:.097),x&&(A.lift*=1.32),w6(p,q,Z,A,k,d);let dt=p["upper"+q],ut=p["forearm"+q],_t=p["hand"+q],bt=-Z*k*ki(N+(n?1.468:-.215))*(g?.661:1),Et=Z<0?Xs(E.gesture.value/2.5):0,gt=Et*(2-Et)*(g?.836:1),pt=L*(.168+.081*Z*H+.032*Re(C*1.42+Z*.51)),Tt=(n?.879:o?.383:a?.566:.494)*bt,It=(n?.054:o?.144:a?.13:.091)*k,Dt=(n?1.207:o?.318:a?.364:.286)*k,Pt=(n?.233:.045)*je(.14,.83,bt),Ut=g?Ih(o?.097:.042,.067+.016*B+.092*k):(n?.089:o?.051:.071)+.024*B+(a?.101:.043)*k;dt.rotation.set((pt+Tt+It)*(1-gt)-1.08*gt,-Z*(.038+.141*k+.021*W),Z*(Ut+.148*gt+Pt),"ZXY"),ut.rotation.set(-L*(.238+.075*H*Z)-Dt+.214*bt-1.061*gt,Z*(.048*L+.081*k),Z*(.024+.042*gt),"XYZ"),_t.rotation.set(.069+L*.049+.071*bt+.121*Et+.071*L*Re(C*1.71+Z),-Z*(.108+.143*k+.097*L*ki(C*1.63+Z)),Z*(.021+.163*Et*Re(5.34*V+M))),p["fingers"+q].rotation.z=-Z*(.138+L*(o?.064:n?.172:.12)+.054*B+(n?.91:.211)*k-.108*gt),Z<0&&R>0&&(dt.quaternion.slerp(w.upper,je(0,.87,R)),ut.quaternion.slerp(w.elbow,je(.22,1,R)),_t.quaternion.slerp(w.palm,je(.31,1,R)),_t.rotation.x+=(a?.241*Re(7.22*V):o?.139*Re(3.223*V):.023)*R,p["fingers-"].rotation.z+=R*(n?1.12:-.223)),p["plate"+q].rotation.set(dt.rotation.x*.381,dt.rotation.y*.15,dt.rotation.z*.55)}}E.move=(V,N,k)=>{u.position.y=0,P(V,N,Xs(k/.48))},E.action=(V,N)=>{u.position.y=0,P(V,0,0,Xs(N))};let D=-1,z=0;return E.tick=(V,N,k=0)=>{u.position.y=N?-.19*Ko(Re(k)):0,E.blink.value=je(.101,.009,Ko((V+M)%4.117-3.672));let R=V-D;D<0||R<0||R>.24?z=N?1:0:z=Xs(z+(N?5.48:-6.4)*R),D=V,P(V,k,je(0,1,z))},P(0,0,0),{group:f,legs:[new qt,new qt],arms:[new qt,new qt]}}function Ed(i=!1){return Dh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function Dh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,c=md();xd(c,i),pd(c,i);let f=bd(c,i);Md(c,i),dd(c,i);let u=c.finish();if(!t&&a==="gardener"){let d=u.userData.bones,g=u.attributes.position;for(let x=0;x<d.length;x++)d[x]==="head"&&g.setY(x,g.getY(x)-.104)}let h=Td(u,gd(f),i),p=h.group;if(p.userData.trade=a,t){p.scale.set(l?.875:.956,1,l?.961:.99);let d=p.userData.bones.head;d.scale.set((l?.942:.96)/p.scale.x,l?.975:.969,.993),d.position.y-=l?.052:.028}if(!t){let d=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.91:a==="gardener"?1.008:a==="watch"?1.17:1+.036*(r%5),x=o==="giant"?2.11:o==="dwarf"?.72:1;p.scale.set(g,1,Math.sqrt(g)).multiplyScalar(d*x),p.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||o!=="human"?1:l?.982:.961)}return h}var Ad="pirate-next.captain.v1",ta={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed"],coat:["#194479","#87253e","#116354","#693d8c","#322f45"]},T6=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168"],E6={skin:["Honey","Peach","Bronze","Chestnut","Umber"],hair:["Plum","Ink","Copper","Gold","Silver"],coat:["Ocean","Claret","Jade","Violet","Midnight"]};function A6(){let i;try{i=JSON.parse(localStorage.getItem(Ad))}catch{}let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e in ta)t[e]=Number.isInteger(i?.[e])&&ta[e][i[e]]?i[e]:0;return t}function kh(i){i.group.removeFromParent(),i.group.traverse(t=>{t.isMesh&&(t.skeleton?.dispose(),t.geometry.dispose(),t.material.dispose())})}function Cd(i){let t=v=>i({skin:ta.skin[v.skin],hair:ta.hair[v.hair],female:!v.face,seed:v.face===2?17:16,uniform:[ta.coat[v.coat],T6[v.coat]]}),e=A6(),n=t(e);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return n;let s=document.createElement("style");s.textContent=`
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
 `;let r=document.createElement("button"),o=document.createElement("dialog");r.id="fitHero",r.textContent="Captain",o.id="tailor",o.setAttribute("aria-label","Create your captain"),o.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="20" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(s),document.body.append(r,o);let a=o.querySelector("input"),l=o.querySelector("[role=alert]"),c=o.querySelector(".portrait button"),f=o.querySelectorAll("[data-k]"),u,h,p,d,g=new bs,x=new Xo(16771785,2);x.position.set(4,7,6),g.add(x,new Go(16777215,13294079,1.85));function m(){if(!p)return;let v=d?4.1:2.03,S=d?3.72:5.34,b=v*.8,T=new Fo(-b,b,v,-v,.1,40);T.position.set(0,S,14),h.group.rotation.y=d?-.47:-.18,p.render(g,T)}function y(){for(let v of f)v.querySelectorAll("button").forEach((S,b)=>{let T=u[v.dataset.k]===b;S.setAttribute("aria-pressed",String(T)),S.className==="tone"&&(S.textContent=T?"\u2713":"")});h&&kh(h),h=t(u),g.add(h.group),m()}for(let v of f){let S=v.dataset.k;(E6[S]||["A","B","C"]).forEach((b,T)=>{let A=document.createElement("button");S==="face"?A.textContent=b:(A.className="tone",A.style.background=ta[S][T],A.title=b),A.setAttribute("aria-label",S+" "+b),A.onclick=()=>{u[S]=T,y()},v.append(A)})}function _(){r.textContent=e.name?"Captain \xB7 "+e.name.slice(0,10):"Captain"}return _(),r.onclick=()=>{u={...e},a.value=e.name,l.textContent="",d=!1,c.textContent="Full view",o.showModal(),c.focus();try{p=new Oo({alpha:!0,antialias:!0}),p.setSize(400,500,!1),c.before(p.domElement)}catch{l.textContent="Preview unavailable. You can still save."}y()},c.onclick=()=>{d=!d,c.textContent=d?"Portrait":"Full view",m()},o.onkeydown=v=>{v.stopPropagation(),v.key==="Enter"&&v.target===a&&a.blur()},o.querySelector(".cancel").onclick=()=>o.close(),o.querySelector(".save").onclick=()=>{u.name=a.value.trim();try{localStorage.setItem(Ad,JSON.stringify(u))}catch{l.textContent="Could not save. Check browser storage.";return}let v=n.group.parent;h.group.position.copy(n.group.position),h.group.rotation.copy(n.group.rotation),h.group.visible=n.group.visible,kh(n),Object.assign(n,h),v?.add(n.group),h=null,e=u,_(),o.close()},o.onclose=()=>{h&&(kh(h),h=null),p&&(p.domElement.remove(),p.dispose(),p.forceContextLoss(),p=null)},n}var{PI:Yn,cos:Tn,sin:Ve,abs:Uh,max:q7}=Math,Un=2*Yn,Rd="#e69842",El="#ffdc89",Al="#ffefd8",Pd="#5de8db",C6="#a4bcff",Id="#fd6040",eo=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Za=(i,t)=>new At(i).multiplyScalar(t);function Ld(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",h="head")=>i.part(u,h);function o(u,h,p,d){let g;for(let x=0;x<=h;x++){let m=x/h,y=[];for(let _=0;_<=u;_++){let v=_/u;if(y.push([p(v,m),d(v,m)]),_&&x){let S=g[_-1],b=g[_],T=y[_],A=y[_-1];i.quad(S[0],b[0],T[0],A[0],[S[1],b[1],T[1],A[1]])}}g=y}}function a([u,h,p],d,g,x=d,m=d,y=7){o(y,4,(_,v)=>[u+d*Ve(v*Yn)*Ve(_*Un),h-x*Tn(v*Yn),p+m*Ve(v*Yn)*Tn(_*Un)],(_,v)=>Za(g,.45+.77*v))}function l(u,h,p,d,g){let x=new st(...h).sub(new st(...u)).normalize(),m=new st(0,0,1).cross(x).normalize(),y=x.clone().cross(m);o(6,1,(_,v)=>{let S=new st(...eo(u,h,v)),b=p+(d-p)*v;return S.addScaledVector(m,b*Tn(_*Un)).addScaledVector(y,b*Ve(_*Un)).toArray()},(_,v)=>Za(g,.74+.35*v))}function c(u,h,p,d,g,x=0){let m=Math.atan2(h[1]-u[1],h[0]-u[0]);o(n?2:4,n?5:8,(y,_)=>{let[v,S,b]=eo(u,h,_),T=y*2-1,A=p*T*(.045+Ve(_*Yn)**.76)+x*Ve(_*Yn);return[v-A*Ve(m),S+A*Tn(m),b+.049*Ve(_*Yn)-.043*Uh(T)]},(y,_)=>new At(d).lerp(new At(g),_*_).multiplyScalar(.72+.37*y+.15*(y===.5)))}let f=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(h,p)=>{let d=Un*h,g=.491+.02*p;return[f*g*Ve(d),5.956+.1*Tn(d)+.074*p+.021*Ve(d)**2,(g+.018+.023*Tn(d))*Tn(d)-.019]},(h,p)=>p===.5?El:Rd),a([0,6.039,.531],.079,Rd,.103,.033),a([0,6.042,.554],.053,e==="gem"?Pd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let h=0;h<3;h++)c([u*.344,5.983,.239],[u*(.809-.095*h),6.287+.171*h,-.029],.071,C6,Al,u*.033);r("silk","chest");for(let h=0;h<2;h++){let p=h?7:9;for(let d=0;d<p;d++){let g=d/(p-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*h],m=[u*((h?1.489:1.941)-.826*g+.293*Ve(Yn*g)),(h?3.551:2.96)+2.227*g,-1.66-.228*g-.158*h];c(x,m,h?.163:.217,h?"#447bb4":"#6296d8",h?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),a([u*.403,4.542,-.379],.144,El,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let h of[-1,1]){let p=[h*.263,6.137,-.042],d=[h*.523,6.496,-.128],g=[h*.396,6.875,-.168],x=[h*.889,6.593,-.116];r("suede"),l(p,d,.117,.071,"#734236"),l(d,g,.076,.019,"#984c34"),l(d,x,.058,.016,"#995439"),l(d,[h*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,d].entries()){r();for(let _=-1;_<2;_++){let v=.918+_*1.013+.17*Ve(2.6*m+s);c(y,[y[0]+h*.261*Tn(v),y[1]+.239*Ve(v),y[2]+_*.099],.093,"#19604c",u,.039*h)}(m===1||m===2)&&(r("metal"),l(y,[y[0],y[1]-.14,y[2]],.009,.008,El),a([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let h=Uh(u),p=.138-.014*h,d=[u*.129,5.994,.107-.063*h],g=[u*.308,6.971-.173*h,.163-.134*h],x=m=>{let y=eo(d,g,.675);return[y[0]+p*Tn(Un*m/6),y[1]-u*.021*Tn(Un*m/6),y[2]+p*Ve(Un*m/6)]};for(let m=0;m<6;m++){let y=h===1?["#2574a0",Pd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],_=x(m),v=x(m+1),S=b=>eo(b,d,.968);i.quad(S(_),S(v),v,_,[y[0],y[0],y[m%2+1],y[1]]),i.tri(_,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",h=(g,x,m)=>[x*Ve(g),m+.039*Ve(4*g)*x+.097*x*Ve(g),.929*x*Tn(g)-.054],p=(g,x)=>{let m=Yn*x*.5;return h(Un*g,.904*Ve(m),6.058+.531*Tn(m)+.088*Ve(Yn*x))},d=n?24:38;o(d,8,p,(g,x)=>Za(u,.789+.32*Tn(x*Yn)+.069*Tn(9*Un*g))),o(d*2,3,(g,x)=>h(Un*g,.902-.569*x,6.058+.022*Ve(x*Yn)+.061*x),(g,x)=>Za(Al,.61+.173*Tn(d*Un*g)-.22*x)),o(d,2,(g,x)=>h(Un*g,.901+.013*Ve(x*Yn),6.056+.052*x),()=>Al);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*Tn(g*5);o(8,1,(_,v)=>{let[S,b,T]=p(x+v*.19*y*Ve(_*Un),m+v*.888*y*Tn(_*Un));return[S*1.008,b+.021-.009*v,T*1.008]},()=>Al)}}if(e==="reef"){let u=(h,p,d,g)=>eo(eo(h,p,g),eo(p,d,g),g);for(let h of[-1,1]){let p=(d,g)=>u([h*.361,5.498+.251*d,.024],[h*(.669+.174*d),5.337+.517*d,.057],[h*(.773+.148*d),5.416+.837*d,-.38],g);r(),o(16,5,(d,g)=>p(d,g*(1-.141*Uh(Ve(4*Yn*d)))),(d,g)=>new At(t.skin).lerp(new At(Id),g).multiplyScalar(.88+.18*Tn(8*Yn*d))),r("metal");for(let d=0;d<=4;d++)for(let g=0;g<3;g++)l(p(d/4,g/3),p(d/4,(g+1)/3),.017-.004*g,.013-.004*g,El)}r();for(let h=0;h<5;h++)c([0,6.03,.34-h*.161],[0,6.563+.18*Ve(h*.879),.137-h*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(h,p)=>{let d=.207-.147*p;return[d*Tn(Un*h),3.144+.19*p+.161*Ve(p*Yn)+d*Ve(Un*h),-.166-1.164*p]},(h,p)=>Za(t.skin,.8+.21*Ve(Un*h))),r("silk","hips");for(let h of[-1,1])c([0,3.35,-1.266],[h*.592,3.64,-1.714],.176,t.skin,Id,-.156*h)}}var{sin:vr,cos:Ja,PI:zh}=Math,Nh=2*zh;function Dd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#49242c",c="#935129",f="#edb75d",u="#cc7837",h="#1a6868";i.part("leather","chest");let p=(g,x,m,y,_,v,S)=>[g+y*vr(S),x+_,m+v*Ja(S)],d=(g,x,m,y)=>{let _=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*Nh),T=m(S/g*Nh);i.quad(_,v,T,b,typeof y=="function"?y(S):y),_=b,v=T}};if(r){let g=(m,y=0)=>_=>p(0,3.32,-.599,.371+.122*m+y,m*.912,.242+.061*m+y,_);i.part("suede","chest");let x=t.plain?6:13;for(let m=0;m<x;m++)d(20,g(m/x),g((m+1)/x),y=>(m+y)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])d(20,g(m,.012),g(m+.052,.016),m===.88?l:f);d(20,g(.995),g(1,-.029),u),d(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let y=m*2.4,_=-.647+.176*vr(y),v=.346*Ja(y),S=(T,A)=>[v*(.74+T*T*.92)+A*.078*vr(T*zh),4.18+(.355+.151*vr(7*m))*T,_-.223*T*T+.074*Math.abs(A)*vr(T*zh)],b=["#3a7b43","#66a13b","#85a04e"][m%3];for(let T=0;T<4;T++)for(let A of[-1,1])i.quad(S(T/4,A),S(T/4,0),S((T+1)/4,0),S((T+1)/4,A),A>0?b:new At(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[T,A,w]=S(1,0);for(let E=0;E<5;E++){let I=E*Nh/5,H=(M,P)=>[T+M*.087*vr(I+P),A+M*.087*Ja(I+P),w-M*.041];i.quad(H(0,0),H(.73,-.71),H(1,0),H(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(x,m,y,_,v,S)=>{let b=(T,A,w)=>[T*m,_+A*x,v+w*y];for(let T of[-1,1])i.quad(b(T,-1,-1),b(T,-1,1),b(T,1,1),b(T,1,-1),S),i.quad(b(-1,T,-1),b(-1,T,1),b(1,T,1),b(1,T,-1),S),i.quad(b(-1,-1,T),b(-1,1,T),b(1,1,T),b(1,-1,T),S)};g(.452,.45,.225,3.833,-.592,a?h:c),g(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,f);for(let x=0;x<(a?3:1);x++){let m=a?.091:.184,y=_=>v=>[_,4.27+m+(x-1)*m*.65+m*Ja(v),-.547-x*m*1.51+m*vr(v)];d(12,y(-.531),y(.531),a?"#ffdba0":h);for(let _ of[-1,1])d(12,y(_*.531),v=>y(_*.534)(0),f),d(12,y(_*.296),v=>{let[S,b,T]=y(.36*_)(v);return[S,b+.014*Ja(v),T+.014*vr(v)]},l)}}}var R6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function kd(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,c=new Map,f=0,u="",h=(m,y="")=>{f=Math.max(0,R6.indexOf(m)),u=y};function p(m,y){let _=y;_.isColor||(l.has(_)||l.set(_,new At(_)),_=l.get(_));let v=m[0],S=m[1],b=m[2],T=m[3]??0,A=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(w)??-1;for(let H=E;H>=0;H=a[H]){let M=H*3;if(r[H]===f&&o[H]===u&&t[M]===_.r&&t[M+1]===_.g&&t[M+2]===_.b&&s[H*2]===T&&s[H*2+1]===A&&Math.abs(v-i[M])+Math.abs(S-i[M+1])+Math.abs(b-i[M+2])<1e-5)return H}let I=i.length/3;return c.set(w,I),a.push(E),i.push(v,S,b),t.push(_.r,_.g,_.b),s.push(T,A),r.push(f),o.push(u),I}let d=(m,y,_,v)=>{let[S,b,T]=Array.isArray(v)?v:[v,v,v];n.push(p(m,S),p(y,b),p(_,T))},g=(m,y,_,v,S)=>{Array.isArray(S)?(d(m,y,_,S),d(m,_,v,[S[0],S[2],S[3]])):(d(m,y,_,S),d(m,_,v,S))};function x(){let m=new Ae;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let _ of c.values())for(let v=_;v>=0;v=a[v]){let S=3*v,b=0,T=0,A=0;for(let E=_;E>=0;E=a[E]){let I=3*E;o[v]!==o[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||y[S]*y[I]+y[S+1]*y[I+1]+y[S+2]*y[I+2]<.48||(b+=y[I],T+=y[I+1],A+=y[I+2])}let w=1/(Math.hypot(b,T,A)||1);e[S]=b*w,e[S+1]=T*w,e[S+2]=A*w}return y.set(e),m.userData.bones=o,m}return{part:h,tri:d,quad:g,finish:x}}function Ud(i){let t=new Os({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:si,cos:En,sin:Ne,min:no,max:$a,abs:Cl}=Math,fn=2*si,Fh=new Map;function se(i,t=1){return typeof i=="string"&&(Fh.has(i)||Fh.set(i,new At(i)),i=Fh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Gi=(i,t,e)=>i+(t-i)*e,P6=(i,t,e)=>i.map((n,s)=>Gi(n,t[s],e)),I6="#fff1d5",Ue="#f5ad4d",ea="#ffea92",_s="#612d28",na="#b35a32",Oh="#17152c",ia="#d3203d",yr="#121a36",Nd="#61e2d2",L6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function zd(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:o,rank:a,female:l,seed:c=0,skin:f,plain:u}=t,h=a>=2,p=o==="gardener"||o==="artisan",d=o==="sailor",g=r||t.draped,x=o==="watch",m=t.rugged,y=g&&o==="trader",_=y&&t.b.culture==="roma",[v,S,b,T]=s?[e,yr,n,I6]:_?["#117e8b","#16244f","#ecb551","#fff6d6"]:L6[r&&o==="trader"?0:r&&o==="gardener"?1:(c*5+(t.b?.id||0)*3+t.i)%6],A=t.guest?.coat||v,w=x?"#25314c":S,E=s?_s:g?w:"#4f2c29",I=m?"#e8cab0":h?Ue:T,H=s?32:u?12:20,M=s?18:u?8:12,P=s||!u,D=(j="cloth",G="torso")=>i.part(j,G);function z(j,G,nt=0,lt=!1){let ot=(it,ft,Z=0)=>{let[q,at,ht,dt,,ut=0,_t=0,bt=0]=it,Et=Z+_t*(.74*En(nt*ft+1.7*q)+.32*En(3*ft-4*q)+.18*Ne(5*ft+.9*q)),gt=lt&&q<2.87&&ut*Ne(ft)<0?.88:1;return[ut+(at+Et)*Ne(ft)*gt,q+bt*En(ft),dt+(ht+Et)*En(ft)]},tt;for(let it=0;it<j.length;it++){let ft=j[it],Z=j[it-1],q=Array.from({length:G},(at,ht)=>{let dt=fn*ht/G,ut=En(nt*dt+1.7*ft[0]);return{p:ot(ft,dt),v:1+.067*En(dt-.45)+no(.24,Cl(ft[6]||0)*7)*ut}});if(tt&&Z[4])for(let at=0;at<G;at++){let ht=(at+1)%G,dt=tt[at],ut=tt[ht],_t=q[ht],bt=q[at],Et=Z[4];i.quad(dt.p,ut.p,_t.p,bt.p,[se(Et,.978*dt.v),se(Et,.978*ut.v),se(Et,_t.v),se(Et,bt.v)])}tt=q}return(it,ft,Z=0)=>{let q=1;for(;q<j.length-1&&j[q][0]<ft;)q++;let at=j[q-1],ht=j[q],dt=$a(0,no(1,(ft-at[0])/(ht[0]-at[0]||1)));return P6(ot(at,it,Z),ot(ht,it,Z),dt)}}function V([j,G,nt],lt,ot,tt,it,ft=8,Z=4){let q=(at,ht)=>[j+lt*En(ht)*Ne(at),G+ot*Ne(ht),nt+tt*En(ht)*En(at)];for(let at=0;at<Z;at++){let ht=si*(at/Z-.5),dt=ht+si/Z,ut=se(it,.67+.54*at/Z);for(let _t=0;_t<ft;_t++){let bt=fn*_t/ft,Et=bt+fn/ft;at&&i.tri(q(bt,ht),q(Et,ht),q(Et,dt),ut),at<Z-1&&i.tri(q(Et,dt),q(bt,dt),q(bt,ht),ut)}}}function N(j,G,nt){let lt=j(0,0),ot=j(0,1);for(let tt=1;tt<=G;tt++){let it=j(tt/G,0),ft=j(tt/G,1);i.quad(lt,it,ft,ot,typeof nt=="function"?nt((tt-.5)/G):nt),lt=it,ot=ft}}function k(j,G,nt=8){let lt=(ot,tt)=>j(G*tt*Ne(ot),G*tt*En(ot));for(let ot=0;ot<nt;ot++){let tt=fn*ot/nt,it=lt(tt,ot%2?.67:1);i.tri(lt(tt-si/nt,.298),lt(tt,0),it,ea),i.tri(it,lt(tt,0),lt(tt+si/nt,.298),Ue)}}function R(j,G,nt){if(_){i.quad(j(-G,0),j(0,G),j(G,0),j(0,-G),[Ue,T,Ue,b]);return}for(let lt=0;lt<5;lt++){let ot=fn*lt/5,tt=(it,ft)=>j(G*ft*Ne(ot+it),G*ft*En(ot+it));i.quad(tt(-.43,.63),tt(0,0),tt(.43,.63),tt(.08,1),[nt,b,nt,nt])}}D("skin","neck");let O=l?1.04:1.27;z([[4.82,.34,.267,0,se(f,.66)],[5.01,.197*O,.188*O,-.012,se(f,.84)],[5.225,.176*O,.17*O,-.017,se(f,.59)],[5.49,.204*O,.182*O,-.018,se(f,.67)],[5.59,.153*O,.148*O,-.013]],M),D();let U=l?.64:.693,L=l?.432:.494,C=x?.732:.697,B=s?e:A,W=z([[2.864,.263,.167,0,s?"#282549":w],[2.995,.472,.318,-.02,s?"#282549":w],[3.16,.499,.306,-.019,A,0,.008],[3.329,.512,.322,-.016,se(B,.71),0,.011],[3.516,L+.048,.323,-.01,B,0,.009],[3.72,L,.313,-.009,se(B,.8),0,.011],[3.82,L+.038,.342,0,B,0,.016],[3.891,L+.032,.339,.002,se(B,.71),0,.008],[4.085,U-.105,.355,.022,B,0,.014],[4.316,U-.037,.415,.052,B,0,.011],[4.501,U,.44,.05,se(B,1.07),0,.009],[4.708,C,.396,.019,B,0,.008],[4.865,C-.009,.303,-.011,B,0,.003],[4.932,.56,.267,-.01,B],[5.032,.245,.217,-.01,B],[5.066,.16,.15,-.01]],H,7),Y=s?3.95:g?4.075:4.253,J=(j,G)=>.053+(j-Y)*.56+.026*Ne(5*j)+G,$=(j,G,nt=.023)=>W(j,G,nt);if(D("silk"),!p){let j=(G,nt)=>{let lt=Gi(Y,s?4.774:4.889,G);return $((2*nt-1)*J(lt,0),lt)};for(let G=0;G<6;G++)N((nt,lt)=>j(nt,(G+lt)/6),10,s?T:se(T,.87));for(let G of[-1,1]){let nt=(lt,ot)=>{let tt=Gi(Y-.094,s?4.728:4.866,lt);return $(G*J(tt,ot*(.26+.14*Ne(si*lt))),tt,.041+.018*Ne(si*ot))};for(let[lt,ot,tt]of[[0,.18,s?ea:I],[.18,.76,s?n:w],[.76,1,s?Ue:b]])N((it,ft)=>nt(it,Gi(lt,ot,ft)),12,tt);if(s||h){D("metal");for(let lt=0;lt<4;lt++){let ot=3.871+lt*.196;V($(G*(.455+.145*lt),ot,.045),.039,.043,.031,Ue,6,3)}D("silk")}}}D("silk");let F=s?ia:g?b:w,X=z([[3.134,.646,.469,-.006,se(F,.62),0,.004,-.028],[3.245,.649,.451,-.006,F,0,.015,-.061],[3.346,.599,.422,-.009,se(F,.72),0,.013,-.027],[3.391,.59,.397,-.013,F,0,.013,.022],[3.515,L+.087,.381,-.012,se(F,.73),0,.009,.024],[3.576,L+.078,.372,-.012,F,0,.016,.017],[3.683,L+.04,.355,-.015,se(F,.86),0,.009,.008],[3.699,L-.005,.311,-.018]],H,8);D(g&&!s?"silk":"leather"),N((j,G)=>X(fn*j,3.39+.169*G-.082*Ne(fn*j),.016),H,E);for(let j of[3.383,3.548])N((G,nt)=>X(fn*G,j+.019*nt-.082*Ne(fn*G),.028),H,s?na:Ue);D("metal");let Q=(j,G)=>X(j+.127,3.455+G-.082*Ne(j+.127),.047);for(let j of[-1,1])N((G,nt)=>Q(-.243+.486*G,j*(.083+.037*nt)),4,Ue),N((G,nt)=>Q(j*(.19+.053*nt),-.118+.236*G),3,ea);if((g||s)&&V(Q(0,0),.067,.078,.04,s?Nd:ia),g&&!s&&!p){D("silk");let j=(G,nt)=>$(Gi(-.715,.717,G)+.231*nt,4.859-1.188*G,.081);for(let[G,nt,lt]of[[0,.22,T],[.22,.88,w],[.88,1,b]])N((ot,tt)=>j(ot,Gi(G,nt,tt)),15,lt);if(y){for(let G of[-1,1]){let nt=(lt,ot)=>[G*(.049+lt*.478),3.469+.145*lt+ot*(.088+.094*lt),-.491-.14*Ne(lt*si)+.06*ot*ot];for(let lt=-3;lt<3;lt++)N((ot,tt)=>nt(ot,(lt+tt)/3),5,lt===2?Ue:b);N((lt,ot)=>[G*(.235*lt+.18*ot),3.45-lt*.58,-.525-.11*lt+.047*ot],5,b)}V([0,3.455,-.543],.173,.154,.143,A)}}if(p){D("suede");let j=(G,nt)=>$(nt*(.556+.43*G**2),4.523-.846*G,.033);for(let G=-5;G<5;G++)N((nt,lt)=>j(nt,(G+lt)/5),10,G===-5||G===4?b:T);for(let G of[-1,1])N((lt,ot)=>$(G*(.334+.345*lt+.178*ot),4.499+.405*lt,.029),5,se(T,.8)),V(j(.069,.733*G),.044,.045,.033,_s,6,3);R((G,nt)=>$(G/.383,4.106+nt,.054),.143,A)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(o))for(let j of[-1,1]){let G=(it,ft)=>$(j*(.334+.345*ft+.178*it),4.499+.405*ft,.029),nt=o==="artisan"?.252:.516,lt=it=>[G(it,1),[j*(.403+.081*it),4.957,.171-.041*it],[j*(.405+.081*it),4.992,.084-.026*it],[j*(.409+.081*it),5.006,-.031],[j*(.411+.081*it),4.973,-.133],[j*(.416+.077*it),4.904,-.232],[j*(.388+.071*it),4.709,-.365],[j*(.363+.071*it),4.482,-(nt-.085)],[j*(.349+.071*it),4.138,-nt]],ot=lt(0),tt=lt(1);if(!p){let it=(ft,Z)=>$(j*(.399+.28*ft+.178*Z),4.534+.37*ft,.044);N(it,8,_s),V(it(.02,.5),.049,.048,.028,Ue,6,4)}for(let it=1;it<ot.length;it++)i.quad(ot[it-1],ot[it],tt[it],tt[it-1],p?se(T,.8):_s)}if(s){D("leather");let j=(ot,tt,it=0)=>$(Gi(-1.204,.916,ot)+.18*tt,4.79-1.181*ot+.068*tt,.114+it);for(let[ot,tt,it]of[[-1,-.812,na],[-.812,.81,_s],[.81,1,na]])N((ft,Z)=>j(ft,Gi(ot,tt,Z)),22,it);D("metal");for(let ot of[-1,1])N((tt,it)=>j(.397+.149*tt,ot*(.93+.272*it),.022),4,Ue),N((tt,it)=>j(.471+.073*ot+.024*it,-1.15+2.3*tt,.024),6,ea);for(let ot of[.285,.612,.683,.754])V(j(ot,0,.015),.029,.028,.027,Ue,6,3);D("silk");let G=(ot,tt,it=0)=>[(ot-.5)*(1.28+.18*tt)+.081*tt,4.878-tt*(1.442-.35*En(fn*ot))-.116*En(fn*ot),-.313-.319*tt-.082*Ne(tt*si)-.081*En(ot*si*6)*tt+.098*(ot-.5)**2-it];for(let ot=0;ot<18;ot++){let tt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let it=1;it<tt.length;it++){let ft=ot===0||ot===17?Ue:[yr,e,e,n,yr,Ue,n,yr][it-1],Z=(q,at)=>G((ot+q)/18,tt[it-1+at]);i.quad(Z(0,0),Z(1,0),Z(1,1),Z(0,1),ft)}}D("metal");let nt=(ot,tt,it=.039)=>G(.5+ot/1.37,.454-tt/1.61,it);N((ot,tt)=>nt((.36+.019*tt)*Ne(ot*fn),(.36+.019*tt)*En(ot*fn)),32,Ue),k(nt,.463),V(nt(0,0,.059),.079,.076,.051,Nd),D("silk","chest");let lt=z([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,ia,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,ia,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,ia,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],H,6);for(let ot of[4.819,4.978])N((tt,it)=>lt(fn*tt,ot+.029*it+.052*Ne(fn*tt),.017),H,"#fa5251");V([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),D("metal"),V([.314,4.837,.451],.163,.16,.08,Ue,12,5),V([.314,4.837,.5],.129,.127,.063,yr,12,5),k((ot,tt)=>[.314+ot,4.837+tt,.569],.104),D("silk","scarf");for(let ot=0;ot<2;ot++){let tt=(it,ft)=>[-.366-it*(ot?.773:1.364)+.127*Ne(it*8)+ft*Ne(3*it)*.063,4.929-it*(ot?1.15:.63)+Ne(it*8+ot*.51)*.169+ft*(.114+.068*it)-.087*it**8*(1-Cl(ft)),-.339-it*(ot?1.543:1.92)+.041*ft*ft];for(let it=-3;it<3;it++)N((ft,Z)=>tt(ft,(it+Z)/3),26,ft=>ft>.88&&ft<.921?Ue:it===2?"#ff5961":ot?"#9d1733":ia)}}else{D("silk");let j=m?I:g?w:b;z([[4.787,.311,.272,.018,j,0,.003,-.059],[4.84,.376,.459,.029,j,0,.009,-.039],[4.918,.425,.402,0,I,0,.007,-.022],[4.972,.39,.343,0,j,0,.005,-.029],[5.065,.284,.267,0,w],[5.084,.146,.138,0]],M,5)}for(let j of[-1,1]){let G=j>0?"+":"-",nt="leg"+G,lt="arm"+G,ot="hand"+G;D("cloth",nt);let tt=g&&!s||d||o==="porter",it=s?"#282549":g?w:se(w,1.34),ft=y?.318:tt?.261:.211,Z=y?.34:tt?.289:.236,q=z([[.908,.153,.144,.004,Oh,.36*j],[1.117,.162,.181,.009,it,.36*j,.014],[1.301,.171,.185,.03,se(it,.61),.351*j,.006],[1.363,.198,.242,.051,it,.354*j,.021,.021],[1.436,.181,.202,.065,se(it,.76),.351*j,.013,-.013],[1.53,ft*.95,Z,.057,it,.35*j,.019],[1.637,ft,Z,.07,se(it,1.2),.35*j,.018,.022],[1.812,ft,Z,.055,it,.35*j,.009],[2.096,ft+.027,Z+.051,.027,se(it,1.17),.354*j,.013],[2.356,ft+.046,Z+.068,-.009,it,.35*j,.017],[2.71,tt?.316:.282,tt?.339:.295,-.012,se(it,.78),.334*j,.021],[2.917,.264,.307,-.012,se(it,.62),.299*j,.013],[3.055,.23,.283,-.011,it,.293*j,.007],[3.184,.234,.296,-.009,it,.265*j],[3.259,.13,.179,0,null,.225*j]],M,7,tt);if(y&&P)for(let ct=0;ct<4;ct++){let Mt=j*(.43+ct*.591);N((K,rt)=>q(Mt+j*(.047*rt+.052*K),1.56+K*1.18,.011),7,se(b,.64))}D(s?"suede":"cloth",nt);let at=s?.093:-.899,ht=s?2.47:_?1.946:y?2.26:p?2.43:h?2.22:2.74,dt=(ct,Mt,K=0)=>{let rt=Gi(at+(s?.39:.11)*Mt**2,3.988-.147*Mt,ct),mt=Gi(3.291,ht+.109*En(3.63*ct+.64*j)-(s?.438:.098)*ct,Mt),yt=q(j*rt,mt,.067+K+.036*no(1,$a(0,(mt-2.45)/.25))),Ct=no(1,$a(0,(mt-3.136)/.155)),Nt=j*(.005+(.624-.094*Ct)*Ne(ct*si)),Ht=(.421-.089*Ct)*En(ct*si),Lt=$a(0,no(1,(mt-2.825)*2.22)),Xt=no(1,Cl(.5-ct)*2)**3,Wt=Lt+(1-Lt)*Xt*$a(0,no(1,(mt-2.641)*3.01));return[Gi(yt[0],Nt,Wt),mt,Gi(yt[2],Ht+Math.sign(Ht)*K,Wt)]},ut=s?19:u?9:14,_t=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let ct=0;ct<ut;ct++)for(let Mt=1;Mt<_t.length;Mt++){let K=(mt,yt)=>dt((ct+mt)/ut,_t[Mt-1+yt]),rt=s?ct===0||Mt===7?Ue:Mt===8?n:yr:p&&ct<ut*.36?Mt===7?A:T:Mt===7?b:Mt===8?w:A;i.quad(K(0,0),K(0,1),K(1,1),K(1,0),[se(rt,.78),rt,rt,se(rt,.809)])}if(y&&P)for(let ct=0;ct<4;ct++){let Mt=.086+.097*ct,K=.59-.207*Ne(ct*1.955);R((rt,mt)=>dt(Mt+rt*.062,K-mt*.113,.027),ct===0?1.06:.72,T)}if(s)for(let ct=0;ct<6;ct++){let Mt=(2+ct*2)/ut;i.tri(dt(Mt-.04,.854,.028),dt(Mt,.681,.028),dt(Mt+.04,.854,.028),ct%2?n:Ue)}D("leather",nt);let bt=s?"#6a3026":x?"#402635":g?"#3c2530":"#63372c",Et=s?na:g?se(T,.69):b,gt=j*.36,pt=z([[.005,.162,.318,.134,Oh,gt+j*.011],[.051,.177,.343,.143,Oh,gt+j*.012],[.088,.179,.349,.15,se(bt,1.35),gt+j*.011],[.117,.175,.345,.146,bt,gt+j*.011],[.173,.17,.332,.138,bt,gt+j*.017],[.225,.161,.28,.097,bt,gt+j*.013],[.252,.16,.241,.062,se(bt,.81),gt+j*.006],[.339,.151,.181,.002,bt,gt,.007,.015],[.411,.176,.194,.006,se(bt,.68),gt,.016,.018],[.487,.154,.166,-.013,bt,gt,.008,.008],[.622,.16,.162,-.026,bt,gt],[.907,.199,.207,-.021,bt,gt],[1.08,.212,.219,-.009,se(bt,.82),gt],[1.182,.218,.228,.007,bt,gt],[1.239,.148,.157,.019,null,gt]],M,5);if(s||h||y){let ct=z([[1.041,.213,.225,-.008,_s,gt,.003,.044],[1.076,.243,.259,-.014,Ue,gt,.002,.043],[1.107,.247,.26,-.013,bt,gt,.004,.046],[1.25,.232,.249,.009,na,gt,.004,.042],[1.282,.223,.232,.022,_s,gt,.004,.038],[1.28,.148,.147,.018,null,gt]],M,5);N((Mt,K)=>ct(fn*Mt,1.184+.026*K,.009),M,na)}if(p||s||x||d)for(let ct of[-1,1])N((Mt,K)=>pt(fn*Mt*2,.53+Mt*.49+.052*K+ct*.072*Ne(4*si*Mt),ct<0?.012:.024),M*2,Et);s&&(D("metal",nt),V(pt(j*1.29,.413,.016),.026,.067,.065,Ue),V(pt(j*1.29,.413,.041),.018,.035,.036,yr),k((ct,Mt)=>pt(j*(1.52+ct/.185),.885+Mt,.038),.093)),D("cloth",lt);let Tt=s?T:g?A:w,It=y?.296:p?.188:.213,Dt=z(p?[[3.798,.176,.176,-.052,f,j*.966],[3.94,.175,.18,-.053,f,j*.942],[4.029,.18,.188,-.042,se(f,.75),j*.93],[4.067,.191,.196,-.041,w,j*.918,.003],[4.085,.23,.213,-.039,se(T,.86),j*.918,.007,.012],[4.14,.235,.222,-.039,T,j*.912,.012,.022],[4.204,.218,.214,-.039,se(b,.81),j*.902,.009,.013],[4.239,.222,.219,-.037,b,j*.891,.011,-.006],[4.275,.216,.214,-.03,se(A,.71),j*.884,.008],[4.372,.225,.229,-.024,A,j*.857,.012],[4.571,.222,.221,-.021,A,j*.817,.009],[4.709,.237,.253,-.017,A,j*.766,.008],[4.804,.202,.21,-.017,A,j*.71,.007],[4.864,.112,.149,-.019,A,j*.652],[4.895,0,0,-.014,null,j*.611]]:[[3.798,.176,.176,-.052,w,j*.966],[3.83,.192,.194,-.061,w,j*.956],[3.886,It,.211,-.071,g?b:w,j*.95,.012,.035],[3.955,It+.015,.231,-.068,se(Tt,.66),j*.943,.021,.049],[4.036,It+.062,.261,-.057,Tt,j*.934,.026,.058],[4.122,It+.028,.243,-.05,se(Tt,.87),j*.909,.022,.061],[4.269,It+.049,.247,-.041,Tt,j*.881,.02,.027],[4.499,.261,.253,-.028,Tt,j*.832,.018,.013],[4.683,.271,.274,-.019,se(Tt,.86),j*.782,.011],[4.812,.222,.202,-.019,Tt,j*.755,.006],[4.89,.135,.12,-.019,Tt,j*.649],[4.91,0,0,-.019,null,j*.583]],M,6);if(!p)for(let ct of[4.535,4.606])N((Mt,K)=>Dt(fn*Mt,ct+.047*K+.053*Ne(fn*Mt*j),.009),M,s?Ue:b);if(s||x){D("leather",lt);let ct=s?yr:"#344362",Mt=z([[4.521,.265,.256,-.016,ct,j*.835,.001,.023],[4.618,.326,.316,-.018,Ue,j*.805,.002,.031],[4.652,.342,.329,-.019,ct,j*.803,.003,.042],[4.744,.332,.298,-.023,n,j*.783,.003,.052],[4.834,.307,.262,-.031,ct,j*.726,.002,.043],[4.936,.217,.151,-.023,ct,j*.623,.001,.035],[4.963,.023,.043,-.004,null,j*.547]],M,3);D("metal",lt),N((K,rt)=>Mt(K*fn,4.775+.029*rt,.011),M,Ue);for(let K=0;K<9;K++){let rt=j*(.152+.355*K);N((yt,Ct)=>{let Nt=rt+j*(.3*Ct+.028*Ne(yt*8)),Ht=.324+(K%2?.026:.044)*Ne(si*yt*.8);return[j*(.8+.032*yt)+Ne(Nt)*Ht,4.652-yt*(.082+.155*Ne(K*.366))-.046*Ne(si*Ct)*yt,-.019+Ht*En(Nt)]},3,K%2?Ue:ea)}}if(y&&P){D("silk",lt);for(let ct=0;ct<4;ct++)R((Mt,K)=>Dt(j*(.146+.395*ct+Mt*.295),4.251+.096*En(ct*1.83)+K*.079,.028),ct===1?1.23:.79,T)}let Pt=p||d?f:s?n:w;D(p||d?"skin":s?"leather":"cloth",lt);let Ut=z([[2.991,.111,.136,.124,w,j*1.039],[3.051,.129,.149,.119,s?Ue:b,j*1.035],[3.112,.129,.147,.106,Pt,j*1.034],[3.346,.141,.16,.069,Pt,j*1.018],[3.56,.173,.184,.003,se(Pt,.88),j*.997],[3.642,.181,.191,-.027,se(Pt,.93),j*.982],[3.71,.171,.183,-.04,se(Pt,.97),j*.972],[3.798,.176,.176,-.052,null,j*.966]],M);if((s||h)&&(D("metal",lt),N((ct,Mt)=>Ut(fn*ct,3.597+.067*Mt,.01),M,Ue),N((ct,Mt)=>Ut(fn*ct,3.523+.023*Mt,.01),M,Ue),N((ct,Mt)=>Ut(j*(.96+.135*Mt),3.117+.481*ct,.012),6,Ue),s))for(let ct=0;ct<3;ct++)V(Ut(j*1.55,3.223+ct*.113,.006),.022,.039,.039,ea,6,3);let Ft=s||x,Gt=Ft?_s:f;D(Ft?"leather":"skin",ot),z([[2.704,.071,.127,.16,Gt,j*1.035],[2.779,.096,.17,.158,Gt,j*1.055],[2.904,.099,.167,.147,Gt,j*1.055],[2.999,.1,.133,.13,Gt,j*1.041],[3.073,.099,.123,.121,null,j*1.035]],s?10:7),s&&V([j*1.138,2.869,.134],.022,.066,.073,Ue,8,3),x||D("skin",ot);for(let ct=0;ct<4;ct++){let Mt=.274-.079*ct,K=2.473+.029*Cl(ct-1)+.023*(ct===3),rt=x?_s:f;z([[K,.007,.008,Mt+.014,rt,j*.928],[K+.031,.029,.03,Mt+.014,rt,j*.946],[K+.101,.032,.034,Mt+.014,se(rt,.87),j*1.009],[2.717,.04,.04,Mt,Ft?_s:rt,j*1.048],[2.812,.037,.038,Mt-.005,null,j*1.049]],s?7:5)}z([[2.636,.01,.012,.309,Gt,j*.922],[2.729,.045,.043,.322,Gt,j*.935],[2.824,.057,.051,.302,Gt,j*.973],[2.936,.051,.065,.231,null,j*1.033]],s?8:6)}}var{sin:Qa,cos:sa,PI:Rl,exp:D6,abs:Bh,min:ex,max:k6,sqrt:nx}=Math;function br(i,t,e){return new At(i).lerp(new At(t),e)}function U6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:o,iris:a,seed:l}=i,c=s&&!t&&(i.job==="trader"||l%3===0),f=document.createElement("canvas"),u=t?768:i.plain?160:320;f.width=u,f.height=u*2;let h=f.getContext("2d"),p=(T,A,w)=>"#"+br(T,A,w).getHexString(),d=p(e,"#280f20",.72),g=p(e,"#b32239",s?.64:.38),x=p(n,"#210f1e",r?.58:.68),m=(T,A)=>"#"+new At(T).multiplyScalar(A).getHexString(),y=(T,A)=>{h.fillStyle=T,h.fill(new Path2D(A))};function _(T,A,w,E,I,H=1){h.save(),h.translate(A,w),h.scale(E,I);let M=h.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,T),M.addColorStop(1,T+"00"),h.globalAlpha=H,h.fillStyle=M,h.fillRect(-1,-1,2,2),h.restore()}let v=(T,A,...w)=>{let E=h.createLinearGradient(0,T,0,A);return w.forEach((I,H)=>E.addColorStop(H/(w.length-1),I)),E};function S(T,A,w,E,I){h.beginPath(),h.ellipse(A,w,E,I,0,0,Rl*2),h.fillStyle=T,h.fill()}for(let T=0;T<2;T++){h.setTransform(u/1e3,0,0,u/1080,u/2,T*u),h.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),h.fillRect(-500,0,1e3,1080),_(m(e,1.35),0,665,370,440,.69),_(m(e,.66),0,883,186,85,.39);for(let w of[-1,1]){if(h.save(),h.scale(w,1),_("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&w>0&&S("#623038",249,655,5,5),_("#ffd59a",185,627,112,37,.16),_("#ffbe95",226,640,71,12,.27),t||!c&&l%4===0)for(let I=0;I<19;I++){let H=92+194*Bh(Qa(712*I+w*18)),M=655+38*sa(69*I+w*19)+11*Qa(I*4);S(d+"8a",H,M,1.8+I%3,2.5+I%2)}_("#672036",155,514,182,132,.34),_(d,160,527,113,74,.49),_("#fdb078",175,593,115,25,.44),h.translate((c?175:163)+(l%4-2)*3,558+(r?5:c?19:0)),h.scale(o?1.07:c?1.03:s?1:.91,r?.69:c?.745:o?1.16:s?1.04:.83),h.rotate((t?-.023:c?-.115:(l%7-3)*.033)+(r?.09:0));let E="#291525";if(T)y(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),y(d,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let I="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";h.save(),h.clip(new Path2D(I)),h.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),h.fillRect(-130,-80,260,160),h.translate(-4,t?-1:c?2:6),S("#211325",0,0,49,53);let H=t?"#177780":a;S(v(-43,46,"#171023","#201629",H,p(H,"#ffdd69",.6)),0,0,43,48);for(let M=0;M<15;M++){let P=.32+M*.17;S("#ffe8a049",35*sa(P),39*Qa(P),1.6,3)}S("#180f22",0,-4,26,32),_("#fcffe7",-13*w,-15,21,19,.55),S("#fff8e5",-15*w,-15,c?6:9,c?6:9),S("#fff3d4",23*w,17,4,4),h.restore(),y(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),y("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),y(d+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}h.restore(),h.save(),h.scale(w,1),h.translate(171,444+(w>0&&t?-14:0)+7*Qa(l+3*w)),h.rotate(c?.18:t?.036:r?.12:.055*sa(l)),h.scale(c?.842:.99,c?.74:s?.89:1.53),y(x,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(y(d+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),y(d+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),h.restore()}if(_("#c3342d",0,709,86,49,.35),_("#ffebbe",-8,696,28,15,.63),y(d+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),_("#712234",0,749,43,21,.22),h.save(),h.translate(1,838+l%3*5),h.scale(s?.96:1.13,1),h.rotate(t?-.061:l%2?.038:-.022),c&&(h.rotate(-.064),h.scale(.91,1.21)),t||!c&&l%3===1?(y(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),y("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),y("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(y(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),y(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),y("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),_("#ffdeab",6,21,43,7,.53),_(d,-114,-20,14,15,.46),_(d,112,-24,14,15,.45),h.restore(),!s&&!o&&(r||i.job==="gardener"||l%3===2)){let w=p(n,"#2a1320",.46);if(y(w+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let E of[-1,1])h.save(),h.scale(E,1),y(w,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),h.restore()}}let b=new Di(f);return b.colorSpace=In,b.anisotropy=4,b}function Fd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:o}=t,a=!n&&e&&(t.job==="trader"||o%3===0),l=(a?1.025:e?.976:1.052)*(1+.013*(o%5-2)),c=a?.043:e?0:r?.053:.044,f=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,h=([p,d,g,x],m)=>{let y=2*Rl*(m/u-.5),_=Math.sign(y)*Rl*(Bh(y)/Rl)**1.34,v=l*d*Qa(_),S=6.28-.001*p+(a?265e-6*k6(0,p-854):0),b=(A,w,E,I)=>D6(-(((Bh(v)-A)/E)**2+((p-w)/I)**2)),T=(g+x)*.5+(g-x)*.5*sa(_);return sa(_)>0&&(T+=(a?.04:.02)*b(.205,647,.121,87)-.014*b(.161,551,.09,63)+.012*b(.127,468,.116,50)+.018*b(0,832,.117,55),T+=(a?.049:e?.064:.078)*b(0,696,.061,54)+.047*b(0,604,.043,126)+.018*b(.047,713,.021,25),T-=.008*b(0,903,.088,23)),[v,S,T,.5+(sa(_)>0?v:v<0?-.472:.472),1-p/1080]};for(let p=1;p<f.length;p++)for(let d=0;d<u;d++){let g=(x,m)=>h(f[x],m);i.quad(g(p-1,d),g(p,d),g(p,d+1),g(p-1,d+1),"#ffffff")}return U6(t)}var{PI:Nn,sin:Kt,cos:Me,abs:Pl,sqrt:ox,max:Od,min:ax,pow:Il}=Math,He=2*Nn,qs="#d88937",_r="#ffe09a";var io="#ae1636",Hh="#152547",Vh="#0c8289";function ls(i,t){return new At(i).multiplyScalar(t)}function Bd(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function Vd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,rugged:l,job:c,east:f}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),h=!e&&r&&(c==="trader"||a%3===0),p=(h?1.025:r?.976:1.052)*(1+.013*(a%5-2)),d=br(s,"#190f22",.31),g=br(s,o?"#fff4e0":"#f09a63",e?.16:.083),x=!u&&(c==="gardener"||c==="sailor"&&f),m=!x&&!u&&r&&!e&&(f||a%2===1),y=e||a%2?1:-1,_=M=>i.part(M,"head");function v(M,P,D,z){let V;for(let N=0;N<=P;N++){let k=N/P,R=[];for(let O=0;O<=M;O++){let U=O/M;if(R.push([D(U,k),z(U,k)]),V&&O){let L=[V[O-1],V[O],R[O],R[O-1]];i.quad(...L.map(C=>C[0]),L.map(C=>C[1]))}}V=R}}let S=(M,P,D,z,V,N,k,R=12,O=7)=>v(R,O,(U,L)=>[M+z*Kt(Nn*L)*Kt(He*U),P-V*Me(Nn*L),D+N*Kt(Nn*L)*Me(He*U)],(U,L)=>ls(k,.55+.65*L));function b(M,P,D,z=10,V=5){let N,k;for(let R=0;R<=z;R++){let O=R/z,U=new st(...M(O)),L=typeof P=="function"?P(O):P,C=new st(...M(O+1e-4)).sub(new st(...M(O-1e-4))).normalize();k||(k=Pl(C.y)<.93?new st(0,1,0):new st(1,0,0));let B=C.clone().cross(k).normalize();k=B.clone().cross(C).normalize();let W=Array.from({length:V},(Y,J)=>U.clone().addScaledVector(B,L*Me(J*He/V)).addScaledVector(k,L*Kt(J*He/V)).toArray());if(N)for(let Y=0;Y<V;Y++){let J=(Y+1)%V;i.quad(N[Y],W[Y],W[J],N[J],D)}N=W}}function T(M,P,D,z,V,N,k=d,R=.54,O=0){let U=W=>Bd(M,P,D,z,W),L=e?10:6,C=e?12:t.plain?5:7,B=[];for(let W=0;W<=C;W++){let Y=W/C,J=new st(...U(Y+1e-4)).sub(new st(...U(Y-1e-4))).normalize(),$=new st(...N).cross(J).normalize().applyAxisAngle(J,O*(Y-.3)),F=J.clone().cross($).normalize(),X=V*(.71+.33*Kt(Nn*Y))*Il(1-Y**2,.87);B.push([new st(...U(Y)),$,F,X])}v(L,C,(W,Y)=>{let[J,$,F,X]=B[Math.round(Y*C)];return J.clone().addScaledVector($,X*Kt(He*W)).addScaledVector(F,X*R*Me(He*W)).toArray()},(W,Y)=>{let J=Od(0,Me(He*(W-.033))),$=Il(Od(0,Me((Y-.414-.095*Kt(He*W))*7)),12);return ls(br(k,g,J*(.088+.44*$+.17*Il(Kt(3*Nn*W),6))),(.72+.46*J)*(.66+.4*Kt(Y*Nn)))})}for(let M of[-1,1]){_("skin");let P=M*.392*p;if(S(P,5.61,.012,.077,.126,.091,n,9,6),S(P+M*.036,5.614,.058,.037,.087,.053,br(n,"#9c3938",.41),8,5),e||r||c==="sailor"){_("metal");let D=P+M*.048;S(D,5.518,.076,.037,.039,.043,_r,8,4),b(z=>[D+.053*Me(z*He),5.445+.082*Kt(z*He),.085+.025*Me(z*He)],.01,qs,12,4),S(D,5.345,.082,.032,.058,.032,e?Vh:io,7,4)}}_("hair"),v(e?40:24,10,(M,P)=>{let D=M*He,z=Me(D),V=1.77-.79*z+.14*Kt(3*D),N=.015+P*V;return[.477*p*Kt(D)*Kt(N),5.756+.581*Me(N),-.044+.55*Me(D)*Kt(N)]},(M,P)=>ls(d,.7+.46*Kt(P*Nn)+.15*Kt(28*He*M+4*P)));let w=e||r&&!m&&!x&&!u,E=e?17:t.plain?7:11;for(let M=0;M<E;M++){let P=1.266+(He-2.532)*M/(E-1),D=Kt(P),z=Me(P),V=Kt(4.24*M+a),N=w?.46+.113*V+.055*Me(P*3):m?.033:r?.094:-.176+.076*V,k=[.269*D,6.127,.263*z-.056],R=(r?.533:.48)*p;T(k,[R*D,5.765,.61*z-.036],[R*D+.042*V,5.47-N*.63,.556*z-.113],[(.371+N*.24*V)*D+.19*V*N,5.442-N,.53*z-.14-.216*N+.053*V],(e?.135:.154)*p,[D,0,z],M%4===1?s:d,.61,.41*V)}for(let M of[-1,1]){let P=w?.173+M*.093:r?.12:0;T([M*.293,6.117,.209],[M*.47,5.91,.225],[M*.344,5.63,.238],[M*(.342+.034*y),5.567-P,.298],r?.096:.074,[M*.75,0,.68],s,.59,M*.59),r&&T([M*.398,5.937,.209],[M*.451,5.767,.143],[M*.394,5.59,.168],[M*.493,5.51-P,.265],.037,[M*.8,0,.6],d,.58,M*.7)}if(e){for(let M of[-1,1])for(let P=0;P<5;P++){let D=M*(.365+.014*P),z=.056-.083*P;T([D,5.983,z],[D+M*.101,5.718,z-.031],[D+M*.025,5.263,z-.032],[D+M*(.13+.051*P),5.195+.053*Kt(P*2.51),z-.171],.067,[M,.06,.46],P===2?g:s,.67,M*.964)}for(let M=0;M<8;M++){_(M===6?"metal":"hair");let P=5.741-M*.082,D=-.41-.028*Kt(M*.8);S(D,P,.247,.043,.065,.043,M===6?_r:M%2?d:s,8,5)}_("metal"),S(-.394,5.084,.254,.035,.083,.031,Vh,9,5),_("hair")}let I=M=>[M[0]*y,M[1],M[2]];function H(M,P,D,z,V,N=d){T(...[M,P,D,z].map(I),V,[0,.18,1],N,.52,-.33*y)}if(h)for(let M=-5;M<=5;M++){let P=M*.207,D=Kt(P),z=Me(P),V=Kt(M*1.63);M===-3||M===2||T([.126*D,6.232,.127*z],[.43*D-.065,6.183,.522*z],[.482*D+.023,5.992,.48*z],[.449*D-.041,5.927-.09*D*D+.045*V,.435*z],M===3||M===-2?.135:.098,[D,.119,z],M%3?d:s,.618,.267*V)}else{let M=e?.005:x?.03:0;H([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+M,.259],.136,s),H([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+M,.336],.098),H([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+M,.18],.121,s),x||(H([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),H([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){S(-.044,6.348,-.309,.301,.286,.292,d,18,10);for(let M=0;M<7;M++){let P=M*He/7,D=Kt(P),z=Me(P);T([0,6.19,-.32],[.45*D,6.26,.45*z-.32],[.383*D,6.688,.383*z-.32],[0,6.592,-.29],.159,[D,0,z],M%2?s:d,.53,1.35)}_("silk"),S(-.006,6.204,-.314,.351,.086,.355,io,18,6),_("metal"),b(M=>[-.61+M*1.16,6.37-M*.244,-.29],.018,qs,2);for(let M=0;M<3;M++){let P=-.445+M*.06,D=6.143;b(z=>[P,D-z*(.284+.1*Kt(M*4)),.101],.006,_r,2,4),S(P,D-.29-.1*Kt(M*4),.101,.023,.048,.023,qs,6,4)}for(let M=0;M<3;M++){let P=-.355-.126*M,D=6.084+.142*M,z=.156-.123*M;_("silk");for(let V=0;V<5;V++){let N=V*He/5+M;S(P+.074*Me(N),D+.084*Kt(N),z,.069,.071,.042,M===1?"#ffcfb8":"#e13745",7,4)}_("metal"),S(P,D,z+.039,.046,.044,.045,_r,8,4)}}if(!r&&!t.youth&&(o||c==="gardener"||a%3===2)){_("hair");let M=br(s,"#361926",.62);for(let P=-4;P<=4;P++){let D=P*.21,z=Kt(D),V=Me(D);T([.295*z,5.39,.355*V],[.31*z,5.34,.383*V],[.195*z,5.24,.347*V],[.21*z,5.181+.111*z*z+.012*Me(P*2),.218*V],.061,[z,0,V],M,.59,.21*P)}for(let P of[-1,1])T([P*.012,5.491,.407],[P*.051,5.505,.449],[P*.131,5.468,.413],[P*.165,5.427,.379],.034,[0,0,1],M,.56,.119*P)}if(x){_("suede");let M=(P,D)=>{let z=He*P,V=.012+.96*D;return[V*Kt(z),6.646-.68*D+.081*Me(z)*D+.012*Me(z*11)*D,V*Me(z)]};v(44,9,M,(P,D)=>ls(D<.16?qs:"#e6b358",.891+.135*Kt(18*Nn*P)+.21*Me(9*Nn*D)));for(let[P,D,z]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,io,.024]])b(V=>M(V,P),z,D,38,5)}if(!e&&!u&&!x&&!m&&(t.draped||l||c==="watch"||c==="sailor")){_("silk");let M=c==="watch"?Hh:l?"#803941":c==="sailor"?io:"#c3965c";v(24,9,(P,D)=>{let z=He*P,V=.513+.049*Kt(D*Nn)+.018*Me(22*D+z*2)-.479*D**5;return[Kt(z)*V,5.946+.524*D+.046*Kt(z*2)*(1-D),Me(z)*V*1.094-.036]},(P,D)=>ls(M,.765+.375*Kt(22*He*P/12+22*D)+.26*D)),_("metal"),S(0,6.031,.516,.094,.102,.036,qs,9,5),S(0,6.034,.543,.056,.076,.021,c==="watch"?io:Vh,8,4)}e&&N6(i,_,v,b,S)}function N6(i,t,e,n,s){let r=(f,u,h)=>[f,u-.104*f+.036*h,h],o=(f,u)=>{let h=He*f,p=.546+.029*Kt(u*Nn)-.074*u-.442*u**11;return r(p*Kt(h),6.008+.535*u,p*1.082*Me(h)-.046)};t("suede"),e(54,11,o,(f,u)=>ls(Hh,.57+.63*u+.135*Kt(6*He*f))),t("silk"),e(54,5,(f,u)=>{let h=f*He,p=.558+.027*Kt(u*Nn);return r(p*Kt(h),5.983+.216*u+.02*Kt(h*3+2*u),1.109*p*Me(h)-.038)},(f,u)=>ls(io,.55+.39*u+.24*Kt(10*u+Kt(f*He*3))));let a=(f,u,h=0)=>{let p=f*He,d=.5+.5*Me(3*p),g=Me(p),x=(1-d)**1.22,m=.23+.54*x,y=.135+.375*x,_=.507+m*Kt(u*1.72)+.091*Kt(Nn*u),v=.541+y*Kt(u*1.76)+.088*Kt(Nn*u),S=.48+.201*g+.07*Kt(3*p);return r((_+h)*Kt(p),6.036-.164*Kt(u*Nn)+u*u*(d*S-.044)+h*.4,(v+h)*g-.048)};t("leather"),e(84,10,a,(f,u)=>ls(u<.24?"#481e2d":Hh,.58+.54*u+.24*Me(3*He*f))),t("metal");for(let[f,u,h]of[[1,.029,_r],[.945,.012,qs],[.91,.008,qs]])n(p=>a(p,f,.009),u,h,100,6);for(let f=0;f<68;f++){let u=f/68;if(Me(He*3*u)<-.45||Pl(Kt(He*u))<.19)continue;let h=a(u,.864,.012);s(...h,.012,.016,.012,_r,5,3)}function l(f,u,h,p){t("metal"),s(f,u,h,.203*p,.212*p,.058*p,qs,22,8),s(f,u,h+.016*p,.187*p,.193*p,.056*p,"#0b4656",22,8);for(let d=0;d<8;d++){let g=d*Nn/4-.086,x=d%2?.131:.239,m=[f+p*x*Kt(g),u+p*x*Me(g),h+.083*p],y=[f,u,h+.124*p];for(let _ of[-1,1]){let v=g+_*.671;i.tri(m,y,[f+p*.063*Kt(v),u+p*.063*Me(v),h+.078*p],_>0?_r:qs)}}s(f,u,h+.132*p,.049*p,.049*p,.031*p,io,10,7)}l(0,6.343,.67,.936);function c(f,u,h,p,d,g,x,m){let y=v=>Bd(f,u,h,p,v),_=(v,S)=>{let[b,T,A]=y(v),w=d*(.025+Pl(Kt(Nn*v))**.62)*S;return[b+w*Me(m),T+w*Kt(m)+.04*S*S,A-.062*S*S+.027*Kt(8*v)]};t("silk");for(let v of[-1,1])for(let S=0;S<31;S++){let b=S/31,T=(S+1)/31,A=.998-.54*Il(Pl(Me(S*2.1+v)),9),w=(I,H)=>_(I*(1-.106*H),v*H),E=br(g,x,b**1.3);i.quad(w(b,0),w(T,0),w(T,1),w(b,A),[ls(E,1.25),E,ls(E,.74),ls(E,S%3?.89:.58)])}t("metal"),n(v=>{let S=_(v,0);return S[2]+=.01,S},v=>.018*(1-v)+.002,_r,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:z6,sin:ri,cos:js,abs:kl,max:Gh,min:Wd,acos:Hd,atan2:Ul,hypot:Ka,floor:F6}=Math,O6=z6*2,ra=i=>Gh(0,Wd(1,i));function oi(i,t,e){let n=ra((e-i)/(t-i));return n*n*(3-2*n)}var Xd=.754,Gd=Xd*(3.08-.296),qd=1.341,jd=(i,t,e,n)=>t==="stride"?i+(n?Gd*ra((i-.296)/2.784):Gd):t==="reach"&&e?i-qd*ra((4.52-i)/1.47):i;function B6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand"),c=a.startsWith("leg");e.setY(r,jd(o,t,l,c));let f=t==="stride"&&c&&o>.296&&o<3.08?1+Xd:t==="reach"&&l&&o>3.05&&o<4.52?1+qd/1.47:1;if(f!==1){let u=n.getX(r),h=n.getY(r)/f,p=n.getZ(r),d=1/(Ka(u,h,p)||1);n.setXYZ(r,u*d,h*d,p*d)}}}function V6(i,t){let e={},n=[];function s(c,f,u,h,p){let d=e[c]=new Xr;d.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),x=c.startsWith("shin")||c.startsWith("foot");return d.userData.anchor=new st(u,jd(h,t,g,x),p),d.position.copy(d.userData.anchor),f&&d.position.sub(f.userData.anchor),(f||i).add(d),d.userData.index=n.length,n.push(d),d}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("scarf",o,-.36,4.99,-.28);s("tip",a,-.95,4.62,-1.27);for(let c of[-1,1]){let f=c<0?"-":"+",u=s("thigh"+f,r,c*.335,3.08,0),h=s("shin"+f,u,c*.35,1.668,.07);s("foot"+f,h,c*.36,.296,0);let p=s("upper"+f,o,c*.755,4.765,0),d=s("forearm"+f,p,c*.951,3.853,-.06);s("hand"+f,d,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Vo(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function H6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function c(f,u,h){o[l]=t[f].userData.index,a[l++]=1-h,h>0&&(o[l]=t[u].userData.index,a[l++]=h)}for(let f=0;f<r;f++){l=f*4;let u=s.getX(f),h=s.getY(f),p=s.getZ(f),d=u<0?"-":"+",g=n[f]||(h>5.19?"head":kl(u)>.761&&h>2.43?"arm"+d:h<2.96?"leg"+d:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",oi(4.96,5.39,h));break;case"torso":c("hips","chest",oi(3.19,4.01,h));break;case"scarf":p>-.93?c("chest","scarf",oi(-.29,-.93,p)):c("scarf","tip",oi(-.95,-1.97,p));break;case"arm-":case"arm+":{let x=g[3];if(h>4.35){let m=oi(.492,.81,kl(u))*oi(5.1,4.58,h);c("chest","upper"+x,Gh(m,oi(4.78,4.4,h)))}else h>3.45?c("upper"+x,"forearm"+x,oi(4.12,3.59,h)):c("forearm"+x,"hand"+x,oi(3.19,2.945,h));break}case"leg-":case"leg+":{let x=g[3];h>2.19?c("hips","thigh"+x,oi(3.25,2.72,h)):h>.82?c("thigh"+x,"shin"+x,oi(1.95,1.386,h)):c("shin"+x,"foot"+x,oi(.52,.214,h));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||d),oi(3.17,2.55,h));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new hr(o,4)),i.setAttribute("skinWeight",new $t(a,4)),B6(i,e),delete i.userData.bones}var G6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],W6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function X6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var q6=new st(1,0,0),j6=new st(0,0,1),Ll=new st,Y6=new ye,Dl=new ye;function Z6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Ka(t.y,t.z),lowLen:Ka(e.y,e.z),highAngle:Ul(t.z,-t.y),lowAngle:Ul(-e.z,-e.y)}}function J6(i,t,e,n,s,r,o){let{upLen:a,lowLen:l,highAngle:c,lowAngle:f}=o,u=i["thigh"+t],h=i["shin"+t],p=i["foot"+t],d=n.pitch*s,g=.292*js(d)+(d>0?.452:-.184)*ri(d)+n.lift*s;Ll.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let x=e*(.36-r*s)-Ll.x-.025*e,m=d>0?.452:-.184,y=Ll.y-g,_=n.z*s-Ll.z+.292*ri(d)+m*(1-js(d)),v=Wd(a+l-2e-4,Ka(x,y,_)),S=Ul(x,y),b=Ul(-_,Ka(x,y)),T=b-Hd((a*a+v*v-l*l)/(2*a*v))+c,A=b+Hd((l*l+v*v-a*a)/(2*l*v))-f;Dl.setFromAxisAngle(j6,S).multiply(Y6.setFromAxisAngle(q6,T)),u.quaternion.copy(i.hips.quaternion).invert().multiply(Dl),h.rotation.x=A-T,Dl.multiply(h.quaternion),p.rotation.set(d,e*(.119-.065*s),0,"YXZ"),p.quaternion.premultiply(Dl.invert())}function Yd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=n?.087:e.job==="trader"?.012:.067,a=new qt,l=new Bo(i,t);a.add(l);let c=V6(l,e.kind),f=Z6(c),u=e.kind==="reach",h=e.kind==="stride";H6(i,c,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:p,chest:d,head:g,scarf:x,tip:m}=c,y={},_=a.userData;_.bones=c,_.stepScale=h?1.42:1,_.ground=0,_.trade=e.job,_.stride={value:0},_.gesture={value:0};let v=0;_.blink={get value(){return v},set value(A){v=ra(A),t.userData.lids&&(t.userData.lids.value=v),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=v)}};let S=s%2?1:-1,b=n?0:s*1.413;function T(A,w,E){let I=w/O6,H=I-F6(I),M=1-E,P=ri(A*2.43+b),D=ri(A*.97+b),z=js(w+(n?1.354:-.068)),V=ri(w),N=E*ri(w+(n?1.14:.055)),k=n?.275+.125*js(w*2-.926):.171+.091*js(w*2-.511);p.position.set(.054*N+.037*M*S,p.userData.anchor.y-.024*M-k*E*(h?1.24:1),0),p.rotation.set(0,(n?.15:.115)*E*z,.038*N+.019*M*S,"YXZ"),d.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*P,-(n?.393:.318)*E*z+M*(.092*S+.031*D),-.072*N-.024*M*S,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*P+.023*js(A*1.27+b),(n?.174:.156)*E*z+M*(.121*D-.052*S),.032*N+.025*M*ri(A*1.6+b),"YXZ");let R=(n?w:A*6)+b;x.rotation.set(.047*ri(A*2.2+b)+E*(.224+.068*ri(R)),.066*js(A*2.81)+E*.14*V,-.072*ri(A*2.52)),m.rotation.set(.119*ri(A*2.6-.82)+E*.226*ri(R-.93),.077*ri(A*2.33-.83)+E*.15*js(R),.061*D);for(let O of[-1,1]){let U=O<0?"-":"+";X6(O<0?H:(H+.5)%1,n?W6:G6,y),h&&(y.z*=_.stepScale,y.lift*=1.32),J6(c,U,O,y,E,o,f);let L=-O*E*js(w+(n?1.476:-.153))*(u?.672:1),C=O<0?ra(_.gesture.value/2.5):0,B=C*(2-C)*(u?.836:1),W=n?.955:.278,Y=(n?.817:.518)*L+(n?.346:.119)*E+.049*M,J=n?.156*oi(.19,.84,L):0,$=u?Gh(e.job==="trader"?.061:.014,.021+.015*P+.03*E):.042+.031*P+.061*E;c["upper"+U].rotation.set(Y*(1-B)-1.13*B,-O*(.06+.134*E),O*($+.146*B+J),"ZXY"),c["forearm"+U].rotation.set(-.047*M-W*E+.182*L-1.018*B,O*.04*M,O*(.016+.04*B),"XYZ"),c["hand"+U].rotation.set(.084+.052*L+.121*C,-O*.138,O*(.046*M+.139*C*ri(5.34*A+b)))}}return _.move=(A,w,E)=>{l.position.y=0,T(A,w,ra(E/.48))},_.tick=(A,w,E=0)=>{l.position.y=w?-.19*kl(ri(E)):0,_.blink.value=oi(.101,.009,kl((A+b)%4.117-3.672)),T(A,E,w?1:0)},T(0,0,0),{group:a,legs:[new qt,new qt],arms:[new qt,new qt]}}function Zd(){return Cd(i=>Wh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Wh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,c=kd();zd(c,i),Dd(c,i);let f=Fd(c,i);Vd(c,i),Ld(c,i);let u=c.finish(),h=Yd(u,Ud(f),i),p=h.group;if(p.userData.trade=a,!t){let d=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.928:a==="gardener"?1.14:a==="watch"?1.17:1+.036*(r%5),x=o==="giant"?2.11:o==="dwarf"?.72:1;p.scale.set(g,1,Math.sqrt(g)).multiplyScalar(d*x),p.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return h}var Jd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],$d=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],Qd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Xh(i,[t,e],n,s){let r=[];for(let o=0;o<t.length;o+=3)r.push(n(t[o]/1e3,t[o+1]/1e3,t[o+2]/1e3));for(let o=0;o<e.length;o+=3){let a=r[e[o]],l=r[e[o+1]],c=r[e[o+2]];i.tri(a,l,c,s(a,l,c))}}function Kd(i,t,e,n,s,r){Xh(i,Jd,(o,a,l)=>[t*(o-.169)*1.99,-1.76+a*3.08,l*2.25],(o,a,l)=>{let c=(o[1]+a[1]+l[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function t2(i,t,e,n,s,r){let o;for(let[a,l,c,f,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let h=[];for(let p=0;p<8;p++){let d=Math.PI*p/4;h.push([t+l*Math.cos(d),a,e+(f+c+(f-c)*Math.sin(d))*.5])}for(let p=0;p<8;p++){let d=(p+1)%8;o?(i.tri(o[p],h[p],h[d],u),i.tri(o[p],h[d],o[d],u)):i.tri(h[p],h[d],[t,a,e],n)}o=h}}function Nl(i,t,e,n,s,r,o){Xh(i,$d,(a,l,c)=>[e+(c-2.25)*s*.78,n+(l-3.94)*s,t*(.035-a)*s],(a,l,c)=>a[1]+l[1]+c[1]>3*n+2.45*s?o:r)}function zl(i,t,e,n,s,r,o){Xh(i,Qd,(a,l,c)=>{let f=-a-.39;return s?[t*(.63+f*1.68),3.62+(l-4.07)*3.2+f,2.64+(c-3.91)*1.49-f*3.46]:[e+(c-3.91)*.91-f*.62,n+(l-4.07)*1.84+f*f*.54,t*(.39+f*1.54)]},a=>Math.abs(a[s?0:2])>1.48?o:r)}var so={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in so)so[i]=so[i].map(t=>new At(t));function e2(i,t,e,n,s,r,o){let[a,l,c,f]=so[i];e.fog.color.lerp(a,t*.86).multiplyScalar(1-.56*o*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(f,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function n2(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:so[t][2]},s.uniforms.skyEdge={value:so[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function i2(i,t,e,n,s){let[,,r,o]=so[t.alien],a=5+t.id%6,l=(c,f)=>{let u=e+f*Math.cos(c),h=n+f*Math.sin(c);return[u,s(u,h)+.16,h]};for(let c=0;c<a*8;c++){let f=Math.PI*2*c/(a*8),u=Math.PI*2*(c+1)/(a*8),h=(p,d,g)=>{i.tri(l(f,p),l(u,p),l(f,p+d),g),i.tri(l(u,p),l(u,p+d),l(f,p+d),g)};h(4.24,.046,r),h(4.55,.033,o),c%4===0&&i.tri(l(f,4.1),l(u,4.1),l((f+u)/2,c%8===0?3.31:3.81),c%8===0?o:r)}}var{sin:Ge,cos:sn,PI:qh}=Math,Wi=2*qh,Ms="#161431",oa="#334563",fs="#fff1c1",Xi="#edac39",ws="#ffe890",ai="#4feafe",Fl="#fe4654";var qi=[-1,1];function Ol(i,t,e,n="balanced"){let s=new i,r=new qt,o=e.alien,a=n==="lite",l=n==="ultra",c=a?4:l?8:5,f=t*2.4,u=[];function h(M=0,P=0,D=0){for(;u.length<s.p.length;)u.push(M,P,D)}let p=(M,P,D,z,V,N=V,k=V)=>s.part("ball",M,P,D,z,V,N,k),d=(M,P,D,z,V,N=V,k=V)=>s.part(a?"ball":"round",M,P,D,z,V,N,k);function g(M,P,D,z,V=z,N=c){let k=new st(...P),R=new st(...D).sub(k).normalize(),O=new st().crossVectors(R,Math.abs(R.y)>.88?new st(1,0,0):new st(0,1,0)).normalize(),U=new st().crossVectors(R,O),L=(W,Y,J)=>W.map(($,F)=>$+J*(O.getComponent(F)*sn(Y)+U.getComponent(F)*Ge(Y))),C=L(P,0,z),B=L(D,0,V);for(let W=1;W<=N;W++){let Y=L(P,W*Wi/N,z),J=L(D,W*Wi/N,V);s.tri(C,B,Y,M),s.tri(B,J,Y,M),C=Y,B=J}}function x(M,P,D,z=D,V=4){for(let N=1;N<P.length;N++){let k=(z-D)/(P.length-1);g(M,P[N-1],P[N],D+(N-1)*k,D+N*k,V)}}function m(M,P,D=.04,z=a?14:24){for(let V=0;V<z;V++){let N=V*Wi/z,k=(V+1)*Wi/z;s.tri(P(N,-D),P(N,D),P(k,D),M),s.tri(P(N,-D),P(k,D),P(k,-D),M)}}function y(M,P,D,z){p(Ms,M,P,D,z,z*1.26,z),p("#ffb243",M*1.055,P,D+z*.36,z*.82,z*.94,z*.84),p(Ms,M*1.09,P,D+z,.38*z,.81*z,.36*z),p(fs,M*1.11,P+.39*z,D+1.19*z,.24*z),h(3,P,.18)}let _=[];function v(M,P,D=c+2,z=!1){let V,N=new st(1,0,0),k=P.map(([R,O,U])=>new st(R,O,U));for(let R=0;R<P.length;R++){let[O,U,L,C,B=C,W=M]=P[R],Y=z?new st(0,1,0):k[Math.min(P.length-1,R+1)].clone().sub(k[Math.max(0,R-1)]).normalize();N.addScaledVector(Y,-N.dot(Y)),N.lengthSq()<.001&&N.set(0,0,1).cross(Y),N.normalize();let J=new st().crossVectors(Y,N),$=P[Math.max(0,R-1)],F=P[Math.min(P.length-1,R+1)],X=k[Math.max(0,R-1)].distanceTo(k[Math.min(P.length-1,R+1)])||1,Q=(F[3]-$[3])/X,j=[];for(let G=0;G<D;G++){let nt=Wi*G/D,lt=sn(nt),ot=Ge(nt),tt=k[R].clone().addScaledVector(N,lt*C).addScaledVector(J,ot*B),it=N.clone().multiplyScalar(lt).addScaledVector(J,ot*C/Math.max(B,.001)).addScaledVector(Y,-Q).normalize();j.push({p:tt.toArray(),normal:it})}if(V){let lt=function(ot,tt,it){s.tri(ot.p,tt.p,it.p,W);for(let{normal:ft}of[ot,tt,it])nt.push(ft.x,ft.y,ft.z)},G=s.p.length,nt=[];for(let ot=0;ot<D;ot++){let tt=(ot+1)%D;P[R-1][3]&&lt(V[ot],V[tt],j[ot]),C&&lt(V[tt],j[tt],j[ot])}_.push([G,nt])}V=j}}function S(M,P,D,z,V,N=0,k=Xi){let R=(C,B)=>P.map((W,Y)=>W+(D[Y]-W)*C+(Y===1?V*4*C*(1-C):0)+(Y===N?B*z:0)),O=P,U=P,L=P;for(let C=1;C<=4;C++){let B=C/4,W=Ge(B*qh),Y=R(B,W),J=R(B,0),$=R(B,-W);J[2]+=.042*W,C>1&&(s.tri(O,U,J,M),s.tri(U,L,J,k)),C<4&&(s.tri(O,J,Y,M),s.tri(J,L,$,k)),O=Y,U=J,L=$}}let b=0;if(o==="velshari"||o==="skaari"){let M=o==="velshari",P=M?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],D=M?"#301559":"#151222",z=M?"#b495fc":"#c68644",V=["#f4432f","#fc5b1a","#b92443"][t%3],N=a?7:l?14:10;v(P,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let k=M?2.08:2.29;v(M?P:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,k-.21,.292],[0,5.7,k,.34]],N);for(let R=0;R<7;R++){let O=3.55+R*.286,U=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][R];v(M?Xi:z,[[0,O+.01,U-.18,.213,.14],[0,O,U,.187,.081],[0,O+.076,U+.045,.133,.046],[0,O+.14,U+.037,0]],5)}v(P,[[0,5.65,k-.58,0],[0,5.73,k-.34,.37,.34],[0,5.76,k,.473,.44],[0,5.72,k+.36,.38,.34],[0,5.61,k+.63,.18,.21],[0,5.58,k+.72,0]],N),v("#b58253",[[0,5.71,k+.29,.36,.23],[0,5.64,k+.63,.31,.212],[0,5.54,k+1.02,.221,.153],[0,5.45,k+1.34,.112,.103],[0,5.35,k+1.41,.068,.096,D],[0,5.14,k+1.45,0,0,D]],8),v(M?D:"#502526",[[0,5.51,k+.28,.32,.16],[0,5.42,k+.65,.3,.105],[0,5.365,k+1.08,.218,.085],[0,5.39,k+1.39,0]],6);for(let R=0;R<6;R++){let O=(M?-.52:.09)+R*(M?.255:.184),U=[(R%2-.5)*.54,5.82+1.73*Ge(O),k-.24-1.92*sn(O)];S(V,[0,5.81,k-.23],U,.125,.066,1,M?Xi:"#8c2617"),S(Xi,[0,5.91,k-.23],U,.095,.04,0,V)}if(M)p(Xi,0,3.08,1.6,.3,.41,.17),h(),p(ai,0,3.08,1.69,.23,.321,.16),h(0,0,1.25);else{v(P,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let R=0;R<13;R++){let O=1.01-R*.39,U=1.15-R*.053;S(z,[0,3.28,O],[0,3.41+U,O-.45],.128,.09,1,D),R>3&&g(D,[0,3.02+R*.018,O],[0,3.03+R*.018,O-.084],.585-(R-4)*.051)}}h();for(let R of qi){y(R*.414,5.86,k+.12,.142);for(let U=0;U<4;U++)S(M?"#3264aa":D,[R*.48,5.85,k],[R*.54,5.9-U*.214,k-.87+.097*U],.066,.02,1,M?ai:z);for(let U=0;U<(M?7:17);U++){let L=U/(M?7:17),C=1.34-L*(M?1.6:4.3),B=M?4.37-.85*L:5.73-3.4*L;S(M?"#9e2642":U%2?"#5b3b37":"#cc9063",[R*(.19+.29*L),3.28,C],[R*(.41+.27*L),B,C-1.26],.161,.23,1,U%2?D:z),M||(S(oa,[R*.45,3.43,C],[R*(.98-.46*L),B-.8,C-1.68],.214,.213,1,U%3?D:"#b88057"),S("#4279a7",[R*.65,3.32,C],[R*(1.16-.51*L),B-1.42,C-2.11],.198,.12,1,U%2?D:"#75423a"))}if(M&&d("#5f317b",R*.58,3.46,1.14,.281,.283,.324),x(D,[[R*.44,5.99,k-.08],[R*.51,6.04,k+.23],[R*.46,5.98,k+.42]],.056,.025),!M){for(let U=0;U<4;U++)g(fs,[R*(.32-.023*U),5.49,k+.45+.126*U],[R*(.31-.023*U),5.32,k+.5+.126*U],.061,0,3);d(oa,R*.67,3.37,.67,.34,.46,.46),p("#778bb4",R*.81,3.48,.64,.25,.37,.38),x(D,[[R*.14,3.51,-.51],[R*.77,3.22,-.51],[R*.7,2.73,-.51],[R*.23,2.39,-.51]],.09);for(let U=0;U<3;U++)m(Xi,(L,C)=>[R*.784,3.13+(.094+C)*Ge(L),-.74-U*.245+(.094+C)*sn(L)],.033,10)}if(x(M?Xi:D,[[0,3,1.58],[R*.58,3.55,1],[R*.68,3.35,.55],[R*.77,3.01,.44],[R*.6,2.61,.6],[0,2.41,.84]],M?.046:.093),h(),M)for(let U=0;U<(a?8:19);U++)p([ai,"#f682ce",ws][U%3],R*(.764-.016*(U%7-2)**2),3+.24*Ge(U*7),.54-U%7*.286,.051+.025*Ge(U+1));h(0,0,.73);for(let U of M?[-1,1]:[-1]){let L=M?U*1.12:-.27,C=[R*.66,.148,L-.14];v(P,[[R*.48,2.96,L,M?.292:.428],[R*.58,2.63,L+.064,M?.339:.485],[R*.62,2.24,L+.29,M?.22:.364],[R*.67,1.81,L+.36,M?.158:.216],[R*.69,1.39,L+.11,.142,.14,D],[R*.7,1.02,L-.21,.1],[R*.69,.79,L-.29,.108],[...C,.095]],c+1);for(let B=0;B<5;B++){let W=B*.139;S(M?"#50357d":"#275983",[R*(M?.819:.93),2.948-W,L+W*.4],[R*(M?.85:1.04),2.681-W,L-.722+W*.557],.119,.082,1,B%2?D:z)}p(D,...C,.131,.135,.218);for(let B=-1;B<=1;B++)v(M?D:fs,[[...C,.094],[C[0]+B*.16,.133,L+.105,.068],[C[0]+B*.293,.051,L+.39,0]],4);M||v(Ms,[[...C,.083],[R*.49,.32,L-.04,.131],[R*.48,.49,L+.124,.09],[R*.5,.41,L+.31,0]],5),h(R*U,2.66)}let O=[R*1.09,2.62+R*(M?.1:.266),2.53];v(P,[[R*.45,3.38,1.31,.251],[R*.72,3.11,1.61,.169],[R*1.04,2.98,1.78,.19],[...O,.082]],6);for(let U=0;U<5;U++){let L=U*.185;S(M?"#345594":"#30638c",[R*1.166,2.96-.236*L,1.79+L],[R*1.309,2.79-.323*L,.946+L*1.64],.146,.069,1,U%2?D:z)}for(let U=-1;U<=1;U++){let L=O[0]+U*.164,C=O[1]+U*.128;v("#29172a",[[...O,.084],[L,C-.15,2.69,.081],[L,C-.43,2.76,.06],[L,C-.6,2.66,.046],[L,C-.54,2.42,0]],5)}h(M?R*2:0,3.6)}for(let R=-2;R<=2;R++){let O=[0,2.97,M?-1.54:-4.21],U=[R*.472,M?1.38+.48*R:1.81+R*.234,(M?-4.73:-5.85)+R*R*.194],L=M?["#382746","#a03959","#504688","#447dbc","#214b72"][R+2]:D;if(S(L,O,U,M?.158:.074,M?.469:.06,1,M?D:"#ab7252"),S(L,O,U,M?.19:.113,M?.469:.06,0,M?D:"#ab7252"),M){p(Xi,...U,.071,.098,.064);for(let C of qi)p("#16b7b4",U[0]+C*.074,U[1],U[2],.063,.071,.067)}}h(7)}else if(o==="lumen"||o==="myco"){let M=o==="lumen",P=M?5:5.8,D=M?2.01:2.86,z=M?1.55:1.05,V=M?"#ffab2d":"#ff84b2",N=M?"#508ee1":"#7245ee",k=M?"#142e64":"#481267",R=M?"#6dbaff":"#ef72f8",O=(C,B,W)=>[B*sn(C),W,B*Ge(C)],U=a?12:l?24:18;b=M?.22:0;let L=[[0,P+z,R],[.31,P+.96*z,N],[.59,P+.81*z,N],[.83,P+.56*z,k],[.97,P+.27*z,k],[1,P,k],[.99,P-.064,R],[.76,P-.19,N],[.44,P-.45,V],[.21,P-.55,fs],[0,P-.63,V]];v(k,L.reverse().map(([C,B,W])=>[0,B,0,C*D,C*D,W]),U,!0),h(0,0,.28),m(R,(C,B)=>O(C,D+.018,P+B),.038,32),d(V,0,P-.51,0,.577,.36,.577),h(0,0,.92),M&&(v(V,[[0,P-.97,0,0],[0,P-.799,0,.565,.565,fs],[0,P-.599,0,1.083],[0,P-.326,0,1.552],[0,P-.14,0,1.764]],U,!0),h(0,0,1.04));for(let C=0;C<U;C++){let B=Wi*C/U,W=Wi/U;if(M){let J=($,F)=>O(B+F*W,1.037*D*Ge(.265+$*.412),P+1.036*z*sn(.265+$*.412));for(let $=0;$<3;$++){let F=.5*($%2);x("#c38b60",[J($,F),J($+.34,F),J($+1,F+.5)],.018,.017,3),g("#c38b60",J($+.34,F),J($+1,F-.5),.017,.017,3)}h(0,0,.31)}let Y=O(B,D*.59,P-(M?.61:.44));if(x(M?"#704023":"#271032",[[0,P-(M?.96:.71),0],O(B,.49,P-(M?.846:.68)),Y,O(B-.134,D,P-.04)],.092,.022,4),g(k,Y,O(B+.134,D,P-.04),.041,.026,4),h(),p(M?ws:ai,...O(B,D*.85,P-.26),.069),p(fs,...Y,.061),h(0,0,1.12),M){let J=C%2===0,$=a?8:14,F=X=>O(B+(J?1:-1)*X*.39,1.45-X/$*.98+.22*Ge(X*.79),P-.22-X/$*(3.5+.65*sn(4*B)));if(a&&!J)continue;for(let X=0;X<$;X++)g(J?Xi:ws,F(X),F(X+1),.022,.018,3),X%4===1&&p(ws,...F(X),.047);p(fs,...F($),.074),h(6,B,.63)}else{let J=[O(B,1.69,.045),O(B,.81,.59),O(B+.31,.42,1.26),O(B+.7,.37,2.49),O(B+.71,.55,3.89),Y];v(C%3?k:"#752b72",J.map(($,F)=>[...$,[.04,.24,.19,.15,.114,.064][F]]),4),x("#391548",[J[4],O(B+.53,1.15,4.41),O(B+.44,2.29,5.63)],.085,.023,3),h();for(let $=0;$<4;$++)p($%2?ai:R,...O(B+.37,.45+.26*sn($*2),1.91+$*.92+Ge(B*3)),.058);h(0,0,.87)}}if(M){for(let C=0;C<3;C++)m(C===0?ws:Xi,(B,W)=>O(B,1.14-C*.24+W,4.54-C*.24),.044);g(ws,[0,4.52,0],[0,1.35,0],.046,.013);for(let C=0;C<5;C++)p(fs,0,4.19-C*.66,0,.126,.174,.126);h(0,0,.74)}else{v(k,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let C=0;C<6;C++){let B=C*Wi/6,W=1.11*sn(B),Y=1.11*Ge(B),J=.53+.7*(C%2);v(k,[[W,.03,Y,.134],[W,J,Y,.058],[W,J+.12,Y,.54,.54,N],[W,J+.25,Y,.396],[W,J+.354,Y,0]],7)}h(),m(R,(C,B)=>O(C,3.09+B,6.13+.39*sn(C)),.022,36),h(5,6.13,.69)}}else if(o==="stone"||o==="rem"){let k=function(U,L,C,B,W,Y,J){let $=(j,G,nt)=>[U+j*W*sn(B)+G*Y*Ge(B),L-j*W*Ge(B)+G*Y*sn(B),C+nt*J],F=$(0,.48,-1.1),X=$(0,.63,-.18),Q=$(0,0,1);for(let j of qi){let G=$(j,.09,.33),nt=$(j*.92,.28,-.42),lt=$(j*.9,-.11,-.43);s.tri(Q,G,X,j===1?D:P),s.tri(G,nt,X,j===1?D:z),s.tri(X,nt,F,D),s.tri(G,nt,lt,P),s.tri(nt,lt,F,Ms)}},M=o==="stone",P=M?"#403736":"#171529",D=M?"#846957":"#464456",z=M?"#c69866":"#838999",V=M?ai:Fl,N=M?2.08:3.92,R=M?1.51:1.14,O=M?1.04:.65;v(P,[[0,N,-2.15,0],[0,N,-1.39,R*.81,O*.68],[0,N,0,R,O],[0,N,1.04,R*.88,O*.85],[0,N,1.66,R*.48,O*.61],[0,N,1.82,0]],10);for(let U=-3;U<=3;U++){let L=U*.52,C=1-.047*U*U;for(let B=-4;B<=4;B++){if(!M&&B%2)continue;let W=B*.35+.106*(U%2);k(Ge(W)*R*C,N+sn(W)*C*O,U*.52,W,.36,.37,.54)}if(M){let B=N+O*C;g(D,[0,B,L],[0,B+.91-U*U*.053,L-.62],.26,0,5);for(let W of qi)g(V,[W*.33,B,L],[W*.42,B+.41,L-.32],.096,0,4)}}h();for(let U of qi)for(let L=-1;L<=1;L++){let C=[U*(M?1.59:2.84-.64*L*L),.075,L*(M?1.94:2.66)],B=[U*(M?1.44:1.98-.42*L*L),M?1.14:3.02,L*(M?1.45:1.96)],W=[U*.71,N-.27,L*.74],Y=[U*(M?1.37:1.49-.46*L*L),M?1.77:2.22,L*(M?1.32:1.58)],J=[U*(M?1.53:2.44-.55*L*L),M?.47:1.78,L*(M?1.64:2.31)];if(M){v(P,[[...W,.43],[...Y,.51],[...B,.352],[...J,.284],[...C,.338]],7);for(let[$,F,X]of[Y,B,J])k($+U*.29,F,X,U*1.22,.464,.346,.454);for(let $=-1;$<=1;$++)g(D,[C[0]+$*.178,.19,C[2]],[C[0]+$*.25,.046,C[2]+.53],.148,0,5)}else{g(P,W,Y,.233,.141),g(D,Y,B,.172,.119),v(oa,[[...B,.1],[...B.map(($,F)=>$*.75+J[F]*.25),.224],[...J,.12],[...C,0]],6);for(let $ of[Y,B,J])p(P,...$,.18);for(let $ of[Y,B])p(Fl,$[0]+U*.156,$[1],$[2],.058,.08,.08)}h(U*(L?1:-1),M?1.98:2.28)}if(M){v(P,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let U=0;U<4;U++)k(0,2.84-U*.24,1.46+U*.437,0,.49-U*.074,.39,.44),g(D,[0,2.84-U*.24,1.46+U*.437],[0,3.56-U*.37,1.05+U*.43],.184,0);for(let U of qi){v(P,[[U*.29,2,1.86,.319],[U*.41,1.67,2.42,.201],[U*.36,1.19,2.75,.114],[U*.31,.89,2.74,0]],6);for(let L=0;L<3;L++)k(U*(.69-.087*L),2.43-L*.137,1.54+L*.309,U,.26,.31,.343);p(Ms,U*.486,2.07,2.39,.141,.126,.243),h(),p(ai,U*.564,2.117,2.47,.081,.068,.124),h(0,0,.87)}}else{x(oa,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let U of qi)for(let L=0;L<3;L++){let C=U*(.784+L*.125),B=1.08-.51*L;p(oa,C,N,B,.294),p(Fl,C+U*.16,N,B+.138,.131)}g(oa,[0,N,1.18],[0,N,1.87],.634,.53,12),g(Ms,[0,N,1.85],[0,N,1.89],.48,.48,12),m(z,(U,L)=>[(.486+L)*sn(U),N+(.486+L)*Ge(U),1.89],.03),d("#680620",0,N,1.79,.491,.491,.261),h(),d(Fl,0,N,1.98,.31,.31,.169),p(fs,0,N,2.13,.109),h(0,0,1.3)}}else if(o==="thal"){b=.16;let M=["#26285b","#343269","#263969"][t%3],P="#6c8ac9";v(M,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],a?9:14);for(let D of qi){for(let z=0;z<4;z++){let V=.179+z*.182;x(P,[[D*V,4.63-.378*V,1.13],[D*(V+.13),5.21-.543*V,.068],[D*(V+.24),5.58-.565*V,-.916],[D*(V+.059),5.22-.47*V,-1.84]],.041,.023,3),p(z%2?ai:"#f26eff",D*(V+.24),5.58-.565*V,-.916,.068)}h(0,0,.34),y(D*.549,4.03,1.207,.184),x(P,[[D*.18,3.95,1.539],[D*.664,4.19,1.23],[D*.945,4.26,.736]],.084,.044),h()}for(let D=0;D<8;D++){let z=D*Wi/8+.34,V=1.83-1.41*Ge(z),N=2.76+.54*sn(z*2),k=(L,C,B=0)=>[L*sn(z+B),C,L*Ge(z+B)],R=[[0,3.69,0],k(.86,3.44),k(1.63,3.05,.132),k(N,2.01+.71*V,.21),k(N+.69,V+.62,.33),k(N+.77,V+.22,.47),k(N+.48,V,.59),k(N+.05,V+.21,.71),k(N-.16,V+.52,.74)],O=R.map((L,C)=>[...L,[.46,.42,.349,.248,.172,.125,.096,.058,0][C]]),U=[O[0],O[1]];for(let L=1;L<O.length-1;L++)for(let C of[.23,.77])U.push(O[L].map((B,W)=>B*(1-C)+O[L+1][W]*C));U.push(O.at(-1)),v(M,U,c+1);for(let L=1;L<7;L++){let[C,B,W]=R[L],Y=.387-.048*L;p("#d58668",C,B-Y,W,Y*.54,Y*.27,Y*.56),p(L%2?ws:ai,C+Y*.78*sn(z+.75),B+Y*.61,W+Y*.78*Ge(z+.75),.081-.007*L)}h(6,z,.23)}}else if(o==="arb"||o==="arch"){let M=o==="arb",P=M?"#878696":"#437abb",D=M?"#191933":"#275193",z=M?"#cb9754":"#8cefff",V=M?"#505775":"#508dd8";b=M?0:.147;let N=a?8:12;if(v(D,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),v(M?Ms:P,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(P,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),v(M?V:z,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),M){v(D,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let k=0;k<12;k++){let R=k*Wi/12;g(k%3===0?z:V,[1.049*sn(R),.124,.774*Ge(R)],[.553*sn(R),2.76,.425*Ge(R)],.034,.02,4)}}h(0,0,M?0:.33);for(let k of qi){for(let U=0;U<5;U++){let L=4.35-.294*U;x(z,[[0,L-.24,.568-U*.036],[k*(.469-.056*U),L,.459-U*.032],[k*(.812-.09*U),L+.064,.104]],.029,.018,3)}if(x(M?Xi:ai,[[k*.627,4.47,.36],[k*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),M){for(let U=0;U<3;U++){let L=4.55-U*.306;v(U%2?Ms:V,[[k*.392,L-.093,0,.26,.35],[k*.773,L,0,.274,.51],[k*1.052,L+.06,0,.178,.374],[k*1.31,L+.41,.06,0]],7),x(z,[[k*.391,L-.118,.26],[k*.76,L+.053,.51],[k*1.31,L+.41,.06]],.047,.012)}v(Ms,[[k*.29,4.47,-.072,.332,.37],[k*.443,4.996,-.172,.151,.373],[k*.55,5.36,-.327,0]],6),x(z,[[k*.185,4.31,.471],[k*.405,4.88,.221],[k*.55,5.36,-.327]],.043,.024),x(z,[[k*.129,5.51,.53],[k*.398,5.77,.432],[k*.617,6.04,-.237]],.02,.063,4),p(V,k*.444,6.019,.058,.114,.262,.304),p("#131322",k*.236,5.892,.568,.207,.163,.121)}h(0,0,M?0:.71),p(M?ws:fs,k*.241,5.911,.671,M?.061:.101,.054,.041),h(3,5.911,1.23);let R=M?[k*1.546,2.798+.31*k,.751]:[k*1.996,2.671,.56],O=[k*1.224,3.269,.123];v(D,[[k*.738,4.31,0,.229],[k*.976,4.166,0,.298],[...O,.169],[...R.map((U,L)=>.58*U+.42*O[L]),M?.297:.207],[...R,.142]],7),M&&v(D,[[R[0],1.338,.619,.302,.155],[R[0],R[1],.734,.225]],7),x(z,[[k*.966,4.274,.237],[k*1.28,3.26,.303],[R[0],R[1],.93]],.028,.016),p(P,...R,.173,.234,.16);for(let U=-1;U<=2;U++){let[L,C,B]=R;v(P,[[L+.066*U,C-.061,B+.081,.045],[L+.093*U,C-.249,B+.15,.039],[L+.117*U,C-.33,B+.201,.021]],4)}if(h(0,0,M?0:.531),M){if(k===1){g(Ms,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let U of qi)v(z,[[1.55,4.666,.77,.061],[1.55+U*.319,5.066,.77,.083],[1.55+U*.217,5.466,.77,.067],[1.55+U*.386,5.917,.77,0]],5);h(),p(ai,1.55,5.218,.77,.136,.286,.136)}}else{v(D,[[k*.246,2.62,0,.271],[k*.334,2.18,0,.28],[k*.398,1.541,.12,.17],[k*.444,1.139,0,.204],[k*.516,.318,0,.111]],7),p(P,k*.514,.28,.114,.137,.127,.29),x(ai,[[k*.124,2.479,.221],[k*.51,1.51,.186],[k*.507,.379,.113]],.029,.016,3),h(k,2.59,.69);let U=(L,C)=>[(3.2+C)*sn(L),4.08+k*.946*sn(L)+.43*Ge(L),(2.95+C)*Ge(L)];m(Xi,U,.107,40),m("#74523e",(L,C)=>{let B=U(L,.104);return B[1]+=C,B},.096,40);for(let L=0;L<24;L++){let C=L*Wi/24;p(ai,...U(C,.134),.052),L%2===0&&g(z,U(C,.106),U(C,-.274),.028,.018,3)}h(k*5,4.08,.29)}}for(let k=0;k<4;k++)p(ai,0,4.143-k*.458,.556-.032*k,.087,.172,.067);h(0,0,.92)}else if(o==="choir"){b=.224;for(let M of qi){let P=(D,z)=>{let V=4.98*D+(M<0?qh:0);return[(3.48*D+z)*sn(V),3.79+(3.48*D+z)*Ge(V)*.79,.51*Ge(V*2)+.33]};for(let D=0;D<54;D++){let z=D/54,V=(D+1)/54,N=.225*(1-z*.83);s.tri(P(z,N),P(z,-N),P(V,N),"#ff8d2c"),s.tri(P(z,-N),P(V,-N),P(V,N),"#ffdf67")}}h(4,3.79,1.4),d(ws,0,3.79,0,.48),d(fs,0,3.79,.242,.313),h(0,0,1.73);for(let M of qi){let P=a?8:l?18:14,D=a?30:48;for(let z=0;z<P;z++){let V=z%4===0?ws:M===1?ai:z%3===0?"#bc59fe":"#387cdf",N=(k,R)=>{let O=Wi*z/P+k*(M===1?4.03:-2.94),U=.141+k*3.38+R;return[U*sn(O),3.79+U*Ge(O)*.864,U*.37*Ge(2*O+k*4)]};for(let k=0;k<D;k++){let R=k/D,O=(k+1)/D,U=(z%4===0?.072:.034)*(1-.68*R);s.tri(N(R,U),N(R,-U),N(O,U),V),s.tri(N(O,U),N(R,-U),N(O,-U),V),k%9===0&&p(V,...N(R,.04),.044)}}h(M*4,3.79,1.16)}}else throw Error("Unknown visitor "+o);h();let T=s.finish(),A=T.material.clone();A.flatShading=!1;for(let[M,P]of _)T.geometry.attributes.normal.array.set(P,M);let w={value:0},E={value:0},I={value:0},H={value:0};return T.geometry.setAttribute("motion",new $t(u,3)),A.onBeforeCompile=M=>{Object.assign(M.uniforms,{stride:w,blink:E,gesture:I,clock:H,drift:{value:b},offset:{value:f}}),M.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+M.vertexShader.replace("#include <begin_vertex>",`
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
  `),M.fragmentShader=`varying float radiance;
`+M.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},T.material=A,T.castShadow=!1,r.add(T),r.userData={stride:w,gesture:I,clock:H,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((o==="choir"?.79:o==="arch"?.89:1)*(.91+.047*(t%4))),r}var aa=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,o,a,l,c,f])=>({name:i,stone:new At(t),fog:new At(e),sky:new At(n),glow:new At(s),dark:r,magic:o,play:a,red:l,mist:c,speed:f,power:Math.min(1,r+o)})),tc=aa[0],s2=["104","405","210","540","012","074","620","746","081","502","018","041"],$6={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},jh=new Map;function Q6(i,t,e){if(e===0||i===t)return aa[i];if(e===512)return aa[t];let n=(i*10+t)*513+e;if(jh.has(n))return jh.get(n);let s=e/512,r=s*s*(3-2*s),o=aa[i],a=aa[t],l={name:r<.5?o.name:a.name};for(let c of["stone","fog","sky","glow"])l[c]=o[c].clone().lerp(a[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=o[c]+(a[c]-o[c])*r;return jh.set(n,l),l}function r2(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=$6[i.id]||s2[(i.id*7+Math.floor(i.id/5))%s2.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function ji(i,t,e){if(!i?.culture)return tc;let{u:n,v:s,order:r}=i.zones??=r2(i),o=t/i.w,a=e/i.h,l=a*n-o*s,c=o*n+a*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*o*a),f=Math.min(512,Math.round(Math.abs(c)*1100));return Q6(r[1],r[c>0?0:2],f)}function o2(i){if(!i.culture)return"";let{order:t}=i.zones??=r2(i);return t.map(e=>aa[e].name).join(" \xB7 ")}var ce=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Yh={value:1},bi={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Bl=10,Mr=512;function c2(i,t){if(!ce)return{value:null};let e=new Uint8Array(Mr*Mr*4*Bl);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new Uo(e,Mr,Mr,Bl);n.wrapS=n.wrapT=Vi,n.magFilter=xi,n.minFilter=Ri,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=Mr,r.height=Mr*Bl;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0),e.set(o.getImageData(0,0,Mr,Mr*Bl).data),n.needsUpdate=!0},s.src=i,{value:n}}var Zh=c2("textures/surface.jpg",[128,128,128,255]),Jh=c2("textures/normal.jpg",[128,128,255,255]),ca=`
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
`,ec=i=>{i.uniforms.surfaces=Zh,i.uniforms.reliefs=Jh},a2={};function l2(i){if(i.mat!==void 0)return i.mat;i.getHSL(a2);let{h:t,s:e,l:n}=a2,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=bi.wood:t>.19&&t<.47&&e>.25&&n<.62?s=bi.leaf:e<.22&&n<.6?s=bi.rock:s=bi.sand,i.mat=s}var f2=i=>["loft","guild"].includes(i)?bi.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?bi.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?bi.wood:bi.sand;function K6(){let i=gi.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var t8=`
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
}`;function h2(i,t,e,n,s,r){K6(),i.info.autoReset=!1;let o=new dr(1,1,is),a=new Ii(1,1,{depthTexture:o}),l=new bs,c=new ur,f=new ne,u=new ae(new ys(2,2),new Ln({uniforms:{picture:{value:a.texture},zMap:{value:o},pixel:{value:f},dusk:n,night:s,other:r,cost:Yh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t8,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,l.add(u),()=>{let{width:h,height:p}=i.domElement;!h||!p||((a.width!==h||a.height!==p)&&(a.setSize(h,p),f.set(1/h,1/p)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}var{PI:_i,sin:me,cos:ge,floor:e8,abs:$h}=Math,Zn=_i*2,n8={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},u2=Object.fromEntries(Object.entries(n8).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),i8=Object.fromEntries(Object.entries(u2).map(([i,t])=>[i,new At(t[4]).multiplyScalar(2.2)])),nc=i=>u2[i];function s8(i,t,e,n,s,r){let o=ge(s),a=me(s),l=(v,S,b)=>[t+r*(o*v+a*b),e+r*S,n+r*(o*b-a*v)],c=(v,S,b,T,A,w,E,I,H=0)=>i.part(v,S,...l(b,T,A),r*w,r*E,r*I,s+H),f=(...v)=>c("box",...v);function u(v,S,b,T,A,w=A,E=A){if(A>.74)return c("ball",v,S,b,T,A,w,E);let I=[S,b+w,T],H=[S-A,b-w*.51,T+E],M=[S+A,b-w*.51,T+E],P=[S,b-w*.51,T-E];p(v,I,H,M),p(v,I,M,P),p(v,I,P,H),p(v,P,M,H)}let h=(v,S,b,T,A,w)=>c("cylinder",v,S,b,T,A,w,A),p=(v,S,b,T)=>i.tri(l(...S),l(...b),l(...T),v),d=(v,S,b,T,A)=>{p(v,S,b,T),p(v,S,T,A)};function g(v,[S,b,T],[A,w,E],I){let H=Math.abs(b-w)>Math.abs(S-A),M=(P,D,z,V)=>[P+(H?V:0),D+(H?0:V),z];d(v,M(S,b,T,-I),M(S,b,T,I),M(A,w,E,I),M(A,w,E,-I)),Math.abs(E-T)>Math.abs(w-b)+Math.abs(A-S)?d(v,[S-I,b,T],[S+I,b,T],[A+I,w,E],[A-I,w,E]):d(v,[S,b,T-I],[S,b,T+I],[A,w,E+I],[A,w,E-I])}function x(v,S,b,T,A,w,E,I=0,H=0,M=Zn,P=20){let D=(z,V)=>{let N=(A+V)*ge(z),k=(w+V)*me(z);return[S+N*ge(I)+k*me(H)*me(I),b+k*ge(H),T-N*me(I)+k*me(H)*ge(I)]};for(let z=0;z<P;z++){let V=z*M/P,N=V+M/P;d(v,D(V,E),D(V,-E),D(N,-E),D(N,E))}}function m(v,S,b,T=10,A=0){let w;for(let[E,I,H,M=0,P=0,D=1]of b){let z=[];for(let V=0;V<T;V++){let N=Zn*V/T,k=I*(1+A*(me(3*N+E*.13)+.5*ge(5*N-E*.1)));z.push([v+M+k*me(N),E,S+P+D*k*ge(N)])}if(w)for(let V=0;V<T;V++){let N=(V+1)%T;I?d(H,w[V],w[N],z[N],z[V]):p(H,w[V],w[N],z[V])}w=z}}function y(v,S,b,T,A,w,E,I,H,M,P=0,D=!1){let z=(V,N,k=1)=>{let R=A+(w-A)*N/M,O=E+(I-E)*V/H,U=S*k*ge(R)*me(O),L=S*k*me(R);return[U*ge(P)-L*me(P),v+U*me(P)+L*ge(P),S*k*ge(R)*ge(O)]};for(let V=0;V<M;V++)for(let N=0;N<H;N++){let k=D?.04:0;d((N+3*V)%5?b:T,z(N,V),z(N+1-k,V),z(N+1-k,V+1-k),z(N,V+1-k)),D&&(N*7+V*3)%4===0&&d(D,z(N+.14,V+.24,1.01),z(N+.33,V+.24,1.01),z(N+.33,V+.35,1.01),z(N+.14,V+.35,1.01))}}function _(v,S,b,T,A,w,E){d(w,[v-T,S,b],[v+T,S,b],[v+T,S+A,b],[v-T,S+A,b]);for(let I=0;I<6;I++){let H=M=>[v+T*ge(M),S+A+T*me(M),b];p(w,[v,S+A,b],H(I*_i/6),H((I+1)*_i/6))}E&&x(E,v,S+A,b+.03,T,T,T*.13,0,0,_i,8)}return{part:c,box:f,post:h,orb:u,tri:p,panel:d,spar:g,halo:x,loft:m,shell:y,arch:_}}function Qh(i,t,e,n,s,r,o,a,l=!1,c="house"){let f=t.alien,[u,h,p,d,g]=nc(f),x=i8[f],{part:m,box:y,post:_,orb:v,tri:S,panel:b,spar:T,halo:A,loft:w,shell:E,arch:I}=s8(i,e,n,s,r,o),H=c==="heart",M=c==="shed",P=e8($h(me(e*.131+s*.817))*4),D=H?17:M?7:l?14:8+P*1.41,z=H?24:a?10:7,V=[-1,1],N="#fffce4",k="#ffbd55",R=new At("#ffdb82").multiplyScalar(2.1),O=(C,B,W=0)=>{for(let Y=0;Y<C;Y++){let J=Y*Zn/C+W;B(me(J),ge(J),Y,J)}};if(t.wet||f==="thal"){_(h,0,.12,0,8.3,1.07);for(let C of V)for(let B of V)y(h,5*C,-2,5*B,1.65,5,1.65)}else _(h,0,-1.25,0,8,3.7);function U(C,B=M?3:1.72){if(a){y(h,0,2.05,C-1.78,B*2,3.6,3.51);for(let W=0;W<6;W++){let Y=(J,$)=>[B*ge(J*_i/6),3.86+B*me(J*_i/6),C-$];b(p,Y(W,0),Y(W+1,0),Y(W+1,3.47),Y(W,3.47))}I(0,.42,C,B,3.44,h,d);for(let W of V)T(d,[W*B,.36,C+.08],[W*B,3.94,C+.08],.22),T(x,[W*.31,1.9,C+.07],[W*.31,3,C+.07],.072);y(u,0,.31,C+.47,B*2+.9,.59,1.66)}}function L(C=5.65){w(0,0,[[.4,C+1.4],[1,C+.5,p],[5.2,C*.81,h],[6.12,C+.4,d],[6.51,C+.4,g],[7,0,p]],z),U(C+.5)}switch(f){case"velshari":{let W=function(J,$,F,X){return[J*F,C+$*F*.2+X,$*F]};L();let C=H?15:D+1,B=H?9:8.25;w(0,0,[[6,4],[7,2,u],[C,1.24,p]],z),m(a?"round":"ball","#198eaa",0,C,0,4,4,4),O(H?37:a?9:4,(J,$,F)=>{let X=1.03*me(F*2.46),Q=ge(X),j=J*Q,G=$*Q,nt=4.73+1.64*$h(ge(F*1.9));a&&v(F%2?"#64a978":"#acce86",3.65*j,C+3.65*me(X),3.65*G,.88,.82,.89),T(F%3?k:x,[3.54*j,C+3.54*me(X),3.54*G],[nt*j,C+nt*me(X),nt*G],.18)});let Y=H?64:a?24:16;O(Y,(J,$,F,X)=>{let Q=me(X+Zn/Y),j=ge(X+Zn/Y),G=(lt,ot)=>W(J,$,lt,ot),nt=(lt,ot)=>W(Q,j,lt,ot);if(b("#6984a9",G(B,-.65),G(B,.65),nt(B,.65),nt(B,-.65)),b("#c2d4ff",G(B,.65),G(B-1,.65),nt(B-1,.65),nt(B,.65)),b(h,G(B,-.65),G(B-1,-.65),nt(B-1,-.65),nt(B,-.65)),a){let lt=ot=>W(me(X+Zn/Y*.68),ge(X+Zn/Y*.68),B+.07,ot);b(R,G(B+.07,-.4),G(B+.07,.27),lt(.27),lt(-.4))}F%(Y/8)||T("#b4ceff",G(3.7,0),G(B,0),.107)});for(let J of V)(H||l)&&w(J*5.37,-3,[[.45,2],[C*.59,1.2,p],[C+.4,.71,d],[C+1,.91,x],[C+5.4,0,d]],6);if(H)for(let J of V){A("#a2d2ff",J*8,14+J*7,2,3.47,3.47,.051,.24,.35),y(d,J*8,14+J*7,2,2,.8,.89);for(let $ of V)T(u,[J*8,14+J*7,2],[J*8+3.33*$,14+J*7,2-.8*$],.035)}break}case"lumen":{let C=H?18:D+2,B=H?12:8.78;(H||l)&&(E(C-1,B*.73,"#384796","#c080da",.16,1.56,0,Zn,H?28:12,H?6:3,0,x),A(R,0,C+.44,0,B*.75,B*.75,.131,0,1.54,Zn,36)),w(0,0,[[.46,4.5],[1.6,3,d],[4,1.85,p],[C-3,1.35,u],[C,4,N]],z),U(4.3),m(a?"round":"ball",R,0,C,0,3.6,2.32,3.6);let W=H?36:a?11:5;O(W,(Y,J,$,F)=>{let X=C-4.7+1.85*ge(F*3+P),Q=.7+.3*me(F*7),j=[0,C+1,0];for(let nt=1;nt<=4;nt++){let lt=F+nt*.135,ot=[B*nt*.25*me(lt),C+1+1.9*me(_i*nt*.25)+(X-C-1)*nt*nt/16,B*nt*.25*ge(lt)];if(T(N,j,ot,.053),a&&nt<4&&(H||nt===2)&&v([u,p,x][(nt+$)%3],...ot,.67*Q,.95*Q,.67*Q),H||nt===4){let tt=2*_i/W;T("#ffc3c9",ot,[B*nt*.25*me(lt+tt),ot[1]+1.85*(ge((F+tt)*3+P)-ge(F*3+P))*nt*nt/16,B*nt*.25*ge(lt+tt)],.031)}j=ot}let G=Math.max(1,X-1.8-$h(ge($*4))*6);T(d,j,[j[0]*.97,G,j[2]*.97],.049),a&&v(R,j[0]*.97,G,j[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let C=f==="stone",B=H?4:l?3:D>10?2:1,W=5.25,Y=1+B*W,J=C?8.23:7.9,$=5.79;for(let F=0;F<B;F++){let X=1+W*F,Q=J-F*(C?.14:.71),j=$-F*.47;if(w(0,0,[[X-.6,Q,h,0,-1,.68],[X+2.48,Q-.24,F%2?h:p,0,-1,.68],[X+2.82,Q-.09,u,0,-1,.68],[X+W-.57,Q-.6,F%2?p:h,0,-1,.68],[X+W-.55,0,u,0,-1]],8,.042),y(h,0,X+2.17,j-.97,Q*1.52,4.97,2.94),y(u,0,X,j+.38,Q*1.74,.52,2.96),C)for(let G of V){let nt=G*3.52;if(I(nt,X+.32,j+.58,2.26,1.44,"#ff9639","#6e3823"),a){I(nt,X+.32,j+.65,1.65,1,R);for(let lt=-1;lt<=1;lt++)T(h,[nt+lt*1.45,X+.3,j+.71],[nt+lt*1.45,X+3.1,j+.71],.107);T(h,[nt-2.22,X+1.71,j+.74],[nt+2.22,X+1.71,j+.74],.109)}}else{for(let G=-2;G<=2;G++){let nt=Q*.274*G;I(nt,X+.32,j+.58,Q*.105,2.42,G%2?R:"#ff9039")}if(a||l){let G=Q*.61;T(h,[G,X,j+1.65],[G,X+6.74,j+1.65],.105),S(d,[G,X+6.73,j+1.65],[G+2.9,X+5.64,j+1],[G,X+4.76,j+1.65])}}}if(C){for(let X of V)T(h,[X*1,1,7.45],[X*1,Y+4,5.5],.16),T(d,[X*3,Y,1],[-X*.88,Y+5,1],.24);y(d,0,Y+5,1,3,.67,1.23);let F=Y*.69+1.3;y(h,0,F,6.49,1.78,3.22,1.39),y(R,0,F,7.21,1.34,1.26,.14)}else w(0,0,[[Y-.69,J-B*.73],[Y+1,4.39,p,-1,-1],[Y+3+P,0,u,-2,-2]],7,.1);U(7.41,C?1.22:1.39);break}case"myco":{let B=function(W,Y,J,$,F){let X=F?z:8;w(W,Y,[[.32,$*.72],[J*.27,$*.39,h],[J*.61,$*.2,p,.4],[J*.83,$*.43,u],[J*.92,$*.84,p],[J,$,h],[J+.31,$,x],[J+$*.24,$*.66,"#873ed9"],[J+$*.34,0,h]],X,.073),F&&a&&O(H?24:9,(Q,j,G,nt)=>{let lt=[Q*1.92,J*.58,j*1.92],ot=[Q*4.26,J*.84,j*4.26],tt=[Q*8.04,J+.09,j*8.04];T(G%2?d:h,lt,ot,.179),T(h,ot,tt,.18);let it=G%2?x:"#36e6ff";if(T(it,ot,[me(nt+.28)*7.76,J,ge(nt+.28)*7.76],.064),v(it,Q*5.92,J*.9,j*5.92,.21,.45,.21),H){let ft=nt+1.43;T(d,[Q*2,J*.32,j*2],[me(ft)*2.58,J*.73,ge(ft)*2.58],.123),T("#8dfdff",[Q*6.55,1,j*6.55],[Q*2.4,J*.5,j*2.4],.054)}})},C=1.32*D;B(0,0,C,7.8,!0),O(H?6:a?3:2,(W,Y,J)=>{let $=C*(.3+.13*(J%3)),F=H?8:5.38;if(B(W*F,Y*F,$,H?4:2.85,!1),H){let X=(J+.5)*_i/3+1,Q=[me(X)*7,$*.86,ge(X)*7];T(x,[W*F,$,Y*F],Q,.068),T(x,Q,[me(X+.524)*F,C*(.3+.13*((J+1)%3)),ge(X+.524)*F],.068)}},1),U(5.83);break}case"thal":{let B=function(W,Y,J,$,F){if(w(W,Y,[[0,$],[1,$,"#fa6232"],[2,$*.95,h],[J*.47,$*.66,"#173a51"],[J*.59,$*.57,h],[J*.61,$*.61,u],[J*.86,$*.33,h],[J,$*.22,p],[J+.5,0,d]],F,.106),a&&F>8)for(let X=1;X<=3;X++)O(H?9:3,(Q,j,G)=>{let nt=J*.23*X,lt=$*(1-.19*X),ot=G%2?x:R;v("#2181c5",Q*lt,nt,j*lt,lt*.56,lt*.43,lt*.56),v(ot,Q*lt*1.47,nt+.11,j*lt*1.47,.34,.33,.34)},X*1.1)},C=D*1.42;B(0,-1,C,5.43,z);for(let W of V)B(W*5.34,-2,C*(.6+.19*W),2.93,7);if(a&&O(H?30:14,(W,Y,J,$)=>{if(Y>.93)return;let F=W*7.26,X=Y*7.26,Q=2.45+1.84*me(J*1.74);T("#f2d9bb",[F,0,X],[F+.39,Q,X],.08),T("#f2d9bb",[F+.39,Q,X],[F+.18,Q+.58,X+.2],.08),v("#ff455d",F+.18,Q+.57,X+.2,.28,.54,.28)}),U(5.12),H)for(let W=0;W<3;W++)A(x,0,C+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let C=D+4;w(0,0,[[.32,7.7],[2,6.64,d],[6,5.71,"#33415b"],[C*.8,1.76,h],[C,0,u]],z);let B=H?18:a?9:5;O(B,(W,Y,J)=>{let $=C*(J%2?.92:1.4),F=[6.92*W,1,6.92*Y],X=[4.81*W,$*.63,4.81*Y],Q=[6.09*W,$,6.09*Y],j=[X[0]-Y*1.11,X[1],X[2]+W*1.11],G=[X[0]+Y*1.11,X[1],X[2]-W*1.11];S("#29334b",F,j,G),S("#596889",j,G,Q),T(d,F,X,.104),T(d,X,Q,.095),a&&(T("#59cfff",[F[0],2,F[2]],j,.06),v(R,...X,.28,.57,.28))},_i/B),U(7.17),m(a?"round":"ball",x,0,C,0,3.96,3.96,3.96);for(let W of V)E(C,5.11+W*.55,"#15283a",h,-.18,.18,.21,Zn-.4,H?30:14,2,.65*W,a?x:!1);H&&O(6,(W,Y,J)=>{w(8.19*W,8.19*Y,[[1,1.4],[11,.78,h],[12,1.1,d],[12.4,.93,x],[18,0,"#354466"]],6)},_i/6);break}case"rem":{let C=D*.78;w(0,0,[[.5,6],[C*.49,7.47,"#363645",-.3,0,.86],[C*.78,7.26,u,.55,0,.9],[C*1.19,6.38,p,-.87],[C*1.49,4.58,"#484253",.46],[C*1.62,0,h,2]],z,.143),a&&O(H?18:9,(W,Y,J,$)=>{let F=[W*7.66,1,Y*7.66],X=[W*8.2,C*.68,Y*8.2],Q=[W*5.3+.3,C*1.44,Y*5.3];T(d,F,X,.046),T(d,X,Q,.054),T(d,X,[me($+Zn/(H?18:9))*8.2,C*.68,ge($+Zn/(H?18:9))*8.2],.057),v(x,...X,.176,.19,.176),v(h,6*W,C*(.69+.38*me(J*5)),6*Y,1.23,1.76,1.47)});let B=C*1.05+1.33;if(v(h,0,B,6.31,3.01,3.05,1.42),v("#e71c1b",0,B,7.28,2.26,2.24,.93),v(x,0,B,7.94,1.4,1.33,.53),A(d,0,B,7.42,2.66,2.66,.19),U(7.84),H)for(let W=0;W<9;W++)for(let Y=0;Y<3;Y++){let J=W*1.26,$=Y*1.65,F=22+W*.72+Y*1.21;v(h,J,F,$,.76,.5,.62),v(x,J,F,$+.52,.19);for(let X of V)T(u,[J,F,$],[J-.48,F-.58,$+X*.91],.063)}break}case"choir":{let C=D*.47;w(0,0,[[.5,7.56],[C,7.91,p],[C+2,7.26,u],[C+4.34,5.25,"#639dff"],[C+5.56,0,g]],z),U(8);let B=H?9:a?5:3;for(let W=0;W<B;W++){let Y=W*_i/B,J=D*(.73+.32*ge(W*2.44+P)),$=6.93,F=.39*me(W*1.65+P),X=(G,nt)=>[$*ge(G)*ge(Y)+nt*me(Y),C+J*me(G),-$*ge(G)*me(Y)+nt*ge(Y)],Q=H?32:a?12:8,j;for(let G=0;G<=Q;G++){let nt=G*_i/Q,lt=J*me(nt)*F,ot=X(nt,lt);G&&T(W%2?x:R,j,ot,H?.21:.11),a&&G%3===0&&v(x,...ot,.19),G&&a&&T("#69beff",X(nt-_i/Q,lt-.45*ge(nt*11)),X(nt,lt+.45*ge(nt*11)),.06),j=ot}}if(H){m("round",R,0,C+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let Y;for(let J=0;J<29;J++){let $=J*.39,F=J*.19+W*Zn/7,X=[$*me(F),C+6+$*ge(F),2*me(J*.41)];J&&T(W%2?x:R,Y,X,.081),Y=X}}}break}case"arch":{L(5.03);let C=D+2,B=7.51;H&&(A(R,0,8,0,4,4,.21,0,1.54),O(7,(Y,J)=>T("#83b7ff",[Y*4,8,J*4],[Y*1.6,C-6,J*1.6],.067))),m(a?"round":"ball",R,0,C,0,3.78,3.78,3.78);let W=H?36:a?12:8;for(let Y=0;Y<(a?2:1);Y++){let J=B-1.77*Y,$=Y?"#ba4327":"#631f23",F=.81-Y*.39,X=Y?.61:.32;E(C,J,$,Y?"#ea7632":"#461629",-1.52,1.52,F,Zn-F,W,H?12:a?7:4,X,a?R:!1);for(let Q of V)E(C,J,$,d,Q*F*.85,Q*1.52,-F,F,H?9:4,H?4:2,X)}A(d,0,C,0,8.92,8.92,.18,.18,1.33),a&&A("#80deff",0,C,0,8.47,8.47,.074,.18,1.33),H&&(A(h,0,C+5,0,11,11,.61,0,1.48,Zn,48),A(R,0,C+5,0,11,11,.12,0,1.45,Zn,48),O(16,(Y,J)=>T(d,[Y*7,C+1,J*7],[Y*11,C+5,J*11],.079)));break}}}function d2(i,t,e,n,s){i.blocks.push([e,s,23]),Qh(i,t,e,n,s,0,2.6,!0,!0,"heart")}var r8={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function hs(i){if(i.alien)return nc(i.alien);if(!i.paint){let t=r8[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ci(i,t,e,n,s,r,o,a,l=!1,c="house"){if(t.alien)return Qh(i,t,e,n,s,r,o,a,l,c);let f=t.culture,u=ji(t,e,s),[h,p,d,g,x]=hs(t).map((F,X)=>{let Q=new At(F);return X===4?Q.lerp(u.glow,u.power*.88):Q.lerp(u.stone,u.power*(X===1?.14:.42)).multiplyScalar(1-u.dark*.68)});ce&&(h.mat=f2(f),p.mat=bi.wood,d.mat=bi.tile);let m="#28253a",y=new At("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),_=(...F)=>F.includes(f),{sin:v,cos:S,PI:b}=Math,T=S(r),A=v(r),w=t.wet||_("malay"),E=_("arctic","ger"),I=w?2.35:t.cold?.75:.28,H=(F,X,Q)=>[e+o*(F*T+Q*A),n+o*(X+I),s+o*(Q*T-F*A)],M=(F,X,Q,j,G,nt,lt,ot)=>i.part(F,X,...H(Q,j,G),o*nt,o*lt,o*ot,r),P=(...F)=>M("box",...F),D=(F,X,Q,j,G,nt)=>M("cylinder",F,X,Q,j,G,nt,G),z=(F,X,Q,j)=>i.bar(F,H(...X),H(...Q),o*j),V=(F,X,Q,j)=>i.tri(H(...X),H(...Q),H(...j),F),N=(F,X,Q,j,G)=>{V(F,X,Q,j),V(F,Q,j,G)},k=c==="shed"?1:f==="loft"?l?6:3+t.id%2:_("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||_("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,R=k*8+1,O=(F,X,Q)=>M("roof",Q,0,F+X*.32,0,X*1.38,X*.64,X*1.32),U=(F,X,Q,j=9,G=9)=>{for(let nt of[-1,1])V(h,[-7,F,7*nt],[7,F,7*nt],[0,F+X,7*nt]),N(Q,[j*nt,F,-G],[j*nt,F,G],[0,F+X,-G],[0,F+X,G]),a&&z(p,[j*nt,F,G],[0,F+X,G],.39);P(p,0,F+X,0,.75,.75,G*2+.4)},L=u.dark,C=u.magic,B=u.play,W=.5+.5*v(e*31+s*.37);if(a&&L>.08)for(let F of[-1,1]){let X=6.6*F,Q=Math.min(13,R),j=_("longhouse","arctic","hale")?10.2:8.1,G=L*(4+W*7);z(p,[X,0,j],[X+F*L,Q*.64,j+.35],.36),z(p,[X+F*L,Q*.64,j+.35],[X-.9*F,Q,j],.32),z(p,[X-.9*F,Q,j],[X+2*F*L,Q+G,j+.6],.26),V(p,[X,Q+G*.4,j],[X+F*L,Q+G*.62,j],[X-F*3*L,Q+G*1.13,j]),L>.35&&(z(p,[X,Q,j],[X-F*1.8,Q-2,j+.43],.12),M("ball",y,X-F*1.8,Q-2.5,j+.43,.52*L,1.14*L,.52*L))}if(a&&C>.07){let F=_("longhouse","arctic","hale")?10.45:8.35;for(let X of[-1,1]){let Q=6.4+C*(2+W*4);z(x,[X*3.5,.2,F],[X*3.5,6.4,F],.18),z(x,[X*3.5,6.4,F],[0,Q,F],.19),B>.18&&M("ball",X===1?y:g,X*3.5,7,F,1.16*B,1.48*B,1.16*B)}M("ball",y,0,6.4+C*(2+W*4),F,.85*C,1.65*C,.85*C)}if(w){P(p,0,-.32,0,16,.72,15);for(let F of[-6,0,6])for(let X of[-6,6])P(p,F,-3,X,1,6,1);if(a)for(let F=0;F<4;F++)P(p,0,-.55*F-.32,7.7+F*.78,4.6,.62,.95)}else P(t.cold?"#798da2":p,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let F of[-1,1])M("ball",h,5*F,3,0,4,7,8);M("ball",d,0,9,-1,11,5,10),P(m,0,4,-4,11,8,4),a&&(V(g,[-6,0,7],[0,9,4],[1,0,8]),z(p,[6,0,8],[0,10,4],.43),z(p,[-6,0,8],[0,10,4],.43),M("cone",y,3,1.1,6,1.2,2.6,1.2));return}if(E){if(f==="ger"){D(h,0,3.6,0,8,7.2),M("cone",d,0,10,0,8.6,6.5,8.6),D(p,0,13,0,1.9,1.1);for(let F of[1,6.4,7.1])D(F===6.4?g:p,0,F,0,8.15,.45);if(a)for(let F=0;F<12;F++)z(p,[7.9*v(F*b/6),7,7.9*S(F*b/6)],[0,13,0],.1)}else{if(M("round",d,0,.25,0,9.3,10,9.3),a)for(let F=1;F<5;F++)D(h,0,F*1.75,0,9.15*Math.sqrt(1-(F*.17)**2),.31);P(h,0,2.3,7,6.4,4.6,6),M("round",d,0,4,7,3.35,2.1,3.6)}P(p,0,2.8,f==="ger"?8:10,4.6,5.8,.6),P(f==="ger"?x:m,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){P(h,0,3,0,12,6,20);for(let F=0;F<8;F++){let X=(Q,j)=>[6.3*S(Q*b/8),6+6*v(Q*b/8),j];N(F%2?h:d,X(F,-10),X(F,10),X(F+1,-10),X(F+1,10));for(let Q of[-1,1])V(h,X(F,Q*10),X(F+1,Q*10),[0,6,Q*10]);if(a)for(let Q=-10;Q<=10;Q+=5)z(p,X(F,Q),X(F+1,Q),.18)}P(m,0,3,10,4,6,.5);return}if(f==="hale"){P("#494944",0,-.25,0,16,.84,15);for(let F of[-1,1])for(let X of[-6,0,6])D(p,6*F,4,X,.45,8);if(P(h,0,3,-6,13,6,1),U(6,10,d,10,10),a)for(let F=-9;F<=9;F+=2)for(let X of[-1,1])z(x,[0,16,F],[X*10,5.4,F],.16);return}P(h,0,R/2,0,15,R,14);let Y=t.wet?10.3:9;if(a){P(p,0,.72,0,15.45,1.44,14.44),P(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),P(p,0,R-.33,0,15.93,.49,14.83);for(let F=0;F<k;F++){let X=F*8+4;F&&P(p,0,X-4,0,15.4,.55,14.4);for(let Q of[-1,1]){let j=_("loft","white")?4.35:_("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;P(p,Q*4.65,X,7.11,j+.6,4.45,.33),P(u.power>.35?y:t.dry?m:(F+t.id)%2?y:"#6fb5cf",Q*4.65,X,7.34,j,3.9,.19);let G=(tt,it,ft)=>[Q*tt,X+it,ft],nt=(tt,it,ft,Z,q,at)=>N(at,G(tt,Z,it),G(tt,q,it),G(tt,Z,ft),G(tt,q,ft)),lt=j*.56;P(p,Q*7.6,X,0,.4,4.5,j+.5);let ot=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(nt(7.83,-lt,lt,-1.94,1.94,m),nt(7.85,-lt+.15,lt-.15,-1.45,1.81,ot),V(t.dry?"#825943":"#b4d9e2",G(7.88,1.8,-lt+.16),G(7.88,.16,-lt+.16),G(7.88,1.8,lt-.16)),nt(7.91,-.093,.093,-1.93,1.92,p),nt(7.91,-lt,lt,.45,.66,p),j>2&&(P(t.cold?"#f2f4ff":x,Q*7.84,X-2.15,0,1.21,.28,j+1.31),P(p,Q*7.81,X+2.28,0,.96,.43,j+1.1)),F===0&&!t.cold&&!t.dry&&_("edo","han","guild","tudor","paraty","salon","colonial","roma")){P(p,Q*8,X-2.51,0,1.26,.76,j+.53);for(let tt=0;tt<6;tt++){let it=(tt-2.5)*.56,ft=-1.97+v(e+tt)*.24;V(tt%2?"#418457":"#65ad42",G(8.2,-2.12,it-.42),G(8.2,-2.15,it+.41),G(8.65,ft+.59,it)),V(tt%3?"#ff6277":"#ffc358",G(8.73,ft,it-.29),G(8.73,ft+.37,it+.24),G(8.73,ft-.24,it+.17))}}P(p,Q*4,X,-7.15,j,4,.45),j>2&&P(p,Q*4.65,X,7.5,.25,4,.2),_("tudor","guild","edo","han","loft","rus","colonial","salon")&&P(p,Q*7.2,X,7.12,.55,9,.62)}}P(p,0,3.1,7.12,4.7,6.4,.64),P(f==="swahili"?p:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&P(d,0,7.35,8.4,13,.45,3.3),t.cold&&(P(x,0,3,8.2,5,6.5,2.4),P(p,0,2.7,9.53,3.6,5.7,.3))}let J=(F,X=d,Q=16)=>P(X,0,F,0,Q,.91,Q-.5),$=(F,X,Q)=>{for(let j=0;j<X;j++){let G=16-j*12/X;P(j%2?Q:h,0,F+2+j*4,0,G,4,G),J(F+4+j*4,j%2?x:p,G+.7)}};switch(f){case"nile":J(R,g),J(R+1,x,17);for(let F of[-1,1]){let X=F*6;P(h,X,R*.52,7.7,4,R+3,3),P(p,X,R+2,7.7,4.5,.7,3.5),l&&(D(x,X,R+6,7.7,.76,9),M("cone",x,X,R+11,7.7,1,2,1))}P(g,0,7,8,9,1,1),M("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if($(R,l?5:2,d),a)for(let F=-2;F<=2;F++)P(p,F*3,R-1,7.6,1,.9,1.45);break;case"babel":J(R,x),J(R-2,g),J(1,x);for(let F=-3;F<=3;F++)P(F%2?d:g,F*2,R+1,6,1.3,2,2);for(let F of[-1,1]){P(d,F*6,R/2+2,7.7,3,R+5,3);for(let X=3;X<R+4;X+=4)M("ball",x,F*6,X,9.24,1,.72,.24)}l&&$(R+2,3,g);break;case"hellas":case"roma":case"salon":J(R,x,18);for(let F of[-7,-3,3,7])D(x,F,R/2,9,.53,R),P(x,F,R-.65,9,1.65,1,1.65),D(x,F,.5,9,.89,.85);if(P(x,0,R,8,18,1.4,5),f==="hellas")U(R+1,4.2,d,9.6,10.4),V(x,[-9,R+1,10.3],[9,R+1,10.3],[0,R+5,10.3]),V(g,[-6,R+1.55,10.4],[6,R+1.55,10.4],[0,R+4.3,10.4]);else if(f==="roma"){if(O(R+1,10,d),a)for(let F of[-5,0,5])M("round",p,F,R-2.6,7.8,2,2.35,.52),M("round",x,F,R-2.9,8,1.53,2,.55);l&&M("round","#28857e",0,R+5,0,6,8,6)}else{P(d,0,R+2,0,14,4,13),O(R+4,8,d);for(let F of[-4,0,4])P(x,F,R+2,6.7,2.3,3,1);l&&M("round",g,0,R+8,0,4,5,4)}break;case"pueblo":J(R,h),P(h,-2,R+3,-2,10,7,10),P(p,-2,R+3,3.2,2.2,3.4,.3);for(let F=-3;F<=3;F++)D(d,F*2,R,7,.38,1.5);if(a){for(let F of[3,5])z(p,[F,0,10],[F,R+3,6.5],.23);for(let F=1;F<10;F++)P(p,4,F,10-F*.29,2.4,.25,.4)}break;case"sahel":J(R,h);for(let F of[-6,-2.5,2.5,6]){P(d,F,R/2,7.3,1.2,R+3,1.8),M("cone",h,F,R+2,7.3,1.15,3,1.15);for(let X=2;X<R;X+=3)P(p,F,X,8.5,.48,.46,2.4)}l&&M("cliff",d,0,R+6,0,4,13,4);break;case"swahili":case"stone":case"wind":J(R,h);for(let F of[-1,1])P(p,F*2.4,3.6,7.7,.7,7.3,.82);if(P(p,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(a)for(let F of[-1,1])for(let X=1;X<=5;X++)M("ball",x,F*1.25,X,7.88,.14,.14,.17);P(p,0,R,8,16,.8,4);for(let F=-7;F<=7;F++)P(p,F,R+1,9.8,.28,2,.31)}else if(f==="wind"){P(h,3,R+6,0,6,13,5);for(let F=-1;F<=1;F++)P(m,3+1.6*F,R+8,2.6,.98,6,.32);P(p,3,R+12,0,7,1,6),M("round",d,-3,R,0,4,4,4)}else if(M("round",d,0,R,0,7,4.3,6),a)for(let F=1;F<R;F+=1.4)P("#c5ab87",0,F,0,15.08,.14,14.05);break;case"white":for(let F=0;F<=k;F++)P(h,0,F*8+.3,1,16,1,18),M("cylinder",h,5,F*8+.3,7,3.1,1,3.1),F<k&&P("#274b61",0,F*8+5,7.6,14,1.9,.3);P(h,-3,R+1,0,6,3,9);break;case"loft":if(J(R,p),J(R+.8,d,17),a)for(let F=0;F<k;F++){P(p,0,F*8+1,8.4,6,.36,2);for(let X of[-2.6,2.6])z(p,[X,F*8+1,9],[X,(F+1)*8+1,9],.17);z(p,[-2.6,F*8+1,9],[2.6,(F+1)*8+1,9],.25)}if(l||e%3>1){for(let F of[-1,1])for(let X of[-1,1])P(p,2.5*F,R+3,2.5*X,.6,6,.6);D("#995136",0,R+8,0,4,7);for(let F of[5,10])D(p,0,R+F,0,4.2,.44);M("cone",d,0,R+13,0,4.5,3,4.5)}else D(h,4,R+7,-4,1.4,16);break;case"han":case"edo":for(let F=0;F<(f==="han"?2:1)+(l?1:0);F++){let X=R+F*5,Q=Y-F*1.4;F&&P(h,0,X-2,0,1.46*Q,5,1.4*Q),P(p,0,X,0,2*Q,1,2*Q),O(X+.4,Q,d);for(let j of[-1,1])for(let G of[-1,1])V(d,[j*Q,X,G*4],[j*4,X,G*Q],[j*(Q+1),X+(f==="han"?4:2),G*(Q+1)]),a&&P(g,j*.8*Q,X-.65,G*.8*Q,2,1.3,2)}if(a){for(let F of[-1,1])if(M("round",g,F*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let X=0;X<5;X++)P(p,F*(3.2+X*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":$(R,l?5:2,f==="khmer"?d:g);for(let F=-2;F<=2;F++)F&&P(p,F*3.2,R/2,7.6,1,R,1.3),a&&M("ball",x,F*2,R+2,7.3,.95,1.21,.82);M("round",x,0,R+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":U(R,f==="ranch"?4:6,d,9.5,Y),P(d,0,7.5,8.7,17,.68,4.7);for(let F of[-7,-3,3,7])P(f==="paraty"?p:x,F,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(P(p,5,R+3,-3,2.2,9,2.2),a)for(let F=1;F<9;F++)P(x,0,F,-7.05,15,.12,.14)}else if(f==="paraty"){for(let F of[-1,1])for(let X of[-1,1])P(g,4.65*F+X*1.98,4,7.54,1.1,4.2,.48);J(R,p)}else P(x,-5,R+3,-3,2.4,11,2.4);break;case"andean":U(R,9,d,9.3,Y);for(let F=1;F<9;F+=1.8)P(p,0,F,0,15.2,.14,14.15);for(let F of[-1,1])z(p,[2.35*F,0,8.15],[1.58*F,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":U(R,f==="oar"?5:10,d,10,10);for(let F of[-1,1])z(p,[F*9,R,10],[-F*2,R+(f==="oar"?7:13),10],.44),f==="fjord"&&M("cylinder",g,F*4,5,8,1.8,.6,1.8),f==="oar"&&z(x,[F*7,1,8],[F*4,R+4,9],.32),f==="malay"&&V(g,[F*8,R,10],[0,R+10,10],[F*5,R+9,10]);break;case"rus":if(U(R,10,d),a)for(let F=1;F<R;F+=1.3)P(p,0,F,0,15.5,.38,14.2);l&&(D(x,0,R+10,0,3.4,8),M("round",g,0,R+15,0,5,5,5),M("cone",g,0,R+20,0,4,8,4),D(x,0,R+24,0,.26,5));break;case"tudor":case"guild":U(R,11,d);for(let F of[-1,1])z(p,[7*F,R,7.5],[0,R+9,7.5],.35);if(f==="tudor"){for(let F=-2;F<=2;F++)P(p,2.1*F,R+2,7.4,.55,5,.61);for(let F of[-1,1])z(p,[7*F,8,7.8],[2*F,R,7.8],.34)}else l&&(D(p,0,R+10,0,3,9),M("cone",d,0,R+21,0,4,14,4));break}}var{cos:Oe,sin:_e,PI:rn,hypot:Xx}=Math,Ys="#67412e",mn="#fff0bd",zn="#efb64d",us="#292336",Vl=["#f04b31","#ffba25","#92bf43","#9e5585"],Hl=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Ui(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function m2(i,t,e,n,s,r){let[,o,a,l]=hs(t),f=ji(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let h of[-1,1]){let p=e+u*10.7,d=n+h*13.6,g=s(p,d);if(roadDistance(t,p,d)<6||coastDistance(t,p,d)<18)continue;let x=(S,b,T)=>[p+u*S,g+b,d+T],m=(S,b,T,A,w,...E)=>i.part(S,b,...x(T,A,w),...E),y=(S,...b)=>m("box",S,...b);if(t.alien){m("cylinder",o,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let S=-1;S<=1;S++){let b=S?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",S?a:f,0,b,S*1.45,.78,S?.7:1.44,.78)}i.blocks.push([p,d,2.45]);continue}let _=(t.id+3*u+h+8)%5,v=u===h?l:Hl[_];if(r&&u!==h){for(let S of[-1,1]){m("cliff",o,0,1,S*1.34,1,2.5,1);for(let b of[.35,1.73])m("cylinder",us,0,b,S*1.34,1.02,.19,1.02)}i.blocks.push([p,d,2.45]);continue}for(let S of[-1,1])i.bar(o,x(-2,0,S*3.6),x(-2,5.8,S*3.6),.15),i.bar(o,x(2,0,S*3.6),x(2,7.3,S*3.6),.17),i.bar(Ys,x(-2,5.8,S*3.6),x(2,7.3,S*3.6),.15);for(let S=0;S<8;S++){let b=S-4,T=S%2?mn:v;Ui(i,x(-2.4,5.7,b),x(2.45,7.51,b),x(2.45,7.51,b+1),x(-2.4,5.7,b+1),T),i.tri(x(-2.4,5.7,b),x(-2.4,5.7,b+1),x(-2.4,5,b+.5),T)}y(o,-.9,.92,0,2.3,2,7);for(let S of[.32,1.91])y(zn,-2.11,S,0,.15,.12,7.1);for(let S=-1;S<=1;S++){y("#b07642",-1,2.1,S*2.23,2,.42,2.11);let b=Vl[(_+S+1)%4];for(let T=0;T<5;T++)m("ball",b,-1+.49*Oe(T*1.57),T===4?2.99:2.53,S*2.23+.5*_e(T*1.57),.41,.39,.4)}m("ball",f,-2.15,4.68,3.61,.52,.77,.52),m("roof",a,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([p,d,3.97])}for(let u of[-1,1])for(let h of[-1,1]){let p=e+u*11.5,d=n+h*47,g=s(p,d);if(!(roadDistance(t,p,d)<7||coastDistance(t,p,d)<15)){i.part("cliff",o,p,g+1,d,1.8,2.4,1.8),i.part("cylinder",zn,p,g+2,d,1.61,.15,1.61),r||(i.bar(o,[p,g+1,d],[p,g+9,d],.21),i.part("round",f,p,g+9,d,.81,1.3,.81),i.part("roof",a,p,g+10.4,d,1.41,1,1.41));for(let x=0;x<9;x++){let m=x*2.4,y=p+Oe(m)*1.38,_=d+_e(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",y,g+2.4,_,.89,.78,.89),i.part("ball",x%2?mn:Vl[t.id%4],y,g+3.15,_,.47,.5,.46)}i.blocks.push([p,d,2.06])}}}function g2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(t,s+c,r+f)>-4)return!1;let o=Hl[(t.id+n+1)%5],a=(c,f,u)=>[c+s,f,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let f=(u,h,p)=>{let[d,g,x]=l[u];return a(g*h*(.73+.27*p),-1.3+p*(x+1.3),d)};for(let u of[-1,1]){for(let h=0;h<4;h++)Ui(i,f(c,u,h/4),f(c-1,u,h/4),f(c-1,u,(h+1)/4),f(c,u,(h+1)/4),[Ys,o,mn,o][h]);i.bar(zn,f(c,u,1),f(c-1,u,1),.14)}Ui(i,f(c,1,1),f(c,-1,1),f(c-1,-1,1),f(c-1,1,1),"#bf8749")}i.bar(Ys,a(0,1,0),a(0,19,0),.26),i.bar(Ys,a(0,4,-8),a(0,4,7),.17);for(let c of[-1,1]){i.bar(us,a(0,17,0),a(0,3.3,c*9),.069);for(let f=0;f<6;f++){let u=(h,p)=>a(n*_e(h*rn/6)*1.14,4+h*2.08,c*(.3+p*(6-h)));Ui(i,u(f,0),u(f,1),u(f+1,1),u(f+1,0),f===3||c<0&&f===1?o:mn)}i.bar(Ys,a(0,2.8,c*7),a(-n*7.2,2.5,c*8),.085)}return i.tri(a(0,19,0),a(0,17,0),a(n*3.9,18.2,1.8),o),!0}var p2={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},o8={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function wr(i){return i.alien?i.culture:Object.keys(p2).find(t=>p2[t].includes(i.id))||"human"}function x2(i){return i.alien?i.tradition:o8[wr(i)]||""}var a8=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],Kh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function la(i,t,e,n,s,r,o="balanced"){let a=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=Kh[r?.kind]||Kh.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],f=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!f&&c!=="watch",h=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,p=["han","edo","chola","khmer","malay"].includes(e.culture),d=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[y,_,v,S,b]=hs(e),T=o==="ultra",A=o==="lite",w=n==="centaur",E=n==="reef",I=n==="dwarf",H=n==="giant",M=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,P=a8[M][(t+e.id)%6],D=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][a%6]),z=Hl[(t+e.id)%5],V=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!w){let K=i.paintedPeople?Wh:Dh,rt=s?!!(s.style%2):(t+e.id)%2===0,mt=f?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][a%6];return K({hero:!1,i:t,seed:a,job:c,elder:f,youth:u,kind:n,guest:s,rank:h,east:p,draped:d,tailored:g,rain:x,rugged:m,rich:T,plain:A,b:e,base:y,leather:_,tile:v,local:S,edge:b,skin:P,hair:mt,coat:z,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(a+3*t)%7,female:rt,quality:o}).group}let N=new qt,k=new i,R=n==="broad"?1.62:n==="slender"?.68:I?1.25:w||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][a%5],O=n==="stride"?4.9:I?1.29:w?2.65:1.8,U=O-1.8+(w?.65:0),L=n==="reach"?2.98:1.4,C=(K,rt,mt,yt,Ct,Nt,Ht,Lt)=>{if(K==="ball"&&Ct>.5&&Nt<.34&&Lt<.17){let Xt=Wt=>[mt+Nt*Oe(Wt),yt+U+Ht*_e(Wt),Ct];for(let Wt=0;Wt<6;Wt++)k.tri([mt,yt+U,Ct+Lt],Xt(Wt*rn/3),Xt((Wt+1)*rn/3),rt)}else k.part(K,rt,mt,yt+U,Ct,Nt,Ht,Lt)},B=(K,rt,mt,yt,Ct=yt)=>{let Nt=[rt[0]+yt,rt[1],rt[2]],Ht=[mt[0]+Ct,mt[1],mt[2]];for(let Lt=1;Lt<=6;Lt++){let Xt=yt*Oe(Lt*rn/3),Wt=yt*_e(Lt*rn/3),fe=[rt[0]+Xt,rt[1],rt[2]+Wt],ei=[mt[0]+Xt*Ct/yt,mt[1],mt[2]+Wt*Ct/yt];k.tri(Nt,fe,Ht,K),k.tri(Ht,fe,ei,K),Nt=fe,Ht=ei}},W=s?.coat||(c==="watch"?v:c==="envoy"?S:[S,Hl[a%5],v,y,"#287780","#754875","#ca4149"][(a+3*t)%7]),Y=c==="porter"?_:d||p?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],J=E?"#205167":D,$=h>=2?b:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],F=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",X=(K,rt=8)=>{for(let mt=1;mt<K.length;mt++){let yt=([Xt,Wt,fe,,ei=0],ni)=>[Wt*_e(ni),Xt+U,ei+fe*Oe(ni)],Ct=K[mt-1],Nt=K[mt],Ht=yt(Ct,0),Lt=yt(Nt,0);for(let Xt=1;Xt<=rt;Xt++){let Wt=2*rn*Xt/rt,fe=yt(Ct,Wt),ei=yt(Nt,Wt);k.tri(Ht,fe,Lt,Ct[3]),k.tri(fe,ei,Lt,Ct[3]),Ht=fe,Lt=ei}}},Q=(K,rt,mt,yt)=>k.tri([rt[0],rt[1]+U,rt[2]],[mt[0],mt[1]+U,mt[2]],[yt[0],yt[1]+U,yt[2]],K),j=!I&&!w&&!H&&n!=="moss",G=u?.715:j?.596:w?.69:I?.87:.74,nt=n==="stride"?1.11:j?1.55:w?1:I?1.08:1.32,lt=j?u?.75:.81:w?.92:.96,ot=K=>K<O?K*nt:O*nt+(K-O),tt=s?s.style%7:(a+3*t)%7,it=!I&&!w&&!u&&(d||h===3||tt===1||tt===5||m&&t%2),ft=w?2.1:I?1.65:it?.66:e.cold?1.29:1.5,Z=R*(it?1.21:t%3===1?1.09:.94);X([[ft,Z,.79*R,Y],[ft+.11,Z,.8*R,$],[ft+.19,.98*Z,.79*R,W],[2.05,.85*R,.67*R,W],[2.22,.75*R,.59*R,Y],[2.5,.71*R,.57*R,W],[2.74,.7*R,.56*R,W],[3.23,.93*R,.71*R,W],[3.58,.74*R,.5*R,mn],[3.84,.26,.27]]),n==="broad"&&C("round",W,0,2.88,0,1.54,.91,1.2),C("ball",zn,0,2.36,.69*R,.21,.17,.12);for(let K=0;K<8;K++){let rt=(mt,yt,Ct)=>[Z*Ct*_e(rn*mt/4),ft+yt,.83*R*Ct*Oe(rn*mt/4)];Q(K%2?$:mn,rt(K,.18,1.01),rt(K+1,.18,1.01),rt(K+.5,it?.51:.31,.946))}if(tt===3||it||p)for(let K of[-1,1])Q(Y,[K*.62*R,3.57,.57*R],[K*.26*R,3.44,.75*R],[-K*.48*R,2.29,.66*R]),Q($,[K*.77*R,2.51,.09*R],[K*.73*R,2.21,.31*R],[0,2.35,.81*R]);C("ball",e.cold?mn:Y,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let K of[-1,1])Q($,[K*.87*R,3.58,.4],[K*.44*R,3.67,.72],[0,3.13,.78*R]),Q(mn,[K*.44*R,3.67,.72],[0,3.55,.79],[0,3.13,.78*R]),Q($,[0,3.22,.79*R],[K*.25,2.77,.77*R],[K*.07,2.87,.8*R]);if(C("ball",zn,0,3.2,.84*R,.17,.17,.12),s||x||h>=2||tt===4)for(let K of[-1,1]){let rt=(mt,yt)=>[K*(.045+mt*(.86+yt*.44))*R,3.52+U-yt*(s?2.28:1.81)+mt*yt*.32,(-.69-.55*yt+.44*mt*mt+.08*Oe(mt*12))*R];for(let mt=0;mt<6;mt++){let yt=mt/6,Ct=(mt+1)/6;Ui(k,rt(yt,0),rt(Ct,0),rt(Ct,.9),rt(yt,.9),mt%3?W:Y),Ui(k,rt(yt,.9),rt(Ct,.9),rt(Ct,1),rt(yt,1),$),k.tri(rt(yt,.91),rt(Ct,.91),rt((yt+Ct)/2,.74),zn)}}if(c==="artisan"||c==="gardener"){let K=c==="gardener"?"#fff1bd":_;for(let rt of[-1,1]){let mt=(yt,Ct,Nt)=>[rt*yt*R,Ct+U,Nt*R];Ui(k,mt(0,2.29,.81),mt(.51,2.29,.64),mt(.73,ft+.08,.71),mt(0,ft+.08,.95),K),Ui(k,mt(0,2.96,.81),mt(.3,3.06,.78),mt(.45,2.45,.64),mt(0,2.45,.82),K),k.tri(mt(0,2.09,.89),mt(.5,2.08,.79),mt(.25,1.79,.88),Y)}}else if(h>=2)for(let K of[-1,1]){C("ball",c==="watch"?"#465677":$,K*.89*R,3.48,0,.56,.34,.57);for(let rt=-2;rt<=2;rt++){let mt=(yt,Ct)=>[K*(.88*R+.58*Oe(yt)),Ct,.62*_e(yt)];Q(zn,mt(rt*.49-.26,3.53),mt(rt*.49+.26,3.53),mt(rt*.49,3.05+.08*Oe(rt*3)))}}else if(!s){let K=c==="porter",rt=R*(x?1.21:.92);C("box",_,0,2.76,-rt,K?1.47:1.16,K?1.56:.83,.67),C("box",$,0,2.96,-rt-.34,K?1.48:1.19,.19,.065),C("ball",zn,0,2.93,-rt-.41,.14,.16,.072),K&&k.bar(mn,[-.89,3.61+U,-rt],[.89,3.61+U,-rt],.22)}if(p||d||h===3){let K=.84*R;for(let rt of[-1,1]){let mt=(yt,Ct)=>[rt*K*(.24+.24*yt+.29*Ct),2.48+U-Ct*(it?1.65:1.12),R*(.76+.19*Ct-.11*yt)];Ui(k,mt(0,0),mt(1,0),mt(1,.87),mt(0,.97),Y),Ui(k,mt(0,.97),mt(1,.87),mt(1,.91),mt(0,1),$)}}if(T||h===3)for(let K=0;K<7;K++){let rt=(K-3)*.34;C("ball",K%2?b:zn,.91*R*_e(rt),3.26-.17*Oe(rt),.83*R*Oe(rt),.068,.097,.068)}X([[3.55,.33,.31,P],[4.04,.29,.29,P]]);let q=k.p.length,at=f?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];X([[3.77,.08,.21,P,.43],[3.94,.49,.54,P,.27],[4.18,.76,.78,P,.126],[4.4,.91,.86,P,.096],[4.74,1,.94,P,.045],[5.16,.94,.88,P],[5.6,.28,.22]],16),X([[3.92,.55,.28,J,-.52],[4.71,1.08,.84,J,-.32],[5.32,1.15,1.07,J,-.13],[5.81,.82,.76,J,-.13],[6.03,0,0,J,-.13]],10);let ht=(K,rt,mt,yt,Ct,Nt,Ht)=>{let Lt=[K-Ht,rt,mt],Xt=[K+Ht,rt,mt],Wt=[K+.31*yt,rt+Ct*.34,mt+Nt*.34+(mt>0?.15:-.15)],fe=[K+yt,rt+Ct,mt+Nt];Q(J,Lt,Wt,fe),Q(J,Xt,fe,Wt),Q(J,Lt,Xt,Wt),Q(at,Lt,[Wt[0],Wt[1]+.09,Wt[2]],Wt)};for(let K=-3;K<=3;K++){let rt=.295*K,mt=-1.22+rt*rt*.6;ht(rt,5.29,mt,tt===2?.43:.2*_e(K),tt===2?-1.94+.6*Math.abs(rt):-1.03+.18*_e(t+K),-.16,.26)}if(tt===1||tt===4)for(let K of tt===1?[1,-1]:[1]){C("ball",J,K*.93,5.26,-.66,.51,.56,.52),C("ball",$,K*.96,4.99,-.76,.46,.19,.45);for(let rt=-1;rt<=1;rt++)ht(K*.99+rt*.19,4.99,-.82,K*(.38+rt*.16),-1.71+.35*rt,-.38,.33)}let dt=u?.125:c==="watch"?-.052:[.012,.083,.057,.101][a%4],ut=u||a%3===1,_t=k.p.length;for(let K of[-1,1]){let rt=(yt,Ct,Nt=0)=>[K*yt,4.53+(Ct-4.53)*(ut?1.18:f?.68:.91)+U,1.004-.5*yt*yt+Nt],mt=c==="watch"?.088:(tt%3-1)*.065;for(let yt=0;yt<6;yt++){let Ct=(Ht,Lt)=>rt(.115+Ht*.092,4.53+mt*Ht/6+Lt*.159*_e(rn*Ht/6),.019);Ui(k,Ct(yt,-1),Ct(yt+1,-1),Ct(yt+1,1),Ct(yt,1),"#fff9ed");let Nt=Ht=>rt(.115+Ht*.092,4.558+mt*Ht/6+.19*_e(rn*Ht/6),.049);Ui(k,Nt(yt),Nt(yt+1),Ct(yt+1,1),Ct(yt,1),us)}k.tri(rt(.54,4.66,.06),rt(.75,4.639+mt,.04),rt(.65,4.52+mt,.04),us);for(let[yt,Ct,Nt,Ht,Lt]of[[us,4.53,.148,.178,.059],[F,4.51,.122,.139,.083],[us,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Xt=yt==="#ffffff"?.36-K*.052:.36,Wt=fe=>rt(Xt+Nt*Oe(fe*rn/4),Ct+Ht*_e(fe*rn/4),Lt);for(let fe=0;fe<8;fe++)k.tri(rt(Xt,Ct,Lt+.008),Wt(fe),Wt(fe+1),yt)}}let bt=k.p.length;Q(P,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),Q("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let K of[-1,1])if(Q("#762e46",[K*.216,4.105+dt,.928],[0,4.11,.945],[0,4.092-.33*dt,.947]),f){Q("#824545",[K*.6,4.38,.827],[K*.81,4.42,.659],[K*.57,4.347,.842]);for(let rt=0;rt<3;rt++)ht(K*(.19+.152*rt),4.098,.924-rt*.085,K*.12,-.64+rt*.14,-.16,.201)}else if(ut)for(let rt=0;rt<3;rt++)C("ball","#ba604b",K*(.32+rt*.083),4.31+.027*_e(rt*2),.934-.037*rt,.029,.024,.018);if(tt===5||tt===6||tt===3)for(let K=-4;K<=4;K++){let rt=K*.348,mt=K%2?.3:-.28,yt=(Ct,Nt)=>[_e(rt+Ct)*(1.13+.19*Nt)+.31*_e(Nt*4+mt)*Nt,5.41-Nt*(tt===3?2.47:3.37)+Nt*mt,-Oe(rt+Ct)*(1.17+.87*Nt)-.3*Nt];for(let Ct=0;Ct<4;Ct++){let Nt=Ct*.25,Ht=Nt+.25;for(let Lt of[-1,1])Ui(k,yt(0,Nt),yt(Lt*.24*(1-Nt*Nt),Nt),yt(Lt*.24*(1-Ht*Ht),Ht),yt(0,Ht),Lt===1&&Ct===1?at:J)}}for(let K of[-1,1]){if(C("ball",P,K*.96,4.44,0,.17,.26,.16),tt%2===0&&C("ball",zn,K*.995,4.24,.12,.083,.16,.092),Q(J,[K*.14,4.87,.994],[K*.6,4.98-.055*(tt%3),.835],[K*.32,4.955,.967]),C("ball",M===1?"#9d5257":"#e98c82",K*.61,4.275,.73,.132,.064,.053),Q(J,[K*.66,5.36,.65],[K*1.063,5.12,.27],[K*.865,4.24,.59]),Q(J,[K*.66,5.36,.65],[K*.865,4.24,.59],[K*.73,4.81,.76]),E){for(let rt=0;rt<3;rt++){let mt=4.23+U+rt*.26;k.tri([K*.69,mt,.17],[K*1.64,mt+.29+rt*.21,-.36],[K*.71,mt+.39,0],"#ff945b"),C("ball",mn,K*.57,4.36+rt*.12,.64,.057,.042,.047)}C("ball",zn,K*.84,4.09,0,.13,.23,.13),k.tri([0,2+U,-2.1],[K*1.05,2.4+U,-3.18],[0,2.06+U,-2.93],P)}(H||I||w)&&C("ball",zn,K*.89,3.55,0,.42,.29,.51)}if(!I&&!H){dt>.08&&Q("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let K=-2;K<=2;K++){let rt=K*.345;ht(rt,5.46,1.017-rt*rt*.57,tt===2?.255:-.16+.04*K,-.53+.14*Oe(K+tt),.066,.29)}}if(n==="plume"){for(let K of[-1,1])for(let rt=0;rt<5;rt++){let mt=K*(1.4+rt*.35),yt=4.6-rt*.44;k.bar(rt%2?mn:"#8acce9",[K*.44,3.21,-.63],[mt,yt,-1.73],.26),k.tri([K*.44,3.21,-.63],[mt,yt,-1.73],[mt+K*.23,yt+.79,-1.98],mn)}C("cylinder",zn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let K of[-1,1]){k.bar(Ys,[K*.49,5,0],[K*.91,6.92,-.14],.14),k.bar(Ys,[K*.75,6.09,0],[K*1.54,6.45,0],.11);for(let[rt,mt]of[[.91,6.92],[1.54,6.45],[.48,5.93]])C("round",e.cold?mn:"#80bf53",K*rt,mt,0,.43,.34,.41);C("ball","#fec451",K*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let K=-2;K<=2;K++)C("cone",K%2?"#55f1ed":"#c38bff",K*.38,5.86-.17*Math.abs(K),0,.34,2.1-.3*Math.abs(K),.34);for(let K of[-1,1])C("cliff","#6386b6",K*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){C("round",mn,0,5.38,0,1.77,.31,1.61),C("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let K=0;K<8;K++)C("ball",mn,1.37*_e(K*.785),6.16,1.22*Oe(K*.785),.24,.17,.24)}else if(E)C("cone","#ed6345",0,5.65,0,.43,1.37,.65),C("ball",P,0,2.16,-1.38,.49,.51,1.37);else if(H||I)if(C("round",D,0,3.99,.66,.79,.62,.47),C("ball",P,0,4.26,.97,.23,.17,.19),C("cliff",I?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),C("cylinder",zn,0,5.17,0,1.12,.15,1.08),H)for(let K of[-1,1])C("cone",mn,K*.85,5.83,0,.24,1.26,.24);else C("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)C("round",W,0,5.56,-.13,1.14,.72,1.05),C("ball",mn,0,6.22,-.13,.32,.35,.31),C("cylinder",mn,0,5.23,0,1.17,.24,1.15);else if(!s&&(p&&(x||t%2)||c==="gardener")){X([[5.14,1.02,1.01,Y],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let K=0;K<12;K++){let rt=K*rn/6;Q(_,[0,6.24,0],[2.03*_e(rt),5.08,2.03*Oe(rt)],[2.03*_e(rt+.055),5.08,2.03*Oe(rt+.055)])}}else if(!s&&(d||e.dry)){X([[5.08,1.11,1.09,S],[5.26,1.31,1.26,mn],[5.61,1.36,1.29,y],[6.01,1.04,1.05,mn],[6.31,0,0]],10),C("ball",b,0,5.41,1.29,.24,.27,.097);for(let K of[-1,1])Q(y,[K*.71,5.52,-.94],[K*1.27,5.6,-.36],[K*1.41,3.34,-1.64])}else!s&&g?X([[5.19,1.57,1.53,Y],[5.34,1.58,1.56,us],[5.36,1.18,1.16,$],[5.62,1.17,1.16,Y],[h>1?6.99:6.22,1.19,1.18,Y],[h>1?7:6.23,0,0]],10):!s&&p?(C("round",J,.03,6.22,-.41,.61,.69,.66),C("cliff",$,0,5.94,-.41,.56,.26,.6),k.bar(zn,[-1.25,5.73+U,-.49],[1.36,6.26+U,-.43],.066),C("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(C("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),C("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),C("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(h>=2||T)&&!H&&!I){let K=a%2?1:-1;for(let rt=0;rt<3;rt++){let mt=K*(.96+rt*.18),yt=5.36-rt*.25;C("ball",rt===1?zn:$,mt,yt,.77,.21,.21,.19),Q($,[mt-.2,yt,.83],[mt+.19,yt,.82],[mt+K*(.79+.26*rt),yt+1.69-rt*.27,.1])}}if(s){let K=s.style%4;for(let rt=-K-1;rt<=K+1;rt++){let mt=rt*.33,yt=.21,Ct=(Ht,Lt)=>[_e(mt+Ht)*(1.15+Lt*.18),5.33+U+Lt,Oe(mt+Ht)*(1.14+Lt*.24)],Nt=Ct(.18,.68+.28*Oe(rt*2)+.14*K);k.tri(Ct(-yt,0),Nt,Ct(0,.23),zn),k.tri(Ct(0,.23),Nt,Ct(yt,0),W)}C("round",$,0,5.48,1.25,.14,.21,.085)}let Et=k.p.length,gt=Et;w&&(k.part("round",V,0,2.78,-1.46,1.06,1.08,2.43),k.part("ball",V,0,2.79,-3,1.04,1.14,1.2),k.part("cliff",z,0,3.25,-1.58,1.16,1,1.18),k.part("cylinder",zn,0,3.49,-1.58,1.17,.12,1.18),k.bar(D,[0,3.06,-3.66],[0,1.23,-4.78],.38));let pt=Array(k.p.length).fill(0);for(let K=_t;K<bt;K+=3)pt[K]=3,pt[K+1]=4.54+U;function Tt(K,rt,mt){for(;pt.length<k.p.length;)pt.push(K,rt,mt)}for(let K of[-1,1]){for(let Lt of w?[0,-3]:[0]){let Xt=K*(w?.64:.4*R),Wt=w?V:us,fe=[Xt,O*.53,Lt+.074];B(Wt,[Xt,O,Lt],fe,w?.35:.323,w?.24:.216),B(Wt,fe,[Xt,.31,Lt],w?.24:.218,.18),w||(B(Ys,[Xt,.2,Lt],[Xt,.79,Lt],.21,.266),k.part("ball",$,Xt,.79,Lt,.283,.082,.286)),w?k.part("ball",us,Xt,.24,Lt+.1,.36,.28,.52):t2(k,Xt,Lt,us,Ys,$),w&&k.part("ball",mn,Xt,.68,Lt,.3,.32,.32),Tt(Lt?-K:K,O,Lt)}let rt=-K*R,mt=3.57+U,yt=L*(j?1.34:1.14),Ct=[rt*1.16,mt-yt*.55,-.075],Nt=[rt*1.21,mt-yt,.19];k.part("ball",W,rt*.84,mt-.24,0,.36,.39,.345),B(W,[rt*.82,mt-.16,0],Ct,.336,.224),B(Y,Ct,[rt*1.17,mt-yt*.65,.012],.266,.267),B($,[rt*1.17,mt-yt*.65,.012],[rt*1.177,mt-yt*.7,.04],.27,.274),B(e.cold?W:P,[rt*1.17,mt-yt*.68,.02],Nt,.206,.128);let Ht=e.cold?Y:P;if(k.part("round",Ht,...Nt,.165,.209,.19),!A){let[Lt,Xt,Wt]=Nt;B($,[Lt,Xt+.19,Wt-.036],[Lt,Xt+.26,Wt-.061],.17,.18);for(let fe=0;fe<4;fe++){let ei=Wt-.111+.075*fe;B(Ht,[Lt,Xt-.09,ei],[Lt+K*.068,Xt-.288+.027*Math.abs(fe-1),ei+.027],.056,.04)}}if(k.part("ball",Ht,Nt[0]+K*.112,Nt[1]-.024,.31,.088,.123,.105),!A&&K===1&&!s){let[Lt,Xt,Wt]=Nt;if(c==="neighbor")k.part("ball",Vl[(t+e.id)%4],Lt,Xt-.18,Wt+.16,.22,.23,.22),k.tri([Lt,Xt-.32,Wt+.19],[Lt+.32,Xt-.34,Wt+.21],[Lt+.21,Xt-.51,Wt+.18],"#8bb649");else if(c==="watch"||c==="scholar")k.bar(_,[Lt,Xt-.94,Wt],[Lt,Xt+1.42,Wt],.057),k.part("ball",c==="watch"?"#ffcd62":S,Lt,Xt+1.54,Wt,.24,.42,.24),k.part("cone",Y,Lt,Xt+1.98,Wt,.31,.33,.31);else if(c==="gardener"||c==="trader"){k.part("cliff","#b4703d",Lt,Xt-.42,Wt+.38,.47,.58,.44);for(let fe=0;fe<3;fe++)k.part("ball",Vl[(fe+t)%4],Lt+Oe(fe*2)*.24,Xt-.12,Wt+.38+_e(fe*2)*.24,.18,.19,.18)}else c==="artisan"&&k.part("box",us,Lt,Xt-.21,Wt+.27,.26,.26,.63)}Tt(2*K,mt,0)}let It=3.77+U;for(let K=0;K<k.p.length;K+=3){let rt=K>=q&&K<Et;if(w&&K>=gt&&!pt[K])continue;let mt=rt?G:lt;k.p[K]*=mt,k.p[K+2]*=mt,k.p[K+1]=rt?ot(It)+.09+(k.p[K+1]-It)*G:ot(k.p[K+1]),pt[K]&&(pt[K+1]=rt?ot(It)+.09+(pt[K+1]-It)*G:ot(pt[K+1]),pt[K+2]*=mt)}let Dt=k.finish(),Pt=Dt.material.clone(),Ut={value:0},Ft={value:0},Gt={value:0};Dt.geometry.setAttribute("hinge",new $t(pt,3));let ct=Pt.onBeforeCompile;Pt.onBeforeCompile=K=>{ct?.call(Pt,K),K.uniforms.stride=Ut,K.uniforms.blink=Ft,K.uniforms.wave=Gt,K.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+K.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Dt.material=Pt,Dt.castShadow=!1,N.add(Dt),N.userData.stride=Ut,N.userData.blink=Ft,N.userData.trade=c,N.userData.gesture=Gt;let Mt=s?.88+.048*(t%4):u?.754:f?.89:.927+.038*(a%5);return N.scale.setScalar(Mt*(H?2.13:I?.69:w?1.18:1)),N}function c8(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(wr(i)==="giant"?.5:1)))}function v2(i,t,e,n="balanced"){let s=[],r,o,a;return(l,c,f,u,h=n,p)=>{let d,g=1/0;if(c)for(let b of c.districts){if(!Kh[b.kind])continue;let T=f-c.x-b.x,A=u-c.y-b.z,w=b.kind==="capital"?255:174,E=(T*T+A*A)/(w*w);if(E>=1)continue;let I=E*(b===r?.81:1);I<g&&(g=I,d=b)}if(!d){for(let b of s)b.visible=!1;return}if(r!==d||a!==h){for(let b of s)i.remove(b),b.children[0].geometry.dispose(),b.children[0].material.dispose();r=d,a=h,o=wr(c)==="giant",s=[]}let x=d.kind==="ward",m=d.kind==="farm",y=d.kind==="capital",_=c8(c,d),v=Oe(l*rn/180),S=h==="lite"?Math.max(3,Math.ceil(_*.64)):_;for(;s.length<S;){let b=c.alien?Ol(t,s.length,c,h):la(t,s.length,c,wr(c),null,d,h);c.alien&&n2(b.children[0],c.alien),s.push(b),i.add(b)}for(let b=0;b<S;b++){let T=s[b],A=T.userData,w=A.trade;if(T.visible=b<2||w==="watch"||v>-.12-.085*((b+c.id)%7),!T.visible)continue;let E=w==="neighbor",I=d.kind==="town"&&b>=2&&(w==="trader"||w==="gardener"||w==="artisan"),H=x?d.end/2-3:E?28:m?44:y?94:I?9+Math.floor(b/2)*1.92:b<2?45:b<6?49:d.kind==="port"?48+b*.72:51+Math.floor(b/2)*1.67,M=!E&&(y?b%3!==0:!m&&!x&&!I&&b%2),P=H*rn/4.1,D=E?8:I?7.5:w==="watch"?1.8:3.7,z=((E?2:b)*2.4+1.02+rn/2)/rn,V=l+z*P+Math.floor(z)*D,N=Math.floor(V/(P+D)),k=V-N*(P+D),R=N*rn-rn/2+Math.min(1,k/P)*rn,O=Math.max(0,Math.min(1,(k-P)*3,(P+D-k)*3)),U=E?(b===2?-1:1)*(o?3.15:2.46):I?(b%2?1:-1)*(5.33+.42*O):(o?3:4)*Oe(R),L=H*_e(R);if(d.kind==="town"&&b>0)for(let X=0;X<b;X++){if(!s[X].visible)continue;let Q=s[X].position,j=Q.x-c.x-d.x,G=Q.z-c.y-d.z,nt=L-(M?j:G),lt=U-(M?G:j);if(nt*nt+lt*lt<3.24){let ot=Math.abs(U)>4.5?-Math.sign(U):lt>=0?1:-1;U=Math.max(-5.8,Math.min(5.8,U+ot*(1.8-Math.sqrt(nt*nt+lt*lt))))}}let C=d.x+(M?L:U),B=d.z+(M?U:L);x&&([C,B]=d.point(H+6+L,U)),y&&(M?B+=b%3===1?-24:104:B+=43),m&&(B+=21);let W=c.alien&&b===0&&d.kind==="town";W&&(C=d.x,B=d.z+45);let Y=W?0:_e(5.2*l/T.scale.x+b)*(.11+.37*Math.abs(Oe(R)))*(1-O),J=M?Math.atan2(H*Oe(R),-4*_e(R)):Math.atan2(-4*_e(R),H*Oe(R))+(x?Math.atan2(d.dx,d.dz):0),$=E?-Math.sign(U)*rn/2+(x?Math.atan2(d.dx,d.dz):0):I?Math.sign(U)*rn/2:J+.83;T.position.set(c.x+C,e(c,C,B)+.14,c.y+B),T.rotation.y=J+O*Math.atan2(_e($-J),Oe($-J)),W&&p&&p.copy(T.position),W&&(T.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*_e(.68*l)),T.children[0].position.y=.075*Math.abs(Y),A.stride.value=Y,A.clock&&(A.clock.value=l);let F=E&&h!=="lite"&&Math.abs(_e((l+3)*rn/180))<.43;A.gesture.value=O*(F?.65+1.98*Math.max(0,_e(2*l+b)):E?.66+.49*_e(4*l+b*3):w==="artisan"?.85+.47*_e(l*7):I?1.04+.26*_e(l*3):.44+.16*_e(l*4)),A.blink.value=Math.max(0,.95-Math.abs((l+b*1.37)%(3.36+.31*(b%5))-2.24)*11),A.move?A.move(l,5.2*l/(T.scale.z*(A.stepScale||1))+b,k>=P?0:.48*Math.hypot(Oe(R),(E||I?0:(o?3:4)/H)*_e(R))):T.scale.y=T.scale.x*(1+.012*Oe(4*l+b))}}}var{PI:gn,sin:be,cos:Fn}=Math,Ss=2*gn,de="#ffbe3f",Yi="#fff2a3",On="#121733",Mi="#1d4265",tu="#f32c23",Jn="#6a3026",Sr="#a1502e",fa="#197d85",l8="#fff1c7";function bn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Gl(i,t,e){for(let n=0;n<8;n++){let s=n*gn/4,r=(o,a)=>t(be(o)*e*a,Fn(o)*e*a);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Yi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),de)}}function y2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(o,a)=>{if(!i.visible)return;let l=o*(a?8:4);for(let c=0;c<s.count;c++){let f=r[c*3],u=r[c*3+1],h=r[c*3+2],p=e?-f/6:(-.58-h)/3,d=be(l-6*p)*p;e?s.setXYZ(c,f,u+.24*d,h+.73*d):s.setXYZ(c,f+.38*d,u+.23*d+(a?.7:0)*p,h)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function b2(i,t){if(i.paintedPeople)return Zd();if(i.realPeople)return Ed();let e=new t.Group,n=new t.Group,s=[],r=[],o=[],a=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,f=new i,u=new i,h="#ffb888",p="#d36b55",d="#221b38",g="#493254",x="#956080",m="#15244a",y="#147a8c",_="#40dfd3",v="#d51a40",S="#8d183e",b="#ffefd4";function T(k,R,O=10){let U=([L,C,B,W],Y)=>[C*be(Y*Ss/O),L,W+B*Fn(Y*Ss/O)];for(let L=1;L<R.length;L++)for(let C=0;C<O;C++){let B=R[L-1],W=R[L];bn(k,U(B,C),U(B,C+1),U(W,C+1),U(W,C),B[4])}}function A(k,R,O,U,L){let C=k.finish();return C.position.set(O,U,L),R.add(C),C}T(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,Mi],[3.27,.51,.38,0,m],[4.13,.72,.46,0,Mi],[4.48,.79,.39,0,m],[4.6,.31,.27,0,h],[5,.26,.26,0]],12);for(let k of[-1,1]){l.tri([0,3.38,.45],[k*.44,4.49,.4],[0,4.5,.5],b),l.tri([0,3.38,.45],[k*.66,4.11,.3],[k*.44,4.49,.4],y),l.bar(de,[0,3.38,.46],[k*.44,4.49,.41],.034),l.part("round",y,k*.74,4.35,0,.36,.23,.38),l.part("ball",de,k*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)l.part("ball",de,k*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let Y=W*.46,J=($,F)=>[k*(.74+.356*Fn($)),4.4-F,.38*be($)];l.tri(J(Y-.23,0),J(Y+.23,0),J(Y,.34+.04*Fn(W*gn)),W%2?de:Yi)}let R=new i,O=new i,U=new i,L=new i;T(R,[[-1.72,.168,.16,.08,On],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,Mi],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,On],[.12,.217,.22,0]]),Kd(O,k,On,Sr,Jn,de),T(O,[[-.64,.218,.22,0,Jn],[-.5,.256,.29,-.028,de],[-.455,.27,.3,-.029,Jn],[-.322,.286,.29,-.015,On],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),O.part("box",de,k*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let Y=-.62-.139*W;O.bar(Sr,[k*.103,Y,.19],[-k*.103,Y-.117,.196],.026)}let C=A(R,e,k*.285,3.38,0);C.rotation.z=k*.034,s.push(C),o.push(A(O,C,0,-1.61,.065)),T(U,[[-1.14,.16,.181,0,Mi],[-1.025,.193,.194,0,On],[-.94,.196,.208,0,Mi],[-.89,.23,.23,0,m],[-.54,.211,.216,0,Mi],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),T(L,[[-1.063,.127,.16,0,Jn],[-.824,.123,.153,0,de],[-.793,.14,.165,0,fa],[-.439,.211,.203,0,de],[-.398,.22,.209,0,Jn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,Mi],[.097,.183,.172,0]]);for(let W=0;W<3;W++)L.part("ball",Yi,k*.18,-.467-.11*W,.042,.04,.046,.045);L.part("round",Jn,0,-1.01,0,.146,.203,.194),L.part("ball",de,k*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let Y=.13-.083*W;L.bar(h,[0,-1.102,Y],[-k*.056,-1.303+.024*Math.abs(W-1),Y+.024],.044)}L.bar(h,[-k*.076,-.953,.126],[-k*.123,-1.114,.191],.069);let B=A(U,n,k*.763,4.332,0);B.rotation.z=k*.113,r.push(B),a.push(A(L,B,0,-1.012,0))}T(l,[[2.79,.65,.48,0,S],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Jn],[3.38,.6,.46,0,de],[3.42,.56,.44,0]]),l.part("box",de,.05,3.265,.5,.48,.27,.084),l.part("box",Jn,.05,3.265,.56,.31,.132,.06),l.bar(Jn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Jn,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Sr,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",de,.61,3.06,-.61,.076,.08,.053),T(l,[[4.27,.49,.51,0,S],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,S],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),Gl(l,(k,R)=>[k-.26,R+4.48,.74],.225);let w=k=>[-.87+.96*k,2.68+1.096*k,-.565-.057*k];for(let[k,R,O,U]of[[0,1,.169,Jn],[0,.1,.192,de],[.8,.85,.19,de],[.92,1,.192,de],[1,1.11,.131,b],[1.11,1.16,.132,Yi]])l.bar(U,w(k),w(R),O);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let k=0;k<16;k++){let R=k/15;l.part("ball",k%2?de:Yi,.16+.51*R,3.211-.142*be(gn*R)+.322*R,.51-.263*R*R,.043,.038,.05)}l.part("round",_,.396,3.106,.48,.061,.116,.065);let E=A(l,n,0,0,0);T(c,[[.03,.08,.1,.36,p],[.17,.36,.36,.29,h],[.41,.638,.568,.16,h],[.8,.765,.702,.07,h],[1.19,.739,.72,.02,h],[1.5,.55,.5,0,d],[1.66,0,0,0]],16),c.part("round",d,0,.964,-.191,.84,.911,.78);let I=(k,R,O=0)=>[k,R,.783-.58*k*k+O];for(let k of[-1,1]){let L=function(C,B,W,Y,J,$){let F=X=>O(C+Fn(X)*W,B+be(X)*Y,J);for(let X=0;X<14;X++)f.tri(O(C,B,J+.012),F(X*Ss/14),F((X+1)*Ss/14),$)};c.part("ball",h,k*.716,.61,.047,.15,.215,.15),c.part("ball",de,k*.79,.437,.12,.088,.096,.086),c.part("cliff",_,k*.79,.28,.12,.065,.21,.072);let R=(C,B,W=0)=>I(k*C,B,W),O=(C,B,W=0)=>R(C,B,W+.021),U=(C,B,W=0)=>O(.108+.417*C,.066*C-.035+(B?.145:-.117)*be(gn*C)**.68,W);for(let C=0;C<10;C++){let B=C/10,W=(C+1)/10;bn(f,U(B,0),U(W,0),U(W,1),U(B,1),"#fff9eb");let Y=J=>{let $=U(J,1,.083);return $[1]+=.022+.038*J,$};bn(f,U(B,1,.082),U(W,1,.082),Y(W),Y(B),On)}L(.301,.005,.131,.15,.016,On),L(.301,-.009,.111,.117,.032,"#007483"),L(.301,-.051,.097,.067,.048,_),L(.301,.034,.062,.094,.061,On),L(.3-k*.061,.07,.041,.045,.097,"#fffff5"),L(.348,-.063,.021,.02,.087,Yi),f.tri(O(.399,.13,.082),O(.472,.067,.08),O(.599,.142,.051),On),f.tri(O(.429,.119,.083),O(.508,.059,.081),O(.557,.179,.049),On),c.tri(R(.101,.969,.014),R(.432,1.065,.013),R(.285,.969,.025),d),c.tri(R(.285,.969,.025),R(.432,1.065,.013),R(.592,1.02,.003),d);for(let C=0;C<3;C++){let B=.38+C*.056;c.tri(R(B,.569,.01),R(B+.029,.616,.011),R(B+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],p),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let k=0;k<8;k++){let R=(C,B)=>I(.357*C-.174,.365+.063*(2*C-1)**2+.023*C-(1-C)*C*B,-.024),O=k/8,U=(k+1)/8;bn(c,R(O,0),R(U,0),R(U,.302),R(O,.302),"#7f283d");let L=C=>{let B=R(C,.138);return B[2]+=.014,B};c.tri(R(O,0),R(U,0),L((O+U)/2),b)}function H(k,R,O,U,L,C){let[B,W,Y]=k,J=[B+(R[0]-B)*.39+U,W+(R[1]-W)*.42,Y+(R[2]-Y)*.39+L],$=G=>[J[0]+G*O*L/.22,J[1],J[2]-G*O*U/.22],F=$(-1),X=$(1),Q=[J[0]+U*.43,J[1],J[2]+L*.43];c.tri(k,F,Q,C),c.tri(k,Q,X,d),c.tri(F,R,Q,d),c.tri(Q,R,X,C),c.tri(F,k,X,d),c.tri(F,X,R,d);let j=G=>Q.map((nt,lt)=>nt+(R[lt]-nt)*G+(lt===0?U:lt===2?L:0)*.046);c.tri(F,j(.06),j(.19),x)}for(let k=-5;k<=5;k++){let R=gn+k*.324;H([.68*be(R),1.42,.67*Fn(R)-.13],[1.02*be(R+.19),.13+.23*Fn(k*2),1.05*Fn(R+.19)-.09],.251,.213*be(R),.213*Fn(R),k%3?g:x)}for(let[k,R,O]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])H([k,1.61,.51],[R,O,.86-.88*R*R],.191,.05,.226,g);T(c,[[1.37,.92,.85,0,S],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,On],[2.16,.04,.04,0]],14);let M=(k,R,O=0)=>{let U=.5+.5*Fn(3*k),L=.73+R*(.94-.47*U);return[L*be(k),1.371+O+.585*R*R*U+.117*be(k),L*Fn(k)]};for(let k=0;k<30;k++){let R=Ss*k/30,O=Ss*(k+1)/30;for(let U of[.5,1])bn(c,M(R,U-.5),M(O,U-.5),M(O,U),M(R,U),U<1?Mi:On);bn(c,M(R,1),M(O,1),M(O,1,.08),M(R,1,.08),de)}for(let k of[-1,1]){let R=k<0?-1.018:1.209;c.part("round",y,0,1.864,R,.369,.345,.112),Gl(c,(O,U)=>[O,1.864+U,R+k*.128],.348)}for(let k=0;k<30;k++){let R=k*Ss/30,O=(k+1)*Ss/30;bn(c,M(R,.851,.028),M(O,.851,.028),M(O,.906,.028),M(R,.906,.028),v),k%2===0&&c.tri(M(R,.85,.031),M(O,.85,.031),M((R+O)/2,.72,.031),de)}let P=(k,R)=>[-.69-1.89*k+.206*be(k*gn)+R,1.626+3.19*k-1.97*k*k+R*.887,-.476+.273*be(k*gn)];for(let k=0;k<16;k++){let R=k/16,O=(k+1)/16;c.bar(Yi,P(R,0),P(O,0),.025);for(let U of[-1,1]){let L=.393*U*be(R*gn),C=.393*U*be(O*gn);bn(c,P(R,0),P(O,0),P(O,C),P(R,k%3?L:L*.39),k>12?b:U<0?y:_),c.tri(P(R,.16*L),P(O,C),P(O,.71*C),U<0?_:b)}}for(let k=0;k<10;k++){let R=(L,C)=>[-.89-1.47*L+.28*be(gn*L)+C*.4,1.72+.52*L+.44*be(gn*L)+C,-.66-.39*L],O=k/10,U=(k+1)/10;bn(c,R(O,0),R(U,0),R(U,.22*be(gn*U)),R(O,.22*be(gn*O)),k>7?Yi:v),c.tri(R(O,0),R(U,0),R(U,-.14*be(gn*U)),de)}for(let k of[-1,1])for(let R=0;R<4;R++){let O=R*.091;H([k*(.578+O),1.369,.463-O],[k*(.622+O),.496-R*.136,.521-O],.136,k*.064,.12,g)}let D=A(c,E,0,4.718,0),z=A(f,D,0,.768,0);D.scale.set(.717,.722,.721);for(let k of[-1,1]){let R=(U,L)=>[k*(.057+U*(.581+.58*L)+L*.17),2.965-L*(1.59-.36*U),-.59-.54*L+U*U*.616];for(let U=0;U<6;U++){let L=U/6,C=(U+1)/6;for(let[B,W,Y]of[[0,.69,m],[.69,.889,y],[.889,.942,de],[.942,1,On]])bn(u,R(L,B),R(C,B),R(C,W),R(L,W),Y);u.tri(R(L,.69),R(C,.69),R((L+C)/2,.852),_)}let O=(U,L)=>[.46+U*(k===1?2.44:.85),4.558-.82*U+.16*be(U*7)+L*(1-U*.36)-(k<0?.47*U:0),-.59-U*(k===1?2.4:2.93)];for(let U=0;U<14;U++){let L=U/14,C=(U+1)/14;bn(u,O(L,-.26),O(L,.26),O(C,.26),O(C,-.26),U===12?de:k===1?v:S),bn(u,O(L,.26),O(L,.31),O(C,.31),O(C,.26),U===12?b:"#ff7151")}}let V=(k,R,O=0)=>[-.655+k*.934-R*(1.32-.61*k)+.13*be(R*gn),4.547-R*(2.77-.63*k+.162*Fn(k*6*gn))-.145*k,-.633-R*(1.61+.22*be(k*gn))+.094*Fn(k*6*gn)*R-O];for(let k=0;k<18;k++){let R=k/18,O=(k+1)/18,U=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let L=1;L<U.length;L++){let C=U[L-1],B=U[L],W=[m,Mi,y][k%3];bn(u,V(R,C),V(O,C),V(O,B),V(R,B),k===0||k===17?de:L<5?W:L===5?fa:L===6?_:L===7?de:On)}k%3===0&&u.tri(V(R,.865,.018),V(O,.865,.018),V((R+O)/2,.574,.018),Yi)}Gl(u,(k,R)=>V(.49+.71*k,.424-.37*R,.088),.44),y2(n,u,!1);let N=n.userData.tick;return e.userData.tick=(k,R,O)=>{if(!e.visible)return;N(k,R),z.scale.y=1-.972*Math.max(0,1-Math.abs(k%4.38-3.91)*12),D.rotation.y=(R?.036:.164)*be(k*1.42),D.rotation.z=.039*be(k*1.32)+(R?.045*s[0].rotation.x:0),D.rotation.x=R?.038*be(k*9):.047*be(k*1.84),E.position.y=.029*be(k*2.55);let U=R?O===void 0?s[0].rotation.x/.69:be(O):0,L=.69*Math.abs(U),C=Math.min(1,Math.max(0,(L-.28)/.22)),B=1.61*(1-Fn(L))+1.67*(1-Fn(.31*L))+.046*L+.19*Math.abs(U)*C;n.position.y=.54-B;for(let W=0;W<2;W++){let Y=.69*(W?-U:U);s[W].position.y=3.38-B,o[W].rotation.x=Y<0?-Y*.69:Y*.36,a[W].rotation.x=-.186-(R?.31*Math.max(0,-r[W].rotation.x):.032*be(k*1.93+W))}},{group:e,legs:s,arms:r}}function Wl(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,u,h)=>{let[p,d,g]=s[f];return[u*d*(.62+h*.38),-1.3+h*(g+1.3),p]},o=[Jn,Sr,Jn,Sr,de,Mi,Mi,de];for(let f=0;f<s.length;f++){for(let u of[-1,1])if(f){for(let p=0;p<8;p++)bn(n,r(f-1,u,p/8),r(f,u,p/8),r(f,u,(p+1)/8),r(f-1,u,(p+1)/8),o[p]);let h=(p,d)=>{let g=r(p,u,1);return g[1]+=d,g};n.bar(Mi,h(f-1,0),h(f-1,1.02),.127),n.bar(Sr,h(f-1,1),h(f,1),.145),n.bar(de,h(f-1,.5),h(f,.5),.053)}if(f)bn(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)bn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),o[u])}n.part("box",Mi,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",de,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",fa,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let u of[.88,1.71])n.part("box",Yi,f*u,4.04,-8.59,.67,1.21,.12),n.part("box",de,f*u,4.03,-8.68,.78,.093,.08),n.part("box",Yi,f*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",de,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Jn,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",On,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(de,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[h,p,d]=r(u,f,.75);n.part("round",de,h,p,d,.16,.29,.29),n.part("round",On,h+f*.09,p,d,.14,.2,.2)}}n.part("round",fa,0,2.36,-8.77,.96,.98,.15),Gl(n,(f,u)=>[f,2.36+u,-8.97],.95),n.bar(Sr,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",de,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",On,f*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([f*.41,5.5,10.31],[f*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[f*.48,4.79,10.45-u*.4],u%2?de:Yi)}n.part("cylinder",Jn,0,9.62,0,.25,16.8,.25),n.bar(Sr,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(Jn,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(de,[f*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let h=u/8,p=(u+1)/8,d=m=>[f*3.37*m,15.75-m*13.35,4.86*m],g=d(h),x=d(p);n.bar(On,g,x,.061),n.tri(g,x,[g[0]+f*.44,g[1]-.9,g[2]-.99],u%2?de:tu)}}let a=(f,u,h=0)=>[f,u,.36+2.34*be((u-5.44)*gn/9)-h];for(let f=0;f<18;f++){let u=5.44+.5*f;for(let[h,p]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let d=f===1||f===16?de:f===0||f===17||h!==-4.21?fa:l8;bn(n,a(h,u),a(p,u),a(p,u+.5),a(h,u+.5),d)}}let l=(f,u)=>a(u*be(f),9.95+Fn(f)*u,.112);for(let f=0;f<32;f++){let u=Ss*f/32,h=Ss*(f+1)/32;bn(n,l(u,2.09),l(h,2.09),l(h,2.44),l(u,2.44),tu)}for(let f=0;f<8;f++){let u=f*gn/4;for(let h of[-1,1]){let p=(x,m)=>a(x*be(u)+m*Fn(u),9.95+x*Fn(u)-m*be(u),.26),d=f%2?1.99:3.31,g=h<0?Mi:fa;n.tri(p(0,0),p(.79,h*.49),p(.79,0),g),bn(n,p(.79,0),p(.79,h*.49),p(.5*d+.395,h*.245),p(.5*d+.395,0),g),n.tri(p(.5*d+.395,h*.245),p(.5*d+.395,0),p(d,0),g)}}n.part("ball",de,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let f=0;f<10;f++){let u=f/10,h=u+.1,p=(d,g)=>[-6*d,16.63+g*(.95-.32*d)+.16*be(5*d),0];bn(c,p(u,-1),p(h,-1),p(h,1),p(u,1),f===2?de:tu)}return y2(e,c,!0),e}var{sin:$n,cos:Ni,PI:eu,max:Xl}=Math,Zs=eu*2,ql={hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:["#4f5566","#2d3140","#e8d36b"]},boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:["#6d4331","#3c2622","#ffd9a0"]},cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:["#c9823a","#5d3520","#9df08a"]},bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:["#5a3f3a","#2b2024","#ff9a4a"]},stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:["#9a6b45","#5a3a26","#e9f6ff"]},rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:["#6c6470","#3c3742","#ff8f7a"]},lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:["#4f8a5c","#2c4f45","#ffd34a"]},crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:["#d4573c","#8f2f2c","#fff0c0"]},spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:["#3b3344","#221c2c","#ff5964"]},beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:["#2f6a78","#173842","#b8ff8a"]},crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:["#2a2b3c","#15161f","#ffcf5a"]},moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:["#cdb7e6","#8169a8","#fff"]},bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:["#4a3550","#2b2033","#ff7a6a"]},wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:["#f2b632","#3a2a1c","#ff6a4a"]},ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:["#3f77a8","#22456b","#c6fbff"]},jelly:{bell:1,fly:3.4,c:["#8fe3ff","#d98cff","#fff"]},wisp:{orb:1,fly:3,c:["#ffe9a0","#ffb14a","#fff"]},slack:{ghost:1,c:["#cfd8dd","#8b98a6","#10151f"]},drowned:{ghost:1,c:["#7fa79c","#3f5f60","#ffeea0"]},shade:{ghost:1,c:["#2a2440","#15112a","#ff5a6a"]},bride:{ghost:1,veil:1,c:["#efe9f7","#b9add0","#4a2f66"]},golem:{golem:1,c:["#85808c","#5b5765","#ffb14a"]},brass:{golem:1,c:["#c08c3c","#7a5526","#8af0ff"]},ice:{golem:1,c:["#a9def2","#6da9c9","#ffffff"]},scarecrow:{golem:1,thin:1,hat:1,c:["#b9975a","#6b4a2c","#ff8a3a"]},puppet:{golem:1,thin:1,c:["#d9b48a","#8a3f4a","#222"]},mossman:{golem:1,c:["#5f8f4a","#3b5a35","#ffe27a"]},snake:{coils:9,c:["#5e9a4a","#2f5a34","#ffd34a"]},eel:{coils:9,c:["#3f5f86","#1f3353","#d7ff8a"]},worm:{coils:8,c:["#c98f6a","#8a5a44","#ffe0c0"]},slime:{blob:1,c:["#7fcf7a","#4f9a5c","#103018"]},cap:{blob:1,cap:1,c:["#f4e6cc","#c0425c","#2a1a20"]},urchin:{blob:1,spikes:1,c:["#5c3f78","#2f2142","#ffb0d0"]},fin:{fin:1,c:["#4a6378","#2b3d50","#fff"]},serpent:{hump:6,c:["#2f8a78","#17504e","#ffe06a"]},leviathan:{hump:5,big:1,c:["#4a4668","#282543","#ff7a5a"]},arms:{arms:7,c:["#a8455c","#6b2440","#ffe0b0"]},whale:{whale:1,c:["#4d6d8c","#c9dbe6","#111"]},maw:{maw:1,c:["#0f3c52","#0a2536","#c8fbff"]}},_2=(i,t)=>function(e,n,s,r){let o=ql[e],a=n||o.c[0],l=s||o.c[1],c=r||o.c[2],f=new qt,u=new i,h=[],p=(d,g,x,m)=>{let y=new i;m(y);let _=y.finish();return _.position.set(d,g,x),f.add(_),h.push(_),_};if(o.legs){let[d,g,x]=o.body,m=o.h;if(u.part("round",a,0,m,0,d,g,x),u.part("round",l,0,m+g*.35,-x*.1,d*.8,g*.75,x*.86),o.legs>4&&u.part("round",l,0,m+g*.2,0,d*1.04,g*.6,x*1.04),o.head){let _=x+o.head*.5,v=m+g*.45;u.part("round",a,0,v,_,o.head,o.head*.95,o.head),o.snout&&u.part("round",l,0,v-.18*o.head,_+o.head*.9*o.snout,o.head*.5,o.head*.4,o.head*.8*o.snout);for(let S of[-1,1])if(u.part("ball",c,S*o.head*.45,v+o.head*.25,_+o.head*.75,o.head*.2,o.head*.2,o.head*.16),o.ears&&u.part("cone",l,S*o.head*.55,v+o.head*1.05,_-.1,o.head*.28,o.head*.8,o.head*.18),o.tusks&&u.part("cone","#fff2d6",S*o.head*.5,v-.1,_+o.head*.95,.12,.7,.12),o.horns&&(u.bar("#efe2c4",[S*o.head*.5,v+o.head*.6,_],[S*o.head*1.5,v+o.head*(o.horns>1?2.6:1.3),_+(o.horns>1?-.5:.5)],.13*o.head+.03),o.horns>1))for(let b of[.45,.75])u.bar("#efe2c4",[S*o.head*(.5+b),v+o.head*(.6+2*b),_-.4*b],[S*o.head*(1.1+b),v+o.head*(1.6+2*b),_+.4],.08)}if(o.stalks)for(let _ of[-1,1])u.bar(a,[_*.5,m+g*.6,x*.8],[_*.6,m+g+.7,x],.1),u.part("ball",c,_*.6,m+g+.8,x,.22,.22,.22);if(o.fins)for(let _=0;_<5;_++)u.part("cone",c,0,m+g,x*.7-_*.75,.12,.6,.35);if(o.tail){let _=[0,m,-x*.8];for(let v=1;v<4;v++){let S=[0,m+(o.tail===1?.35*v:-.12*v),-x*.8-v*.45*o.tail];u.bar(l,_,S,.2-.04*v),_=S}}let y=o.legs/2;for(let _ of[-1,1])for(let v=0;v<y;v++){let S=y===1?0:x*.72*(1-2*v/(y-1));o.legs>4?p(_*d*.8,m,S,b=>{b.bar(l,[0,0,0],[_*d*.8,.5,(v-y/2)*-.2],.14),b.bar(l,[_*d*.8,.5,0],[_*d*1.35,-m,0],.1)}):p(_*d*.62,m-g*.2,S,b=>{b.bar(l,[0,.1,0],[0,-(m-g*.2)+.1,0],.2*Xl(.6,g)),b.part("ball",l,0,-(m-g*.2)+.14,.12,.26*Xl(.6,g),.18,.34*Xl(.6,g))})}if(o.claws)for(let _ of[-1,1])p(_*d*.9,m,x*.8,v=>{v.bar(a,[0,0,0],[_*.7,.2,.9],.2),v.part("round",a,_*.75,.35,1.5,.5,.42,.75),v.part("cone","#fff0d8",_*.55,.4,2.3,.18,.7,.18)})}else if(o.wings){let[d,g,x]=o.body;u.part("round",a,0,0,0,d,g,x),u.part("round",l,0,-.1,-.2,d*.85,g*.7,x*.9),u.part("round",a,0,.15,x+.1,o.head,o.head,o.head),o.snout&&u.part("cone","#f0b040",0,.05,x+.1+o.head*1.2,.14,.5,.14);for(let m of[-1,1])u.part("ball",c,m*o.head*.6,.3,x+.1+o.head*.6,.13,.13,.12),o.ears&&u.part("cone",l,m*.24,.62,x+.1,.12,.5,.1),o.stalks&&u.bar(l,[m*.1,.3,x+.2],[m*.5,.9,x+.7],.04),p(m*d*.6,.1,0,y=>{y.tri([0,0,x*.8],[m*o.wings,.2,.2],[0,0,-x*.7],a),y.tri([m*o.wings,.2,.2],[m*o.wings*.75,.05,-x*1.3],[0,0,-x*.7],l),e==="moth"&&y.part("ball",c,m*o.wings*.55,.12,0,.25,.05,.25)});o.tail&&u.bar(l,[0,0,-x],[0,-.1,-x-1.1*o.tail],.07),f.userData.fly=o.fly}else if(o.ghost){for(let d=0;d<7;d++){let g=.7+d*.62,x=.9-.09*d+.12*$n(d*2);u.part("round",d%2?a:l,.12*$n(d*1.7),g,.1*Ni(d*2.1),x,.5,x*.8)}u.part("round",a,0,5.2,.05,.62,.78,.62),u.part("ball",c,0,5.1,.5,.4,.5,.2),o.veil&&(u.part("cone",a,0,5.4,-.1,1.1,2,1.1),u.part("cone",a,0,2,0,2,4,2));for(let d of[-1,1])p(d*.8,4.1,0,g=>{let x=[0,0,0];for(let m=1;m<6;m++){let y=[d*.1*m,-.6*m,.28*m];g.bar(m%2?a:l,x,y,.17-.02*m),x=y}});for(let d=0;d<6;d++)p($n(d*Zs/6)*.7,.9,Ni(d*Zs/6)*.5,g=>{g.bar(l,[0,.4,0],[$n(d*Zs/6)*.4,-.9,Ni(d*Zs/6)*.4],.09)});f.userData.drift=1}else if(o.golem){let d=o.thin?.62:1.15,g=!o.thin&&e!=="brass";if(o.thin)u.part("cliff",a,0,3.1,0,d*1.1,2.2,d*.8),u.part("box",l,0,1.95,0,d*1.5,.5,d*1.1),u.part("round",a,0,4.75,.1,.6,.7,.6);else if(e==="brass"){u.part("cylinder",a,0,3.1,0,1.35,2.1,1.1),u.part("cylinder",l,0,2.15,0,1.45,.25,1.2),u.part("cylinder",l,0,4.05,0,1.45,.25,1.2),u.part("cylinder",l,.75,5,-.6,.22,1.6,.22),u.part("cylinder",a,0,4.75,.15,.8,.95,.75),u.part("ball",l,0,5.35,.15,.8,.35,.75);for(let x of[-.3,0,.3])u.part("box",l,x,4.45,.85,.12,.3,.1);u.part("round",c,0,3.2,1,.45,.45,.2);for(let x=0;x<8;x++)u.part("ball","#ffe2a0",1.4*$n(x*Zs/8),4.05,1.15*Ni(x*Zs/8),.1,.1,.1)}else if(u.part("round",a,0,3.35,-.05,1.65,1.2,1.15),u.part("round",l,.35,2.35,.1,1.1,.8,.95),u.part("round",a,-.75,4,-.2,.9,.75,.85),u.part("round",l,.85,4.05,-.15,.8,.7,.8),u.part("cliff",a,0,4.85,.25,.72,.95,.7),u.part("box",l,0,5.2,.55,1.35,.3,.6),e==="ice")for(let x=0;x<7;x++)u.part("cone",x%2?c:a,-1.2+.4*x,4.6+.5*$n(x*2),-.7,.24,1.6+.5*Ni(x*3),.24,.2*(x-3));else if(e==="mossman"){for(let x=0;x<11;x++)u.part("ball",x%3?"#7fb85a":"#a5d06a",1.5*$n(x*2.4),2.6+.24*x,.95*Ni(x*2.4)-.1,.42,.24,.42);u.bar("#6b4a2c",[-.3,5.2,.1],[-.8,6.5,-.2],.1),u.bar("#6b4a2c",[.3,5.2,.1],[.9,6.3,-.2],.1),u.part("ball","#8fc46a",-.8,6.6,-.2,.4,.3,.4),u.part("ball","#8fc46a",.9,6.4,-.2,.35,.28,.35)}else{for(let x=0;x<5;x++)u.part("cliff",x%2?l:a,-1+.5*x,4.6+.3*$n(x*2),-.75,.35,.8+.4*(x%2),.35,x);u.part("box",c,0,3.4,1.08,.14,1,.1),u.part("box",c,.25,3.6,1.08,.5,.12,.1)}for(let x of[-1,1])u.part("ball",c,x*.27,o.thin?4.85:4.9,o.thin?.6:.92,.16,.15,.1),p(x*d*1.25,3.9,0,m=>{m.bar(l,[0,0,0],[x*.25,-1.4,.1],.3*d),g?(m.part("round",a,x*.12,-.5,0,.55,.7,.55),m.part("round",a,x*.35,-1.95,.2,.78,.82,.78),m.part("cliff",l,x*.7,-2.2,.55,.25,.5,.25)):m.part(o.thin?"ball":"cylinder",a,x*.3,-1.9,.2,.5*d,.55*d,.5*d)}),p(x*d*.6,1.8,0,m=>{m.bar(l,[0,0,0],[0,-1.4,0],.32*d),m.part(g?"round":"box",a,0,-1.5,.15,(g?.62:.75)*d,.45,(g?.75:1)*d)});if(o.hat){u.part("cylinder",l,0,5.35,.1,1.2,.12,1.2),u.part("cone",l,0,5.9,.1,.65,1.2,.65);for(let x=0;x<7;x++)u.part("box","#e0c070",.7*$n(x*.9),1.4,.5*Ni(x*.9),.07,.8,.07,x);u.part("box","#3a241c",0,4.6,.62,.5,.07,.06)}}else if(o.coils){for(let d=0;d<o.coils;d++){let g=.62-.05*d;p(0,.6,-d*.8,x=>{if(x.part("round",d%2?a:l,0,0,0,g,g*.9,.62),!d){x.part("round",a,0,.35,.6,.6,.5,.75);for(let m of[-1,1])x.part("ball",c,m*.35,.6,1,.15,.15,.12);x.part("cone","#fff",0,.05,1.2,.08,.4,.08)}})}f.userData.coil=1}else if(o.blob){if(u.part("round",a,0,1,0,1.15,1,1.15),o.cap){u.part("cone",l,0,2.2,0,1.8,1.4,1.8);for(let d=0;d<5;d++)u.part("ball","#fff4dc",$n(d*1.26)*1,2.2,Ni(d*1.26)*1,.2,.14,.2)}if(o.spikes)for(let d=0;d<18;d++){let g=d*2.4,x=1-d/10,m=Math.sqrt(Xl(0,1-x*x));u.bar(l,[m*Ni(g),1+x,m*$n(g)],[2*m*Ni(g),1+2*x,2*m*$n(g)],.08)}for(let d of[-1,1])u.part("ball",c,d*.4,1.25,.95,.17,.24,.14);f.userData.hop=1}else if(o.bell){u.part("round",a,0,.5,0,1.3,.9,1.3),u.part("round",l,0,.2,0,1.05,.5,1.05);for(let d=0;d<7;d++)p($n(d*.9)*.8,0,Ni(d*.9)*.8,g=>g.bar(d%2?a:l,[0,0,0],[0,-2.2,0],.07));f.userData.fly=o.fly}else if(o.orb){let d=new ae(new mr(.62,1),new Li({color:a}));f.add(d);let g=new ae(new mr(1.25,1),t(l,.35));f.add(g),f.userData.fly=o.fly}else if(o.fin){u.tri([0,0,2],[0,5,-1],[0,0,-2],a),u.tri([.4,0,0],[0,5,-1],[0,0,-2],l),u.part("round",a,0,-1.4,0,1.7,1.6,5),u.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],l);for(let d of[-1,1])u.part("ball",o.c[2],d*1,-.5,3.7,.2,.2,.2)}else if(o.hump){let d=o.big?2:1;for(let g=0;g<o.hump;g++)p(0,0,-g*7*d,x=>{let m=(2.4-.25*g)*d;x.part("round",g%2?a:l,0,0,0,m,m*1.5,m*1.6),x.part("cone",c,0,m*1.6,0,.3*d,1.8*d,.9*d)});p(0,0,6*d,g=>{for(let x=0;x<9;x++){let m=x/8,y=-3.4+3.4*$n(m*2.6)+.6*m,_=(1.9-.75*m)*d;g.part("round",x%2?l:a,0,(-3+10.4*m)*d,y*d*.9,_,_*1.15,_),x&&g.part("cone",c,0,(-3+10.4*m)*d+.3,(y*.9-1.6+.5*m)*d,.22*d,1.1*d,.7*d)}g.part("round",a,0,8.5*d,1.4*d,2*d,1.7*d,3*d),g.part("round",l,0,7.4*d,2.4*d,1.6*d,.7*d,2.6*d);for(let x of[-1,1]){g.part("ball",c,x*1.5*d,9.3*d,2.6*d,.5*d,.5*d,.4*d),g.part("cone",c,x*1.2*d,10.8*d,0,.4*d,2.4*d,.4*d);for(let m=0;m<4;m++)g.part("cone","#fff6e2",x*(1.2-.15*m)*d,7.7*d,(2.2+.7*m)*d,.17*d,.9*d,.17*d)}})}else if(o.arms){for(let d=0;d<o.arms;d++)p($n(d*Zs/o.arms)*8,0,Ni(d*Zs/o.arms)*8,g=>{let x=[0,-3,0];for(let m=1;m<8;m++){let y=[1.6*$n(m*.7+d),m*2.3-3,1.6*Ni(m*.7+d)*.6];g.bar(m%2?a:l,x,y,1.15-.12*m),g.part("ball",c,y[0]+.6,y[1],y[2],.3,.3,.3),x=y}});u.part("round",a,0,-1,0,5,4,5);for(let d of[-1,1])u.part("ball",c,d*2.4,2,3.4,.9,1.1,.6)}else if(o.whale){u.part("round",a,0,0,0,5,3.6,13),u.part("round",l,0,-1.4,2,4.4,2.6,10),p(0,.4,-12,d=>{d.tri([0,0,0],[-6,1.4,-5],[0,.6,-3],a),d.tri([0,0,0],[6,1.4,-5],[0,.6,-3],a)});for(let d of[-1,1])u.part("ball","#111",d*4.4,.4,8,.35,.35,.35)}else if(o.maw){for(let g=0;g<5;g++){let x=26-g*5,m=new ae(new gr(x-2.6,x,40,1,0,Zs*.82),t(g%2?c:"#6fd6ea",.35));m.rotation.x=-eu/2,m.position.y=.5-.1*g,f.add(m),h.push(m)}let d=new ae(new Zr(8,30),new Li({color:l}));d.rotation.x=-eu/2,d.position.y=.35,f.add(d),f.userData.spin=1}if(u.p.length){let d=u.finish();f.add(d),f.userData.body=d}return{group:f,moving:h,o}};var{sin:Je,cos:nu,PI:Zi,abs:ic,max:Tr,min:jl,hypot:f8}=Math,iu=Zi*2,su={chest:"box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24",crate:"box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1",barrel:"cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7",bell:"cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27",beacon:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8",lit:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5",stone:"cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16",lamp:"cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72",strand:"cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12",buoy:"cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55",door:"cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2",sign:"cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06",flower:"cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24",book:"box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92",egg:"round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1",cage:"cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;"+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*Je(i*iu/8)).toFixed(2)} 1.9 ${(1.35*nu(i*iu/8)).toFixed(2)} .08 3.4 .08`).join(";"),lever:"box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3",flag:"cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06",mirror:"cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3",net:"box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08",kite:"cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17",drum:"cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28",statue:"box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5",clock:"box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1",jar:"round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48",mushroom:"cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13",feather:"box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04",fish:"round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08",shell:"cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3",key:"cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1",letter:"box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17",mask:"round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1",anchor:"cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12",gem:"ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25",fire:"cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42",cart:"box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1",boat:"box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7",wreck:"box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25",raft:"cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06",crown:"cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12",lyre:"cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03",pod:"round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2",gear:"cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35",grave:"box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05",table:"box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4",seed:"round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14",bones:"cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6",rope:"cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8",tomb:"box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3",shard:"cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35",post:"cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36",knot:"round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5",bridge:"box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15",ball:"round #22242e 0 0 0 .7 .7 .7",bolt:"cone T 0 0 0 .22 1.2 .22",spit:"ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28",crateSea:"box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1",bottle:"cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2",spire:"cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7",berg:"cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3",mine:"round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3"},h8=[...Object.keys(su),...Object.keys(ql)];function M2(i,t,e,n,s,r){let o=(F,X)=>new Li({color:F,transparent:!0,opacity:X,depthWrite:!1,blending:jc,side:en,fog:!1}),a=(...F)=>new st(...F),l=new Map,c=new qt;i.add(c);function f(F,X="#ffd257",Q="#ff7a4a"){let j=new e;for(let nt of su[F].split(";")){let[lt,ot,...tt]=nt.trim().split(/\s+/),it=tt.map(Number);j.part(lt,ot==="T"?X:ot==="U"?Q:ot.length===4?"#"+[...ot.slice(1)].map(ft=>ft+ft).join(""):ot,it[0],it[1],it[2],it[3],it[4],it[5],it[6]||0)}let G=new qt;return G.add(j.finish()),{group:G}}let u=_2(t,o);class h extends e{part(X,Q,...j){super.part(X,h.map(Q),...j)}tri(X,Q,j,G){super.tri(X,Q,j,typeof G=="string"?h.map(G):G)}}let p={company:{"#fff1c7":"#e9eef0","#f32c23":"#5a7f86","#1d4265":"#dfe5e4","#197d85":"#8fa9ab","#a1502e":"#c9cfcc","#6a3026":"#7d8f92","#ffbe3f":"#c7d2d2","#fff2a3":"#fbffff"},raider:{"#fff1c7":"#3a2f3c","#f32c23":"#e0752c","#1d4265":"#5b2733","#197d85":"#7a3340","#a1502e":"#4a3229","#ffbe3f":"#d8b06a"},ghost:{"#fff1c7":"#8fb7b2","#f32c23":"#3f6a6c","#1d4265":"#38545a","#197d85":"#5d8a88","#a1502e":"#4c6462","#6a3026":"#33474a","#ffbe3f":"#a5d8c8","#ce8044":"#5b7a76","#b96935":"#4c6865"},trader:{"#fff1c7":"#f6d79a","#f32c23":"#2f8a5a","#1d4265":"#8a4a2c","#197d85":"#c98a3a"},crown:{"#fff1c7":"#7a2036","#f32c23":"#ffd257","#1d4265":"#2a1d3a","#197d85":"#a83246"}};function d(F){return h.map=X=>p[F]?.[X]||X,{group:Wl(h,{Group:qt}),ship:!0}}let g=(()=>{let F=new e;return F.part("box","#dfe9f2",0,0,1.7,.09,.34,3),F.part("cone","#dfe9f2",0,.1,3.3,.05,.7,.17),F.part("box","#ffc64f",0,0,.15,.6,.5,.14),F.part("cylinder","#6a3026",0,0,-.3,.12,.12,.8),F})(),x=()=>{let F=g.finish();return F.castShadow=!1,F};function m(F){let X=F.look||{},Q=X.home||{id:3,culture:"colonial",tradition:"",biome:""},j=X.seed??7,G;try{G=Q.alien&&!X.body&&!X.coat?Ol(t,j%7,Q,"balanced"):la(t,j,Q,X.body||"human",X.coat?{coat:X.coat,hair:X.hair||"#33262c",style:X.style??j}:null,X.job?{kind:X.job,x:j*3,z:j}:{kind:"town",x:j*3,z:j},"balanced")}catch(lt){console.warn("person",lt),G=la(t,1,Q,"human",null,{kind:"town",x:0,z:0},"lite")}let nt=new qt;if(nt.add(G),X.armed){let lt=x();lt.position.set(1.15,2.9,.4),lt.rotation.x=-.5,nt.add(lt),nt.userData.sword=lt}return{group:nt,person:G}}function y(F){if(F.kind==="person")return m(F);if(F.kind==="ship")return d(F.tint);if(F.kind==="beam"){let X=new ae(new Hi(1.5,2.2,90,14,1,!0),o(F.tint||"#ffe08a",.3));X.position.y=45;let Q=new ae(new gr(3.2,4,30),o(F.tint||"#ffe08a",.8));Q.rotation.x=-Zi/2,Q.position.y=.35;let j=new qt;return j.add(X,Q),{group:j,beam:X,ring:Q}}if(F.kind==="mark"){let X=new ae(new gr(.93,1,48),new Li({color:F.tint||"#ff4a30",transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:en,fog:!1})),Q=new ae(new Zr(1,34),new Li({color:F.tint||"#ff4a30",transparent:!0,opacity:.26,depthWrite:!1,depthTest:!1,side:en,fog:!1}));X.rotation.x=Q.rotation.x=-Zi/2,X.position.y=Q.position.y=.4;let j=new qt;return j.add(X,Q),j.renderOrder=3,X.renderOrder=Q.renderOrder=3,{group:j,mark:Q}}if(F.kind==="cone"){let X=new ae(new Zr(1,20,Zi/2-(F.arc||.5),(F.arc||.5)*2),new Li({color:F.tint||"#ffd24a",transparent:!0,opacity:.28,depthWrite:!1,side:en,fog:!1}));X.rotation.x=-Zi/2,X.rotation.z=Zi,X.position.y=.5;let Q=new qt,j=new qt;return X.scale.y=-1,j.add(X),Q.add(j),{group:Q}}if(F.kind==="line"){let X=new ae(new Hi(.2,.2,1,6),new Li({color:F.tint||"#ffe08a"})),Q=new qt;return Q.add(X),{group:Q,line:X}}return su[F.kind]?f(F.kind,F.tint,F.tint2):ql[F.kind]?u(F.kind,F.tint,F.tint2,F.eye):(console.warn("Unknown actor",F.kind),f("crate"))}function _(F){c.remove(F.group),F.group.traverse(X=>{if(X.isMesh&&(X.geometry.dispose(),F.person&&!X.parent.userData.sword&&X!==F.group.userData.sword)){X.skeleton?.dispose();for(let Q of[].concat(X.material))Q.map?.dispose(),Q.dispose()}})}let v=(F,X)=>n(s(F,X),F,X),S=null,b=()=>typeof Play<"u"&&Play.on?Play.me():null;function T(F,X,Q){let j=new Set;for(let G of F){j.add(G.id);let nt=l.get(G.id),lt=G.kind+(G.tint||"")+(G.look?.seed??"")+(G.look?.coat||"");nt&&nt.key!==lt&&(_(nt),l.delete(G.id),nt=null),nt||(nt=y(G),nt.key=lt,l.set(G.id,nt),c.add(nt.group),nt.seen=X);let ot=nt.group,tt=(G.size||1)*(G.grow??1),it=G.wind||0,ft=G.move||0,q=(G.y!=null?G.y:S?0:Tr(0,(Q||v)(G.x,G.z)))+(G.lift||0),at=X+(G.id.length*1.7+G.x*.01);if(nt.ship&&(q+=.4*Je(at*1.4)),nt.group.userData.fly&&(q+=nt.group.userData.fly*tt+.5*Je(at*2.2)-it*1.4*tt),ot.userData.drift&&(q+=.25+.2*Je(at*1.7)),ot.userData.hop&&(q+=ft*ic(Je(at*6))*1.2*tt),G.sink&&(q-=G.sink),ot.position.set(G.x,q,G.z),ot.rotation.set(G.tilt||0,G.rot||0,nt.ship?.05*Je(at):G.roll||0,"YXZ"),ot.scale.set(tt*(1+.25*(G.hurt||0)),tt*(1-.22*(G.hurt||0)+it*.1),tt*(1+.25*(G.hurt||0))),ot.visible=!G.hidden,nt.person){let dt=nt.person.userData;dt.move&&dt.move(at,at*8,ft*.48),dt.gesture&&(dt.gesture.value=it?1.6+it:G.talk?.7+.5*Je(X*4):.3),dt.blink&&(dt.blink.value=Tr(0,.95-ic(at%4-2)*11));let ut=ot.userData.sword;ut&&(ut.rotation.x=-.5-it*1.5+(G.swing||0)*2.1,ut.rotation.y=(G.swing||0)*.8)}if(nt.beam){let dt=b(),ut=dt?Tr(.12,jl(1,(f8(dt.x-G.x,dt.z-G.z)-16)/60)):1;nt.beam.material.opacity=(.2+.1*Je(X*3))*ut,nt.ring.scale.setScalar(1+.2*Je(X*3)),nt.beam.visible=!S}if(nt.mark&&(ot.scale.set(G.size,1,G.size),nt.mark.scale.setScalar(Tr(.02,G.fill||0))),G.kind==="cone"&&ot.scale.set(G.size,1,G.size),nt.line){let dt=a(G.x,q,G.z),ut=a(G.x2,(G.y2??Tr(0,v(G.x2,G.z2)))+(G.lift||0),G.z2),_t=ut.clone().sub(dt),bt=_t.length();ot.rotation.set(0,0,0),ot.scale.set(1,1,1),nt.line.position.copy(_t).multiplyScalar(.5),nt.line.scale.set(G.size||1,bt,G.size||1),nt.line.quaternion.setFromUnitVectors(a(0,1,0),_t.normalize())}let ht=nt.moving;if(ht){let dt=ot.userData;dt.coil?ht.forEach((ut,_t)=>{ut.position.x=.55*Je(at*5-_t*.9)*(.3+ft),ut.position.y=.6+(_t===0?it*1.8:_t===1?it*1:0)}):nt.o.hump?ht.forEach((ut,_t)=>{_t<ht.length-1?ut.position.y=(nt.o.big?1.4:.7)*(1.4*Je(at*2-_t*1.1)-1.2):(ut.position.y=-1+1.2*Je(at*1.6)+it*3,ut.rotation.x=it*.5)}):nt.o.arms?ht.forEach((ut,_t)=>{ut.rotation.x=.25*Je(at*1.5+_t)+it*.3,ut.rotation.z=.25*nu(at*1.3+_t*2)}):dt.spin?ht.forEach((ut,_t)=>{ut.rotation.z=-X*(1+.5*_t)}):nt.o.wings?ht.forEach((ut,_t)=>{ut.rotation.z=(_t%2?1:-1)*(.2+.65*Je(at*(nt.o.wings>2.5?7:13))-it*.4)}):nt.o.golem?ht.forEach((ut,_t)=>{let bt=_t%2===0,Et=_t<2?1:-1;ut.rotation.x=bt?-it*2.4+ft*.6*Je(at*6)*Et:ft*.7*Je(at*6)*-Et}):nt.o.whale?ht.forEach(ut=>{ut.rotation.x=.3*Je(at*1.4)}):nt.o.ghost?ht.forEach((ut,_t)=>{ut.rotation.x=_t<2?-.35-it*1.5+.2*Je(at*2+_t):.3*Je(at*2.6+_t)}):nt.o.bell?ht.forEach((ut,_t)=>{ut.rotation.x=.3*Je(at*2+_t)}):ht.forEach((ut,_t)=>{ut.rotation.x=ft*.75*Je(at*9+_t*Zi*(_t%2?1:.5)+(_t>=ht.length/2?Zi:0))-(nt.o.claws&&_t>=ht.length-2?it*.9:0)})}G.fade!=null&&G.fade<1&&(ot.visible=ot.visible&&G.fade>.05),G.dead&&(ot.rotation.z=jl(1.5,G.dead*3))}for(let[G,nt]of l)j.has(G)||(_(nt),l.delete(G))}let A=260,w=new Float32Array(A*3),E=new Float32Array(A*3),I=[];for(let F=0;F<A;F++)w[F*3+1]=-9999,I.push({life:0,v:a()});let H=new Ae;H.setAttribute("position",new Ke(w,3)),H.setAttribute("color",new Ke(E,3));let M=new Yr(H,new pr({size:.8,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1}));M.frustumCulled=!1,i.add(M);let P=0,D=0,z=new At;function V(F,X,Q,j,G,nt=9,lt=8,ot=.7){z.set(G);for(let tt=0;tt<j;tt++){let it=P=(P+1)%A,ft=I[it],Z=Math.random()*iu,q=nt*(.3+Math.random()*.8);ft.life=ot*(.6+Math.random()*.6),ft.v.set(nu(Z)*q,lt*(.3+Math.random()),Je(Z)*q),w[it*3]=F,w[it*3+1]=X,w[it*3+2]=Q,E[it*3]=z.r,E[it*3+1]=z.g,E[it*3+2]=z.b}}let N=[];function k(F,X,Q,j="#eaffff",G=1,nt=3){let lt=new ae(new gr(3.4*G,6.4*G,22,1,Zi/2-1.05,2.1),o(j,.75));lt.rotation.set(-Zi/2,0,0);let ot=new qt;lt.scale.y=-1,lt.rotation.z=Zi,ot.add(lt),ot.rotation.set(.12,Q,.25*(Math.random()-.5),"YXZ"),ot.position.set(F,(S?0:v(F,X))+nt,X),c.add(ot),N.push({g:ot,m:lt,t:.2})}let R=x();R.visible=!1,R.scale.setScalar(1.05);let O,U;function L(){U!==r.group&&(U=r.group,O=U.userData.bones,(O?.["hand+"]||U).add(R),O?.["hand+"]&&R.position.set(.03,-.2,.1))}function C(F,X){if(L(),R.visible=F,!F)return;let Q=Tr(0,jl(1,X)),j=Je(Q*Zi);O?.["hand+"]?(R.rotation.set(Q?-.1:.75,0,0),Q&&(O["upper+"].rotation.set(-1.5-.5*j,.9-2.3*Q,.25,"YXZ"),O["forearm+"].rotation.set(-.25*(1-Q),0,0),O.chest.rotation.y+=.5-Q)):(R.position.set(1.05-1.7*Q,2.95+.6*j,.45+.9*j),R.rotation.set(Q?.1:-.62,Q?1.5-3*Q:.12,0,"YXZ"))}function B(F){let X=jl(.05,Tr(0,F-D));D=F;for(let Q=0;Q<A;Q++){let j=I[Q];if(!(j.life<=0)){if(j.life-=X,j.life<=0){w[Q*3+1]=-9999;continue}j.v.y-=22*X,w[Q*3]+=j.v.x*X,w[Q*3+1]+=j.v.y*X,w[Q*3+2]+=j.v.z*X}}H.attributes.position.needsUpdate=!0,H.attributes.color.needsUpdate=!0;for(let Q=N.length;Q--;){let j=N[Q];j.t-=X,j.m.material.opacity=Tr(0,j.t*3.6),j.t<=0&&(c.remove(j.g),j.m.geometry.dispose(),j.m.material.dispose(),N.splice(Q,1))}}let W={cave:["#4b4a58","#6a6474","#3a3947","#ffb35c"],mine:["#5b4a40","#7a5f4a","#3f342f","#ffc26a"],crypt:["#57586a","#72748a","#3c3d4e","#8fc7ff"],hold:["#5b3b28","#7d5233","#3c281e","#ffcf86"],temple:["#8a744e","#b0925c","#5e4f38","#ffe08a"],ice:["#7fb4cf","#c1e6f3","#5d8fae","#dffaff"],root:["#4a5a3a","#6d7a45","#33412c","#c9ff8a"],lava:["#4a3034","#6a3d38","#2d1f26","#ff7a3a"],library:["#6a4530","#8d5f3d","#45302a","#ffd9a0"],reef:["#3b6f7c","#5fa3a0","#28505e","#8affea"],slack:["#8d949c","#b4bbc1","#6c737c","#e8f4ff"],dream:["#6a4f8c","#9a74bd","#46356b","#ffc0f5"]},Y={cave:[["bones"],["mushroom","#8a7fc0","#fff"],["shard","#7a8fb0","#a8bcd8",.6],["stone","#6f8aa8","",.6]],mine:[["cart","#c98a3a"],["gear","#8f7a5a","#5a4a3a",.8],["crate"],["barrel","#5a4030"],["shard","#e0a04a","#ffd98a",.5]],crypt:[["tomb","#8fa4c8","",.7],["grave","#5a6478"],["bones"],["jar","#7f8aa8","#4a5268"],["lamp","#8fc7ff","",.8]],hold:[["barrel","#8a4a2a"],["crate"],["rope","#b89a5f"],["chest"],["net"],["anchor","#6a7888","",.7]],temple:[["statue","#ffd257","",.9],["jar","#c98a4a","#ffe0a0"],["statue","#8fd8c8","",.8],["book","#a5713c","#ffd257"],["stone","#ffd98a","",.7]],ice:[["shard","#cfeefa","#8fc8e8",.9],["shard","#a8d8f0","#ffffff",.6],["bones"],["boat","#b98048","",.5]],root:[["mushroom","#c4486a","#fff"],["mushroom","#e0a13c","#fff",1.3],["flower","#c9ff8a","#ffe08a"],["seed","#c98a3a","#8fc46a",1.4],["bones"]],lava:[["shard","#ff7a3a","#ffc06a",.7],["shard","#5a3a40","#ff8a4a",.9],["bones"],["stone","#ff8a3a","",.6]],library:[["table","#ffd9a0","#c9905a"],["book","#b0413e","#ffd257",1.4],["book","#3d6d8c","#fff",1.4],["letter","#c4182b","",1.2],["clock","","",.8],["lamp","#ffd9a0","",.7]],reef:[["shell","#ffb8a0","#fff",1.4],["shard","#ff8aa0","#ffc0c8",.7],["shard","#5fd8c8","#b0fff0",.7],["anchor","#4a6a78","",.8],["chest"],["jar","#6fa8a0","#d8c8a0"]],slack:[["boat","#8d949c","",.7],["clock","","",.9],["chest"],["sign"],["cage","","",.7],["grave","#aab2ba"]],dream:[["mushroom","#ff8ac4","#fff",1.6],["clock","","",1.1],["egg","#c0f0ff","#ff9ad0",1.4],["flower","#ffd0f0","#ffe98a",1.6],["mirror","#ffc0f5","",.9]]};function J(F,X,Q){$();let[j,G,nt,lt]=W[X]||W.cave,ot=new e,tt=new qt,it=(Z,q)=>(F[q]?.[Z]??"#")==="#";for(let Z=-1;Z<=F.length;Z++)for(let q=-1;q<=F[0].length;q++){let at=q*Q,ht=Z*Q;if(it(q,Z)){let dt=!1;for(let _t=-1;_t<2;_t++)for(let bt=-1;bt<2;bt++)it(q+_t,Z+bt)||(dt=!0);if(!dt)continue;let ut=X==="hold"||X==="library"||X==="temple"?7:6+2.6*ic(Je(q*3.1+Z*5.7));if(ot.part("box",(q+Z)%2?j:G,at,ut/2,ht,Q,ut,Q),X!=="hold"&&X!=="library"&&X!=="temple"&&ot.part("cliff",(q*3+Z)%2?G:j,at,ut*.45,ht,Q*.68,ut*.95,Q*.68,q+Z),X==="library")for(let _t=0;_t<3;_t++)ot.part("box",["#b0413e","#3d6d8c","#d9a441","#4f8a5c"][ic(q+Z+_t)%4],at,1.4+_t*2.1,ht,Q*1.02,1.5,Q*1.02)}else{let dt=(bt,Et)=>"#"+new At(bt).multiplyScalar(Et).getHexString(),ut=bt=>ic(Je(q*12.9+Z*78.2+bt*37.7)*43758.5)%1;if(X==="hold")for(let bt=0;bt<5;bt++)ot.part("box",dt(nt,1.15+.35*ut(bt)),at+(bt-2)*Q/5,-.5,ht,Q/5-.14,1,Q);else for(let bt=0;bt<4;bt++)ot.part("box",dt(nt,1.12+.3*ut(bt)),at+(bt%2-.5)*Q/2,-.5+.05*ut(bt+4),ht+((bt>>1)-.5)*Q/2,Q/2-.12,1,Q/2-.12);ot.part("box",dt(nt,.6),at,-.62,ht,Q,1,Q);let _t=Y[X]||Y.cave;for(let[bt,Et]of[[1,0],[-1,0],[0,1],[0,-1]])if(it(q+bt,Z+Et)&&ut(bt*3+Et*7+9)<.5&&F[Z][q]!=="*"){let gt=_t[Math.floor(ut(bt+Et*5+2)*_t.length)],pt=f(gt[0],gt[1]||void 0,gt[2]||void 0).group,Tt=ut(bt-Et+5)-.5;pt.position.set(at+bt*4.6+Et*Tt*6,0,ht+Et*4.6+bt*Tt*6),pt.rotation.y=Math.atan2(-bt,-Et)+Tt,pt.scale.setScalar((gt[3]||1)*(1.2+.6*ut(bt+11))),tt.add(pt)}}}tt.add(ot.finish());let ft=[];for(let Z=0;Z<F.length;Z++)for(let q=0;q<F[0].length;q++)if(F[Z][q]==="*"){let at=f("lamp",lt).group;if(at.position.set(q*Q,0,Z*Q),tt.add(at),ft.length<5){let ht=new Wo(lt,420,70,1.6);ht.position.set(q*Q,5.6,Z*Q),tt.add(ht),ft.push(ht)}}i.add(tt),S={g:tt,lamps:ft,theme:X,color:new At(W[X]?.[2]||"#22222c").multiplyScalar(.35),lampc:lt}}function $(){S&&(i.remove(S.g),S.g.traverse(F=>{F.isMesh&&F.geometry.dispose()}),S=null)}return{sync:T,tick:B,burst:V,slash:k,sword:C,enter:J,leave:$,height:v,get below(){return S},group:c,points:M,kinds:h8}}var{sin:ie,cos:Le,PI:ro,hypot:u8,min:d8,max:rv}=Math,wi=ro*2,p8={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function w2(i,t,e){let n,s,r=-20,o=0,a=(l,c,f,u)=>{let h=c?.alien&&c.sites.find(m=>m.kind==="farm"),p=h?u8(f-c.x-h.x,u-c.y-h.z):1/0;if(s&&(c!==n||p>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),p>360)return"";s||(n=c,r=-20,s=m8(t,c.alien),s.root.position.set(c.x+h.x,e(c,h.x,h.z),c.y+h.z),i.add(s.root)),o=l;let d=l-r,g=d>=0&&d<6,x=g?d/6:l%18/18;return s.tick(x,l,g?ie(ro*x):0),p<94?p8[c.alien]:""};return a.activate=()=>{s&&(r=o)},a}function m8(i,t){let e=new qt,n=new i,s=new i,r=new i,[o,a,l,c,f]=nc(t),u=new At(f).multiplyScalar(2.8),h=new At("#ffbb48").multiplyScalar(2.5),p=new At("#48ebff").multiplyScalar(2.6),d=(A,w,E,I,H,M,P=M,D=M)=>A.part("round",w,E,I,H,M,P,D),g=(A,w,E,I,H,M,P,D,z=0)=>A.part("box",w,E,I,H,M,P,D,z);function x(A,w,E,I,H=40){for(let M=0;M<H;M++){let P=wi*M/H,D=wi*(M+1)/H;A.tri(E(P,-I),E(P,I),E(D,I),w),A.tri(E(P,-I),E(D,I),E(D,-I),w)}}let m=(A,w,E,I,H=E)=>x(A,w,(M,P)=>[(E+P)*Le(M),I+(H+P)*ie(M),0],.31),y=(A,w,E,I)=>x(A,w,(H,M)=>[(E+M)*Le(H),I,(E+M)*ie(H)],.48),_=A=>{let w=A.finish();return w.castShadow=!1,e.add(w),w},v=(A,w,E,I,H=1)=>{A.position.set(w,E,I),A.scale.setScalar(H)},S;for(let A of[-1,1])for(let w of[-16,18]){let E=A*17;n.part("cylinder",a,E,1,w,3,4,3);for(let I=0;I<6;I++){let H=wi*I/6,M=Le(H),P=ie(H);n.bar(o,[E+3.2*M,.25,w+3.2*P],[E+1.48*M,4.4,w+1.48*P],.29),n.bar(c,[E+1.48*M,4.4,w+1.48*P],[E+.43*M,6.2,w+.43*P],.11)}n.part("cylinder",c,E,3,w,3.3,.7,3.3),d(n,u,E,4.2,w,1.25,1.8,1.25)}switch(t){case"velshari":for(let A of[18.7,19.4,19.7])x(s,A>19?p:c,(w,E)=>[(A+E)*Le(w),(A+E)*ie(w)*.68,.38*ie(6*w)],.068,88);m(s,p,19,0,11),m(s,c,18.4,0,10.5);for(let A=0;A<12;A++){let w=A*wi/12;s.bar(c,[0,0,5],[19*Le(w),11*ie(w),0],.09)}d(s,c,0,0,5,6,1.8,2.8);for(let A=-2;A<=2;A++)g(s,l,2*A,.6,7,1.6,1.7,1.5);r.part("cone",p,0,0,0,2.2,6,2.2),S=(A,w,E,I,H)=>{v(A,6*ie(E*wi),22+3*ie(I),-2,1+.25*H),A.rotation.y=.63*ie(E*wi),v(w,0,9,13,1+.5*H),w.rotation.y=I};break;case"lumen":for(let A=0;A<16;A++){let w=A*wi/16;s.bar(c,[0,0,0],[10*Le(w),4,10*ie(w)],.059),s.bar(o,[0,7,0],[10*Le(w),4,10*ie(w)],.079)}for(let A=-5;A<=5;A++){let w=(E,I)=>[E*2,I+E*E*.15,Le(E*.3)*3];s.tri(w(A,0),w(A+1,0),[0,9,0],A%2?o:"#fffce9"),d(r,A%2?h:u,2*A,1.7*Le(A),0,1.15),A<5&&r.bar(c,[2*A,1.7*Le(A),0],[2*A+2,1.7*Le(A+1),0],.2)}for(let A of[-1,1])d(s,c,4*A,-1,0,1.9,2.6,1.9);S=(A,w,E,I,H)=>{v(A,0,14+23*E*E,-3,1-.64*E**8),A.rotation.z=.16*ie(I),v(w,0,8,3,1+.2*H),w.rotation.y=.22*ie(I)};break;case"stone":for(let A of[-1,1]){for(let w=0;w<10;w++){let E=-15+w*3,I=6+(E+16)*24/29;n.bar(l,[E,0,A*2],[E,I,A*2],.31),n.bar(c,[E,I-1,A*2],[E+3,0,A*2],.13)}n.bar(a,[-16,6,A*2],[13,30,A*2],1);for(let w=0;w<12;w++)d(n,p,-16+2.6*w,6.8+2.15*w,A*2,.57);n.bar(c,[A*13,0,0],[A*13,18+A*10.76,0],1.1)}d(s,h,0,0,0,3.4,1.4,1.4),s.part("cylinder",o,0,0,0,1.6,1,1.6);for(let A=0;A<6;A++)r.part("cone",p,Le(A)*3,1,ie(A)*3,1.7,6+A%3,1.7);S=(A,w,E,I,H)=>{let M=E*E;v(A,-16+50*M,7+41.38*M,0,1-M**6),A.rotation.z=.692,v(w,12,6,11,1+.23*H),w.rotation.y=I*.4};break;case"myco":for(let A=0;A<12;A++){let w=14*Le(A*2.4),E=10*ie(A*2.4);for(let I=0;I<5;I++){let H=M=>[w*M/5,.45+.23*ie(M*1.7+A),E*M/5+ie(M*1.6+A)];s.bar(c,H(I),H(I+1),.12),s.bar(u,H(I),[H(I)[0]+ie(I),.4,H(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[w,1,E],.28),s.bar(o,[w,0,E],[w,5+A%4,E],.5),d(s,A%2?l:u,w,5+A%4,E,2.2,1.2,2.2),r.part("ball",u,.6*w,A,.6*E,.42,.6,.42)}for(let A of[-1,1])d(n,c,A*3,4,0,3,4,5);S=(A,w,E,I,H)=>{v(A,0,.4,0,.2+.85*ie(ro*E)),v(w,0,6+E*17,0,1+.3*H),w.rotation.y=I};break;case"thal":for(let A=0;A<3;A++){let w=A*wi/3;n.bar(l,[Le(w)*7,0,ie(w)*7],[Le(w)*4,11,ie(w)*4],.9)}for(let A=0;A<8;A++)x(n,A%2?p:c,(w,E)=>[(5.4+E)*Le(w)*Le(A*.39),12+(5.4+E)*ie(w),(5.4+E)*Le(w)*ie(A*.39)],.063);d(n,l,0,12,0,5),m(n,u,5.6,12);for(let A of[s,r])m(A,p,14,0),y(A,u,14,0);S=(A,w,E,I,H)=>{for(let[M,P]of[[A,0],[w,.5]]){let D=(3*E+P)%1;v(M,0,12,3+15*D,.19+D),M.rotation.y=.36*ie(I)}};break;case"skaari":for(let A of[-1,1]){for(let w=-5;w<=5;w++){let E=3.16-.043*w*w;g(s,w===-2?"#be3737":"#8a99ba",w*1.9,0,E*A,1.76,2.52,.52),g(s,p,w*1.9,.55,(E+.3)*A,.72,.21,.16)}for(let w=0;w<4;w++)s.part("cone",w%2?h:"#d05531",-11-w,0,A*2,1-.21*w,1.2,1-.21*w)}d(s,a,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,p,1,2,2,26,.56,.7);for(let A of[-1,1])s.tri([7,0,0],[-11,0,10*A],[-6,0,0],o),d(s,h,-11,0,A*2,3,1,1);d(r,p,0,0,0,5,.47,.47),S=(A,w,E,I,H)=>{let M=50*E-25;v(A,M,22+2*ie(I),0),A.rotation.x=.3*ie(I),v(w,M+14+33*E,24+2*ie(I),2,E<.6?1:.04)};break;case"arb":for(let A=0;A<8;A++)x(r,A%2?h:c,(w,E)=>[(5.35+A*.43+E)*Le(w),.16*ie(4*w+A),(5.35+A*.43+E)*ie(w)],.114,68);m(n,h,5.33,18),d(n,"#09061d",0,18,0,5.1);for(let A=0;A<6;A++){let w=A*wi/6;g(s,a,13*Le(w),13*ie(w),0,3.6,3.6,3.6),g(s,u,13*Le(w),13*ie(w),1.9,2,.61,.34)}m(s,u,13,0),y(r,h,8,0),y(r,u,6.2,0),S=(A,w,E,I,H)=>{v(A,0,18,0,1-.27*H),A.rotation.z=E*wi,v(w,0,18,0),w.rotation.set(.32,0,I*.46)};break;case"rem":for(let A=0;A<18;A++){let w=A*wi/18;g(s,a,4*Le(w),2*ie(w*3),4*ie(w),2,3,2,w),d(r,u,8*Le(w),3*ie(w*3),8*ie(w),.55)}for(let A of[-1,1])for(let w=-1;w<=1;w++)s.bar(o,[3*A,0,w*2],[A*8,-4,w*6],.48),s.bar(a,[A*8,-4,w*6],[A*9,-9,w*7],.39);for(let A=-4;A<=4;A++)for(let w=-2;w<=2;w++)A*A+w*w<18&&g(s,(A+w)%4?"#576477":u,A*.93,w*.97,4.4-.088*A*A,.81,.86,.62);d(s,u,0,1,5,1.4),S=(A,w,E,I,H)=>{v(A,0,10+E**4*24,0,d8(1,.12+2*E)),v(w,0,12,0,1.7-E),w.rotation.y=I*2,A.rotation.y=.41*ie(I)};break;case"choir":for(let A=0;A<9;A++)x(s,A%3?"#ff721c":h,(w,E)=>[(8+A*.67+E)*Le(w),(7+.58*A+E)*ie(w)+.5*ie(6*w+A*.41),ie(w*2+A*.53)*5],.12,72);d(n,h,0,16,0,6.8);for(let A=-4;A<=4;A++)g(n,l,4*A,29-A*A*.28,-3,3.1,4,1,.15*A);for(let A of[-1,1])x(s,h,(w,E)=>[12*Le(w)+E,8*ie(w)+2*ie(6*w+A)+E,2*Le(6*w+A)],.45,84);d(r,p,0,0,0,1.7),S=(A,w,E,I,H)=>{v(A,0,18,0,1+.41*H),A.rotation.z=I*.34,v(w,12*Le(E*wi),18+9*ie(E*wi),3)};break;case"arch":for(let A=0;A<6;A++){let w=E=>[Le(E*ro/3)*4,0,ie(E*ro/3)*4];s.tri(w(A),w(A+1),[0,8,0],A%2?c:h),s.tri(w(A+1),w(A),[0,-8,0],A%2?"#dc8030":h),d(r,A%2?f:p,12*Le(A*ro/3),12*ie(A*ro/3),0,1.3)}for(let A=0;A<3;A++){let w=A*1.047;x(r,h,(E,I)=>[(13+I)*Le(E),(13+I)*ie(E)*Le(w),(13+I)*ie(E)*ie(w)],.097,64)}m(r,u,12,0),y(r,c,15,0),S=(A,w,E,I,H)=>{v(A,0,17+2*ie(I),0,1+.28*H),A.rotation.y=I,v(w,0,17,0),w.rotation.set(.3,E*wi,I*.27)};break}_(n);let b=_(s),T=_(r);return{root:e,tick:(A,w,E)=>S(b,T,A,w,E)}}var{sin:Ji,cos:Er,PI:Yl,hypot:sc,atan2:ru}=Math,g8=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],x8=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],v8=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),S2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},T2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function E2(i,t,e,n){let s=g8.map(([S,b,T,A,w,E],I)=>{let H=n[S],M=n[v8.get(S)];return{...S2(H),name:b,role:T,coat:"#"+A,hair:"#"+w,kind:E,style:I,line:x8[I],trip:M&&{away:S2(M),a:T2(H),b:T2(M)}}}),r=n[7],o={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(o);let a=new Map,l=[o];for(let S of s)S.boat||(a.set(S.id,S),S.trip&&(a.set(S.trip.away.id,S),l.push(S)));function c(S,b){if(S.boat){let D=b*.084;return{x:S.x+66*Er(D),z:S.z+36*Ji(D),yaw:ru(-66*Ji(D),36*Er(D)),sailing:!0,to:7}}let T=S,A=(b+S.style*37)%360;if(S.trip){let{away:D,a:z,b:V}=S.trip;if(A>=90&&A<180||A>=270){let N=A<180,k=A%90/90,R=N?k:1-k;return{x:z.x+(V.x-z.x)*R,z:z.z+(V.z-z.z)*R,yaw:ru(V.x-z.x,V.z-z.z)+(N?0:Yl),sailing:!0,to:N?D.id:S.id}}A>=180&&(T=D)}let w=34+S.style%7*4,E=(b+S.style*7)%w,I=E<5,H=Math.max(0,E-5)/(w-5)*Yl*2+S.style,M=1.1+S.style%4*.4,P=16+S.style%6*2;return{x:T.x+M*Er(H),z:T.z+P*Ji(H),yaw:ru(-M*Ji(H),P*Er(H)),id:T.id,rest:I}}function f(S,b){let T=c(S,y(S,b));return(T.sailing?S.boat?"Off ":"Sailing to ":"")+n[T.to??T.id].name}let u,h,p,d,g,x,m;function y(S,b){if(S!==g||b<x||b>=x+21)return b;let T=b-x;if(T<7)return x;let A=(T-7)/14;return b-7*(1-A)*(1-A)*(1+2*A)}function _(S,b,T=!1){let A=c(S,b),{x:w,z:E,yaw:I,sailing:H}=A,M=H?56:S.kind==="giant"?18:10;return T&&(g=S,x=b),{x:w+(H?33:0),y:E+(H?M:Math.sign(Er(I)||1)*M),yaw:H?-.53:Er(I)>=0?0:Yl,pitch:H?.29:S.kind==="dwarf"?.59:S.kind==="giant"?.2:.47}}function v(S,b,T,A,w){u&&(u.visible=!1);let E,I;if(b){if(E=a.get(b.id),!E||typeof Play<"u"&&Play.on&&Play.hides(E.name)||(I=c(E,y(E,S)),I.id!==b.id||sc(T-I.x,A-I.z)>173))return""}else{let M=520;for(let P of l){let D=c(P,y(P,S));if(!D.sailing)continue;let z=sc(T-D.x,A-D.z);z<M&&(M=z,I=D,E=P)}if(!E)return""}let H=!!I.sailing;if((h!==E||H!==p||m!==w)&&(u&&(i.remove(u),u.traverse(M=>{M.isMesh&&M.geometry.dispose()}),d&&d.children[0].material.dispose()),d=E.boat?null:la(t,12+E.style,n[E.id],E.kind,E,null,w),u=H?y8(t,E.coat):d,H&&d&&(d.position.set(0,4.1,7),u.add(d)),i.add(u),h=E,p=H,m=w),u.visible=!0,u.rotation.y=I.yaw,H?(u.position.set(I.x,.35*Ji(1.55*S),I.z),u.rotation.z=.045*Ji(S*1.2)):u.position.set(I.x,e(b,I.x-b.x,I.z-b.y)+.12,I.z),d){let M=E===g&&S>=x&&S<x+7;d.userData.gesture.value=M?1.6+.46*Ji(S*6):I.rest?.47+.27*Ji(S*3+E.style):0,d.userData.stride.value=H||I.rest||M?0:.36*Ji(4.4*S)*sc(.14*Ji(I.yaw),Er(I.yaw)),d.userData.blink.value=Math.max(0,1-Math.abs((S+E.style)%4.4-1.21)*13),d.userData.move?.(S,4.4*S,H||I.rest||M?0:.36*sc(.14*Ji(I.yaw),Er(I.yaw)))}return sc(T-I.x,A-I.z)<(H?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:_,route:c,where:f,get current(){return h}}}function y8(i,t="#eb5943"){let e=new qt,n=new i,s="#ffc64c",r="#182843";for(let o of[-1,1]){n.part("round",r,o*4,1,0,2.2,3,15),n.part("round",s,o*4,2.5,0,2.35,1.4,15.4),n.bar(s,[o*4,3,10],[o*3,7,16],.47);for(let a=0;a<5;a++)n.part("ball","#66ddea",o*6,1,4*a-8,.39,.5,.5);for(let a=0;a<8;a++){let l=(h,p)=>[o*(.32+p*(10-7*h)),6+18*h,3-7*h+4*Ji(h*Yl)*p],c=a/8,f=c+.125,u=a===0||a===7?s:a===4?r:t;n.tri(l(c,0),l(c,1),l(f,1),u),n.tri(l(f,1),l(f,0),l(c,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function A2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(o,a=0)=>"rgb("+o+","+(o-a)+","+(o-a*.75)+")";function s(o,a,l,c,f,u,h=!1){t.save(),t.translate(o,a),t.rotate(l);let p=(e()-.5)*f*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-f*.73,-c*.36,-f*(h?.68:.36),-c*.86,p,-c),t.bezierCurveTo(f*.57,-c*.83,f*.62,-c*.36,0,0),t.fillStyle=n(u-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(p*.32,-c*.51,p,-c),t.bezierCurveTo(f*.57,-c*.83,f*.62,-c*.36,0,0),t.fillStyle=n(u+22,h?5:0),t.fill(),t.restore()}function r(o,a,l,c,f){t.strokeStyle=n(78,14),t.lineWidth=f,t.beginPath(),t.moveTo(o,a),t.lineTo(l,c),t.stroke()}for(let o=0;o<4;o++){if(t.save(),t.translate(o%2*512,Math.floor(o/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),o===3){r(256,512,256,10,7);for(let f of[-1,1])for(let u=0;u<38;u++){let h=(u+e()*.48)/39,p=256,d=494-h*455,g=(46+166*Math.sin(h*3.14)**.7)*(1-.19*e()),x=(1.05-h)*-43-50*h-e()*39,m=p+g*f;t.beginPath(),t.moveTo(p,d+7),t.quadraticCurveTo(p+g*.57*f,d+x*.43,m,d+x),t.quadraticCurveTo(p+g*.56*f,d+x*.45-16,p,d-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let a=[],l=o===2,c=o===1;if(l){let f=256,u=510;for(let h=0;h<12;h++){let p=h/12,d=258+13*Math.sin(p*5),g=466-36*h;r(f,u,d,g,10-7*p),f=d,u=g;for(let x of[-1,1]){let m=194*(.7+.29*e())*(1-p**2.3),y=62*(.62+.58*e()),_=d,v=g;for(let S=1;S<=6;S++){let b=S/6,T=d+x*m*b,A=g-y*(b*.63+b*b*.37)+9*Math.sin(b*3+h);r(_,v,T,A,5-b*3);let w=Math.atan2(T-_,v-A);for(let E=0;E<12;E++){let I=e();a.push([_+(T-_)*I,v+(A-v)*I,w+(E%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}_=T,v=A}}}}else{let f=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let u=1;u<f.length;u++)r(...f[u-1],...f[u],7-u);for(let u=0;u<10;u++){let[h,p]=f[1+Math.floor(u/2)],d=(u%2?1:-1)*(1.34-.085*u+.27*(e()-.5)),g=(125+e()*91)*(u>=8?.32:1);u>7&&(p+=60);for(let x=0;x<4;x++){let m=h+Math.sin(d+x*.12)*g/4,y=p-Math.cos(d+x*.12)*g/4;r(h,p,m,y,4-x*.8);let _=d+(x%2?1:-1)*(.35+.73*e()),v=27+53*e(),S=m+Math.sin(_)*v,b=y-Math.cos(_)*v;r(m,y,S,b,2.3);for(let T=0;T<5;T++){let A=.15+T*.21;a.push([m+(S-m)*A,y+(b-y)*A,_+(T%2?1:-1)*(T===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}h=m,p=y}}}a.sort((f,u)=>u[1]-f[1]);for(let[f,u,h,p,d]of a){let g=139+82*e()+26*(1-u/512);if(c&&e()<.59){let x=13+12*e();for(let m=0;m<5;m++)s(f,u,h+m*1.257,x,x*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(f,u,3,0,6.29),t.fill()}else s(f,u,h,p,d,c?g-41:g)}t.restore()}return i}function ha(i,t,e,n,s,r=[0,0,0],o=1,a=0,l=null,c=!1){let{sin:f,cos:u,PI:h}=Math,p=rand(5384+n*751+a*173),d=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",x=e==="cypress",m=e==="marsh",y=e==="savanna",_=e==="forest"||e==="cloudwood",v=e==="palm"||e==="canal"||e==="desert",S=e==="thorn",b=t(d?"#542c38":v?"#996344":S?"#402f4d":"#593b34"),A=(l||(v?["#134139","#25743e","#7bbf35","#d3e44d"]:d?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||x?["#103941","#175c50","#3c9167","#94c968"]:y?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),w=C=>(C=Math.min(2.999,Math.max(0,C)),A[C|0].clone().lerp(A[(C|0)+1],C%1)),E=(C,B,W,Y)=>[C[0]+u(B)*W,C[1]+Y,C[2]+f(B)*W],I=(C,B,W)=>C.map((Y,J)=>Y+(B[J]-Y)*W);function H(C,B){i.push(r[0]+o*C[0],r[1]+o*C[1],r[2]+o*C[2],B)}function M(C,B,W=5){let Y=X=>{let Q=Math.hypot(...X)||1;return X.map(j=>j/Q)},J=([X,Q,j],[G,nt,lt])=>[Q*lt-j*nt,j*G-X*lt,X*nt-Q*G];if(s&&W>=5&&C.length>=5){let X=[],Q=[];for(let j=1;j<C.length;j++){let G=C[j-1],nt=C[j],lt=C[Math.max(0,j-2)],ot=C[Math.min(C.length-1,j+1)];X.push(G,G.map((tt,it)=>(9*(tt+nt[it])-lt[it]-ot[it])/16)),Q.push(B[j-1],.47*B[j-1]+.53*B[j])}C=X.concat([C.at(-1)]),B=Q.concat(B.at(-1))}let $,F=[0,0,1];for(let X=0;X<C.length;X++){let Q=C[X],j=C[Math.max(0,X-1)],G=C[Math.min(X+1,C.length-1)],nt=Y(G.map((tt,it)=>tt-j[it]));Math.abs(nt[2])>.94&&!X&&(F=[1,0,0]);let lt=Y(J(nt,F));F=Y(J(lt,nt));let ot=[];for(let tt=0;tt<W;tt++){let it=tt*2*h/W+.039*X,ft=B[X]*(1+.103*f(tt*13.1+X*.31)),Z=Q.map((at,ht)=>at+ft*(lt[ht]*u(it)+F[ht]*f(it))),q=b.clone().multiplyScalar(.95+.37*u(it+.5)+.32*f(15*tt)+.18*X/C.length);ot.push([Z,q])}if($)for(let tt=0;tt<W;tt++){let it=(tt+1)%W;for(let ft of[$[tt],ot[tt],ot[it],$[tt],ot[it],$[it]])H(...ft)}$=ot}}function P(C,B,W,Y,J,$,F,X,Q=0,j=s?2:1){let G=Q%2*.5,nt=Q>1?0:.5,lt;for(let ot=0;ot<=j;ot++){let tt=ot/j,it=Y*tt+F*4*tt*(1-tt),ft=E(C,B,W*tt,it),Z=[-1,1].map(q=>{let at=$+(tt-.4)*.83*f(B*7),ht=J*(Q<2?.68+.43*f(h*tt):1);return[E(ft,B+h/2,q*ht*.5*u(at),q*ht*.5*f(at)),w(X+.96*tt+.13*q+.18*f(tt*h)),G+(q>0?.5:Q===2?.019:0),nt+tt*.5]});if(lt){let q=i.p.length/3,at=[];for(let[ht,dt,ut,_t]of[lt[0],Z[0],lt[1],lt[1],Z[0],Z[1]])H(ht,dt),at.push(ut,_t);(i.sprays??=[]).push([q,null,at])}lt=Z}}if(c){for(let C=0;C<9;C++){let B=a+C*2.4,W=7+2*f(C*13+a),Y=3+4*u(B*5),J=E([0,0,0],B+.31,W*.52,Y*.42),$=E([0,0,0],B,W,Y);M([[0,0,0],J,$],[.92,.51,.065],4);for(let F=0;F<7;F++)P(F%2?J:$,B+2.4*F,5.7,2.2+3*f(F+C),6.6,.7*u(F+C),.88,.8+.59*f(B*6+F),d?1:0)}return}let D=[0,-2,0],z=[0,.25,0];function V(C){if(s)for(let B=0;B<5;B++){let W=B*2.4+n+.52*p(),Y=C*(1.48+p()*1.25);M([[0,C*(1.88+p()),0],E(z,W,C*.79,.45*C),E(z,W+.17,Y*.73,-.34*C),E(z,W+.29,Y,-1.3*C)],[C*.52,C*.59,C*.41,.19],5)}}if(v){let C=[2.8,15,.36];M([D,z,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],C],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let B=0;B<15;B++){let W=B*2.4,Y=10.8-3.6*(B/15)**2+f(B)*1.3;P(C,W,Y,-6.4+B*.96,4.7+p(),f(B)*.42,3.1+p()*1.35,.58+B*.087,3,s?6:3)}for(let B=0;B<3;B++)i.part("ball","#986329",r[0]+(2.8+u(B*2)*.57)*o,r[1]+14.5*o,r[2]+(.36+f(B*2)*.57)*o,.54*o,.75*o,.54*o);return}if(e==="bamboo"){for(let C=0;C<5;C++){let B=C*2.4,W=E(D,B,2.1,0),Y=17+f(C*7)*5,J=E(W,B,2,Y+2),$=[W,I(W,J,.42),I(W,J,.76),J];if(s)for(let F=1;F<4;F++)i.bar("#609348",...$.slice(F-1,F+1),.26);else i.bar("#609348",W,J,.26);for(let F=0;F<(s?10:4);F++)P(I(W,J,.61+.37*F/(s?10:4)),B+F*2.4,4.3,1,2.7,f(F),.66,1.2,2)}return}if(g||x){let C=x?26:28;M([D,z,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,C,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),V(.93);let B=x?36:42;for(let W=0;W<B;W++){let Y=(W+.4*f(W*17))/B,J=W*2.4+n+.38*f(W*15),$=[f(Y*5)*.15,(x?3.3:6.1)+Y*(C-(x?4.3:7.1)),.08],F=(x?2.85*(.8+.22*f(Y*4)):7.44)*(1-.88*Y**(x?4:1))*(.91+.13*f(W*17)),X=x?6.5*(1-Y**4):-.41*F+2.13+.66*f(W*9),Q=(e==="snow"?1.12:.37)+.85*Y+.22*f(J),j=x?.84:1;s&&W<33&&M([$,E($,J,F*.51,X*.52-.45),E($,J,F*.91,X*.88)],[.23*(1-Y),.13*(1-Y),.035],3);for(let G of[-1,1])P($,J+G*.19,F*1.19,X,F*(x?1.13:.77)+1,G*j*.59,-.38,Q,2);if(s)for(let G of[-1,1])P(E($,J,F*.43,X*.42-.39),J+G*.65,F*.57,1+X*.58,F*.46+.63,G*.41,.33,Q+.42,2)}return}let N=_?24:m?13:y?15:d?13:16,k=y?1.32:m?.87:1,R=n*1.34+a*.816,O=_?1.78:1.23,U=[D,z,E(z,R,.57,N*.19),E(z,R+.26,1.32,N*.37),E(z,R+1.04,1.24,N*.51),E(z,R+2.06,1.64,N*.68),E(z,R+2.35,2.25,N*.86),E(z,R+2,2.8,N)];M(U,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(C=>C*O),s?13:4),V(O);let L=9;for(let C=0;C<L;C++){let B=C*2.4+R+.44*f(C*81+a),W=C/L,Y=2.32+W*4.66,J=I(U[Y|0],U[(Y|0)+1],Y%1),$=k*(7.8-4*W*W+2.53*f(C*3.7+R)),F=N*(y?.97:.67+.47*W)+1.29*f(C*5.4+R),X=E(J,B-.36*u(C),$*.14,(F-J[1])*.33),Q=E(J,B-.28*f(C*4+1),$*.39,(F-J[1])*(.51+.11*f(C*4+1))),j=E(J,B+.118*u(C*7),$*.71,(F-J[1])*.78),G=E(J,B,$,F-J[1]),nt=O*(.47-.28*W);if(M(s?[J,X,Q,j,G]:[J,j,G],s?[nt*1.07,nt*.78,nt*.51,nt*.31,.045]:[nt,nt*.5,.08],s?5:3),m&&C<4){let lt=I(U[2],U[3],.17+.21*C),ot=E(z,B+.35,3.4+.84*u(C*3),-1.45),tt=E(lt,B-.21,2.9+.44*f(C*3),.26),it=ft=>I(I(lt,tt,ft),I(tt,ot,ft),ft);M([lt,it(.28),it(.54),it(.79),ot],[.64,.47,.35,.27,.15],s?5:3)}for(let lt=-1;lt<=1;lt++){if(S&&!s&&lt!==0)continue;let ot=lt===0?G:lt<0?Q:j,tt=B+lt*(.84+.37*f(C*4.1))+.18*f(C),it=(lt===0?1.57:3.31)+.69*u(10*C+lt),ft=E(ot,tt,it,(lt===0?1.22:F-ot[1])+.75*f(B+lt)),Z=E(I(ot,ft,.52),tt+1.57,.26,.22);if((s||S)&&M([ot,Z,ft],[nt*.33,nt*.16,.012],3),S){for(let dt of[-1,1])M([Z,E(ft,tt+dt,1.45,2.25)],[.14,.02],3);s&&C%2===0&&i.part("ball","#ff994f",...ft,.36,.75,.36);continue}let q=.46+.81*W+.26*u(tt)+.13*f(C*5)+ +d*.23,at=(y?1.23:_?1.19:1)*(.95+.16*f(C*9+lt)),ht=s?6:2;for(let dt=0;dt<ht;dt++){let ut=tt+dt*2.4,_t=f(C*1.72+lt*2.36+dt*6.91),bt=dt%3===1,Et=at*(bt?2.67:3.65)*(s?1:1.38),gt=(bt?2.78:.98)+_t*1.39;P(s?dt%2?ft:Z:I(ot,ft,.44),ut,Et,gt*(y?.48:1),at*(s?4.35:7.2),.78*u(ut*3+C),.76+.26*_t,q+(bt?.34:0),d?1:0)}if(s&&!y){let dt=E(ft,tt+.87,1.82,1.83+f(B));M([Z,dt],[.118,.012],3),P(dt,tt+.93,2.56,.37+f(C),3.02,.81,.31,q+.5,d?1:0)}if(s&&(m||d||e==="cloudwood")&&lt!==0){let dt=m?3.3:2.2,ut=E(ft,tt,1.44,-.34),_t=E(ut,tt+.26,.75,-dt*.63);M([ft,ut,_t],[.067,.036,.01],3);for(let bt=0;bt<2;bt++){let Et=I(ut,_t,bt*.88),gt=tt+(bt-.5)*1.6;P(Et,gt,1.36,-dt*(.53+.29*u(C+bt)),1.84,.5*f(bt),.19,q-.07,d?1:0)}}}}}var ou=new WeakMap,b8;function _8(){if(!ce)return new Di(A2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,o,a,l,c,f){t.save(),t.translate(r,o),t.rotate(a),t.fillStyle="rgb("+f+","+f+","+f+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.quadraticCurveTo(-c*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let o=[];for(let a=0;a<13;a++){let l=(e()-.5)*2.9,c=52+e()*52,f=128+Math.sin(l)*c,u=160-Math.cos(l)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,f,u),t.stroke();for(let h=0;h<44;h++){let p=.25+e()*.85,d=(e()-.5)*34;o.push([128+Math.sin(l)*c*p+d*Math.cos(l),165-Math.cos(l)*c*p+d*Math.sin(l)+(e()-.5)*16,l])}}o.forEach(([a,l,c],f)=>{let u=95+Math.floor(150*f/o.length*(.55+.45*e()));if(r===1){for(let h=0;h<5;h++)n(a,l,f+h*1.257,7+e()*2,6,u+20);t.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",t.beginPath(),t.arc(a,l,1.4,0,6.29),t.fill()}else n(a,l,c+(e()-.5)*2.6,10+e()*8,5+e()*3,u)}),t.restore()}}return s(),new Di(i)}function au(i){if(!ou.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(ce?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=b8??=_8(),t.alphaTest=.39,ou.set(i,t)}return ou.get(i)}function C2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function M8(){let i=gi.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=oe.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var w8=`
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
}`;function R2(i,t,e,n,s,r){M8(),i.info.autoReset=!1;let o=new dr(1,1,is),a=new Ii(1,1,{depthTexture:o}),l=new bs,c=new ur,f=new ne,u=new Ln({uniforms:{picture:{value:a.texture},zMap:{value:o},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:w8,depthWrite:!1,depthTest:!1}),h=new ae(new ys(2,2),u);return h.frustumCulled=!1,l.add(h),()=>{let{width:p,height:d}=i.domElement;!p||!d||((a.width!==p||a.height!==d)&&(a.setSize(p,d),f.set(1/p,1/d)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function P2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,f=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let h=0;h<18;h++){let p=i()*2-1,d=(1-p*p)*f*(.5+.54*i()),g=14+i()*25+f*.12;r.push([c+u*p,213-d,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+u*p+i()*g*1.6-g*.8,213-d-g*.74,g*.51,g*(.22+i()*.3)])}}function o(l,c,f,u,h){s.fillStyle=h;for(let p of[0,-e,e])l+p+f<0||l+p-f>e||(s.beginPath(),s.ellipse(l+p,c,f,u,-.1,0,Math.PI*2),s.fill())}for(let[l,c,f,u]of r)o(l+1,c-2,f+1,u+1,"#ffff00");for(let[l,c,f,u]of r)o(l,c,f,u,"#ff0000");for(let[l,c,f,u]of r)o(l-4,c+6,f*.96,u*.91,"#db0000");for(let[l,c,f,u]of r)o(l-8,c+15,f*.94,u*.86,"#9b0000");for(let[l,c,f,u]of r)o(l-9,c+21,f*.88,u*.83,"#400000");for(let l=0;l<170;l++)o(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let a=new Di(t);return a.wrapS=Vi,{value:a}}function I2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>f=>{f.uniforms.guard=i,f.uniforms.focus=t,f.uniforms.brushMap=n,f.uniforms.clock=e,ec(f),f.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),f.fragmentShader="const bool SOLID="+c+`;
`+ca+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{ec(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=ca+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){ec(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ne},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=ca+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>f=>{ec(f),f.uniforms.breeze=e,f.uniforms.washMap=n,f.uniforms.guard=i,f.uniforms.focus=t,f.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),f.vertexShader=f.vertexShader.replace("#include <color_vertex>",`
  vColor.xyz=color.xyz;
  float canopy=smoothstep(0.,8.,position.y);
  float real=step(8.5,mat);vColor.xyz=mix(vColor.xyz,vec3(.35,.8,.75),instanceColor.g*.25*canopy*(1.-.4*real));
  vColor.xyz=mix(vColor.xyz,vec3(.9,.29,.47),instanceColor.b*.29*canopy);
  vColor.xyz*=vec3(1.)-instanceColor.r*vec3(.68,.82,.73)*(1.-.45*real);
 `),c&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),f.fragmentShader=ca+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
`+f.fragmentShader.replace("#include <color_fragment>",`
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
  #include <opaque_fragment>`)}}}var L2=i=>i+`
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
}`,D2=i=>i+ca+`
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
}`;var{sin:xn,cos:k2,PI:Js}=Math,Pe=(i,t,e,n=0)=>[i[0]+e*k2(t),i[1]+n,i[2]+e*xn(t)],U2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ua=(i,t=1)=>new At(i).multiplyScalar(t);function Zl(i,t,e,n,s){function r(c,f,u,h,p=13,d=null){let g=new st().subVectors(new st(...f),new st(...c)).cross(new st(...u).sub(new st(...c))).normalize(),x=0;for(let m of[c,f,u])i.push(...m),t.push(g.x,g.y,g.z),d?n.push(...d[x++]):n.push(0,0),e.push(h.r,h.g,h.b),s.push(p)}function o(c,f,u,h=9,p=0){let d;c.forEach(([g,x,m,y,_=1],v)=>{let S=Array.from({length:f},(b,T)=>Pe([g,x,m],T*2*Js/f,y*(1+(T%2?p:0))));if(v)for(let b=0;b<f;b++){let T=(b+1)%f,A=ua(u,_*(.91+.09*k2(b*2.4)));r(d[b],S[b],d[T],A,h),r(d[T],S[b],S[T],A,h)}d=S})}function a(c,f,u,h,p,d){let g=U2(c,f,.44);g[1]+=p;let x=Pe(g,u,h),m=Pe(g,u,-h),y=c[1]>4?13.1:13;r(c,x,f,d,y,[[0,0],[-1,.44],[0,1]]),r(c,f,m,d.clone().multiplyScalar(.78),y,[[0,0],[0,1],[1,.44]])}function l(c,f,u,h,p,d){let g=(x,m)=>Pe(Pe(c,f,x*u,h*x+.54*xn(Js*x)),f+Js/2,p*m*xn(Js*x),-.14*Math.abs(m)*xn(Js*x));for(let x of[-1,1]){let m=g(.38,x),y=g(.76,x),_=g(.62,0),v=g(1,0),S=[x,.38],b=[x,.76],T=[0,.62];r(c,m,_,d,13.25,[[0,0],S,T]),r(_,m,y,d,13.25,[T,S,b]),r(_,y,v,d,13.25,[T,b,[0,1]])}}return{tri:r,stem:o,blade:a,rosette:l}}function Jl(i,t,e,n){let s=[],r=[],o=[],a=[],l=[],{tri:c,stem:f,blade:u}=Zl(s,r,o,a,l),h=t*.37;if(i==="palm"){let d=2.8+1.6*xn(h),g=[0,-2,0],x=[d,19,1],m=v=>[d*v*v-.72*xn(Js*v),19*v,v],y=[[...g,1.68]],_=e?16:4;for(let v=0;v<=_;v++){let S=v/_,b=.99-.45*S+.66*Math.exp(-14*S);e&&v&&y.push([...m(S-.012),b*1.13,.76]),y.push([...m(S),b,1+.16*xn(23*S)])}f(y,e?8:5,"#937252");for(let v=0;v<14;v++){let S=h+v*2.4,b=13.7-v*.52+xn(v*19),T=3+v*.65,A=ua(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*xn(v)),w=I=>Pe(x,S+I*.14,b*I,T*I+14*I*(1-I)-9*I*I),E=e?10:4;for(let I=0;I<E;I++){let H=I/E,M=w(H),P=w((I+1)/E);for(let D of[-1,1]){let z=D*(.35+1.7*xn((H+.07)*Js))*(1-.25*H),V=(R,O)=>Pe(w(R),S+Js/2,O,-Math.abs(O)*.29),N=V(H,z*.64),k=V((I+1)/E,I===E-1?0:z*.64);if(c(M,N,P,A),c(N,k,P,A),e){let R=V(Math.min(1,H+.16),z*1.38);R[1]-=.6+.42*xn(v*7+I),c(M,P,R,A.clone().multiplyScalar(.83+.22*xn(I*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[S,b,T]=Pe(x,v*2.4,.84,-1.5+.39*xn(v));f([[S,b-.72,T,.12],[S,b,T,.61],[S,b+.82,T,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let d=0;d<(e?6:4);d++){let g=h+d*2.4,x=19+5*xn(d*7+h),m=_=>Pe([0,_*x,0],g,2.2+_*_*(1.6+xn(d))),y=[[...m(-.1),.38]];for(let _=1;_<=10;_++){let v=_*.1,S=.36-.2*v;e&&y.push([...m(v-.009),S*1.28,1.58]),(e||_===5||_===10)&&y.push([...m(v),S,.82])}f(y,e?6:4,d%2?"#83924a":"#566e34",13);for(let _=0;_<(e?9:6);_++){let v=1-_*.067,S=g+2.4*_,b=m(v),T=Pe(b,S,3.7+xn(_),1.72);c(Pe(b,S+1.57,.14),b,T,ua("#606b30"));for(let A=0;A<(e?10:4);A++){let w=S+(A%2?1:-1)*(.53+xn(A)*.33),E=U2(b,T,.21+.077*A);u(E,Pe(E,w,2.4+xn(A+_),.35+xn(A*5)),w+1.57,e?.22:.41,.53,ua(A%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let d="#487953";for(let g=0;g<4;g++){let x=h+g*2.4,m=g?7+g*1.9:16,y=g?.83:1.38,[_,,v]=Pe([0,0,0],x,g?3.8:0),S=g?[[0,m-6,0,.48],[_*.85,m-5,v*.85,y]]:[[0,-2,0,y]];if(S.push([_,m-3.6,v,y],[_,m,v,y*.91],[_,m+.74*y,v,.56*y],[_,m+y,v,.01]),f(S,e?20:8,d,13,.18),e)for(let b=0;b<6;b++)u([_,m+y,v],Pe([_,m+y,v],b,.55,.4),b+1.57,.23,.12,ua("#ee8667"))}}else if(i==="spore"){let d=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let x=g?.19+.08*xn(g):1,[m,,y]=Pe([0,0,0],h+g*2.4,g?5:0),_=([v,S,b])=>[m+x*.92*xn(v*.16),x*v,y,x*S,b];if(f([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(_),e?10:6,"#dbc49c",13),f([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(_),e?20:9,"#e5c79e",13),f([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(_),e?20:9,d,13),e)for(let v=0;v<36;v++){let S=v*Js/18;c(Pe(_([12.77]),S,8*x),Pe(_([11.4]),S,1.6*x),Pe(_([12.77]),S+.06,8*x),ua("#936043"))}}}else return null;for(let d=0;d<l.length;d++)l[d]===13&&(l[d]=12.75);let p=new Ae;for(let[d,g,x]of[["position",s,3],["normal",r,3],["color",o,3],["uv",a,2],["mat",l,1]])p.setAttribute(d,new $t(g,x));return p.userData.solidPlant=!0,p}var rc=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var da=class{constructor(t=new st,e=new ln,n=0,s=0,r=0,o=0,a=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=o,this.segmentCount=a}};var oc={Single:"single",Double:"double"},pa={Deciduous:"deciduous",Evergreen:"evergreen"};var ac=class{constructor(){this.seed=0,this.type=pa.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:oc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var $l=class extends qt{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new Jr({color:t.color,roughness:.8}),this.hCylinderGeo=new Hi(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Hi(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,o=new ae(this.hCylinderGeo,this.material);o.position.set(t.position.x,t.position.y+r,t.position.z),this.add(o)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,o=new ae(this.vCylinderGeo,this.material);o.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(o)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,o=n-e.width/2,a=n+e.width/2,l=s,c=s+e.height,f=Math.max(o,Math.min(a,t.x)),u=Math.max(l,Math.min(c,t.y)),h=Math.round((u-l)/e.spacing)*e.spacing+l,p=Math.max(l,Math.min(c,h)),d=Math.round((f-o)/e.spacing)*e.spacing+o,g=Math.max(o,Math.min(a,d)),x=new st(f,p,r),m=new st(g,u,r),y=t.distanceTo(x),_=t.distanceTo(m);return y<_?x:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Ql=class i extends qt{rng;options;branchQueue=[];constructor(t=new ac){super(),this.name="Tree",this.branchesMesh=new ae,this.leavesMesh=new ae,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:oc.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new il,this.lod.name="TreeLOD",[...t].sort((r,o)=>(r.distance??0)-(o.distance??0)).forEach((r,o)=>{let a=this.#n(r.detail??{}),l,c;o===0?(this.branches=a.branches,this.leaves=a.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new ae,c=new ae),l.geometry=this.#t(a.branches),l.material=e,c.geometry=this.#t(a.leaves),c.material=n;for(let u of[l,c])u.castShadow=!0,u.receiveShadow=!0;let f=new qt;f.add(l,c),this.lod.addLevel(f,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new rc(this.options.seed),this.branchQueue.push(new da(new st,new ln,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,o=t.billboard??this.options.leaves.billboard,a={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(a,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,o);return{branches:a,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let o=0;o<=t.sectionCount;o++){let a=t.radius;o===t.sectionCount&&t.level===this.options.branch.levels?a=.001:this.options.type===pa.Deciduous?a*=1-this.options.branch.taper[t.level]*(o/t.sectionCount):this.options.type===pa.Evergreen&&(a*=1-o/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:a}),n.add(new st(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(a))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let c=new ye().setFromEuler(e),f=new ye().setFromAxisAngle(new st(0,1,0),this.options.branch.twist[t.level]);c.multiply(f);let u=new st(0,1,0).applyQuaternion(c),h=new st().copy(this.options.branch.force.direction).normalize(),p=new st().crossVectors(u,h),d=p.length();if(d>1e-6){p.divideScalar(d);let g=Math.atan2(d,u.dot(h)),x=this.options.branch.force.strength/a,m=Math.max(-g,Math.min(g,x));c.premultiply(new ye().setFromAxisAngle(p,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,a);if(g){let x=new ye().setFromUnitVectors(new st(0,1,0),g.direction);c.rotateTowards(x,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let o=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new da(o.origin,o.orientation,this.options.branch.length[t.level+1],o.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(o.origin,o.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],o=(1-r)/t,a=this.shuffledIndices(t);for(let l=0;l<t;l++){let c=r+(l+this.rng.random())*o,f=Math.floor(c*(n.length-1)),u,h;u=n[f],f===n.length-1?h=u:h=n[f+1];let p=(c-f/(n.length-1))/(1/(n.length-1)),d=new st().lerpVectors(u.origin,h.origin,p),g=this.options.branch.radius[e]*((1-p)*u.radius+p*h.radius),x=new ye().setFromEuler(u.orientation),m=new ye().setFromEuler(h.orientation),y=new ln().setFromQuaternion(m.slerp(x,p)),_=this.rng.random(.5,-.5),v=2*Math.PI*(s+(a[l]+_)/t),S=new ye().setFromAxisAngle(new st(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),b=new ye().setFromAxisAngle(new st(0,1,0),v),T=new ye().setFromEuler(y),A=new ln().setFromQuaternion(T.multiply(b.multiply(S))),w=this.options.branch.length[e]*(this.options.type===pa.Evergreen?1-c:1);this.branchQueue.push(new da(d,A,w,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,o=this.shuffledIndices(n);for(let a=0;a<n;a++){let l=s+(a+this.rng.random())*r,c=Math.floor(l*(t.length-1)),f,u;f=t[c],c===t.length-1?u=f:u=t[c+1];let h=(l-c/(t.length-1))/(1/(t.length-1)),p=new st().lerpVectors(f.origin,u.origin,h),d=new ye().setFromEuler(f.orientation),g=new ye().setFromEuler(u.orientation),x=new ln().setFromQuaternion(g.slerp(d,h)),m=this.rng.random(.5,-.5),y=2*Math.PI*(e+(o[a]+m)/n),_=new ye().setFromAxisAngle(new st(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new st(0,1,0),y),S=new ye().setFromEuler(x),b=new ln().setFromQuaternion(S.multiply(v.multiply(_)));this.#s(p,b)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:o,orientation:a}=e,l=e.size*n,c=l,f=l,u=h=>{let p=[new st(-c/2,f,0),new st(-c/2,0,0),new st(c/2,0,0),new st(c/2,f,0)].map(v=>v.applyEuler(new ln(0,h,0)).applyEuler(a).add(o));t.verts.push(p[0].x,p[0].y,p[0].z,p[1].x,p[1].y,p[1].z,p[2].x,p[2].y,p[2].z,p[3].x,p[3].y,p[3].z);let d=new st(0,0,1).applyEuler(a),g=this.options.leaves.roundedNormals,x=g?new st().copy(d).add(p[0]).sub(o).normalize():d,m=g?new st().copy(d).add(p[1]).sub(o).normalize():d,y=g?new st().copy(d).add(p[2]).sub(o).normalize():d,_=g?new st().copy(d).add(p[3]).sub(o).normalize():d;t.normals.push(x.x,x.y,x.z,m.x,m.y,m.z,y.x,y.y,y.z,_.x,_.y,_.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===oc.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:o,baseRadius:a}=e,l=Math.max(3,Math.round(o*s)),c=Math.max(1,Math.round(a*this.options.bark.textureScale.x)),f=[];for(let m=0;m<r.length;m+=n)f.push(r[m]);(r.length-1)%n!==0&&f.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<f.length;m++){let y=f[m],_;for(let v=0;v<l;v++){let S=2*Math.PI*v/l,b=new st(Math.cos(S),0,Math.sin(S)).multiplyScalar(y.radius).applyEuler(y.orientation).add(y.origin),T=new st(Math.cos(S),0,Math.sin(S)).applyEuler(y.orientation).normalize(),A=new ne(v/l*c,m%2===0?0:1);t.verts.push(...Object.values(b)),t.normals.push(...Object.values(T)),t.uvs.push(...Object.values(A)),v===0&&(_={vertex:b,normal:T,uv:A})}t.verts.push(...Object.values(_.vertex)),t.normals.push(...Object.values(_.normal)),t.uvs.push(c,_.uv.y)}let h,p,d,g,x=l+1;for(let m=0;m<f.length-1;m++)for(let y=0;y<l;y++)h=u+m*x+y,p=u+m*x+(y+1),d=h+x,g=p+x,t.indices.push(h,d,p,p,d,g)}#t(t){let e=new Ae;return e.setAttribute("position",new Ke(new Float32Array(t.verts),3)),e.setAttribute("normal",new Ke(new Float32Array(t.normals),3)),e.setAttribute("uv",new Ke(new Float32Array(t.uvs),2)),e.setIndex(new Ke(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new Jr({name:"branches",flatShading:this.options.bark.flatShading,color:new At(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Vi,r.wrapT=Vi,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new Jr({name:"leaves",map:this.options.leaves.map??null,color:new At(this.options.leaves.tint),side:en,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new st(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new $l(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,o=n-e.width/2,a=n+e.width/2,l=s,c=s+e.height,f=Math.max(o,Math.min(a,t.x)),u=Math.max(l,Math.min(c,t.y)),h=Math.round((u-l)/e.spacing)*e.spacing+l,p=Math.max(l,Math.min(c,h)),d=Math.round((f-o)/e.spacing)*e.spacing+o,g=Math.max(o,Math.min(a,d)),x=new st(f,p,r),m=new st(g,u,r),y=t.distanceTo(x),_=t.distanceTo(m);return y<_?x:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let o=new st().subVectors(s,t).normalize(),a=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*a/e;return{direction:o,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:e1,cos:ma,PI:t1}=Math,N2=(()=>{if(!ce)return null;let i=new qn;i.colorSpace=In,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Ri;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),S8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Kl=.004,cu=(i,t,e)=>{let[n,s]=S8[i];return[(n+Kl+t*(1-2*Kl))/3,(s+Kl+e*(1-2*Kl))/2]},T8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function E8(i,t){let e=T8[i],n=new Ql,s=n.options,r=e.kids.length,o=(a,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,a[c]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:o([0,...e.ang],30),children:o(e.kids,0),gnarliness:o(e.gnarl,.1),length:o([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:o(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:o(e.evergreen?[9,4]:[7,5,3],2),segments:o(e.evergreen?[7,3]:[8,5,3],3),start:o([0,...e.start],.1),taper:o([.62,.6,.7],.7),twist:o([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function li(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:o=!1,flat:a=0,marsh:l=!1}={}){let[c,f]=E8(i,t),u=c.skeleton.branches,h=u.slice();e?c.skeleton.branches=u.filter(E=>E.baseRadius>.09):c.skeleton.branches=u.filter((E,I)=>I===0||!f.cell&&E.baseRadius>.42);let{branches:p,leaves:d}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=h;let g=[],x=[],m=[],y=[],_=[],v=Array.isArray(n)?new At().setRGB(...n):new At(n),S=f.h*.5,b=E=>a&&E>S?S+(E-S)*a:E,T=E=>a&&E>S?.86:1,A=new At(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),w=(E,I)=>{let H=E.attributes.position,M=E.attributes.normal,P=E.attributes.uv,D=E.index;for(let z=0;z<D.count;z++){let V=D.getX(z),N=H.getY(V);if(g.push(H.getX(V)*s*T(N),b(N)*s-1.2,H.getZ(V)*s*T(N)),_.push(M.getX(V),M.getY(V),M.getZ(V)),I){let k=(Math.imul(V>>2,2654435761)>>>0)/4294967296,R=(.81+.36*k)*(.78+.27*Math.min(1,N/f.h))*(.9+.2*P.getY(V));x.push(v.r*R,v.g*R*(r?1:.96+.08*k),v.b*R),m.push(...cu(f.cell,P.getX(V),P.getY(V))),y.push((r?11:10)+(o?.3:0))}else x.push(A.r,A.g,A.b),m.push(0,0),y.push(bi.bark)}};if(w(p,!1),f.cell&&w(d,!0),e){let{stem:E}=Zl(g,_,x,m,y);for(let I=0;I<7;I++){let H=t+I*2.4,M=f.r*s,P=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*M,-1,.07],[1.67*M,.22,.34*M],[.62*M,1.06*M,.51*M],[.12*M,2.7*M,.33*M]];E(P.map(([D,z,V])=>[...Pe([0,z,0],H,D),V]),5,A)}}return lu(g,_,x,m,y)}function lu(i,t,e,n,s){let r=new Ae;for(let[o,a,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(o,new $t(a,l));return r.userData.photo=!0,r}function n1(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let o=[],a=[],l=[],c=[],f=[],u=Array.isArray(t)?new At().setRGB(...t):new At(t),h=(y,_,v,S,b,T,A,w=0,E=0)=>{let I=ma(v)*S/2,H=e1(v)*S/2,M=[y-I,E,_-H],P=[y+I,E,_+H],D=[y-I+w,E+b,_-H],z=[y+I+w,E+b,_+H];for(let[V,N,k]of[[M,0,0],[P,1,0],[D,0,1],[D,0,1],[P,1,0],[z,1,1]])o.push(...V),a.push(0,1,0),l.push(A.r,A.g,A.b),c.push(...cu(T,N,k)),f.push(s?12.3:12)};for(let y=0;y<6;y++){let _=(i()-.5)*7,v=(i()-.5)*7,S=(1.16+i()*1.14)*e,b=i()*t1,T=.8+i()*.4,A=u.clone().multiplyScalar(T);h(_,v,b,2.5*e+i(),S,"grass",A,(i()-.5)*.4,-.39),h(_,v,b+1.3,2.3*e+i(),S*.92,"grass",A,(i()-.5)*.4,-.39)}let{tri:p,blade:d,rosette:g}=Zl(o,a,l,c,f),x=new At("#658442"),m=new At("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let y=r==="frost",_=r==="bog";for(let v=0;v<5;v++){let S=v*2.4,b=Pe([0,-.25,0],S,i()*1.8),T=(1.8+i()*1.68)*(y?.38:1),A=Pe(b,S,.36,T),w=_?.095:.055,E=_?x:m;d(b,A,S+1.57,.055,.12,E),d(b,Pe(b,S,1.04,T*.55),S+1.57,.13,.4,E);let I=Pe(A,S,-.09,-T*.24);d(I,A,S+1.57,w,.01,_?new At("#814726"):new At("#edd397"))}}else if(r==="scrub"||r==="palm"){let y=r==="scrub";for(let _=0;_<9;_++){let v=_*2.4,S=[0,-.17,0],b=.54+1.2*(_/9);g(S,v,1.76-.11*_,b,y?.17:.32,new At(y?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let y=0;y<4;y++){let _=y*2.4,v=1.13+i()*1.15,S=b=>Pe([0,-.18+v*b*(2.76-2.03*b),0],_,b*v);for(let b=0;b<7;b++){let T=b/7,A=S(T),w=S(T+1/7);p(A,w,Pe(A,_+1.57,.035),x);for(let E of[-1,1]){let I=Pe(S(T+.115),_+E*1.13,.39-.046*b,-.09);p(A,S(T+.081),I,new At(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let y=0;y<9;y++){let _=y*2.4;h(1.12*ma(_),1.12*e1(_),_+1.57,2.8,1.84+i()*1.12,y%2?"oak":"ash",new At("#b7cb97"),.4*ma(_),-.32)}if(n)for(let y=0;y<2;y++){let _=(i()-.5)*4,v=(i()-.5)*4,S=1.42+i()*.76,b=.16+i()*.107,T=new At(n),A=new At("#e2ae32"),w=[_,S,v];d([_-.21,-.14,v],w,y,.044,0,x),d([_-.13,S*.48,v],Pe(w,y,.54,-.4),y+1.57,.15,.18,x);for(let E=0;E<6;E++){let I=E*t1/3+y,H=Pe(w,I,b*.24,.05);p(w,H,Pe(w,I+t1/3,b*.24,.05),A);let M=(N,k)=>Pe(Pe(w,I,b*N,b*N*(.4+.52*ma(I+y))),I+1.57,b*k),P=M(.72,-.31),D=M(.72,.31),z=M(1,.15),V=M(1,-.15);p(H,P,D,T.clone().multiplyScalar(.8)),p(P,V,z,T),p(P,z,D,T)}}return lu(o,a,l,c,f)}function z2(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=new At(e),c=t?210:70,f=new ye,u=new ln;for(let h=0;h<c;h++){let p=(h+.5)/c,d=1-1.72*p,g=Math.sqrt(Math.max(0,1-d*d)),x=h*2.39996,m=.62+.38*(h*7%10)/10,y=[ma(x)*g*21*m,d*19*m,e1(x)*g*21*m],_=(t?9.5:16)*(.8+.4*(h*13%7)/7),v=new st(ma(x)*(g+.35),d*.8+.35,e1(x)*(g+.35)).normalize();f.setFromUnitVectors(new st(0,1,0),v);let S=.7+.5*(h*11%9)/9;for(let b=0;b<2;b++){u.set(0,x+b*t1/2,0);let T=new st(1,0,0).applyEuler(u).applyQuaternion(f).multiplyScalar(_/2),A=v.clone().multiplyScalar(_),w=(E,I)=>[y[0]+T.x*E+A.x*I,y[1]+T.y*E+A.y*I,y[2]+T.z*E+A.z*I];for(let[E,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...w(E,I)),s.push(v.x,v.y,v.z),r.push(l.r*S,l.g*S,l.b*S),o.push(...cu(i,E*.5+.5,I)),a.push(10)}}return lu(n,s,r,o,a)}var{sin:on,cos:fi,PI:A8,hypot:C8}=Math,R8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function F2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*A8/n;switch(i){case"rise":return[s*19+on(r)*6,25+14*on(r),7*fi(r)];case"pair":return[26*on(r),21+5*fi(r),12*fi(r)];case"glide":return[22*on(r*.56),23+4*on(r),9*fi(r*.56)];case"chase":return[36*on(t*.7-e*.53),23+8*on(t*1.4-e*1.06),13*fi(t*.7-e*.53)];case"ring":return[25*fi(r),30+17*on(r),5*on(2*r)];case"spiral":return[24*fi(r),29+6*s+5*on(r),11*on(r)];case"sweep":return[32*on(t*.53)+s*11,14+15*fi(t*.53)**2+3*s,s*8+8*fi(t*.53)];case"sway":return[14*on(r),20+7*fi(2*r),8*fi(r)];case"coil":return[21*fi(r),25+13*on(2*r),12*on(r)];case"march":return[s*15+14*on(t*.4),18+2*on(r*2),s*4+6*fi(t*.4)]}}function P8(i,t){let e=new qt,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",o="#ffb638",a="#193459",l="#19cfc4",c="#ff6152",f={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:o,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),h=s("finch","heron"),p=s("beetle","dragonfly","bee","moth"),d=(v,...S)=>n.part("round",v,...S),g=(v,...S)=>n.bar(v,...S),x=v=>{let S=v.finish();S.castShadow=!1,e.add(S)},m=u?1.6:h?.85:0,y=u?3:h?2.8:1.8;if(d(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||h)&&g(f,[1,0,0],[y,m,0],.68),d(f,y,m,0,h?.92:1.27,h?.93:1.23,h?.91:1.33),t==="lion"&&d("#ff792d",2,1.53,0,1.51,2,1.92),u&&d(r,y+1,m-.34,0,.77,.51,.66),h&&g(o,[y+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&d(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){d("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let S=[v*.67,-.68,0],b=[v*.75-1,-3-on(v),on(v)],T=[v*.86,-6-1.6*fi(v),on(v)];g(r,S,b,.1),g(o,b,T,.09),d(o,...T,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])d(a,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(o,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let S=(11-v)*.09;d(v%3?f:o,-2-v*.84,on(v*.68),0,.86,S,S)}for(let v of[-1,1]){let S=v*(h?.74:1.09);if(d(a,y+.51,m+.23,S,.28,.31,.21),d(r,y+.62,m+.32,S*1.11,.085,.09,.09),u){n.part("cone",f,y,m+1,v*.8,.46,1.75,.5);for(let b of[-1,1])g(_(),[b*1.45,-.53,v*.65],[b*2.92,-1.94,v*.68],.32);t==="stag"&&Nl(n,v,y,m+.73,2.61,o,r)}t==="frog"&&d(f,-1.42,.08,1.71*v,1.2,.95,1.05),p&&g(o,[y,.75,v*.54],[y+1.73,2.33,v*1.55],.09),(s("carp","whale")||h)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:f),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function _(){return t==="wolf"?a:f}x(n);for(let v of[-1,1]){let S=new i,b=s("ray","bat","moth")?8:p||h?6.7:4;for(let T=0;T<4;T++){let A=1.85-T*1.18,w=b*(1-T*.12),E=t==="bat"?a:p?r:f,I=[A,.33,.47*v],H=[A-1.65,.2,.43*v],M=[A-(t==="dragonfly"?T:1.7),.53,w*v],P=[A-2.9,.12,(w-1.46)*v];S.tri(I,H,M,E),S.tri(H,P,M,T%2?o:r),S.bar(T%2?r:o,I,M,.075)}x(S)}return e}function O2(i,t,e){let n,s=[];function r(){if(s.length)for(let o of s[0].children)o.geometry.dispose();for(let o of s)i.remove(o);s=[],n=null}return(o,a,l,c)=>{let f=discovery(a),u=f?.site;if(!u||C8(l-a.x-u.x,c-a.y-u.z)>385){n&&r();return}let h=R8[f.formation];if(n!==f){r(),n=f;let p=P8(t,f.animal);for(let d=0;d<h;d++){let g=d?p.clone():p;g.scale.setScalar(1.38*(h===1?1.85:h===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[p,d]of s.entries()){let[g,x,m]=F2(f.formation,o,p,h),[y,,_]=F2(f.formation,o+.08,p,h),v=u.x+g,S=u.z+(a.name==="Heron Ring"?-76:76)+m;d.position.set(a.x+v,e(a,v,S)+x,a.y+S),d.rotation.set(.15*on(o+p),Math.atan2(m-_,y-g),.09*fi(o+p),"YXZ");let b=.23+.44*on(o*(f.animal==="whale"?1.21:3.67)+p);d.children[1].rotation.x=b,d.children[2].rotation.x=-b}}}var I8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},$e="#201d32",an="#fff1cb",Ar="#ffb436",{sin:Se,cos:An,hypot:cc,PI:ds}=Math;function Bn(i,t,e,n,s,r){let o;for(let[a,l,c,f,u,h]of e){let p=[];for(let d=0;d<n;d++){let g=2*ds*d/n,x=f*An(g),m=u*Se(g);p.push(t==="x"?[a,l+m,c+x]:t==="y"?[a+x,l,c+m]:[a+x,l+m,c])}if(o)for(let d=0;d<n;d++){let g=(d+1)%n,x=r&&Se((d+.5)*2*ds/n)<-.66?r:h||s;i.tri(o[d],p[d],p[g],x),i.tri(o[d],p[g],o[g],x)}o=p}}function fu(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var L8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function D8(i,t,e){let n=new qt,s=new i,r=[new i,new i],o=n.name=fu(t),[a,l,c]=L8[o],f=o==="Frost owl",u=o==="Petal fox",h=o==="Dusk wyvern",p=o==="Cloud ray",d=o==="Lantern koi",g=o==="Sun scarab",x=e==="ultra",m=e==="lite",y=(A,w,E,I,H,M,P)=>s.part("ball",A,w,E,I,H,M,P),_=(A,w,E,I)=>{for(let H=1;H<w.length;H++){let[M,P]=w[H-1],[D,z]=w[H];A.tri(M,P,D,E),A.tri(P,D,z,I)}},v=f||g?.78:1,S=p?.46:g?.73:1;Bn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*S],[-.45*v,.09,0,.66,.63*S],[.36,.09,0,.69,.71*S],[.97,.07,0,.49,.54*S],[1.28,.03,0,.06,.08]],m?6:10,a,c);let b=f?.69:1,T=p?.09:f?.62:.4;if((f||u||h)&&(y(a,b,T,0,.76,.71,.74),y(f?Ar:c,b+.61,T-.18,0,.36,.22,.32),f||y($e,b+.93,T-.11,0,.09,.08,.13)),g){y(Ar,.03,1.25,0,.57,.57,.57),y(c,.04,1.25,0,.49,.46,.59);for(let A=0;A<10;A++){let w=(I,H)=>[.03+H*An(I),1.25+H*Se(I),0],E=A*.2*ds;s.tri(w(E-.17,.49),w(E+.17,.49),w(E,.84),Ar)}}(p||h)&&_(s,Array.from({length:7},(A,w)=>{let E=-1-w*.61,I=.48*Se(w*.84),H=.21-.028*w;return[[E,I-H,0],[E,I+H,0]]}),a,l);for(let A of[-1,1]){let w=r[+(A>0)],E=A*(f||u||h?.48:.43),I=b+(f?.42:u||h?.38:-.12),H=f?.27:g?.13:.2;if(y(c,I,T,E,H*1.4,H*1.42,H),y($e,I+.06,T,E+A*.081,H,H*1.16,H*.81),y("#ffffff",I+.12,T+.073,E+A*(H*.66+.083),.062,.068,.059),u||f||h){let V=[b-(h?.93:.38),T+(u?1.24:.86),A*.76],N=[b+.32,T+.39,A*.18],k=[b+.24,T+.22,A*.69];s.tri(N,k,V,a),s.tri(k,V,[b-.61,T+.19,A*.16],l),s.tri([b+.32,T+.42,A*.29],[b+.27,T+.33,A*.59],[V[0]+.19,V[1]-.33,A*.63],c)}if(d||u){let V=Array.from({length:7},(N,k)=>{let R=Se(k*.61)*.74+k*.09,O=-.93-k*.38,U=A*(.16+k*.23),L=.07+Se(k*ds/6)*(u?.47:.68);return[[O,R+L,U],[O,R-L,U]]});_(s,V.slice(0,5),a,l),_(s,V.slice(4),c,l)}if(d||h||p)for(let V=0;V<(m?2:5);V++)y(V%2?Ar:c,.45-V*.29,.24,A*(.66-V*.04),.083,.113,.091);if(u)for(let V of[-.67,.51])y(a,V,-.41,A*.29,.22,.31,.21),y(an,V+.19,-.57,A*.29,.27,.16,.2);if(g)for(let V=0;V<3;V++){let N=.54-V*.46;s.tri([N,.1,A*.31],[N-.16,-.28,A*1.01],[N-.33,-.68,A*.68],Ar)}let M=p?3.65:d?1.89:u?1.92:2.78,P=g?.6:f?.88:d?.59:.78,D=m?5:x?13:8,z=(V,N)=>{let k=P*(.55+.68*Se(V*ds))*(1-V*V);return[(h?.84*Se(V*ds)-V:p?.55*Se(V*ds)-V*.49:u?-.74*V:-.41*V*V)+N*k,.13+.48*Se(V*ds)+.12*N+V*V*(p?.72:.16),A*(.29+M*V)]};for(let V=0;V<D;V++){let N=V/D,k=(V+1)/D,R=z(N,1),O=z(k,1),U=z(N,-1),L=z(k,-1),C=h?a:p||u||g?l:c;w.tri(R,O,U,C),w.tri(O,U,L,l);let B=z((k+N)/2,-1);B[0]-=(f?.78:p?.19:.58)*(.58+Se(ds*N)),B[2]+=A*(f?.57:.21),w.tri(U,L,B,h?a:V%2?c:l),m||w.tri(R,O,z(k,.78),c),(x||V===3)&&w.tri(z(N,.32),z(k,.09),z(N,-.41),Ar)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:p?1.14:u?1.07:.96,beat:g?11:u?6:p?1.9:h?2.7:4},n}function B2(i,t,e,n){let[s,r]=t.split(":"),o="#"+r,a=(...m)=>m.includes(s),l=new qt,c=new i,f=[new i,new i],u=(m,...y)=>c.part("ball",m,...y),h=(m,...y)=>c.part(n==="lite"?"ball":"round",m,...y),p=(...m)=>c.bar(...m);if(l.name=s,e){let m=a("ibis","crane","heron"),y=a("hornbill","macaw","puffin"),_=m?1.8:.69,v=a("glowmoth"),S=v?"#6fffe0":a("macaw","jay","roller")?"#1648a0":a("eagle","owl","pigeon")?an:$e;Bn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[_,.31,0,.17,.17]],10,o,an),h(o,_,.31,0,.39,.36,.35),v||u(y?Ar:m?"#e34928":$e,_+.44,.26,0,m||y?.57:.27,y?.29:.11,.15),u(a("macaw")?"#277fe6":o,-.96,0,0,.65,.13,.39);for(let b of[-1,1]){v&&p($e,[_,.48,0],[1.17,.97,.42*b],.027),u(an,_+.12,.39,.28*b,.21,.17,.09),u($e,_+.14,.39,.34*b,.106,.124,.083),u("#ffffff",_+.18,.43,.41*b,.039,.039,.03),m&&p($e,[-.44,0,.12*b],[-2.1,-.13,.13*b],.045);let T=f[+(b>0)],A=[.46,0,0],w=[-.75,0,0],E=[.25,.25,1.45*b],I=[-.94,.18,1.52*b],H=[-.5,.04,2.65*b];if(v){for(let M of[-1,1])T.part("round",S,M*.67,.05,b*1.16,.89,.13,M>0?1.39:1.07),T.part("ball","#155c80",M*.77,.07,b*1.58,.57,.16,.62),T.part("ball",an,M*.75,.08,b*1.55,.34,.18,.38);continue}T.tri(A,w,E,o),T.tri(w,I,E,a("macaw")?Ar:o),T.tri(E,I,H,S);for(let M=0;M<6;M++){let P=[-.16-M*.13,.21,b*1.38],D=[-.48-M*.24,.02,b*(2.84-M*.23)],z=[D[0]+.08,.12,D[2]-b*.32];T.tri(P,[P[0]+.29,.24,b*1.53],z,S),T.tri(P,z,D,M%2?S:o),T.tri(P,D,[z[0]-.31,.09,z[2]],S)}}l.scale.setScalar(a("condor","eagle","vulture")?1.33:a("robin","swallow","honeycreeper")?.64:.93)}else{let m=a("elephant","mammoth"),y=a("shellback","pangolin","monitor","tortoise","gecko"),_=a("sheep","alpaca","poodle"),v=a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),S=y?.42:v?1.93:1.29,b=S+(v?1.33:y?.14:.56),T=v?1.38:1.14,A=a("sunhare","snowhare","redpanda")?.63:m?1.52:a("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:a("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(A);let w=a("panda","fox","raccoon","horse","yak")?$e:o,E=a("deer","gazelle","elk","fox","cat","coyote"),I=v||a("goat","ibex","longhorn","sheep","bison","yak","muskox"),H=y?.76:1,M=y?.45:m||_?1.03:E?.66:.83,P=E||a("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),D=E?.635:.79;Bn(c,"x",[[-1.48,S,0,.01,.02],[-1.32,S+.02,0,D*.64,M*.68],[-.99,S+.05,0,D*.94,M],[-.61,S+.05,0,D*.98,M*.9],[-.28,S+.06,0,D*.91,M*.82],[.26,S-.02,0,D,M*.98],[.73,S,0,D,M*1.05],[1.13,S,0,D*.76,M*.78],[1.37,S,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,o,P?an:null),y||Bn(c,"y",[[.69,S-M*.38,0,.58,D*.79],[.77,S+.22,0,.66,D*.91],[T-.39,S+(b-S)*.49,0,v?.51:.52,.43],[T-.22,b-.12,0,.4,.4],[T,b+.21,0,.29,.3]],10,o);let z=a("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),V=I?.34:a("cat","hare","snowhare","sunhare")?.19:.24;Bn(c,"x",[[T-.63,b,0,.025,.025],[T-.48,b+.03,0,.44,.47*H],[T-.22,b+.04,0,.62,.63*H],[T+.13,b+.02,0,.67,.68*H],[T+.37,b-.01,0,.61,.58*H],[T+.54,b-.11,0,.5,.43*H],[T+.72,b-V+.015,0,.35,.27],[T+.92,b-V,0,.26,.19,P?an:o],[T+1,b-V,0,.02,.02,P?an:o]],n==="lite"?8:n==="ultra"?16:12,o,P?an:null),m||h($e,T+.94,b-V+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let O of[-1,1]){let U=f[+(N*O>0)],L=O*(y?1.02:.82),C=N*(y?.66:.39),B=y?.15:m?.32:v?.13:.2,W=m||y?.22:1,Y=($,F,X,Q)=>[L+$*W,S*F,C,X*B,X*B*.87,Q],J=I&&!y?an:w;Bn(U,"y",[Y(0,1.19,1.06),Y(O<0?-.06:0,.98,v?2.6:1.65),Y(O<0?.08:-.08,.74,v?2.08:1.48),Y(O<0?.12:-.06,.62,1.5),Y(O<0?-.18:.03,.44,1.02),Y(O<0?-.16:.02,.37,1.14,w),Y(-.06,.21,.77,J),Y(-.06,.14,.9,J),[L+.04,.16,C,m?.34:.19,m?.34:.15,$e],[L+.06,.02,C,m?.35:.22,m?.34:.17,$e],[L+.06,.015,C,.01,.01,$e]],7,o)}a("raccoon","panda","badger")&&u($e,T+.27,b+.09,N*.49,.31,.26,.18);let k=a("fox","cat","lion","monitor","gecko")?"#ee9d2e":a("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",R=z?1.31:I?.82:1;if(h($e,T+.43,b+.11,N*.52,.181*R,.223*R,.148),c.tri([T+.57,b+.23,N*.56],[T+.39,b+.31,N*.601],[T+.13,b+.39,N*.665],$e),c.tri([T+.31,b+.16,N*.651],[T+.41,b+.32,N*.598],[T+.13,b+.39,N*.665],$e),h(k,T+.49,b+.08,N*.599,.143*R,.168*R,.094),u($e,T+.51,b+.12,N*.633,.095*R,.12*R,.083),u("#ffffff",T+.568,b+.183,N*.698,.062,.062,.046),u("#fff4bd",T+.45,b-.003,N*.688,.037,.035,.024),z&&(u("#ed9e83",T+.21,b-.132,N*.639,.13,.068,.049),c.tri([T+.64,b-.25,N*.46],[T+.85,b-.25,N*.33],[T+.6,b-.186,N*.48],$e)),I&&!y){let O=[T-.37,b-.01,N*.54];for(let U=0;U<(n==="ultra"?7:4);U++){let L=O[0]-.15*U,C=b-U*(b-S)*.19;c.tri([L,C+.21,N*.22],[L+.12,C-.26,N*.27],[L-.46,C-.36,N*.22],a("horse","donkey")?$e:o)}}if(!y&&!m&&(u(an,T+.39,b-.112,N*.504,.224,.115,.122),c.tri([T+.65,b-.095,N*.525],[T+.12,b-.01,N*.627],[T+.26,b-.21,N*.638],an)),m)u(o,.78,b,N*.62,.52,.75,.34),p(an,[1.48,b-.28,N*.41],[2.38,b-.64,N*.52],.12),p(an,[2.38,b-.64,N*.52],[2.67,b-.36,N*.56],.08);else if(!y)if(a("panda","redpanda","bear"))h(w,T-.17,b+.55,N*.48,.243,.294,.255),u("#945453",T-.01,b+.59,N*.55,.109,.179,.166);else if(a("deer","gazelle","elk","llama","alpaca")){let O=[T-.49,b+.84,N*1.05],U=[T-.19,b+.36,N*.29],L=[T-.15,b+.38,N*.88],C=[T-.26,b+.77,N*.63],B=[T-.54,b+.54,N*.66];c.tri(U,L,C,o),c.tri(L,C,O,o),c.tri(B,O,L,o),c.tri(B,C,O,o),c.tri([T-.14,b+.44,N*.53],[T-.15,b+.45,N*.79],[T-.38,b+.762,N*.959],"#e99583")}else if(a("fox","cat","dog","coyote","horse","donkey","hare")){let O=a("hare")?1.25:a("donkey")?.86:.62,U=[T-.19,b+.38+O*.89,N*.56],L=[T+.1,b+.46,N*.18],C=[T+.05,b+.37,N*.61],B=[T-.38,b+.36,N*.37];c.tri(L,C,U,o),c.tri(C,B,U,w),c.tri(B,L,U,o),c.tri([T+.11,b+.52,N*.27],[T+.09,b+.47,N*.54],[T-.098,b+.38+O*.69,N*.515],"#ee927e")}else u(w,T-.23,b+.48,N*.42,.24,.25,.23);if(a("deer","elk")?Nl(c,N,T,b+.4,a("elk")?1.3:1,"#92613b",an):a("longhorn","yak","muskox","bison")?zl(c,N,T,b+.28,!1,an,$e):a("goat","ibex","gazelle")&&p(an,[T,b+.26,N*.36],[T-.38,b+1.38,N*.67],.12),a("gazelle","deer","longhorn","gecko","monitor","boar"))for(let O=0;O<9;O++){let U=O%2?.43:.19;u(an,O*.205-1.02,S+M*U,N*D*(.966-.43*U*U),.115,.079,.05)}}if(m&&(p(o,[1.7,b,0],[2,.36,0],.25),p(o,[2,.36,0],[2.49,.47,0],.19)),a("deer","elk","gazelle")&&Bn(c,"x",[[-1.08,S+.34,0,.19,.22],[-1.49,S+.16,0,.24,.18],[-1.66,S-.21,0,.01,.01]],8,o,an),a("sunhare","snowhare")){for(let N of[-1,1])u(o,T-.13,b+.97,N*.38,.25,.86,.24),u("#fba083",T+.02,b+1,N*.38,.14,.69,.15);u(an,-1.39,S+.27,0,.49,.51,.49)}if(a("pangolin")){for(let N=-3;N<=3;N++)for(let k of[-1,0,1])c.part("cone",N%2?"#945939":"#d89349",N*.38,S+.77-k*k*.28,k*.51,.42,.82,.46);p(o,[-1,S,0],[-2.8,.38,0],.39)}if(a("glowmoth"))for(let N of[-1,1])u("#30cfbe",.22,.39,N*.87,.93,.19,.89),u("#fff68c",.28,.53,N*1.09,.34,.1,.35),p($e,[.83,.53,0],[1.44,1.13,.45*N],.05);if(a("redpanda")){for(let N of[-1,1])u(an,T+.21,b+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)u(N%2?an:o,-1.34-N*.27,S+.13*N,0,.39,.37,.37)}if(a("shellback")){u("#008377",-.15,S+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)c.part("cone","#ffb47d",N*.5,S+1.29,0,.23,.81,.27)}if(_)for(let N=-1;N<=1;N++)u(o,N*.69,S+.43,0,.74,.76,.91);if(a("panda")){for(let N of[-1,1])for(let k of[-1,1])u($e,.78*k,S*.73,N*.47,.39,.51,.36);Bn(c,"x",[[.34,S,0,.823,.86],[.63,S,0,.84,.93],[.94,S,0,.8,.85]],10,$e)}if(a("camel","bison","yak","muskox")&&u(o,a("camel")?-.2:.58,S+.59,0,.82,.83,.74),a("lion")){h("#84391f",.72,b,0,.51,.99,.99);for(let N=0;N<12;N++){let k=N*ds/6;c.tri([1,b+.61*An(k-.42),.61*Se(k-.42)],[1,b+.61*An(k+.42),.61*Se(k+.42)],[.48,b+1.28*An(k),1.28*Se(k)],N%2?"#c25a24":"#89341e")}}if(a("tortoise")){h("#754123",-.17,S+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let k=-1;k<=1;k++)u("#cc943d",k*.61-.19,S+.67-.15*k*k,N*.46,.36,.18,.32)}if(a("horse","donkey")&&p($e,[.24,S+.55,0],[1,b+.36,0],.28),a("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=y?.22:a("horse","donkey")?.54:S+1.02,k=[];for(let R=0;R<8;R++){let O=a("raccoon")&&R%2?$e:a("fox")&&R>3?an:a("horse","donkey")?w:o,U=a("fox","raccoon")?.21+.21*Se(R*.6):.19,L=R===7?.012:R===6?.12:U;k.push([-1.18-R*.23,S+(N-S)*R/7-.31*Se(R*.5),.17*Se(R*.7),L,L,O])}Bn(c,"x",k,8,o)}}l.add(c.finish(),f[0].finish(),f[1].finish());let d=l.children[0].material.clone();for(let m of l.children)m.material=d;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let y=m*.41;g.tri([y-.13,.12,0],[y+.13,.12,0],[y-.35,.48+.17*An(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",y-.35,.5+.17*An(m*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:a("monitor","tortoise","gecko")?.81:a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(x),l.userData.base=l.scale.x,l}function V2(i,t,e,n){let s,r=[],o,a=[],l,c,f;function u(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let m of x.children)m.geometry.dispose()}if(s=g,o=null,a=[],r=g?I8[g.fauna||g.culture].split(" ").map((x,m)=>B2(i,x,m===2,f)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let y=B2(i,x,x.startsWith("glowmoth"),f);y.userData.base*=m,r.push(y)}}g&&r.push(D8(i,g,f));for(let x of r)x.visible=!1,t.add(x)}function h(g,x,m){l=x,c=m;let y=Math.round(x/384)*384,_=Math.round(m/384)*384,v=155,S=!1;for(let w of g.districts){let E=cc(x-w.x,m-w.z);E<v&&(y=w.x,_=w.z,v=E,S=w.kind==="town")}if(!S&&v===155&&(cc(y-x,_-m)>155||g.sites.some(w=>cc(y-w.x,_-w.z)<305))){o="empty",a=[];return}let b=y+","+_;if(b===o)return;o=b,a=[];let T=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[E,I]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let H=y+E*w,M=_+I;if(coastDistance(g,H,M)<10||T.some(([D,z,V])=>(D-H)**2+(z-M)**2<(V+5.5)**2))continue;let P=e(g,H,M);if(!(Math.abs(P-e(g,H+3,M+3))>1.7||Math.abs(P-e(g,H-3,M-3))>1.7)){a[+(w>0)]=[H,M];break}}a[2]=[y,_,S];let A=g.name.endsWith(" Ring");a[5]=A?[4,g.name==="Heron Ring"?-112:112]:[y,_+(S?31:0)];for(let[w,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=y+w,H=_+E;if(!(coastDistance(g,I,H)<17||T.some(([M,P,D])=>cc(M-I,P-H)<D+10))&&!(Math.abs(e(g,I+5,H)-e(g,I-5,H))>3)){a[3]=[I,H],a[4]=[I+4,H+2];break}}}let p=0,d;return(g,x,m,y,_=tc,v="balanced")=>{p+=Math.min(.25,Math.max(0,g-(d??g)))*_.speed,d=g;let S=p,b=x?.culture?x:null;if((b!==s||v!==f)&&(f=v,u(b)),!b)return;let T=m-b.x,A=y-b.y;(!o||cc(l-T,c-A)>12)&&h(b,T,A);for(let w=0;w<r.length;w++){let E=r[w],I=a[w];if(E.visible=!!I,!I)continue;let[H,M]=I,[P,D,z,V]=E.children;if(w===5){let C=S*.55,B=H+2.6*An(C),W=M+8*Se(C),Y=Se(E.userData.beat*S),J=e(b,B,W)+7.65+1.09*Se(2*C)+.16*Y;E.position.set(b.x+B,J,b.y+W),E.rotation.set(.19*An(C),Math.atan2(-8*An(C),-2.6*Se(C)),-.095*Se(2*C),"YXZ");let $=Y*(.31+.24*An(1.6*S))-.18;D.rotation.x=$,z.rotation.x=-$,E.scale.setScalar(E.userData.base*(1+.1*_.play));continue}let{dark:N,magic:k,play:R,power:O}=_,U=.5+.5*Se(2*S+w),L=P.material;if(L.color.setRGB(1,1,1).lerp(_.stone,O*.61),L.emissive&&L.emissive.copy(_.glow).multiplyScalar((.018+.058*U)*O),V.visible=O>.07,V.scale.setScalar(O*(.86+.17*U)),V.material.emissive&&V.material.emissive.copy(_.glow).multiplyScalar(.46+.54*U),E.scale.set(1+R*.21,1+N*.41+R*.12*Se(S*6),1+R*.21).multiplyScalar(E.userData.base),w===2||E.name==="glowmoth"){let C=S*.38+b.id+w,B=w>2?4:I[2]?6:22,W=H+B*Se(C),Y=M+(w>2?4:22)*An(C);E.position.set(b.x+W,e(b,W,Y)+(w>2?4:I[2]?10:32)+2*Se(2*C),b.y+Y),E.rotation.set(.16,Math.atan2(22*Se(C),B*An(C)),.04*An(C),"YXZ"),D.rotation.x=Se(7*S)*(.44+.29*An(C*3)),z.rotation.x=-D.rotation.x}else{let C=S*(w?.53:.42)+(w>2?w*.3:w*ds)+b.id*.5,B=H+1.84*Se(C),W=M+2.53*An(C),Y=Se(S*(w?6:5)+w);E.position.set(b.x+B,e(b,B,W),b.y+W),E.rotation.y=Math.atan2(2.53*Se(C),1.84*An(C)),E.position.y+=k*(.46+.42*Se(S*3+w))+R*Math.abs(Y)*.74,P.position.y=.056*Y*Y,P.rotation.z=.047*Se(2*C),D.position.x=.18*Y,z.position.x=-D.position.x,D.position.y=.13*Math.max(0,An(S*(w?6:5)+w)),z.position.y=.13*Math.max(0,-An(S*(w?6:5)+w))}}}}var{sin:xe,cos:Ts,PI:G2,hypot:ga,atan2:hu}=Math,tn="#ffbd35",Qn="#fff5cb",hi="#132039",oo="#83ffed",H2="#a52e46",uu={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function i1(i){return Object.keys(uu).find(t=>uu[t].includes(i.id))}var k8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function U8(i,t){let e=[];for(let[n,s]of Object.entries(k8))for(let r of s){let o=i[r];for(let a=0;a<100;a++){let l=(25+a*37)%100,[c,f]=o.points[l],u=ga(c,f),h=n==="mermaid"?195:390,p=o.x+c*(1+h/u),d=o.y+f*(1+h/u);if(!(t(p,d).offshore<h*.81||e.some(g=>ga(g.x-p,g.z-d)<900))){e.push({id:r,x:p,z:d,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function ps(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function N8(i,t,e){let n=new qt,s=new i,r=(a,...l)=>s.part("round",a,...l),o=[];if(t==="mermaid"){let a=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(a,0,5.44,-.62,1.49,1.96,1.14);for(let h=0;h<5;h++)r(a,1.12+h*.33,5.28-h*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(a,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",tn,0,6.63,0,1.28,.22,1.2);for(let h of[-1,1])r(hi,h*.44,5.97,1.21,.16,.232,.093),r(Qn,h*.42,6.07,1.28,.061,.061,.05),s.part("cone",tn,h*.73,7.2,.57,.21,1.13,.23),s.bar(c,[h*.78,4.7,0],[h*1.43,3.42,.21],.31),s.bar(l,[h*1.43,3.42,.21],[h*1.56,2,.74],.24),r(oo,h*.99,5.54,.9,.13,.3,.13);for(let h=-2;h<=2;h++)r(tn,h*.35,4.21+.11*Math.abs(h),.84,.14,.14,.14);s.part("ball",oo,0,7.34,.84,.35,.79,.26);for(let h=0;h<7;h++)r(h%2?c:"#36bfc7",-.32*h,2.26-.22*h,.64+h*.68,1.21-h*.12,.81-h*.06,1.04);let f=new i;for(let h of[-1,1])f.tri([-.46,0,0],[h*2.21,1,2.25],[.53,0,.33],oo);let u=ps(n,f);u.position.set(-1.94,1,4.6),o.push(h=>u.rotation.x=xe(h*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let a of[-1,1]){r(tn,a*4,7.7,8.64,2.35,2.57,1.33),r(hi,a*4,7.7,9.81,.83,1.93,.61),r(Qn,a*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",a*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",H2,a*5,16,0,3,11,3)}for(let a=0;a<8;a++){let l=new i,c=a*G2/4,f=[0,-4,0];for(let h=1;h<=10;h++){let p=[0,-4+h*2.6,10*xe(h*.33)];l.bar(h%2?H2:"#882957",f,p,3.4-.3*h),l.part("ball","#fa926c",0,p[1],p[2]-3.4+.3*h,1.45-.103*h,1.3-.08*h,.55),f=p}let u=ps(n,l);u.position.set(xe(c)*12,-2,Ts(c)*12),o.push(h=>u.rotation.set(.23*xe(.71*h+a),c,.32*Ts(.88*h+a),"YXZ"))}}else if(t==="serpent"){for(let a=0;a<20;a++){let l=new i,c=5.2-a*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",oo,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",tn,0,c+.9,0,c*.4,4,c*.35);let f=ps(n,l);o.push(u=>f.position.set(4*xe(u+a*.5),13*Math.exp(-a*.3)+4.5*xe(u*1.4+a*.61),17-a*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let a of[-1,1]){s.bar(Qn,[a*3,3,-1],[a*6,11,-7],1.12),r(tn,a*4.1,2.24,4.48,1.7,1.4,1.2),r(hi,a*4.2,2.2,5.47,.56,1,.53),r(Qn,a*4.23,2.56,5.96,.26,.32,.19),s.bar(tn,[a*3,-1,9],[a*12,-3,14],.39),s.bar(tn,[a*12,-3,14],[a*16,0,11],.24);for(let l=0;l<5;l++)s.tri([a*4,2-l,3],[a*4,4-l,-3],[a*(11-l*.4),6-l*2,-5],l%2?oo:"#0897a5");for(let l=0;l<4;l++)s.part("cone",Qn,a*4,-3,l*2,.81,3,.78)}o.push(a=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let a of[-1,1]){r(tn,6*a,4,34,1.55,1.68,1.25),r(hi,6.5*a,4,34.4,1.03,1.39,1.12),r(Qn,7*a,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",a*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",a*23,0,16-34*l,15,2.34,7,a*.48)}for(let a=0;a<5;a++){let l=xe(a*3)*11,c=Ts(a*1.4)*11,f=22+xe(a)*4;s.bar("#815034",[l,12,c],[l+2,f,c],.83);for(let u=0;u<8;u++)s.tri([l+2,f,c],[l+2+7*Ts(u*.79),f-1,c+7*xe(u*.79)],[l+2+3*Ts(u*.79+.5),f+2,c+3*xe(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let a=t==="whale",l=a?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,a?3.24:7,-3],[0,1.62,-6],l);let c=new i,f=new i;for(let h of[-1,1]){if(s.tri([h*2,0,3],[h*(a?9:6),-.95,-4],[h*2,-1,-3],l),r(a?oo:tn,2.27*h,.23,6.39,.49,.55,.55),r(hi,2.4*h,.26,6.47,.41,.45,.46),r(Qn,2.66*h,.43,6.73,.115,.14,.13),a)for(let p=0;p<7;p++){let d=4-p*1.48,g=1.22+.42*xe(p*1.35),x=3.3*Math.sqrt(1-(d/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",h*x,g,d,.14,.24,.46)}if(c.tri([0,0,1],a?[h*6,0,-3]:[0,h*5,-3],[0,0,-2],l),!a)for(let p=0;p<3;p++)s.bar(hi,[h*3.09,.77,p*.6+1],[h*3,-.76,p*.6+1.3],.095);if(a)for(let p=0;p<11;p++)f.part("ball","#c1faff",h*.025*p*p,1.3*p-.087*p*p,xe(p)*.49,.19+p*.026,.53,.22+p*.04)}let u=ps(n,c);if(u.position.z=-12,o.push(h=>{a?u.rotation.x=.5*xe(h):u.rotation.y=.74*xe(h*2.53)}),a){let h=ps(n,f);h.position.set(0,2.55,3),o.push(p=>h.scale.setScalar(Math.max(.001,1.74*xe(p*.79)-.72))),n.scale.setScalar(2.17)}}return ps(n,s),n.userData.tick=a=>{for(let l of o)l(a)},n}function z8(i,t){let e=new qt,n=new i,s=t==="dragon",r=t==="griffin",o=t==="unicorn",a=s?"#a53243":r?"#cb712e":"#fff6dd",l=o?"#ab76e1":s?tn:Qn,c=(d,...g)=>n.part("round",d,...g),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(Bn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,a,f),Bn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,a),Bn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,o?"#f7d5cc":a],[0,2.25,5.31,.62,.5,o?"#efb7bd":a],[0,2.25,5.47,.05,.03,o?"#efb7bd":a]],14,r?Qn:a),r&&(n.part("ball",tn,0,2.57,4.61,.89,.7,1.17),n.part("cone",tn,0,2.19,5.21,.38,1.22,.43)),o){let d=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);d.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?Qn:g%4===2?"#e68532":tn])}Bn(n,"y",d,8,tn);for(let g of[-1,1])for(let x=0;x<6;x++){let m=3.88-x*.44,y=2.5-x*.364,_=g*(.66-.035*x);Bn(n,"z",[[0,m-.23,y+.43,.45,.38],[_,m,y,.54,.51],[_*1.36,m-.15,y-.55,.51,.45],[_*1.25,m-.57,y-1.05,.42,.34],[_*.91,m-1.06,y-1.33,.26,.26],[_*.89,m-1.4,y-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!o)for(let d=0;d<6;d++){let g=3.88-d*.58,x=2.56-d*.39,m=o?["#9f6eff","#44b9ed","#f692bb"][d%3]:s?tn:Qn;for(let y of[-1,1]){let _=[0,g,x],v=[y*.9,g-.42,x-.12],S=[y*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(_,v,S,m),n.tri(v,S,[y*.57,g-1,x+.13],o?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let d of[-1,1]){if(c(hi,d*.95,3.1,3.83,.26,.37,.29),c(o?"#2094be":tn,d*1.03,3.04,3.93,.194,.272,.211),c(hi,d*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",d*1.137,3.22,4.103,.079,.093,.073),n.tri([d*.67,3.39,4.28],[d*1.21,3.41,3.61],[d*1.36,s?3.88:3.59,3.4],hi),!r){c(hi,d*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?tn:oo,d*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){zl(n,d,0,0,!0,Qn,tn);for(let g=0;g<4;g++)n.tri([d*.93,3-g*.36,2.94],[d*.83,3.56-g*.36,2.16],[d*2.43,3.94-g*.69,1.48],g%2?tn:"#e55736")}Bn(n,"y",[[d*.67,3.49,2.64,.4,.45],[d*.72,4,2.68,.39,.29],[d*.88,4.64,2.61,.22,.21],[d*.99,4.98,2.58,.01,.01]],8,s?Qn:a),n.tri([d*.56,3.94,2.98],[d*.94,3.93,2.97],[d*.942,4.78,2.75],s?hi:"#ef9a90");for(let g=0;g<2;g++){let x=new i,m=s?hi:tn;Bn(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,a);let y=ps(e,x);y.position.set(d*.84,-.4,g?1.94:-1.96),u.push(_=>y.rotation.x=o?d*(g?1:-1)*.36*xe(_*3):.91+.12*xe(_*2+g))}if(!o){let g=new i;for(let m=0;m<9;m++){let y=T=>[d*(4+7*xe(T*.26)),1.52*xe(T*.48),3-T*.95],_=T=>[0,0,1.6-.42*T],v=y(m),S=y(m+1);g.tri(_(m),v,_(m+1),a),g.tri(_(m+1),v,S,s?"#da5242":"#90432c"),g.tri(v,[v[0]+d*1.22,v[1]-.15,v[2]-1.17],S,r?Qn:tn);let b=[d*3.96,.49,1.17];if(r){let T=[v[0]+d*.91,v[1]-.02,v[2]-.74];g.tri(b,v,T,"#e59a46"),g.tri(b,T,S,m%2?Qn:"#ffd99a")}else g.tri(_(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],_(m+1),"#ee6d35");m%2===0&&g.bar(s?hi:tn,_(m),v,.094)}let x=ps(e,g);x.position.y=.84,u.push(m=>x.rotation.z=d*(.22+.6*xe(m*(s?1.8:2.7))))}}let h=new i;if(o)for(let d=-1;d<=1;d++){let g=.41*d;Bn(h,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][d+1])}else for(let d=0;d<(s?12:6);d++){let g=.85-d*(s?.052:.09);h.part("ball",o?["#9f6eff","#44b9ed","#f692bb"][d%3]:a,0,o?-d*.51:.19*d,-d*(o?.27:.78),g,g,.98),s&&h.part("cone",tn,0,.19*d+g,-d*.78,.47,1.42,.47)}let p=ps(e,h);return p.position.z=-2.46,ps(e,n),e.userData.tick=d=>{p.rotation.y=.36*xe(d*1.86);for(let g of u)g(d)},e}function F8(i,t){let e=[];for(let s=0;s<14;s++){let r=new qt;for(let o of[-1,1]){let a=new t;a.tri([0,0,.41],[o*1.39,.16,.22],[0,0,-.63],s%3?hi:Qn),a.tri([0,0,-.63],[o*1.39,.16,.22],[o*2.2,0,-.6],hi),ps(r,a)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,o,a)=>{let l=(s+n)/34,c=Math.floor(l),f=l-c,u=xe(c*517+n)*G2,h=Ts(u),p=xe(u),d=7+Math.floor(8*(.5+.499*xe(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<d&&f<.39,!x.visible)continue;let m=(f-.19)*1570-6*g,y=(g%2?1:-1)*(3+g*3)+xe(c+n)*60;x.position.set(r+h*m-p*y,o+36+xe(g*4.2)*6+1.37*xe(s+g),a+p*m+h*y),x.rotation.y=hu(h,p),x.children[0].rotation.z=.66*xe(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function W2(i,t,e,n,s){let r=U8(n,s),o=F8(i,t),a=new Map;function l(p,d=0){let g=p==="mermaid"?p+d:p;if(!a.has(g)){let m=p in uu?z8(t,p):N8(t,p,d);i.add(m),a.set(g,m)}let x=a.get(g);return x.visible=!0,x}let c,f;function u(p,d){let g=Math.floor(p/1500),x=Math.floor(d/1500),m=Math.imul(g,73856093)^Math.imul(x,19349663);if(m!==c){c=m,f=null;let y=Math.abs(Math.sin(m*1e-4)*12345)%1,_=g*1500+750,v=x*1500+750;y<.36&&s(_,v).offshore>480&&!r.some(S=>ga(_-S.x,v-S.z)<1100)&&(f={kind:y<.16?"shark":y<.26?"whale":y<.3?"kraken":y<.34?"serpent":"isleback",x:_,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(y=>ga(y.x-p,y.z-d)<580)||f}function h(p,d,g,x,m){o(p,g,x,m);for(let A of a.values())A.visible=!1;if(d?.culture){let A=i1(d);if(!A)return;let w=d.sites.find(k=>k.kind==="town"&&ga(k.x+d.x-g,k.z+d.y-m)<252);if(!w)return;let E=l(A),I=A==="unicorn",H=A==="dragon",M=p*(I?.39:H?.18:.26)+(I?-.71:d.id*.07),P=I?3.2:H?64:52,D=I?9:38,z=w.x+P*xe(M),V=w.z+(I?20:-22)+D*Ts(M),N=I?1.04:H?2.37:1.74;E.scale.setScalar(N),E.position.set(d.x+z,e(d,z,V)+(I?3.87:H?58+6*xe(M*2):49+4*xe(M*2)),d.y+V),E.rotation.set(0,hu(P*Ts(M),-D*xe(M)),I?0:-.2,"YXZ"),E.userData.tick(p);return}if(d)return;let y=u(g,m);if(!y)return;let _=ga(y.x-g,y.z-m);if(_>560)return;let{kind:v,size:S}=y,b=l(v,y.id),T=p*(v==="shark"?.34:.13);if(v==="mermaid")b.position.set(y.x,.19*xe(p*1.72),y.z),b.rotation.y=.25*xe(p*.71);else{let A=v==="shark"||v==="whale"||v==="serpent";b.scale.setScalar(S*(v==="whale"?2.17:1));let w=A?31*xe(T):0,E=A?12*Ts(T):0;b.position.set(y.x+w,(v==="shark"?-1.45:0)+S*.92*xe(p*1.14)-Math.max(0,_-410)*.35,y.z+E),b.rotation.y=A?hu(31*Ts(T),-12*xe(T)):.29*xe(p*.44)}b.userData.tick(p)}return h.sites=r,h}var{sin:zi,cos:ms,hypot:O8,PI:X2}=Math;function q2(i,t,e){function n(y){let _=new t,v=y?"#172238":"#407599",S="#e1fdff";_.part("round",v,0,0,0,1.12,1,3),_.part("round",S,0,-.41,.55,.92,.67,2.43),y||_.part("ball",v,0,-.17,2.99,.49,.29,.86),_.part("ball",v,0,0,-2.47,.59,.48,1.85),_.tri([0,.9,.55],[0,y?3:1.87,-1.14],[0,.71,-1.28],v);for(let b of[-1,1])_.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],v),_.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],v),_.part("ball",y?S:"#142336",b*.87,.16,1.77,.105,y?.27:.09,y?.53:.13);return _.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let y of[-1,1])r.tri([0,0,.45],[y*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,y*.43,-1.41],[0,0,-1.19],"#ffb548");let o=r.finish(),a=Array.from({length:8},()=>o.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let y of[-1,1]){for(let _=-1;_<=1;_++)l.bar("#cd361c",[y*.42,.34,_*.24],[y*1.22,0,_*.53],.094);l.part("ball","#ff7431",y*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",y*.25,.74,.31,.11,.15,.11)}let c=l.finish();function f(y){let _=new qt,v=["#ff9930","#66edf7","#36253c"][y];for(let S of[-1,1]){let b=new t,T=[.66,.98,1.67][y];b.tri([0,0,.34],[S*T,0,.64],[S*T*.7,0,-.22],v),b.tri([0,0,.36],[S*T*.71,0,-.22],[0,0,-.62],v),b.tri([0,0,.34],[S*T,0,.64],[S*T*.92,0,.83],y===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,y===1?.81:.44),_.add(b.finish())}return _}let u=[f(0),f(1),f(2)],h=[...s,...a,c,...u];for(let y of h)i.add(y),y.visible=!1;let p,d,g,x,m;return(y,_,v,S,b,T,A)=>{for(let N of h)N.visible=!1;if(_?.type==="ridge")return;let w=O8(v-p,S-d);if((_!==g||p===void 0||w>(_?48:168))&&(m=y,p=v,d=S,g=_,x=T),!_){if(A<220)return;let N=7*Math.max(0,1-(y-m)*2,((w||0)-96)/60),k=ms(p*8e-4+d*4e-4)>.32;for(let[R,O]of a.entries()){let U=(y+p*.003+d*.005+100)%8.3-R*.107;if(U>1.28||U<0)continue;let L=23+9*U+R*.8,C=9+6*zi(R*2.3),B=9.6*U*(1.28-U)-.37-N;O.visible=B>-.64,O.position.set(p+L*ms(x)-C*zi(x),B,d+L*zi(x)+C*ms(x)),O.rotation.set(-Math.atan2(9.6*(1.28-2*U),9),X2/2-x,0,"YXZ")}for(let R=0;R<3;R++){if(R===2?!k:R<2&&k)continue;let O=s[R],U=y*(R===2?.64:1.34)+R*.49,L=34+25*zi(U*.51)+R*5,C=18*ms(U*.51)-R*7,B=zi(U)*(R===2?2.7:3.64)-N;B<-.95||(O.position.set(p+L*ms(x)-C*zi(x),B,d+L*zi(x)+C*ms(x)),O.rotation.set(-.55*ms(U),X2/2-x+Math.atan2(18*zi(U*.51),25*ms(U*.51)),0,"YXZ"),O.visible=!0)}return}let E=p-_.x,I=d-_.y;if(coastDistance(_,E,I)<36){let N=E+5*ms(y*.81),k=I+5*zi(y*.63);coastDistance(_,N,k)>2&&!quay(_,N,k)&&!_.cold&&(c.visible=!0,c.position.set(_.x+N,e(_,N,k),_.y+k));return}if(_.cold)return;let M=b>.47?2:_.wet?1:0,P=y*(M===2?1.28:.71),D=u[M],z=E+10*zi(P),V=I+7*ms(P*.71);D.position.set(_.x+z,e(_,z,V)+(M===2?11:2.5)+zi(P*2),_.y+V),D.visible=!0,D.rotation.y=Math.atan2(10*ms(P),-4.97*zi(P*.71)),D.children[0].rotation.z=.83*zi(y*(M===1?36:13)),D.children[1].rotation.z=-D.children[0].rotation.z}}function j2(i,t,e,n,s,r,o,a){let{x:l,z:c}=e,f=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),h=["han","edo"].includes(t.culture),p=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[d,g,x,m,y]=hs(t),_="#ffbd40",v="#774434",S="#384157",b=(D,z)=>n(l+D,c+z),T=(D,z,V,N,k,R,O)=>i.part("box",D,l+z,V,c+N,k,R,O),A=(D,z,V)=>i.blocks.push([l+D,c+z,V]),w=(D,z,V,N,k,R)=>i.part("cylinder",D,l+z,V,c+N,k,R,k);function E(D,z,V){w(v,D,z+5,V,.28,12),i.tri([l+D,z+11,c+V],[l+D+11,z+9,c+V+2],[l+D,z+5,c+V],"#e43528")}if(e.kind==="port"){o(i,t,l,c,n,s,r),r&&a(i,l,c,n,t);let D=e.shore-c,z=e.sign;T(v,0,1.85,D+26*z,14,1,100);for(let V=-24;V<76;V+=2){let N=D+z*V;if(r&&T(V%4?"#ba814c":"#cf9359",0,2.39,N+1*z,14,.12,1.92),V%12===0)for(let k of[-1,1])w(v,6.8*k,0,N,.73,8),r&&w("#f7d392",6.8*k,3.4,N,.81,.72)}for(let V of[-1,1]){let N=V*24,k=z*86,R=b(N,k);ci(i,t,l+N,R,c+k,-V*Math.PI/2,1.08,r,!1,"shed"),A(N,k,12);for(let O=0;O<4;O++){let U=V*(12+5*(O%2)),L=(101+5*Math.floor(O/2))*z;T("#ce8842",U,b(U,L)+1.8,L,4,4,4),T(v,U,b(U,L)+2,L,4.2,.5,4.2)}E(V*6,4,D+z*72)}return}if(e.kind==="farm"){let D=b(0,-45);if(ci(i,t,l,D,c-45,0,1.36,r,!1,"shed"),A(0,-45,17),t.alien){for(let z of[-39,39])for(let V of[-9,26])ci(i,t,l+z,b(z,V),c+V,-Math.sign(z)*Math.PI/2,.92,r,!1,"shed"),A(z,V,11);return}for(let z of[-1,1]){for(let V=0;V<5;V++){let N=z*(17+V*13);T(u?"#935933":"#ae733f",N,b(N,23)+.08,23,11,.3,96);for(let k=0;k<7;k++){let R=k*14-20,O=b(N,R);if(w(v,N,O+3,R,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",l+N,O+8,c+R,5,u?17:5,5),r&&!u)for(let U=-1;U<=1;U++)i.part("ball","#ff7531",l+N+U*2,O+7,c+R+4,.88,.88,.88)}}for(let V of[1,3])T(v,z*44,b(0,75)+V,75,68,.5,.7);for(let V=0;V<=6;V++)T(v,z*(10+V*11),b(0,75)+1.9,75,1,4,1)}return}let I=b(0,0);function H(D,z,V,N){let k=b(D,z);if(w(d,D,k+V/2-2,z,N,V+5),A(D,z,N+.7),w(g,D,k+V,z,N*1.1,3),i.part(p?"round":h?"roof":"cone",x,l+D,k+V+(p?2:N),c+z,N*1.29,N*(p?1.22:2.3),N*1.29),r)for(let R=0;R<8;R++){let O=R*Math.PI/4;i.part("box",S,l+D+Math.sin(O)*N,k+V-7,c+z+Math.cos(O)*N,1.7,6,.75,O)}E(D,k+V+N*(p?1.18:1.88),z)}let M=f?-104:-30,P=f?2.5:1.82;if(ci(i,t,l,b(0,M),c+M,0,P,r,!0),A(0,M,P*10.5),f){for(let D of[-1,1])H(D*43,M,46,11);for(let D of[-1,1]){for(let z of[-24,104]){let V=D*98;o(i,t,l+V,c+z,n,s,r),r&&a(i,l+V,c+z,n,t)}T(d,D*187,I+12,0,8,25,374),T(d,D*100,I+12,187,174,25,8),T(d,D*94,I+12,-187,188,25,8);for(let z=-180;z<=180;z+=8)if(A(D*187,z,6),A(z,-187,6),Math.abs(z)>13&&A(z,187,6),T(g,D*187,I+26,z,9,5,4),D>0)for(let V of[-187,187])T(g,z,I+26,V,4,5,9);for(let z of[-187,187])H(D*187,z,42,13);H(D*22,187,39,12)}if(r)for(let D of[-1,1]){for(let z of[4,21,23])T(g,D*105,I+z,191.1,153,z===21?.64:1.31,.94),T(g,D*191.1,I+z,0,.94,z===21?.64:1.31,362);for(let z=0;z<4;z++){let V=D*(48+z*36);T(g,V,I+10,191,4.7,26,3.5),T(x,V,I+22,191,6,1.38,4.52),T(m,V,I+16,192.95,2.76,9,.46),i.tri([l+V-1.38,I+11.5,c+193.2],[l+V,I+8.44,c+193.2],[l+V+1.38,I+11.5,c+193.2],m);for(let N of[-1,1])i.tri([l+V,I+18,c+193.4],[l+V+N,I+15,c+193.4],[l+V,I+12,c+193.4],N>0?_:y)}}T(m,0,I+24,187,33,14,10),T(_,0,I+25,192,6,7,1)}else for(let D of[-1,1])for(let z=0;z<6;z++){let V=D*26,N=z*12+6;T("#316538",V,b(V,N)+1.6,N,6,3.5,12),i.part("ball","#639642",l+V,b(V,N)+4,c+N,3,4,3)}}function s1(i,t,e,n,s,r,o){let[a,l,c,f,u]=hs(t),h=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),p=[];for(let y of[-1,1])for(let _ of[-1,1])p.push([y*24,_*24,_>0?Math.PI:0]),(!h||y===_)&&p.push([y*51,_*(22+4*r()),_>0?Math.PI:0]),!h&&r()>.28&&p.push([y*(22+4*r()),_*51,-y*Math.PI/2]);let d=t.sites.find(y=>y.x===e&&y.z===n&&["port","town"].includes(y.kind)),g=Y2(t);if(d)B8(i,t,e,n,s,o,d);else if(g>.42)for(let y of[-1,1])for(let _ of[-1,1]){let v=e+y*50,S=n+_*49;(g>.79||y===_)&&roadDistance(t,v,S)>16&&coastDistance(t,v,S)>30&&p.push([y*50,_*49,_>0?Math.PI:0])}let x=(t.style+Math.floor(r()*p.length))%p.length;for(let[y,[_,v,S]]of p.entries()){let b=e+_,T=n+v,A=y===x?1.05:.87+.13*r();ci(i,t,b,s(b,T),T,S,A,o,y===x),i.blocks.push([b,T,A*10.6+.6])}if(!o)return;let m=wr(t)==="giant"?6:0;d?.kind==="town"&&t.alien&&i2(i,t,e,n+45,s),d&&m2(i,t,e,n,s,h);for(let y of[-1,1]){let _=n+y*35,v=s(e,_);for(let b of[-1,1]){let T=e+13*b,A=s(T,_);i.part("cylinder",l,T,A+7+m/2,_,.45,16+m,.45),i.part("ball",u,T,A+15+m,_,.9,1.41,.9),i.part("roof",c,T,A+16.5+m,_,1.72,1.5,1.72),i.blocks.push([T,_,1.25])}if(h||t.alien)continue;let S=(b,T=0)=>[e-13+b*26,v+14+m-7*b*(1-b)-T,_+.18*T];for(let b=0;b<10;b++)i.bar(l,S(b/10),S((b+1)/10),.1),i.tri(S((b+.1)/10),S((b+.9)/10),S((b+.5)/10,2.7),[f,a,u][b%3])}}function Y2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function B8(i,t,e,n,s,r,o){let a=o.kind==="town",l=Y2(t),c=Math.round((a?32:17)*l),f=[];for(let d of[1,-1])for(let g of[-1,1])f.push([51*d,51*g,g>0?Math.PI:0]);for(let d=0;d<(a?3:2);d++){let g=78+d*26;for(let x of[0,1])for(let m of[-1,1])for(let y of[-1,1])!a&&x===1||f.push(x?[y*24,m*g,y*-Math.PI/2]:[m*g,y*24,y>0?Math.PI:0])}if(a)for(let d of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])f.push([g*d,x*51,x>0?Math.PI:0],[x*51,g*d,-x*Math.PI/2]);let u=0,h=[0,0,0,0],p=new Map;for(let[d,g,x]of f){if(u>=c)break;let m=e+d,y=n+g;if(coastDistance(t,m,y)<32||roadDistance(t,m,y)<17||t.sites.some(T=>T!==o&&Math.hypot(m-T.x,y-T.z)<(T.kind==="capital"?294:180)))continue;let _=s(m,y);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([T,A])=>Math.abs(_-s(m+T,y+A))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+y));ci(i,t,m,_,y,x,v,r),i.blocks.push([m,y,10.6*v+.6]),u++;let S=Math.abs(d)>Math.abs(g)?d:g,b=(S===d?0:2)+(S>0?1:0);if(h[b]=Math.max(h[b],Math.abs(S)),r&&Math.min(Math.abs(d),Math.abs(g))===51){let T=Math.abs(d)>=Math.abs(g)?0:1,A=T+","+Math.sign(d)+","+Math.sign(g),w=T?g:d;p.set(A,{axis:T,along:w,side:Math.sign(T?d:g)})}}for(let{axis:d,along:g,side:x}of p.values()){let m=(y,_)=>{let v=Math.sign(g)*y,S=x*37.5+_,b=e+(d?S:v),T=n+(d?v:S);return[b,s(b,T)+.17,T]};for(let y=5;y<Math.abs(g);y+=4){let _=m(y,-1.8),v=m(y,1.8),S=m(y+4,1.8),b=m(y+4,-1.8);i.tri(_,v,S,"#ab885f"),i.tri(_,S,b,"#ab885f")}}r&&h.forEach((d,g)=>{let x=(m,y)=>{let _=g%2?m:-m,v=e+(g<2?_:y),S=n+(g<2?y:_);return[v,s(v,S)+.14,S]};for(let m=65;m<d;m+=4){let y=x(m,-5),_=x(m,5),v=x(m+4,5),S=x(m+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(y,_,v,b),i.tri(v,S,y,b)}})}function Z2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[o,a,l,c,f]=hs(t);for(let u=0;u<e.n;u++)for(let h of[-1,1]){let[p,d]=e.point(36+u*e.step,h*22),g=.78+.12*Math.abs(Math.sin(p+d));if(ci(i,t,p,n(p,d),d,r-h*Math.PI/2,g,s,u===e.n-1&&h===1),i.blocks.push([p,d,10.6*g+.6]),!s)continue;let x=36+u*e.step,m=(b,T)=>{let[A,w]=e.point(x+b,h*T);return[A,n(A,w)+.13,w]},y=m(-2,4),_=m(2,4),v=m(2,16),S=m(-2,16);if(i.tri(y,_,v,"#b79064"),i.tri(y,v,S,"#b79064"),u===0||u===e.n-1){let[b,T,A]=m(-7,8);i.part("cylinder",a,b,T+3,A,.22,6,.22),i.part("ball",f,b,T+6,A,.81,1,.81),i.part("roof",l,b,T+7,A,1,.7,1)}}}function J2(i,t,e,n,s,r,o,a){let{sin:l,cos:c,PI:f,max:u,min:h}=Math,p=2*f,d=s(e,n),g="#f4b23c",x="#ffe985",m="#a05b33",y="#ffeecc",_="#233856",v="#1e8a97",[S,b,T]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[_,v,"#f97889"],A=(R,O,U)=>[e+R,d+O,n+U],w=(R,O,U,L,C,B,W,Y,J=0)=>i.part(R,O,...A(U,L,C),B,W,Y,J),E=(R,O,U)=>i.blocks.push([e+R,n+O,U]),I=(R,O)=>s(e+R,n+O)-d,H=(R,O,U,L,C,B=C,W=C)=>w(o?"round":"ball",R,O,U,L,C,B,W),M=(R,O,U,L=3)=>w("cylinder",R,0,O,0,U,L,U),P=(R,O,U,L,C,B,W,Y=0)=>w("box",R,O,U,L,C,B,W,Y),D=(R,O,U,L)=>i.bar(R,A(...O),A(...U),L),z=(R,O,U,L)=>i.tri(A(...O),A(...U),A(...L),R);function V(R,O,U,L,C){let B=h(I(O,U)-6,L-3);w("cliff",R,O,(L+B)/2,U,C,L-B,C),E(O,U,C+.9)}function N(R,O,U,L,C=0,B=0,W=0,Y=p){let J=o?32:12,$=o?6:3;function F(X,Q){let j=W+(Y-W)*X/J,G=p*Q/$,nt=U+L*c(G),lt=c(j)*nt,ot=l(j)*nt,tt=l(G)*L,it=ot*c(B)-tt*l(B),ft=ot*l(B)+tt*c(B);return[lt*c(C)-ft*l(C),O+it,lt*l(C)+ft*c(C)]}for(let X=0;X<J;X++)for(let Q=0;Q<$;Q++){let j=F(X,Q),G=F(X+1,Q+1);z(R,j,F(X,Q+1),G),z(R,j,G,F(X+1,Q))}}function k(R,O,U,L,C,B,W){z(B,R,O,C),z(B,O,L,C),z(W,R,C,U),z(W,C,L,U)}switch(a){case"orrery":{V(S,0,0,25,19),M(g,24,20),M(v,29,14,7),H(x,0,82,0,18);for(let R=0;R<3;R++){let O=30+11*R,U=.5*R+.07*t.style,L=R===1?-.8:.39+R*.42;if(N(R===1?b:g,82,O,1.8,U,L),H(R===2?T:b,O*c(U),82,O*l(U),5+R),o){H(y,-O*c(U),82,-O*l(U),3);for(let C=0;C<12;C++){let B=C*p/12;w("ball",R===0?x:g,c(B)*O*c(U)-l(B)*O*l(L)*l(U),82+l(B)*O*c(L),c(B)*O*l(U)+l(B)*O*l(L)*c(U),2,2,2)}}}if(o)for(let R=0;R<8;R++){let O=c(R*f/4)*46,U=l(R*f/4)*46;V(S,O,U,18,4),w("cone",g,O,24,U,5,14,5),H(x,O,32,U,1.8)}break}case"fossil":{for(let R=0;R<8;R++){let O=-49+13*R,U=l(R*.65)*7,L=.68+.44*l(R*.45),C=I(U,O);H(y,U,C+36*L,O,5*L,5*L,10);for(let B of[-1,1]){let W=U+22*B*L,Y=I(W,O);E(W,O,3.1);let J=[W,Y-3,O],$=[U+B*28*L,C+21*L,O],F=[U,C+36*L,O];o?(D("#e9cd9d",J,$,2.65*L),D(y,$,F,3.3*L),w("ball",y,...$,4*L,4*L,4*L),w("cone",y,U+4*B,C+42*L,O,3,15*L,3)):(z(y,J,$,[W-5*B,C+19*L,O+3]),z(y,$,F,[W-5*B,C+19*L,O+3]))}}H(y,-5,25,52,20,19,17),H("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let R of[-1,1])if(H(_,-5+R*10,26,64,6,7,6),D(y,[-5+11*R,35,49],[-5+19*R,62,29],4.5),o)for(let O=0;O<5;O++)w("cone",y,-5+9*R,10,52+O*4,2,9,2);break}case"falls":{let R=["#445c74","#617f83","#526573"];for(let O=-3;O<=3;O++){let U=O*17,L=-30+O*O*3,C=108-O*O*8+l(O*4)*10;if(V(R[(O+3)%3],U,L,C,19),w("cliff","#69af47",U,C,L,16,5,15),o)for(let B=0;B<7;B++){let W=B*p/7,Y=U+12*c(W),J=L+12*l(W);w("ball",B%2?"#408146":"#91c940",Y,C+3,J,6,6,6),O&&D("#377c4a",[Y,C,J],[Y+2,C-23*r(),J+5],1)}}for(let[O,U,L]of[[109,-14,8],[69,-1,15],[34,10,20]]){let C=O>90?68:O>40?33:2;if(C>2&&(P("#416273",0,C/2,U-4,L*2+11,C,28),E(0,U,15)),P("#4bbad8",0,(O+C)/2,U,L*2,O-C,6),o)for(let B=-5;B<=5;B++){let W=B*L*.2;P(B%2?"#85ecfa":"#b9fbff",W,(O+C)/2,U+3.2,.5+r(),O-C,.8),w("ball","#e4ffff",W,C+1,U+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let R of[-1,1])if(V(S,18*R,0,28,11),D(g,[R*18,21,0],[R*48,81,0],6),D(x,[R*48,81,0],[R*30,108,0],5),H(b,R*30,108,0,8),o)for(let O=1;O<7;O++){let U=35+O*7,L=R*(25+O*3.5);k([L,U,0],[L+10*R,U+14,1],[L+7*R,U,0],[L+18*R,U+20,0],[L+9*R,U+6,3],y,T)}if(P(m,0,86,0,88,5,6),P(g,0,22,0,47,10,11),o)for(let R=-8;R<=8;R++){let O=R*4;D(x,[O,22+u(0,Math.abs(O)-17)*2,0],[O,89,0],.44),w("ball",b,O,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let R=a==="icegate",O=R?"#70bfdc":"#cea279",U=R?"#d5ffff":"#f9dca1";N(O,40,39,7,0,0,0,f),N(U,40,45,2,0,0,0,f);for(let L of[-1,1])if(V(O,39*L,0,43,10),P(U,39*L,40,0,22,5,23),V(O,58*L,-14,60,8),w("cone",U,58*L,77,-14,9,35,9),o)for(let C=0;C<7;C++){let B=L*(24+C*5),W=15+C*3,Y=I(B,W)+8+r()*37;V(O,B,W,Y,4),w(R?"cone":"box",U,B,Y+2,W,7,R?25:5,7),R||w("ball","#699755",B,Y+6,W,5,2,5)}if(R){N("#affaff",49,16,1.6);for(let L=0;L<6;L++)D(y,[0,49,0],[c(L*f/3)*19,49+l(L*f/3)*19,0],1.4)}else if(H(x,0,80,0,10),N(g,80,15,2),o)for(let L=0;L<11;L++){let C=L*f/10;D(g,[c(C)*16,80+l(C)*16,0],[c(C)*28,80+l(C)*28,0],1.6)}break}case"orchid":case"lotus":{let R=a==="orchid",O=R?88:24;V("#317953",0,0,O,R?7:13);for(let U=0;U<18;U++){let L=U*2.4,C=U%3,B=63-C*15,W=O-16+C*9,Y=(J,$,F)=>[J*c(L+F),$,J*l(L+F)];if(k([0,W,0],Y(B*.66,W+10,-.48),Y(B*.66,W+10,.48),Y(B,W+18+C*11,0),Y(B*.64,W+3,0),C===0?"#429b69":T,C===0?"#207052":C===1?"#d24b86":y),o&&C!==0){let J=Y(12+r()*9,O+20+r()*14,0);D(g,[0,O,0],J,.82),H(x,...J,2.6)}if(R&&C===0){let J=Y(45,W+10,0),$=Y(45,W-23,0);D("#68a558",J,$,.9),H(b,...$,4,8,4)}}H(g,0,O+5,0,15,12,15),H(x,0,O+23,0,9,14,9);break}case"windmill":{V(y,0,0,72,21),M(S,71,21),w("cone",b,0,84,0,22,28,22),M(g,46,23,4),H(g,0,99,0,3),H(m,0,62,22,6);let R=i.rotor=new i.constructor;for(let O=0;O<4;O++){let U=O*f/2+.4+t.style*.22,L=(C,B)=>[C*c(U)-B*l(U),C*l(U)+B*c(U),0];R.bar(m,L(1,0),L(52,0),1.6);for(let C=0;C<6;C++){let B=10+7*C,W=C===4?T:y;R.tri(L(B,0),L(B+7,0),L(B,12),W),R.tri(L(B+7,0),L(B+7,12),L(B,12),W),o&&R.bar(g,L(B,0),L(B,12),.4)}}if(o)for(let O=0;O<16;O++){let U=O*f/8;P(S,l(U)*18,56,c(U)*18,4,7,1,U),P(x,l(U)*18.6,56,c(U)*18.6,2,5,1,U),w("cylinder",m,l(U)*22,49,c(U)*22,.52,6,.52)}break}case"forge":{V("#582c3a",0,0,32,28),M("#fa5825",32,29),P(_,0,42,0,61,18,29),P("#713944",0,51,0,65,3,32);for(let R of[-1,1])z(_,[30*R,35,15],[30*R,52,15],[54*R,52,0]),z(_,[30*R,35,-15],[30*R,52,-15],[54*R,52,0]),z("#fb8447",[30*R,52,15],[30*R,52,-15],[54*R,52,0]),V("#532b3e",R*43,-22,68,11),w("cone","#ff6c24",43*R,83,-22,8,38,8);if(P("#441c36",0,71,0,26,28,27),P(g,0,72,0,28,9,29),D(m,[0,77,0],[45,119,0],5),H(g,45,119,0,7),o)for(let R=0;R<42;R++){let O=r()*p,U=23+r()*32;w("ball",R%2?x:"#ff6827",c(O)*U,30+r()*47,l(O)*U,1.5,2.4,1.5)}break}case"nautilus":{V("#ed8564",0,0,27,21);let R=o?56:19;for(let O=0;O<R;O++){let U=O/R,L=-U*2.22*p,C=6+42*U*U,B=6+19*U,W=c(L)*C,Y=54+l(L)*C;H(O%2?y:T,W,Y,0,B,B,B*1.19),o&&O%4===0&&D(g,[W,Y,0],[W+c(L)*B*1.4,Y+l(L)*B*1.4,0],2)}if(H("#dcffff",0,54,14,10),o)for(let O=0;O<14;O++){let U=O*p/14,L=c(U)*43,C=l(U)*31;H(O%2?b:"#ffa080",L,I(L,C)+1,C,6,6+r()*11,5)}break}case"kites":{for(let R=-1;R<=1;R++){let O=R*19,U=R*33,L=115-R*R*37+R*7,C=R===0?T:R===1?b:v;V(m,O-21,U,L,2.6),H(g,O-21,L,U,4),H(C,O+9,L-8,U,24,11,10);for(let B of[-1,1])if(z(C,[O+20,L-8,U],[O+49,L-8+B*18,U],[O+39,L-8,U+3]),z(g,[O+6,L-8,U+B*7],[O+18,L-11,U+B*6],[O+24,L-16,U+B*18]),H(y,O-4,L-6,U+B*8,4),H(_,O-5,L-6,U+B*10,2.5),o)for(let W=0;W<5;W++)D(W%2?y:g,[O+7+W*4,L-2,U+B*6],[O+4+W*4,L-9,U+B*9],1);o&&D(g,[O-21,L,U],[O-14,L-8,U],.7)}break}case"hourglass":{V(S,0,0,12,33),M(g,13,36),M(S,100,36,7),M(g,96,36);let R=o?30:10;for(let O=0;O<R;O++){let U=O*p/R,L=(O+1)*p/R;z(O%2?"#ffbe53":x,[0,51,0],[c(U)*26,94,l(U)*26],[c(L)*26,94,l(L)*26]),o&&w("ball",g,c(U)*32,104,l(U)*32,2,4,2)}w("cone",g,0,27,0,27,30,27),D(x,[0,37,0],[0,56,0],1.5);for(let O=0;O<6;O++){let U=O*p/6;D(m,[c(U)*31,12,l(U)*31],[c(U)*31,102,l(U)*31],3.5),H(b,c(U)*31,108,l(U)*31,5)}w("cone",S,0,110,0,25,15,25),H(x,0,120,0,5);break}case"moth":{V(S,0,0,44,9),H(_,0,62,0,7,29,7),H(g,0,87,0,9);for(let R of[-1,1]){D(g,[0,85,0],[R*16,109,0],1.3),H(x,R*16,109,0,3);for(let O of[-1,1]){let U=(C,B,W)=>[R*C,66+O*B,W],L=51+17*O;if(k(U(0,0,0),U(25,55,-5),U(L,6,-7),U(L,49,-15),U(L*.66,20,9),S,b),k(U(8,5,2),U(27,43,1),U(L-8,10,0),U(L-3,41,-10),U(L*.66,20,11),T,g),H(S,...U(L*.66,20,12),9,10,4),H(b,...U(L*.66,20,15),6,7,3),o)for(let C=0;C<6;C++)w("ball",x,...U(L*C/8,7*C,-1),2,2,2)}}break}}}var{sin:Rt,cos:Bt,sqrt:yu,hypot:As,atan2:A9,pow:$2,abs:ee,max:cn,min:Ti,PI:Kn}=Math,Vn=2*Kn,Ir=(...i)=>new st(...i),Es=i=>new At(i),V8={box:new Wr,ball:new mr(1,0),round:new mr(1,1),cylinder:new Hi(1,1,1,10),cone:new Va(1,1,9),roof:new Va(1,1,4,1,!1,Kn/4),cliff:new Hi(.79,1,1,8)},Ma=new Os({vertexColors:!0,flatShading:!0,side:en}),va=Ma.clone();va.flatShading=!1;var _a={value:0},ya={value:Ir(0,-1e4,0)},Pr=Ma.clone(),hc={value:Ir()};Pr.onBeforeCompile=i=>{i.uniforms.guard=ya,i.uniforms.focus=hc,i.uniforms.brushMap=wa,i.uniforms.clock=_a,i.vertexShader=`varying vec3 surface;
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
 `)};function H8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=4*(r*256+o);for(let l=0;l<4;l++){let c=8<<l,f=o*c/256,u=r*c/256,h=Math.floor(f),p=Math.floor(u),d=(_,v)=>n[(_+c)%c+(v+c)%c*256+l*64],g=f-h,x=u-p,m=g*g*(3-2*g),y=x*x*(3-2*x);t[a+l]=255*((1-y)*((1-m)*d(h,p)+m*d(h+1,p))+y*((1-m)*d(h,p+1)+m*d(h+1,p+1)))}}let s=new qr(t,256,256);return s.magFilter=xi,s.minFilter=Ri,s.wrapS=s.wrapT=Vi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var wa=H8(),bu=Ma.clone();bu.onBeforeCompile=i=>{Pr.onBeforeCompile(i),i.uniforms.grain=wa,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var _u=new qr(new Uint8Array(4),1,1);_u.needsUpdate=!0;va.onBeforeCompile=function(i){i.uniforms.grain=wa,i.uniforms.routes={value:this.userData.routes||_u},i.uniforms.cell={value:this.userData.cell||new ne},i.uniforms.clock=_a,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var ba=ce?I2({watch:ya,focus:hc,wind:_a,grain:wa,blankRoad:_u}):null;ce&&(Pr.onBeforeCompile=ba.built(),bu.onBeforeCompile=ba.cliffs,va.onBeforeCompile=ba.land);var Cn=new hn,G8=Ir(0,1,0),r1=Ir(),du=new Map;function _n(i){return i.isColor?i:(du.has(i)||du.set(i,Es(i)),du.get(i))}var ti=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),ce&&this.m.push(s.mat??l2(s))}tri(t,e,n,s){let r=_n(s);for(let o of[t,e,n])this.push(...o,r)}part(t,e,n,s,r,o,a,l,c=0){let f=V8[t],u=f.index,h=f.attributes.position,p=_n(e);Cn.position.set(n,s,r),Cn.scale.set(o,a,l),typeof c=="number"?Cn.rotation.set(0,c,0):Cn.quaternion.copy(c),Cn.updateMatrix();let d=u?u.count:h.count;for(let g=0;g<d;g++)r1.fromBufferAttribute(h,u?u.getX(g):g).applyMatrix4(Cn.matrix),this.push(r1.x,r1.y,r1.z,p)}bar(t,e,n,s){let r=Ir(...n).sub(Ir(...e)),o=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,o,s,new ye().setFromUnitVectors(G8,r.normalize()))}finish(t=Ma){let e=new Ae;e.setAttribute("position",new $t(this.p,3)),e.setAttribute("color",new $t(this.c,3)),ce&&e.setAttribute("mat",new $t(this.m,1)),this.sprays&&(e.setAttribute("uv",new Ke(C2(this),2)),t=au(t)),e.computeVertexNormals();let n=new ae(e,t);return n.castShadow=n.receiveShadow=!0,n}},xu=class extends Os{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},ep=new xu({vertexColors:!0,side:en}),Si=class extends ti{static paintedPeople=!ce;static realPeople=ce;finish(t=ep){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,o=f=>Math.imul(Math.round(s[f]*5e3),73856093)^Math.imul(Math.round(s[f+1]*5e3),19349663)^Math.imul(Math.round(s[f+2]*5e3),83492791),a=new Int32Array(s.length/3),l=new Map,c=r.slice();for(let f=0;f<s.length;f+=3){let u=o(f);a[f/3]=l.get(u)??-1,l.set(u,f)}for(let f=0;f<r.length;f+=3){let u=0,h=0,p=0;for(let g=l.get(o(f));g>=0;g=a[g/3])ee(s[f]-s[g])+ee(s[f+1]-s[g+1])+ee(s[f+2]-s[g+2])>5e-4||c[f]*c[g]+c[f+1]*c[g+1]+c[f+2]*c[g+2]<.54||(u+=c[g],h+=c[g+1],p+=c[g+2]);let d=1/(yu(u*u+h*h+p*p)||1);r[f]=u*d,r[f+1]=h*d,r[f+2]=p*d}return e}},le=i=>(i=cn(0,Ti(1,i)),i*i*(3-2*i)),o1=384,$i=12;function pu(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,o=Rt(1.4*s+Rt(r*1.7))*Bt(r-.7*Rt(s)),a=Rt(s*.47+r*.51)+Bt(r*.68-s*.22)+o*.7,l=Rt(.014*t+n)*Bt(e*.012)+.5*Bt(t*.022-e*.018),c=Rt(.008*t+.003*e+n)+Rt(e*.009+n),f=le((a+.3)*.49),u=le((As(t,e)-120)/410),h;switch(i.relief){case"grassland":h=27+20*Rt(s*.69)+14*Bt(r*.98)+9*o;break;case"estuary":h=8+11*f+4*c;break;case"badlands":h=164*le((a-.3)*2.2)+57*le((a-1.1)*3)+34*o;break;case"glacier":h=64*f+93*le((ee(Rt(s*.54+r*.26))-.5)*3);break;case"ravine":h=142*le(ee(Rt(.55*s+.25*Rt(r)))*1.5)+26*o;break;case"kopjes":h=21*f+144*le((a-1.32)*2.7);break;case"cordillera":h=64*f+45*(le(a+1.2)+le(a+.2)+le(a-.8))+86*ee(c);break;case"limestone":h=90*f+40*le((c-.4)*1.7);break;case"alpine":h=(i.type==="ridge"?640:360)*f*f+68*ee(c);break;case"karst":h=240*le((a-.94)*1.9)+60*f+46*o;break;case"table":h=125*le((a+.58)*2.1)+98*le((a-1.12)*1.6);break;case"crater":h=260*$2(cn(0,1-ee(As(t/i.w,e/i.h)-.36+.045*o)*5.7),2)+52*f;break;case"terrace":h=43*(le(a*2+2.3)+le(a*2+.3)+le(a*2-1.7))+21*o;break;case"lagoon":h=30*f+80*le(a-1.12);break;case"dunes":h=31*(1+Rt(r*2.8+Rt(2*s)))+86*f;break;default:h=130*f+42*o}let p=ji(i,t,e),d=ee(Rt(s*1.63+o+.4*c));return h+=p.dark*(58*d*d-17+14*l)+p.red*92*$2(d,6)+p.magic*(32+29*o+18*c),i.alien&&(h*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+cn(0,h+12)*u+5*l+(i.type==="sky"?i.alien?190:305:0)}function Mu(i,t,e,n){if(n<0)return cn(-6,n*.16);let s=Ti(i.type==="sky"?535:305,Ti(i.w,i.h)*.59),r=pu(i,t,e),o=0,a=0;for(let c of i.districts){if(ee(c.x-t)>324||ee(c.z-e)>324)continue;if(c.kind==="ward"){let h=t-c.x,p=e-c.z,d=Math.max(Math.abs(h*c.dz-p*c.dx),Math.abs(h*c.dx+p*c.dz)-c.end/2);if(d<145){c.level??=pu(i,c.x,c.z);let g=le((145-d)/86);o*=le((d-59)/50),r+=(c.level-r)*g}continue}let f=c.kind==="capital"?cn(ee(c.x-t),ee(c.z-e)):As(c.x-t,c.z-e);if(c.kind==="port"){if(f<145)return Ti(5,n*.1)+r*le((f-130)/194)*le((n-42)/305);r*=le((f-130)/194);continue}if(f>=324)continue;c.level===void 0&&(c.level=pu(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(le((e-c.z-32)/10)-le((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let h=ee(t-c.x),p=ee(e-c.z),d=c.kind==="center",g=Ti(i.w,i.h)<900,x=d?cn(h-(i.type==="canal"?185:160),p-191):c.kind==="farm"?cn(h,p)-96:cn(cn(h,p)-(g?76:150),Ti(h,p)-73),m=le(1-x/(g?44:87))*le((n-8)/62);m>o&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),o=m,a=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let h=cn(ee(t-c.x)-73,ee(e-c.z-54)-127),p=le(1-h/92)*le((n-8)/94);p>o&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),o=p,a=c.bench)}r+=(c.level+u-r)*le((324-f)/(c.kind==="capital"?110:155))}let l=r*le((n-42)/s);return Ti(5,n*.126)+l+(a-l)*o}function Rn(i,t,e,n){let s=Math.floor(t/$i)*$i,r=Math.floor(e/$i)*$i,o=(t-s)/$i,a=(e-r)/$i,l=(h,p)=>Mu(i,h,p,coastDistance(i,h,p)),c=l(s,r),f=l(s+$i,r+$i),u=o>a?l(s+$i,r):l(s,r+$i);return n&&(n[0]=(o>a?u-c:f-u)/$i,n[1]=(o>a?f-u:u-c)/$i),cn(.08,c*(1-cn(o,a))+f*Ti(o,a)+ee(o-a)*u)}function xa(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Rn(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of W8)s!==i&&ee(t-s.x)<1.25*s.w&&ee(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=cn(n,Rn(s,t-s.x,e-s.y)));return n}var W8=worlds.filter(i=>i.type==="ridge"),X8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function q8(i,t,e,n){let s=n?32:8,r=s+1,o=o1/s,a=t*o1,l=e*o1,c=[],f=[],u=[],h=[],[p,d,g]=X8[i.biome].map(_n),x=_n(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new At,y=-10;for(let b=0;b<=s;b++)for(let T=0;T<=s;T++){let A=a+T*o,w=l+b*o,E=coastDistance(i,A,w),I=Mu(i,A,w,E);y=cn(y,I);let H=.5+.27*Rt(A*.013+i.id)*Bt(w*.011)+.19*Rt(A*.024-w*.018);m.copy(p).lerp(d,H).lerp(g,le((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(_n("#e8faff"),le((I-322)/84));let M=ji(i,A,w);if(m.lerp(M.stone,M.power*(.24+.23*H)).multiplyScalar(1-.67*M.dark),M.red>.01&&m.lerp(M.glow,.3*M.red*le((Rt(A*.031+Rt(.019*w)+w*.023)-.88)*9)),m.lerp(x,1-le((E-32)/41)),c.push(A,I,w),f.push(m.r,m.g,m.b),u.push(E,i.paving+(ce?c1(i)?8:wu(i)?16:0:0)),T&&b){let P=T+b*r;h.push(P-r-1,P-1,P,P,P-r,P-r-1)}}if(y<=0)return null;for(let b=0;b<s;b++)for(let[T,A]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let w=c.length/3;for(let E of[T,T+A])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),f.push(...f.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);h.push(T,T+A,w,w,w+1,T+A)}let _=new Ae;for(let[b,T,A]of[["position",c,3],["color",f,3],["uv",u,2]])_.setAttribute(b,new $t(T,A));_.setIndex(h),_.computeVertexNormals();let v=va;if(i.roads.length&&roadDistance(i,a+192,l+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let T=b.getContext("2d");T.scale(b.width/384,b.width/384),T.translate(-a,-l),T.lineWidth=11,T.strokeStyle="white",drawRoutes(T,i),v=va.clone(),v.onBeforeCompile=va.onBeforeCompile;let A=new Di(b);A.flipY=!1,v.userData={routes:A,cell:new ne(a,l)}}let S=new ae(_,v);return S.receiveShadow=n,S}function j8(i,t,e,n,s,r){let o=t+2*s,a=e+14*s;if(ce)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[o,a,n],.61*s);else{ha(i,_n,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let l=0;l<10;l++)r();return}for(let l=0;l<10;l++){let c=l*2.4,f=(7+r()*5)*s,u=(l%2?1:3.6)*s,h=[o+Bt(c)*f*.54,a+u,n+Rt(c)*f*.54],p=[o+Bt(c)*f,a+u-3.8*s,n+Rt(c)*f];for(let d of[-1,1]){let g=[h[0]-Rt(c)*d*1.7*s,h[1]-1.3*s,h[2]+Bt(c)*d*1.7*s],x=d>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([o,a,n],h,g,x),i.tri(g,h,p,x);for(let m=1;m<8;m++){let y=m/8,_=d*s*(1.2+1.45*Rt(y*Kn)),v=(S,b,T)=>[o+Bt(c)*S*f-Rt(c)*b,a+u*Rt(S*Kn)-T*s+S*(u-3.8*s),n+Rt(c)*S*f+Bt(c)*b];i.tri(v(y-.09,0,0),v(y+.09,0,0),v(y+.16,_,2+Rt(m)*.5),x)}}}for(let l=0;l<3;l++)i.part("ball","#904027",o+Bt(l*2)*s,a-s,n+Rt(l*2)*s,s,s,s)}function mu(i,t,e,n,s,r){let[o,,a,l]=hs(t);i.blocks.push([e,s,7*r+1]);let c=(f,u,h,p,d,g,x,m)=>i.part(f,u,e+h*r,n+p*r,s+d*r,g*r,x*r,m*r);for(let f=0;f<5;f++)c("cylinder",f%2?l:o,0,3+f*7,0,7-f*.6,7.1,7-f*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<Vn;f+=Kn/4)c("cylinder","#283549",4*Bt(f),39,4*Rt(f),.28,7,.28);c("cone",a,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let f=0;f<3;f++)c("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function Y8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":mu(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let o=0;o<4;o++){let a=48-o*10,l=n+o*12;i.part("cylinder","#e6b572",e,l+4,s,a,13,a),i.part("cylinder","#fff2cd",e,l+10,s,a+1,2,a+1),i.part("cylinder","#33dbef",e,l+11,s,a,.6,a);for(let c=0;c<Vn;c+=Kn/4)i.bar("#51cfee",[e+Bt(c)*a,l+11,s+Rt(c)*a],[e+Bt(c)*(a+6),l-2,s+Rt(c)*(a+6)],2.8)}for(let o=0;o<3;o++){let a=48-o*10;for(let l=0;l<Vn;l+=Kn/16){let c=e+Rt(l+.1)*a,f=s+Bt(l+.1)*a;i.part("cylinder","#d08a55",c,n+o*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",c,n+o*12+10,f,1.6,1.5,1.6)}}for(let o=Kn/8;o<Vn;o+=Kn/4){let a=e+Rt(o)*51,l=s+Bt(o)*51;i.part("cylinder","#ffdfad",a,n+5,l,5,21,5),i.part("cylinder","#7a4b36",a,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",a,n+20,l,6,10,6),i.part("ball","#ffcd49",a,n+25,l,1,1,1)}mu(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let o=[];for(let a=0;a<7;a++){let l=[];for(let c=0;c<36;c++){let f=c*Vn/36+.039*Rt(c+a),u=[76,58,41,31,24,15,0][a]*(1+.083*Bt(f*7)+.076*Rt(f*5+a*.61));l.push([e+Rt(f)*u,n+[-17,18,39,62,81,72,72][a]+(a>4?0:r()*7),s+Bt(f)*u])}o.push(l)}for(let a=1;a<7;a++)for(let l=0;l<36;l++){let c=(l+1)%36,f=o[a-1][l],u=o[a-1][c],h=o[a][c],p=o[a][l],d=a===6?"#ffbd35":a===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,u,p,d),a<6&&i.tri(u,h,p,d),a<5&&l%9===3){let g=(x,m,y)=>[x[0]+(m[0]-x[0])*y,x[1]+.85,x[2]+(m[2]-x[2])*y];i.bar("#fc531f",g(f,u,.5),g(p,h,.5),.92),i.bar("#ffb938",g(f,u,.5),g(p,h,.5),.51)}}for(let a=0;a<11;a++)i.part("round",a<5?"#574252":"#8b7e85",e+a*a*.68,n+87+8*a,s+Rt(a)*7,8+a,10+a,9+a);break}case"pine":mu(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let o=t.type==="snow";for(let a=0;a<6;a++){let l=e+(a?Bt(a*2)*48:0),c=s+(a?Rt(a*2)*42:0),f=a?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",o?"#7694ae":"#954438",l,n+f*.42-12,c,23,f+27,23,a),i.part("cliff",o?"#e2ffff":"#dc7741",l,n+f*.92,c,19,9,19,a),!a&&o&&ci(i,t,l,n+f*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let o=t.name==="Tanglewood",a=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=o?"#372238":a?"#683929":"#654032",f=o?["#322041","#63274d","#ad3651","#ff8759"]:a?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(o?"aspen":l?"blossom":a?"pine":"oak"),o?"#e8a58a":l?"#ffd9d2":a?"#c6dcd4":"#d3e2bd"],h=(m,y,_,v,S)=>ce?(i.photo??=[]).push([u[0],...m,[y/25,_/19,v/25],S,u[1]]):i7(i,f,...m,y,_,v,S,!0,l),p=[e,n-5,s],d=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,p,d,9),i.bar(c,d,g,6);for(let m=0;m<10;m++){let y=m*2.4+t.id,_=Bt(y),v=Rt(y),S=a?35-m*2:32+6*Rt(m*7),b=o?48+Rt(m)*15:a?44+m*6:55+m*3,T=[e+_*13,n+6,s+v*13],A=[e+_*S*.64,n+b-15,s+v*S*.64],w=[e+_*S,n+b,s+v*S];if(i.bar(c,[e,n+19,s],T,4),i.bar(c,T,[e+_*30,n-6,s+v*30],2.5),i.bar(c,m<4?d:g,A,3.7),i.bar(c,A,w,2.4),h(w,25,a?10:16,23,y),o||!a&&m%2===0){let E=[w[0]+v*9,w[1]-22-m,w[2]-_*9];i.bar(c,w,E,.44),i.part("round",o?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let x=[e-6,n+(a?109:o?71:91),s];i.bar(c,g,x,4),h(x,a?15:32,19,28,t.id);break}default:ci(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function Z8(i,t,e,n,s,r,o){if(ce){for(let a=0;a<253;a++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(Rt(t*3.1+n))),t*1.7+n]);return}ha(i,_n,"sakura",0,o,[t,e,n],s*.88,Math.floor(100*r()));for(let a=1;a<253;a++)r()}function J8(i,t,e,n,s){for(let r of[-1,1]){let o=t+r*9*s;i.part("cylinder","#c83224",o,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",o,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",o-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[o,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([o,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function $8(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let o=0;o<r;o++){let a=s*(16-o*1.45),l=e+o*s*11;i.part("box","#ffdfaa",t,l+4*s,n,a*1.45,s*10,a*1.45);for(let c of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",t+f*a*.34,l+4*s,n+c*a*.73,s,10*s,s),i.part("box","#772536",t+c*a*.73,l+4*s,n+f*a*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",t+(f+.5)*a*.34,l+4*s,n+c*a*.74,a*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*a*.84,2*a,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[t+c*a*.72,l+10*s,n+f*a*.72],[t+c*a*1.05,l+13*s,n+f*a*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,a*1.46,s*8,a*1.46),i.part("roof","#297987",t,l+13*s,n,a*1.37,s*8,a*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function vu(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function np(i,t,e,n,s,r){let o=r()>.5?"#ff6350":"#fd74ae";i.bar(o,[t,e-1,n],[t,e+8*s,n],s);for(let a=0;a<5;a++){let l=a*2.4,c=t+Bt(l)*4*s,f=n+Rt(l)*4*s;i.bar(o,[t,e+(a+1)*s,n],[c,e+(a+3)*s,f],s*.68),i.bar(o,[c,e+(a+3)*s,f],[c,e+(a+7)*s,f],s*.65),i.part("ball","#ffdf98",c,e+(a+7)*s,f,s,s,s)}}function Q2(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let o=0;o<6;o++)i.part("ball","#fff399",t+5*s*Bt(o),e+16.6*s,n+5*s*Rt(o),1.2*s,s,1.2*s)}function Q8(i,t,e,n,s,r,o){let a=t.type;if(a==="sakura"){if(t.culture==="han"?(ci(i,t,e,n,s,0,2.45,o,!0),i.blocks.push([e,s,26])):$8(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])J8(i,l,Rn(t,l,c),c,1);if(o)for(let l of[-1,1])for(let c=0;c<8;c++){let f=49-c*12,u=8*Rt(.04*f)+l*(10+r()*3),h=Rn(t,u,f);i.part("box","#654353",u,h+2,f,.75,6,.75),i.part("box","#ffad46",u,h+5,f,1.7,2,1.7),i.part("roof","#224055",u,h+6.6,f,2.1,1.4,2.1),c%3===0&&Z8(i,u+17*l,h,f,1.12,r,!0)}}else if(a==="sky"){ci(i,t,e,n,s,0,1.55,o,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Vn/16,f=e+Bt(c)*29,u=s+Rt(c)*29,h=l%4?24:37;i.part("cylinder","#fff1cb",f,n+h/2-4,u,2.6,h+8,2.6),i.part("cylinder","#d79842",f,n+h,u,3.4,3,3.4),i.part("cone","#158b9b",f,n+h+8,u,4,15,4)}for(let l=0;l<50;l++){let[c,f]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(a==="spore"){Q2(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)Q2(i,e+Bt(l)*40,n,s+Rt(l)*40,1.7+r(),r)}else if(a==="coral"){for(let l=0;l<8;l++){let c=l*Vn/8,f=e+Bt(c)*32,u=s+Rt(c)*32;np(i,f,n,u,2.1,r),i.part("cylinder","#e6c087",f,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(a==="crystal")for(let l=0;l<13;l++){let c=e+Rt(l*2.4)*l*4,f=s+Bt(l*2.4)*l*4,u=100-l*6;vu(i,c,n-3,f,u,l%2?"#69bbda":"#9473da"),i.blocks.push([c,f,u*.18])}else return!1;return!0}var Lr=Ma.clone();Lr.onBeforeCompile=i=>{i.uniforms.breeze=_a,i.uniforms.washMap=wa,i.uniforms.guard=ya,i.uniforms.focus=hc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};ce&&(Lr.onBeforeCompile=ba.greens());var Rr=Lr.clone();ce&&(Rr.onBeforeCompile=ba.greens(!0),Rr.customProgramCacheKey=()=>"photo-sprigs",Rr.map=N2,Rr.alphaTest=.42);var c1=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",wu=i=>!c1(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),fc=ce?Rr.clone():null;ce&&(fc.alphaTest=0,fc.onBeforeCompile=Rr.onBeforeCompile,fc.customProgramCacheKey=()=>"solid-plant");var K8=[.62,.58,.2],t7=[.36,.6,.56];function e7(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return Jl("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return Jl(i,s,e,t);if(i==="sakura")return li("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return li("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return li("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return li("spread",s,e,{size:.92,tint:K8,dye:!0,flat:.36});if(i==="marsh")return li("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return li("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return li("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return li(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function ip(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let o="planted:"+s+e;Cr.has(o)||Cr.set(o,s==="coconut"?Jl("palm",34,e):s==="rush"?n1(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?n1(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?z2(s.slice(6),e,r[0][6]):li(s,21,e,{tint:"#fff2f5"}));let a=new Ba(Cr.get(o),s==="coconut"?fc:Rr,r.length);r.forEach(([,l,c,f,u,h],p)=>{Cn.position.set(l,c,f),Cn.rotation.set(0,h,0),Array.isArray(u)?Cn.scale.set(...u):Cn.scale.setScalar(u),Cn.updateMatrix(),a.setMatrixAt(p,Cn.matrix)}),a.instanceColor=new jr(new Float32Array(r.length*3),3),a.castShadow=a.receiveShadow=e,i.add(a)}}function n7(i,t){let e=c1(i),n=wu(i),s=i.biome==="prairie",r=i.biome==="marsh",o=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",a=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return n1(rand(571+i.style+t*701),{habitat:t?o:"",flower:a,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var Cr=new Map;function i7(i,t,e,n,s,r,o,a,l,c,f=!1){ha(i,_n,f?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(l*51),t,!0)}function s7(i,t,e,n,s=0){let r=new ti,o=i==="spore",a=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let l=i==="tundra";for(let c=0;c<4;c++){let f=(l?4:18)*(1-c*.19);r.part("cliff",l?"#71b4db":"#b74629",c*2,f*.39,Rt(c)*3,3,f,3,c),r.part("cliff",l?"#effbff":"#f78d51",c*2,f*.89,Rt(c)*3,2.56,f*.18,2.6,c)}}else if(i==="prairie")for(let l=0;l<9;l++){let c=Bt(l*2.4)*2,f=Rt(l*2.4)*2,u=1+e()*3;r.tri([c-.25,-1,f],[c+.25,-1,f+.3],[c+1,u,f],"#bb8c29"),r.part("ball","#ffda78",c+1,u,f,.25,.96,.29)}else if(a){let l=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",l,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Bt(c)*5,1,Rt(c)*5,2,4*e(),3)}else if(i==="crystal"){if(vu(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let l=0;l<5;l++)vu(r,Bt(l)*4,-2,Rt(l)*4,7+e()*9,l%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let l of[-1,1])r.bar("#379851",[0,4+l,0],[4*l,6+l,0],1),r.bar("#61b356",[4*l,6+l,0],[4*l,11+l,0],1),r.part("round","#fd5866",4*l,11+l,0,1.1,.92,1.25)}else if(i==="coral"&&n)np(r,0,0,0,1.5,e);else if(o){let l=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",l,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let f=c*2.4,u=2+e()*5;r.part("ball","#ffedc3",Bt(f)*u,14+4.85*yu(1-u*u/64),Rt(f)*u,1,.45,1)}}}else ha(r,_n,i,t,n,[0,0,0],1,s);return r.finish(Lr).geometry}function r7(i,t){let e=new ti,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),o=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",a=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,f=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,f],[c+.21,-.32,f+.08],[c+.42,u,f+.24],l%4?o:a)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let f=c*.66,u=1.32-t()*.64,h=Rt(c);for(let p=0;p<5;p++){let d=p*Vn/5;e.tri([f,u,h],[f+Bt(d)*.48,u+.35,h+Rt(d)*.48],[f+Bt(d+1)*.5,u+.22,h+Rt(d+1)*.5],c===0?"#fffbe1":l)}e.tri([f-.12,u+.12,h],[f+.17,u+.12,h+.08],[f,u+.37,h+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,f=t()*6-3,u=t()*Vn,h=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,f,h,h*.61,h*.81,u);else{let p=Bt(u)*h,d=Rt(u)*h,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-p,.06,f-d],[c+d*.5,.12,f-p*.5],[c+p,.06,f+d],g),e.tri([c-p,.06,f-d],[c-d*.5,.07,f+p*.5],[c+p,.06,f+d],g)}}return e.finish(Lr).geometry}function o7(i,t){let e=new ti;return ha(e,_n,i,0,t),e.finish(Lr).geometry}function K2(i,t,e,n){let s=n===3,r=s?48:144,o=ce&&s?[]:null,a=o?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],f=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),h=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let b=0;b<h;b++){let T=(t+l())*r,A=(e+l())*r,w=.65+l()*.86,E=l()*Vn,I=Rt(T*.015+i.id)*Bt(A*.012)+.41*Rt(A*.027+T*.023);if(I<-.53||coastDistance(i,T,A)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&ee(T)>26&&ee(T)<171&&ee(A)<181||roadDistance(i,T,A)<(s?5.5:15)||i.districts.some(z=>{let V=T-z.x,N=A-z.z;if(z.kind==="ward")return ee(V*z.dz-N*z.dx)<40&&ee(V*z.dx+N*z.dz)<z.end/2+23;if(!s&&z.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&ee(T)<183&&ee(A)<189)return!0;if(z.kind==="capital")return ee(V)<212&&ee(N)<212||ee(V)<46&&N>0&&N<320;if(z.kind==="town"||z.kind==="port"){let k=z.kind==="town"?148:122;if(ee(V)<k&&ee(N)<70||ee(N)<k&&ee(V)<70)return!0}return["port","manor","farm"].includes(z.kind)?ee(V)<94&&ee(N)<106:s?z.kind==="town"&&ee(V)<69&&ee(N)<69:V*V+N*N<(z.kind==="town"?100:120)**2||ee(V)<34&&N>0&&N<211}))continue;let M=n===0?Mu(i,T,A,coastDistance(i,T,A)):Rn(i,T,A,o);Cn.position.set(T,M,A),Cn.rotation.set(0,E,0);let P=w*(s?.91:1.02+.42*I);Cn.scale.set(P,P*(s?1:1.1+.25*Rt(T)),P);let D=ji(i,T,A);if(f.push(D.dark,D.magic,D.play),Cn.scale.y*=1+.32*D.magic+.29*D.dark,Cn.updateMatrix(),o){let z=Cn.matrix.elements;z[1]=z[0]*o[0]+z[2]*o[1],z[9]=z[8]*o[0]+z[10]*o[1]}c.push(...Cn.matrix.elements)}if(!c.length)return null;let p=ji(i,(t+.5)*r,(e+.5)*r),d=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<p.power*.78,g=p.play>.48?"candy":p.dark>.39?"thorn":"gem",x=ce&&c1(i),m=ce&&wu(i),y=ce||s||d||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,_=o?i.biome+":"+i.style+":under"+a+":"+x+":"+m:d?g+n+(x?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+y+(x?"ice":m?"dry":"");if(ce&&!Cr.has(_)){let b=n===2,T=d&&x&&g!=="thorn"?li("pine",61,b,{size:.86,snow:!0,tint:"#c9dcd8"}):d?g==="thorn"?li("bare",91,b,{size:.95}):g==="candy"?li("blossom",37,b,{size:1.05}):m?li("spread",53,b,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):li("ash",53,b,{size:.95,tint:t7,dye:!0}):s?n7(i,a):e7(i.biome,i.style,b,x);T&&Cr.set(_,T)}Cr.has(_)||Cr.set(_,d?o7(g,n===2):s?r7(i,rand(571)):s7(i.biome,i.style,rand(159+i.style),n===2,y));let v=Cr.get(_),S=new Ba(v,v.userData.solidPlant?fc:v.userData.photo?Rr:v.attributes.uv?au(Lr):Lr,c.length/16);return S.instanceMatrix.array.set(c),S.instanceColor=new jr(new Float32Array(f),3),S.castShadow=n===2,S.receiveShadow=n>=2,S}function a7(i){let t=[],e=new ti,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,o,a]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let u=f*2.4+i.id*.37,h=.21+n()*.61,p=Bt(u)*i.w*h,d=Rt(u)*i.h*h;f||(p=-Ti(451,i.w*.23),d=-Ti(874,i.h*.31));let g=coastDistance(i,p,d);if(g<270||i.sites.some(I=>As(p-I.x,d-I.z)<450)||roadDistance(i,p,d)<360)continue;let x=Ti(g*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],y=s||i.biome==="tundra"||m==="horn"&&x>470&&i.relief==="cordillera",_=Ti(roadDistance(i,p,d)*.74,g*.72,...i.sites.map(I=>(As(p-I.x,d-I.z)-(I.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*Vn,S=n()*.44-.22,b=n()*Vn,T=Rn(i,p,d)+x*.9,A={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],w=[],E=18;t.push([p,d,_*(m==="spine"?.36:.68)+2]);for(let I=0;I<A.length;I++){let H=[],M=[0,.15,.36,.56,.75,.9,.97,1][I];for(let P=0;P<E;P++){let D=P*Vn/E,z=.14*Rt(5*D+v+M)+.095*Bt(8*D-2*M)+.11*Rt(3*D+v),V=A[I]*(.94+z+.05*n()),N=_*(V*Bt(D)+M*S),k=_*V*Rt(D)*(m==="spine"?.5:.87),R=p+N*Bt(b)-k*Rt(b),O=d+k*Bt(b)+N*Rt(b),U=T-x*(1-M)*.93;I?I<7&&(U+=x*((n()-.5)*.072+.09*z+.038*Rt(4*D+v))):U=Math.min(U,Rn(i,R,O))-32,m==="caldera"&&I>5&&(U-=x*(I===6?.17:.26)),H.push([R,U,O])}if(I===1)for(let[P,,D]of H)t.push([p+.89*(P-p),d+.89*(D-d),_*.25+2]);w.push(H)}for(let I=1;I<w.length;I++)for(let H=0;H<E;H++){let M=(H+1)%E,P=w[I-1][H],D=w[I-1][M],z=w[I][M],V=w[I][H],N=I/7,k=.5+.5*Bt(5*H+v),R=_n(r).clone().lerp(_n(o),.24+.46*N+.25*k);m==="mesa"&&R.multiplyScalar(I%2?.97:.71),y?R.lerp(_n("#f1f9ff"),le((N-.53+.23*Bt(3*H+v))*3.8)):m==="caldera"&&I>5?R.lerp(_n("#ff6225"),I===7?.94:.35):m!=="horn"&&m!=="spine"&&R.lerp(_n(a),le((N-.72)*3.9)*.84),e.tri(P,V,D,R),I<7&&e.tri(D,V,z,R)}}if(!e.p.length)return null;let c=e.finish(bu);return c.userData.blocks=t,c.castShadow=!1,c}function gu(i,t,e,n,s){let[r,o,a]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,f=130/c,u=l?2:s.paving===0?1:6,h=12/u;for(let p=0;p<2;p++){let d=(g,x)=>{let m=t+(p?g:x),y=e+(p?x:g);return[m,n(m,y)+.105,y]};for(let g=-c/2;g<c/2;g++){let x=g*f;if(!(p&&ee(x+f/2)<5))for(let m=0;m<u;m++){let y=m*h-6,_=u>2&&(m===0||m===u-1)?a:(m+g)%3?r:o,v=x+f-(l?.15:.04),S=d(x,y),b=d(v,y),T=d(v,y+h-.04),A=d(x,y+h-.04);i.tri(S,b,T,_),i.tri(T,A,S,_)}}}}function c7(i,t,e,n){let s=new ti,r=rand(i.id*7919+e*3517+6931),o=(l,c)=>Rn(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,f=o(l,c);if(i.alien?d2(s,i,l,f,c):Q8(s,i,l,f,c,r,n)||Y8(s,i,l,f,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ci(s,i,60,o(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let h of[-1,1])for(let p=0;p<u;p++){let d=h*(87+(i.type==="canal"?24:0)),g=(p-1)*119;coastDistance(i,d,g)<134||(s1(s,i,d,g,o,rand(32191+i.id*179+p*691+h),n),n&&gu(s,d,g,o,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let h=37-36*u;for(let p=-10;p<10;p++){let d=p*2,g=f+22+.032*d*d;if(s.bar("#623944",[d,g,h],[d+2,f+22+.032*(d+2)**2,h],.083),p%2===0){s.part("round",p%4?"#f73929":"#ff9d30",d,g-1.3,h,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",d,g-1.3+x,h,.45,.33,.45);s.part("cone","#ffc960",d,g-2.86,h,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?j2(s,i,t,o,r,n,s1,gu):t.kind==="ward"?Z2(s,i,t,o,n):t.kind==="town"?(s1(s,i,t.x,t.z,o,r,n),n&&gu(s,t.x,t.z,o,i)):J2(s,i,t.x,t.z,o,r,n,t.kind);let a=s.finish(Pr);if(a.userData.blocks=s.blocks,ce&&ip(a,s,n),t.kind==="port"){a.userData.fleet=[];for(let l of[-1,1]){let c=new ti;if(!g2(c,i,t,l))continue;let f=c.finish(Pr);f.castShadow=n,a.add(f),a.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(Pr);l.position.set(t.x,o(t.x,t.z)+62,t.z+24),l.castShadow=n,a.add(l),a.userData.rotor=l}return a.castShadow=a.receiveShadow=n,a}function l7(i,t,e){let n=new ti,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,o=i.type==="volcano"||i.type==="ridge",a=r?"#7498b9":o?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let f=(t+s())*144,u=(e+s())*144,h=coastDistance(i,f,u);if(h<1||h>68||i.port&&ee(f-i.port.x)<26&&ee(u-i.port.shore)<130||roadDistance(i,f,u)<14)continue;let p=Rn(i,f,u),d=ji(i,f,u),g=Rt(f*.044+i.id)+Bt(u*.059);if(g>.73||r&&s()<.37){let x=.45+s()*1.34;for(let m=0;m<5;m++){let y=f+Rt(m*2.4)*m*x,_=u+Bt(m*2.4)*m*x,v=Rn(i,y,_),S=(2.1-.39*m)*x;n.part("ball",m%2?"#807976":a,y,v-.16,_,S,.58*S,.74*S,m),r&&n.part("ball","#e5faff",y,v+.19*S,_,S*.95,.46*S,.72*S,m)}}else if(h>27&&!r&&!o){if(h>42&&s()<.15&&["palm","coral"].includes(i.biome))if(ce){(n.photo??=[]).push(["coconut",f,p,u,.56,g*4]);for(let m=0;m<10;m++)s()}else j8(n,f,p,u,.72,s);ce&&(n.photo??=[]).push([i.wet?"rush":"dune",f,p,u,.82+g*.09,f+u]);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let y=m*2.4,_=f+2.8*Rt(y)*s(),v=u+2.8*Bt(y)*s(),S=p+1+s()*2.2;ce||n.tri([_-.26,p-.52,v],[_+.21,p-.5,v+.15],[_+2*Rt(y),S,v+Bt(y)],m%4?x:"#ead88b")}if(d.magic>.38)for(let m=0;m<3;m++)n.part("ball",d.glow,f+Rt(m*3)*2,p+2.16,u+Bt(m*3)*2,.46,.44,.42)}else if(h>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,p+.04,u-1],[f+3,p+.19,u+1],.43),n.bar("#bb9465",[f,p+.21,u],[f-1,p+.54,u+2],.25);else if(h<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let y=m*Vn/5;n.tri([f-.19*Bt(y),p+.1,u+.19*Rt(y)],[f+.19*Bt(y),p+.12,u-.19*Rt(y)],[f+Rt(y)*.85,p+.11,u+Bt(y)*.85],x)}n.part("ball",x,f,p+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(Pr);return ce&&ip(l,n,!1),l.castShadow=!1,l}function f7(i,t){let e=new Map,n=-1e6,s=0;function r(a){a&&(i.remove(a),a.isInstancedMesh?a.dispose():a.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function o(a,l,c=!1){if(!(!c&&As(n-a,s-l)<20)){n=a,s=l;for(let f of worlds){let m=function(b,T){if(!g.has(b)){let A=T();g.set(b,A),A&&(A.position.set(f.x,0,f.y),i.add(A))}return x.add(b),g.get(b)},_=function(b,T,A){let w=Math.floor((u-T)/b),E=Math.floor((u+T)/b),I=Math.floor((h-T)/b),H=Math.floor((h+T)/b);for(let M=w;M<=E;M++)for(let P=I;P<=H;P++){let D=(M+.5)*b,z=(P+.5)*b,V=As(D-u,z-h);V>T||ee(D)>1.25*f.w+b||ee(z)>1.25*f.h+b||A(M,P,V)}},u=a-f.x,h=l-f.y,p=e.get(f);if(ee(u)>1.25*f.w+2900||ee(h)>1.25*f.h+2900){if(p){for(let b of p.parts.values())r(b);e.delete(f)}continue}planRoads(f);let d=p||{parts:new Map,blocks:[]},g=d.parts,x=new Set;d.rotors=[],d.fleet=[],d.blocks=[],e.set(f,d);let y=m("p",()=>a7(f));if(y)for(let b of y.userData.blocks)ee(u-b[0])<510&&ee(h-b[1])<510&&d.blocks.push(b);for(let b=0;b<f.districts.length;b++){let T=f.districts[b],A=As(u-T.x,h-T.z);if(A>(T.kind==="ward"?1320:2300))continue;let w=A<(T.kind==="capital"?525:390),E=m("s"+b+":"+w,()=>c7(f,T,b,w));w&&d.blocks.push(...E.userData.blocks),E.userData.fleet&&d.fleet.push(...E.userData.fleet),E.userData.rotor&&d.rotors.push(E.userData.rotor)}_(o1,2620,(b,T,A)=>{let w=A<645;m("g"+b+":"+T+":"+w,()=>q8(f,b,T,w))});let v=t.mode==="lite",S=t.mode==="ultra";_(144,v?650:S?1030:870,(b,T,A)=>{let w=A<(v?105:S?225:160)?2:0;m("t"+b+":"+T+":"+w,()=>K2(f,b,T,w))}),ee(coastDistance(f,u,h))<510&&_(144,335,(b,T)=>m("beach"+b+":"+T,()=>l7(f,b,T))),_(48,v?74:S?142:113,(b,T)=>m("f"+b+":"+T,()=>K2(f,b,T,3)));for(let[b,T]of g)x.has(b)||(r(T),g.delete(b))}}}return{nearby:e,stream:o}}var h7=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function u7(i){let t=new qt,e=[],n=new Si;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let S=new Si;S.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),S.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),S.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let T=0;T<5;T++)S.part("ball","#ffe69e",(3+2*T)*v,.11*T,-2+.5*T,.63,.26,1.2);let b=S.finish();b.position.x=1.4*v,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new qt,r=new Si,o=new Si;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let S of[-1,1])r.part("cliff","#318579",4*v,3,2.35*S,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);o.bar("#47a085",[0,0,0],[-4,15,0],2),o.part("round","#5fc9a6",-6,15,0,4.5,3,3),o.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])o.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),o.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),o.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let a=o.finish();a.position.set(-4,8,0),s.add(r.finish(),a),i.add(s);let l=ep.clone();for(let v of[s,t])v.traverse(S=>{S.isMesh&&(S.material=l)});let c=rand(4841),f=430,u=new Ae,h=new Ke(new Float32Array(3*f),3),p=Array.from({length:f},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",h);let d=new Yr(u,new pr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));d.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},d.frustumCulled=!1,i.add(d);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(v,S)=>v-S*Math.floor(v/S)-S*.5,m=-9999,y=0,_=!1;return(v,S,b,T,A,w,E)=>{let I=w.power*E;l.color.setRGB(1,1,1).lerp(w.stone,.73*I),l.emissive.copy(w.glow).multiplyScalar(.057*I);let H=S?.type;if(s.visible=["pine","forest","spore","cactus"].includes(H),s.visible){let R=v*.21,O=22+4*Bt(R),U=103+4*Rt(R);s.position.set(S.x+O,Rn(S,O,U),S.y+U),s.rotation.y=.28+.15*Rt(R),a.rotation.z=.24+.36*Rt(v*.8),a.rotation.x=.17*Bt(R)}As(b-m,A-y)>330&&(m=b,y=A,_=!S);let M=v*.19,P=m+Rt(M)*84,D=y-(_?142:34)-Bt(M)*56,z=islandAt(P,D),V=1-le((As(P-b,D-A)-58)/48),N=_?4+8*Rt(2*M)+V*(T+52):T+55+13*Rt(M);if(t.position.set(P,cn(N,z?Rn(z,P-z.x,D-z.y)+35:0),D),t.rotation.set(.09*Bt(2*M),-Kn/2-M,.17*Rt(M),"YXZ"),e[0].rotation.z=Rt(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,d.visible=!!g[H]||I>.015,!d.visible)return;d.material.opacity=g[H]?.84:I*.83,d.material.size=.33+.24*w.magic*E,d.material.color.setHex(g[H]||16772524).lerp(w.glow,I);let k=["snow","sakura","sky","crystal"].includes(H);for(let R=0;R<f;R++){let[O,U,L]=p[R],C=1.2+I*3.4;h.setXYZ(R,b+x(O-b+Rt(v+R)*C+v*2,86),T+14+x(U-T+v*(k?-3:2)+I*Rt(v*.81+R)*3,48),A+x(L-A+Bt(v+R)*C,86))}h.needsUpdate=!0}}var a1=`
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
`,d7=a1+`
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
}`,tp=ce?{sky:L2(a1),sea:D2(a1)}:null,p7=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,m7=a1+`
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
}`,lc={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function g7(i){let t=new Ae,e=[],n=rand(52);for(let o=0;o<1100;o++){let a=n()*120,l=n()*75,c=n()*120;e.push(a,l,c,a,l,c)}t.setAttribute("position",new $t(e,3));let s={clock:{value:0},force:{value:0}},r=new ol(t,new Ln({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(o,a)=>{r.visible=a>.01,s.clock.value=o,s.force.value=a}}window.makeVista=function(i){let t=new Oo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ce?lh:fl;let e=new bs,n=new Wn(61,1,.34,6500);e.fog=new nl(13494772,57e-5);let s=new Xo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new Go(16776703,10205642,1.85),o=new Wo(16762497,0,47,1.5);e.add(s,s.target,r,o);let a={value:0},l={value:0},c=u7(e),f={value:0},u=(ce?h2:R2)(t,e,n,a,l,f),h=Es(ce?12833757:13494772),p=Es(ce?14722434:16755322),d=Es(ce?2503247:3690377),g=new At,x=Es(16772816),m=Es(9555967),y=Es(16750417),_=g7(e),v={grain:wa,surfaces:Zh,reliefs:Jh,cloudRoll:P2(rand(819)),solar:{value:Ir()},luna:{value:Ir()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Es(16777215)},t:{value:0},dusk:a,night:l,horizonTint:{value:Es(16777215)},zenith:{value:Es(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:lc.clear[4]}},S=new ae(new al(5260,42,24),new Ln({side:Xn,vertexShader:h7,fragmentShader:ce?tp.sky:d7,uniforms:v,depthWrite:!1})),b=new ae(new ys(2,2,96,96),new Ln({vertexShader:p7,fragmentShader:ce?tp.sea:m7,uniforms:v}));b.frustumCulled=!1,b.rotation.x=-Kn/2,e.add(S,b);let T=rand(905),A=new Ae,w=[];for(let tt=0;tt<120;tt++)w.push((T()<.5?1:-1)*(1+T()*2),T(),T());A.setAttribute("position",new $t(w,3));let E=new Yr(A,new pr({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let I=b2(Si,{Group:qt}),H=Wl(ti,{Group:qt});e.add(I.group,H),ce&&H.traverse(tt=>{tt.isMesh&&tt.geometry.attributes.mat&&(tt.material=Ma.clone(),tt.material.onBeforeCompile=ba.built(!0),tt.material.customProgramCacheKey=()=>"real-boat")});let M=new ti;for(let tt=0;tt<4;tt++){let it=tt*1.53+.32,ft=Rt(it)*781,Z=Bt(it)*781,q=125+tt*20;M.part("ball","#776355",ft,q,Z,58,32,49),M.part("cylinder","#88bd4a",ft,q+20,Z,44,7,44);for(let at=0;at<7;at++)M.part("round","#fffdfa",ft+Bt(at)*31,q-9,Z+Rt(at)*31,26,12,24),M.part("cone","#317b4c",ft+Bt(at)*26,q+33,Z+Rt(at)*26,8,26,8);M.part("cylinder","#ffdf9d",ft,q+38,Z,10,31,10),M.part("cone","#198287",ft,q+66,Z,13,29,13)}let P=M.finish();e.add(P);let D=new ti;for(let tt=0;tt<45;tt++){let it=tt*2.4,ft=69+T()*270,Z=38+T()*117,q=Rt(it)*ft,at=Bt(it)*ft;D.part("round",tt%3?"#ff6b32":"#ffb44e",q,Z,at,1.65,2.7,1.65),D.part("cylinder","#77333d",q,Z-2,at,1.27,.42,1.27),D.part("ball","#fff3ad",q,Z-2.3,at,.74,.85,.74),D.part("box","#e34530",q,Z-3.61,at,.25,2,.13)}let z=D.finish(Pr);z.castShadow=!1,e.add(z);let V=[];for(let tt=0;tt<9;tt++){let it=new qt;for(let ft of[-1,1]){let Z=new ti;Z.tri([0,0,0],[ft*2,.5,0],[0,0,1.1],"#fffefa"),Z.tri([ft*2,.5,0],[ft*3.4,.22,.6],[0,0,1.1],"#fffbec"),it.add(Z.finish())}V.push(it),e.add(it)}let N={mode:"balanced"},{nearby:k,stream:R}=f7(e,N),O=w2(e,ti,Rn),U=O2(e,Si,Rn),L=W2(e,Si,Rn,worlds,climateAt),C=E2(e,Si,Rn,worlds),B=v2(e,Si,Rn),W=q2(e,Si,Rn),Y=V2(Si,e,Rn,k),J=M2(e,Si,ti,xa,islandAt,I),$=null;function F(tt,it,ft,Z){let q=tt/1e3,at=Play.cave,ht=at.x,dt=at.z,ut=J.below;if(!$){$=e.children.filter(gt=>gt.visible&&!gt.isLight&&gt!==J.group&&gt!==J.points&&gt!==ut.g&&gt!==I.group&&gt!==s.target);for(let gt of $)gt.visible=!1}e.background=ut.color,e.fog.color.copy(ut.color),e.fog.density=.0085,s.intensity=.35,s.color.copy(m),s.position.set(ht+40,90,dt+60),s.target.position.set(ht,0,dt),r.intensity=at.dark?.28:.85,r.color.set(ut.lampc),o.color.set(16767392),o.position.set(ht,6.5,dt),o.intensity=at.dark?70:120,I.group.userData.tick(q,walking,gait),(walking||Play.facing>Play.time)&&(X=Kn/2-dir);let _t=jumpHeight();I.group.visible=!Z,H.visible=!1,E.visible=!1,I.group.position.set(ht,_t+(walking?.19*ee(Rt(gait)):0),dt),I.group.rotation.y=X,Play.pose(q,J);let bt=cn(.74,Ti(1.3,ft+.45)),Et=30/zoom;Z?(n.position.set(ht,5.5+_t,dt),n.lookAt(ht+Rt(it),5.5+_t+Math.tan(.28-ft),dt-Bt(it))):(n.position.set(ht-Rt(it)*Et*Bt(bt),3+Rt(bt)*Et,dt+Bt(it)*Et*Bt(bt)),n.lookAt(ht+Rt(it)*3,2.5,dt-Bt(it)*3)),ya.value.y=-1e4,hc.value.set(ht,3,dt),a.value=0,l.value=.4,_a.value=q,u()}ot.stage=J,ot.folk=wr;let X=Kn,Q=1,j=0,G=0,nt=0;function lt(){let tt=N.mode==="lite",it=N.mode==="ultra",ft=tt?82e4:it?4e6:185e4;Q=Math.min(it?cn(1.35,devicePixelRatio||1):devicePixelRatio||1,tt?.87:it?2.35:1.55,yu(ft/(innerWidth*innerHeight))),t.setPixelRatio(Q),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}lt(),addEventListener("resize",lt);function ot(tt,it,ft,Z,q){let at=typeof Play<"u"&&Play.on;if(at&&Play.cave&&J.below)return F(tt,ft,Z,q);if($){for(let Te of $)Te.visible=!0;$=null,e.background=null,o.color.set(16762497)}let ht=player.x,dt=player.y,ut=tt/1e3,_t=xa(it,ht,dt),{weather:bt,strength:Et,offshore:gt,coast:pt}=it?{weather:it.weather,strength:1}:climateAt(ht,dt),[Tt,It,Dt,Pt,Ut]=lc[bt]||lc.clear,Ft=Pt*Et,Gt=bt==="aurora"?Et:0,ct=Bt(ut*Vn/360),Mt=l.value=le((.08-ct)*2.3),K=a.value=le(1-ee(ct-.08)*2.1),rt=ut*Vn/360,mt=v.solar.value.set(.47-.38*Rt(rt),.41*ct+.044,-.88).normalize(),yt=v.luna.value.set(-.36+.4*Rt(rt),-.42*ct+.03,-.9).normalize();s.intensity=(2.32-Mt*1.16)*(1-Ft*.61),s.color.copy(x).lerp(y,K).lerp(m,Mt),r.intensity=1.91-.97*Mt-.31*K,r.color.setHex(16776703).lerp(m,Mt).lerp(_n(Tt),Et*.25),e.fog.color.copy(h).lerp(_n(Tt),Et).lerp(p,K*.91).lerp(d,Mt*.94),e.fog.density=lc.clear[4]+(Ut-lc.clear[4])*Et;let Ct=it||pt,Nt=Ct?ji(Ct,ht-Ct.x,dt-Ct.y):tc,Ht=it?1:1-le(gt/650),Lt=Nt.dark*Ht,Xt=Nt.magic*Ht,Wt=Nt.power*Ht;o.position.set(ht,_t+6,dt),o.intensity=(3+41*Mt)*Lt,c(ut,it,ht,_t,dt,Nt,Ht),v.gloom.value=Lt,v.spell.value=Xt,v.joy.value=Nt.play*Ht,v.ember.value=Nt.red*Ht,v.realmSky.value.copy(Nt.sky).lerp(_n(9413557),ce?.45:0).multiplyScalar(1-.83*Mt).convertLinearToSRGB(),(ce?e.fog.color.lerp(g.copy(Nt.fog).lerp(_n(11451590),.5),Wt*.72):e.fog.color.lerp(Nt.fog,Wt*.89)).multiplyScalar(1-Wt*.66*Mt),e.fog.density+=Nt.mist*Ht,s.intensity*=1-.63*Lt+.17*Xt,s.color.lerp(Nt.glow,Wt*.31),r.color.lerp(Nt.fog,Wt*.48),r.intensity*=1-.41*Lt+.15*Xt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(_n(It)).multiplyScalar(1-Mt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=Et*Dt,v.storm.value=Ft,v.t.value=ut,v.curtain.value=Gt*(.56+.44*Mt),v.bow.value=(1-Lt)*(bt==="bloom"||bt==="rain"?Et:0)*(1-Mt),f.value=Ct?.alien?Ht:0,f.value&&(e2(Ct.alien,Ht,e,r,s,v,Mt),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),_(ut,Ft),R(ht,dt),ya.value.y=-1e4,B(ut,it,ht,dt,N.mode,ya.value),ot.visitor=C.update(ut,it,ht,dt,N.mode),L(ut,it,ht,_t,dt),U(ut,it,ht,dt),ot.action=O(ut,it,ht,dt);for(let Te of k.values())Te.fleet.forEach((ze,ui)=>ze.position.y=.26*Rt(ut*1.6+ui*2));Y(ut,it,ht,dt,Nt,N.mode),W(ut,it,ht,dt,Mt,dir,gt);for(let Te of k.values())for(let ze of Te.rotors)ze.rotation.z=ut*.44;b.position.set(ht,0,dt),S.position.set(ht,_t,dt),P.position.set(ht,cn(_t+40,it?.type==="sky"?525:154)+Rt(ut*.3)*6,dt),z.visible=!!it&&["spore","sakura","town"].includes(it.type),z.visible&&z.position.set(it.x+Rt(ut*.13)*21,23+Rt(ut*.31)*7,it.y+Bt(ut*.11)*19),P.visible=it?.type==="sky"||bt==="bloom"&&Et>.45,s.target.position.set(ht,_t,dt),s.position.copy(mt).lerp(yt,Mt),s.position.y=cn(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Te=0;Te<V.length;Te++){let ze=V[Te],ui=ut*.11+Te*.74;ze.position.set(ht+Rt(ui)*(90+12*Te),38+_t+Rt(Te*5)*12,dt+Bt(ui)*131),ze.rotation.y=ui,ze.children[0].rotation.z=Rt(ut*4+Te)*.4,ze.children[1].rotation.z=-ze.children[0].rotation.z}if(_a.value=ut,I.group.userData.tick(ut,walking,gait),H.userData.tick(ut,walking),(walking||dir===-Kn/2||at&&Play.facing>Play.time)&&(X=Kn/2-dir),!walking&&I.group.userData.bones){let Te=cn(0,Bt(X+ft));I.group.userData.bones.head.rotation.x-=Te*Ti(.21,cn(0,Z-.11)*.54)}I.group.visible=!!it&&!q,H.visible=!it&&!q;let fe=it&&typeof jumpHeight=="function"?jumpHeight():0;I.group.position.set(ht,_t+fe+(walking?.19*ee(Rt(gait)):0),dt),I.group.rotation.y=X;for(let Te=0;Te<2;Te++){let ze=walking?Rt(gait+Te*Kn):0;I.legs[Te].rotation.x=ze*.69+fe*(Te?.15:-.2),I.arms[Te].rotation.x=-ze*.52-fe*.26}let ei=Rt(ht*.086+dt*.044+ut*1.45)+.57*Bt(ht*.14-dt*.094-ut*1.93);H.position.set(ht,.16+ei*(.26+.23*Ft),dt),H.rotation.set(.03*Rt(ut),X,.055*Rt(1.5*ut),"YXZ");let ni=(it?25:42)/zoom,$s=it?5.5+fe*(q?1:.32):9;if(E.visible=walking&&!it,E.visible){E.position.set(ht,0,dt),E.rotation.y=X;let Te=A.attributes.position;for(let ze=0;ze<120;ze++){let ui=(w[ze*3+2]+ut*1.3)%1;Te.setXYZ(ze,w[ze*3]*(1+ui*1.9),.15+w[ze*3+1]*(1-ui),-3-23*ui)}Te.needsUpdate=!0}if(at&&Play.pose(ut,J,{fog:e.fog,light:s,ambient:r,lantern:o,boat:H}),q)n.position.set(ht,_t+$s,dt),n.lookAt(ht+Rt(ft),_t+$s+Math.tan(.28-Z),dt-Bt(ft));else{let Te=ht-Rt(ft)*ni*Bt(Z),ze=dt+Bt(ft)*ni*Bt(Z),ui=islandAt(Te,ze);n.position.set(Te,cn(_t+$s+Rt(Z)*ni,2+xa(ui,Te,ze)),ze),n.lookAt(ht,_t+$s+ni*.173,dt)}at&&Play.shake>0&&(n.position.x+=(Math.random()-.5)*Play.shake,n.position.y+=(Math.random()-.5)*Play.shake),hc.value.set(ht,_t+3,dt),u();let ao=tt-j;j=tt,ao>0&&ao<2e3&&(nt+=ao,++G===25&&(N.mode!=="ultra"&&nt/25>32&&Q>.77&&(Q*=.83,t.setPixelRatio(Q),u()),nt=G=0))}return ot.grade=(tt,it,ft,Z,q)=>Math.abs(xa(tt,it+Z*10,ft+q*10)-xa(tt,it,ft))*.1,ot.landAt=tt=>{let it=islandAt(tt.x,tt.y);if(!it)return;R(tt.x,tt.y,!0);let ft=k.get(it).blocks.slice();if(it.type==="ridge"){for(let[q,at]of k)if(q!==it&&q.type==="ridge")for(let[ht,dt,ut]of at.blocks)ft.push([ht+q.x-it.x,dt+q.y-it.y,ut])}let Z=(q,at)=>!ft.some(([ht,dt,ut])=>(q-it.x-ht)**2+(at-it.y-dt)**2<ut*ut);if(!Z(tt.x,tt.y))for(let q=3;q<cn(it.w,it.h);q+=3)for(let at=0;at<36;at++){let ht=tt.x+Rt(at*Vn/36)*q,dt=tt.y+Bt(at*Vn/36)*q;if(Z(ht,dt)&&islandAt(ht,dt)===it){tt.x=ht,tt.y=dt;return}}},ot.blocked=(tt,it)=>{let ft=islandAt(tt,it),Z=k.get(ft);if(!Z)return!1;function q(at,ht){return ht.blocks.some(([dt,ut,_t])=>{let bt=at.x+dt,Et=at.y+ut,gt=(tt-bt)**2+(it-Et)**2;return gt<_t*_t&&gt<(player.x-bt)**2+(player.y-Et)**2})}if(q(ft,Z))return!0;if(ft.type==="ridge"){for(let[at,ht]of k)if(at!==ft&&at.type==="ridge"&&q(at,ht))return!0}return!1},ot.free=(tt,it)=>{let ft=islandAt(tt,it),Z=k.get(ft);return!!Z&&!Z.blocks.some(([q,at,ht])=>(tt-ft.x-q)**2+(it-ft.y-at)**2<(ht+1.5)**2)},ot.height=(tt,it)=>xa(islandAt(tt,it),tt,it),ot.legend=i1,ot.sightings=L.sites,ot.quality=tt=>{if(!["lite","balanced","ultra"].includes(tt)||tt===N.mode)return;N.mode=tt,nt=G=0,Yh.value=tt==="lite"?0:1;let it=tt==="ultra"?2048:tt==="lite"?512:1024;s.shadow.mapSize.set(it,it),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=tt!=="lite",lt(),R(player.x,player.y,!0)},ot.operate=O.activate,ot.skySpecies=fu,ot.visitors=C,ot.population=tt=>[x2(tt),i1(tt)].filter(Boolean).join(" \xB7 "),ot.realm=ji,ot.routeNames=o2,ot};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
