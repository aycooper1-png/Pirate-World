/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var p0=0,$h=1,m0=2;var oc=1,qf=2,es=3,ws=0,An=1,En=2,bs=0,Rr=1,Kh=2,Qh=3,tu=4,g0=5,Zs=100,x0=101,v0=102,y0=103,_0=104,b0=200,M0=201,w0=202,S0=203,Al=204,Cl=205,T0=206,E0=207,A0=208,C0=209,R0=210,P0=211,I0=212,D0=213,L0=214,Rl=0,Pl=1,Il=2,Lr=3,Dl=4,Ll=5,Ul=6,Nl=7,Yf=0,U0=1,N0=2,Ms=0,F0=1,k0=2,z0=3,O0=4,B0=5,V0=6,H0=7,eu="attached",G0="detached",g1=300,Ur=301,Nr=302,Fl=303,kl=304,ac=306,ui=1e3,Ks=1001,zl=1002,ri=1003,W0=1004;var na=1005;var jn=1006,qc=1007;var si=1008;var rs=1009,x1=1010,v1=1011,Ao=1012,jf=1013,Ci=1014,Ai=1015,No=1016,Zf=1017,Jf=1018,Fr=1020,y1=35902,_1=1021,b1=1022,hi=1023,M1=1024,w1=1025,Pr=1026,kr=1027,$f=1028,Kf=1029,S1=1030,Qf=1031;var th=1033,Ia=33776,Da=33777,La=33778,Ua=33779,Ol=35840,Bl=35841,Vl=35842,Hl=35843,Gl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,jl=37810,Zl=37811,Jl=37812,$l=37813,Kl=37814,Ql=37815,tf=37816,ef=37817,nf=37818,sf=37819,rf=37820,of=37821,Na=36492,af=36494,cf=36495,T1=36283,lf=36284,ff=36285,hf=36286;var Fa=2300,uf=2301,Yc=2302,nu=2400,iu=2401,su=2402;var X0=3200,q0=3201;var eh=0,Y0=1,_s="",Sn="srgb",Wr="srgb-linear",cc="linear",Pe="srgb";var dr=7680;var ru=519,j0=512,Z0=513,J0=514,E1=515,$0=516,K0=517,Q0=518,tp=519,ou=35044;var au="300 es",is=2e3,ka=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,df=180/Math.PI;function Xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function qn(i,t,e){return Math.max(t,Math.min(e,i))}function ep(i,t){return(i%t+t)%t}function Zc(i,t,e){return(1-e)*i+e*t}function mo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class i{constructor(t,e,n,s,r,c,o,l,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,o,l,a)}set(t,e,n,s,r,c,o,l,a){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=c,f[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],o=n[3],l=n[6],a=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],S=s[4],v=s[7],w=s[2],y=s[5],M=s[8];return r[0]=c*x+o*_+l*w,r[3]=c*g+o*S+l*y,r[6]=c*m+o*v+l*M,r[1]=a*x+f*_+u*w,r[4]=a*g+f*S+u*y,r[7]=a*m+f*v+u*M,r[2]=h*x+d*_+p*w,r[5]=h*g+d*S+p*y,r[8]=h*m+d*v+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],a=t[7],f=t[8];return e*c*f-e*o*a-n*r*f+n*o*l+s*r*a-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],a=t[7],f=t[8],u=f*c-o*a,h=o*l-f*r,d=a*r-c*l,p=e*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*a-f*n)*x,t[2]=(o*n-s*c)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-a*e)*x,t[8]=(c*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,o){let l=Math.cos(r),a=Math.sin(r);return this.set(n*l,n*a,-n*(l*c+a*o)+c+t,-s*a,s*l,-s*(-a*c+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new ce;function A1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=za("canvas");return i.style.display="block",i}var cu={};function So(i){i in cu||(cu[i]=!0,console.warn(i))}function ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Pe&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Pe&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_s?cc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lu=[.64,.33,.3,.6,.15,.06],fu=[.2126,.7152,.0722],hu=[.3127,.329],uu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Wr]:{primaries:lu,whitePoint:hu,transfer:cc,toXYZ:uu,fromXYZ:du,luminanceCoefficients:fu,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:lu,whitePoint:hu,transfer:Pe,toXYZ:uu,fromXYZ:du,luminanceCoefficients:fu,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var pr,pf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{pr===void 0&&(pr=za("canvas")),pr.width=t.width,pr.height=t.height;let n=pr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=ss(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},op=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,o=s.length;c<o;c++)s[c].isDataTexture?r.push($c(s[c].image)):r.push($c(s[c]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,Cn=class i extends Ss{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ks,s=Ks,r=jn,c=si,o=hi,l=rs,a=i.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Xr(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==g1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ui:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ui:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=g1;Cn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,a=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(a+1)/2,v=(d+1)/2,w=(m+1)/2,y=(f+h)/4,M=(u+x)/4,A=(p+g)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=M/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((a+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mf=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let c=n.count;for(let o=0;o<c;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends mf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gf=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,o){let l=n[s+0],a=n[s+1],f=n[s+2],u=n[s+3],h=r[c+0],d=r[c+1],p=r[c+2],x=r[c+3];if(o===0){t[e+0]=l,t[e+1]=a,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==h||a!==d||f!==p){let g=1-o,m=l*h+a*d+f*p+u*x,_=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let w=Math.sqrt(S),y=Math.atan2(w,m*_);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w}let v=o*_;if(l=l*g+h*v,a=a*g+d*v,f=f*g+p*v,u=u*g+x*v,g===1-o){let w=1/Math.sqrt(l*l+a*a+f*f+u*u);l*=w,a*=w,f*=w,u*=w}}t[e]=l,t[e+1]=a,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,c){let o=n[s],l=n[s+1],a=n[s+2],f=n[s+3],u=r[c],h=r[c+1],d=r[c+2],p=r[c+3];return t[e]=o*p+f*u+l*d-a*h,t[e+1]=l*p+f*h+a*u-o*d,t[e+2]=a*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,o=Math.cos,l=Math.sin,a=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(c){case"XYZ":this._x=h*f*u+a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u+h*d*p;break;case"YZX":this._x=h*f*u+a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u-h*d*p;break;case"XZY":this._x=h*f*u-a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],o=e[5],l=e[9],a=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-a)*d,this._z=(c-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+c)/d,this._z=(r+a)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-a)/d,this._x=(s+c)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(c-s)/d,this._x=(r+a)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,o=e._x,l=e._y,a=e._z,f=e._w;return this._x=n*f+c*o+s*a-r*l,this._y=s*f+c*l+r*o-n*a,this._z=r*f+c*a+n*l-s*o,this._w=c*f-n*o-s*l-r*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,o=c*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*c+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let a=Math.sqrt(l),f=Math.atan2(a,o),u=Math.sin((1-e)*f)/a,h=Math.sin(e*f)/a;return this._w=c*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,o=t.z,l=t.w,a=2*(c*s-o*n),f=2*(o*e-r*s),u=2*(r*n-c*e);return this.x=e+l*a+c*u-o*f,this.y=n+l*f+o*a-r*u,this.z=s+l*u+r*f-c*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*c-n*l,this.z=n*o-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new tt,pu=new Ae,Oi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,o=r.count;c<o;c++)t.isMesh===!0?t.getVertexPosition(c,Si):Si.fromBufferAttribute(r,c),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),sa.subVectors(this.max,go),mr.subVectors(t.a,go),gr.subVectors(t.b,go),xr.subVectors(t.c,go),ps.subVectors(gr,mr),ms.subVectors(xr,gr),Hs.subVectors(mr,xr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Hs.z,Hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Hs.z,0,-Hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Hs.y,Hs.x,0];return!Qc(e,mr,gr,xr,sa)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,mr,gr,xr,sa))?!1:(ra.crossVectors(ps,ms),e=[ra.x,ra.y,ra.z],Qc(e,mr,gr,xr,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ji=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Si=new tt,ia=new Oi,mr=new tt,gr=new tt,xr=new tt,ps=new tt,ms=new tt,Hs=new tt,go=new tt,sa=new tt,ra=new tt,Gs=new tt;function Qc(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),a=e.dot(Gs),f=n.dot(Gs);if(Math.max(-Math.max(l,a,f),Math.min(l,a,f))>o)return!1}return!0}var cp=new Oi,xo=new tt,tl=new tt,Ri=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(tl)),this.expandByPoint(xo.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new tt,el=new tt,oa=new tt,gs=new tt,nl=new tt,aa=new tt,il=new tt,Or=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){el.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,c=-this.direction.dot(oa),o=gs.dot(this.direction),l=-gs.dot(oa),a=gs.lengthSq(),f=Math.abs(1-c*c),u,h,d,p;if(f>0)if(u=c*l-o,h=c*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+c*h+2*o)+h*(c*u+h+2*l)+a}else h=r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;else h=-r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;else h<=-p?(u=Math.max(0,-(-c*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+a):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+a):(u=Math.max(0,-(c*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+a);else h=c>0?-r:r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(el).addScaledVector(oa,h),d}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),o=n-c,l=n+c;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,o,l,a=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return a>=0?(n=(t.min.x-h.x)*a,s=(t.max.x-h.x)*a):(n=(t.max.x-h.x)*a,s=(t.min.x-h.x)*a),f>=0?(r=(t.min.y-h.y)*f,c=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,c=(t.min.y-h.y)*f),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){nl.subVectors(e,t),aa.subVectors(n,t),il.crossVectors(nl,aa);let c=this.direction.dot(il),o;if(c>0){if(s)return null;o=1}else if(c<0)o=-1,c=-c;else return null;gs.subVectors(this.origin,t);let l=o*this.direction.dot(aa.crossVectors(gs,aa));if(l<0)return null;let a=o*this.direction.dot(nl.cross(gs));if(a<0||l+a>c)return null;let f=-o*gs.dot(il);return f<0?null:this.at(f/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,c,o,l,a,f,u,h,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,o,l,a,f,u,h,d,p,x,g)}set(t,e,n,s,r,c,o,l,a,f,u,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=c,m[9]=o,m[13]=l,m[2]=a,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),c=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),o=Math.sin(n),l=Math.cos(s),a=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=c*f,d=c*u,p=o*f,x=o*u;e[0]=l*f,e[4]=-l*u,e[8]=a,e[1]=d+p*a,e[5]=h-x*a,e[9]=-o*l,e[2]=x-h*a,e[6]=p+d*a,e[10]=c*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=a*f,x=a*u;e[0]=h+x*o,e[4]=p*o-d,e[8]=c*a,e[1]=c*u,e[5]=c*f,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=c*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=a*f,x=a*u;e[0]=h-x*o,e[4]=-c*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=c*f,e[9]=x-h*o,e[2]=-c*a,e[6]=o,e[10]=c*l}else if(t.order==="ZYX"){let h=c*f,d=c*u,p=o*f,x=o*u;e[0]=l*f,e[4]=p*a-d,e[8]=h*a+x,e[1]=l*u,e[5]=x*a+h,e[9]=d*a-p,e[2]=-a,e[6]=o*l,e[10]=c*l}else if(t.order==="YZX"){let h=c*l,d=c*a,p=o*l,x=o*a;e[0]=l*f,e[4]=x-h*u,e[8]=p*u+d,e[1]=u,e[5]=c*f,e[9]=-o*f,e[2]=-a*f,e[6]=d*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=c*l,d=c*a,p=o*l,x=o*a;e[0]=l*f,e[4]=-u,e[8]=a*f,e[1]=h*u+x,e[5]=c*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,fp)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),xs.crossVectors(n,ni),xs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),xs.crossVectors(n,ni)),xs.normalize(),ca.crossVectors(ni,xs),s[0]=xs.x,s[4]=ca.x,s[8]=ni.x,s[1]=xs.y,s[5]=ca.y,s[9]=ni.y,s[2]=xs.z,s[6]=ca.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],o=n[4],l=n[8],a=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],S=n[7],v=n[11],w=n[15],y=s[0],M=s[4],A=s[8],b=s[12],E=s[1],P=s[5],O=s[9],C=s[13],I=s[2],U=s[6],N=s[10],z=s[14],k=s[3],D=s[7],T=s[11],F=s[15];return r[0]=c*y+o*E+l*I+a*k,r[4]=c*M+o*P+l*U+a*D,r[8]=c*A+o*O+l*N+a*T,r[12]=c*b+o*C+l*z+a*F,r[1]=f*y+u*E+h*I+d*k,r[5]=f*M+u*P+h*U+d*D,r[9]=f*A+u*O+h*N+d*T,r[13]=f*b+u*C+h*z+d*F,r[2]=p*y+x*E+g*I+m*k,r[6]=p*M+x*P+g*U+m*D,r[10]=p*A+x*O+g*N+m*T,r[14]=p*b+x*C+g*z+m*F,r[3]=_*y+S*E+v*I+w*k,r[7]=_*M+S*P+v*U+w*D,r[11]=_*A+S*O+v*N+w*T,r[15]=_*b+S*C+v*z+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],o=t[5],l=t[9],a=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*a*u-r*o*h+n*a*h+s*o*d-n*l*d)+x*(+e*l*d-e*a*h+r*c*h-s*c*d+s*a*f-r*l*f)+g*(+e*a*u-e*o*d-r*c*u+n*c*d+r*o*f-n*a*f)+m*(-s*o*f-e*l*u+e*o*h+s*c*u-n*c*h+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],a=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*a-x*h*a+x*l*d-o*g*d-u*l*m+o*h*m,S=p*h*a-f*g*a-p*l*d+c*g*d+f*l*m-c*h*m,v=f*x*a-p*u*a+p*o*d-c*x*d-f*o*m+c*u*m,w=p*u*l-f*x*l-p*o*h+c*x*h+f*o*g-c*u*g,y=e*_+n*S+s*v+r*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=_*M,t[1]=(x*h*r-u*g*r-x*s*d+n*g*d+u*s*m-n*h*m)*M,t[2]=(o*g*r-x*l*r+x*s*a-n*g*a-o*s*m+n*l*m)*M,t[3]=(u*l*r-o*h*r-u*s*a+n*h*a+o*s*d-n*l*d)*M,t[4]=S*M,t[5]=(f*g*r-p*h*r+p*s*d-e*g*d-f*s*m+e*h*m)*M,t[6]=(p*l*r-c*g*r-p*s*a+e*g*a+c*s*m-e*l*m)*M,t[7]=(c*h*r-f*l*r+f*s*a-e*h*a-c*s*d+e*l*d)*M,t[8]=v*M,t[9]=(p*u*r-f*x*r-p*n*d+e*x*d+f*n*m-e*u*m)*M,t[10]=(c*x*r-p*o*r+p*n*a-e*x*a-c*n*m+e*o*m)*M,t[11]=(f*o*r-c*u*r-f*n*a+e*u*a+c*n*d-e*o*d)*M,t[12]=w*M,t[13]=(f*x*s-p*u*s+p*n*h-e*x*h-f*n*g+e*u*g)*M,t[14]=(p*o*s-c*x*s-p*n*l+e*x*l+c*n*g-e*o*g)*M,t[15]=(c*u*s-f*o*s+f*n*l-e*u*l-c*n*h+e*o*h)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,o=t.y,l=t.z,a=r*c,f=r*o;return this.set(a*c+n,a*o-s*l,a*l+s*o,0,a*o+s*l,f*o+n,f*l-s*c,0,a*l-s*o,f*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,o=e._z,l=e._w,a=r+r,f=c+c,u=o+o,h=r*a,d=r*f,p=r*u,x=c*f,g=c*u,m=o*u,_=l*a,S=l*f,v=l*u,w=n.x,y=n.y,M=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(h+m))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(p+S)*M,s[9]=(g-_)*M,s[10]=(1-(h+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),c=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ti.copy(this);let a=1/r,f=1/c,u=1/o;return Ti.elements[0]*=a,Ti.elements[1]*=a,Ti.elements[2]*=a,Ti.elements[4]*=f,Ti.elements[5]*=f,Ti.elements[6]*=f,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),n.x=r,n.y=c,n.z=o,this}makePerspective(t,e,n,s,r,c,o=is){let l=this.elements,a=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),d,p;if(o===is)d=-(c+r)/(c-r),p=-2*c*r/(c-r);else if(o===ka)d=-c/(c-r),p=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=a,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,o=is){let l=this.elements,a=1/(e-t),f=1/(n-s),u=1/(c-r),h=(e+t)*a,d=(n+s)*f,p,x;if(o===is)p=(c+r)*u,x=-2*u;else if(o===ka)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*a,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new tt,Ti=new pe,lp=new tt(0,0,0),fp=new tt(1,1,1),xs=new tt,ca=new tt,ni=new tt,mu=new pe,gu=new Ae,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],o=s[8],l=s[1],a=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(h,a),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-c,a)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,a));break;case"YZX":this._z=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,a),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,xu=new tt,yr=new Ae,Ki=new pe,la=new tt,vo=new tt,up=new tt,dp=new Ae,vu=new tt(1,0,0),yu=new tt(0,1,0),_u=new tt(0,0,1),bu={type:"added"},pp={type:"removed"},_r={type:"childadded",child:null},sl={type:"childremoved",child:null},$e=class i extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Ze,n=new Ae,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ce}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(vo,la,this.up):Ki.lookAt(la,vo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ki),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let a=0,f=l.length;a<f;a++){let u=l[a];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,a=this.material.length;l<a;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=c(t.geometries),l=c(t.materials),a=c(t.textures),f=c(t.images),u=c(t.shapes),h=c(t.skeletons),d=c(t.animations),p=c(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function c(o){let l=[];for(let a in o){let f=o[a];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new tt(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new tt,Qi=new tt,rl=new tt,ts=new tt,br=new tt,Mr=new tt,Mu=new tt,ol=new tt,al=new tt,cl=new tt,ll=new Me,fl=new Me,hl=new Me,Js=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ei.subVectors(s,e),Qi.subVectors(n,e),rl.subVectors(t,e);let c=Ei.dot(Ei),o=Ei.dot(Qi),l=Ei.dot(rl),a=Qi.dot(Qi),f=Qi.dot(rl),u=c*a-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(a*l-o*f)*h,p=(c*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,c,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(c,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,c){return ll.setScalar(0),fl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(ll,r.x),c.addScaledVector(fl,r.y),c.addScaledVector(hl,r.z),c}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),Qi.subVectors(t,e),Ei.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ei.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,o;br.subVectors(s,n),Mr.subVectors(r,n),ol.subVectors(t,n);let l=br.dot(ol),a=Mr.dot(ol);if(l<=0&&a<=0)return e.copy(n);al.subVectors(t,s);let f=br.dot(al),u=Mr.dot(al);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*a;if(h<=0&&l>=0&&f<=0)return c=l/(l-f),e.copy(n).addScaledVector(br,c);cl.subVectors(t,r);let d=br.dot(cl),p=Mr.dot(cl);if(p>=0&&d<=p)return e.copy(r);let x=d*a-l*p;if(x<=0&&a>=0&&p<=0)return o=a/(a-p),e.copy(n).addScaledVector(Mr,o);let g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return Mu.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(Mu,o);let m=1/(g+x+h);return c=x*m,o=h*m,e.copy(n).addScaledVector(br,c).addScaledVector(Mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},C1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=ep(t,1),e=qn(e,0,1),n=qn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=ul(c,r,t+1/3),this.g=ul(c,r,t),this.b=ul(c,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],o=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=C1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return ve.fromWorkingColorSpace(wn.copy(this),t),Math.round(qn(wn.r*255,0,255))*65536+Math.round(qn(wn.g*255,0,255))*256+Math.round(qn(wn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,c=Math.max(n,s,r),o=Math.min(n,s,r),l,a,f=(o+c)/2;if(o===c)l=0,a=0;else{let u=c-o;switch(a=f<=.5?u/(c+o):u/(2-c-o),c){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=a,t.l=f,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Sn){ve.fromWorkingColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(fa);let n=Zc(vs.h,fa.h,e),s=Zc(vs.s,fa.s,e),r=Zc(vs.l,fa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Tt;Tt.NAMES=C1;var mp=0,Bi=class extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Xr(),this.name="",this.blending=Rr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Cl,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==Zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Va=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new tt,ha=new Kt,je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array),r=Xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ou&&(t.usage=this.usage),t}};var Br=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ha=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=0,fi=new pe,dl=new $e,wr=new tt,ii=new Oi,yo=new Oi,un=new tt,Fe=class i extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A1(t)?Ha:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let c=t[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let o=e[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(ii.min,yo.min),ii.expandByPoint(un),un.addVectors(ii.max,yo.max),ii.expandByPoint(un)):(ii.expandByPoint(yo.min),ii.expandByPoint(yo.max))}ii.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,c=e.length;r<c;r++){let o=e[r],l=this.morphTargetsRelative;for(let a=0,f=o.count;a<f;a++)un.fromBufferAttribute(o,a),l&&(wr.fromBufferAttribute(t,a),un.add(wr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new tt,l[A]=new tt;let a=new tt,f=new tt,u=new tt,h=new Kt,d=new Kt,p=new Kt,x=new tt,g=new tt;function m(A,b,E){a.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),f.sub(a),u.sub(a),d.sub(h),p.sub(h);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),o[A].add(x),o[b].add(x),o[E].add(x),l[A].add(g),l[b].add(g),l[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let E=_[A],P=E.start,O=E.count;for(let C=P,I=P+O;C<I;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new tt,v=new tt,w=new tt,y=new tt;function M(A){w.fromBufferAttribute(s,A),y.copy(w);let b=o[A];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(y,b);let P=v.dot(l[A])<0?-1:1;c.setXYZW(A,S.x,S.y,S.z,P)}for(let A=0,b=_.length;A<b;++A){let E=_[A],P=E.start,O=E.count;for(let C=P,I=P+O;C<I;C+=3)M(t.getX(C+0)),M(t.getX(C+1)),M(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new tt,r=new tt,c=new tt,o=new tt,l=new tt,a=new tt,f=new tt,u=new tt;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),c.fromBufferAttribute(e,g),f.subVectors(c,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),o.add(f),l.add(f),a.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),c.fromBufferAttribute(e,h+2),f.subVectors(c,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let a=o.array,f=o.itemSize,u=o.normalized,h=new a.constructor(l.length*f),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let m=0;m<f;m++)h[p++]=a[d++]}return new je(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],a=t(l,n);e.setAttribute(o,a)}let r=this.morphAttributes;for(let o in r){let l=[],a=r[o];for(let f=0,u=a.length;f<u;f++){let h=a[f],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,l=c.length;o<l;o++){let a=c[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let a=n[l];t.data.attributes[l]=a.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],f=[];for(let u=0,h=a.length;u<h;u++){let d=a[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let a in s){let f=s[a];this.setAttribute(a,f.clone(e))}let r=t.morphAttributes;for(let a in r){let f=[],u=r[a];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[a]=f}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let a=0,f=c.length;a<f;a++){let u=c[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wu=new pe,Ws=new Or,ua=new Ri,Su=new tt,da=new tt,pa=new tt,ma=new tt,pl=new tt,ga=new tt,Tu=new tt,xa=new tt,we=class extends $e{constructor(t=new Fe,e=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let l=0,a=r.length;l<a;l++){let f=o[l],u=r[l];f!==0&&(pl.fromBufferAttribute(u,t),c?ga.addScaledVector(pl,f):ga.addScaledVector(pl.sub(e),f))}e.add(ga)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ua.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ua,Su)===null||Ws.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,o=r.index,l=r.attributes.position,a=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(c))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=c[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=S;v<w;v+=3){let y=o.getX(v),M=o.getX(v+1),A=o.getX(v+2);s=va(this,m,t,n,a,f,u,y,M,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);s=va(this,c,t,n,a,f,u,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=c[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=S;v<w;v+=3){let y=v,M=v+1,A=v+2;s=va(this,m,t,n,a,f,u,y,M,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,S=g+1,v=g+2;s=va(this,c,t,n,a,f,u,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xp(i,t,e,n,s,r,c,o){let l;if(t.side===An?l=n.intersectTriangle(c,r,s,!0,o):l=n.intersectTriangle(s,r,c,t.side===ws,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(xa);return a<e.near||a>e.far?null:{distance:a,point:xa.clone(),object:i}}function va(i,t,e,n,s,r,c,o,l,a){i.getVertexPosition(o,da),i.getVertexPosition(l,pa),i.getVertexPosition(a,ma);let f=xp(i,t,e,n,da,pa,ma,Tu);if(f){let u=new tt;Js.getBarycoord(Tu,da,pa,ma,u),s&&(f.uv=Js.getInterpolatedAttribute(s,o,l,a,u,new Kt)),r&&(f.uv1=Js.getInterpolatedAttribute(r,o,l,a,u,new Kt)),c&&(f.normal=Js.getInterpolatedAttribute(c,o,l,a,u,new tt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c:a,normal:new tt,materialIndex:0};Js.getNormal(da,pa,ma,h.normal),f.face=h,f.barycoord=u}return f}var Qs=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let o=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],a=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,c,r,0),p("z","y","x",1,-1,n,e,-t,c,r,1),p("x","z","y",1,1,t,n,e,s,c,2),p("x","z","y",1,-1,t,n,-e,s,c,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function p(x,g,m,_,S,v,w,y,M,A,b){let E=v/M,P=w/A,O=v/2,C=w/2,I=y/2,U=M+1,N=A+1,z=0,k=0,D=new tt;for(let T=0;T<N;T++){let F=T*P-C;for(let L=0;L<U;L++){let B=L*E-O;D[x]=B*_,D[g]=F*S,D[m]=I,a.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[m]=y>0?1:-1,f.push(D.x,D.y,D.z),u.push(L/M),u.push(1-T/A),z+=1}}for(let T=0;T<A;T++)for(let F=0;F<M;F++){let L=h+F+U*T,B=h+F+U*(T+1),R=h+(F+1)+U*(T+1),H=h+(F+1)+U*T;l.push(L,B,H),l.push(B,R,H),k+=6}o.addGroup(d,k,b),d+=k,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Vr(i[e]);for(let s in n)t[s]=n[s]}return t}function vp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function R1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var yp={clone:Vr,merge:Ln},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ts=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new tt,Eu=new Kt,Au=new Kt,Tn=class extends Ts{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=df*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return df*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Au),e.subVectors(Au,Eu)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,a=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/a,s*=c.width/l,n*=c.height/a}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sr=-90,Tr=1,xf=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Sr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Sr,Tr,t,e);r.layers=this.layers,this.add(r);let c=new Tn(Sr,Tr,t,e);c.layers=this.layers,this.add(c);let o=new Tn(Sr,Tr,t,e);o.layers=this.layers,this.add(o);let l=new Tn(Sr,Tr,t,e);l.layers=this.layers,this.add(l);let a=new Tn(Sr,Tr,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,o,l]=e;for(let a of e)this.remove(a);if(t===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,o,l,a,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,a),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends Cn{constructor(t,e,n,s,r,c,o,l,a,f){t=t!==void 0?t:[],e=e!==void 0?e:Ur,super(t,e,n,s,r,c,o,l,a,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vf=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qs(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:bs});r.uniforms.tEquirect.value=e;let c=new we(s,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=jn),new xf(1,10,this).update(t,c),e.minFilter=o,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},ml=new tt,Mp=new tt,wp=new ce,ns=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Ri,ya=new tt,Co=class{constructor(t=new ns,e=new ns,n=new ns,s=new ns,r=new ns,c=new ns){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=is){let n=this.planes,s=t.elements,r=s[0],c=s[1],o=s[2],l=s[3],a=s[4],f=s[5],u=s[6],h=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,h-a,g-d,v-m).normalize(),n[1].setComponents(l+r,h+a,g+d,v+m).normalize(),n[2].setComponents(l+c,h+f,g+p,v+_).normalize(),n[3].setComponents(l-c,h-f,g-p,v-_).normalize(),n[4].setComponents(l-o,h-u,g-x,v-S).normalize(),e===is)n[5].setComponents(l+o,h+u,g+x,v+S).normalize();else if(e===ka)n[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function P1(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sp(i){let t=new WeakMap;function e(o,l){let a=o.array,f=o.usage,u=a.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,a,f),o.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,a){let f=l.array,u=l.updateRanges;if(i.bindBuffer(a,o),u.length===0)i.bufferSubData(a,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(a,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=t.get(o);if(a===void 0)t.set(o,e(o,l));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,o,l),a.version=o.version}}return{get:s,remove:r,update:c}}var Vi=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,o=Math.floor(n),l=Math.floor(s),a=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let _=m*h-c;for(let S=0;S<a;S++){let v=S*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+a*m,v=_+a*(m+1),w=_+1+a*(m+1),y=_+1+a*m;d.push(S,v,y),d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e2="gl_FragColor = linearToOutputTexel( gl_FragColor );",n2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i2=`#ifdef USE_ENVMAP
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
#endif`,s2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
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
#endif`,c2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u2=`#ifdef USE_GRADIENTMAP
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
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g2=`uniform bool receiveShadow;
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
#endif`,x2=`#ifdef USE_ENVMAP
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
#endif`,v2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M2=`PhysicalMaterial material;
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
#endif`,w2=`struct PhysicalMaterial {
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
}`,S2=`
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
#endif`,T2=`#if defined( RE_IndirectDiffuse )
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
#endif`,E2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U2=`#if defined( USE_POINTS_UV )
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
#endif`,N2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B2=`#ifdef USE_MORPHTARGETS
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
#endif`,V2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y2=`#ifdef USE_NORMALMAP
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
#endif`,j2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Tm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Dm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Vm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,e3=`uniform vec3 color;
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
}`,n3=`uniform float rotation;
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
}`,i3=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Ap,alphamap_pars_fragment:Cp,alphatest_fragment:Rp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Dp,batching_pars_vertex:Lp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:jp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:$p,displacementmap_vertex:Kp,emissivemap_fragment:Qp,emissivemap_pars_fragment:t2,colorspace_fragment:e2,colorspace_pars_fragment:n2,envmap_fragment:i2,envmap_common_pars_fragment:s2,envmap_pars_fragment:r2,envmap_pars_vertex:o2,envmap_physical_pars_fragment:x2,envmap_vertex:a2,fog_vertex:c2,fog_pars_vertex:l2,fog_fragment:f2,fog_pars_fragment:h2,gradientmap_pars_fragment:u2,lightmap_pars_fragment:d2,lights_lambert_fragment:p2,lights_lambert_pars_fragment:m2,lights_pars_begin:g2,lights_toon_fragment:v2,lights_toon_pars_fragment:y2,lights_phong_fragment:_2,lights_phong_pars_fragment:b2,lights_physical_fragment:M2,lights_physical_pars_fragment:w2,lights_fragment_begin:S2,lights_fragment_maps:T2,lights_fragment_end:E2,logdepthbuf_fragment:A2,logdepthbuf_pars_fragment:C2,logdepthbuf_pars_vertex:R2,logdepthbuf_vertex:P2,map_fragment:I2,map_pars_fragment:D2,map_particle_fragment:L2,map_particle_pars_fragment:U2,metalnessmap_fragment:N2,metalnessmap_pars_fragment:F2,morphinstance_vertex:k2,morphcolor_vertex:z2,morphnormal_vertex:O2,morphtarget_pars_vertex:B2,morphtarget_vertex:V2,normal_fragment_begin:H2,normal_fragment_maps:G2,normal_pars_fragment:W2,normal_pars_vertex:X2,normal_vertex:q2,normalmap_pars_fragment:Y2,clearcoat_normal_fragment_begin:j2,clearcoat_normal_fragment_maps:Z2,clearcoat_pars_fragment:J2,iridescence_pars_fragment:$2,opaque_fragment:K2,packing:Q2,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:am,shadowmap_vertex:cm,shadowmask_pars_fragment:lm,skinbase_vertex:fm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:_m,uv_pars_vertex:bm,uv_vertex:Mm,worldpos_vertex:wm,background_vert:Sm,background_frag:Tm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Im,distanceRGBA_vert:Dm,distanceRGBA_frag:Lm,equirect_vert:Um,equirect_frag:Nm,linedashed_vert:Fm,linedashed_frag:km,meshbasic_vert:zm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:Vm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:jm,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:$m,points_vert:Km,points_frag:Qm,shadow_vert:t3,shadow_frag:e3,sprite_vert:n3,sprite_frag:i3},Ut={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Yn={basic:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ln([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ln([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ln([Ut.points,Ut.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ln([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ln([Ut.common,Ut.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ln([Ut.sprite,Ut.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ln([Ut.common,Ut.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ln([Ut.lights,Ut.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Yn.physical={uniforms:Ln([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var _a={r:0,b:0,g:0},qs=new Ze,s3=new pe;function r3(i,t,e,n,s,r,c){let o=new Tt(0),l=r===!0?0:1,a,f,u=null,h=0,d=null;function p(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function x(_){let S=!1,v=p(_);v===null?m(o,l):v&&v.isColor&&(m(v,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,c):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,S){let v=p(S);v&&(v.isCubeTexture||v.mapping===ac)?(f===void 0&&(f=new we(new Qs(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Vr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qs.copy(S.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(s3.makeRotationFromEuler(qs)),f.material.toneMapped=ve.getTransfer(v.colorSpace)!==Pe,(u!==v||h!==v.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new we(new Vi(2,2),new dn({name:"BackgroundMaterial",uniforms:Vr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=ve.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),a.layers.enableAll(),_.unshift(a,a.geometry,a.material,0,0,null))}function m(_,S){_.getRGB(_a,R1(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,S,c)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:x,addToRenderList:g}}function o3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,c=!1;function o(E,P,O,C,I){let U=!1,N=u(C,O,P);r!==N&&(r=N,a(r.object)),U=d(E,C,O,I),U&&p(E,C,O,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(U||c)&&(c=!1,v(E,P,O,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function a(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,P,O){let C=O.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let U=I[P.id];U===void 0&&(U={},I[P.id]=U);let N=U[C];return N===void 0&&(N=h(l()),U[C]=N),N}function h(E){let P=[],O=[],C=[];for(let I=0;I<e;I++)P[I]=0,O[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:C,object:E,attributes:{},index:null}}function d(E,P,O,C){let I=r.attributes,U=P.attributes,N=0,z=O.getAttributes();for(let k in z)if(z[k].location>=0){let T=I[k],F=U[k];if(F===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(F=E.instanceColor)),T===void 0||T.attribute!==F||F&&T.data!==F.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function p(E,P,O,C){let I={},U=P.attributes,N=0,z=O.getAttributes();for(let k in z)if(z[k].location>=0){let T=U[k];T===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(T=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(T=E.instanceColor));let F={};F.attribute=T,T&&T.data&&(F.data=T.data),I[k]=F,N++}r.attributes=I,r.attributesNum=N,r.index=C}function x(){let E=r.newAttributes;for(let P=0,O=E.length;P<O;P++)E[P]=0}function g(E){m(E,0)}function m(E,P){let O=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;O[E]=1,C[E]===0&&(i.enableVertexAttribArray(E),C[E]=1),I[E]!==P&&(i.vertexAttribDivisor(E,P),I[E]=P)}function _(){let E=r.newAttributes,P=r.enabledAttributes;for(let O=0,C=P.length;O<C;O++)P[O]!==E[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function S(E,P,O,C,I,U,N){N===!0?i.vertexAttribIPointer(E,P,O,I,U):i.vertexAttribPointer(E,P,O,C,I,U)}function v(E,P,O,C){x();let I=C.attributes,U=O.getAttributes(),N=P.defaultAttributeValues;for(let z in U){let k=U[z];if(k.location>=0){let D=I[z];if(D===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(D=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(D=E.instanceColor)),D!==void 0){let T=D.normalized,F=D.itemSize,L=t.get(D);if(L===void 0)continue;let B=L.buffer,R=L.type,H=L.bytesPerElement,q=R===i.INT||R===i.UNSIGNED_INT||D.gpuType===jf;if(D.isInterleavedBufferAttribute){let Z=D.data,K=Z.stride,it=D.offset;if(Z.isInstancedInterleavedBuffer){for(let W=0;W<k.locationSize;W++)m(k.location+W,Z.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let W=0;W<k.locationSize;W++)g(k.location+W);i.bindBuffer(i.ARRAY_BUFFER,B);for(let W=0;W<k.locationSize;W++)S(k.location+W,F/k.locationSize,R,T,K*H,(it+F/k.locationSize*W)*H,q)}else{if(D.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,D.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<k.locationSize;Z++)g(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Z=0;Z<k.locationSize;Z++)S(k.location+Z,F/k.locationSize,R,T,F*H,F/k.locationSize*Z*H,q)}}else if(N!==void 0){let T=N[z];if(T!==void 0)switch(T.length){case 2:i.vertexAttrib2fv(k.location,T);break;case 3:i.vertexAttrib3fv(k.location,T);break;case 4:i.vertexAttrib4fv(k.location,T);break;default:i.vertexAttrib1fv(k.location,T)}}}}_()}function w(){A();for(let E in n){let P=n[E];for(let O in P){let C=P[O];for(let I in C)f(C[I].object),delete C[I];delete P[O]}delete n[E]}}function y(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let O in P){let C=P[O];for(let I in C)f(C[I].object),delete C[I];delete P[O]}delete n[E.id]}function M(E){for(let P in n){let O=n[P];if(O[E.id]===void 0)continue;let C=O[E.id];for(let I in C)f(C[I].object),delete C[I];delete O[E.id]}}function A(){b(),c=!0,r!==s&&(r=s,a(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function a3(i,t,e){let n;function s(a){n=a}function r(a,f){i.drawArrays(n,a,f),e.update(f,n,1)}function c(a,f,u){u!==0&&(i.drawArraysInstanced(n,a,f,u),e.update(f,n,u))}function o(a,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];e.update(d,n,1)}function l(a,f,u,h){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<a.length;p++)c(a[p],f[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,a,0,f,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x]*h[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(M){return!(M!==hi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let A=M===No&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==rs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ai&&!A)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",f=l(a);f!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",f,"instead."),a=f);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:c,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:y}}function l3(i){let t=this,e=null,n=0,s=!1,r=!1,c=new ns,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):a();else{let _=r?0:n,S=_*4,v=m.clippingState||null;l.value=v,v=f(p,h,S,d);for(let w=0;w!==S;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function a(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=d;S!==x;++S,v+=4)c.copy(u[S]).applyMatrix4(_,o),c.normal.toArray(g,v),g[v+3]=c.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function f3(i){let t=new WeakMap;function e(c,o){return o===Fl?c.mapping=Ur:o===kl&&(c.mapping=Nr),c}function n(c){if(c&&c.isTexture){let o=c.mapping;if(o===Fl||o===kl)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let a=new vf(l.height);return a.fromEquirectangularTexture(i,c),t.set(c,a),c.addEventListener("dispose",s),e(a.texture,c.mapping)}else return null}}return c}function s(c){let o=c.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wa=class extends Ts{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,c=r+a*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,c,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cr=4,Cu=[.125,.215,.35,.446,.526,.582],$s=20,gl=new Wa,Ru=new Tt,xl=null,vl=0,yl=0,_l=!1,js=(1+Math.sqrt(5))/2,Er=1/js,Pu=[new tt(-js,Er,0),new tt(js,Er,0),new tt(-Er,0,js),new tt(Er,0,js),new tt(0,js,-Er),new tt(0,js,Er),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,vl,yl),this._renderer.xr.enabled=_l,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:No,format:hi,colorSpace:Wr,depthBuffer:!1},s=Iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h3(r)),this._blurMaterial=u3(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,n,s){let o=new Tn(90,1,e,n),l=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(Ru),f.toneMapping=Ms,f.autoClear=!1;let d=new Va({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),p=new we(new Qs,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Ru),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(a[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,a[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,a[m]));let S=this._cubeSize;ba(s,_*S,m>2?S:0,S,S),f.setRenderTarget(s),x&&f.render(p,o),f.render(t,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ur||t.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,gl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pu[(s-r-1)%Pu.length];this._blur(t,r-1,r,c,o)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,o){let l=this._renderer,a=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new we(this._lodPlanes[s],a),h=a.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$s-1),x=r/p,g=isFinite(r)?1+Math.floor(f*x):$s;g>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$s}`);let m=[],_=0;for(let M=0;M<$s;++M){let A=M/x,b=Math.exp(-A*A/2);m.push(b),M===0?_+=b:M<g&&(_+=2*b)}for(let M=0;M<m.length;M++)m[M]=m[M]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=c==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-n;let v=this._sizeLods[s],w=3*v*(s>S-Cr?s-S+Cr:0),y=4*(this._cubeSize-v);ba(e,w,y,3*v,2*v),l.setRenderTarget(e),l.render(u,gl)}};function h3(i){let t=[],e=[],n=[],s=i,r=i-Cr+1+Cu.length;for(let c=0;c<r;c++){let o=Math.pow(2,s);e.push(o);let l=1/o;c>i-Cr?l=Cu[c-i+Cr-1]:c===0&&(l=0),n.push(l);let a=1/(o-2),f=-a,u=1+a,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),S=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let y=0;y<d;y++){let M=y%3*2/3-1,A=y>2?0:-1,b=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];_.set(b,x*p*y),S.set(h,g*p*y);let E=[y,y,y,y,y,y];v.set(E,m*p*y)}let w=new Fe;w.setAttribute("position",new je(_,x)),w.setAttribute("uv",new je(S,g)),w.setAttribute("faceIndex",new je(v,m)),t.push(w),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Iu(i,t,e){let n=new oi(i,t,e);return n.texture.mapping=ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u3(i,t,e){let n=new Float32Array($s),s=new tt(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Du(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Lu(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function d3(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,a=l===Fl||l===kl,f=l===Ur||l===Nr;if(a||f){let u=t.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Xa(i)),u=a?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return a&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Xa(i)),u=a?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,a=6;for(let f=0;f<a;f++)o[f]!==void 0&&l++;return l===a}function r(o){let l=o.target;l.removeEventListener("dispose",r);let a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function p3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&So("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m3(i,t,e,n){let s={},r=new WeakMap;function c(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);for(let p in h.morphAttributes){let x=h.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}h.removeEventListener("dispose",c),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",c),s[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function a(u){let h=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let S=0,v=_.length;S<v;S+=3){let w=_[S+0],y=_[S+1],M=_[S+2];h.push(w,y,y,M,M,w)}}else if(p!==void 0){let _=p.array;x=p.version;for(let S=0,v=_.length/3-1;S<v;S+=3){let w=S+0,y=S+1,M=S+2;h.push(w,y,y,M,M,w)}}else return;let g=new(A1(h)?Ha:Br)(h,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&a(u)}else a(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function g3(i,t,e){let n;function s(h){n=h}let r,c;function o(h){r=h.type,c=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*c),e.update(d,n,1)}function a(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*c,p),e.update(d,n,p))}function f(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(h,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)a(h[m]/c,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=a,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function x3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,o){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v3(i,t,e){let n=new WeakMap,s=new Me;function r(c,o,l){let a=c.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let b=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*w*4*u),M=new zr(y,v,w,u);M.type=Ai,M.needsUpdate=!0;let A=S*4;for(let E=0;E<u;E++){let P=g[E],O=m[E],C=_[E],I=v*w*4*E;for(let U=0;U<P.count;U++){let N=U*A;d===!0&&(s.fromBufferAttribute(P,U),y[I+N+0]=s.x,y[I+N+1]=s.y,y[I+N+2]=s.z,y[I+N+3]=0),p===!0&&(s.fromBufferAttribute(O,U),y[I+N+4]=s.x,y[I+N+5]=s.y,y[I+N+6]=s.z,y[I+N+7]=0),x===!0&&(s.fromBufferAttribute(C,U),y[I+N+8]=s.x,y[I+N+9]=s.y,y[I+N+10]=s.z,y[I+N+11]=C.itemSize===4?s.w:1)}}h={count:u,texture:M,size:new Kt(v,w)},n.set(o,h),o.addEventListener("dispose",b)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let d=0;for(let x=0;x<a.length;x++)d+=a[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",a)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function y3(i,t,e,n){let s=new WeakMap;function r(l){let a=n.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==a&&(t.update(u),s.set(u,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==a&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,a))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==a&&(h.update(),s.set(h,a))}return u}function c(){s=new WeakMap}function o(l){let a=l.target;a.removeEventListener("dispose",o),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:r,dispose:c}}var Es=class extends Cn{constructor(t,e,n,s,r,c,o,l,a,f=Pr){if(f!==Pr&&f!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Pr&&(n=Ci),n===void 0&&f===kr&&(n=Fr),super(null,s,r,c,o,l,f,n,a),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},I1=new Cn,Uu=new Es(1,1),D1=new zr,L1=new gf,U1=new Ga,Nu=[],Fu=[],ku=new Float32Array(16),zu=new Float32Array(9),Ou=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),t!==0){n.toArray(r,0);for(let c=1,o=0;c!==t;++c)o+=e,i[c].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lc(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function M3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function w3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function S3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),on(e,n)}}function T3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),on(e,n)}}function E3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),on(e,n)}}function A3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function R3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function P3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function I3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function L3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function U3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function N3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=E1,r=Uu):r=I1,e.setTexture2D(t||r,s)}function F3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||L1,s)}function k3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||U1,s)}function z3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||D1,s)}function O3(i){switch(i){case 5126:return _3;case 35664:return b3;case 35665:return M3;case 35666:return w3;case 35674:return S3;case 35675:return T3;case 35676:return E3;case 5124:case 35670:return A3;case 35667:case 35671:return C3;case 35668:case 35672:return R3;case 35669:case 35673:return P3;case 5125:return I3;case 36294:return D3;case 36295:return L3;case 36296:return U3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return F3;case 35680:case 36300:case 36308:case 36293:return k3;case 36289:case 36303:case 36311:case 36292:return z3}}function B3(i,t){i.uniform1fv(this.addr,t)}function V3(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function H3(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function G3(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function W3(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X3(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q3(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y3(i,t){i.uniform1iv(this.addr,t)}function j3(i,t){i.uniform2iv(this.addr,t)}function Z3(i,t){i.uniform3iv(this.addr,t)}function J3(i,t){i.uniform4iv(this.addr,t)}function $3(i,t){i.uniform1uiv(this.addr,t)}function K3(i,t){i.uniform2uiv(this.addr,t)}function Q3(i,t){i.uniform3uiv(this.addr,t)}function t4(i,t){i.uniform4uiv(this.addr,t)}function e4(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||I1,r[c])}function n4(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||L1,r[c])}function i4(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||U1,r[c])}function s4(i,t,e){let n=this.cache,s=t.length,r=lc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||D1,r[c])}function r4(i){switch(i){case 5126:return B3;case 35664:return V3;case 35665:return H3;case 35666:return G3;case 35674:return W3;case 35675:return X3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return j3;case 35668:case 35672:return Z3;case 35669:case 35673:return J3;case 5125:return $3;case 36294:return K3;case 36295:return Q3;case 36296:return t4;case 35678:case 36198:case 36298:case 36306:case 35682:return e4;case 35679:case 36299:case 36307:return n4;case 35680:case 36300:case 36308:case 36293:return i4;case 36289:case 36303:case 36311:case 36292:return s4}}var yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O3(e.type)}},_f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r4(e.type)}},bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function o4(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),c=bl.lastIndex,o=r[1],l=r[2]==="]",a=r[3];if(l&&(o=o|0),a===void 0||a==="["&&c+2===s){Bu(e,a===void 0?new yf(o,i,t):new _f(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new bf(o),Bu(e,u)),e=u}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);o4(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function Vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a4=37297,c4=0;function l4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let o=c+1;n.push(`${o===t?">":" "} ${o}: ${e[c]}`)}return n.join(`
`)}var Hu=new ce;function f4(i){ve._getMatrix(Hu,ve.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case cc:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+l4(i.getShaderSource(t),c)}else return s}function h4(i,t){let e=f4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u4(i,t){let e;switch(t){case F0:e="Linear";break;case k0:e="Reinhard";break;case z0:e="Cineon";break;case O0:e="ACESFilmic";break;case V0:e="AgX";break;case H0:e="Neutral";break;case B0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ma=new tt;function d4(){ve.getLuminanceCoefficients(Ma);let i=Ma.x.toFixed(4),t=Ma.y.toFixed(4),e=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function m4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:o}}return e}function To(i){return i!==""}function Wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(i){return i.replace(x4,y4)}var v4=new Map;function y4(i,t){let e=ie[t];if(e===void 0){let n=v4.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mf(e)}var _4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(_4,b4)}function b4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function M4(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===es&&(t="SHADOWMAP_TYPE_VSM"),t}function w4(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S4(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Nr:t="ENVMAP_MODE_REFRACTION";break}return t}function T4(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yf:t="ENVMAP_BLENDING_MULTIPLY";break;case U0:t="ENVMAP_BLENDING_MIX";break;case N0:t="ENVMAP_BLENDING_ADD";break}return t}function E4(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function A4(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,o=e.fragmentShader,l=M4(e),a=w4(e),f=S4(e),u=T4(e),h=E4(e),d=p4(e),p=m4(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(To).join(`
`),m.length>0&&(m+=`
`)):(g=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),m=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ms?u4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,h4("linearToOutputTexel",e.outputColorSpace),d4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),c=Mf(c),c=Wu(c,e),c=Xu(c,e),o=Mf(o),o=Wu(o,e),o=Xu(o,e),c=qu(c),o=qu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=_+g+c,v=_+m+o,w=Vu(s,s.VERTEX_SHADER,S),y=Vu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(w).trim(),I=s.getShaderInfoLog(y).trim(),U=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,y);else{let z=Gu(s,w,"vertex"),k=Gu(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+z+`
`+k)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||I==="")&&(N=!1);N&&(P.diagnostics={runnable:U,programLog:O,vertexShader:{log:C,prefix:g},fragmentShader:{log:I,prefix:m}})}s.deleteShader(w),s.deleteShader(y),A=new Dr(s,x),b=g4(s,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,a4)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c4++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=y,this}var C4=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sf(t),e.set(t,n)),n}},Sf=class{constructor(t){this.id=C4++,this.code=t,this.usedTimes=0}};function R4(i,t,e,n,s,r,c){let o=new Ba,l=new wf,a=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return a.add(b),b===0?"uv":`uv${b}`}function g(b,E,P,O,C){let I=O.fog,U=C.geometry,N=b.isMeshStandardMaterial?O.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),k=z&&z.mapping===ac?z.image.height:null,D=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let T=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=T!==void 0?T.length:0,L=0;U.morphAttributes.position!==void 0&&(L=1),U.morphAttributes.normal!==void 0&&(L=2),U.morphAttributes.color!==void 0&&(L=3);let B,R,H,q;if(D){let At=Yn[D];B=At.vertexShader,R=At.fragmentShader}else B=b.vertexShader,R=b.fragmentShader,l.update(b),H=l.getVertexShaderID(b),q=l.getFragmentShaderID(b);let Z=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,W=C.isBatchedMesh===!0,V=!!b.map,$=!!b.matcap,rt=!!z,X=!!b.aoMap,et=!!b.lightMap,nt=!!b.bumpMap,ot=!!b.normalMap,lt=!!b.displacementMap,_t=!!b.emissiveMap,dt=!!b.metalnessMap,j=!!b.roughnessMap,G=b.anisotropy>0,at=b.clearcoat>0,xt=b.dispersion>0,yt=b.iridescence>0,pt=b.sheen>0,It=b.transmission>0,St=G&&!!b.anisotropyMap,Nt=at&&!!b.clearcoatMap,Qt=at&&!!b.clearcoatNormalMap,wt=at&&!!b.clearcoatRoughnessMap,Ft=yt&&!!b.iridescenceMap,zt=yt&&!!b.iridescenceThicknessMap,Gt=pt&&!!b.sheenColorMap,Dt=pt&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Mt=!!b.specularColorMap,Pt=!!b.specularIntensityMap,st=It&&!!b.transmissionMap,Et=It&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,ct=b.alphaTest>0,ut=!!b.alphaHash,bt=!!b.extensions,Lt=Ms;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let jt={shaderID:D,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:R,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:W,batchingColor:W&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Wr,alphaToCoverage:!!b.alphaToCoverage,map:V,matcap:$,envMap:rt,envMapMode:rt&&z.mapping,envMapCubeUVHeight:k,aoMap:X,lightMap:et,bumpMap:nt,normalMap:ot,displacementMap:h&&lt,emissiveMap:_t,normalMapObjectSpace:ot&&b.normalMapType===Y0,normalMapTangentSpace:ot&&b.normalMapType===eh,metalnessMap:dt,roughnessMap:j,anisotropy:G,anisotropyMap:St,clearcoat:at,clearcoatMap:Nt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:wt,dispersion:xt,iridescence:yt,iridescenceMap:Ft,iridescenceThicknessMap:zt,sheen:pt,sheenColorMap:Gt,sheenRoughnessMap:Dt,specularMap:Vt,specularColorMap:Mt,specularIntensityMap:Pt,transmission:It,transmissionMap:st,thicknessMap:Et,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Rr&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ct,alphaHash:ut,combine:b.combine,mapUv:V&&x(b.map.channel),aoMapUv:X&&x(b.aoMap.channel),lightMapUv:et&&x(b.lightMap.channel),bumpMapUv:nt&&x(b.bumpMap.channel),normalMapUv:ot&&x(b.normalMap.channel),displacementMapUv:lt&&x(b.displacementMap.channel),emissiveMapUv:_t&&x(b.emissiveMap.channel),metalnessMapUv:dt&&x(b.metalnessMap.channel),roughnessMapUv:j&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:Nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(b.sheenRoughnessMap.channel),specularMapUv:Vt&&x(b.specularMap.channel),specularColorMapUv:Mt&&x(b.specularColorMap.channel),specularIntensityMapUv:Pt&&x(b.specularIntensityMap.channel),transmissionMapUv:st&&x(b.transmissionMap.channel),thicknessMapUv:Et&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||G),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(V||Q),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:L,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:V&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Pe,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===An,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=a.has(1),jt.vertexUv2s=a.has(2),jt.vertexUv3s=a.has(3),a.clear(),jt}function m(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(E,b),S(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function S(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let E=p[b.type],P;if(E){let O=Yn[E];P=yp.clone(O.uniforms)}else P=b.uniforms;return P}function w(b,E){let P;for(let O=0,C=f.length;O<C;O++){let I=f[O];if(I.cacheKey===E){P=I,++P.usedTimes;break}}return P===void 0&&(P=new A4(i,E,b,r),f.push(P)),P}function y(b){if(--b.usedTimes===0){let E=f.indexOf(b);f[E]=f[f.length-1],f.pop(),b.destroy()}}function M(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:M,programs:f,dispose:A}}function P4(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let o=i.get(c);return o===void 0&&(o={},i.set(c,o)),o}function n(c){i.delete(c)}function s(c,o,l){i.get(c)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(u,h,d,p,x,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,h,d,p,x,g){let m=c(u,h,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,h,d,p,x,g){let m=c(u,h,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function a(u,h){e.length>1&&e.sort(u||I4),n.length>1&&n.sort(h||ju),s.length>1&&s.sort(h||ju)}function f(){for(let u=t,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:a}}function D4(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new Zu,i.set(n,[c])):s>=r.length?(c=new Zu,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function L4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new Tt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function U4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var N4=0;function F4(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k4(i){let t=new L4,e=U4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new tt);let s=new tt,r=new pe,c=new pe;function o(a){let f=0,u=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,S=0,v=0,w=0,y=0,M=0;a.sort(F4);for(let b=0,E=a.length;b<E;b++){let P=a[b],O=P.color,C=P.intensity,I=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=O.r*C,u+=O.g*C,h+=O.b*C;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],C);M++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,k=e.get(P);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,_++}n.directional[d]=N,d++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(O).multiplyScalar(C),N.distance=I,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[x]=N;let z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,z.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[x]=z.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=U,v++}x++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(O).multiplyScalar(C),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=N,g++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let z=P.shadow,k=e.get(P);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=N,p++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(C),N.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[m]=N,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=M,n.version=N4++)}function l(a,f){let u=0,h=0,d=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,_=a.length;m<_;m++){let S=a[m];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),c.identity(),r.copy(S.matrixWorld),r.premultiply(g),c.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(c),v.halfHeight.applyMatrix4(c),p++}else if(S.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Ju(i){let t=new k4(i),e=[],n=[];function s(f){a.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function c(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}let a={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:a,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:c}}function z4(i){let t=new WeakMap;function e(s,r=0){let c=t.get(s),o;return c===void 0?(o=new Ju(i),t.set(s,[o])):r>=c.length?(o=new Ju(i),c.push(o)):o=c[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tf=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ef=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},O4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B4=`uniform sampler2D shadow_pass;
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
}`;function V4(i,t,e){let n=new Co,s=new Kt,r=new Kt,c=new Me,o=new Tf({depthPacking:q0}),l=new Ef,a={},f=e.maxTextureSize,u={[ws]:An,[An]:ws,[En]:En},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:O4,fragmentShader:B4}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let m=this.type;this.render=function(y,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bs),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=m!==es&&this.type===es,I=m===es&&this.type!==es;for(let U=0,N=y.length;U<N;U++){let z=y[U],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let D=k.getFrameExtents();if(s.multiply(D),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/D.x),s.x=r.x*D.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/D.y),s.y=r.y*D.y,k.mapSize.y=r.y)),k.map===null||C===!0||I===!0){let F=this.type!==es?{minFilter:ri,magFilter:ri}:{};k.map!==null&&k.map.dispose(),k.map=new oi(s.x,s.y,F),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let T=k.getViewportCount();for(let F=0;F<T;F++){let L=k.getViewport(F);c.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),O.viewport(c),k.updateMatrices(z,F),n=k.getFrustum(),v(M,A,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===es&&_(k,A),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,E,P)};function _(y,M){let A=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new oi(s.x,s.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(M,null,A,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(M,null,A,d,x,null)}function S(y,M,A,b){let E=null,P=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=A.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let O=E.uuid,C=M.uuid,I=a[O];I===void 0&&(I={},a[O]=I);let U=I[C];U===void 0&&(U=E.clone(),I[C]=U,M.addEventListener("dispose",w)),E=U}if(E.visible=M.visible,E.wireframe=M.wireframe,b===es?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:u[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=A}return E}function v(y,M,A,b,E){if(y.visible===!1)return;if(y.layers.test(M.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===es)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);let C=t.update(y),I=y.material;if(Array.isArray(I)){let U=C.groups;for(let N=0,z=U.length;N<z;N++){let k=U[N],D=I[k.materialIndex];if(D&&D.visible){let T=S(y,D,b,E);y.onBeforeShadow(i,y,M,A,C,T,k),i.renderBufferDirect(A,null,C,T,y,k),y.onAfterShadow(i,y,M,A,C,T,k)}}}else if(I.visible){let U=S(y,I,b,E);y.onBeforeShadow(i,y,M,A,C,U,null),i.renderBufferDirect(A,null,C,U,y,null),y.onAfterShadow(i,y,M,A,C,U,null)}}let O=y.children;for(let C=0,I=O.length;C<I;C++)v(O[C],M,A,b,E)}function w(y){y.target.removeEventListener("dispose",w);for(let A in a){let b=a[A],E=y.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var H4={[Rl]:Pl,[Il]:Ul,[Dl]:Nl,[Lr]:Ll,[Pl]:Rl,[Ul]:Il,[Nl]:Dl,[Ll]:Lr};function G4(i,t){function e(){let st=!1,Et=new Me,Y=null,Q=new Me(0,0,0,0);return{setMask:function(ct){Y!==ct&&!st&&(i.colorMask(ct,ct,ct,ct),Y=ct)},setLocked:function(ct){st=ct},setClear:function(ct,ut,bt,Lt,jt){jt===!0&&(ct*=Lt,ut*=Lt,bt*=Lt),Et.set(ct,ut,bt,Lt),Q.equals(Et)===!1&&(i.clearColor(ct,ut,bt,Lt),Q.copy(Et))},reset:function(){st=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let st=!1,Et=!1,Y=null,Q=null,ct=null;return{setReversed:function(ut){if(Et!==ut){let bt=t.get("EXT_clip_control");Et?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT);let Lt=ct;ct=null,this.setClear(Lt)}Et=ut},getReversed:function(){return Et},setTest:function(ut){ut?Z(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!st&&(i.depthMask(ut),Y=ut)},setFunc:function(ut){if(Et&&(ut=H4[ut]),Q!==ut){switch(ut){case Rl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ut}},setLocked:function(ut){st=ut},setClear:function(ut){ct!==ut&&(Et&&(ut=1-ut),i.clearDepth(ut),ct=ut)},reset:function(){st=!1,Y=null,Q=null,ct=null,Et=!1}}}function s(){let st=!1,Et=null,Y=null,Q=null,ct=null,ut=null,bt=null,Lt=null,jt=null;return{setTest:function(At){st||(At?Z(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(At){Et!==At&&!st&&(i.stencilMask(At),Et=At)},setFunc:function(At,Bt,Ht){(Y!==At||Q!==Bt||ct!==Ht)&&(i.stencilFunc(At,Bt,Ht),Y=At,Q=Bt,ct=Ht)},setOp:function(At,Bt,Ht){(ut!==At||bt!==Bt||Lt!==Ht)&&(i.stencilOp(At,Bt,Ht),ut=At,bt=Bt,Lt=Ht)},setLocked:function(At){st=At},setClear:function(At){jt!==At&&(i.clearStencil(At),jt=At)},reset:function(){st=!1,Et=null,Y=null,Q=null,ct=null,ut=null,bt=null,Lt=null,jt=null}}}let r=new e,c=new n,o=new s,l=new WeakMap,a=new WeakMap,f={},u={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,S=null,v=null,w=null,y=null,M=new Tt(0,0,0),A=0,b=!1,E=null,P=null,O=null,C=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=z>=2);let D=null,T={},F=i.getParameter(i.SCISSOR_BOX),L=i.getParameter(i.VIEWPORT),B=new Me().fromArray(F),R=new Me().fromArray(L);function H(st,Et,Y,Q){let ct=new Uint8Array(4),ut=i.createTexture();i.bindTexture(st,ut),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<Y;bt++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Et+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ut}let q={};q[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),c.setFunc(Lr),nt(!1),ot($h),Z(i.CULL_FACE),X(bs);function Z(st){f[st]!==!0&&(i.enable(st),f[st]=!0)}function K(st){f[st]!==!1&&(i.disable(st),f[st]=!1)}function it(st,Et){return u[st]!==Et?(i.bindFramebuffer(st,Et),u[st]=Et,st===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),st===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function W(st,Et){let Y=d,Q=!1;if(st){Y=h.get(Et),Y===void 0&&(Y=[],h.set(Et,Y));let ct=st.textures;if(Y.length!==ct.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,bt=ct.length;ut<bt;ut++)Y[ut]=i.COLOR_ATTACHMENT0+ut;Y.length=ct.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function V(st){return p!==st?(i.useProgram(st),p=st,!0):!1}let $={[Zs]:i.FUNC_ADD,[x0]:i.FUNC_SUBTRACT,[v0]:i.FUNC_REVERSE_SUBTRACT};$[y0]=i.MIN,$[_0]=i.MAX;let rt={[b0]:i.ZERO,[M0]:i.ONE,[w0]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[A0]:i.DST_COLOR,[T0]:i.DST_ALPHA,[S0]:i.ONE_MINUS_SRC_COLOR,[Cl]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[P0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[D0]:i.CONSTANT_ALPHA,[L0]:i.ONE_MINUS_CONSTANT_ALPHA};function X(st,Et,Y,Q,ct,ut,bt,Lt,jt,At){if(st===bs){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),st!==g0){if(st!==g||At!==b){if((m!==Zs||v!==Zs)&&(i.blendEquation(i.FUNC_ADD),m=Zs,v=Zs),At)switch(st){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}else switch(st){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}_=null,S=null,w=null,y=null,M.set(0,0,0),A=0,g=st,b=At}return}ct=ct||Et,ut=ut||Y,bt=bt||Q,(Et!==m||ct!==v)&&(i.blendEquationSeparate($[Et],$[ct]),m=Et,v=ct),(Y!==_||Q!==S||ut!==w||bt!==y)&&(i.blendFuncSeparate(rt[Y],rt[Q],rt[ut],rt[bt]),_=Y,S=Q,w=ut,y=bt),(Lt.equals(M)===!1||jt!==A)&&(i.blendColor(Lt.r,Lt.g,Lt.b,jt),M.copy(Lt),A=jt),g=st,b=!1}function et(st,Et){st.side===En?K(i.CULL_FACE):Z(i.CULL_FACE);let Y=st.side===An;Et&&(Y=!Y),nt(Y),st.blending===Rr&&st.transparent===!1?X(bs):X(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),c.setFunc(st.depthFunc),c.setTest(st.depthTest),c.setMask(st.depthWrite),r.setMask(st.colorWrite);let Q=st.stencilWrite;o.setTest(Q),Q&&(o.setMask(st.stencilWriteMask),o.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),o.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),_t(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(st){E!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),E=st)}function ot(st){st!==p0?(Z(i.CULL_FACE),st!==P&&(st===$h?i.cullFace(i.BACK):st===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),P=st}function lt(st){st!==O&&(N&&i.lineWidth(st),O=st)}function _t(st,Et,Y){st?(Z(i.POLYGON_OFFSET_FILL),(C!==Et||I!==Y)&&(i.polygonOffset(Et,Y),C=Et,I=Y)):K(i.POLYGON_OFFSET_FILL)}function dt(st){st?Z(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function j(st){st===void 0&&(st=i.TEXTURE0+U-1),D!==st&&(i.activeTexture(st),D=st)}function G(st,Et,Y){Y===void 0&&(D===null?Y=i.TEXTURE0+U-1:Y=D);let Q=T[Y];Q===void 0&&(Q={type:void 0,texture:void 0},T[Y]=Q),(Q.type!==st||Q.texture!==Et)&&(D!==Y&&(i.activeTexture(Y),D=Y),i.bindTexture(st,Et||q[st]),Q.type=st,Q.texture=Et)}function at(){let st=T[D];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function xt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Gt(st){B.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),B.copy(st))}function Dt(st){R.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),R.copy(st))}function Vt(st,Et){let Y=a.get(Et);Y===void 0&&(Y=new WeakMap,a.set(Et,Y));let Q=Y.get(st);Q===void 0&&(Q=i.getUniformBlockIndex(Et,st.name),Y.set(st,Q))}function Mt(st,Et){let Q=a.get(Et).get(st);l.get(Et)!==Q&&(i.uniformBlockBinding(Et,Q,st.__bindingPointIndex),l.set(Et,Q))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},D=null,T={},u={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,S=null,v=null,w=null,y=null,M=new Tt(0,0,0),A=0,b=!1,E=null,P=null,O=null,C=null,I=null,B.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:Z,disable:K,bindFramebuffer:it,drawBuffers:W,useProgram:V,setBlending:X,setMaterial:et,setFlipSided:nt,setCullFace:ot,setLineWidth:lt,setPolygonOffset:_t,setScissorTest:dt,activeTexture:j,bindTexture:G,unbindTexture:at,compressedTexImage2D:xt,compressedTexImage3D:yt,texImage2D:Ft,texImage3D:zt,updateUBOMapping:Vt,uniformBlockBinding:Mt,texStorage2D:Qt,texStorage3D:wt,texSubImage2D:pt,texSubImage3D:It,compressedTexSubImage2D:St,compressedTexSubImage3D:Nt,scissor:Gt,viewport:Dt,reset:Pt}}function $u(i,t,e,n){let s=W4(n);switch(e){case _1:return i*t;case M1:return i*t;case w1:return i*t*2;case $f:return i*t/s.components*s.byteLength;case Kf:return i*t/s.components*s.byteLength;case S1:return i*t*2/s.components*s.byteLength;case Qf:return i*t*2/s.components*s.byteLength;case b1:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case th:return i*t*4/s.components*s.byteLength;case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case Ol:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case of:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case af:case cf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case T1:case lf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ff:case hf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W4(i){switch(i){case rs:case x1:return{byteLength:1,components:1};case Ao:case v1:case No:return{byteLength:2,components:1};case Zf:case Jf:return{byteLength:2,components:4};case Ci:case jf:case Ai:return{byteLength:4,components:1};case y1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X4(i,t,e,n,s,r,c){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Kt,f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(j,G){return d?new OffscreenCanvas(j,G):za("canvas")}function x(j,G,at){let xt=1,yt=dt(j);if((yt.width>at||yt.height>at)&&(xt=at/Math.max(yt.width,yt.height)),xt<1)if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&j instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&j instanceof ImageBitmap||typeof VideoFrame<"u"&&j instanceof VideoFrame){let pt=Math.floor(xt*yt.width),It=Math.floor(xt*yt.height);u===void 0&&(u=p(pt,It));let St=G?p(pt,It):u;return St.width=pt,St.height=It,St.getContext("2d").drawImage(j,0,0,pt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+pt+"x"+It+")."),St}else return"data"in j&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),j;return j}function g(j){return j.generateMipmaps}function m(j){i.generateMipmap(j)}function _(j){return j.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:j.isWebGL3DRenderTarget?i.TEXTURE_3D:j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(j,G,at,xt,yt=!1){if(j!==null){if(i[j]!==void 0)return i[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let pt=G;if(G===i.RED&&(at===i.FLOAT&&(pt=i.R32F),at===i.HALF_FLOAT&&(pt=i.R16F),at===i.UNSIGNED_BYTE&&(pt=i.R8)),G===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.R8UI),at===i.UNSIGNED_SHORT&&(pt=i.R16UI),at===i.UNSIGNED_INT&&(pt=i.R32UI),at===i.BYTE&&(pt=i.R8I),at===i.SHORT&&(pt=i.R16I),at===i.INT&&(pt=i.R32I)),G===i.RG&&(at===i.FLOAT&&(pt=i.RG32F),at===i.HALF_FLOAT&&(pt=i.RG16F),at===i.UNSIGNED_BYTE&&(pt=i.RG8)),G===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RG8UI),at===i.UNSIGNED_SHORT&&(pt=i.RG16UI),at===i.UNSIGNED_INT&&(pt=i.RG32UI),at===i.BYTE&&(pt=i.RG8I),at===i.SHORT&&(pt=i.RG16I),at===i.INT&&(pt=i.RG32I)),G===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),at===i.UNSIGNED_INT&&(pt=i.RGB32UI),at===i.BYTE&&(pt=i.RGB8I),at===i.SHORT&&(pt=i.RGB16I),at===i.INT&&(pt=i.RGB32I)),G===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),at===i.UNSIGNED_INT&&(pt=i.RGBA32UI),at===i.BYTE&&(pt=i.RGBA8I),at===i.SHORT&&(pt=i.RGBA16I),at===i.INT&&(pt=i.RGBA32I)),G===i.RGB&&at===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),G===i.RGBA){let It=yt?cc:ve.getTransfer(xt);at===i.FLOAT&&(pt=i.RGBA32F),at===i.HALF_FLOAT&&(pt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(pt=It===Pe?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(j,G){let at;return j?G===null||G===Ci||G===Fr?at=i.DEPTH24_STENCIL8:G===Ai?at=i.DEPTH32F_STENCIL8:G===Ao&&(at=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Ci||G===Fr?at=i.DEPTH_COMPONENT24:G===Ai?at=i.DEPTH_COMPONENT32F:G===Ao&&(at=i.DEPTH_COMPONENT16),at}function w(j,G){return g(j)===!0||j.isFramebufferTexture&&j.minFilter!==ri&&j.minFilter!==jn?Math.log2(Math.max(G.width,G.height))+1:j.mipmaps!==void 0&&j.mipmaps.length>0?j.mipmaps.length:j.isCompressedTexture&&Array.isArray(j.image)?G.mipmaps.length:1}function y(j){let G=j.target;G.removeEventListener("dispose",y),A(G),G.isVideoTexture&&f.delete(G)}function M(j){let G=j.target;G.removeEventListener("dispose",M),E(G)}function A(j){let G=n.get(j);if(G.__webglInit===void 0)return;let at=j.source,xt=h.get(at);if(xt){let yt=xt[G.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&b(j),Object.keys(xt).length===0&&h.delete(at)}n.remove(j)}function b(j){let G=n.get(j);i.deleteTexture(G.__webglTexture);let at=j.source,xt=h.get(at);delete xt[G.__cacheKey],c.memory.textures--}function E(j){let G=n.get(j);if(j.depthTexture&&(j.depthTexture.dispose(),n.remove(j.depthTexture)),j.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(G.__webglFramebuffer[xt]))for(let yt=0;yt<G.__webglFramebuffer[xt].length;yt++)i.deleteFramebuffer(G.__webglFramebuffer[xt][yt]);else i.deleteFramebuffer(G.__webglFramebuffer[xt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[xt])}else{if(Array.isArray(G.__webglFramebuffer))for(let xt=0;xt<G.__webglFramebuffer.length;xt++)i.deleteFramebuffer(G.__webglFramebuffer[xt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let xt=0;xt<G.__webglColorRenderbuffer.length;xt++)G.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[xt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let at=j.textures;for(let xt=0,yt=at.length;xt<yt;xt++){let pt=n.get(at[xt]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),c.memory.textures--),n.remove(at[xt])}n.remove(j)}let P=0;function O(){P=0}function C(){let j=P;return j>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+s.maxTextures),P+=1,j}function I(j){let G=[];return G.push(j.wrapS),G.push(j.wrapT),G.push(j.wrapR||0),G.push(j.magFilter),G.push(j.minFilter),G.push(j.anisotropy),G.push(j.internalFormat),G.push(j.format),G.push(j.type),G.push(j.generateMipmaps),G.push(j.premultiplyAlpha),G.push(j.flipY),G.push(j.unpackAlignment),G.push(j.colorSpace),G.join()}function U(j,G){let at=n.get(j);if(j.isVideoTexture&&lt(j),j.isRenderTargetTexture===!1&&j.version>0&&at.__version!==j.version){let xt=j.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(at,j,G);return}}e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+G)}function N(j,G){let at=n.get(j);if(j.version>0&&at.__version!==j.version){R(at,j,G);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+G)}function z(j,G){let at=n.get(j);if(j.version>0&&at.__version!==j.version){R(at,j,G);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+G)}function k(j,G){let at=n.get(j);if(j.version>0&&at.__version!==j.version){H(at,j,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+G)}let D={[ui]:i.REPEAT,[Ks]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},T={[ri]:i.NEAREST,[W0]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[qc]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},F={[j0]:i.NEVER,[tp]:i.ALWAYS,[Z0]:i.LESS,[E1]:i.LEQUAL,[J0]:i.EQUAL,[Q0]:i.GEQUAL,[$0]:i.GREATER,[K0]:i.NOTEQUAL};function L(j,G){if(G.type===Ai&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===jn||G.magFilter===qc||G.magFilter===na||G.magFilter===si||G.minFilter===jn||G.minFilter===qc||G.minFilter===na||G.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(j,i.TEXTURE_WRAP_S,D[G.wrapS]),i.texParameteri(j,i.TEXTURE_WRAP_T,D[G.wrapT]),(j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY)&&i.texParameteri(j,i.TEXTURE_WRAP_R,D[G.wrapR]),i.texParameteri(j,i.TEXTURE_MAG_FILTER,T[G.magFilter]),i.texParameteri(j,i.TEXTURE_MIN_FILTER,T[G.minFilter]),G.compareFunction&&(i.texParameteri(j,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(j,i.TEXTURE_COMPARE_FUNC,F[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===ri||G.minFilter!==na&&G.minFilter!==si||G.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(j,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function B(j,G){let at=!1;j.__webglInit===void 0&&(j.__webglInit=!0,G.addEventListener("dispose",y));let xt=G.source,yt=h.get(xt);yt===void 0&&(yt={},h.set(xt,yt));let pt=I(G);if(pt!==j.__cacheKey){yt[pt]===void 0&&(yt[pt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,at=!0),yt[pt].usedTimes++;let It=yt[j.__cacheKey];It!==void 0&&(yt[j.__cacheKey].usedTimes--,It.usedTimes===0&&b(G)),j.__cacheKey=pt,j.__webglTexture=yt[pt].texture}return at}function R(j,G,at){let xt=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(xt=i.TEXTURE_3D);let yt=B(j,G),pt=G.source;e.bindTexture(xt,j.__webglTexture,i.TEXTURE0+at);let It=n.get(pt);if(pt.version!==It.__version||yt===!0){e.activeTexture(i.TEXTURE0+at);let St=ve.getPrimaries(ve.workingColorSpace),Nt=G.colorSpace===_s?null:ve.getPrimaries(G.colorSpace),Qt=G.colorSpace===_s||St===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let wt=x(G.image,!1,s.maxTextureSize);wt=_t(G,wt);let Ft=r.convert(G.format,G.colorSpace),zt=r.convert(G.type),Gt=S(G.internalFormat,Ft,zt,G.colorSpace,G.isVideoTexture);L(xt,G);let Dt,Vt=G.mipmaps,Mt=G.isVideoTexture!==!0,Pt=It.__version===void 0||yt===!0,st=pt.dataReady,Et=w(G,wt);if(G.isDepthTexture)Gt=v(G.format===kr,G.type),Pt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,Gt,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,wt.width,wt.height,0,Ft,zt,null));else if(G.isDataTexture)if(Vt.length>0){Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,Vt[0].width,Vt[0].height);for(let Y=0,Q=Vt.length;Y<Q;Y++)Dt=Vt[Y],Mt?st&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Ft,zt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,Gt,Dt.width,Dt.height,0,Ft,zt,Dt.data);G.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,wt.width,wt.height),st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,Ft,zt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,wt.width,wt.height,0,Ft,zt,wt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,Vt[0].width,Vt[0].height,wt.depth);for(let Y=0,Q=Vt.length;Y<Q;Y++)if(Dt=Vt[Y],G.format!==hi)if(Ft!==null)if(Mt){if(st)if(G.layerUpdates.size>0){let ct=$u(Dt.width,Dt.height,G.format,G.type);for(let ut of G.layerUpdates){let bt=Dt.data.subarray(ut*ct/Dt.data.BYTES_PER_ELEMENT,(ut+1)*ct/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ut,Dt.width,Dt.height,1,Ft,bt)}G.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,wt.depth,Ft,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Gt,Dt.width,Dt.height,wt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Dt.width,Dt.height,wt.depth,Ft,zt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Gt,Dt.width,Dt.height,wt.depth,0,Ft,zt,Dt.data)}else{Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,Vt[0].width,Vt[0].height);for(let Y=0,Q=Vt.length;Y<Q;Y++)Dt=Vt[Y],G.format!==hi?Ft!==null?Mt?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Ft,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Gt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?st&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Dt.width,Dt.height,Ft,zt,Dt.data):e.texImage2D(i.TEXTURE_2D,Y,Gt,Dt.width,Dt.height,0,Ft,zt,Dt.data)}else if(G.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,wt.width,wt.height,wt.depth),st)if(G.layerUpdates.size>0){let Y=$u(wt.width,wt.height,G.format,G.type);for(let Q of G.layerUpdates){let ct=wt.data.subarray(Q*Y/wt.data.BYTES_PER_ELEMENT,(Q+1)*Y/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,wt.width,wt.height,1,Ft,zt,ct)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Ft,zt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,wt.width,wt.height,wt.depth,0,Ft,zt,wt.data);else if(G.isData3DTexture)Mt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Et,Gt,wt.width,wt.height,wt.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Ft,zt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,wt.width,wt.height,wt.depth,0,Ft,zt,wt.data);else if(G.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(i.TEXTURE_2D,Et,Gt,wt.width,wt.height);else{let Y=wt.width,Q=wt.height;for(let ct=0;ct<Et;ct++)e.texImage2D(i.TEXTURE_2D,ct,Gt,Y,Q,0,Ft,zt,null),Y>>=1,Q>>=1}}else if(Vt.length>0){if(Mt&&Pt){let Y=dt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Gt,Y.width,Y.height)}for(let Y=0,Q=Vt.length;Y<Q;Y++)Dt=Vt[Y],Mt?st&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ft,zt,Dt):e.texImage2D(i.TEXTURE_2D,Y,Gt,Ft,zt,Dt);G.generateMipmaps=!1}else if(Mt){if(Pt){let Y=dt(wt);e.texStorage2D(i.TEXTURE_2D,Et,Gt,Y.width,Y.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,zt,wt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Ft,zt,wt);g(G)&&m(xt),It.__version=pt.version,G.onUpdate&&G.onUpdate(G)}j.__version=G.version}function H(j,G,at){if(G.image.length!==6)return;let xt=B(j,G),yt=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+at);let pt=n.get(yt);if(yt.version!==pt.__version||xt===!0){e.activeTexture(i.TEXTURE0+at);let It=ve.getPrimaries(ve.workingColorSpace),St=G.colorSpace===_s?null:ve.getPrimaries(G.colorSpace),Nt=G.colorSpace===_s||It===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Qt=G.isCompressedTexture||G.image[0].isCompressedTexture,wt=G.image[0]&&G.image[0].isDataTexture,Ft=[];for(let Q=0;Q<6;Q++)!Qt&&!wt?Ft[Q]=x(G.image[Q],!0,s.maxCubemapSize):Ft[Q]=wt?G.image[Q].image:G.image[Q],Ft[Q]=_t(G,Ft[Q]);let zt=Ft[0],Gt=r.convert(G.format,G.colorSpace),Dt=r.convert(G.type),Vt=S(G.internalFormat,Gt,Dt,G.colorSpace),Mt=G.isVideoTexture!==!0,Pt=pt.__version===void 0||xt===!0,st=yt.dataReady,Et=w(G,zt);L(i.TEXTURE_CUBE_MAP,G);let Y;if(Qt){Mt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,zt.width,zt.height);for(let Q=0;Q<6;Q++){Y=Ft[Q].mipmaps;for(let ct=0;ct<Y.length;ct++){let ut=Y[ct];G.format!==hi?Gt!==null?Mt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,ut.width,ut.height,Gt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,Vt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,0,0,ut.width,ut.height,Gt,Dt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct,Vt,ut.width,ut.height,0,Gt,Dt,ut.data)}}}else{if(Y=G.mipmaps,Mt&&Pt){Y.length>0&&Et++;let Q=dt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(wt){Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft[Q].width,Ft[Q].height,Gt,Dt,Ft[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Vt,Ft[Q].width,Ft[Q].height,0,Gt,Dt,Ft[Q].data);for(let ct=0;ct<Y.length;ct++){let bt=Y[ct].image[Q].image;Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,bt.width,bt.height,Gt,Dt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,Vt,bt.width,bt.height,0,Gt,Dt,bt.data)}}else{Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Gt,Dt,Ft[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Vt,Gt,Dt,Ft[Q]);for(let ct=0;ct<Y.length;ct++){let ut=Y[ct];Mt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,0,0,Gt,Dt,ut.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct+1,Vt,Gt,Dt,ut.image[Q])}}}g(G)&&m(i.TEXTURE_CUBE_MAP),pt.__version=yt.version,G.onUpdate&&G.onUpdate(G)}j.__version=G.version}function q(j,G,at,xt,yt,pt){let It=r.convert(at.format,at.colorSpace),St=r.convert(at.type),Nt=S(at.internalFormat,It,St,at.colorSpace),Qt=n.get(G),wt=n.get(at);if(wt.__renderTarget=G,!Qt.__hasExternalTextures){let Ft=Math.max(1,G.width>>pt),zt=Math.max(1,G.height>>pt);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,pt,Nt,Ft,zt,G.depth,0,It,St,null):e.texImage2D(yt,pt,Nt,Ft,zt,0,It,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,j),ot(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,yt,wt.__webglTexture,0,nt(G)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,yt,wt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(j,G,at){if(i.bindRenderbuffer(i.RENDERBUFFER,j),G.depthBuffer){let xt=G.depthTexture,yt=xt&&xt.isDepthTexture?xt.type:null,pt=v(G.stencilBuffer,yt),It=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=nt(G);ot(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,pt,G.width,G.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,pt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,pt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,j)}else{let xt=G.textures;for(let yt=0;yt<xt.length;yt++){let pt=xt[yt],It=r.convert(pt.format,pt.colorSpace),St=r.convert(pt.type),Nt=S(pt.internalFormat,It,St,pt.colorSpace),Qt=nt(G);at&&ot(G)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Nt,G.width,G.height):ot(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Nt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(j,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,j),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xt=n.get(G.depthTexture);xt.__renderTarget=G,(!xt.__webglTexture||G.depthTexture.image.width!==G.width||G.depthTexture.image.height!==G.height)&&(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),U(G.depthTexture,0);let yt=xt.__webglTexture,pt=nt(G);if(G.depthTexture.format===Pr)ot(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(G.depthTexture.format===kr)ot(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function it(j){let G=n.get(j),at=j.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==j.depthTexture){let xt=j.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),xt){let yt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,xt.removeEventListener("dispose",yt)};xt.addEventListener("dispose",yt),G.__depthDisposeCallback=yt}G.__boundDepthTexture=xt}if(j.depthTexture&&!G.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");K(G.__webglFramebuffer,j)}else if(at){G.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[xt]),G.__webglDepthbuffer[xt]===void 0)G.__webglDepthbuffer[xt]=i.createRenderbuffer(),Z(G.__webglDepthbuffer[xt],j,!1);else{let yt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=G.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),Z(G.__webglDepthbuffer,j,!1);else{let xt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(j,G,at){let xt=n.get(j);G!==void 0&&q(xt.__webglFramebuffer,j,j.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&it(j)}function V(j){let G=j.texture,at=n.get(j),xt=n.get(G);j.addEventListener("dispose",M);let yt=j.textures,pt=j.isWebGLCubeRenderTarget===!0,It=yt.length>1;if(It||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=G.version,c.memory.textures++),pt){at.__webglFramebuffer=[];for(let St=0;St<6;St++)if(G.mipmaps&&G.mipmaps.length>0){at.__webglFramebuffer[St]=[];for(let Nt=0;Nt<G.mipmaps.length;Nt++)at.__webglFramebuffer[St][Nt]=i.createFramebuffer()}else at.__webglFramebuffer[St]=i.createFramebuffer()}else{if(G.mipmaps&&G.mipmaps.length>0){at.__webglFramebuffer=[];for(let St=0;St<G.mipmaps.length;St++)at.__webglFramebuffer[St]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(It)for(let St=0,Nt=yt.length;St<Nt;St++){let Qt=n.get(yt[St]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),c.memory.textures++)}if(j.samples>0&&ot(j)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let St=0;St<yt.length;St++){let Nt=yt[St];at.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let Qt=r.convert(Nt.format,Nt.colorSpace),wt=r.convert(Nt.type),Ft=S(Nt.internalFormat,Qt,wt,Nt.colorSpace,j.isXRRenderTarget===!0),zt=nt(j);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ft,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,at.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),j.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(at.__webglDepthRenderbuffer,j,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),L(i.TEXTURE_CUBE_MAP,G);for(let St=0;St<6;St++)if(G.mipmaps&&G.mipmaps.length>0)for(let Nt=0;Nt<G.mipmaps.length;Nt++)q(at.__webglFramebuffer[St][Nt],j,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Nt);else q(at.__webglFramebuffer[St],j,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(G)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let St=0,Nt=yt.length;St<Nt;St++){let Qt=yt[St],wt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),L(i.TEXTURE_2D,Qt),q(at.__webglFramebuffer,j,Qt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(Qt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(St=j.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,xt.__webglTexture),L(St,G),G.mipmaps&&G.mipmaps.length>0)for(let Nt=0;Nt<G.mipmaps.length;Nt++)q(at.__webglFramebuffer[Nt],j,G,i.COLOR_ATTACHMENT0,St,Nt);else q(at.__webglFramebuffer,j,G,i.COLOR_ATTACHMENT0,St,0);g(G)&&m(St),e.unbindTexture()}j.depthBuffer&&it(j)}function $(j){let G=j.textures;for(let at=0,xt=G.length;at<xt;at++){let yt=G[at];if(g(yt)){let pt=_(j),It=n.get(yt).__webglTexture;e.bindTexture(pt,It),m(pt),e.unbindTexture()}}}let rt=[],X=[];function et(j){if(j.samples>0){if(ot(j)===!1){let G=j.textures,at=j.width,xt=j.height,yt=i.COLOR_BUFFER_BIT,pt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(j),St=G.length>1;if(St)for(let Nt=0;Nt<G.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Nt=0;Nt<G.length;Nt++){if(j.resolveDepthBuffer&&(j.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),j.stencilBuffer&&j.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let Qt=n.get(G[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,at,xt,0,0,at,xt,yt,i.NEAREST),l===!0&&(rt.length=0,X.length=0,rt.push(i.COLOR_ATTACHMENT0+Nt),j.depthBuffer&&j.resolveDepthBuffer===!1&&(rt.push(pt),X.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Nt=0;Nt<G.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let Qt=n.get(G[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&l){let G=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function nt(j){return Math.min(s.maxSamples,j.samples)}function ot(j){let G=n.get(j);return j.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function lt(j){let G=c.render.frame;f.get(j)!==G&&(f.set(j,G),j.update())}function _t(j,G){let at=j.colorSpace,xt=j.format,yt=j.type;return j.isCompressedTexture===!0||j.isVideoTexture===!0||at!==Wr&&at!==_s&&(ve.getTransfer(at)===Pe?(xt!==hi||yt!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),G}function dt(j){return typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement?(a.width=j.naturalWidth||j.width,a.height=j.naturalHeight||j.height):typeof VideoFrame<"u"&&j instanceof VideoFrame?(a.width=j.displayWidth,a.height=j.displayHeight):(a.width=j.width,a.height=j.height),a}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=W,this.setupRenderTarget=V,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ot}function q4(i,t){function e(n,s=_s){let r,c=ve.getTransfer(s);if(n===rs)return i.UNSIGNED_BYTE;if(n===Zf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===y1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===x1)return i.BYTE;if(n===v1)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===jf)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===No)return i.HALF_FLOAT;if(n===_1)return i.ALPHA;if(n===b1)return i.RGB;if(n===hi)return i.RGBA;if(n===M1)return i.LUMINANCE;if(n===w1)return i.LUMINANCE_ALPHA;if(n===Pr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===$f)return i.RED;if(n===Kf)return i.RED_INTEGER;if(n===S1)return i.RG;if(n===Qf)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===Ia||n===Da||n===La||n===Ua)if(c===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Wl)return c===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Yl||n===jl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===tf||n===ef||n===nf||n===sf||n===rf||n===of)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tf)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ef)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nf)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sf)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rf)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===of)return c===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===af||n===cf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return c===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===af)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===T1||n===lf||n===ff||n===hf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ff)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Af=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y4={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,o=this._targetRay,l=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){c=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(a,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;a.inputState.pinching&&h>d+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&h<=d-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y4)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),a!==null&&(a.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},j4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z4=`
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

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:j4,fragmentShader:Z4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Ss{constructor(t,e){super();let n=this,s=null,r=1,c=null,o="local-floor",l=1,a=null,f=null,u=null,h=null,d=null,p=null,x=new Cf,g=e.getContextAttributes(),m=null,_=null,S=[],v=[],w=new Kt,y=null,M=new Tn;M.viewport=new Me;let A=new Tn;A.viewport=new Me;let b=[M,A],E=new Af,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let H=S[R];return H===void 0&&(H=new Eo,S[R]=H),H.getTargetRaySpace()},this.getControllerGrip=function(R){let H=S[R];return H===void 0&&(H=new Eo,S[R]=H),H.getGripSpace()},this.getHand=function(R){let H=S[R];return H===void 0&&(H=new Eo,S[R]=H),H.getHandSpace()};function C(R){let H=v.indexOf(R.inputSource);if(H===-1)return;let q=S[H];q!==void 0&&(q.update(R.inputSource,R.frame,a||c),q.dispatchEvent({type:R.type,data:R.inputSource}))}function I(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",U);for(let R=0;R<S.length;R++){let H=v[R];H!==null&&(v[R]=null,S[R].disconnect(H))}P=null,O=null,x.reset(),t.setRenderTarget(m),d=null,h=null,u=null,s=null,_=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||c},this.setReferenceSpace=function(R){a=R},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",I),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let H={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new oi(d.framebufferWidth,d.framebufferHeight,{format:hi,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let H=null,q=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=g.stencil?kr:Pr,q=g.stencil?Fr:Ci);let K={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(K),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new oi(h.textureWidth,h.textureHeight,{format:hi,type:rs,depthTexture:new Es(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),a=null,c=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(R){for(let H=0;H<R.removed.length;H++){let q=R.removed[H],Z=v.indexOf(q);Z>=0&&(v[Z]=null,S[Z].disconnect(q))}for(let H=0;H<R.added.length;H++){let q=R.added[H],Z=v.indexOf(q);if(Z===-1){for(let it=0;it<S.length;it++)if(it>=v.length){v.push(q),Z=it;break}else if(v[it]===null){v[it]=q,Z=it;break}if(Z===-1)break}let K=S[Z];K&&K.connect(q)}}let N=new tt,z=new tt;function k(R,H,q){N.setFromMatrixPosition(H.matrixWorld),z.setFromMatrixPosition(q.matrixWorld);let Z=N.distanceTo(z),K=H.projectionMatrix.elements,it=q.projectionMatrix.elements,W=K[14]/(K[10]-1),V=K[14]/(K[10]+1),$=(K[9]+1)/K[5],rt=(K[9]-1)/K[5],X=(K[8]-1)/K[0],et=(it[8]+1)/it[0],nt=W*X,ot=W*et,lt=Z/(-X+et),_t=lt*-X;if(H.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(_t),R.translateZ(lt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),K[10]===-1)R.projectionMatrix.copy(H.projectionMatrix),R.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let dt=W+lt,j=V+lt,G=nt-_t,at=ot+(Z-_t),xt=$*V/j*dt,yt=rt*V/j*dt;R.projectionMatrix.makePerspective(G,at,xt,yt,dt,j),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function D(R,H){H===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(H.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let H=R.near,q=R.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(q=x.depthFar)),E.near=A.near=M.near=H,E.far=A.far=M.far=q,(P!==E.near||O!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,O=E.far),M.layers.mask=R.layers.mask|2,A.layers.mask=R.layers.mask|4,E.layers.mask=M.layers.mask|A.layers.mask;let Z=R.parent,K=E.cameras;D(E,Z);for(let it=0;it<K.length;it++)D(K[it],Z);K.length===2?k(E,M,A):E.projectionMatrix.copy(M.projectionMatrix),T(R,E,Z)};function T(R,H,q){q===null?R.matrix.copy(H.matrixWorld):(R.matrix.copy(q.matrixWorld),R.matrix.invert(),R.matrix.multiply(H.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(H.projectionMatrix),R.projectionMatrixInverse.copy(H.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=df*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(R){l=R,h!==null&&(h.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let F=null;function L(R,H){if(f=H.getViewerPose(a||c),p=H,f!==null){let q=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Z=!1;q.length!==E.cameras.length&&(E.cameras.length=0,Z=!0);for(let it=0;it<q.length;it++){let W=q[it],V=null;if(d!==null)V=d.getViewport(W);else{let rt=u.getViewSubImage(h,W);V=rt.viewport,it===0&&(t.setRenderTargetTextures(_,rt.colorTexture,h.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(_))}let $=b[it];$===void 0&&($=new Tn,$.layers.enable(it),$.viewport=new Me,b[it]=$),$.matrix.fromArray(W.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(W.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(V.x,V.y,V.width,V.height),it===0&&(E.matrix.copy($.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Z===!0&&E.cameras.push($)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let it=u.getDepthInformation(q[0]);it&&it.isValid&&it.texture&&x.init(t,it,s.renderState)}}for(let q=0;q<S.length;q++){let Z=v[q],K=S[q];Z!==null&&K!==void 0&&K.update(Z,H,a||c)}F&&F(R,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let B=new P1;B.setAnimationLoop(L),this.setAnimationLoop=function(R){F=R},this.dispose=function(){}}},Ys=new Ze,J4=new pe;function $4(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,R1(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(c(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,v=_.envMapRotation;S&&(g.envMap.value=S,Ys.copy(v),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(J4.makeRotationFromEuler(Ys)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K4(i,t,e,n){let s={},r={},c=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let v=S.program;n.uniformBlockBinding(_,v)}function a(_,S){let v=s[_.id];v===void 0&&(p(_),v=f(_),s[_.id]=v,_.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(_,w);let y=t.render.frame;r[_.id]!==y&&(h(_),r[_.id]=y)}function f(_){let S=u();_.__bindingPointIndex=S;let v=i.createBuffer(),w=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let _=0;_<o;_++)if(c.indexOf(_)===-1)return c.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let S=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,M=v.length;y<M;y++){let A=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,E=A.length;b<E;b++){let P=A[b];if(d(P,y,b,w)===!0){let O=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],I=0;for(let U=0;U<C.length;U++){let N=C[U],z=x(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+I,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,S,v,w){let y=_.value,M=S+"_"+v;if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:w[M]=y.clone(),!0;{let A=w[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[M]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(_){let S=_.uniforms,v=0,w=16;for(let M=0,A=S.length;M<A;M++){let b=Array.isArray(S[M])?S[M]:[S[M]];for(let E=0,P=b.length;E<P;E++){let O=b[E],C=Array.isArray(O.value)?O.value:[O.value];for(let I=0,U=C.length;I<U;I++){let N=C[I],z=x(N),k=v%w,D=k%z.boundary,T=k+D;v+=D,T!==0&&w-T<z.storage&&(v+=w-T),O.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=z.storage}}}let y=v%w;return y>0&&(v+=w-y),_.__size=v,_.__cache={},this}function x(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function g(_){let S=_.target;S.removeEventListener("dispose",g);let v=c.indexOf(S.__bindingPointIndex);c.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);c=[],s={},r={}}return{bind:l,update:a,dispose:m}}var qa=class{constructor(t={}){let{canvas:e=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=c;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=Ms,this.toneMappingExposure=1;let v=this,w=!1,y=0,M=0,A=null,b=-1,E=null,P=new Me,O=new Me,C=null,I=new Tt(0),U=0,N=e.width,z=e.height,k=1,D=null,T=null,F=new Me(0,0,N,z),L=new Me(0,0,N,z),B=!1,R=new Co,H=!1,q=!1,Z=new pe,K=new pe,it=new tt,W=new Me,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function rt(){return A===null?k:1}let X=n;function et(J,ft){return e.getContext(J,ft)}try{let J={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ut,!1),X===null){let ft="webgl2";if(X=et(ft,J),X===null)throw et(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(J){throw console.error("THREE.WebGLRenderer: "+J.message),J}let nt,ot,lt,_t,dt,j,G,at,xt,yt,pt,It,St,Nt,Qt,wt,Ft,zt,Gt,Dt,Vt,Mt,Pt,st;function Et(){nt=new p3(X),nt.init(),Mt=new q4(X,nt),ot=new c3(X,nt,t,Mt),lt=new G4(X,nt),ot.reverseDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),_t=new x3(X),dt=new P4,j=new X4(X,nt,lt,dt,ot,Mt,_t),G=new f3(v),at=new d3(v),xt=new Sp(X),Pt=new o3(X,xt),yt=new m3(X,xt,_t,Pt),pt=new y3(X,yt,xt,_t),Gt=new v3(X,ot,j),wt=new l3(dt),It=new R4(v,G,at,nt,ot,Pt,wt),St=new $4(v,dt),Nt=new D4,Qt=new z4(nt),zt=new r3(v,G,at,lt,pt,d,l),Ft=new V4(v,pt,ot),st=new K4(X,_t,ot,lt),Dt=new a3(X,nt,_t),Vt=new g3(X,nt,_t),_t.programs=It.programs,v.capabilities=ot,v.extensions=nt,v.properties=dt,v.renderLists=Nt,v.shadowMap=Ft,v.state=lt,v.info=_t}Et();let Y=new Rf(v,X);this.xr=Y,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let J=nt.get("WEBGL_lose_context");J&&J.loseContext()},this.forceContextRestore=function(){let J=nt.get("WEBGL_lose_context");J&&J.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(J){J!==void 0&&(k=J,this.setSize(N,z,!1))},this.getSize=function(J){return J.set(N,z)},this.setSize=function(J,ft,mt=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=J,z=ft,e.width=Math.floor(J*k),e.height=Math.floor(ft*k),mt===!0&&(e.style.width=J+"px",e.style.height=ft+"px"),this.setViewport(0,0,J,ft)},this.getDrawingBufferSize=function(J){return J.set(N*k,z*k).floor()},this.setDrawingBufferSize=function(J,ft,mt){N=J,z=ft,k=mt,e.width=Math.floor(J*mt),e.height=Math.floor(ft*mt),this.setViewport(0,0,J,ft)},this.getCurrentViewport=function(J){return J.copy(P)},this.getViewport=function(J){return J.copy(F)},this.setViewport=function(J,ft,mt,gt){J.isVector4?F.set(J.x,J.y,J.z,J.w):F.set(J,ft,mt,gt),lt.viewport(P.copy(F).multiplyScalar(k).round())},this.getScissor=function(J){return J.copy(L)},this.setScissor=function(J,ft,mt,gt){J.isVector4?L.set(J.x,J.y,J.z,J.w):L.set(J,ft,mt,gt),lt.scissor(O.copy(L).multiplyScalar(k).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(J){lt.setScissorTest(B=J)},this.setOpaqueSort=function(J){D=J},this.setTransparentSort=function(J){T=J},this.getClearColor=function(J){return J.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(J=!0,ft=!0,mt=!0){let gt=0;if(J){let ht=!1;if(A!==null){let Rt=A.texture.format;ht=Rt===th||Rt===Qf||Rt===Kf}if(ht){let Rt=A.texture.type,kt=Rt===rs||Rt===Ci||Rt===Ao||Rt===Fr||Rt===Zf||Rt===Jf,Wt=zt.getClearColor(),Xt=zt.getClearAlpha(),ne=Wt.r,ae=Wt.g,qt=Wt.b;kt?(p[0]=ne,p[1]=ae,p[2]=qt,p[3]=Xt,X.clearBufferuiv(X.COLOR,0,p)):(x[0]=ne,x[1]=ae,x[2]=qt,x[3]=Xt,X.clearBufferiv(X.COLOR,0,x))}else gt|=X.COLOR_BUFFER_BIT}ft&&(gt|=X.DEPTH_BUFFER_BIT),mt&&(gt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),Qt.dispose(),dt.dispose(),G.dispose(),at.dispose(),pt.dispose(),Pt.dispose(),st.dispose(),It.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ot),Y.removeEventListener("sessionend",de),Ye.stop()};function Q(J){J.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let J=_t.autoReset,ft=Ft.enabled,mt=Ft.autoUpdate,gt=Ft.needsUpdate,ht=Ft.type;Et(),_t.autoReset=J,Ft.enabled=ft,Ft.autoUpdate=mt,Ft.needsUpdate=gt,Ft.type=ht}function ut(J){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",J.statusMessage)}function bt(J){let ft=J.target;ft.removeEventListener("dispose",bt),Lt(ft)}function Lt(J){jt(J),dt.remove(J)}function jt(J){let ft=dt.get(J).programs;ft!==void 0&&(ft.forEach(function(mt){It.releaseProgram(mt)}),J.isShaderMaterial&&It.releaseShaderCache(J))}this.renderBufferDirect=function(J,ft,mt,gt,ht,Rt){ft===null&&(ft=V);let kt=ht.isMesh&&ht.matrixWorld.determinant()<0,Wt=h0(J,ft,mt,gt,ht);lt.setMaterial(gt,kt);let Xt=mt.index,ne=1;if(gt.wireframe===!0){if(Xt=yt.getWireframeAttribute(mt),Xt===void 0)return;ne=2}let ae=mt.drawRange,qt=mt.attributes.position,_e=ae.start*ne,Ne=(ae.start+ae.count)*ne;Rt!==null&&(_e=Math.max(_e,Rt.start*ne),Ne=Math.min(Ne,(Rt.start+Rt.count)*ne)),Xt!==null?(_e=Math.max(_e,0),Ne=Math.min(Ne,Xt.count)):qt!=null&&(_e=Math.max(_e,0),Ne=Math.min(Ne,qt.count));let ke=Ne-_e;if(ke<0||ke===1/0)return;Pt.setup(ht,gt,Wt,mt,Xt);let Wn,Te=Dt;if(Xt!==null&&(Wn=xt.get(Xt),Te=Vt,Te.setIndex(Wn)),ht.isMesh)gt.wireframe===!0?(lt.setLineWidth(gt.wireframeLinewidth*rt()),Te.setMode(X.LINES)):Te.setMode(X.TRIANGLES);else if(ht.isLine){let Yt=gt.linewidth;Yt===void 0&&(Yt=1),lt.setLineWidth(Yt*rt()),ht.isLineSegments?Te.setMode(X.LINES):ht.isLineLoop?Te.setMode(X.LINE_LOOP):Te.setMode(X.LINE_STRIP)}else ht.isPoints?Te.setMode(X.POINTS):ht.isSprite&&Te.setMode(X.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)Te.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Te.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Yt=ht._multiDrawStarts,Zi=ht._multiDrawCounts,Ee=ht._multiDrawCount,wi=Xt?xt.get(Xt).bytesPerElement:1,ur=dt.get(gt).currentProgram.getUniforms();for(let ei=0;ei<Ee;ei++)ur.setValue(X,"_gl_DrawID",ei),Te.render(Yt[ei]/wi,Zi[ei])}else if(ht.isInstancedMesh)Te.renderInstances(_e,ke,ht.count);else if(mt.isInstancedBufferGeometry){let Yt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Zi=Math.min(mt.instanceCount,Yt);Te.renderInstances(_e,ke,Zi)}else Te.render(_e,ke)};function At(J,ft,mt){J.transparent===!0&&J.side===En&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,ea(J,ft,mt),J.side=ws,J.needsUpdate=!0,ea(J,ft,mt),J.side=En):ea(J,ft,mt)}this.compile=function(J,ft,mt=null){mt===null&&(mt=J),m=Qt.get(mt),m.init(ft),S.push(m),mt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ft.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),J!==mt&&J.traverseVisible(function(ht){ht.isLight&&ht.layers.test(ft.layers)&&(m.pushLight(ht),ht.castShadow&&m.pushShadow(ht))}),m.setupLights();let gt=new Set;return J.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Rt=ht.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){let Wt=Rt[kt];At(Wt,mt,ht),gt.add(Wt)}else At(Rt,mt,ht),gt.add(Rt)}),S.pop(),m=null,gt},this.compileAsync=function(J,ft,mt=null){let gt=this.compile(J,ft,mt);return new Promise(ht=>{function Rt(){if(gt.forEach(function(kt){dt.get(kt).currentProgram.isReady()&&gt.delete(kt)}),gt.size===0){ht(J);return}setTimeout(Rt,10)}nt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Bt=null;function Ht(J){Bt&&Bt(J)}function Ot(){Ye.stop()}function de(){Ye.start()}let Ye=new P1;Ye.setAnimationLoop(Ht),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(J){Bt=J,Y.setAnimationLoop(J),J===null?Ye.stop():Ye.start()},Y.addEventListener("sessionstart",Ot),Y.addEventListener("sessionend",de),this.render=function(J,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(ft),ft=Y.getCamera()),J.isScene===!0&&J.onBeforeRender(v,J,ft,A),m=Qt.get(J,S.length),m.init(ft),S.push(m),K.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),R.setFromProjectionMatrix(K),q=this.localClippingEnabled,H=wt.init(this.clippingPlanes,q),g=Nt.get(J,_.length),g.init(),_.push(g),Y.enabled===!0&&Y.isPresenting===!0){let Rt=v.xr.getDepthSensingMesh();Rt!==null&&Xc(Rt,ft,-1/0,v.sortObjects)}Xc(J,ft,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(D,T),$=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,$&&zt.addToRenderList(g,J),this.info.render.frame++,H===!0&&wt.beginShadows();let mt=m.state.shadowsArray;Ft.render(mt,J,ft),H===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let gt=g.opaque,ht=g.transmissive;if(m.setupLights(),ft.isArrayCamera){let Rt=ft.cameras;if(ht.length>0)for(let kt=0,Wt=Rt.length;kt<Wt;kt++){let Xt=Rt[kt];qh(gt,ht,J,Xt)}$&&zt.render(J);for(let kt=0,Wt=Rt.length;kt<Wt;kt++){let Xt=Rt[kt];Xh(g,J,Xt,Xt.viewport)}}else ht.length>0&&qh(gt,ht,J,ft),$&&zt.render(J),Xh(g,J,ft);A!==null&&(j.updateMultisampleRenderTarget(A),j.updateRenderTargetMipmap(A)),J.isScene===!0&&J.onAfterRender(v,J,ft),Pt.resetDefaultState(),b=-1,E=null,S.pop(),S.length>0?(m=S[S.length-1],H===!0&&wt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Xc(J,ft,mt,gt){if(J.visible===!1)return;if(J.layers.test(ft.layers)){if(J.isGroup)mt=J.renderOrder;else if(J.isLOD)J.autoUpdate===!0&&J.update(ft);else if(J.isLight)m.pushLight(J),J.castShadow&&m.pushShadow(J);else if(J.isSprite){if(!J.frustumCulled||R.intersectsSprite(J)){gt&&W.setFromMatrixPosition(J.matrixWorld).applyMatrix4(K);let kt=pt.update(J),Wt=J.material;Wt.visible&&g.push(J,kt,Wt,mt,W.z,null)}}else if((J.isMesh||J.isLine||J.isPoints)&&(!J.frustumCulled||R.intersectsObject(J))){let kt=pt.update(J),Wt=J.material;if(gt&&(J.boundingSphere!==void 0?(J.boundingSphere===null&&J.computeBoundingSphere(),W.copy(J.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),W.copy(kt.boundingSphere.center)),W.applyMatrix4(J.matrixWorld).applyMatrix4(K)),Array.isArray(Wt)){let Xt=kt.groups;for(let ne=0,ae=Xt.length;ne<ae;ne++){let qt=Xt[ne],_e=Wt[qt.materialIndex];_e&&_e.visible&&g.push(J,kt,_e,mt,W.z,qt)}}else Wt.visible&&g.push(J,kt,Wt,mt,W.z,null)}}let Rt=J.children;for(let kt=0,Wt=Rt.length;kt<Wt;kt++)Xc(Rt[kt],ft,mt,gt)}function Xh(J,ft,mt,gt){let ht=J.opaque,Rt=J.transmissive,kt=J.transparent;m.setupLightsView(mt),H===!0&&wt.setGlobalState(v.clippingPlanes,mt),gt&&lt.viewport(P.copy(gt)),ht.length>0&&ta(ht,ft,mt),Rt.length>0&&ta(Rt,ft,mt),kt.length>0&&ta(kt,ft,mt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function qh(J,ft,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[gt.id]===void 0&&(m.state.transmissionRenderTarget[gt.id]=new oi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?No:rs,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Rt=m.state.transmissionRenderTarget[gt.id],kt=gt.viewport||P;Rt.setSize(kt.z,kt.w);let Wt=v.getRenderTarget();v.setRenderTarget(Rt),v.getClearColor(I),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),$&&zt.render(mt);let Xt=v.toneMapping;v.toneMapping=Ms;let ne=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),m.setupLightsView(gt),H===!0&&wt.setGlobalState(v.clippingPlanes,gt),ta(J,mt,gt),j.updateMultisampleRenderTarget(Rt),j.updateRenderTargetMipmap(Rt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let qt=0,_e=ft.length;qt<_e;qt++){let Ne=ft[qt],ke=Ne.object,Wn=Ne.geometry,Te=Ne.material,Yt=Ne.group;if(Te.side===En&&ke.layers.test(gt.layers)){let Zi=Te.side;Te.side=An,Te.needsUpdate=!0,Yh(ke,mt,gt,Wn,Te,Yt),Te.side=Zi,Te.needsUpdate=!0,ae=!0}}ae===!0&&(j.updateMultisampleRenderTarget(Rt),j.updateRenderTargetMipmap(Rt))}v.setRenderTarget(Wt),v.setClearColor(I,U),ne!==void 0&&(gt.viewport=ne),v.toneMapping=Xt}function ta(J,ft,mt){let gt=ft.isScene===!0?ft.overrideMaterial:null;for(let ht=0,Rt=J.length;ht<Rt;ht++){let kt=J[ht],Wt=kt.object,Xt=kt.geometry,ne=gt===null?kt.material:gt,ae=kt.group;Wt.layers.test(mt.layers)&&Yh(Wt,ft,mt,Xt,ne,ae)}}function Yh(J,ft,mt,gt,ht,Rt){J.onBeforeRender(v,ft,mt,gt,ht,Rt),J.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,J.matrixWorld),J.normalMatrix.getNormalMatrix(J.modelViewMatrix),ht.onBeforeRender(v,ft,mt,gt,J,Rt),ht.transparent===!0&&ht.side===En&&ht.forceSinglePass===!1?(ht.side=An,ht.needsUpdate=!0,v.renderBufferDirect(mt,ft,gt,ht,J,Rt),ht.side=ws,ht.needsUpdate=!0,v.renderBufferDirect(mt,ft,gt,ht,J,Rt),ht.side=En):v.renderBufferDirect(mt,ft,gt,ht,J,Rt),J.onAfterRender(v,ft,mt,gt,ht,Rt)}function ea(J,ft,mt){ft.isScene!==!0&&(ft=V);let gt=dt.get(J),ht=m.state.lights,Rt=m.state.shadowsArray,kt=ht.state.version,Wt=It.getParameters(J,ht.state,Rt,ft,mt),Xt=It.getProgramCacheKey(Wt),ne=gt.programs;gt.environment=J.isMeshStandardMaterial?ft.environment:null,gt.fog=ft.fog,gt.envMap=(J.isMeshStandardMaterial?at:G).get(J.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&J.envMap===null?ft.environmentRotation:J.envMapRotation,ne===void 0&&(J.addEventListener("dispose",bt),ne=new Map,gt.programs=ne);let ae=ne.get(Xt);if(ae!==void 0){if(gt.currentProgram===ae&&gt.lightsStateVersion===kt)return Zh(J,Wt),ae}else Wt.uniforms=It.getUniforms(J),J.onBeforeCompile(Wt,v),ae=It.acquireProgram(Wt,Xt),ne.set(Xt,ae),gt.uniforms=Wt.uniforms;let qt=gt.uniforms;return(!J.isShaderMaterial&&!J.isRawShaderMaterial||J.clipping===!0)&&(qt.clippingPlanes=wt.uniform),Zh(J,Wt),gt.needsLights=d0(J),gt.lightsStateVersion=kt,gt.needsLights&&(qt.ambientLightColor.value=ht.state.ambient,qt.lightProbe.value=ht.state.probe,qt.directionalLights.value=ht.state.directional,qt.directionalLightShadows.value=ht.state.directionalShadow,qt.spotLights.value=ht.state.spot,qt.spotLightShadows.value=ht.state.spotShadow,qt.rectAreaLights.value=ht.state.rectArea,qt.ltc_1.value=ht.state.rectAreaLTC1,qt.ltc_2.value=ht.state.rectAreaLTC2,qt.pointLights.value=ht.state.point,qt.pointLightShadows.value=ht.state.pointShadow,qt.hemisphereLights.value=ht.state.hemi,qt.directionalShadowMap.value=ht.state.directionalShadowMap,qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,qt.spotShadowMap.value=ht.state.spotShadowMap,qt.spotLightMatrix.value=ht.state.spotLightMatrix,qt.spotLightMap.value=ht.state.spotLightMap,qt.pointShadowMap.value=ht.state.pointShadowMap,qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),gt.currentProgram=ae,gt.uniformsList=null,ae}function jh(J){if(J.uniformsList===null){let ft=J.currentProgram.getUniforms();J.uniformsList=Dr.seqWithValue(ft.seq,J.uniforms)}return J.uniformsList}function Zh(J,ft){let mt=dt.get(J);mt.outputColorSpace=ft.outputColorSpace,mt.batching=ft.batching,mt.batchingColor=ft.batchingColor,mt.instancing=ft.instancing,mt.instancingColor=ft.instancingColor,mt.instancingMorph=ft.instancingMorph,mt.skinning=ft.skinning,mt.morphTargets=ft.morphTargets,mt.morphNormals=ft.morphNormals,mt.morphColors=ft.morphColors,mt.morphTargetsCount=ft.morphTargetsCount,mt.numClippingPlanes=ft.numClippingPlanes,mt.numIntersection=ft.numClipIntersection,mt.vertexAlphas=ft.vertexAlphas,mt.vertexTangents=ft.vertexTangents,mt.toneMapping=ft.toneMapping}function h0(J,ft,mt,gt,ht){ft.isScene!==!0&&(ft=V),j.resetTextureUnits();let Rt=ft.fog,kt=gt.isMeshStandardMaterial?ft.environment:null,Wt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wr,Xt=(gt.isMeshStandardMaterial?at:G).get(gt.envMap||kt),ne=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ae=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),qt=!!mt.morphAttributes.position,_e=!!mt.morphAttributes.normal,Ne=!!mt.morphAttributes.color,ke=Ms;gt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=v.toneMapping);let Wn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Te=Wn!==void 0?Wn.length:0,Yt=dt.get(gt),Zi=m.state.lights;if(H===!0&&(q===!0||J!==E)){let li=J===E&&gt.id===b;wt.setState(gt,J,li)}let Ee=!1;gt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Zi.state.version||Yt.outputColorSpace!==Wt||ht.isBatchedMesh&&Yt.batching===!1||!ht.isBatchedMesh&&Yt.batching===!0||ht.isBatchedMesh&&Yt.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&Yt.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&Yt.instancing===!1||!ht.isInstancedMesh&&Yt.instancing===!0||ht.isSkinnedMesh&&Yt.skinning===!1||!ht.isSkinnedMesh&&Yt.skinning===!0||ht.isInstancedMesh&&Yt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Yt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Yt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Yt.instancingMorph===!1&&ht.morphTexture!==null||Yt.envMap!==Xt||gt.fog===!0&&Yt.fog!==Rt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==wt.numPlanes||Yt.numIntersection!==wt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==ae||Yt.morphTargets!==qt||Yt.morphNormals!==_e||Yt.morphColors!==Ne||Yt.toneMapping!==ke||Yt.morphTargetsCount!==Te)&&(Ee=!0):(Ee=!0,Yt.__version=gt.version);let wi=Yt.currentProgram;Ee===!0&&(wi=ea(gt,ft,ht));let ur=!1,ei=!1,uo=!1,ze=wi.getUniforms(),zi=Yt.uniforms;if(lt.useProgram(wi.program)&&(ur=!0,ei=!0,uo=!0),gt.id!==b&&(b=gt.id,ei=!0),ur||E!==J){lt.buffers.depth.getReversed()?(Z.copy(J.projectionMatrix),sp(Z),rp(Z),ze.setValue(X,"projectionMatrix",Z)):ze.setValue(X,"projectionMatrix",J.projectionMatrix),ze.setValue(X,"viewMatrix",J.matrixWorldInverse);let us=ze.map.cameraPosition;us!==void 0&&us.setValue(X,it.setFromMatrixPosition(J.matrixWorld)),ot.logarithmicDepthBuffer&&ze.setValue(X,"logDepthBufFC",2/(Math.log(J.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&ze.setValue(X,"isOrthographic",J.isOrthographicCamera===!0),E!==J&&(E=J,ei=!0,uo=!0)}if(ht.isSkinnedMesh){ze.setOptional(X,ht,"bindMatrix"),ze.setOptional(X,ht,"bindMatrixInverse");let li=ht.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),ze.setValue(X,"boneTexture",li.boneTexture,j))}ht.isBatchedMesh&&(ze.setOptional(X,ht,"batchingTexture"),ze.setValue(X,"batchingTexture",ht._matricesTexture,j),ze.setOptional(X,ht,"batchingIdTexture"),ze.setValue(X,"batchingIdTexture",ht._indirectTexture,j),ze.setOptional(X,ht,"batchingColorTexture"),ht._colorsTexture!==null&&ze.setValue(X,"batchingColorTexture",ht._colorsTexture,j));let po=mt.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&Gt.update(ht,mt,wi),(ei||Yt.receiveShadow!==ht.receiveShadow)&&(Yt.receiveShadow=ht.receiveShadow,ze.setValue(X,"receiveShadow",ht.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(zi.envMap.value=Xt,zi.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&ft.environment!==null&&(zi.envMapIntensity.value=ft.environmentIntensity),ei&&(ze.setValue(X,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&u0(zi,uo),Rt&&gt.fog===!0&&St.refreshFogUniforms(zi,Rt),St.refreshMaterialUniforms(zi,gt,k,z,m.state.transmissionRenderTarget[J.id]),Dr.upload(X,jh(Yt),zi,j)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Dr.upload(X,jh(Yt),zi,j),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&ze.setValue(X,"center",ht.center),ze.setValue(X,"modelViewMatrix",ht.modelViewMatrix),ze.setValue(X,"normalMatrix",ht.normalMatrix),ze.setValue(X,"modelMatrix",ht.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){let li=gt.uniformsGroups;for(let us=0,ds=li.length;us<ds;us++){let Jh=li[us];st.update(Jh,wi),st.bind(Jh,wi)}}return wi}function u0(J,ft){J.ambientLightColor.needsUpdate=ft,J.lightProbe.needsUpdate=ft,J.directionalLights.needsUpdate=ft,J.directionalLightShadows.needsUpdate=ft,J.pointLights.needsUpdate=ft,J.pointLightShadows.needsUpdate=ft,J.spotLights.needsUpdate=ft,J.spotLightShadows.needsUpdate=ft,J.rectAreaLights.needsUpdate=ft,J.hemisphereLights.needsUpdate=ft}function d0(J){return J.isMeshLambertMaterial||J.isMeshToonMaterial||J.isMeshPhongMaterial||J.isMeshStandardMaterial||J.isShadowMaterial||J.isShaderMaterial&&J.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(J,ft,mt){dt.get(J.texture).__webglTexture=ft,dt.get(J.depthTexture).__webglTexture=mt;let gt=dt.get(J);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=mt===void 0,gt.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(J,ft){let mt=dt.get(J);mt.__webglFramebuffer=ft,mt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(J,ft=0,mt=0){A=J,y=ft,M=mt;let gt=!0,ht=null,Rt=!1,kt=!1;if(J){let Xt=dt.get(J);if(Xt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(X.FRAMEBUFFER,null),gt=!1;else if(Xt.__webglFramebuffer===void 0)j.setupRenderTarget(J);else if(Xt.__hasExternalTextures)j.rebindTextures(J,dt.get(J.texture).__webglTexture,dt.get(J.depthTexture).__webglTexture);else if(J.depthBuffer){let qt=J.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&dt.has(qt)&&(J.width!==qt.image.width||J.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(J)}}let ne=J.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(kt=!0);let ae=dt.get(J).__webglFramebuffer;J.isWebGLCubeRenderTarget?(Array.isArray(ae[ft])?ht=ae[ft][mt]:ht=ae[ft],Rt=!0):J.samples>0&&j.useMultisampledRTT(J)===!1?ht=dt.get(J).__webglMultisampledFramebuffer:Array.isArray(ae)?ht=ae[mt]:ht=ae,P.copy(J.viewport),O.copy(J.scissor),C=J.scissorTest}else P.copy(F).multiplyScalar(k).floor(),O.copy(L).multiplyScalar(k).floor(),C=B;if(lt.bindFramebuffer(X.FRAMEBUFFER,ht)&&gt&&lt.drawBuffers(J,ht),lt.viewport(P),lt.scissor(O),lt.setScissorTest(C),Rt){let Xt=dt.get(J.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt.__webglTexture,mt)}else if(kt){let Xt=dt.get(J.texture),ne=ft||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xt.__webglTexture,mt||0,ne)}b=-1},this.readRenderTargetPixels=function(J,ft,mt,gt,ht,Rt,kt){if(!(J&&J.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=dt.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){lt.bindFramebuffer(X.FRAMEBUFFER,Wt);try{let Xt=J.texture,ne=Xt.format,ae=Xt.type;if(!ot.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=J.width-gt&&mt>=0&&mt<=J.height-ht&&X.readPixels(ft,mt,gt,ht,Mt.convert(ne),Mt.convert(ae),Rt)}finally{let Xt=A!==null?dt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(X.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(J,ft,mt,gt,ht,Rt,kt){if(!(J&&J.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=dt.get(J).__webglFramebuffer;if(J.isWebGLCubeRenderTarget&&kt!==void 0&&(Wt=Wt[kt]),Wt){let Xt=J.texture,ne=Xt.format,ae=Xt.type;if(!ot.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=J.width-gt&&mt>=0&&mt<=J.height-ht){lt.bindFramebuffer(X.FRAMEBUFFER,Wt);let qt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qt),X.bufferData(X.PIXEL_PACK_BUFFER,Rt.byteLength,X.STREAM_READ),X.readPixels(ft,mt,gt,ht,Mt.convert(ne),Mt.convert(ae),0);let _e=A!==null?dt.get(A).__webglFramebuffer:null;lt.bindFramebuffer(X.FRAMEBUFFER,_e);let Ne=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ip(X,Ne,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Rt),X.deleteBuffer(qt),X.deleteSync(Ne),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(J,ft=null,mt=0){J.isTexture!==!0&&(So("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,J=arguments[1]);let gt=Math.pow(2,-mt),ht=Math.floor(J.image.width*gt),Rt=Math.floor(J.image.height*gt),kt=ft!==null?ft.x:0,Wt=ft!==null?ft.y:0;j.setTexture2D(J,0),X.copyTexSubImage2D(X.TEXTURE_2D,mt,0,0,kt,Wt,ht,Rt),lt.unbindTexture()},this.copyTextureToTexture=function(J,ft,mt=null,gt=null,ht=0){J.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,J=arguments[1],ft=arguments[2],ht=arguments[3]||0,mt=null);let Rt,kt,Wt,Xt,ne,ae,qt,_e,Ne,ke=J.isCompressedTexture?J.mipmaps[ht]:J.image;mt!==null?(Rt=mt.max.x-mt.min.x,kt=mt.max.y-mt.min.y,Wt=mt.isBox3?mt.max.z-mt.min.z:1,Xt=mt.min.x,ne=mt.min.y,ae=mt.isBox3?mt.min.z:0):(Rt=ke.width,kt=ke.height,Wt=ke.depth||1,Xt=0,ne=0,ae=0),gt!==null?(qt=gt.x,_e=gt.y,Ne=gt.z):(qt=0,_e=0,Ne=0);let Wn=Mt.convert(ft.format),Te=Mt.convert(ft.type),Yt;ft.isData3DTexture?(j.setTexture3D(ft,0),Yt=X.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(j.setTexture2DArray(ft,0),Yt=X.TEXTURE_2D_ARRAY):(j.setTexture2D(ft,0),Yt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ft.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ft.unpackAlignment);let Zi=X.getParameter(X.UNPACK_ROW_LENGTH),Ee=X.getParameter(X.UNPACK_IMAGE_HEIGHT),wi=X.getParameter(X.UNPACK_SKIP_PIXELS),ur=X.getParameter(X.UNPACK_SKIP_ROWS),ei=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,ke.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ke.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Xt),X.pixelStorei(X.UNPACK_SKIP_ROWS,ne),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ae);let uo=J.isDataArrayTexture||J.isData3DTexture,ze=ft.isDataArrayTexture||ft.isData3DTexture;if(J.isRenderTargetTexture||J.isDepthTexture){let zi=dt.get(J),po=dt.get(ft),li=dt.get(zi.__renderTarget),us=dt.get(po.__renderTarget);lt.bindFramebuffer(X.READ_FRAMEBUFFER,li.__webglFramebuffer),lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let ds=0;ds<Wt;ds++)uo&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dt.get(J).__webglTexture,ht,ae+ds),J.isDepthTexture?(ze&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,dt.get(ft).__webglTexture,ht,Ne+ds),X.blitFramebuffer(Xt,ne,Rt,kt,qt,_e,Rt,kt,X.DEPTH_BUFFER_BIT,X.NEAREST)):ze?X.copyTexSubImage3D(Yt,ht,qt,_e,Ne+ds,Xt,ne,Rt,kt):X.copyTexSubImage2D(Yt,ht,qt,_e,Ne+ds,Xt,ne,Rt,kt);lt.bindFramebuffer(X.READ_FRAMEBUFFER,null),lt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ze?J.isDataTexture||J.isData3DTexture?X.texSubImage3D(Yt,ht,qt,_e,Ne,Rt,kt,Wt,Wn,Te,ke.data):ft.isCompressedArrayTexture?X.compressedTexSubImage3D(Yt,ht,qt,_e,Ne,Rt,kt,Wt,Wn,ke.data):X.texSubImage3D(Yt,ht,qt,_e,Ne,Rt,kt,Wt,Wn,Te,ke):J.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ht,qt,_e,Rt,kt,Wn,Te,ke.data):J.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ht,qt,_e,ke.width,ke.height,Wn,ke.data):X.texSubImage2D(X.TEXTURE_2D,ht,qt,_e,Rt,kt,Wn,Te,ke);X.pixelStorei(X.UNPACK_ROW_LENGTH,Zi),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ee),X.pixelStorei(X.UNPACK_SKIP_PIXELS,wi),X.pixelStorei(X.UNPACK_SKIP_ROWS,ur),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ei),ht===0&&ft.generateMipmaps&&X.generateMipmap(Yt),lt.unbindTexture()},this.copyTextureToTexture3D=function(J,ft,mt=null,gt=null,ht=0){return J.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,gt=arguments[1]||null,J=arguments[2],ft=arguments[3],ht=arguments[4]||0),So('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(J,ft,mt,gt,ht)},this.initRenderTarget=function(J){dt.get(J).__webglFramebuffer===void 0&&j.setupRenderTarget(J)},this.initTexture=function(J){J.isCubeTexture?j.setTextureCube(J,0):J.isData3DTexture?j.setTexture3D(J,0):J.isDataArrayTexture||J.isCompressedArrayTexture?j.setTexture2DArray(J,0):j.setTexture2D(J,0),lt.unbindTexture()},this.resetState=function(){y=0,M=0,A=null,lt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}},Ya=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var As=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wa=new tt,Ku=new tt,ja=class extends $e{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){wa.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(wa);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){wa.setFromMatrixPosition(t.matrixWorld),Ku.setFromMatrixPosition(this.matrixWorld);let n=wa.distanceTo(Ku)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let c=e[s].distance;if(e[s].object.visible&&(c-=c*e[s].hysteresis),n>=c)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let c=n[s];e.object.levels.push({object:c.object.uuid,distance:c.distance,hysteresis:c.hysteresis})}return e}},Qu=new tt,t1=new Me,e1=new Me,Q4=new tt,n1=new pe,Sa=new tt,Ml=new Ri,i1=new pe,wl=new Or,Za=class extends we{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Oi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),t.ray.intersectsSphere(Ml)!==!1&&(i1.copy(s).invert(),wl.copy(t.ray).applyMatrix4(i1),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;t1.fromBufferAttribute(s.attributes.skinIndex,t),e1.fromBufferAttribute(s.attributes.skinWeight,t),Qu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let c=e1.getComponent(r);if(c!==0){let o=t1.getComponent(r);n1.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Q4.copy(Qu).applyMatrix4(n1),c)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Cn{constructor(t=null,e=1,n=1,s,r,c,o,l,a=ri,f=ri,u,h){super(null,c,o,l,a,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s1=new pe,tg=new pe,Ja=class i{constructor(t=[],e=[]){this.uuid=Xr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,c=t.length;r<c;r++){let o=t[r]?t[r].matrixWorld:tg;s1.multiplyMatrices(o,e[r]),s1.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tr(e,t,t,hi,Ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],c=e[r];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),c=new Ro),this.bones.push(c),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let c=e[s];t.bones.push(c.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},er=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new pe,r1=new pe,Ta=[],o1=new Oi,eg=new pe,_o=new we,bo=new Ri,Po=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),o1.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(o1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),bo.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,c=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[c+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),r1.multiplyMatrices(n,Ar),_o.matrixWorld=r1,_o.raycast(t,Ta);for(let c=0,o=Ta.length;c<o;c++){let l=Ta[c];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,$f,Ai));let r=this.morphTexture.source.data.data,c=0;for(let a=0;a<n.length;a++)c+=n[a];let o=this.geometry.morphTargetsRelative?1:1-c,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pf=class extends Bi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new tt,Ka=new tt,a1=new pe,Mo=new Or,Ea=new Ri,Sl=new tt,c1=new tt,If=class extends $e{constructor(t=new Fe,e=new Pf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Ka);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;a1.copy(s).invert(),Mo.copy(t.ray).applyMatrix4(a1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,a=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,c.start),p=Math.min(f.count,c.start+c.count);for(let x=d,g=p-1;x<g;x+=a){let m=f.getX(x),_=f.getX(x+1),S=Aa(this,t,Mo,l,m,_);S&&e.push(S)}if(this.isLineLoop){let x=f.getX(p-1),g=f.getX(d),m=Aa(this,t,Mo,l,x,g);m&&e.push(m)}}else{let d=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let x=d,g=p-1;x<g;x+=a){let m=Aa(this,t,Mo,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Aa(this,t,Mo,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Aa(i,t,e,n,s,r){let c=i.geometry.attributes.position;if($a.fromBufferAttribute(c,s),Ka.fromBufferAttribute(c,r),e.distanceSqToSegment($a,Ka,Sl,c1)>n)return;Sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sl);if(!(l<t.near||l>t.far))return{distance:l,point:c1.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var l1=new tt,f1=new tt,Qa=class extends If{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)l1.fromBufferAttribute(e,s),f1.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+l1.distanceTo(f1);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends Bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},h1=new pe,Df=new Or,Ca=new Ri,Ra=new tt,Io=class extends $e{constructor(t=new Fe,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;h1.copy(s).invert(),Df.copy(t.ray).applyMatrix4(h1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,a=n.index,u=n.attributes.position;if(a!==null){let h=Math.max(0,c.start),d=Math.min(a.count,c.start+c.count);for(let p=h,x=d;p<x;p++){let g=a.getX(p);Ra.fromBufferAttribute(u,g),u1(Ra,g,l,s,t,e,this)}}else{let h=Math.max(0,c.start),d=Math.min(u.count,c.start+c.count);for(let p=h,x=d;p<x;p++)Ra.fromBufferAttribute(u,p),u1(Ra,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function u1(i,t,e,n,s,r,c){let o=Df.distanceSqToPoint(i);if(o<e){let l=new tt;Df.closestPointToPoint(i,l),l.applyMatrix4(n);let a=s.ray.origin.distanceTo(l);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}var Hi=class extends Cn{constructor(t,e,n,s,r,c,o,l,a){super(t,e,n,s,r,c,o,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:o,thetaLength:l};let a=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,x=[],g=n/2,m=0;_(),c===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function _(){let v=new tt,w=new tt,y=0,M=(e-t)/n;for(let A=0;A<=r;A++){let b=[],E=A/r,P=E*(e-t)+t;for(let O=0;O<=s;O++){let C=O/s,I=C*l+o,U=Math.sin(I),N=Math.cos(I);w.x=P*U,w.y=-E*n+g,w.z=P*N,u.push(w.x,w.y,w.z),v.set(U,M,N).normalize(),h.push(v.x,v.y,v.z),d.push(C,1-E),b.push(p++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let E=x[b][A],P=x[b+1][A],O=x[b+1][A+1],C=x[b][A+1];(t>0||b!==0)&&(f.push(E,P,C),y+=3),(e>0||b!==r-1)&&(f.push(P,O,C),y+=3)}a.addGroup(m,y,0),m+=y}function S(v){let w=p,y=new Kt,M=new tt,A=0,b=v===!0?t:e,E=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*E,0),h.push(0,E,0),d.push(.5,.5),p++;let P=p;for(let O=0;O<=s;O++){let I=O/s*l+o,U=Math.cos(I),N=Math.sin(I);M.x=b*N,M.y=g*E,M.z=b*U,u.push(M.x,M.y,M.z),h.push(0,E,0),y.x=U*.5+.5,y.y=N*.5*E+.5,d.push(y.x,y.y),p++}for(let O=0;O<s;O++){let C=w+O,I=P+O;v===!0?f.push(I,I+1,C):f.push(I+1,I,C),A+=3}a.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends os{constructor(t=1,e=1,n=32,s=1,r=!1,c=0,o=Math.PI*2){super(0,t,e,n,s,r,c,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lf=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],c=[];o(s),a(n),f(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new tt,v=new tt,w=new tt;for(let y=0;y<e.length;y+=3)d(e[y+0],S),d(e[y+1],v),d(e[y+2],w),l(S,v,w,_)}function l(_,S,v,w){let y=w+1,M=[];for(let A=0;A<=y;A++){M[A]=[];let b=_.clone().lerp(v,A/y),E=S.clone().lerp(v,A/y),P=y-A;for(let O=0;O<=P;O++)O===0&&A===y?M[A][O]=b:M[A][O]=b.clone().lerp(E,O/P)}for(let A=0;A<y;A++)for(let b=0;b<2*(y-A)-1;b++){let E=Math.floor(b/2);b%2===0?(h(M[A][E+1]),h(M[A+1][E]),h(M[A][E])):(h(M[A][E+1]),h(M[A+1][E+1]),h(M[A+1][E]))}}function a(_){let S=new tt;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(_),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function f(){let _=new tt;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let v=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;c.push(v,1-w)}p(),u()}function u(){for(let _=0;_<c.length;_+=6){let S=c[_+0],v=c[_+2],w=c[_+4],y=Math.max(S,v,w),M=Math.min(S,v,w);y>.9&&M<.1&&(S<.2&&(c[_+0]+=1),v<.2&&(c[_+2]+=1),w<.2&&(c[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,S){let v=_*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let _=new tt,S=new tt,v=new tt,w=new tt,y=new Kt,M=new Kt,A=new Kt;for(let b=0,E=0;b<r.length;b+=9,E+=6){_.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),y.set(c[E+0],c[E+1]),M.set(c[E+2],c[E+3]),A.set(c[E+4],c[E+5]),w.copy(_).add(S).add(v).divideScalar(3);let P=g(w);x(y,E+0,_,P),x(M,E+2,S,P),x(A,E+4,v,P)}}function x(_,S,v,w){w<0&&_.x===1&&(c[S]=_.x-1),v.x===0&&v.z===0&&(c[S]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lo=class i extends Lf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var tc=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+o,Math.PI),a=0,f=[],u=new tt,h=new tt,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],S=m/n,v=0;m===0&&c===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let y=w/e;u.x=-t*Math.cos(s+y*r)*Math.sin(c+S*o),u.y=t*Math.cos(c+S*o),u.z=t*Math.sin(s+y*r)*Math.sin(c+S*o),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(y+v,1-S),_.push(a++)}f.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let S=f[m][_+1],v=f[m][_],w=f[m+1][_],y=f[m+1][_+1];(m!==0||c>0)&&d.push(S,v,y),(m!==n-1||l<Math.PI)&&d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ir=class extends Bi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let o=n+c>>>1;t<e[o]?c=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uf=class extends Gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,o=s[r],l=s[c];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=t,o=2*e-n;break;case su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:c=t,l=2*n-e;break;case su:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let a=(n-e)*.5,f=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(l-n),this._offsetPrev=r*f,this._offsetNext=c*f}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=t*o,a=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*c[f+w]+_*c[a+w]+S*c[l+w]+v*c[u+w];return r}},Nf=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=t*o,a=l-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=c[a+h]*u+c[l+h]*f;return r}},Ff=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ff(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case uf:e=this.InterpolantFactoryMethodLinear;break;case Yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return uf;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let o=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*o,c*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,c),t=!1;break}c=l}if(s!==void 0&&ng(s))for(let o=0,l=s.length;o!==l;++o){let a=s[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yc,r=t.length-1,c=1;for(let o=1;o<r;++o){let l=!1,a=t[o],f=t[o+1];if(a!==f&&(o!==1||a!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==c){t[c]=t[o];let u=o*n,h=c*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++c}}if(r>0){t[c]=t[r];for(let o=r*n,l=c*n,a=0;a!==n;++a)e[l+a]=e[o+a];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=uf;var sr=class extends Pi{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Fa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var kf=class extends Pi{};kf.prototype.ValueTypeName="color";var zf=class extends Pi{};zf.prototype.ValueTypeName="number";var Of=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),a=t*o;for(let f=a+o;a!==f;a+=4)Ae.slerpFlat(r,0,c,a-o,c,a,l);return r}},ec=class extends Pi{InterpolantFactoryMethodLinear(t){return new Of(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Pi{constructor(t,e,n){super(t,e,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Fa;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bf=class extends Pi{};Bf.prototype.ValueTypeName="vector";var Vf=class{constructor(t,e,n){let s=this,r=!1,c=0,o=0,l,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,c,o),r=!0},this.itemEnd=function(f){c++,s.onProgress!==void 0&&s.onProgress(f,c,o),c===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return a.push(f,u),this},this.removeHandler=function(f){let u=a.indexOf(f);return u!==-1&&a.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=a.length;u<h;u+=2){let d=a[u],p=a[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},ig=new Vf,Hf=class{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nc=class extends Uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tl=new pe,d1=new tt,p1=new tt,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;d1.setFromMatrixPosition(t.matrixWorld),e.position.copy(d1),p1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(p1),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var m1=new pe,wo=new tt,El=new tt,Gf=class extends ic{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new tt(1,0,0),new tt(-1,0,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,1,0),new tt(0,-1,0)],this._cubeUps=[new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,1,0),new tt(0,0,1),new tt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wo.setFromMatrixPosition(t.matrixWorld),n.position.copy(wo),El.copy(n.position),El.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),m1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m1)}},sc=class extends Uo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wf=class extends ic{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Wf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ih="\\[\\]\\.:\\/",sg=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",rg="[^"+ih.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",sh),ag=/(WCOD+)?/.source.replace("WCOD",rg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),fg=new RegExp("^"+og+ag+cg+lg+"$"),hg=["material","materials","bones","map"],Xf=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let o=r[c];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===a){a=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let c=t[s];if(c===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Xf;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var or={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in or)or[i]=or[i].map(t=>new Tt(t));function N1(i,t,e,n,s,r,c){let[o,l,a,f]=or[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*c*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(f,.47*t),n.intensity*=1-.52*t,s.color.lerp(a,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function F1(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:or[t][2]},s.uniforms.skyEdge={value:or[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function k1(i,t,e,n,s){let[,,r,c]=or[t.alien],o=5+t.id%6,l=(a,f)=>{let u=e+f*Math.cos(a),h=n+f*Math.sin(a);return[u,s(u,h)+.16,h]};for(let a=0;a<o*8;a++){let f=Math.PI*2*a/(o*8),u=Math.PI*2*(a+1)/(o*8),h=(d,p,x)=>{i.tri(l(f,d),l(u,d),l(f,d+p),x),i.tri(l(u,d),l(u,d+p),l(f,d+p),x)};h(4.24,.046,r),h(4.55,.033,c),a%4===0&&i.tri(l(f,4.1),l(u,4.1),l((f+u)/2,a%8===0?3.31:3.81),a%8===0?c:r)}}var{PI:Zn,sin:fe,cos:he,floor:ug,abs:rh}=Math,Rn=Zn*2,dg={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},z1=Object.fromEntries(Object.entries(dg).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),pg=Object.fromEntries(Object.entries(z1).map(([i,t])=>[i,new Tt(t[4]).multiplyScalar(2.2)])),Fo=i=>z1[i];function mg(i,t,e,n,s,r){let c=he(s),o=fe(s),l=(v,w,y)=>[t+r*(c*v+o*y),e+r*w,n+r*(c*y-o*v)],a=(v,w,y,M,A,b,E,P,O=0)=>i.part(v,w,...l(y,M,A),r*b,r*E,r*P,s+O),f=(...v)=>a("box",...v);function u(v,w,y,M,A,b=A,E=A){if(A>.74)return a("ball",v,w,y,M,A,b,E);let P=[w,y+b,M],O=[w-A,y-b*.51,M+E],C=[w+A,y-b*.51,M+E],I=[w,y-b*.51,M-E];d(v,P,O,C),d(v,P,C,I),d(v,P,I,O),d(v,I,C,O)}let h=(v,w,y,M,A,b)=>a("cylinder",v,w,y,M,A,b,A),d=(v,w,y,M)=>i.tri(l(...w),l(...y),l(...M),v),p=(v,w,y,M,A)=>{d(v,w,y,M),d(v,w,M,A)};function x(v,[w,y,M],[A,b,E],P){let O=Math.abs(y-b)>Math.abs(w-A),C=(I,U,N,z)=>[I+(O?z:0),U+(O?0:z),N];p(v,C(w,y,M,-P),C(w,y,M,P),C(A,b,E,P),C(A,b,E,-P)),Math.abs(E-M)>Math.abs(b-y)+Math.abs(A-w)?p(v,[w-P,y,M],[w+P,y,M],[A+P,b,E],[A-P,b,E]):p(v,[w,y,M-P],[w,y,M+P],[A,b,E+P],[A,b,E-P])}function g(v,w,y,M,A,b,E,P=0,O=0,C=Rn,I=20){let U=(N,z)=>{let k=(A+z)*he(N),D=(b+z)*fe(N);return[w+k*he(P)+D*fe(O)*fe(P),y+D*he(O),M-k*fe(P)+D*fe(O)*he(P)]};for(let N=0;N<I;N++){let z=N*C/I,k=z+C/I;p(v,U(z,E),U(z,-E),U(k,-E),U(k,E))}}function m(v,w,y,M=10,A=0){let b;for(let[E,P,O,C=0,I=0,U=1]of y){let N=[];for(let z=0;z<M;z++){let k=Rn*z/M,D=P*(1+A*(fe(3*k+E*.13)+.5*he(5*k-E*.1)));N.push([v+C+D*fe(k),E,w+I+U*D*he(k)])}if(b)for(let z=0;z<M;z++){let k=(z+1)%M;P?p(O,b[z],b[k],N[k],N[z]):d(O,b[z],b[k],N[z])}b=N}}function _(v,w,y,M,A,b,E,P,O,C,I=0,U=!1){let N=(z,k,D=1)=>{let T=A+(b-A)*k/C,F=E+(P-E)*z/O,L=w*D*he(T)*fe(F),B=w*D*fe(T);return[L*he(I)-B*fe(I),v+L*fe(I)+B*he(I),w*D*he(T)*he(F)]};for(let z=0;z<C;z++)for(let k=0;k<O;k++){let D=U?.04:0;p((k+3*z)%5?y:M,N(k,z),N(k+1-D,z),N(k+1-D,z+1-D),N(k,z+1-D)),U&&(k*7+z*3)%4===0&&p(U,N(k+.14,z+.24,1.01),N(k+.33,z+.24,1.01),N(k+.33,z+.35,1.01),N(k+.14,z+.35,1.01))}}function S(v,w,y,M,A,b,E){p(b,[v-M,w,y],[v+M,w,y],[v+M,w+A,y],[v-M,w+A,y]);for(let P=0;P<6;P++){let O=C=>[v+M*he(C),w+A+M*fe(C),y];d(b,[v,w+A,y],O(P*Zn/6),O((P+1)*Zn/6))}E&&g(E,v,w+A,y+.03,M,M,M*.13,0,0,Zn,8)}return{part:a,box:f,post:h,orb:u,tri:d,panel:p,spar:x,halo:g,loft:m,shell:_,arch:S}}function oh(i,t,e,n,s,r,c,o,l=!1,a="house"){let f=t.alien,[u,h,d,p,x]=Fo(f),g=pg[f],{part:m,box:_,post:S,orb:v,tri:w,panel:y,spar:M,halo:A,loft:b,shell:E,arch:P}=mg(i,e,n,s,r,c),O=a==="heart",C=a==="shed",I=ug(rh(fe(e*.131+s*.817))*4),U=O?17:C?7:l?14:8+I*1.41,N=O?24:o?10:7,z=[-1,1],k="#fffce4",D="#ffbd55",T=new Tt("#ffdb82").multiplyScalar(2.1),F=(R,H,q=0)=>{for(let Z=0;Z<R;Z++){let K=Z*Rn/R+q;H(fe(K),he(K),Z,K)}};if(t.wet||f==="thal"){S(h,0,.12,0,8.3,1.07);for(let R of z)for(let H of z)_(h,5*R,-2,5*H,1.65,5,1.65)}else S(h,0,-1.25,0,8,3.7);function L(R,H=C?3:1.72){if(o){_(h,0,2.05,R-1.78,H*2,3.6,3.51);for(let q=0;q<6;q++){let Z=(K,it)=>[H*he(K*Zn/6),3.86+H*fe(K*Zn/6),R-it];y(d,Z(q,0),Z(q+1,0),Z(q+1,3.47),Z(q,3.47))}P(0,.42,R,H,3.44,h,p);for(let q of z)M(p,[q*H,.36,R+.08],[q*H,3.94,R+.08],.22),M(g,[q*.31,1.9,R+.07],[q*.31,3,R+.07],.072);_(u,0,.31,R+.47,H*2+.9,.59,1.66)}}function B(R=5.65){b(0,0,[[.4,R+1.4],[1,R+.5,d],[5.2,R*.81,h],[6.12,R+.4,p],[6.51,R+.4,x],[7,0,d]],N),L(R+.5)}switch(f){case"velshari":{let q=function(K,it,W,V){return[K*W,R+it*W*.2+V,it*W]};B();let R=O?15:U+1,H=O?9:8.25;b(0,0,[[6,4],[7,2,u],[R,1.24,d]],N),m(o?"round":"ball","#198eaa",0,R,0,4,4,4),F(O?37:o?9:4,(K,it,W)=>{let V=1.03*fe(W*2.46),$=he(V),rt=K*$,X=it*$,et=4.73+1.64*rh(he(W*1.9));o&&v(W%2?"#64a978":"#acce86",3.65*rt,R+3.65*fe(V),3.65*X,.88,.82,.89),M(W%3?D:g,[3.54*rt,R+3.54*fe(V),3.54*X],[et*rt,R+et*fe(V),et*X],.18)});let Z=O?64:o?24:16;F(Z,(K,it,W,V)=>{let $=fe(V+Rn/Z),rt=he(V+Rn/Z),X=(nt,ot)=>q(K,it,nt,ot),et=(nt,ot)=>q($,rt,nt,ot);if(y("#6984a9",X(H,-.65),X(H,.65),et(H,.65),et(H,-.65)),y("#c2d4ff",X(H,.65),X(H-1,.65),et(H-1,.65),et(H,.65)),y(h,X(H,-.65),X(H-1,-.65),et(H-1,-.65),et(H,-.65)),o){let nt=ot=>q(fe(V+Rn/Z*.68),he(V+Rn/Z*.68),H+.07,ot);y(T,X(H+.07,-.4),X(H+.07,.27),nt(.27),nt(-.4))}W%(Z/8)||M("#b4ceff",X(3.7,0),X(H,0),.107)});for(let K of z)(O||l)&&b(K*5.37,-3,[[.45,2],[R*.59,1.2,d],[R+.4,.71,p],[R+1,.91,g],[R+5.4,0,p]],6);if(O)for(let K of z){A("#a2d2ff",K*8,14+K*7,2,3.47,3.47,.051,.24,.35),_(p,K*8,14+K*7,2,2,.8,.89);for(let it of z)M(u,[K*8,14+K*7,2],[K*8+3.33*it,14+K*7,2-.8*it],.035)}break}case"lumen":{let R=O?18:U+2,H=O?12:8.78;(O||l)&&(E(R-1,H*.73,"#384796","#c080da",.16,1.56,0,Rn,O?28:12,O?6:3,0,g),A(T,0,R+.44,0,H*.75,H*.75,.131,0,1.54,Rn,36)),b(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[R-3,1.35,u],[R,4,k]],N),L(4.3),m(o?"round":"ball",T,0,R,0,3.6,2.32,3.6);let q=O?36:o?11:5;F(q,(Z,K,it,W)=>{let V=R-4.7+1.85*he(W*3+I),$=.7+.3*fe(W*7),rt=[0,R+1,0];for(let et=1;et<=4;et++){let nt=W+et*.135,ot=[H*et*.25*fe(nt),R+1+1.9*fe(Zn*et*.25)+(V-R-1)*et*et/16,H*et*.25*he(nt)];if(M(k,rt,ot,.053),o&&et<4&&(O||et===2)&&v([u,d,g][(et+it)%3],...ot,.67*$,.95*$,.67*$),O||et===4){let lt=2*Zn/q;M("#ffc3c9",ot,[H*et*.25*fe(nt+lt),ot[1]+1.85*(he((W+lt)*3+I)-he(W*3+I))*et*et/16,H*et*.25*he(nt+lt)],.031)}rt=ot}let X=Math.max(1,V-1.8-rh(he(it*4))*6);M(p,rt,[rt[0]*.97,X,rt[2]*.97],.049),o&&v(T,rt[0]*.97,X,rt[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let R=f==="stone",H=O?4:l?3:U>10?2:1,q=5.25,Z=1+H*q,K=R?8.23:7.9,it=5.79;for(let W=0;W<H;W++){let V=1+q*W,$=K-W*(R?.14:.71),rt=it-W*.47;if(b(0,0,[[V-.6,$,h,0,-1,.68],[V+2.48,$-.24,W%2?h:d,0,-1,.68],[V+2.82,$-.09,u,0,-1,.68],[V+q-.57,$-.6,W%2?d:h,0,-1,.68],[V+q-.55,0,u,0,-1]],8,.042),_(h,0,V+2.17,rt-.97,$*1.52,4.97,2.94),_(u,0,V,rt+.38,$*1.74,.52,2.96),R)for(let X of z){let et=X*3.52;if(P(et,V+.32,rt+.58,2.26,1.44,"#ff9639","#6e3823"),o){P(et,V+.32,rt+.65,1.65,1,T);for(let nt=-1;nt<=1;nt++)M(h,[et+nt*1.45,V+.3,rt+.71],[et+nt*1.45,V+3.1,rt+.71],.107);M(h,[et-2.22,V+1.71,rt+.74],[et+2.22,V+1.71,rt+.74],.109)}}else{for(let X=-2;X<=2;X++){let et=$*.274*X;P(et,V+.32,rt+.58,$*.105,2.42,X%2?T:"#ff9039")}if(o||l){let X=$*.61;M(h,[X,V,rt+1.65],[X,V+6.74,rt+1.65],.105),w(p,[X,V+6.73,rt+1.65],[X+2.9,V+5.64,rt+1],[X,V+4.76,rt+1.65])}}}if(R){for(let V of z)M(h,[V*1,1,7.45],[V*1,Z+4,5.5],.16),M(p,[V*3,Z,1],[-V*.88,Z+5,1],.24);_(p,0,Z+5,1,3,.67,1.23);let W=Z*.69+1.3;_(h,0,W,6.49,1.78,3.22,1.39),_(T,0,W,7.21,1.34,1.26,.14)}else b(0,0,[[Z-.69,K-H*.73],[Z+1,4.39,d,-1,-1],[Z+3+I,0,u,-2,-2]],7,.1);L(7.41,R?1.22:1.39);break}case"myco":{let H=function(q,Z,K,it,W){let V=W?N:8;b(q,Z,[[.32,it*.72],[K*.27,it*.39,h],[K*.61,it*.2,d,.4],[K*.83,it*.43,u],[K*.92,it*.84,d],[K,it,h],[K+.31,it,g],[K+it*.24,it*.66,"#873ed9"],[K+it*.34,0,h]],V,.073),W&&o&&F(O?24:9,($,rt,X,et)=>{let nt=[$*1.92,K*.58,rt*1.92],ot=[$*4.26,K*.84,rt*4.26],lt=[$*8.04,K+.09,rt*8.04];M(X%2?p:h,nt,ot,.179),M(h,ot,lt,.18);let _t=X%2?g:"#36e6ff";if(M(_t,ot,[fe(et+.28)*7.76,K,he(et+.28)*7.76],.064),v(_t,$*5.92,K*.9,rt*5.92,.21,.45,.21),O){let dt=et+1.43;M(p,[$*2,K*.32,rt*2],[fe(dt)*2.58,K*.73,he(dt)*2.58],.123),M("#8dfdff",[$*6.55,1,rt*6.55],[$*2.4,K*.5,rt*2.4],.054)}})},R=1.32*U;H(0,0,R,7.8,!0),F(O?6:o?3:2,(q,Z,K)=>{let it=R*(.3+.13*(K%3)),W=O?8:5.38;if(H(q*W,Z*W,it,O?4:2.85,!1),O){let V=(K+.5)*Zn/3+1,$=[fe(V)*7,it*.86,he(V)*7];M(g,[q*W,it,Z*W],$,.068),M(g,$,[fe(V+.524)*W,R*(.3+.13*((K+1)%3)),he(V+.524)*W],.068)}},1),L(5.83);break}case"thal":{let H=function(q,Z,K,it,W){if(b(q,Z,[[0,it],[1,it,"#fa6232"],[2,it*.95,h],[K*.47,it*.66,"#173a51"],[K*.59,it*.57,h],[K*.61,it*.61,u],[K*.86,it*.33,h],[K,it*.22,d],[K+.5,0,p]],W,.106),o&&W>8)for(let V=1;V<=3;V++)F(O?9:3,($,rt,X)=>{let et=K*.23*V,nt=it*(1-.19*V),ot=X%2?g:T;v("#2181c5",$*nt,et,rt*nt,nt*.56,nt*.43,nt*.56),v(ot,$*nt*1.47,et+.11,rt*nt*1.47,.34,.33,.34)},V*1.1)},R=U*1.42;H(0,-1,R,5.43,N);for(let q of z)H(q*5.34,-2,R*(.6+.19*q),2.93,7);if(o&&F(O?30:14,(q,Z,K,it)=>{if(Z>.93)return;let W=q*7.26,V=Z*7.26,$=2.45+1.84*fe(K*1.74);M("#f2d9bb",[W,0,V],[W+.39,$,V],.08),M("#f2d9bb",[W+.39,$,V],[W+.18,$+.58,V+.2],.08),v("#ff455d",W+.18,$+.57,V+.2,.28,.54,.28)}),L(5.12),O)for(let q=0;q<3;q++)A(g,0,R+q*1.35,0,3+q*1.5,3+q*1.5,.067,0,1.43);break}case"arb":{let R=U+4;b(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[R*.8,1.76,h],[R,0,u]],N);let H=O?18:o?9:5;F(H,(q,Z,K)=>{let it=R*(K%2?.92:1.4),W=[6.92*q,1,6.92*Z],V=[4.81*q,it*.63,4.81*Z],$=[6.09*q,it,6.09*Z],rt=[V[0]-Z*1.11,V[1],V[2]+q*1.11],X=[V[0]+Z*1.11,V[1],V[2]-q*1.11];w("#29334b",W,rt,X),w("#596889",rt,X,$),M(p,W,V,.104),M(p,V,$,.095),o&&(M("#59cfff",[W[0],2,W[2]],rt,.06),v(T,...V,.28,.57,.28))},Zn/H),L(7.17),m(o?"round":"ball",g,0,R,0,3.96,3.96,3.96);for(let q of z)E(R,5.11+q*.55,"#15283a",h,-.18,.18,.21,Rn-.4,O?30:14,2,.65*q,o?g:!1);O&&F(6,(q,Z,K)=>{b(8.19*q,8.19*Z,[[1,1.4],[11,.78,h],[12,1.1,p],[12.4,.93,g],[18,0,"#354466"]],6)},Zn/6);break}case"rem":{let R=U*.78;b(0,0,[[.5,6],[R*.49,7.47,"#363645",-.3,0,.86],[R*.78,7.26,u,.55,0,.9],[R*1.19,6.38,d,-.87],[R*1.49,4.58,"#484253",.46],[R*1.62,0,h,2]],N,.143),o&&F(O?18:9,(q,Z,K,it)=>{let W=[q*7.66,1,Z*7.66],V=[q*8.2,R*.68,Z*8.2],$=[q*5.3+.3,R*1.44,Z*5.3];M(p,W,V,.046),M(p,V,$,.054),M(p,V,[fe(it+Rn/(O?18:9))*8.2,R*.68,he(it+Rn/(O?18:9))*8.2],.057),v(g,...V,.176,.19,.176),v(h,6*q,R*(.69+.38*fe(K*5)),6*Z,1.23,1.76,1.47)});let H=R*1.05+1.33;if(v(h,0,H,6.31,3.01,3.05,1.42),v("#e71c1b",0,H,7.28,2.26,2.24,.93),v(g,0,H,7.94,1.4,1.33,.53),A(p,0,H,7.42,2.66,2.66,.19),L(7.84),O)for(let q=0;q<9;q++)for(let Z=0;Z<3;Z++){let K=q*1.26,it=Z*1.65,W=22+q*.72+Z*1.21;v(h,K,W,it,.76,.5,.62),v(g,K,W,it+.52,.19);for(let V of z)M(u,[K,W,it],[K-.48,W-.58,it+V*.91],.063)}break}case"choir":{let R=U*.47;b(0,0,[[.5,7.56],[R,7.91,d],[R+2,7.26,u],[R+4.34,5.25,"#639dff"],[R+5.56,0,x]],N),L(8);let H=O?9:o?5:3;for(let q=0;q<H;q++){let Z=q*Zn/H,K=U*(.73+.32*he(q*2.44+I)),it=6.93,W=.39*fe(q*1.65+I),V=(X,et)=>[it*he(X)*he(Z)+et*fe(Z),R+K*fe(X),-it*he(X)*fe(Z)+et*he(Z)],$=O?32:o?12:8,rt;for(let X=0;X<=$;X++){let et=X*Zn/$,nt=K*fe(et)*W,ot=V(et,nt);X&&M(q%2?g:T,rt,ot,O?.21:.11),o&&X%3===0&&v(g,...ot,.19),X&&o&&M("#69beff",V(et-Zn/$,nt-.45*he(et*11)),V(et,nt+.45*he(et*11)),.06),rt=ot}}if(O){m("round",T,0,R+6,0,1.84,1.94,1.84);for(let q=0;q<7;q++){let Z;for(let K=0;K<29;K++){let it=K*.39,W=K*.19+q*Rn/7,V=[it*fe(W),R+6+it*he(W),2*fe(K*.41)];K&&M(q%2?g:T,Z,V,.081),Z=V}}}break}case"arch":{B(5.03);let R=U+2,H=7.51;O&&(A(T,0,8,0,4,4,.21,0,1.54),F(7,(Z,K)=>M("#83b7ff",[Z*4,8,K*4],[Z*1.6,R-6,K*1.6],.067))),m(o?"round":"ball",T,0,R,0,3.78,3.78,3.78);let q=O?36:o?12:8;for(let Z=0;Z<(o?2:1);Z++){let K=H-1.77*Z,it=Z?"#ba4327":"#631f23",W=.81-Z*.39,V=Z?.61:.32;E(R,K,it,Z?"#ea7632":"#461629",-1.52,1.52,W,Rn-W,q,O?12:o?7:4,V,o?T:!1);for(let $ of z)E(R,K,it,p,$*W*.85,$*1.52,-W,W,O?9:4,O?4:2,V)}A(p,0,R,0,8.92,8.92,.18,.18,1.33),o&&A("#80deff",0,R,0,8.47,8.47,.074,.18,1.33),O&&(A(h,0,R+5,0,11,11,.61,0,1.48,Rn,48),A(T,0,R+5,0,11,11,.12,0,1.45,Rn,48),F(16,(Z,K)=>M(p,[Z*7,R+1,K*7],[Z*11,R+5,K*11],.079)));break}}}function O1(i,t,e,n,s){i.blocks.push([e,s,23]),oh(i,t,e,n,s,0,2.6,!0,!0,"heart")}var{sin:$t,cos:Se,PI:ar,hypot:gg,min:xg,max:r6}=Math,Jn=ar*2,vg={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function B1(i,t,e){let n,s,r=-20,c=0,o=(l,a,f,u)=>{let h=a?.alien&&a.sites.find(m=>m.kind==="farm"),d=h?gg(f-a.x-h.x,u-a.y-h.z):1/0;if(s&&(a!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=a,r=-20,s=yg(t,a.alien),s.root.position.set(a.x+h.x,e(a,h.x,h.z),a.y+h.z),i.add(s.root)),c=l;let p=l-r,x=p>=0&&p<6,g=x?p/6:l%18/18;return s.tick(g,l,x?$t(ar*g):0),d<94?vg[a.alien]:""};return o.activate=()=>{s&&(r=c)},o}function yg(i,t){let e=new re,n=new i,s=new i,r=new i,[c,o,l,a,f]=Fo(t),u=new Tt(f).multiplyScalar(2.8),h=new Tt("#ffbb48").multiplyScalar(2.5),d=new Tt("#48ebff").multiplyScalar(2.6),p=(A,b,E,P,O,C,I=C,U=C)=>A.part("round",b,E,P,O,C,I,U),x=(A,b,E,P,O,C,I,U,N=0)=>A.part("box",b,E,P,O,C,I,U,N);function g(A,b,E,P,O=40){for(let C=0;C<O;C++){let I=Jn*C/O,U=Jn*(C+1)/O;A.tri(E(I,-P),E(I,P),E(U,P),b),A.tri(E(I,-P),E(U,P),E(U,-P),b)}}let m=(A,b,E,P,O=E)=>g(A,b,(C,I)=>[(E+I)*Se(C),P+(O+I)*$t(C),0],.31),_=(A,b,E,P)=>g(A,b,(O,C)=>[(E+C)*Se(O),P,(E+C)*$t(O)],.48),S=A=>{let b=A.finish();return b.castShadow=!1,e.add(b),b},v=(A,b,E,P,O=1)=>{A.position.set(b,E,P),A.scale.setScalar(O)},w;for(let A of[-1,1])for(let b of[-16,18]){let E=A*17;n.part("cylinder",o,E,1,b,3,4,3);for(let P=0;P<6;P++){let O=Jn*P/6,C=Se(O),I=$t(O);n.bar(c,[E+3.2*C,.25,b+3.2*I],[E+1.48*C,4.4,b+1.48*I],.29),n.bar(a,[E+1.48*C,4.4,b+1.48*I],[E+.43*C,6.2,b+.43*I],.11)}n.part("cylinder",a,E,3,b,3.3,.7,3.3),p(n,u,E,4.2,b,1.25,1.8,1.25)}switch(t){case"velshari":for(let A of[18.7,19.4,19.7])g(s,A>19?d:a,(b,E)=>[(A+E)*Se(b),(A+E)*$t(b)*.68,.38*$t(6*b)],.068,88);m(s,d,19,0,11),m(s,a,18.4,0,10.5);for(let A=0;A<12;A++){let b=A*Jn/12;s.bar(a,[0,0,5],[19*Se(b),11*$t(b),0],.09)}p(s,a,0,0,5,6,1.8,2.8);for(let A=-2;A<=2;A++)x(s,l,2*A,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),w=(A,b,E,P,O)=>{v(A,6*$t(E*Jn),22+3*$t(P),-2,1+.25*O),A.rotation.y=.63*$t(E*Jn),v(b,0,9,13,1+.5*O),b.rotation.y=P};break;case"lumen":for(let A=0;A<16;A++){let b=A*Jn/16;s.bar(a,[0,0,0],[10*Se(b),4,10*$t(b)],.059),s.bar(c,[0,7,0],[10*Se(b),4,10*$t(b)],.079)}for(let A=-5;A<=5;A++){let b=(E,P)=>[E*2,P+E*E*.15,Se(E*.3)*3];s.tri(b(A,0),b(A+1,0),[0,9,0],A%2?c:"#fffce9"),p(r,A%2?h:u,2*A,1.7*Se(A),0,1.15),A<5&&r.bar(a,[2*A,1.7*Se(A),0],[2*A+2,1.7*Se(A+1),0],.2)}for(let A of[-1,1])p(s,a,4*A,-1,0,1.9,2.6,1.9);w=(A,b,E,P,O)=>{v(A,0,14+23*E*E,-3,1-.64*E**8),A.rotation.z=.16*$t(P),v(b,0,8,3,1+.2*O),b.rotation.y=.22*$t(P)};break;case"stone":for(let A of[-1,1]){for(let b=0;b<10;b++){let E=-15+b*3,P=6+(E+16)*24/29;n.bar(l,[E,0,A*2],[E,P,A*2],.31),n.bar(a,[E,P-1,A*2],[E+3,0,A*2],.13)}n.bar(o,[-16,6,A*2],[13,30,A*2],1);for(let b=0;b<12;b++)p(n,d,-16+2.6*b,6.8+2.15*b,A*2,.57);n.bar(a,[A*13,0,0],[A*13,18+A*10.76,0],1.1)}p(s,h,0,0,0,3.4,1.4,1.4),s.part("cylinder",c,0,0,0,1.6,1,1.6);for(let A=0;A<6;A++)r.part("cone",d,Se(A)*3,1,$t(A)*3,1.7,6+A%3,1.7);w=(A,b,E,P,O)=>{let C=E*E;v(A,-16+50*C,7+41.38*C,0,1-C**6),A.rotation.z=.692,v(b,12,6,11,1+.23*O),b.rotation.y=P*.4};break;case"myco":for(let A=0;A<12;A++){let b=14*Se(A*2.4),E=10*$t(A*2.4);for(let P=0;P<5;P++){let O=C=>[b*C/5,.45+.23*$t(C*1.7+A),E*C/5+$t(C*1.6+A)];s.bar(a,O(P),O(P+1),.12),s.bar(u,O(P),[O(P)[0]+$t(P),.4,O(P)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[b,1,E],.28),s.bar(c,[b,0,E],[b,5+A%4,E],.5),p(s,A%2?l:u,b,5+A%4,E,2.2,1.2,2.2),r.part("ball",u,.6*b,A,.6*E,.42,.6,.42)}for(let A of[-1,1])p(n,a,A*3,4,0,3,4,5);w=(A,b,E,P,O)=>{v(A,0,.4,0,.2+.85*$t(ar*E)),v(b,0,6+E*17,0,1+.3*O),b.rotation.y=P};break;case"thal":for(let A=0;A<3;A++){let b=A*Jn/3;n.bar(l,[Se(b)*7,0,$t(b)*7],[Se(b)*4,11,$t(b)*4],.9)}for(let A=0;A<8;A++)g(n,A%2?d:a,(b,E)=>[(5.4+E)*Se(b)*Se(A*.39),12+(5.4+E)*$t(b),(5.4+E)*Se(b)*$t(A*.39)],.063);p(n,l,0,12,0,5),m(n,u,5.6,12);for(let A of[s,r])m(A,d,14,0),_(A,u,14,0);w=(A,b,E,P,O)=>{for(let[C,I]of[[A,0],[b,.5]]){let U=(3*E+I)%1;v(C,0,12,3+15*U,.19+U),C.rotation.y=.36*$t(P)}};break;case"skaari":for(let A of[-1,1]){for(let b=-5;b<=5;b++){let E=3.16-.043*b*b;x(s,b===-2?"#be3737":"#8a99ba",b*1.9,0,E*A,1.76,2.52,.52),x(s,d,b*1.9,.55,(E+.3)*A,.72,.21,.16)}for(let b=0;b<4;b++)s.part("cone",b%2?h:"#d05531",-11-b,0,A*2,1-.21*b,1.2,1-.21*b)}p(s,o,0,0,0,13,2.4,3),x(s,a,-2,1,0,13,2,6),x(s,d,1,2,2,26,.56,.7);for(let A of[-1,1])s.tri([7,0,0],[-11,0,10*A],[-6,0,0],c),p(s,h,-11,0,A*2,3,1,1);p(r,d,0,0,0,5,.47,.47),w=(A,b,E,P,O)=>{let C=50*E-25;v(A,C,22+2*$t(P),0),A.rotation.x=.3*$t(P),v(b,C+14+33*E,24+2*$t(P),2,E<.6?1:.04)};break;case"arb":for(let A=0;A<8;A++)g(r,A%2?h:a,(b,E)=>[(5.35+A*.43+E)*Se(b),.16*$t(4*b+A),(5.35+A*.43+E)*$t(b)],.114,68);m(n,h,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let A=0;A<6;A++){let b=A*Jn/6;x(s,o,13*Se(b),13*$t(b),0,3.6,3.6,3.6),x(s,u,13*Se(b),13*$t(b),1.9,2,.61,.34)}m(s,u,13,0),_(r,h,8,0),_(r,u,6.2,0),w=(A,b,E,P,O)=>{v(A,0,18,0,1-.27*O),A.rotation.z=E*Jn,v(b,0,18,0),b.rotation.set(.32,0,P*.46)};break;case"rem":for(let A=0;A<18;A++){let b=A*Jn/18;x(s,o,4*Se(b),2*$t(b*3),4*$t(b),2,3,2,b),p(r,u,8*Se(b),3*$t(b*3),8*$t(b),.55)}for(let A of[-1,1])for(let b=-1;b<=1;b++)s.bar(c,[3*A,0,b*2],[A*8,-4,b*6],.48),s.bar(o,[A*8,-4,b*6],[A*9,-9,b*7],.39);for(let A=-4;A<=4;A++)for(let b=-2;b<=2;b++)A*A+b*b<18&&x(s,(A+b)%4?"#576477":u,A*.93,b*.97,4.4-.088*A*A,.81,.86,.62);p(s,u,0,1,5,1.4),w=(A,b,E,P,O)=>{v(A,0,10+E**4*24,0,xg(1,.12+2*E)),v(b,0,12,0,1.7-E),b.rotation.y=P*2,A.rotation.y=.41*$t(P)};break;case"choir":for(let A=0;A<9;A++)g(s,A%3?"#ff721c":h,(b,E)=>[(8+A*.67+E)*Se(b),(7+.58*A+E)*$t(b)+.5*$t(6*b+A*.41),$t(b*2+A*.53)*5],.12,72);p(n,h,0,16,0,6.8);for(let A=-4;A<=4;A++)x(n,l,4*A,29-A*A*.28,-3,3.1,4,1,.15*A);for(let A of[-1,1])g(s,h,(b,E)=>[12*Se(b)+E,8*$t(b)+2*$t(6*b+A)+E,2*Se(6*b+A)],.45,84);p(r,d,0,0,0,1.7),w=(A,b,E,P,O)=>{v(A,0,18,0,1+.41*O),A.rotation.z=P*.34,v(b,12*Se(E*Jn),18+9*$t(E*Jn),3)};break;case"arch":for(let A=0;A<6;A++){let b=E=>[Se(E*ar/3)*4,0,$t(E*ar/3)*4];s.tri(b(A),b(A+1),[0,8,0],A%2?a:h),s.tri(b(A+1),b(A),[0,-8,0],A%2?"#dc8030":h),p(r,A%2?f:d,12*Se(A*ar/3),12*$t(A*ar/3),0,1.3)}for(let A=0;A<3;A++){let b=A*1.047;g(r,h,(E,P)=>[(13+P)*Se(E),(13+P)*$t(E)*Se(b),(13+P)*$t(E)*$t(b)],.097,64)}m(r,u,12,0),_(r,a,15,0),w=(A,b,E,P,O)=>{v(A,0,17+2*$t(P),0,1+.28*O),A.rotation.y=P,v(b,0,17,0),b.rotation.set(.3,E*Jn,P*.27)};break}S(n);let y=S(s),M=S(r);return{root:e,tick:(A,b,E)=>w(y,M,A,b,E)}}var{PI:Pn,cos:an,sin:De,abs:ah,max:c6}=Math,pn=2*Pn,V1="#e69842",fc="#ffdc89",hc="#ffefd8",H1="#5de8db",_g="#a4bcff",G1="#fd6040",cr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ko=(i,t)=>new Tt(i).multiplyScalar(t);function W1(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",h="head")=>i.part(u,h);function c(u,h,d,p){let x;for(let g=0;g<=h;g++){let m=g/h,_=[];for(let S=0;S<=u;S++){let v=S/u;if(_.push([d(v,m),p(v,m)]),S&&g){let w=x[S-1],y=x[S],M=_[S],A=_[S-1];i.quad(w[0],y[0],M[0],A[0],[w[1],y[1],M[1],A[1]])}}x=_}}function o([u,h,d],p,x,g=p,m=p,_=7){c(_,4,(S,v)=>[u+p*De(v*Pn)*De(S*pn),h-g*an(v*Pn),d+m*De(v*Pn)*an(S*pn)],(S,v)=>ko(x,.45+.77*v))}function l(u,h,d,p,x){let g=new tt(...h).sub(new tt(...u)).normalize(),m=new tt(0,0,1).cross(g).normalize(),_=g.clone().cross(m);c(6,1,(S,v)=>{let w=new tt(...cr(u,h,v)),y=d+(p-d)*v;return w.addScaledVector(m,y*an(S*pn)).addScaledVector(_,y*De(S*pn)).toArray()},(S,v)=>ko(x,.74+.35*v))}function a(u,h,d,p,x,g=0){let m=Math.atan2(h[1]-u[1],h[0]-u[0]);c(n?2:4,n?5:8,(_,S)=>{let[v,w,y]=cr(u,h,S),M=_*2-1,A=d*M*(.045+De(S*Pn)**.76)+g*De(S*Pn);return[v-A*De(m),w+A*an(m),y+.049*De(S*Pn)-.043*ah(M)]},(_,S)=>new Tt(p).lerp(new Tt(x),S*S).multiplyScalar(.72+.37*_+.15*(_===.5)))}let f=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),c(26,2,(h,d)=>{let p=pn*h,x=.491+.02*d;return[f*x*De(p),5.956+.1*an(p)+.074*d+.021*De(p)**2,(x+.018+.023*an(p))*an(p)-.019]},(h,d)=>d===.5?fc:V1),o([0,6.039,.531],.079,V1,.103,.033),o([0,6.042,.554],.053,e==="gem"?H1:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let h=0;h<3;h++)a([u*.344,5.983,.239],[u*(.809-.095*h),6.287+.171*h,-.029],.071,_g,hc,u*.033);r("silk","chest");for(let h=0;h<2;h++){let d=h?7:9;for(let p=0;p<d;p++){let x=p/(d-1),g=[u*(.308+.28*x),4.28+.37*x,-.303-.363*x-.067*h],m=[u*((h?1.489:1.941)-.826*x+.293*De(Pn*x)),(h?3.551:2.96)+2.227*x,-1.66-.228*x-.158*h];a(g,m,h?.163:.217,h?"#447bb4":"#6296d8",h?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,fc,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let h of[-1,1]){let d=[h*.263,6.137,-.042],p=[h*.523,6.496,-.128],x=[h*.396,6.875,-.168],g=[h*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,x,.076,.019,"#984c34"),l(p,g,.058,.016,"#995439"),l(p,[h*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,_]of[x,g,p].entries()){r();for(let S=-1;S<2;S++){let v=.918+S*1.013+.17*De(2.6*m+s);a(_,[_[0]+h*.261*an(v),_[1]+.239*De(v),_[2]+S*.099],.093,"#19604c",u,.039*h)}(m===1||m===2)&&(r("metal"),l(_,[_[0],_[1]-.14,_[2]],.009,.008,fc),o([_[0],_[1]-.168,_[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let h=ah(u),d=.138-.014*h,p=[u*.129,5.994,.107-.063*h],x=[u*.308,6.971-.173*h,.163-.134*h],g=m=>{let _=cr(p,x,.675);return[_[0]+d*an(pn*m/6),_[1]-u*.021*an(pn*m/6),_[2]+d*De(pn*m/6)]};for(let m=0;m<6;m++){let _=h===1?["#2574a0",H1,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],S=g(m),v=g(m+1),w=y=>cr(y,p,.968);i.quad(w(S),w(v),v,S,[_[0],_[0],_[m%2+1],_[1]]),i.tri(S,v,x,[_[1],_[(m+1)%3],_[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",h=(x,g,m)=>[g*De(x),m+.039*De(4*x)*g+.097*g*De(x),.929*g*an(x)-.054],d=(x,g)=>{let m=Pn*g*.5;return h(pn*x,.904*De(m),6.058+.531*an(m)+.088*De(Pn*g))},p=n?24:38;c(p,8,d,(x,g)=>ko(u,.789+.32*an(g*Pn)+.069*an(9*pn*x))),c(p*2,3,(x,g)=>h(pn*x,.902-.569*g,6.058+.022*De(g*Pn)+.061*g),(x,g)=>ko(hc,.61+.173*an(p*pn*x)-.22*g)),c(p,2,(x,g)=>h(pn*x,.901+.013*De(g*Pn),6.056+.052*g),()=>hc);for(let x=0;x<12;x++){let g=x*.382%1,m=.394+.462*((.62*x+.21)%1),_=.066+.021*an(x*5);c(8,1,(S,v)=>{let[w,y,M]=d(g+v*.19*_*De(S*pn),m+v*.888*_*an(S*pn));return[w*1.008,y+.021-.009*v,M*1.008]},()=>hc)}}if(e==="reef"){let u=(h,d,p,x)=>cr(cr(h,d,x),cr(d,p,x),x);for(let h of[-1,1]){let d=(p,x)=>u([h*.361,5.498+.251*p,.024],[h*(.669+.174*p),5.337+.517*p,.057],[h*(.773+.148*p),5.416+.837*p,-.38],x);r(),c(16,5,(p,x)=>d(p,x*(1-.141*ah(De(4*Pn*p)))),(p,x)=>new Tt(t.skin).lerp(new Tt(G1),x).multiplyScalar(.88+.18*an(8*Pn*p))),r("metal");for(let p=0;p<=4;p++)for(let x=0;x<3;x++)l(d(p/4,x/3),d(p/4,(x+1)/3),.017-.004*x,.013-.004*x,fc)}r();for(let h=0;h<5;h++)a([0,6.03,.34-h*.161],[0,6.563+.18*De(h*.879),.137-h*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),c(12,9,(h,d)=>{let p=.207-.147*d;return[p*an(pn*h),3.144+.19*d+.161*De(d*Pn)+p*De(pn*h),-.166-1.164*d]},(h,d)=>ko(t.skin,.8+.21*De(pn*h))),r("silk","hips");for(let h of[-1,1])a([0,3.35,-1.266],[h*.592,3.64,-1.714],.176,t.skin,G1,-.156*h)}}var{sin:Cs,cos:zo,PI:lh}=Math,ch=2*lh;function X1(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",c=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!c&&!o)return;let l="#49242c",a="#935129",f="#edb75d",u="#cc7837",h="#1a6868";i.part("leather","chest");let d=(x,g,m,_,S,v,w)=>[x+_*Cs(w),g+S,m+v*zo(w)],p=(x,g,m,_)=>{let S=g(0),v=m(0);for(let w=1;w<=x;w++){let y=g(w/x*ch),M=m(w/x*ch);i.quad(S,v,M,y,typeof _=="function"?_(w):_),S=y,v=M}};if(r){let x=(m,_=0)=>S=>d(0,3.32,-.599,.371+.122*m+_,m*.912,.242+.061*m+_,S);i.part("suede","chest");let g=t.plain?6:13;for(let m=0;m<g;m++)p(20,x(m/g),x((m+1)/g),_=>(m+_)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,x(m,.012),x(m+.052,.016),m===.88?l:f);p(20,x(.995),x(1,-.029),u),p(20,x(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let _=m*2.4,S=-.647+.176*Cs(_),v=.346*zo(_),w=(M,A)=>[v*(.74+M*M*.92)+A*.078*Cs(M*lh),4.18+(.355+.151*Cs(7*m))*M,S-.223*M*M+.074*Math.abs(A)*Cs(M*lh)],y=["#3a7b43","#66a13b","#85a04e"][m%3];for(let M=0;M<4;M++)for(let A of[-1,1])i.quad(w(M/4,A),w(M/4,0),w((M+1)/4,0),w((M+1)/4,A),A>0?y:new Tt(y).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,A,b]=w(1,0);for(let E=0;E<5;E++){let P=E*ch/5,O=(C,I)=>[M+C*.087*Cs(P+I),A+C*.087*zo(P+I),b-C*.041];i.quad(O(0,0),O(.73,-.71),O(1,0),O(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let x=(g,m,_,S,v,w)=>{let y=(M,A,b)=>[M*m,S+A*g,v+b*_];for(let M of[-1,1])i.quad(y(M,-1,-1),y(M,-1,1),y(M,1,1),y(M,1,-1),w),i.quad(y(-1,M,-1),y(-1,M,1),y(1,M,1),y(1,M,-1),w),i.quad(y(-1,-1,M),y(-1,1,M),y(1,1,M),y(1,-1,M),w)};x(.452,.45,.225,3.833,-.592,o?h:a),x(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let g of[3.5,3.86,4.18])x(.028,.461,.262,g,-.59,f);for(let g=0;g<(o?3:1);g++){let m=o?.091:.184,_=S=>v=>[S,4.27+m+(g-1)*m*.65+m*zo(v),-.547-g*m*1.51+m*Cs(v)];p(12,_(-.531),_(.531),o?"#ffdba0":h);for(let S of[-1,1])p(12,_(S*.531),v=>_(S*.534)(0),f),p(12,_(S*.296),v=>{let[w,y,M]=_(.36*S)(v);return[w,y+.014*zo(v),M+.014*Cs(v)]},l)}}}var bg=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function q1(){let i=[],t=[],e=[],n=[],s=[],r=[],c=[],o=[],l=new Map,a=new Map,f=0,u="",h=(m,_="")=>{f=Math.max(0,bg.indexOf(m)),u=_};function d(m,_){let S=_;S.isColor||(l.has(S)||l.set(S,new Tt(S)),S=l.get(S));let v=m[0],w=m[1],y=m[2],M=m[3]??0,A=m[4]??0,b=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(w*1e5),19349663)^Math.imul(Math.round(y*1e5),83492791),E=a.get(b)??-1;for(let O=E;O>=0;O=o[O]){let C=O*3;if(r[O]===f&&c[O]===u&&t[C]===S.r&&t[C+1]===S.g&&t[C+2]===S.b&&s[O*2]===M&&s[O*2+1]===A&&Math.abs(v-i[C])+Math.abs(w-i[C+1])+Math.abs(y-i[C+2])<1e-5)return O}let P=i.length/3;return a.set(b,P),o.push(E),i.push(v,w,y),t.push(S.r,S.g,S.b),s.push(M,A),r.push(f),c.push(u),P}let p=(m,_,S,v)=>{let[w,y,M]=Array.isArray(v)?v:[v,v,v];n.push(d(m,w),d(_,y),d(S,M))},x=(m,_,S,v,w)=>{Array.isArray(w)?(p(m,_,S,w),p(m,S,v,[w[0],w[2],w[3]])):(p(m,_,S,w),p(m,S,v,w))};function g(){let m=new Fe;m.setAttribute("position",new oe(i,3)),m.setAttribute("color",new oe(t,3)),m.setAttribute("uv",new oe(s,2)),m.setAttribute("finishId",new oe(r,1)),m.setIndex(n),m.computeVertexNormals();let _=m.attributes.normal.array;for(let S of a.values())for(let v=S;v>=0;v=o[v]){let w=3*v,y=0,M=0,A=0;for(let E=S;E>=0;E=o[E]){let P=3*E;c[v]!==c[E]||Math.abs(i[w]-i[P])+Math.abs(i[w+1]-i[P+1])+Math.abs(i[w+2]-i[P+2])>2e-5||_[w]*_[P]+_[w+1]*_[P+1]+_[w+2]*_[P+2]<.48||(y+=_[P],M+=_[P+1],A+=_[P+2])}let b=1/(Math.hypot(y,M,A)||1);e[w]=y*b,e[w+1]=M*b,e[w+2]=A*b}return _.set(e),m.userData.bones=c,m}return{part:h,tri:p,quad:x,finish:g}}function Y1(i){let t=new ir({side:En,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:Un,cos:cn,sin:Re,min:lr,max:Oo,abs:uc}=Math,Je=2*Un,fh=new Map;function te(i,t=1){return typeof i=="string"&&(fh.has(i)||fh.set(i,new Tt(i)),i=fh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var di=(i,t,e)=>i+(t-i)*e,Mg=(i,t,e)=>i.map((n,s)=>di(n,t[s],e)),wg="#fff1d5",Ce="#f5ad4d",Yr="#ffea92",Gi="#612d28",jr="#b35a32",hh="#17152c",Zr="#d3203d",Rs="#121a36",dc="#194479",Ps="#188691",j1="#61e2d2",Sg=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Z1(i,t){let{hero:e,east:n,job:s,rank:r,female:c,seed:o=0,skin:l,plain:a}=t,f=r>=2,u=s==="gardener"||s==="artisan",h=s==="sailor",d=n||t.draped,p=s==="watch",x=t.rugged,g=d&&s==="trader",m=g&&t.b.culture==="roma",[_,S,v,w]=e?[dc,Rs,Ps,wg]:m?["#117e8b","#16244f","#ecb551","#fff6d6"]:Sg[n&&s==="trader"?0:n&&s==="gardener"?1:(o*5+(t.b?.id||0)*3+t.i)%6],y=t.guest?.coat||_,M=p?"#25314c":S,A=e?Gi:d?M:"#4f2c29",b=x?"#e8cab0":f?Ce:w,E=e?32:a?12:20,P=e?18:a?8:12,O=e||!a,C=(V="cloth",$="torso")=>i.part(V,$);function I(V,$,rt=0,X=!1){let et=(ot,lt,_t=0)=>{let[dt,j,G,at,,xt=0,yt=0,pt=0]=ot,It=_t+yt*(.74*cn(rt*lt+1.7*dt)+.32*cn(3*lt-4*dt)+.18*Re(5*lt+.9*dt)),St=X&&dt<2.87&&xt*Re(lt)<0?.88:1;return[xt+(j+It)*Re(lt)*St,dt+pt*cn(lt),at+(G+It)*cn(lt)]},nt;for(let ot=0;ot<V.length;ot++){let lt=V[ot],_t=V[ot-1],dt=Array.from({length:$},(j,G)=>{let at=Je*G/$,xt=cn(rt*at+1.7*lt[0]);return{p:et(lt,at),v:1+.067*cn(at-.45)+lr(.24,uc(lt[6]||0)*7)*xt}});if(nt&&_t[4])for(let j=0;j<$;j++){let G=(j+1)%$,at=nt[j],xt=nt[G],yt=dt[G],pt=dt[j],It=_t[4];i.quad(at.p,xt.p,yt.p,pt.p,[te(It,.978*at.v),te(It,.978*xt.v),te(It,yt.v),te(It,pt.v)])}nt=dt}return(ot,lt,_t=0)=>{let dt=1;for(;dt<V.length-1&&V[dt][0]<lt;)dt++;let j=V[dt-1],G=V[dt],at=Oo(0,lr(1,(lt-j[0])/(G[0]-j[0]||1)));return Mg(et(j,ot,_t),et(G,ot,_t),at)}}function U([V,$,rt],X,et,nt,ot,lt=8,_t=4){let dt=(j,G)=>[V+X*cn(G)*Re(j),$+et*Re(G),rt+nt*cn(G)*cn(j)];for(let j=0;j<_t;j++){let G=Un*(j/_t-.5),at=G+Un/_t,xt=te(ot,.67+.54*j/_t);for(let yt=0;yt<lt;yt++){let pt=Je*yt/lt,It=pt+Je/lt;j&&i.tri(dt(pt,G),dt(It,G),dt(It,at),xt),j<_t-1&&i.tri(dt(It,at),dt(pt,at),dt(pt,G),xt)}}}function N(V,$,rt){let X=V(0,0),et=V(0,1);for(let nt=1;nt<=$;nt++){let ot=V(nt/$,0),lt=V(nt/$,1);i.quad(X,ot,lt,et,typeof rt=="function"?rt((nt-.5)/$):rt),X=ot,et=lt}}function z(V,$,rt=8){let X=(et,nt)=>V($*nt*Re(et),$*nt*cn(et));for(let et=0;et<rt;et++){let nt=Je*et/rt,ot=X(nt,et%2?.67:1);i.tri(X(nt-Un/rt,.298),X(nt,0),ot,Yr),i.tri(ot,X(nt,0),X(nt+Un/rt,.298),Ce)}}function k(V,$,rt){if(m){i.quad(V(-$,0),V(0,$),V($,0),V(0,-$),[Ce,w,Ce,v]);return}for(let X=0;X<5;X++){let et=Je*X/5,nt=(ot,lt)=>V($*lt*Re(et+ot),$*lt*cn(et+ot));i.quad(nt(-.43,.63),nt(0,0),nt(.43,.63),nt(.08,1),[rt,v,rt,rt])}}C("skin","neck");let D=c?1.04:1.27;I([[4.82,.34,.267,0,te(l,.66)],[5.01,.197*D,.188*D,-.012,te(l,.84)],[5.225,.176*D,.17*D,-.017,te(l,.59)],[5.49,.204*D,.182*D,-.018,te(l,.67)],[5.59,.153*D,.148*D,-.013]],P),C();let T=c?.64:.693,F=c?.432:.494,L=p?.732:.697,B=e?dc:y,R=I([[2.864,.263,.167,0,e?"#282549":M],[2.995,.472,.318,-.02,e?"#282549":M],[3.16,.499,.306,-.019,y,0,.008],[3.329,.512,.322,-.016,te(B,.71),0,.011],[3.516,F+.048,.323,-.01,B,0,.009],[3.72,F,.313,-.009,te(B,.8),0,.011],[3.82,F+.038,.342,0,B,0,.016],[3.891,F+.032,.339,.002,te(B,.71),0,.008],[4.085,T-.105,.355,.022,B,0,.014],[4.316,T-.037,.415,.052,B,0,.011],[4.501,T,.44,.05,te(B,1.07),0,.009],[4.708,L,.396,.019,B,0,.008],[4.865,L-.009,.303,-.011,B,0,.003],[4.932,.56,.267,-.01,B],[5.032,.245,.217,-.01,B],[5.066,.16,.15,-.01]],E,7),H=e?3.95:d?4.075:4.253,q=(V,$)=>.053+(V-H)*.56+.026*Re(5*V)+$,Z=(V,$,rt=.023)=>R(V,$,rt);if(C("silk"),!u){let V=($,rt)=>{let X=di(H,e?4.774:4.889,$);return Z((2*rt-1)*q(X,0),X)};for(let $=0;$<6;$++)N((rt,X)=>V(rt,($+X)/6),10,e?w:te(w,.87));for(let $ of[-1,1]){let rt=(X,et)=>{let nt=di(H-.094,e?4.728:4.866,X);return Z($*q(nt,et*(.26+.14*Re(Un*X))),nt,.041+.018*Re(Un*et))};for(let[X,et,nt]of[[0,.18,e?Yr:b],[.18,.76,e?Ps:M],[.76,1,e?Ce:v]])N((ot,lt)=>rt(ot,di(X,et,lt)),12,nt);if(e||f){C("metal");for(let X=0;X<4;X++){let et=3.871+X*.196;U(Z($*(.455+.145*X),et,.045),.039,.043,.031,Ce,6,3)}C("silk")}}}C("silk");let K=e?Zr:d?v:M,it=I([[3.134,.646,.469,-.006,te(K,.62),0,.004,-.028],[3.245,.649,.451,-.006,K,0,.015,-.061],[3.346,.599,.422,-.009,te(K,.72),0,.013,-.027],[3.391,.59,.397,-.013,K,0,.013,.022],[3.515,F+.087,.381,-.012,te(K,.73),0,.009,.024],[3.576,F+.078,.372,-.012,K,0,.016,.017],[3.683,F+.04,.355,-.015,te(K,.86),0,.009,.008],[3.699,F-.005,.311,-.018]],E,8);C(d&&!e?"silk":"leather"),N((V,$)=>it(Je*V,3.39+.169*$-.082*Re(Je*V),.016),E,A);for(let V of[3.383,3.548])N(($,rt)=>it(Je*$,V+.019*rt-.082*Re(Je*$),.028),E,e?jr:Ce);C("metal");let W=(V,$)=>it(V+.127,3.455+$-.082*Re(V+.127),.047);for(let V of[-1,1])N(($,rt)=>W(-.243+.486*$,V*(.083+.037*rt)),4,Ce),N(($,rt)=>W(V*(.19+.053*rt),-.118+.236*$),3,Yr);if((d||e)&&U(W(0,0),.067,.078,.04,e?j1:Zr),d&&!e&&!u){C("silk");let V=($,rt)=>Z(di(-.715,.717,$)+.231*rt,4.859-1.188*$,.081);for(let[$,rt,X]of[[0,.22,w],[.22,.88,M],[.88,1,v]])N((et,nt)=>V(et,di($,rt,nt)),15,X);if(g){for(let $ of[-1,1]){let rt=(X,et)=>[$*(.049+X*.478),3.469+.145*X+et*(.088+.094*X),-.491-.14*Re(X*Un)+.06*et*et];for(let X=-3;X<3;X++)N((et,nt)=>rt(et,(X+nt)/3),5,X===2?Ce:v);N((X,et)=>[$*(.235*X+.18*et),3.45-X*.58,-.525-.11*X+.047*et],5,v)}U([0,3.455,-.543],.173,.154,.143,y)}}if(u){C("suede");let V=($,rt)=>Z(rt*(.556+.43*$**2),4.523-.846*$,.033);for(let $=-5;$<5;$++)N((rt,X)=>V(rt,($+X)/5),10,$===-5||$===4?v:w);for(let $ of[-1,1])N((X,et)=>Z($*(.334+.345*X+.178*et),4.499+.405*X,.029),5,te(w,.8)),U(V(.069,.733*$),.044,.045,.033,Gi,6,3);k(($,rt)=>Z($/.383,4.106+rt,.054),.143,y)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(s))for(let V of[-1,1]){let $=(ot,lt)=>Z(V*(.334+.345*lt+.178*ot),4.499+.405*lt,.029),rt=s==="artisan"?.252:.516,X=ot=>[$(ot,1),[V*(.403+.081*ot),4.957,.171-.041*ot],[V*(.405+.081*ot),4.992,.084-.026*ot],[V*(.409+.081*ot),5.006,-.031],[V*(.411+.081*ot),4.973,-.133],[V*(.416+.077*ot),4.904,-.232],[V*(.388+.071*ot),4.709,-.365],[V*(.363+.071*ot),4.482,-(rt-.085)],[V*(.349+.071*ot),4.138,-rt]],et=X(0),nt=X(1);if(!u){let ot=(lt,_t)=>Z(V*(.399+.28*lt+.178*_t),4.534+.37*lt,.044);N(ot,8,Gi),U(ot(.02,.5),.049,.048,.028,Ce,6,4)}for(let ot=1;ot<et.length;ot++)i.quad(et[ot-1],et[ot],nt[ot],nt[ot-1],u?te(w,.8):Gi)}if(e){C("leather");let V=(et,nt,ot=0)=>Z(di(-1.204,.916,et)+.18*nt,4.79-1.181*et+.068*nt,.114+ot);for(let[et,nt,ot]of[[-1,-.812,jr],[-.812,.81,Gi],[.81,1,jr]])N((lt,_t)=>V(lt,di(et,nt,_t)),22,ot);C("metal");for(let et of[-1,1])N((nt,ot)=>V(.397+.149*nt,et*(.93+.272*ot),.022),4,Ce),N((nt,ot)=>V(.471+.073*et+.024*ot,-1.15+2.3*nt,.024),6,Yr);for(let et of[.285,.612,.683,.754])U(V(et,0,.015),.029,.028,.027,Ce,6,3);C("silk");let $=(et,nt,ot=0)=>[(et-.5)*(1.28+.18*nt)+.081*nt,4.878-nt*(1.442-.35*cn(Je*et))-.116*cn(Je*et),-.313-.319*nt-.082*Re(nt*Un)-.081*cn(et*Un*6)*nt+.098*(et-.5)**2-ot];for(let et=0;et<18;et++){let nt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let ot=1;ot<nt.length;ot++){let lt=et===0||et===17?Ce:[Rs,dc,dc,Ps,Rs,Ce,Ps,Rs][ot-1],_t=(dt,j)=>$((et+dt)/18,nt[ot-1+j]);i.quad(_t(0,0),_t(1,0),_t(1,1),_t(0,1),lt)}}C("metal");let rt=(et,nt,ot=.039)=>$(.5+et/1.37,.454-nt/1.61,ot);N((et,nt)=>rt((.36+.019*nt)*Re(et*Je),(.36+.019*nt)*cn(et*Je)),32,Ce),z(rt,.463),U(rt(0,0,.059),.079,.076,.051,j1),C("silk","chest");let X=I([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,Zr,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,Zr,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,Zr,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],E,6);for(let et of[4.819,4.978])N((nt,ot)=>X(Je*nt,et+.029*ot+.052*Re(Je*nt),.017),E,"#fa5251");U([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),C("metal"),U([.314,4.837,.451],.163,.16,.08,Ce,12,5),U([.314,4.837,.5],.129,.127,.063,Rs,12,5),z((et,nt)=>[.314+et,4.837+nt,.569],.104),C("silk","scarf");for(let et=0;et<2;et++){let nt=(ot,lt)=>[-.366-ot*(et?.773:1.364)+.127*Re(ot*8)+lt*Re(3*ot)*.063,4.929-ot*(et?1.15:.63)+Re(ot*8+et*.51)*.169+lt*(.114+.068*ot)-.087*ot**8*(1-uc(lt)),-.339-ot*(et?1.543:1.92)+.041*lt*lt];for(let ot=-3;ot<3;ot++)N((lt,_t)=>nt(lt,(ot+_t)/3),26,lt=>lt>.88&&lt<.921?Ce:ot===2?"#ff5961":et?"#9d1733":Zr)}}else{C("silk");let V=x?b:d?M:v;I([[4.787,.311,.272,.018,V,0,.003,-.059],[4.84,.376,.459,.029,V,0,.009,-.039],[4.918,.425,.402,0,b,0,.007,-.022],[4.972,.39,.343,0,V,0,.005,-.029],[5.065,.284,.267,0,M],[5.084,.146,.138,0]],P,5)}for(let V of[-1,1]){let $=V>0?"+":"-",rt="leg"+$,X="arm"+$,et="hand"+$;C("cloth",rt);let nt=d&&!e||h||s==="porter",ot=e?"#282549":d?M:te(M,1.34),lt=g?.318:nt?.261:.211,_t=g?.34:nt?.289:.236,dt=I([[.908,.153,.144,.004,hh,.36*V],[1.117,.162,.181,.009,ot,.36*V,.014],[1.301,.171,.185,.03,te(ot,.61),.351*V,.006],[1.363,.198,.242,.051,ot,.354*V,.021,.021],[1.436,.181,.202,.065,te(ot,.76),.351*V,.013,-.013],[1.53,lt*.95,_t,.057,ot,.35*V,.019],[1.637,lt,_t,.07,te(ot,1.2),.35*V,.018,.022],[1.812,lt,_t,.055,ot,.35*V,.009],[2.096,lt+.027,_t+.051,.027,te(ot,1.17),.354*V,.013],[2.356,lt+.046,_t+.068,-.009,ot,.35*V,.017],[2.71,nt?.316:.282,nt?.339:.295,-.012,te(ot,.78),.334*V,.021],[2.917,.264,.307,-.012,te(ot,.62),.299*V,.013],[3.055,.23,.283,-.011,ot,.293*V,.007],[3.184,.234,.296,-.009,ot,.265*V],[3.259,.13,.179,0,null,.225*V]],P,7,nt);if(g&&O)for(let Mt=0;Mt<4;Mt++){let Pt=V*(.43+Mt*.591);N((st,Et)=>dt(Pt+V*(.047*Et+.052*st),1.56+st*1.18,.011),7,te(v,.64))}C(e?"suede":"cloth",rt);let j=e?.093:-.899,G=e?2.47:m?1.946:g?2.26:u?2.43:f?2.22:2.74,at=(Mt,Pt,st=0)=>{let Et=di(j+(e?.39:.11)*Pt**2,3.988-.147*Pt,Mt),Y=di(3.291,G+.109*cn(3.63*Mt+.64*V)-(e?.438:.098)*Mt,Pt),Q=dt(V*Et,Y,.067+st+.036*lr(1,Oo(0,(Y-2.45)/.25))),ct=lr(1,Oo(0,(Y-3.136)/.155)),ut=V*(.005+(.624-.094*ct)*Re(Mt*Un)),bt=(.421-.089*ct)*cn(Mt*Un),Lt=Oo(0,lr(1,(Y-2.825)*2.22)),jt=lr(1,uc(.5-Mt)*2)**3,At=Lt+(1-Lt)*jt*Oo(0,lr(1,(Y-2.641)*3.01));return[di(Q[0],ut,At),Y,di(Q[2],bt+Math.sign(bt)*st,At)]},xt=e?19:a?9:14,yt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let Mt=0;Mt<xt;Mt++)for(let Pt=1;Pt<yt.length;Pt++){let st=(Y,Q)=>at((Mt+Y)/xt,yt[Pt-1+Q]),Et=e?Mt===0||Pt===7?Ce:Pt===8?Ps:Rs:u&&Mt<xt*.36?Pt===7?y:w:Pt===7?v:Pt===8?M:y;i.quad(st(0,0),st(0,1),st(1,1),st(1,0),[te(Et,.78),Et,Et,te(Et,.809)])}if(g&&O)for(let Mt=0;Mt<4;Mt++){let Pt=.086+.097*Mt,st=.59-.207*Re(Mt*1.955);k((Et,Y)=>at(Pt+Et*.062,st-Y*.113,.027),Mt===0?1.06:.72,w)}if(e)for(let Mt=0;Mt<6;Mt++){let Pt=(2+Mt*2)/xt;i.tri(at(Pt-.04,.854,.028),at(Pt,.681,.028),at(Pt+.04,.854,.028),Mt%2?Ps:Ce)}C("leather",rt);let pt=e?"#6a3026":p?"#402635":d?"#3c2530":"#63372c",It=e?jr:d?te(w,.69):v,St=V*.36,Nt=I([[.005,.162,.318,.134,hh,St+V*.011],[.051,.177,.343,.143,hh,St+V*.012],[.088,.179,.349,.15,te(pt,1.35),St+V*.011],[.117,.175,.345,.146,pt,St+V*.011],[.173,.17,.332,.138,pt,St+V*.017],[.225,.161,.28,.097,pt,St+V*.013],[.252,.16,.241,.062,te(pt,.81),St+V*.006],[.339,.151,.181,.002,pt,St,.007,.015],[.411,.176,.194,.006,te(pt,.68),St,.016,.018],[.487,.154,.166,-.013,pt,St,.008,.008],[.622,.16,.162,-.026,pt,St],[.907,.199,.207,-.021,pt,St],[1.08,.212,.219,-.009,te(pt,.82),St],[1.182,.218,.228,.007,pt,St],[1.239,.148,.157,.019,null,St]],P,5);if(e||f||g){let Mt=I([[1.041,.213,.225,-.008,Gi,St,.003,.044],[1.076,.243,.259,-.014,Ce,St,.002,.043],[1.107,.247,.26,-.013,pt,St,.004,.046],[1.25,.232,.249,.009,jr,St,.004,.042],[1.282,.223,.232,.022,Gi,St,.004,.038],[1.28,.148,.147,.018,null,St]],P,5);N((Pt,st)=>Mt(Je*Pt,1.184+.026*st,.009),P,jr)}if(u||e||p||h)for(let Mt of[-1,1])N((Pt,st)=>Nt(Je*Pt*2,.53+Pt*.49+.052*st+Mt*.072*Re(4*Un*Pt),Mt<0?.012:.024),P*2,It);e&&(C("metal",rt),U(Nt(V*1.29,.413,.016),.026,.067,.065,Ce),U(Nt(V*1.29,.413,.041),.018,.035,.036,Rs),z((Mt,Pt)=>Nt(V*(1.52+Mt/.185),.885+Pt,.038),.093)),C("cloth",X);let Qt=e?w:d?y:M,wt=g?.296:u?.188:.213,Ft=I(u?[[3.798,.176,.176,-.052,l,V*.966],[3.94,.175,.18,-.053,l,V*.942],[4.029,.18,.188,-.042,te(l,.75),V*.93],[4.067,.191,.196,-.041,M,V*.918,.003],[4.085,.23,.213,-.039,te(w,.86),V*.918,.007,.012],[4.14,.235,.222,-.039,w,V*.912,.012,.022],[4.204,.218,.214,-.039,te(v,.81),V*.902,.009,.013],[4.239,.222,.219,-.037,v,V*.891,.011,-.006],[4.275,.216,.214,-.03,te(y,.71),V*.884,.008],[4.372,.225,.229,-.024,y,V*.857,.012],[4.571,.222,.221,-.021,y,V*.817,.009],[4.709,.237,.253,-.017,y,V*.766,.008],[4.804,.202,.21,-.017,y,V*.71,.007],[4.864,.112,.149,-.019,y,V*.652],[4.895,0,0,-.014,null,V*.611]]:[[3.798,.176,.176,-.052,M,V*.966],[3.83,.192,.194,-.061,M,V*.956],[3.886,wt,.211,-.071,d?v:M,V*.95,.012,.035],[3.955,wt+.015,.231,-.068,te(Qt,.66),V*.943,.021,.049],[4.036,wt+.062,.261,-.057,Qt,V*.934,.026,.058],[4.122,wt+.028,.243,-.05,te(Qt,.87),V*.909,.022,.061],[4.269,wt+.049,.247,-.041,Qt,V*.881,.02,.027],[4.499,.261,.253,-.028,Qt,V*.832,.018,.013],[4.683,.271,.274,-.019,te(Qt,.86),V*.782,.011],[4.812,.222,.202,-.019,Qt,V*.755,.006],[4.89,.135,.12,-.019,Qt,V*.649],[4.91,0,0,-.019,null,V*.583]],P,6);if(!u)for(let Mt of[4.535,4.606])N((Pt,st)=>Ft(Je*Pt,Mt+.047*st+.053*Re(Je*Pt*V),.009),P,e?Ce:v);if(e||p){C("leather",X);let Mt=e?Rs:"#344362",Pt=I([[4.521,.265,.256,-.016,Mt,V*.835,.001,.023],[4.618,.326,.316,-.018,Ce,V*.805,.002,.031],[4.652,.342,.329,-.019,Mt,V*.803,.003,.042],[4.744,.332,.298,-.023,Ps,V*.783,.003,.052],[4.834,.307,.262,-.031,Mt,V*.726,.002,.043],[4.936,.217,.151,-.023,Mt,V*.623,.001,.035],[4.963,.023,.043,-.004,null,V*.547]],P,3);C("metal",X),N((st,Et)=>Pt(st*Je,4.775+.029*Et,.011),P,Ce);for(let st=0;st<9;st++){let Et=V*(.152+.355*st);N((Q,ct)=>{let ut=Et+V*(.3*ct+.028*Re(Q*8)),bt=.324+(st%2?.026:.044)*Re(Un*Q*.8);return[V*(.8+.032*Q)+Re(ut)*bt,4.652-Q*(.082+.155*Re(st*.366))-.046*Re(Un*ct)*Q,-.019+bt*cn(ut)]},3,st%2?Ce:Yr)}}if(g&&O){C("silk",X);for(let Mt=0;Mt<4;Mt++)k((Pt,st)=>Ft(V*(.146+.395*Mt+Pt*.295),4.251+.096*cn(Mt*1.83)+st*.079,.028),Mt===1?1.23:.79,w)}let zt=u||h?l:e?Ps:M;C(u||h?"skin":e?"leather":"cloth",X);let Gt=I([[2.991,.111,.136,.124,M,V*1.039],[3.051,.129,.149,.119,e?Ce:v,V*1.035],[3.112,.129,.147,.106,zt,V*1.034],[3.346,.141,.16,.069,zt,V*1.018],[3.56,.173,.184,.003,te(zt,.88),V*.997],[3.642,.181,.191,-.027,te(zt,.93),V*.982],[3.71,.171,.183,-.04,te(zt,.97),V*.972],[3.798,.176,.176,-.052,null,V*.966]],P);if((e||f)&&(C("metal",X),N((Mt,Pt)=>Gt(Je*Mt,3.597+.067*Pt,.01),P,Ce),N((Mt,Pt)=>Gt(Je*Mt,3.523+.023*Pt,.01),P,Ce),N((Mt,Pt)=>Gt(V*(.96+.135*Pt),3.117+.481*Mt,.012),6,Ce),e))for(let Mt=0;Mt<3;Mt++)U(Gt(V*1.55,3.223+Mt*.113,.006),.022,.039,.039,Yr,6,3);let Dt=e||p,Vt=Dt?Gi:l;C(Dt?"leather":"skin",et),I([[2.704,.071,.127,.16,Vt,V*1.035],[2.779,.096,.17,.158,Vt,V*1.055],[2.904,.099,.167,.147,Vt,V*1.055],[2.999,.1,.133,.13,Vt,V*1.041],[3.073,.099,.123,.121,null,V*1.035]],e?10:7),e&&U([V*1.138,2.869,.134],.022,.066,.073,Ce,8,3),p||C("skin",et);for(let Mt=0;Mt<4;Mt++){let Pt=.274-.079*Mt,st=2.473+.029*uc(Mt-1)+.023*(Mt===3),Et=p?Gi:l;I([[st,.007,.008,Pt+.014,Et,V*.928],[st+.031,.029,.03,Pt+.014,Et,V*.946],[st+.101,.032,.034,Pt+.014,te(Et,.87),V*1.009],[2.717,.04,.04,Pt,Dt?Gi:Et,V*1.048],[2.812,.037,.038,Pt-.005,null,V*1.049]],e?7:5)}I([[2.636,.01,.012,.309,Vt,V*.922],[2.729,.045,.043,.322,Vt,V*.935],[2.824,.057,.051,.302,Vt,V*.973],[2.936,.051,.065,.231,null,V*1.033]],e?8:6)}}var{sin:Bo,cos:Jr,PI:pc,exp:Tg,abs:uh,min:x6,max:Eg,sqrt:v6}=Math;function Is(i,t,e){return new Tt(i).lerp(new Tt(t),e)}function Ag(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:c,iris:o,seed:l}=i,a=s&&!t&&(i.job==="trader"||l%3===0),f=document.createElement("canvas"),u=t?768:i.plain?160:320;f.width=u,f.height=u*2;let h=f.getContext("2d"),d=(M,A,b)=>"#"+Is(M,A,b).getHexString(),p=d(e,"#280f20",.72),x=d(e,"#b32239",s?.64:.38),g=d(n,"#210f1e",r?.58:.68),m=(M,A)=>"#"+new Tt(M).multiplyScalar(A).getHexString(),_=(M,A)=>{h.fillStyle=M,h.fill(new Path2D(A))};function S(M,A,b,E,P,O=1){h.save(),h.translate(A,b),h.scale(E,P);let C=h.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,M),C.addColorStop(1,M+"00"),h.globalAlpha=O,h.fillStyle=C,h.fillRect(-1,-1,2,2),h.restore()}let v=(M,A,...b)=>{let E=h.createLinearGradient(0,M,0,A);return b.forEach((P,O)=>E.addColorStop(O/(b.length-1),P)),E};function w(M,A,b,E,P){h.beginPath(),h.ellipse(A,b,E,P,0,0,pc*2),h.fillStyle=M,h.fill()}for(let M=0;M<2;M++){h.setTransform(u/1e3,0,0,u/1080,u/2,M*u),h.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),h.fillRect(-500,0,1e3,1080),S(m(e,1.35),0,665,370,440,.69),S(m(e,.66),0,883,186,85,.39);for(let b of[-1,1]){if(h.save(),h.scale(b,1),S("#d0353b",220,682,160,98,a?.39:s?.3:.2),a&&b>0&&w("#623038",249,655,5,5),S("#ffd59a",185,627,112,37,.16),S("#ffbe95",226,640,71,12,.27),t||!a&&l%4===0)for(let P=0;P<19;P++){let O=92+194*uh(Bo(712*P+b*18)),C=655+38*Jr(69*P+b*19)+11*Bo(P*4);w(p+"8a",O,C,1.8+P%3,2.5+P%2)}S("#672036",155,514,182,132,.34),S(p,160,527,113,74,.49),S("#fdb078",175,593,115,25,.44),h.translate((a?175:163)+(l%4-2)*3,558+(r?5:a?19:0)),h.scale(c?1.07:a?1.03:s?1:.91,r?.69:a?.745:c?1.16:s?1.04:.83),h.rotate((t?-.023:a?-.115:(l%7-3)*.033)+(r?.09:0));let E="#291525";if(M)_(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),_(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let P="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";h.save(),h.clip(new Path2D(P)),h.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),h.fillRect(-130,-80,260,160),h.translate(-4,t?-1:a?2:6),w("#211325",0,0,49,53);let O=t?"#177780":o;w(v(-43,46,"#171023","#201629",O,d(O,"#ffdd69",.6)),0,0,43,48);for(let C=0;C<15;C++){let I=.32+C*.17;w("#ffe8a049",35*Jr(I),39*Bo(I),1.6,3)}w("#180f22",0,-4,26,32),S("#fcffe7",-13*b,-15,21,19,.55),w("#fff8e5",-15*b,-15,a?6:9,a?6:9),w("#fff3d4",23*b,17,4,4),h.restore(),_(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),_("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),_(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}h.restore(),h.save(),h.scale(b,1),h.translate(171,444+(b>0&&t?-14:0)+7*Bo(l+3*b)),h.rotate(a?.18:t?.036:r?.12:.055*Jr(l)),h.scale(a?.842:.99,a?.74:s?.89:1.53),_(g,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(_(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),_(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),h.restore()}if(S("#c3342d",0,709,86,49,.35),S("#ffebbe",-8,696,28,15,.63),_(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),S("#712234",0,749,43,21,.22),h.save(),h.translate(1,838+l%3*5),h.scale(s?.96:1.13,1),h.rotate(t?-.061:l%2?.038:-.022),a&&(h.rotate(-.064),h.scale(.91,1.21)),t||!a&&l%3===1?(_(x,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),_("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),_("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(_(x,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),_(x,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),_("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),S("#ffdeab",6,21,43,7,.53),S(p,-114,-20,14,15,.46),S(p,112,-24,14,15,.45),h.restore(),!s&&!c&&(r||i.job==="gardener"||l%3===2)){let b=d(n,"#2a1320",.46);if(_(b+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let E of[-1,1])h.save(),h.scale(E,1),_(b,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),h.restore()}}let y=new Hi(f);return y.colorSpace=Sn,y.anisotropy=4,y}function J1(i,t){let{female:e,hero:n,skin:s,elder:r,seed:c}=t,o=!n&&e&&(t.job==="trader"||c%3===0),l=(o?1.025:e?.976:1.052)*(1+.013*(c%5-2)),a=o?.043:e?0:r?.053:.044,f=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+a*.3,.399,-.183],[891,.276+a*.5,.387,-.111],[938,.226+a*.81,.369,-.042],[984,.164+a,.352,.062],[1023,.082+a,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,h=([d,p,x,g],m)=>{let _=2*pc*(m/u-.5),S=Math.sign(_)*pc*(uh(_)/pc)**1.34,v=l*p*Bo(S),w=6.28-.001*d+(o?265e-6*Eg(0,d-854):0),y=(A,b,E,P)=>Tg(-(((uh(v)-A)/E)**2+((d-b)/P)**2)),M=(x+g)*.5+(x-g)*.5*Jr(S);return Jr(S)>0&&(M+=(o?.04:.02)*y(.205,647,.121,87)-.014*y(.161,551,.09,63)+.012*y(.127,468,.116,50)+.018*y(0,832,.117,55),M+=(o?.049:e?.064:.078)*y(0,696,.061,54)+.047*y(0,604,.043,126)+.018*y(.047,713,.021,25),M-=.008*y(0,903,.088,23)),[v,w,M,.5+(Jr(S)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<f.length;d++)for(let p=0;p<u;p++){let x=(g,m)=>h(f[g],m);i.quad(x(d-1,p),x(d,p),x(d,p+1),x(d-1,p+1),"#ffffff")}return Ag(t)}var{PI:mn,sin:Zt,cos:xe,abs:mc,sqrt:M6,max:$1,min:w6,pow:gc}=Math,Le=2*mn,cs="#d88937",Ds="#ffe09a";var fr="#ae1636",ph="#152547",dh="#0c8289";function Ii(i,t){return new Tt(i).multiplyScalar(t)}function K1(i,t,e,n,s){let r=1-s;return i.map((c,o)=>r**3*c+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Q1(i,t){let{hero:e,skin:n,hair:s,female:r,elder:c,seed:o,rugged:l,job:a,east:f}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),h=!e&&r&&(a==="trader"||o%3===0),d=(h?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=Is(s,"#190f22",.31),x=Is(s,c?"#fff4e0":"#f09a63",e?.16:.083),g=!u&&(a==="gardener"||a==="sailor"&&f),m=!g&&!u&&r&&!e&&(f||o%2===1),_=e||o%2?1:-1,S=C=>i.part(C,"head");function v(C,I,U,N){let z;for(let k=0;k<=I;k++){let D=k/I,T=[];for(let F=0;F<=C;F++){let L=F/C;if(T.push([U(L,D),N(L,D)]),z&&F){let B=[z[F-1],z[F],T[F],T[F-1]];i.quad(...B.map(R=>R[0]),B.map(R=>R[1]))}}z=T}}let w=(C,I,U,N,z,k,D,T=12,F=7)=>v(T,F,(L,B)=>[C+N*Zt(mn*B)*Zt(Le*L),I-z*xe(mn*B),U+k*Zt(mn*B)*xe(Le*L)],(L,B)=>Ii(D,.55+.65*B));function y(C,I,U,N=10,z=5){let k,D;for(let T=0;T<=N;T++){let F=T/N,L=new tt(...C(F)),B=typeof I=="function"?I(F):I,R=new tt(...C(F+1e-4)).sub(new tt(...C(F-1e-4))).normalize();D||(D=mc(R.y)<.93?new tt(0,1,0):new tt(1,0,0));let H=R.clone().cross(D).normalize();D=H.clone().cross(R).normalize();let q=Array.from({length:z},(Z,K)=>L.clone().addScaledVector(H,B*xe(K*Le/z)).addScaledVector(D,B*Zt(K*Le/z)).toArray());if(k)for(let Z=0;Z<z;Z++){let K=(Z+1)%z;i.quad(k[Z],q[Z],q[K],k[K],U)}k=q}}function M(C,I,U,N,z,k,D=p,T=.54,F=0){let L=q=>K1(C,I,U,N,q),B=e?10:6,R=e?12:t.plain?5:7,H=[];for(let q=0;q<=R;q++){let Z=q/R,K=new tt(...L(Z+1e-4)).sub(new tt(...L(Z-1e-4))).normalize(),it=new tt(...k).cross(K).normalize().applyAxisAngle(K,F*(Z-.3)),W=K.clone().cross(it).normalize(),V=z*(.71+.33*Zt(mn*Z))*gc(1-Z**2,.87);H.push([new tt(...L(Z)),it,W,V])}v(B,R,(q,Z)=>{let[K,it,W,V]=H[Math.round(Z*R)];return K.clone().addScaledVector(it,V*Zt(Le*q)).addScaledVector(W,V*T*xe(Le*q)).toArray()},(q,Z)=>{let K=$1(0,xe(Le*(q-.033))),it=gc($1(0,xe((Z-.414-.095*Zt(Le*q))*7)),12);return Ii(Is(D,x,K*(.088+.44*it+.17*gc(Zt(3*mn*q),6))),(.72+.46*K)*(.66+.4*Zt(Z*mn)))})}for(let C of[-1,1]){S("skin");let I=C*.392*d;if(w(I,5.61,.012,.077,.126,.091,n,9,6),w(I+C*.036,5.614,.058,.037,.087,.053,Is(n,"#9c3938",.41),8,5),e||r||a==="sailor"){S("metal");let U=I+C*.048;w(U,5.518,.076,.037,.039,.043,Ds,8,4),y(N=>[U+.053*xe(N*Le),5.445+.082*Zt(N*Le),.085+.025*xe(N*Le)],.01,cs,12,4),w(U,5.345,.082,.032,.058,.032,e?dh:fr,7,4)}}S("hair"),v(e?40:24,10,(C,I)=>{let U=C*Le,N=xe(U),z=1.77-.79*N+.14*Zt(3*U),k=.015+I*z;return[.477*d*Zt(U)*Zt(k),5.756+.581*xe(k),-.044+.55*xe(U)*Zt(k)]},(C,I)=>Ii(p,.7+.46*Zt(I*mn)+.15*Zt(28*Le*C+4*I)));let b=e||r&&!m&&!g&&!u,E=e?17:t.plain?7:11;for(let C=0;C<E;C++){let I=1.266+(Le-2.532)*C/(E-1),U=Zt(I),N=xe(I),z=Zt(4.24*C+o),k=b?.46+.113*z+.055*xe(I*3):m?.033:r?.094:-.176+.076*z,D=[.269*U,6.127,.263*N-.056],T=(r?.533:.48)*d;M(D,[T*U,5.765,.61*N-.036],[T*U+.042*z,5.47-k*.63,.556*N-.113],[(.371+k*.24*z)*U+.19*z*k,5.442-k,.53*N-.14-.216*k+.053*z],(e?.135:.154)*d,[U,0,N],C%4===1?s:p,.61,.41*z)}for(let C of[-1,1]){let I=b?.173+C*.093:r?.12:0;M([C*.293,6.117,.209],[C*.47,5.91,.225],[C*.344,5.63,.238],[C*(.342+.034*_),5.567-I,.298],r?.096:.074,[C*.75,0,.68],s,.59,C*.59),r&&M([C*.398,5.937,.209],[C*.451,5.767,.143],[C*.394,5.59,.168],[C*.493,5.51-I,.265],.037,[C*.8,0,.6],p,.58,C*.7)}if(e){for(let C of[-1,1])for(let I=0;I<5;I++){let U=C*(.365+.014*I),N=.056-.083*I;M([U,5.983,N],[U+C*.101,5.718,N-.031],[U+C*.025,5.263,N-.032],[U+C*(.13+.051*I),5.195+.053*Zt(I*2.51),N-.171],.067,[C,.06,.46],I===2?x:s,.67,C*.964)}for(let C=0;C<8;C++){S(C===6?"metal":"hair");let I=5.741-C*.082,U=-.41-.028*Zt(C*.8);w(U,I,.247,.043,.065,.043,C===6?Ds:C%2?p:s,8,5)}S("metal"),w(-.394,5.084,.254,.035,.083,.031,dh,9,5),S("hair")}let P=C=>[C[0]*_,C[1],C[2]];function O(C,I,U,N,z,k=p){M(...[C,I,U,N].map(P),z,[0,.18,1],k,.52,-.33*_)}if(h)for(let C=-5;C<=5;C++){let I=C*.207,U=Zt(I),N=xe(I),z=Zt(C*1.63);C===-3||C===2||M([.126*U,6.232,.127*N],[.43*U-.065,6.183,.522*N],[.482*U+.023,5.992,.48*N],[.449*U-.041,5.927-.09*U*U+.045*z,.435*N],C===3||C===-2?.135:.098,[U,.119,N],C%3?p:s,.618,.267*z)}else{let C=e?.005:g?.03:0;O([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+C,.259],.136,s),O([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+C,.336],.098),O([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+C,.18],.121,s),g||(O([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),O([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){w(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let C=0;C<7;C++){let I=C*Le/7,U=Zt(I),N=xe(I);M([0,6.19,-.32],[.45*U,6.26,.45*N-.32],[.383*U,6.688,.383*N-.32],[0,6.592,-.29],.159,[U,0,N],C%2?s:p,.53,1.35)}S("silk"),w(-.006,6.204,-.314,.351,.086,.355,fr,18,6),S("metal"),y(C=>[-.61+C*1.16,6.37-C*.244,-.29],.018,cs,2);for(let C=0;C<3;C++){let I=-.445+C*.06,U=6.143;y(N=>[I,U-N*(.284+.1*Zt(C*4)),.101],.006,Ds,2,4),w(I,U-.29-.1*Zt(C*4),.101,.023,.048,.023,cs,6,4)}for(let C=0;C<3;C++){let I=-.355-.126*C,U=6.084+.142*C,N=.156-.123*C;S("silk");for(let z=0;z<5;z++){let k=z*Le/5+C;w(I+.074*xe(k),U+.084*Zt(k),N,.069,.071,.042,C===1?"#ffcfb8":"#e13745",7,4)}S("metal"),w(I,U,N+.039,.046,.044,.045,Ds,8,4)}}if(!r&&!t.youth&&(c||a==="gardener"||o%3===2)){S("hair");let C=Is(s,"#361926",.62);for(let I=-4;I<=4;I++){let U=I*.21,N=Zt(U),z=xe(U);M([.295*N,5.39,.355*z],[.31*N,5.34,.383*z],[.195*N,5.24,.347*z],[.21*N,5.181+.111*N*N+.012*xe(I*2),.218*z],.061,[N,0,z],C,.59,.21*I)}for(let I of[-1,1])M([I*.012,5.491,.407],[I*.051,5.505,.449],[I*.131,5.468,.413],[I*.165,5.427,.379],.034,[0,0,1],C,.56,.119*I)}if(g){S("suede");let C=(I,U)=>{let N=Le*I,z=.012+.96*U;return[z*Zt(N),6.646-.68*U+.081*xe(N)*U+.012*xe(N*11)*U,z*xe(N)]};v(44,9,C,(I,U)=>Ii(U<.16?cs:"#e6b358",.891+.135*Zt(18*mn*I)+.21*xe(9*mn*U)));for(let[I,U,N]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,fr,.024]])y(z=>C(z,I),N,U,38,5)}if(!e&&!u&&!g&&!m&&(t.draped||l||a==="watch"||a==="sailor")){S("silk");let C=a==="watch"?ph:l?"#803941":a==="sailor"?fr:"#c3965c";v(24,9,(I,U)=>{let N=Le*I,z=.513+.049*Zt(U*mn)+.018*xe(22*U+N*2)-.479*U**5;return[Zt(N)*z,5.946+.524*U+.046*Zt(N*2)*(1-U),xe(N)*z*1.094-.036]},(I,U)=>Ii(C,.765+.375*Zt(22*Le*I/12+22*U)+.26*U)),S("metal"),w(0,6.031,.516,.094,.102,.036,cs,9,5),w(0,6.034,.543,.056,.076,.021,a==="watch"?fr:dh,8,4)}e&&Cg(i,S,v,y,w)}function Cg(i,t,e,n,s){let r=(f,u,h)=>[f,u-.104*f+.036*h,h],c=(f,u)=>{let h=Le*f,d=.546+.029*Zt(u*mn)-.074*u-.442*u**11;return r(d*Zt(h),6.008+.535*u,d*1.082*xe(h)-.046)};t("suede"),e(54,11,c,(f,u)=>Ii(ph,.57+.63*u+.135*Zt(6*Le*f))),t("silk"),e(54,5,(f,u)=>{let h=f*Le,d=.558+.027*Zt(u*mn);return r(d*Zt(h),5.983+.216*u+.02*Zt(h*3+2*u),1.109*d*xe(h)-.038)},(f,u)=>Ii(fr,.55+.39*u+.24*Zt(10*u+Zt(f*Le*3))));let o=(f,u,h=0)=>{let d=f*Le,p=.5+.5*xe(3*d),x=xe(d),g=(1-p)**1.22,m=.23+.54*g,_=.135+.375*g,S=.507+m*Zt(u*1.72)+.091*Zt(mn*u),v=.541+_*Zt(u*1.76)+.088*Zt(mn*u),w=.48+.201*x+.07*Zt(3*d);return r((S+h)*Zt(d),6.036-.164*Zt(u*mn)+u*u*(p*w-.044)+h*.4,(v+h)*x-.048)};t("leather"),e(84,10,o,(f,u)=>Ii(u<.24?"#481e2d":ph,.58+.54*u+.24*xe(3*Le*f))),t("metal");for(let[f,u,h]of[[1,.029,Ds],[.945,.012,cs],[.91,.008,cs]])n(d=>o(d,f,.009),u,h,100,6);for(let f=0;f<68;f++){let u=f/68;if(xe(Le*3*u)<-.45||mc(Zt(Le*u))<.19)continue;let h=o(u,.864,.012);s(...h,.012,.016,.012,Ds,5,3)}function l(f,u,h,d){t("metal"),s(f,u,h,.203*d,.212*d,.058*d,cs,22,8),s(f,u,h+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let x=p*mn/4-.086,g=p%2?.131:.239,m=[f+d*g*Zt(x),u+d*g*xe(x),h+.083*d],_=[f,u,h+.124*d];for(let S of[-1,1]){let v=x+S*.671;i.tri(m,_,[f+d*.063*Zt(v),u+d*.063*xe(v),h+.078*d],S>0?Ds:cs)}}s(f,u,h+.132*d,.049*d,.049*d,.031*d,fr,10,7)}l(0,6.343,.67,.936);function a(f,u,h,d,p,x,g,m){let _=v=>K1(f,u,h,d,v),S=(v,w)=>{let[y,M,A]=_(v),b=p*(.025+mc(Zt(mn*v))**.62)*w;return[y+b*xe(m),M+b*Zt(m)+.04*w*w,A-.062*w*w+.027*Zt(8*v)]};t("silk");for(let v of[-1,1])for(let w=0;w<31;w++){let y=w/31,M=(w+1)/31,A=.998-.54*gc(mc(xe(w*2.1+v)),9),b=(P,O)=>S(P*(1-.106*O),v*O),E=Is(x,g,y**1.3);i.quad(b(y,0),b(M,0),b(M,1),b(y,A),[Ii(E,1.25),E,Ii(E,.74),Ii(E,w%3?.89:.58)])}t("metal"),n(v=>{let w=S(v,0);return w[2]+=.01,w},v=>.018*(1-v)+.002,Ds,24,5)}a([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),a([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:Rg,sin:Nn,cos:ls,abs:yc,max:mh,min:nd,acos:td,atan2:_c,hypot:Vo,floor:Pg}=Math,Ig=Rg*2,$r=i=>mh(0,nd(1,i));function Fn(i,t,e){let n=$r((e-i)/(t-i));return n*n*(3-2*n)}var id=.754,ed=id*(3.08-.296),sd=1.341,rd=(i,t,e,n)=>t==="stride"?i+(n?ed*$r((i-.296)/2.784):ed):t==="reach"&&e?i-sd*$r((4.52-i)/1.47):i;function Dg(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let c=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand"),a=o.startsWith("leg");e.setY(r,rd(c,t,l,a));let f=t==="stride"&&a&&c>.296&&c<3.08?1+id:t==="reach"&&l&&c>3.05&&c<4.52?1+sd/1.47:1;if(f!==1){let u=n.getX(r),h=n.getY(r)/f,d=n.getZ(r),p=1/(Vo(u,h,d)||1);n.setXYZ(r,u*p,h*p,d*p)}}}function Lg(i,t){let e={},n=[];function s(a,f,u,h,d){let p=e[a]=new Ro;p.name=a;let x=a.startsWith("forearm")||a.startsWith("hand"),g=a.startsWith("shin")||a.startsWith("foot");return p.userData.anchor=new tt(u,rd(h,t,x,g),d),p.position.copy(p.userData.anchor),f&&p.position.sub(f.userData.anchor),(f||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),c=s("chest",r,0,3.48,0);s("head",c,0,5.21,0);let o=s("scarf",c,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let a of[-1,1]){let f=a<0?"-":"+",u=s("thigh"+f,r,a*.335,3.08,0),h=s("shin"+f,u,a*.35,1.668,.07);s("foot"+f,h,a*.36,.296,0);let d=s("upper"+f,c,a*.755,4.765,0),p=s("forearm"+f,d,a*.951,3.853,-.06);s("hand"+f,p,a*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Ja(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function Ug(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,c=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function a(f,u,h){c[l]=t[f].userData.index,o[l++]=1-h,h>0&&(c[l]=t[u].userData.index,o[l++]=h)}for(let f=0;f<r;f++){l=f*4;let u=s.getX(f),h=s.getY(f),d=s.getZ(f),p=u<0?"-":"+",x=n[f]||(h>5.19?"head":yc(u)>.761&&h>2.43?"arm"+p:h<2.96?"leg"+p:"torso");switch(x){case"head":case"eyes":a("head",null,0);break;case"neck":a("chest","head",Fn(4.96,5.39,h));break;case"torso":a("hips","chest",Fn(3.19,4.01,h));break;case"scarf":d>-.93?a("chest","scarf",Fn(-.29,-.93,d)):a("scarf","tip",Fn(-.95,-1.97,d));break;case"arm-":case"arm+":{let g=x[3];if(h>4.35){let m=Fn(.492,.81,yc(u))*Fn(5.1,4.58,h);a("chest","upper"+g,mh(m,Fn(4.78,4.4,h)))}else h>3.45?a("upper"+g,"forearm"+g,Fn(4.12,3.59,h)):a("forearm"+g,"hand"+g,Fn(3.19,2.945,h));break}case"leg-":case"leg+":{let g=x[3];h>2.19?a("hips","thigh"+g,Fn(3.25,2.72,h)):h>.82?a("thigh"+g,"shin"+g,Fn(1.95,1.386,h)):a("shin"+g,"foot"+g,Fn(.52,.214,h));break}case"skirt":case"skirt-":case"skirt+":{a("hips","thigh"+(x[5]||p),Fn(3.17,2.55,h));break}default:a(x,null,0)}}i.setAttribute("skinIndex",new Br(c,4)),i.setAttribute("skinWeight",new oe(o,4)),Dg(i,e),delete i.userData.bones}var Ng=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],Fg=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function kg(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],c=r[0]-s[0],o=(i-s[0])/c,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*c*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var zg=new tt(1,0,0),Og=new tt(0,0,1),xc=new tt,Bg=new Ae,vc=new Ae;function Vg(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Vo(t.y,t.z),lowLen:Vo(e.y,e.z),highAngle:_c(t.z,-t.y),lowAngle:_c(-e.z,-e.y)}}function Hg(i,t,e,n,s,r,c){let{upLen:o,lowLen:l,highAngle:a,lowAngle:f}=c,u=i["thigh"+t],h=i["shin"+t],d=i["foot"+t],p=n.pitch*s,x=.292*ls(p)+(p>0?.452:-.184)*Nn(p)+n.lift*s;xc.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*(.36-r*s)-xc.x-.025*e,m=p>0?.452:-.184,_=xc.y-x,S=n.z*s-xc.z+.292*Nn(p)+m*(1-ls(p)),v=nd(o+l-2e-4,Vo(g,_,S)),w=_c(g,_),y=_c(-S,Vo(g,_)),M=y-td((o*o+v*v-l*l)/(2*o*v))+a,A=y+td((l*l+v*v-o*o)/(2*l*v))-f;vc.setFromAxisAngle(Og,w).multiply(Bg.setFromAxisAngle(zg,M)),u.quaternion.copy(i.hips.quaternion).invert().multiply(vc),h.rotation.x=A-M,vc.multiply(h.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(vc.invert())}function od(i,t,e){let{hero:n,seed:s=0,elder:r}=e,c=n?.087:e.job==="trader"?.012:.067,o=new re,l=new Za(i,t);o.add(l);let a=Lg(l,e.kind),f=Vg(a),u=e.kind==="reach",h=e.kind==="stride";Ug(i,a,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:x,scarf:g,tip:m}=a,_={},S=o.userData;S.bones=a,S.stepScale=h?1.42:1,S.ground=0,S.trade=e.job,S.stride={value:0},S.gesture={value:0};let v=0;S.blink={get value(){return v},set value(A){v=$r(A),t.userData.lids&&(t.userData.lids.value=v),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=v)}};let w=s%2?1:-1,y=n?0:s*1.413;function M(A,b,E){let P=b/Ig,O=P-Pg(P),C=1-E,I=Nn(A*2.43+y),U=Nn(A*.97+y),N=ls(b+(n?1.354:-.068)),z=Nn(b),k=E*Nn(b+(n?1.14:.055)),D=n?.275+.125*ls(b*2-.926):.171+.091*ls(b*2-.511);d.position.set(.054*k+.037*C*w,d.userData.anchor.y-.024*C-D*E*(h?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*N,.038*k+.019*C*w,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*I,-(n?.393:.318)*E*N+C*(.092*w+.031*U),-.072*k-.024*C*w,"YXZ"),x.rotation.set(-(n?.126:.03)*E-.014*I+.023*ls(A*1.27+y),(n?.174:.156)*E*N+C*(.121*U-.052*w),.032*k+.025*C*Nn(A*1.6+y),"YXZ");let T=(n?b:A*6)+y;g.rotation.set(.047*Nn(A*2.2+y)+E*(.224+.068*Nn(T)),.066*ls(A*2.81)+E*.14*z,-.072*Nn(A*2.52)),m.rotation.set(.119*Nn(A*2.6-.82)+E*.226*Nn(T-.93),.077*Nn(A*2.33-.83)+E*.15*ls(T),.061*U);for(let F of[-1,1]){let L=F<0?"-":"+";kg(F<0?O:(O+.5)%1,n?Fg:Ng,_),h&&(_.z*=S.stepScale,_.lift*=1.32),Hg(a,L,F,_,E,c,f);let B=-F*E*ls(b+(n?1.476:-.153))*(u?.672:1),R=F<0?$r(S.gesture.value/2.5):0,H=R*(2-R)*(u?.836:1),q=n?.955:.278,Z=(n?.817:.518)*B+(n?.346:.119)*E+.049*C,K=n?.156*Fn(.19,.84,B):0,it=u?mh(e.job==="trader"?.061:.014,.021+.015*I+.03*E):.042+.031*I+.061*E;a["upper"+L].rotation.set(Z*(1-H)-1.13*H,-F*(.06+.134*E),F*(it+.146*H+K),"ZXY"),a["forearm"+L].rotation.set(-.047*C-q*E+.182*B-1.018*H,F*.04*C,F*(.016+.04*H),"XYZ"),a["hand"+L].rotation.set(.084+.052*B+.121*R,-F*.138,F*(.046*C+.139*R*Nn(5.34*A+y)))}}return S.move=(A,b,E)=>{l.position.y=0,M(A,b,$r(E/.48))},S.tick=(A,b,E=0)=>{l.position.y=b?-.19*yc(Nn(E)):0,S.blink.value=Fn(.101,.009,yc((A+y)%4.117-3.672)),M(A,E,b?1:0)},M(0,0,0),{group:o,legs:[new re,new re],arms:[new re,new re]}}function ad(){return gh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra"})}function gh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:c,job:o,female:l}=i,a=q1();Z1(a,i),X1(a,i);let f=J1(a,i);Q1(a,i),W1(a,i);let u=a.finish(),h=od(u,Y1(f),i),d=h.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),x=c==="broad"?1.47:c==="slender"?.83:c==="dwarf"?1.29:l?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),g=c==="giant"?2.11:c==="dwarf"?.72:1;d.scale.set(x,1,Math.sqrt(x)).multiplyScalar(p*g),d.userData.bones.head.scale.set(1/x**.84,1,1/x**.45).multiplyScalar(n?1.19:1)}return h}var cd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],ld=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],fd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function xh(i,[t,e],n,s){let r=[];for(let c=0;c<t.length;c+=3)r.push(n(t[c]/1e3,t[c+1]/1e3,t[c+2]/1e3));for(let c=0;c<e.length;c+=3){let o=r[e[c]],l=r[e[c+1]],a=r[e[c+2]];i.tri(o,l,a,s(o,l,a))}}function hd(i,t,e,n,s,r){xh(i,cd,(c,o,l)=>[t*(c-.169)*1.99,-1.76+o*3.08,l*2.25],(c,o,l)=>{let a=(c[1]+o[1]+l[1])/3+1.76;return a<.14?e:a<.19||a>.89&&a<.96?r:a<.42||a>.64&&a<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function ud(i,t,e,n,s,r){let c;for(let[o,l,a,f,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let h=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;h.push([t+l*Math.cos(p),o,e+(f+a+(f-a)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;c?(i.tri(c[d],h[d],h[p],u),i.tri(c[d],h[p],c[p],u)):i.tri(h[d],h[p],[t,o,e],n)}c=h}}function bc(i,t,e,n,s,r,c){xh(i,ld,(o,l,a)=>[e+(a-2.25)*s*.78,n+(l-3.94)*s,t*(.035-o)*s],(o,l,a)=>o[1]+l[1]+a[1]>3*n+2.45*s?c:r)}function Mc(i,t,e,n,s,r,c){xh(i,fd,(o,l,a)=>{let f=-o-.39;return s?[t*(.63+f*1.68),3.62+(l-4.07)*3.2+f,2.64+(a-3.91)*1.49-f*3.46]:[e+(a-3.91)*.91-f*.62,n+(l-4.07)*1.84+f*f*.54,t*(.39+f*1.54)]},o=>Math.abs(o[s?0:2])>1.48?c:r)}var{sin:Ue,cos:He,PI:vh}=Math,pi=2*vh,Wi="#161431",Kr="#334563",Di="#fff1c1",mi="#edac39",Xi="#ffe890",kn="#4feafe",wc="#fe4654";var gi=[-1,1];function dd(i,t,e,n="balanced"){let s=new i,r=new re,c=e.alien,o=n==="lite",l=n==="ultra",a=o?4:l?8:5,f=t*2.4,u=[];function h(C=0,I=0,U=0){for(;u.length<s.p.length;)u.push(C,I,U)}let d=(C,I,U,N,z,k=z,D=z)=>s.part("ball",C,I,U,N,z,k,D),p=(C,I,U,N,z,k=z,D=z)=>s.part(o?"ball":"round",C,I,U,N,z,k,D);function x(C,I,U,N,z=N,k=a){let D=new tt(...I),T=new tt(...U).sub(D).normalize(),F=new tt().crossVectors(T,Math.abs(T.y)>.88?new tt(1,0,0):new tt(0,1,0)).normalize(),L=new tt().crossVectors(T,F),B=(q,Z,K)=>q.map((it,W)=>it+K*(F.getComponent(W)*He(Z)+L.getComponent(W)*Ue(Z))),R=B(I,0,N),H=B(U,0,z);for(let q=1;q<=k;q++){let Z=B(I,q*pi/k,N),K=B(U,q*pi/k,z);s.tri(R,H,Z,C),s.tri(H,K,Z,C),R=Z,H=K}}function g(C,I,U,N=U,z=4){for(let k=1;k<I.length;k++){let D=(N-U)/(I.length-1);x(C,I[k-1],I[k],U+(k-1)*D,U+k*D,z)}}function m(C,I,U=.04,N=o?14:24){for(let z=0;z<N;z++){let k=z*pi/N,D=(z+1)*pi/N;s.tri(I(k,-U),I(k,U),I(D,U),C),s.tri(I(k,-U),I(D,U),I(D,-U),C)}}function _(C,I,U,N){d(Wi,C,I,U,N,N*1.26,N),d("#ffb243",C*1.055,I,U+N*.36,N*.82,N*.94,N*.84),d(Wi,C*1.09,I,U+N,.38*N,.81*N,.36*N),d(Di,C*1.11,I+.39*N,U+1.19*N,.24*N),h(3,I,.18)}let S=[];function v(C,I,U=a+2,N=!1){let z,k=new tt(1,0,0),D=I.map(([T,F,L])=>new tt(T,F,L));for(let T=0;T<I.length;T++){let[F,L,B,R,H=R,q=C]=I[T],Z=N?new tt(0,1,0):D[Math.min(I.length-1,T+1)].clone().sub(D[Math.max(0,T-1)]).normalize();k.addScaledVector(Z,-k.dot(Z)),k.lengthSq()<.001&&k.set(0,0,1).cross(Z),k.normalize();let K=new tt().crossVectors(Z,k),it=I[Math.max(0,T-1)],W=I[Math.min(I.length-1,T+1)],V=D[Math.max(0,T-1)].distanceTo(D[Math.min(I.length-1,T+1)])||1,$=(W[3]-it[3])/V,rt=[];for(let X=0;X<U;X++){let et=pi*X/U,nt=He(et),ot=Ue(et),lt=D[T].clone().addScaledVector(k,nt*R).addScaledVector(K,ot*H),_t=k.clone().multiplyScalar(nt).addScaledVector(K,ot*R/Math.max(H,.001)).addScaledVector(Z,-$).normalize();rt.push({p:lt.toArray(),normal:_t})}if(z){let nt=function(ot,lt,_t){s.tri(ot.p,lt.p,_t.p,q);for(let{normal:dt}of[ot,lt,_t])et.push(dt.x,dt.y,dt.z)},X=s.p.length,et=[];for(let ot=0;ot<U;ot++){let lt=(ot+1)%U;I[T-1][3]&&nt(z[ot],z[lt],rt[ot]),R&&nt(z[lt],rt[lt],rt[ot])}S.push([X,et])}z=rt}}function w(C,I,U,N,z,k=0,D=mi){let T=(R,H)=>I.map((q,Z)=>q+(U[Z]-q)*R+(Z===1?z*4*R*(1-R):0)+(Z===k?H*N:0)),F=I,L=I,B=I;for(let R=1;R<=4;R++){let H=R/4,q=Ue(H*vh),Z=T(H,q),K=T(H,0),it=T(H,-q);K[2]+=.042*q,R>1&&(s.tri(F,L,K,C),s.tri(L,B,K,D)),R<4&&(s.tri(F,K,Z,C),s.tri(K,B,it,D)),F=Z,L=K,B=it}}let y=0;if(c==="velshari"||c==="skaari"){let C=c==="velshari",I=C?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],U=C?"#301559":"#151222",N=C?"#b495fc":"#c68644",z=["#f4432f","#fc5b1a","#b92443"][t%3],k=o?7:l?14:10;v(I,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],k);let D=C?2.08:2.29;v(C?I:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,D-.21,.292],[0,5.7,D,.34]],k);for(let T=0;T<7;T++){let F=3.55+T*.286,L=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][T];v(C?mi:N,[[0,F+.01,L-.18,.213,.14],[0,F,L,.187,.081],[0,F+.076,L+.045,.133,.046],[0,F+.14,L+.037,0]],5)}v(I,[[0,5.65,D-.58,0],[0,5.73,D-.34,.37,.34],[0,5.76,D,.473,.44],[0,5.72,D+.36,.38,.34],[0,5.61,D+.63,.18,.21],[0,5.58,D+.72,0]],k),v("#b58253",[[0,5.71,D+.29,.36,.23],[0,5.64,D+.63,.31,.212],[0,5.54,D+1.02,.221,.153],[0,5.45,D+1.34,.112,.103],[0,5.35,D+1.41,.068,.096,U],[0,5.14,D+1.45,0,0,U]],8),v(C?U:"#502526",[[0,5.51,D+.28,.32,.16],[0,5.42,D+.65,.3,.105],[0,5.365,D+1.08,.218,.085],[0,5.39,D+1.39,0]],6);for(let T=0;T<6;T++){let F=(C?-.52:.09)+T*(C?.255:.184),L=[(T%2-.5)*.54,5.82+1.73*Ue(F),D-.24-1.92*He(F)];w(z,[0,5.81,D-.23],L,.125,.066,1,C?mi:"#8c2617"),w(mi,[0,5.91,D-.23],L,.095,.04,0,z)}if(C)d(mi,0,3.08,1.6,.3,.41,.17),h(),d(kn,0,3.08,1.69,.23,.321,.16),h(0,0,1.25);else{v(I,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let T=0;T<13;T++){let F=1.01-T*.39,L=1.15-T*.053;w(N,[0,3.28,F],[0,3.41+L,F-.45],.128,.09,1,U),T>3&&x(U,[0,3.02+T*.018,F],[0,3.03+T*.018,F-.084],.585-(T-4)*.051)}}h();for(let T of gi){_(T*.414,5.86,D+.12,.142);for(let L=0;L<4;L++)w(C?"#3264aa":U,[T*.48,5.85,D],[T*.54,5.9-L*.214,D-.87+.097*L],.066,.02,1,C?kn:N);for(let L=0;L<(C?7:17);L++){let B=L/(C?7:17),R=1.34-B*(C?1.6:4.3),H=C?4.37-.85*B:5.73-3.4*B;w(C?"#9e2642":L%2?"#5b3b37":"#cc9063",[T*(.19+.29*B),3.28,R],[T*(.41+.27*B),H,R-1.26],.161,.23,1,L%2?U:N),C||(w(Kr,[T*.45,3.43,R],[T*(.98-.46*B),H-.8,R-1.68],.214,.213,1,L%3?U:"#b88057"),w("#4279a7",[T*.65,3.32,R],[T*(1.16-.51*B),H-1.42,R-2.11],.198,.12,1,L%2?U:"#75423a"))}if(C&&p("#5f317b",T*.58,3.46,1.14,.281,.283,.324),g(U,[[T*.44,5.99,D-.08],[T*.51,6.04,D+.23],[T*.46,5.98,D+.42]],.056,.025),!C){for(let L=0;L<4;L++)x(Di,[T*(.32-.023*L),5.49,D+.45+.126*L],[T*(.31-.023*L),5.32,D+.5+.126*L],.061,0,3);p(Kr,T*.67,3.37,.67,.34,.46,.46),d("#778bb4",T*.81,3.48,.64,.25,.37,.38),g(U,[[T*.14,3.51,-.51],[T*.77,3.22,-.51],[T*.7,2.73,-.51],[T*.23,2.39,-.51]],.09);for(let L=0;L<3;L++)m(mi,(B,R)=>[T*.784,3.13+(.094+R)*Ue(B),-.74-L*.245+(.094+R)*He(B)],.033,10)}if(g(C?mi:U,[[0,3,1.58],[T*.58,3.55,1],[T*.68,3.35,.55],[T*.77,3.01,.44],[T*.6,2.61,.6],[0,2.41,.84]],C?.046:.093),h(),C)for(let L=0;L<(o?8:19);L++)d([kn,"#f682ce",Xi][L%3],T*(.764-.016*(L%7-2)**2),3+.24*Ue(L*7),.54-L%7*.286,.051+.025*Ue(L+1));h(0,0,.73);for(let L of C?[-1,1]:[-1]){let B=C?L*1.12:-.27,R=[T*.66,.148,B-.14];v(I,[[T*.48,2.96,B,C?.292:.428],[T*.58,2.63,B+.064,C?.339:.485],[T*.62,2.24,B+.29,C?.22:.364],[T*.67,1.81,B+.36,C?.158:.216],[T*.69,1.39,B+.11,.142,.14,U],[T*.7,1.02,B-.21,.1],[T*.69,.79,B-.29,.108],[...R,.095]],a+1);for(let H=0;H<5;H++){let q=H*.139;w(C?"#50357d":"#275983",[T*(C?.819:.93),2.948-q,B+q*.4],[T*(C?.85:1.04),2.681-q,B-.722+q*.557],.119,.082,1,H%2?U:N)}d(U,...R,.131,.135,.218);for(let H=-1;H<=1;H++)v(C?U:Di,[[...R,.094],[R[0]+H*.16,.133,B+.105,.068],[R[0]+H*.293,.051,B+.39,0]],4);C||v(Wi,[[...R,.083],[T*.49,.32,B-.04,.131],[T*.48,.49,B+.124,.09],[T*.5,.41,B+.31,0]],5),h(T*L,2.66)}let F=[T*1.09,2.62+T*(C?.1:.266),2.53];v(I,[[T*.45,3.38,1.31,.251],[T*.72,3.11,1.61,.169],[T*1.04,2.98,1.78,.19],[...F,.082]],6);for(let L=0;L<5;L++){let B=L*.185;w(C?"#345594":"#30638c",[T*1.166,2.96-.236*B,1.79+B],[T*1.309,2.79-.323*B,.946+B*1.64],.146,.069,1,L%2?U:N)}for(let L=-1;L<=1;L++){let B=F[0]+L*.164,R=F[1]+L*.128;v("#29172a",[[...F,.084],[B,R-.15,2.69,.081],[B,R-.43,2.76,.06],[B,R-.6,2.66,.046],[B,R-.54,2.42,0]],5)}h(C?T*2:0,3.6)}for(let T=-2;T<=2;T++){let F=[0,2.97,C?-1.54:-4.21],L=[T*.472,C?1.38+.48*T:1.81+T*.234,(C?-4.73:-5.85)+T*T*.194],B=C?["#382746","#a03959","#504688","#447dbc","#214b72"][T+2]:U;if(w(B,F,L,C?.158:.074,C?.469:.06,1,C?U:"#ab7252"),w(B,F,L,C?.19:.113,C?.469:.06,0,C?U:"#ab7252"),C){d(mi,...L,.071,.098,.064);for(let R of gi)d("#16b7b4",L[0]+R*.074,L[1],L[2],.063,.071,.067)}}h(7)}else if(c==="lumen"||c==="myco"){let C=c==="lumen",I=C?5:5.8,U=C?2.01:2.86,N=C?1.55:1.05,z=C?"#ffab2d":"#ff84b2",k=C?"#508ee1":"#7245ee",D=C?"#142e64":"#481267",T=C?"#6dbaff":"#ef72f8",F=(R,H,q)=>[H*He(R),q,H*Ue(R)],L=o?12:l?24:18;y=C?.22:0;let B=[[0,I+N,T],[.31,I+.96*N,k],[.59,I+.81*N,k],[.83,I+.56*N,D],[.97,I+.27*N,D],[1,I,D],[.99,I-.064,T],[.76,I-.19,k],[.44,I-.45,z],[.21,I-.55,Di],[0,I-.63,z]];v(D,B.reverse().map(([R,H,q])=>[0,H,0,R*U,R*U,q]),L,!0),h(0,0,.28),m(T,(R,H)=>F(R,U+.018,I+H),.038,32),p(z,0,I-.51,0,.577,.36,.577),h(0,0,.92),C&&(v(z,[[0,I-.97,0,0],[0,I-.799,0,.565,.565,Di],[0,I-.599,0,1.083],[0,I-.326,0,1.552],[0,I-.14,0,1.764]],L,!0),h(0,0,1.04));for(let R=0;R<L;R++){let H=pi*R/L,q=pi/L;if(C){let K=(it,W)=>F(H+W*q,1.037*U*Ue(.265+it*.412),I+1.036*N*He(.265+it*.412));for(let it=0;it<3;it++){let W=.5*(it%2);g("#c38b60",[K(it,W),K(it+.34,W),K(it+1,W+.5)],.018,.017,3),x("#c38b60",K(it+.34,W),K(it+1,W-.5),.017,.017,3)}h(0,0,.31)}let Z=F(H,U*.59,I-(C?.61:.44));if(g(C?"#704023":"#271032",[[0,I-(C?.96:.71),0],F(H,.49,I-(C?.846:.68)),Z,F(H-.134,U,I-.04)],.092,.022,4),x(D,Z,F(H+.134,U,I-.04),.041,.026,4),h(),d(C?Xi:kn,...F(H,U*.85,I-.26),.069),d(Di,...Z,.061),h(0,0,1.12),C){let K=R%2===0,it=o?8:14,W=V=>F(H+(K?1:-1)*V*.39,1.45-V/it*.98+.22*Ue(V*.79),I-.22-V/it*(3.5+.65*He(4*H)));if(o&&!K)continue;for(let V=0;V<it;V++)x(K?mi:Xi,W(V),W(V+1),.022,.018,3),V%4===1&&d(Xi,...W(V),.047);d(Di,...W(it),.074),h(6,H,.63)}else{let K=[F(H,1.69,.045),F(H,.81,.59),F(H+.31,.42,1.26),F(H+.7,.37,2.49),F(H+.71,.55,3.89),Z];v(R%3?D:"#752b72",K.map((it,W)=>[...it,[.04,.24,.19,.15,.114,.064][W]]),4),g("#391548",[K[4],F(H+.53,1.15,4.41),F(H+.44,2.29,5.63)],.085,.023,3),h();for(let it=0;it<4;it++)d(it%2?kn:T,...F(H+.37,.45+.26*He(it*2),1.91+it*.92+Ue(H*3)),.058);h(0,0,.87)}}if(C){for(let R=0;R<3;R++)m(R===0?Xi:mi,(H,q)=>F(H,1.14-R*.24+q,4.54-R*.24),.044);x(Xi,[0,4.52,0],[0,1.35,0],.046,.013);for(let R=0;R<5;R++)d(Di,0,4.19-R*.66,0,.126,.174,.126);h(0,0,.74)}else{v(D,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let R=0;R<6;R++){let H=R*pi/6,q=1.11*He(H),Z=1.11*Ue(H),K=.53+.7*(R%2);v(D,[[q,.03,Z,.134],[q,K,Z,.058],[q,K+.12,Z,.54,.54,k],[q,K+.25,Z,.396],[q,K+.354,Z,0]],7)}h(),m(T,(R,H)=>F(R,3.09+H,6.13+.39*He(R)),.022,36),h(5,6.13,.69)}}else if(c==="stone"||c==="rem"){let D=function(L,B,R,H,q,Z,K){let it=(rt,X,et)=>[L+rt*q*He(H)+X*Z*Ue(H),B-rt*q*Ue(H)+X*Z*He(H),R+et*K],W=it(0,.48,-1.1),V=it(0,.63,-.18),$=it(0,0,1);for(let rt of gi){let X=it(rt,.09,.33),et=it(rt*.92,.28,-.42),nt=it(rt*.9,-.11,-.43);s.tri($,X,V,rt===1?U:I),s.tri(X,et,V,rt===1?U:N),s.tri(V,et,W,U),s.tri(X,et,nt,I),s.tri(et,nt,W,Wi)}},C=c==="stone",I=C?"#403736":"#171529",U=C?"#846957":"#464456",N=C?"#c69866":"#838999",z=C?kn:wc,k=C?2.08:3.92,T=C?1.51:1.14,F=C?1.04:.65;v(I,[[0,k,-2.15,0],[0,k,-1.39,T*.81,F*.68],[0,k,0,T,F],[0,k,1.04,T*.88,F*.85],[0,k,1.66,T*.48,F*.61],[0,k,1.82,0]],10);for(let L=-3;L<=3;L++){let B=L*.52,R=1-.047*L*L;for(let H=-4;H<=4;H++){if(!C&&H%2)continue;let q=H*.35+.106*(L%2);D(Ue(q)*T*R,k+He(q)*R*F,L*.52,q,.36,.37,.54)}if(C){let H=k+F*R;x(U,[0,H,B],[0,H+.91-L*L*.053,B-.62],.26,0,5);for(let q of gi)x(z,[q*.33,H,B],[q*.42,H+.41,B-.32],.096,0,4)}}h();for(let L of gi)for(let B=-1;B<=1;B++){let R=[L*(C?1.59:2.84-.64*B*B),.075,B*(C?1.94:2.66)],H=[L*(C?1.44:1.98-.42*B*B),C?1.14:3.02,B*(C?1.45:1.96)],q=[L*.71,k-.27,B*.74],Z=[L*(C?1.37:1.49-.46*B*B),C?1.77:2.22,B*(C?1.32:1.58)],K=[L*(C?1.53:2.44-.55*B*B),C?.47:1.78,B*(C?1.64:2.31)];if(C){v(I,[[...q,.43],[...Z,.51],[...H,.352],[...K,.284],[...R,.338]],7);for(let[it,W,V]of[Z,H,K])D(it+L*.29,W,V,L*1.22,.464,.346,.454);for(let it=-1;it<=1;it++)x(U,[R[0]+it*.178,.19,R[2]],[R[0]+it*.25,.046,R[2]+.53],.148,0,5)}else{x(I,q,Z,.233,.141),x(U,Z,H,.172,.119),v(Kr,[[...H,.1],[...H.map((it,W)=>it*.75+K[W]*.25),.224],[...K,.12],[...R,0]],6);for(let it of[Z,H,K])d(I,...it,.18);for(let it of[Z,H])d(wc,it[0]+L*.156,it[1],it[2],.058,.08,.08)}h(L*(B?1:-1),C?1.98:2.28)}if(C){v(I,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let L=0;L<4;L++)D(0,2.84-L*.24,1.46+L*.437,0,.49-L*.074,.39,.44),x(U,[0,2.84-L*.24,1.46+L*.437],[0,3.56-L*.37,1.05+L*.43],.184,0);for(let L of gi){v(I,[[L*.29,2,1.86,.319],[L*.41,1.67,2.42,.201],[L*.36,1.19,2.75,.114],[L*.31,.89,2.74,0]],6);for(let B=0;B<3;B++)D(L*(.69-.087*B),2.43-B*.137,1.54+B*.309,L,.26,.31,.343);d(Wi,L*.486,2.07,2.39,.141,.126,.243),h(),d(kn,L*.564,2.117,2.47,.081,.068,.124),h(0,0,.87)}}else{g(Kr,[[0,k+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let L of gi)for(let B=0;B<3;B++){let R=L*(.784+B*.125),H=1.08-.51*B;d(Kr,R,k,H,.294),d(wc,R+L*.16,k,H+.138,.131)}x(Kr,[0,k,1.18],[0,k,1.87],.634,.53,12),x(Wi,[0,k,1.85],[0,k,1.89],.48,.48,12),m(N,(L,B)=>[(.486+B)*He(L),k+(.486+B)*Ue(L),1.89],.03),p("#680620",0,k,1.79,.491,.491,.261),h(),p(wc,0,k,1.98,.31,.31,.169),d(Di,0,k,2.13,.109),h(0,0,1.3)}}else if(c==="thal"){y=.16;let C=["#26285b","#343269","#263969"][t%3],I="#6c8ac9";v(C,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let U of gi){for(let N=0;N<4;N++){let z=.179+N*.182;g(I,[[U*z,4.63-.378*z,1.13],[U*(z+.13),5.21-.543*z,.068],[U*(z+.24),5.58-.565*z,-.916],[U*(z+.059),5.22-.47*z,-1.84]],.041,.023,3),d(N%2?kn:"#f26eff",U*(z+.24),5.58-.565*z,-.916,.068)}h(0,0,.34),_(U*.549,4.03,1.207,.184),g(I,[[U*.18,3.95,1.539],[U*.664,4.19,1.23],[U*.945,4.26,.736]],.084,.044),h()}for(let U=0;U<8;U++){let N=U*pi/8+.34,z=1.83-1.41*Ue(N),k=2.76+.54*He(N*2),D=(B,R,H=0)=>[B*He(N+H),R,B*Ue(N+H)],T=[[0,3.69,0],D(.86,3.44),D(1.63,3.05,.132),D(k,2.01+.71*z,.21),D(k+.69,z+.62,.33),D(k+.77,z+.22,.47),D(k+.48,z,.59),D(k+.05,z+.21,.71),D(k-.16,z+.52,.74)],F=T.map((B,R)=>[...B,[.46,.42,.349,.248,.172,.125,.096,.058,0][R]]),L=[F[0],F[1]];for(let B=1;B<F.length-1;B++)for(let R of[.23,.77])L.push(F[B].map((H,q)=>H*(1-R)+F[B+1][q]*R));L.push(F.at(-1)),v(C,L,a+1);for(let B=1;B<7;B++){let[R,H,q]=T[B],Z=.387-.048*B;d("#d58668",R,H-Z,q,Z*.54,Z*.27,Z*.56),d(B%2?Xi:kn,R+Z*.78*He(N+.75),H+Z*.61,q+Z*.78*Ue(N+.75),.081-.007*B)}h(6,N,.23)}}else if(c==="arb"||c==="arch"){let C=c==="arb",I=C?"#878696":"#437abb",U=C?"#191933":"#275193",N=C?"#cb9754":"#8cefff",z=C?"#505775":"#508dd8";y=C?0:.147;let k=o?8:12;if(v(U,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],k,!0),v(C?Wi:I,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(I,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],k,!0),v(C?z:N,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),C){v(U,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],k,!0);for(let D=0;D<12;D++){let T=D*pi/12;x(D%3===0?N:z,[1.049*He(T),.124,.774*Ue(T)],[.553*He(T),2.76,.425*Ue(T)],.034,.02,4)}}h(0,0,C?0:.33);for(let D of gi){for(let L=0;L<5;L++){let B=4.35-.294*L;g(N,[[0,B-.24,.568-L*.036],[D*(.469-.056*L),B,.459-L*.032],[D*(.812-.09*L),B+.064,.104]],.029,.018,3)}if(g(C?mi:kn,[[D*.627,4.47,.36],[D*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),C){for(let L=0;L<3;L++){let B=4.55-L*.306;v(L%2?Wi:z,[[D*.392,B-.093,0,.26,.35],[D*.773,B,0,.274,.51],[D*1.052,B+.06,0,.178,.374],[D*1.31,B+.41,.06,0]],7),g(N,[[D*.391,B-.118,.26],[D*.76,B+.053,.51],[D*1.31,B+.41,.06]],.047,.012)}v(Wi,[[D*.29,4.47,-.072,.332,.37],[D*.443,4.996,-.172,.151,.373],[D*.55,5.36,-.327,0]],6),g(N,[[D*.185,4.31,.471],[D*.405,4.88,.221],[D*.55,5.36,-.327]],.043,.024),g(N,[[D*.129,5.51,.53],[D*.398,5.77,.432],[D*.617,6.04,-.237]],.02,.063,4),d(z,D*.444,6.019,.058,.114,.262,.304),d("#131322",D*.236,5.892,.568,.207,.163,.121)}h(0,0,C?0:.71),d(C?Xi:Di,D*.241,5.911,.671,C?.061:.101,.054,.041),h(3,5.911,1.23);let T=C?[D*1.546,2.798+.31*D,.751]:[D*1.996,2.671,.56],F=[D*1.224,3.269,.123];v(U,[[D*.738,4.31,0,.229],[D*.976,4.166,0,.298],[...F,.169],[...T.map((L,B)=>.58*L+.42*F[B]),C?.297:.207],[...T,.142]],7),C&&v(U,[[T[0],1.338,.619,.302,.155],[T[0],T[1],.734,.225]],7),g(N,[[D*.966,4.274,.237],[D*1.28,3.26,.303],[T[0],T[1],.93]],.028,.016),d(I,...T,.173,.234,.16);for(let L=-1;L<=2;L++){let[B,R,H]=T;v(I,[[B+.066*L,R-.061,H+.081,.045],[B+.093*L,R-.249,H+.15,.039],[B+.117*L,R-.33,H+.201,.021]],4)}if(h(0,0,C?0:.531),C){if(D===1){x(Wi,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let L of gi)v(N,[[1.55,4.666,.77,.061],[1.55+L*.319,5.066,.77,.083],[1.55+L*.217,5.466,.77,.067],[1.55+L*.386,5.917,.77,0]],5);h(),d(kn,1.55,5.218,.77,.136,.286,.136)}}else{v(U,[[D*.246,2.62,0,.271],[D*.334,2.18,0,.28],[D*.398,1.541,.12,.17],[D*.444,1.139,0,.204],[D*.516,.318,0,.111]],7),d(I,D*.514,.28,.114,.137,.127,.29),g(kn,[[D*.124,2.479,.221],[D*.51,1.51,.186],[D*.507,.379,.113]],.029,.016,3),h(D,2.59,.69);let L=(B,R)=>[(3.2+R)*He(B),4.08+D*.946*He(B)+.43*Ue(B),(2.95+R)*Ue(B)];m(mi,L,.107,40),m("#74523e",(B,R)=>{let H=L(B,.104);return H[1]+=R,H},.096,40);for(let B=0;B<24;B++){let R=B*pi/24;d(kn,...L(R,.134),.052),B%2===0&&x(N,L(R,.106),L(R,-.274),.028,.018,3)}h(D*5,4.08,.29)}}for(let D=0;D<4;D++)d(kn,0,4.143-D*.458,.556-.032*D,.087,.172,.067);h(0,0,.92)}else if(c==="choir"){y=.224;for(let C of gi){let I=(U,N)=>{let z=4.98*U+(C<0?vh:0);return[(3.48*U+N)*He(z),3.79+(3.48*U+N)*Ue(z)*.79,.51*Ue(z*2)+.33]};for(let U=0;U<54;U++){let N=U/54,z=(U+1)/54,k=.225*(1-N*.83);s.tri(I(N,k),I(N,-k),I(z,k),"#ff8d2c"),s.tri(I(N,-k),I(z,-k),I(z,k),"#ffdf67")}}h(4,3.79,1.4),p(Xi,0,3.79,0,.48),p(Di,0,3.79,.242,.313),h(0,0,1.73);for(let C of gi){let I=o?8:l?18:14,U=o?30:48;for(let N=0;N<I;N++){let z=N%4===0?Xi:C===1?kn:N%3===0?"#bc59fe":"#387cdf",k=(D,T)=>{let F=pi*N/I+D*(C===1?4.03:-2.94),L=.141+D*3.38+T;return[L*He(F),3.79+L*Ue(F)*.864,L*.37*Ue(2*F+D*4)]};for(let D=0;D<U;D++){let T=D/U,F=(D+1)/U,L=(N%4===0?.072:.034)*(1-.68*T);s.tri(k(T,L),k(T,-L),k(F,L),z),s.tri(k(F,L),k(T,-L),k(F,-L),z),D%9===0&&d(z,...k(T,.04),.044)}}h(C*4,3.79,1.16)}}else throw Error("Unknown visitor "+c);h();let M=s.finish(),A=M.material.clone();A.flatShading=!1;for(let[C,I]of S)M.geometry.attributes.normal.array.set(I,C);let b={value:0},E={value:0},P={value:0},O={value:0};return M.geometry.setAttribute("motion",new oe(u,3)),A.onBeforeCompile=C=>{Object.assign(C.uniforms,{stride:b,blink:E,gesture:P,clock:O,drift:{value:y},offset:{value:f}}),C.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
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
  `)},M.material=A,M.castShadow=!1,r.add(M),r.userData={stride:b,gesture:P,clock:O,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((c==="choir"?.79:c==="arch"?.89:1)*(.91+.047*(t%4))),r}var Qr=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,c,o,l,a,f])=>({name:i,stone:new Tt(t),fog:new Tt(e),sky:new Tt(n),glow:new Tt(s),dark:r,magic:c,play:o,red:l,mist:a,speed:f,power:Math.min(1,r+c)})),Ho=Qr[0],pd=["104","405","210","540","012","074","620","746","081","502","018","041"],Gg={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},yh=new Map;function Wg(i,t,e){if(e===0||i===t)return Qr[i];if(e===512)return Qr[t];let n=(i*10+t)*513+e;if(yh.has(n))return yh.get(n);let s=e/512,r=s*s*(3-2*s),c=Qr[i],o=Qr[t],l={name:r<.5?c.name:o.name};for(let a of["stone","fog","sky","glow"])l[a]=c[a].clone().lerp(o[a],r);for(let a of["dark","magic","play","red","mist","speed","power"])l[a]=c[a]+(o[a]-c[a])*r;return yh.set(n,l),l}function md(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=Gg[i.id]||pd[(i.id*7+Math.floor(i.id/5))%pd.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function xi(i,t,e){if(!i?.culture)return Ho;let{u:n,v:s,order:r}=i.zones??=md(i),c=t/i.w,o=e/i.h,l=o*n-c*s,a=c*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*c*o),f=Math.min(512,Math.round(Math.abs(a)*1100));return Wg(r[1],r[a>0?0:2],f)}function gd(i){if(!i.culture)return"";let{order:t}=i.zones??=md(i);return t.map(e=>Qr[e].name).join(" \xB7 ")}var ee=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-world.look")==="real"}catch{return!1}})(),_h={value:1},$n={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Sc=10,Ls=512;function vd(i,t){if(!ee)return{value:null};let e=new Uint8Array(Ls*Ls*4*Sc);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new zr(e,Ls,Ls,Sc);n.wrapS=n.wrapT=ui,n.magFilter=jn,n.minFilter=si,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=Ls,r.height=Ls*Sc;let c=r.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0),e.set(c.getImageData(0,0,Ls,Ls*Sc).data),n.needsUpdate=!0},s.src=i,{value:n}}var bh=vd("textures/surface.jpg",[128,128,128,255]),Mh=vd("textures/normal.jpg",[128,128,255,255]),to=`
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
`,Go=i=>{i.uniforms.surfaces=bh,i.uniforms.reliefs=Mh},xd={};function yd(i){if(i.mat!==void 0)return i.mat;i.getHSL(xd);let{h:t,s:e,l:n}=xd,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=$n.wood:t>.19&&t<.47&&e>.25&&n<.62?s=$n.leaf:e<.22&&n<.6?s=$n.rock:s=$n.sand,i.mat=s}var _d=i=>["loft","guild"].includes(i)?$n.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?$n.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?$n.wood:$n.sand;function Xg(){let i=Yn.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var qg=`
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
}`;function bd(i,t,e,n,s,r){Xg(),i.info.autoReset=!1;let c=new Es(1,1,Ci),o=new oi(1,1,{depthTexture:c}),l=new As,a=new Ts,f=new Kt,u=new we(new Vi(2,2),new dn({uniforms:{picture:{value:o.texture},zMap:{value:c},pixel:{value:f},dusk:n,night:s,other:r,cost:_h},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qg,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,l.add(u),()=>{let{width:h,height:d}=i.domElement;!h||!d||((o.width!==h||o.height!==d)&&(o.setSize(h,d),f.set(1/h,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,a))}}var Yg={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Li(i){if(i.alien)return Fo(i.alien);if(!i.paint){let t=Yg[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function zn(i,t,e,n,s,r,c,o,l=!1,a="house"){if(t.alien)return oh(i,t,e,n,s,r,c,o,l,a);let f=t.culture,u=xi(t,e,s),[h,d,p,x,g]=Li(t).map((W,V)=>{let $=new Tt(W);return V===4?$.lerp(u.glow,u.power*.88):$.lerp(u.stone,u.power*(V===1?.14:.42)).multiplyScalar(1-u.dark*.68)});ee&&(h.mat=_d(f),d.mat=$n.wood,p.mat=$n.tile);let m="#28253a",_=new Tt("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),S=(...W)=>W.includes(f),{sin:v,cos:w,PI:y}=Math,M=w(r),A=v(r),b=t.wet||S("malay"),E=S("arctic","ger"),P=b?2.35:t.cold?.75:.28,O=(W,V,$)=>[e+c*(W*M+$*A),n+c*(V+P),s+c*($*M-W*A)],C=(W,V,$,rt,X,et,nt,ot)=>i.part(W,V,...O($,rt,X),c*et,c*nt,c*ot,r),I=(...W)=>C("box",...W),U=(W,V,$,rt,X,et)=>C("cylinder",W,V,$,rt,X,et,X),N=(W,V,$,rt)=>i.bar(W,O(...V),O(...$),c*rt),z=(W,V,$,rt)=>i.tri(O(...V),O(...$),O(...rt),W),k=(W,V,$,rt,X)=>{z(W,V,$,rt),z(W,$,rt,X)},D=a==="shed"?1:f==="loft"?l?6:3+t.id%2:S("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||S("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,T=D*8+1,F=(W,V,$)=>C("roof",$,0,W+V*.32,0,V*1.38,V*.64,V*1.32),L=(W,V,$,rt=9,X=9)=>{for(let et of[-1,1])z(h,[-7,W,7*et],[7,W,7*et],[0,W+V,7*et]),k($,[rt*et,W,-X],[rt*et,W,X],[0,W+V,-X],[0,W+V,X]),o&&N(d,[rt*et,W,X],[0,W+V,X],.39);I(d,0,W+V,0,.75,.75,X*2+.4)},B=u.dark,R=u.magic,H=u.play,q=.5+.5*v(e*31+s*.37);if(o&&B>.08)for(let W of[-1,1]){let V=6.6*W,$=Math.min(13,T),rt=S("longhouse","arctic","hale")?10.2:8.1,X=B*(4+q*7);N(d,[V,0,rt],[V+W*B,$*.64,rt+.35],.36),N(d,[V+W*B,$*.64,rt+.35],[V-.9*W,$,rt],.32),N(d,[V-.9*W,$,rt],[V+2*W*B,$+X,rt+.6],.26),z(d,[V,$+X*.4,rt],[V+W*B,$+X*.62,rt],[V-W*3*B,$+X*1.13,rt]),B>.35&&(N(d,[V,$,rt],[V-W*1.8,$-2,rt+.43],.12),C("ball",_,V-W*1.8,$-2.5,rt+.43,.52*B,1.14*B,.52*B))}if(o&&R>.07){let W=S("longhouse","arctic","hale")?10.45:8.35;for(let V of[-1,1]){let $=6.4+R*(2+q*4);N(g,[V*3.5,.2,W],[V*3.5,6.4,W],.18),N(g,[V*3.5,6.4,W],[0,$,W],.19),H>.18&&C("ball",V===1?_:x,V*3.5,7,W,1.16*H,1.48*H,1.16*H)}C("ball",_,0,6.4+R*(2+q*4),W,.85*R,1.65*R,.85*R)}if(b){I(d,0,-.32,0,16,.72,15);for(let W of[-6,0,6])for(let V of[-6,6])I(d,W,-3,V,1,6,1);if(o)for(let W=0;W<4;W++)I(d,0,-.55*W-.32,7.7+W*.78,4.6,.62,.95)}else I(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let W of[-1,1])C("ball",h,5*W,3,0,4,7,8);C("ball",p,0,9,-1,11,5,10),I(m,0,4,-4,11,8,4),o&&(z(x,[-6,0,7],[0,9,4],[1,0,8]),N(d,[6,0,8],[0,10,4],.43),N(d,[-6,0,8],[0,10,4],.43),C("cone",_,3,1.1,6,1.2,2.6,1.2));return}if(E){if(f==="ger"){U(h,0,3.6,0,8,7.2),C("cone",p,0,10,0,8.6,6.5,8.6),U(d,0,13,0,1.9,1.1);for(let W of[1,6.4,7.1])U(W===6.4?x:d,0,W,0,8.15,.45);if(o)for(let W=0;W<12;W++)N(d,[7.9*v(W*y/6),7,7.9*w(W*y/6)],[0,13,0],.1)}else{if(C("round",p,0,.25,0,9.3,10,9.3),o)for(let W=1;W<5;W++)U(h,0,W*1.75,0,9.15*Math.sqrt(1-(W*.17)**2),.31);I(h,0,2.3,7,6.4,4.6,6),C("round",p,0,4,7,3.35,2.1,3.6)}I(d,0,2.8,f==="ger"?8:10,4.6,5.8,.6),I(f==="ger"?g:m,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){I(h,0,3,0,12,6,20);for(let W=0;W<8;W++){let V=($,rt)=>[6.3*w($*y/8),6+6*v($*y/8),rt];k(W%2?h:p,V(W,-10),V(W,10),V(W+1,-10),V(W+1,10));for(let $ of[-1,1])z(h,V(W,$*10),V(W+1,$*10),[0,6,$*10]);if(o)for(let $=-10;$<=10;$+=5)N(d,V(W,$),V(W+1,$),.18)}I(m,0,3,10,4,6,.5);return}if(f==="hale"){I("#494944",0,-.25,0,16,.84,15);for(let W of[-1,1])for(let V of[-6,0,6])U(d,6*W,4,V,.45,8);if(I(h,0,3,-6,13,6,1),L(6,10,p,10,10),o)for(let W=-9;W<=9;W+=2)for(let V of[-1,1])N(g,[0,16,W],[V*10,5.4,W],.16);return}I(h,0,T/2,0,15,T,14);let Z=t.wet?10.3:9;if(o){I(d,0,.72,0,15.45,1.44,14.44),I(t.cold?"#dee9f5":g,0,1.46,0,15.66,.22,14.67),I(d,0,T-.33,0,15.93,.49,14.83);for(let W=0;W<D;W++){let V=W*8+4;W&&I(d,0,V-4,0,15.4,.55,14.4);for(let $ of[-1,1]){let rt=S("loft","white")?4.35:S("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;I(d,$*4.65,V,7.11,rt+.6,4.45,.33),I(u.power>.35?_:t.dry?m:(W+t.id)%2?_:"#6fb5cf",$*4.65,V,7.34,rt,3.9,.19);let X=(lt,_t,dt)=>[$*lt,V+_t,dt],et=(lt,_t,dt,j,G,at)=>k(at,X(lt,j,_t),X(lt,G,_t),X(lt,j,dt),X(lt,G,dt)),nt=rt*.56;I(d,$*7.6,V,0,.4,4.5,rt+.5);let ot=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(et(7.83,-nt,nt,-1.94,1.94,m),et(7.85,-nt+.15,nt-.15,-1.45,1.81,ot),z(t.dry?"#825943":"#b4d9e2",X(7.88,1.8,-nt+.16),X(7.88,.16,-nt+.16),X(7.88,1.8,nt-.16)),et(7.91,-.093,.093,-1.93,1.92,d),et(7.91,-nt,nt,.45,.66,d),rt>2&&(I(t.cold?"#f2f4ff":g,$*7.84,V-2.15,0,1.21,.28,rt+1.31),I(d,$*7.81,V+2.28,0,.96,.43,rt+1.1)),W===0&&!t.cold&&!t.dry&&S("edo","han","guild","tudor","paraty","salon","colonial","roma")){I(d,$*8,V-2.51,0,1.26,.76,rt+.53);for(let lt=0;lt<6;lt++){let _t=(lt-2.5)*.56,dt=-1.97+v(e+lt)*.24;z(lt%2?"#418457":"#65ad42",X(8.2,-2.12,_t-.42),X(8.2,-2.15,_t+.41),X(8.65,dt+.59,_t)),z(lt%3?"#ff6277":"#ffc358",X(8.73,dt,_t-.29),X(8.73,dt+.37,_t+.24),X(8.73,dt-.24,_t+.17))}}I(d,$*4,V,-7.15,rt,4,.45),rt>2&&I(d,$*4.65,V,7.5,.25,4,.2),S("tudor","guild","edo","han","loft","rus","colonial","salon")&&I(d,$*7.2,V,7.12,.55,9,.62)}}I(d,0,3.1,7.12,4.7,6.4,.64),I(f==="swahili"?d:x,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&I(p,0,7.35,8.4,13,.45,3.3),t.cold&&(I(g,0,3,8.2,5,6.5,2.4),I(d,0,2.7,9.53,3.6,5.7,.3))}let K=(W,V=p,$=16)=>I(V,0,W,0,$,.91,$-.5),it=(W,V,$)=>{for(let rt=0;rt<V;rt++){let X=16-rt*12/V;I(rt%2?$:h,0,W+2+rt*4,0,X,4,X),K(W+4+rt*4,rt%2?g:d,X+.7)}};switch(f){case"nile":K(T,x),K(T+1,g,17);for(let W of[-1,1]){let V=W*6;I(h,V,T*.52,7.7,4,T+3,3),I(d,V,T+2,7.7,4.5,.7,3.5),l&&(U(g,V,T+6,7.7,.76,9),C("cone",g,V,T+11,7.7,1,2,1))}I(x,0,7,8,9,1,1),C("ball",g,0,8,8,.95,.95,.5);break;case"sumer":if(it(T,l?5:2,p),o)for(let W=-2;W<=2;W++)I(d,W*3,T-1,7.6,1,.9,1.45);break;case"babel":K(T,g),K(T-2,x),K(1,g);for(let W=-3;W<=3;W++)I(W%2?p:x,W*2,T+1,6,1.3,2,2);for(let W of[-1,1]){I(p,W*6,T/2+2,7.7,3,T+5,3);for(let V=3;V<T+4;V+=4)C("ball",g,W*6,V,9.24,1,.72,.24)}l&&it(T+2,3,x);break;case"hellas":case"roma":case"salon":K(T,g,18);for(let W of[-7,-3,3,7])U(g,W,T/2,9,.53,T),I(g,W,T-.65,9,1.65,1,1.65),U(g,W,.5,9,.89,.85);if(I(g,0,T,8,18,1.4,5),f==="hellas")L(T+1,4.2,p,9.6,10.4),z(g,[-9,T+1,10.3],[9,T+1,10.3],[0,T+5,10.3]),z(x,[-6,T+1.55,10.4],[6,T+1.55,10.4],[0,T+4.3,10.4]);else if(f==="roma"){if(F(T+1,10,p),o)for(let W of[-5,0,5])C("round",d,W,T-2.6,7.8,2,2.35,.52),C("round",g,W,T-2.9,8,1.53,2,.55);l&&C("round","#28857e",0,T+5,0,6,8,6)}else{I(p,0,T+2,0,14,4,13),F(T+4,8,p);for(let W of[-4,0,4])I(g,W,T+2,6.7,2.3,3,1);l&&C("round",x,0,T+8,0,4,5,4)}break;case"pueblo":K(T,h),I(h,-2,T+3,-2,10,7,10),I(d,-2,T+3,3.2,2.2,3.4,.3);for(let W=-3;W<=3;W++)U(p,W*2,T,7,.38,1.5);if(o){for(let W of[3,5])N(d,[W,0,10],[W,T+3,6.5],.23);for(let W=1;W<10;W++)I(d,4,W,10-W*.29,2.4,.25,.4)}break;case"sahel":K(T,h);for(let W of[-6,-2.5,2.5,6]){I(p,W,T/2,7.3,1.2,T+3,1.8),C("cone",h,W,T+2,7.3,1.15,3,1.15);for(let V=2;V<T;V+=3)I(d,W,V,8.5,.48,.46,2.4)}l&&C("cliff",p,0,T+6,0,4,13,4);break;case"swahili":case"stone":case"wind":K(T,h);for(let W of[-1,1])I(d,W*2.4,3.6,7.7,.7,7.3,.82);if(I(d,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let W of[-1,1])for(let V=1;V<=5;V++)C("ball",g,W*1.25,V,7.88,.14,.14,.17);I(d,0,T,8,16,.8,4);for(let W=-7;W<=7;W++)I(d,W,T+1,9.8,.28,2,.31)}else if(f==="wind"){I(h,3,T+6,0,6,13,5);for(let W=-1;W<=1;W++)I(m,3+1.6*W,T+8,2.6,.98,6,.32);I(d,3,T+12,0,7,1,6),C("round",p,-3,T,0,4,4,4)}else if(C("round",p,0,T,0,7,4.3,6),o)for(let W=1;W<T;W+=1.4)I("#c5ab87",0,W,0,15.08,.14,14.05);break;case"white":for(let W=0;W<=D;W++)I(h,0,W*8+.3,1,16,1,18),C("cylinder",h,5,W*8+.3,7,3.1,1,3.1),W<D&&I("#274b61",0,W*8+5,7.6,14,1.9,.3);I(h,-3,T+1,0,6,3,9);break;case"loft":if(K(T,d),K(T+.8,p,17),o)for(let W=0;W<D;W++){I(d,0,W*8+1,8.4,6,.36,2);for(let V of[-2.6,2.6])N(d,[V,W*8+1,9],[V,(W+1)*8+1,9],.17);N(d,[-2.6,W*8+1,9],[2.6,(W+1)*8+1,9],.25)}if(l||e%3>1){for(let W of[-1,1])for(let V of[-1,1])I(d,2.5*W,T+3,2.5*V,.6,6,.6);U("#995136",0,T+8,0,4,7);for(let W of[5,10])U(d,0,T+W,0,4.2,.44);C("cone",p,0,T+13,0,4.5,3,4.5)}else U(h,4,T+7,-4,1.4,16);break;case"han":case"edo":for(let W=0;W<(f==="han"?2:1)+(l?1:0);W++){let V=T+W*5,$=Z-W*1.4;W&&I(h,0,V-2,0,1.46*$,5,1.4*$),I(d,0,V,0,2*$,1,2*$),F(V+.4,$,p);for(let rt of[-1,1])for(let X of[-1,1])z(p,[rt*$,V,X*4],[rt*4,V,X*$],[rt*($+1),V+(f==="han"?4:2),X*($+1)]),o&&I(x,rt*.8*$,V-.65,X*.8*$,2,1.3,2)}if(o){for(let W of[-1,1])if(C("round",x,W*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let V=0;V<5;V++)I(d,W*(3.2+V*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":it(T,l?5:2,f==="khmer"?p:x);for(let W=-2;W<=2;W++)W&&I(d,W*3.2,T/2,7.6,1,T,1.3),o&&C("ball",g,W*2,T+2,7.3,.95,1.21,.82);C("round",g,0,T+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":L(T,f==="ranch"?4:6,p,9.5,Z),I(p,0,7.5,8.7,17,.68,4.7);for(let W of[-7,-3,3,7])I(f==="paraty"?d:g,W,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(I(d,5,T+3,-3,2.2,9,2.2),o)for(let W=1;W<9;W++)I(g,0,W,-7.05,15,.12,.14)}else if(f==="paraty"){for(let W of[-1,1])for(let V of[-1,1])I(x,4.65*W+V*1.98,4,7.54,1.1,4.2,.48);K(T,d)}else I(g,-5,T+3,-3,2.4,11,2.4);break;case"andean":L(T,9,p,9.3,Z);for(let W=1;W<9;W+=1.8)I(d,0,W,0,15.2,.14,14.15);for(let W of[-1,1])N(d,[2.35*W,0,8.15],[1.58*W,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":L(T,f==="oar"?5:10,p,10,10);for(let W of[-1,1])N(d,[W*9,T,10],[-W*2,T+(f==="oar"?7:13),10],.44),f==="fjord"&&C("cylinder",x,W*4,5,8,1.8,.6,1.8),f==="oar"&&N(g,[W*7,1,8],[W*4,T+4,9],.32),f==="malay"&&z(x,[W*8,T,10],[0,T+10,10],[W*5,T+9,10]);break;case"rus":if(L(T,10,p),o)for(let W=1;W<T;W+=1.3)I(d,0,W,0,15.5,.38,14.2);l&&(U(g,0,T+10,0,3.4,8),C("round",x,0,T+15,0,5,5,5),C("cone",x,0,T+20,0,4,8,4),U(g,0,T+24,0,.26,5));break;case"tudor":case"guild":L(T,11,p);for(let W of[-1,1])N(d,[7*W,T,7.5],[0,T+9,7.5],.35);if(f==="tudor"){for(let W=-2;W<=2;W++)I(d,2.1*W,T+2,7.4,.55,5,.61);for(let W of[-1,1])N(d,[7*W,8,7.8],[2*W,T,7.8],.34)}else l&&(U(d,0,T+10,0,3,9),C("cone",p,0,T+21,0,4,14,4));break}}var{cos:Ie,sin:ge,PI:Ge,hypot:ex}=Math,fs="#67412e",Ke="#fff0bd",gn="#efb64d",Ui="#292336",Tc=["#f04b31","#ffba25","#92bf43","#9e5585"],Ec=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function ai(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function wd(i,t,e,n,s,r){let[,c,o,l]=Li(t),f=xi(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let h of[-1,1]){let d=e+u*10.7,p=n+h*13.6,x=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let g=(w,y,M)=>[d+u*w,x+y,p+M],m=(w,y,M,A,b,...E)=>i.part(w,y,...g(M,A,b),...E),_=(w,...y)=>m("box",w,...y);if(t.alien){m("cylinder",c,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let w=-1;w<=1;w++){let y=w?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",w?o:f,0,y,w*1.45,.78,w?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let S=(t.id+3*u+h+8)%5,v=u===h?l:Ec[S];if(r&&u!==h){for(let w of[-1,1]){m("cliff",c,0,1,w*1.34,1,2.5,1);for(let y of[.35,1.73])m("cylinder",Ui,0,y,w*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let w of[-1,1])i.bar(c,g(-2,0,w*3.6),g(-2,5.8,w*3.6),.15),i.bar(c,g(2,0,w*3.6),g(2,7.3,w*3.6),.17),i.bar(fs,g(-2,5.8,w*3.6),g(2,7.3,w*3.6),.15);for(let w=0;w<8;w++){let y=w-4,M=w%2?Ke:v;ai(i,g(-2.4,5.7,y),g(2.45,7.51,y),g(2.45,7.51,y+1),g(-2.4,5.7,y+1),M),i.tri(g(-2.4,5.7,y),g(-2.4,5.7,y+1),g(-2.4,5,y+.5),M)}_(c,-.9,.92,0,2.3,2,7);for(let w of[.32,1.91])_(gn,-2.11,w,0,.15,.12,7.1);for(let w=-1;w<=1;w++){_("#b07642",-1,2.1,w*2.23,2,.42,2.11);let y=Tc[(S+w+1)%4];for(let M=0;M<5;M++)m("ball",y,-1+.49*Ie(M*1.57),M===4?2.99:2.53,w*2.23+.5*ge(M*1.57),.41,.39,.4)}m("ball",f,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let h of[-1,1]){let d=e+u*11.5,p=n+h*47,x=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",c,d,x+1,p,1.8,2.4,1.8),i.part("cylinder",gn,d,x+2,p,1.61,.15,1.61),r||(i.bar(c,[d,x+1,p],[d,x+9,p],.21),i.part("round",f,d,x+9,p,.81,1.3,.81),i.part("roof",o,d,x+10.4,p,1.41,1,1.41));for(let g=0;g<9;g++){let m=g*2.4,_=d+Ie(m)*1.38,S=p+ge(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",_,x+2.4,S,.89,.78,.89),i.part("ball",g%2?Ke:Tc[t.id%4],_,x+3.15,S,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function Sd(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let a of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(t,s+a,r+f)>-4)return!1;let c=Ec[(t.id+n+1)%5],o=(a,f,u)=>[a+s,f,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let a=1;a<l.length;a++){let f=(u,h,d)=>{let[p,x,g]=l[u];return o(x*h*(.73+.27*d),-1.3+d*(g+1.3),p)};for(let u of[-1,1]){for(let h=0;h<4;h++)ai(i,f(a,u,h/4),f(a-1,u,h/4),f(a-1,u,(h+1)/4),f(a,u,(h+1)/4),[fs,c,Ke,c][h]);i.bar(gn,f(a,u,1),f(a-1,u,1),.14)}ai(i,f(a,1,1),f(a,-1,1),f(a-1,-1,1),f(a-1,1,1),"#bf8749")}i.bar(fs,o(0,1,0),o(0,19,0),.26),i.bar(fs,o(0,4,-8),o(0,4,7),.17);for(let a of[-1,1]){i.bar(Ui,o(0,17,0),o(0,3.3,a*9),.069);for(let f=0;f<6;f++){let u=(h,d)=>o(n*ge(h*Ge/6)*1.14,4+h*2.08,a*(.3+d*(6-h)));ai(i,u(f,0),u(f,1),u(f+1,1),u(f+1,0),f===3||a<0&&f===1?c:Ke)}i.bar(fs,o(0,2.8,a*7),o(-n*7.2,2.5,a*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),c),!0}var Md={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},jg={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function eo(i){return i.alien?i.culture:Object.keys(Md).find(t=>Md[t].includes(i.id))||"human"}function Td(i){return i.alien?i.tradition:jg[eo(i)]||""}var Zg=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],wh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function Sh(i,t,e,n,s,r,c="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=wh[r?.kind]||wh.town,a=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],f=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!f&&a!=="watch",h=s?2:a==="envoy"?3:a==="scholar"||a==="watch"?2:a==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),x=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),g=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[_,S,v,w,y]=Li(e),M=c==="ultra",A=c==="lite",b=n==="centaur",E=n==="reef",P=n==="dwarf",O=n==="giant",C=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,I=Zg[C][(t+e.id)%6],U=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),N=Ec[(t+e.id)%5],z=["#713321","#b36b32","#e4c5a7"][t%3];if(i.paintedPeople&&!b){let Y=s?!!(s.style%2):(t+e.id)%2===0,Q=f?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return gh({hero:!1,i:t,seed:o,job:a,elder:f,youth:u,kind:n,guest:s,rank:h,east:d,draped:p,tailored:x,rain:g,rugged:m,rich:M,plain:A,b:e,base:_,leather:S,tile:v,local:w,edge:y,skin:I,hair:Q,coat:N,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:Y,quality:c}).group}let k=new re,D=new i,T=n==="broad"?1.62:n==="slender"?.68:P?1.25:b||s?1:a==="porter"?1.26:a==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],F=n==="stride"?4.9:P?1.29:b?2.65:1.8,L=F-1.8+(b?.65:0),B=n==="reach"?2.98:1.4,R=(Y,Q,ct,ut,bt,Lt,jt,At)=>{if(Y==="ball"&&bt>.5&&Lt<.34&&At<.17){let Bt=Ht=>[ct+Lt*Ie(Ht),ut+L+jt*ge(Ht),bt];for(let Ht=0;Ht<6;Ht++)D.tri([ct,ut+L,bt+At],Bt(Ht*Ge/3),Bt((Ht+1)*Ge/3),Q)}else D.part(Y,Q,ct,ut+L,bt,Lt,jt,At)},H=(Y,Q,ct,ut,bt=ut)=>{let Lt=[Q[0]+ut,Q[1],Q[2]],jt=[ct[0]+bt,ct[1],ct[2]];for(let At=1;At<=6;At++){let Bt=ut*Ie(At*Ge/3),Ht=ut*ge(At*Ge/3),Ot=[Q[0]+Bt,Q[1],Q[2]+Ht],de=[ct[0]+Bt*bt/ut,ct[1],ct[2]+Ht*bt/ut];D.tri(Lt,Ot,jt,Y),D.tri(jt,Ot,de,Y),Lt=Ot,jt=de}},q=s?.coat||(a==="watch"?v:a==="envoy"?w:[w,Ec[o%5],v,_,"#287780","#754875","#ca4149"][(o+3*t)%7]),Z=a==="porter"?S:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],K=E?"#205167":U,it=h>=2?y:a==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],W=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",V=(Y,Q=8)=>{for(let ct=1;ct<Y.length;ct++){let ut=([Bt,Ht,Ot,,de=0],Ye)=>[Ht*ge(Ye),Bt+L,de+Ot*Ie(Ye)],bt=Y[ct-1],Lt=Y[ct],jt=ut(bt,0),At=ut(Lt,0);for(let Bt=1;Bt<=Q;Bt++){let Ht=2*Ge*Bt/Q,Ot=ut(bt,Ht),de=ut(Lt,Ht);D.tri(jt,Ot,At,bt[3]),D.tri(Ot,de,At,bt[3]),jt=Ot,At=de}}},$=(Y,Q,ct,ut)=>D.tri([Q[0],Q[1]+L,Q[2]],[ct[0],ct[1]+L,ct[2]],[ut[0],ut[1]+L,ut[2]],Y),rt=!P&&!b&&!O&&n!=="moss",X=u?.715:rt?.596:b?.69:P?.87:.74,et=n==="stride"?1.11:rt?1.55:b?1:P?1.08:1.32,nt=rt?u?.75:.81:b?.92:.96,ot=Y=>Y<F?Y*et:F*et+(Y-F),lt=s?s.style%7:(o+3*t)%7,_t=!P&&!b&&!u&&(p||h===3||lt===1||lt===5||m&&t%2),dt=b?2.1:P?1.65:_t?.66:e.cold?1.29:1.5,j=T*(_t?1.21:t%3===1?1.09:.94);V([[dt,j,.79*T,Z],[dt+.11,j,.8*T,it],[dt+.19,.98*j,.79*T,q],[2.05,.85*T,.67*T,q],[2.22,.75*T,.59*T,Z],[2.5,.71*T,.57*T,q],[2.74,.7*T,.56*T,q],[3.23,.93*T,.71*T,q],[3.58,.74*T,.5*T,Ke],[3.84,.26,.27]]),n==="broad"&&R("round",q,0,2.88,0,1.54,.91,1.2),R("ball",gn,0,2.36,.69*T,.21,.17,.12);for(let Y=0;Y<8;Y++){let Q=(ct,ut,bt)=>[j*bt*ge(Ge*ct/4),dt+ut,.83*T*bt*Ie(Ge*ct/4)];$(Y%2?it:Ke,Q(Y,.18,1.01),Q(Y+1,.18,1.01),Q(Y+.5,_t?.51:.31,.946))}if(lt===3||_t||d)for(let Y of[-1,1])$(Z,[Y*.62*T,3.57,.57*T],[Y*.26*T,3.44,.75*T],[-Y*.48*T,2.29,.66*T]),$(it,[Y*.77*T,2.51,.09*T],[Y*.73*T,2.21,.31*T],[0,2.35,.81*T]);R("ball",e.cold?Ke:Z,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let Y of[-1,1])$(it,[Y*.87*T,3.58,.4],[Y*.44*T,3.67,.72],[0,3.13,.78*T]),$(Ke,[Y*.44*T,3.67,.72],[0,3.55,.79],[0,3.13,.78*T]),$(it,[0,3.22,.79*T],[Y*.25,2.77,.77*T],[Y*.07,2.87,.8*T]);if(R("ball",gn,0,3.2,.84*T,.17,.17,.12),s||g||h>=2||lt===4)for(let Y of[-1,1]){let Q=(ct,ut)=>[Y*(.045+ct*(.86+ut*.44))*T,3.52+L-ut*(s?2.28:1.81)+ct*ut*.32,(-.69-.55*ut+.44*ct*ct+.08*Ie(ct*12))*T];for(let ct=0;ct<6;ct++){let ut=ct/6,bt=(ct+1)/6;ai(D,Q(ut,0),Q(bt,0),Q(bt,.9),Q(ut,.9),ct%3?q:Z),ai(D,Q(ut,.9),Q(bt,.9),Q(bt,1),Q(ut,1),it),D.tri(Q(ut,.91),Q(bt,.91),Q((ut+bt)/2,.74),gn)}}if(a==="artisan"||a==="gardener"){let Y=a==="gardener"?"#fff1bd":S;for(let Q of[-1,1]){let ct=(ut,bt,Lt)=>[Q*ut*T,bt+L,Lt*T];ai(D,ct(0,2.29,.81),ct(.51,2.29,.64),ct(.73,dt+.08,.71),ct(0,dt+.08,.95),Y),ai(D,ct(0,2.96,.81),ct(.3,3.06,.78),ct(.45,2.45,.64),ct(0,2.45,.82),Y),D.tri(ct(0,2.09,.89),ct(.5,2.08,.79),ct(.25,1.79,.88),Z)}}else if(h>=2)for(let Y of[-1,1]){R("ball",a==="watch"?"#465677":it,Y*.89*T,3.48,0,.56,.34,.57);for(let Q=-2;Q<=2;Q++){let ct=(ut,bt)=>[Y*(.88*T+.58*Ie(ut)),bt,.62*ge(ut)];$(gn,ct(Q*.49-.26,3.53),ct(Q*.49+.26,3.53),ct(Q*.49,3.05+.08*Ie(Q*3)))}}else if(!s){let Y=a==="porter",Q=T*(g?1.21:.92);R("box",S,0,2.76,-Q,Y?1.47:1.16,Y?1.56:.83,.67),R("box",it,0,2.96,-Q-.34,Y?1.48:1.19,.19,.065),R("ball",gn,0,2.93,-Q-.41,.14,.16,.072),Y&&D.bar(Ke,[-.89,3.61+L,-Q],[.89,3.61+L,-Q],.22)}if(d||p||h===3){let Y=.84*T;for(let Q of[-1,1]){let ct=(ut,bt)=>[Q*Y*(.24+.24*ut+.29*bt),2.48+L-bt*(_t?1.65:1.12),T*(.76+.19*bt-.11*ut)];ai(D,ct(0,0),ct(1,0),ct(1,.87),ct(0,.97),Z),ai(D,ct(0,.97),ct(1,.87),ct(1,.91),ct(0,1),it)}}if(M||h===3)for(let Y=0;Y<7;Y++){let Q=(Y-3)*.34;R("ball",Y%2?y:gn,.91*T*ge(Q),3.26-.17*Ie(Q),.83*T*Ie(Q),.068,.097,.068)}V([[3.55,.33,.31,I],[4.04,.29,.29,I]]);let G=D.p.length,at=f?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];V([[3.77,.08,.21,I,.43],[3.94,.49,.54,I,.27],[4.18,.76,.78,I,.126],[4.4,.91,.86,I,.096],[4.74,1,.94,I,.045],[5.16,.94,.88,I],[5.6,.28,.22]],16),V([[3.92,.55,.28,K,-.52],[4.71,1.08,.84,K,-.32],[5.32,1.15,1.07,K,-.13],[5.81,.82,.76,K,-.13],[6.03,0,0,K,-.13]],10);let xt=(Y,Q,ct,ut,bt,Lt,jt)=>{let At=[Y-jt,Q,ct],Bt=[Y+jt,Q,ct],Ht=[Y+.31*ut,Q+bt*.34,ct+Lt*.34+(ct>0?.15:-.15)],Ot=[Y+ut,Q+bt,ct+Lt];$(K,At,Ht,Ot),$(K,Bt,Ot,Ht),$(K,At,Bt,Ht),$(at,At,[Ht[0],Ht[1]+.09,Ht[2]],Ht)};for(let Y=-3;Y<=3;Y++){let Q=.295*Y,ct=-1.22+Q*Q*.6;xt(Q,5.29,ct,lt===2?.43:.2*ge(Y),lt===2?-1.94+.6*Math.abs(Q):-1.03+.18*ge(t+Y),-.16,.26)}if(lt===1||lt===4)for(let Y of lt===1?[1,-1]:[1]){R("ball",K,Y*.93,5.26,-.66,.51,.56,.52),R("ball",it,Y*.96,4.99,-.76,.46,.19,.45);for(let Q=-1;Q<=1;Q++)xt(Y*.99+Q*.19,4.99,-.82,Y*(.38+Q*.16),-1.71+.35*Q,-.38,.33)}let yt=u?.125:a==="watch"?-.052:[.012,.083,.057,.101][o%4],pt=u||o%3===1,It=D.p.length;for(let Y of[-1,1]){let Q=(ut,bt,Lt=0)=>[Y*ut,4.53+(bt-4.53)*(pt?1.18:f?.68:.91)+L,1.004-.5*ut*ut+Lt],ct=a==="watch"?.088:(lt%3-1)*.065;for(let ut=0;ut<6;ut++){let bt=(jt,At)=>Q(.115+jt*.092,4.53+ct*jt/6+At*.159*ge(Ge*jt/6),.019);ai(D,bt(ut,-1),bt(ut+1,-1),bt(ut+1,1),bt(ut,1),"#fff9ed");let Lt=jt=>Q(.115+jt*.092,4.558+ct*jt/6+.19*ge(Ge*jt/6),.049);ai(D,Lt(ut),Lt(ut+1),bt(ut+1,1),bt(ut,1),Ui)}D.tri(Q(.54,4.66,.06),Q(.75,4.639+ct,.04),Q(.65,4.52+ct,.04),Ui);for(let[ut,bt,Lt,jt,At]of[[Ui,4.53,.148,.178,.059],[W,4.51,.122,.139,.083],[Ui,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Bt=ut==="#ffffff"?.36-Y*.052:.36,Ht=Ot=>Q(Bt+Lt*Ie(Ot*Ge/4),bt+jt*ge(Ot*Ge/4),At);for(let Ot=0;Ot<8;Ot++)D.tri(Q(Bt,bt,At+.008),Ht(Ot),Ht(Ot+1),ut)}}let St=D.p.length;$(I,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),$("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let Y of[-1,1])if($("#762e46",[Y*.216,4.105+yt,.928],[0,4.11,.945],[0,4.092-.33*yt,.947]),f){$("#824545",[Y*.6,4.38,.827],[Y*.81,4.42,.659],[Y*.57,4.347,.842]);for(let Q=0;Q<3;Q++)xt(Y*(.19+.152*Q),4.098,.924-Q*.085,Y*.12,-.64+Q*.14,-.16,.201)}else if(pt)for(let Q=0;Q<3;Q++)R("ball","#ba604b",Y*(.32+Q*.083),4.31+.027*ge(Q*2),.934-.037*Q,.029,.024,.018);if(lt===5||lt===6||lt===3)for(let Y=-4;Y<=4;Y++){let Q=Y*.348,ct=Y%2?.3:-.28,ut=(bt,Lt)=>[ge(Q+bt)*(1.13+.19*Lt)+.31*ge(Lt*4+ct)*Lt,5.41-Lt*(lt===3?2.47:3.37)+Lt*ct,-Ie(Q+bt)*(1.17+.87*Lt)-.3*Lt];for(let bt=0;bt<4;bt++){let Lt=bt*.25,jt=Lt+.25;for(let At of[-1,1])ai(D,ut(0,Lt),ut(At*.24*(1-Lt*Lt),Lt),ut(At*.24*(1-jt*jt),jt),ut(0,jt),At===1&&bt===1?at:K)}}for(let Y of[-1,1]){if(R("ball",I,Y*.96,4.44,0,.17,.26,.16),lt%2===0&&R("ball",gn,Y*.995,4.24,.12,.083,.16,.092),$(K,[Y*.14,4.87,.994],[Y*.6,4.98-.055*(lt%3),.835],[Y*.32,4.955,.967]),R("ball",C===1?"#9d5257":"#e98c82",Y*.61,4.275,.73,.132,.064,.053),$(K,[Y*.66,5.36,.65],[Y*1.063,5.12,.27],[Y*.865,4.24,.59]),$(K,[Y*.66,5.36,.65],[Y*.865,4.24,.59],[Y*.73,4.81,.76]),E){for(let Q=0;Q<3;Q++){let ct=4.23+L+Q*.26;D.tri([Y*.69,ct,.17],[Y*1.64,ct+.29+Q*.21,-.36],[Y*.71,ct+.39,0],"#ff945b"),R("ball",Ke,Y*.57,4.36+Q*.12,.64,.057,.042,.047)}R("ball",gn,Y*.84,4.09,0,.13,.23,.13),D.tri([0,2+L,-2.1],[Y*1.05,2.4+L,-3.18],[0,2.06+L,-2.93],I)}(O||P||b)&&R("ball",gn,Y*.89,3.55,0,.42,.29,.51)}if(!P&&!O){yt>.08&&$("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let Y=-2;Y<=2;Y++){let Q=Y*.345;xt(Q,5.46,1.017-Q*Q*.57,lt===2?.255:-.16+.04*Y,-.53+.14*Ie(Y+lt),.066,.29)}}if(n==="plume"){for(let Y of[-1,1])for(let Q=0;Q<5;Q++){let ct=Y*(1.4+Q*.35),ut=4.6-Q*.44;D.bar(Q%2?Ke:"#8acce9",[Y*.44,3.21,-.63],[ct,ut,-1.73],.26),D.tri([Y*.44,3.21,-.63],[ct,ut,-1.73],[ct+Y*.23,ut+.79,-1.98],Ke)}R("cylinder",gn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let Y of[-1,1]){D.bar(fs,[Y*.49,5,0],[Y*.91,6.92,-.14],.14),D.bar(fs,[Y*.75,6.09,0],[Y*1.54,6.45,0],.11);for(let[Q,ct]of[[.91,6.92],[1.54,6.45],[.48,5.93]])R("round",e.cold?Ke:"#80bf53",Y*Q,ct,0,.43,.34,.41);R("ball","#fec451",Y*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let Y=-2;Y<=2;Y++)R("cone",Y%2?"#55f1ed":"#c38bff",Y*.38,5.86-.17*Math.abs(Y),0,.34,2.1-.3*Math.abs(Y),.34);for(let Y of[-1,1])R("cliff","#6386b6",Y*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){R("round",Ke,0,5.38,0,1.77,.31,1.61),R("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let Y=0;Y<8;Y++)R("ball",Ke,1.37*ge(Y*.785),6.16,1.22*Ie(Y*.785),.24,.17,.24)}else if(E)R("cone","#ed6345",0,5.65,0,.43,1.37,.65),R("ball",I,0,2.16,-1.38,.49,.51,1.37);else if(O||P)if(R("round",U,0,3.99,.66,.79,.62,.47),R("ball",I,0,4.26,.97,.23,.17,.19),R("cliff",P?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),R("cylinder",gn,0,5.17,0,1.12,.15,1.08),O)for(let Y of[-1,1])R("cone",Ke,Y*.85,5.83,0,.24,1.26,.24);else R("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)R("round",q,0,5.56,-.13,1.14,.72,1.05),R("ball",Ke,0,6.22,-.13,.32,.35,.31),R("cylinder",Ke,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(g||t%2)||a==="gardener")){V([[5.14,1.02,1.01,Z],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let Y=0;Y<12;Y++){let Q=Y*Ge/6;$(S,[0,6.24,0],[2.03*ge(Q),5.08,2.03*Ie(Q)],[2.03*ge(Q+.055),5.08,2.03*Ie(Q+.055)])}}else if(!s&&(p||e.dry)){V([[5.08,1.11,1.09,w],[5.26,1.31,1.26,Ke],[5.61,1.36,1.29,_],[6.01,1.04,1.05,Ke],[6.31,0,0]],10),R("ball",y,0,5.41,1.29,.24,.27,.097);for(let Y of[-1,1])$(_,[Y*.71,5.52,-.94],[Y*1.27,5.6,-.36],[Y*1.41,3.34,-1.64])}else!s&&x?V([[5.19,1.57,1.53,Z],[5.34,1.58,1.56,Ui],[5.36,1.18,1.16,it],[5.62,1.17,1.16,Z],[h>1?6.99:6.22,1.19,1.18,Z],[h>1?7:6.23,0,0]],10):!s&&d?(R("round",K,.03,6.22,-.41,.61,.69,.66),R("cliff",it,0,5.94,-.41,.56,.26,.6),D.bar(gn,[-1.25,5.73+L,-.49],[1.36,6.26+L,-.43],.066),R("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(R("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),R("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),R("cylinder",q,0,5.41,0,1.18,.16,1.18));if(!s&&(h>=2||M)&&!O&&!P){let Y=o%2?1:-1;for(let Q=0;Q<3;Q++){let ct=Y*(.96+Q*.18),ut=5.36-Q*.25;R("ball",Q===1?gn:it,ct,ut,.77,.21,.21,.19),$(it,[ct-.2,ut,.83],[ct+.19,ut,.82],[ct+Y*(.79+.26*Q),ut+1.69-Q*.27,.1])}}if(s){let Y=s.style%4;for(let Q=-Y-1;Q<=Y+1;Q++){let ct=Q*.33,ut=.21,bt=(jt,At)=>[ge(ct+jt)*(1.15+At*.18),5.33+L+At,Ie(ct+jt)*(1.14+At*.24)],Lt=bt(.18,.68+.28*Ie(Q*2)+.14*Y);D.tri(bt(-ut,0),Lt,bt(0,.23),gn),D.tri(bt(0,.23),Lt,bt(ut,0),q)}R("round",it,0,5.48,1.25,.14,.21,.085)}let Nt=D.p.length,Qt=Nt;b&&(D.part("round",z,0,2.78,-1.46,1.06,1.08,2.43),D.part("ball",z,0,2.79,-3,1.04,1.14,1.2),D.part("cliff",N,0,3.25,-1.58,1.16,1,1.18),D.part("cylinder",gn,0,3.49,-1.58,1.17,.12,1.18),D.bar(U,[0,3.06,-3.66],[0,1.23,-4.78],.38));let wt=Array(D.p.length).fill(0);for(let Y=It;Y<St;Y+=3)wt[Y]=3,wt[Y+1]=4.54+L;function Ft(Y,Q,ct){for(;wt.length<D.p.length;)wt.push(Y,Q,ct)}for(let Y of[-1,1]){for(let At of b?[0,-3]:[0]){let Bt=Y*(b?.64:.4*T),Ht=b?z:Ui,Ot=[Bt,F*.53,At+.074];H(Ht,[Bt,F,At],Ot,b?.35:.323,b?.24:.216),H(Ht,Ot,[Bt,.31,At],b?.24:.218,.18),b||(H(fs,[Bt,.2,At],[Bt,.79,At],.21,.266),D.part("ball",it,Bt,.79,At,.283,.082,.286)),b?D.part("ball",Ui,Bt,.24,At+.1,.36,.28,.52):ud(D,Bt,At,Ui,fs,it),b&&D.part("ball",Ke,Bt,.68,At,.3,.32,.32),Ft(At?-Y:Y,F,At)}let Q=-Y*T,ct=3.57+L,ut=B*(rt?1.34:1.14),bt=[Q*1.16,ct-ut*.55,-.075],Lt=[Q*1.21,ct-ut,.19];D.part("ball",q,Q*.84,ct-.24,0,.36,.39,.345),H(q,[Q*.82,ct-.16,0],bt,.336,.224),H(Z,bt,[Q*1.17,ct-ut*.65,.012],.266,.267),H(it,[Q*1.17,ct-ut*.65,.012],[Q*1.177,ct-ut*.7,.04],.27,.274),H(e.cold?q:I,[Q*1.17,ct-ut*.68,.02],Lt,.206,.128);let jt=e.cold?Z:I;if(D.part("round",jt,...Lt,.165,.209,.19),!A){let[At,Bt,Ht]=Lt;H(it,[At,Bt+.19,Ht-.036],[At,Bt+.26,Ht-.061],.17,.18);for(let Ot=0;Ot<4;Ot++){let de=Ht-.111+.075*Ot;H(jt,[At,Bt-.09,de],[At+Y*.068,Bt-.288+.027*Math.abs(Ot-1),de+.027],.056,.04)}}if(D.part("ball",jt,Lt[0]+Y*.112,Lt[1]-.024,.31,.088,.123,.105),!A&&Y===1&&!s){let[At,Bt,Ht]=Lt;if(a==="neighbor")D.part("ball",Tc[(t+e.id)%4],At,Bt-.18,Ht+.16,.22,.23,.22),D.tri([At,Bt-.32,Ht+.19],[At+.32,Bt-.34,Ht+.21],[At+.21,Bt-.51,Ht+.18],"#8bb649");else if(a==="watch"||a==="scholar")D.bar(S,[At,Bt-.94,Ht],[At,Bt+1.42,Ht],.057),D.part("ball",a==="watch"?"#ffcd62":w,At,Bt+1.54,Ht,.24,.42,.24),D.part("cone",Z,At,Bt+1.98,Ht,.31,.33,.31);else if(a==="gardener"||a==="trader"){D.part("cliff","#b4703d",At,Bt-.42,Ht+.38,.47,.58,.44);for(let Ot=0;Ot<3;Ot++)D.part("ball",Tc[(Ot+t)%4],At+Ie(Ot*2)*.24,Bt-.12,Ht+.38+ge(Ot*2)*.24,.18,.19,.18)}else a==="artisan"&&D.part("box",Ui,At,Bt-.21,Ht+.27,.26,.26,.63)}Ft(2*Y,ct,0)}let zt=3.77+L;for(let Y=0;Y<D.p.length;Y+=3){let Q=Y>=G&&Y<Nt;if(b&&Y>=Qt&&!wt[Y])continue;let ct=Q?X:nt;D.p[Y]*=ct,D.p[Y+2]*=ct,D.p[Y+1]=Q?ot(zt)+.09+(D.p[Y+1]-zt)*X:ot(D.p[Y+1]),wt[Y]&&(wt[Y+1]=Q?ot(zt)+.09+(wt[Y+1]-zt)*X:ot(wt[Y+1]),wt[Y+2]*=ct)}let Gt=D.finish(),Dt=Gt.material.clone(),Vt={value:0},Mt={value:0},Pt={value:0};Gt.geometry.setAttribute("hinge",new oe(wt,3));let st=Dt.onBeforeCompile;Dt.onBeforeCompile=Y=>{st?.call(Dt,Y),Y.uniforms.stride=Vt,Y.uniforms.blink=Mt,Y.uniforms.wave=Pt,Y.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+Y.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Gt.material=Dt,Gt.castShadow=!1,k.add(Gt),k.userData.stride=Vt,k.userData.blink=Mt,k.userData.trade=a,k.userData.gesture=Pt;let Et=s?.88+.048*(t%4):u?.754:f?.89:.927+.038*(o%5);return k.scale.setScalar(Et*(O?2.13:P?.69:b?1.18:1)),k}function Jg(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(eo(i)==="giant"?.5:1)))}function Ed(i,t,e,n="balanced"){let s=[],r,c,o;return(l,a,f,u,h=n,d)=>{let p,x=1/0;if(a)for(let y of a.districts){if(!wh[y.kind])continue;let M=f-a.x-y.x,A=u-a.y-y.z,b=y.kind==="capital"?255:174,E=(M*M+A*A)/(b*b);if(E>=1)continue;let P=E*(y===r?.81:1);P<x&&(x=P,p=y)}if(!p){for(let y of s)y.visible=!1;return}if(r!==p||o!==h){for(let y of s)i.remove(y),y.children[0].geometry.dispose(),y.children[0].material.dispose();r=p,o=h,c=eo(a)==="giant",s=[]}let g=p.kind==="ward",m=p.kind==="farm",_=p.kind==="capital",S=Jg(a,p),v=Ie(l*Ge/180),w=h==="lite"?Math.max(3,Math.ceil(S*.64)):S;for(;s.length<w;){let y=a.alien?dd(t,s.length,a,h):Sh(t,s.length,a,eo(a),null,p,h);a.alien&&F1(y.children[0],a.alien),s.push(y),i.add(y)}for(let y=0;y<w;y++){let M=s[y],A=M.userData,b=A.trade;if(M.visible=y<2||b==="watch"||v>-.12-.085*((y+a.id)%7),!M.visible)continue;let E=b==="neighbor",P=p.kind==="town"&&y>=2&&(b==="trader"||b==="gardener"||b==="artisan"),O=g?p.end/2-3:E?28:m?44:_?94:P?9+Math.floor(y/2)*1.92:y<2?45:y<6?49:p.kind==="port"?48+y*.72:51+Math.floor(y/2)*1.67,C=!E&&(_?y%3!==0:!m&&!g&&!P&&y%2),I=O*Ge/4.1,U=E?8:P?7.5:b==="watch"?1.8:3.7,N=((E?2:y)*2.4+1.02+Ge/2)/Ge,z=l+N*I+Math.floor(N)*U,k=Math.floor(z/(I+U)),D=z-k*(I+U),T=k*Ge-Ge/2+Math.min(1,D/I)*Ge,F=Math.max(0,Math.min(1,(D-I)*3,(I+U-D)*3)),L=E?(y===2?-1:1)*(c?3.15:2.46):P?(y%2?1:-1)*(5.33+.42*F):(c?3:4)*Ie(T),B=O*ge(T);if(p.kind==="town"&&y>0)for(let V=0;V<y;V++){if(!s[V].visible)continue;let $=s[V].position,rt=$.x-a.x-p.x,X=$.z-a.y-p.z,et=B-(C?rt:X),nt=L-(C?X:rt);if(et*et+nt*nt<3.24){let ot=Math.abs(L)>4.5?-Math.sign(L):nt>=0?1:-1;L=Math.max(-5.8,Math.min(5.8,L+ot*(1.8-Math.sqrt(et*et+nt*nt))))}}let R=p.x+(C?B:L),H=p.z+(C?L:B);g&&([R,H]=p.point(O+6+B,L)),_&&(C?H+=y%3===1?-24:104:H+=43),m&&(H+=21);let q=a.alien&&y===0&&p.kind==="town";q&&(R=p.x,H=p.z+45);let Z=q?0:ge(5.2*l/M.scale.x+y)*(.11+.37*Math.abs(Ie(T)))*(1-F),K=C?Math.atan2(O*Ie(T),-4*ge(T)):Math.atan2(-4*ge(T),O*Ie(T))+(g?Math.atan2(p.dx,p.dz):0),it=E?-Math.sign(L)*Ge/2+(g?Math.atan2(p.dx,p.dz):0):P?Math.sign(L)*Ge/2:K+.83;M.position.set(a.x+R,e(a,R,H)+.14,a.y+H),M.rotation.y=K+F*Math.atan2(ge(it-K),Ie(it-K)),q&&d&&d.copy(M.position),q&&(M.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[a.alien]||0)+.105*ge(.68*l)),M.children[0].position.y=.075*Math.abs(Z),A.stride.value=Z,A.clock&&(A.clock.value=l);let W=E&&h!=="lite"&&Math.abs(ge((l+3)*Ge/180))<.43;A.gesture.value=F*(W?.65+1.98*Math.max(0,ge(2*l+y)):E?.66+.49*ge(4*l+y*3):b==="artisan"?.85+.47*ge(l*7):P?1.04+.26*ge(l*3):.44+.16*ge(l*4)),A.blink.value=Math.max(0,.95-Math.abs((l+y*1.37)%(3.36+.31*(y%5))-2.24)*11),A.move?A.move(l,5.2*l/(M.scale.z*(A.stepScale||1))+y,D>=I?0:.48*Math.hypot(Ie(T),(E||P?0:(c?3:4)/O)*ge(T))):M.scale.y=M.scale.x*(1+.012*Ie(4*l+y))}}}var{sin:vi,cos:Us,PI:Ac,hypot:Wo,atan2:Th}=Math,$g=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],Kg=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],Qg=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),Ad=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},Cd=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function Rd(i,t,e,n){let s=$g.map(([w,y,M,A,b,E],P)=>{let O=n[w],C=n[Qg.get(w)];return{...Ad(O),name:y,role:M,coat:"#"+A,hair:"#"+b,kind:E,style:P,line:Kg[P],trip:C&&{away:Ad(C),a:Cd(O),b:Cd(C)}}}),r=n[7],c={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(c);let o=new Map,l=[c];for(let w of s)w.boat||(o.set(w.id,w),w.trip&&(o.set(w.trip.away.id,w),l.push(w)));function a(w,y){if(w.boat){let U=y*.084;return{x:w.x+66*Us(U),z:w.z+36*vi(U),yaw:Th(-66*vi(U),36*Us(U)),sailing:!0,to:7}}let M=w,A=(y+w.style*37)%360;if(w.trip){let{away:U,a:N,b:z}=w.trip;if(A>=90&&A<180||A>=270){let k=A<180,D=A%90/90,T=k?D:1-D;return{x:N.x+(z.x-N.x)*T,z:N.z+(z.z-N.z)*T,yaw:Th(z.x-N.x,z.z-N.z)+(k?0:Ac),sailing:!0,to:k?U.id:w.id}}A>=180&&(M=U)}let b=34+w.style%7*4,E=(y+w.style*7)%b,P=E<5,O=Math.max(0,E-5)/(b-5)*Ac*2+w.style,C=1.1+w.style%4*.4,I=16+w.style%6*2;return{x:M.x+C*Us(O),z:M.z+I*vi(O),yaw:Th(-C*vi(O),I*Us(O)),id:M.id,rest:P}}function f(w,y){let M=a(w,_(w,y));return(M.sailing?w.boat?"Off ":"Sailing to ":"")+n[M.to??M.id].name}let u,h,d,p,x,g,m;function _(w,y){if(w!==x||y<g||y>=g+21)return y;let M=y-g;if(M<7)return g;let A=(M-7)/14;return y-7*(1-A)*(1-A)*(1+2*A)}function S(w,y,M=!1){let A=a(w,y),{x:b,z:E,yaw:P,sailing:O}=A,C=O?56:w.kind==="giant"?18:10;return M&&(x=w,g=y),{x:b+(O?33:0),y:E+(O?C:Math.sign(Us(P)||1)*C),yaw:O?-.53:Us(P)>=0?0:Ac,pitch:O?.29:w.kind==="dwarf"?.59:w.kind==="giant"?.2:.47}}function v(w,y,M,A,b){u&&(u.visible=!1);let E,P;if(y){if(E=o.get(y.id),!E||(P=a(E,_(E,w)),P.id!==y.id||Wo(M-P.x,A-P.z)>173))return""}else{let C=520;for(let I of l){let U=a(I,_(I,w));if(!U.sailing)continue;let N=Wo(M-U.x,A-U.z);N<C&&(C=N,P=U,E=I)}if(!E)return""}let O=!!P.sailing;if((h!==E||O!==d||m!==b)&&(u&&(i.remove(u),u.traverse(C=>{C.isMesh&&C.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:Sh(t,12+E.style,n[E.id],E.kind,E,null,b),u=O?t5(t,E.coat):p,O&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),h=E,d=O,m=b),u.visible=!0,u.rotation.y=P.yaw,O?(u.position.set(P.x,.35*vi(1.55*w),P.z),u.rotation.z=.045*vi(w*1.2)):u.position.set(P.x,e(y,P.x-y.x,P.z-y.y)+.12,P.z),p){let C=E===x&&w>=g&&w<g+7;p.userData.gesture.value=C?1.6+.46*vi(w*6):P.rest?.47+.27*vi(w*3+E.style):0,p.userData.stride.value=O||P.rest||C?0:.36*vi(4.4*w)*Wo(.14*vi(P.yaw),Us(P.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((w+E.style)%4.4-1.21)*13),p.userData.move?.(w,4.4*w,O||P.rest||C?0:.36*Wo(.14*vi(P.yaw),Us(P.yaw)))}return Wo(M-P.x,A-P.z)<(O?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:S,route:a,where:f,get current(){return h}}}function t5(i,t="#eb5943"){let e=new re,n=new i,s="#ffc64c",r="#182843";for(let c of[-1,1]){n.part("round",r,c*4,1,0,2.2,3,15),n.part("round",s,c*4,2.5,0,2.35,1.4,15.4),n.bar(s,[c*4,3,10],[c*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",c*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(h,d)=>[c*(.32+d*(10-7*h)),6+18*h,3-7*h+4*vi(h*Ac)*d],a=o/8,f=a+.125,u=o===0||o===7?s:o===4?r:t;n.tri(l(a,0),l(a,1),l(f,1),u),n.tri(l(f,1),l(f,0),l(a,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}var Eh=new WeakMap,e5;function n5(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,c,o,l,a,f){t.save(),t.translate(r,c),t.rotate(o),t.fillStyle="rgb("+f+","+f+","+f+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(a,-l*.32,1,-l),t.quadraticCurveTo(-a*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(a,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let c=[];for(let o=0;o<13;o++){let l=(e()-.5)*2.9,a=52+e()*52,f=128+Math.sin(l)*a,u=160-Math.cos(l)*a;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*a*.3,160-a*.6,f,u),t.stroke();for(let h=0;h<44;h++){let d=.25+e()*.85,p=(e()-.5)*34;c.push([128+Math.sin(l)*a*d+p*Math.cos(l),165-Math.cos(l)*a*d+p*Math.sin(l)+(e()-.5)*16,l])}}c.forEach(([o,l,a],f)=>{let u=95+Math.floor(150*f/c.length*(.55+.45*e()));if(r===1){for(let h=0;h<5;h++)n(o,l,f+h*1.257,7+e()*2,6,u+20);t.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",t.beginPath(),t.arc(o,l,1.4,0,6.29),t.fill()}else n(o,l,a+(e()-.5)*2.6,10+e()*8,5+e()*3,u)}),t.restore()}}if(ee)s();else for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let c=0;c<18;c++){let o=(e()-.5)*2.72,l=45+e()*47,a=128+Math.sin(o)*l,f=138-Math.cos(o)*l;n(128,162,o,l+13,18,117);for(let u=0;u<9;u++){let h=e()*6.28,d=a+Math.sin(h)*e()*26,p=f+Math.cos(h)*e()*24;if(r===1){let x=5+e()*9;for(let g=0;g<5;g++)n(d,p,h+g*1.257,x,x*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(d,p,x*.18,0,6.29),t.fill()}else n(d,p,o+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}if(!ee)for(let r=0;r<2;r++){t.save(),t.translate(176+224*r,384);let c=(a,f,u,h,d,p)=>{t.fillStyle=p,t.beginPath(),t.ellipse(a,f,u,h,d,0,Math.PI*2),t.fill()},o=a=>`rgb(${a},${a},${Math.min(255,a+9)})`;c(0,3,77,60,0,o(126));let l=[];for(let a=0;a<14;a++){let f=a*6.283/14;l.push([Math.cos(f)*(58+8*e()),Math.sin(f)*(54+9*e()),23+9*e()])}l.push([-34,17,39],[26,12,44],[-6,-25,45],[45,-28,28],[-46,-31,27]);for(let[a,f,u]of l){let h=161-f*.68+e()*18;c(a,f,u,u*.88,0,o(h-39));for(let d=0;d<10;d++){let p=d*.628,x=a+Math.cos(p)*u*.81,g=f+Math.sin(p)*u*.71;c(x,g,u*.32,u*.27,p,o(h-30-17*Math.sin(p)))}c(a-2,f-u*.15,u*.91,u*.68,-.18,o(h));for(let d=0;d<9;d++){let p=3+d*.4,x=Math.cos(p),g=Math.sin(p);c(a+u*x*.69,f+u*g*.58-u*.12,u*.28,u*.28,0,o(h+15-17*g))}for(let d=0;d<8;d++){let p=a+(e()-.5)*u*1.52,x=f+(e()-.66)*u*1.36;if(r&&d%3===0){for(let g=0;g<5;g++){let m=g*1.257;c(p+3*Math.cos(m),x+3*Math.sin(m),3.6,2.6,m,"#fff6f1")}c(p,x,1.9,1.9,0,"#ffa879")}else{let g=o(d%3?h+52:h-29);c(p-3,x,5,2.4,.62,g),c(p+3,x-1,4.6,2.1,-.83,g)}}}t.restore()}return new Hi(i)}function Ah(i){if(!Eh.has(i)){let t=i.clone();if(t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*`+(ee?".05":".23")+";")},!ee){let e=t.onBeforeCompile;t.onBeforeCompile=n=>{e(n),n.vertexShader=`attribute vec4 leafOffset;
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
     if(vMapUv.x>.124 && vMapUv.y<.48) totalEmissiveRadiance+=.43*diffuseColor.rgb;`)}}t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=e5??=n5(),t.alphaTest=.39,Eh.set(i,t)}return Eh.get(i)}function Pd(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function Xo(i,t,e,n,s,r,c,o,l,a=!1){let f=Math.cos(s),u=Math.sin(s),h=a?.5625:.125,d=i.p.length/3,p=[];for(let[x,g]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let m=r*(x-.5),_=c*(g-.5);i.push(t+m*f,e+_,n+m*u,g?l:o),p.push(h+.4375*x,.03125+.4375*g),(i.offsets??=[]).push(i.p.length/3-1,m*f,_,m*u,m)}(i.sprays??=[]).push([d,null,p])}function Id(i){let t=new Float32Array(i.p.length/3*4),e=i.offsets||[];for(let n=0;n<e.length;n+=5)t.set(e.slice(n+1,n+5),e[n]*4);return t}function i5(){let i=Yn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=ie.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var s5=`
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
}`;function Dd(i,t,e,n,s,r){i5(),i.info.autoReset=!1;let c=new Es(1,1,Ci),o=new oi(1,1,{depthTexture:c}),l=new As,a=new Ts,f=new Kt,u=new dn({uniforms:{picture:{value:o.texture},zMap:{value:c},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s5,depthWrite:!1,depthTest:!1}),h=new we(new Vi(2,2),u);return h.frustumCulled=!1,l.add(h),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),f.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,a))}}function Ld(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let a=(l+.36*i())*e/12,f=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let h=0;h<18;h++){let d=i()*2-1,p=(1-d*d)*f*(.5+.54*i()),x=14+i()*25+f*.12;r.push([a+u*d,213-p,x*1.21,x]);for(let g=0;g<3;g++)r.push([a+u*d+i()*x*1.6-x*.8,213-p-x*.74,x*.51,x*(.22+i()*.3)])}}function c(l,a,f,u,h){s.fillStyle=h;for(let d of[0,-e,e])l+d+f<0||l+d-f>e||(s.beginPath(),s.ellipse(l+d,a,f,u,-.1,0,Math.PI*2),s.fill())}for(let[l,a,f,u]of r)c(l+1,a-2,f+1,u+1,"#ffff00");for(let[l,a,f,u]of r)c(l,a,f,u,"#ff0000");for(let[l,a,f,u]of r)c(l-4,a+6,f*.96,u*.91,"#db0000");for(let[l,a,f,u]of r)c(l-8,a+15,f*.94,u*.86,"#9b0000");for(let[l,a,f,u]of r)c(l-9,a+21,f*.88,u*.83,"#400000");for(let l=0;l<170;l++)c(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Hi(t);return o.wrapS=ui,{value:o}}function Ud({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(a=!1)=>f=>{f.uniforms.guard=i,f.uniforms.focus=t,f.uniforms.brushMap=n,f.uniforms.clock=e,Go(f),f.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),f.fragmentShader="const bool SOLID="+a+`;
`+to+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:a=>{Go(a),a.uniforms.grain=n,a.vertexShader=`varying vec3 own;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),a.fragmentShader=to+`uniform sampler2D grain; varying vec3 own;
`+a.fragmentShader.replace("#include <color_fragment>",`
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(a){Go(a),a.uniforms.grain=n,a.uniforms.routes={value:this.userData.routes||s},a.uniforms.cell={value:this.userData.cell||new Kt},a.uniforms.clock=e,a.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),a.fragmentShader=to+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
`+a.fragmentShader.replace("#include <color_fragment>",`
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(a=!1)=>f=>{Go(f),f.uniforms.breeze=e,f.uniforms.washMap=n,f.uniforms.guard=i,f.uniforms.focus=t,f.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),a&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),f.fragmentShader=to+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var Nd=i=>i+`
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
}`,Fd=i=>i+to+`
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
}`;var{sin:Qe,cos:kd,PI:hs}=Math,be=(i,t,e,n=0)=>[i[0]+e*kd(t),i[1]+n,i[2]+e*Qe(t)],zd=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),no=(i,t=1)=>new Tt(i).multiplyScalar(t);function Cc(i,t,e,n,s){function r(a,f,u,h,d=13,p=null){let x=new tt().subVectors(new tt(...f),new tt(...a)).cross(new tt(...u).sub(new tt(...a))).normalize(),g=0;for(let m of[a,f,u])i.push(...m),t.push(x.x,x.y,x.z),p?n.push(...p[g++]):n.push(0,0),e.push(h.r,h.g,h.b),s.push(d)}function c(a,f,u,h=9,d=0){let p;a.forEach(([x,g,m,_,S=1],v)=>{let w=Array.from({length:f},(y,M)=>be([x,g,m],M*2*hs/f,_*(1+(M%2?d:0))));if(v)for(let y=0;y<f;y++){let M=(y+1)%f,A=no(u,S*(.91+.09*kd(y*2.4)));r(p[y],w[y],p[M],A,h),r(p[M],w[y],w[M],A,h)}p=w})}function o(a,f,u,h,d,p){let x=zd(a,f,.44);x[1]+=d;let g=be(x,u,h),m=be(x,u,-h),_=a[1]>4?13.1:13;r(a,g,f,p,_,[[0,0],[-1,.44],[0,1]]),r(a,f,m,p.clone().multiplyScalar(.78),_,[[0,0],[0,1],[1,.44]])}function l(a,f,u,h,d,p){let x=(g,m)=>be(be(a,f,g*u,h*g+.54*Qe(hs*g)),f+hs/2,d*m*Qe(hs*g),-.14*Math.abs(m)*Qe(hs*g));for(let g of[-1,1]){let m=x(.38,g),_=x(.76,g),S=x(.62,0),v=x(1,0),w=[g,.38],y=[g,.76],M=[0,.62];r(a,m,S,p,13.25,[[0,0],w,M]),r(S,m,_,p,13.25,[M,w,y]),r(S,_,v,p,13.25,[M,y,[0,1]])}}return{tri:r,stem:c,blade:o,rosette:l}}function Rc(i,t,e,n){let s=[],r=[],c=[],o=[],l=[],{tri:a,stem:f,blade:u}=Cc(s,r,c,o,l),h=t*.37;if(i==="palm"){let p=2.8+1.6*Qe(h),x=[0,-2,0],g=[p,19,1],m=v=>[p*v*v-.72*Qe(hs*v),19*v,v],_=[[...x,1.68]],S=e?16:4;for(let v=0;v<=S;v++){let w=v/S,y=.99-.45*w+.66*Math.exp(-14*w);e&&v&&_.push([...m(w-.012),y*1.13,.76]),_.push([...m(w),y,1+.16*Qe(23*w)])}f(_,e?8:5,"#937252");for(let v=0;v<14;v++){let w=h+v*2.4,y=13.7-v*.52+Qe(v*19),M=3+v*.65,A=no(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*Qe(v)),b=P=>be(g,w+P*.14,y*P,M*P+14*P*(1-P)-9*P*P),E=e?10:4;for(let P=0;P<E;P++){let O=P/E,C=b(O),I=b((P+1)/E);for(let U of[-1,1]){let N=U*(.35+1.7*Qe((O+.07)*hs))*(1-.25*O),z=(T,F)=>be(b(T),w+hs/2,F,-Math.abs(F)*.29),k=z(O,N*.64),D=z((P+1)/E,P===E-1?0:N*.64);if(a(C,k,I,A),a(k,D,I,A),e){let T=z(Math.min(1,O+.16),N*1.38);T[1]-=.6+.42*Qe(v*7+P),a(C,I,T,A.clone().multiplyScalar(.83+.22*Qe(P*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[w,y,M]=be(g,v*2.4,.84,-1.5+.39*Qe(v));f([[w,y-.72,M,.12],[w,y,M,.61],[w,y+.82,M,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let x=h+p*2.4,g=19+5*Qe(p*7+h),m=S=>be([0,S*g,0],x,2.2+S*S*(1.6+Qe(p))),_=[[...m(-.1),.38]];for(let S=1;S<=10;S++){let v=S*.1,w=.36-.2*v;e&&_.push([...m(v-.009),w*1.28,1.58]),(e||S===5||S===10)&&_.push([...m(v),w,.82])}f(_,e?6:4,p%2?"#83924a":"#566e34",13);for(let S=0;S<(e?9:6);S++){let v=1-S*.067,w=x+2.4*S,y=m(v),M=be(y,w,3.7+Qe(S),1.72);a(be(y,w+1.57,.14),y,M,no("#606b30"));for(let A=0;A<(e?10:4);A++){let b=w+(A%2?1:-1)*(.53+Qe(A)*.33),E=zd(y,M,.21+.077*A);u(E,be(E,b,2.4+Qe(A+S),.35+Qe(A*5)),b+1.57,e?.22:.41,.53,no(A%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let x=0;x<4;x++){let g=h+x*2.4,m=x?7+x*1.9:16,_=x?.83:1.38,[S,,v]=be([0,0,0],g,x?3.8:0),w=x?[[0,m-6,0,.48],[S*.85,m-5,v*.85,_]]:[[0,-2,0,_]];if(w.push([S,m-3.6,v,_],[S,m,v,_*.91],[S,m+.74*_,v,.56*_],[S,m+_,v,.01]),f(w,e?20:8,p,13,.18),e)for(let y=0;y<6;y++)u([S,m+_,v],be([S,m+_,v],y,.55,.4),y+1.57,.23,.12,no("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let x=0;x<(e?4:1);x++){let g=x?.19+.08*Qe(x):1,[m,,_]=be([0,0,0],h+x*2.4,x?5:0),S=([v,w,y])=>[m+g*.92*Qe(v*.16),g*v,_,g*w,y];if(f([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(S),e?10:6,"#dbc49c",13),f([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(S),e?20:9,"#e5c79e",13),f([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(S),e?20:9,p,13),e)for(let v=0;v<36;v++){let w=v*hs/18;a(be(S([12.77]),w,8*g),be(S([11.4]),w,1.6*g),be(S([12.77]),w+.06,8*g),no("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new Fe;for(let[p,x,g]of[["position",s,3],["normal",r,3],["color",c,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new oe(x,g));return d.userData.solidPlant=!0,d}var qo=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var io=class{constructor(t=new tt,e=new Ze,n=0,s=0,r=0,c=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=c,this.segmentCount=o}};var Yo={Single:"single",Double:"double"},so={Deciduous:"deciduous",Evergreen:"evergreen"};var jo=class{constructor(){this.seed=0,this.type=so.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:Yo.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var Pc=class extends re{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new nr({color:t.color,roughness:.8}),this.hCylinderGeo=new os(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new os(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,c=new we(this.hCylinderGeo,this.material);c.position.set(t.position.x,t.position.y+r,t.position.z),this.add(c)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,c=new we(this.vCylinderGeo,this.material);c.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(c)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,c=n-e.width/2,o=n+e.width/2,l=s,a=s+e.height,f=Math.max(c,Math.min(o,t.x)),u=Math.max(l,Math.min(a,t.y)),h=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(a,h)),p=Math.round((f-c)/e.spacing)*e.spacing+c,x=Math.max(c,Math.min(o,p)),g=new tt(f,d,r),m=new tt(x,u,r),_=t.distanceTo(g),S=t.distanceTo(m);return _<S?g:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Ic=class i extends re{rng;options;branchQueue=[];constructor(t=new jo){super(),this.name="Tree",this.branchesMesh=new we,this.leavesMesh=new we,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:Yo.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new ja,this.lod.name="TreeLOD",[...t].sort((r,c)=>(r.distance??0)-(c.distance??0)).forEach((r,c)=>{let o=this.#n(r.detail??{}),l,a;c===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,a=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),a.geometry.dispose(),a.material.dispose()):(l=new we,a=new we),l.geometry=this.#t(o.branches),l.material=e,a.geometry=this.#t(o.leaves),a.material=n;for(let u of[l,a])u.castShadow=!0,u.receiveShadow=!0;let f=new re;f.add(l,a),this.lod.addLevel(f,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new qo(this.options.seed),this.branchQueue.push(new io(new tt,new Ze,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,c=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let a of this.skeleton.branches)this.#l(o,a,e,n);for(let a=0;a<this.skeleton.leaves.length;a+=s)this.#c(l,this.skeleton.leaves[a],r,c);return{branches:o,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let c=0;c<=t.sectionCount;c++){let o=t.radius;c===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===so.Deciduous?o*=1-this.options.branch.taper[t.level]*(c/t.sectionCount):this.options.type===so.Evergreen&&(o*=1-c/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new tt(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let a=new Ae().setFromEuler(e),f=new Ae().setFromAxisAngle(new tt(0,1,0),this.options.branch.twist[t.level]);a.multiply(f);let u=new tt(0,1,0).applyQuaternion(a),h=new tt().copy(this.options.branch.force.direction).normalize(),d=new tt().crossVectors(u,h),p=d.length();if(p>1e-6){d.divideScalar(p);let x=Math.atan2(p,u.dot(h)),g=this.options.branch.force.strength/o,m=Math.max(-x,Math.min(x,g));a.premultiply(new Ae().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let x=this.calculateTrellisForce(n,o);if(x){let g=new Ae().setFromUnitVectors(new tt(0,1,0),x.direction);a.rotateTowards(g,x.strength)}}e.setFromQuaternion(a)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let c=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new io(c.origin,c.orientation,this.options.branch.length[t.level+1],c.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(c.origin,c.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],c=(1-r)/t,o=this.shuffledIndices(t);for(let l=0;l<t;l++){let a=r+(l+this.rng.random())*c,f=Math.floor(a*(n.length-1)),u,h;u=n[f],f===n.length-1?h=u:h=n[f+1];let d=(a-f/(n.length-1))/(1/(n.length-1)),p=new tt().lerpVectors(u.origin,h.origin,d),x=this.options.branch.radius[e]*((1-d)*u.radius+d*h.radius),g=new Ae().setFromEuler(u.orientation),m=new Ae().setFromEuler(h.orientation),_=new Ze().setFromQuaternion(m.slerp(g,d)),S=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+S)/t),w=new Ae().setFromAxisAngle(new tt(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),y=new Ae().setFromAxisAngle(new tt(0,1,0),v),M=new Ae().setFromEuler(_),A=new Ze().setFromQuaternion(M.multiply(y.multiply(w))),b=this.options.branch.length[e]*(this.options.type===so.Evergreen?1-a:1);this.branchQueue.push(new io(p,A,b,x,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,c=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,a=Math.floor(l*(t.length-1)),f,u;f=t[a],a===t.length-1?u=f:u=t[a+1];let h=(l-a/(t.length-1))/(1/(t.length-1)),d=new tt().lerpVectors(f.origin,u.origin,h),p=new Ae().setFromEuler(f.orientation),x=new Ae().setFromEuler(u.orientation),g=new Ze().setFromQuaternion(x.slerp(p,h)),m=this.rng.random(.5,-.5),_=2*Math.PI*(e+(c[o]+m)/n),S=new Ae().setFromAxisAngle(new tt(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new Ae().setFromAxisAngle(new tt(0,1,0),_),w=new Ae().setFromEuler(g),y=new Ze().setFromQuaternion(w.multiply(v.multiply(S)));this.#s(d,y)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:c,orientation:o}=e,l=e.size*n,a=l,f=l,u=h=>{let d=[new tt(-a/2,f,0),new tt(-a/2,0,0),new tt(a/2,0,0),new tt(a/2,f,0)].map(v=>v.applyEuler(new Ze(0,h,0)).applyEuler(o).add(c));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new tt(0,0,1).applyEuler(o),x=this.options.leaves.roundedNormals,g=x?new tt().copy(p).add(d[0]).sub(c).normalize():p,m=x?new tt().copy(p).add(d[1]).sub(c).normalize():p,_=x?new tt().copy(p).add(d[2]).sub(c).normalize():p,S=x?new tt().copy(p).add(d[3]).sub(c).normalize():p;t.normals.push(g.x,g.y,g.z,m.x,m.y,m.z,_.x,_.y,_.z,S.x,S.y,S.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===Yo.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:c,baseRadius:o}=e,l=Math.max(3,Math.round(c*s)),a=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),f=[];for(let m=0;m<r.length;m+=n)f.push(r[m]);(r.length-1)%n!==0&&f.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<f.length;m++){let _=f[m],S;for(let v=0;v<l;v++){let w=2*Math.PI*v/l,y=new tt(Math.cos(w),0,Math.sin(w)).multiplyScalar(_.radius).applyEuler(_.orientation).add(_.origin),M=new tt(Math.cos(w),0,Math.sin(w)).applyEuler(_.orientation).normalize(),A=new Kt(v/l*a,m%2===0?0:1);t.verts.push(...Object.values(y)),t.normals.push(...Object.values(M)),t.uvs.push(...Object.values(A)),v===0&&(S={vertex:y,normal:M,uv:A})}t.verts.push(...Object.values(S.vertex)),t.normals.push(...Object.values(S.normal)),t.uvs.push(a,S.uv.y)}let h,d,p,x,g=l+1;for(let m=0;m<f.length-1;m++)for(let _=0;_<l;_++)h=u+m*g+_,d=u+m*g+(_+1),p=h+g,x=d+g,t.indices.push(h,p,d,d,p,x)}#t(t){let e=new Fe;return e.setAttribute("position",new je(new Float32Array(t.verts),3)),e.setAttribute("normal",new je(new Float32Array(t.normals),3)),e.setAttribute("uv",new je(new Float32Array(t.uvs),2)),e.setIndex(new je(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new nr({name:"branches",flatShading:this.options.bark.flatShading,color:new Tt(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=ui,r.wrapT=ui,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new nr({name:"leaves",map:this.options.leaves.map??null,color:new Tt(this.options.leaves.tint),side:En,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new tt(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",ie.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Pc(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,c=n-e.width/2,o=n+e.width/2,l=s,a=s+e.height,f=Math.max(c,Math.min(o,t.x)),u=Math.max(l,Math.min(a,t.y)),h=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(a,h)),p=Math.round((f-c)/e.spacing)*e.spacing+c,x=Math.max(c,Math.min(o,p)),g=new tt(f,d,r),m=new tt(x,u,r),_=t.distanceTo(g),S=t.distanceTo(m);return _<S?g:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let c=new tt().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/e;return{direction:c,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:Uc,cos:ro,PI:Lc}=Math,Od=(()=>{if(!ee)return null;let i=new Cn;i.colorSpace=Sn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=si;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),r5={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Dc=.004,Ch=(i,t,e)=>{let[n,s]=r5[i];return[(n+Dc+t*(1-2*Dc))/3,(s+Dc+e*(1-2*Dc))/2]},o5={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function a5(i,t){let e=o5[i],n=new Ic,s=n.options,r=e.kids.length,c=(o,l)=>Object.fromEntries([0,1,2,3].map(a=>[a,o[a]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:c([0,...e.ang],30),children:c(e.kids,0),gnarliness:c(e.gnarl,.1),length:c([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:c(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:c(e.evergreen?[9,4]:[7,5,3],2),segments:c(e.evergreen?[7,3]:[8,5,3],3),start:c([0,...e.start],.1),taper:c([.62,.6,.7],.7),twist:c([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function On(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:c=!1,flat:o=0,marsh:l=!1}={}){let[a,f]=a5(i,t),u=a.skeleton.branches,h=u.slice();e?a.skeleton.branches=u.filter(E=>E.baseRadius>.09):a.skeleton.branches=u.filter((E,P)=>P===0||!f.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=a.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});a.skeleton.branches=h;let x=[],g=[],m=[],_=[],S=[],v=Array.isArray(n)?new Tt().setRGB(...n):new Tt(n),w=f.h*.5,y=E=>o&&E>w?w+(E-w)*o:E,M=E=>o&&E>w?.86:1,A=new Tt(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),b=(E,P)=>{let O=E.attributes.position,C=E.attributes.normal,I=E.attributes.uv,U=E.index;for(let N=0;N<U.count;N++){let z=U.getX(N),k=O.getY(z);if(x.push(O.getX(z)*s*M(k),y(k)*s-1.2,O.getZ(z)*s*M(k)),S.push(C.getX(z),C.getY(z),C.getZ(z)),P){let D=(Math.imul(z>>2,2654435761)>>>0)/4294967296,T=(.81+.36*D)*(.78+.27*Math.min(1,k/f.h))*(.9+.2*I.getY(z));g.push(v.r*T,v.g*T*(r?1:.96+.08*D),v.b*T),m.push(...Ch(f.cell,I.getX(z),I.getY(z))),_.push((r?11:10)+(c?.3:0))}else g.push(A.r,A.g,A.b),m.push(0,0),_.push($n.bark)}};if(b(d,!1),f.cell&&b(p,!0),e){let{stem:E}=Cc(x,S,g,m,_);for(let P=0;P<7;P++){let O=t+P*2.4,C=f.r*s,I=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*C,-1,.07],[1.67*C,.22,.34*C],[.62*C,1.06*C,.51*C],[.12*C,2.7*C,.33*C]];E(I.map(([U,N,z])=>[...be([0,N,0],O,U),z]),5,A)}}return Rh(x,S,g,m,_)}function Rh(i,t,e,n,s){let r=new Fe;for(let[c,o,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(c,new oe(o,l));return r.userData.photo=!0,r}function Nc(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let c=[],o=[],l=[],a=[],f=[],u=Array.isArray(t)?new Tt().setRGB(...t):new Tt(t),h=(_,S,v,w,y,M,A,b=0,E=0)=>{let P=ro(v)*w/2,O=Uc(v)*w/2,C=[_-P,E,S-O],I=[_+P,E,S+O],U=[_-P+b,E+y,S-O],N=[_+P+b,E+y,S+O];for(let[z,k,D]of[[C,0,0],[I,1,0],[U,0,1],[U,0,1],[I,1,0],[N,1,1]])c.push(...z),o.push(0,1,0),l.push(A.r,A.g,A.b),a.push(...Ch(M,k,D)),f.push(s?12.3:12)};for(let _=0;_<6;_++){let S=(i()-.5)*7,v=(i()-.5)*7,w=(1.16+i()*1.14)*e,y=i()*Lc,M=.8+i()*.4,A=u.clone().multiplyScalar(M);h(S,v,y,2.5*e+i(),w,"grass",A,(i()-.5)*.4,-.39),h(S,v,y+1.3,2.3*e+i(),w*.92,"grass",A,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:x}=Cc(c,o,l,a,f),g=new Tt("#658442"),m=new Tt("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let _=r==="frost",S=r==="bog";for(let v=0;v<5;v++){let w=v*2.4,y=be([0,-.25,0],w,i()*1.8),M=(1.8+i()*1.68)*(_?.38:1),A=be(y,w,.36,M),b=S?.095:.055,E=S?g:m;p(y,A,w+1.57,.055,.12,E),p(y,be(y,w,1.04,M*.55),w+1.57,.13,.4,E);let P=be(A,w,-.09,-M*.24);p(P,A,w+1.57,b,.01,S?new Tt("#814726"):new Tt("#edd397"))}}else if(r==="scrub"||r==="palm"){let _=r==="scrub";for(let S=0;S<9;S++){let v=S*2.4,w=[0,-.17,0],y=.54+1.2*(S/9);x(w,v,1.76-.11*S,y,_?.17:.32,new Tt(_?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let _=0;_<4;_++){let S=_*2.4,v=1.13+i()*1.15,w=y=>be([0,-.18+v*y*(2.76-2.03*y),0],S,y*v);for(let y=0;y<7;y++){let M=y/7,A=w(M),b=w(M+1/7);d(A,b,be(A,S+1.57,.035),g);for(let E of[-1,1]){let P=be(w(M+.115),S+E*1.13,.39-.046*y,-.09);d(A,w(M+.081),P,new Tt(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let _=0;_<9;_++){let S=_*2.4;h(1.12*ro(S),1.12*Uc(S),S+1.57,2.8,1.84+i()*1.12,_%2?"oak":"ash",new Tt("#b7cb97"),.4*ro(S),-.32)}if(n)for(let _=0;_<2;_++){let S=(i()-.5)*4,v=(i()-.5)*4,w=1.42+i()*.76,y=.16+i()*.107,M=new Tt(n),A=new Tt("#e2ae32"),b=[S,w,v];p([S-.21,-.14,v],b,_,.044,0,g),p([S-.13,w*.48,v],be(b,_,.54,-.4),_+1.57,.15,.18,g);for(let E=0;E<6;E++){let P=E*Lc/3+_,O=be(b,P,y*.24,.05);d(b,O,be(b,P+Lc/3,y*.24,.05),A);let C=(k,D)=>be(be(b,P,y*k,y*k*(.4+.52*ro(P+_))),P+1.57,y*D),I=C(.72,-.31),U=C(.72,.31),N=C(1,.15),z=C(1,-.15);d(O,I,U,M.clone().multiplyScalar(.8)),d(I,z,N,M),d(I,N,U,M)}}return Rh(c,o,l,a,f)}function Bd(i,t,e){let n=[],s=[],r=[],c=[],o=[],l=new Tt(e),a=t?210:70,f=new Ae,u=new Ze;for(let h=0;h<a;h++){let d=(h+.5)/a,p=1-1.72*d,x=Math.sqrt(Math.max(0,1-p*p)),g=h*2.39996,m=.62+.38*(h*7%10)/10,_=[ro(g)*x*21*m,p*19*m,Uc(g)*x*21*m],S=(t?9.5:16)*(.8+.4*(h*13%7)/7),v=new tt(ro(g)*(x+.35),p*.8+.35,Uc(g)*(x+.35)).normalize();f.setFromUnitVectors(new tt(0,1,0),v);let w=.7+.5*(h*11%9)/9;for(let y=0;y<2;y++){u.set(0,g+y*Lc/2,0);let M=new tt(1,0,0).applyEuler(u).applyQuaternion(f).multiplyScalar(S/2),A=v.clone().multiplyScalar(S),b=(E,P)=>[_[0]+M.x*E+A.x*P,_[1]+M.y*E+A.y*P,_[2]+M.z*E+A.z*P];for(let[E,P]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...b(E,P)),s.push(v.x,v.y,v.z),r.push(l.r*w,l.g*w,l.b*w),c.push(...Ch(i,E*.5+.5,P)),o.push(10)}}return Rh(n,s,r,c,o)}var{sin:We,cos:Bn,PI:c5,hypot:l5}=Math,f5={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function Vd(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*c5/n;switch(i){case"rise":return[s*19+We(r)*6,25+14*We(r),7*Bn(r)];case"pair":return[26*We(r),21+5*Bn(r),12*Bn(r)];case"glide":return[22*We(r*.56),23+4*We(r),9*Bn(r*.56)];case"chase":return[36*We(t*.7-e*.53),23+8*We(t*1.4-e*1.06),13*Bn(t*.7-e*.53)];case"ring":return[25*Bn(r),30+17*We(r),5*We(2*r)];case"spiral":return[24*Bn(r),29+6*s+5*We(r),11*We(r)];case"sweep":return[32*We(t*.53)+s*11,14+15*Bn(t*.53)**2+3*s,s*8+8*Bn(t*.53)];case"sway":return[14*We(r),20+7*Bn(2*r),8*Bn(r)];case"coil":return[21*Bn(r),25+13*We(2*r),12*We(r)];case"march":return[s*15+14*We(t*.4),18+2*We(r*2),s*4+6*Bn(t*.4)]}}function h5(i,t){let e=new re,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",c="#ffb638",o="#193459",l="#19cfc4",a="#ff6152",f={carp:a,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:c,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),h=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...w)=>n.part("round",v,...w),x=(v,...w)=>n.bar(v,...w),g=v=>{let w=v.finish();w.castShadow=!1,e.add(w)},m=u?1.6:h?.85:0,_=u?3:h?2.8:1.8;if(p(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||h)&&x(f,[1,0,0],[_,m,0],.68),p(f,_,m,0,h?.92:1.27,h?.93:1.23,h?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,_+1,m-.34,0,.77,.51,.66),h&&x(c,[_+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let w=[v*.67,-.68,0],y=[v*.75-1,-3-We(v),We(v)],M=[v*.86,-6-1.6*Bn(v),We(v)];x(r,w,y,.1),x(c,y,M,.09),p(c,...M,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&x(c,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let w=(11-v)*.09;p(v%3?f:c,-2-v*.84,We(v*.68),0,.86,w,w)}for(let v of[-1,1]){let w=v*(h?.74:1.09);if(p(o,_+.51,m+.23,w,.28,.31,.21),p(r,_+.62,m+.32,w*1.11,.085,.09,.09),u){n.part("cone",f,_,m+1,v*.8,.46,1.75,.5);for(let y of[-1,1])x(S(),[y*1.45,-.53,v*.65],[y*2.92,-1.94,v*.68],.32);t==="stag"&&bc(n,v,_,m+.73,2.61,c,r)}t==="frog"&&p(f,-1.42,.08,1.71*v,1.2,.95,1.05),d&&x(c,[_,.75,v*.54],[_+1.73,2.33,v*1.55],.09),(s("carp","whale")||h)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?a:f),x(r,[-2,0,0],[-4,.2,v*.25],.28))}function S(){return t==="wolf"?o:f}g(n);for(let v of[-1,1]){let w=new i,y=s("ray","bat","moth")?8:d||h?6.7:4;for(let M=0;M<4;M++){let A=1.85-M*1.18,b=y*(1-M*.12),E=t==="bat"?o:d?r:f,P=[A,.33,.47*v],O=[A-1.65,.2,.43*v],C=[A-(t==="dragonfly"?M:1.7),.53,b*v],I=[A-2.9,.12,(b-1.46)*v];w.tri(P,O,C,E),w.tri(O,I,C,M%2?c:r),w.bar(M%2?r:c,P,C,.075)}g(w)}return e}function Hd(i,t,e){let n,s=[];function r(){if(s.length)for(let c of s[0].children)c.geometry.dispose();for(let c of s)i.remove(c);s=[],n=null}return(c,o,l,a)=>{let f=discovery(o),u=f?.site;if(!u||l5(l-o.x-u.x,a-o.y-u.z)>385){n&&r();return}let h=f5[f.formation];if(n!==f){r(),n=f;let d=h5(t,f.animal);for(let p=0;p<h;p++){let x=p?d.clone():d;x.scale.setScalar(1.38*(h===1?1.85:h===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[d,p]of s.entries()){let[x,g,m]=Vd(f.formation,c,d,h),[_,,S]=Vd(f.formation,c+.08,d,h),v=u.x+x,w=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,w)+g,o.y+w),p.rotation.set(.15*We(c+d),Math.atan2(m-S,_-x),.09*Bn(c+d),"YXZ");let y=.23+.44*We(c*(f.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=y,p.children[2].rotation.x=-y}}}var u5={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Oe="#201d32",Xe="#fff1cb",Ns="#ffb436",{sin:ye,cos:ln,hypot:Zo,PI:Ni}=Math;function xn(i,t,e,n,s,r){let c;for(let[o,l,a,f,u,h]of e){let d=[];for(let p=0;p<n;p++){let x=2*Ni*p/n,g=f*ln(x),m=u*ye(x);d.push(t==="x"?[o,l+m,a+g]:t==="y"?[o+g,l,a+m]:[o+g,l+m,a])}if(c)for(let p=0;p<n;p++){let x=(p+1)%n,g=r&&ye((p+.5)*2*Ni/n)<-.66?r:h||s;i.tri(c[p],d[p],d[x],g),i.tri(c[p],d[x],c[x],g)}c=d}}function Ph(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var d5={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function p5(i,t,e){let n=new re,s=new i,r=[new i,new i],c=n.name=Ph(t),[o,l,a]=d5[c],f=c==="Frost owl",u=c==="Petal fox",h=c==="Dusk wyvern",d=c==="Cloud ray",p=c==="Lantern koi",x=c==="Sun scarab",g=e==="ultra",m=e==="lite",_=(A,b,E,P,O,C,I)=>s.part("ball",A,b,E,P,O,C,I),S=(A,b,E,P)=>{for(let O=1;O<b.length;O++){let[C,I]=b[O-1],[U,N]=b[O];A.tri(C,I,U,E),A.tri(I,U,N,P)}},v=f||x?.78:1,w=d?.46:x?.73:1;xn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*w],[-.45*v,.09,0,.66,.63*w],[.36,.09,0,.69,.71*w],[.97,.07,0,.49,.54*w],[1.28,.03,0,.06,.08]],m?6:10,o,a);let y=f?.69:1,M=d?.09:f?.62:.4;if((f||u||h)&&(_(o,y,M,0,.76,.71,.74),_(f?Ns:a,y+.61,M-.18,0,.36,.22,.32),f||_(Oe,y+.93,M-.11,0,.09,.08,.13)),x){_(Ns,.03,1.25,0,.57,.57,.57),_(a,.04,1.25,0,.49,.46,.59);for(let A=0;A<10;A++){let b=(P,O)=>[.03+O*ln(P),1.25+O*ye(P),0],E=A*.2*Ni;s.tri(b(E-.17,.49),b(E+.17,.49),b(E,.84),Ns)}}(d||h)&&S(s,Array.from({length:7},(A,b)=>{let E=-1-b*.61,P=.48*ye(b*.84),O=.21-.028*b;return[[E,P-O,0],[E,P+O,0]]}),o,l);for(let A of[-1,1]){let b=r[+(A>0)],E=A*(f||u||h?.48:.43),P=y+(f?.42:u||h?.38:-.12),O=f?.27:x?.13:.2;if(_(a,P,M,E,O*1.4,O*1.42,O),_(Oe,P+.06,M,E+A*.081,O,O*1.16,O*.81),_("#ffffff",P+.12,M+.073,E+A*(O*.66+.083),.062,.068,.059),u||f||h){let z=[y-(h?.93:.38),M+(u?1.24:.86),A*.76],k=[y+.32,M+.39,A*.18],D=[y+.24,M+.22,A*.69];s.tri(k,D,z,o),s.tri(D,z,[y-.61,M+.19,A*.16],l),s.tri([y+.32,M+.42,A*.29],[y+.27,M+.33,A*.59],[z[0]+.19,z[1]-.33,A*.63],a)}if(p||u){let z=Array.from({length:7},(k,D)=>{let T=ye(D*.61)*.74+D*.09,F=-.93-D*.38,L=A*(.16+D*.23),B=.07+ye(D*Ni/6)*(u?.47:.68);return[[F,T+B,L],[F,T-B,L]]});S(s,z.slice(0,5),o,l),S(s,z.slice(4),a,l)}if(p||h||d)for(let z=0;z<(m?2:5);z++)_(z%2?Ns:a,.45-z*.29,.24,A*(.66-z*.04),.083,.113,.091);if(u)for(let z of[-.67,.51])_(o,z,-.41,A*.29,.22,.31,.21),_(Xe,z+.19,-.57,A*.29,.27,.16,.2);if(x)for(let z=0;z<3;z++){let k=.54-z*.46;s.tri([k,.1,A*.31],[k-.16,-.28,A*1.01],[k-.33,-.68,A*.68],Ns)}let C=d?3.65:p?1.89:u?1.92:2.78,I=x?.6:f?.88:p?.59:.78,U=m?5:g?13:8,N=(z,k)=>{let D=I*(.55+.68*ye(z*Ni))*(1-z*z);return[(h?.84*ye(z*Ni)-z:d?.55*ye(z*Ni)-z*.49:u?-.74*z:-.41*z*z)+k*D,.13+.48*ye(z*Ni)+.12*k+z*z*(d?.72:.16),A*(.29+C*z)]};for(let z=0;z<U;z++){let k=z/U,D=(z+1)/U,T=N(k,1),F=N(D,1),L=N(k,-1),B=N(D,-1),R=h?o:d||u||x?l:a;b.tri(T,F,L,R),b.tri(F,L,B,l);let H=N((D+k)/2,-1);H[0]-=(f?.78:d?.19:.58)*(.58+ye(Ni*k)),H[2]+=A*(f?.57:.21),b.tri(L,B,H,h?o:z%2?a:l),m||b.tri(T,F,N(D,.78),a),(g||z===3)&&b.tri(N(k,.32),N(D,.09),N(k,-.41),Ns)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:x?11:u?6:d?1.9:h?2.7:4},n}function Gd(i,t,e,n){let[s,r]=t.split(":"),c="#"+r,o=(...m)=>m.includes(s),l=new re,a=new i,f=[new i,new i],u=(m,..._)=>a.part("ball",m,..._),h=(m,..._)=>a.part(n==="lite"?"ball":"round",m,..._),d=(...m)=>a.bar(...m);if(l.name=s,e){let m=o("ibis","crane","heron"),_=o("hornbill","macaw","puffin"),S=m?1.8:.69,v=o("glowmoth"),w=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?Xe:Oe;xn(a,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[S,.31,0,.17,.17]],10,c,Xe),h(c,S,.31,0,.39,.36,.35),v||u(_?Ns:m?"#e34928":Oe,S+.44,.26,0,m||_?.57:.27,_?.29:.11,.15),u(o("macaw")?"#277fe6":c,-.96,0,0,.65,.13,.39);for(let y of[-1,1]){v&&d(Oe,[S,.48,0],[1.17,.97,.42*y],.027),u(Xe,S+.12,.39,.28*y,.21,.17,.09),u(Oe,S+.14,.39,.34*y,.106,.124,.083),u("#ffffff",S+.18,.43,.41*y,.039,.039,.03),m&&d(Oe,[-.44,0,.12*y],[-2.1,-.13,.13*y],.045);let M=f[+(y>0)],A=[.46,0,0],b=[-.75,0,0],E=[.25,.25,1.45*y],P=[-.94,.18,1.52*y],O=[-.5,.04,2.65*y];if(v){for(let C of[-1,1])M.part("round",w,C*.67,.05,y*1.16,.89,.13,C>0?1.39:1.07),M.part("ball","#155c80",C*.77,.07,y*1.58,.57,.16,.62),M.part("ball",Xe,C*.75,.08,y*1.55,.34,.18,.38);continue}M.tri(A,b,E,c),M.tri(b,P,E,o("macaw")?Ns:c),M.tri(E,P,O,w);for(let C=0;C<6;C++){let I=[-.16-C*.13,.21,y*1.38],U=[-.48-C*.24,.02,y*(2.84-C*.23)],N=[U[0]+.08,.12,U[2]-y*.32];M.tri(I,[I[0]+.29,.24,y*1.53],N,w),M.tri(I,N,U,C%2?w:c),M.tri(I,U,[N[0]-.31,.09,N[2]],w)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),_=o("shellback","pangolin","monitor","tortoise","gecko"),S=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),w=_?.42:v?1.93:1.29,y=w+(v?1.33:_?.14:.56),M=v?1.38:1.14,A=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(A);let b=o("panda","fox","raccoon","horse","yak")?Oe:c,E=o("deer","gazelle","elk","fox","cat","coyote"),P=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),O=_?.76:1,C=_?.45:m||S?1.03:E?.66:.83,I=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),U=E?.635:.79;xn(a,"x",[[-1.48,w,0,.01,.02],[-1.32,w+.02,0,U*.64,C*.68],[-.99,w+.05,0,U*.94,C],[-.61,w+.05,0,U*.98,C*.9],[-.28,w+.06,0,U*.91,C*.82],[.26,w-.02,0,U,C*.98],[.73,w,0,U,C*1.05],[1.13,w,0,U*.76,C*.78],[1.37,w,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,c,I?Xe:null),_||xn(a,"y",[[.69,w-C*.38,0,.58,U*.79],[.77,w+.22,0,.66,U*.91],[M-.39,w+(y-w)*.49,0,v?.51:.52,.43],[M-.22,y-.12,0,.4,.4],[M,y+.21,0,.29,.3]],10,c);let N=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),z=P?.34:o("cat","hare","snowhare","sunhare")?.19:.24;xn(a,"x",[[M-.63,y,0,.025,.025],[M-.48,y+.03,0,.44,.47*O],[M-.22,y+.04,0,.62,.63*O],[M+.13,y+.02,0,.67,.68*O],[M+.37,y-.01,0,.61,.58*O],[M+.54,y-.11,0,.5,.43*O],[M+.72,y-z+.015,0,.35,.27],[M+.92,y-z,0,.26,.19,I?Xe:c],[M+1,y-z,0,.02,.02,I?Xe:c]],n==="lite"?8:n==="ultra"?16:12,c,I?Xe:null),m||h(Oe,M+.94,y-z+.085,0,.095,.103,.19);for(let k of[-1,1]){for(let F of[-1,1]){let L=f[+(k*F>0)],B=F*(_?1.02:.82),R=k*(_?.66:.39),H=_?.15:m?.32:v?.13:.2,q=m||_?.22:1,Z=(it,W,V,$)=>[B+it*q,w*W,R,V*H,V*H*.87,$],K=P&&!_?Xe:b;xn(L,"y",[Z(0,1.19,1.06),Z(F<0?-.06:0,.98,v?2.6:1.65),Z(F<0?.08:-.08,.74,v?2.08:1.48),Z(F<0?.12:-.06,.62,1.5),Z(F<0?-.18:.03,.44,1.02),Z(F<0?-.16:.02,.37,1.14,b),Z(-.06,.21,.77,K),Z(-.06,.14,.9,K),[B+.04,.16,R,m?.34:.19,m?.34:.15,Oe],[B+.06,.02,R,m?.35:.22,m?.34:.17,Oe],[B+.06,.015,R,.01,.01,Oe]],7,c)}o("raccoon","panda","badger")&&u(Oe,M+.27,y+.09,k*.49,.31,.26,.18);let D=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",T=N?1.31:P?.82:1;if(h(Oe,M+.43,y+.11,k*.52,.181*T,.223*T,.148),a.tri([M+.57,y+.23,k*.56],[M+.39,y+.31,k*.601],[M+.13,y+.39,k*.665],Oe),a.tri([M+.31,y+.16,k*.651],[M+.41,y+.32,k*.598],[M+.13,y+.39,k*.665],Oe),h(D,M+.49,y+.08,k*.599,.143*T,.168*T,.094),u(Oe,M+.51,y+.12,k*.633,.095*T,.12*T,.083),u("#ffffff",M+.568,y+.183,k*.698,.062,.062,.046),u("#fff4bd",M+.45,y-.003,k*.688,.037,.035,.024),N&&(u("#ed9e83",M+.21,y-.132,k*.639,.13,.068,.049),a.tri([M+.64,y-.25,k*.46],[M+.85,y-.25,k*.33],[M+.6,y-.186,k*.48],Oe)),P&&!_){let F=[M-.37,y-.01,k*.54];for(let L=0;L<(n==="ultra"?7:4);L++){let B=F[0]-.15*L,R=y-L*(y-w)*.19;a.tri([B,R+.21,k*.22],[B+.12,R-.26,k*.27],[B-.46,R-.36,k*.22],o("horse","donkey")?Oe:c)}}if(!_&&!m&&(u(Xe,M+.39,y-.112,k*.504,.224,.115,.122),a.tri([M+.65,y-.095,k*.525],[M+.12,y-.01,k*.627],[M+.26,y-.21,k*.638],Xe)),m)u(c,.78,y,k*.62,.52,.75,.34),d(Xe,[1.48,y-.28,k*.41],[2.38,y-.64,k*.52],.12),d(Xe,[2.38,y-.64,k*.52],[2.67,y-.36,k*.56],.08);else if(!_)if(o("panda","redpanda","bear"))h(b,M-.17,y+.55,k*.48,.243,.294,.255),u("#945453",M-.01,y+.59,k*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let F=[M-.49,y+.84,k*1.05],L=[M-.19,y+.36,k*.29],B=[M-.15,y+.38,k*.88],R=[M-.26,y+.77,k*.63],H=[M-.54,y+.54,k*.66];a.tri(L,B,R,c),a.tri(B,R,F,c),a.tri(H,F,B,c),a.tri(H,R,F,c),a.tri([M-.14,y+.44,k*.53],[M-.15,y+.45,k*.79],[M-.38,y+.762,k*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let F=o("hare")?1.25:o("donkey")?.86:.62,L=[M-.19,y+.38+F*.89,k*.56],B=[M+.1,y+.46,k*.18],R=[M+.05,y+.37,k*.61],H=[M-.38,y+.36,k*.37];a.tri(B,R,L,c),a.tri(R,H,L,b),a.tri(H,B,L,c),a.tri([M+.11,y+.52,k*.27],[M+.09,y+.47,k*.54],[M-.098,y+.38+F*.69,k*.515],"#ee927e")}else u(b,M-.23,y+.48,k*.42,.24,.25,.23);if(o("deer","elk")?bc(a,k,M,y+.4,o("elk")?1.3:1,"#92613b",Xe):o("longhorn","yak","muskox","bison")?Mc(a,k,M,y+.28,!1,Xe,Oe):o("goat","ibex","gazelle")&&d(Xe,[M,y+.26,k*.36],[M-.38,y+1.38,k*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let F=0;F<9;F++){let L=F%2?.43:.19;u(Xe,F*.205-1.02,w+C*L,k*U*(.966-.43*L*L),.115,.079,.05)}}if(m&&(d(c,[1.7,y,0],[2,.36,0],.25),d(c,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&xn(a,"x",[[-1.08,w+.34,0,.19,.22],[-1.49,w+.16,0,.24,.18],[-1.66,w-.21,0,.01,.01]],8,c,Xe),o("sunhare","snowhare")){for(let k of[-1,1])u(c,M-.13,y+.97,k*.38,.25,.86,.24),u("#fba083",M+.02,y+1,k*.38,.14,.69,.15);u(Xe,-1.39,w+.27,0,.49,.51,.49)}if(o("pangolin")){for(let k=-3;k<=3;k++)for(let D of[-1,0,1])a.part("cone",k%2?"#945939":"#d89349",k*.38,w+.77-D*D*.28,D*.51,.42,.82,.46);d(c,[-1,w,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let k of[-1,1])u("#30cfbe",.22,.39,k*.87,.93,.19,.89),u("#fff68c",.28,.53,k*1.09,.34,.1,.35),d(Oe,[.83,.53,0],[1.44,1.13,.45*k],.05);if(o("redpanda")){for(let k of[-1,1])u(Xe,M+.21,y+.28,k*.54,.27,.18,.16);for(let k=0;k<7;k++)u(k%2?Xe:c,-1.34-k*.27,w+.13*k,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,w+.39,0,1.29,.91,.89);for(let k=-1;k<=1;k++)a.part("cone","#ffb47d",k*.5,w+1.29,0,.23,.81,.27)}if(S)for(let k=-1;k<=1;k++)u(c,k*.69,w+.43,0,.74,.76,.91);if(o("panda")){for(let k of[-1,1])for(let D of[-1,1])u(Oe,.78*D,w*.73,k*.47,.39,.51,.36);xn(a,"x",[[.34,w,0,.823,.86],[.63,w,0,.84,.93],[.94,w,0,.8,.85]],10,Oe)}if(o("camel","bison","yak","muskox")&&u(c,o("camel")?-.2:.58,w+.59,0,.82,.83,.74),o("lion")){h("#84391f",.72,y,0,.51,.99,.99);for(let k=0;k<12;k++){let D=k*Ni/6;a.tri([1,y+.61*ln(D-.42),.61*ye(D-.42)],[1,y+.61*ln(D+.42),.61*ye(D+.42)],[.48,y+1.28*ln(D),1.28*ye(D)],k%2?"#c25a24":"#89341e")}}if(o("tortoise")){h("#754123",-.17,w+.18,0,1.28,.73,.99);for(let k of[-1,1])for(let D=-1;D<=1;D++)u("#cc943d",D*.61-.19,w+.67-.15*D*D,k*.46,.36,.18,.32)}if(o("horse","donkey")&&d(Oe,[.24,w+.55,0],[1,y+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let k=_?.22:o("horse","donkey")?.54:w+1.02,D=[];for(let T=0;T<8;T++){let F=o("raccoon")&&T%2?Oe:o("fox")&&T>3?Xe:o("horse","donkey")?b:c,L=o("fox","raccoon")?.21+.21*ye(T*.6):.19,B=T===7?.012:T===6?.12:L;D.push([-1.18-T*.23,w+(k-w)*T/7-.31*ye(T*.5),.17*ye(T*.7),B,B,F])}xn(a,"x",D,8,c)}}l.add(a.finish(),f[0].finish(),f[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let x=new i;if(e)for(let m of[-1,1])x.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let _=m*.41;x.tri([_-.13,.12,0],[_+.13,.12,0],[_-.35,.48+.17*ln(m*3),0],"#ffe39c"),x.part("ball","#fff3c3",_-.35,.5+.17*ln(m*3),0,.09,.09,.09)}let g=x.finish();return g.material=g.material.clone(),g.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(g),l.userData.base=l.scale.x,l}function Wd(i,t,e,n){let s,r=[],c,o=[],l,a,f;function u(x){for(let g of r){t.remove(g),g.children[3]&&(g.children[0].material.dispose(),g.children[3].material.dispose());for(let m of g.children)m.geometry.dispose()}if(s=x,c=null,o=[],r=x?u5[x.fauna||x.culture].split(" ").map((g,m)=>Gd(i,g,m===2,f)):[],x){let g=x.cold?"snowhare:fff7ea":x.dry?"sunhare:f6c777":["coral","palm","canal"].includes(x.type)?"shellback:57b7af":["forest","sakura","pine"].includes(x.type)?"redpanda:de5626":["spore","crystal","sky"].includes(x.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let _=Gd(i,g,g.startsWith("glowmoth"),f);_.userData.base*=m,r.push(_)}}x&&r.push(p5(i,x,f));for(let g of r)g.visible=!1,t.add(g)}function h(x,g,m){l=g,a=m;let _=Math.round(g/384)*384,S=Math.round(m/384)*384,v=155,w=!1;for(let b of x.districts){let E=Zo(g-b.x,m-b.z);E<v&&(_=b.x,S=b.z,v=E,w=b.kind==="town")}if(!w&&v===155&&(Zo(_-g,S-m)>155||x.sites.some(b=>Zo(_-b.x,S-b.z)<305))){c="empty",o=[];return}let y=_+","+S;if(y===c)return;c=y,o=[];let M=n.get(x)?.blocks||[];for(let b of[-1,1])for(let[E,P]of[[8,b<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let O=_+E*b,C=S+P;if(coastDistance(x,O,C)<10||M.some(([U,N,z])=>(U-O)**2+(N-C)**2<(z+5.5)**2))continue;let I=e(x,O,C);if(!(Math.abs(I-e(x,O+3,C+3))>1.7||Math.abs(I-e(x,O-3,C-3))>1.7)){o[+(b>0)]=[O,C];break}}o[2]=[_,S,w];let A=x.name.endsWith(" Ring");o[5]=A?[4,x.name==="Heron Ring"?-112:112]:[_,S+(w?31:0)];for(let[b,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let P=_+b,O=S+E;if(!(coastDistance(x,P,O)<17||M.some(([C,I,U])=>Zo(C-P,I-O)<U+10))&&!(Math.abs(e(x,P+5,O)-e(x,P-5,O))>3)){o[3]=[P,O],o[4]=[P+4,O+2];break}}}let d=0,p;return(x,g,m,_,S=Ho,v="balanced")=>{d+=Math.min(.25,Math.max(0,x-(p??x)))*S.speed,p=x;let w=d,y=g?.culture?g:null;if((y!==s||v!==f)&&(f=v,u(y)),!y)return;let M=m-y.x,A=_-y.y;(!c||Zo(l-M,a-A)>12)&&h(y,M,A);for(let b=0;b<r.length;b++){let E=r[b],P=o[b];if(E.visible=!!P,!P)continue;let[O,C]=P,[I,U,N,z]=E.children;if(b===5){let R=w*.55,H=O+2.6*ln(R),q=C+8*ye(R),Z=ye(E.userData.beat*w),K=e(y,H,q)+7.65+1.09*ye(2*R)+.16*Z;E.position.set(y.x+H,K,y.y+q),E.rotation.set(.19*ln(R),Math.atan2(-8*ln(R),-2.6*ye(R)),-.095*ye(2*R),"YXZ");let it=Z*(.31+.24*ln(1.6*w))-.18;U.rotation.x=it,N.rotation.x=-it,E.scale.setScalar(E.userData.base*(1+.1*S.play));continue}let{dark:k,magic:D,play:T,power:F}=S,L=.5+.5*ye(2*w+b),B=I.material;if(B.color.setRGB(1,1,1).lerp(S.stone,F*.61),B.emissive&&B.emissive.copy(S.glow).multiplyScalar((.018+.058*L)*F),z.visible=F>.07,z.scale.setScalar(F*(.86+.17*L)),z.material.emissive&&z.material.emissive.copy(S.glow).multiplyScalar(.46+.54*L),E.scale.set(1+T*.21,1+k*.41+T*.12*ye(w*6),1+T*.21).multiplyScalar(E.userData.base),b===2||E.name==="glowmoth"){let R=w*.38+y.id+b,H=b>2?4:P[2]?6:22,q=O+H*ye(R),Z=C+(b>2?4:22)*ln(R);E.position.set(y.x+q,e(y,q,Z)+(b>2?4:P[2]?10:32)+2*ye(2*R),y.y+Z),E.rotation.set(.16,Math.atan2(22*ye(R),H*ln(R)),.04*ln(R),"YXZ"),U.rotation.x=ye(7*w)*(.44+.29*ln(R*3)),N.rotation.x=-U.rotation.x}else{let R=w*(b?.53:.42)+(b>2?b*.3:b*Ni)+y.id*.5,H=O+1.84*ye(R),q=C+2.53*ln(R),Z=ye(w*(b?6:5)+b);E.position.set(y.x+H,e(y,H,q),y.y+q),E.rotation.y=Math.atan2(2.53*ye(R),1.84*ln(R)),E.position.y+=D*(.46+.42*ye(w*3+b))+T*Math.abs(Z)*.74,I.position.y=.056*Z*Z,I.rotation.z=.047*ye(2*R),U.position.x=.18*Z,N.position.x=-U.position.x,U.position.y=.13*Math.max(0,ln(w*(b?6:5)+b)),N.position.y=.13*Math.max(0,-ln(w*(b?6:5)+b))}}}}var{sin:ue,cos:qi,PI:qd,hypot:oo,atan2:Ih}=Math,Ve="#ffbd35",In="#fff5cb",Vn="#132039",hr="#83ffed",Xd="#a52e46",Dh={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Fc(i){return Object.keys(Dh).find(t=>Dh[t].includes(i.id))}var m5={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function g5(i,t){let e=[];for(let[n,s]of Object.entries(m5))for(let r of s){let c=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[a,f]=c.points[l],u=oo(a,f),h=n==="mermaid"?195:390,d=c.x+a*(1+h/u),p=c.y+f*(1+h/u);if(!(t(d,p).offshore<h*.81||e.some(x=>oo(x.x-d,x.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function Fi(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function x5(i,t,e){let n=new re,s=new i,r=(o,...l)=>s.part("round",o,...l),c=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",a=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let h=0;h<5;h++)r(o,1.12+h*.33,5.28-h*.66,-.53,.66,.94,.69);s.part("cliff",a,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Ve,0,6.63,0,1.28,.22,1.2);for(let h of[-1,1])r(Vn,h*.44,5.97,1.21,.16,.232,.093),r(In,h*.42,6.07,1.28,.061,.061,.05),s.part("cone",Ve,h*.73,7.2,.57,.21,1.13,.23),s.bar(a,[h*.78,4.7,0],[h*1.43,3.42,.21],.31),s.bar(l,[h*1.43,3.42,.21],[h*1.56,2,.74],.24),r(hr,h*.99,5.54,.9,.13,.3,.13);for(let h=-2;h<=2;h++)r(Ve,h*.35,4.21+.11*Math.abs(h),.84,.14,.14,.14);s.part("ball",hr,0,7.34,.84,.35,.79,.26);for(let h=0;h<7;h++)r(h%2?a:"#36bfc7",-.32*h,2.26-.22*h,.64+h*.68,1.21-h*.12,.81-h*.06,1.04);let f=new i;for(let h of[-1,1])f.tri([-.46,0,0],[h*2.21,1,2.25],[.53,0,.33],hr);let u=Fi(n,f);u.position.set(-1.94,1,4.6),c.push(h=>u.rotation.x=ue(h*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Ve,o*4,7.7,8.64,2.35,2.57,1.33),r(Vn,o*4,7.7,9.81,.83,1.93,.61),r(In,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",Xd,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,a=o*qd/4,f=[0,-4,0];for(let h=1;h<=10;h++){let d=[0,-4+h*2.6,10*ue(h*.33)];l.bar(h%2?Xd:"#882957",f,d,3.4-.3*h),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*h,1.45-.103*h,1.3-.08*h,.55),f=d}let u=Fi(n,l);u.position.set(ue(a)*12,-2,qi(a)*12),c.push(h=>u.rotation.set(.23*ue(.71*h+o),a,.32*qi(.88*h+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,a=5.2-o*.19;l.part("round","#186875",0,0,0,a,a,4.2),l.part("ball",hr,0,.45,0,a*1.03,a*.8,1.13),l.part("cone",Ve,0,a+.9,0,a*.4,4,a*.35);let f=Fi(n,l);c.push(u=>f.position.set(4*ue(u+o*.5),13*Math.exp(-o*.3)+4.5*ue(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(In,[o*3,3,-1],[o*6,11,-7],1.12),r(Ve,o*4.1,2.24,4.48,1.7,1.4,1.2),r(Vn,o*4.2,2.2,5.47,.56,1,.53),r(In,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Ve,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Ve,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?hr:"#0897a5");for(let l=0;l<4;l++)s.part("cone",In,o*4,-3,l*2,.81,3,.78)}c.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Ve,6*o,4,34,1.55,1.68,1.25),r(Vn,6.5*o,4,34.4,1.03,1.39,1.12),r(In,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=ue(o*3)*11,a=qi(o*1.4)*11,f=22+ue(o)*4;s.bar("#815034",[l,12,a],[l+2,f,a],.83);for(let u=0;u<8;u++)s.tri([l+2,f,a],[l+2+7*qi(u*.79),f-1,a+7*ue(u*.79)],[l+2+3*qi(u*.79+.5),f+2,a+3*ue(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let a=new i,f=new i;for(let h of[-1,1]){if(s.tri([h*2,0,3],[h*(o?9:6),-.95,-4],[h*2,-1,-3],l),r(o?hr:Ve,2.27*h,.23,6.39,.49,.55,.55),r(Vn,2.4*h,.26,6.47,.41,.45,.46),r(In,2.66*h,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,x=1.22+.42*ue(d*1.35),g=3.3*Math.sqrt(1-(p/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",h*g,x,p,.14,.24,.46)}if(a.tri([0,0,1],o?[h*6,0,-3]:[0,h*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(Vn,[h*3.09,.77,d*.6+1],[h*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)f.part("ball","#c1faff",h*.025*d*d,1.3*d-.087*d*d,ue(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=Fi(n,a);if(u.position.z=-12,c.push(h=>{o?u.rotation.x=.5*ue(h):u.rotation.y=.74*ue(h*2.53)}),o){let h=Fi(n,f);h.position.set(0,2.55,3),c.push(d=>h.scale.setScalar(Math.max(.001,1.74*ue(d*.79)-.72))),n.scale.setScalar(2.17)}}return Fi(n,s),n.userData.tick=o=>{for(let l of c)l(o)},n}function v5(i,t){let e=new re,n=new i,s=t==="dragon",r=t==="griffin",c=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=c?"#ab76e1":s?Ve:In,a=(p,...x)=>n.part("round",p,...x),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(xn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),xn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),xn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,c?"#f7d5cc":o],[0,2.25,5.31,.62,.5,c?"#efb7bd":o],[0,2.25,5.47,.05,.03,c?"#efb7bd":o]],14,r?In:o),r&&(n.part("ball",Ve,0,2.57,4.61,.89,.7,1.17),n.part("cone",Ve,0,2.19,5.21,.38,1.22,.43)),c){let p=[];for(let x=0;x<=24;x++){let g=.36*(1-x/24)*(x%4===1?.79:1);p.push([0,3.84+x*.12,3.74+x*.031,g,g,x%4===1?In:x%4===2?"#e68532":Ve])}xn(n,"y",p,8,Ve);for(let x of[-1,1])for(let g=0;g<6;g++){let m=3.88-g*.44,_=2.5-g*.364,S=x*(.66-.035*g);xn(n,"z",[[0,m-.23,_+.43,.45,.38],[S,m,_,.54,.51],[S*1.36,m-.15,_-.55,.51,.45],[S*1.25,m-.57,_-1.05,.42,.34],[S*.91,m-1.06,_-1.33,.26,.26],[S*.89,m-1.4,_-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][g%3],"#6451b1")}}if(!c)for(let p=0;p<6;p++){let x=3.88-p*.58,g=2.56-p*.39,m=c?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?Ve:In;for(let _ of[-1,1]){let S=[0,x,g],v=[_*.9,x-.42,g-.12],w=[_*(s?.15:.83),x+(s?.95:-.78),g-(s?1.37:1.83)];n.tri(S,v,w,m),n.tri(v,w,[_*.57,x-1,g+.13],c?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(a(Vn,p*.95,3.1,3.83,.26,.37,.29),a(c?"#2094be":Ve,p*1.03,3.04,3.93,.194,.272,.211),a(Vn,p*1.07,3.12,3.98,.141,.213,.17),a("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],Vn),!r){a(Vn,p*.43,2.49,5.34,.092,.089,.115);for(let x=0;x<3;x++)n.part("ball",s?Ve:hr,p*1.097,2.66+.096*x,3.38-.24*x,.073,.087,.105)}if(s){Mc(n,p,0,0,!0,In,Ve);for(let x=0;x<4;x++)n.tri([p*.93,3-x*.36,2.94],[p*.83,3.56-x*.36,2.16],[p*2.43,3.94-x*.69,1.48],x%2?Ve:"#e55736")}xn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?In:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?Vn:"#ef9a90");for(let x=0;x<2;x++){let g=new i,m=s?Vn:Ve;xn(g,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,x?-.13:.21,.51,.68],[0,-1.16,x?-.11:.33,.396,.44],[0,-1.7,x?.09:-.24,.289,.36],[0,-1.91,x?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let _=Fi(e,g);_.position.set(p*.84,-.4,x?1.94:-1.96),u.push(S=>_.rotation.x=c?p*(x?1:-1)*.36*ue(S*3):.91+.12*ue(S*2+x))}if(!c){let x=new i;for(let m=0;m<9;m++){let _=M=>[p*(4+7*ue(M*.26)),1.52*ue(M*.48),3-M*.95],S=M=>[0,0,1.6-.42*M],v=_(m),w=_(m+1);x.tri(S(m),v,S(m+1),o),x.tri(S(m+1),v,w,s?"#da5242":"#90432c"),x.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],w,r?In:Ve);let y=[p*3.96,.49,1.17];if(r){let M=[v[0]+p*.91,v[1]-.02,v[2]-.74];x.tri(y,v,M,"#e59a46"),x.tri(y,M,w,m%2?In:"#ffd99a")}else x.tri(S(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],S(m+1),"#ee6d35");m%2===0&&x.bar(s?Vn:Ve,S(m),v,.094)}let g=Fi(e,x);g.position.y=.84,u.push(m=>g.rotation.z=p*(.22+.6*ue(m*(s?1.8:2.7))))}}let h=new i;if(c)for(let p=-1;p<=1;p++){let x=.41*p;xn(h,"y",[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],[1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],[x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let x=.85-p*(s?.052:.09);h.part("ball",c?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,c?-p*.51:.19*p,-p*(c?.27:.78),x,x,.98),s&&h.part("cone",Ve,0,.19*p+x,-p*.78,.47,1.42,.47)}let d=Fi(e,h);return d.position.z=-2.46,Fi(e,n),e.userData.tick=p=>{d.rotation.y=.36*ue(p*1.86);for(let x of u)x(p)},e}function y5(i,t){let e=[];for(let s=0;s<14;s++){let r=new re;for(let c of[-1,1]){let o=new t;o.tri([0,0,.41],[c*1.39,.16,.22],[0,0,-.63],s%3?Vn:In),o.tri([0,0,-.63],[c*1.39,.16,.22],[c*2.2,0,-.6],Vn),Fi(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,c,o)=>{let l=(s+n)/34,a=Math.floor(l),f=l-a,u=ue(a*517+n)*qd,h=qi(u),d=ue(u),p=7+Math.floor(8*(.5+.499*ue(a*183+n)));for(let[x,g]of e.entries()){if(g.visible=x<p&&f<.39,!g.visible)continue;let m=(f-.19)*1570-6*x,_=(x%2?1:-1)*(3+x*3)+ue(a+n)*60;g.position.set(r+h*m-d*_,c+36+ue(x*4.2)*6+1.37*ue(s+x),o+d*m+h*_),g.rotation.y=Ih(h,d),g.children[0].rotation.z=.66*ue(s*10+x),g.children[1].rotation.z=-g.children[0].rotation.z}}}function Yd(i,t,e,n,s){let r=g5(n,s),c=y5(i,t),o=new Map;function l(d,p=0){let x=d==="mermaid"?d+p:d;if(!o.has(x)){let m=d in Dh?v5(t,d):x5(t,d,p);i.add(m),o.set(x,m)}let g=o.get(x);return g.visible=!0,g}let a,f;function u(d,p){let x=Math.floor(d/1500),g=Math.floor(p/1500),m=Math.imul(x,73856093)^Math.imul(g,19349663);if(m!==a){a=m,f=null;let _=Math.abs(Math.sin(m*1e-4)*12345)%1,S=x*1500+750,v=g*1500+750;_<.36&&s(S,v).offshore>480&&!r.some(w=>oo(S-w.x,v-w.z)<1100)&&(f={kind:_<.16?"shark":_<.26?"whale":_<.3?"kraken":_<.34?"serpent":"isleback",x:S,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(_=>oo(_.x-d,_.z-p)<580)||f}function h(d,p,x,g,m){c(d,x,g,m);for(let A of o.values())A.visible=!1;if(p?.culture){let A=Fc(p);if(!A)return;let b=p.sites.find(D=>D.kind==="town"&&oo(D.x+p.x-x,D.z+p.y-m)<252);if(!b)return;let E=l(A),P=A==="unicorn",O=A==="dragon",C=d*(P?.39:O?.18:.26)+(P?-.71:p.id*.07),I=P?3.2:O?64:52,U=P?9:38,N=b.x+I*ue(C),z=b.z+(P?20:-22)+U*qi(C),k=P?1.04:O?2.37:1.74;E.scale.setScalar(k),E.position.set(p.x+N,e(p,N,z)+(P?3.87:O?58+6*ue(C*2):49+4*ue(C*2)),p.y+z),E.rotation.set(0,Ih(I*qi(C),-U*ue(C)),P?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let _=u(x,m);if(!_)return;let S=oo(_.x-x,_.z-m);if(S>560)return;let{kind:v,size:w}=_,y=l(v,_.id),M=d*(v==="shark"?.34:.13);if(v==="mermaid")y.position.set(_.x,.19*ue(d*1.72),_.z),y.rotation.y=.25*ue(d*.71);else{let A=v==="shark"||v==="whale"||v==="serpent";y.scale.setScalar(w*(v==="whale"?2.17:1));let b=A?31*ue(M):0,E=A?12*qi(M):0;y.position.set(_.x+b,(v==="shark"?-1.45:0)+w*.92*ue(d*1.14)-Math.max(0,S-410)*.35,_.z+E),y.rotation.y=A?Ih(31*qi(M),-12*ue(M)):.29*ue(d*.44)}y.userData.tick(d)}return h.sites=r,h}var{sin:ci,cos:ki,hypot:_5,PI:jd}=Math;function Zd(i,t,e){function n(_){let S=new t,v=_?"#172238":"#407599",w="#e1fdff";S.part("round",v,0,0,0,1.12,1,3),S.part("round",w,0,-.41,.55,.92,.67,2.43),_||S.part("ball",v,0,-.17,2.99,.49,.29,.86),S.part("ball",v,0,0,-2.47,.59,.48,1.85),S.tri([0,.9,.55],[0,_?3:1.87,-1.14],[0,.71,-1.28],v);for(let y of[-1,1])S.tri([0,0,-3],[y*1.74,0,-4.3],[0,0,-4.14],v),S.tri([y*.8,0,1.1],[y*2,-.65,-.67],[y*.9,-.47,-.47],v),S.part("ball",_?w:"#142336",y*.87,.16,1.77,.105,_?.27:.09,_?.53:.13);return S.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let _ of[-1,1])r.tri([0,0,.45],[_*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,_*.43,-1.41],[0,0,-1.19],"#ffb548");let c=r.finish(),o=Array.from({length:8},()=>c.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let _ of[-1,1]){for(let S=-1;S<=1;S++)l.bar("#cd361c",[_*.42,.34,S*.24],[_*1.22,0,S*.53],.094);l.part("ball","#ff7431",_*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",_*.25,.74,.31,.11,.15,.11)}let a=l.finish();function f(_){let S=new re,v=["#ff9930","#66edf7","#36253c"][_];for(let w of[-1,1]){let y=new t,M=[.66,.98,1.67][_];y.tri([0,0,.34],[w*M,0,.64],[w*M*.7,0,-.22],v),y.tri([0,0,.36],[w*M*.71,0,-.22],[0,0,-.62],v),y.tri([0,0,.34],[w*M,0,.64],[w*M*.92,0,.83],_===1?"#dafefe":"#372036"),y.part("ball","#272535",0,0,0,.08,.09,_===1?.81:.44),S.add(y.finish())}return S}let u=[f(0),f(1),f(2)],h=[...s,...o,a,...u];for(let _ of h)i.add(_),_.visible=!1;let d,p,x,g,m;return(_,S,v,w,y,M,A)=>{for(let k of h)k.visible=!1;if(S?.type==="ridge")return;let b=_5(v-d,w-p);if((S!==x||d===void 0||b>(S?48:168))&&(m=_,d=v,p=w,x=S,g=M),!S){if(A<220)return;let k=7*Math.max(0,1-(_-m)*2,((b||0)-96)/60),D=ki(d*8e-4+p*4e-4)>.32;for(let[T,F]of o.entries()){let L=(_+d*.003+p*.005+100)%8.3-T*.107;if(L>1.28||L<0)continue;let B=23+9*L+T*.8,R=9+6*ci(T*2.3),H=9.6*L*(1.28-L)-.37-k;F.visible=H>-.64,F.position.set(d+B*ki(g)-R*ci(g),H,p+B*ci(g)+R*ki(g)),F.rotation.set(-Math.atan2(9.6*(1.28-2*L),9),jd/2-g,0,"YXZ")}for(let T=0;T<3;T++){if(T===2?!D:T<2&&D)continue;let F=s[T],L=_*(T===2?.64:1.34)+T*.49,B=34+25*ci(L*.51)+T*5,R=18*ki(L*.51)-T*7,H=ci(L)*(T===2?2.7:3.64)-k;H<-.95||(F.position.set(d+B*ki(g)-R*ci(g),H,p+B*ci(g)+R*ki(g)),F.rotation.set(-.55*ki(L),jd/2-g+Math.atan2(18*ci(L*.51),25*ki(L*.51)),0,"YXZ"),F.visible=!0)}return}let E=d-S.x,P=p-S.y;if(coastDistance(S,E,P)<36){let k=E+5*ki(_*.81),D=P+5*ci(_*.63);coastDistance(S,k,D)>2&&!quay(S,k,D)&&!S.cold&&(a.visible=!0,a.position.set(S.x+k,e(S,k,D),S.y+D));return}if(S.cold)return;let C=y>.47?2:S.wet?1:0,I=_*(C===2?1.28:.71),U=u[C],N=E+10*ci(I),z=P+7*ki(I*.71);U.position.set(S.x+N,e(S,N,z)+(C===2?11:2.5)+ci(I*2),S.y+z),U.visible=!0,U.rotation.y=Math.atan2(10*ki(I),-4.97*ci(I*.71)),U.children[0].rotation.z=.83*ci(_*(C===1?36:13)),U.children[1].rotation.z=-U.children[0].rotation.z}}function Jd(i,t,e,n,s,r,c,o){let{x:l,z:a}=e,f=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),h=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,x,g,m,_]=Li(t),S="#ffbd40",v="#774434",w="#384157",y=(U,N)=>n(l+U,a+N),M=(U,N,z,k,D,T,F)=>i.part("box",U,l+N,z,a+k,D,T,F),A=(U,N,z)=>i.blocks.push([l+U,a+N,z]),b=(U,N,z,k,D,T)=>i.part("cylinder",U,l+N,z,a+k,D,T,D);function E(U,N,z){b(v,U,N+5,z,.28,12),i.tri([l+U,N+11,a+z],[l+U+11,N+9,a+z+2],[l+U,N+5,a+z],"#e43528")}if(e.kind==="port"){c(i,t,l,a,n,s,r),r&&o(i,l,a,n,t);let U=e.shore-a,N=e.sign;M(v,0,1.85,U+26*N,14,1,100);for(let z=-24;z<76;z+=2){let k=U+N*z;if(r&&M(z%4?"#ba814c":"#cf9359",0,2.39,k+1*N,14,.12,1.92),z%12===0)for(let D of[-1,1])b(v,6.8*D,0,k,.73,8),r&&b("#f7d392",6.8*D,3.4,k,.81,.72)}for(let z of[-1,1]){let k=z*24,D=N*86,T=y(k,D);zn(i,t,l+k,T,a+D,-z*Math.PI/2,1.08,r,!1,"shed"),A(k,D,12);for(let F=0;F<4;F++){let L=z*(12+5*(F%2)),B=(101+5*Math.floor(F/2))*N;M("#ce8842",L,y(L,B)+1.8,B,4,4,4),M(v,L,y(L,B)+2,B,4.2,.5,4.2)}E(z*6,4,U+N*72)}return}if(e.kind==="farm"){let U=y(0,-45);if(zn(i,t,l,U,a-45,0,1.36,r,!1,"shed"),A(0,-45,17),t.alien){for(let N of[-39,39])for(let z of[-9,26])zn(i,t,l+N,y(N,z),a+z,-Math.sign(N)*Math.PI/2,.92,r,!1,"shed"),A(N,z,11);return}for(let N of[-1,1]){for(let z=0;z<5;z++){let k=N*(17+z*13);M(u?"#935933":"#ae733f",k,y(k,23)+.08,23,11,.3,96);for(let D=0;D<7;D++){let T=D*14-20,F=y(k,T);if(b(v,k,F+3,T,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",l+k,F+8,a+T,5,u?17:5,5),r&&!u)for(let L=-1;L<=1;L++)i.part("ball","#ff7531",l+k+L*2,F+7,a+T+4,.88,.88,.88)}}for(let z of[1,3])M(v,N*44,y(0,75)+z,75,68,.5,.7);for(let z=0;z<=6;z++)M(v,N*(10+z*11),y(0,75)+1.9,75,1,4,1)}return}let P=y(0,0);function O(U,N,z,k){let D=y(U,N);if(b(p,U,D+z/2-2,N,k,z+5),A(U,N,k+.7),b(x,U,D+z,N,k*1.1,3),i.part(d?"round":h?"roof":"cone",g,l+U,D+z+(d?2:k),a+N,k*1.29,k*(d?1.22:2.3),k*1.29),r)for(let T=0;T<8;T++){let F=T*Math.PI/4;i.part("box",w,l+U+Math.sin(F)*k,D+z-7,a+N+Math.cos(F)*k,1.7,6,.75,F)}E(U,D+z+k*(d?1.18:1.88),N)}let C=f?-104:-30,I=f?2.5:1.82;if(zn(i,t,l,y(0,C),a+C,0,I,r,!0),A(0,C,I*10.5),f){for(let U of[-1,1])O(U*43,C,46,11);for(let U of[-1,1]){for(let N of[-24,104]){let z=U*98;c(i,t,l+z,a+N,n,s,r),r&&o(i,l+z,a+N,n,t)}M(p,U*187,P+12,0,8,25,374),M(p,U*100,P+12,187,174,25,8),M(p,U*94,P+12,-187,188,25,8);for(let N=-180;N<=180;N+=8)if(A(U*187,N,6),A(N,-187,6),Math.abs(N)>13&&A(N,187,6),M(x,U*187,P+26,N,9,5,4),U>0)for(let z of[-187,187])M(x,N,P+26,z,4,5,9);for(let N of[-187,187])O(U*187,N,42,13);O(U*22,187,39,12)}if(r)for(let U of[-1,1]){for(let N of[4,21,23])M(x,U*105,P+N,191.1,153,N===21?.64:1.31,.94),M(x,U*191.1,P+N,0,.94,N===21?.64:1.31,362);for(let N=0;N<4;N++){let z=U*(48+N*36);M(x,z,P+10,191,4.7,26,3.5),M(g,z,P+22,191,6,1.38,4.52),M(m,z,P+16,192.95,2.76,9,.46),i.tri([l+z-1.38,P+11.5,a+193.2],[l+z,P+8.44,a+193.2],[l+z+1.38,P+11.5,a+193.2],m);for(let k of[-1,1])i.tri([l+z,P+18,a+193.4],[l+z+k,P+15,a+193.4],[l+z,P+12,a+193.4],k>0?S:_)}}M(m,0,P+24,187,33,14,10),M(S,0,P+25,192,6,7,1)}else for(let U of[-1,1])for(let N=0;N<6;N++){let z=U*26,k=N*12+6;M("#316538",z,y(z,k)+1.6,k,6,3.5,12),i.part("ball","#639642",l+z,y(z,k)+4,a+k,3,4,3)}}var{PI:tn,sin:me,cos:vn}=Math,Yi=2*tn,le="#ffbe3f",yi="#fff2a3",yn="#121733",Kn="#1d4265",Lh="#f32c23",Dn="#6a3026",Fs="#a1502e",ao="#197d85",b5="#fff1c7";function sn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function kc(i,t,e){for(let n=0;n<8;n++){let s=n*tn/4,r=(c,o)=>t(me(c)*e*o,vn(c)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),yi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),le)}}function $d(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(c,o)=>{if(!i.visible)return;let l=c*(o?8:4);for(let a=0;a<s.count;a++){let f=r[a*3],u=r[a*3+1],h=r[a*3+2],d=e?-f/6:(-.58-h)/3,p=me(l-6*d)*d;e?s.setXYZ(a,f,u+.24*p,h+.73*p):s.setXYZ(a,f+.38*p,u+.23*p+(o?.7:0)*d,h)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function Kd(i,t){if(i.paintedPeople)return ad();let e=new t.Group,n=new t.Group,s=[],r=[],c=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,a=new i,f=new i,u=new i,h="#ffb888",d="#d36b55",p="#221b38",x="#493254",g="#956080",m="#15244a",_="#147a8c",S="#40dfd3",v="#d51a40",w="#8d183e",y="#ffefd4";function M(D,T,F=10){let L=([B,R,H,q],Z)=>[R*me(Z*Yi/F),B,q+H*vn(Z*Yi/F)];for(let B=1;B<T.length;B++)for(let R=0;R<F;R++){let H=T[B-1],q=T[B];sn(D,L(H,R),L(H,R+1),L(q,R+1),L(q,R),H[4])}}function A(D,T,F,L,B){let R=D.finish();return R.position.set(F,L,B),T.add(R),R}M(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,Kn],[3.27,.51,.38,0,m],[4.13,.72,.46,0,Kn],[4.48,.79,.39,0,m],[4.6,.31,.27,0,h],[5,.26,.26,0]],12);for(let D of[-1,1]){l.tri([0,3.38,.45],[D*.44,4.49,.4],[0,4.5,.5],y),l.tri([0,3.38,.45],[D*.66,4.11,.3],[D*.44,4.49,.4],_),l.bar(le,[0,3.38,.46],[D*.44,4.49,.41],.034),l.part("round",_,D*.74,4.35,0,.36,.23,.38),l.part("ball",le,D*.74,4.45,.02,.35,.15,.39);for(let q=0;q<3;q++)l.part("ball",le,D*(.18+.09*q),3.49+.2*q,.425,.059,.064,.052);for(let q=-3;q<=3;q++){let Z=q*.46,K=(it,W)=>[D*(.74+.356*vn(it)),4.4-W,.38*me(it)];l.tri(K(Z-.23,0),K(Z+.23,0),K(Z,.34+.04*vn(q*tn)),q%2?le:yi)}let T=new i,F=new i,L=new i,B=new i;M(T,[[-1.72,.168,.16,.08,yn],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,Kn],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,yn],[.12,.217,.22,0]]),hd(F,D,yn,Fs,Dn,le),M(F,[[-.64,.218,.22,0,Dn],[-.5,.256,.29,-.028,le],[-.455,.27,.3,-.029,Dn],[-.322,.286,.29,-.015,yn],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),F.part("box",le,D*.196,-1.251,0,.046,.122,.18);for(let q=0;q<4;q++){let Z=-.62-.139*q;F.bar(Fs,[D*.103,Z,.19],[-D*.103,Z-.117,.196],.026)}let R=A(T,e,D*.285,3.38,0);R.rotation.z=D*.034,s.push(R),c.push(A(F,R,0,-1.61,.065)),M(L,[[-1.14,.16,.181,0,Kn],[-1.025,.193,.194,0,yn],[-.94,.196,.208,0,Kn],[-.89,.23,.23,0,m],[-.54,.211,.216,0,Kn],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),M(B,[[-1.063,.127,.16,0,Dn],[-.824,.123,.153,0,le],[-.793,.14,.165,0,ao],[-.439,.211,.203,0,le],[-.398,.22,.209,0,Dn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,Kn],[.097,.183,.172,0]]);for(let q=0;q<3;q++)B.part("ball",yi,D*.18,-.467-.11*q,.042,.04,.046,.045);B.part("round",Dn,0,-1.01,0,.146,.203,.194),B.part("ball",le,D*.138,-.989,0,.042,.103,.104);for(let q=0;q<4;q++){let Z=.13-.083*q;B.bar(h,[0,-1.102,Z],[-D*.056,-1.303+.024*Math.abs(q-1),Z+.024],.044)}B.bar(h,[-D*.076,-.953,.126],[-D*.123,-1.114,.191],.069);let H=A(L,n,D*.763,4.332,0);H.rotation.z=D*.113,r.push(H),o.push(A(B,H,0,-1.012,0))}M(l,[[2.79,.65,.48,0,w],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Dn],[3.38,.6,.46,0,le],[3.42,.56,.44,0]]),l.part("box",le,.05,3.265,.5,.48,.27,.084),l.part("box",Dn,.05,3.265,.56,.31,.132,.06),l.bar(Dn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Dn,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Fs,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",le,.61,3.06,-.61,.076,.08,.053),M(l,[[4.27,.49,.51,0,w],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,w],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),kc(l,(D,T)=>[D-.26,T+4.48,.74],.225);let b=D=>[-.87+.96*D,2.68+1.096*D,-.565-.057*D];for(let[D,T,F,L]of[[0,1,.169,Dn],[0,.1,.192,le],[.8,.85,.19,le],[.92,1,.192,le],[1,1.11,.131,y],[1.11,1.16,.132,yi]])l.bar(L,b(D),b(T),F);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let D=0;D<16;D++){let T=D/15;l.part("ball",D%2?le:yi,.16+.51*T,3.211-.142*me(tn*T)+.322*T,.51-.263*T*T,.043,.038,.05)}l.part("round",S,.396,3.106,.48,.061,.116,.065);let E=A(l,n,0,0,0);M(a,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,h],[.41,.638,.568,.16,h],[.8,.765,.702,.07,h],[1.19,.739,.72,.02,h],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),a.part("round",p,0,.964,-.191,.84,.911,.78);let P=(D,T,F=0)=>[D,T,.783-.58*D*D+F];for(let D of[-1,1]){let B=function(R,H,q,Z,K,it){let W=V=>F(R+vn(V)*q,H+me(V)*Z,K);for(let V=0;V<14;V++)f.tri(F(R,H,K+.012),W(V*Yi/14),W((V+1)*Yi/14),it)};a.part("ball",h,D*.716,.61,.047,.15,.215,.15),a.part("ball",le,D*.79,.437,.12,.088,.096,.086),a.part("cliff",S,D*.79,.28,.12,.065,.21,.072);let T=(R,H,q=0)=>P(D*R,H,q),F=(R,H,q=0)=>T(R,H,q+.021),L=(R,H,q=0)=>F(.108+.417*R,.066*R-.035+(H?.145:-.117)*me(tn*R)**.68,q);for(let R=0;R<10;R++){let H=R/10,q=(R+1)/10;sn(f,L(H,0),L(q,0),L(q,1),L(H,1),"#fff9eb");let Z=K=>{let it=L(K,1,.083);return it[1]+=.022+.038*K,it};sn(f,L(H,1,.082),L(q,1,.082),Z(q),Z(H),yn)}B(.301,.005,.131,.15,.016,yn),B(.301,-.009,.111,.117,.032,"#007483"),B(.301,-.051,.097,.067,.048,S),B(.301,.034,.062,.094,.061,yn),B(.3-D*.061,.07,.041,.045,.097,"#fffff5"),B(.348,-.063,.021,.02,.087,yi),f.tri(F(.399,.13,.082),F(.472,.067,.08),F(.599,.142,.051),yn),f.tri(F(.429,.119,.083),F(.508,.059,.081),F(.557,.179,.049),yn),a.tri(T(.101,.969,.014),T(.432,1.065,.013),T(.285,.969,.025),p),a.tri(T(.285,.969,.025),T(.432,1.065,.013),T(.592,1.02,.003),p);for(let R=0;R<3;R++){let H=.38+R*.056;a.tri(T(H,.569,.01),T(H+.029,.616,.011),T(H+.045,.614,.016),"#ec917e")}}a.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),a.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let D=0;D<8;D++){let T=(R,H)=>P(.357*R-.174,.365+.063*(2*R-1)**2+.023*R-(1-R)*R*H,-.024),F=D/8,L=(D+1)/8;sn(a,T(F,0),T(L,0),T(L,.302),T(F,.302),"#7f283d");let B=R=>{let H=T(R,.138);return H[2]+=.014,H};a.tri(T(F,0),T(L,0),B((F+L)/2),y)}function O(D,T,F,L,B,R){let[H,q,Z]=D,K=[H+(T[0]-H)*.39+L,q+(T[1]-q)*.42,Z+(T[2]-Z)*.39+B],it=X=>[K[0]+X*F*B/.22,K[1],K[2]-X*F*L/.22],W=it(-1),V=it(1),$=[K[0]+L*.43,K[1],K[2]+B*.43];a.tri(D,W,$,R),a.tri(D,$,V,p),a.tri(W,T,$,p),a.tri($,T,V,R),a.tri(W,D,V,p),a.tri(W,V,T,p);let rt=X=>$.map((et,nt)=>et+(T[nt]-et)*X+(nt===0?L:nt===2?B:0)*.046);a.tri(W,rt(.06),rt(.19),g)}for(let D=-5;D<=5;D++){let T=tn+D*.324;O([.68*me(T),1.42,.67*vn(T)-.13],[1.02*me(T+.19),.13+.23*vn(D*2),1.05*vn(T+.19)-.09],.251,.213*me(T),.213*vn(T),D%3?x:g)}for(let[D,T,F]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])O([D,1.61,.51],[T,F,.86-.88*T*T],.191,.05,.226,x);M(a,[[1.37,.92,.85,0,w],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,yn],[2.16,.04,.04,0]],14);let C=(D,T,F=0)=>{let L=.5+.5*vn(3*D),B=.73+T*(.94-.47*L);return[B*me(D),1.371+F+.585*T*T*L+.117*me(D),B*vn(D)]};for(let D=0;D<30;D++){let T=Yi*D/30,F=Yi*(D+1)/30;for(let L of[.5,1])sn(a,C(T,L-.5),C(F,L-.5),C(F,L),C(T,L),L<1?Kn:yn);sn(a,C(T,1),C(F,1),C(F,1,.08),C(T,1,.08),le)}for(let D of[-1,1]){let T=D<0?-1.018:1.209;a.part("round",_,0,1.864,T,.369,.345,.112),kc(a,(F,L)=>[F,1.864+L,T+D*.128],.348)}for(let D=0;D<30;D++){let T=D*Yi/30,F=(D+1)*Yi/30;sn(a,C(T,.851,.028),C(F,.851,.028),C(F,.906,.028),C(T,.906,.028),v),D%2===0&&a.tri(C(T,.85,.031),C(F,.85,.031),C((T+F)/2,.72,.031),le)}let I=(D,T)=>[-.69-1.89*D+.206*me(D*tn)+T,1.626+3.19*D-1.97*D*D+T*.887,-.476+.273*me(D*tn)];for(let D=0;D<16;D++){let T=D/16,F=(D+1)/16;a.bar(yi,I(T,0),I(F,0),.025);for(let L of[-1,1]){let B=.393*L*me(T*tn),R=.393*L*me(F*tn);sn(a,I(T,0),I(F,0),I(F,R),I(T,D%3?B:B*.39),D>12?y:L<0?_:S),a.tri(I(T,.16*B),I(F,R),I(F,.71*R),L<0?S:y)}}for(let D=0;D<10;D++){let T=(B,R)=>[-.89-1.47*B+.28*me(tn*B)+R*.4,1.72+.52*B+.44*me(tn*B)+R,-.66-.39*B],F=D/10,L=(D+1)/10;sn(a,T(F,0),T(L,0),T(L,.22*me(tn*L)),T(F,.22*me(tn*F)),D>7?yi:v),a.tri(T(F,0),T(L,0),T(L,-.14*me(tn*L)),le)}for(let D of[-1,1])for(let T=0;T<4;T++){let F=T*.091;O([D*(.578+F),1.369,.463-F],[D*(.622+F),.496-T*.136,.521-F],.136,D*.064,.12,x)}let U=A(a,E,0,4.718,0),N=A(f,U,0,.768,0);U.scale.set(.717,.722,.721);for(let D of[-1,1]){let T=(L,B)=>[D*(.057+L*(.581+.58*B)+B*.17),2.965-B*(1.59-.36*L),-.59-.54*B+L*L*.616];for(let L=0;L<6;L++){let B=L/6,R=(L+1)/6;for(let[H,q,Z]of[[0,.69,m],[.69,.889,_],[.889,.942,le],[.942,1,yn]])sn(u,T(B,H),T(R,H),T(R,q),T(B,q),Z);u.tri(T(B,.69),T(R,.69),T((B+R)/2,.852),S)}let F=(L,B)=>[.46+L*(D===1?2.44:.85),4.558-.82*L+.16*me(L*7)+B*(1-L*.36)-(D<0?.47*L:0),-.59-L*(D===1?2.4:2.93)];for(let L=0;L<14;L++){let B=L/14,R=(L+1)/14;sn(u,F(B,-.26),F(B,.26),F(R,.26),F(R,-.26),L===12?le:D===1?v:w),sn(u,F(B,.26),F(B,.31),F(R,.31),F(R,.26),L===12?y:"#ff7151")}}let z=(D,T,F=0)=>[-.655+D*.934-T*(1.32-.61*D)+.13*me(T*tn),4.547-T*(2.77-.63*D+.162*vn(D*6*tn))-.145*D,-.633-T*(1.61+.22*me(D*tn))+.094*vn(D*6*tn)*T-F];for(let D=0;D<18;D++){let T=D/18,F=(D+1)/18,L=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let B=1;B<L.length;B++){let R=L[B-1],H=L[B],q=[m,Kn,_][D%3];sn(u,z(T,R),z(F,R),z(F,H),z(T,H),D===0||D===17?le:B<5?q:B===5?ao:B===6?S:B===7?le:yn)}D%3===0&&u.tri(z(T,.865,.018),z(F,.865,.018),z((T+F)/2,.574,.018),yi)}kc(u,(D,T)=>z(.49+.71*D,.424-.37*T,.088),.44),$d(n,u,!1);let k=n.userData.tick;return e.userData.tick=(D,T,F)=>{if(!e.visible)return;k(D,T),N.scale.y=1-.972*Math.max(0,1-Math.abs(D%4.38-3.91)*12),U.rotation.y=(T?.036:.164)*me(D*1.42),U.rotation.z=.039*me(D*1.32)+(T?.045*s[0].rotation.x:0),U.rotation.x=T?.038*me(D*9):.047*me(D*1.84),E.position.y=.029*me(D*2.55);let L=T?F===void 0?s[0].rotation.x/.69:me(F):0,B=.69*Math.abs(L),R=Math.min(1,Math.max(0,(B-.28)/.22)),H=1.61*(1-vn(B))+1.67*(1-vn(.31*B))+.046*B+.19*Math.abs(L)*R;n.position.y=.54-H;for(let q=0;q<2;q++){let Z=.69*(q?-L:L);s[q].position.y=3.38-H,c[q].rotation.x=Z<0?-Z*.69:Z*.36,o[q].rotation.x=-.186-(T?.31*Math.max(0,-r[q].rotation.x):.032*me(D*1.93+q))}},{group:e,legs:s,arms:r}}function Qd(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,u,h)=>{let[d,p,x]=s[f];return[u*p*(.62+h*.38),-1.3+h*(x+1.3),d]},c=[Dn,Fs,Dn,Fs,le,Kn,Kn,le];for(let f=0;f<s.length;f++){for(let u of[-1,1])if(f){for(let d=0;d<8;d++)sn(n,r(f-1,u,d/8),r(f,u,d/8),r(f,u,(d+1)/8),r(f-1,u,(d+1)/8),c[d]);let h=(d,p)=>{let x=r(d,u,1);return x[1]+=p,x};n.bar(Kn,h(f-1,0),h(f-1,1.02),.127),n.bar(Fs,h(f-1,1),h(f,1),.145),n.bar(le,h(f-1,.5),h(f,.5),.053)}if(f)sn(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)sn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),c[u])}n.part("box",Kn,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",le,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",ao,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let u of[.88,1.71])n.part("box",yi,f*u,4.04,-8.59,.67,1.21,.12),n.part("box",le,f*u,4.03,-8.68,.78,.093,.08),n.part("box",yi,f*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",le,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Dn,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",yn,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(le,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[h,d,p]=r(u,f,.75);n.part("round",le,h,d,p,.16,.29,.29),n.part("round",yn,h+f*.09,d,p,.14,.2,.2)}}n.part("round",ao,0,2.36,-8.77,.96,.98,.15),kc(n,(f,u)=>[f,2.36+u,-8.97],.95),n.bar(Fs,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",le,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",yn,f*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([f*.41,5.5,10.31],[f*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[f*.48,4.79,10.45-u*.4],u%2?le:yi)}n.part("cylinder",Dn,0,9.62,0,.25,16.8,.25),n.bar(Fs,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(Dn,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(le,[f*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let h=u/8,d=(u+1)/8,p=m=>[f*3.37*m,15.75-m*13.35,4.86*m],x=p(h),g=p(d);n.bar(yn,x,g,.061),n.tri(x,g,[x[0]+f*.44,x[1]-.9,x[2]-.99],u%2?le:Lh)}}let o=(f,u,h=0)=>[f,u,.36+2.34*me((u-5.44)*tn/9)-h];for(let f=0;f<18;f++){let u=5.44+.5*f;for(let[h,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=f===1||f===16?le:f===0||f===17||h!==-4.21?ao:b5;sn(n,o(h,u),o(d,u),o(d,u+.5),o(h,u+.5),p)}}let l=(f,u)=>o(u*me(f),9.95+vn(f)*u,.112);for(let f=0;f<32;f++){let u=Yi*f/32,h=Yi*(f+1)/32;sn(n,l(u,2.09),l(h,2.09),l(h,2.44),l(u,2.44),Lh)}for(let f=0;f<8;f++){let u=f*tn/4;for(let h of[-1,1]){let d=(g,m)=>o(g*me(u)+m*vn(u),9.95+g*vn(u)-m*me(u),.26),p=f%2?1.99:3.31,x=h<0?Kn:ao;n.tri(d(0,0),d(.79,h*.49),d(.79,0),x),sn(n,d(.79,0),d(.79,h*.49),d(.5*p+.395,h*.245),d(.5*p+.395,0),x),n.tri(d(.5*p+.395,h*.245),d(.5*p+.395,0),d(p,0),x)}}n.part("ball",le,0,17.98,0,.34,.34,.34),e.add(n.finish());let a=new i;for(let f=0;f<10;f++){let u=f/10,h=u+.1,d=(p,x)=>[-6*p,16.63+x*(.95-.32*p)+.16*me(5*p),0];sn(a,d(u,-1),d(h,-1),d(h,1),d(u,1),f===2?le:Lh)}return $d(e,a,!0),e}function zc(i,t,e,n,s,r,c){let[o,l,a,f,u]=Li(t),h=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let _ of[-1,1])for(let S of[-1,1])d.push([_*24,S*24,S>0?Math.PI:0]),(!h||_===S)&&d.push([_*51,S*(22+4*r()),S>0?Math.PI:0]),!h&&r()>.28&&d.push([_*(22+4*r()),S*51,-_*Math.PI/2]);let p=t.sites.find(_=>_.x===e&&_.z===n&&["port","town"].includes(_.kind)),x=t0(t);if(p)M5(i,t,e,n,s,c,p);else if(x>.42)for(let _ of[-1,1])for(let S of[-1,1]){let v=e+_*50,w=n+S*49;(x>.79||_===S)&&roadDistance(t,v,w)>16&&coastDistance(t,v,w)>30&&d.push([_*50,S*49,S>0?Math.PI:0])}let g=(t.style+Math.floor(r()*d.length))%d.length;for(let[_,[S,v,w]]of d.entries()){let y=e+S,M=n+v,A=_===g?1.05:.87+.13*r();zn(i,t,y,s(y,M),M,w,A,c,_===g),i.blocks.push([y,M,A*10.6+.6])}if(!c)return;let m=eo(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&k1(i,t,e,n+45,s),p&&wd(i,t,e,n,s,h);for(let _ of[-1,1]){let S=n+_*35,v=s(e,S);for(let y of[-1,1]){let M=e+13*y,A=s(M,S);i.part("cylinder",l,M,A+7+m/2,S,.45,16+m,.45),i.part("ball",u,M,A+15+m,S,.9,1.41,.9),i.part("roof",a,M,A+16.5+m,S,1.72,1.5,1.72),i.blocks.push([M,S,1.25])}if(h||t.alien)continue;let w=(y,M=0)=>[e-13+y*26,v+14+m-7*y*(1-y)-M,S+.18*M];for(let y=0;y<10;y++)i.bar(l,w(y/10),w((y+1)/10),.1),i.tri(w((y+.1)/10),w((y+.9)/10),w((y+.5)/10,2.7),[f,o,u][y%3])}}function t0(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function M5(i,t,e,n,s,r,c){let o=c.kind==="town",l=t0(t),a=Math.round((o?32:17)*l),f=[];for(let p of[1,-1])for(let x of[-1,1])f.push([51*p,51*x,x>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let x=78+p*26;for(let g of[0,1])for(let m of[-1,1])for(let _ of[-1,1])!o&&g===1||f.push(g?[_*24,m*x,_*-Math.PI/2]:[m*x,_*24,_>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let x of[-1,1])for(let g of[-1,1])f.push([x*p,g*51,g>0?Math.PI:0],[g*51,x*p,-g*Math.PI/2]);let u=0,h=[0,0,0,0],d=new Map;for(let[p,x,g]of f){if(u>=a)break;let m=e+p,_=n+x;if(coastDistance(t,m,_)<32||roadDistance(t,m,_)<17||t.sites.some(M=>M!==c&&Math.hypot(m-M.x,_-M.z)<(M.kind==="capital"?294:180)))continue;let S=s(m,_);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([M,A])=>Math.abs(S-s(m+M,_+A))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+_));zn(i,t,m,S,_,g,v,r),i.blocks.push([m,_,10.6*v+.6]),u++;let w=Math.abs(p)>Math.abs(x)?p:x,y=(w===p?0:2)+(w>0?1:0);if(h[y]=Math.max(h[y],Math.abs(w)),r&&Math.min(Math.abs(p),Math.abs(x))===51){let M=Math.abs(p)>=Math.abs(x)?0:1,A=M+","+Math.sign(p)+","+Math.sign(x),b=M?x:p;d.set(A,{axis:M,along:b,side:Math.sign(M?p:x)})}}for(let{axis:p,along:x,side:g}of d.values()){let m=(_,S)=>{let v=Math.sign(x)*_,w=g*37.5+S,y=e+(p?w:v),M=n+(p?v:w);return[y,s(y,M)+.17,M]};for(let _=5;_<Math.abs(x);_+=4){let S=m(_,-1.8),v=m(_,1.8),w=m(_+4,1.8),y=m(_+4,-1.8);i.tri(S,v,w,"#ab885f"),i.tri(S,w,y,"#ab885f")}}r&&h.forEach((p,x)=>{let g=(m,_)=>{let S=x%2?m:-m,v=e+(x<2?S:_),w=n+(x<2?_:S);return[v,s(v,w)+.14,w]};for(let m=65;m<p;m+=4){let _=g(m,-5),S=g(m,5),v=g(m+4,5),w=g(m+4,-5),y=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(_,S,v,y),i.tri(v,w,_,y)}})}function e0(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[c,o,l,a,f]=Li(t);for(let u=0;u<e.n;u++)for(let h of[-1,1]){let[d,p]=e.point(36+u*e.step,h*22),x=.78+.12*Math.abs(Math.sin(d+p));if(zn(i,t,d,n(d,p),p,r-h*Math.PI/2,x,s,u===e.n-1&&h===1),i.blocks.push([d,p,10.6*x+.6]),!s)continue;let g=36+u*e.step,m=(y,M)=>{let[A,b]=e.point(g+y,h*M);return[A,n(A,b)+.13,b]},_=m(-2,4),S=m(2,4),v=m(2,16),w=m(-2,16);if(i.tri(_,S,v,"#b79064"),i.tri(_,v,w,"#b79064"),u===0||u===e.n-1){let[y,M,A]=m(-7,8);i.part("cylinder",o,y,M+3,A,.22,6,.22),i.part("ball",f,y,M+6,A,.81,1,.81),i.part("roof",l,y,M+7,A,1,.7,1)}}}function n0(i,t,e,n,s,r,c,o){let{sin:l,cos:a,PI:f,max:u,min:h}=Math,d=2*f,p=s(e,n),x="#f4b23c",g="#ffe985",m="#a05b33",_="#ffeecc",S="#233856",v="#1e8a97",[w,y,M]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[S,v,"#f97889"],A=(T,F,L)=>[e+T,p+F,n+L],b=(T,F,L,B,R,H,q,Z,K=0)=>i.part(T,F,...A(L,B,R),H,q,Z,K),E=(T,F,L)=>i.blocks.push([e+T,n+F,L]),P=(T,F)=>s(e+T,n+F)-p,O=(T,F,L,B,R,H=R,q=R)=>b(c?"round":"ball",T,F,L,B,R,H,q),C=(T,F,L,B=3)=>b("cylinder",T,0,F,0,L,B,L),I=(T,F,L,B,R,H,q,Z=0)=>b("box",T,F,L,B,R,H,q,Z),U=(T,F,L,B)=>i.bar(T,A(...F),A(...L),B),N=(T,F,L,B)=>i.tri(A(...F),A(...L),A(...B),T);function z(T,F,L,B,R){let H=h(P(F,L)-6,B-3);b("cliff",T,F,(B+H)/2,L,R,B-H,R),E(F,L,R+.9)}function k(T,F,L,B,R=0,H=0,q=0,Z=d){let K=c?32:12,it=c?6:3;function W(V,$){let rt=q+(Z-q)*V/K,X=d*$/it,et=L+B*a(X),nt=a(rt)*et,ot=l(rt)*et,lt=l(X)*B,_t=ot*a(H)-lt*l(H),dt=ot*l(H)+lt*a(H);return[nt*a(R)-dt*l(R),F+_t,nt*l(R)+dt*a(R)]}for(let V=0;V<K;V++)for(let $=0;$<it;$++){let rt=W(V,$),X=W(V+1,$+1);N(T,rt,W(V,$+1),X),N(T,rt,X,W(V+1,$))}}function D(T,F,L,B,R,H,q){N(H,T,F,R),N(H,F,B,R),N(q,T,R,L),N(q,R,B,L)}switch(o){case"orrery":{z(w,0,0,25,19),C(x,24,20),C(v,29,14,7),O(g,0,82,0,18);for(let T=0;T<3;T++){let F=30+11*T,L=.5*T+.07*t.style,B=T===1?-.8:.39+T*.42;if(k(T===1?y:x,82,F,1.8,L,B),O(T===2?M:y,F*a(L),82,F*l(L),5+T),c){O(_,-F*a(L),82,-F*l(L),3);for(let R=0;R<12;R++){let H=R*d/12;b("ball",T===0?g:x,a(H)*F*a(L)-l(H)*F*l(B)*l(L),82+l(H)*F*a(B),a(H)*F*l(L)+l(H)*F*l(B)*a(L),2,2,2)}}}if(c)for(let T=0;T<8;T++){let F=a(T*f/4)*46,L=l(T*f/4)*46;z(w,F,L,18,4),b("cone",x,F,24,L,5,14,5),O(g,F,32,L,1.8)}break}case"fossil":{for(let T=0;T<8;T++){let F=-49+13*T,L=l(T*.65)*7,B=.68+.44*l(T*.45),R=P(L,F);O(_,L,R+36*B,F,5*B,5*B,10);for(let H of[-1,1]){let q=L+22*H*B,Z=P(q,F);E(q,F,3.1);let K=[q,Z-3,F],it=[L+H*28*B,R+21*B,F],W=[L,R+36*B,F];c?(U("#e9cd9d",K,it,2.65*B),U(_,it,W,3.3*B),b("ball",_,...it,4*B,4*B,4*B),b("cone",_,L+4*H,R+42*B,F,3,15*B,3)):(N(_,K,it,[q-5*H,R+19*B,F+3]),N(_,it,W,[q-5*H,R+19*B,F+3]))}}O(_,-5,25,52,20,19,17),O("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let T of[-1,1])if(O(S,-5+T*10,26,64,6,7,6),U(_,[-5+11*T,35,49],[-5+19*T,62,29],4.5),c)for(let F=0;F<5;F++)b("cone",_,-5+9*T,10,52+F*4,2,9,2);break}case"falls":{let T=["#445c74","#617f83","#526573"];for(let F=-3;F<=3;F++){let L=F*17,B=-30+F*F*3,R=108-F*F*8+l(F*4)*10;if(z(T[(F+3)%3],L,B,R,19),b("cliff","#69af47",L,R,B,16,5,15),c)for(let H=0;H<7;H++){let q=H*d/7,Z=L+12*a(q),K=B+12*l(q);b("ball",H%2?"#408146":"#91c940",Z,R+3,K,6,6,6),F&&U("#377c4a",[Z,R,K],[Z+2,R-23*r(),K+5],1)}}for(let[F,L,B]of[[109,-14,8],[69,-1,15],[34,10,20]]){let R=F>90?68:F>40?33:2;if(R>2&&(I("#416273",0,R/2,L-4,B*2+11,R,28),E(0,L,15)),I("#4bbad8",0,(F+R)/2,L,B*2,F-R,6),c)for(let H=-5;H<=5;H++){let q=H*B*.2;I(H%2?"#85ecfa":"#b9fbff",q,(F+R)/2,L+3.2,.5+r(),F-R,.8),b("ball","#e4ffff",q,R+1,L+5,4,r()*6+1,5)}}b("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let T of[-1,1])if(z(w,18*T,0,28,11),U(x,[T*18,21,0],[T*48,81,0],6),U(g,[T*48,81,0],[T*30,108,0],5),O(y,T*30,108,0,8),c)for(let F=1;F<7;F++){let L=35+F*7,B=T*(25+F*3.5);D([B,L,0],[B+10*T,L+14,1],[B+7*T,L,0],[B+18*T,L+20,0],[B+9*T,L+6,3],_,M)}if(I(m,0,86,0,88,5,6),I(x,0,22,0,47,10,11),c)for(let T=-8;T<=8;T++){let F=T*4;U(g,[F,22+u(0,Math.abs(F)-17)*2,0],[F,89,0],.44),b("ball",y,F,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let T=o==="icegate",F=T?"#70bfdc":"#cea279",L=T?"#d5ffff":"#f9dca1";k(F,40,39,7,0,0,0,f),k(L,40,45,2,0,0,0,f);for(let B of[-1,1])if(z(F,39*B,0,43,10),I(L,39*B,40,0,22,5,23),z(F,58*B,-14,60,8),b("cone",L,58*B,77,-14,9,35,9),c)for(let R=0;R<7;R++){let H=B*(24+R*5),q=15+R*3,Z=P(H,q)+8+r()*37;z(F,H,q,Z,4),b(T?"cone":"box",L,H,Z+2,q,7,T?25:5,7),T||b("ball","#699755",H,Z+6,q,5,2,5)}if(T){k("#affaff",49,16,1.6);for(let B=0;B<6;B++)U(_,[0,49,0],[a(B*f/3)*19,49+l(B*f/3)*19,0],1.4)}else if(O(g,0,80,0,10),k(x,80,15,2),c)for(let B=0;B<11;B++){let R=B*f/10;U(x,[a(R)*16,80+l(R)*16,0],[a(R)*28,80+l(R)*28,0],1.6)}break}case"orchid":case"lotus":{let T=o==="orchid",F=T?88:24;z("#317953",0,0,F,T?7:13);for(let L=0;L<18;L++){let B=L*2.4,R=L%3,H=63-R*15,q=F-16+R*9,Z=(K,it,W)=>[K*a(B+W),it,K*l(B+W)];if(D([0,q,0],Z(H*.66,q+10,-.48),Z(H*.66,q+10,.48),Z(H,q+18+R*11,0),Z(H*.64,q+3,0),R===0?"#429b69":M,R===0?"#207052":R===1?"#d24b86":_),c&&R!==0){let K=Z(12+r()*9,F+20+r()*14,0);U(x,[0,F,0],K,.82),O(g,...K,2.6)}if(T&&R===0){let K=Z(45,q+10,0),it=Z(45,q-23,0);U("#68a558",K,it,.9),O(y,...it,4,8,4)}}O(x,0,F+5,0,15,12,15),O(g,0,F+23,0,9,14,9);break}case"windmill":{z(_,0,0,72,21),C(w,71,21),b("cone",y,0,84,0,22,28,22),C(x,46,23,4),O(x,0,99,0,3),O(m,0,62,22,6);let T=i.rotor=new i.constructor;for(let F=0;F<4;F++){let L=F*f/2+.4+t.style*.22,B=(R,H)=>[R*a(L)-H*l(L),R*l(L)+H*a(L),0];T.bar(m,B(1,0),B(52,0),1.6);for(let R=0;R<6;R++){let H=10+7*R,q=R===4?M:_;T.tri(B(H,0),B(H+7,0),B(H,12),q),T.tri(B(H+7,0),B(H+7,12),B(H,12),q),c&&T.bar(x,B(H,0),B(H,12),.4)}}if(c)for(let F=0;F<16;F++){let L=F*f/8;I(w,l(L)*18,56,a(L)*18,4,7,1,L),I(g,l(L)*18.6,56,a(L)*18.6,2,5,1,L),b("cylinder",m,l(L)*22,49,a(L)*22,.52,6,.52)}break}case"forge":{z("#582c3a",0,0,32,28),C("#fa5825",32,29),I(S,0,42,0,61,18,29),I("#713944",0,51,0,65,3,32);for(let T of[-1,1])N(S,[30*T,35,15],[30*T,52,15],[54*T,52,0]),N(S,[30*T,35,-15],[30*T,52,-15],[54*T,52,0]),N("#fb8447",[30*T,52,15],[30*T,52,-15],[54*T,52,0]),z("#532b3e",T*43,-22,68,11),b("cone","#ff6c24",43*T,83,-22,8,38,8);if(I("#441c36",0,71,0,26,28,27),I(x,0,72,0,28,9,29),U(m,[0,77,0],[45,119,0],5),O(x,45,119,0,7),c)for(let T=0;T<42;T++){let F=r()*d,L=23+r()*32;b("ball",T%2?g:"#ff6827",a(F)*L,30+r()*47,l(F)*L,1.5,2.4,1.5)}break}case"nautilus":{z("#ed8564",0,0,27,21);let T=c?56:19;for(let F=0;F<T;F++){let L=F/T,B=-L*2.22*d,R=6+42*L*L,H=6+19*L,q=a(B)*R,Z=54+l(B)*R;O(F%2?_:M,q,Z,0,H,H,H*1.19),c&&F%4===0&&U(x,[q,Z,0],[q+a(B)*H*1.4,Z+l(B)*H*1.4,0],2)}if(O("#dcffff",0,54,14,10),c)for(let F=0;F<14;F++){let L=F*d/14,B=a(L)*43,R=l(L)*31;O(F%2?y:"#ffa080",B,P(B,R)+1,R,6,6+r()*11,5)}break}case"kites":{for(let T=-1;T<=1;T++){let F=T*19,L=T*33,B=115-T*T*37+T*7,R=T===0?M:T===1?y:v;z(m,F-21,L,B,2.6),O(x,F-21,B,L,4),O(R,F+9,B-8,L,24,11,10);for(let H of[-1,1])if(N(R,[F+20,B-8,L],[F+49,B-8+H*18,L],[F+39,B-8,L+3]),N(x,[F+6,B-8,L+H*7],[F+18,B-11,L+H*6],[F+24,B-16,L+H*18]),O(_,F-4,B-6,L+H*8,4),O(S,F-5,B-6,L+H*10,2.5),c)for(let q=0;q<5;q++)U(q%2?_:x,[F+7+q*4,B-2,L+H*6],[F+4+q*4,B-9,L+H*9],1);c&&U(x,[F-21,B,L],[F-14,B-8,L],.7)}break}case"hourglass":{z(w,0,0,12,33),C(x,13,36),C(w,100,36,7),C(x,96,36);let T=c?30:10;for(let F=0;F<T;F++){let L=F*d/T,B=(F+1)*d/T;N(F%2?"#ffbe53":g,[0,51,0],[a(L)*26,94,l(L)*26],[a(B)*26,94,l(B)*26]),c&&b("ball",x,a(L)*32,104,l(L)*32,2,4,2)}b("cone",x,0,27,0,27,30,27),U(g,[0,37,0],[0,56,0],1.5);for(let F=0;F<6;F++){let L=F*d/6;U(m,[a(L)*31,12,l(L)*31],[a(L)*31,102,l(L)*31],3.5),O(y,a(L)*31,108,l(L)*31,5)}b("cone",w,0,110,0,25,15,25),O(g,0,120,0,5);break}case"moth":{z(w,0,0,44,9),O(S,0,62,0,7,29,7),O(x,0,87,0,9);for(let T of[-1,1]){U(x,[0,85,0],[T*16,109,0],1.3),O(g,T*16,109,0,3);for(let F of[-1,1]){let L=(R,H,q)=>[T*R,66+F*H,q],B=51+17*F;if(D(L(0,0,0),L(25,55,-5),L(B,6,-7),L(B,49,-15),L(B*.66,20,9),w,y),D(L(8,5,2),L(27,43,1),L(B-8,10,0),L(B-3,41,-10),L(B*.66,20,11),M,x),O(w,...L(B*.66,20,12),9,10,4),O(y,...L(B*.66,20,15),6,7,3),c)for(let R=0;R<6;R++)b("ball",g,...L(B*R/8,7*R,-1),2,2,2)}}break}}}var{sin:vt,cos:Ct,sqrt:Bh,hypot:ji,atan2:wv,pow:i0,abs:Jt,max:qe,min:ti,PI:bn}=Math,en=2*bn,Mi=(...i)=>new tt(...i),Hn=i=>new Tt(i),w5={box:new Qs,ball:new Lo(1,0),round:new Lo(1,1),cylinder:new os(1,1,1,10),cone:new Do(1,1,9),roof:new Do(1,1,4,1,!1,bn/4),cliff:new os(.79,1,1,8)},fo=new ir({vertexColors:!0,flatShading:!0,side:En}),co=fo.clone();co.flatShading=!1;var Qo={value:0},Ko={value:Mi(0,-1e4,0)},Os=fo.clone(),Gc={value:Mi()};Os.onBeforeCompile=i=>{i.uniforms.guard=Ko,i.uniforms.focus=Gc,i.uniforms.brushMap=ho,i.uniforms.clock=Qo,i.vertexShader=`varying vec3 surface;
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
 `)};function S5(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let c=0;c<256;c++){let o=4*(r*256+c);for(let l=0;l<4;l++){let a=8<<l,f=c*a/256,u=r*a/256,h=Math.floor(f),d=Math.floor(u),p=(S,v)=>n[(S+a)%a+(v+a)%a*256+l*64],x=f-h,g=u-d,m=x*x*(3-2*x),_=g*g*(3-2*g);t[o+l]=255*((1-_)*((1-m)*p(h,d)+m*p(h+1,d))+_*((1-m)*p(h,d+1)+m*p(h+1,d+1)))}}let s=new tr(t,256,256);return s.magFilter=jn,s.minFilter=si,s.wrapS=s.wrapT=ui,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var ho=S5(),Vh=fo.clone();Vh.onBeforeCompile=i=>{Os.onBeforeCompile(i),i.uniforms.grain=ho,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var Hh=new tr(new Uint8Array(4),1,1);Hh.needsUpdate=!0;co.onBeforeCompile=function(i){i.uniforms.grain=ho,i.uniforms.routes={value:this.userData.routes||Hh},i.uniforms.cell={value:this.userData.cell||new Kt},i.uniforms.clock=Qo,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var lo=ee?Ud({watch:Ko,focus:Gc,wind:Qo,grain:ho,blankRoad:Hh}):null;ee&&(Os.onBeforeCompile=lo.built(),Vh.onBeforeCompile=lo.cliffs,co.onBeforeCompile=lo.land);var fn=new $e,T5=Mi(0,1,0),Oc=Mi(),Uh=new Map;function _n(i){return i.isColor?i:(Uh.has(i)||Uh.set(i,Hn(i)),Uh.get(i))}var Gn=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),ee&&this.m.push(s.mat??yd(s))}tri(t,e,n,s){let r=_n(s);for(let c of[t,e,n])this.push(...c,r)}part(t,e,n,s,r,c,o,l,a=0){let f=w5[t],u=f.index,h=f.attributes.position,d=_n(e);fn.position.set(n,s,r),fn.scale.set(c,o,l),typeof a=="number"?fn.rotation.set(0,a,0):fn.quaternion.copy(a),fn.updateMatrix();let p=u?u.count:h.count;for(let x=0;x<p;x++)Oc.fromBufferAttribute(h,u?u.getX(x):x).applyMatrix4(fn.matrix),this.push(Oc.x,Oc.y,Oc.z,d)}bar(t,e,n,s){let r=Mi(...n).sub(Mi(...e)),c=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,c,s,new Ae().setFromUnitVectors(T5,r.normalize()))}finish(t=fo){let e=new Fe;e.setAttribute("position",new oe(this.p,3)),e.setAttribute("color",new oe(this.c,3)),ee&&e.setAttribute("mat",new oe(this.m,1)),this.sprays&&(ee||e.setAttribute("leafOffset",new je(Id(this),4)),e.setAttribute("uv",new je(Pd(this),2)),t=Ah(t)),e.computeVertexNormals();let n=new we(e,t);return n.castShadow=n.receiveShadow=!0,n}},zh=class extends ir{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},a0=new zh({vertexColors:!0,side:En}),Qn=class extends Gn{static paintedPeople=!ee;finish(t=a0){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,c=f=>Math.imul(Math.round(s[f]*5e3),73856093)^Math.imul(Math.round(s[f+1]*5e3),19349663)^Math.imul(Math.round(s[f+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,a=r.slice();for(let f=0;f<s.length;f+=3){let u=c(f);o[f/3]=l.get(u)??-1,l.set(u,f)}for(let f=0;f<r.length;f+=3){let u=0,h=0,d=0;for(let x=l.get(c(f));x>=0;x=o[x/3])Jt(s[f]-s[x])+Jt(s[f+1]-s[x+1])+Jt(s[f+2]-s[x+2])>5e-4||a[f]*a[x]+a[f+1]*a[x+1]+a[f+2]*a[x+2]<.54||(u+=a[x],h+=a[x+1],d+=a[x+2]);let p=1/(Bh(u*u+h*h+d*d)||1);r[f]=u*p,r[f+1]=h*p,r[f+2]=d*p}return e}},se=i=>(i=qe(0,ti(1,i)),i*i*(3-2*i)),Vc=384,_i=12;function Nh(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,c=vt(1.4*s+vt(r*1.7))*Ct(r-.7*vt(s)),o=vt(s*.47+r*.51)+Ct(r*.68-s*.22)+c*.7,l=vt(.014*t+n)*Ct(e*.012)+.5*Ct(t*.022-e*.018),a=vt(.008*t+.003*e+n)+vt(e*.009+n),f=se((o+.3)*.49),u=se((ji(t,e)-120)/410),h;switch(i.relief){case"grassland":h=27+20*vt(s*.69)+14*Ct(r*.98)+9*c;break;case"estuary":h=8+11*f+4*a;break;case"badlands":h=164*se((o-.3)*2.2)+57*se((o-1.1)*3)+34*c;break;case"glacier":h=64*f+93*se((Jt(vt(s*.54+r*.26))-.5)*3);break;case"ravine":h=142*se(Jt(vt(.55*s+.25*vt(r)))*1.5)+26*c;break;case"kopjes":h=21*f+144*se((o-1.32)*2.7);break;case"cordillera":h=64*f+45*(se(o+1.2)+se(o+.2)+se(o-.8))+86*Jt(a);break;case"limestone":h=90*f+40*se((a-.4)*1.7);break;case"alpine":h=(i.type==="ridge"?640:360)*f*f+68*Jt(a);break;case"karst":h=240*se((o-.94)*1.9)+60*f+46*c;break;case"table":h=125*se((o+.58)*2.1)+98*se((o-1.12)*1.6);break;case"crater":h=260*i0(qe(0,1-Jt(ji(t/i.w,e/i.h)-.36+.045*c)*5.7),2)+52*f;break;case"terrace":h=43*(se(o*2+2.3)+se(o*2+.3)+se(o*2-1.7))+21*c;break;case"lagoon":h=30*f+80*se(o-1.12);break;case"dunes":h=31*(1+vt(r*2.8+vt(2*s)))+86*f;break;default:h=130*f+42*c}let d=xi(i,t,e),p=Jt(vt(s*1.63+c+.4*a));return h+=d.dark*(58*p*p-17+14*l)+d.red*92*i0(p,6)+d.magic*(32+29*c+18*a),i.alien&&(h*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+qe(0,h+12)*u+5*l+(i.type==="sky"?i.alien?190:305:0)}function Gh(i,t,e,n){if(n<0)return qe(-6,n*.16);let s=ti(i.type==="sky"?535:305,ti(i.w,i.h)*.59),r=Nh(i,t,e),c=0,o=0;for(let a of i.districts){if(Jt(a.x-t)>324||Jt(a.z-e)>324)continue;if(a.kind==="ward"){let h=t-a.x,d=e-a.z,p=Math.max(Math.abs(h*a.dz-d*a.dx),Math.abs(h*a.dx+d*a.dz)-a.end/2);if(p<145){a.level??=Nh(i,a.x,a.z);let x=se((145-p)/86);c*=se((p-59)/50),r+=(a.level-r)*x}continue}let f=a.kind==="capital"?qe(Jt(a.x-t),Jt(a.z-e)):ji(a.x-t,a.z-e);if(a.kind==="port"){if(f<145)return ti(5,n*.1)+r*se((f-130)/194)*se((n-42)/305);r*=se((f-130)/194);continue}if(f>=324)continue;a.level===void 0&&(a.level=Nh(i,a.x,a.z));let u=a.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(se((e-a.z-32)/10)-se((a.z-e-32)/10)):0;if(a.kind==="town"||a.kind==="farm"||a.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let h=Jt(t-a.x),d=Jt(e-a.z),p=a.kind==="center",x=ti(i.w,i.h)<900,g=p?qe(h-(i.type==="canal"?185:160),d-191):a.kind==="farm"?qe(h,d)-96:qe(qe(h,d)-(x?76:150),ti(h,d)-73),m=se(1-g/(x?44:87))*se((n-8)/62);m>c&&(a.bench??=a.level*se((coastDistance(i,a.x,a.z)-42)/s),c=m,o=a.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(a.kind)){let h=qe(Jt(t-a.x)-73,Jt(e-a.z-54)-127),d=se(1-h/92)*se((n-8)/94);d>c&&(a.bench??=a.level*se((coastDistance(i,a.x,a.z)-42)/s),c=d,o=a.bench)}r+=(a.level+u-r)*se((324-f)/(a.kind==="capital"?110:155))}let l=r*se((n-42)/s);return ti(5,n*.126)+l+(o-l)*c}function hn(i,t,e,n){let s=Math.floor(t/_i)*_i,r=Math.floor(e/_i)*_i,c=(t-s)/_i,o=(e-r)/_i,l=(h,d)=>Gh(i,h,d,coastDistance(i,h,d)),a=l(s,r),f=l(s+_i,r+_i),u=c>o?l(s+_i,r):l(s,r+_i);return n&&(n[0]=(c>o?u-a:f-u)/_i,n[1]=(c>o?f-u:u-a)/_i),qe(.08,a*(1-qe(c,o))+f*ti(c,o)+Jt(c-o)*u)}function Bc(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=hn(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of E5)s!==i&&Jt(t-s.x)<1.25*s.w&&Jt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=qe(n,hn(s,t-s.x,e-s.y)));return n}var E5=worlds.filter(i=>i.type==="ridge"),A5={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function C5(i,t,e,n){let s=n?32:8,r=s+1,c=Vc/s,o=t*Vc,l=e*Vc,a=[],f=[],u=[],h=[],[d,p,x]=A5[i.biome].map(_n),g=_n(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Tt,_=-10;for(let y=0;y<=s;y++)for(let M=0;M<=s;M++){let A=o+M*c,b=l+y*c,E=coastDistance(i,A,b),P=Gh(i,A,b,E);_=qe(_,P);let O=.5+.27*vt(A*.013+i.id)*Ct(b*.011)+.19*vt(A*.024-b*.018);m.copy(d).lerp(p,O).lerp(x,se((P-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(_n("#e8faff"),se((P-322)/84));let C=xi(i,A,b);if(m.lerp(C.stone,C.power*(.24+.23*O)).multiplyScalar(1-.67*C.dark),C.red>.01&&m.lerp(C.glow,.3*C.red*se((vt(A*.031+vt(.019*b)+b*.023)-.88)*9)),m.lerp(g,1-se((E-32)/41)),a.push(A,P,b),f.push(m.r,m.g,m.b),u.push(E,i.paving+(ee?Wc(i)?8:Wh(i)?16:0:0)),M&&y){let I=M+y*r;h.push(I-r-1,I-1,I,I,I-r,I-r-1)}}if(_<=0)return null;for(let y=0;y<s;y++)for(let[M,A]of[[y,1],[y*r,r],[s*r+y,1],[y*r+s,r]]){let b=a.length/3;for(let E of[M,M+A])a.push(a[3*E],a[3*E+1]-110,a[3*E+2]),f.push(...f.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);h.push(M,M+A,b,b,b+1,M+A)}let S=new Fe;for(let[y,M,A]of[["position",a,3],["color",f,3],["uv",u,2]])S.setAttribute(y,new oe(M,A));S.setIndex(h),S.computeVertexNormals();let v=co;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let y=document.createElement("canvas");y.width=y.height=n?384:96;let M=y.getContext("2d");M.scale(y.width/384,y.width/384),M.translate(-o,-l),M.lineWidth=11,M.strokeStyle="white",drawRoutes(M,i),v=co.clone(),v.onBeforeCompile=co.onBeforeCompile;let A=new Hi(y);A.flipY=!1,v.userData={routes:A,cell:new Kt(o,l)}}let w=new we(S,v);return w.receiveShadow=n,w}function c0(i,t,e,n,s,r){let c=t+2*s,o=e+14*s;ee?(i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[c,o,n],.61*s)):bi(i,"#974625",[[t,e-1,n],[t-.48*s,e+s,n],[t-.7*s,e+5*s,n],[t+.2*s,e+9*s,n],[c,o,n]],[1.53*s,1.04*s,.74*s,.62*s,.48*s],7);for(let l=0;l<10;l++){let a=l*2.4,f=(7+r()*5)*s,u=(l%2?1:3.6)*s,h=[c+Ct(a)*f*.54,o+u,n+vt(a)*f*.54],d=[c+Ct(a)*f,o+u-3.8*s,n+vt(a)*f];for(let p of[-1,1]){let x=[h[0]-vt(a)*p*1.7*s,h[1]-1.3*s,h[2]+Ct(a)*p*1.7*s],g=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([c,o,n],h,x,g),i.tri(x,h,d,g);for(let m=1;m<8;m++){let _=m/8,S=p*s*(1.2+1.45*vt(_*bn)),v=(w,y,M)=>[c+Ct(a)*w*f-vt(a)*y,o+u*vt(w*bn)-M*s+w*(u-3.8*s),n+vt(a)*w*f+Ct(a)*y];i.tri(v(_-.09,0,0),v(_+.09,0,0),v(_+.16,S,2+vt(m)*.5),g)}}}for(let l=0;l<3;l++)i.part("ball","#904027",c+Ct(l*2)*s,o-s,n+vt(l*2)*s,s,s,s)}function Fh(i,t,e,n,s,r){let[c,,o,l]=Li(t);i.blocks.push([e,s,7*r+1]);let a=(f,u,h,d,p,x,g,m)=>i.part(f,u,e+h*r,n+d*r,s+p*r,x*r,g*r,m*r);for(let f=0;f<5;f++)a("cylinder",f%2?l:c,0,3+f*7,0,7-f*.6,7.1,7-f*.6);a("cylinder","#253847",0,35,0,7,2,7),a("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<en;f+=bn/4)a("cylinder","#283549",4*Ct(f),39,4*vt(f),.28,7,.28);a("cone",o,0,46,0,6.7,7,6.7),a("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let f=0;f<3;f++)a("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function R5(i,t,e,n,s,r){switch(t.type){case"town":case"palm":Fh(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let c=0;c<4;c++){let o=48-c*10,l=n+c*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let a=0;a<en;a+=bn/4)i.bar("#51cfee",[e+Ct(a)*o,l+11,s+vt(a)*o],[e+Ct(a)*(o+6),l-2,s+vt(a)*(o+6)],2.8)}for(let c=0;c<3;c++){let o=48-c*10;for(let l=0;l<en;l+=bn/16){let a=e+vt(l+.1)*o,f=s+Ct(l+.1)*o;i.part("cylinder","#d08a55",a,n+c*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",a,n+c*12+10,f,1.6,1.5,1.6)}}for(let c=bn/8;c<en;c+=bn/4){let o=e+vt(c)*51,l=s+Ct(c)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}Fh(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let c=[];for(let o=0;o<7;o++){let l=[];for(let a=0;a<36;a++){let f=a*en/36+.039*vt(a+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Ct(f*7)+.076*vt(f*5+o*.61));l.push([e+vt(f)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Ct(f)*u])}c.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let a=(l+1)%36,f=c[o-1][l],u=c[o-1][a],h=c[o][a],d=c[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,u,d,p),o<6&&i.tri(u,h,d,p),o<5&&l%9===3){let x=(g,m,_)=>[g[0]+(m[0]-g[0])*_,g[1]+.85,g[2]+(m[2]-g[2])*_];i.bar("#fc531f",x(f,u,.5),x(d,h,.5),.92),i.bar("#ffb938",x(f,u,.5),x(d,h,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+vt(o)*7,8+o,10+o,9+o);break}case"pine":Fh(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let c=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?Ct(o*2)*48:0),a=s+(o?vt(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([l,a,24]),i.part("cliff",c?"#7694ae":"#954438",l,n+f*.42-12,a,23,f+27,23,o),i.part("cliff",c?"#e2ffff":"#dc7741",l,n+f*.92,a,19,9,19,o),!o&&c&&zn(i,t,l,n+f*.92+5,a,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let c=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",a=c?"#372238":o?"#683929":"#654032",f=c?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(c?"aspen":l?"blossom":o?"pine":"oak"),c?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],h=(m,_,S,v,w)=>ee?(i.photo??=[]).push([u[0],...m,[_/25,S/19,v/25],w,u[1]]):Vs(i,f,...m,_,S,v,w,!0,l),d=[e,n-5,s],p=[e-3,n+34,s+1],x=[e+5,n+54,s-2];i.bar(a,d,p,9),i.bar(a,p,x,6);for(let m=0;m<10;m++){let _=m*2.4+t.id,S=Ct(_),v=vt(_),w=o?35-m*2:32+6*vt(m*7),y=c?48+vt(m)*15:o?44+m*6:55+m*3,M=[e+S*13,n+6,s+v*13],A=[e+S*w*.64,n+y-15,s+v*w*.64],b=[e+S*w,n+y,s+v*w];if(i.bar(a,[e,n+19,s],M,4),i.bar(a,M,[e+S*30,n-6,s+v*30],2.5),i.bar(a,m<4?p:x,A,3.7),i.bar(a,A,b,2.4),h(b,25,o?10:16,23,_),c||!o&&m%2===0){let E=[b[0]+v*9,b[1]-22-m,b[2]-S*9];i.bar(a,b,E,.44),i.part("round",c?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let g=[e-6,n+(o?109:c?71:91),s];i.bar(a,x,g,4),h(g,o?15:32,19,28,t.id);break}default:zn(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function P5(i,t,e,n,s,r,c){if(ee){for(let h=0;h<253;h++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(vt(t*3.1+n))),t*1.7+n]);return}let o="#5f3240",l=(r()-.5)*7*s,a=[t+l*.81,e+7*s,n-1],f=[t+l*.35,e+10*s,n],u=["#bd567f","#fd92ae","#ffced4","#fff3de"];bi(i,o,[[t,e-2,n],[t,e+.55,n],a,f],[1.86*s,1.33*s,.91*s,.56*s],9);for(let h=0;h<6;h++){let d=h*2.4,p=Ct(d)*s*5,x=vt(d)*s*5,g=t+l+p,m=e+(11+r()*5)*s,_=n+x,S=[g-.36*p,m-3*s,_-.26*x];bi(i,o,[h%2?a:f,S,[g,m,_]],[.72*s,.47*s,.12*s]),Vs(i,u,g,m,_,s*6.4,s*4.8,s*6,d,!0,!0);for(let v=0;v<41;v++){let w=v*2.4,y=2+r()*4;v<3&&Vs(i,u,g+Ct(w)*y,m-1.75+vt(v*7),_+vt(w)*y,3.15,2.82,3.1,w,!1,!0)}}}function I5(i,t,e,n,s){for(let r of[-1,1]){let c=t+r*9*s;i.part("cylinder","#c83224",c,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",c,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",c-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[c,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([c,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function D5(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let c=0;c<r;c++){let o=s*(16-c*1.45),l=e+c*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let a of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",t+f*o*.34,l+4*s,n+a*o*.73,s,10*s,s),i.part("box","#772536",t+a*o*.73,l+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",t+(f+.5)*o*.34,l+4*s,n+a*o*.74,o*.21,s*4,s);for(let a of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+a*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[t+a*o*.72,l+10*s,n+f*o*.72],[t+a*o*1.05,l+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Oh(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function l0(i,t,e,n,s,r){let c=r()>.5?"#ff6350":"#fd74ae";i.bar(c,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,a=t+Ct(l)*4*s,f=n+vt(l)*4*s;i.bar(c,[t,e+(o+1)*s,n],[a,e+(o+3)*s,f],s*.68),i.bar(c,[a,e+(o+3)*s,f],[a,e+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",a,e+(o+7)*s,f,s,s,s)}}function s0(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let c=0;c<6;c++)i.part("ball","#fff399",t+5*s*Ct(c),e+16.6*s,n+5*s*vt(c),1.2*s,s,1.2*s)}function L5(i,t,e,n,s,r,c){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(zn(i,t,e,n,s,0,2.45,c,!0),i.blocks.push([e,s,26])):D5(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,a]of[[8,31],[-6,-6],[0,-41]])I5(i,l,hn(t,l,a),a,1);if(c)for(let l of[-1,1])for(let a=0;a<8;a++){let f=49-a*12,u=8*vt(.04*f)+l*(10+r()*3),h=hn(t,u,f);i.part("box","#654353",u,h+2,f,.75,6,.75),i.part("box","#ffad46",u,h+5,f,1.7,2,1.7),i.part("roof","#224055",u,h+6.6,f,2.1,1.4,2.1),a%3===0&&P5(i,u+17*l,h,f,1.12,r,!0)}}else if(o==="sky"){zn(i,t,e,n,s,0,1.55,c,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let a=l*en/16,f=e+Ct(a)*29,u=s+vt(a)*29,h=l%4?24:37;i.part("cylinder","#fff1cb",f,n+h/2-4,u,2.6,h+8,2.6),i.part("cylinder","#d79842",f,n+h,u,3.4,3,3.4),i.part("cone","#158b9b",f,n+h+8,u,4,15,4)}for(let l=0;l<50;l++){let[a,f]=t.points[l*2];i.part("round","#fff7ed",a*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){s0(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)s0(i,e+Ct(l)*40,n,s+vt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let a=l*en/8,f=e+Ct(a)*32,u=s+vt(a)*32;l0(i,f,n,u,2.1,r),i.part("cylinder","#e6c087",f,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let a=e+vt(l*2.4)*l*4,f=s+Ct(l*2.4)*l*4,u=100-l*6;Oh(i,a,n-3,f,u,l%2?"#69bbda":"#9473da"),i.blocks.push([a,f,u*.18])}else return!1;return!0}var Bs=fo.clone();Bs.onBeforeCompile=i=>{i.uniforms.breeze=Qo,i.uniforms.washMap=ho,i.uniforms.guard=Ko,i.uniforms.focus=Gc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};ee&&(Bs.onBeforeCompile=lo.greens());var zs=Bs.clone();ee&&(zs.onBeforeCompile=lo.greens(!0),zs.customProgramCacheKey=()=>"photo-sprigs",zs.map=Od,zs.alphaTest=.42);var Wc=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",Wh=i=>!Wc(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),$o=ee?zs.clone():null;ee&&($o.alphaTest=0,$o.onBeforeCompile=zs.onBeforeCompile,$o.customProgramCacheKey=()=>"solid-plant");var U5=[.62,.58,.2],N5=[.36,.6,.56];function F5(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return Rc("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return Rc(i,s,e,t);if(i==="sakura")return On("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return On("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return On("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return On("spread",s,e,{size:.92,tint:U5,dye:!0,flat:.36});if(i==="marsh")return On("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return On("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return On("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return On(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function f0(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let c="planted:"+s+e;ks.has(c)||ks.set(c,s==="coconut"?Rc("palm",34,e):s==="rush"?Nc(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?Nc(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?Bd(s.slice(6),e,r[0][6]):On(s,21,e,{tint:"#fff2f5"}));let o=new Po(ks.get(c),s==="coconut"?$o:zs,r.length);r.forEach(([,l,a,f,u,h],d)=>{fn.position.set(l,a,f),fn.rotation.set(0,h,0),Array.isArray(u)?fn.scale.set(...u):fn.scale.setScalar(u),fn.updateMatrix(),o.setMatrixAt(d,fn.matrix)}),o.instanceColor=new er(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function k5(i,t){let e=Wc(i),n=Wh(i),s=i.biome==="prairie",r=i.biome==="marsh",c=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return Nc(rand(571+i.style+t*701),{habitat:t?c:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var ks=new Map;function bi(i,t,e,n,s=6){let r=_n(t),c=r.clone().lerp(Hn("#d4884e"),.23),o=e.map((l,a)=>{let f=Mi(...e[ti(a+1,e.length-1)]).sub(Mi(...e[qe(0,a-1)])).normalize(),u=Mi(0,0,1).cross(f).normalize(),h=f.clone().cross(u);return Array.from({length:s},(d,p)=>{let x=p*en/s;return[Mi(...l).addScaledVector(u,n[a]*Ct(x)).addScaledVector(h,n[a]*vt(x)).toArray(),r.clone().lerp(c,(.5+.5*Ct(x+.6))**2)]})});for(let l=1;l<o.length;l++)for(let a=0;a<s;a++){let f=(a+1)%s,u=o[l-1],h=o[l];for(let[d,p]of[u[a],u[f],h[a],h[a],u[f],h[f]])i.push(...d,p)}}function Vs(i,t,e,n,s,r,c,o,l,a,f=!1){let[u,h,d,p]=t.map(_n),x=(r+o)*.5;if(Xo(i,e,n,s,l,2.42*x,2.22*c,u,d,f),!!a)for(let g=0;g<6;g++){let m=l+g*en/6,_=Ct(m),S=vt(m),v=vt(g*4+l),w=.64+.08*v,y=g%2===0;Xo(i,e+r*w*_,n+c*((y?.36:-.24)+v*.18),s+o*w*S,m+bn/2,(1.31+.19*v)*x,c*(1.25-.24*v),y?h:u,y?p:d,f)}}function z5(i,t,e,n,s,r){let c=r?"#602e46":"#503344",o=[1.42,e*.41,.35],l=[-.52,e*.68,.6];if(bi(i,c,[[0,-3,0],[0,.45,0],o,l,[0,e+4,0]],[2.6,1.74,1.15,.84,.36],s?9:5),s)for(let a=0;a<5;a++){let f=a*2.4;bi(i,c,[[.86,3.7,0],[1.9*Ct(f),.67,1.9*vt(f)],[4.6*Ct(f),-.55,4.6*vt(f)]],[.74,.66,.07],5)}for(let a=0;a<7;a++){let f=a*2.4+n*.74,u=Ct(f),h=vt(f),d=a===0?1:5.9+1.64*vt(a*5+n),p=u*d,x=h*d,g=e+(a===0?6:1.6+3*vt(f*1.4)),m=[p*.79-h,g-4.1,x*.77+u];a&&bi(i,c,[a%2?o:l,m,[p,g,x]],[.81,.51,.17],s?6:3),Vs(i,t,p,g,x,6.55,5.35,5.82,f,s,r),s&&a%2&&(bi(i,c,[m,[p-3.6*h,g-1,x+3.6*u]],[.39,.11],4),Vs(i,t,p-4*h,g-1.44,x+4*u,3.53,2.98,3.62,f+3,!1,r))}}function O5(i,t,e,n){let s=new Gn,r=i==="snow",c=i==="sakura",o=i==="spore",l=r||i==="pine",a=i==="volcano"||i==="ridge";if(i==="bamboo")for(let f=0;f<(n?6:3);f++){let u=vt(f*2.4)*3,h=Ct(f*2.4)*3,d=16+8*e();if(s.part("cliff",f%2?"#447832":"#6a9d48",u,d/2-1,h,.49,d+2,.49),n)for(let p=2;p<d;p+=4)s.part("cylinder","#b5c360",u,p,h,.54,.23,.54);for(let p=0;p<9;p++){let x=p*2.4,g=d-p*.88;s.tri([u,g,h],[u+5*Ct(x),g+1.8,h+5*vt(x)],[u+1.9*Ct(x)-vt(x),g+1.9,h+1.9*vt(x)+Ct(x)],p%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let u=0;u<4;u++){let h=(f?4:18)*(1-u*.19);s.part("cliff",f?"#71b4db":"#b74629",u*2,h*.39,vt(u)*3,3,h,3,u),s.part("cliff",f?"#effbff":"#f78d51",u*2,h*.89,vt(u)*3,2.56,h*.18,2.6,u)}}else if(i==="cypress"){bi(s,"#643b26",[[0,-2,0],[0,1,0],[.4,11,0]],[1.23,.9,.46]);let f=["#103e47","#186451","#42934b","#94ca52"];for(let u=0;u<5;u++){let h=3.65-.16*(u-1)**2;Vs(s,f,.54*vt(u*2),7+u*4.18,.36*Ct(u),h,4.88-u*.26,h,u*1.8,n)}}else if(i==="prairie")for(let f=0;f<9;f++){let u=Ct(f*2.4)*2,h=vt(f*2.4)*2,d=1+e()*3;s.tri([u-.25,-1,h],[u+.25,-1,h+.3],[u+1,d,h],"#bb8c29"),s.part("ball","#ffda78",u+1,d,h,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let f=i==="marsh",u=i==="cloudwood",h=f?9:u?25:16,d=f?["#124a45","#197758","#55b262","#abcd5b"]:u?["#133c49","#216858","#459458","#acd462"]:["#77451b","#978028","#caa337","#fbdb63"],p=[2,h*.66,0];bi(s,"#613437",[[0,-3,0],[0,3,0],p,[1,h,0]],[3,1.97,1.36,.69],n?9:5);for(let x=0;x<6;x++){let g=x*2.4,m=Ct(g)*7,_=vt(g)*7,S=h+1.5*vt(g*3);bi(s,"#744732",[p,[m*.74,S-3,_*.77],[m,S,_]],[.95,.64,.21],n?6:3),f&&bi(s,"#6f4529",[[1,6,0],[m*.48,3,_*.48],[m*.64,-2,_*.64]],[.9,.67,.22],4),Vs(s,d,m,S+1,_,7.4,u?8.9:3.6,7,g,n),n&&u&&s.bar("#497236",[m,S,_],[m+1,S-3-e()*12,_+2],.18)}}else if(a){let f=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",f,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let u=0;u<6;u++)s.part("ball","#562738",Ct(u)*5,1,vt(u)*5,2,4*e(),3)}else if(i==="crystal"){if(Oh(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)Oh(s,Ct(f)*4,-2,vt(f)*4,7+e()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])s.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),s.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),s.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)l0(s,0,0,0,1.5,e);else if(o){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let u=0;u<16;u++){let h=u*2.4,d=2+e()*5;s.part("ball","#ffedc3",Ct(h)*d,14+4.85*Bh(1-d*d/64),vt(h)*d,1,.45,1)}}}else if(l){let f=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];bi(s,"#633831",[[0,-2,0],[0,1,0],[.29,12,0],[0,26,0]],[1.66,1.08,.66,.19]);let u=_n(f),h=u.clone().lerp(Hn("#99ce69"),.31);for(let d=0;d<5;d++){let p=7.35-d*1.31,x=6+4.2*d,g=n?9:5;Xo(s,0,x+1,0,d*2.4,2.14*p,9,u,r?Hn("#f1fcff"):h);for(let m=0;m<g;m++){let _=m*en/g+d*2.4,S=p*(.79+.1*vt(14*m+d));if(Xo(s,S*Ct(_),x-.78+.66*vt(m*2+d),S*vt(_),_+bn/2,p*(n?.94:1.26),4.88-d*.42,r?Hn("#7695aa"):u,r?Hn("#fffaff"):h),n){let v=(b,E,P)=>[S*E*Ct(_+b),x+P,S*E*vt(_+b)],w=v(0,0,5),y=v(0,1,-1),M=v(-.36,.74,.06),A=v(.36,.74,.06);s.tri(w,M,y,r?"#e9f9ff":f),s.tri(w,y,A,r?"#b3d8e9":f)}}}}else if(["palm","canal","desert"].includes(i))c0(s,0,0,0,1.35,e);else{let f=c?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t];z5(s,f,i==="forest"?26:14,t,n,c)}return s.finish(Bs).geometry}function B5(i,t){let e=new Gn,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),c=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let a=t()*6-3,f=t()*6-3,u=.32+t()*.84;e.tri([a-.17,-.4,f],[a+.21,-.32,f+.08],[a+.42,u,f+.24],l%4?c:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let a=0;a<3;a++){let f=a*.66,u=1.32-t()*.64,h=vt(a);for(let d=0;d<5;d++){let p=d*en/5;e.tri([f,u,h],[f+Ct(p)*.48,u+.35,h+vt(p)*.48],[f+Ct(p+1)*.5,u+.22,h+vt(p+1)*.5],a===0?"#fffbe1":l)}e.tri([f-.12,u+.12,h],[f+.17,u+.12,h+.08],[f,u+.37,h+.14],"#ffd749")}}for(let l=0;l<5;l++){let a=t()*6-3,f=t()*6-3,u=t()*en,h=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",a,.04,f,h,h*.61,h*.81,u);else{let d=Ct(u)*h,p=vt(u)*h,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([a-d,.06,f-p],[a+p*.5,.12,f-d*.5],[a+d,.06,f+p],x),e.tri([a-d,.06,f-p],[a-p*.5,.07,f+d*.5],[a+d,.06,f+p],x)}}return e.finish(Bs).geometry}function V5(i,t){let e=new Gn,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",c=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,c[o-1],c[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,a=11+o*1.82,f=c[1+Math.floor(o/2)],u=[Ct(l)*6,a-3,vt(l)*6],h=[Ct(l)*8,a,vt(l)*8];if(e.bar(r,f,u,.78),e.bar(r,u,h,.44),n)e.bar(r,u,[u[0]*1.56,a-2,u[2]*1.56],.27),e.part("cone",r,h[0],a+2,h[2],.52,5,.52),t&&(e.bar("#443842",h,[h[0],a-4,h[2]],.08),e.part("ball","#ffb879",h[0],a-4,h[2],.46,.94,.46));else{let d=s?[["#ae3567","#e466a3","#ff98bf","#ffe3df"],["#c77942","#e9ad61","#ffe29a","#fffacd"],["#207680","#44bdba","#77edcd","#caffd9"]][o%3]:o%2?["#205097","#328db8","#5cd3df","#bdfcce"]:["#37357d","#5d50ad","#897cec","#e0b8ff"];if(Vs(e,d,h[0],a,h[2],5.9,s?5:3.37,5.8,l,t,s),t)for(let p=0;p<3;p++){let x=h[0]+p-1,g=h[2]+2*vt(p),m=a-3-p;e.bar("#9fdfdf",[x,a,g],[x,m,g],.095),e.part("ball","#fff4a4",x,m,g,.42,.83,.42)}}}return e.finish(Bs).geometry}function r0(i,t,e,n){let s=n===3,r=s?48:144,c=ee&&s?[]:null,o=c?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),a=[],f=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),h=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let w=0;w<h;w++){let y=(t+l())*r,M=(e+l())*r,A=.65+l()*.86,b=l()*en,E=vt(y*.015+i.id)*Ct(M*.012)+.41*vt(M*.027+y*.023);if(E<-.53||coastDistance(i,y,M)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Jt(y)>26&&Jt(y)<171&&Jt(M)<181||roadDistance(i,y,M)<(s?5.5:15)||i.districts.some(U=>{let N=y-U.x,z=M-U.z;if(U.kind==="ward")return Jt(N*U.dz-z*U.dx)<40&&Jt(N*U.dx+z*U.dz)<U.end/2+23;if(!s&&U.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Jt(y)<183&&Jt(M)<189)return!0;if(U.kind==="capital")return Jt(N)<212&&Jt(z)<212||Jt(N)<46&&z>0&&z<320;if(U.kind==="town"||U.kind==="port"){let k=U.kind==="town"?148:122;if(Jt(N)<k&&Jt(z)<70||Jt(z)<k&&Jt(N)<70)return!0}return["port","manor","farm"].includes(U.kind)?Jt(N)<94&&Jt(z)<106:s?U.kind==="town"&&Jt(N)<69&&Jt(z)<69:N*N+z*z<(U.kind==="town"?100:120)**2||Jt(N)<34&&z>0&&z<211}))continue;let O=n===0?Gh(i,y,M,coastDistance(i,y,M)):hn(i,y,M,c);fn.position.set(y,O,M),fn.rotation.set(0,b,0);let C=A*(s?.91:1.02+.42*E);fn.scale.set(C,C*(s?1:1.1+.25*vt(y)),C);let I=xi(i,y,M);if(f.push(I.dark,I.magic,I.play),fn.scale.y*=1+.32*I.magic+.29*I.dark,fn.updateMatrix(),c){let U=fn.matrix.elements;U[1]=U[0]*c[0]+U[2]*c[1],U[9]=U[8]*c[0]+U[10]*c[1]}a.push(...fn.matrix.elements)}if(!a.length)return null;let d=xi(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,x=d.play>.48?"candy":d.dark>.39?"thorn":"gem",g=ee&&Wc(i),m=ee&&Wh(i),_=c?i.biome+":"+i.style+":under"+o+":"+g+":"+m:p?x+n+(g?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+(g?"ice":m?"dry":"");if(ee&&!ks.has(_)){let w=n===2,y=p&&g&&x!=="thorn"?On("pine",61,w,{size:.86,snow:!0,tint:"#c9dcd8"}):p?x==="thorn"?On("bare",91,w,{size:.95}):x==="candy"?On("blossom",37,w,{size:1.05}):m?On("spread",53,w,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):On("ash",53,w,{size:.95,tint:N5,dye:!0}):s?k5(i,o):F5(i.biome,i.style,w,g);y&&ks.set(_,y)}ks.has(_)||ks.set(_,p?V5(x,n===2):s?B5(i,rand(571)):O5(i.biome,i.style,rand(159+i.style),n===2));let S=ks.get(_),v=new Po(S,S.userData.solidPlant?$o:S.userData.photo?zs:S.attributes.uv?Ah(Bs):Bs,a.length/16);return v.instanceMatrix.array.set(a),v.instanceColor=new er(new Float32Array(f),3),v.castShadow=n===2,v.receiveShadow=n>=2,v}function H5(i){let t=[],e=new Gn,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,c,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let u=f*2.4+i.id*.37,h=.21+n()*.61,d=Ct(u)*i.w*h,p=vt(u)*i.h*h;f||(d=-ti(451,i.w*.23),p=-ti(874,i.h*.31));let x=coastDistance(i,d,p);if(x<270||i.sites.some(P=>ji(d-P.x,p-P.z)<450)||roadDistance(i,d,p)<360)continue;let g=ti(x*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],_=s||i.biome==="tundra"||m==="horn"&&g>470&&i.relief==="cordillera",S=ti(roadDistance(i,d,p)*.74,x*.72,...i.sites.map(P=>(ji(d-P.x,p-P.z)-(P.kind==="capital"?275:165))*.72),g*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*en,w=n()*.44-.22,y=n()*en,M=hn(i,d,p)+g*.9,A={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],b=[],E=18;t.push([d,p,S*(m==="spine"?.36:.68)+2]);for(let P=0;P<A.length;P++){let O=[],C=[0,.15,.36,.56,.75,.9,.97,1][P];for(let I=0;I<E;I++){let U=I*en/E,N=.14*vt(5*U+v+C)+.095*Ct(8*U-2*C)+.11*vt(3*U+v),z=A[P]*(.94+N+.05*n()),k=S*(z*Ct(U)+C*w),D=S*z*vt(U)*(m==="spine"?.5:.87),T=d+k*Ct(y)-D*vt(y),F=p+D*Ct(y)+k*vt(y),L=M-g*(1-C)*.93;P?P<7&&(L+=g*((n()-.5)*.072+.09*N+.038*vt(4*U+v))):L=Math.min(L,hn(i,T,F))-32,m==="caldera"&&P>5&&(L-=g*(P===6?.17:.26)),O.push([T,L,F])}if(P===1)for(let[I,,U]of O)t.push([d+.89*(I-d),p+.89*(U-p),S*.25+2]);b.push(O)}for(let P=1;P<b.length;P++)for(let O=0;O<E;O++){let C=(O+1)%E,I=b[P-1][O],U=b[P-1][C],N=b[P][C],z=b[P][O],k=P/7,D=.5+.5*Ct(5*O+v),T=_n(r).clone().lerp(_n(c),.24+.46*k+.25*D);m==="mesa"&&T.multiplyScalar(P%2?.97:.71),_?T.lerp(_n("#f1f9ff"),se((k-.53+.23*Ct(3*O+v))*3.8)):m==="caldera"&&P>5?T.lerp(_n("#ff6225"),P===7?.94:.35):m!=="horn"&&m!=="spine"&&T.lerp(_n(o),se((k-.72)*3.9)*.84),e.tri(I,z,U,T),P<7&&e.tri(U,z,N,T)}}if(!e.p.length)return null;let a=e.finish(Vh);return a.userData.blocks=t,a.castShadow=!1,a}function kh(i,t,e,n,s){let[r,c,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,a=l?52:26,f=130/a,u=l?2:s.paving===0?1:6,h=12/u;for(let d=0;d<2;d++){let p=(x,g)=>{let m=t+(d?x:g),_=e+(d?g:x);return[m,n(m,_)+.105,_]};for(let x=-a/2;x<a/2;x++){let g=x*f;if(!(d&&Jt(g+f/2)<5))for(let m=0;m<u;m++){let _=m*h-6,S=u>2&&(m===0||m===u-1)?o:(m+x)%3?r:c,v=g+f-(l?.15:.04),w=p(g,_),y=p(v,_),M=p(v,_+h-.04),A=p(g,_+h-.04);i.tri(w,y,M,S),i.tri(M,A,w,S)}}}}function G5(i,t,e,n){let s=new Gn,r=rand(i.id*7919+e*3517+6931),c=(l,a)=>hn(i,l,a);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,a=i.id?0:-74,f=c(l,a);if(i.alien?O1(s,i,l,f,a):L5(s,i,l,f,a,r,n)||R5(s,i,l,f,a,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(zn(s,i,60,c(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let h of[-1,1])for(let d=0;d<u;d++){let p=h*(87+(i.type==="canal"?24:0)),x=(d-1)*119;coastDistance(i,p,x)<134||(zc(s,i,p,x,c,rand(32191+i.id*179+d*691+h),n),n&&kh(s,p,x,c,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let h=37-36*u;for(let d=-10;d<10;d++){let p=d*2,x=f+22+.032*p*p;if(s.bar("#623944",[p,x,h],[p+2,f+22+.032*(p+2)**2,h],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,x-1.3,h,.8,1.17,.8);for(let g of[-1,1])s.part("cylinder","#722934",p,x-1.3+g,h,.45,.33,.45);s.part("cone","#ffc960",p,x-2.86,h,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?Jd(s,i,t,c,r,n,zc,kh):t.kind==="ward"?e0(s,i,t,c,n):t.kind==="town"?(zc(s,i,t.x,t.z,c,r,n),n&&kh(s,t.x,t.z,c,i)):n0(s,i,t.x,t.z,c,r,n,t.kind);let o=s.finish(Os);if(o.userData.blocks=s.blocks,ee&&f0(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let a=new Gn;if(!Sd(a,i,t,l))continue;let f=a.finish(Os);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(Os);l.position.set(t.x,c(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function W5(i,t,e){let n=new Gn,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,c=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":c?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let a=0;a<96;a++){let f=(t+s())*144,u=(e+s())*144,h=coastDistance(i,f,u);if(h<1||h>68||i.port&&Jt(f-i.port.x)<26&&Jt(u-i.port.shore)<130||roadDistance(i,f,u)<14)continue;let d=hn(i,f,u),p=xi(i,f,u),x=vt(f*.044+i.id)+Ct(u*.059);if(x>.73||r&&s()<.37){let g=.45+s()*1.34;for(let m=0;m<5;m++){let _=f+vt(m*2.4)*m*g,S=u+Ct(m*2.4)*m*g,v=hn(i,_,S),w=(2.1-.39*m)*g;n.part("ball",m%2?"#807976":o,_,v-.16,S,w,.58*w,.74*w,m),r&&n.part("ball","#e5faff",_,v+.19*w,S,w*.95,.46*w,.72*w,m)}}else if(h>27&&!r&&!c){if(h>42&&s()<.15&&["palm","coral"].includes(i.biome))if(ee){(n.photo??=[]).push(["coconut",f,d,u,.56,x*4]);for(let m=0;m<10;m++)s()}else c0(n,f,d,u,.72,s);ee&&(n.photo??=[]).push([i.wet?"rush":"dune",f,d,u,.82+x*.09,f+u]);let g=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let _=m*2.4,S=f+2.8*vt(_)*s(),v=u+2.8*Ct(_)*s(),w=d+1+s()*2.2;ee||n.tri([S-.26,d-.52,v],[S+.21,d-.5,v+.15],[S+2*vt(_),w,v+Ct(_)],m%4?g:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,f+vt(m*3)*2,d+2.16,u+Ct(m*3)*2,.46,.44,.42)}else if(h>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,d+.04,u-1],[f+3,d+.19,u+1],.43),n.bar("#bb9465",[f,d+.21,u],[f-1,d+.54,u+2],.25);else if(h<26&&!r){let g=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let _=m*en/5;n.tri([f-.19*Ct(_),d+.1,u+.19*vt(_)],[f+.19*Ct(_),d+.12,u-.19*vt(_)],[f+vt(_)*.85,d+.11,u+Ct(_)*.85],g)}n.part("ball",g,f,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(Os);return ee&&f0(l,n,!1),l.castShadow=!1,l}function X5(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function c(o,l,a=!1){if(!(!a&&ji(n-o,s-l)<20)){n=o,s=l;for(let f of worlds){let m=function(y,M){if(!x.has(y)){let A=M();x.set(y,A),A&&(A.position.set(f.x,0,f.y),i.add(A))}return g.add(y),x.get(y)},S=function(y,M,A){let b=Math.floor((u-M)/y),E=Math.floor((u+M)/y),P=Math.floor((h-M)/y),O=Math.floor((h+M)/y);for(let C=b;C<=E;C++)for(let I=P;I<=O;I++){let U=(C+.5)*y,N=(I+.5)*y,z=ji(U-u,N-h);z>M||Jt(U)>1.25*f.w+y||Jt(N)>1.25*f.h+y||A(C,I,z)}},u=o-f.x,h=l-f.y,d=e.get(f);if(Jt(u)>1.25*f.w+2900||Jt(h)>1.25*f.h+2900){if(d){for(let y of d.parts.values())r(y);e.delete(f)}continue}planRoads(f);let p=d||{parts:new Map,blocks:[]},x=p.parts,g=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(f,p);let _=m("p",()=>H5(f));if(_)for(let y of _.userData.blocks)Jt(u-y[0])<510&&Jt(h-y[1])<510&&p.blocks.push(y);for(let y=0;y<f.districts.length;y++){let M=f.districts[y],A=ji(u-M.x,h-M.z);if(A>(M.kind==="ward"?1320:2300))continue;let b=A<(M.kind==="capital"?525:390),E=m("s"+y+":"+b,()=>G5(f,M,y,b));b&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}S(Vc,2620,(y,M,A)=>{let b=A<645;m("g"+y+":"+M+":"+b,()=>C5(f,y,M,b))});let v=t.mode==="lite",w=t.mode==="ultra";S(144,v?650:w?1030:870,(y,M,A)=>{let b=A<(v?105:w?225:160)?2:0;m("t"+y+":"+M+":"+b,()=>r0(f,y,M,b))}),Jt(coastDistance(f,u,h))<510&&S(144,335,(y,M)=>m("beach"+y+":"+M,()=>W5(f,y,M))),S(48,v?74:w?142:113,(y,M)=>m("f"+y+":"+M,()=>r0(f,y,M,3)));for(let[y,M]of x)g.has(y)||(r(M),x.delete(y))}}}return{nearby:e,stream:c}}var q5=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function Y5(i){let t=new re,e=[],n=new Qn;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let w=new Qn;w.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),w.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),w.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let M=0;M<5;M++)w.part("ball","#ffe69e",(3+2*M)*v,.11*M,-2+.5*M,.63,.26,1.2);let y=w.finish();y.position.x=1.4*v,t.add(y),e.push(y)}t.add(n.finish()),i.add(t);let s=new re,r=new Qn,c=new Qn;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let w of[-1,1])r.part("cliff","#318579",4*v,3,2.35*w,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);c.bar("#47a085",[0,0,0],[-4,15,0],2),c.part("round","#5fc9a6",-6,15,0,4.5,3,3),c.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])c.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),c.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),c.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=c.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=a0.clone();for(let v of[s,t])v.traverse(w=>{w.isMesh&&(w.material=l)});let a=rand(4841),f=430,u=new Fe,h=new je(new Float32Array(3*f),3),d=Array.from({length:f},()=>[a()*86,a()*48,a()*86]);u.setAttribute("position",h);let p=new Io(u,new Hr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},g=(v,w)=>v-w*Math.floor(v/w)-w*.5,m=-9999,_=0,S=!1;return(v,w,y,M,A,b,E)=>{let P=b.power*E;l.color.setRGB(1,1,1).lerp(b.stone,.73*P),l.emissive.copy(b.glow).multiplyScalar(.057*P);let O=w?.type;if(s.visible=["pine","forest","spore","cactus"].includes(O),s.visible){let T=v*.21,F=22+4*Ct(T),L=103+4*vt(T);s.position.set(w.x+F,hn(w,F,L),w.y+L),s.rotation.y=.28+.15*vt(T),o.rotation.z=.24+.36*vt(v*.8),o.rotation.x=.17*Ct(T)}ji(y-m,A-_)>330&&(m=y,_=A,S=!w);let C=v*.19,I=m+vt(C)*84,U=_-(S?142:34)-Ct(C)*56,N=islandAt(I,U),z=1-se((ji(I-y,U-A)-58)/48),k=S?4+8*vt(2*C)+z*(M+52):M+55+13*vt(C);if(t.position.set(I,qe(k,N?hn(N,I-N.x,U-N.y)+35:0),U),t.rotation.set(.09*Ct(2*C),-bn/2-C,.17*vt(C),"YXZ"),e[0].rotation.z=vt(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!x[O]||P>.015,!p.visible)return;p.material.opacity=x[O]?.84:P*.83,p.material.size=.33+.24*b.magic*E,p.material.color.setHex(x[O]||16772524).lerp(b.glow,P);let D=["snow","sakura","sky","crystal"].includes(O);for(let T=0;T<f;T++){let[F,L,B]=d[T],R=1.2+P*3.4;h.setXYZ(T,y+g(F-y+vt(v+T)*R+v*2,86),M+14+g(L-M+v*(D?-3:2)+P*vt(v*.81+T)*3,48),A+g(B-A+Ct(v+T)*R,86))}h.needsUpdate=!0}}var Hc=`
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
`,j5=Hc+`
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
}`,o0=ee?{sky:Nd(Hc),sea:Fd(Hc)}:null,Z5=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,J5=Hc+`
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
}`,Jo={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function $5(i){let t=new Fe,e=[],n=rand(52);for(let c=0;c<1100;c++){let o=n()*120,l=n()*75,a=n()*120;e.push(o,l,a,o,l,a)}t.setAttribute("position",new oe(e,3));let s={clock:{value:0},force:{value:0}},r=new Qa(t,new dn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(c,o)=>{r.visible=o>.01,s.clock.value=c,s.force.value=o}}window.makeVista=function(i){let t=new qa({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ee?qf:oc;let e=new As,n=new Tn(61,1,.34,6500);e.fog=new Ya(13494772,57e-5);let s=new rc(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new nc(16776703,10205642,1.85),c=new sc(16762497,0,47,1.5);e.add(s,s.target,r,c);let o={value:0},l={value:0},a=Y5(e),f={value:0},u=(ee?bd:Dd)(t,e,n,o,l,f),h=Hn(ee?12833757:13494772),d=Hn(ee?14722434:16755322),p=Hn(ee?2503247:3690377),x=new Tt,g=Hn(16772816),m=Hn(9555967),_=Hn(16750417),S=$5(e),v={grain:ho,surfaces:bh,reliefs:Mh,cloudRoll:Ld(rand(819)),solar:{value:Mi()},luna:{value:Mi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Hn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Hn(16777215)},zenith:{value:Hn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Jo.clear[4]}},w=new we(new tc(5260,42,24),new dn({side:An,vertexShader:q5,fragmentShader:ee?o0.sky:j5,uniforms:v,depthWrite:!1})),y=new we(new Vi(2,2,96,96),new dn({vertexShader:Z5,fragmentShader:ee?o0.sea:J5,uniforms:v}));y.frustumCulled=!1,y.rotation.x=-bn/2,e.add(w,y);let M=rand(905),A=new Fe,b=[];for(let et=0;et<120;et++)b.push((M()<.5?1:-1)*(1+M()*2),M(),M());A.setAttribute("position",new oe(b,3));let E=new Io(A,new Hr({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let P=Kd(Qn,{Group:re}),O=Qd(Gn,{Group:re});e.add(P.group,O),ee&&O.traverse(et=>{et.isMesh&&et.geometry.attributes.mat&&(et.material=fo.clone(),et.material.onBeforeCompile=lo.built(!0),et.material.customProgramCacheKey=()=>"real-boat")});let C=new Gn;for(let et=0;et<4;et++){let nt=et*1.53+.32,ot=vt(nt)*781,lt=Ct(nt)*781,_t=125+et*20;C.part("ball","#776355",ot,_t,lt,58,32,49),C.part("cylinder","#88bd4a",ot,_t+20,lt,44,7,44);for(let dt=0;dt<7;dt++)C.part("round","#fffdfa",ot+Ct(dt)*31,_t-9,lt+vt(dt)*31,26,12,24),C.part("cone","#317b4c",ot+Ct(dt)*26,_t+33,lt+vt(dt)*26,8,26,8);C.part("cylinder","#ffdf9d",ot,_t+38,lt,10,31,10),C.part("cone","#198287",ot,_t+66,lt,13,29,13)}let I=C.finish();e.add(I);let U=new Gn;for(let et=0;et<45;et++){let nt=et*2.4,ot=69+M()*270,lt=38+M()*117,_t=vt(nt)*ot,dt=Ct(nt)*ot;U.part("round",et%3?"#ff6b32":"#ffb44e",_t,lt,dt,1.65,2.7,1.65),U.part("cylinder","#77333d",_t,lt-2,dt,1.27,.42,1.27),U.part("ball","#fff3ad",_t,lt-2.3,dt,.74,.85,.74),U.part("box","#e34530",_t,lt-3.61,dt,.25,2,.13)}let N=U.finish(Os);N.castShadow=!1,e.add(N);let z=[];for(let et=0;et<9;et++){let nt=new re;for(let ot of[-1,1]){let lt=new Gn;lt.tri([0,0,0],[ot*2,.5,0],[0,0,1.1],"#fffefa"),lt.tri([ot*2,.5,0],[ot*3.4,.22,.6],[0,0,1.1],"#fffbec"),nt.add(lt.finish())}z.push(nt),e.add(nt)}let k={mode:"balanced"},{nearby:D,stream:T}=X5(e,k),F=B1(e,Gn,hn),L=Hd(e,Qn,hn),B=Yd(e,Qn,hn,worlds,climateAt),R=Rd(e,Qn,hn,worlds),H=Ed(e,Qn,hn),q=Zd(e,Qn,hn),Z=Wd(Qn,e,hn,D),K=bn,it=1,W=0,V=0,$=0;function rt(){let et=k.mode==="lite",nt=k.mode==="ultra",ot=et?82e4:nt?4e6:185e4;it=Math.min(nt?qe(1.35,devicePixelRatio||1):devicePixelRatio||1,et?.87:nt?2.35:1.55,Bh(ot/(innerWidth*innerHeight))),t.setPixelRatio(it),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}rt(),addEventListener("resize",rt);function X(et,nt,ot,lt,_t){let dt=player.x,j=player.y,G=et/1e3,at=Bc(nt,dt,j),{weather:xt,strength:yt,offshore:pt,coast:It}=nt?{weather:nt.weather,strength:1}:climateAt(dt,j),[St,Nt,Qt,wt,Ft]=Jo[xt]||Jo.clear,zt=wt*yt,Gt=xt==="aurora"?yt:0,Dt=Ct(G*en/360),Vt=l.value=se((.08-Dt)*2.3),Mt=o.value=se(1-Jt(Dt-.08)*2.1),Pt=G*en/360,st=v.solar.value.set(.47-.38*vt(Pt),.41*Dt+.044,-.88).normalize(),Et=v.luna.value.set(-.36+.4*vt(Pt),-.42*Dt+.03,-.9).normalize();s.intensity=(2.32-Vt*1.16)*(1-zt*.61),s.color.copy(g).lerp(_,Mt).lerp(m,Vt),r.intensity=1.91-.97*Vt-.31*Mt,r.color.setHex(16776703).lerp(m,Vt).lerp(_n(St),yt*.25),e.fog.color.copy(h).lerp(_n(St),yt).lerp(d,Mt*.91).lerp(p,Vt*.94),e.fog.density=Jo.clear[4]+(Ft-Jo.clear[4])*yt;let Y=nt||It,Q=Y?xi(Y,dt-Y.x,j-Y.y):Ho,ct=nt?1:1-se(pt/650),ut=Q.dark*ct,bt=Q.magic*ct,Lt=Q.power*ct;c.position.set(dt,at+6,j),c.intensity=(3+41*Vt)*ut,a(G,nt,dt,at,j,Q,ct),v.gloom.value=ut,v.spell.value=bt,v.joy.value=Q.play*ct,v.ember.value=Q.red*ct,v.realmSky.value.copy(Q.sky).lerp(_n(9413557),ee?.45:0).multiplyScalar(1-.83*Vt).convertLinearToSRGB(),(ee?e.fog.color.lerp(x.copy(Q.fog).lerp(_n(11451590),.5),Lt*.72):e.fog.color.lerp(Q.fog,Lt*.89)).multiplyScalar(1-Lt*.66*Vt),e.fog.density+=Q.mist*ct,s.intensity*=1-.63*ut+.17*bt,s.color.lerp(Q.glow,Lt*.31),r.color.lerp(Q.fog,Lt*.48),r.intensity*=1-.41*ut+.15*bt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(_n(Nt)).multiplyScalar(1-Vt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=yt*Qt,v.storm.value=zt,v.t.value=G,v.curtain.value=Gt*(.56+.44*Vt),v.bow.value=(1-ut)*(xt==="bloom"||xt==="rain"?yt:0)*(1-Vt),f.value=Y?.alien?ct:0,f.value&&(N1(Y.alien,ct,e,r,s,v,Vt),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),S(G,zt),T(dt,j),Ko.value.y=-1e4,H(G,nt,dt,j,k.mode,Ko.value),X.visitor=R.update(G,nt,dt,j,k.mode),B(G,nt,dt,at,j),L(G,nt,dt,j),X.action=F(G,nt,dt,j);for(let Ot of D.values())Ot.fleet.forEach((de,Ye)=>de.position.y=.26*vt(G*1.6+Ye*2));Z(G,nt,dt,j,Q,k.mode),q(G,nt,dt,j,Vt,dir,pt);for(let Ot of D.values())for(let de of Ot.rotors)de.rotation.z=G*.44;y.position.set(dt,0,j),w.position.set(dt,at,j),I.position.set(dt,qe(at+40,nt?.type==="sky"?525:154)+vt(G*.3)*6,j),N.visible=!!nt&&["spore","sakura","town"].includes(nt.type),N.visible&&N.position.set(nt.x+vt(G*.13)*21,23+vt(G*.31)*7,nt.y+Ct(G*.11)*19),I.visible=nt?.type==="sky"||xt==="bloom"&&yt>.45,s.target.position.set(dt,at,j),s.position.copy(st).lerp(Et,Vt),s.position.y=qe(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ot=0;Ot<z.length;Ot++){let de=z[Ot],Ye=G*.11+Ot*.74;de.position.set(dt+vt(Ye)*(90+12*Ot),38+at+vt(Ot*5)*12,j+Ct(Ye)*131),de.rotation.y=Ye,de.children[0].rotation.z=vt(G*4+Ot)*.4,de.children[1].rotation.z=-de.children[0].rotation.z}if(Qo.value=G,P.group.userData.tick(G,walking,gait),O.userData.tick(G,walking),(walking||dir===-bn/2)&&(K=bn/2-dir),Qn.paintedPeople&&!walking&&P.group.userData.bones){let Ot=qe(0,Ct(K+ot));P.group.userData.bones.head.rotation.x-=Ot*ti(.21,qe(0,lt-.11)*.54)}P.group.visible=!!nt&&!_t,O.visible=!nt&&!_t,P.group.position.set(dt,at+(walking?.19*Jt(vt(gait)):0),j),P.group.rotation.y=K;for(let Ot=0;Ot<2;Ot++){let de=walking?vt(gait+Ot*bn):0;P.legs[Ot].rotation.x=de*.69,P.arms[Ot].rotation.x=-de*.52}let jt=vt(dt*.086+j*.044+G*1.45)+.57*Ct(dt*.14-j*.094-G*1.93);O.position.set(dt,.16+jt*(.26+.23*zt),j),O.rotation.set(.03*vt(G),K,.055*vt(1.5*G),"YXZ");let At=(nt?25:42)/zoom,Bt=nt?5.5:9;if(E.visible=walking&&!nt,E.visible){E.position.set(dt,0,j),E.rotation.y=K;let Ot=A.attributes.position;for(let de=0;de<120;de++){let Ye=(b[de*3+2]+G*1.3)%1;Ot.setXYZ(de,b[de*3]*(1+Ye*1.9),.15+b[de*3+1]*(1-Ye),-3-23*Ye)}Ot.needsUpdate=!0}if(_t)n.position.set(dt,at+Bt,j),n.lookAt(dt+vt(ot),at+Bt+Math.tan(.28-lt),j-Ct(ot));else{let Ot=dt-vt(ot)*At*Ct(lt),de=j+Ct(ot)*At*Ct(lt),Ye=islandAt(Ot,de);n.position.set(Ot,qe(at+Bt+vt(lt)*At,2+Bc(Ye,Ot,de)),de),n.lookAt(dt,at+Bt+At*.173,j)}Gc.value.set(dt,at+3,j),u();let Ht=et-W;W=et,Ht>0&&Ht<2e3&&($+=Ht,++V===25&&(k.mode!=="ultra"&&$/25>32&&it>.77&&(it*=.83,t.setPixelRatio(it)),$=V=0))}return X.grade=(et,nt,ot,lt,_t)=>Math.abs(Bc(et,nt+lt*10,ot+_t*10)-Bc(et,nt,ot))*.1,X.landAt=et=>{let nt=islandAt(et.x,et.y);if(!nt)return;T(et.x,et.y,!0);let ot=D.get(nt).blocks.slice();if(nt.type==="ridge"){for(let[_t,dt]of D)if(_t!==nt&&_t.type==="ridge")for(let[j,G,at]of dt.blocks)ot.push([j+_t.x-nt.x,G+_t.y-nt.y,at])}let lt=(_t,dt)=>!ot.some(([j,G,at])=>(_t-nt.x-j)**2+(dt-nt.y-G)**2<at*at);if(!lt(et.x,et.y))for(let _t=3;_t<qe(nt.w,nt.h);_t+=3)for(let dt=0;dt<36;dt++){let j=et.x+vt(dt*en/36)*_t,G=et.y+Ct(dt*en/36)*_t;if(lt(j,G)&&islandAt(j,G)===nt){et.x=j,et.y=G;return}}},X.blocked=(et,nt)=>{let ot=islandAt(et,nt),lt=D.get(ot);if(!lt)return!1;function _t(dt,j){return j.blocks.some(([G,at,xt])=>{let yt=dt.x+G,pt=dt.y+at,It=(et-yt)**2+(nt-pt)**2;return It<xt*xt&&It<(player.x-yt)**2+(player.y-pt)**2})}if(_t(ot,lt))return!0;if(ot.type==="ridge"){for(let[dt,j]of D)if(dt!==ot&&dt.type==="ridge"&&_t(dt,j))return!0}return!1},X.legend=Fc,X.sightings=B.sites,X.quality=et=>{if(!["lite","balanced","ultra"].includes(et)||et===k.mode)return;k.mode=et,$=V=0,_h.value=et==="lite"?0:1;let nt=et==="ultra"?2048:et==="lite"?512:1024;s.shadow.mapSize.set(nt,nt),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=et!=="lite",rt(),T(player.x,player.y,!0)},X.operate=F.activate,X.skySpecies=Ph,X.visitors=R,X.population=et=>[Td(et),Fc(et)].filter(Boolean).join(" \xB7 "),X.realm=xi,X.routeNames=gd,X};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
