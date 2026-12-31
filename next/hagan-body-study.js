(()=>{var Vp=0,Pu=1,Hp=2;var qf=1,Ch=2,di=3,ki=0,gn=1,wn=2,Bi=0,Ks=1,Lu=2,Du=3,Uu=4,Gp=5,us=100,Wp=101,Xp=102,qp=103,Yp=104,Zp=200,Jp=201,$p=202,Kp=203,rl=204,ol=205,jp=206,Qp=207,t0=208,e0=209,n0=210,i0=211,s0=212,r0=213,o0=214,al=0,cl=1,ll=2,er=3,hl=4,ul=5,fl=6,dl=7,Rh=0,a0=1,c0=2,ti=0,l0=1,h0=2,u0=3,Ih=4,f0=5,d0=6,p0=7,Nu="attached",m0="detached",Yf=300,nr=301,ir=302,pl=303,ml=304,Ca=306,ms=1e3,ps=1001,gl=1002,En=1003,g0=1004;var Ao=1005;var jn=1006,Sc=1007;var mi=1008;var xi=1009,Zf=1010,Jf=1011,zr=1012,Ph=1013,gs=1014,Qn=1015,jr=1016,Lh=1017,Dh=1018,sr=1020,$f=35902,Kf=1021,jf=1022,Pn=1023,Qf=1024,td=1025,js=1026,rr=1027,ed=1028,Uh=1029,nd=1030,Nh=1031;var Fh=1033,jo=33776,Qo=33777,ta=33778,ea=33779,_l=35840,xl=35841,vl=35842,yl=35843,Ml=36196,bl=37492,Sl=37496,wl=37808,El=37809,Al=37810,Tl=37811,Cl=37812,Rl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Fl=37820,Ol=37821,na=36492,Bl=36494,kl=36495,id=36283,zl=36284,Vl=36285,Hl=36286;var ia=2300,Gl=2301,wc=2302,Fu=2400,Ou=2401,Bu=2402;var _0=3200,x0=3201;var Oh=0,v0=1,Kn="",Oe="srgb",fr="srgb-linear",Ra="linear",fe="srgb";var Ns=7680;var ku=519,y0=512,M0=513,b0=514,sd=515,S0=516,w0=517,E0=518,A0=519,zu=35044;var Vu="300 es",gi=2e3,sa=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Wl=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function T0(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function Rr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let m=this.elements;return m[0]=t,m[1]=s,m[2]=a,m[3]=e,m[4]=r,m[5]=c,m[6]=n,m[7]=o,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],m=n[4],u=n[7],l=n[2],f=n[5],g=n[8],_=s[0],p=s[3],d=s[6],y=s[1],v=s[4],x=s[7],R=s[2],I=s[5],A=s[8];return r[0]=o*_+a*y+c*R,r[3]=o*p+a*v+c*I,r[6]=o*d+a*x+c*A,r[1]=h*_+m*y+u*R,r[4]=h*p+m*v+u*I,r[7]=h*d+m*x+u*A,r[2]=l*_+f*y+g*R,r[5]=l*p+f*v+g*I,r[8]=l*d+f*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],m=t[8];return e*o*m-e*a*h-n*r*m+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],m=t[8],u=m*o-a*h,l=a*c-m*r,f=h*r-o*c,g=e*u+n*l+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*h-m*n)*_,t[2]=(a*n-s*o)*_,t[3]=l*_,t[4]=(m*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new $t;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=Vr("canvas");return i.style.display="block",i}var Hu={};function Ur(i){i in Hu||(Hu[i]=!0,console.warn(i))}function R0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function I0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function P0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gu=[.64,.33,.3,.6,.15,.06],Wu=[.2126,.7152,.0722],Xu=[.3127,.329],qu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[fr]:{primaries:Gu,whitePoint:Xu,transfer:Ra,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Wu,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:Gu,whitePoint:Xu,transfer:fe,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Wu,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var Fs,Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=Vr("canvas")),Fs.width=t.width,Fs.height=t.height;let n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L0=0,ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var D0=0,ln=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ps,s=ps,r=jn,o=mi,a=Pn,c=xi,h=i.DEFAULT_ANISOTROPY,m=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ws(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Yf;ln.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],m=c[4],u=c[8],l=c[1],f=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(m-l)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(m+l)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,x=(f+1)/2,R=(d+1)/2,I=(m+l)/4,A=(u+_)/4,B=(g+p)/4;return v>x&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=A/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=I/s,r=B/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(l-m)*(l-m));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(l-m)/y,this.w=Math.acos((h+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],m=n[s+2],u=n[s+3],l=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=m,t[e+3]=u;return}if(a===1){t[e+0]=l,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==l||h!==f||m!==g){let p=1-a,d=c*l+h*f+m*g+u*_,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let R=Math.sqrt(v),I=Math.atan2(R,d*y);p=Math.sin(p*I)/R,a=Math.sin(a*I)/R}let x=a*y;if(c=c*p+l*x,h=h*p+f*x,m=m*p+g*x,u=u*p+_*x,p===1-a){let R=1/Math.sqrt(c*c+h*h+m*m+u*u);c*=R,h*=R,m*=R,u*=R}}t[e]=c,t[e+1]=h,t[e+2]=m,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],m=n[s+3],u=r[o],l=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+m*u+c*f-h*l,t[e+1]=c*g+m*l+h*u-a*f,t[e+2]=h*g+m*f+a*l-c*u,t[e+3]=m*g-a*u-c*l-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),m=a(s/2),u=a(r/2),l=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=l*m*u+h*f*g,this._y=h*f*u-l*m*g,this._z=h*m*g+l*f*u,this._w=h*m*u-l*f*g;break;case"YXZ":this._x=l*m*u+h*f*g,this._y=h*f*u-l*m*g,this._z=h*m*g-l*f*u,this._w=h*m*u+l*f*g;break;case"ZXY":this._x=l*m*u-h*f*g,this._y=h*f*u+l*m*g,this._z=h*m*g+l*f*u,this._w=h*m*u-l*f*g;break;case"ZYX":this._x=l*m*u-h*f*g,this._y=h*f*u+l*m*g,this._z=h*m*g-l*f*u,this._w=h*m*u+l*f*g;break;case"YZX":this._x=l*m*u+h*f*g,this._y=h*f*u+l*m*g,this._z=h*m*g-l*f*u,this._w=h*m*u-l*f*g;break;case"XZY":this._x=l*m*u-h*f*g,this._y=h*f*u-l*m*g,this._z=h*m*g+l*f*u,this._w=h*m*u+l*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],m=e[6],u=e[10],l=n+a+u;if(l>0){let f=.5/Math.sqrt(l+1);this._w=.25/f,this._x=(m-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(m-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+m)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+m)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,m=e._w;return this._x=n*m+o*a+s*h-r*c,this._y=s*m+o*c+r*a-n*h,this._z=r*m+o*h+n*c-s*a,this._w=o*m-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),m=Math.atan2(h,a),u=Math.sin((1-e)*m)/h,l=Math.sin(e*m)/h;return this._w=o*u+this._w*l,this._x=n*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),m=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*m,this.y=n+c*m+a*h-r*u,this.z=s+c*u+r*m-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new W,Zu=new Qe,ei=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Co.subVectors(this.max,Ir),Os.subVectors(t.a,Ir),Bs.subVectors(t.b,Ir),ks.subVectors(t.c,Ir),Li.subVectors(Bs,Os),Di.subVectors(ks,Bs),ss.subVectors(Os,ks);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ss.z,ss.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ss.z,0,-ss.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ss.y,ss.x,0];return!Ic(e,Os,Bs,ks,Co)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Os,Bs,ks,Co))?!1:(Ro.crossVectors(Li,Di),e=[Ro.x,Ro.y,Ro.z],Ic(e,Os,Bs,ks,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new W,new W,new W,new W,new W,new W,new W,new W],kn=new W,To=new ei,Os=new W,Bs=new W,ks=new W,Li=new W,Di=new W,ss=new W,Ir=new W,Co=new W,Ro=new W,rs=new W;function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),h=e.dot(rs),m=n.dot(rs);if(Math.max(-Math.max(c,h,m),Math.min(c,h,m))>a)return!1}return!0}var U0=new ei,Pr=new W,Pc=new W,_s=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):U0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Pc)),this.expandByPoint(Pr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new W,Lc=new W,Io=new W,Ui=new W,Dc=new W,Po=new W,Uc=new W,aa=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Ui.dot(this.direction),c=-Ui.dot(Io),h=Ui.lengthSq(),m=Math.abs(1-o*o),u,l,f,g;if(m>0)if(u=o*c-a,l=o*a-c,g=r*m,u>=0)if(l>=-g)if(l<=g){let _=1/m;u*=_,l*=_,f=u*(u+o*l+2*a)+l*(o*u+l+2*c)+h}else l=r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*c)+h;else l<=-g?(u=Math.max(0,-(-o*r+a)),l=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+l*(l+2*c)+h):l<=g?(u=0,l=Math.min(Math.max(-r,-c),r),f=l*(l+2*c)+h):(u=Math.max(0,-(o*r+a)),l=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+l*(l+2*c)+h);else l=o>0?-r:r,u=Math.max(0,-(o*l+a)),f=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector(Io,l),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,m=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),m>=0?(r=(t.min.y-l.y)*m,o=(t.max.y-l.y)*m):(r=(t.max.y-l.y)*m,o=(t.min.y-l.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-l.z)*u,c=(t.max.z-l.z)*u):(a=(t.max.z-l.z)*u,c=(t.min.z-l.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Dc.subVectors(e,t),Po.subVectors(n,t),Uc.crossVectors(Dc,Po);let o=this.direction.dot(Uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let c=a*this.direction.dot(Po.crossVectors(Ui,Po));if(c<0)return null;let h=a*this.direction.dot(Dc.cross(Ui));if(h<0||c+h>o)return null;let m=-a*Ui.dot(Uc);return m<0?null:this.at(m/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,c,h,m,u,l,f,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,m,u,l,f,g,_,p)}set(t,e,n,s,r,o,a,c,h,m,u,l,f,g,_,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=h,d[6]=m,d[10]=u,d[14]=l,d[3]=f,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),m=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=o*m,f=o*u,g=a*m,_=a*u;e[0]=c*m,e[4]=-c*u,e[8]=h,e[1]=f+g*h,e[5]=l-_*h,e[9]=-a*c,e[2]=_-l*h,e[6]=g+f*h,e[10]=o*c}else if(t.order==="YXZ"){let l=c*m,f=c*u,g=h*m,_=h*u;e[0]=l+_*a,e[4]=g*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*m,e[9]=-a,e[2]=f*a-g,e[6]=_+l*a,e[10]=o*c}else if(t.order==="ZXY"){let l=c*m,f=c*u,g=h*m,_=h*u;e[0]=l-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*m,e[9]=_-l*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let l=o*m,f=o*u,g=a*m,_=a*u;e[0]=c*m,e[4]=g*h-f,e[8]=l*h+_,e[1]=c*u,e[5]=_*h+l,e[9]=f*h-g,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let l=o*c,f=o*h,g=a*c,_=a*h;e[0]=c*m,e[4]=_-l*u,e[8]=g*u+f,e[1]=u,e[5]=o*m,e[9]=-a*m,e[2]=-h*m,e[6]=f*u+g,e[10]=l-_*u}else if(t.order==="XZY"){let l=o*c,f=o*h,g=a*c,_=a*h;e[0]=c*m,e[4]=-u,e[8]=h*m,e[1]=l*u+_,e[5]=o*m,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*m,e[10]=_*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,F0)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(n,bn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(n,bn)),Ni.normalize(),Lo.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=Lo.x,s[8]=bn.x,s[1]=Ni.y,s[5]=Lo.y,s[9]=bn.y,s[2]=Ni.z,s[6]=Lo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],m=n[1],u=n[5],l=n[9],f=n[13],g=n[2],_=n[6],p=n[10],d=n[14],y=n[3],v=n[7],x=n[11],R=n[15],I=s[0],A=s[4],B=s[8],E=s[12],b=s[1],P=s[5],U=s[9],M=s[13],S=s[2],w=s[6],L=s[10],O=s[14],F=s[3],Z=s[7],tt=s[11],nt=s[15];return r[0]=o*I+a*b+c*S+h*F,r[4]=o*A+a*P+c*w+h*Z,r[8]=o*B+a*U+c*L+h*tt,r[12]=o*E+a*M+c*O+h*nt,r[1]=m*I+u*b+l*S+f*F,r[5]=m*A+u*P+l*w+f*Z,r[9]=m*B+u*U+l*L+f*tt,r[13]=m*E+u*M+l*O+f*nt,r[2]=g*I+_*b+p*S+d*F,r[6]=g*A+_*P+p*w+d*Z,r[10]=g*B+_*U+p*L+d*tt,r[14]=g*E+_*M+p*O+d*nt,r[3]=y*I+v*b+x*S+R*F,r[7]=y*A+v*P+x*w+R*Z,r[11]=y*B+v*U+x*L+R*tt,r[15]=y*E+v*M+x*O+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],m=t[2],u=t[6],l=t[10],f=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+r*c*u-s*h*u-r*a*l+n*h*l+s*a*f-n*c*f)+_*(+e*c*f-e*h*l+r*o*l-s*o*f+s*h*m-r*c*m)+p*(+e*h*u-e*a*f-r*o*u+n*o*f+r*a*m-n*h*m)+d*(-s*a*m-e*c*u+e*a*l+s*o*u-n*o*l+n*c*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],m=t[8],u=t[9],l=t[10],f=t[11],g=t[12],_=t[13],p=t[14],d=t[15],y=u*p*h-_*l*h+_*c*f-a*p*f-u*c*d+a*l*d,v=g*l*h-m*p*h-g*c*f+o*p*f+m*c*d-o*l*d,x=m*_*h-g*u*h+g*a*f-o*_*f-m*a*d+o*u*d,R=g*u*c-m*_*c-g*a*l+o*_*l+m*a*p-o*u*p,I=e*y+n*v+s*x+r*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return t[0]=y*A,t[1]=(_*l*r-u*p*r-_*s*f+n*p*f+u*s*d-n*l*d)*A,t[2]=(a*p*r-_*c*r+_*s*h-n*p*h-a*s*d+n*c*d)*A,t[3]=(u*c*r-a*l*r-u*s*h+n*l*h+a*s*f-n*c*f)*A,t[4]=v*A,t[5]=(m*p*r-g*l*r+g*s*f-e*p*f-m*s*d+e*l*d)*A,t[6]=(g*c*r-o*p*r-g*s*h+e*p*h+o*s*d-e*c*d)*A,t[7]=(o*l*r-m*c*r+m*s*h-e*l*h-o*s*f+e*c*f)*A,t[8]=x*A,t[9]=(g*u*r-m*_*r-g*n*f+e*_*f+m*n*d-e*u*d)*A,t[10]=(o*_*r-g*a*r+g*n*h-e*_*h-o*n*d+e*a*d)*A,t[11]=(m*a*r-o*u*r-m*n*h+e*u*h+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(m*_*s-g*u*s+g*n*l-e*_*l-m*n*p+e*u*p)*A,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*A,t[15]=(o*u*s-m*a*s+m*n*c-e*u*c-o*n*l+e*a*l)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,m=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,m*a+n,m*c-s*o,0,h*c-s*a,m*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,m=o+o,u=a+a,l=r*h,f=r*m,g=r*u,_=o*m,p=o*u,d=a*u,y=c*h,v=c*m,x=c*u,R=n.x,I=n.y,A=n.z;return s[0]=(1-(_+d))*R,s[1]=(f+x)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(f-x)*I,s[5]=(1-(l+d))*I,s[6]=(p+y)*I,s[7]=0,s[8]=(g+v)*A,s[9]=(p-y)*A,s[10]=(1-(l+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let h=1/r,m=1/o,u=1/a;return zn.elements[0]*=h,zn.elements[1]*=h,zn.elements[2]*=h,zn.elements[4]*=m,zn.elements[5]*=m,zn.elements[6]*=m,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),l=(n+s)/(n-s),f,g;if(a===gi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi){let c=this.elements,h=1/(e-t),m=1/(n-s),u=1/(o-r),l=(e+t)*h,f=(n+s)*m,g,_;if(a===gi)g=(o+r)*u,_=-2*u;else if(a===sa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*m,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new W,zn=new oe,N0=new W(0,0,0),F0=new W(1,1,1),Ni=new W,Lo=new W,bn=new W,Ju=new oe,$u=new Qe,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],m=s[9],u=s[2],l=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O0=0,Ku=new W,Vs=new Qe,hi=new oe,Do=new W,Lr=new W,B0=new W,k0=new Qe,ju=new W(1,0,0),Qu=new W(0,1,0),tf=new W(0,0,1),ef={type:"added"},z0={type:"removed"},Hs={type:"childadded",child:null},Nc={type:"childremoved",child:null},sn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Hn,n=new Qe,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Lr,Do,this.up):hi.lookAt(Do,Lr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(hi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,m=c.length;h<m;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),m=o(t.images),u=o(t.shapes),l=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),m.length>0&&(n.images=m),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let h in a){let m=a[h];delete m.metadata,c.push(m)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new W(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new W,ui=new W,Fc=new W,fi=new W,Gs=new W,Ws=new W,nf=new W,Oc=new W,Bc=new W,kc=new W,zc=new be,Vc=new be,Hc=new be,fs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),ui.subVectors(n,e),Fc.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(ui),c=Vn.dot(Fc),h=ui.dot(ui),m=ui.dot(Fc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let l=1/u,f=(h*c-a*m)*l,g=(o*m-a*c)*l;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return zc.setScalar(0),Vc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),ui.subVectors(t,e),Vn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),Oc.subVectors(t,n);let c=Gs.dot(Oc),h=Ws.dot(Oc);if(c<=0&&h<=0)return e.copy(n);Bc.subVectors(t,s);let m=Gs.dot(Bc),u=Ws.dot(Bc);if(m>=0&&u<=m)return e.copy(s);let l=c*u-m*h;if(l<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Gs,o);kc.subVectors(t,r);let f=Gs.dot(kc),g=Ws.dot(kc);if(g>=0&&f<=g)return e.copy(r);let _=f*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Ws,a);let p=m*g-f*u;if(p<=0&&u-m>=0&&f-g>=0)return nf.subVectors(r,s),a=(u-m)/(u-m+(f-g)),e.copy(s).addScaledVector(nf,a);let d=1/(p+_+l);return o=_*d,a=l*d,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=T0(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gc(o,r,t+1/3),this.g=Gc(o,r,t),this.b=Gc(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ee.fromWorkingColorSpace(en.copy(this),t),Math.round(nn(en.r*255,0,255))*65536+Math.round(nn(en.g*255,0,255))*256+Math.round(nn(en.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,m=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=m<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=m,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Oe){ee.fromWorkingColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Uo);let n=Ac(Fi.h,Uo.h,e),s=Ac(Fi.s,Uo.s,e),r=Ac(Fi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new wt;wt.NAMES=od;var V0=0,Vi=class extends zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ws(),this.name="",this.blending=Ks,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rl&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},la=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new W,No=new Ft,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zu&&(t.usage=this.usage),t}};var ni=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},H0=0,In=new oe,Wc=new sn,Xs=new W,Sn=new ei,Dr=new ei,We=new W,Be=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?ha:ni)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(Sn.min,Dr.min),Sn.expandByPoint(We),We.addVectors(Sn.max,Dr.max),Sn.expandByPoint(We)):(Sn.expandByPoint(Dr.min),Sn.expandByPoint(Dr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,m=a.count;h<m;h++)We.fromBufferAttribute(a,h),c&&(Xs.fromBufferAttribute(t,h),We.add(Xs)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new W,c[B]=new W;let h=new W,m=new W,u=new W,l=new Ft,f=new Ft,g=new Ft,_=new W,p=new W;function d(B,E,b){h.fromBufferAttribute(n,B),m.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),l.fromBufferAttribute(r,B),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),m.sub(h),u.sub(h),f.sub(l),g.sub(l);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(m).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(m,-g.x).multiplyScalar(P),a[B].add(_),a[E].add(_),a[b].add(_),c[B].add(p),c[E].add(p),c[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,E=y.length;B<E;++B){let b=y[B],P=b.start,U=b.count;for(let M=P,S=P+U;M<S;M+=3)d(t.getX(M+0),t.getX(M+1),t.getX(M+2))}let v=new W,x=new W,R=new W,I=new W;function A(B){R.fromBufferAttribute(s,B),I.copy(R);let E=a[B];v.copy(E),v.sub(R.multiplyScalar(R.dot(E))).normalize(),x.crossVectors(I,E);let P=x.dot(c[B])<0?-1:1;o.setXYZW(B,v.x,v.y,v.z,P)}for(let B=0,E=y.length;B<E;++B){let b=y[B],P=b.start,U=b.count;for(let M=P,S=P+U;M<S;M+=3)A(t.getX(M+0)),A(t.getX(M+1)),A(t.getX(M+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,h=new W,m=new W,u=new W;if(t)for(let l=0,f=t.count;l<f;l+=3){let g=t.getX(l+0),_=t.getX(l+1),p=t.getX(l+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),m.subVectors(o,r),u.subVectors(s,r),m.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,p),a.add(m),c.add(m),h.add(m),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let l=0,f=e.count;l<f;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),o.fromBufferAttribute(e,l+2),m.subVectors(o,r),u.subVectors(s,r),m.cross(u),n.setXYZ(l+0,m.x,m.y,m.z),n.setXYZ(l+1,m.x,m.y,m.z),n.setXYZ(l+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let h=a.array,m=a.itemSize,u=a.normalized,l=new h.constructor(c.length*m),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*m;for(let d=0;d<m;d++)l[g++]=h[f++]}return new Ln(l,m,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let m=0,u=h.length;m<u;m++){let l=h[m],f=t(l,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],m=[];for(let u=0,l=h.length;u<l;u++){let f=h[u];m.push(f.toJSON(t.data))}m.length>0&&(s[c]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let m=s[h];this.setAttribute(h,m.clone(e))}let r=t.morphAttributes;for(let h in r){let m=[],u=r[h];for(let l=0,f=u.length;l<f;l++)m.push(u[l].clone(e));this.morphAttributes[h]=m}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,m=o.length;h<m;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new oe,os=new aa,Fo=new _s,rf=new W,Oo=new W,Bo=new W,ko=new W,Xc=new W,zo=new W,of=new W,Vo=new W,mn=class extends sn{constructor(t=new Be,e=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let m=a[c],u=r[c];m!==0&&(Xc.fromBufferAttribute(u,t),o?zo.addScaledVector(Xc,m):zo.addScaledVector(Xc.sub(e),m))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Fo.containsPoint(os.origin)===!1&&(os.intersectSphere(Fo,rf)===null||os.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),os.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,m=r.attributes.uv1,u=r.attributes.normal,l=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){let p=l[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let I=a.getX(x),A=a.getX(x+1),B=a.getX(x+2);s=Ho(this,d,t,n,h,m,u,I,A,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,d=_;p<d;p+=3){let y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);s=Ho(this,o,t,n,h,m,u,y,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){let p=l[g],d=o[p.materialIndex],y=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=y,R=v;x<R;x+=3){let I=x,A=x+1,B=x+2;s=Ho(this,d,t,n,h,m,u,I,A,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,d=_;p<d;p+=3){let y=p,v=p+1,x=p+2;s=Ho(this,o,t,n,h,m,u,y,v,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function G0(i,t,e,n,s,r,o,a){let c;if(t.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Vo);return h<e.near||h>e.far?null:{distance:h,point:Vo.clone(),object:i}}function Ho(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,Oo),i.getVertexPosition(c,Bo),i.getVertexPosition(h,ko);let m=G0(i,t,e,n,Oo,Bo,ko,of);if(m){let u=new W;fs.getBarycoord(of,Oo,Bo,ko,u),s&&(m.uv=fs.getInterpolatedAttribute(s,a,c,h,u,new Ft)),r&&(m.uv1=fs.getInterpolatedAttribute(r,a,c,h,u,new Ft)),o&&(m.normal=fs.getInterpolatedAttribute(o,a,c,h,u,new W),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let l={a,b:c,c:h,normal:new W,materialIndex:0};fs.getNormal(Oo,Bo,ko,l.normal),m.face=l,m.barycoord=u}return m}var Hr=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],m=[],u=[],l=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(u,2));function g(_,p,d,y,v,x,R,I,A,B,E){let b=x/A,P=R/B,U=x/2,M=R/2,S=I/2,w=A+1,L=B+1,O=0,F=0,Z=new W;for(let tt=0;tt<L;tt++){let nt=tt*P-M;for(let at=0;at<w;at++){let yt=at*b-U;Z[_]=yt*y,Z[p]=nt*v,Z[d]=S,h.push(Z.x,Z.y,Z.z),Z[_]=0,Z[p]=0,Z[d]=I>0?1:-1,m.push(Z.x,Z.y,Z.z),u.push(at/A),u.push(1-tt/B),O+=1}}for(let tt=0;tt<B;tt++)for(let nt=0;nt<A;nt++){let at=l+nt+w*tt,yt=l+nt+w*(tt+1),$=l+(nt+1)+w*(tt+1),ht=l+(nt+1)+w*tt;c.push(at,yt,ht),c.push(yt,$,ht),F+=6}a.addGroup(f,F,E),f+=F,l+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function W0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var X0={clone:or,merge:an},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ua=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new W,af=new Ft,cf=new Ft,cn=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,af,cf),e.subVectors(cf,af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Ys=1,Zl=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new cn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let o=new cn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let a=new cn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let c=new cn(qs,Ys,t,e);c.layers=this.layers,this.add(c);let h=new cn(qs,Ys,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,m]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,m),t.setRenderTarget(u,l,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fa=class extends ln{constructor(t,e,n,s,r,o,a,c,h,m){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,n,s,r,o,a,c,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jl=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hr(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new mn(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=jn),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qc=new W,Z0=new W,J0=new $t,pi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J0.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new _s,Go=new W,Gr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],m=s[5],u=s[6],l=s[7],f=s[8],g=s[9],_=s[10],p=s[11],d=s[12],y=s[13],v=s[14],x=s[15];if(n[0].setComponents(c-r,l-h,p-f,x-d).normalize(),n[1].setComponents(c+r,l+h,p+f,x+d).normalize(),n[2].setComponents(c+o,l+m,p+g,x+y).normalize(),n[3].setComponents(c-o,l-m,p-g,x-y).normalize(),n[4].setComponents(c-a,l-u,p-_,x-v).normalize(),e===gi)n[5].setComponents(c+a,l+u,p+_,x+v).normalize();else if(e===sa)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(a,c){let h=a.array,m=a.usage,u=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,m),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,m);else{u.sort((f,g)=>f.start-g.start);let l=0;for(let f=1;f<u.length;f++){let g=u[l],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++l,u[l]=_)}u.length=l+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(h,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var da=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,m=c+1,u=t/a,l=e/c,f=[],g=[],_=[],p=[];for(let d=0;d<m;d++){let y=d*l-o;for(let v=0;v<h;v++){let x=v*u-r;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let v=y+h*d,x=y+h*(d+1),R=y+1+h*(d+1),I=y+1+h*d;f.push(v,x,I),f.push(x,R,I)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N1=`float getShadowMask() {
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
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Sg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:om,begin_vertex:am,beginnormal_vertex:cm,bsdfs:lm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:_m,color_pars_vertex:xm,color_vertex:vm,common:ym,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Sm,displacementmap_vertex:wm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:Tm,colorspace_pars_fragment:Cm,envmap_fragment:Rm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Pm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Gm,envmap_vertex:Dm,fog_vertex:Um,fog_pars_vertex:Nm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:km,lights_lambert_fragment:zm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Hm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:$m,lights_fragment_maps:Km,lights_fragment_end:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:c1,morphinstance_vertex:l1,morphcolor_vertex:h1,morphnormal_vertex:u1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:_1,normal_vertex:x1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:S1,opaque_fragment:w1,packing:E1,premultiplied_alpha_fragment:A1,project_vertex:T1,dithering_fragment:C1,dithering_pars_fragment:R1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:U1,shadowmask_pars_fragment:N1,skinbase_vertex:F1,skinning_pars_vertex:O1,skinning_vertex:B1,skinnormal_vertex:k1,specularmap_fragment:z1,specularmap_pars_fragment:V1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:Z1,worldpos_vertex:J1,background_vert:$1,background_frag:K1,backgroundCube_vert:j1,backgroundCube_frag:Q1,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:sg,distanceRGBA_frag:rg,equirect_vert:og,equirect_frag:ag,linedashed_vert:cg,linedashed_frag:lg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:fg,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:bg,meshtoon_frag:Sg,points_vert:wg,points_frag:Eg,shadow_vert:Ag,shadow_frag:Tg,sprite_vert:Cg,sprite_frag:Rg},Nt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},$n={basic:{uniforms:an([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:an([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:an([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:an([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:an([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:an([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:an([Nt.points,Nt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:an([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:an([Nt.common,Nt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:an([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:an([Nt.sprite,Nt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:an([Nt.common,Nt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:an([Nt.lights,Nt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};$n.physical={uniforms:an([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Wo={r:0,b:0,g:0},cs=new Hn,Ig=new oe;function Pg(i,t,e,n,s,r,o){let a=new wt(0),c=r===!0?0:1,h,m,u=null,l=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=g(y);x===null?d(a,c):x&&x.isColor&&(d(x,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Ca)?(m===void 0&&(m=new mn(new Hr(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:or($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(R,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.material.uniforms.envMap.value=x,m.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(cs)),m.material.toneMapped=ee.getTransfer(x.colorSpace)!==fe,(u!==x||l!==x.version||f!==i.toneMapping)&&(m.material.needsUpdate=!0,u=x,l=x.version,f=i.toneMapping),m.layers.enableAll(),y.unshift(m,m.geometry,m.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new mn(new da(2,2),new ii({name:"BackgroundMaterial",uniforms:or($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ee.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||l!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,l=x.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function d(y,v){y.getRGB(Wo,ad(i)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:_,addToRenderList:p}}function Lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,o=!1;function a(b,P,U,M,S){let w=!1,L=u(M,U,P);r!==L&&(r=L,h(r.object)),w=f(b,M,U,S),w&&g(b,M,U,S),S!==null&&t.update(S,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,x(b,P,U,M),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function c(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function m(b){return i.deleteVertexArray(b)}function u(b,P,U){let M=U.wireframe===!0,S=n[b.id];S===void 0&&(S={},n[b.id]=S);let w=S[P.id];w===void 0&&(w={},S[P.id]=w);let L=w[M];return L===void 0&&(L=l(c()),w[M]=L),L}function l(b){let P=[],U=[],M=[];for(let S=0;S<e;S++)P[S]=0,U[S]=0,M[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:M,object:b,attributes:{},index:null}}function f(b,P,U,M){let S=r.attributes,w=P.attributes,L=0,O=U.getAttributes();for(let F in O)if(O[F].location>=0){let tt=S[F],nt=w[F];if(nt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;L++}return r.attributesNum!==L||r.index!==M}function g(b,P,U,M){let S={},w=P.attributes,L=0,O=U.getAttributes();for(let F in O)if(O[F].location>=0){let tt=w[F];tt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));let nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),S[F]=nt,L++}r.attributes=S,r.attributesNum=L,r.index=M}function _(){let b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function p(b){d(b,0)}function d(b,P){let U=r.newAttributes,M=r.enabledAttributes,S=r.attributeDivisors;U[b]=1,M[b]===0&&(i.enableVertexAttribArray(b),M[b]=1),S[b]!==P&&(i.vertexAttribDivisor(b,P),S[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let U=0,M=P.length;U<M;U++)P[U]!==b[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,M,S,w,L){L===!0?i.vertexAttribIPointer(b,P,U,S,w):i.vertexAttribPointer(b,P,U,M,S,w)}function x(b,P,U,M){_();let S=M.attributes,w=U.getAttributes(),L=P.defaultAttributeValues;for(let O in w){let F=w[O];if(F.location>=0){let Z=S[O];if(Z===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let tt=Z.normalized,nt=Z.itemSize,at=t.get(Z);if(at===void 0)continue;let yt=at.buffer,$=at.type,ht=at.bytesPerElement,z=$===i.INT||$===i.UNSIGNED_INT||Z.gpuType===Ph;if(Z.isInterleavedBufferAttribute){let G=Z.data,Q=G.stride,st=Z.offset;if(G.isInstancedInterleavedBuffer){for(let ct=0;ct<F.locationSize;ct++)d(F.location+ct,G.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ct=0;ct<F.locationSize;ct++)p(F.location+ct);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ct=0;ct<F.locationSize;ct++)v(F.location+ct,nt/F.locationSize,$,tt,Q*ht,(st+nt/F.locationSize*ct)*ht,z)}else{if(Z.isInstancedBufferAttribute){for(let G=0;G<F.locationSize;G++)d(F.location+G,Z.meshPerAttribute);b.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let G=0;G<F.locationSize;G++)p(F.location+G);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let G=0;G<F.locationSize;G++)v(F.location+G,nt/F.locationSize,$,tt,nt*ht,nt/F.locationSize*G*ht,z)}}else if(L!==void 0){let tt=L[O];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(F.location,tt);break;case 3:i.vertexAttrib3fv(F.location,tt);break;case 4:i.vertexAttrib4fv(F.location,tt);break;default:i.vertexAttrib1fv(F.location,tt)}}}}y()}function R(){B();for(let b in n){let P=n[b];for(let U in P){let M=P[U];for(let S in M)m(M[S].object),delete M[S];delete P[U]}delete n[b]}}function I(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let U in P){let M=P[U];for(let S in M)m(M[S].object),delete M[S];delete P[U]}delete n[b.id]}function A(b){for(let P in n){let U=n[P];if(U[b.id]===void 0)continue;let M=U[b.id];for(let S in M)m(M[S].object),delete M[S];delete U[b.id]}}function B(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Dg(i,t,e){let n;function s(h){n=h}function r(h,m){i.drawArrays(n,h,m),e.update(m,n,1)}function o(h,m,u){u!==0&&(i.drawArraysInstanced(n,h,m,u),e.update(m,n,u))}function a(h,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,m,0,u);let f=0;for(let g=0;g<u;g++)f+=m[g];e.update(f,n,1)}function c(h,m,u,l){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],m[g],l[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,m,0,l,0,u);let g=0;for(let _=0;_<u;_++)g+=m[_]*l[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let B=A===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!B)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",m=c(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:R,maxSamples:I}}function Ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let f=u.length!==0||l||n!==0||s;return s=l,n=u.length,f},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=m(u,l,0)},this.setState=function(u,l,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?m(null):h();else{let y=r?0:n,v=y*4,x=d.clippingState||null;c.value=x,x=m(g,l,v,f);for(let R=0;R!==v;++R)x[R]=e[R];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(u,l,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=f+_*4,y=l.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Fg(i){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=nr:a===ml&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Jl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xs=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=m*this.view.offsetY,c=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,lf=[.125,.215,.35,.446,.526,.582],ds=20,Yc=new xs,hf=new wt,Zc=null,Jc=0,$c=0,Kc=!1,hs=(1+Math.sqrt(5))/2,Zs=1/hs,uf=[new W(-hs,Zs,0),new W(hs,Zs,0),new W(-Zs,0,hs),new W(Zs,0,hs),new W(0,hs,-Zs),new W(0,hs,Zs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Jc,$c),this._renderer.xr.enabled=Kc,t.scissorTest=!1,Xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:jr,format:Pn,colorSpace:fr,depthBuffer:!1},s=ff(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return s}_compileMaterial(t){let e=new mn(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s){let a=new cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,l=m.toneMapping;m.getClearColor(hf),m.toneMapping=ti,m.autoClear=!1;let f=new la({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new mn(new Hr,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(hf),_=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(h[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,h[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,h[d]));let v=this._cubeSize;Xo(s,y*v,d>2?v:0,v,v),m.setRenderTarget(s),_&&m.render(g,a),m.render(t,a)}g.geometry.dispose(),g.material.dispose(),m.toneMapping=l,m.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uf[(s-r-1)%uf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,u=new mn(this._lodPlanes[s],h),l=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),_=r/g,p=isFinite(r)?1+Math.floor(m*_):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);let d=[],y=0;for(let A=0;A<ds;++A){let B=A/_,E=Math.exp(-B*B/2);d.push(E),A===0?y+=E:A<p&&(y+=2*E)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;l.envMap.value=t.texture,l.samples.value=p,l.weights.value=d,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);let{_lodMax:v}=this;l.dTheta.value=g,l.mipInt.value=v-n;let x=this._sizeLods[s],R=3*x*(s>v-Js?s-v+Js:0),I=4*(this._cubeSize-x);Xo(e,R,I,3*x,2*x),c.setRenderTarget(e),c.render(u,Yc)}};function Og(i){let t=[],e=[],n=[],s=i,r=i-Js+1+lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Js?c=lf[o-i+Js-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),m=-h,u=1+h,l=[m,m,u,m,u,u,m,m,u,u,m,u],f=6,g=6,_=3,p=2,d=1,y=new Float32Array(_*g*f),v=new Float32Array(p*g*f),x=new Float32Array(d*g*f);for(let I=0;I<f;I++){let A=I%3*2/3-1,B=I>2?0:-1,E=[A,B,0,A+2/3,B,0,A+2/3,B+1,0,A,B,0,A+2/3,B+1,0,A,B+1,0];y.set(E,_*g*I),v.set(l,p*g*I);let b=[I,I,I,I,I,I];x.set(b,d*g*I)}let R=new Be;R.setAttribute("position",new Ln(y,_)),R.setAttribute("uv",new Ln(v,p)),R.setAttribute("faceIndex",new Ln(x,d)),t.push(R),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ff(i,t,e){let n=new vi(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){let n=new Float32Array(ds),s=new W(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function df(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function pf(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function kg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===pl||c===ml,m=c===nr||c===ir;if(h||m){let u=t.get(a),l=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return e===null&&(e=new pa(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||m&&f&&s(f)?(e===null&&(e=new pa(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let m=0;m<h;m++)a[m]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vg(i,t,e,n){let s={},r=new WeakMap;function o(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let g in l.attributes)t.remove(l.attributes[g]);for(let g in l.morphAttributes){let _=l.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)t.remove(_[p])}l.removeEventListener("dispose",o),delete s[l.id];let f=r.get(l);f&&(t.remove(f),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function a(u,l){return s[l.id]===!0||(l.addEventListener("dispose",o),s[l.id]=!0,e.memory.geometries++),l}function c(u){let l=u.attributes;for(let g in l)t.update(l[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,d=_.length;p<d;p++)t.update(_[p],i.ARRAY_BUFFER)}}function h(u){let l=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let v=0,x=y.length;v<x;v+=3){let R=y[v+0],I=y[v+1],A=y[v+2];l.push(R,I,I,A,A,R)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let R=v+0,I=v+1,A=v+2;l.push(R,I,I,A,A,R)}}else return;let p=new(rd(l)?ha:ni)(l,1);p.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,p)}function m(u){let l=r.get(u);if(l){let f=u.index;f!==null&&l.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:m}}function Hg(i,t,e){let n;function s(l){n=l}let r,o;function a(l){r=l.type,o=l.bytesPerElement}function c(l,f){i.drawElements(n,f,r,l*o),e.update(f,n,1)}function h(l,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,l*o,g),e.update(f,n,g))}function m(l,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,l,0,g);let p=0;for(let d=0;d<g;d++)p+=f[d];e.update(p,n,1)}function u(l,f,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<l.length;d++)h(l[d]/o,f[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,l,0,_,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*_[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=u}function Gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,t,e){let n=new WeakMap,s=new be;function r(o,a,c){let h=o.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=m!==void 0?m.length:0,l=n.get(a);if(l===void 0||l.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};l!==void 0&&l.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let I=new Float32Array(x*R*4*u),A=new oa(I,x,R,u);A.type=Qn,A.needsUpdate=!0;let B=v*4;for(let b=0;b<u;b++){let P=p[b],U=d[b],M=y[b],S=x*R*4*b;for(let w=0;w<P.count;w++){let L=w*B;f===!0&&(s.fromBufferAttribute(P,w),I[S+L+0]=s.x,I[S+L+1]=s.y,I[S+L+2]=s.z,I[S+L+3]=0),g===!0&&(s.fromBufferAttribute(U,w),I[S+L+4]=s.x,I[S+L+5]=s.y,I[S+L+6]=s.z,I[S+L+7]=0),_===!0&&(s.fromBufferAttribute(M,w),I[S+L+8]=s.x,I[S+L+9]=s.y,I[S+L+10]=s.z,I[S+L+11]=M.itemSize===4?s.w:1)}}l={count:u,texture:A,size:new Ft(x,R)},n.set(a,l),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Xg(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,m=c.geometry,u=t.get(c,m);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==h&&(l.update(),s.set(l,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ma=class extends ln{constructor(t,e,n,s,r,o,a,c,h,m=js){if(m!==js&&m!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===js&&(n=gs),n===void 0&&m===rr&&(n=sr),super(null,s,r,o,a,c,m,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=c!==void 0?c:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ld=new ln,mf=new ma(1,1),hd=new oa,ud=new Yl,fd=new fa,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),ze(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),ze(e,n)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),ze(e,n)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function e2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function i2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function o2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function a2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=sd,r=mf):r=ld,e.setTexture2D(t||r,s)}function c2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function l2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function h2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function u2(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return t2;case 35668:case 35672:return e2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return h2}}function f2(i,t){i.uniform1fv(this.addr,t)}function d2(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function p2(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function m2(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function g2(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _2(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x2(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v2(i,t){i.uniform1iv(this.addr,t)}function y2(i,t){i.uniform2iv(this.addr,t)}function M2(i,t){i.uniform3iv(this.addr,t)}function b2(i,t){i.uniform4iv(this.addr,t)}function S2(i,t){i.uniform1uiv(this.addr,t)}function w2(i,t){i.uniform2uiv(this.addr,t)}function E2(i,t){i.uniform3uiv(this.addr,t)}function A2(i,t){i.uniform4uiv(this.addr,t)}function T2(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ld,r[o])}function C2(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ud,r[o])}function R2(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fd,r[o])}function I2(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hd,r[o])}function P2(i){switch(i){case 5126:return f2;case 35664:return d2;case 35665:return p2;case 35666:return m2;case 35674:return g2;case 35675:return _2;case 35676:return x2;case 5124:case 35670:return v2;case 35667:case 35671:return y2;case 35668:case 35672:return M2;case 35669:case 35673:return b2;case 5125:return S2;case 36294:return w2;case 36295:return E2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return I2}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u2(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P2(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function L2(i,t,e){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),o=jc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Mf(e,h===void 0?new $l(a,i,t):new Kl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jl(a),Mf(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);L2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D2=37297,U2=0;function N2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sf=new $t;function F2(i){ee._getMatrix(Sf,ee.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N2(i.getShaderSource(t),o)}else return s}function O2(i,t){let e=F2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B2(i,t){let e;switch(t){case l0:e="Linear";break;case h0:e="Reinhard";break;case u0:e="Cineon";break;case Ih:e="ACESFilmic";break;case d0:e="AgX";break;case p0:e="Neutral";break;case f0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new W;function k2(){ee.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function V2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Nr(i){return i!==""}function Ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(G2,X2)}var W2=new Map;function X2(i,t){let e=jt[t];if(e===void 0){let n=W2.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(q2,Y2)}function Y2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Z2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function J2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function K2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rh:t="ENVMAP_BLENDING_MULTIPLY";break;case a0:t="ENVMAP_BLENDING_MIX";break;case c0:t="ENVMAP_BLENDING_ADD";break}return t}function j2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Z2(e),h=J2(e),m=$2(e),u=K2(e),l=j2(e),f=z2(e),g=V2(r),_=s.createProgram(),p,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),d.length>0&&(d+=`
`)):(p=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),d=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?jt.tonemapping_pars_fragment:"",e.toneMapping!==ti?B2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,O2("linearToOutputTexel",e.outputColorSpace),k2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Ql(o),o=Ef(o,e),o=Af(o,e),a=Ql(a),a=Ef(a,e),a=Af(a,e),o=Tf(o),a=Tf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=y+p+o,x=y+d+a,R=bf(s,s.VERTEX_SHADER,v),I=bf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),M=s.getShaderInfoLog(R).trim(),S=s.getShaderInfoLog(I).trim(),w=!0,L=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,I);else{let O=wf(s,R,"vertex"),F=wf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+O+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(M===""||S==="")&&(L=!1);L&&(P.diagnostics={runnable:w,programLog:U,vertexShader:{log:M,prefix:p},fragmentShader:{log:S,prefix:d}})}s.deleteShader(R),s.deleteShader(I),B=new tr(s,_),E=H2(s,_)}let B;this.getUniforms=function(){return B===void 0&&A(this),B};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,D2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=I,this}var t_=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i,t,e,n,s,r,o){let a=new ca,c=new th,h=new Set,m=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return h.add(E),E===0?"uv":`uv${E}`}function p(E,b,P,U,M){let S=U.fog,w=M.geometry,L=E.isMeshStandardMaterial?U.environment:null,O=(E.isMeshStandardMaterial?e:t).get(E.envMap||L),F=O&&O.mapping===Ca?O.image.height:null,Z=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let tt=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,nt=tt!==void 0?tt.length:0,at=0;w.morphAttributes.position!==void 0&&(at=1),w.morphAttributes.normal!==void 0&&(at=2),w.morphAttributes.color!==void 0&&(at=3);let yt,$,ht,z;if(Z){let ne=$n[Z];yt=ne.vertexShader,$=ne.fragmentShader}else yt=E.vertexShader,$=E.fragmentShader,c.update(E),ht=c.getVertexShaderID(E),z=c.getFragmentShaderID(E);let G=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),st=M.isInstancedMesh===!0,ct=M.isBatchedMesh===!0,dt=!!E.map,H=!!E.matcap,D=!!O,T=!!E.aoMap,K=!!E.lightMap,q=!!E.bumpMap,Y=!!E.normalMap,J=!!E.displacementMap,rt=!!E.emissiveMap,pt=!!E.metalnessMap,N=!!E.roughnessMap,C=E.anisotropy>0,X=E.clearcoat>0,ot=E.dispersion>0,xt=E.iridescence>0,vt=E.sheen>0,Rt=E.transmission>0,bt=C&&!!E.anisotropyMap,At=X&&!!E.clearcoatMap,Ut=X&&!!E.clearcoatNormalMap,St=X&&!!E.clearcoatRoughnessMap,Pt=xt&&!!E.iridescenceMap,ft=xt&&!!E.iridescenceThicknessMap,lt=vt&&!!E.sheenColorMap,Mt=vt&&!!E.sheenRoughnessMap,Lt=!!E.specularMap,Dt=!!E.specularColorMap,Bt=!!E.specularIntensityMap,V=Rt&&!!E.transmissionMap,ut=Rt&&!!E.thicknessMap,j=!!E.gradientMap,_t=!!E.alphaMap,Tt=E.alphaTest>0,It=!!E.alphaHash,qt=!!E.extensions,ae=ti;E.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Te={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:yt,fragmentShader:$,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:ct,batchingColor:ct&&M._colorsTexture!==null,instancing:st,instancingColor:st&&M.instanceColor!==null,instancingMorph:st&&M.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fr,alphaToCoverage:!!E.alphaToCoverage,map:dt,matcap:H,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:F,aoMap:T,lightMap:K,bumpMap:q,normalMap:Y,displacementMap:l&&J,emissiveMap:rt,normalMapObjectSpace:Y&&E.normalMapType===v0,normalMapTangentSpace:Y&&E.normalMapType===Oh,metalnessMap:pt,roughnessMap:N,anisotropy:C,anisotropyMap:bt,clearcoat:X,clearcoatMap:At,clearcoatNormalMap:Ut,clearcoatRoughnessMap:St,dispersion:ot,iridescence:xt,iridescenceMap:Pt,iridescenceThicknessMap:ft,sheen:vt,sheenColorMap:lt,sheenRoughnessMap:Mt,specularMap:Lt,specularColorMap:Dt,specularIntensityMap:Bt,transmission:Rt,transmissionMap:V,thicknessMap:ut,gradientMap:j,opaque:E.transparent===!1&&E.blending===Ks&&E.alphaToCoverage===!1,alphaMap:_t,alphaTest:Tt,alphaHash:It,combine:E.combine,mapUv:dt&&_(E.map.channel),aoMapUv:T&&_(E.aoMap.channel),lightMapUv:K&&_(E.lightMap.channel),bumpMapUv:q&&_(E.bumpMap.channel),normalMapUv:Y&&_(E.normalMap.channel),displacementMapUv:J&&_(E.displacementMap.channel),emissiveMapUv:rt&&_(E.emissiveMap.channel),metalnessMapUv:pt&&_(E.metalnessMap.channel),roughnessMapUv:N&&_(E.roughnessMap.channel),anisotropyMapUv:bt&&_(E.anisotropyMap.channel),clearcoatMapUv:At&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(E.sheenRoughnessMap.channel),specularMapUv:Lt&&_(E.specularMap.channel),specularColorMapUv:Dt&&_(E.specularColorMap.channel),specularIntensityMapUv:Bt&&_(E.specularIntensityMap.channel),transmissionMapUv:V&&_(E.transmissionMap.channel),thicknessMapUv:ut&&_(E.thicknessMap.channel),alphaMapUv:_t&&_(E.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Y||C),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!w.attributes.uv&&(dt||_t),fog:!!S,useFog:E.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Q,skinning:M.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:at,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:dt&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===fe,decodeVideoTextureEmissive:rt&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===fe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===wn,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&E.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Te.vertexUv1s=h.has(1),Te.vertexUv2s=h.has(2),Te.vertexUv3s=h.has(3),h.clear(),Te}function d(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)b.push(P),b.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(y(b,E),v(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function v(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let b=g[E.type],P;if(b){let U=$n[b];P=X0.clone(U.uniforms)}else P=E.uniforms;return P}function R(E,b){let P;for(let U=0,M=m.length;U<M;U++){let S=m[U];if(S.cacheKey===b){P=S,++P.usedTimes;break}}return P===void 0&&(P=new Q2(i,b,E,r),m.push(P)),P}function I(E){if(--E.usedTimes===0){let b=m.indexOf(E);m[b]=m[m.length-1],m.pop(),E.destroy()}}function A(E){c.remove(E)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:R,releaseProgram:I,releaseShaderCache:A,programs:m,dispose:B}}function n_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,l,f,g,_,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:l,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=l,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function a(u,l,f,g,_,p){let d=o(u,l,f,g,_,p);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(u,l,f,g,_,p){let d=o(u,l,f,g,_,p);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function h(u,l){e.length>1&&e.sort(u||i_),n.length>1&&n.sort(l||Rf),s.length>1&&s.sort(l||Rf)}function m(){for(let u=t,l=i.length;u<l;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:m,sort:h}}function s_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new wt};break;case"SpotLight":e={position:new W,direction:new W,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l_(i){let t=new r_,e=o_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new oe,o=new oe;function a(h){let m=0,u=0,l=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,p=0,d=0,y=0,v=0,x=0,R=0,I=0,A=0;h.sort(c_);for(let E=0,b=h.length;E<b;E++){let P=h[E],U=P.color,M=P.intensity,S=P.distance,w=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)m+=U.r*M,u+=U.g*M,l+=U.b*M;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],M);A++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=w,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=L,f++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(M),L.distance=S,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[_]=L;let O=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,O.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[_]=O.matrix,P.castShadow){let F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=w,x++}_++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(U).multiplyScalar(M),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=L,p++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let O=P.shadow,F=e.get(P);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(M),L.groundColor.copy(P.groundColor).multiplyScalar(M),n.hemi[d]=L,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=u,n.ambient[2]=l;let B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==_||B.rectAreaLength!==p||B.hemiLength!==d||B.numDirectionalShadows!==y||B.numPointShadows!==v||B.numSpotShadows!==x||B.numSpotMaps!==R||B.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+R-I,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,B.directionalLength=f,B.pointLength=g,B.spotLength=_,B.rectAreaLength=p,B.hemiLength=d,B.numDirectionalShadows=y,B.numPointShadows=v,B.numSpotShadows=x,B.numSpotMaps=R,B.numLightProbes=A,n.version=a_++)}function c(h,m){let u=0,l=0,f=0,g=0,_=0,p=m.matrixWorldInverse;for(let d=0,y=h.length;d<y;d++){let v=h[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[l];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),l++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Pf(i){let t=new l_(i),e=[],n=[];function s(m){h.camera=m,e.length=0,n.length=0}function r(m){e.push(m)}function o(m){n.push(m)}function a(){t.setup(e)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function h_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pf(i),t.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var nh=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function d_(i,t,e){let n=new Gr,s=new Ft,r=new Ft,o=new be,a=new nh({depthPacking:x0}),c=new ih,h={},m=e.maxTextureSize,u={[ki]:gn,[gn]:ki,[wn]:wn},l=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:u_,fragmentShader:f_}),f=l.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mn(g,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let d=this.type;this.render=function(I,A,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let M=d!==di&&this.type===di,S=d===di&&this.type!==di;for(let w=0,L=I.length;w<L;w++){let O=I[w],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Z=F.getFrameExtents();if(s.multiply(Z),r.copy(F.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/Z.x),s.x=r.x*Z.x,F.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/Z.y),s.y=r.y*Z.y,F.mapSize.y=r.y)),F.map===null||M===!0||S===!0){let nt=this.type!==di?{minFilter:En,magFilter:En}:{};F.map!==null&&F.map.dispose(),F.map=new vi(s.x,s.y,nt),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let tt=F.getViewportCount();for(let nt=0;nt<tt;nt++){let at=F.getViewport(nt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(o),F.updateMatrices(O,nt),n=F.getFrustum(),x(A,B,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===di&&y(F,B),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(E,b,P)};function y(I,A){let B=t.update(_);l.defines.VSM_SAMPLES!==I.blurSamples&&(l.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,l.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new vi(s.x,s.y)),l.uniforms.shadow_pass.value=I.map.texture,l.uniforms.resolution.value=I.mapSize,l.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(A,null,B,l,_,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(A,null,B,f,_,null)}function v(I,A,B,E){let b=null,P=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)b=P;else if(b=B.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let U=b.uuid,M=A.uuid,S=h[U];S===void 0&&(S={},h[U]=S);let w=S[M];w===void 0&&(w=b.clone(),S[M]=w,A.addEventListener("dispose",R)),b=w}if(b.visible=A.visible,b.wireframe=A.wireframe,E===di?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=B}return b}function x(I,A,B,E,b){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===di)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);let M=t.update(I),S=I.material;if(Array.isArray(S)){let w=M.groups;for(let L=0,O=w.length;L<O;L++){let F=w[L],Z=S[F.materialIndex];if(Z&&Z.visible){let tt=v(I,Z,E,b);I.onBeforeShadow(i,I,A,B,M,tt,F),i.renderBufferDirect(B,null,M,tt,I,F),I.onAfterShadow(i,I,A,B,M,tt,F)}}}else if(S.visible){let w=v(I,S,E,b);I.onBeforeShadow(i,I,A,B,M,w,null),i.renderBufferDirect(B,null,M,w,I,null),I.onAfterShadow(i,I,A,B,M,w,null)}}let U=I.children;for(let M=0,S=U.length;M<S;M++)x(U[M],A,B,E,b)}function R(I){I.target.removeEventListener("dispose",R);for(let B in h){let E=h[B],b=I.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var p_={[al]:cl,[ll]:fl,[hl]:dl,[er]:ul,[cl]:al,[fl]:ll,[dl]:hl,[ul]:er};function m_(i,t){function e(){let V=!1,ut=new be,j=null,_t=new be(0,0,0,0);return{setMask:function(Tt){j!==Tt&&!V&&(i.colorMask(Tt,Tt,Tt,Tt),j=Tt)},setLocked:function(Tt){V=Tt},setClear:function(Tt,It,qt,ae,Te){Te===!0&&(Tt*=ae,It*=ae,qt*=ae),ut.set(Tt,It,qt,ae),_t.equals(ut)===!1&&(i.clearColor(Tt,It,qt,ae),_t.copy(ut))},reset:function(){V=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let V=!1,ut=!1,j=null,_t=null,Tt=null;return{setReversed:function(It){if(ut!==It){let qt=t.get("EXT_clip_control");ut?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let ae=Tt;Tt=null,this.setClear(ae)}ut=It},getReversed:function(){return ut},setTest:function(It){It?G(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(It){j!==It&&!V&&(i.depthMask(It),j=It)},setFunc:function(It){if(ut&&(It=p_[It]),_t!==It){switch(It){case al:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){V=It},setClear:function(It){Tt!==It&&(ut&&(It=1-It),i.clearDepth(It),Tt=It)},reset:function(){V=!1,j=null,_t=null,Tt=null,ut=!1}}}function s(){let V=!1,ut=null,j=null,_t=null,Tt=null,It=null,qt=null,ae=null,Te=null;return{setTest:function(ne){V||(ne?G(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!V&&(i.stencilMask(ne),ut=ne)},setFunc:function(ne,yn,Cn){(j!==ne||_t!==yn||Tt!==Cn)&&(i.stencilFunc(ne,yn,Cn),j=ne,_t=yn,Tt=Cn)},setOp:function(ne,yn,Cn){(It!==ne||qt!==yn||ae!==Cn)&&(i.stencilOp(ne,yn,Cn),It=ne,qt=yn,ae=Cn)},setLocked:function(ne){V=ne},setClear:function(ne){Te!==ne&&(i.clearStencil(ne),Te=ne)},reset:function(){V=!1,ut=null,j=null,_t=null,Tt=null,It=null,qt=null,ae=null,Te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,m={},u={},l=new WeakMap,f=[],g=null,_=!1,p=null,d=null,y=null,v=null,x=null,R=null,I=null,A=new wt(0,0,0),B=0,E=!1,b=null,P=null,U=null,M=null,S=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=O>=2);let Z=null,tt={},nt=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),yt=new be().fromArray(nt),$=new be().fromArray(at);function ht(V,ut,j,_t){let Tt=new Uint8Array(4),It=i.createTexture();i.bindTexture(V,It),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<j;qt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ut+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return It}let z={};z[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(er),q(!1),Y(Pu),G(i.CULL_FACE),T(Bi);function G(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function Q(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function st(V,ut){return u[V]!==ut?(i.bindFramebuffer(V,ut),u[V]=ut,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function ct(V,ut){let j=f,_t=!1;if(V){j=l.get(ut),j===void 0&&(j=[],l.set(ut,j));let Tt=V.textures;if(j.length!==Tt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let It=0,qt=Tt.length;It<qt;It++)j[It]=i.COLOR_ATTACHMENT0+It;j.length=Tt.length,_t=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,_t=!0);_t&&i.drawBuffers(j)}function dt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let H={[us]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};H[qp]=i.MIN,H[Yp]=i.MAX;let D={[Zp]:i.ZERO,[Jp]:i.ONE,[$p]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[t0]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[e0]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[i0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[r0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function T(V,ut,j,_t,Tt,It,qt,ae,Te,ne){if(V===Bi){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(G(i.BLEND),_=!0),V!==Gp){if(V!==p||ne!==E){if((d!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),d=us,x=us),ne)switch(V){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,R=null,I=null,A.set(0,0,0),B=0,p=V,E=ne}return}Tt=Tt||ut,It=It||j,qt=qt||_t,(ut!==d||Tt!==x)&&(i.blendEquationSeparate(H[ut],H[Tt]),d=ut,x=Tt),(j!==y||_t!==v||It!==R||qt!==I)&&(i.blendFuncSeparate(D[j],D[_t],D[It],D[qt]),y=j,v=_t,R=It,I=qt),(ae.equals(A)===!1||Te!==B)&&(i.blendColor(ae.r,ae.g,ae.b,Te),A.copy(ae),B=Te),p=V,E=!1}function K(V,ut){V.side===wn?Q(i.CULL_FACE):G(i.CULL_FACE);let j=V.side===gn;ut&&(j=!j),q(j),V.blending===Ks&&V.transparent===!1?T(Bi):T(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let _t=V.stencilWrite;a.setTest(_t),_t&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),rt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function Y(V){V!==Vp?(G(i.CULL_FACE),V!==P&&(V===Pu?i.cullFace(i.BACK):V===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),P=V}function J(V){V!==U&&(L&&i.lineWidth(V),U=V)}function rt(V,ut,j){V?(G(i.POLYGON_OFFSET_FILL),(M!==ut||S!==j)&&(i.polygonOffset(ut,j),M=ut,S=j)):Q(i.POLYGON_OFFSET_FILL)}function pt(V){V?G(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function N(V){V===void 0&&(V=i.TEXTURE0+w-1),Z!==V&&(i.activeTexture(V),Z=V)}function C(V,ut,j){j===void 0&&(Z===null?j=i.TEXTURE0+w-1:j=Z);let _t=tt[j];_t===void 0&&(_t={type:void 0,texture:void 0},tt[j]=_t),(_t.type!==V||_t.texture!==ut)&&(Z!==j&&(i.activeTexture(j),Z=j),i.bindTexture(V,ut||z[V]),_t.type=V,_t.texture=ut)}function X(){let V=tt[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(V){yt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),yt.copy(V))}function Mt(V){$.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),$.copy(V))}function Lt(V,ut){let j=h.get(ut);j===void 0&&(j=new WeakMap,h.set(ut,j));let _t=j.get(V);_t===void 0&&(_t=i.getUniformBlockIndex(ut,V.name),j.set(V,_t))}function Dt(V,ut){let _t=h.get(ut).get(V);c.get(ut)!==_t&&(i.uniformBlockBinding(ut,_t,V.__bindingPointIndex),c.set(ut,_t))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Z=null,tt={},u={},l=new WeakMap,f=[],g=null,_=!1,p=null,d=null,y=null,v=null,x=null,R=null,I=null,A=new wt(0,0,0),B=0,E=!1,b=null,P=null,U=null,M=null,S=null,yt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Q,bindFramebuffer:st,drawBuffers:ct,useProgram:dt,setBlending:T,setMaterial:K,setFlipSided:q,setCullFace:Y,setLineWidth:J,setPolygonOffset:rt,setScissorTest:pt,activeTexture:N,bindTexture:C,unbindTexture:X,compressedTexImage2D:ot,compressedTexImage3D:xt,texImage2D:Pt,texImage3D:ft,updateUBOMapping:Lt,uniformBlockBinding:Dt,texStorage2D:Ut,texStorage3D:St,texSubImage2D:vt,texSubImage3D:Rt,compressedTexSubImage2D:bt,compressedTexSubImage3D:At,scissor:lt,viewport:Mt,reset:Bt}}function Lf(i,t,e,n){let s=g_(n);switch(e){case Kf:return i*t;case Qf:return i*t;case td:return i*t*2;case ed:return i*t/s.components*s.byteLength;case Uh:return i*t/s.components*s.byteLength;case nd:return i*t*2/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case jf:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Fh:return i*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case na:case Bl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case id:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(i){switch(i){case xi:case Zf:return{byteLength:1,components:1};case zr:case Jf:case jr:return{byteLength:2,components:1};case Lh:case Dh:return{byteLength:2,components:4};case gs:case Ph:case Qn:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ft,m=new WeakMap,u,l=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return f?new OffscreenCanvas(N,C):Vr("canvas")}function _(N,C,X){let ot=1,xt=pt(N);if((xt.width>X||xt.height>X)&&(ot=X/Math.max(xt.width,xt.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(ot*xt.width),Rt=Math.floor(ot*xt.height);u===void 0&&(u=g(vt,Rt));let bt=C?g(vt,Rt):u;return bt.width=vt,bt.height=Rt,bt.getContext("2d").drawImage(N,0,0,vt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+vt+"x"+Rt+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function p(N){return N.generateMipmaps}function d(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,C,X,ot,xt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt=C;if(C===i.RED&&(X===i.FLOAT&&(vt=i.R32F),X===i.HALF_FLOAT&&(vt=i.R16F),X===i.UNSIGNED_BYTE&&(vt=i.R8)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.R8UI),X===i.UNSIGNED_SHORT&&(vt=i.R16UI),X===i.UNSIGNED_INT&&(vt=i.R32UI),X===i.BYTE&&(vt=i.R8I),X===i.SHORT&&(vt=i.R16I),X===i.INT&&(vt=i.R32I)),C===i.RG&&(X===i.FLOAT&&(vt=i.RG32F),X===i.HALF_FLOAT&&(vt=i.RG16F),X===i.UNSIGNED_BYTE&&(vt=i.RG8)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RG8UI),X===i.UNSIGNED_SHORT&&(vt=i.RG16UI),X===i.UNSIGNED_INT&&(vt=i.RG32UI),X===i.BYTE&&(vt=i.RG8I),X===i.SHORT&&(vt=i.RG16I),X===i.INT&&(vt=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),X===i.UNSIGNED_INT&&(vt=i.RGB32UI),X===i.BYTE&&(vt=i.RGB8I),X===i.SHORT&&(vt=i.RGB16I),X===i.INT&&(vt=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),X===i.UNSIGNED_INT&&(vt=i.RGBA32UI),X===i.BYTE&&(vt=i.RGBA8I),X===i.SHORT&&(vt=i.RGBA16I),X===i.INT&&(vt=i.RGBA32I)),C===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),C===i.RGBA){let Rt=xt?Ra:ee.getTransfer(ot);X===i.FLOAT&&(vt=i.RGBA32F),X===i.HALF_FLOAT&&(vt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(vt=Rt===fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function x(N,C){let X;return N?C===null||C===gs||C===sr?X=i.DEPTH24_STENCIL8:C===Qn?X=i.DEPTH32F_STENCIL8:C===zr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===gs||C===sr?X=i.DEPTH_COMPONENT24:C===Qn?X=i.DEPTH_COMPONENT32F:C===zr&&(X=i.DEPTH_COMPONENT16),X}function R(N,C){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==En&&N.minFilter!==jn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function I(N){let C=N.target;C.removeEventListener("dispose",I),B(C),C.isVideoTexture&&m.delete(C)}function A(N){let C=N.target;C.removeEventListener("dispose",A),b(C)}function B(N){let C=n.get(N);if(C.__webglInit===void 0)return;let X=N.source,ot=l.get(X);if(ot){let xt=ot[C.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&E(N),Object.keys(ot).length===0&&l.delete(X)}n.remove(N)}function E(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let X=N.source,ot=l.get(X);delete ot[C.__cacheKey],o.memory.textures--}function b(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let xt=0;xt<C.__webglFramebuffer[ot].length;xt++)i.deleteFramebuffer(C.__webglFramebuffer[ot][xt]);else i.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[ot]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=N.textures;for(let ot=0,xt=X.length;ot<xt;ot++){let vt=n.get(X[ot]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(X[ot])}n.remove(N)}let P=0;function U(){P=0}function M(){let N=P;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function S(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function w(N,C){let X=n.get(N);if(N.isVideoTexture&&J(N),N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){let ot=N.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,N,C);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function L(N,C){let X=n.get(N);if(N.version>0&&X.__version!==N.version){$(X,N,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function O(N,C){let X=n.get(N);if(N.version>0&&X.__version!==N.version){$(X,N,C);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function F(N,C){let X=n.get(N);if(N.version>0&&X.__version!==N.version){ht(X,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let Z={[ms]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},tt={[En]:i.NEAREST,[g0]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Sc]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},nt={[y0]:i.NEVER,[A0]:i.ALWAYS,[M0]:i.LESS,[sd]:i.LEQUAL,[b0]:i.EQUAL,[E0]:i.GEQUAL,[S0]:i.GREATER,[w0]:i.NOTEQUAL};function at(N,C){if(C.type===Qn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===jn||C.magFilter===Sc||C.magFilter===Ao||C.magFilter===mi||C.minFilter===jn||C.minFilter===Sc||C.minFilter===Ao||C.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Z[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Z[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Z[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,tt[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,tt[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,nt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==Ao&&C.minFilter!==mi||C.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function yt(N,C){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",I));let ot=C.source,xt=l.get(ot);xt===void 0&&(xt={},l.set(ot,xt));let vt=S(C);if(vt!==N.__cacheKey){xt[vt]===void 0&&(xt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),xt[vt].usedTimes++;let Rt=xt[N.__cacheKey];Rt!==void 0&&(xt[N.__cacheKey].usedTimes--,Rt.usedTimes===0&&E(C)),N.__cacheKey=vt,N.__webglTexture=xt[vt].texture}return X}function $(N,C,X){let ot=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=i.TEXTURE_3D);let xt=yt(N,C),vt=C.source;e.bindTexture(ot,N.__webglTexture,i.TEXTURE0+X);let Rt=n.get(vt);if(vt.version!==Rt.__version||xt===!0){e.activeTexture(i.TEXTURE0+X);let bt=ee.getPrimaries(ee.workingColorSpace),At=C.colorSpace===Kn?null:ee.getPrimaries(C.colorSpace),Ut=C.colorSpace===Kn||bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let St=_(C.image,!1,s.maxTextureSize);St=rt(C,St);let Pt=r.convert(C.format,C.colorSpace),ft=r.convert(C.type),lt=v(C.internalFormat,Pt,ft,C.colorSpace,C.isVideoTexture);at(ot,C);let Mt,Lt=C.mipmaps,Dt=C.isVideoTexture!==!0,Bt=Rt.__version===void 0||xt===!0,V=vt.dataReady,ut=R(C,St);if(C.isDepthTexture)lt=x(C.format===rr,C.type),Bt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,lt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,lt,St.width,St.height,0,Pt,ft,null));else if(C.isDataTexture)if(Lt.length>0){Dt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ut,lt,Lt[0].width,Lt[0].height);for(let j=0,_t=Lt.length;j<_t;j++)Mt=Lt[j],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,Pt,ft,Mt.data):e.texImage2D(i.TEXTURE_2D,j,lt,Mt.width,Mt.height,0,Pt,ft,Mt.data);C.generateMipmaps=!1}else Dt?(Bt&&e.texStorage2D(i.TEXTURE_2D,ut,lt,St.width,St.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Pt,ft,St.data)):e.texImage2D(i.TEXTURE_2D,0,lt,St.width,St.height,0,Pt,ft,St.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Dt&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,lt,Lt[0].width,Lt[0].height,St.depth);for(let j=0,_t=Lt.length;j<_t;j++)if(Mt=Lt[j],C.format!==Pn)if(Pt!==null)if(Dt){if(V)if(C.layerUpdates.size>0){let Tt=Lf(Mt.width,Mt.height,C.format,C.type);for(let It of C.layerUpdates){let qt=Mt.data.subarray(It*Tt/Mt.data.BYTES_PER_ELEMENT,(It+1)*Tt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,It,Mt.width,Mt.height,1,Pt,qt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,St.depth,Pt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,lt,Mt.width,Mt.height,St.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Mt.width,Mt.height,St.depth,Pt,ft,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,lt,Mt.width,Mt.height,St.depth,0,Pt,ft,Mt.data)}else{Dt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ut,lt,Lt[0].width,Lt[0].height);for(let j=0,_t=Lt.length;j<_t;j++)Mt=Lt[j],C.format!==Pn?Pt!==null?Dt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,Pt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,lt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?V&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Mt.width,Mt.height,Pt,ft,Mt.data):e.texImage2D(i.TEXTURE_2D,j,lt,Mt.width,Mt.height,0,Pt,ft,Mt.data)}else if(C.isDataArrayTexture)if(Dt){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,lt,St.width,St.height,St.depth),V)if(C.layerUpdates.size>0){let j=Lf(St.width,St.height,C.format,C.type);for(let _t of C.layerUpdates){let Tt=St.data.subarray(_t*j/St.data.BYTES_PER_ELEMENT,(_t+1)*j/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,St.width,St.height,1,Pt,ft,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Pt,ft,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,St.width,St.height,St.depth,0,Pt,ft,St.data);else if(C.isData3DTexture)Dt?(Bt&&e.texStorage3D(i.TEXTURE_3D,ut,lt,St.width,St.height,St.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Pt,ft,St.data)):e.texImage3D(i.TEXTURE_3D,0,lt,St.width,St.height,St.depth,0,Pt,ft,St.data);else if(C.isFramebufferTexture){if(Bt)if(Dt)e.texStorage2D(i.TEXTURE_2D,ut,lt,St.width,St.height);else{let j=St.width,_t=St.height;for(let Tt=0;Tt<ut;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,lt,j,_t,0,Pt,ft,null),j>>=1,_t>>=1}}else if(Lt.length>0){if(Dt&&Bt){let j=pt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,ut,lt,j.width,j.height)}for(let j=0,_t=Lt.length;j<_t;j++)Mt=Lt[j],Dt?V&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Pt,ft,Mt):e.texImage2D(i.TEXTURE_2D,j,lt,Pt,ft,Mt);C.generateMipmaps=!1}else if(Dt){if(Bt){let j=pt(St);e.texStorage2D(i.TEXTURE_2D,ut,lt,j.width,j.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,ft,St)}else e.texImage2D(i.TEXTURE_2D,0,lt,Pt,ft,St);p(C)&&d(ot),Rt.__version=vt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ht(N,C,X){if(C.image.length!==6)return;let ot=yt(N,C),xt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let vt=n.get(xt);if(xt.version!==vt.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let Rt=ee.getPrimaries(ee.workingColorSpace),bt=C.colorSpace===Kn?null:ee.getPrimaries(C.colorSpace),At=C.colorSpace===Kn||Rt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,St=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!Ut&&!St?Pt[_t]=_(C.image[_t],!0,s.maxCubemapSize):Pt[_t]=St?C.image[_t].image:C.image[_t],Pt[_t]=rt(C,Pt[_t]);let ft=Pt[0],lt=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),Lt=v(C.internalFormat,lt,Mt,C.colorSpace),Dt=C.isVideoTexture!==!0,Bt=vt.__version===void 0||ot===!0,V=xt.dataReady,ut=R(C,ft);at(i.TEXTURE_CUBE_MAP,C);let j;if(Ut){Dt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Lt,ft.width,ft.height);for(let _t=0;_t<6;_t++){j=Pt[_t].mipmaps;for(let Tt=0;Tt<j.length;Tt++){let It=j[Tt];C.format!==Pn?lt!==null?Dt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt,0,0,It.width,It.height,lt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt,Lt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt,0,0,It.width,It.height,lt,Mt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt,Lt,It.width,It.height,0,lt,Mt,It.data)}}}else{if(j=C.mipmaps,Dt&&Bt){j.length>0&&ut++;let _t=pt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(St){Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,lt,Mt,Pt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,Pt[_t].width,Pt[_t].height,0,lt,Mt,Pt[_t].data);for(let Tt=0;Tt<j.length;Tt++){let qt=j[Tt].image[_t].image;Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt+1,0,0,qt.width,qt.height,lt,Mt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt+1,Lt,qt.width,qt.height,0,lt,Mt,qt.data)}}else{Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,lt,Mt,Pt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,lt,Mt,Pt[_t]);for(let Tt=0;Tt<j.length;Tt++){let It=j[Tt];Dt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt+1,0,0,lt,Mt,It.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt+1,Lt,lt,Mt,It.image[_t])}}}p(C)&&d(i.TEXTURE_CUBE_MAP),vt.__version=xt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function z(N,C,X,ot,xt,vt){let Rt=r.convert(X.format,X.colorSpace),bt=r.convert(X.type),At=v(X.internalFormat,Rt,bt,X.colorSpace),Ut=n.get(C),St=n.get(X);if(St.__renderTarget=C,!Ut.__hasExternalTextures){let Pt=Math.max(1,C.width>>vt),ft=Math.max(1,C.height>>vt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,vt,At,Pt,ft,C.depth,0,Rt,bt,null):e.texImage2D(xt,vt,At,Pt,ft,0,Rt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,xt,St.__webglTexture,0,q(C)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,xt,St.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(N,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let ot=C.depthTexture,xt=ot&&ot.isDepthTexture?ot.type:null,vt=x(C.stencilBuffer,xt),Rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=q(C);Y(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,vt,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,vt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,N)}else{let ot=C.textures;for(let xt=0;xt<ot.length;xt++){let vt=ot[xt],Rt=r.convert(vt.format,vt.colorSpace),bt=r.convert(vt.type),At=v(vt.internalFormat,Rt,bt,vt.colorSpace),Ut=q(C);X&&Y(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,At,C.width,C.height):Y(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ot=n.get(C.depthTexture);ot.__renderTarget=C,(!ot.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),w(C.depthTexture,0);let xt=ot.__webglTexture,vt=q(C);if(C.depthTexture.format===js)Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(C.depthTexture.format===rr)Y(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function st(N){let C=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){let xt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",xt)};ot.addEventListener("dispose",xt),C.__depthDisposeCallback=xt}C.__boundDepthTexture=ot}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Q(C.__webglFramebuffer,N)}else if(X){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=i.createRenderbuffer(),G(C.__webglDepthbuffer[ot],N,!1);else{let xt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,vt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),G(C.__webglDepthbuffer,N,!1);else{let ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(N,C,X){let ot=n.get(N);C!==void 0&&z(ot.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&st(N)}function dt(N){let C=N.texture,X=n.get(N),ot=n.get(C);N.addEventListener("dispose",A);let xt=N.textures,vt=N.isWebGLCubeRenderTarget===!0,Rt=xt.length>1;if(Rt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=C.version,o.memory.textures++),vt){X.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[bt]=[];for(let At=0;At<C.mipmaps.length;At++)X.__webglFramebuffer[bt][At]=i.createFramebuffer()}else X.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)X.__webglFramebuffer[bt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let bt=0,At=xt.length;bt<At;bt++){let Ut=n.get(xt[bt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Y(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let bt=0;bt<xt.length;bt++){let At=xt[bt];X.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[bt]);let Ut=r.convert(At.format,At.colorSpace),St=r.convert(At.type),Pt=v(At.internalFormat,Ut,St,At.colorSpace,N.isXRRenderTarget===!0),ft=q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Pt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,X.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),G(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),at(i.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)z(X.__webglFramebuffer[bt][At],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,At);else z(X.__webglFramebuffer[bt],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);p(C)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let bt=0,At=xt.length;bt<At;bt++){let Ut=xt[bt],St=n.get(Ut);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),at(i.TEXTURE_2D,Ut),z(X.__webglFramebuffer,N,Ut,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),p(Ut)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),at(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)z(X.__webglFramebuffer[At],N,C,i.COLOR_ATTACHMENT0,bt,At);else z(X.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,bt,0);p(C)&&d(bt),e.unbindTexture()}N.depthBuffer&&st(N)}function H(N){let C=N.textures;for(let X=0,ot=C.length;X<ot;X++){let xt=C[X];if(p(xt)){let vt=y(N),Rt=n.get(xt).__webglTexture;e.bindTexture(vt,Rt),d(vt),e.unbindTexture()}}}let D=[],T=[];function K(N){if(N.samples>0){if(Y(N)===!1){let C=N.textures,X=N.width,ot=N.height,xt=i.COLOR_BUFFER_BIT,vt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(N),bt=C.length>1;if(bt)for(let At=0;At<C.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let Ut=n.get(C[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,xt,i.NEAREST),c===!0&&(D.length=0,T.length=0,D.push(i.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.resolveDepthBuffer===!1&&(D.push(vt),T.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let At=0;At<C.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let Ut=n.get(C[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function q(N){return Math.min(s.maxSamples,N.samples)}function Y(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function J(N){let C=o.render.frame;m.get(N)!==C&&(m.set(N,C),N.update())}function rt(N,C){let X=N.colorSpace,ot=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==fr&&X!==Kn&&(ee.getTransfer(X)===fe?(ot!==Pn||xt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function pt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=M,this.resetTextureUnits=U,this.setTexture2D=w,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=ct,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Y}function x_(i,t){function e(n,s=Kn){let r,o=ee.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return i.BYTE;if(n===Jf)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===Kf)return i.ALPHA;if(n===jf)return i.RGB;if(n===Pn)return i.RGBA;if(n===Qf)return i.LUMINANCE;if(n===td)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===ed)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===ta||n===ea)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===bl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===El||n===Al||n===Tl||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===Bl||n===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===id||n===zl||n===Vl||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sh=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),d=this._getHandJoint(h,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let m=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=m.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&l>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new da(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,m=null,u=null,l=null,f=null,g=null,_=new rh,p=e.getContextAttributes(),d=null,y=null,v=[],x=[],R=new Ft,I=null,A=new cn;A.viewport=new be;let B=new cn;B.viewport=new be;let E=[A,B],b=new sh,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=v[$];return ht===void 0&&(ht=new Fr,v[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=v[$];return ht===void 0&&(ht=new Fr,v[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=v[$];return ht===void 0&&(ht=new Fr,v[$]=ht),ht.getHandSpace()};function M($){let ht=x.indexOf($.inputSource);if(ht===-1)return;let z=v[ht];z!==void 0&&(z.update($.inputSource,$.frame,h||o),z.dispatchEvent({type:$.type,data:$.inputSource}))}function S(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",w);for(let $=0;$<v.length;$++){let ht=x[$];ht!==null&&(x[$]=null,v[$].disconnect(ht))}P=null,U=null,_.reset(),t.setRenderTarget(d),f=null,l=null,u=null,s=null,y=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",S),s.addEventListener("inputsourceschange",w),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let ht={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vi(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ht=null,z=null,G=null;p.depth&&(G=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=p.stencil?rr:js,z=p.stencil?sr:gs);let Q={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(Q),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),y=new vi(l.textureWidth,l.textureHeight,{format:Pn,type:xi,depthTexture:new ma(l.textureWidth,l.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function w($){for(let ht=0;ht<$.removed.length;ht++){let z=$.removed[ht],G=x.indexOf(z);G>=0&&(x[G]=null,v[G].disconnect(z))}for(let ht=0;ht<$.added.length;ht++){let z=$.added[ht],G=x.indexOf(z);if(G===-1){for(let st=0;st<v.length;st++)if(st>=x.length){x.push(z),G=st;break}else if(x[st]===null){x[st]=z,G=st;break}if(G===-1)break}let Q=v[G];Q&&Q.connect(z)}}let L=new W,O=new W;function F($,ht,z){L.setFromMatrixPosition(ht.matrixWorld),O.setFromMatrixPosition(z.matrixWorld);let G=L.distanceTo(O),Q=ht.projectionMatrix.elements,st=z.projectionMatrix.elements,ct=Q[14]/(Q[10]-1),dt=Q[14]/(Q[10]+1),H=(Q[9]+1)/Q[5],D=(Q[9]-1)/Q[5],T=(Q[8]-1)/Q[0],K=(st[8]+1)/st[0],q=ct*T,Y=ct*K,J=G/(-T+K),rt=J*-T;if(ht.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(J),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Q[10]===-1)$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let pt=ct+J,N=dt+J,C=q-rt,X=Y+(G-rt),ot=H*dt/N*pt,xt=D*dt/N*pt;$.projectionMatrix.makePerspective(C,X,ot,xt,pt,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ht=$.near,z=$.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(z=_.depthFar)),b.near=B.near=A.near=ht,b.far=B.far=A.far=z,(P!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,U=b.far),A.layers.mask=$.layers.mask|2,B.layers.mask=$.layers.mask|4,b.layers.mask=A.layers.mask|B.layers.mask;let G=$.parent,Q=b.cameras;Z(b,G);for(let st=0;st<Q.length;st++)Z(Q[st],G);Q.length===2?F(b,A,B):b.projectionMatrix.copy(A.projectionMatrix),tt($,b,G)};function tt($,ht,z){z===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(z.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(l===null&&f===null))return c},this.setFoveation=function($){c=$,l!==null&&(l.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let nt=null;function at($,ht){if(m=ht.getViewerPose(h||o),g=ht,m!==null){let z=m.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let G=!1;z.length!==b.cameras.length&&(b.cameras.length=0,G=!0);for(let st=0;st<z.length;st++){let ct=z[st],dt=null;if(f!==null)dt=f.getViewport(ct);else{let D=u.getViewSubImage(l,ct);dt=D.viewport,st===0&&(t.setRenderTargetTextures(y,D.colorTexture,l.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(y))}let H=E[st];H===void 0&&(H=new cn,H.layers.enable(st),H.viewport=new be,E[st]=H),H.matrix.fromArray(ct.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(ct.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(dt.x,dt.y,dt.width,dt.height),st===0&&(b.matrix.copy(H.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),G===!0&&b.cameras.push(H)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let st=u.getDepthInformation(z[0]);st&&st.isValid&&st.texture&&_.init(t,st,s.renderState)}}for(let z=0;z<v.length;z++){let G=x[z],Q=v[z];G!==null&&Q!==void 0&&Q.update(G,ht,h||o)}nt&&nt($,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let yt=new cd;yt.setAnimationLoop(at),this.setAnimationLoop=function($){nt=$},this.dispose=function(){}}},ls=new Hn,b_=new oe;function S_(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ad(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),m(p,d)):d.isMeshStandardMaterial?(r(p,d),l(p,d),d.isMeshPhysicalMaterial&&f(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,y,v):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===gn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===gn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=t.get(d),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,ls.copy(x),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),p.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(ls)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=v*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function m(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function l(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function h(y,v){let x=s[y.id];x===void 0&&(g(y),x=m(y),s[y.id]=x,y.addEventListener("dispose",p));let R=v.program;n.updateUBOMapping(y,R);let I=t.render.frame;r[y.id]!==I&&(l(y),r[y.id]=I)}function m(y){let v=u();y.__bindingPointIndex=v;let x=i.createBuffer(),R=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(y){let v=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,A=x.length;I<A;I++){let B=Array.isArray(x[I])?x[I]:[x[I]];for(let E=0,b=B.length;E<b;E++){let P=B[E];if(f(P,I,E,R)===!0){let U=P.__offset,M=Array.isArray(P.value)?P.value:[P.value],S=0;for(let w=0;w<M.length;w++){let L=M[w],O=_(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,U+S,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,x,R){let I=y.value,A=v+"_"+x;if(R[A]===void 0)return typeof I=="number"||typeof I=="boolean"?R[A]=I:R[A]=I.clone(),!0;{let B=R[A];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return R[A]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function g(y){let v=y.uniforms,x=0,R=16;for(let A=0,B=v.length;A<B;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,P=E.length;b<P;b++){let U=E[b],M=Array.isArray(U.value)?U.value:[U.value];for(let S=0,w=M.length;S<w;S++){let L=M[S],O=_(L),F=x%R,Z=F%O.boundary,tt=F+Z;x+=Z,tt!==0&&R-tt<O.storage&&(x+=R-tt),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=O.storage}}}let I=x%R;return I>0&&(x+=R-I),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:h,dispose:d}}var vs=class{constructor(t={}){let{canvas:e=C0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,d=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=ti,this.toneMappingExposure=1;let x=this,R=!1,I=0,A=0,B=null,E=-1,b=null,P=new be,U=new be,M=null,S=new wt(0),w=0,L=e.width,O=e.height,F=1,Z=null,tt=null,nt=new be(0,0,L,O),at=new be(0,0,L,O),yt=!1,$=new Gr,ht=!1,z=!1,G=new oe,Q=new oe,st=new W,ct=new be,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function D(){return B===null?F:1}let T=n;function K(k,et){return e.getContext(k,et)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",It,!1),T===null){let et="webgl2";if(T=K(et,k),T===null)throw K(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let q,Y,J,rt,pt,N,C,X,ot,xt,vt,Rt,bt,At,Ut,St,Pt,ft,lt,Mt,Lt,Dt,Bt,V;function ut(){q=new zg(T),q.init(),Dt=new x_(T,q),Y=new Ug(T,q,t,Dt),J=new m_(T,q),Y.reverseDepthBuffer&&l&&J.buffers.depth.setReversed(!0),rt=new Gg(T),pt=new n_,N=new __(T,q,J,pt,Y,Dt,rt),C=new Fg(x),X=new kg(x),ot=new $0(T),Bt=new Lg(T,ot),xt=new Vg(T,ot,rt,Bt),vt=new Xg(T,xt,ot,rt),lt=new Wg(T,Y,N),St=new Ng(pt),Rt=new e_(x,C,X,q,Y,Bt,St),bt=new S_(x,pt),At=new s_,Ut=new h_(q),ft=new Pg(x,C,X,J,vt,f,c),Pt=new d_(x,vt,Y),V=new w_(T,rt,Y,J),Mt=new Dg(T,q,rt),Lt=new Hg(T,q,rt),rt.programs=Rt.programs,x.capabilities=Y,x.extensions=q,x.properties=pt,x.renderLists=At,x.shadowMap=Pt,x.state=J,x.info=rt}ut();let j=new oh(x,T);this.xr=j,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let k=q.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=q.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(k){k!==void 0&&(F=k,this.setSize(L,O,!1))},this.getSize=function(k){return k.set(L,O)},this.setSize=function(k,et,mt=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,O=et,e.width=Math.floor(k*F),e.height=Math.floor(et*F),mt===!0&&(e.style.width=k+"px",e.style.height=et+"px"),this.setViewport(0,0,k,et)},this.getDrawingBufferSize=function(k){return k.set(L*F,O*F).floor()},this.setDrawingBufferSize=function(k,et,mt){L=k,O=et,F=mt,e.width=Math.floor(k*mt),e.height=Math.floor(et*mt),this.setViewport(0,0,k,et)},this.getCurrentViewport=function(k){return k.copy(P)},this.getViewport=function(k){return k.copy(nt)},this.setViewport=function(k,et,mt,gt){k.isVector4?nt.set(k.x,k.y,k.z,k.w):nt.set(k,et,mt,gt),J.viewport(P.copy(nt).multiplyScalar(F).round())},this.getScissor=function(k){return k.copy(at)},this.setScissor=function(k,et,mt,gt){k.isVector4?at.set(k.x,k.y,k.z,k.w):at.set(k,et,mt,gt),J.scissor(U.copy(at).multiplyScalar(F).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(k){J.setScissorTest(yt=k)},this.setOpaqueSort=function(k){Z=k},this.setTransparentSort=function(k){tt=k},this.getClearColor=function(k){return k.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(k=!0,et=!0,mt=!0){let gt=0;if(k){let it=!1;if(B!==null){let Ct=B.texture.format;it=Ct===Fh||Ct===Nh||Ct===Uh}if(it){let Ct=B.texture.type,Ot=Ct===xi||Ct===gs||Ct===zr||Ct===sr||Ct===Lh||Ct===Dh,kt=ft.getClearColor(),zt=ft.getClearAlpha(),Zt=kt.r,Jt=kt.g,Vt=kt.b;Ot?(g[0]=Zt,g[1]=Jt,g[2]=Vt,g[3]=zt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Zt,_[1]=Jt,_[2]=Vt,_[3]=zt,T.clearBufferiv(T.COLOR,0,_))}else gt|=T.COLOR_BUFFER_BIT}et&&(gt|=T.DEPTH_BUFFER_BIT),mt&&(gt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),At.dispose(),Ut.dispose(),pt.dispose(),C.dispose(),X.dispose(),vt.dispose(),Bt.dispose(),V.dispose(),Rt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Su),j.removeEventListener("sessionend",wu),is.stop()};function _t(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let k=rt.autoReset,et=Pt.enabled,mt=Pt.autoUpdate,gt=Pt.needsUpdate,it=Pt.type;ut(),rt.autoReset=k,Pt.enabled=et,Pt.autoUpdate=mt,Pt.needsUpdate=gt,Pt.type=it}function It(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function qt(k){let et=k.target;et.removeEventListener("dispose",qt),ae(et)}function ae(k){Te(k),pt.remove(k)}function Te(k){let et=pt.get(k).programs;et!==void 0&&(et.forEach(function(mt){Rt.releaseProgram(mt)}),k.isShaderMaterial&&Rt.releaseShaderCache(k))}this.renderBufferDirect=function(k,et,mt,gt,it,Ct){et===null&&(et=dt);let Ot=it.isMesh&&it.matrixWorld.determinant()<0,kt=Bp(k,et,mt,gt,it);J.setMaterial(gt,Ot);let zt=mt.index,Zt=1;if(gt.wireframe===!0){if(zt=xt.getWireframeAttribute(mt),zt===void 0)return;Zt=2}let Jt=mt.drawRange,Vt=mt.attributes.position,ie=Jt.start*Zt,ge=(Jt.start+Jt.count)*Zt;Ct!==null&&(ie=Math.max(ie,Ct.start*Zt),ge=Math.min(ge,(Ct.start+Ct.count)*Zt)),zt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,zt.count)):Vt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,Vt.count));let ye=ge-ie;if(ye<0||ye===1/0)return;Bt.setup(it,gt,kt,mt,zt);let dn,ce=Mt;if(zt!==null&&(dn=ot.get(zt),ce=Lt,ce.setIndex(dn)),it.isMesh)gt.wireframe===!0?(J.setLineWidth(gt.wireframeLinewidth*D()),ce.setMode(T.LINES)):ce.setMode(T.TRIANGLES);else if(it.isLine){let Ht=gt.linewidth;Ht===void 0&&(Ht=1),J.setLineWidth(Ht*D()),it.isLineSegments?ce.setMode(T.LINES):it.isLineLoop?ce.setMode(T.LINE_LOOP):ce.setMode(T.LINE_STRIP)}else it.isPoints?ce.setMode(T.POINTS):it.isSprite&&ce.setMode(T.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)ce.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ce.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Ht=it._multiDrawStarts,ai=it._multiDrawCounts,le=it._multiDrawCount,Bn=zt?ot.get(zt).bytesPerElement:1,Us=pt.get(gt).currentProgram.getUniforms();for(let Mn=0;Mn<le;Mn++)Us.setValue(T,"_gl_DrawID",Mn),ce.render(Ht[Mn]/Bn,ai[Mn])}else if(it.isInstancedMesh)ce.renderInstances(ie,ye,it.count);else if(mt.isInstancedBufferGeometry){let Ht=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ai=Math.min(mt.instanceCount,Ht);ce.renderInstances(ie,ye,ai)}else ce.render(ie,ye)};function ne(k,et,mt){k.transparent===!0&&k.side===wn&&k.forceSinglePass===!1?(k.side=gn,k.needsUpdate=!0,Eo(k,et,mt),k.side=ki,k.needsUpdate=!0,Eo(k,et,mt),k.side=wn):Eo(k,et,mt)}this.compile=function(k,et,mt=null){mt===null&&(mt=k),d=Ut.get(mt),d.init(et),v.push(d),mt.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),k!==mt&&k.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),d.setupLights();let gt=new Set;return k.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ct=it.material;if(Ct)if(Array.isArray(Ct))for(let Ot=0;Ot<Ct.length;Ot++){let kt=Ct[Ot];ne(kt,mt,it),gt.add(kt)}else ne(Ct,mt,it),gt.add(Ct)}),v.pop(),d=null,gt},this.compileAsync=function(k,et,mt=null){let gt=this.compile(k,et,mt);return new Promise(it=>{function Ct(){if(gt.forEach(function(Ot){pt.get(Ot).currentProgram.isReady()&&gt.delete(Ot)}),gt.size===0){it(k);return}setTimeout(Ct,10)}q.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let yn=null;function Cn(k){yn&&yn(k)}function Su(){is.stop()}function wu(){is.start()}let is=new cd;is.setAnimationLoop(Cn),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(k){yn=k,j.setAnimationLoop(k),k===null?is.stop():is.start()},j.addEventListener("sessionstart",Su),j.addEventListener("sessionend",wu),this.render=function(k,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(et),et=j.getCamera()),k.isScene===!0&&k.onBeforeRender(x,k,et,B),d=Ut.get(k,v.length),d.init(et),v.push(d),Q.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),$.setFromProjectionMatrix(Q),z=this.localClippingEnabled,ht=St.init(this.clippingPlanes,z),p=At.get(k,y.length),p.init(),y.push(p),j.enabled===!0&&j.isPresenting===!0){let Ct=x.xr.getDepthSensingMesh();Ct!==null&&bc(Ct,et,-1/0,x.sortObjects)}bc(k,et,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Z,tt),H=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,H&&ft.addToRenderList(p,k),this.info.render.frame++,ht===!0&&St.beginShadows();let mt=d.state.shadowsArray;Pt.render(mt,k,et),ht===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=p.opaque,it=p.transmissive;if(d.setupLights(),et.isArrayCamera){let Ct=et.cameras;if(it.length>0)for(let Ot=0,kt=Ct.length;Ot<kt;Ot++){let zt=Ct[Ot];Au(gt,it,k,zt)}H&&ft.render(k);for(let Ot=0,kt=Ct.length;Ot<kt;Ot++){let zt=Ct[Ot];Eu(p,k,zt,zt.viewport)}}else it.length>0&&Au(gt,it,k,et),H&&ft.render(k),Eu(p,k,et);B!==null&&(N.updateMultisampleRenderTarget(B),N.updateRenderTargetMipmap(B)),k.isScene===!0&&k.onAfterRender(x,k,et),Bt.resetDefaultState(),E=-1,b=null,v.pop(),v.length>0?(d=v[v.length-1],ht===!0&&St.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function bc(k,et,mt,gt){if(k.visible===!1)return;if(k.layers.test(et.layers)){if(k.isGroup)mt=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(et);else if(k.isLight)d.pushLight(k),k.castShadow&&d.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||$.intersectsSprite(k)){gt&&ct.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Q);let Ot=vt.update(k),kt=k.material;kt.visible&&p.push(k,Ot,kt,mt,ct.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||$.intersectsObject(k))){let Ot=vt.update(k),kt=k.material;if(gt&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ct.copy(k.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),ct.copy(Ot.boundingSphere.center)),ct.applyMatrix4(k.matrixWorld).applyMatrix4(Q)),Array.isArray(kt)){let zt=Ot.groups;for(let Zt=0,Jt=zt.length;Zt<Jt;Zt++){let Vt=zt[Zt],ie=kt[Vt.materialIndex];ie&&ie.visible&&p.push(k,Ot,ie,mt,ct.z,Vt)}}else kt.visible&&p.push(k,Ot,kt,mt,ct.z,null)}}let Ct=k.children;for(let Ot=0,kt=Ct.length;Ot<kt;Ot++)bc(Ct[Ot],et,mt,gt)}function Eu(k,et,mt,gt){let it=k.opaque,Ct=k.transmissive,Ot=k.transparent;d.setupLightsView(mt),ht===!0&&St.setGlobalState(x.clippingPlanes,mt),gt&&J.viewport(P.copy(gt)),it.length>0&&wo(it,et,mt),Ct.length>0&&wo(Ct,et,mt),Ot.length>0&&wo(Ot,et,mt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Au(k,et,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[gt.id]===void 0&&(d.state.transmissionRenderTarget[gt.id]=new vi(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?jr:xi,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let Ct=d.state.transmissionRenderTarget[gt.id],Ot=gt.viewport||P;Ct.setSize(Ot.z,Ot.w);let kt=x.getRenderTarget();x.setRenderTarget(Ct),x.getClearColor(S),w=x.getClearAlpha(),w<1&&x.setClearColor(16777215,.5),x.clear(),H&&ft.render(mt);let zt=x.toneMapping;x.toneMapping=ti;let Zt=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),d.setupLightsView(gt),ht===!0&&St.setGlobalState(x.clippingPlanes,gt),wo(k,mt,gt),N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct),q.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Vt=0,ie=et.length;Vt<ie;Vt++){let ge=et[Vt],ye=ge.object,dn=ge.geometry,ce=ge.material,Ht=ge.group;if(ce.side===wn&&ye.layers.test(gt.layers)){let ai=ce.side;ce.side=gn,ce.needsUpdate=!0,Tu(ye,mt,gt,dn,ce,Ht),ce.side=ai,ce.needsUpdate=!0,Jt=!0}}Jt===!0&&(N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct))}x.setRenderTarget(kt),x.setClearColor(S,w),Zt!==void 0&&(gt.viewport=Zt),x.toneMapping=zt}function wo(k,et,mt){let gt=et.isScene===!0?et.overrideMaterial:null;for(let it=0,Ct=k.length;it<Ct;it++){let Ot=k[it],kt=Ot.object,zt=Ot.geometry,Zt=gt===null?Ot.material:gt,Jt=Ot.group;kt.layers.test(mt.layers)&&Tu(kt,et,mt,zt,Zt,Jt)}}function Tu(k,et,mt,gt,it,Ct){k.onBeforeRender(x,et,mt,gt,it,Ct),k.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),it.onBeforeRender(x,et,mt,gt,k,Ct),it.transparent===!0&&it.side===wn&&it.forceSinglePass===!1?(it.side=gn,it.needsUpdate=!0,x.renderBufferDirect(mt,et,gt,it,k,Ct),it.side=ki,it.needsUpdate=!0,x.renderBufferDirect(mt,et,gt,it,k,Ct),it.side=wn):x.renderBufferDirect(mt,et,gt,it,k,Ct),k.onAfterRender(x,et,mt,gt,it,Ct)}function Eo(k,et,mt){et.isScene!==!0&&(et=dt);let gt=pt.get(k),it=d.state.lights,Ct=d.state.shadowsArray,Ot=it.state.version,kt=Rt.getParameters(k,it.state,Ct,et,mt),zt=Rt.getProgramCacheKey(kt),Zt=gt.programs;gt.environment=k.isMeshStandardMaterial?et.environment:null,gt.fog=et.fog,gt.envMap=(k.isMeshStandardMaterial?X:C).get(k.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&k.envMap===null?et.environmentRotation:k.envMapRotation,Zt===void 0&&(k.addEventListener("dispose",qt),Zt=new Map,gt.programs=Zt);let Jt=Zt.get(zt);if(Jt!==void 0){if(gt.currentProgram===Jt&&gt.lightsStateVersion===Ot)return Ru(k,kt),Jt}else kt.uniforms=Rt.getUniforms(k),k.onBeforeCompile(kt,x),Jt=Rt.acquireProgram(kt,zt),Zt.set(zt,Jt),gt.uniforms=kt.uniforms;let Vt=gt.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Vt.clippingPlanes=St.uniform),Ru(k,kt),gt.needsLights=zp(k),gt.lightsStateVersion=Ot,gt.needsLights&&(Vt.ambientLightColor.value=it.state.ambient,Vt.lightProbe.value=it.state.probe,Vt.directionalLights.value=it.state.directional,Vt.directionalLightShadows.value=it.state.directionalShadow,Vt.spotLights.value=it.state.spot,Vt.spotLightShadows.value=it.state.spotShadow,Vt.rectAreaLights.value=it.state.rectArea,Vt.ltc_1.value=it.state.rectAreaLTC1,Vt.ltc_2.value=it.state.rectAreaLTC2,Vt.pointLights.value=it.state.point,Vt.pointLightShadows.value=it.state.pointShadow,Vt.hemisphereLights.value=it.state.hemi,Vt.directionalShadowMap.value=it.state.directionalShadowMap,Vt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Vt.spotShadowMap.value=it.state.spotShadowMap,Vt.spotLightMatrix.value=it.state.spotLightMatrix,Vt.spotLightMap.value=it.state.spotLightMap,Vt.pointShadowMap.value=it.state.pointShadowMap,Vt.pointShadowMatrix.value=it.state.pointShadowMatrix),gt.currentProgram=Jt,gt.uniformsList=null,Jt}function Cu(k){if(k.uniformsList===null){let et=k.currentProgram.getUniforms();k.uniformsList=tr.seqWithValue(et.seq,k.uniforms)}return k.uniformsList}function Ru(k,et){let mt=pt.get(k);mt.outputColorSpace=et.outputColorSpace,mt.batching=et.batching,mt.batchingColor=et.batchingColor,mt.instancing=et.instancing,mt.instancingColor=et.instancingColor,mt.instancingMorph=et.instancingMorph,mt.skinning=et.skinning,mt.morphTargets=et.morphTargets,mt.morphNormals=et.morphNormals,mt.morphColors=et.morphColors,mt.morphTargetsCount=et.morphTargetsCount,mt.numClippingPlanes=et.numClippingPlanes,mt.numIntersection=et.numClipIntersection,mt.vertexAlphas=et.vertexAlphas,mt.vertexTangents=et.vertexTangents,mt.toneMapping=et.toneMapping}function Bp(k,et,mt,gt,it){et.isScene!==!0&&(et=dt),N.resetTextureUnits();let Ct=et.fog,Ot=gt.isMeshStandardMaterial?et.environment:null,kt=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:fr,zt=(gt.isMeshStandardMaterial?X:C).get(gt.envMap||Ot),Zt=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Jt=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Vt=!!mt.morphAttributes.position,ie=!!mt.morphAttributes.normal,ge=!!mt.morphAttributes.color,ye=ti;gt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ye=x.toneMapping);let dn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,ce=dn!==void 0?dn.length:0,Ht=pt.get(gt),ai=d.state.lights;if(ht===!0&&(z===!0||k!==b)){let Rn=k===b&&gt.id===E;St.setState(gt,k,Rn)}let le=!1;gt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==ai.state.version||Ht.outputColorSpace!==kt||it.isBatchedMesh&&Ht.batching===!1||!it.isBatchedMesh&&Ht.batching===!0||it.isBatchedMesh&&Ht.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Ht.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Ht.instancing===!1||!it.isInstancedMesh&&Ht.instancing===!0||it.isSkinnedMesh&&Ht.skinning===!1||!it.isSkinnedMesh&&Ht.skinning===!0||it.isInstancedMesh&&Ht.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ht.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ht.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ht.instancingMorph===!1&&it.morphTexture!==null||Ht.envMap!==zt||gt.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==St.numPlanes||Ht.numIntersection!==St.numIntersection)||Ht.vertexAlphas!==Zt||Ht.vertexTangents!==Jt||Ht.morphTargets!==Vt||Ht.morphNormals!==ie||Ht.morphColors!==ge||Ht.toneMapping!==ye||Ht.morphTargetsCount!==ce)&&(le=!0):(le=!0,Ht.__version=gt.version);let Bn=Ht.currentProgram;le===!0&&(Bn=Eo(gt,et,it));let Us=!1,Mn=!1,Tr=!1,Me=Bn.getUniforms(),Jn=Ht.uniforms;if(J.useProgram(Bn.program)&&(Us=!0,Mn=!0,Tr=!0),gt.id!==E&&(E=gt.id,Mn=!0),Us||b!==k){J.buffers.depth.getReversed()?(G.copy(k.projectionMatrix),I0(G),P0(G),Me.setValue(T,"projectionMatrix",G)):Me.setValue(T,"projectionMatrix",k.projectionMatrix),Me.setValue(T,"viewMatrix",k.matrixWorldInverse);let Ii=Me.map.cameraPosition;Ii!==void 0&&Ii.setValue(T,st.setFromMatrixPosition(k.matrixWorld)),Y.logarithmicDepthBuffer&&Me.setValue(T,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Me.setValue(T,"isOrthographic",k.isOrthographicCamera===!0),b!==k&&(b=k,Mn=!0,Tr=!0)}if(it.isSkinnedMesh){Me.setOptional(T,it,"bindMatrix"),Me.setOptional(T,it,"bindMatrixInverse");let Rn=it.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Me.setValue(T,"boneTexture",Rn.boneTexture,N))}it.isBatchedMesh&&(Me.setOptional(T,it,"batchingTexture"),Me.setValue(T,"batchingTexture",it._matricesTexture,N),Me.setOptional(T,it,"batchingIdTexture"),Me.setValue(T,"batchingIdTexture",it._indirectTexture,N),Me.setOptional(T,it,"batchingColorTexture"),it._colorsTexture!==null&&Me.setValue(T,"batchingColorTexture",it._colorsTexture,N));let Cr=mt.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&lt.update(it,mt,Bn),(Mn||Ht.receiveShadow!==it.receiveShadow)&&(Ht.receiveShadow=it.receiveShadow,Me.setValue(T,"receiveShadow",it.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Jn.envMap.value=zt,Jn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&et.environment!==null&&(Jn.envMapIntensity.value=et.environmentIntensity),Mn&&(Me.setValue(T,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&kp(Jn,Tr),Ct&&gt.fog===!0&&bt.refreshFogUniforms(Jn,Ct),bt.refreshMaterialUniforms(Jn,gt,F,O,d.state.transmissionRenderTarget[k.id]),tr.upload(T,Cu(Ht),Jn,N)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(tr.upload(T,Cu(Ht),Jn,N),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Me.setValue(T,"center",it.center),Me.setValue(T,"modelViewMatrix",it.modelViewMatrix),Me.setValue(T,"normalMatrix",it.normalMatrix),Me.setValue(T,"modelMatrix",it.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let Rn=gt.uniformsGroups;for(let Ii=0,Pi=Rn.length;Ii<Pi;Ii++){let Iu=Rn[Ii];V.update(Iu,Bn),V.bind(Iu,Bn)}}return Bn}function kp(k,et){k.ambientLightColor.needsUpdate=et,k.lightProbe.needsUpdate=et,k.directionalLights.needsUpdate=et,k.directionalLightShadows.needsUpdate=et,k.pointLights.needsUpdate=et,k.pointLightShadows.needsUpdate=et,k.spotLights.needsUpdate=et,k.spotLightShadows.needsUpdate=et,k.rectAreaLights.needsUpdate=et,k.hemisphereLights.needsUpdate=et}function zp(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(k,et,mt){pt.get(k.texture).__webglTexture=et,pt.get(k.depthTexture).__webglTexture=mt;let gt=pt.get(k);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=mt===void 0,gt.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,et){let mt=pt.get(k);mt.__webglFramebuffer=et,mt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(k,et=0,mt=0){B=k,I=et,A=mt;let gt=!0,it=null,Ct=!1,Ot=!1;if(k){let zt=pt.get(k);if(zt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(T.FRAMEBUFFER,null),gt=!1;else if(zt.__webglFramebuffer===void 0)N.setupRenderTarget(k);else if(zt.__hasExternalTextures)N.rebindTextures(k,pt.get(k.texture).__webglTexture,pt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Vt=k.depthTexture;if(zt.__boundDepthTexture!==Vt){if(Vt!==null&&pt.has(Vt)&&(k.width!==Vt.image.width||k.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(k)}}let Zt=k.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ot=!0);let Jt=pt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Jt[et])?it=Jt[et][mt]:it=Jt[et],Ct=!0):k.samples>0&&N.useMultisampledRTT(k)===!1?it=pt.get(k).__webglMultisampledFramebuffer:Array.isArray(Jt)?it=Jt[mt]:it=Jt,P.copy(k.viewport),U.copy(k.scissor),M=k.scissorTest}else P.copy(nt).multiplyScalar(F).floor(),U.copy(at).multiplyScalar(F).floor(),M=yt;if(J.bindFramebuffer(T.FRAMEBUFFER,it)&&gt&&J.drawBuffers(k,it),J.viewport(P),J.scissor(U),J.setScissorTest(M),Ct){let zt=pt.get(k.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+et,zt.__webglTexture,mt)}else if(Ot){let zt=pt.get(k.texture),Zt=et||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,zt.__webglTexture,mt||0,Zt)}E=-1},this.readRenderTargetPixels=function(k,et,mt,gt,it,Ct,Ot){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=pt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ot!==void 0&&(kt=kt[Ot]),kt){J.bindFramebuffer(T.FRAMEBUFFER,kt);try{let zt=k.texture,Zt=zt.format,Jt=zt.type;if(!Y.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=k.width-gt&&mt>=0&&mt<=k.height-it&&T.readPixels(et,mt,gt,it,Dt.convert(Zt),Dt.convert(Jt),Ct)}finally{let zt=B!==null?pt.get(B).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(k,et,mt,gt,it,Ct,Ot){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=pt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ot!==void 0&&(kt=kt[Ot]),kt){let zt=k.texture,Zt=zt.format,Jt=zt.type;if(!Y.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=k.width-gt&&mt>=0&&mt<=k.height-it){J.bindFramebuffer(T.FRAMEBUFFER,kt);let Vt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Vt),T.bufferData(T.PIXEL_PACK_BUFFER,Ct.byteLength,T.STREAM_READ),T.readPixels(et,mt,gt,it,Dt.convert(Zt),Dt.convert(Jt),0);let ie=B!==null?pt.get(B).__webglFramebuffer:null;J.bindFramebuffer(T.FRAMEBUFFER,ie);let ge=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await R0(T,ge,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Vt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Ct),T.deleteBuffer(Vt),T.deleteSync(ge),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,et=null,mt=0){k.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,k=arguments[1]);let gt=Math.pow(2,-mt),it=Math.floor(k.image.width*gt),Ct=Math.floor(k.image.height*gt),Ot=et!==null?et.x:0,kt=et!==null?et.y:0;N.setTexture2D(k,0),T.copyTexSubImage2D(T.TEXTURE_2D,mt,0,0,Ot,kt,it,Ct),J.unbindTexture()},this.copyTextureToTexture=function(k,et,mt=null,gt=null,it=0){k.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,k=arguments[1],et=arguments[2],it=arguments[3]||0,mt=null);let Ct,Ot,kt,zt,Zt,Jt,Vt,ie,ge,ye=k.isCompressedTexture?k.mipmaps[it]:k.image;mt!==null?(Ct=mt.max.x-mt.min.x,Ot=mt.max.y-mt.min.y,kt=mt.isBox3?mt.max.z-mt.min.z:1,zt=mt.min.x,Zt=mt.min.y,Jt=mt.isBox3?mt.min.z:0):(Ct=ye.width,Ot=ye.height,kt=ye.depth||1,zt=0,Zt=0,Jt=0),gt!==null?(Vt=gt.x,ie=gt.y,ge=gt.z):(Vt=0,ie=0,ge=0);let dn=Dt.convert(et.format),ce=Dt.convert(et.type),Ht;et.isData3DTexture?(N.setTexture3D(et,0),Ht=T.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(N.setTexture2DArray(et,0),Ht=T.TEXTURE_2D_ARRAY):(N.setTexture2D(et,0),Ht=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,et.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,et.unpackAlignment);let ai=T.getParameter(T.UNPACK_ROW_LENGTH),le=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Bn=T.getParameter(T.UNPACK_SKIP_PIXELS),Us=T.getParameter(T.UNPACK_SKIP_ROWS),Mn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ye.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ye.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,zt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Jt);let Tr=k.isDataArrayTexture||k.isData3DTexture,Me=et.isDataArrayTexture||et.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let Jn=pt.get(k),Cr=pt.get(et),Rn=pt.get(Jn.__renderTarget),Ii=pt.get(Cr.__renderTarget);J.bindFramebuffer(T.READ_FRAMEBUFFER,Rn.__webglFramebuffer),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Pi=0;Pi<kt;Pi++)Tr&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(k).__webglTexture,it,Jt+Pi),k.isDepthTexture?(Me&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(et).__webglTexture,it,ge+Pi),T.blitFramebuffer(zt,Zt,Ct,Ot,Vt,ie,Ct,Ot,T.DEPTH_BUFFER_BIT,T.NEAREST)):Me?T.copyTexSubImage3D(Ht,it,Vt,ie,ge+Pi,zt,Zt,Ct,Ot):T.copyTexSubImage2D(Ht,it,Vt,ie,ge+Pi,zt,Zt,Ct,Ot);J.bindFramebuffer(T.READ_FRAMEBUFFER,null),J.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Me?k.isDataTexture||k.isData3DTexture?T.texSubImage3D(Ht,it,Vt,ie,ge,Ct,Ot,kt,dn,ce,ye.data):et.isCompressedArrayTexture?T.compressedTexSubImage3D(Ht,it,Vt,ie,ge,Ct,Ot,kt,dn,ye.data):T.texSubImage3D(Ht,it,Vt,ie,ge,Ct,Ot,kt,dn,ce,ye):k.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,it,Vt,ie,Ct,Ot,dn,ce,ye.data):k.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,it,Vt,ie,ye.width,ye.height,dn,ye.data):T.texSubImage2D(T.TEXTURE_2D,it,Vt,ie,Ct,Ot,dn,ce,ye);T.pixelStorei(T.UNPACK_ROW_LENGTH,ai),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,le),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Bn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Us),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Mn),it===0&&et.generateMipmaps&&T.generateMipmap(Ht),J.unbindTexture()},this.copyTextureToTexture3D=function(k,et,mt=null,gt=null,it=0){return k.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,gt=arguments[1]||null,k=arguments[2],et=arguments[3],it=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,et,mt,gt,it)},this.initRenderTarget=function(k){pt.get(k).__webglFramebuffer===void 0&&N.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?N.setTextureCube(k,0):k.isData3DTexture?N.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?N.setTexture2DArray(k,0):N.setTexture2D(k,0),J.unbindTexture()},this.resetState=function(){I=0,A=0,B=null,J.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var ga=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Df=new W,Uf=new be,Nf=new be,E_=new W,Ff=new oe,Yo=new W,Qc=new _s,Of=new oe,tl=new aa,Hi=class extends mn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(s),t.ray.intersectsSphere(Qc)!==!1&&(Of.copy(s).invert(),tl.copy(t.ray).applyMatrix4(Of),!(this.boundingBox!==null&&tl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,tl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,t),Nf.fromBufferAttribute(s.attributes.skinWeight,t),Df.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=Uf.getComponent(r);Ff.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(E_.copy(Df).applyMatrix4(Ff),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},An=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wr=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,h=En,m=En,u,l){super(null,o,a,c,h,m,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bf=new oe,A_=new oe,Gi=class i{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new oe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:A_;Bf.multiplyMatrices(a,e[r]),Bf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Wr(e,t,t,Pn,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new An),this.bones.push(o),this.boneInverses.push(new oe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var Wi=class extends ln{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let m=n[s],l=n[s+1]-m,f=(o-m)/l;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],o=[],a=new W,c=new oe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,m=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);m<=h&&(h=m,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),l<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(nn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let m=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,f=h-this.aY;c=l*m-f*u+this.aX,h=l*u+f*m+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ah=class extends Xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,m,u){let l=(o-r)/h-(a-r)/(h+m)+(a-o)/m,f=(a-o)/m-(c-o)/(m+u)+(c-a)/u;l*=m,f*=m,s(o,a,l,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zo=new W,el=new kh,nl=new kh,il=new kh,ch=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,m;this.closed||a>0?h=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),h=Zo);let u=s[a%r],l=s[(a+1)%r];if(this.closed||a+2<r?m=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),m=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(l),f),p=Math.pow(l.distanceToSquared(m),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),el.initNonuniformCatmullRom(h.x,u.x,l.x,m.x,g,_,p),nl.initNonuniformCatmullRom(h.y,u.y,l.y,m.y,g,_,p),il.initNonuniformCatmullRom(h.z,u.z,l.z,m.z,g,_,p)}else this.curveType==="catmullrom"&&(el.initCatmullRom(h.x,u.x,l.x,m.x,this.tension),nl.initCatmullRom(h.y,u.y,l.y,m.y,this.tension),il.initCatmullRom(h.z,u.z,l.z,m.z,this.tension));return n.set(el.calc(c),nl.calc(c),il.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function T_(i,t){let e=1-i;return e*e*t}function C_(i,t){return 2*(1-i)*i*t}function R_(i,t){return i*i*t}function Or(i,t,e,n){return T_(i,t)+C_(i,e)+R_(i,n)}function I_(i,t){let e=1-i;return e*e*e*t}function P_(i,t){let e=1-i;return 3*e*e*i*t}function L_(i,t){return 3*(1-i)*i*i*t}function D_(i,t){return i*i*i*t}function Br(i,t,e,n,s){return I_(i,t)+P_(i,e)+L_(i,n)+D_(i,s)}var _a=class extends Dn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lh=class extends Dn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Dn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hh=class extends Dn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Dn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends Dn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],m=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(kf(a,c.x,h.x,m.x,u.x),kf(a,c.y,h.y,m.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:ch,CubicBezierCurve:_a,CubicBezierCurve3:lh,EllipseCurve:Xr,LineCurve:xa,LineCurve3:hh,QuadraticBezierCurve:va,QuadraticBezierCurve3:uh,SplineCurve:ya}),dh=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let m=c[h];n&&n.equals(m)||(e.push(m),n=m)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this}},Ma=class extends dh{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new va(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _a(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(t+h,e+m,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Xr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let m=h.getPoint(1);return this.currentPoint.copy(m),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qr=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let m=[],u=[],l=[],f=[],g=0,_=[],p=n/2,d=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(f,2));function y(){let x=new W,R=new W,I=0,A=(e-t)/n;for(let B=0;B<=r;B++){let E=[],b=B/r,P=b*(e-t)+t;for(let U=0;U<=s;U++){let M=U/s,S=M*c+a,w=Math.sin(S),L=Math.cos(S);R.x=P*w,R.y=-b*n+p,R.z=P*L,u.push(R.x,R.y,R.z),x.set(w,A,L).normalize(),l.push(x.x,x.y,x.z),f.push(M,1-b),E.push(g++)}_.push(E)}for(let B=0;B<s;B++)for(let E=0;E<r;E++){let b=_[E][B],P=_[E+1][B],U=_[E+1][B+1],M=_[E][B+1];(t>0||E!==0)&&(m.push(b,P,M),I+=3),(e>0||E!==r-1)&&(m.push(P,U,M),I+=3)}h.addGroup(d,I,0),d+=I}function v(x){let R=g,I=new Ft,A=new W,B=0,E=x===!0?t:e,b=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*b,0),l.push(0,b,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let S=U/s*c+a,w=Math.cos(S),L=Math.sin(S);A.x=E*L,A.y=p*b,A.z=E*w,u.push(A.x,A.y,A.z),l.push(0,b,0),I.x=w*.5+.5,I.y=L*.5*b+.5,f.push(I.x,I.y),g++}for(let U=0;U<s;U++){let M=R+U,S=P+U;x===!0?m.push(S,S+1,M):m.push(S+1,S,M),B+=3}h.addGroup(d,B,x===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yr=class extends Ma{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}},U_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,m,u,l,f;if(n&&(r=k_(i,t,r,e)),i.length>80*e){a=h=i[0],c=m=i[1];for(let g=e;g<s;g+=e)u=i[g],l=i[g+1],u<a&&(a=u),l<c&&(c=l),u>h&&(h=u),l>m&&(m=l);f=Math.max(h-a,m-c),f=f!==0?32767/f:0}return Zr(r,o,e,a,c,f,0),o}};function dd(i,t,e,n,s){let r,o;if(s===$_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zf(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zf(r,i[r],i[r+1],o);return o&&Pa(o,o.next)&&($r(o),o=o.next),o}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pa(e,e.next)||Ee(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&W_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?F_(i,n,s,r):N_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),$r(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=O_(ys(i),t,e),Zr(i,t,e,n,s,r,2)):o===2&&B_(i,t,e,n,s,r):Zr(ys(i),t,e,n,s,r,1);break}}}function N_(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,m=s<r?s<o?s:o:r<o?r:o,u=a<c?a<h?a:h:c<h?c:h,l=s>r?s>o?s:o:r>o?r:o,f=a>c?a>h?a:h:c>h?c:h,g=n.next;for(;g!==t;){if(g.x>=m&&g.x<=l&&g.y>=u&&g.y<=f&&$s(s,a,r,c,o,h,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,m=s.y,u=r.y,l=o.y,f=a<c?a<h?a:h:c<h?c:h,g=m<u?m<l?m:l:u<l?u:l,_=a>c?a>h?a:h:c>h?c:h,p=m>u?m>l?m:l:u>l?u:l,d=ph(f,g,t,e,n),y=ph(_,p,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=d&&x&&x.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&$s(a,m,c,u,h,l,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&$s(a,m,c,u,h,l,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=d;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&$s(a,m,c,u,h,l,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&$s(a,m,c,u,h,l,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function O_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Pa(s,r)&&pd(s,n,n.next,r)&&Jr(s,r)&&Jr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),$r(n),$r(n.next),n=i=r),n=n.next}while(n!==i);return ys(n)}function B_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let c=md(o,a);o=ys(o,o.next),c=ys(c,c.next),Zr(o,t,e,n,s,r,0),Zr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function k_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=dd(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(q_(h));for(s.sort(z_),r=0;r<s.length;r++)e=V_(s[r],e);return e}function z_(i,t){return i.x-t.x}function V_(i,t){let e=H_(i,t);if(!e)return t;let n=md(e,i);return ys(n,n.next),ys(e,e.next)}function H_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let l=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=r&&l>n&&(n=l,s=e.x<e.next.x?e:e.next,l===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,m=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&$s(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Jr(e,i)&&(u<m||u===m&&(e.x>s.x||e.x===s.x&&G_(s,e)))&&(s=e,m=u)),e=e.next;while(e!==a);return s}function G_(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function W_(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function q_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $s(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Y_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Z_(i,t)&&(Jr(i,t)&&Jr(t,i)&&J_(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Pa(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pa(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){let s=$o(Ee(i,t,e)),r=$o(Ee(i,t,n)),o=$o(Ee(e,n,i)),a=$o(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Jo(i,e,t)||r===0&&Jo(i,n,t)||o===0&&Jo(e,i,n)||a===0&&Jo(e,t,n))}function Jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function Z_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function J_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function md(i,t){let e=new mh(i.i,i.x,i.y),n=new mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(i,t,e,n){let s=new mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vf(t),Hf(n,t);let o=t.length;e.forEach(Vf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Hf(n,e[c]);let a=U_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Vf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ba=class i extends Be{constructor(t=new Yr([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,m=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,l=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:K_,v,x=!1,R,I,A,B;d&&(v=d.getSpacedPoints(m),x=!0,l=!1,R=d.computeFrenetFrames(m,!1),I=new W,A=new W,B=new W),l||(p=0,f=0,g=0,_=0);let E=a.extractPoints(h),b=E.shape,P=E.holes;if(!kr.isClockWise(b)){b=b.reverse();for(let H=0,D=P.length;H<D;H++){let T=P[H];kr.isClockWise(T)&&(P[H]=T.reverse())}}let M=kr.triangulateShape(b,P),S=b;for(let H=0,D=P.length;H<D;H++){let T=P[H];b=b.concat(T)}function w(H,D,T){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(D,T)}let L=b.length,O=M.length;function F(H,D,T){let K,q,Y,J=H.x-D.x,rt=H.y-D.y,pt=T.x-H.x,N=T.y-H.y,C=J*J+rt*rt,X=J*N-rt*pt;if(Math.abs(X)>Number.EPSILON){let ot=Math.sqrt(C),xt=Math.sqrt(pt*pt+N*N),vt=D.x-rt/ot,Rt=D.y+J/ot,bt=T.x-N/xt,At=T.y+pt/xt,Ut=((bt-vt)*N-(At-Rt)*pt)/(J*N-rt*pt);K=vt+J*Ut-H.x,q=Rt+rt*Ut-H.y;let St=K*K+q*q;if(St<=2)return new Ft(K,q);Y=Math.sqrt(St/2)}else{let ot=!1;J>Number.EPSILON?pt>Number.EPSILON&&(ot=!0):J<-Number.EPSILON?pt<-Number.EPSILON&&(ot=!0):Math.sign(rt)===Math.sign(N)&&(ot=!0),ot?(K=-rt,q=J,Y=Math.sqrt(C)):(K=J,q=rt,Y=Math.sqrt(C/2))}return new Ft(K/Y,q/Y)}let Z=[];for(let H=0,D=S.length,T=D-1,K=H+1;H<D;H++,T++,K++)T===D&&(T=0),K===D&&(K=0),Z[H]=F(S[H],S[T],S[K]);let tt=[],nt,at=Z.concat();for(let H=0,D=P.length;H<D;H++){let T=P[H];nt=[];for(let K=0,q=T.length,Y=q-1,J=K+1;K<q;K++,Y++,J++)Y===q&&(Y=0),J===q&&(J=0),nt[K]=F(T[K],T[Y],T[J]);tt.push(nt),at=at.concat(nt)}for(let H=0;H<p;H++){let D=H/p,T=f*Math.cos(D*Math.PI/2),K=g*Math.sin(D*Math.PI/2)+_;for(let q=0,Y=S.length;q<Y;q++){let J=w(S[q],Z[q],K);G(J.x,J.y,-T)}for(let q=0,Y=P.length;q<Y;q++){let J=P[q];nt=tt[q];for(let rt=0,pt=J.length;rt<pt;rt++){let N=w(J[rt],nt[rt],K);G(N.x,N.y,-T)}}}let yt=g+_;for(let H=0;H<L;H++){let D=l?w(b[H],at[H],yt):b[H];x?(A.copy(R.normals[0]).multiplyScalar(D.x),I.copy(R.binormals[0]).multiplyScalar(D.y),B.copy(v[0]).add(A).add(I),G(B.x,B.y,B.z)):G(D.x,D.y,0)}for(let H=1;H<=m;H++)for(let D=0;D<L;D++){let T=l?w(b[D],at[D],yt):b[D];x?(A.copy(R.normals[H]).multiplyScalar(T.x),I.copy(R.binormals[H]).multiplyScalar(T.y),B.copy(v[H]).add(A).add(I),G(B.x,B.y,B.z)):G(T.x,T.y,u/m*H)}for(let H=p-1;H>=0;H--){let D=H/p,T=f*Math.cos(D*Math.PI/2),K=g*Math.sin(D*Math.PI/2)+_;for(let q=0,Y=S.length;q<Y;q++){let J=w(S[q],Z[q],K);G(J.x,J.y,u+T)}for(let q=0,Y=P.length;q<Y;q++){let J=P[q];nt=tt[q];for(let rt=0,pt=J.length;rt<pt;rt++){let N=w(J[rt],nt[rt],K);x?G(N.x,N.y+v[m-1].y,v[m-1].x+T):G(N.x,N.y,u+T)}}}$(),ht();function $(){let H=s.length/3;if(l){let D=0,T=L*D;for(let K=0;K<O;K++){let q=M[K];Q(q[2]+T,q[1]+T,q[0]+T)}D=m+p*2,T=L*D;for(let K=0;K<O;K++){let q=M[K];Q(q[0]+T,q[1]+T,q[2]+T)}}else{for(let D=0;D<O;D++){let T=M[D];Q(T[2],T[1],T[0])}for(let D=0;D<O;D++){let T=M[D];Q(T[0]+L*m,T[1]+L*m,T[2]+L*m)}}n.addGroup(H,s.length/3-H,0)}function ht(){let H=s.length/3,D=0;z(S,D),D+=S.length;for(let T=0,K=P.length;T<K;T++){let q=P[T];z(q,D),D+=q.length}n.addGroup(H,s.length/3-H,1)}function z(H,D){let T=H.length;for(;--T>=0;){let K=T,q=T-1;q<0&&(q=H.length-1);for(let Y=0,J=m+p*2;Y<J;Y++){let rt=L*Y,pt=L*(Y+1),N=D+K+rt,C=D+q+rt,X=D+q+pt,ot=D+K+pt;st(N,C,X,ot)}}}function G(H,D,T){c.push(H),c.push(D),c.push(T)}function Q(H,D,T){ct(H),ct(D),ct(T);let K=s.length/3,q=y.generateTopUV(n,s,K-3,K-2,K-1);dt(q[0]),dt(q[1]),dt(q[2])}function st(H,D,T,K){ct(H),ct(D),ct(K),ct(D),ct(T),ct(K);let q=s.length/3,Y=y.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);dt(Y[0]),dt(Y[1]),dt(Y[3]),dt(Y[1]),dt(Y[2]),dt(Y[3])}function ct(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function dt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return j_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,t.options)}},K_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],m=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(h,m)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],m=t[n*3+1],u=t[n*3+2],l=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-m)<Math.abs(o-h)?[new Ft(o,1-c),new Ft(h,1-u),new Ft(l,1-g),new Ft(_,1-d)]:[new Ft(a,1-c),new Ft(m,1-u),new Ft(f,1-g),new Ft(p,1-d)]}};function j_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sa=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,m=[],u=new W,l=new W,f=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){let y=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){let I=R/e;u.x=-t*Math.cos(s+I*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+I*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),l.copy(u).normalize(),_.push(l.x,l.y,l.z),p.push(I+x,1-v),y.push(h++)}m.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let v=m[d][y+1],x=m[d][y],R=m[d+1][y],I=m[d+1][y+1];(d!==0||o>0)&&f.push(v,x,I),(d!==n-1||c<Math.PI)&&f.push(x,R,I)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],m=new W,u=new W,l=new W;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),m.x=t*Math.cos(_),m.y=t*Math.sin(_),l.subVectors(u,m).normalize(),c.push(l.x,l.y,l.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,p,y),o.push(p,d,y)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var cr=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lr=class extends Vi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Q_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends hr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,a=2*e-n;break;case Bu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:o=t,c=2*n-e;break;case Bu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,m=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,m=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,d=-l*p+2*l*_-l*g,y=(1+l)*p+(-1.5-2*l)*_+(-.5+l)*g+1,v=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let R=0;R!==a;++R)r[R]=d*o[m+R]+y*o[h+R]+v*o[c+R]+x*o[u+R];return r}},_h=class extends hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,m=(n-e)/(s-e),u=1-m;for(let l=0;l!==a;++l)r[l]=o[h+l]*u+o[c+l]*m;return r}},xh=class extends hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case wc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Q_(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],m=t[a+1];if(h!==m&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*n,l=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[l+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,l=o*n;for(let f=0;f!==n;++f)e[l+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Gl;var Ms=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ia;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Gn{};vh.prototype.ValueTypeName="color";var yh=class extends Gn{};yh.prototype.ValueTypeName="number";var Mh=class extends hr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let m=h+a;h!==m;h+=4)Qe.slerpFlat(r,0,o,h-a,o,h,c);return r}},Ea=class extends Gn{InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Gn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ia;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends Gn{};bh.prototype.ValueTypeName="vector";var Gf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(m){a++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,a),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return c?c(m):m},this.setURLModifier=function(m){return c=m,this},this.addHandler=function(m,u){return h.push(m,u),this},this.removeHandler=function(m){let u=h.indexOf(m);return u!==-1&&h.splice(u,2),this},this.getHandler=function(m){for(let u=0,l=h.length;u<l;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(m))return g}return null}}},tx=new Sh,Kr=class{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wh=class extends Kr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Gf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Vr("img");function c(){m(),Gf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){m(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function m(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Aa=class extends Kr{constructor(t){super(t)}load(t,e,n,s){let r=new ln,o=new wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ta=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ur=class extends Ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new oe,Wf=new W,Xf=new W,Eh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ah=class extends Eh{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh="\\[\\]\\.:\\/",ex=new RegExp("["+zh+"]","g"),Vh="[^"+zh+"]",nx="[^"+zh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Vh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],Th=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===h){h=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Th;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var yi=(i,t,e)=>i+(t-i)*e,Xe=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),pr=(i,t,e)=>{let n=Xe(.5+.5*(t-i)/e);return yi(t,i,n)-e*n*(1-n)},Es=(i,t,e,n,s,r,o,a,c,h=2)=>{let m=Math.abs((i-n)/o),u=Math.abs((t-s)/a),l=Math.abs((e-r)/c);return(Math.pow(m**h+u**h+l**h,1/h)-1)*Math.min(o,a,c)};function As(i,t,e){let n=Math.abs(i),s=Es(i,t,e,0,.99,-.02,1.24,.86,.67,3.4);s=pr(s,Es(i,t,e,0,.19,.02,.82,.58,.57,2.5),.19),s=pr(s,Es(i,t,e,0,1.72,.03,.46,.34,.44),.17),s=pr(s,Es(n,t,e,1.18,1.2,0,.48,.47,.49),.23),s=pr(s,Es(n,t,e,1.35,.75,.01,.42,.58,.4),.2),s=pr(s,Es(n,t,e,1.49,.23,.02,.43,.52,.38),.18),s=pr(s,Es(n,t,e,1.53,-.24,.08,.34,.37,.31),.15);let r=Xe((n-.82)/.35)*Xe((1.46-t)/.22)*Xe((t-.48)/.27);return s+.034*r*Math.sin(t*27+i*5+e*4)+.014*r*Math.sin(e*21+t*7)}var La=.058,Da=[-2.05,-.78,-.85],lx=[2.05,2.12,.85];function _d(i){let t=[new An,new An,new An,new An,new An];t[0].name="chest";for(let[S,w]of[[1,-1],[3,1]])t[S].name=w<0?"left shoulder":"right shoulder",t[S].position.set(w*1.1,1.32,0),t[0].add(t[S]),t[S+1].position.set(w*.32,-.63,.02),t[S].add(t[S+1]),t[S+1].name=w<0?"left elbow":"right elbow";let e=[],n=[],s=[],r=[],o=[],a=[],c=[],h=[],m=new Map,u=new wt("#354b53"),l=new wt("#677985"),f=new wt("#bd7954"),g=new wt("#9e5b3d"),_=S=>{let[w,L,O]=S,F=.006;return new W(As(w+F,L,O)-As(w-F,L,O),As(w,L+F,O)-As(w,L-F,O),As(w,L,O+F)-As(w,L,O-F)).normalize()};function p(S){let w=S.map(H=>Math.round(H*1e5)).join(",");if(m.has(w)){h.push(m.get(w));return}let L=e.length/3;m.set(w,L),h.push(L);let[O,F,Z]=S,tt=Math.abs(O),nt=_(S);e.push(...S),n.push(nt.x,nt.y,nt.z);let at=Xe((tt-.76)/.51),yt=Xe((.95-F)/.5)*at,$=Xe((F-1.6)/.13)*(1-Xe((tt-.36)/.16)),ht=Math.max(yt,$),z=u.clone().lerp(l,Xe((F+.1)*.21+nt.y*.16)).lerp(f.clone().lerp(g,Xe(.3-nt.y*.4)),ht),G=.85+.13*Math.sin(F*38+O*17+Z*13)*Math.cos(O*42-Z*16)+.05*Math.sin(F*107+Z*69),Q=yt*Xe((.45-F)/.65)*Xe(.4+.38*Math.sin(O*21+F*18+Z*26)+.24*Math.sin(Z*43-F*32));z.multiplyScalar(yi(Math.max(.68,G),.93-.46*Q,ht)),s.push(z.r,z.g,z.b),c.push(z.r,z.g,z.b),a.push(Math.max($*.38,yt*Xe((.62-F)/1.12)));let st=O<0?1:3,ct=Xe((.96-F)/.49),dt=Xe((tt-.73)/.53);r.push(0,st,st+1,0),o.push(1-dt,dt*(1-ct),dt*ct,0)}function d(S,w,L){let O=new W(...w).sub(new W(...S)),F=new W(...L).sub(new W(...S));O.cross(F).dot(_(S))<0&&([w,L]=[L,w]),p(S),p(w),p(L)}let y=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],v=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]],x=lx.map((S,w)=>Math.ceil((S-Da[w])/La)),R=[],I=[];function A(S,w,L){return(S*(x[1]+1)+w)*(x[2]+1)+L}for(let S=0;S<=x[0];S++)for(let w=0;w<=x[1];w++)for(let L=0;L<=x[2];L++){let O=[Da[0]+S*La,Da[1]+w*La,Da[2]+L*La];R.push(O),I.push(As(...O))}let B=(S,w)=>{let L=I[S]/(I[S]-I[w]);return R[S].map((O,F)=>yi(O,R[w][F],L))};for(let S=0;S<x[0];S++)for(let w=0;w<x[1];w++)for(let L=0;L<x[2];L++){let O=y.map(Z=>A(S+Z[0],w+Z[1],L+Z[2])),F=O.filter(Z=>I[Z]<0).length;if(!(!F||F===8))for(let Z of v){let tt=Z.map(at=>O[at]).filter(at=>I[at]<0),nt=Z.map(at=>O[at]).filter(at=>I[at]>=0);if(tt.length===1)d(...nt.map(at=>B(tt[0],at)));else if(tt.length===3)d(...tt.map(at=>B(at,nt[0])));else if(tt.length===2){let[at,yt]=tt,[$,ht]=nt,z=B(at,$),G=B(at,ht),Q=B(yt,$),st=B(yt,ht);d(z,G,Q),d(G,st,Q)}}}let E=new Be;E.setAttribute("position",new Kt(e,3)),E.setAttribute("normal",new Kt(n,3)),E.setAttribute("color",new Kt(s,3)),E.setAttribute("skinIndex",new ni(r,4)),E.setAttribute("skinWeight",new Kt(o,4)),E.setIndex(h),E.computeBoundingSphere();let b=new cr({vertexColors:!0,roughness:.83});b.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <emissiveMap_fragment>",`#include <emissiveMap_fragment>
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
 totalEmissiveRadiance += vColor.rgb * (0.69 + 1.05 * max(0.0, vColor.r - max(vColor.g,vColor.b)*1.7));
#endif`)};let P=new Hi(E,b);P.add(t[0]),i.add(P),i.updateMatrixWorld(!0),P.bind(new Gi(t)),P.frustumCulled=!1;let U=new wt;function M(S){let w=E.attributes.color;for(let L=0;L<a.length;L++){let O=Xe(S*a[L]*1.4),F=O>.78?(O-.78)/.22:0;U.setRGB(yi(1,1,F),yi(.08,.96,Xe((O-.2)*1.5)),yi(.015,.78,F));let Z=L*3,tt=Xe(O*1.4);w.setXYZ(L,yi(c[Z],U.r,tt),yi(c[Z+1],U.g,tt),yi(c[Z+2],U.b,tt))}w.needsUpdate=!0}return{mesh:P,bones:t,warmth:M,vertices:e.length/3}}var Ua={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426","#dab29a","#b47b59","#402b2c"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed","#57392b","#b9824a","#375b69"],coat:["#194479","#87253e","#116354","#693d8c","#322f45","#967143","#d8d4c7","#623b28"],iris:[null,"#376bb3","#7e5a36","#769344","#7895a1","#b8792c"]},hx=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168","#442c23","#345a64","#d7ad70"],vd=["Woman","Shaven man","Bearded man"],Qr={skin:["Honey","Peach","Bronze","Chestnut","Umber","Sand","Sienna","Deep brown"],hair:["Plum","Ink","Copper","Gold","Silver","Walnut","Caramel","Blue slate"],coat:["Ocean","Claret","Jade","Violet","Midnight","Ochre","Pearl","Tobacco"],headwear:["Original","Open hair","Harbor wrap","Watch cap","Rain brim"],iris:["Original","Blue","Hazel","Green","Grey","Amber"]},xd={skin:["#c6a58e","#9c674b","#382728"],hair:["#493124","#9a6638","#394951"]};function Hh(i){return i?{...Ua,skin:[...i.skin,...xd.skin],hair:[...i.hair,...xd.hair]}:Ua}function yd(i){let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e of Object.keys(Qr))t[e]=Number.isInteger(i?.[e])&&i[e]>=0&&i[e]<Qr[e].length?i[e]:0;return(!i||typeof i!="object"||Array.isArray(i))&&Object.defineProperty(t,"none",{value:!0}),t}function Md(i,t,e=-1){let n=Hh(t),s=t&&i.none?{}:{skin:n.skin[i.skin],hair:n.hair[i.hair],female:!i.face,seed:i.face===2?17:16,youth:!!t&&i.face===1,uniform:[Ua.coat[i.coat],hx[i.coat]],headwear:i.headwear};return i.iris>0&&(s.iris=Ua.iris[i.iris],s.customIris=!0),e>=0&&Object.assign(s,{marine:!0,marineRank:e,uniform:["#edf0e6","#274b63"],headwear:0}),s}var mr=(()=>{let i=["adventure","pirate","marine"],t=typeof location>"u"?null:new URLSearchParams(location.search).get("voyage");if(i.includes(t))return t;try{let e=localStorage.getItem("pirate-next.voyage");if(i.includes(e))return e;for(let n of i){let s;try{s=JSON.parse(localStorage.getItem("pirate-next.play"+(n==="adventure"?"":"."+n)+".v1"))}catch{}if(s?.v===1&&s.name)return n}}catch{}return"adventure"})(),Na="pirate-next.captain"+(mr==="adventure"?"":"."+mr)+".v1";function ux(){let i;try{i=JSON.parse(localStorage.getItem(Na))}catch{}return yd(i)}function to(i){i.group.removeFromParent();let t=new Set,e=new Set,n=s=>{!s||s.userData.keep||(t.add(s),s.map&&e.add(s.map))};for(let s of i.group.userData.forms||[])s.gone=!0,s.lease?.release(),s.lease=null,n(s.skinWas);i.group.traverse(s=>{if(s.isMesh){s.skeleton&&t.add(s.skeleton),s.geometry.userData.keep||t.add(s.geometry);for(let r of[s.material].flat())n(r)}});for(let s of[...e,...t])s.dispose()}function Fa(i,t){let e=Hh(t),n=()=>{if(typeof location<"u"&&new URLSearchParams(location.search).has("roam")||typeof Play<"u"&&Play.mode==="roam")return-1;if(typeof Play<"u"&&Play.on&&Play.save?.side)return Play.save.side==="marine"&&Play.save.assize!=="break"?Math.max(0,Math.min(9,Math.trunc(Number(Play.save.rank)||0))):-1;try{let P=JSON.parse(localStorage.getItem("pirate-next.play"+(mr==="adventure"?"":"."+mr)+".v1"));return(P?.side||mr)==="marine"&&P?.assize!=="break"?Math.max(0,Math.min(9,Math.trunc(Number(P?.rank)||0))):-1}catch{return mr==="marine"?0:-1}},s=(P,U=n())=>{let M=Md(P,t,U),S=i(M);return S.group.userData.marineRank=U,S},r=ux(),o=s(r);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return o;let a=document.createElement("style");a.textContent=`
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
 `;let c=document.createElement("button"),h=document.createElement("dialog");c.id="fitHero",c.textContent="Captain",h.id="tailor",h.setAttribute("aria-label","Create your captain"),h.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="18" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div class="details"><div class="row" data-k="headwear"><label for="captainHeadwear">Hat</label><select id="captainHeadwear"></select></div>
 <div class="row" data-k="iris"><label for="captainIris">Eyes</label><select id="captainIris"></select></div></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(a),document.body.append(c,h);let m=h.querySelector("input"),u=h.querySelector("[role=alert]"),l=h.querySelector(".portrait button"),f=h.querySelectorAll("[data-k]"),g,_,p,d,y=new ar,v=new Ss(16771785,2);v.position.set(4,7,6),y.add(v,new ur(16777215,13294079,1.85));let x="",R="";globalThis.pirateCaptainLikeness=()=>{let P=[r.skin,r.hair,r.face,r.coat,r.headwear,r.iris,!!r.none,n()].join("/");if(x===P)return R;if(p)return"";let U,M;try{M=s(r),y.add(M.group),M.group.rotation.y=-.18;let S=new xs(-1.7,1.7,2,-2,.1,40);return S.position.set(0,5.34,14),U=new vs({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),U.setSize(224,264,!1),U.setClearColor(15125137,1),U.render(y,S),R=U.domElement.toDataURL("image/jpeg",.86),x=P,R}catch{return""}finally{M&&to(M),U&&(U.dispose(),U.forceContextLoss())}};function I(){let P=n();if(o.group.userData.marineRank===P)return;let U=o.group.parent,M=s(r,P);M.group.position.copy(o.group.position),M.group.quaternion.copy(o.group.quaternion),M.group.visible=o.group.visible,to(o),Object.assign(o,M),U?.add(o.group)}addEventListener("pirate-regalia",I);function A(){if(!p)return;let P=d?4.1:2.03,U=d?3.72:5.34,M=P*.8,S=new xs(-M,M,P,-P,.1,40);S.position.set(0,U,14),_.group.rotation.y=d?-.47:-.18,p.render(y,S)}function B(){for(let U of f)U.querySelectorAll("button").forEach((M,S)=>{let w=g[U.dataset.k]===S;M.setAttribute("aria-pressed",String(w)),M.className==="tone"&&(M.textContent=w?"\u2713":"")});for(let U of h.querySelectorAll("select"))U.value=String(g[U.closest("[data-k]").dataset.k]);let P=n();for(let U of["coat","headwear"])h.querySelector("[data-k="+U+"]").hidden=P>=0;h.querySelector(".details").style.gridTemplateColumns=P>=0?"1fr":"",_&&to(_),_=s(g),y.add(_.group),A()}for(let P of f){let U=P.dataset.k,M=P.querySelector("select");if(M){Qr[U].forEach((w,L)=>M.add(new Option(w,String(L)))),M.onchange=()=>{g[U]=Number(M.value),B()};continue}let S=P;U!=="face"&&(S=document.createElement("div"),S.className="swatches",P.append(S)),(Qr[U]||["A","B","C"]).forEach((w,L)=>{let O=document.createElement("button");if(U==="face"){let F=document.createElement("span");F.id="captainFace"+w,F.textContent=vd[L],O.append(F),O.setAttribute("aria-labelledby",F.id)}else O.className="tone",O.style.background=e[U][L],O.title=w;O.setAttribute("aria-label",U+" "+w),O.onclick=()=>{g[U]=L,B()},S.append(O)})}function E(){c.textContent=r.name?"Captain \xB7 "+r.name.slice(0,10):"Captain"}E(),addEventListener("captain-name",P=>{r.name=P.detail,E();try{localStorage.getItem(Na)&&localStorage.setItem(Na,JSON.stringify(r))}catch{}});function b(){_&&(to(_),_=null),p&&(p.domElement.remove(),p.dispose(),p.forceContextLoss(),p=null)}return c.onclick=()=>{b(),g={...r},m.value=r.name,u.textContent="",d=!1,l.textContent="Full view",h.showModal(),l.focus();try{p=new vs({alpha:!0,antialias:!0}),p.setSize(400,500,!1),l.before(p.domElement)}catch{u.textContent="Preview unavailable. You can still save."}B();for(let P of h.querySelectorAll(".swatches")){let U=P.querySelector("[aria-pressed=true]");U&&(P.scrollLeft=Math.max(0,U.offsetLeft-P.offsetLeft-P.clientWidth/2+U.clientWidth/2))}},l.onclick=()=>{d=!d,l.textContent=d?"Portrait":"Full view",A()},h.onkeydown=P=>{P.stopPropagation(),P.key==="Enter"&&P.target===m&&m.blur()},h.querySelector(".cancel").onclick=()=>h.close(),h.querySelector(".save").onclick=()=>{g.name=m.value.trim()||r.name||"Captain";try{localStorage.setItem(Na,JSON.stringify(g))}catch{u.textContent="Could not save. Check browser storage.";return}let P=o.group.parent;_.group.position.copy(o.group.position),_.group.rotation.copy(o.group.rotation),_.group.visible=o.group.visible,to(o),Object.assign(o,_),P?.add(o.group),_=null,r=g,E(),m.value=r.name,dispatchEvent(new CustomEvent("captain-saved",{detail:r.name})),h.close()},h.onclose=()=>{h.open||b()},o}var{PI:rn,cos:Ve,sin:de,abs:Gh,max:Iv}=Math,qe=2*rn,bd="#e69842",Oa="#ffdc89",Ba="#ffefd8",Sd="#5de8db",fx="#a4bcff",wd="#fd6040",Ts=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),eo=(i,t)=>new wt(i).multiplyScalar(t);function Ed(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function o(u,l,f,g){let _;for(let p=0;p<=l;p++){let d=p/l,y=[];for(let v=0;v<=u;v++){let x=v/u;if(y.push([f(x,d),g(x,d)]),v&&p){let R=_[v-1],I=_[v],A=y[v],B=y[v-1];i.quad(R[0],I[0],A[0],B[0],[R[1],I[1],A[1],B[1]])}}_=y}}function a([u,l,f],g,_,p=g,d=g,y=7){o(y,4,(v,x)=>[u+g*de(x*rn)*de(v*qe),l-p*Ve(x*rn),f+d*de(x*rn)*Ve(v*qe)],(v,x)=>eo(_,.45+.77*x))}function c(u,l,f,g,_){let p=new W(...l).sub(new W(...u)).normalize(),d=new W(0,0,1).cross(p).normalize(),y=p.clone().cross(d);o(6,1,(v,x)=>{let R=new W(...Ts(u,l,x)),I=f+(g-f)*x;return R.addScaledVector(d,I*Ve(v*qe)).addScaledVector(y,I*de(v*qe)).toArray()},(v,x)=>eo(_,.74+.35*x))}function h(u,l,f,g,_,p=0){let d=Math.atan2(l[1]-u[1],l[0]-u[0]);o(n?2:4,n?5:8,(y,v)=>{let[x,R,I]=Ts(u,l,v),A=y*2-1,B=f*A*(.045+de(v*rn)**.76)+p*de(v*rn);return[x-B*de(d),R+B*Ve(d),I+.049*de(v*rn)-.043*Gh(A)]},(y,v)=>new wt(g).lerp(new wt(_),v*v).multiplyScalar(.72+.37*y+.15*(y===.5)))}let m=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(l,f)=>{let g=qe*l,_=.491+.02*f;return[m*_*de(g),5.956+.1*Ve(g)+.074*f+.021*de(g)**2,(_+.018+.023*Ve(g))*Ve(g)-.019]},(l,f)=>f===.5?Oa:bd),a([0,6.039,.531],.079,bd,.103,.033),a([0,6.042,.554],.053,e==="gem"?Sd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)h([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,fx,Ba,u*.033);r("silk","chest");for(let l=0;l<2;l++){let f=l?7:9;for(let g=0;g<f;g++){let _=g/(f-1),p=[u*(.308+.28*_),4.28+.37*_,-.303-.363*_-.067*l],d=[u*((l?1.489:1.941)-.826*_+.293*de(rn*_)),(l?3.551:2.96)+2.227*_,-1.66-.228*_-.158*l];h(p,d,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),a([u*.403,4.542,-.379],.144,Oa,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let f=[l*.263,6.137,-.042],g=[l*.523,6.496,-.128],_=[l*.396,6.875,-.168],p=[l*.889,6.593,-.116];r("suede"),c(f,g,.117,.071,"#734236"),c(g,_,.076,.019,"#984c34"),c(g,p,.058,.016,"#995439"),c(g,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[d,y]of[_,p,g].entries()){r();for(let v=-1;v<2;v++){let x=.918+v*1.013+.17*de(2.6*d+s);h(y,[y[0]+l*.261*Ve(x),y[1]+.239*de(x),y[2]+v*.099],.093,"#19604c",u,.039*l)}(d===1||d===2)&&(r("metal"),c(y,[y[0],y[1]-.14,y[2]],.009,.008,Oa),a([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=Gh(u),f=.138-.014*l,g=[u*.129,5.994,.107-.063*l],_=[u*.308,6.971-.173*l,.163-.134*l],p=d=>{let y=Ts(g,_,.675);return[y[0]+f*Ve(qe*d/6),y[1]-u*.021*Ve(qe*d/6),y[2]+f*de(qe*d/6)]};for(let d=0;d<6;d++){let y=l===1?["#2574a0",Sd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],v=p(d),x=p(d+1),R=I=>Ts(I,g,.968);i.quad(R(v),R(x),x,v,[y[0],y[0],y[d%2+1],y[1]]),i.tri(v,x,_,[y[1],y[(d+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(_,p,d)=>[p*de(_),d+.039*de(4*_)*p+.097*p*de(_),.929*p*Ve(_)-.054],f=(_,p)=>{let d=rn*p*.5;return l(qe*_,.904*de(d),6.058+.531*Ve(d)+.088*de(rn*p))},g=n?24:38;o(g,8,f,(_,p)=>eo(u,.789+.32*Ve(p*rn)+.069*Ve(9*qe*_))),o(g*2,3,(_,p)=>l(qe*_,.902-.569*p,6.058+.022*de(p*rn)+.061*p),(_,p)=>eo(Ba,.61+.173*Ve(g*qe*_)-.22*p)),o(g,2,(_,p)=>l(qe*_,.901+.013*de(p*rn),6.056+.052*p),()=>Ba);for(let _=0;_<12;_++){let p=_*.382%1,d=.394+.462*((.62*_+.21)%1),y=.066+.021*Ve(_*5);o(8,1,(v,x)=>{let[R,I,A]=f(p+x*.19*y*de(v*qe),d+x*.888*y*Ve(v*qe));return[R*1.008,I+.021-.009*x,A*1.008]},()=>Ba)}}if(e==="reef"){let u=(l,f,g,_)=>Ts(Ts(l,f,_),Ts(f,g,_),_);for(let l of[-1,1]){let f=(g,_)=>u([l*.361,5.498+.251*g,.024],[l*(.669+.174*g),5.337+.517*g,.057],[l*(.773+.148*g),5.416+.837*g,-.38],_);r(),o(16,5,(g,_)=>f(g,_*(1-.141*Gh(de(4*rn*g)))),(g,_)=>new wt(t.skin).lerp(new wt(wd),_).multiplyScalar(.88+.18*Ve(8*rn*g))),r("metal");for(let g=0;g<=4;g++)for(let _=0;_<3;_++)c(f(g/4,_/3),f(g/4,(_+1)/3),.017-.004*_,.013-.004*_,Oa)}r();for(let l=0;l<5;l++)h([0,6.03,.34-l*.161],[0,6.563+.18*de(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(l,f)=>{let g=.207-.147*f;return[g*Ve(qe*l),3.144+.19*f+.161*de(f*rn)+g*de(qe*l),-.166-1.164*f]},(l,f)=>eo(t.skin,.8+.21*de(qe*l))),r("silk","hips");for(let l of[-1,1])h([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,wd,-.156*l)}}var{sin:Xi,cos:no,PI:Xh}=Math,Wh=2*Xh;function Ad(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let c="#49242c",h="#935129",m="#edb75d",u="#cc7837",l="#1a6868";i.part("leather","chest");let f=(_,p,d,y,v,x,R)=>[_+y*Xi(R),p+v,d+x*no(R)],g=(_,p,d,y)=>{let v=p(0),x=d(0);for(let R=1;R<=_;R++){let I=p(R/_*Wh),A=d(R/_*Wh);i.quad(v,x,A,I,typeof y=="function"?y(R):y),v=I,x=A}};if(r){let _=(d,y=0)=>v=>f(0,3.32,-.599,.371+.122*d+y,d*.912,.242+.061*d+y,v);i.part("suede","chest");let p=t.plain?6:13;for(let d=0;d<p;d++)g(20,_(d/p),_((d+1)/p),y=>(d+y)%2?u:"#b55b2c");for(let d of[0,.133,.88,.955])g(20,_(d,.012),_(d+.052,.016),d===.88?c:m);g(20,_(.995),_(1,-.029),u),g(20,_(.984),()=>[0,4.211,-.59],"#553021");for(let d=0;d<16;d++){let y=d*2.4,v=-.647+.176*Xi(y),x=.346*no(y),R=(A,B)=>[x*(.74+A*A*.92)+B*.078*Xi(A*Xh),4.18+(.355+.151*Xi(7*d))*A,v-.223*A*A+.074*Math.abs(B)*Xi(A*Xh)],I=["#3a7b43","#66a13b","#85a04e"][d%3];for(let A=0;A<4;A++)for(let B of[-1,1])i.quad(R(A/4,B),R(A/4,0),R((A+1)/4,0),R((A+1)/4,B),B>0?I:new wt(I).multiplyScalar(.66));if(!t.plain&&d%3===1){let[A,B,E]=R(1,0);for(let b=0;b<5;b++){let P=b*Wh/5,U=(M,S)=>[A+M*.087*Xi(P+S),B+M*.087*no(P+S),E-M*.041];i.quad(U(0,0),U(.73,-.71),U(1,0),U(.73,.71),d%2?"#ffaf30":"#ffe9cc")}}}}else{let _=(p,d,y,v,x,R)=>{let I=(A,B,E)=>[A*d,v+B*p,x+E*y];for(let A of[-1,1])i.quad(I(A,-1,-1),I(A,-1,1),I(A,1,1),I(A,1,-1),R),i.quad(I(-1,A,-1),I(-1,A,1),I(1,A,1),I(1,A,-1),R),i.quad(I(-1,-1,A),I(-1,1,A),I(1,1,A),I(1,-1,A),R)};_(.452,.45,.225,3.833,-.592,a?l:h),_(.209,.463,.256,4.085,-.592,a?"#214455":c);for(let p of[3.5,3.86,4.18])_(.028,.461,.262,p,-.59,m);for(let p=0;p<(a?3:1);p++){let d=a?.091:.184,y=v=>x=>[v,4.27+d+(p-1)*d*.65+d*no(x),-.547-p*d*1.51+d*Xi(x)];g(12,y(-.531),y(.531),a?"#ffdba0":l);for(let v of[-1,1])g(12,y(v*.531),x=>y(v*.534)(0),m),g(12,y(v*.296),x=>{let[R,I,A]=y(.36*v)(x);return[R,I+.014*no(x),A+.014*Xi(x)]},c)}}}var dx=1,Cd=new Wr(new Uint8Array([128,128,128,255]),1,1);Cd.needsUpdate=!0;var Rd={value:Cd},qh={value:0},Td=!1;globalThis.pirateFolds=()=>qh.value===1;function px(i="sculpt/"){Td||typeof document>"u"||(Td=!0,new Aa().loadAsync(i+"folds.jpg?v="+dx).then(t=>{t.wrapS=t.wrapT=ms,t.colorSpace=Kn,t.minFilter=mi,t.anisotropy=2,t.needsUpdate=!0,Rd.value=t,qh.value=1}).catch(t=>console.warn("folds: "+t.message)))}var mx=`  // how the height changes across the screen tips the surface; the differences are taken for every point, wherever folds end
  highp vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);highp float hx=dFdx(foldH),hy=dFdy(foldH);
  highp vec3 r1=cross(py,normal),r2=cross(normal,px);highp float area=dot(px,r1);
  if(foldK>0.&&abs(area)>1e-7){
   highp vec3 tip=(hx*r1+hy*r2)*(foldK/area);highp float steep=max(max(abs(tip.x),abs(tip.y)),abs(tip.z));
   if(steep<1e3){tip*=min(1.,.95/max(length(tip),1e-4));normal=normalize(normal-tip);}
  }
`;function ka(i,t=1){px(),i.uniforms.folds=Rd,i.uniforms.foldsIn=qh,i.vertexShader=`varying vec3 restNormal;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 restNormal=normal;`),i.fragmentShader=`varying vec3 restNormal; uniform sampler2D folds; uniform float foldsIn; float foldH=.5,foldK=0.;
`+i.fragmentShader.replace("#include <lights_lambert_fragment>",`
  vec3 bodyNormal=normal;
${mx}  #include <lights_lambert_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
  }`)}var gx=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Id(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],c=new Map,h=new Map,m=0,u="",l=(d,y="")=>{m=Math.max(0,gx.indexOf(d)),u=y};function f(d,y){let v=y;v.isColor||(c.has(v)||c.set(v,new wt(v)),v=c.get(v));let x=d[0],R=d[1],I=d[2],A=d[3]??0,B=d[4]??0,E=Math.imul(Math.round(x*1e5),73856093)^Math.imul(Math.round(R*1e5),19349663)^Math.imul(Math.round(I*1e5),83492791),b=h.get(E)??-1;for(let U=b;U>=0;U=a[U]){let M=U*3;if(r[U]===m&&o[U]===u&&t[M]===v.r&&t[M+1]===v.g&&t[M+2]===v.b&&s[U*2]===A&&s[U*2+1]===B&&Math.abs(x-i[M])+Math.abs(R-i[M+1])+Math.abs(I-i[M+2])<1e-5)return U}let P=i.length/3;return h.set(E,P),a.push(b),i.push(x,R,I),t.push(v.r,v.g,v.b),s.push(A,B),r.push(m),o.push(u),P}let g=(d,y,v,x)=>{let[R,I,A]=Array.isArray(x)?x:[x,x,x];n.push(f(d,R),f(y,I),f(v,A))},_=(d,y,v,x,R)=>{Array.isArray(R)?(g(d,y,v,R),g(d,v,x,[R[0],R[2],R[3]])):(g(d,y,v,R),g(d,v,x,R))};function p(){let d=new Be;d.setAttribute("position",new Kt(i,3)),d.setAttribute("color",new Kt(t,3)),d.setAttribute("uv",new Kt(s,2)),d.setAttribute("finishId",new Kt(r,1)),d.setIndex(n),d.computeVertexNormals();let y=d.attributes.normal.array;for(let v of h.values())for(let x=v;x>=0;x=a[x]){let R=3*x,I=0,A=0,B=0;for(let b=v;b>=0;b=a[b]){let P=3*b;o[x]!==o[b]||Math.abs(i[R]-i[P])+Math.abs(i[R+1]-i[P+1])+Math.abs(i[R+2]-i[P+2])>2e-5||y[R]*y[P]+y[R+1]*y[P+1]+y[R+2]*y[P+2]<.48||(I+=y[P],A+=y[P+1],B+=y[P+2])}let E=1/(Math.hypot(I,A,B)||1);e[R]=I*E,e[R+1]=A*E,e[R+2]=B*E}return y.set(e),d.userData.bones=o,d}return{part:l,tri:g,quad:_,finish:p}}function Pd(i){let t=new lr({side:wn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`),ka(e)},t}var{PI:hn,cos:He,sin:ue,min:Cs,max:io,abs:za}=Math,Ce=2*hn,Yh=new Map;function Yt(i,t=1){return typeof i=="string"&&(Yh.has(i)||Yh.set(i,new wt(i)),i=Yh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Un=(i,t,e)=>i+(t-i)*e,_x=(i,t,e)=>i.map((n,s)=>Un(n,t[s],e)),xx="#fff1d5",he="#f5ad4d",gr="#ffea92",si="#612d28",_r="#b35a32",Zh="#17152c",xr="#d3203d",qi="#121a36",Ld="#61e2d2",vx=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Dd(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:o,rank:a,female:c,seed:h=0,skin:m,plain:u}=t,l=a>=2,f=o==="gardener"||o==="artisan",g=o==="sailor",_=r||t.draped,p=o==="watch",d=t.rugged,y=_&&o==="trader",v=y&&t.b.culture==="roma",[x,R,I,A]=s?[e,qi,n,xx]:v?["#117e8b","#16244f","#ecb551","#fff6d6"]:vx[r&&o==="trader"?0:r&&o==="gardener"?1:(h*5+(t.b?.id||0)*3+t.i)%6],B=t.guest?.coat||x,E=p?"#25314c":R,b=s?si:_?E:"#4f2c29",P=d?"#e8cab0":l?he:A,U=s?32:u?12:20,M=s?18:u?8:12,S=s||!u,w=(D="cloth",T="torso")=>i.part(D,T);function L(D,T,K=0,q=!1){let Y=(rt,pt,N=0)=>{let[C,X,ot,xt,,vt=0,Rt=0,bt=0]=rt,At=N+Rt*(.74*He(K*pt+1.7*C)+.32*He(3*pt-4*C)+.18*ue(5*pt+.9*C)),Ut=q&&C<2.87&&vt*ue(pt)<0?.88:1;return[vt+(X+At)*ue(pt)*Ut,C+bt*He(pt),xt+(ot+At)*He(pt)]},J;for(let rt=0;rt<D.length;rt++){let pt=D[rt],N=D[rt-1],C=Array.from({length:T},(X,ot)=>{let xt=Ce*ot/T,vt=He(K*xt+1.7*pt[0]);return{p:Y(pt,xt),v:1+.067*He(xt-.45)+Cs(.24,za(pt[6]||0)*7)*vt}});if(J&&N[4])for(let X=0;X<T;X++){let ot=(X+1)%T,xt=J[X],vt=J[ot],Rt=C[ot],bt=C[X],At=N[4];i.quad(xt.p,vt.p,Rt.p,bt.p,[Yt(At,.978*xt.v),Yt(At,.978*vt.v),Yt(At,Rt.v),Yt(At,bt.v)])}J=C}return(rt,pt,N=0)=>{let C=1;for(;C<D.length-1&&D[C][0]<pt;)C++;let X=D[C-1],ot=D[C],xt=io(0,Cs(1,(pt-X[0])/(ot[0]-X[0]||1)));return _x(Y(X,rt,N),Y(ot,rt,N),xt)}}function O([D,T,K],q,Y,J,rt,pt=8,N=4){let C=(X,ot)=>[D+q*He(ot)*ue(X),T+Y*ue(ot),K+J*He(ot)*He(X)];for(let X=0;X<N;X++){let ot=hn*(X/N-.5),xt=ot+hn/N,vt=Yt(rt,.67+.54*X/N);for(let Rt=0;Rt<pt;Rt++){let bt=Ce*Rt/pt,At=bt+Ce/pt;X&&i.tri(C(bt,ot),C(At,ot),C(At,xt),vt),X<N-1&&i.tri(C(At,xt),C(bt,xt),C(bt,ot),vt)}}}function F(D,T,K){let q=D(0,0),Y=D(0,1);for(let J=1;J<=T;J++){let rt=D(J/T,0),pt=D(J/T,1);i.quad(q,rt,pt,Y,typeof K=="function"?K((J-.5)/T):K),q=rt,Y=pt}}function Z(D,T,K=8){let q=(Y,J)=>D(T*J*ue(Y),T*J*He(Y));for(let Y=0;Y<K;Y++){let J=Ce*Y/K,rt=q(J,Y%2?.67:1);i.tri(q(J-hn/K,.298),q(J,0),rt,gr),i.tri(rt,q(J,0),q(J+hn/K,.298),he)}}function tt(D,T,K){if(v){i.quad(D(-T,0),D(0,T),D(T,0),D(0,-T),[he,A,he,I]);return}for(let q=0;q<5;q++){let Y=Ce*q/5,J=(rt,pt)=>D(T*pt*ue(Y+rt),T*pt*He(Y+rt));i.quad(J(-.43,.63),J(0,0),J(.43,.63),J(.08,1),[K,I,K,K])}}w("skin","neck");let nt=c?1.04:1.27;L([[4.82,.34,.267,0,Yt(m,.66)],[5.01,.197*nt,.188*nt,-.012,Yt(m,.84)],[5.225,.176*nt,.17*nt,-.017,Yt(m,.59)],[5.49,.204*nt,.182*nt,-.018,Yt(m,.67)],[5.59,.153*nt,.148*nt,-.013]],M),w();let at=c?.64:.693,yt=c?.432:.494,$=p?.732:.697,ht=s?e:B,z=L([[2.864,.263,.167,0,s?"#282549":E],[2.995,.472,.318,-.02,s?"#282549":E],[3.16,.499,.306,-.019,B,0,.008],[3.329,.512,.322,-.016,Yt(ht,.71),0,.011],[3.516,yt+.048,.323,-.01,ht,0,.009],[3.72,yt,.313,-.009,Yt(ht,.8),0,.011],[3.82,yt+.038,.342,0,ht,0,.016],[3.891,yt+.032,.339,.002,Yt(ht,.71),0,.008],[4.085,at-.105,.355,.022,ht,0,.014],[4.316,at-.037,.415,.052,ht,0,.011],[4.501,at,.44,.05,Yt(ht,1.07),0,.009],[4.708,$,.396,.019,ht,0,.008],[4.865,$-.009,.303,-.011,ht,0,.003],[4.932,.56,.267,-.01,ht],[5.032,.245,.217,-.01,ht],[5.066,.16,.15,-.01]],U,7),G=s?3.95:_?4.075:4.253,Q=(D,T)=>.053+(D-G)*.56+.026*ue(5*D)+T,st=(D,T,K=.023)=>z(D,T,K);if(w("silk"),!f){let D=(T,K)=>{let q=Un(G,s?4.774:4.889,T);return st((2*K-1)*Q(q,0),q)};for(let T=0;T<6;T++)F((K,q)=>D(K,(T+q)/6),10,s?A:Yt(A,.87));for(let T of[-1,1]){let K=(q,Y)=>{let J=Un(G-.094,s?4.728:4.866,q);return st(T*Q(J,Y*(.26+.14*ue(hn*q))),J,.041+.018*ue(hn*Y))};for(let[q,Y,J]of[[0,.18,s?gr:P],[.18,.76,s?n:E],[.76,1,s?he:I]])F((rt,pt)=>K(rt,Un(q,Y,pt)),12,J);if(s||l){w("metal");for(let q=0;q<4;q++){let Y=3.871+q*.196;O(st(T*(.455+.145*q),Y,.045),.039,.043,.031,he,6,3)}w("silk")}}}w("silk");let ct=s?t.marine?"#24384b":xr:_?I:E,dt=L([[3.134,.646,.469,-.006,Yt(ct,.62),0,.004,-.028],[3.245,.649,.451,-.006,ct,0,.015,-.061],[3.346,.599,.422,-.009,Yt(ct,.72),0,.013,-.027],[3.391,.59,.397,-.013,ct,0,.013,.022],[3.515,yt+.087,.381,-.012,Yt(ct,.73),0,.009,.024],[3.576,yt+.078,.372,-.012,ct,0,.016,.017],[3.683,yt+.04,.355,-.015,Yt(ct,.86),0,.009,.008],[3.699,yt-.005,.311,-.018]],U,8);w(_&&!s?"silk":"leather"),F((D,T)=>dt(Ce*D,3.39+.169*T-.082*ue(Ce*D),.016),U,b);for(let D of[3.383,3.548])F((T,K)=>dt(Ce*T,D+.019*K-.082*ue(Ce*T),.028),U,s?_r:he);w("metal");let H=(D,T)=>dt(D+.127,3.455+T-.082*ue(D+.127),.047);for(let D of[-1,1])F((T,K)=>H(-.243+.486*T,D*(.083+.037*K)),4,he),F((T,K)=>H(D*(.19+.053*K),-.118+.236*T),3,gr);if((_||s)&&O(H(0,0),.067,.078,.04,s?Ld:xr),_&&!s&&!f){w("silk");let D=(T,K)=>st(Un(-.715,.717,T)+.231*K,4.859-1.188*T,.081);for(let[T,K,q]of[[0,.22,A],[.22,.88,E],[.88,1,I]])F((Y,J)=>D(Y,Un(T,K,J)),15,q);if(y){for(let T of[-1,1]){let K=(q,Y)=>[T*(.049+q*.478),3.469+.145*q+Y*(.088+.094*q),-.491-.14*ue(q*hn)+.06*Y*Y];for(let q=-3;q<3;q++)F((Y,J)=>K(Y,(q+J)/3),5,q===2?he:I);F((q,Y)=>[T*(.235*q+.18*Y),3.45-q*.58,-.525-.11*q+.047*Y],5,I)}O([0,3.455,-.543],.173,.154,.143,B)}}if(f){w("suede");let D=(T,K)=>st(K*(.556+.43*T**2),4.523-.846*T,.033);for(let T=-5;T<5;T++)F((K,q)=>D(K,(T+q)/5),10,T===-5||T===4?I:A);for(let T of[-1,1])F((q,Y)=>st(T*(.334+.345*q+.178*Y),4.499+.405*q,.029),5,Yt(A,.8)),O(D(.069,.733*T),.044,.045,.033,si,6,3);tt((T,K)=>st(T/.383,4.106+K,.054),.143,B)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(o))for(let D of[-1,1]){let T=(rt,pt)=>st(D*(.334+.345*pt+.178*rt),4.499+.405*pt,.029),K=o==="artisan"?.252:.516,q=rt=>[T(rt,1),[D*(.403+.081*rt),4.957,.171-.041*rt],[D*(.405+.081*rt),4.992,.084-.026*rt],[D*(.409+.081*rt),5.006,-.031],[D*(.411+.081*rt),4.973,-.133],[D*(.416+.077*rt),4.904,-.232],[D*(.388+.071*rt),4.709,-.365],[D*(.363+.071*rt),4.482,-(K-.085)],[D*(.349+.071*rt),4.138,-K]],Y=q(0),J=q(1);if(!f){let rt=(pt,N)=>st(D*(.399+.28*pt+.178*N),4.534+.37*pt,.044);F(rt,8,si),O(rt(.02,.5),.049,.048,.028,he,6,4)}for(let rt=1;rt<Y.length;rt++)i.quad(Y[rt-1],Y[rt],J[rt],J[rt-1],f?Yt(A,.8):si)}if(s&&!t.marine){w("leather");let D=(Y,J,rt=0)=>st(Un(-1.204,.916,Y)+.18*J,4.79-1.181*Y+.068*J,.114+rt);for(let[Y,J,rt]of[[-1,-.812,_r],[-.812,.81,si],[.81,1,_r]])F((pt,N)=>D(pt,Un(Y,J,N)),22,rt);w("metal");for(let Y of[-1,1])F((J,rt)=>D(.397+.149*J,Y*(.93+.272*rt),.022),4,he),F((J,rt)=>D(.471+.073*Y+.024*rt,-1.15+2.3*J,.024),6,gr);for(let Y of[.285,.612,.683,.754])O(D(Y,0,.015),.029,.028,.027,he,6,3);w("silk");let T=(Y,J,rt=0)=>[(Y-.5)*(1.28+.18*J)+.081*J,4.878-J*(1.442-.35*He(Ce*Y))-.116*He(Ce*Y),-.313-.319*J-.082*ue(J*hn)-.081*He(Y*hn*6)*J+.098*(Y-.5)**2-rt];for(let Y=0;Y<18;Y++){let J=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let rt=1;rt<J.length;rt++){let pt=Y===0||Y===17?he:[qi,e,e,n,qi,he,n,qi][rt-1],N=(C,X)=>T((Y+C)/18,J[rt-1+X]);i.quad(N(0,0),N(1,0),N(1,1),N(0,1),pt)}}w("metal");let K=(Y,J,rt=.039)=>T(.5+Y/1.37,.454-J/1.61,rt);F((Y,J)=>K((.36+.019*J)*ue(Y*Ce),(.36+.019*J)*He(Y*Ce)),32,he),Z(K,.463),O(K(0,0,.059),.079,.076,.051,Ld),w("silk","chest");let q=L([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,xr,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,xr,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,xr,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],U,6);for(let Y of[4.819,4.978])F((J,rt)=>q(Ce*J,Y+.029*rt+.052*ue(Ce*J),.017),U,"#fa5251");O([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),w("metal"),O([.314,4.837,.451],.163,.16,.08,he,12,5),O([.314,4.837,.5],.129,.127,.063,qi,12,5),Z((Y,J)=>[.314+Y,4.837+J,.569],.104),w("silk","scarf");for(let Y=0;Y<2;Y++){let J=(rt,pt)=>[-.366-rt*(Y?.773:1.364)+.127*ue(rt*8)+pt*ue(3*rt)*.063,4.929-rt*(Y?1.15:.63)+ue(rt*8+Y*.51)*.169+pt*(.114+.068*rt)-.087*rt**8*(1-za(pt)),-.339-rt*(Y?1.543:1.92)+.041*pt*pt];for(let rt=-3;rt<3;rt++)F((pt,N)=>J(pt,(rt+N)/3),26,pt=>pt>.88&&pt<.921?he:rt===2?"#ff5961":Y?"#9d1733":xr)}}else{w("silk");let D=d?P:_?E:I;L([[4.787,.311,.272,.018,D,0,.003,-.059],[4.84,.376,.459,.029,D,0,.009,-.039],[4.918,.425,.402,0,P,0,.007,-.022],[4.972,.39,.343,0,D,0,.005,-.029],[5.065,.284,.267,0,E],[5.084,.146,.138,0]],M,5)}for(let D of[-1,1]){let T=D>0?"+":"-",K="leg"+T,q="arm"+T,Y="hand"+T;w("cloth",K);let J=_&&!s||g||o==="porter",rt=s?"#282549":_?E:Yt(E,1.34),pt=y?.318:J?.261:.211,N=y?.34:J?.289:.236,C=L([[.908,.153,.144,.004,Zh,.36*D],[1.117,.162,.181,.009,rt,.36*D,.014],[1.301,.171,.185,.03,Yt(rt,.61),.351*D,.006],[1.363,.198,.242,.051,rt,.354*D,.021,.021],[1.436,.181,.202,.065,Yt(rt,.76),.351*D,.013,-.013],[1.53,pt*.95,N,.057,rt,.35*D,.019],[1.637,pt,N,.07,Yt(rt,1.2),.35*D,.018,.022],[1.812,pt,N,.055,rt,.35*D,.009],[2.096,pt+.027,N+.051,.027,Yt(rt,1.17),.354*D,.013],[2.356,pt+.046,N+.068,-.009,rt,.35*D,.017],[2.71,J?.316:.282,J?.339:.295,-.012,Yt(rt,.78),.334*D,.021],[2.917,.264,.307,-.012,Yt(rt,.62),.299*D,.013],[3.055,.23,.283,-.011,rt,.293*D,.007],[3.184,.234,.296,-.009,rt,.265*D],[3.259,.13,.179,0,null,.225*D]],M,7,J);if(y&&S)for(let V=0;V<4;V++){let ut=D*(.43+V*.591);F((j,_t)=>C(ut+D*(.047*_t+.052*j),1.56+j*1.18,.011),7,Yt(I,.64))}w(s?"suede":"cloth",K);let X=s?.093:-.899,ot=s?2.47:v?1.946:y?2.26:f?2.43:l?2.22:2.74,xt=(V,ut,j=0)=>{let _t=Un(X+(s?.39:.11)*ut**2,3.988-.147*ut,V),Tt=Un(3.291,ot+.109*He(3.63*V+.64*D)-(s?.438:.098)*V,ut),It=C(D*_t,Tt,.067+j+.036*Cs(1,io(0,(Tt-2.45)/.25))),qt=Cs(1,io(0,(Tt-3.136)/.155)),ae=D*(.005+(.624-.094*qt)*ue(V*hn)),Te=(.421-.089*qt)*He(V*hn),ne=io(0,Cs(1,(Tt-2.825)*2.22)),yn=Cs(1,za(.5-V)*2)**3,Cn=ne+(1-ne)*yn*io(0,Cs(1,(Tt-2.641)*3.01));return[Un(It[0],ae,Cn),Tt,Un(It[2],Te+Math.sign(Te)*j,Cn)]},vt=s?19:u?9:14,Rt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let V=0;V<vt;V++)for(let ut=1;ut<Rt.length;ut++){let j=(Tt,It)=>xt((V+Tt)/vt,Rt[ut-1+It]),_t=s?V===0||ut===7?he:ut===8?n:qi:f&&V<vt*.36?ut===7?B:A:ut===7?I:ut===8?E:B;i.quad(j(0,0),j(0,1),j(1,1),j(1,0),[Yt(_t,.78),_t,_t,Yt(_t,.809)])}if(y&&S)for(let V=0;V<4;V++){let ut=.086+.097*V,j=.59-.207*ue(V*1.955);tt((_t,Tt)=>xt(ut+_t*.062,j-Tt*.113,.027),V===0?1.06:.72,A)}if(s)for(let V=0;V<6;V++){let ut=(2+V*2)/vt;i.tri(xt(ut-.04,.854,.028),xt(ut,.681,.028),xt(ut+.04,.854,.028),V%2?n:he)}w("leather",K);let bt=s?"#6a3026":p?"#402635":_?"#3c2530":"#63372c",At=s?_r:_?Yt(A,.69):I,Ut=D*.36,St=L([[.005,.162,.318,.134,Zh,Ut+D*.011],[.051,.177,.343,.143,Zh,Ut+D*.012],[.088,.179,.349,.15,Yt(bt,1.35),Ut+D*.011],[.117,.175,.345,.146,bt,Ut+D*.011],[.173,.17,.332,.138,bt,Ut+D*.017],[.225,.161,.28,.097,bt,Ut+D*.013],[.252,.16,.241,.062,Yt(bt,.81),Ut+D*.006],[.339,.151,.181,.002,bt,Ut,.007,.015],[.411,.176,.194,.006,Yt(bt,.68),Ut,.016,.018],[.487,.154,.166,-.013,bt,Ut,.008,.008],[.622,.16,.162,-.026,bt,Ut],[.907,.199,.207,-.021,bt,Ut],[1.08,.212,.219,-.009,Yt(bt,.82),Ut],[1.182,.218,.228,.007,bt,Ut],[1.239,.148,.157,.019,null,Ut]],M,5);if(s||l||y){let V=L([[1.041,.213,.225,-.008,si,Ut,.003,.044],[1.076,.243,.259,-.014,he,Ut,.002,.043],[1.107,.247,.26,-.013,bt,Ut,.004,.046],[1.25,.232,.249,.009,_r,Ut,.004,.042],[1.282,.223,.232,.022,si,Ut,.004,.038],[1.28,.148,.147,.018,null,Ut]],M,5);F((ut,j)=>V(Ce*ut,1.184+.026*j,.009),M,_r)}if(f||s||p||g)for(let V of[-1,1])F((ut,j)=>St(Ce*ut*2,.53+ut*.49+.052*j+V*.072*ue(4*hn*ut),V<0?.012:.024),M*2,At);s&&(w("metal",K),O(St(D*1.29,.413,.016),.026,.067,.065,he),O(St(D*1.29,.413,.041),.018,.035,.036,qi),Z((V,ut)=>St(D*(1.52+V/.185),.885+ut,.038),.093)),w("cloth",q);let Pt=s?A:_?B:E,ft=y?.296:f?.188:.213,lt=L(f?[[3.798,.176,.176,-.052,m,D*.966],[3.94,.175,.18,-.053,m,D*.942],[4.029,.18,.188,-.042,Yt(m,.75),D*.93],[4.067,.191,.196,-.041,E,D*.918,.003],[4.085,.23,.213,-.039,Yt(A,.86),D*.918,.007,.012],[4.14,.235,.222,-.039,A,D*.912,.012,.022],[4.204,.218,.214,-.039,Yt(I,.81),D*.902,.009,.013],[4.239,.222,.219,-.037,I,D*.891,.011,-.006],[4.275,.216,.214,-.03,Yt(B,.71),D*.884,.008],[4.372,.225,.229,-.024,B,D*.857,.012],[4.571,.222,.221,-.021,B,D*.817,.009],[4.709,.237,.253,-.017,B,D*.766,.008],[4.804,.202,.21,-.017,B,D*.71,.007],[4.864,.112,.149,-.019,B,D*.652],[4.895,0,0,-.014,null,D*.611]]:[[3.798,.176,.176,-.052,E,D*.966],[3.83,.192,.194,-.061,E,D*.956],[3.886,ft,.211,-.071,_?I:E,D*.95,.012,.035],[3.955,ft+.015,.231,-.068,Yt(Pt,.66),D*.943,.021,.049],[4.036,ft+.062,.261,-.057,Pt,D*.934,.026,.058],[4.122,ft+.028,.243,-.05,Yt(Pt,.87),D*.909,.022,.061],[4.269,ft+.049,.247,-.041,Pt,D*.881,.02,.027],[4.499,.261,.253,-.028,Pt,D*.832,.018,.013],[4.683,.271,.274,-.019,Yt(Pt,.86),D*.782,.011],[4.812,.222,.202,-.019,Pt,D*.755,.006],[4.89,.135,.12,-.019,Pt,D*.649],[4.91,0,0,-.019,null,D*.583]],M,6);if(!f)for(let V of[4.535,4.606])F((ut,j)=>lt(Ce*ut,V+.047*j+.053*ue(Ce*ut*D),.009),M,s?he:I);if(s||p){w("leather",q);let V=s?qi:"#344362",ut=L([[4.521,.265,.256,-.016,V,D*.835,.001,.023],[4.618,.326,.316,-.018,he,D*.805,.002,.031],[4.652,.342,.329,-.019,V,D*.803,.003,.042],[4.744,.332,.298,-.023,n,D*.783,.003,.052],[4.834,.307,.262,-.031,V,D*.726,.002,.043],[4.936,.217,.151,-.023,V,D*.623,.001,.035],[4.963,.023,.043,-.004,null,D*.547]],M,3);w("metal",q),F((j,_t)=>ut(j*Ce,4.775+.029*_t,.011),M,he);for(let j=0;j<9;j++){let _t=D*(.152+.355*j);F((It,qt)=>{let ae=_t+D*(.3*qt+.028*ue(It*8)),Te=.324+(j%2?.026:.044)*ue(hn*It*.8);return[D*(.8+.032*It)+ue(ae)*Te,4.652-It*(.082+.155*ue(j*.366))-.046*ue(hn*qt)*It,-.019+Te*He(ae)]},3,j%2?he:gr)}}if(y&&S){w("silk",q);for(let V=0;V<4;V++)tt((ut,j)=>lt(D*(.146+.395*V+ut*.295),4.251+.096*He(V*1.83)+j*.079,.028),V===1?1.23:.79,A)}let Mt=f||g?m:s?n:E;w(f||g?"skin":s?"leather":"cloth",q);let Lt=L([[2.991,.111,.136,.124,E,D*1.039],[3.051,.129,.149,.119,s?he:I,D*1.035],[3.112,.129,.147,.106,Mt,D*1.034],[3.346,.141,.16,.069,Mt,D*1.018],[3.56,.173,.184,.003,Yt(Mt,.88),D*.997],[3.642,.181,.191,-.027,Yt(Mt,.93),D*.982],[3.71,.171,.183,-.04,Yt(Mt,.97),D*.972],[3.798,.176,.176,-.052,null,D*.966]],M);if((s||l)&&(w("metal",q),F((V,ut)=>Lt(Ce*V,3.597+.067*ut,.01),M,he),F((V,ut)=>Lt(Ce*V,3.523+.023*ut,.01),M,he),F((V,ut)=>Lt(D*(.96+.135*ut),3.117+.481*V,.012),6,he),s))for(let V=0;V<3;V++)O(Lt(D*1.55,3.223+V*.113,.006),.022,.039,.039,gr,6,3);let Dt=s||p,Bt=Dt?si:m;w(Dt?"leather":"skin",Y),L([[2.704,.071,.127,.16,Bt,D*1.035],[2.779,.096,.17,.158,Bt,D*1.055],[2.904,.099,.167,.147,Bt,D*1.055],[2.999,.1,.133,.13,Bt,D*1.041],[3.073,.099,.123,.121,null,D*1.035]],s?10:7),s&&O([D*1.138,2.869,.134],.022,.066,.073,he,8,3),p||w("skin",Y);for(let V=0;V<4;V++){let ut=.274-.079*V,j=2.473+.029*za(V-1)+.023*(V===3),_t=p?si:m;L([[j,.007,.008,ut+.014,_t,D*.928],[j+.031,.029,.03,ut+.014,_t,D*.946],[j+.101,.032,.034,ut+.014,Yt(_t,.87),D*1.009],[2.717,.04,.04,ut,Dt?si:_t,D*1.048],[2.812,.037,.038,ut-.005,null,D*1.049]],s?7:5)}L([[2.636,.01,.012,.309,Bt,D*.922],[2.729,.045,.043,.322,Bt,D*.935],[2.824,.057,.051,.302,Bt,D*.973],[2.936,.051,.065,.231,null,D*1.033]],s?8:6)}}var{sin:so,cos:vr,PI:Va,exp:yx,abs:Jh,min:Hv,max:Mx,sqrt:Gv}=Math;function Yi(i,t,e){return new wt(i).lerp(new wt(t),e)}function bx(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:o,iris:a,seed:c}=i,h=s&&!t&&(i.job==="trader"||c%3===0),m=document.createElement("canvas"),u=t?768:i.plain?160:320;m.width=u,m.height=u*2;let l=m.getContext("2d"),f=(A,B,E)=>"#"+Yi(A,B,E).getHexString(),g=f(e,"#280f20",.72),_=f(e,"#b32239",s?.64:.38),p=f(n,"#210f1e",r?.58:.68),d=(A,B)=>"#"+new wt(A).multiplyScalar(B).getHexString(),y=(A,B)=>{l.fillStyle=A,l.fill(new Path2D(B))};function v(A,B,E,b,P,U=1){l.save(),l.translate(B,E),l.scale(b,P);let M=l.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,A),M.addColorStop(1,A+"00"),l.globalAlpha=U,l.fillStyle=M,l.fillRect(-1,-1,2,2),l.restore()}let x=(A,B,...E)=>{let b=l.createLinearGradient(0,A,0,B);return E.forEach((P,U)=>b.addColorStop(U/(E.length-1),P)),b};function R(A,B,E,b,P){l.beginPath(),l.ellipse(B,E,b,P,0,0,Va*2),l.fillStyle=A,l.fill()}for(let A=0;A<2;A++){l.setTransform(u/1e3,0,0,u/1080,u/2,A*u),l.fillStyle=x(220,1055,d(e,.58),e,e,d(e,.79)),l.fillRect(-500,0,1e3,1080),v(d(e,1.35),0,665,370,440,.69),v(d(e,.66),0,883,186,85,.39);for(let E of[-1,1]){if(l.save(),l.scale(E,1),v("#d0353b",220,682,160,98,h?.39:s?.3:.2),h&&E>0&&R("#623038",249,655,5,5),v("#ffd59a",185,627,112,37,.16),v("#ffbe95",226,640,71,12,.27),t||!h&&c%4===0)for(let P=0;P<19;P++){let U=92+194*Jh(so(712*P+E*18)),M=655+38*vr(69*P+E*19)+11*so(P*4);R(g+"8a",U,M,1.8+P%3,2.5+P%2)}v("#672036",155,514,182,132,.34),v(g,160,527,113,74,.49),v("#fdb078",175,593,115,25,.44),l.translate((h?175:163)+(c%4-2)*3,558+(r?5:h?19:0)),l.scale(o?1.07:h?1.03:s?1:.91,r?.69:h?.745:o?1.16:s?1.04:.83),l.rotate((t?-.023:h?-.115:(c%7-3)*.033)+(r?.09:0));let b="#291525";if(A)y(b,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),y(g,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let P="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";l.save(),l.clip(new Path2D(P)),l.fillStyle=x(-44,29,"#9c6c75","#f6e1d3","#fff7da"),l.fillRect(-130,-80,260,160),l.translate(-4,t?-1:h?2:6),R("#211325",0,0,49,53);let U=t&&!i.customIris?"#177780":a;R(x(-43,46,"#171023","#201629",U,f(U,"#ffdd69",.6)),0,0,43,48);for(let M=0;M<15;M++){let S=.32+M*.17;R("#ffe8a049",35*vr(S),39*so(S),1.6,3)}R("#180f22",0,-4,26,32),v("#fcffe7",-13*E,-15,21,19,.55),R("#fff8e5",-15*E,-15,h?6:9,h?6:9),R("#fff3d4",23*E,17,4,4),l.restore(),y(b,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),y("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),y(g+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}l.restore(),l.save(),l.scale(E,1),l.translate(171,444+(E>0&&t?-14:0)+7*so(c+3*E)),l.rotate(h?.18:t?.036:r?.12:.055*vr(c)),l.scale(h?.842:.99,h?.74:s?.89:1.53),y(p,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(y(g+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),y(g+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),l.restore()}if(v("#c3342d",0,709,86,49,.35),v("#ffebbe",-8,696,28,15,.63),y(g+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),v("#712234",0,749,43,21,.22),l.save(),l.translate(1,838+c%3*5),l.scale(s?.96:1.13,1),l.rotate(t?-.061:c%2?.038:-.022),h&&(l.rotate(-.064),l.scale(.91,1.21)),t||!h&&c%3===1?(y(_,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),y("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),y("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(y(_,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),y(_,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),y("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),v("#ffdeab",6,21,43,7,.53),v(g,-114,-20,14,15,.46),v(g,112,-24,14,15,.45),l.restore(),!s&&!o&&(r||i.job==="gardener"||c%3===2)){let E=f(n,"#2a1320",.46);if(y(E+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||c%2||i.job==="gardener")for(let b of[-1,1])l.save(),l.scale(b,1),y(E,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),l.restore()}}let I=new Wi(m);return I.colorSpace=Oe,I.anisotropy=4,I}function Ud(i,t){let{female:e,hero:n,skin:s,elder:r,seed:o}=t,a=!n&&e&&(t.job==="trader"||o%3===0),c=(a?1.025:e?.976:1.052)*(1+.013*(o%5-2)),h=a?.043:e?0:r?.053:.044,m=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+h*.3,.399,-.183],[891,.276+h*.5,.387,-.111],[938,.226+h*.81,.369,-.042],[984,.164+h,.352,.062],[1023,.082+h,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,l=([f,g,_,p],d)=>{let y=2*Va*(d/u-.5),v=Math.sign(y)*Va*(Jh(y)/Va)**1.34,x=c*g*so(v),R=6.28-.001*f+(a?265e-6*Mx(0,f-854):0),I=(B,E,b,P)=>yx(-(((Jh(x)-B)/b)**2+((f-E)/P)**2)),A=(_+p)*.5+(_-p)*.5*vr(v);return vr(v)>0&&(A+=(a?.04:.02)*I(.205,647,.121,87)-.014*I(.161,551,.09,63)+.012*I(.127,468,.116,50)+.018*I(0,832,.117,55),A+=(a?.049:e?.064:.078)*I(0,696,.061,54)+.047*I(0,604,.043,126)+.018*I(.047,713,.021,25),A-=.008*I(0,903,.088,23)),[x,R,A,.5+(vr(v)>0?x:x<0?-.472:.472),1-f/1080]};for(let f=1;f<m.length;f++)for(let g=0;g<u;g++){let _=(p,d)=>l(m[p],d);i.quad(_(f-1,g),_(f,g),_(f,g+1),_(f-1,g+1),"#ffffff")}return bx(t)}var{sin:Ye,cos:Mi,PI:Nn}=Math,ro=2*Nn,Rs=(i,t)=>new wt(i).multiplyScalar(t);function Ha(i,t,e=!1){let n=t.headwear;if(!t.hero||t.marine||![2,3,4].includes(n))return;let s=e?.86:1,r=e?5.96:6.03,o=(f,g,_,p=0)=>[s*g*Ye(f),r+_+.03*Mi(f)+p*Ye(f),s*(g*1.08*Mi(f)-.045)];function a(f,g,_="silk",p=48,d=8){i.part(_,"head");for(let y=0;y<d;y++)for(let v=0;v<p;v++){let x=ro*v/p,R=ro*(v+1)/p,I=y/d,A=(y+1)/d;i.quad(f(x,I),f(R,I),f(R,A),f(x,A),[g(x,I),g(R,I),g(R,A),g(x,A)])}}let c=(f,g,_="silk")=>a(f,()=>g,_,48,2),h=(f,g,_,p,d=.018)=>a((y,v)=>o(y,p+d*Ye(v*Nn),g+(_-g)*v+.014*Ye(y*4+v*6)),(y,v)=>Rs(f,.85+.15*Ye(y*12+v*6)+.2*Ye(v*Nn)));if(n===2){h("#86352d",-.045,.16,.59,.012),h("#b75b42",.085,.195,.583,.012),c((_,p)=>o(_,.604,.067+.022*p),"#e2aa79"),i.part("silk","head");let f=[s*.49,r+.065,-s*.36],g=(_,p)=>[f[0]+s*.095*Ye(_)*Mi(p),f[1]+.078*Ye(p),f[2]+s*.075*Mi(_)*Mi(p)];for(let _=0;_<6;_++)for(let p=0;p<12;p++){let d=ro*p/12,y=d+ro/12,v=-Nn/2+Nn*_/6,x=v+Nn/6;i.quad(g(d,v),g(y,v),g(y,x),g(d,x),Rs("#b95a42",.75+.3*Ye(_*.5)))}for(let _=0;_<2;_++){let p=(d,y)=>[f[0]+s*(.12*y+.1*(d-.5)+.055*_*y),f[1]-(.34-.1*_)*y+.025*Ye(d*Nn),f[2]-s*(.22*y+.1*_*y+.06*Ye(Nn*d))];a((d,y)=>p(d/ro,y),(d,y)=>Rs(_?"#84372c":"#b45b42",.8+.28*Ye(d+y*5)),"silk",5,12)}return}if(n===3){a((f,g)=>o(f,.615*Mi(g*Nn/2)+.009*Ye(28*f)*Mi(g*Nn/2),.045+.56*Ye(g*Nn/2)),(f,g)=>Rs("#344c61",.78+.22*Ye(28*f)+.25*g),"silk",64,14),h("#293f54",-.02,.15,.62,.017),c((f,g)=>o(f,.643,.09+g*.018),"#9eacb2");return}a((f,g)=>o(f,.607*Mi(g*Nn*.5)**.45,.03+.56*g,-.025),(f,g)=>Rs("#59402e",.71+.4*g+.1*Ye(f*5)),"suede",56,12),h("#384c48",.02,.17,.622,.012);let m=(f,g,_=0)=>o(f,.58+.45*g,.045-.15*g+.045*Ye(f*2)*g-.035*Mi(f)*g+_,-.08*g);a((f,g)=>m(f,g),(f,g)=>Rs("#65492e",.69+.32*g+.15*Ye(f*3)),"leather",64,9),a((f,g)=>m(f,1-g,-.021),(f,g)=>Rs("#35271f",.65+.2*g),"leather",64,7),c((f,g)=>m(f,.94+.045*g,.013),"#c5a271","silk"),i.part("metal","head");let u=s*.63,l=(f,g,_,p)=>{let d=[s*(f-_/2),r+g-p/2,u],y=[s*(f+_/2),r+g-p/2,u],v=[s*(f+_/2),r+g+p/2,u],x=[s*(f-_/2),r+g+p/2,u];i.quad(d,y,v,x,"#c9a46c")};l(0,.095,.15,.025),l(0,.195,.15,.025),l(-.065,.145,.025,.12),l(.065,.145,.025,.12)}var{PI:Ze,sin:Gt,cos:te,abs:Ga,sqrt:$v,max:Nd,min:Kv,pow:Wa}=Math,pe=2*Ze,bi="#d88937",Zi="#ffe09a";var Is="#ae1636",Kh="#152547",$h="#0c8289";function Wn(i,t){return new wt(i).multiplyScalar(t)}function Fd(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function Od(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,rugged:c,job:h,east:m}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),l=!e&&r&&(h==="trader"||a%3===0),f=(l?1.025:r?.976:1.052)*(1+.013*(a%5-2)),g=Yi(s,"#190f22",.31),_=Yi(s,o?"#fff4e0":"#f09a63",e?.16:.083),p=!u&&(h==="gardener"||h==="sailor"&&m),d=!p&&!u&&r&&!e&&(m||a%2===1),y=e||a%2?1:-1,v=M=>i.part(M,"head");function x(M,S,w,L){let O;for(let F=0;F<=S;F++){let Z=F/S,tt=[];for(let nt=0;nt<=M;nt++){let at=nt/M;if(tt.push([w(at,Z),L(at,Z)]),O&&nt){let yt=[O[nt-1],O[nt],tt[nt],tt[nt-1]];i.quad(...yt.map($=>$[0]),yt.map($=>$[1]))}}O=tt}}let R=(M,S,w,L,O,F,Z,tt=12,nt=7)=>x(tt,nt,(at,yt)=>[M+L*Gt(Ze*yt)*Gt(pe*at),S-O*te(Ze*yt),w+F*Gt(Ze*yt)*te(pe*at)],(at,yt)=>Wn(Z,.55+.65*yt));function I(M,S,w,L=10,O=5){let F,Z;for(let tt=0;tt<=L;tt++){let nt=tt/L,at=new W(...M(nt)),yt=typeof S=="function"?S(nt):S,$=new W(...M(nt+1e-4)).sub(new W(...M(nt-1e-4))).normalize();Z||(Z=Ga($.y)<.93?new W(0,1,0):new W(1,0,0));let ht=$.clone().cross(Z).normalize();Z=ht.clone().cross($).normalize();let z=Array.from({length:O},(G,Q)=>at.clone().addScaledVector(ht,yt*te(Q*pe/O)).addScaledVector(Z,yt*Gt(Q*pe/O)).toArray());if(F)for(let G=0;G<O;G++){let Q=(G+1)%O;i.quad(F[G],z[G],z[Q],F[Q],w)}F=z}}function A(M,S,w,L,O,F,Z=g,tt=.54,nt=0){let at=z=>Fd(M,S,w,L,z),yt=e?10:6,$=e?12:t.plain?5:7,ht=[];for(let z=0;z<=$;z++){let G=z/$,Q=new W(...at(G+1e-4)).sub(new W(...at(G-1e-4))).normalize(),st=new W(...F).cross(Q).normalize().applyAxisAngle(Q,nt*(G-.3)),ct=Q.clone().cross(st).normalize(),dt=O*(.71+.33*Gt(Ze*G))*Wa(1-G**2,.87);ht.push([new W(...at(G)),st,ct,dt])}x(yt,$,(z,G)=>{let[Q,st,ct,dt]=ht[Math.round(G*$)];return Q.clone().addScaledVector(st,dt*Gt(pe*z)).addScaledVector(ct,dt*tt*te(pe*z)).toArray()},(z,G)=>{let Q=Nd(0,te(pe*(z-.033))),st=Wa(Nd(0,te((G-.414-.095*Gt(pe*z))*7)),12);return Wn(Yi(Z,_,Q*(.088+.44*st+.17*Wa(Gt(3*Ze*z),6))),(.72+.46*Q)*(.66+.4*Gt(G*Ze)))})}for(let M of[-1,1]){v("skin");let S=M*.392*f;if(R(S,5.61,.012,.077,.126,.091,n,9,6),R(S+M*.036,5.614,.058,.037,.087,.053,Yi(n,"#9c3938",.41),8,5),e||r||h==="sailor"){v("metal");let w=S+M*.048;R(w,5.518,.076,.037,.039,.043,Zi,8,4),I(L=>[w+.053*te(L*pe),5.445+.082*Gt(L*pe),.085+.025*te(L*pe)],.01,bi,12,4),R(w,5.345,.082,.032,.058,.032,e?$h:Is,7,4)}}v("hair"),x(e?40:24,10,(M,S)=>{let w=M*pe,L=te(w),O=1.77-.79*L+.14*Gt(3*w),F=.015+S*O;return[.477*f*Gt(w)*Gt(F),5.756+.581*te(F),-.044+.55*te(w)*Gt(F)]},(M,S)=>Wn(g,.7+.46*Gt(S*Ze)+.15*Gt(28*pe*M+4*S)));let E=e||r&&!d&&!p&&!u,b=e?17:t.plain?7:11;for(let M=0;M<b;M++){let S=1.266+(pe-2.532)*M/(b-1),w=Gt(S),L=te(S),O=Gt(4.24*M+a),F=E?.46+.113*O+.055*te(S*3):d?.033:r?.094:-.176+.076*O,Z=[.269*w,6.127,.263*L-.056],tt=(r?.533:.48)*f;A(Z,[tt*w,5.765,.61*L-.036],[tt*w+.042*O,5.47-F*.63,.556*L-.113],[(.371+F*.24*O)*w+.19*O*F,5.442-F,.53*L-.14-.216*F+.053*O],(e?.135:.154)*f,[w,0,L],M%4===1?s:g,.61,.41*O)}for(let M of[-1,1]){let S=E?.173+M*.093:r?.12:0;A([M*.293,6.117,.209],[M*.47,5.91,.225],[M*.344,5.63,.238],[M*(.342+.034*y),5.567-S,.298],r?.096:.074,[M*.75,0,.68],s,.59,M*.59),r&&A([M*.398,5.937,.209],[M*.451,5.767,.143],[M*.394,5.59,.168],[M*.493,5.51-S,.265],.037,[M*.8,0,.6],g,.58,M*.7)}if(e){for(let M of[-1,1])for(let S=0;S<5;S++){let w=M*(.365+.014*S),L=.056-.083*S;A([w,5.983,L],[w+M*.101,5.718,L-.031],[w+M*.025,5.263,L-.032],[w+M*(.13+.051*S),5.195+.053*Gt(S*2.51),L-.171],.067,[M,.06,.46],S===2?_:s,.67,M*.964)}for(let M=0;M<8;M++){v(M===6?"metal":"hair");let S=5.741-M*.082,w=-.41-.028*Gt(M*.8);R(w,S,.247,.043,.065,.043,M===6?Zi:M%2?g:s,8,5)}v("metal"),R(-.394,5.084,.254,.035,.083,.031,$h,9,5),v("hair")}let P=M=>[M[0]*y,M[1],M[2]];function U(M,S,w,L,O,F=g){A(...[M,S,w,L].map(P),O,[0,.18,1],F,.52,-.33*y)}if(l)for(let M=-5;M<=5;M++){let S=M*.207,w=Gt(S),L=te(S),O=Gt(M*1.63);M===-3||M===2||A([.126*w,6.232,.127*L],[.43*w-.065,6.183,.522*L],[.482*w+.023,5.992,.48*L],[.449*w-.041,5.927-.09*w*w+.045*O,.435*L],M===3||M===-2?.135:.098,[w,.119,L],M%3?g:s,.618,.267*O)}else{let M=e?.005:p?.03:0;U([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+M,.259],.136,s),U([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+M,.336],.098),U([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+M,.18],.121,s),p||(U([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),U([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(d){R(-.044,6.348,-.309,.301,.286,.292,g,18,10);for(let M=0;M<7;M++){let S=M*pe/7,w=Gt(S),L=te(S);A([0,6.19,-.32],[.45*w,6.26,.45*L-.32],[.383*w,6.688,.383*L-.32],[0,6.592,-.29],.159,[w,0,L],M%2?s:g,.53,1.35)}v("silk"),R(-.006,6.204,-.314,.351,.086,.355,Is,18,6),v("metal"),I(M=>[-.61+M*1.16,6.37-M*.244,-.29],.018,bi,2);for(let M=0;M<3;M++){let S=-.445+M*.06,w=6.143;I(L=>[S,w-L*(.284+.1*Gt(M*4)),.101],.006,Zi,2,4),R(S,w-.29-.1*Gt(M*4),.101,.023,.048,.023,bi,6,4)}for(let M=0;M<3;M++){let S=-.355-.126*M,w=6.084+.142*M,L=.156-.123*M;v("silk");for(let O=0;O<5;O++){let F=O*pe/5+M;R(S+.074*te(F),w+.084*Gt(F),L,.069,.071,.042,M===1?"#ffcfb8":"#e13745",7,4)}v("metal"),R(S,w,L+.039,.046,.044,.045,Zi,8,4)}}if(!r&&!t.youth&&(o||h==="gardener"||a%3===2)){v("hair");let M=Yi(s,"#361926",.62);for(let S=-4;S<=4;S++){let w=S*.21,L=Gt(w),O=te(w);A([.295*L,5.39,.355*O],[.31*L,5.34,.383*O],[.195*L,5.24,.347*O],[.21*L,5.181+.111*L*L+.012*te(S*2),.218*O],.061,[L,0,O],M,.59,.21*S)}for(let S of[-1,1])A([S*.012,5.491,.407],[S*.051,5.505,.449],[S*.131,5.468,.413],[S*.165,5.427,.379],.034,[0,0,1],M,.56,.119*S)}if(p){v("suede");let M=(S,w)=>{let L=pe*S,O=.012+.96*w;return[O*Gt(L),6.646-.68*w+.081*te(L)*w+.012*te(L*11)*w,O*te(L)]};x(44,9,M,(S,w)=>Wn(w<.16?bi:"#e6b358",.891+.135*Gt(18*Ze*S)+.21*te(9*Ze*w)));for(let[S,w,L]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,Is,.024]])I(O=>M(O,S),L,w,38,5)}if(!e&&!u&&!p&&!d&&(t.draped||c||h==="watch"||h==="sailor")){v("silk");let M=h==="watch"?Kh:c?"#803941":h==="sailor"?Is:"#c3965c";x(24,9,(S,w)=>{let L=pe*S,O=.513+.049*Gt(w*Ze)+.018*te(22*w+L*2)-.479*w**5;return[Gt(L)*O,5.946+.524*w+.046*Gt(L*2)*(1-w),te(L)*O*1.094-.036]},(S,w)=>Wn(M,.765+.375*Gt(22*pe*S/12+22*w)+.26*w)),v("metal"),R(0,6.031,.516,.094,.102,.036,bi,9,5),R(0,6.034,.543,.056,.076,.021,h==="watch"?Is:$h,8,4)}e&&!t.marine&&(t.headwear?Ha(i,t):Sx(i,v,x,I,R))}function Sx(i,t,e,n,s){let r=(m,u,l)=>[m,u-.104*m+.036*l,l],o=(m,u)=>{let l=pe*m,f=.546+.029*Gt(u*Ze)-.074*u-.442*u**11;return r(f*Gt(l),6.008+.535*u,f*1.082*te(l)-.046)};t("suede"),e(54,11,o,(m,u)=>Wn(Kh,.57+.63*u+.135*Gt(6*pe*m))),t("silk"),e(54,5,(m,u)=>{let l=m*pe,f=.558+.027*Gt(u*Ze);return r(f*Gt(l),5.983+.216*u+.02*Gt(l*3+2*u),1.109*f*te(l)-.038)},(m,u)=>Wn(Is,.55+.39*u+.24*Gt(10*u+Gt(m*pe*3))));let a=(m,u,l=0)=>{let f=m*pe,g=.5+.5*te(3*f),_=te(f),p=(1-g)**1.22,d=.23+.54*p,y=.135+.375*p,v=.507+d*Gt(u*1.72)+.091*Gt(Ze*u),x=.541+y*Gt(u*1.76)+.088*Gt(Ze*u),R=.48+.201*_+.07*Gt(3*f);return r((v+l)*Gt(f),6.036-.164*Gt(u*Ze)+u*u*(g*R-.044)+l*.4,(x+l)*_-.048)};t("leather"),e(84,10,a,(m,u)=>Wn(u<.24?"#481e2d":Kh,.58+.54*u+.24*te(3*pe*m))),t("metal");for(let[m,u,l]of[[1,.029,Zi],[.945,.012,bi],[.91,.008,bi]])n(f=>a(f,m,.009),u,l,100,6);for(let m=0;m<68;m++){let u=m/68;if(te(pe*3*u)<-.45||Ga(Gt(pe*u))<.19)continue;let l=a(u,.864,.012);s(...l,.012,.016,.012,Zi,5,3)}function c(m,u,l,f){t("metal"),s(m,u,l,.203*f,.212*f,.058*f,bi,22,8),s(m,u,l+.016*f,.187*f,.193*f,.056*f,"#0b4656",22,8);for(let g=0;g<8;g++){let _=g*Ze/4-.086,p=g%2?.131:.239,d=[m+f*p*Gt(_),u+f*p*te(_),l+.083*f],y=[m,u,l+.124*f];for(let v of[-1,1]){let x=_+v*.671;i.tri(d,y,[m+f*.063*Gt(x),u+f*.063*te(x),l+.078*f],v>0?Zi:bi)}}s(m,u,l+.132*f,.049*f,.049*f,.031*f,Is,10,7)}c(0,6.343,.67,.936);function h(m,u,l,f,g,_,p,d){let y=x=>Fd(m,u,l,f,x),v=(x,R)=>{let[I,A,B]=y(x),E=g*(.025+Ga(Gt(Ze*x))**.62)*R;return[I+E*te(d),A+E*Gt(d)+.04*R*R,B-.062*R*R+.027*Gt(8*x)]};t("silk");for(let x of[-1,1])for(let R=0;R<31;R++){let I=R/31,A=(R+1)/31,B=.998-.54*Wa(Ga(te(R*2.1+x)),9),E=(P,U)=>v(P*(1-.106*U),x*U),b=Yi(_,p,I**1.3);i.quad(E(I,0),E(A,0),E(A,1),E(I,B),[Wn(b,1.25),b,Wn(b,.74),Wn(b,R%3?.89:.58)])}t("metal"),n(x=>{let R=v(x,0);return R[2]+=.01,R},x=>.018*(1-x)+.002,Zi,24,5)}h([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),h([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),c(-.66,6.248,.348,.63)}var{PI:wx,sin:un,cos:Si,abs:Ya,max:jh,min:Hd,acos:Bd,atan2:Za,hypot:oo,floor:Ex}=Math,Ax=wx*2,Ji=i=>jh(0,Hd(1,i));function fn(i,t,e){let n=Ji((e-i)/(t-i));return n*n*(3-2*n)}var Gd=.754,kd=Gd*(3.08-.296),Wd=1.341,Xd=(i,t,e,n)=>t==="stride"?i+(n?kd*Ji((i-.296)/2.784):kd):t==="reach"&&e?i-Wd*Ji((4.52-i)/1.47):i;function Tx(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],c=a.startsWith("arm")||a.startsWith("hand"),h=a.startsWith("leg");e.setY(r,Xd(o,t,c,h));let m=t==="stride"&&h&&o>.296&&o<3.08?1+Gd:t==="reach"&&c&&o>3.05&&o<4.52?1+Wd/1.47:1;if(m!==1){let u=n.getX(r),l=n.getY(r)/m,f=n.getZ(r),g=1/(oo(u,l,f)||1);n.setXYZ(r,u*g,l*g,f*g)}}}function Cx(i,t){let e={},n=[];function s(h,m,u,l,f){let g=e[h]=new An;g.name=h;let _=h.startsWith("forearm")||h.startsWith("hand"),p=h.startsWith("shin")||h.startsWith("foot");return g.userData.anchor=new W(u,Xd(l,t,_,p),f),g.position.copy(g.userData.anchor),m&&g.position.sub(m.userData.anchor),(m||i).add(g),g.userData.index=n.length,n.push(g),g}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("scarf",o,-.36,4.99,-.28);s("tip",a,-.95,4.62,-1.27);for(let h of[-1,1]){let m=h<0?"-":"+",u=s("thigh"+m,r,h*.335,3.08,0),l=s("shin"+m,u,h*.35,1.668,.07);s("foot"+m,l,h*.36,.296,0);let f=s("upper"+m,o,h*.755,4.765,0),g=s("forearm"+m,f,h*.951,3.853,-.06);s("hand"+m,g,h*1.035,3.05,.122)}i.updateMatrixWorld(!0);let c=new Gi(n);return i.bind(c),i.geometry.addEventListener("dispose",()=>c.dispose()),e}function Rx(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),c=0;function h(m,u,l){o[c]=t[m].userData.index,a[c++]=1-l,l>0&&(o[c]=t[u].userData.index,a[c++]=l)}for(let m=0;m<r;m++){c=m*4;let u=s.getX(m),l=s.getY(m),f=s.getZ(m),g=u<0?"-":"+",_=n[m]||(l>5.19?"head":Ya(u)>.761&&l>2.43?"arm"+g:l<2.96?"leg"+g:"torso");switch(_){case"head":case"eyes":h("head",null,0);break;case"neck":h("chest","head",fn(4.96,5.39,l));break;case"torso":h("hips","chest",fn(3.19,4.01,l));break;case"scarf":f>-.93?h("chest","scarf",fn(-.29,-.93,f)):h("scarf","tip",fn(-.95,-1.97,f));break;case"arm-":case"arm+":{let p=_[3];if(l>4.35){let d=fn(.492,.81,Ya(u))*fn(5.1,4.58,l);h("chest","upper"+p,jh(d,fn(4.78,4.4,l)))}else l>3.45?h("upper"+p,"forearm"+p,fn(4.12,3.59,l)):h("forearm"+p,"hand"+p,fn(3.19,2.945,l));break}case"leg-":case"leg+":{let p=_[3];l>2.19?h("hips","thigh"+p,fn(3.25,2.72,l)):l>.82?h("thigh"+p,"shin"+p,fn(1.95,1.386,l)):h("shin"+p,"foot"+p,fn(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{h("hips","thigh"+(_[5]||g),fn(3.17,2.55,l));break}default:h(_,null,0)}}i.setAttribute("skinIndex",new ni(o,4)),i.setAttribute("skinWeight",new Kt(a,4)),Tx(i,e),delete i.userData.bones}var zd=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],Ix=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function Vd(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,c=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*c+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*c,e.pitch=s[3]+(r[3]-s[3])*c}var Px=new W(1,0,0),Lx=new W(0,0,1),Xa=new W,Dx=new Qe,qa=new Qe;function Ux(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:oo(t.y,t.z),lowLen:oo(e.y,e.z),highAngle:Za(t.z,-t.y),lowAngle:Za(-e.z,-e.y)}}function Nx(i,t,e,n,s,r,o){let{upLen:a,lowLen:c,highAngle:h,lowAngle:m}=o,u=i["thigh"+t],l=i["shin"+t],f=i["foot"+t],g=n.pitch*s,_=.292*Si(g)+(g>0?.452:-.184)*un(g)+n.lift*s;Xa.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let p=e*(.36-r*s)-Xa.x-.025*e,d=g>0?.452:-.184,y=Xa.y-_,v=n.z*s-Xa.z+.292*un(g)+d*(1-Si(g)),x=Hd(a+c-2e-4,oo(p,y,v)),R=Za(p,y),I=Za(-v,oo(p,y)),A=I-Bd((a*a+x*x-c*c)/(2*a*x))+h,B=I+Bd((c*c+x*x-a*a)/(2*c*x))-m;qa.setFromAxisAngle(Lx,R).multiply(Dx.setFromAxisAngle(Px,A)),u.quaternion.copy(i.hips.quaternion).invert().multiply(qa),l.rotation.x=B-A,qa.multiply(l.quaternion),f.rotation.set(g,e*(.119-.065*s),0,"YXZ"),f.quaternion.premultiply(qa.invert())}function qd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=n?.087:e.job==="trader"?.012:.067,a=new Ie,c=new Hi(i,t);a.add(c);let h=Cx(c,e.kind),m=Ux(h),u=e.kind==="reach",l=e.kind==="stride";Rx(i,h,e.kind),i.computeBoundingSphere(),c.boundingSphere=i.boundingSphere.clone(),c.boundingSphere.radius+=1.42;let{hips:f,chest:g,head:_,scarf:p,tip:d}=h,y={},v={},x=1,R=a.userData;R.bones=h,R.stepScale=l?1.42:1,R.ground=0,R.trade=e.job,R.stride={value:0},R.gesture={value:0};let I=0;R.blink={get value(){return I},set value(b){I=Ji(b),t.userData.lids&&(t.userData.lids.value=I),c.morphTargetInfluences&&(c.morphTargetInfluences[0]=I)}};let A=s%2?1:-1,B=n?0:s*1.413;function E(b,P,U){let M=P/Ax,S=M-Ex(M),w=1-U,L=un(b*2.43+B),O=un(b*.97+B),F=Si(P+(n?1.354:-.068)),Z=un(P),tt=U*un(P+(n?1.14:.055)),nt=n?.275+.125*Si(P*2-.926):.171+.091*Si(P*2-.511);f.position.set(.054*tt+.037*w*A,f.userData.anchor.y-.024*w-nt*U*(l?1.24:1),0),f.rotation.set(0,(n?.15:.115)*U*F,.038*tt+.019*w*A,"YXZ"),g.rotation.set((n?.035+.123*x:.032)*U+(r?.07:0)+.012*L,-(n?.393:.318)*U*F+w*(.092*A+.031*O),-.072*tt-.024*w*A,"YXZ"),_.rotation.set(-(n?.126:.03)*U-.014*L+.023*Si(b*1.27+B),(n?.174:.156)*U*F+w*(.121*O-.052*A),.032*tt+.025*w*un(b*1.6+B),"YXZ");let at=(n?P:b*6)+B;p.rotation.set(.047*un(b*2.2+B)+U*(.224+.068*un(at)),.066*Si(b*2.81)+U*.14*Z,-.072*un(b*2.52)),d.rotation.set(.119*un(b*2.6-.82)+U*.226*un(at-.93),.077*un(b*2.33-.83)+U*.15*Si(at),.061*O);for(let yt of[-1,1]){let $=yt<0?"-":"+";Vd(yt<0?S:(S+.5)%1,n?Ix:zd,y),n&&x<1&&(Vd(yt<0?S:(S+.5)%1,zd,v),y.z=v.z+(y.z-v.z)*x,y.lift=v.lift+(y.lift-v.lift)*x,y.pitch=v.pitch+(y.pitch-v.pitch)*x),l&&(y.z*=R.stepScale,y.lift*=1.32),Nx(h,$,yt,y,U,o,m);let ht=-yt*U*Si(P+(n?1.476:-.153))*(u?.672:1),z=yt<0?Ji(R.gesture.value/2.5):0,G=z*(2-z)*(u?.836:1),Q=n?.31+.645*x:.278,st=(n?.46+.357*x:.518)*ht+(n?.346:.119)*U+.049*w,ct=n?.156*fn(.19,.84,ht):0,dt=u?jh(e.job==="trader"?.061:.014,.021+.015*L+.03*U):.042+.031*L+.061*U;h["upper"+$].rotation.set(st*(1-G)-1.13*G,-yt*(.06+.134*U),yt*(dt+.146*G+ct),"ZXY"),h["forearm"+$].rotation.set(-.047*w-Q*U+.182*ht-1.018*G,yt*.04*w,yt*(.016+.04*G),"XYZ"),h["hand"+$].rotation.set(.084+.052*ht+.121*z,-yt*.138,yt*(.046*w+.139*z*un(5.34*b+B)))}}return R.move=(b,P,U)=>{c.position.y=0,E(b,P,Ji(U/.48))},R.tick=(b,P,U=0,M=43)=>{c.position.y=P?-.19*Ya(un(U)):0,R.blink.value=fn(.101,.009,Ya((b+B)%4.117-3.672)),x=Ji((M-7)/25),E(b,U,P?Ji(M/6):0)},E(0,0,0),{group:a,legs:[new Ie,new Ie],arms:[new Ie,new Ie]}}var Jd=Math.PI,Yd=2*Jd,$i="#183a52",wi="#edf0e6",Fx="#9faeb1",Ki="#dca95d",Zd="#1b2634",Ja=(i,t)=>new wt(i).multiplyScalar(t),Ox=i=>Math.max(0,Math.min(5,Math.floor(Number(i)||0)));function Bx(i,t,e=32){for(let n=0;n+1<t.length;n++)for(let s=0;s<e;s++){let r=(o,a)=>{let[c,h,m,u=0]=t[o],l=(s+a)*Yd/e;return[Math.sin(l)*h,c,Math.cos(l)*m+u]};i.quad(r(n,0),r(n,1),r(n+1,1),r(n+1,0),Ja(t[n][4]||wi,.93+.13*Math.sin((s+.5)*Yd/e)))}}function ji(i,t,e,n,s,r,o){i.quad([t-s/2,e-r/2,n],[t+s/2,e-r/2,n],[t+s/2,e+r/2,n],[t-s/2,e+r/2,n],o)}function $d(i,t,e,n,s=1){ji(i,t,e,n,.19*s,.22*s,Ki),ji(i,t,e,n+.008,.11*s,.133*s,$i),ji(i,t,e+.026*s,n+.014,.055*s,.105*s,wi);for(let r of[-1,1])i.tri([t,e-.09*s,n+.02],[t+r*.19*s,e-.04*s,n+.02],[t+r*.12*s,e-.14*s,n+.02],Ki)}function $a(i,t){i.part("cloth","head"),Bx(i,[[6.008,.51,.53,-.045,$i],[6.115,.535,.552,-.045,$i],[6.165,.57,.58,-.045,wi],[6.33,.655,.66,-.035,wi],[6.48,.64,.65,-.035,Fx],[6.53,.51,.54,-.032,wi],[6.554,.001,.001,-.03]]),i.part("leather","head");let e=(n,s)=>{let r=.51+.27*s;return[Math.sin(n)*r,6.055-.066*s+.019*Math.cos(n),Math.cos(n)*(.53+.43*s)-.038]};for(let n=0;n<18;n++){let s=(n/18-.5)*2.1,r=((n+1)/18-.5)*2.1;i.quad(e(s,0),e(r,0),e(r,1),e(s,1),Ja(Zd,.95+.2*Math.cos(s))),i.quad(e(r,0),e(s,0),e(s,1),e(r,1),Zd)}i.part("metal","head"),$d(i,0,6.25,.58,.84)}function Ka(i,t,e=!1){let n=Ox(t.marineRank),s=t.female?.63:.78;i.part("cloth","chest");for(let o of[-1,1])i.quad([o*.25,4.94,.334],[o*(s+.02),4.82,.295],[o*.53,4.4,.42],[o*.19,4.26,.49],$i),i.tri([o*.26,4.91,.347],[o*.49,4.65,.443],[o*.19,4.26,.495],wi),i.quad([o*.15,4.83,.332],[o*.24,4.91,.35],[o*.18,4.52,.5],[o*.11,4.43,.51],Ki);i.part("cloth","torso");for(let o of[-1,1]){let a=(c,h)=>[o*(.11+h*(.68+.13*c)),3.48-1.05*c+.07*h,-.36-.12*c+.25*(h-.1*Math.sin(Math.PI*c))];for(let c=0;c<10;c++)for(let h=0;h<6;h++){let m=(u,l)=>a((c+u)/10,(h+l)/6);i.quad(m(0,0),m(0,1),m(1,1),m(1,0),c===9||h===5?$i:Ja(wi,.85+.15*Math.sin(h/6*Jd)))}}i.part("metal","chest");for(let o of[-1,1]){for(let c=0;c<4;c++){let h=o*(.28-.018*c),m=4.34-.22*c,u=.48-.023*c;ji(i,h,m,u,.083,.083,Ki)}let a=o*(s-.06);i.quad([a-.2,4.95,-.16],[a+.2,4.95,-.16],[a+.2,4.95,.24],[a-.2,4.95,.24],$i);for(let c=0;c<n+1;c++){let h=-.13+c*.055;i.quad([a-.175,4.961,h],[a+.175,4.961,h],[a+.175,4.961,h+.03],[a-.175,4.961,h+.03],Ki)}}ji(i,.38,4.26,.66,.27,.22,$i);for(let o=0;o<n+1;o++)ji(i,.38,4.175+o*.034,.669,.224,.021,Ki);$d(i,-.43,4.48,.58,.72);let r=Math.min(4,Math.max(0,Math.trunc(Number(t.marineRank)||0)-5));r&&Vx(i,t,r,e)}var kx=["#456a77","#2e596d","#324477","#222941"],zx=["#c1c9b8","#dfb675","#a4b8d5","#e5bf74"];function Vx(i,t,e,n){let s=t.female?.69:.81,r=3.17-.3*e,o=kx[e-1],a=zx[e-1],c=(u,l,f=0)=>{let g=s+.2+(.21+.055*e)*Math.sin(u*.5*Math.PI),_=4.91+(r-4.91)*u+.085*l*l,p=-.29-.83*u-.21*(1-l*l)-(.035+.02*e)*Math.cos(3*Math.PI*l)*Math.sin(u*Math.PI/2);return[l*g,_,p+f]};i.part("cloth",n?"cape":"torso");let h=12,m=12;for(let u=0;u<m;u++)for(let l=0;l<h;l++){let f=u/m,g=(u+1)/m,_=2*l/h-1,p=2*(l+1)/h-1,d=u===m-1||l===0||l===h-1,y=u>=m-1-e?o:wi,v=d?a:Ja(y,.87+.11*Math.cos(l*1.56)),x=c(f,_),R=c(g,_),I=c(g,p),A=c(f,p);i.quad(x,A,I,R,v),i.quad(c(f,_,.05),c(g,_,.05),c(g,p,.05),c(f,p,.05),d?a:o)}i.part("cloth","chest");for(let u of[-1,1])i.quad([u*.15,4.94,.22],[u*(s+.14),4.98,.06],[u*(s+.12),4.95,-.42],[u*.13,5.01,-.37],wi),i.quad([u*.22,4.99,.23],[u*(s+.16),5.01,.071],[u*(s+.16),4.934,.079],[u*.22,4.927,.27],a),i.quad([u*.21,4.79,.41],[u*.54,4.82,.43],[u*.5,4.7,.48],[u*.25,4.69,.49],o);i.part("metal","chest"),ji(i,-.34,4.58,.66,.46,.2,$i);for(let u=0;u<e;u++){let l=-.34+(u-(e-1)/2)*.102,f=4.58,g=.675;i.quad([l,f+.044,g],[l-.036,f,g],[l,f-.044,g],[l+.036,f,g],Ki)}for(let u of[-1,1])ji(i,u*.55,4.72,.55,.15,.15,Ki)}function Kd(){return Fa(i=>Hx({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Hx(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:c}=i,h=Id();Dd(h,i),Ad(h,i);let m=Ud(h,i);Od(h,i),i.marine&&(Ka(h,i),$a(h,i)),Ed(h,i);let u=h.finish(),l=qd(u,Pd(m),i),f=l.group;if(f.userData.trade=a,!t){let g=i.guest?.91+.03*(s%4):n?.735:e?.925:c?.949+.019*(r%3):1.012+.021*(r%4),_=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:c?.928:a==="gardener"?1.14:a==="watch"?1.17:1+.036*(r%5),p=o==="giant"?2.11:o==="dwarf"?.72:1;f.scale.set(_,1,Math.sqrt(_)).multiplyScalar(g*p),f.userData.bones.head.scale.set(1/_**.84,1,1/_**.45).multiplyScalar(n?1.19:1)}return l}var{PI:on,cos:Ge,sin:me,abs:Qh,max:py}=Math,Je=2*on,jd="#e69842",ja="#ffdc89",Qa="#ffefd8",Qd="#5de8db",Gx="#a4bcff",tp="#fd6040",Ps=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ao=(i,t)=>new wt(i).multiplyScalar(t);function ep(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function o(u,l,f,g){let _;for(let p=0;p<=l;p++){let d=p/l,y=[];for(let v=0;v<=u;v++){let x=v/u;if(y.push([f(x,d),g(x,d)]),v&&p){let R=_[v-1],I=_[v],A=y[v],B=y[v-1];i.quad(R[0],I[0],A[0],B[0],[R[1],I[1],A[1],B[1]])}}_=y}}function a([u,l,f],g,_,p=g,d=g,y=7){o(y,4,(v,x)=>[u+g*me(x*on)*me(v*Je),l-p*Ge(x*on),f+d*me(x*on)*Ge(v*Je)],(v,x)=>ao(_,.45+.77*x))}function c(u,l,f,g,_){let p=new W(...l).sub(new W(...u)).normalize(),d=new W(0,0,1).cross(p).normalize(),y=p.clone().cross(d);o(6,1,(v,x)=>{let R=new W(...Ps(u,l,x)),I=f+(g-f)*x;return R.addScaledVector(d,I*Ge(v*Je)).addScaledVector(y,I*me(v*Je)).toArray()},(v,x)=>ao(_,.74+.35*x))}function h(u,l,f,g,_,p=0){let d=Math.atan2(l[1]-u[1],l[0]-u[0]);o(n?2:4,n?5:8,(y,v)=>{let[x,R,I]=Ps(u,l,v),A=y*2-1,B=f*A*(.045+me(v*on)**.76)+p*me(v*on);return[x-B*me(d),R+B*Ge(d),I+.049*me(v*on)-.043*Qh(A)]},(y,v)=>new wt(g).lerp(new wt(_),v*v).multiplyScalar(.72+.37*y+.15*(y===.5)))}let m=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(l,f)=>{let g=Je*l,_=.491+.02*f;return[m*_*me(g),5.956+.1*Ge(g)+.074*f+.021*me(g)**2,(_+.018+.023*Ge(g))*Ge(g)-.019]},(l,f)=>f===.5?ja:jd),a([0,6.039,.531],.079,jd,.103,.033),a([0,6.042,.554],.053,e==="gem"?Qd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)h([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,Gx,Qa,u*.033);r("silk","chest");for(let l=0;l<2;l++){let f=l?7:9;for(let g=0;g<f;g++){let _=g/(f-1),p=[u*(.308+.28*_),4.28+.37*_,-.303-.363*_-.067*l],d=[u*((l?1.489:1.941)-.826*_+.293*me(on*_)),(l?3.551:2.96)+2.227*_,-1.66-.228*_-.158*l];h(p,d,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),a([u*.403,4.542,-.379],.144,ja,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let f=[l*.263,6.137,-.042],g=[l*.523,6.496,-.128],_=[l*.396,6.875,-.168],p=[l*.889,6.593,-.116];r("suede"),c(f,g,.117,.071,"#734236"),c(g,_,.076,.019,"#984c34"),c(g,p,.058,.016,"#995439"),c(g,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[d,y]of[_,p,g].entries()){r();for(let v=-1;v<2;v++){let x=.918+v*1.013+.17*me(2.6*d+s);h(y,[y[0]+l*.261*Ge(x),y[1]+.239*me(x),y[2]+v*.099],.093,"#19604c",u,.039*l)}(d===1||d===2)&&(r("metal"),c(y,[y[0],y[1]-.14,y[2]],.009,.008,ja),a([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=Qh(u),f=.138-.014*l,g=[u*.129,5.994,.107-.063*l],_=[u*.308,6.971-.173*l,.163-.134*l],p=d=>{let y=Ps(g,_,.675);return[y[0]+f*Ge(Je*d/6),y[1]-u*.021*Ge(Je*d/6),y[2]+f*me(Je*d/6)]};for(let d=0;d<6;d++){let y=l===1?["#2574a0",Qd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],v=p(d),x=p(d+1),R=I=>Ps(I,g,.968);i.quad(R(v),R(x),x,v,[y[0],y[0],y[d%2+1],y[1]]),i.tri(v,x,_,[y[1],y[(d+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(_,p,d)=>[p*me(_),d+.039*me(4*_)*p+.097*p*me(_),.929*p*Ge(_)-.054],f=(_,p)=>{let d=on*p*.5;return l(Je*_,.904*me(d),6.058+.531*Ge(d)+.088*me(on*p))},g=n?24:38;o(g,8,f,(_,p)=>ao(u,.789+.32*Ge(p*on)+.069*Ge(9*Je*_))),o(g*2,3,(_,p)=>l(Je*_,.902-.569*p,6.058+.022*me(p*on)+.061*p),(_,p)=>ao(Qa,.61+.173*Ge(g*Je*_)-.22*p)),o(g,2,(_,p)=>l(Je*_,.901+.013*me(p*on),6.056+.052*p),()=>Qa);for(let _=0;_<12;_++){let p=_*.382%1,d=.394+.462*((.62*_+.21)%1),y=.066+.021*Ge(_*5);o(8,1,(v,x)=>{let[R,I,A]=f(p+x*.19*y*me(v*Je),d+x*.888*y*Ge(v*Je));return[R*1.008,I+.021-.009*x,A*1.008]},()=>Qa)}}if(e==="reef"){let u=(l,f,g,_)=>Ps(Ps(l,f,_),Ps(f,g,_),_);for(let l of[-1,1]){let f=(g,_)=>u([l*.361,5.498+.251*g,.024],[l*(.669+.174*g),5.337+.517*g,.057],[l*(.773+.148*g),5.416+.837*g,-.38],_);r(),o(16,5,(g,_)=>f(g,_*(1-.141*Qh(me(4*on*g)))),(g,_)=>new wt(t.skin).lerp(new wt(tp),_).multiplyScalar(.88+.18*Ge(8*on*g))),r("metal");for(let g=0;g<=4;g++)for(let _=0;_<3;_++)c(f(g/4,_/3),f(g/4,(_+1)/3),.017-.004*_,.013-.004*_,ja)}r();for(let l=0;l<5;l++)h([0,6.03,.34-l*.161],[0,6.563+.18*me(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(l,f)=>{let g=.207-.147*f;return[g*Ge(Je*l),3.144+.19*f+.161*me(f*on)+g*me(Je*l),-.166-1.164*f]},(l,f)=>ao(t.skin,.8+.21*me(Je*l))),r("silk","hips");for(let l of[-1,1])h([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,tp,-.156*l)}}var{sin:Ei,cos:co,PI:ec}=Math,tc=2*ec;function np(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let c="#432621",h="#7d4931",m="#b28b56",u="#8c5b36",l="#244649";i.part("leather","chest");let f=(_,p,d,y,v,x,R)=>[_+y*Ei(R),p+v,d+x*co(R)],g=(_,p,d,y)=>{let v=p(0),x=d(0);for(let R=1;R<=_;R++){let I=p(R/_*tc),A=d(R/_*tc);i.quad(v,x,A,I,typeof y=="function"?y(R):y),v=I,x=A}};if(r){let _=(d,y=0)=>v=>f(0,3.34,-.526-.056*d,.316+.115*d+y,d*.873,.212+.046*d+y,v);i.part("suede","chest");let p=t.plain?7:17;for(let d=0;d<p;d++){let y=(v,x)=>R=>_(v,.005*Ei(R*9+ec*d)+x)(R);g(26,y(d/p,0),y((d+.76)/p,.006),d%2?"#916137":"#8a5e3e"),g(26,y((d+.76)/p,.006),y((d+1)/p,-.001),"#7b563d")}for(let d=0;d<11;d++){let y=d*tc/11,v=(x,R)=>_(x,.018)(y+R);i.quad(v(.02,-.035),v(.02,.035),v(.992,.026),v(.992,-.026),"#805032")}for(let d of[0,.07,.88,.955])g(24,_(d,.017),_(d+.052,.021),d===.88?c:m);g(24,_(.995,.023),_(1,-.029),u),g(24,_(.984),()=>[0,4.17,-.59],"#553021"),g(24,_(.006),()=>[0,3.34,-.525],h);for(let d=0;d<16;d++){let y=d*2.4,v=-.647+.176*Ei(y),x=.322*co(y),R=(A,B)=>[x*(.74+A*A*.92)+B*.078*Ei(A*ec),4.18+(.355+.151*Ei(7*d))*A,v-.223*A*A+.074*Math.abs(B)*Ei(A*ec)],I=["#3e6437","#6a7936","#80914c"][d%3];for(let A=0;A<4;A++)for(let B of[-1,1])i.quad(R(A/4,B),R(A/4,0),R((A+1)/4,0),R((A+1)/4,B),B>0?I:new wt(I).multiplyScalar(.66));if(!t.plain&&d%3===1){let[A,B,E]=R(1,0);for(let b=0;b<5;b++){let P=b*tc/5,U=(M,S)=>[A+M*.087*Ei(P+S),B+M*.087*co(P+S),E-M*.041];i.quad(U(0,0),U(.73,-.71),U(1,0),U(.73,.71),d%2?"#d59743":"#e6d4af")}}}}else{let _=(p,d,y,v,x,R)=>{let I=(A,B,E)=>[A*d,v+B*p,x+E*y];for(let A of[-1,1])i.quad(I(A,-1,-1),I(A,-1,1),I(A,1,1),I(A,1,-1),R),i.quad(I(-1,A,-1),I(-1,A,1),I(1,A,1),I(1,A,-1),R),i.quad(I(-1,-1,A),I(-1,1,A),I(1,1,A),I(1,-1,A),R)};_(.452,.45,.225,3.833,-.592,a?l:h),_(.209,.463,.256,4.085,-.592,a?"#214455":c);for(let p of[3.5,3.86,4.18])_(.028,.461,.262,p,-.59,m);for(let p=0;p<(a?3:1);p++){let d=a?.091:.184,y=v=>x=>[v,4.27+d+(p-1)*d*.65+d*co(x),-.547-p*d*1.51+d*Ei(x)];g(12,y(-.531),y(.531),a?"#ffdba0":l);for(let v of[-1,1])g(12,y(v*.531),x=>y(v*.534)(0),m),g(12,y(v*.296),x=>{let[R,I,A]=y(.36*v)(x);return[R,I+.014*co(x),A+.014*Ei(x)]},c)}}}var Wx=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function ip(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],c=new Map,h=new Map,m=0,u="",l=(d,y="")=>{m=Math.max(0,Wx.indexOf(d)),u=y};function f(d,y){let v=y;v.isColor||(c.has(v)||c.set(v,new wt(v)),v=c.get(v));let x=d[0],R=d[1],I=d[2],A=d[3]??0,B=d[4]??0,E=Math.imul(Math.round(x*1e5),73856093)^Math.imul(Math.round(R*1e5),19349663)^Math.imul(Math.round(I*1e5),83492791),b=h.get(E)??-1;for(let U=b;U>=0;U=a[U]){let M=U*3;if(r[U]===m&&o[U]===u&&t[M]===v.r&&t[M+1]===v.g&&t[M+2]===v.b&&s[U*2]===A&&s[U*2+1]===B&&Math.abs(x-i[M])+Math.abs(R-i[M+1])+Math.abs(I-i[M+2])<1e-5)return U}let P=i.length/3;return h.set(E,P),a.push(b),i.push(x,R,I),t.push(v.r,v.g,v.b),s.push(A,B),r.push(m),o.push(u),P}let g=(d,y,v,x)=>{let[R,I,A]=Array.isArray(x)?x:[x,x,x];n.push(f(d,R),f(y,I),f(v,A))},_=(d,y,v,x,R)=>{Array.isArray(R)?(g(d,y,v,R),g(d,v,x,[R[0],R[2],R[3]])):(g(d,y,v,R),g(d,v,x,R))};function p(){let d=new Be;d.setAttribute("position",new Kt(i,3)),d.setAttribute("color",new Kt(t,3)),d.setAttribute("uv",new Kt(s,2)),d.setAttribute("finishId",new Kt(r,1)),d.setIndex(n),d.computeVertexNormals();let y=d.attributes.normal.array;for(let v of h.values())for(let x=v;x>=0;x=a[x]){let R=3*x,I=0,A=0,B=0;for(let b=v;b>=0;b=a[b]){let P=3*b;o[x]!==o[b]||Math.abs(i[R]-i[P])+Math.abs(i[R+1]-i[P+1])+Math.abs(i[R+2]-i[P+2])>2e-5||y[R]*y[P]+y[R+1]*y[P+1]+y[R+2]*y[P+2]<.48||(I+=y[P],A+=y[P+1],B+=y[P+2])}let E=1/(Math.hypot(I,A,B)||1);e[R]=I*E,e[R+1]=A*E,e[R+2]=B*E}return y.set(e),d.userData.bones=o,d}return{part:l,tri:g,quad:_,finish:p}}function sp(i){let t=new lr({side:wn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-3",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`),ka(e,1.15)},t}var{PI:De,cos:Qt,sin:Xt,min:Qi,max:_n,abs:Ae}=Math,Pe=2*De,tu=new Map;function Et(i,t=1){return typeof i=="string"&&(tu.has(i)||tu.set(i,new wt(i)),i=tu.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Ti=(i,t,e)=>i+(t-i)*e,eu=(i,t,e)=>i.map((n,s)=>Ti(n,t[s],e)),nc="#211b1b",_e="#b48b54",ic="#e0bd83",Xx="#dbc99f",Le="#472920",Fe="#694130",Ai="#191a27",qx="#34384f",yr="#596078",Yx="#1d5156",Xn="#915b34",Mr="#291c20",Zx=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function rp(i,t){let e=(z,G,Q)=>"#"+new wt(z).lerp(new wt(G),Q).getHexString(),n=t.marine?"#e2e9e5":t.uniform?e(t.uniform[0],"#23242e",.34):qx,s=t.marine?"#28475e":t.uniform?e(t.uniform[1],"#2a2620",.42):Yx,{hero:r,job:o,female:a,skin:c,seed:h=0,plain:m,kind:u,b:l}=t,f=r||o==="watch",g=o==="trader",_=g&&l.culture==="roma",p=o==="gardener",d=p||o==="artisan"||o==="porter",y=(d||o==="sailor")&&!t.rugged,v=u==="plume"||u==="reef",x=o==="envoy"||o==="scholar",[R,I,A]=r?[n,s,_e]:f?["#414757","#592a29",_e]:p?["#777640","#50432c","#b3a060"]:_?["#33505b","#412735","#c6a96b"]:g?["#264347","#523650","#c3a679"]:Zx[(h+t.i+l.id)%6],B=t.guest?.coat?new wt(t.guest.coat).lerp(new wt(R),.51):R,E=r?36:m?14:26,b=r?20:m?8:14,P=(z="cloth",G="torso")=>i.part(z,G);function U(z,G,Q=0,st=!1,ct=null,dt=0){let H=(T,K,q=0)=>{let[Y,J,rt,pt,,N=0,C=0,X=0]=T,ot=q+C*(.74*Qt(Q*K+1.7*Y)+.32*Qt(3*K-4*Y)+.18*Xt(5*K+.9*Y)),xt=st&&Y<2.87&&N*Xt(K)<0?.88:1;return[N+(J+ot)*Xt(K)*xt,Y+X*Qt(K)+(ct?ct(K,Y):0),pt+(rt+ot)*Qt(K)]},D;for(let T=0;T<z.length;T++){let K=z[T],q=z[T-1],Y=Array.from({length:G},(J,rt)=>{let pt=Pe*rt/G,N=Qt(Q*pt+1.7*K[0]);return{p:H(K,pt),v:1+.067*Qt(pt-.45)+Qi(.24,Ae(K[6]||0)*7)*N}});if(D&&q[4])for(let J=0;J<G;J++){let rt=(J+1)%G,pt=D[J],N=D[rt],C=Y[rt],X=Y[J],ot=q[4],xt=dt&&K[4]?Et(ot).clone().lerp(Et(K[4]),dt):ot;i.quad(pt.p,N.p,C.p,X.p,[Et(ot,.953*pt.v),Et(ot,.953*N.v),Et(xt,C.v),Et(xt,X.v)])}D=Y}return(T,K,q=0)=>{let Y=1;for(;Y<z.length-1&&z[Y][0]<K;)Y++;let J=z[Y-1],rt=z[Y],pt=_n(0,Qi(1,(K-J[0])/(rt[0]-J[0]||1)));return eu(H(J,T,q),H(rt,T,q),pt)}}function M([z,G,Q],st,ct,dt,H,D=8,T=4){let K=(q,Y)=>[z+st*Qt(Y)*Xt(q),G+ct*Xt(Y),Q+dt*Qt(Y)*Qt(q)];for(let q=0;q<T;q++){let Y=De*(q/T-.5),J=Y+De/T,rt=Et(H,.67+.54*q/T);for(let pt=0;pt<D;pt++){let N=Pe*pt/D,C=N+Pe/D;q&&i.tri(K(N,Y),K(C,Y),K(C,J),rt),q<T-1&&i.tri(K(C,J),K(N,J),K(N,Y),rt)}}}function S(z,G,Q){let st=z(0,0),ct=z(0,1);for(let dt=1;dt<=G;dt++){let H=z(dt/G,0),D=z(dt/G,1);i.quad(st,H,D,ct,typeof Q=="function"?Q((dt-.5)/G):Q),st=H,ct=D}}function w(z,G,Q=8){let st=(ct,dt)=>z(G*dt*Xt(ct),G*dt*Qt(ct));for(let ct=0;ct<Q;ct++){let dt=Pe*ct/Q,H=st(dt,ct%2?.67:1);i.tri(st(dt-De/Q,.298),st(dt,0),H,ic),i.tri(H,st(dt,0),st(dt+De/Q,.298),_e)}}let L=a?.609:.753,O=a?.451:.477,F=a?.173:.22;P("skin","neck");let Z=U([[4.74,L*.589,.231,.013,Et(c,.68),0,.012,-.075],[4.93,L*.602,.284,.014,Et(c,.83),0,.011,-.066],[4.987,L*.638,.304,.004,Et(c,.97),0,.005,-.048],[5.042,L*.519,.284,-.003,Et(c,1.02),0,.007,-.033],[5.119,F*1.378,F*1.144,-.028,c,0,.006,-.021],[5.199,F*1.121,F*1.067,-.031,Et(c,.84),0,.007],[5.324,F*1.065,F*1.046,-.027,Et(c,.77),0,.008],[5.397,F*1.043,F,-.018,Et(c,.67)],[5.58,F*.656,F*.81,0]],E,4,!1,(z,G)=>-.036*Qt(z*4)*_n(0,1-Ae(G-4.97)*5));if(y)for(let z of[-1,1]){let G=Q=>Et(c,Q*.46+.54);for(let[Q,st,ct]of[[0,.62,.843],[.62,1,1.09]])S((dt,H)=>Z(z*(.054+.898*dt),4.962+.061*Ti(Q,st,H)-.028*dt*dt,.012*Xt(De*dt)),9,G(ct)),S((dt,H)=>Z(z*(.146+.947*dt+.208*Ti(Q,st,H)),4.991+dt*.341,.01*Xt(De*dt)),9,G(ct+.025))}P(f?"suede":"cloth");let tt=f?Ai:Et(B,.63),nt=U([[2.805,.33,.239,-.03,tt],[3.09,.5,.301,-.01,tt],[3.46,O,.31,-.01,B],[3.651,O+.007,.333,-.02,Et(B,.55),0,.018],[3.743,O+.061,.387,-.017,Et(B,.77),0,.021,.027],[3.815,O+.072,.379,-.004,Et(B,1.15),0,.027,-.013],[3.87,O+.047,.345,.006,Et(B,.73),0,.026,-.019],[3.937,O+.069,.366,.007,B,0,.028,-.017],[4.029,O+.054,.336,.001,Et(B,.85),0,.018,-.026],[4.108,L-.112,.344,.012,B,0,.022,-.041],[4.288,L-.059,.366,.024,Et(B,.877),0,.021,-.002],[4.38,L-.014,.382,.028,B,0,.012,.018],[4.562,L,.406,.031,Et(B,1.134),0,.009],[4.711,L+.015,.386,.011,B,0,.017,.018],[4.86,L-.01,.328,.01,Et(B,.88),0,.007],[4.939,L-.109,.274,-.01,B,0,0,y?-.052:0],[4.972,.477,.279,-.018,B,0,0,y?-.114:0],[4.98,.407,.238,-.018,null,0,0,y?-.114:0]],E,6,!1,(z,G)=>Xt(z*2+G*4.43)*.116*_n(0,1-Ae(G-3.872)*2.3),.849);function at(z,G,Q,st,ct=.015,dt=E){S((H,D)=>z(Pe*H,typeof G=="number"?G+D*Q:G(Pe*H)+D*Q,ct),dt,st)}function yt(z,G,Q){let[st,ct,dt]=z;M([st,ct,dt-.063],G*.944,G*.947,.095,Le,12,5),M(z,G,G,.045,_e,12,5),M([st,ct,dt+.024],G*.834,G*.83,.037,Ai,12,5),w((H,D)=>[st+H,ct+D,dt+.064],G*.815),M([st,ct,dt+.066],G*.233,G*.239,.022,Q)}if(f||g||x)for(let z of[-1,1]){let G=(Q,st,ct=.038)=>{let dt=3.667+Q*1.069,H=.091*_n(0,(Q-.729)/.271)+.107*_n(0,1-9*Q);return nt(z*(st*(.443+.384*Q)+.042+.052*Q),dt,ct+.026*Xt(De*st)-H)};P(f?"leather":"silk");for(let Q=0;Q<6;Q++)S((st,ct)=>G(st,(Q+ct)/6),17,f?Et(z<0?n:R,.81+Xt(Q*.61)*.32):Et(B,.782+Xt(Q*.61)*.28));for(let Q of[.022,.926])S((st,ct)=>G(st,Q+ct*.052,.057),17,f?yr:A);if(!m&&(S((Q,st)=>G(.052+Q*.857,.087+st*.029,.059),15,Q=>Et(f?z>0?_e:yr:Xx,.74+.26*Xt(Q*De))),f&&z===1)){let Q=(st,ct)=>G(.591+.11*st,.268+.552*ct,.078);for(let st=0;st<2;st++)S((ct,dt)=>Q(.076*dt+.74*ct+.182*st,.031+.321*ct),4,Et(yr,.94))}if(f)for(let Q=0;Q<3;Q++){let st=.151+Q*.161;S((ct,dt)=>G(st-.066*Qt(.5*De*ct)+dt*.029,ct,.061),9,Et(Ai,1.14)),S((ct,dt)=>G(st-.066*Qt(.5*De*ct)+.029+dt*.011,ct,.062),9,Et(yr,.759)),m||M(G(st+.006,.885,.068),.013,.015,.011,A,5,3)}}if(y){let z=U([[4.903,.506,.351,.009,Et(I,.71),0,0,-.123],[4.954,.503,.358,.013,I,0,0,-.117],[4.973,.484,.347,.014,A,0,0,-.107],[4.994,.472,.332,.009,Et(I,1.12),0,0,-.101],[5.006,.453,.326,.003,Et(I,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],E,5,!1,(H,D)=>-.027*Qt(H*4)+.013*Qt(H*2)-.089*_n(0,-Qt(H)));at(z,4.936,.012,Fe,.007);let G=(H,D,T=0)=>nt(-1.243+2.136*H+.219*D,3.557+1.244*H+.093*(1-D),.049+.017*Xt(De*D)+T);P("leather");for(let[H,D,T]of[[0,.076,Xn],[.076,.41,Fe],[.41,.924,Fe],[.924,1,Xn]])S((K,q)=>G(K,Ti(H,D,q)),25,T);if(!m)for(let H of[.121,.834])for(let D=0;D<17;D++)S((T,K)=>G(.091+.884/17*(D+T*.593),H+.031*K,.012),1,Et(A,.91));let Q=H=>G(1,H),st=H=>[Q(H),[.535+.166*H,4.946-.05*H,.183],[.491+.158*H,4.976-.034*H,.117],[.476+.152*H,4.989-.028*H,.01],[.449+.154*H,4.964-.026*H,-.131],[.387+.162*H,4.86,-.291],[.308+.142*H,4.52,-.351],[.265+.13*H,4.151,-.51]],ct=st(0),dt=st(1);for(let H=1;H<ct.length;H++)for(let[D,T,K]of[[0,.076,Xn],[.076,.41,Fe],[.41,.924,Fe],[.924,1,Xn]]){let q=(Y,J)=>Y===0?Q(J):eu(ct[Y],dt[Y],J);i.quad(q(H-1,D),q(H,D),q(H,T),q(H-1,T),K)}P("metal");for(let H of[.25,.32,.745,.792])S((D,T)=>G(H+.016*T,-.092+1.184*D,.011),4,_e);if(yt(nt(-.077,4.556,.019),.089,"#478982"),p){let[H,D,T]=G(.827,.5),K=(q,Y,J,rt,pt,N)=>{let C=(X,ot)=>[H+Y*Qt(q)*X-J*Xt(q)*ot,D+Y*Xt(q)*X+J*Qt(q)*ot,T+pt-Y*.38*Qt(q)*X+rt*X+.012*(1-Ae(ot))];for(let X of[-1,1]){let ot=Et(N,X>0?1:.74);i.quad(C(0,0),C(.51,X),C(.85,.6*X),C(.75,0),ot),i.tri(C(.75,0),C(.85,.6*X),C(1,0),ot)}};P("cloth");for(let q of[.298,1.44,3.76,4.73])K(q,.213,.056,.024,.043,"#80a054");for(let q=0;q<6;q++)K(Pe*q/6+.25,.135,.053,.046,.058,"#fff1c3");P("metal"),M([H,D,T+.092],.049,.049,.052,"#e5a52e")}P("leather");for(let H of[-1,1]){let D=(T,K)=>nt(-.077+H*(.023+.44*T+.022*K),4.556+.288*T+.037*T*T,.021);S(D,12,Mr),m||S((T,K)=>nt(-.077+H*(.025+.44*T+.007*K),4.556+.288*T+.037*T*T,.028),12,_e),S((T,K)=>eu(D(1,K),z(H*(.697+.033*K),4.953,.009),T),4,Mr)}}if(f||g||x||t.rugged){P("silk","chest");let z=f&&!r?"#612f36":I,G=U([[4.49,.448,.396,.043,Et(z,.39),0,.016,-.031],[4.567,.543,.554,.032,Et(z,.651),0,.012,-.066],[4.643,.593,.584,.033,Et(z,1.144),0,.018,-.066],[4.696,.616,.541,.032,Et(z,.719),0,.017,-.059],[4.725,.628,.513,.031,Et(z,.53),0,.016,-.057],[4.794,.684,.564,.024,Et(z,.963),0,.014,-.057],[4.856,.731,.557,.024,Et(z,1.14),0,.025,-.052],[4.895,.699,.507,.019,Et(z,.812),0,.015,-.048],[4.934,.664,.459,.012,Et(z,.492),0,.016,-.044],[5.01,.674,.477,.018,Et(z,1.067),0,.013,-.038],[5.078,.578,.451,0,Et(z,1.28),0,.017,-.034],[5.15,.474,.378,0,Et(z,1.061),0,.014,-.023],[5.192,.326,.318,-.009,Et(z,.638),0,.01,-.017],[5.209,.158,.152,-.027,Et(z,.488)]],E,6,!1,(st,ct)=>{let dt=Math.max(0,1-(ct-4.49)*1.31);return Xt(st+.156)*.144*dt+.106*Xt(st)**4*dt+.043*Xt(st*2-ct*4.068)+.026*Qt(st*3-.387)*dt},.89);if(at(G,st=>4.609+.009*Xt(4*st),.019,r?"#437e7e":Et(z,1.49),.011),g){P("leather","chest");for(let st of[4.62,4.827]){let ct=(dt,H,D=0)=>G(dt-.5,st+.079*H+.022*Xt(4*dt),.023+D);S(ct,14,Et(Fe,.86));for(let dt of[.045,.843])S((H,D)=>ct(H,dt+.102*D,.006),14,Xn);P("metal","chest");for(let dt of[-1,1])M(ct(.5+dt*.399,.46,.024),.03,.036,.026,_e);if(!m){for(let dt of[1,-1])S((H,D)=>ct(.5+dt*(.074+.024*D),-.16+H*1.31,.022),5,_e);for(let dt of[-.191,1.08])S((H,D)=>ct(.409+.182*H,dt+D*.116,.022),4,_e)}P("leather","chest")}}else P("metal","chest"),yt(G(-.44,4.669,.031),r?.168:.139,"#6ab5af")}if((r||g)&&!v&&!t.marine){P("cloth","cape");let z=(H,D,T=0)=>[(H-.5)*((r?1.286:1.227)+.186*D)-.044*D,4.956-.126*(2*H-1)**2-D*((r?2.093:.992)-.31*Ae(H-.5)+.103*Xt(H*9))+.396*_n(0,1-Ae(H-.5)*9)*D**7,-.325-(r?.923:.456)*D-(g?.05*Ae(H-.5):0)-.023*D*Xt(H*33+1.74*D)-.063*Xt(D*De)-(.024+.085*D)*Qt(H*De*6+D)-T],G="#ffdc91",Q="#fff1ba",st="#c38b44",ct=t.uniform?e(t.uniform[0],"#ffffff",.05):"#126d71",dt=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let H=0;H<22;H++)for(let D=1;D<dt.length;D++){let T=(Y,J)=>z((H+Y)/22,dt[D-1+J]),K=r?D===9?G:D>9||H===0||H===21?Ai:D===8?s:Et(ct,.594+.665*(D/10)+.243*Qt(.822*H+dt[D])):H===0||H===21?B:D===9?A:D>9?Ai:Et(I,.54+.43*(D/10)+.12*Qt(.822*H)),q=(Y,J)=>Et(K,.953-.127*(D===1)+.185*Qt(.863*(Y+H)+.6*dt[D-1+J]));i.quad(T(0,0),T(0,1),T(1,1),T(1,0),[q(0,0),q(0,1),q(1,1),q(1,0)])}if(r){P("silk","cape");let H=(D,T,K=.018)=>z(.5+D*.722,.439-T*.521,K);for(let[D,T,K]of[[.356,.029,G],[.316,.013,st]])S((q,Y)=>H(Xt(Pe*q)*(D+Y*T),Qt(Pe*q)*(D+Y*T)),56,K);for(let D=0;D<8;D++){let T=D*De/4,K=D%2?.313:.508,q=(Y,J)=>H(K*Y*Xt(T)+Qt(T)*J*.094,K*Y*Qt(T)-Xt(T)*J*.094,.028);for(let Y of[-1,1])S((J,rt)=>q(J,Y*rt*(1-J)),11,Y===1?Q:st)}for(let D=0;D<10;D++){let T=D*Pe/10,K=T+Pe/10,q=Y=>H(.082*Xt(Y),.082*Qt(Y),.047);i.tri(H(0,0,.064),q(T),q(K),D<4?"#7dc2ac":"#214051")}for(let D of[-1,1]){let T=(K,q,Y=.016)=>z(.5+D*(.451-K),q,Y);S((K,q)=>T(q*.011,.091+.84*K),19,st);for(let[K,q]of[[.083,.797],[.189,.854]]){let Y=(J,rt)=>T(K+J,q+rt,.024);i.tri(Y(0,-.094),Y(-.051,0),Y(0,.063),G),i.tri(Y(0,-.094),Y(.051,0),Y(0,.063),st)}}}}P("leather");let $=U([[3.077,.638,.452,-.017,Mr,0,0,-.026],[3.15,.653,.457,-.011,Et(Fe,.81),0,.007,-.018],[3.237,.638,.461,-.009,Fe,0,.012,.037],[3.342,.607,.418,-.01,Le,0,.007,.017],[3.471,O+.078,.398,-.004,Mr,0,.008,.006],[3.564,O+.086,.391,-.009,Fe],[3.663,O+.074,.394,-.018,Le,0,.011,.007],[3.703,O+.062,.381,-.012,Le],[3.761,O-.024,.33,-.021]],E,5,!1,null,.744);at($,z=>3.224-.05*Xt(z),.014,Et(Xn,.923),.017),at($,z=>3.337+.085*Xt(z),.176,Fe,.028);for(let z of[3.352,3.479])at($,G=>z+.085*Xt(G),.012,Xn,.038);P("metal");let ht=(z,G)=>$(z,3.431+G+.081*z,.061);for(let z of[-1,1]){P("leather");for(let G of[.354,1.322])S((Q,st)=>$(z*(G+st*.093),3.266+.297*Q+.063*z,.049),6,G>1?Fe:Le);P("metal"),S((G,Q)=>ht(z*(.237+.056*Q),-.134+G*.268),6,_e),S((G,Q)=>ht((G-.5)*.585,z*(.096+.035*Q)),7,Et(_e,z===1?1.19:.87));for(let G=0;G<3;G++)M(ht(z*(.453+.211*G),0),.024,.026,.02,G===1?Mr:_e,6,4)}if(S((z,G)=>ht(-.24+.282*z,G*.037),4,ic),r||g||d){P("leather");let z=g?1:-1,G=(Q,st,ct=0)=>{let dt=2.944+st*.575+.044*Q**4*(1-st),H=z*(.789+.297*Q+.039*(1-st)),D=ct+.126+.038*Xt(st*De)-.044*Q**4-.039*(.5-st)**2;return[(.663+D)*Xt(H),dt+.041*Q,(.473+D)*Qt(H)+.037]};for(let Q of[-1,1])S((st,ct)=>G(Q,st,-ct*.169),7,Q<0?Le:Fe),S((st,ct)=>G(2*st-1,(1+Q)*.5,-ct*.169),7,Fe);for(let Q=-4;Q<4;Q++){let st=(dt,H)=>G((Q+H)/4,dt),ct=(dt,H,D=0)=>{let T=(Q+H)/4;return G(T,.517+.124*T*T+.489*dt*(1-.251*T*T),.037-.031*dt+D)};S(st,7,Et(Fe,1-.047*Ae(Q+.5))),S(ct,5,Et(Xn,1-.071*Ae(Q+.5))),S((dt,H)=>ct(.069*dt,H,.006),2,Le)}S((Q,st)=>G(1.007,.118+.69*st,.011-Q*.14),6,Et(Le,.91));for(let Q of[-.78,.78])S((st,ct)=>G(Q+ct*.034,.055+st*.564,.012),7,Le);if(!m)for(let Q=0;Q<16;Q++)S((st,ct)=>{let dt=(Q+st*.616)/8-1;return G(dt,.593+.107*dt*dt+.014*ct,.043)},1,Et(A,.893));S((Q,st)=>G((st-.5)*.473,.263+Q*.577,.043),6,Le),S((Q,st)=>G((st-.5)*.421,.257+Q*.133,.053),3,Xn),P("metal"),M(G(0,.43,.056),.044,.049,.033,_e)}for(let z of[-1,1]){let G=z>0?"+":"-",Q="leg"+G,st="arm"+G,ct="hand"+G;P("suede",Q);let dt=y||t.rugged,H=y?"#613a2d":t.draped?"#544352":"#292637",D=dt?.246:.206,T=dt?.277:.226,K=U([[.908,.153,.144,.004,nc,.36*z],[1.117,.162,.181,.009,H,.36*z,.014],[1.301,.171,.185,.03,Et(H,.61),.351*z,.006],[1.363,.198,.242,.051,H,.354*z,.021,.021],[1.435,.198,.227,.055,Et(H,.76),.351*z,.016,-.021],[1.492,D*.944,T,.056,H,.35*z,.022,.013],[1.54,D*.937,T*.818,.087,Et(H,.81),.353*z,.016,.029],[1.637,D,T,.07,Et(H,1.2),.35*z,.018,.022],[1.812,D,T,.055,Et(H,.87),.35*z,.017,-.042],[1.868,D-.009,T,.045,Et(H,.842),.346*z,.016,-.044],[1.935,D+.023,T+.019,.041,H,.347*z,.021,-.054],[1.979,D+.011,T+.025,.041,Et(H,.89),.352*z,.013,-.063],[2.096,D+.027,T+.051,.027,Et(H,1.17),.354*z,.013],[2.356,D+.046,T+.068,-.009,H,.35*z,.017],[2.71,dt?.316:.282,dt?.339:.295,-.012,Et(H,.78),.334*z,.021],[2.917,.264,.307,-.012,Et(H,.62),.299*z,.013],[3.055,.23,.283,-.011,H,.293*z,.007],[3.184,.234,.296,-.009,H,.265*z],[3.259,.13,.179,0,null,.225*z]],b,5,dt,(ft,lt)=>(f?.049:.114)*Xt(ft*z+lt*5)*_n(0,1-Ae(lt-1.884)*2.46),.855);P(r?"suede":"cloth",Q);let q=f?-.693:y?-.884:-.727,Y=g?1.577:f?2.278:y?2.529:x?2.108:2.47,J=(ft,lt,Mt=0)=>{let Lt=Ti(q+.037*lt**2,4.211-.081*lt,ft),Dt=(r?.466:g?.203:.109)*ft+.055*Xt(7*ft+.795*z),Bt=(f||g?.062:.048)*z*Qt(ft*De*1.68),V=Ti(3.291,Y-Dt+Bt+.069*Xt(11*ft+.143*z)-.081*Ae(Xt(8*ft-.913)),lt),ut=K(z*Lt,V,Mt+.076+(y?.082:g?.123:.147)*lt*lt+.022*Xt(ft*32));ut[0]+=z*(.021*lt*lt+.026*Xt(ft*19)*lt),ut[2]+=.031*lt*Xt(ft*28+.3*lt);let j=Qi(1,_n(0,(V-3.077)/.194)),_t=z*(.033+(.619-.107*j)*Xt(ft*De)),Tt=(.443-.098*j)*Qt(ft*De),It=_n(0,Qi(1,(V-2.664)*2.4)),qt=Qi(1,Ae(.5-ft)*2)**3,ae=It+(1-It)*qt*_n(0,Qi(1,(V-2.476)*3.01));return[Ti(ut[0],_t,ae),V,Ti(ut[2],Tt+Math.sign(Tt)*Mt,ae)]},rt=r?22:m?9:16,pt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let ft=0;ft<rt;ft++)for(let lt=1;lt<pt.length;lt++){let Mt=(Bt,V)=>J((ft+Bt)/rt,pt[lt-1+V]),Lt=lt===7?f||g?A:Et(B,.71):lt===8?I:ft<rt*.26&&f?s:ft<rt*.18&&g?I:B,Dt=(Bt,V)=>{let ut=pt[lt-1+V],j=(ft+Bt)/rt*31+1.4*ut;return Et(Lt,.591+.413*Xt(1.73*ut)+.162*Qt(j)+.123*Xt(2.13*j))};i.quad(Mt(0,0),Mt(0,1),Mt(1,1),Mt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(f||g){for(let ft of[.018,.043,.969])S((lt,Mt)=>J(ft+.01*Mt,lt,.022),14,A);if(!m)for(let ft of[.065,.895]){let lt=(Mt,Lt,Dt=.024)=>J(ft+Mt,.748+Lt,Dt);i.tri(lt(0,-.112),lt(.037,0),lt(0,.078),ic),i.tri(lt(0,-.112),lt(-.037,0),lt(0,.078),A)}for(let ft=1;ft<rt;ft++){let lt=ft/rt;i.tri(J(lt-.026,.856,.022),J(lt,.808,.023),J(lt+.026,.856,.022),A)}}let N=f?"#3e2827":y?"#66432e":"#473134",C=y?"#835737":"#704335";P("leather",Q);let X=z*.36,ot=U([[.007,0,0,.129,nc,X],[.005,.162,.318,.134,nc,X+z*.011],[.051,.177,.343,.143,nc,X+z*.012],[.088,.179,.349,.15,Et(N,1.35),X+z*.011],[.117,.175,.345,.146,N,X+z*.011],[.173,.17,.332,.138,N,X+z*.017],[.225,.161,.28,.097,N,X+z*.013],[.252,.16,.241,.062,Et(N,.81),X+z*.006],[.339,.151,.181,.002,N,X,.007,.015],[.411,.176,.194,.006,Et(N,.68),X,.016,.018],[.487,.154,.166,-.013,N,X,.008,.008],[.622,.16,.162,-.026,N,X],[.907,.199,.207,-.021,N,X],[1.08,.212,.219,-.009,Et(N,.82),X],[1.182,.218,.228,.007,N,X],[1.239,.148,.157,.019,null,X]],b,5),xt=y?Xn:Fe,vt=U([[.862,.194,.196,-.018,Le,X],[.893,.234,.231,-.015,Et(xt,.72),X,.009,-.044],[1.003,.266,.257,-.011,xt,X,.013,-.029],[1.114,.239,.251,.012,Et(xt,.86),X,.006,.039],[1.233,.269,.282,.023,xt,X,.018,.036],[1.326,.251,.27,.036,Le,X,.003,.062],[1.343,.146,.139,.019,null,X]],b,5,!1,(ft,lt)=>.102*Xt(ft*z-.48)*(.721+.167*Qt(lt*6.51)));if(at(vt,1.274,.018,y?Fe:_e,.017,b),!y){S((ft,lt)=>ot(-.288+lt*.576,.298+.565*ft,.012),8,Le),S((ft,lt)=>ot((ft-.5)*2.953,.168+.072*Qt((ft-.5)*3.1)+.014*lt,.012),14,Et(Xn,.972));for(let ft=0;ft<4;ft++)for(let lt of[-1,1])S((Mt,Lt)=>ot(lt*(Mt-.5)*1.19,.448+.112*ft+.093*Mt+.029*Lt,.036),7,C),M(ot(lt*.584,.477+.109*ft,.033),.015,.021,.018,_e,5,3)}if(at(vt,ft=>1.068+.054*Xt(ft),.067,Le,.022,b),y)for(let ft=0;ft<4;ft++)at(ot,lt=>.498+ft*.091+.059*Xt(lt+De*ft),.051,C,.019+.009*(ft%2),b);if(at(ot,ft=>.272+.041*Qt(ft-z*.741),.046,Le,.019,b),M(ot(z*1.027,.339,.033),.032,.033,.039,_e),P("metal",Q),M(vt(z*1.19,1.173,.031),.021,.051,.047,_e),f){let ft=(lt,Mt,Lt=0)=>{let Dt=K(1.213*lt,1.324+.524*Mt-.128*(1-Ae(lt))*(1-Mt)-.073*Ae(lt)*Mt,Lt+.038+.046*(1-Ae(lt))-.017*Mt);return Dt[2]=.057+(.32+.031*Xt(Mt*De)+Lt)*(1-.619*Ae(lt)),Dt};for(let lt=-4;lt<4;lt++){S((Mt,Lt)=>ft((lt+Lt)/4,Mt),9,Ae(lt+.5)>3?yr:n);for(let Mt of[.042,.905])S((Lt,Dt)=>ft((lt+Dt)/4,Mt+.052*Lt,.013),2,_e)}for(let lt of[-1,1])i.tri(ft(lt*.263,.631,.022),ft(0,.881,.022),ft(0,.431,.022),lt<0?A:ic),M(ft(lt*.777,.511,.02),.018,.021,.016,_e,6,4)}let Rt=y?c:g?B:f?Et(n,.76):I,bt=d&&y?null:Rt;P(y?"skin":"cloth",st);let At=U([[3.612,.143,.153,.012,Rt,z*1.003],[3.756,.174,.173,-.024,Rt,z*.973],[3.842,.166,.189,-.068,Rt,z*.955],[3.946,.169,.159,-.041,Rt,z*.947,.009],[4.059,y?.209:.184,y?.223:.21,-.019,Rt,z*.917,.009],[4.247,y?.229:.22,y?.254:.242,-.015,Rt,z*.889,.009],[4.389,.207,.218,-.033,Rt,z*.849,.008],[4.542,.249,.262,-.029,bt,z*.821],[4.702,.277,.292,-.013,bt,z*.787],[4.816,.244,.257,-.01,bt,z*.753],[4.896,.156,.171,-.03,bt,z*.707],[4.91,.04,.034,-.02,null,z*.674]],b,5);if(d||!y){P("cloth",st);let ft=y?4.344:3.892,lt=g?I:B,Mt=[[0,.008,I],[.031,.054,A],[.074,.067,lt],[.153,.079,lt],[.173,.026,Et(lt,.61)],[.224,.054,lt],[.316,.036,lt],[.407,.047,lt],[.485,.051,lt],[.536,.045,lt],[.571,.028,lt]];for(let Lt=1;Lt<Mt.length;Lt++)S((Dt,Bt)=>{let[V,ut]=Mt[Lt-1+Bt],j=_n(0,-Xt(Dt*Pe)*z),_t=ut*(.95-.61*j)+.01*Xt(18*Dt);return At(Dt*Pe,Qi(4.902,ft+V*(y?1.018:1)+.036*Qt(Pe*Dt)+.042*Xt(Dt*Pe*z+7*V)),_t)},b,Mt[Lt-1][2]);if(y){let Lt=Dt=>At(Dt*Pe,Qi(4.902,ft+.581278+.036*Qt(Pe*Dt)+.042*Xt(Dt*Pe*z+3.997)),.028*(.95-.61*_n(0,-Xt(Pe*Dt)*z))+.01*Xt(18*Dt));S((Dt,Bt)=>Bt?[z*.641,4.954,-.019]:Lt(Dt),b,B)}}if(f||g){let ft=g?.342:z===1?.354:.319,lt=g?4.247:z===1?4.351:4.503,Mt=g?5.019:z===1?5.054:5.012;P(g?"silk":"suede",g?st:"pauldron"+G);let Lt=g?I:Ai,Dt=U([[lt-.03,.224,.257,-.022,Ai,z*.856,.008,.047],[lt,ft+.051,ft+.054,-.023,Lt,z*.857,.009,.042],[lt+.066,ft+.038,ft+.045,-.02,A,z*.858,.009,.041],[lt+.104,ft+.029,ft+.037,-.02,Lt,z*.833,.009,.032],[Mt-.249,ft+.056,ft+.051,-.017,Et(Lt,1.19),z*.782,.006,.036],[Mt-.129,ft,ft+.018,-.022,g?I:n,z*.726,.014,.026],[Mt-.056,ft*.887,ft*.731,-.014,Lt,z*.653,.016,.013],[Mt,.238,.226,-.01,Lt,z*.588],[Mt-.032,.008,.006,-.013,null,z*.558]],b,6,!1,(Bt,V)=>((g?.143:.102)*Qt(Bt+z*1.02)+.04*Qt(Bt*2-z*.35))*_n(0,1-(V-lt)*1.811));if(g){at(Dt,lt+.152,.03,A,.02,b);for(let Bt=0;Bt<b;Bt++){let V=Pe*Bt/b,ut=(j,_t)=>Dt(V+Pe*j/b,lt+_t,.03);i.tri(ut(-.357,.167),ut(0,.229),ut(.357,.167),A)}}else{P("suede","pauldron"+G);let Bt=(V,ut,j=0)=>{let _t=2*V-1;return Dt(z*(1.143+1.596*_t),Ti(lt+.159+.112*Ae(_t),Mt-.074-.086*_t*_t,ut),.048+j+.048*(1-Ae(_t)))};for(let V of[0,1])S((ut,j)=>Bt(ut,V,-.113*j),18,V?Ai:Le),S((ut,j)=>Bt(V,ut,-.061*j),4,Ai);for(let V=0;V<5;V++)S((ut,j)=>Bt(ut,(V+j)/5),18,Et(n,.743+V*.109));if(S((V,ut)=>Bt(V,.822+.146*ut,.006),18,Et(yr,1.25)),P("metal","pauldron"+G),S((V,ut)=>Bt(V,.09*ut,.013),18,Et(A,.752)),m||S((V,ut)=>Bt(V,.753+.026*ut,.012),18,Et(_e,.795)),r&&z===1)for(let V=0;V<3;V++){let ut=.246+.064*V,j=(_t,Tt)=>Bt(ut+.029*_t,.37+Tt*.137,.014);i.tri(j(-1,0),j(0,1),j(0,-1),A),i.tri(j(1,0),j(0,1),j(0,-1),_e)}for(let V=0;V<3;V++)M(Dt((.181+.766*V)*z,lt+.109,.011),.028,.031,.026,_e,6,3)}}let Ut=f?Le:c;P("leather",st);let St=U([[2.996,.117,.148,.126,Mr,z*1.035],[3.052,.136,.159,.107,Fe,z*1.036],[3.191,.156,.163,.089,N,z*1.033,.012,.011],[3.257,.159,.164,.061,Fe,z*1.031,.01,-.013],[3.432,.19,.198,.033,N,z*1.012,.006,.023],[3.569,.21,.209,.013,Fe,z*.995,.012,.052],[3.662,.209,.213,-.007,Le,z*.992,.003,.041],[3.713,.148,.136,-.01,null,z*.99]],b,5);if(r||g){P("suede",st);let ft=(lt,Mt,Lt=0)=>St(lt+z*.56,3.157+.437*Mt+.064*Ae(lt),.028+.036*(1-Ae(lt))+Lt);for(let lt=-3;lt<3;lt++)S((Mt,Lt)=>ft((lt+Lt)*.269,Mt),5,Et(r?n:I,1-.15*Ae(lt+.5)));for(let lt of[.051,.873])S((Mt,Lt)=>ft((Mt-.5)*1.611,lt+.032*Lt,.019),6,A);for(let lt of[-1,1])i.tri(ft(lt*.376,.463,.019),ft(0,.678,.02),ft(0,.183,.014),lt===1?A:_e);P("leather",st)}for(let ft of[3.098,3.503])at(St,lt=>ft+.062*Qt(lt),.074,y?Fe:Le,.023,b);for(let ft=0;ft<3;ft++)M(St(1.247*z,3.178+ft*.171,.014),.024,.028,.028,_e,6,3);let Pt=f;P(Pt?"leather":"skin",ct),U([[2.704,.071,.127,.16,Ut,z*1.035],[2.779,.096,.17,.158,Ut,z*1.055],[2.904,.099,.167,.147,Ut,z*1.055],[2.999,.1,.133,.13,Ut,z*1.041],[3.073,.099,.123,.121,null,z*1.035]],r?10:7),r&&M([z*1.138,2.869,.134],.022,.066,.073,_e,8,3),P(!Pt||r?"skin":"leather","fingers"+G);for(let ft=0;ft<4;ft++){let lt=.274-.079*ft,Mt=2.473+.029*Ae(ft-1)+.023*(ft===3),Lt=r?c:Pt?Le:c;U([[Mt,.007,.008,lt+.014,Lt,z*.928],[Mt+.031,.029,.03,lt+.014,Lt,z*.946],[Mt+.101,.032,.034,lt+.014,Et(Lt,.87),z*1.009],[2.717,.04,.04,lt,Pt?Le:Lt,z*1.048],[2.775,.029,.031,lt-.005,null,z*1.049]],r?7:5)}P(Pt?"leather":"skin",ct),U([[2.636,.01,.012,.309,Ut,z*.922],[2.729,.045,.043,.322,Ut,z*.935],[2.824,.057,.051,.302,Ut,z*.973],[2.936,.051,.065,.231,null,z*1.033]],r?8:6)}}var{sin:br,cos:sc,PI:rc,pow:Jx,abs:lo,exp:op,sqrt:wy,min:$x,max:ap}=Math,qn=(i,t,e)=>new wt(i).lerp(new wt(t),e);function nu(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:o}=i,a=!e&&!r,c=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),h=a&&(t||o||n!=="gardener"&&s%4===2),m=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,l=e?157:t?155:152+(s%4-2)*3;return{square:a,width:c,beard:h,hood:m,side:u,eye:l}}function Kx(i,t){let{skin:e,hair:n,iris:s,female:r,youth:o,elder:a,hero:c,seed:h}=i,{beard:m,hood:u,eye:l}=t,f=document.createElement("canvas"),g=c?768:i.plain?192:448;f.width=g,f.height=g*2;let _=f.getContext("2d"),p=(w,L,O)=>"#"+qn(w,L,O).getHexString(),d=(w,L)=>"#"+new wt(w).multiplyScalar(L).getHexString(),y=p(e,"#fff0c9",.26),v=p(e,"#ffe8bd",.17),x=p(e,"#a73d31",.54),R=d(p(e,"#662e39",.51),.59),I=p(e,"#b14b3e",.37),A=d(p(R,"#281824",.57),.59),B=p("#190f19",n,.043),E=d(p("#26161a",n,a?.45:.36),.59),b=(w,L,O=1)=>{_.globalAlpha=O,_.fillStyle=w,_.fill(new Path2D(L)),_.globalAlpha=1},P=(w,L,O,F,Z,tt=1)=>{_.fillStyle=w,_.globalAlpha=tt,_.beginPath(),_.ellipse(L,O,F,Z,0,0,2*rc),_.fill(),_.globalAlpha=1};function U(w,L,O,F,Z,tt=1,nt=0){_.save(),_.translate(L,O),_.rotate(nt),_.scale(F,Z);let at=_.createRadialGradient(0,0,0,0,0,1);at.addColorStop(0,w),at.addColorStop(1,w+"00"),_.fillStyle=at,_.globalAlpha=tt,_.fillRect(-1,-1,2,2),_.restore()}function M(w,L,...O){let F=_.createLinearGradient(0,w,0,L);return O.forEach((Z,tt)=>F.addColorStop(tt/(O.length-1),Z)),F}for(let w of[0,1]){_.setTransform(g/1e3,0,0,g/1e3,g*.5,w*g),_.fillStyle=M(93,995,R,e,e,I,e,d(e,.66)),_.fillRect(-500,0,1e3,1e3),U(v,-10,380,306,218,.61),U(R,0,269,399,138,u?.76:.25);for(let O of[-1,1]){let Z=function(){return M(-24,30,p(E,n,.21),E,B)};if(_.save(),_.scale(O,1),b(R,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),b(y,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),b(x,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),U(x,226,645,163,106,.32,-.28),U(v,242,605,83,49,.461,-.25),U(R,180,521,147,95,.72,-.19),U(A,119,505,91,72,.57,-.37),b(R,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),b(v,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),b(R,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),b(x,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),U(A,124,800,16,9,.31),_.save(),_.translate(l,520+(a?7:0)),_.scale(r?1.02:1,o?1.24:r?1.16:a?.81:1),_.rotate(r?-.112:c?-.084:.037*br(h*12)),b(A,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),w)b(B,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),b(p(I,v,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let tt="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";_.save(),_.clip(new Path2D(tt)),_.fillStyle=M(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),_.fillRect(-102,-50,204,100),_.translate(-4,c?-2:3),P("#201724",0,0,35,39),P(M(-32,33,"#120f1e","#15121a",s,p(s,"#f2ca78",.56)),0,0,29,33),P("#120e17",0,-2,16,20);for(let nt=0;nt<8;nt++)P("#ffe8ad",21*sc(.5+nt*.31),26*br(.5+nt*.31),1.1,2.1,.31);P("#fff5d7",-11*O,-7,5.7,5.7),P("#ffe8b3",13*O,9,2,2,.73),_.restore(),b(B,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),b(A,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}b(R,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),b(y,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(a||!r&&h%3===0)&&b(R,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),_.restore();let F=r?.045:c?-.112:i.job==="gardener"?.076:.052;_.translate(149,c?r?439:453:r?437:438+(O===1?9:-3)),_.rotate(F+(c?.032*O:.073*O)),_.scale(r?.907:.98,r?.64:c?1:.96),b(Z(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),b(E,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),_.restore()}U(v,-7,598,29,101,.67),b(I,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),b(R,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),b(A,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),U("#ffe4b1",-15,659,38,12,.67),b(R,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),_.save(),_.translate(0,793),_.scale(r?.8:m?1:.92,1),_.rotate(c?-.039:r?-.016:.018);let L=p(x,"#762838",r?.55:.32);if(b(L,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),b(p(L,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(b("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),U(A,132,-12,21,9,.37,-.35),U(A,-128,-5,18,9,.37,.62)):b("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),U("#ffce9e",-8,21,59,7,.59),_.restore(),U(A,0,850,98,21,.57),U(v,-9,908,126,66,.57),m||!r&&!o){b(E,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",m?.83:c?.23:.097);for(let F=0;F<475;F++){let Z=333*br(491.14*F),tt=696+292*lo(sc(38.63*F+h));tt>878-.42*lo(Z)&&lo(Z)<288&&P(A,Z,tt,1.2,3.7,.26)}}if(r){for(let O=0;O<19;O++){let F=(141+92*sc(O*114))*(O%2?1:-1),Z=638+br(O*24.4)*23;P(R,F,Z,3.1,2.8,.33)}c&&P(A,-173,730,6.2,6.1,.73)}c&&(b(R,"M-203 367 L-164 486 L-173 487Z",.84),b(v,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let S=new Wi(f);return S.colorSpace=Oe,S.anisotropy=4,S}function cp(i,t){let e=nu(t),{width:n,square:s,eye:r}=e,o=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],a={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},c=([u,l,f,g,_],p)=>{let d=rc*(2*p-1),y=Math.sign(d)*rc*Jx(lo(d)/rc,1.38),v=$x(1,ap(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&a[u]&&([l,f,g]=a[u]);let x=l*(1+v*(s?e.beard?.021:.029:t.hero?-.222:-.265))*br(y)*n,R=lo(x),I=6.225-915e-6*u+(s?0:.062*v**1.19),A=sc(y),E=(f+g)*.5+(f-g)*A*.5;if(A>0){let b=(U,M,S,w)=>op(-(((R-U)/S)**2+((u-M)/w)**2)),P=1-op(-((A/.47)**2));E+=P*(s?42:26)*br(y)**2,E+=_*(s?t.job==="gardener"?.76:1:.684)*ap(0,1-(R/(u<648?58:t.job==="gardener"?91:72))**1.42),E+=(s?34:23)*b(61,685,20,24)-14*b(45,697,16,10),E+=(s?23:11)*b(r,450,104,34)-29*b(r,515,101,53),E+=19*b(r,522,69,26)+14*b(226,586,112,81)-8*b(219,733,69,130),E+=(s?13:9)*b(26,771,92,37)+11*b(28,811,86,18),E-=6*b(36,795,93,9),E+=12*b(0,914,101,53)-8*b(0,851,81,24)}return[x*915e-6,I,E*915e-6,.5+(A>0?x:x<0?-449:449)*.001,1-u*.001]},h=t.hero?80:t.plain?28:52;i.part("face","head");let m;for(let u of o){let l=Array.from({length:h+1},(f,g)=>c(u,g/h));if(m)for(let f=0;f<h;f++)i.quad(m[f],l[f],l[f+1],m[f+1],"#ffffff");m=l}return Kx(t,e)}var{PI:$e,sin:Wt,cos:se,abs:Yn,sqrt:jx,max:Ci,min:iu}=Math,xe=2*$e,Sr="#c08a4a",lp="#f3d594";function xn(i,t){return new wt(i).multiplyScalar(t)}function su(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function hp(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,job:c,east:h}=t,{width:m,side:u,beard:l,hood:f}=nu(t),g=f&&r,_=g?"#c3b7a7":o?"#958c83":e?t.uniform?qn(s,"#46201b",.14):r?"#54242c":"#753824":qn(s,"#46201b",.26),p=qn(_,"#140f1c",g?.34:.45),d=qn(_,g?"#fff5ea":e?t.uniform?qn(s,"#ffd9a8",.55):r?"#b36140":"#e89250":"#bb794f",g?.82:e?.389:.224),y=U=>i.part(U,"head");function v(U,M,S,w){let L;for(let O=0;O<=M;O++){let F=O/M,Z=[];for(let tt=0;tt<=U;tt++){let nt=tt/U;if(Z.push([S(nt,F),w(nt,F)]),L&&tt){let at=[L[tt-1],L[tt],Z[tt],Z[tt-1]];i.quad(...at.map(yt=>yt[0]),at.map(yt=>yt[1]))}}L=Z}}let x=(U,M,S,w,L,O,F,Z=12,tt=7)=>v(Z,tt,(nt,at)=>[U+w*Wt($e*at)*Wt(xe*nt),M-L*se($e*at),S+O*Wt($e*at)*se(xe*nt)],(nt,at)=>xn(F,.55+.65*at));function R(U,M,S,w=10,L=5){let O,F;for(let Z=0;Z<=w;Z++){let tt=Z/w,nt=new W(...U(tt)),at=typeof M=="function"?M(tt):M,yt=new W(...U(tt+1e-4)).sub(new W(...U(tt-1e-4))).normalize();F||(F=Yn(yt.y)<.93?new W(0,1,0):new W(1,0,0));let $=yt.clone().cross(F).normalize();F=$.clone().cross(yt).normalize();let ht=Array.from({length:L},(z,G)=>nt.clone().addScaledVector($,at*se(G*xe/L)).addScaledVector(F,at*Wt(G*xe/L)).toArray());if(O)for(let z=0;z<L;z++){let G=(z+1)%L;i.quad(O[z],ht[z],ht[G],O[G],S)}O=ht}}let I=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],A=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],B=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function E(U,M,S,w,L,O,F=p,Z=.54,tt=0,nt=0){let at=st=>su(U,M,S,w,st),yt=t.plain||L<.036?B:nt&&e?I:A,$=yt.length,ht=t.plain?4:nt?e?11:8:L<.04?5:e?8:6,z=[],G=new W(...O).normalize(),Q=null;for(let st=0;st<=ht;st++){let ct=st/ht,dt=new W(...at(ct+1e-4)).sub(new W(...at(ct-1e-4))).normalize(),H=G.clone().cross(dt).normalize();Q&&(Q.dot(H)<0&&H.negate(),H.lerp(Q,.58).addScaledVector(dt,-.58*Q.dot(dt)).normalize()),Q=H;let D=H.clone().applyAxisAngle(dt,tt*(ct-.31)),T=dt.clone().cross(D).normalize(),K=L*(.36+.867*Wt($e*(.174+.826*ct)))*(1-ct**2.04)*iu(1,.17+5*ct);z.push([new W(...at(ct)),D,T,K])}v($,ht,(st,ct)=>{let[dt,H,D,T]=z[Math.round(ct*ht)],[K,q]=yt[Math.round(st*$)%$];return dt.clone().addScaledVector(H,T*K).addScaledVector(D,T*Z*q).toArray()},(st,ct)=>{let[dt,H,D]=yt[Math.round(st*$)%$],T=Ci(0,H),K=Ci(0,1-Yn((ct-.36-.12*dt+.046*Wt(U[1]*57))*4.1)),q=Yn(dt+.28)<.2?.21:.035,Y=T*(q+K*K*.28)*(nt?1:.49);return xn(qn(F,d,Y),D*(.58+.644*Wt($e*(.086+.91*ct))))})}for(let U of[-1,1]){y("skin");let M=U*.327*m;if(x(M,5.697,-.012,.062,.114,.068,qn(n,"#993d2c",.19),9,5),x(M+U*.023,5.708,.03,.032,.071,.025,qn(n,"#6f2827",.53),7,5),R(S=>[M+U*(.015+.026*Wt(S*$e)),5.782-.117*S,.042+.013*se(S*$e)],S=>.015*(1-.6*S),n,6,4),e&&U===-1||r&&!f||c==="sailor"){y("metal");let S=M+U*.017;x(S,5.613,.028,.02,.021,.026,lp,7,4),R(w=>[S+.033*se(w*xe),5.565+.052*Wt(w*xe),.028+.023*se(w*xe)],.008,Sr,12,4),e&&x(S,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}y("hair");let b=(U,M)=>{let S=U*xe,w=se(S),L=1.671-.71*w+.103*Ci(0,1-Yn(w)*2)+.031*Wt(5*S),O=M*L,F=.48+.55*Ci(0,-w),Z=.5+.5*se(S*17+2.3*M+Wt(7*S+M*5)),tt=.5+.5*Wt($e*iu(1,M*1.32)),nt=f?0:(.031*Z+.022)*tt*F*Ci(0,1-Yn(M-.54)*3.12);return[(.364*m+nt)*Wt(S)*Wt(O),5.771+(.517+nt)*se(O),-.037+(.471+nt)*se(S)*Wt(O)]};v(e?48:t.plain||f?22:36,10,b,(U,M)=>xn(p,(1.31-.41*M+.143*Wt(xe*17*U+M*3.1))*(.95+.19*se(xe*U))));let P=c==="gardener"||!e&&(h||a%5===0);if(!f&&!(e&&r)){for(let M of[-1,1]){E([M*.265,6.039,.198],[M*.353,5.957,.146],[M*.347,5.765,.148],[M*.289,5.664,.178],.078,[M,0,.47],p,.45,-M*.49),E([M*.257,5.982,.211],[M*.346,5.892,.203],[M*.316,5.831,.178],[M*.303,5.732,.217],.036,[M,0,.47],_,.58,-M*.38);for(let S=0;S<3;S++){let w=5.94+S*.077;E([M*(.267-S*.038),w+.01,.212],[M*.458,w+.079,.047],[M*.399,w+.021,-.218],[M*(.215-S*.065),w-.182,-.379],.088,[M,.23,0],S===2?_:p,.49,.39*M,S===2)}for(let S=0;S<4;S++){let w=.134+S*.286,L=Wt(w),O=se(w),F=M*L,Z=.037*Wt(13*w+M),tt=.043*se(17*w-M);e?(E([F*.327,5.757,-.396*O],[F*.434,5.604,-.519*O],[F*.264+tt,5.481,-.376*O],[F*.266-.039,5.366+.035*S+Z,-.286*O],.083,[F,0,-O],p,.328,.525*M),E([F*.244,6.172,-.231*O],[F*.457+tt,6.015,-.548*O],[F*.446,5.793+Z,-.578*O],[F*.291+.067,5.654+.025*S+Z,-.41*O],.117,[F,.248,-O],p,.52,.671*M)):E([F*.259,6.093,-.228*O],[F*.478+tt,5.918,-.638*O],[F*.406,5.606,-.518*O],[F*.261+.054,5.391+.039*S+Z,-.313*O],.119,[F,.113,-O],p,.478,.596*M,S%2===1)}E([M*.237,6.017,.233],[M*.323,6.027,.251],[M*.406,5.873,.111],[M*.37,5.864,-.12],.069,[M,.153,.619],p,.539,M*.634),e&&E([M*.176,6.067,.216],[M*.221,6.129,.374],[M*.336,5.962,.168],[M*.393,5.936,.05],.089,[M,.153,.613],p,.524,M*.646)}let U=(M,S,w,L,O,F=.55,Z=_,tt=.21,nt=[0,.65,1])=>E(...[M,S,w,L].map(([at,yt,$])=>[u*at,yt,$]),O,[u*nt[0],nt[1],nt[2]],Z,F,u*tt,1);if(P){for(let M=-2;M<=2;M++){let S=M*.124,w=.04*M*M-.022*M;E([S,6.018-w*.32,.219-.027*M*M],[S*1.081-.084,6.395-w,.256],[S+.062,6.346-w*.74,-.322],[S*.22,6.072,-.458],.124,[S,1,.16],M===1?p:_,.62,-S*.76,1)}U([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,p,-.38),U([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,_,-.36),U([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,_,-.42),U([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,p,-.57),U([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,_,.32),t.plain||U([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,_,-.45)}else{x(0,6.099,-.026,.359,.219,.377,p,14,7);for(let M of[-1,1]){let S=M*u;for(let w=0;w<3;w++){let L=w/2;E([S*(.288-.156*L),5.983+.143*L,.141],[S*(.437-.172*L),6.175+.153*L,-.039],[S*(.363-.14*L),6.012+.23*L,-.359],[S*(.167-.163*L),5.817+.092*L,-.491],.131,[S*(1-L),.41+L,-.48],w===1?_:p,.619,-S*.55,w===1)}E([S*.253,6.125,-.194],[S*.201,6.082,-.482],[S*.006,5.912,-.549],[-S*.149,5.738,-.492],.126,[S*.59,.21,-1],p,.49,-S*.55,1)}U([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,_,.79,[0,1,-.16]),U([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,p,.56,[-1,.682,.216]),U([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,p,.68,[0,1,.2]),U([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,_,-.32,[0,1,.39]),U([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,_,-.31),U([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,p,-.24),U([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,_,-.37),U([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,p,-.37),U([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,_,-.51),U([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,p,-.25,[.823,.84,.44]),U([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,_,-.25,[.54,.421,1]),U([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,p,.5),t.plain||(U([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,_,.31),U([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,_,-.42,[-1,.7,.4]),U([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,_,.12),U([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,_,-.23,[1,.52,.4]))}if(P||r){x(0,6.056,-.469,.166,.173,.148,p);for(let M=0;M<4;M++){let S=M*$e*.5+.219,w=(L,O,F)=>[L*se(S)-O*Wt(S),6.049+L*Wt(S)+O*se(S),-.46+F];E(w(-.131,-.086,.073),w(-.22,.196,.024),w(.108,.239,-.186),w(.135,-.065,-.097),.11,[-Wt(S),se(S),-1],_,.66,.424,1)}y("metal"),R(M=>[.177*se(M*xe),6.029+.149*Wt(M*xe),-.389+.063*Wt(M*xe)],.021,Sr,16,5),y("hair")}}if(e&&!r&&!t.marine&&!t.headwear){y("silk");let U=(M,S)=>{let w=xe*M,L=se(w),O=Wt(w),F=.382+.015*Wt($e*S)+.005*Wt(2*xe*S+.9*O);return[F*O,5.796+.134*L+.093*S+.036*O-.018*Wt(S*$e+w*2),-.045+(F+.088)*L]};v(50,7,U,(M,S)=>xn("#992834",.73+.29*Wt(S*xe*1.8+3*Wt(8*M))+.19*S)),R(M=>U(M,.13),.004,"#c46d48",56,4),x(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let M=0;M<2;M++){let S=w=>su([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*M,5.41+.416*M,-.61],[.468+.18*M,5.212+.309*M,-.48-.19*M],w);v(5,10,(w,L)=>{let[O,F,Z]=S(L),tt=w-.5;return[O+.105*tt,F+tt*.123*(M?-1:.33)+.086*tt*tt*L,Z+tt*.096+.019*Wt(xe*w+L)]},(w,L)=>xn(M?"#862331":"#a62b32",.81+.29*se(w*xe+L*5)))}y("metal"),R(M=>[.268+.059*Wt(M*xe),5.692+.047*se(M*xe),-.466+.036*Wt(M*xe)],.013,Sr,17,5),y("hair")}if(e&&r&&!t.marine){let U="#222435",M="#4b3025",S="#802336";for(let w of[-1,1])E([.197*w,5.978,.226],[.359*w,5.819,.221],[w*.222,5.639,.254],[w*.331,5.367,.319],.07,[w,.21,.65],_,.621,.588*w,1),E([.231*w,5.951,.224],[.37*w,5.819,.196],[w*.251,5.558,.234],[w*.222,5.484,.352],.03,[w,.21,.65],p,.539,.318*w),E([.259*w,5.972,-.117],[.416*w,5.745,-.219],[.304*w,5.446,-.107],[.407*w,5.196,-.201],.141,[w,0,0],_,.55,.73*w,1),E([.221*w,5.95,-.184],[.482*w,5.688,-.312],[.29*w,5.388,-.361],[.474*w,5.256,-.408],.135,[w,0,-.6],p,.54,.554*w,1),E([.243*w,5.928,-.125],[.433*w,5.692,-.124],[.289*w,5.442,-.01],[.366*w,5.241,-.098],.078,[w,.093,.368],_,.58,.627*w,1),E([.294*w,5.815,-.134],[.439*w,5.652,-.241],[.359*w,5.376,-.129],[.471*w,5.277,-.207],.069,[w,0,.077],_,.54,.679*w,1);for(let w=-3;w<=3;w++){let L=.356*w,O=Wt(L),F=se(L),Z=.12*Wt(17*L);E([.337*O,5.993,-.351*F],[.389*O+Z,5.73,-.617*F],[.419*O+.12-Z,5.448,-.536*F],[.356*O+.084-Z,5.204+.068*Wt(19*L),-.381*F],.131,[O,0,-F],w%2?p:_,.571,.593,1),w%2&&E([O*.325,5.761,-.297*F],[O*.445+.13,5.628,-.627*F],[O*.462+.103,5.431,-.533*F],[O*.412-.065,5.247,-.53*F],.058,[O,0,-F],_,.607,.8,1)}if(E([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],_,.53,-.47,1),E([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],p,.66,-.27),!t.headwear){y("silk");let w=(nt,at,yt)=>{let $=xe*nt,ht=Wt($),z=se($);return[ht*at,5.965+.052*ht+.025*z+yt,-.044+z*(at+.061)]};v(48,7,(nt,at)=>w(nt,.371+.018*Wt($e*at),-.049+.19*at+.014*Wt(at*$e+xe*nt)),(nt,at)=>xn(S,.98+.26*Wt(nt*9.4+at*12))),v(48,10,(nt,at)=>{let yt=jx(1-at*at),$=nt*xe;return[.393*yt*Wt($),6.017+.369*at+yt*(.052*Wt($)+.025*se($)),-.044+.454*yt*se($)]},(nt,at)=>xn(U,.61+.77*at));let L=(nt,at)=>{let yt=nt*xe,$=.5+.5*se(yt*3-.19),ht=.354+.355*at+.112*at*(1-$)-.23*at*at*$;return w(nt,ht,.072-.181*at+.151*at*at+.343*at**2.54*$)};y("leather"),v(72,12,L,(nt,at)=>xn(U,.64+.52*at+.22*se(nt*19))),R(nt=>L(nt,1),.025,M,84,7),y("silk"),R(nt=>L(nt,.998),.019,"#b98652",84,6),R(nt=>L(nt,.91),.006,Sr,84,5),y("metal");let[O,F,Z]=L(.012,.814);x(O,F,Z+.012,.089,.098,.026,Sr,10,5),x(O,F,Z+.035,.067,.071,.018,"#163b48",10,5);for(let nt=0;nt<8;nt++){let at=($,ht,z)=>[O+ht*Wt($),F+ht*se($),Z+z],yt=nt*$e/4;i.tri(at(yt-.74,.021,.058),at(yt+.74,.021,.058),at(yt,nt%2?.049:.09,.062),nt%2?Sr:lp)}x(O,F,Z+.063,.02,.021,.017,"#34bcba",8,4),y("silk");let tt=nt=>su([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],nt);v(8,23,(nt,at)=>{let[yt,$,ht]=tt(at),z=2*nt-1,G=z*.117*(1-.17*se(53*at))*Wt($e*at)**.76;return[yt+G,$-.085*Yn(G)*4+.039*Wt(23*at)*G,ht+.62*G]},(nt,at)=>xn(qn("#137e84","#7fc6b1",at*at),nt<.5?.62:1.03)),R(tt,nt=>.01*(1-.92*nt),"#deba73",21,5)}}if(e&&!t.marine&&t.headwear&&Ha(i,t,!0),l){let U=(M,S)=>{let w=Yn(M),L=1-S,O=(.335*L+.216*S+.028*Wt($e*S))*Wt(M*1.54),Z=(5.424+.317*w**1.418+.025*Ci(0,1-Yn(M)*13))*L+(5.221+.218*w**2)*S,tt=.036+.326*se(1.515*M)+.042*Wt(S*$e)-.054*S**3-.087*w*S;return[m*O,Z,tt]};v(e?36:20,7,(M,S)=>U(2*M-1,S),(M,S)=>xn(p,.79-.39*S+.1*Wt(68*M))),x(0,5.371,.212,.22,.135,.136,p,14,6);for(let M=-4;M<=4;M++){let S=M*.215,w=U(S,0),L=U(S,.37),O=U(S*.948,.767),F=U(S*.812,1);F[1]+=.017*Wt(M*7)+.025*Yn(S)-.009,O[0]+=.021*Wt(M*7),F[0]*=.743,F[2]-=.017,w[2]-=.021,w[1]+=.008,L[2]+=.013*Wt(M*3.23),E(w,L,O,F,.064+.014*(1-Yn(S)),[S*1.45,-.1,1-Yn(S)],p,.487,.31,M%2===0&&e)}for(let M of[-1,1])E([.257*M,5.673,.005],[.341*M,5.548,-.064],[.278*M,5.422,.017],[M*.123,5.301,.223],.122,[M,-.436,0],p,.497,.23),E([.326*M,5.749,.106],[.354*M,5.589,.077],[.313*M,5.441,.209],[M*.112,5.321,.298],.077,[M,0,.431],p,.53,.49*M,1),E([.244*M,5.598,.153],[.312*M,5.535,.244],[.228*M,5.407,.329],[.071*M,5.282,.362],.071,[M,0,.58],p,.473,.453*M),E([.276*M,5.666,.125],[.376*M,5.578,.109],[.311*M,5.418,.256],[M*.134,5.274,.339],.073,[M,0,.433],p,.484,.69*M),E([.299*M,5.61,.186],[.291*M,5.53,.219],[.263*M,5.405,.34],[M*.107,5.286,.352],.059,[M,0,.717],p,.56,.63*M,1),E([.298*M,5.619,.155],[.299*M,5.568,.21],[.267*M,5.456,.292],[M*.231,5.439,.333],.041,[M,0,.7],p,.42,.221*M),E([.001*M,5.555,.355],[.053*M,5.558,.422],[.12*M,5.511,.388],[.204*M,5.474,.316],.047,[0,0,1],p,.661,.39*M,1),E([.009*M,5.548,.353],[.036*M,5.553,.407],[.125*M,5.507,.411],[.172*M,5.452,.329],.023,[0,0,1],p,.533,.56*M)}if(f){for(let w of[-1,1])E([w*.008,6.222,.14],[w*.091,6.045,.434],[w*.265,5.964,.34],[w*.275,5.672,.225],.093,[w*.41,.224,1],_,.607,.29*w,1),E([w*.048,6.154,.115],[w*.047,6.023,.432],[w*.236,5.928,.398],[w*.259,5.729,.259],.064,[w*.31,.29,1],p,.55,.59*w,1),E([w*.216,5.988,.196],[w*.299,5.757,.241],[w*.243,5.448,.271],[w*.346,5.214,.358],.088,[.47*w,0,1],p,.61,-.48*w,1),E([w*.251,5.946,.154],[w*.317,5.632,.297],[w*.236,5.451,.296],[w*.274,5.131+.066*w,.359],.062,[.41*w,0,1],_,.654,.48*w,1),E([w*.172,6.021,.178],[w*.264,5.848,.342],[w*.317,5.718,.345],[w*.234,5.443,.32],.038,[w*.327,0,1],_,.611,.481*w,1),E([w*.038,6.119,.21],[w*.079,6.049,.44],[w*.256,5.909,.397],[w*.247,5.823,.326],.024,[w*.4,.23,1],_,.646,.135);i.part("cloth","neck");let U=t.b?.culture==="roma"?"#412735":"#523650",M=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],S=(w,L,O=0)=>{let F=L*(M.length-1),Z=Ci(0,iu(M.length-2,Math.floor(F))),tt=F-Z,[nt,at,yt,$]=M[Z].map((Q,st)=>Q*(1-tt)+M[Z+1][st]*tt),ht=$+(xe-2*$)*w,z=se(ht),G=(.038*se(ht*7+L*4)+.021*Wt(ht*4-L*5))*(1-L);return L>.9999?[0,6.371+O,-.07]:[(at+G+O)*Wt(ht),nt+.024*z-.054*Ci(0,(L-.707)*3.4)*z,-.07+(yt+G+O)*z+.121*Ci(0,z)**3]};v(34,12,S,(w,L)=>xn(U,.58+.51*L+.129*Wt(w*41+4*L)+.09*se(w*17-L*6))),v(34,12,(w,L)=>S(w,L,-.039),()=>xn(U,.245));for(let w of[0,1]){let L=(O,F)=>S(w,O*.83333333,F);v(3,18,(O,F)=>L(F,-.04+.041*O),(O,F)=>xn(U,.22+.42*O)),R(O=>L(O,-.013),.027,xn(U,1.41),20,6),i.part("silk","neck"),R(O=>L(O,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:cc,sin:re,cos:Tn,abs:wr,max:au,min:cu,acos:up,atan2:uo,hypot:lc,floor:Qx}=Math,tv=cc*2,ri=i=>au(0,cu(1,i));function Se(i,t,e){let n=ri((e-i)/(t-i));return n*n*(3-2*n)}function ev({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function pp(i,t,e,n){let{rise:s,reach:r}=t,o=n?s*ri((i-.296)/2.784):s;return i+o-(e?r*ri((4.52-i)/1.47):0)}function nv(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],c=a.startsWith("arm")||a.startsWith("hand")||a.startsWith("fingers"),h=a.startsWith("leg");e.setY(r,pp(o,t,c,h));let m=h&&o>.296&&o<3.08?1+t.rise/2.784:c&&o>3.05&&o<4.52?1+t.reach/1.47:1;if(m!==1){let u=n.getX(r),l=n.getY(r)/m,f=n.getZ(r),g=1/(lc(u,l,f)||1);n.setXYZ(r,u*g,l*g,f*g)}}}function iv(i,t){let e={},n=[];function s(u,l,f,g,_){let p=e[u]=new An;p.name=u;let d=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),y=u.startsWith("shin")||u.startsWith("foot");return p.userData.anchor=new W(f,pp(g,t,d,y),_),p.position.copy(p.userData.anchor),l&&p.position.sub(l.userData.anchor),(l||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("cape",o,0,4.87,-.325),c=s("hem",a,0,4.06,-.68);s("cape-",c,-.323,3.74,-.71),s("cape+",c,.323,3.74,-.71);let h=s("scarf",o,-.36,4.99,-.28);s("tip",h,-.95,4.62,-1.27);for(let u of[-1,1]){let l=u<0?"-":"+",f=s("thigh"+l,r,u*.335,3.08,0),g=s("shin"+l,f,u*.35,1.668,.07);s("foot"+l,g,u*.36,.296,0);let _=s("upper"+l,o,u*.755,4.765,0);s("plate"+l,o,u*.66,4.785,-.014);let p=s("forearm"+l,_,u*.951,3.853,-.06),d=s("hand"+l,p,u*1.035,3.05,.122);s("fingers"+l,d,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let m=new Gi(n);return i.bind(m),i.geometry.addEventListener("dispose",()=>m.dispose()),e}function sv(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),c=0;function h(m,u,l){o[c]=t[m].userData.index,a[c++]=1-l,l>0&&(o[c]=t[u].userData.index,a[c++]=l)}for(let m=0;m<r;m++){c=m*4;let u=s.getX(m),l=s.getY(m),f=s.getZ(m),g=u<0?"-":"+",_=n[m]||(l>5.19?"head":wr(u)>.761&&l>2.43?"arm"+g:l<2.96?"leg"+g:"torso");switch(_){case"head":case"eyes":h("head",null,0);break;case"neck":h("chest","head",Se(4.96,5.39,l));break;case"torso":h("hips","chest",Se(3.19,4.01,l));break;case"pauldron-":case"pauldron+":h("plate"+_.slice(-1),null,0);break;case"fingers-":case"fingers+":h("hand"+_.slice(-1),_,Se(2.798,2.705,l));break;case"cape":l>4.56?h("chest","cape",Se(4.88,4.56,l)):l>3.88?h("cape","hem",Se(4.38,3.88,l)):h("hem","cape"+g,Se(3.88,3.09,l)*Se(.04,.53,wr(u)));break;case"scarf":f>-.93?h("chest","scarf",Se(-.29,-.93,f)):h("scarf","tip",Se(-.95,-1.97,f));break;case"arm-":case"arm+":{let p=_[3];if(l>4.35){let d=Se(.492,.81,wr(u))*Se(5.1,4.58,l);h("chest","upper"+p,au(d,Se(4.78,4.4,l)))}else l>3.45?h("upper"+p,"forearm"+p,Se(4.12,3.59,l)):h("forearm"+p,"hand"+p,Se(3.19,2.945,l));break}case"leg-":case"leg+":{let p=_[3];l>2.19?h("hips","thigh"+p,Se(3.154,2.72,l)):l>.82?h("thigh"+p,"shin"+p,Se(1.95,1.386,l)):h("shin"+p,"foot"+p,Se(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{h("hips","thigh"+(_[5]||g),Se(3.17,2.55,l));break}default:h(_,null,0)}}i.setAttribute("skinIndex",new ni(o,4)),i.setAttribute("skinWeight",new Kt(a,4)),nv(i,e),delete i.userData.bones}var fp=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],rv=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function dp(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,c=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*c+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*c,e.pitch=s[3]+(r[3]-s[3])*c}var ru=new W(1,0,0),ou=new W(0,0,1),oc=new W,ho=new Qe,ac=new Qe;function ov(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:lc(t.y,t.z),lowLen:lc(e.y,e.z),highAngle:uo(t.z,-t.y),lowAngle:uo(-e.z,-e.y)}}function av(i,t,e,n,s,r){let{upLen:o,lowLen:a,highAngle:c,lowAngle:h}=r,m=i["thigh"+t],u=i["shin"+t],l=i["foot"+t],f=n.pitch*s,g=.291*Tn(f)+(f>0?.452:-.184)*re(f)+n.lift*s;oc.copy(m.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let _=e*n.lane-oc.x,p=f>0?.452:-.184,d=oc.y-g,y=n.z-oc.z+.291*re(f)+p*(1-Tn(f)),v=Math.sqrt(_*_+d*d-.025*.025),x=cu(o+a-2e-4,lc(v,y)),R=uo(_,d)-uo(e*.025,v),I=uo(-y,v),A=I-up((o*o+x*x-a*a)/(2*o*x))+c,B=I+up((a*a+x*x-o*o)/(2*a*x))-h;ac.setFromAxisAngle(ou,R).multiply(ho.setFromAxisAngle(ru,A)),m.quaternion.copy(i.hips.quaternion).invert().multiply(ac),u.rotation.x=B-A,ac.multiply(u.quaternion),l.rotation.set(f,e*n.yaw,0,"YXZ"),l.quaternion.premultiply(ac.invert())}function cv(i,t,e){let n=new Qe,s=new Qe,r=new Qe,o=new W,a=new W,c=new W(0,1,0);return t?(o.set(-.29,-.701,.586),s.setFromAxisAngle(ru,-cc/2).multiply(ho.setFromAxisAngle(ou,cc/2))):(e?o.set(-.401,-.804,.314):o.set(-.776,-.271,.479),s.setFromAxisAngle(ru,e?-1.583:-2.684).multiply(ho.setFromAxisAngle(c,e?-1.46:1.27))),n.setFromUnitVectors(a.copy(i["forearm-"].position).normalize(),o.normalize()),t?o.set(.699,.381,.367):e?o.set(.079,.061,.86):o.set(-.041,.824,.184),a.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(ho.setFromUnitVectors(a,o.normalize())),s.premultiply(ho.copy(n).invert()),r.setFromAxisAngle(ou,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function mp(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=e.job==="trader",a=e.job==="gardener",c=n?.531:a?.448:o?.332:e.job==="neighbor"?.482:.402,h=n?.343:a?.348:o?.355:.394,m=new Ie,u=new Hi(i,t);m.add(u);let l=ev(e),f=iv(u,l),g=ov(f),_=e.kind==="reach",p=e.kind==="stride";sv(i,f,l),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:d,chest:y,head:v,scarf:x,tip:R,cape:I,hem:A}=f,B={},E={},b=1,P=cv(f,n,o),U=m.userData;U.bones=f,U.stepScale=p?1.42:1,U.ground=0,U.trade=e.job,U.stride={value:0},U.gesture={value:0};let M=0;U.blink={get value(){return M},set value(O){M=ri(O),t.userData.lids&&(t.userData.lids.value=M),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=M)}};let S=s%2?1:-1,w=n?0:s*1.413;function L(O,F,Z,tt=0){let nt=F/tv,at=nt-Qx(nt),yt=1-Z,$=O+w,ht=re($*(n?1.78:o?1.926:1.521)),z=re(.813*$),G=Se(.392,.93,z)-Se(-.25,-.87,z),Q=S*(.61+.21*Tn($*1.183))+.55*re(.734*$-.43),st=re(F),ct=Tn(F+(n?1.306:-.18)),dt=n?-Tn(F-.528):-re(F-.127),H=Tn(F*2-(n?.967:.51)),D=n?.228+.146*H:.17+(o?.067:.095)*H,T=dt*Z,K=yt*Q,q=.052+.008*ht+(o?.007:.013)*(1-cu(1,wr(Q)));d.position.set((n?.054:o?.079:.105)*T+.113*K,d.userData.anchor.y-q*yt-D*Z*(p?1.24:1),yt*(.015*ht-.034)+.028*Z*H),d.rotation.set(.011*Z*H,(n?.204:o?.157:.133)*Z*ct+.127*yt*S,-(o?.073:.044)*T-.031*K,"YXZ");let Y=n?.045+.146*b:a?.086:o?.011:.043,J=(n?.482:o?.297:.367)*Z*Tn(F+(n?1.504:-.142)),rt=(n?.206:.166)*yt*S;y.rotation.set(Y*Z+(r?.086:0)+.022*ht+.019*Z*re(2*F-.21)+.067*tt,-J-rt+yt*(.057*re($*.83)+(n?.146:o?.092:-.125)*tt),(o?.112:.091)*T-.006*K,"YXZ"),v.rotation.set(-Y*Z*.843-.018*ht+.027*Tn($*1.26)+(n?.162:o?.103:.031)*tt,J*.594+yt*(.192*G+.046*S-(n?.206:o?.142:-.113)*tt),-.039*T+.043*yt*re($*1.183-.139),"YXZ");let pt=(n?F:O*6)+w;x.rotation.set(.042*re(O*2.2+w)+Z*(.26+.094*re(pt)),.066*Tn(O*2.81)+Z*.14*st,-.072*re(O*2.52)),R.rotation.set(.119*re(O*2.6-.82)+Z*.226*re(pt-.93),.077*re(O*2.33-.83)+Z*.15*Tn(pt),.061*z),I.rotation.set(.041+.058*re($*1.9)+Z*(.302+.087*re(2*F-.61)),.046*re($*1.691)+.102*Z*ct,.042*T),A.rotation.set(.086+.087*re($*1.9-.86)+Z*(.167+.142*re(2*F-1.44)),.078*re($*1.67-.58)+.109*Z*st,.054*T);for(let N of[-1,1]){let C=N<0?"-":"+";f["cape"+C].rotation.set(.117*re($*1.92-1.31+N*.83)+Z*.174*re(2*F-1.923+N),.108*re($*2.04+N*1.73)+.095*T,N*.061*Tn($*1.615));let X=N<0?at:(at+.5)%1;dp(X,n?rv:fp,B),n&&b<1&&(dp(X,fp,E),B.z=E.z+(B.z-E.z)*b,B.lift=E.lift+(B.lift-E.lift)*b,B.pitch=E.pitch+(B.pitch-E.pitch)*b);let ot=re(cc*ri((X-(n?.157:.555))/(n?.843:.445)));B.lane=c*yt+Z*(h+ot*(n?.065:o?.044:.079)),B.yaw=(n?.178:.127)*yt+Z*((n?.025:.08)+ot*.122),B.z=B.z*Z*U.stepScale+yt*S*N*(n?.242:o?.212:.097),p&&(B.lift*=1.32),av(f,C,N,B,Z,g);let xt=f["upper"+C],vt=f["forearm"+C],Rt=f["hand"+C],bt=-N*Z*Tn(F+(n?1.468:-.215))*(_?.661:1),At=N<0?ri(U.gesture.value/2.5):0,Ut=At*(2-At)*(_?.836:1),St=yt*(.168+.081*N*S+.032*re($*1.42+N*.51)),Pt=(n?.47+.409*b:o?.383:a?.566:.494)*bt,ft=(n?.054:o?.144:a?.13:.091)*Z,lt=(n?.34+.77*b:o?.318:a?.364:.286)*Z,Mt=(n?.233:.045)*Se(.14,.83,bt),Lt=_?au(o?.097:.042,.067+.016*ht+.092*Z):(n?.089:o?.051:.071)+.024*ht+(a?.101:.043)*Z;xt.rotation.set((St+Pt+ft)*(1-Ut)-1.08*Ut,-N*(.038+.141*Z+.021*z),N*(Lt+.148*Ut+Mt),"ZXY"),vt.rotation.set(-yt*(.238+.075*S*N)-lt+.214*bt-1.061*Ut,N*(.048*yt+.081*Z),N*(.024+.042*Ut),"XYZ"),Rt.rotation.set(.069+yt*.049+.071*bt+.121*At+.071*yt*re($*1.71+N),-N*(.108+.143*Z+.097*yt*Tn($*1.63+N)),N*(.021+.163*At*re(5.34*O+w))),f["fingers"+C].rotation.z=-N*(.138+yt*(o?.064:n?.172:.12)+.054*ht+(n?.91:.211)*Z-.108*Ut),N<0&&tt>0&&(xt.quaternion.slerp(P.upper,Se(0,.87,tt)),vt.quaternion.slerp(P.elbow,Se(.22,1,tt)),Rt.quaternion.slerp(P.palm,Se(.31,1,tt)),Rt.rotation.x+=(a?.241*re(7.22*O):o?.139*re(3.223*O):.023)*tt,f["fingers-"].rotation.z+=tt*(n?1.12:-.223)),f["plate"+C].rotation.set(xt.rotation.x*.381,xt.rotation.y*.15,xt.rotation.z*.55)}}return U.move=(O,F,Z)=>{u.position.y=0,L(O,F,ri(Z/.48))},U.action=(O,F)=>{u.position.y=0,L(O,0,0,ri(F))},U.tick=(O,F,Z=0,tt=43)=>{u.position.y=F?-.19*wr(re(Z)):0,U.blink.value=Se(.101,.009,wr((O+w)%4.117-3.672)),b=ri((tt-7)/25),L(O,Z,F?ri(tt/6):0)},L(0,0,0),{group:m,legs:[new Ie,new Ie],arms:[new Ie,new Ie]}}var lv={skin:["#cc8862","#e6b594","#a9683f","#7d4a2e","#4f2f22"],hair:["#4a2733","#1d1a22","#8a3d20","#c99a52","#b9bcc0"]};function gp(){return Fa(i=>hv({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:!1,rich:!0,look:3,quality:"ultra",...i}),lv)}function hv(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:c}=i,h=ip();rp(h,i),np(h,i);let m=cp(h,i);hp(h,i),i.marine&&(Ka(h,i,!0),$a(h,i)),ep(h,i);let u=h.finish();if(!t&&a==="gardener"){let g=u.userData.bones,_=u.attributes.position;for(let p=0;p<g.length;p++)g[p]==="head"&&_.setY(p,_.getY(p)-.104)}let l=mp(u,sp(m),i),f=l.group;if(f.userData.trade=a,t){f.scale.set(c?.875:.956,1,c?.961:.99);let g=f.userData.bones.head;g.scale.set((c?.942:.96)/f.scale.x,c?.975:.969,.993),g.position.y-=c?.052:.028}if(!t){let g=i.guest?.91+.03*(s%4):n?.735:e?.925:c?.949+.019*(r%3):1.012+.021*(r%4),_=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:c?.91:a==="gardener"?1.008:a==="watch"?1.17:1+.036*(r%5),p=o==="giant"?2.11:o==="dwarf"?.72:1;f.scale.set(_,1,Math.sqrt(_)).multiplyScalar(g*p),f.userData.bones.head.scale.set(1/_**.84,1,1/_**.45).multiplyScalar(n?1.19:e||o!=="human"?1:c?.982:.961)}return l}var uv=Object.freeze({name:"Hagan Spitt",role:"grill cook",spirit:"Warrior 4",skewers:6,health:42,weakness:["water","cold"],voice:["Come eat before your plate gets cold.","Kitchen hands, back behind me!","I will not have you waste good food or good lives."],draftable:"paper only; loyalty, Crave defeated, every kitchen hand kept safe"}),fv=(i,t,e)=>Math.max(t,Math.min(e,i));function fo(){return{serial:0,hp:uv.health,heat:0,phase:"idle",clock:0,stored:6,hotspots:[],attack:null,disarmedUntil:0,tired:0,hitIDs:new Set}}function _p(i){return i.heat>=90?"white":i.heat>=65?"orange":i.heat>=25?"red":"cold"}function po(i,t=14){return i.hp<=0||i.tired>0||i.phase==="vent"?!1:(i.heat=fv(i.heat+t,0,100),i.heat===100&&lu(i,!0),!0)}function xp(i,t,e){return i.hp<=0||i.phase!=="idle"||i.tired>0||i.stored===0||!Number.isFinite(t)||!Number.isFinite(e)?!1:(i.phase="throw",i.attack={age:0,windup:.48,x:t,z:e,heat:Math.min(100,i.heat+22)},!0)}function lu(i,t=!1){return i.hp<=0||i.phase==="vent"||i.tired>0||!t&&i.heat<65?!1:(i.phase="vent",i.attack={age:0,windup:.72,heat:i.heat,once:!1},!0)}var oi=new ar;oi.background=new wt("#183a49");oi.fog=new ga("#183a49",35,70);var Er=new cn(37,1,.1,50),vn=new vs({canvas:document.querySelector("canvas"),antialias:!0,preserveDrawingBuffer:!0});vn.setPixelRatio(Math.min(2,devicePixelRatio));vn.shadowMap.enabled=!0;vn.shadowMap.type=Ch;vn.outputColorSpace=Oe;oi.add(new ur(16770492,5270915,2.4));var es=new Ss(16766882,3);es.position.set(4,8,6);es.castShadow=!0;es.shadow.mapSize.set(1024,1024);es.shadow.camera.left=-4;es.shadow.camera.right=4;es.shadow.camera.top=6;es.shadow.camera.bottom=-4;oi.add(es);var Mp=new Ss(7847391,2.3);Mp.position.set(-4,5,-5);oi.add(Mp);var ve=(i,t=.86,e=0)=>new cr({color:i,roughness:t,metalness:e}),bp=ve("#795035"),On=ve("#4a3026"),Sp=ve("#b38b58"),dv=ve("#344c56"),pv=ve("#526773"),mu=ve("#383e40"),wp=ve("#2e2725"),Ls=ve("#ba7854"),Ds=ve("#d38f64"),Ep=ve("#c47d55"),ns=ve("#a85c43"),gc=ve("#a9472c"),gu=ve("#bd5a35"),mv=ve("#773123"),fu=ve("#69747a",.35,.75),Ap=ve("#414c52",.5,.7),Tp=ve("#bd9158",.38,.55),Cp=ve("#e9d3ac"),gv=ve("#313338"),_c=ve("#ffb46b",.5,.3);_c.emissive.set("#e85518");_c.emissiveIntensity=0;var xc=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),s=n.createImageData(256,256),r=t,o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let c=0;c<256;c++)for(let h=0;h<256;h++){let m=4*(c*256+h),u=o()-.5,l=.5*Math.sin(h*.05+c*.034)+.3*Math.cos(c*.09-h*.032),f=i==="cloth"?(Math.cos(h*2.1)+Math.sin(c*2.1))*.14:0,g=Math.max(50,Math.min(255,218+u*(i==="iron"?68:44)+l*37+f*52));s.data[m]=s.data[m+1]=s.data[m+2]=g,s.data[m+3]=255}n.putImageData(s,0,0);for(let c=0;c<150;c++){let h=o()*256,m=o()*256;n.strokeStyle=i==="iron"?"rgba(38,26,20,.23)":"rgba(50,30,20,.12)",n.lineWidth=.4+o()*1.3,n.beginPath(),n.moveTo(h,m),n.lineTo(h+(i==="iron"?18:5)*o(),m+3*o()),n.stroke()}let a=new Wi(e);return a.wrapS=a.wrapT=ms,a.colorSpace=Oe,a.repeat.set(i==="cloth"?3:2,i==="cloth"?3:2),a},du=xc("leather",17),pu=xc("cloth",26),vp=xc("iron",38),yp=xc("skin",87);for(let i of[bp,On,Sp,wp])i.map=du,i.bumpMap=du,i.bumpScale=.045;for(let i of[dv,pv,mu])i.map=pu,i.bumpMap=pu,i.bumpScale=.028;for(let i of[fu,Ap])i.map=vp,i.bumpMap=vp,i.bumpScale=.018,i.roughness=.63;for(let i of[Ls,Ds,Ep,ns])i.map=yp,i.bumpMap=yp,i.bumpScale=.015;var Rp=ve("#3c211a",.93),_v=ve("#81503b",.88,.32),xv=ve("#bb9d72",.91),Ip=ve("#a29c80",.94);Rp.map=du;Ip.map=pu;var bo=new Ie;bo.scale.setScalar(1.22);oi.add(bo);var Pp=[];function Ar(i,t,e,n=0,s=0,r=0){let o=new mn(i,t);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,e.add(o),Pp.push(o),o}var Ue=(i,t,e,n,s,r,o,a)=>{let c=Ar(new Sa(1,24,16),t,i,e,n,s);return c.scale.set(r,o,a),c};function Re(i,t,e,n,s,r=s){let o=new W(...n).sub(new W(...e)),a=Ar(new qr(r,s,o.length(),12),t,i,...e.map((c,h)=>(c+n[h])/2));return a.quaternion.setFromUnitVectors(new W(0,1,0),o.normalize()),a}function je(i,t,e,n){let s=new Ie;return i.add(s),s.position.set(t,e,n),s}function So(i,t,e,n=.055){let s=new Yr;e.forEach(([o,a],c)=>c?s.lineTo(o,a):s.moveTo(o,a)),s.closePath();let r=new ba(s,{depth:n,bevelEnabled:!0,bevelSize:.035,bevelThickness:.03,bevelSegments:2,steps:1});return Ar(r,t,i)}var _o=je(bo,0,2.25,0);Ue(_o,mu,0,.04,0,.84,.47,.51);var Zn=je(_o,0,.38,0),Mo=_d(Zn);function hu(i,t,e){let n=[],s=[];for(let[a,c,h,m]of e)for(let u=0;u<24;u++){let l=u/24*Math.PI*2;n.push(Math.cos(l)*c,a,Math.sin(l)*h+m)}for(let a=0;a<e.length-1;a++)for(let c=0;c<24;c++){let h=a*24+c,m=a*24+(c+1)%24,u=h+24,l=m+24;s.push(h,u,m,m,u,l)}let o=new Be;return o.setAttribute("position",new Kt(n,3)),o.setIndex(s),o.computeVertexNormals(),Ar(o,t,i)}var _u=[];for(let i of[-1,1]){let t=je(bo,i*.53,2.05,0),e=je(t,0,-.91,.03);hu(t,mu,[[.12,.35,.34,0],[0,.43,.39,0],[-.25,.44,.43,0],[-.6,.39,.36,.02],[-.91,.33,.31,.03],[-1.15,.31,.29,.04],[-1.34,.29,.28,.05],[-1.48,.28,.27,.05]].reverse()),hu(e,wp,[[-.99,0,0,.2],[-.98,.4,.53,.16],[-.88,.42,.55,.19],[-.76,.4,.52,.17],[-.64,.33,.34,.03],[-.37,.34,.32,0],[-.29,.35,.33,0],[-.28,0,0,0]]),hu(e,On,[[-1.02,0,0,.2],[-1.02,.42,.56,.2],[-.93,.43,.57,.2],[-.93,0,0,.2]]);for(let n=0;n<3;n++)Re(e,Sp,[-.18,-.56-n*.1,.32],[.18,-.56-n*.1,.32],.025);_u.push({l:t,k:e})}var vc=je(Zn,0,0,.702),mo=[[-.52,1.47],[.52,1.47],[.65,.56],[.84,-1.08],[.12,-1.2],[-.79,-1.12],[-.69,.53]];So(vc,bp,mo,.055);for(let i=0;i<mo.length;i++){let t=mo[i],e=mo[(i+1)%mo.length],n=Math.max(2,Math.round(Math.hypot(e[0]-t[0],e[1]-t[1])/.1));for(let s=0;s<n;s++){let r=(s+.2)/n,o=(s+.68)/n,a=c=>[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c,.095];Re(vc,xv,a(r),a(o),.014)}}for(let i of[-1,1])Re(Zn,On,[i*.43,1.45,.65],[i*.34,1.88,.26],.067),Re(Zn,On,[i*.34,1.88,.26],[i*.25,1.94,-.16],.066);Re(Zn,On,[-.25,1.94,-.16],[.25,1.94,-.16],.067);Re(Zn,On,[-.82,.25,.59],[.82,.25,.59],.075);var Lp=je(vc,.59,.25,.13);So(Lp,Ip,[[-.1,.08],[.2,.12],[.34,-.63],[.08,-.81],[-.12,-.5]],.035);for(let i=0;i<3;i++)Re(Lp,On,[-.04+i*.09,.04,.05],[.05+i*.09,-.65,.05],.014);function xu(i,t,e,n,s){let r=[];for(let a=0;a<11;a++){let c=a/11*Math.PI*2,h=.72+.22*Math.sin(a*2.4+s)+.11*Math.cos(a*1.67);r.push([i+e*h*Math.cos(c),t+n*h*Math.sin(c)])}let o=je(vc,0,0,.065);So(o,Rp,r,.003)}xu(-.29,.77,.17,.28,1);xu(.33,-.45,.22,.32,3);xu(-.42,-.76,.15,.17,6);var xo=[],Dp=[];for(let[i,t]of[[1,-1],[3,1]]){let e=Mo.bones[i],n=Mo.bones[i+1],s=ve("#c48960");Dp.push(s);let r=je(n,t*.1,-.99,.075);Ue(r,s,0,.035,0,.235,.27,.21);for(let a=0;a<4;a++){let c=(a-1.5)*.105;Ue(r,s,c,-.14,.09,.067,.15,.1),Ue(r,s,c,-.22,.18,.062,.105,.09),Ue(r,Ds,c,-.18,.255,.048,.055,.033)}let o=Ue(r,s,-t*.22,.01,.12,.11,.18,.1);o.rotation.z=-t*.55,Re(n,On,[-.25,-.68,.1],[.25,-.68,.1],.035),xo.push({a:e,f:n,sg:t,hand:r})}var Ke=je(Zn,0,2,.04);Ue(Ke,Ls,0,.06,0,.61,.73,.52);Ue(Ke,Ds,0,-.28,.25,.58,.44,.36);Ue(Ke,Ds,0,-.45,.3,.44,.28,.34);var Up=[];for(let i of[-1,1]){Ue(Ke,Ls,i*.59,-.02,-.02,.16,.27,.16),Ue(Ke,ns,i*.49,-.13,.34,.23,.16,.12);let t=Ue(Ke,Cp,i*.245,.09,.45,.17,.085,.09);Ue(Ke,gv,i*.24,.09,.519,.061,.069,.036);let e=Ue(Ke,mv,i*.25,.23,.47,.24,.09,.105);e.rotation.z=i*.15,Up.push({br:e,sg:i})}Ue(Ke,Ls,0,-.08,.5,.13,.22,.18);Ue(Ke,Ep,0,-.22,.63,.19,.13,.16);var Np=je(Ke,0,-.39,.577),yc=je(Np,0,0,0),Mc=je(Np,0,0,0);Ue(yc,On,0,0,0,.24,.091,.055);So(je(yc,0,.018,.052),Cp,[[-.2,.045],[.2,.045],[.16,-.015],[-.16,-.015]],.008);for(let i=0;i<5;i++)Re(yc,ns,[(i-2)*.068,.055,.058],[(i-2)*.068,-.012,.058],.006);Re(Mc,ns,[-.22,.025,0],[-.12,-.046,.018],.022);Re(Mc,ns,[-.12,-.046,.018],[.12,-.046,.018],.022);Re(Mc,ns,[.12,-.046,.018],[.22,.025,0],.022);var vu=je(Ke,0,.19,.48);Re(vu,ns,[-.032,.04,.035],[-.015,-.08,.045],.016);Re(vu,ns,[.032,.04,.035],[.015,-.08,.045],.016);for(let i of[-1,1]){let t=Ue(Ke,gc,i*.135,-.29,.55,.2,.078,.065);t.rotation.z=i*-.13}var Jy=Ue(Ke,gc,0,.38,-.06,.62,.5,.55);for(let i=0;i<11;i++){let t=i*Math.PI*2/11,e=Ue(Ke,i%3===0?gu:gc,.47*Math.sin(t),.55+.12*Math.cos(t*2),.37*Math.cos(t),.18,.32,.19);e.rotation.z=.46*Math.sin(t),e.rotation.x=-.3*Math.cos(t)}for(let i=0;i<5;i++){let t=Ue(Ke,gu,(i-2)*.18,.55,.4,.13,.28,.16);t.rotation.z=(i-2)*-.3}for(let i=0;i<13;i++){let t=i/13*Math.PI*2,e=.44*Math.sin(t),n=.34*Math.cos(t);Re(Ke,i%3?gu:gc,[e*.7,.68,n*.65],[e,.51,n],.058,.035)}var yu=je(Zn,0,.42,-.79);Re(yu,On,[-1.08,.04,0],[1.08,.04,0],.18);Re(yu,On,[-.95,1.15,0],[.95,1.15,0],.16);function Fp(i,t=fu){Re(i,Ap,[0,-2.25,0],[0,2.75,0],.085),Re(i,On,[0,-.19,0],[0,.29,0],.15);for(let n of[-.22,.31])Re(i,Tp,[0,n-.04,0],[0,n+.04,0],.16);for(let n of[-1.55,1.12,2.04])Re(i,_v,[.02,n-.075,.06],[.03,n+.1,.06],.035,.025);let e=So(i,t,[[0,3.36],[-.2,2.94],[-.11,2.7],[0,2.62],[.11,2.7],[.2,2.94]],.035);e.position.z=-.015;for(let n of[-1,1])Re(i,fu,[0,3.36,.025],[n*.19,2.94,.025],.018,.009);return i}var uc=[];for(let i=0;i<6;i++){let t=i<3?-1:1,e=i%3,n=je(yu,t*(.76+e*.28),0,-.1-e*.07);n.rotation.z=-t*(.19+e*.08),Fp(n),uc.push(n)}var fc=Fp(je(xo[1].hand,0,-.11,.27),_c);fc.rotation.x=Math.PI*.43;fc.visible=!1;var vv=Ar(new qr(2.65,2.85,.32,64),ve("#496370"),oi,0,-.11,0);vv.receiveShadow=!0;var yv=Ar(new wa(2.27,.022,8,96),Tp,oi,0,.065,0);yv.rotation.x=Math.PI/2;var Fn=fo(),ts="idle",dc=.25,vo=null,Ri=!1,uu="painted",go=null,yo=0,Mv=document.querySelector("#state"),pc=je(oi,-4.25,0,0),mc=[Kd().group,gp().group];for(let i of mc)pc.add(i),i.position.set(0,0,0),i.rotation.y=0,i.visible=!1;mc[0].visible=!0;pc.visible=!1;function hc(){let i=Fn.heat/100;Mo.warmth(i);let t=new wt(i>.87?"#fff1ab":i>.6?"#ff6c20":"#b63321");for(let e of Dp)e.color.set("#c48960").lerp(t,i),e.emissive.copy(t),e.emissiveIntensity=i*.6;Ls.color.set("#ba7854").lerp(t,i*.23),Ds.color.set("#d38f64").lerp(t,i*.3),Ls.emissive.copy(t),Ls.emissiveIntensity=i*.08,Ds.emissive.copy(t),Ds.emissiveIntensity=i*.1,_c.emissiveIntensity=i*3,Mu(ts)}function Mu(i,t=null){let[e,n]=xo,s=i==="kind";yc.visible=!s,Mc.visible=s,vu.visible=!s;for(let{br:r,sg:o}of Up)r.rotation.z=o*(s?-.09:.44),r.position.x=o*(s?.25:.2),r.position.y=s?.26:.19;for(let r of xo)r.a.rotation.set(0,0,r.sg*.04),r.f.rotation.set(-.06,0,0);if(Zn.rotation.set(0,0,0),_o.rotation.set(0,0,0),_u.forEach(({l:r,k:o},a)=>{r.rotation.set(0,0,0),o.rotation.set(0,0,0),r.position.x=(a===0?-1:1)*.53}),fc.visible=i==="throw",uc[5].visible=i!=="throw",i==="throw"){let r=t===null?.45:t,o=r<.45?Math.sin(r/.45*Math.PI/2):r<.64?1:(1-r)/.36,a=r<.45?0:r<.64?(r-.45)/.19:Math.max(0,(1-r)/.36),c=Math.max(0,o);n.a.rotation.set(-1.15*c-.44*a,-.2*c+.72*a,.04+.49*c-.45*a),n.f.rotation.set(-.06-.56*c+.5*a,0,.12*c),e.a.rotation.set(-.48*c,.25*c,-.04-.38*c),e.f.rotation.x=-.06-.3*c,Zn.rotation.set(.1*c+.14*a,-.37*c+.89*a,-.09*c+.15*a),_o.rotation.set(0,.1*c+.17*a,.045*c),fc.visible=r<.64,uc[5].visible=r>=.98}else if(i==="vent"){for(let r of xo)r.a.rotation.z=r.sg*.68,r.f.rotation.x=-.72;Zn.rotation.x=-.11,_o.rotation.x=.03}Mv.textContent=Ri?"Hagan and actual default captain \xB7 same scale":i==="throw"?"Planted skewer windup":i==="vent"?"Heat vent \xB7 white-hot":i==="kind"?"Hagan with the kitchen hands":"Hagan Spitt \xB7 "+_p(Fn)}window.haganStudy={set(i){yo=0,go=null,Ri=i==="compare",pc.visible=Ri,ts=Ri?"idle":i,Fn=fo(),i==="throw"&&(po(Fn,65),xp(Fn,15,0)),i==="vent"&&(po(Fn,92),lu(Fn)),hc()},animate(i){ts="throw",Ri=!1,pc.visible=!1,Fn=fo(),po(Fn,65),hc(),go=Math.max(0,Math.min(1,i)),Mu(ts,go)},play(){yo=performance.now(),ts="throw",Fn=fo(),po(Fn,65),hc()},angle(i){dc=i},look(i){uu=i,mc.forEach((t,e)=>t.visible=e===(i==="real"?1:0)),vn.toneMapping=i==="real"?Ih:ti,vn.toneMappingExposure=i==="real"?1.3:1},capture(){return bu(),vn.domElement.toDataURL("image/jpeg",.86)},probe:()=>({mode:ts,heat:Fn.heat,skewers:uc.length,meshes:Pp.length,skinVertices:Mo.vertices,bones:Mo.bones.length,skewerLength:5.61*bo.scale.x,compare:Ri,look:uu,animationTime:go,captainHeight:new ei().setFromObject(mc[uu==="real"?1:0]).getSize(new W).y,feet:_u.map(({k:i})=>i.getWorldPosition(new W).toArray()),headY:Ke.getWorldPosition(new W).y})};for(let i of document.querySelectorAll("[data-mode]"))i.onclick=()=>i.dataset.mode==="play"?haganStudy.play():haganStudy.set(i.dataset.mode);vn.domElement.onpointerdown=i=>{vo=i.clientX,vn.domElement.setPointerCapture(i.pointerId)};vn.domElement.onpointermove=i=>{vo!==null&&(dc+=(i.clientX-vo)*.012,vo=i.clientX)};vn.domElement.onpointerup=vn.domElement.onpointercancel=()=>vo=null;function Op(){let i=innerWidth,t=innerHeight;vn.setSize(i,t,!1),Er.aspect=i/t,Er.updateProjectionMatrix()}window.addEventListener("resize",Op);Op();hc();function bu(){if(yo){let e=Math.min(1,(performance.now()-yo)/1150);go=e,Mu("throw",e),e===1&&(yo=0)}let i=Er.aspect<.8,t=i?Ri?34:ts==="vent"||ts==="throw"?25:21:Ri?19:16;Er.position.set(Math.sin(dc)*t,5.6,Math.cos(dc)*t),Er.lookAt(Ri?-1.75:0,4.3,0),vn.render(oi,Er),requestAnimationFrame(bu)}bu();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
