/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var K2=0,_u=1,tp=2;var cl=1,rh=2,Us=3,cr=0,Xn=1,en=2,or=0,To=1,Vc=2,Mu=3,wu=4,ep=5,Or=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,B1=204,V1=205,fp=206,hp=207,up=208,dp=209,pp=210,mp=211,gp=212,xp=213,vp=214,H1=0,G1=1,W1=2,Ro=3,X1=4,q1=5,j1=6,Y1=7,oh=0,yp=1,bp=2,ar=0,_p=1,Mp=2,wp=3,Sp=4,Tp=5,Ep=6,Ap=7,Su="attached",Cp="detached",O0=300,Po=301,Io=302,Z1=303,J1=304,ll=306,Oi=1e3,Hr=1001,$1=1002,Pi=1003,Rp=1004;var ac=1005;var gi=1006,r1=1007;var Ri=1008;var Fs=1009,B0=1010,V0=1011,Da=1012,ah=1013,ns=1014,es=1015,Fa=1016,ch=1017,lh=1018,Lo=1020,H0=35902,G0=1021,W0=1022,Fi=1023,X0=1024,q0=1025,Eo=1026,Do=1027,fh=1028,hh=1029,j0=1030,uh=1031;var dh=1033,Nc=33776,zc=33777,Fc=33778,Oc=33779,Q1=35840,K1=35841,tf=35842,ef=35843,nf=36196,sf=37492,rf=37496,of=37808,af=37809,cf=37810,lf=37811,ff=37812,hf=37813,uf=37814,df=37815,pf=37816,mf=37817,gf=37818,xf=37819,vf=37820,yf=37821,Bc=36492,bf=36494,_f=36495,Y0=36283,Mf=36284,wf=36285,Sf=36286;var Hc=2300,Tf=2301,o1=2302,Tu=2400,Eu=2401,Au=2402;var Pp=3200,Ip=3201;var ph=0,Lp=1,rr="",In="srgb",Ho="srgb-linear",fl="linear",Oe="srgb";var co=7680;var Cu=519,Dp=512,Up=513,kp=514,Z0=515,Np=516,zp=517,Fp=518,Op=519,Ru=35044;var Pu="300 es",Ns=2e3,Gc=2001,lr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var a1=Math.PI/180,Ef=180/Math.PI;function Go(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function pi(i,t,e){return Math.max(t,Math.min(e,i))}function Bp(i,t){return(i%t+t)%t}function c1(i,t,e){return(1-e)*i+e*t}function _a(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],b=s[1],T=s[4],v=s[7],S=s[2],_=s[5],M=s[8];return r[0]=a*g+o*b+l*S,r[3]=a*x+o*T+l*_,r[6]=a*m+o*v+l*M,r[1]=c*g+h*b+u*S,r[4]=c*x+h*T+u*_,r[7]=c*m+h*v+u*M,r[2]=f*g+d*b+p*S,r[5]=f*x+d*T+p*_,r[8]=f*m+d*v+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(l1.makeScale(t,e)),this}rotate(t){return this.premultiply(l1.makeRotation(-t)),this}translate(t,e){return this.premultiply(l1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},l1=new ue;function J0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vp(){let i=Wc("canvas");return i.style.display="block",i}var Iu={};function Pa(i){i in Iu||(Iu[i]=!0,console.warn(i))}function Hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(i.r=Ao(i.r),i.g=Ao(i.g),i.b=Ao(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rr?fl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lu=[.64,.33,.3,.6,.15,.06],Du=[.2126,.7152,.0722],Uu=[.3127,.329],ku=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Ho]:{primaries:Lu,whitePoint:Uu,transfer:fl,toXYZ:ku,fromXYZ:Nu,luminanceCoefficients:Du,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:Lu,whitePoint:Uu,transfer:Oe,toXYZ:ku,fromXYZ:Nu,luminanceCoefficients:Du,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});var lo,Af=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{lo===void 0&&(lo=Wc("canvas")),lo.width=t.width,lo.height=t.height;let n=lo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=lo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Xc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Go(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(f1(s[a].image)):r.push(f1(s[a]))}else r=f1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function f1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,qn=class i extends lr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hr,s=Hr,r=gi,a=Ri,o=Fi,l=Fs,c=i.DEFAULT_ANISOTROPY,h=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Go(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==O0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Hr:t.x=t.x<0?0:1;break;case $1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Hr:t.y=t.y<0?0:1;break;case $1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=O0;qn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(d+1)/2,S=(m+1)/2,_=(h+f)/4,M=(u+g)/4,C=(p+x)/4;return T>v&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=_/n,r=M/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=_/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(u-g)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cf=class extends lr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rf=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==p){let x=1-o,m=l*f+c*d+h*p+u*g,b=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let S=Math.sqrt(T),_=Math.atan2(S,m*b);x=Math.sin(x*_)/S,o=Math.sin(o*_)/S}let v=o*b;if(l=l*x+f*v,c=c*x+d*v,h=h*x+p*v,u=u*x+g*v,x===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return h1.copy(this).projectOnVector(t),this.sub(h1)}reflect(t){return this.sub(h1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},h1=new at,zu=new ye,gs=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cc.copy(n.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),lc.subVectors(this.max,Ma),fo.subVectors(t.a,Ma),ho.subVectors(t.b,Ma),uo.subVectors(t.c,Ma),Ks.subVectors(ho,fo),tr.subVectors(uo,ho),Lr.subVectors(fo,uo);let e=[0,-Ks.z,Ks.y,0,-tr.z,tr.y,0,-Lr.z,Lr.y,Ks.z,0,-Ks.x,tr.z,0,-tr.x,Lr.z,0,-Lr.x,-Ks.y,Ks.x,0,-tr.y,tr.x,0,-Lr.y,Lr.x,0];return!u1(e,fo,ho,uo,lc)||(e=[1,0,0,0,1,0,0,0,1],!u1(e,fo,ho,uo,lc))?!1:(fc.crossVectors(Ks,tr),e=[fc.x,fc.y,fc.z],u1(e,fo,ho,uo,lc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rs=[new at,new at,new at,new at,new at,new at,new at,new at],Qi=new at,cc=new gs,fo=new at,ho=new at,uo=new at,Ks=new at,tr=new at,Lr=new at,Ma=new at,lc=new at,fc=new at,Dr=new at;function u1(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Dr.fromArray(i,r);let o=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),l=t.dot(Dr),c=e.dot(Dr),h=n.dot(Dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var jp=new gs,wa=new at,d1=new at,is=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(d1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(d1)),this.expandByPoint(wa.copy(t.center).sub(d1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ps=new at,p1=new at,hc=new at,er=new at,m1=new at,uc=new at,g1=new at,ko=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ps.copy(this.origin).addScaledVector(this.direction,e),Ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){p1.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),er.copy(this.origin).sub(p1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hc),o=er.dot(this.direction),l=-er.dot(hc),c=er.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(p1).addScaledVector(hc,f),d}intersectSphere(t,e){Ps.subVectors(t.center,this.origin);let n=Ps.dot(this.direction),s=Ps.dot(Ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ps)!==null}intersectTriangle(t,e,n,s,r){m1.subVectors(e,t),uc.subVectors(n,t),g1.crossVectors(m1,uc);let a=this.direction.dot(g1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;er.subVectors(this.origin,t);let l=o*this.direction.dot(uc.crossVectors(er,uc));if(l<0)return null;let c=o*this.direction.dot(m1.cross(er));if(c<0||l+c>a)return null;let h=-o*er.dot(g1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),r=1/po.setFromMatrixColumn(t,1).length(),a=1/po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),nr.crossVectors(n,Ai),nr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),nr.crossVectors(n,Ai)),nr.normalize(),dc.crossVectors(Ai,nr),s[0]=nr.x,s[4]=dc.x,s[8]=Ai.x,s[1]=nr.y,s[5]=dc.y,s[9]=Ai.y,s[2]=nr.z,s[6]=dc.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],b=n[3],T=n[7],v=n[11],S=n[15],_=s[0],M=s[4],C=s[8],w=s[12],E=s[1],L=s[5],W=s[9],y=s[13],I=s[2],k=s[6],z=s[10],H=s[14],B=s[3],U=s[7],R=s[11],O=s[15];return r[0]=a*_+o*E+l*I+c*B,r[4]=a*M+o*L+l*k+c*U,r[8]=a*C+o*W+l*z+c*R,r[12]=a*w+o*y+l*H+c*O,r[1]=h*_+u*E+f*I+d*B,r[5]=h*M+u*L+f*k+d*U,r[9]=h*C+u*W+f*z+d*R,r[13]=h*w+u*y+f*H+d*O,r[2]=p*_+g*E+x*I+m*B,r[6]=p*M+g*L+x*k+m*U,r[10]=p*C+g*W+x*z+m*R,r[14]=p*w+g*y+x*H+m*O,r[3]=b*_+T*E+v*I+S*B,r[7]=b*M+T*L+v*k+S*U,r[11]=b*C+T*W+v*z+S*R,r[15]=b*w+T*y+v*H+S*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+g*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+x*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],b=u*x*c-g*f*c+g*l*d-o*x*d-u*l*m+o*f*m,T=p*f*c-h*x*c-p*l*d+a*x*d+h*l*m-a*f*m,v=h*g*c-p*u*c+p*o*d-a*g*d-h*o*m+a*u*m,S=p*u*l-h*g*l-p*o*f+a*g*f+h*o*x-a*u*x,_=e*b+n*T+s*v+r*S;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=b*M,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*m-n*f*m)*M,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*m+n*l*m)*M,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*M,t[4]=T*M,t[5]=(h*x*r-p*f*r+p*s*d-e*x*d-h*s*m+e*f*m)*M,t[6]=(p*l*r-a*x*r-p*s*c+e*x*c+a*s*m-e*l*m)*M,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*M,t[8]=v*M,t[9]=(p*u*r-h*g*r-p*n*d+e*g*d+h*n*m-e*u*m)*M,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*M,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*M,t[12]=S*M,t[13]=(h*g*s-p*u*s+p*n*f-e*g*f-h*n*x+e*u*x)*M,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*x-e*o*x)*M,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,g=a*h,x=a*u,m=o*u,b=l*c,T=l*h,v=l*u,S=n.x,_=n.y,M=n.z;return s[0]=(1-(g+m))*S,s[1]=(d+v)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(d-v)*_,s[5]=(1-(f+m))*_,s[6]=(x+b)*_,s[7]=0,s[8]=(p+T)*M,s[9]=(x-b)*M,s[10]=(1-(f+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=po.set(s[0],s[1],s[2]).length(),a=po.set(s[4],s[5],s[6]).length(),o=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ki.copy(this);let c=1/r,h=1/a,u=1/o;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,e.setFromRotationMatrix(Ki),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ns){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Ns)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Gc)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ns){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,p,g;if(o===Ns)p=(a+r)*u,g=-2*u;else if(o===Gc)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},po=new at,Ki=new ve,Yp=new at(0,0,0),Zp=new at(1,1,1),nr=new at,dc=new at,Ai=new at,Fu=new ve,Ou=new ye,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var qc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Bu=new at,mo=new ye,Is=new ve,pc=new at,Sa=new at,$p=new at,Qp=new ye,Vu=new at(1,0,0),Hu=new at(0,1,0),Gu=new at(0,0,1),Wu={type:"added"},Kp={type:"removed"},go={type:"childadded",child:null},x1={type:"childremoved",child:null},hn=class i extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new ln,n=new ye,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ue}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pc.copy(t):pc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(Sa,pc,this.up):Is.lookAt(pc,Sa,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(Is),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),go.child=t,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),x1.child=t,this.dispatchEvent(x1),x1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new at(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=new at,Ls=new at,v1=new at,Ds=new at,xo=new at,vo=new at,Xu=new at,y1=new at,b1=new at,_1=new at,M1=new Le,w1=new Le,S1=new Le,Br=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),Ls.subVectors(n,e),v1.subVectors(t,e);let a=ts.dot(ts),o=ts.dot(Ls),l=ts.dot(v1),c=Ls.dot(Ls),h=Ls.dot(v1),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(a,Ds.y),l.addScaledVector(o,Ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return M1.setScalar(0),w1.setScalar(0),S1.setScalar(0),M1.fromBufferAttribute(t,e),w1.fromBufferAttribute(t,n),S1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(M1,r.x),a.addScaledVector(w1,r.y),a.addScaledVector(S1,r.z),a}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),Ls.subVectors(t,e),ts.cross(Ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),ts.cross(Ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xo.subVectors(s,n),vo.subVectors(r,n),y1.subVectors(t,n);let l=xo.dot(y1),c=vo.dot(y1);if(l<=0&&c<=0)return e.copy(n);b1.subVectors(t,s);let h=xo.dot(b1),u=vo.dot(b1);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(xo,a);_1.subVectors(t,r);let d=xo.dot(_1),p=vo.dot(_1);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(vo,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Xu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Xu,o);let m=1/(x+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector(xo,a).addScaledVector(vo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},mc={h:0,s:0,l:0};function T1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Bp(t,1),e=pi(e,0,1),n=pi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=T1(a,r,t+1/3),this.g=T1(a,r,t),this.b=T1(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=$0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Se.fromWorkingColorSpace(Gn.copy(this),t),Math.round(pi(Gn.r*255,0,255))*65536+Math.round(pi(Gn.g*255,0,255))*256+Math.round(pi(Gn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=In){Se.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL(mc);let n=c1(ir.h,mc.h,e),s=c1(ir.s,mc.s,e),r=c1(ir.l,mc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new St;St.NAMES=$0;var t3=0,xs=class extends lr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=Go(),this.name="",this.blending=To,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B1,this.blendDst=V1,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(n.blending=this.blending),this.side!==cr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==B1&&(n.blendSrc=this.blendSrc),this.blendDst!==V1&&(n.blendDst=this.blendDst),this.blendEquation!==Or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==co&&(n.stencilFail=this.stencilFail),this.stencilZFail!==co&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==co&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bi=class extends xs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new at,gc=new ne,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gc.fromBufferAttribute(this,e),gc.applyMatrix3(t),this.setXY(e,gc.x,gc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_a(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=di(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_a(e,this.array)),e}setX(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_a(e,this.array)),e}setY(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_a(e,this.array)),e}setZ(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_a(e,this.array)),e}setW(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array),s=di(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array),s=di(s,this.array),r=di(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}};var fr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jc=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},e3=0,zi=new ve,E1=new hn,yo=new at,Ci=new gs,Ta=new gs,Pn=new at,Ce=class i extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e3++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J0(t)?jc:fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,n){return zi.makeTranslation(t,e,n),this.applyMatrix4(zi),this}scale(t,e,n){return zi.makeScale(t,e,n),this.applyMatrix4(zi),this}lookAt(t){return E1.lookAt(t),E1.updateMatrix(),this.applyMatrix4(E1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(Ci.min,Ta.min),Ci.expandByPoint(Pn),Pn.addVectors(Ci.max,Ta.max),Ci.expandByPoint(Pn)):(Ci.expandByPoint(Ta.min),Ci.expandByPoint(Ta.max))}Ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(yo.fromBufferAttribute(t,c),Pn.add(yo)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new at,l[C]=new at;let c=new at,h=new at,u=new at,f=new ne,d=new ne,p=new ne,g=new at,x=new at;function m(C,w,E){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),o[C].add(g),o[w].add(g),o[E].add(g),l[C].add(x),l[w].add(x),l[E].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,w=b.length;C<w;++C){let E=b[C],L=E.start,W=E.count;for(let y=L,I=L+W;y<I;y+=3)m(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let T=new at,v=new at,S=new at,_=new at;function M(C){S.fromBufferAttribute(s,C),_.copy(S);let w=o[C];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(_,w);let L=v.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,L)}for(let C=0,w=b.length;C<w;++C){let E=b[C],L=E.start,W=E.count;for(let y=L,I=L+W;y<I;y+=3)M(t.getX(y+0)),M(t.getX(y+1)),M(t.getX(y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new at,r=new at,a=new at,o=new at,l=new at,c=new at,h=new at,u=new at;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new ve,Ur=new ko,xc=new is,ju=new at,vc=new at,yc=new at,bc=new at,A1=new at,_c=new at,Yu=new at,Mc=new at,ce=class extends hn{constructor(t=new Ce,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_c.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(A1.fromBufferAttribute(u,t),a?_c.addScaledVector(A1,h):_c.addScaledVector(A1.sub(e),h))}e.add(_c)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(xc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(xc,ju)===null||Ur.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(qu.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=b,S=T;v<S;v+=3){let _=o.getX(v),M=o.getX(v+1),C=o.getX(v+2);s=wc(this,m,t,n,c,h,u,_,M,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let b=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=wc(this,a,t,n,c,h,u,b,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],b=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=b,S=T;v<S;v+=3){let _=v,M=v+1,C=v+2;s=wc(this,m,t,n,c,h,u,_,M,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let b=x,T=x+1,v=x+2;s=wc(this,a,t,n,c,h,u,b,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function n3(i,t,e,n,s,r,a,o){let l;if(t.side===Xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===cr,o),l===null)return null;Mc.copy(o),Mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mc);return c<e.near||c>e.far?null:{distance:c,point:Mc.clone(),object:i}}function wc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,vc),i.getVertexPosition(l,yc),i.getVertexPosition(c,bc);let h=n3(i,t,e,n,vc,yc,bc,Yu);if(h){let u=new at;Br.getBarycoord(Yu,vc,yc,bc,u),s&&(h.uv=Br.getInterpolatedAttribute(s,o,l,c,u,new ne)),r&&(h.uv1=Br.getInterpolatedAttribute(r,o,l,c,u,new ne)),a&&(h.normal=Br.getInterpolatedAttribute(a,o,l,c,u,new at),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new at,materialIndex:0};Br.getNormal(vc,yc,bc,f.normal),h.face=f,h.barycoord=u}return h}var Gr=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(g,x,m,b,T,v,S,_,M,C,w){let E=v/M,L=S/C,W=v/2,y=S/2,I=_/2,k=M+1,z=C+1,H=0,B=0,U=new at;for(let R=0;R<z;R++){let O=R*L-y;for(let F=0;F<k;F++){let D=F*E-W;U[g]=D*b,U[x]=O*T,U[m]=I,c.push(U.x,U.y,U.z),U[g]=0,U[x]=0,U[m]=_>0?1:-1,h.push(U.x,U.y,U.z),u.push(F/M),u.push(1-R/C),H+=1}}for(let R=0;R<C;R++)for(let O=0;O<M;O++){let F=f+O+k*R,D=f+O+k*(R+1),A=f+(O+1)+k*(R+1),V=f+(O+1)+k*R;l.push(F,D,V),l.push(D,A,V),B+=6}o.addGroup(d,B,w),d+=B,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function No(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=No(i[e]);for(let s in n)t[s]=n[s]}return t}function i3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Q0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var s3={clone:No,merge:ni},r3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends xs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r3,this.fragmentShader=o3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=No(t.uniforms),this.uniformsGroups=i3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ns}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sr=new at,Zu=new ne,Ju=new ne,Wn=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ef*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(a1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ef*2*Math.atan(Math.tan(a1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,Ju),e.subVectors(Ju,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(a1*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bo=-90,_o=1,Pf=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(bo,_o,t,e);s.layers=this.layers,this.add(s);let r=new Wn(bo,_o,t,e);r.layers=this.layers,this.add(r);let a=new Wn(bo,_o,t,e);a.layers=this.layers,this.add(a);let o=new Wn(bo,_o,t,e);o.layers=this.layers,this.add(o);let l=new Wn(bo,_o,t,e);l.layers=this.layers,this.add(l);let c=new Wn(bo,_o,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ns)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yc=class extends qn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Po,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},If=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gr(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:or});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=gi),new Pf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},C1=new at,a3=new at,c3=new ue,ks=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=C1.subVectors(n,e).cross(a3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(C1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||c3.getNormalMatrix(t),s=this.coplanarPoint(C1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new is,Sc=new at,Ua=class{constructor(t=new ks,e=new ks,n=new ks,s=new ks,r=new ks,a=new ks){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ns){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],b=s[13],T=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,x-d,v-m).normalize(),n[1].setComponents(l+r,f+c,x+d,v+m).normalize(),n[2].setComponents(l+a,f+h,x+p,v+b).normalize(),n[3].setComponents(l-a,f-h,x-p,v-b).normalize(),n[4].setComponents(l-o,f-u,x-g,v-T).normalize(),e===Ns)n[5].setComponents(l+o,f+u,x+g,v+T).normalize();else if(e===Gc)n[5].setComponents(o,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sc.x=s.normal.x>0?t.max.x:t.min.x,Sc.y=s.normal.y>0?t.max.y:t.min.y,Sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function K0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function l3(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vs=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let b=m*f-a;for(let T=0;T<c;T++){let v=T*u-r;p.push(v,-b,0),g.push(0,0,1),x.push(T/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let T=b+c*m,v=b+c*(m+1),S=b+1+c*(m+1),_=b+1+c*m;d.push(T,v,_),d.push(v,S,_)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},f3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h3=`#ifdef USE_ALPHAHASH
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
#endif`,u3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g3=`#ifdef USE_AOMAP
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
#endif`,x3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v3=`#ifdef USE_BATCHING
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
#endif`,y3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w3=`#ifdef USE_IRIDESCENCE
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
#endif`,S3=`#ifdef USE_BUMPMAP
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
#endif`,T3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D3=`#define PI 3.141592653589793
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
} // validated`,U3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k3=`vec3 transformedNormal = objectNormal;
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
#endif`,N3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B3="gl_FragColor = linearToOutputTexel( gl_FragColor );",V3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H3=`#ifdef USE_ENVMAP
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
#endif`,G3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W3=`#ifdef USE_ENVMAP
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
#endif`,X3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q3=`#ifdef USE_ENVMAP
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
#endif`,j3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$3=`#ifdef USE_GRADIENTMAP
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
}`,Q3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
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
#endif`,cm=`struct PhysicalMaterial {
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
}`,lm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i4=`#ifdef USE_TRANSMISSION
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
#endif`,s4=`#ifdef USE_TRANSMISSION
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
#endif`,r4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f4=`uniform sampler2D t2D;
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
}`,h4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m4=`#include <common>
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
}`,g4=`#if DEPTH_PACKING == 3200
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
}`,x4=`#define DISTANCE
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
}`,v4=`#define DISTANCE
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
}`,y4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_4=`uniform float scale;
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
}`,M4=`uniform vec3 diffuse;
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
}`,w4=`#include <common>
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
}`,S4=`uniform vec3 diffuse;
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
}`,T4=`#define LAMBERT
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
}`,E4=`#define LAMBERT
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
}`,A4=`#define MATCAP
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
}`,C4=`#define MATCAP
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
}`,R4=`#define NORMAL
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
}`,P4=`#define NORMAL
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
}`,I4=`#define PHONG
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
}`,L4=`#define PHONG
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
}`,D4=`#define STANDARD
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
}`,U4=`#define STANDARD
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
}`,k4=`#define TOON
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
}`,N4=`#define TOON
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
}`,z4=`uniform float size;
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
}`,F4=`uniform vec3 diffuse;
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
}`,O4=`#include <common>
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
}`,B4=`uniform vec3 color;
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
}`,V4=`uniform float rotation;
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
}`,H4=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:f3,alphahash_pars_fragment:h3,alphamap_fragment:u3,alphamap_pars_fragment:d3,alphatest_fragment:p3,alphatest_pars_fragment:m3,aomap_fragment:g3,aomap_pars_fragment:x3,batching_pars_vertex:v3,batching_vertex:y3,begin_vertex:b3,beginnormal_vertex:_3,bsdfs:M3,iridescence_fragment:w3,bumpmap_pars_fragment:S3,clipping_planes_fragment:T3,clipping_planes_pars_fragment:E3,clipping_planes_pars_vertex:A3,clipping_planes_vertex:C3,color_fragment:R3,color_pars_fragment:P3,color_pars_vertex:I3,color_vertex:L3,common:D3,cube_uv_reflection_fragment:U3,defaultnormal_vertex:k3,displacementmap_pars_vertex:N3,displacementmap_vertex:z3,emissivemap_fragment:F3,emissivemap_pars_fragment:O3,colorspace_fragment:B3,colorspace_pars_fragment:V3,envmap_fragment:H3,envmap_common_pars_fragment:G3,envmap_pars_fragment:W3,envmap_pars_vertex:X3,envmap_physical_pars_fragment:nm,envmap_vertex:q3,fog_vertex:j3,fog_pars_vertex:Y3,fog_fragment:Z3,fog_pars_fragment:J3,gradientmap_pars_fragment:$3,lightmap_pars_fragment:Q3,lights_lambert_fragment:K3,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:rm,lights_phong_pars_fragment:om,lights_physical_fragment:am,lights_physical_pars_fragment:cm,lights_fragment_begin:lm,lights_fragment_maps:fm,lights_fragment_end:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:dm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:xm,map_particle_fragment:vm,map_particle_pars_fragment:ym,metalnessmap_fragment:bm,metalnessmap_pars_fragment:_m,morphinstance_vertex:Mm,morphcolor_vertex:wm,morphnormal_vertex:Sm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Em,normal_fragment_begin:Am,normal_fragment_maps:Cm,normal_pars_fragment:Rm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Um,clearcoat_pars_fragment:km,iridescence_pars_fragment:Nm,opaque_fragment:zm,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:Vm,dithering_pars_fragment:Hm,roughnessmap_fragment:Gm,roughnessmap_pars_fragment:Wm,shadowmap_pars_fragment:Xm,shadowmap_pars_vertex:qm,shadowmap_vertex:jm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:$m,skinnormal_vertex:Qm,specularmap_fragment:Km,specularmap_pars_fragment:t4,tonemapping_fragment:e4,tonemapping_pars_fragment:n4,transmission_fragment:i4,transmission_pars_fragment:s4,uv_pars_fragment:r4,uv_pars_vertex:o4,uv_vertex:a4,worldpos_vertex:c4,background_vert:l4,background_frag:f4,backgroundCube_vert:h4,backgroundCube_frag:u4,cube_vert:d4,cube_frag:p4,depth_vert:m4,depth_frag:g4,distanceRGBA_vert:x4,distanceRGBA_frag:v4,equirect_vert:y4,equirect_frag:b4,linedashed_vert:_4,linedashed_frag:M4,meshbasic_vert:w4,meshbasic_frag:S4,meshlambert_vert:T4,meshlambert_frag:E4,meshmatcap_vert:A4,meshmatcap_frag:C4,meshnormal_vert:R4,meshnormal_frag:P4,meshphong_vert:I4,meshphong_frag:L4,meshphysical_vert:D4,meshphysical_frag:U4,meshtoon_vert:k4,meshtoon_frag:N4,points_vert:z4,points_frag:F4,shadow_vert:O4,shadow_frag:B4,sprite_vert:V4,sprite_frag:H4},Bt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},mi={basic:{uniforms:ni([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ni([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new St(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ni([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ni([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ni([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new St(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ni([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ni([Bt.points,Bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ni([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ni([Bt.common,Bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ni([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ni([Bt.sprite,Bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ni([Bt.common,Bt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ni([Bt.lights,Bt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};mi.physical={uniforms:ni([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Tc={r:0,b:0,g:0},Nr=new ln,G4=new ve;function W4(i,t,e,n,s,r,a){let o=new St(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?e:t).get(T)),T}function g(b){let T=!1,v=p(b);v===null?m(o,l):v&&v.isColor&&(m(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,T){let v=p(T);v&&(v.isCubeTexture||v.mapping===ll)?(h===void 0&&(h=new ce(new Gr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:No(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Nr.copy(T.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G4.makeRotationFromEuler(Nr)),h.material.toneMapped=Se.getTransfer(v.colorSpace)!==Oe,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ce(new vs(2,2),new Ln({name:"BackgroundMaterial",uniforms:No(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,T){b.getRGB(Tc,Q0(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(o,l)},render:g,addToRenderList:x}}function X4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,L,W,y,I){let k=!1,z=u(y,W,L);r!==z&&(r=z,c(r.object)),k=d(E,y,W,I),k&&p(E,y,W,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(E,L,W,y),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,L,W){let y=W.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let k=I[L.id];k===void 0&&(k={},I[L.id]=k);let z=k[y];return z===void 0&&(z=f(l()),k[y]=z),z}function f(E){let L=[],W=[],y=[];for(let I=0;I<e;I++)L[I]=0,W[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:y,object:E,attributes:{},index:null}}function d(E,L,W,y){let I=r.attributes,k=L.attributes,z=0,H=W.getAttributes();for(let B in H)if(H[B].location>=0){let R=I[B],O=k[B];if(O===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),R===void 0||R.attribute!==O||O&&R.data!==O.data)return!0;z++}return r.attributesNum!==z||r.index!==y}function p(E,L,W,y){let I={},k=L.attributes,z=0,H=W.getAttributes();for(let B in H)if(H[B].location>=0){let R=k[B];R===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(R=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(R=E.instanceColor));let O={};O.attribute=R,R&&R.data&&(O.data=R.data),I[B]=O,z++}r.attributes=I,r.attributesNum=z,r.index=y}function g(){let E=r.newAttributes;for(let L=0,W=E.length;L<W;L++)E[L]=0}function x(E){m(E,0)}function m(E,L){let W=r.newAttributes,y=r.enabledAttributes,I=r.attributeDivisors;W[E]=1,y[E]===0&&(i.enableVertexAttribArray(E),y[E]=1),I[E]!==L&&(i.vertexAttribDivisor(E,L),I[E]=L)}function b(){let E=r.newAttributes,L=r.enabledAttributes;for(let W=0,y=L.length;W<y;W++)L[W]!==E[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function T(E,L,W,y,I,k,z){z===!0?i.vertexAttribIPointer(E,L,W,I,k):i.vertexAttribPointer(E,L,W,y,I,k)}function v(E,L,W,y){g();let I=y.attributes,k=W.getAttributes(),z=L.defaultAttributeValues;for(let H in k){let B=k[H];if(B.location>=0){let U=I[H];if(U===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(U=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(U=E.instanceColor)),U!==void 0){let R=U.normalized,O=U.itemSize,F=t.get(U);if(F===void 0)continue;let D=F.buffer,A=F.type,V=F.bytesPerElement,G=A===i.INT||A===i.UNSIGNED_INT||U.gpuType===ah;if(U.isInterleavedBufferAttribute){let X=U.data,Y=X.stride,$=U.offset;if(X.isInstancedInterleavedBuffer){for(let P=0;P<B.locationSize;P++)m(B.location+P,X.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let P=0;P<B.locationSize;P++)x(B.location+P);i.bindBuffer(i.ARRAY_BUFFER,D);for(let P=0;P<B.locationSize;P++)T(B.location+P,O/B.locationSize,A,R,Y*V,($+O/B.locationSize*P)*V,G)}else{if(U.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)m(B.location+X,U.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let X=0;X<B.locationSize;X++)x(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,D);for(let X=0;X<B.locationSize;X++)T(B.location+X,O/B.locationSize,A,R,O*V,O/B.locationSize*X*V,G)}}else if(z!==void 0){let R=z[H];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(B.location,R);break;case 3:i.vertexAttrib3fv(B.location,R);break;case 4:i.vertexAttrib4fv(B.location,R);break;default:i.vertexAttrib1fv(B.location,R)}}}}b()}function S(){C();for(let E in n){let L=n[E];for(let W in L){let y=L[W];for(let I in y)h(y[I].object),delete y[I];delete L[W]}delete n[E]}}function _(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let W in L){let y=L[W];for(let I in y)h(y[I].object),delete y[I];delete L[W]}delete n[E.id]}function M(E){for(let L in n){let W=n[L];if(W[E.id]===void 0)continue;let y=W[E.id];for(let I in y)h(y[I].object),delete y[I];delete W[E.id]}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:x,disableUnusedAttributes:b}}function q4(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function j4(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Fi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let C=M===Fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Fs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==es&&!C)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:S,maxSamples:_}}function Y4(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ks,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,T=b*4,v=m.clippingState||null;l.value=v,v=h(p,f,T,d);for(let S=0;S!==T;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=d+g*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,v=d;T!==g;++T,v+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Z4(i){let t=new WeakMap;function e(a,o){return o===Z1?a.mapping=Po:o===J1&&(a.mapping=Io),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Z1||o===J1)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new If(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zc=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},So=4,$u=[.125,.215,.35,.446,.526,.582],Vr=20,R1=new Zc,Qu=new St,P1=null,I1=0,L1=0,D1=!1,Fr=(1+Math.sqrt(5))/2,Mo=1/Fr,Ku=[new at(-Fr,Mo,0),new at(Fr,Mo,0),new at(-Mo,0,Fr),new at(Mo,0,Fr),new at(0,Fr,-Mo),new at(0,Fr,Mo),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],Jc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){P1=this._renderer.getRenderTarget(),I1=this._renderer.getActiveCubeFace(),L1=this._renderer.getActiveMipmapLevel(),D1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(P1,I1,L1),this._renderer.xr.enabled=D1,t.scissorTest=!1,Ec(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Po||t.mapping===Io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),P1=this._renderer.getRenderTarget(),I1=this._renderer.getActiveCubeFace(),L1=this._renderer.getActiveMipmapLevel(),D1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Fa,format:Fi,colorSpace:Ho,depthBuffer:!1},s=t0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=t0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J4(r)),this._blurMaterial=$4(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,R1)}_sceneToCubeUV(t,e,n,s){let o=new Wn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qu),h.toneMapping=ar,h.autoClear=!1;let d=new Bi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new ce(new Gr,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Qu),g=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let T=this._cubeSize;Ec(s,b*T,m>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Po||t.mapping===Io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=e0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ec(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,R1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ku[(s-r-1)%Ku.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vr-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):Vr;x>Vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Vr}`);let m=[],b=0;for(let M=0;M<Vr;++M){let C=M/g,w=Math.exp(-C*C/2);m.push(w),M===0?b+=w:M<x&&(b+=2*w)}for(let M=0;M<m.length;M++)m[M]=m[M]/b;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=p,f.mipInt.value=T-n;let v=this._sizeLods[s],S=3*v*(s>T-So?s-T+So:0),_=4*(this._cubeSize-v);Ec(e,S,_,3*v,2*v),l.setRenderTarget(e),l.render(u,R1)}};function J4(i){let t=[],e=[],n=[],s=i,r=i-So+1+$u.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-So?l=$u[a-i+So-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,x=2,m=1,b=new Float32Array(g*p*d),T=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let _=0;_<d;_++){let M=_%3*2/3-1,C=_>2?0:-1,w=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];b.set(w,g*p*_),T.set(f,x*p*_);let E=[_,_,_,_,_,_];v.set(E,m*p*_)}let S=new Ce;S.setAttribute("position",new Ke(b,g)),S.setAttribute("uv",new Ke(T,x)),S.setAttribute("faceIndex",new Ke(v,m)),t.push(S),s>So&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function t0(i,t,e){let n=new Ii(i,t,e);return n.texture.mapping=ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ec(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $4(i,t,e){let n=new Float32Array(Vr),s=new at(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function e0(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function n0(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function Q4(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Z1||l===J1,h=l===Po||l===Io;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Jc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function K4(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t5(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let b=d.array;g=d.version;for(let T=0,v=b.length;T<v;T+=3){let S=b[T+0],_=b[T+1],M=b[T+2];f.push(S,_,_,M,M,S)}}else if(p!==void 0){let b=p.array;g=p.version;for(let T=0,v=b.length/3-1;T<v;T+=3){let S=T+0,_=T+1,M=T+2;f.push(S,_,_,M,M,S)}}else return;let x=new(J0(f)?jc:fr)(f,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function e5(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}function u(f,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let m=0;for(let b=0;b<p;b++)m+=d[b]*g[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i5(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*S*4*u),M=new Uo(_,v,S,u);M.type=es,M.needsUpdate=!0;let C=T*4;for(let E=0;E<u;E++){let L=x[E],W=m[E],y=b[E],I=v*S*4*E;for(let k=0;k<L.count;k++){let z=k*C;d===!0&&(s.fromBufferAttribute(L,k),_[I+z+0]=s.x,_[I+z+1]=s.y,_[I+z+2]=s.z,_[I+z+3]=0),p===!0&&(s.fromBufferAttribute(W,k),_[I+z+4]=s.x,_[I+z+5]=s.y,_[I+z+6]=s.z,_[I+z+7]=0),g===!0&&(s.fromBufferAttribute(y,k),_[I+z+8]=s.x,_[I+z+9]=s.y,_[I+z+10]=s.z,_[I+z+11]=y.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new ne(v,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s5(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ur=class extends qn{constructor(t,e,n,s,r,a,o,l,c,h=Eo){if(h!==Eo&&h!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Eo&&(n=ns),n===void 0&&h===Do&&(n=Lo),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pi,this.minFilter=l!==void 0?l:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},td=new qn,i0=new ur(1,1),ed=new Uo,nd=new Rf,id=new Yc,s0=[],r0=[],o0=new Float32Array(16),a0=new Float32Array(9),c0=new Float32Array(4);function Wo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=s0[s];if(r===void 0&&(r=new Float32Array(s),s0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=r0[t];e===void 0&&(e=new Int32Array(t),r0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function a5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function c5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function l5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;c0.set(n),i.uniformMatrix2fv(this.addr,!1,c0),wn(e,n)}}function f5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),wn(e,n)}}function h5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;o0.set(n),i.uniformMatrix4fv(this.addr,!1,o0),wn(e,n)}}function u5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function p5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function m5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function g5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function v5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function y5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function b5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(i0.compareFunction=Z0,r=i0):r=td,e.setTexture2D(t||r,s)}function _5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function M5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||id,s)}function w5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function S5(i){switch(i){case 5126:return r5;case 35664:return o5;case 35665:return a5;case 35666:return c5;case 35674:return l5;case 35675:return f5;case 35676:return h5;case 5124:case 35670:return u5;case 35667:case 35671:return d5;case 35668:case 35672:return p5;case 35669:case 35673:return m5;case 5125:return g5;case 36294:return x5;case 36295:return v5;case 36296:return y5;case 35678:case 36198:case 36298:case 36306:case 35682:return b5;case 35679:case 36299:case 36307:return _5;case 35680:case 36300:case 36308:case 36293:return M5;case 36289:case 36303:case 36311:case 36292:return w5}}function T5(i,t){i.uniform1fv(this.addr,t)}function E5(i,t){let e=Wo(t,this.size,2);i.uniform2fv(this.addr,e)}function A5(i,t){let e=Wo(t,this.size,3);i.uniform3fv(this.addr,e)}function C5(i,t){let e=Wo(t,this.size,4);i.uniform4fv(this.addr,e)}function R5(i,t){let e=Wo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P5(i,t){let e=Wo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I5(i,t){let e=Wo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L5(i,t){i.uniform1iv(this.addr,t)}function D5(i,t){i.uniform2iv(this.addr,t)}function U5(i,t){i.uniform3iv(this.addr,t)}function k5(i,t){i.uniform4iv(this.addr,t)}function N5(i,t){i.uniform1uiv(this.addr,t)}function z5(i,t){i.uniform2uiv(this.addr,t)}function F5(i,t){i.uniform3uiv(this.addr,t)}function O5(i,t){i.uniform4uiv(this.addr,t)}function B5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||td,r[a])}function V5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function H5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||id,r[a])}function G5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function W5(i){switch(i){case 5126:return T5;case 35664:return E5;case 35665:return A5;case 35666:return C5;case 35674:return R5;case 35675:return P5;case 35676:return I5;case 5124:case 35670:return L5;case 35667:case 35671:return D5;case 35668:case 35672:return U5;case 35669:case 35673:return k5;case 5125:return N5;case 36294:return z5;case 36295:return F5;case 36296:return O5;case 35678:case 36198:case 36298:case 36306:case 35682:return B5;case 35679:case 36299:case 36307:return V5;case 35680:case 36300:case 36308:case 36293:return H5;case 36289:case 36303:case 36311:case 36292:return G5}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S5(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W5(e.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},U1=/(\w+)(\])?(\[|\.)?/g;function l0(i,t){i.seq.push(t),i.map[t.id]=t}function X5(i,t,e){let n=i.name,s=n.length;for(U1.lastIndex=0;;){let r=U1.exec(n),a=U1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){l0(e,c===void 0?new Lf(o,i,t):new Df(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Uf(o),l0(e,u)),e=u}}}var Co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X5(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function f0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q5=37297,j5=0;function Y5(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var h0=new ue;function Z5(i){Se._getMatrix(h0,Se.workingColorSpace,i);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case fl:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function u0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y5(i.getShaderSource(t),a)}else return s}function J5(i,t){let e=Z5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $5(i,t){let e;switch(t){case _p:e="Linear";break;case Mp:e="Reinhard";break;case wp:e="Cineon";break;case Sp:e="ACESFilmic";break;case Ep:e="AgX";break;case Ap:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new at;function Q5(){Se.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function tg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function d0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(ng,sg)}var ig=new Map;function sg(i,t){let e=oe[t];if(e===void 0){let n=ig.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kf(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(i){return i.replace(rg,og)}function og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ag(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Us&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Po:case Io:t="ENVMAP_TYPE_CUBE";break;case ll:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Io:t="ENVMAP_MODE_REFRACTION";break}return t}function fg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case bp:t="ENVMAP_BLENDING_ADD";break}return t}function hg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ug(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ag(e),c=cg(e),h=lg(e),u=fg(e),f=hg(e),d=K5(e),p=tg(r),g=s.createProgram(),x,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(x=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ar?"#define TONE_MAPPING":"",e.toneMapping!==ar?oe.tonemapping_pars_fragment:"",e.toneMapping!==ar?$5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,J5("linearToOutputTexel",e.outputColorSpace),Q5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=kf(a),a=d0(a,e),a=p0(a,e),o=kf(o),o=d0(o,e),o=p0(o,e),a=m0(a),o=m0(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=b+x+a,v=b+m+o,S=f0(s,s.VERTEX_SHADER,T),_=f0(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,_),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(L){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g).trim(),y=s.getShaderInfoLog(S).trim(),I=s.getShaderInfoLog(_).trim(),k=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,_);else{let H=u0(s,S,"vertex"),B=u0(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+H+`
`+B)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(y===""||I==="")&&(z=!1);z&&(L.diagnostics={runnable:k,programLog:W,vertexShader:{log:y,prefix:x},fragmentShader:{log:I,prefix:m}})}s.deleteShader(S),s.deleteShader(_),C=new Co(s,g),w=eg(s,g)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,q5)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j5++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=_,this}var dg=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zf(t),e.set(t,n)),n}},zf=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function pg(i,t,e,n,s,r,a){let o=new qc,l=new Nf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,E,L,W,y){let I=W.fog,k=y.geometry,z=w.isMeshStandardMaterial?W.environment:null,H=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),B=H&&H.mapping===ll?H.image.height:null,U=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let R=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,O=R!==void 0?R.length:0,F=0;k.morphAttributes.position!==void 0&&(F=1),k.morphAttributes.normal!==void 0&&(F=2),k.morphAttributes.color!==void 0&&(F=3);let D,A,V,G;if(U){let Ut=mi[U];D=Ut.vertexShader,A=Ut.fragmentShader}else D=w.vertexShader,A=w.fragmentShader,l.update(w),V=l.getVertexShaderID(w),G=l.getFragmentShaderID(w);let X=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),$=y.isInstancedMesh===!0,P=y.isBatchedMesh===!0,N=!!w.map,Q=!!w.matcap,K=!!H,q=!!w.aoMap,tt=!!w.lightMap,lt=!!w.bumpMap,ot=!!w.normalMap,J=!!w.displacementMap,st=!!w.emissiveMap,rt=!!w.metalnessMap,Z=!!w.roughnessMap,j=w.anisotropy>0,it=w.clearcoat>0,ht=w.dispersion>0,dt=w.iridescence>0,pt=w.sheen>0,Ct=w.transmission>0,wt=j&&!!w.anisotropyMap,It=it&&!!w.clearcoatMap,vt=it&&!!w.clearcoatNormalMap,ut=it&&!!w.clearcoatRoughnessMap,Tt=dt&&!!w.iridescenceMap,Lt=dt&&!!w.iridescenceThicknessMap,kt=pt&&!!w.sheenColorMap,Dt=pt&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,bt=!!w.specularColorMap,Pt=!!w.specularIntensityMap,ft=Ct&&!!w.transmissionMap,At=Ct&&!!w.thicknessMap,et=!!w.gradientMap,ct=!!w.alphaMap,mt=w.alphaTest>0,yt=!!w.alphaHash,Et=!!w.extensions,Ft=ar;w.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Gt={shaderID:U,shaderType:w.type,shaderName:w.name,vertexShader:D,fragmentShader:A,defines:w.defines,customVertexShaderID:V,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:P,batchingColor:P&&y._colorsTexture!==null,instancing:$,instancingColor:$&&y.instanceColor!==null,instancingMorph:$&&y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ho,alphaToCoverage:!!w.alphaToCoverage,map:N,matcap:Q,envMap:K,envMapMode:K&&H.mapping,envMapCubeUVHeight:B,aoMap:q,lightMap:tt,bumpMap:lt,normalMap:ot,displacementMap:f&&J,emissiveMap:st,normalMapObjectSpace:ot&&w.normalMapType===Lp,normalMapTangentSpace:ot&&w.normalMapType===ph,metalnessMap:rt,roughnessMap:Z,anisotropy:j,anisotropyMap:wt,clearcoat:it,clearcoatMap:It,clearcoatNormalMap:vt,clearcoatRoughnessMap:ut,dispersion:ht,iridescence:dt,iridescenceMap:Tt,iridescenceThicknessMap:Lt,sheen:pt,sheenColorMap:kt,sheenRoughnessMap:Dt,specularMap:Nt,specularColorMap:bt,specularIntensityMap:Pt,transmission:Ct,transmissionMap:ft,thicknessMap:At,gradientMap:et,opaque:w.transparent===!1&&w.blending===To&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:yt,combine:w.combine,mapUv:N&&g(w.map.channel),aoMapUv:q&&g(w.aoMap.channel),lightMapUv:tt&&g(w.lightMap.channel),bumpMapUv:lt&&g(w.bumpMap.channel),normalMapUv:ot&&g(w.normalMap.channel),displacementMapUv:J&&g(w.displacementMap.channel),emissiveMapUv:st&&g(w.emissiveMap.channel),metalnessMapUv:rt&&g(w.metalnessMap.channel),roughnessMapUv:Z&&g(w.roughnessMap.channel),anisotropyMapUv:wt&&g(w.anisotropyMap.channel),clearcoatMapUv:It&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&g(w.sheenRoughnessMap.channel),specularMapUv:Nt&&g(w.specularMap.channel),specularColorMapUv:bt&&g(w.specularColorMap.channel),specularIntensityMapUv:Pt&&g(w.specularIntensityMap.channel),transmissionMapUv:ft&&g(w.transmissionMap.channel),thicknessMapUv:At&&g(w.thicknessMap.channel),alphaMapUv:ct&&g(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ot||j),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!k.attributes.uv&&(N||ct),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:y.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:F,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:N&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===Oe,decodeVideoTextureEmissive:st&&w.emissiveMap.isVideoTexture===!0&&Se.getTransfer(w.emissiveMap.colorSpace)===Oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===Xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||P)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)E.push(L),E.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(b(E,w),T(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function b(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function T(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let E=p[w.type],L;if(E){let W=mi[E];L=s3.clone(W.uniforms)}else L=w.uniforms;return L}function S(w,E){let L;for(let W=0,y=h.length;W<y;W++){let I=h[W];if(I.cacheKey===E){L=I,++L.usedTimes;break}}return L===void 0&&(L=new ug(i,E,w,r),h.push(L)),L}function _(w){if(--w.usedTimes===0){let E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function M(w){l.remove(w)}function C(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:h,dispose:C}}function mg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function v0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||gg),n.length>1&&n.sort(f||x0),s.length>1&&s.sort(f||x0)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new v0,i.set(n,[a])):s>=r.length?(a=new v0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new at,color:new St};break;case"SpotLight":e={position:new at,direction:new at,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mg(i){let t=new vg,e=yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new at);let s=new at,r=new ve,a=new ve;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,b=0,T=0,v=0,S=0,_=0,M=0;c.sort(_g);for(let w=0,E=c.length;w<E;w++){let L=c[w],W=L.color,y=L.intensity,I=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=W.r*y,u+=W.g*y,f+=W.b*y;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],y);M++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=z,d++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(W).multiplyScalar(y),z.distance=I,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[g]=z;let H=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[g]=H.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=k,v++}g++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(W).multiplyScalar(y),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=z,x++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let H=L.shadow,B=e.get(L);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=z,p++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(y),z.groundColor.copy(L.groundColor).multiplyScalar(y),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==m||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+S-_,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=M,C.directionalLength=d,C.pointLength=p,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=m,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=M,n.version=bg++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let T=c[m];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(T.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function y0(i){let t=new Mg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function wg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new y0(i),t.set(s,[o])):r>=a.length?(o=new y0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ff=class extends xs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Of=class extends xs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(i,t,e){let n=new Ua,s=new ne,r=new ne,a=new Le,o=new Ff({depthPacking:Ip}),l=new Of,c={},h=e.maxTextureSize,u={[cr]:Xn,[Xn]:cr,[en]:en},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Sg,fragmentShader:Tg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ce(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let m=this.type;this.render=function(_,M,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(or),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let y=m!==Us&&this.type===Us,I=m===Us&&this.type!==Us;for(let k=0,z=_.length;k<z;k++){let H=_[k],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let U=B.getFrameExtents();if(s.multiply(U),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,B.mapSize.y=r.y)),B.map===null||y===!0||I===!0){let O=this.type!==Us?{minFilter:Pi,magFilter:Pi}:{};B.map!==null&&B.map.dispose(),B.map=new Ii(s.x,s.y,O),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let R=B.getViewportCount();for(let O=0;O<R;O++){let F=B.getViewport(O);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),W.viewport(a),B.updateMatrices(H,O),n=B.getFrustum(),v(M,C,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===Us&&b(B,C),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(w,E,L)};function b(_,M){let C=t.update(g);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(M,null,C,f,g,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(M,null,C,d,g,null)}function T(_,M,C,w){let E=null,L=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let W=E.uuid,y=M.uuid,I=c[W];I===void 0&&(I={},c[W]=I);let k=I[y];k===void 0&&(k=E.clone(),I[y]=k,M.addEventListener("dispose",S)),E=k}if(E.visible=M.visible,E.wireframe=M.wireframe,w===Us?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:u[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let W=i.properties.get(E);W.light=C}return E}function v(_,M,C,w,E){if(_.visible===!1)return;if(_.layers.test(M.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Us)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let y=t.update(_),I=_.material;if(Array.isArray(I)){let k=y.groups;for(let z=0,H=k.length;z<H;z++){let B=k[z],U=I[B.materialIndex];if(U&&U.visible){let R=T(_,U,w,E);_.onBeforeShadow(i,_,M,C,y,R,B),i.renderBufferDirect(C,null,y,R,_,B),_.onAfterShadow(i,_,M,C,y,R,B)}}}else if(I.visible){let k=T(_,I,w,E);_.onBeforeShadow(i,_,M,C,y,k,null),i.renderBufferDirect(C,null,y,k,_,null),_.onAfterShadow(i,_,M,C,y,k,null)}}let W=_.children;for(let y=0,I=W.length;y<I;y++)v(W[y],M,C,w,E)}function S(_){_.target.removeEventListener("dispose",S);for(let C in c){let w=c[C],E=_.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Ag={[H1]:G1,[W1]:j1,[X1]:Y1,[Ro]:q1,[G1]:H1,[j1]:W1,[Y1]:X1,[q1]:Ro};function Cg(i,t){function e(){let ft=!1,At=new Le,et=null,ct=new Le(0,0,0,0);return{setMask:function(mt){et!==mt&&!ft&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){ft=mt},setClear:function(mt,yt,Et,Ft,Gt){Gt===!0&&(mt*=Ft,yt*=Ft,Et*=Ft),At.set(mt,yt,Et,Ft),ct.equals(At)===!1&&(i.clearColor(mt,yt,Et,Ft),ct.copy(At))},reset:function(){ft=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let ft=!1,At=!1,et=null,ct=null,mt=null;return{setReversed:function(yt){if(At!==yt){let Et=t.get("EXT_clip_control");At?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let Ft=mt;mt=null,this.setClear(Ft)}At=yt},getReversed:function(){return At},setTest:function(yt){yt?X(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(yt){et!==yt&&!ft&&(i.depthMask(yt),et=yt)},setFunc:function(yt){if(At&&(yt=Ag[yt]),ct!==yt){switch(yt){case H1:i.depthFunc(i.NEVER);break;case G1:i.depthFunc(i.ALWAYS);break;case W1:i.depthFunc(i.LESS);break;case Ro:i.depthFunc(i.LEQUAL);break;case X1:i.depthFunc(i.EQUAL);break;case q1:i.depthFunc(i.GEQUAL);break;case j1:i.depthFunc(i.GREATER);break;case Y1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=yt}},setLocked:function(yt){ft=yt},setClear:function(yt){mt!==yt&&(At&&(yt=1-yt),i.clearDepth(yt),mt=yt)},reset:function(){ft=!1,et=null,ct=null,mt=null,At=!1}}}function s(){let ft=!1,At=null,et=null,ct=null,mt=null,yt=null,Et=null,Ft=null,Gt=null;return{setTest:function(Ut){ft||(Ut?X(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Ut){At!==Ut&&!ft&&(i.stencilMask(Ut),At=Ut)},setFunc:function(Ut,qt,Wt){(et!==Ut||ct!==qt||mt!==Wt)&&(i.stencilFunc(Ut,qt,Wt),et=Ut,ct=qt,mt=Wt)},setOp:function(Ut,qt,Wt){(yt!==Ut||Et!==qt||Ft!==Wt)&&(i.stencilOp(Ut,qt,Wt),yt=Ut,Et=qt,Ft=Wt)},setLocked:function(Ut){ft=Ut},setClear:function(Ut){Gt!==Ut&&(i.clearStencil(Ut),Gt=Ut)},reset:function(){ft=!1,At=null,et=null,ct=null,mt=null,yt=null,Et=null,Ft=null,Gt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,b=null,T=null,v=null,S=null,_=null,M=new St(0,0,0),C=0,w=!1,E=null,L=null,W=null,y=null,I=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=H>=2);let U=null,R={},O=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),D=new Le().fromArray(O),A=new Le().fromArray(F);function V(ft,At,et,ct){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(ft,yt),i.texParameteri(ft,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ft,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<et;Et++)ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(At+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let G={};G[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Ro),lt(!1),ot(_u),X(i.CULL_FACE),q(or);function X(ft){h[ft]!==!0&&(i.enable(ft),h[ft]=!0)}function Y(ft){h[ft]!==!1&&(i.disable(ft),h[ft]=!1)}function $(ft,At){return u[ft]!==At?(i.bindFramebuffer(ft,At),u[ft]=At,ft===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),ft===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function P(ft,At){let et=d,ct=!1;if(ft){et=f.get(At),et===void 0&&(et=[],f.set(At,et));let mt=ft.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Et=mt.length;yt<Et;yt++)et[yt]=i.COLOR_ATTACHMENT0+yt;et.length=mt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function N(ft){return p!==ft?(i.useProgram(ft),p=ft,!0):!1}let Q={[Or]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};Q[sp]=i.MIN,Q[rp]=i.MAX;let K={[op]:i.ZERO,[ap]:i.ONE,[cp]:i.SRC_COLOR,[B1]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[fp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[V1]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[vp]:i.ONE_MINUS_CONSTANT_ALPHA};function q(ft,At,et,ct,mt,yt,Et,Ft,Gt,Ut){if(ft===or){g===!0&&(Y(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),ft!==ep){if(ft!==x||Ut!==w){if((m!==Or||v!==Or)&&(i.blendEquation(i.FUNC_ADD),m=Or,v=Or),Ut)switch(ft){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ft);break}else switch(ft){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ft);break}b=null,T=null,S=null,_=null,M.set(0,0,0),C=0,x=ft,w=Ut}return}mt=mt||At,yt=yt||et,Et=Et||ct,(At!==m||mt!==v)&&(i.blendEquationSeparate(Q[At],Q[mt]),m=At,v=mt),(et!==b||ct!==T||yt!==S||Et!==_)&&(i.blendFuncSeparate(K[et],K[ct],K[yt],K[Et]),b=et,T=ct,S=yt,_=Et),(Ft.equals(M)===!1||Gt!==C)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Gt),M.copy(Ft),C=Gt),x=ft,w=!1}function tt(ft,At){ft.side===en?Y(i.CULL_FACE):X(i.CULL_FACE);let et=ft.side===Xn;At&&(et=!et),lt(et),ft.blending===To&&ft.transparent===!1?q(or):q(ft.blending,ft.blendEquation,ft.blendSrc,ft.blendDst,ft.blendEquationAlpha,ft.blendSrcAlpha,ft.blendDstAlpha,ft.blendColor,ft.blendAlpha,ft.premultipliedAlpha),a.setFunc(ft.depthFunc),a.setTest(ft.depthTest),a.setMask(ft.depthWrite),r.setMask(ft.colorWrite);let ct=ft.stencilWrite;o.setTest(ct),ct&&(o.setMask(ft.stencilWriteMask),o.setFunc(ft.stencilFunc,ft.stencilRef,ft.stencilFuncMask),o.setOp(ft.stencilFail,ft.stencilZFail,ft.stencilZPass)),st(ft.polygonOffset,ft.polygonOffsetFactor,ft.polygonOffsetUnits),ft.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(ft){E!==ft&&(ft?i.frontFace(i.CW):i.frontFace(i.CCW),E=ft)}function ot(ft){ft!==K2?(X(i.CULL_FACE),ft!==L&&(ft===_u?i.cullFace(i.BACK):ft===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),L=ft}function J(ft){ft!==W&&(z&&i.lineWidth(ft),W=ft)}function st(ft,At,et){ft?(X(i.POLYGON_OFFSET_FILL),(y!==At||I!==et)&&(i.polygonOffset(At,et),y=At,I=et)):Y(i.POLYGON_OFFSET_FILL)}function rt(ft){ft?X(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Z(ft){ft===void 0&&(ft=i.TEXTURE0+k-1),U!==ft&&(i.activeTexture(ft),U=ft)}function j(ft,At,et){et===void 0&&(U===null?et=i.TEXTURE0+k-1:et=U);let ct=R[et];ct===void 0&&(ct={type:void 0,texture:void 0},R[et]=ct),(ct.type!==ft||ct.texture!==At)&&(U!==et&&(i.activeTexture(et),U=et),i.bindTexture(ft,At||G[ft]),ct.type=ft,ct.texture=At)}function it(){let ft=R[U];ft!==void 0&&ft.type!==void 0&&(i.bindTexture(ft.type,null),ft.type=void 0,ft.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(ft){console.error("THREE.WebGLState:",ft)}}function kt(ft){D.equals(ft)===!1&&(i.scissor(ft.x,ft.y,ft.z,ft.w),D.copy(ft))}function Dt(ft){A.equals(ft)===!1&&(i.viewport(ft.x,ft.y,ft.z,ft.w),A.copy(ft))}function Nt(ft,At){let et=c.get(At);et===void 0&&(et=new WeakMap,c.set(At,et));let ct=et.get(ft);ct===void 0&&(ct=i.getUniformBlockIndex(At,ft.name),et.set(ft,ct))}function bt(ft,At){let ct=c.get(At).get(ft);l.get(At)!==ct&&(i.uniformBlockBinding(At,ct,ft.__bindingPointIndex),l.set(At,ct))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,R={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,b=null,T=null,v=null,S=null,_=null,M=new St(0,0,0),C=0,w=!1,E=null,L=null,W=null,y=null,I=null,D.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:Y,bindFramebuffer:$,drawBuffers:P,useProgram:N,setBlending:q,setMaterial:tt,setFlipSided:lt,setCullFace:ot,setLineWidth:J,setPolygonOffset:st,setScissorTest:rt,activeTexture:Z,bindTexture:j,unbindTexture:it,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:Lt,updateUBOMapping:Nt,uniformBlockBinding:bt,texStorage2D:vt,texStorage3D:ut,texSubImage2D:pt,texSubImage3D:Ct,compressedTexSubImage2D:wt,compressedTexSubImage3D:It,scissor:kt,viewport:Dt,reset:Pt}}function b0(i,t,e,n){let s=Rg(n);switch(e){case G0:return i*t;case X0:return i*t;case q0:return i*t*2;case fh:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case j0:return i*t*2/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case W0:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case dh:return i*t*4/s.components*s.byteLength;case Nc:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case K1:case ef:return Math.max(i,16)*Math.max(t,8)/4;case Q1:case tf:return Math.max(i,8)*Math.max(t,8)/2;case nf:case sf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case of:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ff:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case df:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case bf:case _f:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Y0:case Mf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wf:case Sf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(i){switch(i){case Fs:case B0:return{byteLength:1,components:1};case Da:case V0:case Fa:return{byteLength:2,components:1};case ch:case lh:return{byteLength:2,components:4};case ns:case ah:case es:return{byteLength:4,components:1};case H0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Pg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(Z,j){return d?new OffscreenCanvas(Z,j):Wc("canvas")}function g(Z,j,it){let ht=1,dt=rt(Z);if((dt.width>it||dt.height>it)&&(ht=it/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let pt=Math.floor(ht*dt.width),Ct=Math.floor(ht*dt.height);u===void 0&&(u=p(pt,Ct));let wt=j?p(pt,Ct):u;return wt.width=pt,wt.height=Ct,wt.getContext("2d").drawImage(Z,0,0,pt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+pt+"x"+Ct+")."),wt}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),Z;return Z}function x(Z){return Z.generateMipmaps}function m(Z){i.generateMipmap(Z)}function b(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(Z,j,it,ht,dt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let pt=j;if(j===i.RED&&(it===i.FLOAT&&(pt=i.R32F),it===i.HALF_FLOAT&&(pt=i.R16F),it===i.UNSIGNED_BYTE&&(pt=i.R8)),j===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.R8UI),it===i.UNSIGNED_SHORT&&(pt=i.R16UI),it===i.UNSIGNED_INT&&(pt=i.R32UI),it===i.BYTE&&(pt=i.R8I),it===i.SHORT&&(pt=i.R16I),it===i.INT&&(pt=i.R32I)),j===i.RG&&(it===i.FLOAT&&(pt=i.RG32F),it===i.HALF_FLOAT&&(pt=i.RG16F),it===i.UNSIGNED_BYTE&&(pt=i.RG8)),j===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RG8UI),it===i.UNSIGNED_SHORT&&(pt=i.RG16UI),it===i.UNSIGNED_INT&&(pt=i.RG32UI),it===i.BYTE&&(pt=i.RG8I),it===i.SHORT&&(pt=i.RG16I),it===i.INT&&(pt=i.RG32I)),j===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),it===i.UNSIGNED_INT&&(pt=i.RGB32UI),it===i.BYTE&&(pt=i.RGB8I),it===i.SHORT&&(pt=i.RGB16I),it===i.INT&&(pt=i.RGB32I)),j===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),it===i.UNSIGNED_INT&&(pt=i.RGBA32UI),it===i.BYTE&&(pt=i.RGBA8I),it===i.SHORT&&(pt=i.RGBA16I),it===i.INT&&(pt=i.RGBA32I)),j===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),j===i.RGBA){let Ct=dt?fl:Se.getTransfer(ht);it===i.FLOAT&&(pt=i.RGBA32F),it===i.HALF_FLOAT&&(pt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(pt=Ct===Oe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(Z,j){let it;return Z?j===null||j===ns||j===Lo?it=i.DEPTH24_STENCIL8:j===es?it=i.DEPTH32F_STENCIL8:j===Da&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):j===null||j===ns||j===Lo?it=i.DEPTH_COMPONENT24:j===es?it=i.DEPTH_COMPONENT32F:j===Da&&(it=i.DEPTH_COMPONENT16),it}function S(Z,j){return x(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Pi&&Z.minFilter!==gi?Math.log2(Math.max(j.width,j.height))+1:Z.mipmaps!==void 0&&Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?j.mipmaps.length:1}function _(Z){let j=Z.target;j.removeEventListener("dispose",_),C(j),j.isVideoTexture&&h.delete(j)}function M(Z){let j=Z.target;j.removeEventListener("dispose",M),E(j)}function C(Z){let j=n.get(Z);if(j.__webglInit===void 0)return;let it=Z.source,ht=f.get(it);if(ht){let dt=ht[j.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(Z),Object.keys(ht).length===0&&f.delete(it)}n.remove(Z)}function w(Z){let j=n.get(Z);i.deleteTexture(j.__webglTexture);let it=Z.source,ht=f.get(it);delete ht[j.__cacheKey],a.memory.textures--}function E(Z){let j=n.get(Z);if(Z.depthTexture&&(Z.depthTexture.dispose(),n.remove(Z.depthTexture)),Z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(j.__webglFramebuffer[ht]))for(let dt=0;dt<j.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(j.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(j.__webglFramebuffer[ht]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[ht])}else{if(Array.isArray(j.__webglFramebuffer))for(let ht=0;ht<j.__webglFramebuffer.length;ht++)i.deleteFramebuffer(j.__webglFramebuffer[ht]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let ht=0;ht<j.__webglColorRenderbuffer.length;ht++)j.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[ht]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let it=Z.textures;for(let ht=0,dt=it.length;ht<dt;ht++){let pt=n.get(it[ht]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(it[ht])}n.remove(Z)}let L=0;function W(){L=0}function y(){let Z=L;return Z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+s.maxTextures),L+=1,Z}function I(Z){let j=[];return j.push(Z.wrapS),j.push(Z.wrapT),j.push(Z.wrapR||0),j.push(Z.magFilter),j.push(Z.minFilter),j.push(Z.anisotropy),j.push(Z.internalFormat),j.push(Z.format),j.push(Z.type),j.push(Z.generateMipmaps),j.push(Z.premultiplyAlpha),j.push(Z.flipY),j.push(Z.unpackAlignment),j.push(Z.colorSpace),j.join()}function k(Z,j){let it=n.get(Z);if(Z.isVideoTexture&&J(Z),Z.isRenderTargetTexture===!1&&Z.version>0&&it.__version!==Z.version){let ht=Z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(it,Z,j);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+j)}function z(Z,j){let it=n.get(Z);if(Z.version>0&&it.__version!==Z.version){A(it,Z,j);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+j)}function H(Z,j){let it=n.get(Z);if(Z.version>0&&it.__version!==Z.version){A(it,Z,j);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+j)}function B(Z,j){let it=n.get(Z);if(Z.version>0&&it.__version!==Z.version){V(it,Z,j);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+j)}let U={[Oi]:i.REPEAT,[Hr]:i.CLAMP_TO_EDGE,[$1]:i.MIRRORED_REPEAT},R={[Pi]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[r1]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},O={[Dp]:i.NEVER,[Op]:i.ALWAYS,[Up]:i.LESS,[Z0]:i.LEQUAL,[kp]:i.EQUAL,[Fp]:i.GEQUAL,[Np]:i.GREATER,[zp]:i.NOTEQUAL};function F(Z,j){if(j.type===es&&t.has("OES_texture_float_linear")===!1&&(j.magFilter===gi||j.magFilter===r1||j.magFilter===ac||j.magFilter===Ri||j.minFilter===gi||j.minFilter===r1||j.minFilter===ac||j.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,U[j.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,U[j.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,U[j.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,R[j.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,R[j.minFilter]),j.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,O[j.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===Pi||j.minFilter!==ac&&j.minFilter!==Ri||j.type===es&&t.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||n.get(j).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,s.getMaxAnisotropy())),n.get(j).__currentAnisotropy=j.anisotropy}}}function D(Z,j){let it=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,j.addEventListener("dispose",_));let ht=j.source,dt=f.get(ht);dt===void 0&&(dt={},f.set(ht,dt));let pt=I(j);if(pt!==Z.__cacheKey){dt[pt]===void 0&&(dt[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),dt[pt].usedTimes++;let Ct=dt[Z.__cacheKey];Ct!==void 0&&(dt[Z.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(j)),Z.__cacheKey=pt,Z.__webglTexture=dt[pt].texture}return it}function A(Z,j,it){let ht=i.TEXTURE_2D;(j.isDataArrayTexture||j.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),j.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=D(Z,j),pt=j.source;e.bindTexture(ht,Z.__webglTexture,i.TEXTURE0+it);let Ct=n.get(pt);if(pt.version!==Ct.__version||dt===!0){e.activeTexture(i.TEXTURE0+it);let wt=Se.getPrimaries(Se.workingColorSpace),It=j.colorSpace===rr?null:Se.getPrimaries(j.colorSpace),vt=j.colorSpace===rr||wt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ut=g(j.image,!1,s.maxTextureSize);ut=st(j,ut);let Tt=r.convert(j.format,j.colorSpace),Lt=r.convert(j.type),kt=T(j.internalFormat,Tt,Lt,j.colorSpace,j.isVideoTexture);F(ht,j);let Dt,Nt=j.mipmaps,bt=j.isVideoTexture!==!0,Pt=Ct.__version===void 0||dt===!0,ft=pt.dataReady,At=S(j,ut);if(j.isDepthTexture)kt=v(j.format===Do,j.type),Pt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,kt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,kt,ut.width,ut.height,0,Tt,Lt,null));else if(j.isDataTexture)if(Nt.length>0){bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,At,kt,Nt[0].width,Nt[0].height);for(let et=0,ct=Nt.length;et<ct;et++)Dt=Nt[et],bt?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Tt,Lt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,kt,Dt.width,Dt.height,0,Tt,Lt,Dt.data);j.generateMipmaps=!1}else bt?(Pt&&e.texStorage2D(i.TEXTURE_2D,At,kt,ut.width,ut.height),ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Tt,Lt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,kt,ut.width,ut.height,0,Tt,Lt,ut.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){bt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,kt,Nt[0].width,Nt[0].height,ut.depth);for(let et=0,ct=Nt.length;et<ct;et++)if(Dt=Nt[et],j.format!==Fi)if(Tt!==null)if(bt){if(ft)if(j.layerUpdates.size>0){let mt=b0(Dt.width,Dt.height,j.format,j.type);for(let yt of j.layerUpdates){let Et=Dt.data.subarray(yt*mt/Dt.data.BYTES_PER_ELEMENT,(yt+1)*mt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,yt,Dt.width,Dt.height,1,Tt,Et)}j.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,ut.depth,Tt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,kt,Dt.width,Dt.height,ut.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,ut.depth,Tt,Lt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,kt,Dt.width,Dt.height,ut.depth,0,Tt,Lt,Dt.data)}else{bt&&Pt&&e.texStorage2D(i.TEXTURE_2D,At,kt,Nt[0].width,Nt[0].height);for(let et=0,ct=Nt.length;et<ct;et++)Dt=Nt[et],j.format!==Fi?Tt!==null?bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Tt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,kt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Tt,Lt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,kt,Dt.width,Dt.height,0,Tt,Lt,Dt.data)}else if(j.isDataArrayTexture)if(bt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,kt,ut.width,ut.height,ut.depth),ft)if(j.layerUpdates.size>0){let et=b0(ut.width,ut.height,j.format,j.type);for(let ct of j.layerUpdates){let mt=ut.data.subarray(ct*et/ut.data.BYTES_PER_ELEMENT,(ct+1)*et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ut.width,ut.height,1,Tt,Lt,mt)}j.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Lt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ut.width,ut.height,ut.depth,0,Tt,Lt,ut.data);else if(j.isData3DTexture)bt?(Pt&&e.texStorage3D(i.TEXTURE_3D,At,kt,ut.width,ut.height,ut.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Lt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ut.width,ut.height,ut.depth,0,Tt,Lt,ut.data);else if(j.isFramebufferTexture){if(Pt)if(bt)e.texStorage2D(i.TEXTURE_2D,At,kt,ut.width,ut.height);else{let et=ut.width,ct=ut.height;for(let mt=0;mt<At;mt++)e.texImage2D(i.TEXTURE_2D,mt,kt,et,ct,0,Tt,Lt,null),et>>=1,ct>>=1}}else if(Nt.length>0){if(bt&&Pt){let et=rt(Nt[0]);e.texStorage2D(i.TEXTURE_2D,At,kt,et.width,et.height)}for(let et=0,ct=Nt.length;et<ct;et++)Dt=Nt[et],bt?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Tt,Lt,Dt):e.texImage2D(i.TEXTURE_2D,et,kt,Tt,Lt,Dt);j.generateMipmaps=!1}else if(bt){if(Pt){let et=rt(ut);e.texStorage2D(i.TEXTURE_2D,At,kt,et.width,et.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Lt,ut)}else e.texImage2D(i.TEXTURE_2D,0,kt,Tt,Lt,ut);x(j)&&m(ht),Ct.__version=pt.version,j.onUpdate&&j.onUpdate(j)}Z.__version=j.version}function V(Z,j,it){if(j.image.length!==6)return;let ht=D(Z,j),dt=j.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+it);let pt=n.get(dt);if(dt.version!==pt.__version||ht===!0){e.activeTexture(i.TEXTURE0+it);let Ct=Se.getPrimaries(Se.workingColorSpace),wt=j.colorSpace===rr?null:Se.getPrimaries(j.colorSpace),It=j.colorSpace===rr||Ct===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let vt=j.isCompressedTexture||j.image[0].isCompressedTexture,ut=j.image[0]&&j.image[0].isDataTexture,Tt=[];for(let ct=0;ct<6;ct++)!vt&&!ut?Tt[ct]=g(j.image[ct],!0,s.maxCubemapSize):Tt[ct]=ut?j.image[ct].image:j.image[ct],Tt[ct]=st(j,Tt[ct]);let Lt=Tt[0],kt=r.convert(j.format,j.colorSpace),Dt=r.convert(j.type),Nt=T(j.internalFormat,kt,Dt,j.colorSpace),bt=j.isVideoTexture!==!0,Pt=pt.__version===void 0||ht===!0,ft=dt.dataReady,At=S(j,Lt);F(i.TEXTURE_CUBE_MAP,j);let et;if(vt){bt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Nt,Lt.width,Lt.height);for(let ct=0;ct<6;ct++){et=Tt[ct].mipmaps;for(let mt=0;mt<et.length;mt++){let yt=et[mt];j.format!==Fi?kt!==null?bt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt,0,0,yt.width,yt.height,kt,Dt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt,Nt,yt.width,yt.height,0,kt,Dt,yt.data)}}}else{if(et=j.mipmaps,bt&&Pt){et.length>0&&At++;let ct=rt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Nt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ut){bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Tt[ct].width,Tt[ct].height,kt,Dt,Tt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Nt,Tt[ct].width,Tt[ct].height,0,kt,Dt,Tt[ct].data);for(let mt=0;mt<et.length;mt++){let Et=et[mt].image[ct].image;bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt+1,0,0,Et.width,Et.height,kt,Dt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt+1,Nt,Et.width,Et.height,0,kt,Dt,Et.data)}}else{bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,kt,Dt,Tt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Nt,kt,Dt,Tt[ct]);for(let mt=0;mt<et.length;mt++){let yt=et[mt];bt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt+1,0,0,kt,Dt,yt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt+1,Nt,kt,Dt,yt.image[ct])}}}x(j)&&m(i.TEXTURE_CUBE_MAP),pt.__version=dt.version,j.onUpdate&&j.onUpdate(j)}Z.__version=j.version}function G(Z,j,it,ht,dt,pt){let Ct=r.convert(it.format,it.colorSpace),wt=r.convert(it.type),It=T(it.internalFormat,Ct,wt,it.colorSpace),vt=n.get(j),ut=n.get(it);if(ut.__renderTarget=j,!vt.__hasExternalTextures){let Tt=Math.max(1,j.width>>pt),Lt=Math.max(1,j.height>>pt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,pt,It,Tt,Lt,j.depth,0,Ct,wt,null):e.texImage2D(dt,pt,It,Tt,Lt,0,Ct,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,ut.__webglTexture,0,lt(j)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,ut.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(Z,j,it){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),j.depthBuffer){let ht=j.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,pt=v(j.stencilBuffer,dt),Ct=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=lt(j);ot(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,pt,j.width,j.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,pt,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,pt,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Z)}else{let ht=j.textures;for(let dt=0;dt<ht.length;dt++){let pt=ht[dt],Ct=r.convert(pt.format,pt.colorSpace),wt=r.convert(pt.type),It=T(pt.internalFormat,Ct,wt,pt.colorSpace),vt=lt(j);it&&ot(j)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,It,j.width,j.height):ot(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,It,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,It,j.width,j.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(Z,j){if(j&&j.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(j.depthTexture);ht.__renderTarget=j,(!ht.__webglTexture||j.depthTexture.image.width!==j.width||j.depthTexture.image.height!==j.height)&&(j.depthTexture.image.width=j.width,j.depthTexture.image.height=j.height,j.depthTexture.needsUpdate=!0),k(j.depthTexture,0);let dt=ht.__webglTexture,pt=lt(j);if(j.depthTexture.format===Eo)ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(j.depthTexture.format===Do)ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function $(Z){let j=n.get(Z),it=Z.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==Z.depthTexture){let ht=Z.depthTexture;if(j.__depthDisposeCallback&&j.__depthDisposeCallback(),ht){let dt=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),j.__depthDisposeCallback=dt}j.__boundDepthTexture=ht}if(Z.depthTexture&&!j.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Y(j.__webglFramebuffer,Z)}else if(it){j.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer[ht]),j.__webglDepthbuffer[ht]===void 0)j.__webglDepthbuffer[ht]=i.createRenderbuffer(),X(j.__webglDepthbuffer[ht],Z,!1);else{let dt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=j.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=i.createRenderbuffer(),X(j.__webglDepthbuffer,Z,!1);else{let ht=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=j.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(Z,j,it){let ht=n.get(Z);j!==void 0&&G(ht.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&$(Z)}function N(Z){let j=Z.texture,it=n.get(Z),ht=n.get(j);Z.addEventListener("dispose",M);let dt=Z.textures,pt=Z.isWebGLCubeRenderTarget===!0,Ct=dt.length>1;if(Ct||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=j.version,a.memory.textures++),pt){it.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(j.mipmaps&&j.mipmaps.length>0){it.__webglFramebuffer[wt]=[];for(let It=0;It<j.mipmaps.length;It++)it.__webglFramebuffer[wt][It]=i.createFramebuffer()}else it.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(j.mipmaps&&j.mipmaps.length>0){it.__webglFramebuffer=[];for(let wt=0;wt<j.mipmaps.length;wt++)it.__webglFramebuffer[wt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let wt=0,It=dt.length;wt<It;wt++){let vt=n.get(dt[wt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Z.samples>0&&ot(Z)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let wt=0;wt<dt.length;wt++){let It=dt[wt];it.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[wt]);let vt=r.convert(It.format,It.colorSpace),ut=r.convert(It.type),Tt=T(It.internalFormat,vt,ut,It.colorSpace,Z.isXRRenderTarget===!0),Lt=lt(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Tt,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,it.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),X(it.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),F(i.TEXTURE_CUBE_MAP,j);for(let wt=0;wt<6;wt++)if(j.mipmaps&&j.mipmaps.length>0)for(let It=0;It<j.mipmaps.length;It++)G(it.__webglFramebuffer[wt][It],Z,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,It);else G(it.__webglFramebuffer[wt],Z,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);x(j)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let wt=0,It=dt.length;wt<It;wt++){let vt=dt[wt],ut=n.get(vt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),F(i.TEXTURE_2D,vt),G(it.__webglFramebuffer,Z,vt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),x(vt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(wt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ht.__webglTexture),F(wt,j),j.mipmaps&&j.mipmaps.length>0)for(let It=0;It<j.mipmaps.length;It++)G(it.__webglFramebuffer[It],Z,j,i.COLOR_ATTACHMENT0,wt,It);else G(it.__webglFramebuffer,Z,j,i.COLOR_ATTACHMENT0,wt,0);x(j)&&m(wt),e.unbindTexture()}Z.depthBuffer&&$(Z)}function Q(Z){let j=Z.textures;for(let it=0,ht=j.length;it<ht;it++){let dt=j[it];if(x(dt)){let pt=b(Z),Ct=n.get(dt).__webglTexture;e.bindTexture(pt,Ct),m(pt),e.unbindTexture()}}}let K=[],q=[];function tt(Z){if(Z.samples>0){if(ot(Z)===!1){let j=Z.textures,it=Z.width,ht=Z.height,dt=i.COLOR_BUFFER_BIT,pt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(Z),wt=j.length>1;if(wt)for(let It=0;It<j.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let It=0;It<j.length;It++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let vt=n.get(j[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,it,ht,0,0,it,ht,dt,i.NEAREST),l===!0&&(K.length=0,q.length=0,K.push(i.COLOR_ATTACHMENT0+It),Z.depthBuffer&&Z.resolveDepthBuffer===!1&&(K.push(pt),q.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let It=0;It<j.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let vt=n.get(j[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.resolveDepthBuffer===!1&&l){let j=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])}}}function lt(Z){return Math.min(s.maxSamples,Z.samples)}function ot(Z){let j=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function J(Z){let j=a.render.frame;h.get(Z)!==j&&(h.set(Z,j),Z.update())}function st(Z,j){let it=Z.colorSpace,ht=Z.format,dt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||it!==Ho&&it!==rr&&(Se.getTransfer(it)===Oe?(ht!==Fi||dt!==Fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),j}function rt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=y,this.resetTextureUnits=W,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=P,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ot}function Ig(i,t){function e(n,s=rr){let r,a=Se.getTransfer(s);if(n===Fs)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===H0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===B0)return i.BYTE;if(n===V0)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===es)return i.FLOAT;if(n===Fa)return i.HALF_FLOAT;if(n===G0)return i.ALPHA;if(n===W0)return i.RGB;if(n===Fi)return i.RGBA;if(n===X0)return i.LUMINANCE;if(n===q0)return i.LUMINANCE_ALPHA;if(n===Eo)return i.DEPTH_COMPONENT;if(n===Do)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===j0)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Nc||n===zc||n===Fc||n===Oc)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Q1||n===K1||n===tf||n===ef)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Q1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===K1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ef)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nf||n===sf||n===rf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nf||n===sf)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===of||n===af||n===cf||n===lf||n===ff||n===hf||n===uf||n===df||n===pf||n===mf||n===gf||n===xf||n===vf||n===yf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===of)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===af)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ff)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===df)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===bf||n===_f)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_f)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Y0||n===Mf||n===wf||n===Sf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bf=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:Dg,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends lr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=new Vf,x=e.getContextAttributes(),m=null,b=null,T=[],v=[],S=new ne,_=null,M=new Wn;M.viewport=new Le;let C=new Wn;C.viewport=new Le;let w=[M,C],E=new Bf,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let V=T[A];return V===void 0&&(V=new La,T[A]=V),V.getTargetRaySpace()},this.getControllerGrip=function(A){let V=T[A];return V===void 0&&(V=new La,T[A]=V),V.getGripSpace()},this.getHand=function(A){let V=T[A];return V===void 0&&(V=new La,T[A]=V),V.getHandSpace()};function y(A){let V=v.indexOf(A.inputSource);if(V===-1)return;let G=T[V];G!==void 0&&(G.update(A.inputSource,A.frame,c||a),G.dispatchEvent({type:A.type,data:A.inputSource}))}function I(){s.removeEventListener("select",y),s.removeEventListener("selectstart",y),s.removeEventListener("selectend",y),s.removeEventListener("squeeze",y),s.removeEventListener("squeezestart",y),s.removeEventListener("squeezeend",y),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",k);for(let A=0;A<T.length;A++){let V=v[A];V!==null&&(v[A]=null,T[A].disconnect(V))}L=null,W=null,g.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,b=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",y),s.addEventListener("selectstart",y),s.addEventListener("selectend",y),s.addEventListener("squeeze",y),s.addEventListener("squeezestart",y),s.addEventListener("squeezeend",y),s.addEventListener("end",I),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let V={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ii(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:Fs,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,G=null,X=null;x.depth&&(X=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=x.stencil?Do:Eo,G=x.stencil?Lo:ns);let Y={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ii(f.textureWidth,f.textureHeight,{format:Fi,type:Fs,depthTexture:new ur(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),D.setContext(s),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(A){for(let V=0;V<A.removed.length;V++){let G=A.removed[V],X=v.indexOf(G);X>=0&&(v[X]=null,T[X].disconnect(G))}for(let V=0;V<A.added.length;V++){let G=A.added[V],X=v.indexOf(G);if(X===-1){for(let $=0;$<T.length;$++)if($>=v.length){v.push(G),X=$;break}else if(v[$]===null){v[$]=G,X=$;break}if(X===-1)break}let Y=T[X];Y&&Y.connect(G)}}let z=new at,H=new at;function B(A,V,G){z.setFromMatrixPosition(V.matrixWorld),H.setFromMatrixPosition(G.matrixWorld);let X=z.distanceTo(H),Y=V.projectionMatrix.elements,$=G.projectionMatrix.elements,P=Y[14]/(Y[10]-1),N=Y[14]/(Y[10]+1),Q=(Y[9]+1)/Y[5],K=(Y[9]-1)/Y[5],q=(Y[8]-1)/Y[0],tt=($[8]+1)/$[0],lt=P*q,ot=P*tt,J=X/(-q+tt),st=J*-q;if(V.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(st),A.translateZ(J),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),Y[10]===-1)A.projectionMatrix.copy(V.projectionMatrix),A.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let rt=P+J,Z=N+J,j=lt-st,it=ot+(X-st),ht=Q*N/Z*rt,dt=K*N/Z*rt;A.projectionMatrix.makePerspective(j,it,ht,dt,rt,Z),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function U(A,V){V===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(V.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let V=A.near,G=A.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(G=g.depthFar)),E.near=C.near=M.near=V,E.far=C.far=M.far=G,(L!==E.near||W!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,W=E.far),M.layers.mask=A.layers.mask|2,C.layers.mask=A.layers.mask|4,E.layers.mask=M.layers.mask|C.layers.mask;let X=A.parent,Y=E.cameras;U(E,X);for(let $=0;$<Y.length;$++)U(Y[$],X);Y.length===2?B(E,M,C):E.projectionMatrix.copy(M.projectionMatrix),R(A,E,X)};function R(A,V,G){G===null?A.matrix.copy(V.matrixWorld):(A.matrix.copy(G.matrixWorld),A.matrix.invert(),A.matrix.multiply(V.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(V.projectionMatrix),A.projectionMatrixInverse.copy(V.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Ef*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let O=null;function F(A,V){if(h=V.getViewerPose(c||a),p=V,h!==null){let G=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let X=!1;G.length!==E.cameras.length&&(E.cameras.length=0,X=!0);for(let $=0;$<G.length;$++){let P=G[$],N=null;if(d!==null)N=d.getViewport(P);else{let K=u.getViewSubImage(f,P);N=K.viewport,$===0&&(t.setRenderTargetTextures(b,K.colorTexture,f.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(b))}let Q=w[$];Q===void 0&&(Q=new Wn,Q.layers.enable($),Q.viewport=new Le,w[$]=Q),Q.matrix.fromArray(P.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(P.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(N.x,N.y,N.width,N.height),$===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),X===!0&&E.cameras.push(Q)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let $=u.getDepthInformation(G[0]);$&&$.isValid&&$.texture&&g.init(t,$,s.renderState)}}for(let G=0;G<T.length;G++){let X=v[G],Y=T[G];X!==null&&Y!==void 0&&Y.update(X,V,c||a)}O&&O(A,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let D=new K0;D.setAnimationLoop(F),this.setAnimationLoop=function(A){O=A},this.dispose=function(){}}},zr=new ln,kg=new ve;function Ng(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Q0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,T,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,b,T):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Xn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Xn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),T=b.envMap,v=b.envMapRotation;T&&(x.envMap.value=T,zr.copy(v),zr.x*=-1,zr.y*=-1,zr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),x.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(zr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=T*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let v=T.program;n.uniformBlockBinding(b,v)}function c(b,T){let v=s[b.id];v===void 0&&(p(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",x));let S=T.program;n.updateUBOMapping(b,S);let _=t.render.frame;r[b.id]!==_&&(f(b),r[b.id]=_)}function h(b){let T=u();b.__bindingPointIndex=T;let v=i.createBuffer(),S=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=s[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,M=v.length;_<M;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let w=0,E=C.length;w<E;w++){let L=C[w];if(d(L,_,w,S)===!0){let W=L.__offset,y=Array.isArray(L.value)?L.value:[L.value],I=0;for(let k=0;k<y.length;k++){let z=y[k],H=g(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,W+I,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,T,v,S){let _=b.value,M=T+"_"+v;if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:S[M]=_.clone(),!0;{let C=S[M];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return S[M]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function p(b){let T=b.uniforms,v=0,S=16;for(let M=0,C=T.length;M<C;M++){let w=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,L=w.length;E<L;E++){let W=w[E],y=Array.isArray(W.value)?W.value:[W.value];for(let I=0,k=y.length;I<k;I++){let z=y[I],H=g(z),B=v%S,U=B%H.boundary,R=B+U;v+=U,R!==0&&S-R<H.storage&&(v+=S-R),W.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=H.storage}}}let _=v%S;return _>0&&(v+=S-_),b.__size=v,b.__cache={},this}function g(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function x(b){let T=b.target;T.removeEventListener("dispose",x);let v=a.indexOf(T.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var $c=class{constructor(t={}){let{canvas:e=Vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=ar,this.toneMappingExposure=1;let v=this,S=!1,_=0,M=0,C=null,w=-1,E=null,L=new Le,W=new Le,y=null,I=new St(0),k=0,z=e.width,H=e.height,B=1,U=null,R=null,O=new Le(0,0,z,H),F=new Le(0,0,z,H),D=!1,A=new Ua,V=!1,G=!1,X=new ve,Y=new ve,$=new at,P=new Le,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function K(){return C===null?B:1}let q=n;function tt(nt,gt){return e.getContext(nt,gt)}try{let nt={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),q===null){let gt="webgl2";if(q=tt(gt,nt),q===null)throw tt(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(nt){throw console.error("THREE.WebGLRenderer: "+nt.message),nt}let lt,ot,J,st,rt,Z,j,it,ht,dt,pt,Ct,wt,It,vt,ut,Tt,Lt,kt,Dt,Nt,bt,Pt,ft;function At(){lt=new K4(q),lt.init(),bt=new Ig(q,lt),ot=new j4(q,lt,t,bt),J=new Cg(q,lt),ot.reverseDepthBuffer&&f&&J.buffers.depth.setReversed(!0),st=new n5(q),rt=new mg,Z=new Pg(q,lt,J,rt,ot,bt,st),j=new Z4(v),it=new Q4(v),ht=new l3(q),Pt=new X4(q,ht),dt=new t5(q,ht,st,Pt),pt=new s5(q,dt,ht,st),kt=new i5(q,ot,Z),ut=new Y4(rt),Ct=new pg(v,j,it,lt,ot,Pt,ut),wt=new Ng(v,rt),It=new xg,vt=new wg(lt),Lt=new W4(v,j,it,J,pt,d,l),Tt=new Eg(v,pt,ot),ft=new zg(q,st,ot,J),Dt=new q4(q,lt,st),Nt=new e5(q,lt,st),st.programs=Ct.programs,v.capabilities=ot,v.extensions=lt,v.properties=rt,v.renderLists=It,v.shadowMap=Tt,v.state=J,v.info=st}At();let et=new Hf(v,q);this.xr=et,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let nt=lt.get("WEBGL_lose_context");nt&&nt.loseContext()},this.forceContextRestore=function(){let nt=lt.get("WEBGL_lose_context");nt&&nt.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(nt){nt!==void 0&&(B=nt,this.setSize(z,H,!1))},this.getSize=function(nt){return nt.set(z,H)},this.setSize=function(nt,gt,_t=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=nt,H=gt,e.width=Math.floor(nt*B),e.height=Math.floor(gt*B),_t===!0&&(e.style.width=nt+"px",e.style.height=gt+"px"),this.setViewport(0,0,nt,gt)},this.getDrawingBufferSize=function(nt){return nt.set(z*B,H*B).floor()},this.setDrawingBufferSize=function(nt,gt,_t){z=nt,H=gt,B=_t,e.width=Math.floor(nt*_t),e.height=Math.floor(gt*_t),this.setViewport(0,0,nt,gt)},this.getCurrentViewport=function(nt){return nt.copy(L)},this.getViewport=function(nt){return nt.copy(O)},this.setViewport=function(nt,gt,_t,Mt){nt.isVector4?O.set(nt.x,nt.y,nt.z,nt.w):O.set(nt,gt,_t,Mt),J.viewport(L.copy(O).multiplyScalar(B).round())},this.getScissor=function(nt){return nt.copy(F)},this.setScissor=function(nt,gt,_t,Mt){nt.isVector4?F.set(nt.x,nt.y,nt.z,nt.w):F.set(nt,gt,_t,Mt),J.scissor(W.copy(F).multiplyScalar(B).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(nt){J.setScissorTest(D=nt)},this.setOpaqueSort=function(nt){U=nt},this.setTransparentSort=function(nt){R=nt},this.getClearColor=function(nt){return nt.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(nt=!0,gt=!0,_t=!0){let Mt=0;if(nt){let xt=!1;if(C!==null){let Ot=C.texture.format;xt=Ot===dh||Ot===uh||Ot===hh}if(xt){let Ot=C.texture.type,Ht=Ot===Fs||Ot===ns||Ot===Da||Ot===Lo||Ot===ch||Ot===lh,jt=Lt.getClearColor(),Yt=Lt.getClearAlpha(),re=jt.r,he=jt.g,Zt=jt.b;Ht?(p[0]=re,p[1]=he,p[2]=Zt,p[3]=Yt,q.clearBufferuiv(q.COLOR,0,p)):(g[0]=re,g[1]=he,g[2]=Zt,g[3]=Yt,q.clearBufferiv(q.COLOR,0,g))}else Mt|=q.COLOR_BUFFER_BIT}gt&&(Mt|=q.DEPTH_BUFFER_BIT),_t&&(Mt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),It.dispose(),vt.dispose(),rt.dispose(),j.dispose(),it.dispose(),pt.dispose(),Pt.dispose(),ft.dispose(),Ct.dispose(),et.dispose(),et.removeEventListener("sessionstart",fe),et.removeEventListener("sessionend",ti),ei.stop()};function ct(nt){nt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let nt=st.autoReset,gt=Tt.enabled,_t=Tt.autoUpdate,Mt=Tt.needsUpdate,xt=Tt.type;At(),st.autoReset=nt,Tt.enabled=gt,Tt.autoUpdate=_t,Tt.needsUpdate=Mt,Tt.type=xt}function yt(nt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",nt.statusMessage)}function Et(nt){let gt=nt.target;gt.removeEventListener("dispose",Et),Ft(gt)}function Ft(nt){Gt(nt),rt.remove(nt)}function Gt(nt){let gt=rt.get(nt).programs;gt!==void 0&&(gt.forEach(function(_t){Ct.releaseProgram(_t)}),nt.isShaderMaterial&&Ct.releaseShaderCache(nt))}this.renderBufferDirect=function(nt,gt,_t,Mt,xt,Ot){gt===null&&(gt=N);let Ht=xt.isMesh&&xt.matrixWorld.determinant()<0,jt=J2(nt,gt,_t,Mt,xt);J.setMaterial(Mt,Ht);let Yt=_t.index,re=1;if(Mt.wireframe===!0){if(Yt=dt.getWireframeAttribute(_t),Yt===void 0)return;re=2}let he=_t.drawRange,Zt=_t.attributes.position,Ae=he.start*re,Xe=(he.start+he.count)*re;Ot!==null&&(Ae=Math.max(Ae,Ot.start*re),Xe=Math.min(Xe,(Ot.start+Ot.count)*re)),Yt!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Yt.count)):Zt!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Zt.count));let Ze=Xe-Ae;if(Ze<0||Ze===1/0)return;Pt.setup(xt,Mt,jt,_t,Yt);let ui,Ue=Dt;if(Yt!==null&&(ui=ht.get(Yt),Ue=Nt,Ue.setIndex(ui)),xt.isMesh)Mt.wireframe===!0?(J.setLineWidth(Mt.wireframeLinewidth*K()),Ue.setMode(q.LINES)):Ue.setMode(q.TRIANGLES);else if(xt.isLine){let Jt=Mt.linewidth;Jt===void 0&&(Jt=1),J.setLineWidth(Jt*K()),xt.isLineSegments?Ue.setMode(q.LINES):xt.isLineLoop?Ue.setMode(q.LINE_LOOP):Ue.setMode(q.LINE_STRIP)}else xt.isPoints?Ue.setMode(q.POINTS):xt.isSprite&&Ue.setMode(q.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)Ue.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Jt=xt._multiDrawStarts,Cs=xt._multiDrawCounts,ke=xt._multiDrawCount,$i=Yt?ht.get(Yt).bytesPerElement:1,ao=rt.get(Mt).currentProgram.getUniforms();for(let Ei=0;Ei<ke;Ei++)ao.setValue(q,"_gl_DrawID",Ei),Ue.render(Jt[Ei]/$i,Cs[Ei])}else if(xt.isInstancedMesh)Ue.renderInstances(Ae,Ze,xt.count);else if(_t.isInstancedBufferGeometry){let Jt=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Cs=Math.min(_t.instanceCount,Jt);Ue.renderInstances(Ae,Ze,Cs)}else Ue.render(Ae,Ze)};function Ut(nt,gt,_t){nt.transparent===!0&&nt.side===en&&nt.forceSinglePass===!1?(nt.side=Xn,nt.needsUpdate=!0,oc(nt,gt,_t),nt.side=cr,nt.needsUpdate=!0,oc(nt,gt,_t),nt.side=en):oc(nt,gt,_t)}this.compile=function(nt,gt,_t=null){_t===null&&(_t=nt),m=vt.get(_t),m.init(gt),T.push(m),_t.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(m.pushLight(xt),xt.castShadow&&m.pushShadow(xt))}),nt!==_t&&nt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(m.pushLight(xt),xt.castShadow&&m.pushShadow(xt))}),m.setupLights();let Mt=new Set;return nt.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Ot=xt.material;if(Ot)if(Array.isArray(Ot))for(let Ht=0;Ht<Ot.length;Ht++){let jt=Ot[Ht];Ut(jt,_t,xt),Mt.add(jt)}else Ut(Ot,_t,xt),Mt.add(Ot)}),T.pop(),m=null,Mt},this.compileAsync=function(nt,gt,_t=null){let Mt=this.compile(nt,gt,_t);return new Promise(xt=>{function Ot(){if(Mt.forEach(function(Ht){rt.get(Ht).currentProgram.isReady()&&Mt.delete(Ht)}),Mt.size===0){xt(nt);return}setTimeout(Ot,10)}lt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let qt=null;function Wt(nt){qt&&qt(nt)}function fe(){ei.stop()}function ti(){ei.start()}let ei=new K0;ei.setAnimationLoop(Wt),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(nt){qt=nt,et.setAnimationLoop(nt),nt===null?ei.stop():ei.start()},et.addEventListener("sessionstart",fe),et.addEventListener("sessionend",ti),this.render=function(nt,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(gt),gt=et.getCamera()),nt.isScene===!0&&nt.onBeforeRender(v,nt,gt,C),m=vt.get(nt,T.length),m.init(gt),T.push(m),Y.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),A.setFromProjectionMatrix(Y),G=this.localClippingEnabled,V=ut.init(this.clippingPlanes,G),x=It.get(nt,b.length),x.init(),b.push(x),et.enabled===!0&&et.isPresenting===!0){let Ot=v.xr.getDepthSensingMesh();Ot!==null&&Js(Ot,gt,-1/0,v.sortObjects)}Js(nt,gt,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(U,R),Q=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Q&&Lt.addToRenderList(x,nt),this.info.render.frame++,V===!0&&ut.beginShadows();let _t=m.state.shadowsArray;Tt.render(_t,nt,gt),V===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let Mt=x.opaque,xt=x.transmissive;if(m.setupLights(),gt.isArrayCamera){let Ot=gt.cameras;if(xt.length>0)for(let Ht=0,jt=Ot.length;Ht<jt;Ht++){let Yt=Ot[Ht];Ee(Mt,xt,nt,Yt)}Q&&Lt.render(nt);for(let Ht=0,jt=Ot.length;Ht<jt;Ht++){let Yt=Ot[Ht];oo(x,nt,Yt,Yt.viewport)}}else xt.length>0&&Ee(Mt,xt,nt,gt),Q&&Lt.render(nt),oo(x,nt,gt);C!==null&&(Z.updateMultisampleRenderTarget(C),Z.updateRenderTargetMipmap(C)),nt.isScene===!0&&nt.onAfterRender(v,nt,gt),Pt.resetDefaultState(),w=-1,E=null,T.pop(),T.length>0?(m=T[T.length-1],V===!0&&ut.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Js(nt,gt,_t,Mt){if(nt.visible===!1)return;if(nt.layers.test(gt.layers)){if(nt.isGroup)_t=nt.renderOrder;else if(nt.isLOD)nt.autoUpdate===!0&&nt.update(gt);else if(nt.isLight)m.pushLight(nt),nt.castShadow&&m.pushShadow(nt);else if(nt.isSprite){if(!nt.frustumCulled||A.intersectsSprite(nt)){Mt&&P.setFromMatrixPosition(nt.matrixWorld).applyMatrix4(Y);let Ht=pt.update(nt),jt=nt.material;jt.visible&&x.push(nt,Ht,jt,_t,P.z,null)}}else if((nt.isMesh||nt.isLine||nt.isPoints)&&(!nt.frustumCulled||A.intersectsObject(nt))){let Ht=pt.update(nt),jt=nt.material;if(Mt&&(nt.boundingSphere!==void 0?(nt.boundingSphere===null&&nt.computeBoundingSphere(),P.copy(nt.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),P.copy(Ht.boundingSphere.center)),P.applyMatrix4(nt.matrixWorld).applyMatrix4(Y)),Array.isArray(jt)){let Yt=Ht.groups;for(let re=0,he=Yt.length;re<he;re++){let Zt=Yt[re],Ae=jt[Zt.materialIndex];Ae&&Ae.visible&&x.push(nt,Ht,Ae,_t,P.z,Zt)}}else jt.visible&&x.push(nt,Ht,jt,_t,P.z,null)}}let Ot=nt.children;for(let Ht=0,jt=Ot.length;Ht<jt;Ht++)Js(Ot[Ht],gt,_t,Mt)}function oo(nt,gt,_t,Mt){let xt=nt.opaque,Ot=nt.transmissive,Ht=nt.transparent;m.setupLightsView(_t),V===!0&&ut.setGlobalState(v.clippingPlanes,_t),Mt&&J.viewport(L.copy(Mt)),xt.length>0&&Fe(xt,gt,_t),Ot.length>0&&Fe(Ot,gt,_t),Ht.length>0&&Fe(Ht,gt,_t),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ee(nt,gt,_t,Mt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Mt.id]===void 0&&(m.state.transmissionRenderTarget[Mt.id]=new Ii(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Fa:Fs,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let Ot=m.state.transmissionRenderTarget[Mt.id],Ht=Mt.viewport||L;Ot.setSize(Ht.z,Ht.w);let jt=v.getRenderTarget();v.setRenderTarget(Ot),v.getClearColor(I),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Q&&Lt.render(_t);let Yt=v.toneMapping;v.toneMapping=ar;let re=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),m.setupLightsView(Mt),V===!0&&ut.setGlobalState(v.clippingPlanes,Mt),Fe(nt,_t,Mt),Z.updateMultisampleRenderTarget(Ot),Z.updateRenderTargetMipmap(Ot),lt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Zt=0,Ae=gt.length;Zt<Ae;Zt++){let Xe=gt[Zt],Ze=Xe.object,ui=Xe.geometry,Ue=Xe.material,Jt=Xe.group;if(Ue.side===en&&Ze.layers.test(Mt.layers)){let Cs=Ue.side;Ue.side=Xn,Ue.needsUpdate=!0,hi(Ze,_t,Mt,ui,Ue,Jt),Ue.side=Cs,Ue.needsUpdate=!0,he=!0}}he===!0&&(Z.updateMultisampleRenderTarget(Ot),Z.updateRenderTargetMipmap(Ot))}v.setRenderTarget(jt),v.setClearColor(I,k),re!==void 0&&(Mt.viewport=re),v.toneMapping=Yt}function Fe(nt,gt,_t){let Mt=gt.isScene===!0?gt.overrideMaterial:null;for(let xt=0,Ot=nt.length;xt<Ot;xt++){let Ht=nt[xt],jt=Ht.object,Yt=Ht.geometry,re=Mt===null?Ht.material:Mt,he=Ht.group;jt.layers.test(_t.layers)&&hi(jt,gt,_t,Yt,re,he)}}function hi(nt,gt,_t,Mt,xt,Ot){nt.onBeforeRender(v,gt,_t,Mt,xt,Ot),nt.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,nt.matrixWorld),nt.normalMatrix.getNormalMatrix(nt.modelViewMatrix),xt.onBeforeRender(v,gt,_t,Mt,nt,Ot),xt.transparent===!0&&xt.side===en&&xt.forceSinglePass===!1?(xt.side=Xn,xt.needsUpdate=!0,v.renderBufferDirect(_t,gt,Mt,xt,nt,Ot),xt.side=cr,xt.needsUpdate=!0,v.renderBufferDirect(_t,gt,Mt,xt,nt,Ot),xt.side=en):v.renderBufferDirect(_t,gt,Mt,xt,nt,Ot),nt.onAfterRender(v,gt,_t,Mt,xt,Ot)}function oc(nt,gt,_t){gt.isScene!==!0&&(gt=N);let Mt=rt.get(nt),xt=m.state.lights,Ot=m.state.shadowsArray,Ht=xt.state.version,jt=Ct.getParameters(nt,xt.state,Ot,gt,_t),Yt=Ct.getProgramCacheKey(jt),re=Mt.programs;Mt.environment=nt.isMeshStandardMaterial?gt.environment:null,Mt.fog=gt.fog,Mt.envMap=(nt.isMeshStandardMaterial?it:j).get(nt.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&nt.envMap===null?gt.environmentRotation:nt.envMapRotation,re===void 0&&(nt.addEventListener("dispose",Et),re=new Map,Mt.programs=re);let he=re.get(Yt);if(he!==void 0){if(Mt.currentProgram===he&&Mt.lightsStateVersion===Ht)return yu(nt,jt),he}else jt.uniforms=Ct.getUniforms(nt),nt.onBeforeCompile(jt,v),he=Ct.acquireProgram(jt,Yt),re.set(Yt,he),Mt.uniforms=jt.uniforms;let Zt=Mt.uniforms;return(!nt.isShaderMaterial&&!nt.isRawShaderMaterial||nt.clipping===!0)&&(Zt.clippingPlanes=ut.uniform),yu(nt,jt),Mt.needsLights=Q2(nt),Mt.lightsStateVersion=Ht,Mt.needsLights&&(Zt.ambientLightColor.value=xt.state.ambient,Zt.lightProbe.value=xt.state.probe,Zt.directionalLights.value=xt.state.directional,Zt.directionalLightShadows.value=xt.state.directionalShadow,Zt.spotLights.value=xt.state.spot,Zt.spotLightShadows.value=xt.state.spotShadow,Zt.rectAreaLights.value=xt.state.rectArea,Zt.ltc_1.value=xt.state.rectAreaLTC1,Zt.ltc_2.value=xt.state.rectAreaLTC2,Zt.pointLights.value=xt.state.point,Zt.pointLightShadows.value=xt.state.pointShadow,Zt.hemisphereLights.value=xt.state.hemi,Zt.directionalShadowMap.value=xt.state.directionalShadowMap,Zt.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,Zt.spotShadowMap.value=xt.state.spotShadowMap,Zt.spotLightMatrix.value=xt.state.spotLightMatrix,Zt.spotLightMap.value=xt.state.spotLightMap,Zt.pointShadowMap.value=xt.state.pointShadowMap,Zt.pointShadowMatrix.value=xt.state.pointShadowMatrix),Mt.currentProgram=he,Mt.uniformsList=null,he}function vu(nt){if(nt.uniformsList===null){let gt=nt.currentProgram.getUniforms();nt.uniformsList=Co.seqWithValue(gt.seq,nt.uniforms)}return nt.uniformsList}function yu(nt,gt){let _t=rt.get(nt);_t.outputColorSpace=gt.outputColorSpace,_t.batching=gt.batching,_t.batchingColor=gt.batchingColor,_t.instancing=gt.instancing,_t.instancingColor=gt.instancingColor,_t.instancingMorph=gt.instancingMorph,_t.skinning=gt.skinning,_t.morphTargets=gt.morphTargets,_t.morphNormals=gt.morphNormals,_t.morphColors=gt.morphColors,_t.morphTargetsCount=gt.morphTargetsCount,_t.numClippingPlanes=gt.numClippingPlanes,_t.numIntersection=gt.numClipIntersection,_t.vertexAlphas=gt.vertexAlphas,_t.vertexTangents=gt.vertexTangents,_t.toneMapping=gt.toneMapping}function J2(nt,gt,_t,Mt,xt){gt.isScene!==!0&&(gt=N),Z.resetTextureUnits();let Ot=gt.fog,Ht=Mt.isMeshStandardMaterial?gt.environment:null,jt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ho,Yt=(Mt.isMeshStandardMaterial?it:j).get(Mt.envMap||Ht),re=Mt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,he=!!_t.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Zt=!!_t.morphAttributes.position,Ae=!!_t.morphAttributes.normal,Xe=!!_t.morphAttributes.color,Ze=ar;Mt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ze=v.toneMapping);let ui=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Ue=ui!==void 0?ui.length:0,Jt=rt.get(Mt),Cs=m.state.lights;if(V===!0&&(G===!0||nt!==E)){let Ni=nt===E&&Mt.id===w;ut.setState(Mt,nt,Ni)}let ke=!1;Mt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Cs.state.version||Jt.outputColorSpace!==jt||xt.isBatchedMesh&&Jt.batching===!1||!xt.isBatchedMesh&&Jt.batching===!0||xt.isBatchedMesh&&Jt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Jt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Jt.instancing===!1||!xt.isInstancedMesh&&Jt.instancing===!0||xt.isSkinnedMesh&&Jt.skinning===!1||!xt.isSkinnedMesh&&Jt.skinning===!0||xt.isInstancedMesh&&Jt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Jt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Jt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Jt.instancingMorph===!1&&xt.morphTexture!==null||Jt.envMap!==Yt||Mt.fog===!0&&Jt.fog!==Ot||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==ut.numPlanes||Jt.numIntersection!==ut.numIntersection)||Jt.vertexAlphas!==re||Jt.vertexTangents!==he||Jt.morphTargets!==Zt||Jt.morphNormals!==Ae||Jt.morphColors!==Xe||Jt.toneMapping!==Ze||Jt.morphTargetsCount!==Ue)&&(ke=!0):(ke=!0,Jt.__version=Mt.version);let $i=Jt.currentProgram;ke===!0&&($i=oc(Mt,gt,xt));let ao=!1,Ei=!1,ya=!1,Je=$i.getUniforms(),ms=Jt.uniforms;if(J.useProgram($i.program)&&(ao=!0,Ei=!0,ya=!0),Mt.id!==w&&(w=Mt.id,Ei=!0),ao||E!==nt){J.buffers.depth.getReversed()?(X.copy(nt.projectionMatrix),Gp(X),Wp(X),Je.setValue(q,"projectionMatrix",X)):Je.setValue(q,"projectionMatrix",nt.projectionMatrix),Je.setValue(q,"viewMatrix",nt.matrixWorldInverse);let $s=Je.map.cameraPosition;$s!==void 0&&$s.setValue(q,$.setFromMatrixPosition(nt.matrixWorld)),ot.logarithmicDepthBuffer&&Je.setValue(q,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Je.setValue(q,"isOrthographic",nt.isOrthographicCamera===!0),E!==nt&&(E=nt,Ei=!0,ya=!0)}if(xt.isSkinnedMesh){Je.setOptional(q,xt,"bindMatrix"),Je.setOptional(q,xt,"bindMatrixInverse");let Ni=xt.skeleton;Ni&&(Ni.boneTexture===null&&Ni.computeBoneTexture(),Je.setValue(q,"boneTexture",Ni.boneTexture,Z))}xt.isBatchedMesh&&(Je.setOptional(q,xt,"batchingTexture"),Je.setValue(q,"batchingTexture",xt._matricesTexture,Z),Je.setOptional(q,xt,"batchingIdTexture"),Je.setValue(q,"batchingIdTexture",xt._indirectTexture,Z),Je.setOptional(q,xt,"batchingColorTexture"),xt._colorsTexture!==null&&Je.setValue(q,"batchingColorTexture",xt._colorsTexture,Z));let ba=_t.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&kt.update(xt,_t,$i),(Ei||Jt.receiveShadow!==xt.receiveShadow)&&(Jt.receiveShadow=xt.receiveShadow,Je.setValue(q,"receiveShadow",xt.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(ms.envMap.value=Yt,ms.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&gt.environment!==null&&(ms.envMapIntensity.value=gt.environmentIntensity),Ei&&(Je.setValue(q,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&$2(ms,ya),Ot&&Mt.fog===!0&&wt.refreshFogUniforms(ms,Ot),wt.refreshMaterialUniforms(ms,Mt,B,H,m.state.transmissionRenderTarget[nt.id]),Co.upload(q,vu(Jt),ms,Z)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Co.upload(q,vu(Jt),ms,Z),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Je.setValue(q,"center",xt.center),Je.setValue(q,"modelViewMatrix",xt.modelViewMatrix),Je.setValue(q,"normalMatrix",xt.normalMatrix),Je.setValue(q,"modelMatrix",xt.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){let Ni=Mt.uniformsGroups;for(let $s=0,Qs=Ni.length;$s<Qs;$s++){let bu=Ni[$s];ft.update(bu,$i),ft.bind(bu,$i)}}return $i}function $2(nt,gt){nt.ambientLightColor.needsUpdate=gt,nt.lightProbe.needsUpdate=gt,nt.directionalLights.needsUpdate=gt,nt.directionalLightShadows.needsUpdate=gt,nt.pointLights.needsUpdate=gt,nt.pointLightShadows.needsUpdate=gt,nt.spotLights.needsUpdate=gt,nt.spotLightShadows.needsUpdate=gt,nt.rectAreaLights.needsUpdate=gt,nt.hemisphereLights.needsUpdate=gt}function Q2(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(nt,gt,_t){rt.get(nt.texture).__webglTexture=gt,rt.get(nt.depthTexture).__webglTexture=_t;let Mt=rt.get(nt);Mt.__hasExternalTextures=!0,Mt.__autoAllocateDepthBuffer=_t===void 0,Mt.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(nt,gt){let _t=rt.get(nt);_t.__webglFramebuffer=gt,_t.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(nt,gt=0,_t=0){C=nt,_=gt,M=_t;let Mt=!0,xt=null,Ot=!1,Ht=!1;if(nt){let Yt=rt.get(nt);if(Yt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(q.FRAMEBUFFER,null),Mt=!1;else if(Yt.__webglFramebuffer===void 0)Z.setupRenderTarget(nt);else if(Yt.__hasExternalTextures)Z.rebindTextures(nt,rt.get(nt.texture).__webglTexture,rt.get(nt.depthTexture).__webglTexture);else if(nt.depthBuffer){let Zt=nt.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&rt.has(Zt)&&(nt.width!==Zt.image.width||nt.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(nt)}}let re=nt.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ht=!0);let he=rt.get(nt).__webglFramebuffer;nt.isWebGLCubeRenderTarget?(Array.isArray(he[gt])?xt=he[gt][_t]:xt=he[gt],Ot=!0):nt.samples>0&&Z.useMultisampledRTT(nt)===!1?xt=rt.get(nt).__webglMultisampledFramebuffer:Array.isArray(he)?xt=he[_t]:xt=he,L.copy(nt.viewport),W.copy(nt.scissor),y=nt.scissorTest}else L.copy(O).multiplyScalar(B).floor(),W.copy(F).multiplyScalar(B).floor(),y=D;if(J.bindFramebuffer(q.FRAMEBUFFER,xt)&&Mt&&J.drawBuffers(nt,xt),J.viewport(L),J.scissor(W),J.setScissorTest(y),Ot){let Yt=rt.get(nt.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt.__webglTexture,_t)}else if(Ht){let Yt=rt.get(nt.texture),re=gt||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Yt.__webglTexture,_t||0,re)}w=-1},this.readRenderTargetPixels=function(nt,gt,_t,Mt,xt,Ot,Ht){if(!(nt&&nt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=rt.get(nt).__webglFramebuffer;if(nt.isWebGLCubeRenderTarget&&Ht!==void 0&&(jt=jt[Ht]),jt){J.bindFramebuffer(q.FRAMEBUFFER,jt);try{let Yt=nt.texture,re=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=nt.width-Mt&&_t>=0&&_t<=nt.height-xt&&q.readPixels(gt,_t,Mt,xt,bt.convert(re),bt.convert(he),Ot)}finally{let Yt=C!==null?rt.get(C).__webglFramebuffer:null;J.bindFramebuffer(q.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(nt,gt,_t,Mt,xt,Ot,Ht){if(!(nt&&nt.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=rt.get(nt).__webglFramebuffer;if(nt.isWebGLCubeRenderTarget&&Ht!==void 0&&(jt=jt[Ht]),jt){let Yt=nt.texture,re=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(gt>=0&&gt<=nt.width-Mt&&_t>=0&&_t<=nt.height-xt){J.bindFramebuffer(q.FRAMEBUFFER,jt);let Zt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Zt),q.bufferData(q.PIXEL_PACK_BUFFER,Ot.byteLength,q.STREAM_READ),q.readPixels(gt,_t,Mt,xt,bt.convert(re),bt.convert(he),0);let Ae=C!==null?rt.get(C).__webglFramebuffer:null;J.bindFramebuffer(q.FRAMEBUFFER,Ae);let Xe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Hp(q,Xe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Zt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ot),q.deleteBuffer(Zt),q.deleteSync(Xe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(nt,gt=null,_t=0){nt.isTexture!==!0&&(Pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),gt=arguments[0]||null,nt=arguments[1]);let Mt=Math.pow(2,-_t),xt=Math.floor(nt.image.width*Mt),Ot=Math.floor(nt.image.height*Mt),Ht=gt!==null?gt.x:0,jt=gt!==null?gt.y:0;Z.setTexture2D(nt,0),q.copyTexSubImage2D(q.TEXTURE_2D,_t,0,0,Ht,jt,xt,Ot),J.unbindTexture()},this.copyTextureToTexture=function(nt,gt,_t=null,Mt=null,xt=0){nt.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture function signature has changed."),Mt=arguments[0]||null,nt=arguments[1],gt=arguments[2],xt=arguments[3]||0,_t=null);let Ot,Ht,jt,Yt,re,he,Zt,Ae,Xe,Ze=nt.isCompressedTexture?nt.mipmaps[xt]:nt.image;_t!==null?(Ot=_t.max.x-_t.min.x,Ht=_t.max.y-_t.min.y,jt=_t.isBox3?_t.max.z-_t.min.z:1,Yt=_t.min.x,re=_t.min.y,he=_t.isBox3?_t.min.z:0):(Ot=Ze.width,Ht=Ze.height,jt=Ze.depth||1,Yt=0,re=0,he=0),Mt!==null?(Zt=Mt.x,Ae=Mt.y,Xe=Mt.z):(Zt=0,Ae=0,Xe=0);let ui=bt.convert(gt.format),Ue=bt.convert(gt.type),Jt;gt.isData3DTexture?(Z.setTexture3D(gt,0),Jt=q.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(Z.setTexture2DArray(gt,0),Jt=q.TEXTURE_2D_ARRAY):(Z.setTexture2D(gt,0),Jt=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,gt.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,gt.unpackAlignment);let Cs=q.getParameter(q.UNPACK_ROW_LENGTH),ke=q.getParameter(q.UNPACK_IMAGE_HEIGHT),$i=q.getParameter(q.UNPACK_SKIP_PIXELS),ao=q.getParameter(q.UNPACK_SKIP_ROWS),Ei=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ze.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ze.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Yt),q.pixelStorei(q.UNPACK_SKIP_ROWS,re),q.pixelStorei(q.UNPACK_SKIP_IMAGES,he);let ya=nt.isDataArrayTexture||nt.isData3DTexture,Je=gt.isDataArrayTexture||gt.isData3DTexture;if(nt.isRenderTargetTexture||nt.isDepthTexture){let ms=rt.get(nt),ba=rt.get(gt),Ni=rt.get(ms.__renderTarget),$s=rt.get(ba.__renderTarget);J.bindFramebuffer(q.READ_FRAMEBUFFER,Ni.__webglFramebuffer),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let Qs=0;Qs<jt;Qs++)ya&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rt.get(nt).__webglTexture,xt,he+Qs),nt.isDepthTexture?(Je&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rt.get(gt).__webglTexture,xt,Xe+Qs),q.blitFramebuffer(Yt,re,Ot,Ht,Zt,Ae,Ot,Ht,q.DEPTH_BUFFER_BIT,q.NEAREST)):Je?q.copyTexSubImage3D(Jt,xt,Zt,Ae,Xe+Qs,Yt,re,Ot,Ht):q.copyTexSubImage2D(Jt,xt,Zt,Ae,Xe+Qs,Yt,re,Ot,Ht);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Je?nt.isDataTexture||nt.isData3DTexture?q.texSubImage3D(Jt,xt,Zt,Ae,Xe,Ot,Ht,jt,ui,Ue,Ze.data):gt.isCompressedArrayTexture?q.compressedTexSubImage3D(Jt,xt,Zt,Ae,Xe,Ot,Ht,jt,ui,Ze.data):q.texSubImage3D(Jt,xt,Zt,Ae,Xe,Ot,Ht,jt,ui,Ue,Ze):nt.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,xt,Zt,Ae,Ot,Ht,ui,Ue,Ze.data):nt.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,xt,Zt,Ae,Ze.width,Ze.height,ui,Ze.data):q.texSubImage2D(q.TEXTURE_2D,xt,Zt,Ae,Ot,Ht,ui,Ue,Ze);q.pixelStorei(q.UNPACK_ROW_LENGTH,Cs),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ke),q.pixelStorei(q.UNPACK_SKIP_PIXELS,$i),q.pixelStorei(q.UNPACK_SKIP_ROWS,ao),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ei),xt===0&&gt.generateMipmaps&&q.generateMipmap(Jt),J.unbindTexture()},this.copyTextureToTexture3D=function(nt,gt,_t=null,Mt=null,xt=0){return nt.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_t=arguments[0]||null,Mt=arguments[1]||null,nt=arguments[2],gt=arguments[3],xt=arguments[4]||0),Pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(nt,gt,_t,Mt,xt)},this.initRenderTarget=function(nt){rt.get(nt).__webglFramebuffer===void 0&&Z.setupRenderTarget(nt)},this.initTexture=function(nt){nt.isCubeTexture?Z.setTextureCube(nt,0):nt.isData3DTexture?Z.setTexture3D(nt,0):nt.isDataArrayTexture||nt.isCompressedArrayTexture?Z.setTexture2DArray(nt,0):Z.setTexture2D(nt,0),J.unbindTexture()},this.resetState=function(){_=0,M=0,C=null,J.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}},Qc=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var dr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cc=new at,_0=new at,Kc=class extends hn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Cc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Cc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Cc.setFromMatrixPosition(t.matrixWorld),_0.setFromMatrixPosition(this.matrixWorld);let n=Cc.distanceTo(_0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},M0=new at,w0=new Le,S0=new Le,Fg=new at,T0=new ve,Rc=new at,k1=new is,E0=new ve,N1=new ko,zo=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new is),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rc),this.boundingSphere.expandByPoint(Rc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),k1.copy(this.boundingSphere),k1.applyMatrix4(s),t.ray.intersectsSphere(k1)!==!1&&(E0.copy(s).invert(),N1.copy(t.ray).applyMatrix4(E0),!(this.boundingBox!==null&&N1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,N1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;w0.fromBufferAttribute(s.attributes.skinIndex,t),S0.fromBufferAttribute(s.attributes.skinWeight,t),M0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=S0.getComponent(r);if(a!==0){let o=w0.getComponent(r);T0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fg.copy(M0).applyMatrix4(T0),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pi,h=Pi,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},A0=new ve,Og=new ve,Fo=class i{constructor(t=[],e=[]){this.uuid=Go(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Og;A0.multiplyMatrices(o,e[r]),A0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xr(e,t,t,Fi,es);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Wr),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new ve,C0=new ve,Pc=[],R0=new gs,Bg=new ve,Ea=new ce,Aa=new is,ka=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),R0.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(R0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),Aa.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),C0.multiplyMatrices(n,wo),Ea.matrixWorld=C0,Ea.raycast(t,Pc);for(let a=0,o=Pc.length;a<o;a++){let l=Pc[a];l.instanceId=r,l.object=this,e.push(l)}Pc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,fh,es));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gf=class extends xs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new at,el=new at,P0=new ve,Ca=new ko,Ic=new is,z1=new at,I0=new at,Wf=class extends hn{constructor(t=new Ce,e=new Gf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)tl.fromBufferAttribute(e,s-1),el.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=tl.distanceTo(el);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,t.ray.intersectsSphere(Ic)===!1)return;P0.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(P0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=h.getX(g),b=h.getX(g+1),T=Lc(this,t,Ca,l,m,b);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(d),m=Lc(this,t,Ca,l,g,x);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=Lc(this,t,Ca,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Lc(this,t,Ca,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),e.distanceSqToSegment(tl,el,z1,I0)>n)return;z1.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(z1);if(!(l<t.near||l>t.far))return{distance:l,point:I0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var L0=new at,D0=new at,nl=class extends Wf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)L0.fromBufferAttribute(e,s),D0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+L0.distanceTo(D0);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends xs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},U0=new ve,Xf=new ko,Dc=new is,Uc=new at,jr=class extends hn{constructor(t=new Ce,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,t.ray.intersectsSphere(Dc)===!1)return;U0.copy(s).invert(),Xf.copy(t.ray).applyMatrix4(U0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,g=d;p<g;p++){let x=c.getX(p);Uc.fromBufferAttribute(u,x),k0(Uc,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,g=d;p<g;p++)Uc.fromBufferAttribute(u,p),k0(Uc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function k0(i,t,e,n,s,r,a){let o=Xf.distanceSqToPoint(i);if(o<e){let l=new at;Xf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Li=class extends qn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oo=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new at,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vi=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],x=n/2,m=0;b(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function b(){let v=new at,S=new at,_=0,M=(e-t)/n;for(let C=0;C<=r;C++){let w=[],E=C/r,L=E*(e-t)+t;for(let W=0;W<=s;W++){let y=W/s,I=y*l+o,k=Math.sin(I),z=Math.cos(I);S.x=L*k,S.y=-E*n+x,S.z=L*z,u.push(S.x,S.y,S.z),v.set(k,M,z).normalize(),f.push(v.x,v.y,v.z),d.push(y,1-E),w.push(p++)}g.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let E=g[w][C],L=g[w+1][C],W=g[w+1][C+1],y=g[w][C+1];(t>0||w!==0)&&(h.push(E,L,y),_+=3),(e>0||w!==r-1)&&(h.push(L,W,y),_+=3)}c.addGroup(m,_,0),m+=_}function T(v){let S=p,_=new ne,M=new at,C=0,w=v===!0?t:e,E=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let W=0;W<=s;W++){let I=W/s*l+o,k=Math.cos(I),z=Math.sin(I);M.x=w*z,M.y=x*E,M.z=w*k,u.push(M.x,M.y,M.z),f.push(0,E,0),_.x=k*.5+.5,_.y=z*.5*E+.5,d.push(_.x,_.y),p++}for(let W=0;W<s;W++){let y=S+W,I=L+W;v===!0?h.push(I,I+1,y):h.push(I+1,I,y),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends Vi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qf=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let T=new at,v=new at,S=new at;for(let _=0;_<e.length;_+=3)d(e[_+0],T),d(e[_+1],v),d(e[_+2],S),l(T,v,S,b)}function l(b,T,v,S){let _=S+1,M=[];for(let C=0;C<=_;C++){M[C]=[];let w=b.clone().lerp(v,C/_),E=T.clone().lerp(v,C/_),L=_-C;for(let W=0;W<=L;W++)W===0&&C===_?M[C][W]=w:M[C][W]=w.clone().lerp(E,W/L)}for(let C=0;C<_;C++)for(let w=0;w<2*(_-C)-1;w++){let E=Math.floor(w/2);w%2===0?(f(M[C][E+1]),f(M[C+1][E]),f(M[C][E])):(f(M[C][E+1]),f(M[C+1][E+1]),f(M[C+1][E]))}}function c(b){let T=new at;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(b),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let b=new at;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let v=x(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let T=a[b+0],v=a[b+2],S=a[b+4],_=Math.max(T,v,S),M=Math.min(T,v,S);_>.9&&M<.1&&(T<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,T){let v=b*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function p(){let b=new at,T=new at,v=new at,S=new at,_=new ne,M=new ne,C=new ne;for(let w=0,E=0;w<r.length;w+=9,E+=6){b.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),_.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),S.copy(b).add(T).add(v).divideScalar(3);let L=x(S);g(_,E+0,b,L),g(M,E+2,T,L),g(C,E+4,v,L)}}function g(b,T,v,S){S<0&&b.x===1&&(a[T]=b.x-1),v.x===0&&v.z===0&&(a[T]=S/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mr=class i extends qf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yr=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new at,p=new ne;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let m=r+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let g=0;g<s;g++){let x=g*(n+1);for(let m=0;m<n;m++){let b=m+x,T=b,v=b+n+1,S=b+n+2,_=b+1;o.push(T,v,_),o.push(v,S,_)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var il=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new at,f=new at,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let b=[],T=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let _=S/e;u.x=-t*Math.cos(s+_*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(s+_*r)*Math.sin(a+T*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(_+v,1-T),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let T=h[m][b+1],v=h[m][b],S=h[m+1][b],_=h[m+1][b+1];(m!==0||a>0)&&d.push(T,v,_),(m!==n-1||l<Math.PI)&&d.push(v,S,_)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class extends xs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Os=class extends xs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function kc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jf=class extends Bo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,o=2*e-n;break;case Au:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:a=t,l=2*n-e;break;case Au:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-f*x+2*f*g-f*p,b=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*p+1,T=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+b*a[c+S]+T*a[l+S]+v*a[u+S];return r}},Yf=class extends Bo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Zf=class extends Bo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hc:e=this.InterpolantFactoryMethodDiscrete;break;case Tf:e=this.InterpolantFactoryMethodLinear;break;case o1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hc;case this.InterpolantFactoryMethodLinear:return Tf;case this.InterpolantFactoryMethodSmooth:return o1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===o1,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=Tf;var Jr=class extends ss{constructor(t,e,n){super(t,e,n)}};Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Hc;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jf=class extends ss{};Jf.prototype.ValueTypeName="color";var $f=class extends ss{};$f.prototype.ValueTypeName="number";var Qf=class extends Bo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},sl=class extends ss{InterpolantFactoryMethodLinear(t){return new Qf(this.times,this.values,this.getValueSize(),t)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ss{constructor(t,e,n){super(t,e,n)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Hc;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Kf=class extends ss{};Kf.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Hg=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},rl=class extends za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},F1=new ve,N0=new at,z0=new at,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;N0.setFromMatrixPosition(t.matrixWorld),e.position.copy(N0),z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(z0),e.updateMatrixWorld(),F1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(F1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var F0=new ve,Ra=new at,O1=new at,nh=class extends ol{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new at(1,0,0),new at(-1,0,0),new at(0,0,1),new at(0,0,-1),new at(0,1,0),new at(0,-1,0)],this._cubeUps=[new at(0,1,0),new at(0,1,0),new at(0,1,0),new at(0,1,0),new at(0,0,1),new at(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ra),O1.copy(n.position),O1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(O1),n.updateMatrixWorld(),s.makeTranslation(-Ra.x,-Ra.y,-Ra.z),F0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F0)}},Vo=class extends za{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ih=class extends ol{constructor(){super(new Zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},al=class extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gh="\\[\\]\\.:\\/",Gg=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Wg="[^"+gh.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",xh),qg=/(WCOD+)?/.source.replace("WCOD",Wg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Zg=new RegExp("^"+Xg+qg+jg+Yg+"$"),Jg=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=sh;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r7=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:jn,cos:Sn,sin:Ve,abs:vh,max:a7}=Math,Dn=2*jn,sd="#e69842",ul="#ffdc89",dl="#ffefd8",rd="#5de8db",$g="#a4bcff",od="#fd6040",Qr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Oa=(i,t)=>new St(i).multiplyScalar(t);function ad(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",f="head")=>i.part(u,f);function a(u,f,d,p){let g;for(let x=0;x<=f;x++){let m=x/f,b=[];for(let T=0;T<=u;T++){let v=T/u;if(b.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],_=g[T],M=b[T],C=b[T-1];i.quad(S[0],_[0],M[0],C[0],[S[1],_[1],M[1],C[1]])}}g=b}}function o([u,f,d],p,g,x=p,m=p,b=7){a(b,4,(T,v)=>[u+p*Ve(v*jn)*Ve(T*Dn),f-x*Sn(v*jn),d+m*Ve(v*jn)*Sn(T*Dn)],(T,v)=>Oa(g,.45+.77*v))}function l(u,f,d,p,g){let x=new at(...f).sub(new at(...u)).normalize(),m=new at(0,0,1).cross(x).normalize(),b=x.clone().cross(m);a(6,1,(T,v)=>{let S=new at(...Qr(u,f,v)),_=d+(p-d)*v;return S.addScaledVector(m,_*Sn(T*Dn)).addScaledVector(b,_*Ve(T*Dn)).toArray()},(T,v)=>Oa(g,.74+.35*v))}function c(u,f,d,p,g,x=0){let m=Math.atan2(f[1]-u[1],f[0]-u[0]);a(n?2:4,n?5:8,(b,T)=>{let[v,S,_]=Qr(u,f,T),M=b*2-1,C=d*M*(.045+Ve(T*jn)**.76)+x*Ve(T*jn);return[v-C*Ve(m),S+C*Sn(m),_+.049*Ve(T*jn)-.043*vh(M)]},(b,T)=>new St(p).lerp(new St(g),T*T).multiplyScalar(.72+.37*b+.15*(b===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(f,d)=>{let p=Dn*f,g=.491+.02*d;return[h*g*Ve(p),5.956+.1*Sn(p)+.074*d+.021*Ve(p)**2,(g+.018+.023*Sn(p))*Sn(p)-.019]},(f,d)=>d===.5?ul:sd),o([0,6.039,.531],.079,sd,.103,.033),o([0,6.042,.554],.053,e==="gem"?rd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let f=0;f<3;f++)c([u*.344,5.983,.239],[u*(.809-.095*f),6.287+.171*f,-.029],.071,$g,dl,u*.033);r("silk","chest");for(let f=0;f<2;f++){let d=f?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*f],m=[u*((f?1.489:1.941)-.826*g+.293*Ve(jn*g)),(f?3.551:2.96)+2.227*g,-1.66-.228*g-.158*f];c(x,m,f?.163:.217,f?"#447bb4":"#6296d8",f?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,ul,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let f of[-1,1]){let d=[f*.263,6.137,-.042],p=[f*.523,6.496,-.128],g=[f*.396,6.875,-.168],x=[f*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,x,.058,.016,"#995439"),l(p,[f*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,b]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*Ve(2.6*m+s);c(b,[b[0]+f*.261*Sn(v),b[1]+.239*Ve(v),b[2]+T*.099],.093,"#19604c",u,.039*f)}(m===1||m===2)&&(r("metal"),l(b,[b[0],b[1]-.14,b[2]],.009,.008,ul),o([b[0],b[1]-.168,b[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let f=vh(u),d=.138-.014*f,p=[u*.129,5.994,.107-.063*f],g=[u*.308,6.971-.173*f,.163-.134*f],x=m=>{let b=Qr(p,g,.675);return[b[0]+d*Sn(Dn*m/6),b[1]-u*.021*Sn(Dn*m/6),b[2]+d*Ve(Dn*m/6)]};for(let m=0;m<6;m++){let b=f===1?["#2574a0",rd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=_=>Qr(_,p,.968);i.quad(S(T),S(v),v,T,[b[0],b[0],b[m%2+1],b[1]]),i.tri(T,v,g,[b[1],b[(m+1)%3],b[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",f=(g,x,m)=>[x*Ve(g),m+.039*Ve(4*g)*x+.097*x*Ve(g),.929*x*Sn(g)-.054],d=(g,x)=>{let m=jn*x*.5;return f(Dn*g,.904*Ve(m),6.058+.531*Sn(m)+.088*Ve(jn*x))},p=n?24:38;a(p,8,d,(g,x)=>Oa(u,.789+.32*Sn(x*jn)+.069*Sn(9*Dn*g))),a(p*2,3,(g,x)=>f(Dn*g,.902-.569*x,6.058+.022*Ve(x*jn)+.061*x),(g,x)=>Oa(dl,.61+.173*Sn(p*Dn*g)-.22*x)),a(p,2,(g,x)=>f(Dn*g,.901+.013*Ve(x*jn),6.056+.052*x),()=>dl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),b=.066+.021*Sn(g*5);a(8,1,(T,v)=>{let[S,_,M]=d(x+v*.19*b*Ve(T*Dn),m+v*.888*b*Sn(T*Dn));return[S*1.008,_+.021-.009*v,M*1.008]},()=>dl)}}if(e==="reef"){let u=(f,d,p,g)=>Qr(Qr(f,d,g),Qr(d,p,g),g);for(let f of[-1,1]){let d=(p,g)=>u([f*.361,5.498+.251*p,.024],[f*(.669+.174*p),5.337+.517*p,.057],[f*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*vh(Ve(4*jn*p)))),(p,g)=>new St(t.skin).lerp(new St(od),g).multiplyScalar(.88+.18*Sn(8*jn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,ul)}r();for(let f=0;f<5;f++)c([0,6.03,.34-f*.161],[0,6.563+.18*Ve(f*.879),.137-f*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(f,d)=>{let p=.207-.147*d;return[p*Sn(Dn*f),3.144+.19*d+.161*Ve(d*jn)+p*Ve(Dn*f),-.166-1.164*d]},(f,d)=>Oa(t.skin,.8+.21*Ve(Dn*f))),r("silk","hips");for(let f of[-1,1])c([0,3.35,-1.266],[f*.592,3.64,-1.714],.176,t.skin,od,-.156*f)}}var{sin:Bs,cos:Ba,PI:ml}=Math,pl=2*ml;function cd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#432621",c="#7d4931",h="#b28b56",u="#8c5b36",f="#244649";i.part("leather","chest");let d=(g,x,m,b,T,v,S)=>[g+b*Bs(S),x+T,m+v*Ba(S)],p=(g,x,m,b)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let _=x(S/g*pl),M=m(S/g*pl);i.quad(T,v,M,_,typeof b=="function"?b(S):b),T=_,v=M}};if(r){let g=(m,b=0)=>T=>d(0,3.34,-.526-.056*m,.316+.115*m+b,m*.873,.212+.046*m+b,T);i.part("suede","chest");let x=t.plain?7:17;for(let m=0;m<x;m++){let b=(T,v)=>S=>g(T,.005*Bs(S*9+ml*m)+v)(S);p(26,b(m/x,0),b((m+.76)/x,.006),m%2?"#916137":"#8a5e3e"),p(26,b((m+.76)/x,.006),b((m+1)/x,-.001),"#7b563d")}for(let m=0;m<11;m++){let b=m*pl/11,T=(v,S)=>g(v,.018)(b+S);i.quad(T(.02,-.035),T(.02,.035),T(.992,.026),T(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?l:h);p(24,g(.995,.023),g(1,-.029),u),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let b=m*2.4,T=-.647+.176*Bs(b),v=.322*Ba(b),S=(M,C)=>[v*(.74+M*M*.92)+C*.078*Bs(M*ml),4.18+(.355+.151*Bs(7*m))*M,T-.223*M*M+.074*Math.abs(C)*Bs(M*ml)],_=["#3e6437","#6a7936","#80914c"][m%3];for(let M=0;M<4;M++)for(let C of[-1,1])i.quad(S(M/4,C),S(M/4,0),S((M+1)/4,0),S((M+1)/4,C),C>0?_:new St(_).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,C,w]=S(1,0);for(let E=0;E<5;E++){let L=E*pl/5,W=(y,I)=>[M+y*.087*Bs(L+I),C+y*.087*Ba(L+I),w-y*.041];i.quad(W(0,0),W(.73,-.71),W(1,0),W(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(x,m,b,T,v,S)=>{let _=(M,C,w)=>[M*m,T+C*x,v+w*b];for(let M of[-1,1])i.quad(_(M,-1,-1),_(M,-1,1),_(M,1,1),_(M,1,-1),S),i.quad(_(-1,M,-1),_(-1,M,1),_(1,M,1),_(1,M,-1),S),i.quad(_(-1,-1,M),_(-1,1,M),_(1,1,M),_(1,-1,M),S)};g(.452,.45,.225,3.833,-.592,o?f:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,b=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Ba(v),-.547-x*m*1.51+m*Bs(v)];p(12,b(-.531),b(.531),o?"#ffdba0":f);for(let T of[-1,1])p(12,b(T*.531),v=>b(T*.534)(0),h),p(12,b(T*.296),v=>{let[S,_,M]=b(.36*T)(v);return[S,_+.014*Ba(v),M+.014*Bs(v)]},l)}}}var Qg=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function ld(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,u="",f=(m,b="")=>{h=Math.max(0,Qg.indexOf(m)),u=b};function d(m,b){let T=b;T.isColor||(l.has(T)||l.set(T,new St(T)),T=l.get(T));let v=m[0],S=m[1],_=m[2],M=m[3]??0,C=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(_*1e5),83492791),E=c.get(w)??-1;for(let W=E;W>=0;W=o[W]){let y=W*3;if(r[W]===h&&a[W]===u&&t[y]===T.r&&t[y+1]===T.g&&t[y+2]===T.b&&s[W*2]===M&&s[W*2+1]===C&&Math.abs(v-i[y])+Math.abs(S-i[y+1])+Math.abs(_-i[y+2])<1e-5)return W}let L=i.length/3;return c.set(w,L),o.push(E),i.push(v,S,_),t.push(T.r,T.g,T.b),s.push(M,C),r.push(h),a.push(u),L}let p=(m,b,T,v)=>{let[S,_,M]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(b,_),d(T,M))},g=(m,b,T,v,S)=>{Array.isArray(S)?(p(m,b,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,b,T,S),p(m,T,v,S))};function x(){let m=new Ce;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let b=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,_=0,M=0,C=0;for(let E=T;E>=0;E=o[E]){let L=3*E;a[v]!==a[E]||Math.abs(i[S]-i[L])+Math.abs(i[S+1]-i[L+1])+Math.abs(i[S+2]-i[L+2])>2e-5||b[S]*b[L]+b[S+1]*b[L+1]+b[S+2]*b[L+2]<.48||(_+=b[L],M+=b[L+1],C+=b[L+2])}let w=1/(Math.hypot(_,M,C)||1);e[S]=_*w,e[S+1]=M*w,e[S+2]=C*w}return b.set(e),m.userData.bones=a,m}return{part:f,tri:p,quad:g,finish:x}}function fd(i){let t=new Os({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:pn,cos:pe,sin:te,min:gr,max:xi,abs:nn}=Math,un=2*pn,yh=new Map;function zt(i,t=1){return typeof i=="string"&&(yh.has(i)||yh.set(i,new St(i)),i=yh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Hs=(i,t,e)=>i+(t-i)*e,bh=(i,t,e)=>i.map((n,s)=>Hs(n,t[s],e)),gl="#211b1b",qe="#b48b54",xl="#e0bd83",Kg="#dbc99f",dn="#472920",yn="#694130",Vs="#191a27",Kr="#34384f",Xo="#596078",_h="#1d5156",rs="#915b34",qo="#291c20",t6=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function hd(i,t){let{hero:e,job:n,female:s,skin:r,seed:a=0,plain:o,kind:l,b:c}=t,h=e||n==="watch",u=n==="trader",f=u&&c.culture==="roma",d=n==="gardener",p=d||n==="artisan"||n==="porter",g=(p||n==="sailor")&&!t.rugged,x=l==="plume"||l==="reef",m=n==="envoy"||n==="scholar",[b,T,v]=e?[Kr,_h,qe]:h?["#414757","#592a29",qe]:d?["#777640","#50432c","#b3a060"]:f?["#33505b","#412735","#c6a96b"]:u?["#264347","#523650","#c3a679"]:t6[(a+t.i+c.id)%6],S=t.guest?.coat?new St(t.guest.coat).lerp(new St(b),.51):b,_=e?36:o?14:26,M=e?20:o?8:14,C=(D="cloth",A="torso")=>i.part(D,A);function w(D,A,V=0,G=!1,X=null,Y=0){let $=(N,Q,K=0)=>{let[q,tt,lt,ot,,J=0,st=0,rt=0]=N,Z=K+st*(.74*pe(V*Q+1.7*q)+.32*pe(3*Q-4*q)+.18*te(5*Q+.9*q)),j=G&&q<2.87&&J*te(Q)<0?.88:1;return[J+(tt+Z)*te(Q)*j,q+rt*pe(Q)+(X?X(Q,q):0),ot+(lt+Z)*pe(Q)]},P;for(let N=0;N<D.length;N++){let Q=D[N],K=D[N-1],q=Array.from({length:A},(tt,lt)=>{let ot=un*lt/A,J=pe(V*ot+1.7*Q[0]);return{p:$(Q,ot),v:1+.067*pe(ot-.45)+gr(.24,nn(Q[6]||0)*7)*J}});if(P&&K[4])for(let tt=0;tt<A;tt++){let lt=(tt+1)%A,ot=P[tt],J=P[lt],st=q[lt],rt=q[tt],Z=K[4],j=Y&&Q[4]?zt(Z).clone().lerp(zt(Q[4]),Y):Z;i.quad(ot.p,J.p,st.p,rt.p,[zt(Z,.953*ot.v),zt(Z,.953*J.v),zt(j,st.v),zt(j,rt.v)])}P=q}return(N,Q,K=0)=>{let q=1;for(;q<D.length-1&&D[q][0]<Q;)q++;let tt=D[q-1],lt=D[q],ot=xi(0,gr(1,(Q-tt[0])/(lt[0]-tt[0]||1)));return bh($(tt,N,K),$(lt,N,K),ot)}}function E([D,A,V],G,X,Y,$,P=8,N=4){let Q=(K,q)=>[D+G*pe(q)*te(K),A+X*te(q),V+Y*pe(q)*pe(K)];for(let K=0;K<N;K++){let q=pn*(K/N-.5),tt=q+pn/N,lt=zt($,.67+.54*K/N);for(let ot=0;ot<P;ot++){let J=un*ot/P,st=J+un/P;K&&i.tri(Q(J,q),Q(st,q),Q(st,tt),lt),K<N-1&&i.tri(Q(st,tt),Q(J,tt),Q(J,q),lt)}}}function L(D,A,V){let G=D(0,0),X=D(0,1);for(let Y=1;Y<=A;Y++){let $=D(Y/A,0),P=D(Y/A,1);i.quad(G,$,P,X,typeof V=="function"?V((Y-.5)/A):V),G=$,X=P}}function W(D,A,V=8){let G=(X,Y)=>D(A*Y*te(X),A*Y*pe(X));for(let X=0;X<V;X++){let Y=un*X/V,$=G(Y,X%2?.67:1);i.tri(G(Y-pn/V,.298),G(Y,0),$,xl),i.tri($,G(Y,0),G(Y+pn/V,.298),qe)}}let y=s?.609:.753,I=s?.451:.477,k=s?.173:.22;C("skin","neck");let z=w([[4.74,y*.589,.231,.013,zt(r,.68),0,.012,-.075],[4.93,y*.602,.284,.014,zt(r,.83),0,.011,-.066],[4.987,y*.638,.304,.004,zt(r,.97),0,.005,-.048],[5.042,y*.519,.284,-.003,zt(r,1.02),0,.007,-.033],[5.119,k*1.378,k*1.144,-.028,r,0,.006,-.021],[5.199,k*1.121,k*1.067,-.031,zt(r,.84),0,.007],[5.324,k*1.065,k*1.046,-.027,zt(r,.77),0,.008],[5.397,k*1.043,k,-.018,zt(r,.67)],[5.58,k*.656,k*.81,0]],_,4,!1,(D,A)=>-.036*pe(D*4)*xi(0,1-nn(A-4.97)*5));if(g)for(let D of[-1,1]){let A=V=>zt(r,V*.46+.54);for(let[V,G,X]of[[0,.62,.843],[.62,1,1.09]])L((Y,$)=>z(D*(.054+.898*Y),4.962+.061*Hs(V,G,$)-.028*Y*Y,.012*te(pn*Y)),9,A(X)),L((Y,$)=>z(D*(.146+.947*Y+.208*Hs(V,G,$)),4.991+Y*.341,.01*te(pn*Y)),9,A(X+.025))}C(h?"suede":"cloth");let H=h?Vs:zt(S,.63),B=w([[2.805,.33,.239,-.03,H],[3.09,.5,.301,-.01,H],[3.46,I,.31,-.01,S],[3.651,I+.007,.333,-.02,zt(S,.55),0,.018],[3.743,I+.061,.387,-.017,zt(S,.77),0,.021,.027],[3.815,I+.072,.379,-.004,zt(S,1.15),0,.027,-.013],[3.87,I+.047,.345,.006,zt(S,.73),0,.026,-.019],[3.937,I+.069,.366,.007,S,0,.028,-.017],[4.029,I+.054,.336,.001,zt(S,.85),0,.018,-.026],[4.108,y-.112,.344,.012,S,0,.022,-.041],[4.288,y-.059,.366,.024,zt(S,.877),0,.021,-.002],[4.38,y-.014,.382,.028,S,0,.012,.018],[4.562,y,.406,.031,zt(S,1.134),0,.009],[4.711,y+.015,.386,.011,S,0,.017,.018],[4.86,y-.01,.328,.01,zt(S,.88),0,.007],[4.939,y-.109,.274,-.01,S,0,0,g?-.052:0],[4.972,.477,.279,-.018,S,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],_,6,!1,(D,A)=>te(D*2+A*4.43)*.116*xi(0,1-nn(A-3.872)*2.3),.849);function U(D,A,V,G,X=.015,Y=_){L(($,P)=>D(un*$,typeof A=="number"?A+P*V:A(un*$)+P*V,X),Y,G)}function R(D,A,V){let[G,X,Y]=D;E([G,X,Y-.063],A*.944,A*.947,.095,dn,12,5),E(D,A,A,.045,qe,12,5),E([G,X,Y+.024],A*.834,A*.83,.037,Vs,12,5),W(($,P)=>[G+$,X+P,Y+.064],A*.815),E([G,X,Y+.066],A*.233,A*.239,.022,V)}if(h||u||m)for(let D of[-1,1]){let A=(V,G,X=.038)=>{let Y=3.667+V*1.069,$=.091*xi(0,(V-.729)/.271)+.107*xi(0,1-9*V);return B(D*(G*(.443+.384*V)+.042+.052*V),Y,X+.026*te(pn*G)-$)};C(h?"leather":"silk");for(let V=0;V<6;V++)L((G,X)=>A(G,(V+X)/6),17,h?zt(D<0?Kr:b,.81+te(V*.61)*.32):zt(S,.782+te(V*.61)*.28));for(let V of[.022,.926])L((G,X)=>A(G,V+X*.052,.057),17,h?Xo:v);if(!o&&(L((V,G)=>A(.052+V*.857,.087+G*.029,.059),15,V=>zt(h?D>0?qe:Xo:Kg,.74+.26*te(V*pn))),h&&D===1)){let V=(G,X)=>A(.591+.11*G,.268+.552*X,.078);for(let G=0;G<2;G++)L((X,Y)=>V(.076*Y+.74*X+.182*G,.031+.321*X),4,zt(Xo,.94))}if(h)for(let V=0;V<3;V++){let G=.151+V*.161;L((X,Y)=>A(G-.066*pe(.5*pn*X)+Y*.029,X,.061),9,zt(Vs,1.14)),L((X,Y)=>A(G-.066*pe(.5*pn*X)+.029+Y*.011,X,.062),9,zt(Xo,.759)),o||E(A(G+.006,.885,.068),.013,.015,.011,v,5,3)}}if(g){let D=w([[4.903,.506,.351,.009,zt(T,.71),0,0,-.123],[4.954,.503,.358,.013,T,0,0,-.117],[4.973,.484,.347,.014,v,0,0,-.107],[4.994,.472,.332,.009,zt(T,1.12),0,0,-.101],[5.006,.453,.326,.003,zt(T,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],_,5,!1,($,P)=>-.027*pe($*4)+.013*pe($*2)-.089*xi(0,-pe($)));U(D,4.936,.012,yn,.007);let A=($,P,N=0)=>B(-1.243+2.136*$+.219*P,3.557+1.244*$+.093*(1-P),.049+.017*te(pn*P)+N);C("leather");for(let[$,P,N]of[[0,.076,rs],[.076,.41,yn],[.41,.924,yn],[.924,1,rs]])L((Q,K)=>A(Q,Hs($,P,K)),25,N);if(!o)for(let $ of[.121,.834])for(let P=0;P<17;P++)L((N,Q)=>A(.091+.884/17*(P+N*.593),$+.031*Q,.012),1,zt(v,.91));let V=$=>A(1,$),G=$=>[V($),[.535+.166*$,4.946-.05*$,.183],[.491+.158*$,4.976-.034*$,.117],[.476+.152*$,4.989-.028*$,.01],[.449+.154*$,4.964-.026*$,-.131],[.387+.162*$,4.86,-.291],[.308+.142*$,4.52,-.351],[.265+.13*$,4.151,-.51]],X=G(0),Y=G(1);for(let $=1;$<X.length;$++)for(let[P,N,Q]of[[0,.076,rs],[.076,.41,yn],[.41,.924,yn],[.924,1,rs]]){let K=(q,tt)=>q===0?V(tt):bh(X[q],Y[q],tt);i.quad(K($-1,P),K($,P),K($,N),K($-1,N),Q)}C("metal");for(let $ of[.25,.32,.745,.792])L((P,N)=>A($+.016*N,-.092+1.184*P,.011),4,qe);if(R(B(-.077,4.556,.019),.089,"#478982"),d){let[$,P,N]=A(.827,.5),Q=(K,q,tt,lt,ot,J)=>{let st=(rt,Z)=>[$+q*pe(K)*rt-tt*te(K)*Z,P+q*te(K)*rt+tt*pe(K)*Z,N+ot-q*.38*pe(K)*rt+lt*rt+.012*(1-nn(Z))];for(let rt of[-1,1]){let Z=zt(J,rt>0?1:.74);i.quad(st(0,0),st(.51,rt),st(.85,.6*rt),st(.75,0),Z),i.tri(st(.75,0),st(.85,.6*rt),st(1,0),Z)}};C("cloth");for(let K of[.298,1.44,3.76,4.73])Q(K,.213,.056,.024,.043,"#80a054");for(let K=0;K<6;K++)Q(un*K/6+.25,.135,.053,.046,.058,"#fff1c3");C("metal"),E([$,P,N+.092],.049,.049,.052,"#e5a52e")}C("leather");for(let $ of[-1,1]){let P=(N,Q)=>B(-.077+$*(.023+.44*N+.022*Q),4.556+.288*N+.037*N*N,.021);L(P,12,qo),o||L((N,Q)=>B(-.077+$*(.025+.44*N+.007*Q),4.556+.288*N+.037*N*N,.028),12,qe),L((N,Q)=>bh(P(1,Q),D($*(.697+.033*Q),4.953,.009),N),4,qo)}}if(h||u||m||t.rugged){C("silk","chest");let D=h&&!e?"#612f36":T,A=w([[4.49,.448,.396,.043,zt(D,.39),0,.016,-.031],[4.567,.543,.554,.032,zt(D,.651),0,.012,-.066],[4.643,.593,.584,.033,zt(D,1.144),0,.018,-.066],[4.696,.616,.541,.032,zt(D,.719),0,.017,-.059],[4.725,.628,.513,.031,zt(D,.53),0,.016,-.057],[4.794,.684,.564,.024,zt(D,.963),0,.014,-.057],[4.856,.731,.557,.024,zt(D,1.14),0,.025,-.052],[4.895,.699,.507,.019,zt(D,.812),0,.015,-.048],[4.934,.664,.459,.012,zt(D,.492),0,.016,-.044],[5.01,.674,.477,.018,zt(D,1.067),0,.013,-.038],[5.078,.578,.451,0,zt(D,1.28),0,.017,-.034],[5.15,.474,.378,0,zt(D,1.061),0,.014,-.023],[5.192,.326,.318,-.009,zt(D,.638),0,.01,-.017],[5.209,.158,.152,-.027,zt(D,.488)]],_,6,!1,(G,X)=>{let Y=Math.max(0,1-(X-4.49)*1.31);return te(G+.156)*.144*Y+.106*te(G)**4*Y+.043*te(G*2-X*4.068)+.026*pe(G*3-.387)*Y},.89);if(U(A,G=>4.609+.009*te(4*G),.019,e?"#437e7e":zt(D,1.49),.011),u){C("leather","chest");for(let G of[4.62,4.827]){let X=(Y,$,P=0)=>A(Y-.5,G+.079*$+.022*te(4*Y),.023+P);L(X,14,zt(yn,.86));for(let Y of[.045,.843])L(($,P)=>X($,Y+.102*P,.006),14,rs);C("metal","chest");for(let Y of[-1,1])E(X(.5+Y*.399,.46,.024),.03,.036,.026,qe);if(!o){for(let Y of[1,-1])L(($,P)=>X(.5+Y*(.074+.024*P),-.16+$*1.31,.022),5,qe);for(let Y of[-.191,1.08])L(($,P)=>X(.409+.182*$,Y+P*.116,.022),4,qe)}C("leather","chest")}}else C("metal","chest"),R(A(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||u)&&!x){C("cloth","cape");let D=($,P,N=0)=>[($-.5)*((e?1.286:1.227)+.186*P)-.044*P,4.956-.126*(2*$-1)**2-P*((e?2.093:.992)-.31*nn($-.5)+.103*te($*9))+.396*xi(0,1-nn($-.5)*9)*P**7,-.325-(e?.923:.456)*P-(u?.05*nn($-.5):0)-.023*P*te($*33+1.74*P)-.063*te(P*pn)-(.024+.085*P)*pe($*pn*6+P)-N],A="#ffdc91",V="#fff1ba",G="#c38b44",X="#126d71",Y=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let $=0;$<22;$++)for(let P=1;P<Y.length;P++){let N=(q,tt)=>D(($+q)/22,Y[P-1+tt]),Q=e?P===9?A:P>9||$===0||$===21?Vs:P===8?_h:zt(X,.594+.665*(P/10)+.243*pe(.822*$+Y[P])):$===0||$===21?S:P===9?v:P>9?Vs:zt(T,.54+.43*(P/10)+.12*pe(.822*$)),K=(q,tt)=>zt(Q,.953-.127*(P===1)+.185*pe(.863*(q+$)+.6*Y[P-1+tt]));i.quad(N(0,0),N(0,1),N(1,1),N(1,0),[K(0,0),K(0,1),K(1,1),K(1,0)])}if(e){C("silk","cape");let $=(P,N,Q=.018)=>D(.5+P*.722,.439-N*.521,Q);for(let[P,N,Q]of[[.356,.029,A],[.316,.013,G]])L((K,q)=>$(te(un*K)*(P+q*N),pe(un*K)*(P+q*N)),56,Q);for(let P=0;P<8;P++){let N=P*pn/4,Q=P%2?.313:.508,K=(q,tt)=>$(Q*q*te(N)+pe(N)*tt*.094,Q*q*pe(N)-te(N)*tt*.094,.028);for(let q of[-1,1])L((tt,lt)=>K(tt,q*lt*(1-tt)),11,q===1?V:G)}for(let P=0;P<10;P++){let N=P*un/10,Q=N+un/10,K=q=>$(.082*te(q),.082*pe(q),.047);i.tri($(0,0,.064),K(N),K(Q),P<4?"#7dc2ac":"#214051")}for(let P of[-1,1]){let N=(Q,K,q=.016)=>D(.5+P*(.451-Q),K,q);L((Q,K)=>N(K*.011,.091+.84*Q),19,G);for(let[Q,K]of[[.083,.797],[.189,.854]]){let q=(tt,lt)=>N(Q+tt,K+lt,.024);i.tri(q(0,-.094),q(-.051,0),q(0,.063),A),i.tri(q(0,-.094),q(.051,0),q(0,.063),G)}}}}C("leather");let O=w([[3.077,.638,.452,-.017,qo,0,0,-.026],[3.15,.653,.457,-.011,zt(yn,.81),0,.007,-.018],[3.237,.638,.461,-.009,yn,0,.012,.037],[3.342,.607,.418,-.01,dn,0,.007,.017],[3.471,I+.078,.398,-.004,qo,0,.008,.006],[3.564,I+.086,.391,-.009,yn],[3.663,I+.074,.394,-.018,dn,0,.011,.007],[3.703,I+.062,.381,-.012,dn],[3.761,I-.024,.33,-.021]],_,5,!1,null,.744);U(O,D=>3.224-.05*te(D),.014,zt(rs,.923),.017),U(O,D=>3.337+.085*te(D),.176,yn,.028);for(let D of[3.352,3.479])U(O,A=>D+.085*te(A),.012,rs,.038);C("metal");let F=(D,A)=>O(D,3.431+A+.081*D,.061);for(let D of[-1,1]){C("leather");for(let A of[.354,1.322])L((V,G)=>O(D*(A+G*.093),3.266+.297*V+.063*D,.049),6,A>1?yn:dn);C("metal"),L((A,V)=>F(D*(.237+.056*V),-.134+A*.268),6,qe),L((A,V)=>F((A-.5)*.585,D*(.096+.035*V)),7,zt(qe,D===1?1.19:.87));for(let A=0;A<3;A++)E(F(D*(.453+.211*A),0),.024,.026,.02,A===1?qo:qe,6,4)}if(L((D,A)=>F(-.24+.282*D,A*.037),4,xl),e||u||p){C("leather");let D=u?1:-1,A=(V,G,X=0)=>{let Y=2.944+G*.575+.044*V**4*(1-G),$=D*(.789+.297*V+.039*(1-G)),P=X+.126+.038*te(G*pn)-.044*V**4-.039*(.5-G)**2;return[(.663+P)*te($),Y+.041*V,(.473+P)*pe($)+.037]};for(let V of[-1,1])L((G,X)=>A(V,G,-X*.169),7,V<0?dn:yn),L((G,X)=>A(2*G-1,(1+V)*.5,-X*.169),7,yn);for(let V=-4;V<4;V++){let G=(Y,$)=>A((V+$)/4,Y),X=(Y,$,P=0)=>{let N=(V+$)/4;return A(N,.517+.124*N*N+.489*Y*(1-.251*N*N),.037-.031*Y+P)};L(G,7,zt(yn,1-.047*nn(V+.5))),L(X,5,zt(rs,1-.071*nn(V+.5))),L((Y,$)=>X(.069*Y,$,.006),2,dn)}L((V,G)=>A(1.007,.118+.69*G,.011-V*.14),6,zt(dn,.91));for(let V of[-.78,.78])L((G,X)=>A(V+X*.034,.055+G*.564,.012),7,dn);if(!o)for(let V=0;V<16;V++)L((G,X)=>{let Y=(V+G*.616)/8-1;return A(Y,.593+.107*Y*Y+.014*X,.043)},1,zt(v,.893));L((V,G)=>A((G-.5)*.473,.263+V*.577,.043),6,dn),L((V,G)=>A((G-.5)*.421,.257+V*.133,.053),3,rs),C("metal"),E(A(0,.43,.056),.044,.049,.033,qe)}for(let D of[-1,1]){let A=D>0?"+":"-",V="leg"+A,G="arm"+A,X="hand"+A;C("suede",V);let Y=g||t.rugged,$=g?"#613a2d":t.draped?"#544352":"#292637",P=Y?.246:.206,N=Y?.277:.226,Q=w([[.908,.153,.144,.004,gl,.36*D],[1.117,.162,.181,.009,$,.36*D,.014],[1.301,.171,.185,.03,zt($,.61),.351*D,.006],[1.363,.198,.242,.051,$,.354*D,.021,.021],[1.435,.198,.227,.055,zt($,.76),.351*D,.016,-.021],[1.492,P*.944,N,.056,$,.35*D,.022,.013],[1.54,P*.937,N*.818,.087,zt($,.81),.353*D,.016,.029],[1.637,P,N,.07,zt($,1.2),.35*D,.018,.022],[1.812,P,N,.055,zt($,.87),.35*D,.017,-.042],[1.868,P-.009,N,.045,zt($,.842),.346*D,.016,-.044],[1.935,P+.023,N+.019,.041,$,.347*D,.021,-.054],[1.979,P+.011,N+.025,.041,zt($,.89),.352*D,.013,-.063],[2.096,P+.027,N+.051,.027,zt($,1.17),.354*D,.013],[2.356,P+.046,N+.068,-.009,$,.35*D,.017],[2.71,Y?.316:.282,Y?.339:.295,-.012,zt($,.78),.334*D,.021],[2.917,.264,.307,-.012,zt($,.62),.299*D,.013],[3.055,.23,.283,-.011,$,.293*D,.007],[3.184,.234,.296,-.009,$,.265*D],[3.259,.13,.179,0,null,.225*D]],M,5,Y,(vt,ut)=>(h?.049:.114)*te(vt*D+ut*5)*xi(0,1-nn(ut-1.884)*2.46),.855);C(e?"suede":"cloth",V);let K=h?-.693:g?-.884:-.727,q=u?1.577:h?2.278:g?2.529:m?2.108:2.47,tt=(vt,ut,Tt=0)=>{let Lt=Hs(K+.037*ut**2,4.211-.081*ut,vt),kt=(e?.466:u?.203:.109)*vt+.055*te(7*vt+.795*D),Dt=(h||u?.062:.048)*D*pe(vt*pn*1.68),Nt=Hs(3.291,q-kt+Dt+.069*te(11*vt+.143*D)-.081*nn(te(8*vt-.913)),ut),bt=Q(D*Lt,Nt,Tt+.076+(g?.082:u?.123:.147)*ut*ut+.022*te(vt*32));bt[0]+=D*(.021*ut*ut+.026*te(vt*19)*ut),bt[2]+=.031*ut*te(vt*28+.3*ut);let Pt=gr(1,xi(0,(Nt-3.077)/.194)),ft=D*(.033+(.619-.107*Pt)*te(vt*pn)),At=(.443-.098*Pt)*pe(vt*pn),et=xi(0,gr(1,(Nt-2.664)*2.4)),ct=gr(1,nn(.5-vt)*2)**3,mt=et+(1-et)*ct*xi(0,gr(1,(Nt-2.476)*3.01));return[Hs(bt[0],ft,mt),Nt,Hs(bt[2],At+Math.sign(At)*Tt,mt)]},lt=e?22:o?9:16,ot=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let vt=0;vt<lt;vt++)for(let ut=1;ut<ot.length;ut++){let Tt=(Dt,Nt)=>tt((vt+Dt)/lt,ot[ut-1+Nt]),Lt=ut===7?h||u?v:zt(S,.71):ut===8?T:vt<lt*.26&&h?_h:vt<lt*.18&&u?T:S,kt=(Dt,Nt)=>{let bt=ot[ut-1+Nt],Pt=(vt+Dt)/lt*31+1.4*bt;return zt(Lt,.591+.413*te(1.73*bt)+.162*pe(Pt)+.123*te(2.13*Pt))};i.quad(Tt(0,0),Tt(0,1),Tt(1,1),Tt(1,0),[kt(0,0),kt(0,1),kt(1,1),kt(1,0)])}if(h||u){for(let vt of[.018,.043,.969])L((ut,Tt)=>tt(vt+.01*Tt,ut,.022),14,v);if(!o)for(let vt of[.065,.895]){let ut=(Tt,Lt,kt=.024)=>tt(vt+Tt,.748+Lt,kt);i.tri(ut(0,-.112),ut(.037,0),ut(0,.078),xl),i.tri(ut(0,-.112),ut(-.037,0),ut(0,.078),v)}for(let vt=1;vt<lt;vt++){let ut=vt/lt;i.tri(tt(ut-.026,.856,.022),tt(ut,.808,.023),tt(ut+.026,.856,.022),v)}}let J=h?"#3e2827":g?"#66432e":"#473134",st=g?"#835737":"#704335";C("leather",V);let rt=D*.36,Z=w([[.007,0,0,.129,gl,rt],[.005,.162,.318,.134,gl,rt+D*.011],[.051,.177,.343,.143,gl,rt+D*.012],[.088,.179,.349,.15,zt(J,1.35),rt+D*.011],[.117,.175,.345,.146,J,rt+D*.011],[.173,.17,.332,.138,J,rt+D*.017],[.225,.161,.28,.097,J,rt+D*.013],[.252,.16,.241,.062,zt(J,.81),rt+D*.006],[.339,.151,.181,.002,J,rt,.007,.015],[.411,.176,.194,.006,zt(J,.68),rt,.016,.018],[.487,.154,.166,-.013,J,rt,.008,.008],[.622,.16,.162,-.026,J,rt],[.907,.199,.207,-.021,J,rt],[1.08,.212,.219,-.009,zt(J,.82),rt],[1.182,.218,.228,.007,J,rt],[1.239,.148,.157,.019,null,rt]],M,5),j=g?rs:yn,it=w([[.862,.194,.196,-.018,dn,rt],[.893,.234,.231,-.015,zt(j,.72),rt,.009,-.044],[1.003,.266,.257,-.011,j,rt,.013,-.029],[1.114,.239,.251,.012,zt(j,.86),rt,.006,.039],[1.233,.269,.282,.023,j,rt,.018,.036],[1.326,.251,.27,.036,dn,rt,.003,.062],[1.343,.146,.139,.019,null,rt]],M,5,!1,(vt,ut)=>.102*te(vt*D-.48)*(.721+.167*pe(ut*6.51)));if(U(it,1.274,.018,g?yn:qe,.017,M),!g){L((vt,ut)=>Z(-.288+ut*.576,.298+.565*vt,.012),8,dn),L((vt,ut)=>Z((vt-.5)*2.953,.168+.072*pe((vt-.5)*3.1)+.014*ut,.012),14,zt(rs,.972));for(let vt=0;vt<4;vt++)for(let ut of[-1,1])L((Tt,Lt)=>Z(ut*(Tt-.5)*1.19,.448+.112*vt+.093*Tt+.029*Lt,.036),7,st),E(Z(ut*.584,.477+.109*vt,.033),.015,.021,.018,qe,5,3)}if(U(it,vt=>1.068+.054*te(vt),.067,dn,.022,M),g)for(let vt=0;vt<4;vt++)U(Z,ut=>.498+vt*.091+.059*te(ut+pn*vt),.051,st,.019+.009*(vt%2),M);if(U(Z,vt=>.272+.041*pe(vt-D*.741),.046,dn,.019,M),E(Z(D*1.027,.339,.033),.032,.033,.039,qe),C("metal",V),E(it(D*1.19,1.173,.031),.021,.051,.047,qe),h){let vt=(ut,Tt,Lt=0)=>{let kt=Q(1.213*ut,1.324+.524*Tt-.128*(1-nn(ut))*(1-Tt)-.073*nn(ut)*Tt,Lt+.038+.046*(1-nn(ut))-.017*Tt);return kt[2]=.057+(.32+.031*te(Tt*pn)+Lt)*(1-.619*nn(ut)),kt};for(let ut=-4;ut<4;ut++){L((Tt,Lt)=>vt((ut+Lt)/4,Tt),9,nn(ut+.5)>3?Xo:Kr);for(let Tt of[.042,.905])L((Lt,kt)=>vt((ut+kt)/4,Tt+.052*Lt,.013),2,qe)}for(let ut of[-1,1])i.tri(vt(ut*.263,.631,.022),vt(0,.881,.022),vt(0,.431,.022),ut<0?v:xl),E(vt(ut*.777,.511,.02),.018,.021,.016,qe,6,4)}let ht=g?r:u?S:h?zt(Kr,.76):T,dt=p&&g?null:ht;C(g?"skin":"cloth",G);let pt=w([[3.612,.143,.153,.012,ht,D*1.003],[3.756,.174,.173,-.024,ht,D*.973],[3.842,.166,.189,-.068,ht,D*.955],[3.946,.169,.159,-.041,ht,D*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,ht,D*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,ht,D*.889,.009],[4.389,.207,.218,-.033,ht,D*.849,.008],[4.542,.249,.262,-.029,dt,D*.821],[4.702,.277,.292,-.013,dt,D*.787],[4.816,.244,.257,-.01,dt,D*.753],[4.896,.156,.171,-.03,dt,D*.707],[4.91,.04,.034,-.02,null,D*.674]],M,5);if(p||!g){C("cloth",G);let vt=g?4.344:3.892,ut=u?T:S,Tt=[[0,.008,T],[.031,.054,v],[.074,.067,ut],[.153,.079,ut],[.173,.026,zt(ut,.61)],[.224,.054,ut],[.316,.036,ut],[.407,.047,ut],[.485,.051,ut],[.536,.045,ut],[.571,.028,ut]];for(let Lt=1;Lt<Tt.length;Lt++)L((kt,Dt)=>{let[Nt,bt]=Tt[Lt-1+Dt],Pt=xi(0,-te(kt*un)*D),ft=bt*(.95-.61*Pt)+.01*te(18*kt);return pt(kt*un,gr(4.902,vt+Nt*(g?1.018:1)+.036*pe(un*kt)+.042*te(kt*un*D+7*Nt)),ft)},M,Tt[Lt-1][2]);if(g){let Lt=kt=>pt(kt*un,gr(4.902,vt+.581278+.036*pe(un*kt)+.042*te(kt*un*D+3.997)),.028*(.95-.61*xi(0,-te(un*kt)*D))+.01*te(18*kt));L((kt,Dt)=>Dt?[D*.641,4.954,-.019]:Lt(kt),M,S)}}if(h||u){let vt=u?.342:D===1?.354:.319,ut=u?4.247:D===1?4.351:4.503,Tt=u?5.019:D===1?5.054:5.012;C(u?"silk":"suede",u?G:"pauldron"+A);let Lt=u?T:Vs,kt=w([[ut-.03,.224,.257,-.022,Vs,D*.856,.008,.047],[ut,vt+.051,vt+.054,-.023,Lt,D*.857,.009,.042],[ut+.066,vt+.038,vt+.045,-.02,v,D*.858,.009,.041],[ut+.104,vt+.029,vt+.037,-.02,Lt,D*.833,.009,.032],[Tt-.249,vt+.056,vt+.051,-.017,zt(Lt,1.19),D*.782,.006,.036],[Tt-.129,vt,vt+.018,-.022,u?T:Kr,D*.726,.014,.026],[Tt-.056,vt*.887,vt*.731,-.014,Lt,D*.653,.016,.013],[Tt,.238,.226,-.01,Lt,D*.588],[Tt-.032,.008,.006,-.013,null,D*.558]],M,6,!1,(Dt,Nt)=>((u?.143:.102)*pe(Dt+D*1.02)+.04*pe(Dt*2-D*.35))*xi(0,1-(Nt-ut)*1.811));if(u){U(kt,ut+.152,.03,v,.02,M);for(let Dt=0;Dt<M;Dt++){let Nt=un*Dt/M,bt=(Pt,ft)=>kt(Nt+un*Pt/M,ut+ft,.03);i.tri(bt(-.357,.167),bt(0,.229),bt(.357,.167),v)}}else{C("suede","pauldron"+A);let Dt=(Nt,bt,Pt=0)=>{let ft=2*Nt-1;return kt(D*(1.143+1.596*ft),Hs(ut+.159+.112*nn(ft),Tt-.074-.086*ft*ft,bt),.048+Pt+.048*(1-nn(ft)))};for(let Nt of[0,1])L((bt,Pt)=>Dt(bt,Nt,-.113*Pt),18,Nt?Vs:dn),L((bt,Pt)=>Dt(Nt,bt,-.061*Pt),4,Vs);for(let Nt=0;Nt<5;Nt++)L((bt,Pt)=>Dt(bt,(Nt+Pt)/5),18,zt(Kr,.743+Nt*.109));if(L((Nt,bt)=>Dt(Nt,.822+.146*bt,.006),18,zt(Xo,1.25)),C("metal","pauldron"+A),L((Nt,bt)=>Dt(Nt,.09*bt,.013),18,zt(v,.752)),o||L((Nt,bt)=>Dt(Nt,.753+.026*bt,.012),18,zt(qe,.795)),e&&D===1)for(let Nt=0;Nt<3;Nt++){let bt=.246+.064*Nt,Pt=(ft,At)=>Dt(bt+.029*ft,.37+At*.137,.014);i.tri(Pt(-1,0),Pt(0,1),Pt(0,-1),v),i.tri(Pt(1,0),Pt(0,1),Pt(0,-1),qe)}for(let Nt=0;Nt<3;Nt++)E(kt((.181+.766*Nt)*D,ut+.109,.011),.028,.031,.026,qe,6,3)}}let Ct=h?dn:r;C("leather",G);let wt=w([[2.996,.117,.148,.126,qo,D*1.035],[3.052,.136,.159,.107,yn,D*1.036],[3.191,.156,.163,.089,J,D*1.033,.012,.011],[3.257,.159,.164,.061,yn,D*1.031,.01,-.013],[3.432,.19,.198,.033,J,D*1.012,.006,.023],[3.569,.21,.209,.013,yn,D*.995,.012,.052],[3.662,.209,.213,-.007,dn,D*.992,.003,.041],[3.713,.148,.136,-.01,null,D*.99]],M,5);if(e||u){C("suede",G);let vt=(ut,Tt,Lt=0)=>wt(ut+D*.56,3.157+.437*Tt+.064*nn(ut),.028+.036*(1-nn(ut))+Lt);for(let ut=-3;ut<3;ut++)L((Tt,Lt)=>vt((ut+Lt)*.269,Tt),5,zt(e?Kr:T,1-.15*nn(ut+.5)));for(let ut of[.051,.873])L((Tt,Lt)=>vt((Tt-.5)*1.611,ut+.032*Lt,.019),6,v);for(let ut of[-1,1])i.tri(vt(ut*.376,.463,.019),vt(0,.678,.02),vt(0,.183,.014),ut===1?v:qe);C("leather",G)}for(let vt of[3.098,3.503])U(wt,ut=>vt+.062*pe(ut),.074,g?yn:dn,.023,M);for(let vt=0;vt<3;vt++)E(wt(1.247*D,3.178+vt*.171,.014),.024,.028,.028,qe,6,3);let It=h;C(It?"leather":"skin",X),w([[2.704,.071,.127,.16,Ct,D*1.035],[2.779,.096,.17,.158,Ct,D*1.055],[2.904,.099,.167,.147,Ct,D*1.055],[2.999,.1,.133,.13,Ct,D*1.041],[3.073,.099,.123,.121,null,D*1.035]],e?10:7),e&&E([D*1.138,2.869,.134],.022,.066,.073,qe,8,3),C(!It||e?"skin":"leather","fingers"+A);for(let vt=0;vt<4;vt++){let ut=.274-.079*vt,Tt=2.473+.029*nn(vt-1)+.023*(vt===3),Lt=e?r:It?dn:r;w([[Tt,.007,.008,ut+.014,Lt,D*.928],[Tt+.031,.029,.03,ut+.014,Lt,D*.946],[Tt+.101,.032,.034,ut+.014,zt(Lt,.87),D*1.009],[2.717,.04,.04,ut,It?dn:Lt,D*1.048],[2.775,.029,.031,ut-.005,null,D*1.049]],e?7:5)}C(It?"leather":"skin",X),w([[2.636,.01,.012,.309,Ct,D*.922],[2.729,.045,.043,.322,Ct,D*.935],[2.824,.057,.051,.302,Ct,D*.973],[2.936,.051,.065,.231,null,D*1.033]],e?8:6)}}var{sin:jo,cos:vl,PI:yl,pow:e6,abs:Va,exp:ud,sqrt:g7,min:n6,max:dd}=Math,Gs=(i,t,e)=>new St(i).lerp(new St(t),e);function Mh(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),h=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,f=e?157:t?155:152+(s%4-2)*3;return{square:o,width:l,beard:c,hood:h,side:u,eye:f}}function i6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:l,seed:c}=i,{beard:h,hood:u,eye:f}=t,d=document.createElement("canvas"),p=l?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),x=(k,z,H)=>"#"+Gs(k,z,H).getHexString(),m=(k,z)=>"#"+new St(k).multiplyScalar(z).getHexString(),b=x(e,"#fff0c9",.26),T=x(e,"#ffe8bd",.17),v=x(e,"#a73d31",.54),S=m(x(e,"#662e39",.51),.59),_=x(e,"#b14b3e",.37),M=m(x(S,"#281824",.57),.59),C=x("#190f19",n,.043),w=m(x("#26161a",n,o?.45:.36),.59),E=(k,z,H=1)=>{g.globalAlpha=H,g.fillStyle=k,g.fill(new Path2D(z)),g.globalAlpha=1},L=(k,z,H,B,U,R=1)=>{g.fillStyle=k,g.globalAlpha=R,g.beginPath(),g.ellipse(z,H,B,U,0,0,2*yl),g.fill(),g.globalAlpha=1};function W(k,z,H,B,U,R=1,O=0){g.save(),g.translate(z,H),g.rotate(O),g.scale(B,U);let F=g.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,k),F.addColorStop(1,k+"00"),g.fillStyle=F,g.globalAlpha=R,g.fillRect(-1,-1,2,2),g.restore()}function y(k,z,...H){let B=g.createLinearGradient(0,k,0,z);return H.forEach((U,R)=>B.addColorStop(R/(H.length-1),U)),B}for(let k of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,k*p),g.fillStyle=y(93,995,S,e,e,_,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),W(T,-10,380,306,218,.61),W(S,0,269,399,138,u?.76:.25);for(let H of[-1,1]){let U=function(){return y(-24,30,x(w,n,.21),w,C)};if(g.save(),g.scale(H,1),E(S,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(b,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),W(v,226,645,163,106,.32,-.28),W(T,242,605,83,49,.461,-.25),W(S,180,521,147,95,.72,-.19),W(M,119,505,91,72,.57,-.37),E(S,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(T,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(S,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),W(M,124,800,16,9,.31),g.save(),g.translate(f,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:l?-.084:.037*jo(c*12)),E(M,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),k)E(C,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(x(_,T,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let R="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(R)),g.fillStyle=y(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),L("#201724",0,0,35,39),L(y(-32,33,"#120f1e","#15121a",s,x(s,"#f2ca78",.56)),0,0,29,33),L("#120e17",0,-2,16,20);for(let O=0;O<8;O++)L("#ffe8ad",21*vl(.5+O*.31),26*jo(.5+O*.31),1.1,2.1,.31);L("#fff5d7",-11*H,-7,5.7,5.7),L("#ffe8b3",13*H,9,2,2,.73),g.restore(),E(C,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(M,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(S,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(b,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&E(S,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let B=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(H===1?9:-3)),g.rotate(B+(l?.032*H:.073*H)),g.scale(r?.907:.98,r?.64:l?1:.96),E(U(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(w,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}W(T,-7,598,29,101,.67),E(_,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(S,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(M,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),W("#ffe4b1",-15,659,38,12,.67),E(S,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:h?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let z=x(v,"#762838",r?.55:.32);if(E(z,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(x(z,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),W(M,132,-12,21,9,.37,-.35),W(M,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),W("#ffce9e",-8,21,59,7,.59),g.restore(),W(M,0,850,98,21,.57),W(T,-9,908,126,66,.57),h||!r&&!a){E(w,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",h?.83:l?.23:.097);for(let B=0;B<475;B++){let U=333*jo(491.14*B),R=696+292*Va(vl(38.63*B+c));R>878-.42*Va(U)&&Va(U)<288&&L(M,U,R,1.2,3.7,.26)}}if(r){for(let H=0;H<19;H++){let B=(141+92*vl(H*114))*(H%2?1:-1),U=638+jo(H*24.4)*23;L(S,B,U,3.1,2.8,.33)}l&&L(M,-173,730,6.2,6.1,.73)}l&&(E(S,"M-203 367 L-164 486 L-173 487Z",.84),E(T,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let I=new Li(d);return I.colorSpace=In,I.anisotropy=4,I}function pd(i,t){let e=Mh(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([u,f,d,p,g],x)=>{let m=yl*(2*x-1),b=Math.sign(m)*yl*e6(Va(m)/yl,1.38),T=n6(1,dd(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&o[u]&&([f,d,p]=o[u]);let v=f*(1+T*(s?e.beard?.021:.029:t.hero?-.222:-.265))*jo(b)*n,S=Va(v),_=6.225-915e-6*u+(s?0:.062*T**1.19),M=vl(b),w=(d+p)*.5+(d-p)*M*.5;if(M>0){let E=(W,y,I,k)=>ud(-(((S-W)/I)**2+((u-y)/k)**2)),L=1-ud(-((M/.47)**2));w+=L*(s?42:26)*jo(b)**2,w+=g*(s?t.job==="gardener"?.76:1:.684)*dd(0,1-(S/(u<648?58:t.job==="gardener"?91:72))**1.42),w+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),w+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),w+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),w+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),w-=6*E(36,795,93,9),w+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[v*915e-6,_,w*915e-6,.5+(M>0?v:v<0?-449:449)*.001,1-u*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let h;for(let u of a){let f=Array.from({length:c+1},(d,p)=>l(u,p/c));if(h)for(let d=0;d<c;d++)i.quad(h[d],f[d],f[d+1],h[d+1],"#ffffff");h=f}return i6(t,e)}var{PI:Un,sin:Qt,cos:Re,abs:os,sqrt:s6,max:Ws,min:wh}=Math,je=2*Un,Yo="#c08a4a",md="#f3d594";function vi(i,t){return new St(i).multiplyScalar(t)}function Sh(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function gd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:l,east:c}=t,{width:h,side:u,beard:f,hood:d}=Mh(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?r?"#54242c":"#753824":Gs(s,"#46201b",.26),x=Gs(g,"#140f1c",p?.34:.45),m=Gs(g,p?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),b=W=>i.part(W,"head");function T(W,y,I,k){let z;for(let H=0;H<=y;H++){let B=H/y,U=[];for(let R=0;R<=W;R++){let O=R/W;if(U.push([I(O,B),k(O,B)]),z&&R){let F=[z[R-1],z[R],U[R],U[R-1]];i.quad(...F.map(D=>D[0]),F.map(D=>D[1]))}}z=U}}let v=(W,y,I,k,z,H,B,U=12,R=7)=>T(U,R,(O,F)=>[W+k*Qt(Un*F)*Qt(je*O),y-z*Re(Un*F),I+H*Qt(Un*F)*Re(je*O)],(O,F)=>vi(B,.55+.65*F));function S(W,y,I,k=10,z=5){let H,B;for(let U=0;U<=k;U++){let R=U/k,O=new at(...W(R)),F=typeof y=="function"?y(R):y,D=new at(...W(R+1e-4)).sub(new at(...W(R-1e-4))).normalize();B||(B=os(D.y)<.93?new at(0,1,0):new at(1,0,0));let A=D.clone().cross(B).normalize();B=A.clone().cross(D).normalize();let V=Array.from({length:z},(G,X)=>O.clone().addScaledVector(A,F*Re(X*je/z)).addScaledVector(B,F*Qt(X*je/z)).toArray());if(H)for(let G=0;G<z;G++){let X=(G+1)%z;i.quad(H[G],V[G],V[X],H[X],I)}H=V}}let _=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],M=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],C=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function w(W,y,I,k,z,H,B=x,U=.54,R=0,O=0){let F=$=>Sh(W,y,I,k,$),D=t.plain||z<.036?C:O&&e?_:M,A=D.length,V=t.plain?4:O?e?11:8:z<.04?5:e?8:6,G=[],X=new at(...H).normalize(),Y=null;for(let $=0;$<=V;$++){let P=$/V,N=new at(...F(P+1e-4)).sub(new at(...F(P-1e-4))).normalize(),Q=X.clone().cross(N).normalize();Y&&(Y.dot(Q)<0&&Q.negate(),Q.lerp(Y,.58).addScaledVector(N,-.58*Y.dot(N)).normalize()),Y=Q;let K=Q.clone().applyAxisAngle(N,R*(P-.31)),q=N.clone().cross(K).normalize(),tt=z*(.36+.867*Qt(Un*(.174+.826*P)))*(1-P**2.04)*wh(1,.17+5*P);G.push([new at(...F(P)),K,q,tt])}T(A,V,($,P)=>{let[N,Q,K,q]=G[Math.round(P*V)],[tt,lt]=D[Math.round($*A)%A];return N.clone().addScaledVector(Q,q*tt).addScaledVector(K,q*U*lt).toArray()},($,P)=>{let[N,Q,K]=D[Math.round($*A)%A],q=Ws(0,Q),tt=Ws(0,1-os((P-.36-.12*N+.046*Qt(W[1]*57))*4.1)),lt=os(N+.28)<.2?.21:.035,ot=q*(lt+tt*tt*.28)*(O?1:.49);return vi(Gs(B,m,ot),K*(.58+.644*Qt(Un*(.086+.91*P))))})}for(let W of[-1,1]){b("skin");let y=W*.327*h;if(v(y,5.697,-.012,.062,.114,.068,Gs(n,"#993d2c",.19),9,5),v(y+W*.023,5.708,.03,.032,.071,.025,Gs(n,"#6f2827",.53),7,5),S(I=>[y+W*(.015+.026*Qt(I*Un)),5.782-.117*I,.042+.013*Re(I*Un)],I=>.015*(1-.6*I),n,6,4),e&&W===-1||r&&!d||l==="sailor"){b("metal");let I=y+W*.017;v(I,5.613,.028,.02,.021,.026,md,7,4),S(k=>[I+.033*Re(k*je),5.565+.052*Qt(k*je),.028+.023*Re(k*je)],.008,Yo,12,4),e&&v(I,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}b("hair");let E=(W,y)=>{let I=W*je,k=Re(I),z=1.671-.71*k+.103*Ws(0,1-os(k)*2)+.031*Qt(5*I),H=y*z,B=.48+.55*Ws(0,-k),U=.5+.5*Re(I*17+2.3*y+Qt(7*I+y*5)),R=.5+.5*Qt(Un*wh(1,y*1.32)),O=d?0:(.031*U+.022)*R*B*Ws(0,1-os(y-.54)*3.12);return[(.364*h+O)*Qt(I)*Qt(H),5.771+(.517+O)*Re(H),-.037+(.471+O)*Re(I)*Qt(H)]};T(e?48:t.plain||d?22:36,10,E,(W,y)=>vi(x,(1.31-.41*y+.143*Qt(je*17*W+y*3.1))*(.95+.19*Re(je*W))));let L=l==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let y of[-1,1]){w([y*.265,6.039,.198],[y*.353,5.957,.146],[y*.347,5.765,.148],[y*.289,5.664,.178],.078,[y,0,.47],x,.45,-y*.49),w([y*.257,5.982,.211],[y*.346,5.892,.203],[y*.316,5.831,.178],[y*.303,5.732,.217],.036,[y,0,.47],g,.58,-y*.38);for(let I=0;I<3;I++){let k=5.94+I*.077;w([y*(.267-I*.038),k+.01,.212],[y*.458,k+.079,.047],[y*.399,k+.021,-.218],[y*(.215-I*.065),k-.182,-.379],.088,[y,.23,0],I===2?g:x,.49,.39*y,I===2)}for(let I=0;I<4;I++){let k=.134+I*.286,z=Qt(k),H=Re(k),B=y*z,U=.037*Qt(13*k+y),R=.043*Re(17*k-y);e?(w([B*.327,5.757,-.396*H],[B*.434,5.604,-.519*H],[B*.264+R,5.481,-.376*H],[B*.266-.039,5.366+.035*I+U,-.286*H],.083,[B,0,-H],x,.328,.525*y),w([B*.244,6.172,-.231*H],[B*.457+R,6.015,-.548*H],[B*.446,5.793+U,-.578*H],[B*.291+.067,5.654+.025*I+U,-.41*H],.117,[B,.248,-H],x,.52,.671*y)):w([B*.259,6.093,-.228*H],[B*.478+R,5.918,-.638*H],[B*.406,5.606,-.518*H],[B*.261+.054,5.391+.039*I+U,-.313*H],.119,[B,.113,-H],x,.478,.596*y,I%2===1)}w([y*.237,6.017,.233],[y*.323,6.027,.251],[y*.406,5.873,.111],[y*.37,5.864,-.12],.069,[y,.153,.619],x,.539,y*.634),e&&w([y*.176,6.067,.216],[y*.221,6.129,.374],[y*.336,5.962,.168],[y*.393,5.936,.05],.089,[y,.153,.613],x,.524,y*.646)}let W=(y,I,k,z,H,B=.55,U=g,R=.21,O=[0,.65,1])=>w(...[y,I,k,z].map(([F,D,A])=>[u*F,D,A]),H,[u*O[0],O[1],O[2]],U,B,u*R,1);if(L){for(let y=-2;y<=2;y++){let I=y*.124,k=.04*y*y-.022*y;w([I,6.018-k*.32,.219-.027*y*y],[I*1.081-.084,6.395-k,.256],[I+.062,6.346-k*.74,-.322],[I*.22,6.072,-.458],.124,[I,1,.16],y===1?x:g,.62,-I*.76,1)}W([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,x,-.38),W([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),W([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),W([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,x,-.57),W([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||W([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,x,14,7);for(let y of[-1,1]){let I=y*u;for(let k=0;k<3;k++){let z=k/2;w([I*(.288-.156*z),5.983+.143*z,.141],[I*(.437-.172*z),6.175+.153*z,-.039],[I*(.363-.14*z),6.012+.23*z,-.359],[I*(.167-.163*z),5.817+.092*z,-.491],.131,[I*(1-z),.41+z,-.48],k===1?g:x,.619,-I*.55,k===1)}w([I*.253,6.125,-.194],[I*.201,6.082,-.482],[I*.006,5.912,-.549],[-I*.149,5.738,-.492],.126,[I*.59,.21,-1],x,.49,-I*.55,1)}W([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),W([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,x,.56,[-1,.682,.216]),W([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,x,.68,[0,1,.2]),W([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),W([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),W([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,x,-.24),W([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),W([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,x,-.37),W([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),W([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,x,-.25,[.823,.84,.44]),W([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),W([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,x,.5),t.plain||(W([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),W([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),W([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),W([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(L||r){v(0,6.056,-.469,.166,.173,.148,x);for(let y=0;y<4;y++){let I=y*Un*.5+.219,k=(z,H,B)=>[z*Re(I)-H*Qt(I),6.049+z*Qt(I)+H*Re(I),-.46+B];w(k(-.131,-.086,.073),k(-.22,.196,.024),k(.108,.239,-.186),k(.135,-.065,-.097),.11,[-Qt(I),Re(I),-1],g,.66,.424,1)}b("metal"),S(y=>[.177*Re(y*je),6.029+.149*Qt(y*je),-.389+.063*Qt(y*je)],.021,Yo,16,5),b("hair")}}if(e&&!r){b("silk");let W=(y,I)=>{let k=je*y,z=Re(k),H=Qt(k),B=.382+.015*Qt(Un*I)+.005*Qt(2*je*I+.9*H);return[B*H,5.796+.134*z+.093*I+.036*H-.018*Qt(I*Un+k*2),-.045+(B+.088)*z]};T(50,7,W,(y,I)=>vi("#992834",.73+.29*Qt(I*je*1.8+3*Qt(8*y))+.19*I)),S(y=>W(y,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let y=0;y<2;y++){let I=k=>Sh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*y,5.41+.416*y,-.61],[.468+.18*y,5.212+.309*y,-.48-.19*y],k);T(5,10,(k,z)=>{let[H,B,U]=I(z),R=k-.5;return[H+.105*R,B+R*.123*(y?-1:.33)+.086*R*R*z,U+R*.096+.019*Qt(je*k+z)]},(k,z)=>vi(y?"#862331":"#a62b32",.81+.29*Re(k*je+z*5)))}b("metal"),S(y=>[.268+.059*Qt(y*je),5.692+.047*Re(y*je),-.466+.036*Qt(y*je)],.013,Yo,17,5),b("hair")}if(e&&r){let W="#222435",y="#4b3025",I="#802336";for(let O of[-1,1])w([.197*O,5.978,.226],[.359*O,5.819,.221],[O*.222,5.639,.254],[O*.331,5.367,.319],.07,[O,.21,.65],g,.621,.588*O,1),w([.231*O,5.951,.224],[.37*O,5.819,.196],[O*.251,5.558,.234],[O*.222,5.484,.352],.03,[O,.21,.65],x,.539,.318*O),w([.259*O,5.972,-.117],[.416*O,5.745,-.219],[.304*O,5.446,-.107],[.407*O,5.196,-.201],.141,[O,0,0],g,.55,.73*O,1),w([.221*O,5.95,-.184],[.482*O,5.688,-.312],[.29*O,5.388,-.361],[.474*O,5.256,-.408],.135,[O,0,-.6],x,.54,.554*O,1),w([.243*O,5.928,-.125],[.433*O,5.692,-.124],[.289*O,5.442,-.01],[.366*O,5.241,-.098],.078,[O,.093,.368],g,.58,.627*O,1),w([.294*O,5.815,-.134],[.439*O,5.652,-.241],[.359*O,5.376,-.129],[.471*O,5.277,-.207],.069,[O,0,.077],g,.54,.679*O,1);for(let O=-3;O<=3;O++){let F=.356*O,D=Qt(F),A=Re(F),V=.12*Qt(17*F);w([.337*D,5.993,-.351*A],[.389*D+V,5.73,-.617*A],[.419*D+.12-V,5.448,-.536*A],[.356*D+.084-V,5.204+.068*Qt(19*F),-.381*A],.131,[D,0,-A],O%2?x:g,.571,.593,1),O%2&&w([D*.325,5.761,-.297*A],[D*.445+.13,5.628,-.627*A],[D*.462+.103,5.431,-.533*A],[D*.412-.065,5.247,-.53*A],.058,[D,0,-A],g,.607,.8,1)}w([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),w([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],x,.66,-.27),b("silk");let k=(O,F,D)=>{let A=je*O,V=Qt(A),G=Re(A);return[V*F,5.965+.052*V+.025*G+D,-.044+G*(F+.061)]};T(48,7,(O,F)=>k(O,.371+.018*Qt(Un*F),-.049+.19*F+.014*Qt(F*Un+je*O)),(O,F)=>vi(I,.98+.26*Qt(O*9.4+F*12))),T(48,10,(O,F)=>{let D=s6(1-F*F),A=O*je;return[.393*D*Qt(A),6.017+.369*F+D*(.052*Qt(A)+.025*Re(A)),-.044+.454*D*Re(A)]},(O,F)=>vi(W,.61+.77*F));let z=(O,F)=>{let D=O*je,A=.5+.5*Re(D*3-.19),V=.354+.355*F+.112*F*(1-A)-.23*F*F*A;return k(O,V,.072-.181*F+.151*F*F+.343*F**2.54*A)};b("leather"),T(72,12,z,(O,F)=>vi(W,.64+.52*F+.22*Re(O*19))),S(O=>z(O,1),.025,y,84,7),b("silk"),S(O=>z(O,.998),.019,"#b98652",84,6),S(O=>z(O,.91),.006,Yo,84,5),b("metal");let[H,B,U]=z(.012,.814);v(H,B,U+.012,.089,.098,.026,Yo,10,5),v(H,B,U+.035,.067,.071,.018,"#163b48",10,5);for(let O=0;O<8;O++){let F=(A,V,G)=>[H+V*Qt(A),B+V*Re(A),U+G],D=O*Un/4;i.tri(F(D-.74,.021,.058),F(D+.74,.021,.058),F(D,O%2?.049:.09,.062),O%2?Yo:md)}v(H,B,U+.063,.02,.021,.017,"#34bcba",8,4),b("silk");let R=O=>Sh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],O);T(8,23,(O,F)=>{let[D,A,V]=R(F),G=2*O-1,X=G*.117*(1-.17*Re(53*F))*Qt(Un*F)**.76;return[D+X,A-.085*os(X)*4+.039*Qt(23*F)*X,V+.62*X]},(O,F)=>vi(Gs("#137e84","#7fc6b1",F*F),O<.5?.62:1.03)),S(R,O=>.01*(1-.92*O),"#deba73",21,5)}if(f){let W=(y,I)=>{let k=os(y),z=1-I,H=(.335*z+.216*I+.028*Qt(Un*I))*Qt(y*1.54),U=(5.424+.317*k**1.418+.025*Ws(0,1-os(y)*13))*z+(5.221+.218*k**2)*I,R=.036+.326*Re(1.515*y)+.042*Qt(I*Un)-.054*I**3-.087*k*I;return[h*H,U,R]};T(e?36:20,7,(y,I)=>W(2*y-1,I),(y,I)=>vi(x,.79-.39*I+.1*Qt(68*y))),v(0,5.371,.212,.22,.135,.136,x,14,6);for(let y=-4;y<=4;y++){let I=y*.215,k=W(I,0),z=W(I,.37),H=W(I*.948,.767),B=W(I*.812,1);B[1]+=.017*Qt(y*7)+.025*os(I)-.009,H[0]+=.021*Qt(y*7),B[0]*=.743,B[2]-=.017,k[2]-=.021,k[1]+=.008,z[2]+=.013*Qt(y*3.23),w(k,z,H,B,.064+.014*(1-os(I)),[I*1.45,-.1,1-os(I)],x,.487,.31,y%2===0&&e)}for(let y of[-1,1])w([.257*y,5.673,.005],[.341*y,5.548,-.064],[.278*y,5.422,.017],[y*.123,5.301,.223],.122,[y,-.436,0],x,.497,.23),w([.326*y,5.749,.106],[.354*y,5.589,.077],[.313*y,5.441,.209],[y*.112,5.321,.298],.077,[y,0,.431],x,.53,.49*y,1),w([.244*y,5.598,.153],[.312*y,5.535,.244],[.228*y,5.407,.329],[.071*y,5.282,.362],.071,[y,0,.58],x,.473,.453*y),w([.276*y,5.666,.125],[.376*y,5.578,.109],[.311*y,5.418,.256],[y*.134,5.274,.339],.073,[y,0,.433],x,.484,.69*y),w([.299*y,5.61,.186],[.291*y,5.53,.219],[.263*y,5.405,.34],[y*.107,5.286,.352],.059,[y,0,.717],x,.56,.63*y,1),w([.298*y,5.619,.155],[.299*y,5.568,.21],[.267*y,5.456,.292],[y*.231,5.439,.333],.041,[y,0,.7],x,.42,.221*y),w([.001*y,5.555,.355],[.053*y,5.558,.422],[.12*y,5.511,.388],[.204*y,5.474,.316],.047,[0,0,1],x,.661,.39*y,1),w([.009*y,5.548,.353],[.036*y,5.553,.407],[.125*y,5.507,.411],[.172*y,5.452,.329],.023,[0,0,1],x,.533,.56*y)}if(d){for(let k of[-1,1])w([k*.008,6.222,.14],[k*.091,6.045,.434],[k*.265,5.964,.34],[k*.275,5.672,.225],.093,[k*.41,.224,1],g,.607,.29*k,1),w([k*.048,6.154,.115],[k*.047,6.023,.432],[k*.236,5.928,.398],[k*.259,5.729,.259],.064,[k*.31,.29,1],x,.55,.59*k,1),w([k*.216,5.988,.196],[k*.299,5.757,.241],[k*.243,5.448,.271],[k*.346,5.214,.358],.088,[.47*k,0,1],x,.61,-.48*k,1),w([k*.251,5.946,.154],[k*.317,5.632,.297],[k*.236,5.451,.296],[k*.274,5.131+.066*k,.359],.062,[.41*k,0,1],g,.654,.48*k,1),w([k*.172,6.021,.178],[k*.264,5.848,.342],[k*.317,5.718,.345],[k*.234,5.443,.32],.038,[k*.327,0,1],g,.611,.481*k,1),w([k*.038,6.119,.21],[k*.079,6.049,.44],[k*.256,5.909,.397],[k*.247,5.823,.326],.024,[k*.4,.23,1],g,.646,.135);i.part("cloth","neck");let W=t.b?.culture==="roma"?"#412735":"#523650",y=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],I=(k,z,H=0)=>{let B=z*(y.length-1),U=Ws(0,wh(y.length-2,Math.floor(B))),R=B-U,[O,F,D,A]=y[U].map((Y,$)=>Y*(1-R)+y[U+1][$]*R),V=A+(je-2*A)*k,G=Re(V),X=(.038*Re(V*7+z*4)+.021*Qt(V*4-z*5))*(1-z);return z>.9999?[0,6.371+H,-.07]:[(F+X+H)*Qt(V),O+.024*G-.054*Ws(0,(z-.707)*3.4)*G,-.07+(D+X+H)*G+.121*Ws(0,G)**3]};T(34,12,I,(k,z)=>vi(W,.58+.51*z+.129*Qt(k*41+4*z)+.09*Re(k*17-z*6))),T(34,12,(k,z)=>I(k,z,-.039),()=>vi(W,.245));for(let k of[0,1]){let z=(H,B)=>I(k,H*.83333333,B);T(3,18,(H,B)=>z(B,-.04+.041*H),(H,B)=>vi(W,.22+.42*H)),S(H=>z(H,-.013),.027,vi(W,1.41),20,6),i.part("silk","neck"),S(H=>z(H,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Ml,sin:Pe,cos:Di,abs:Zo,max:Ah,min:Ch,acos:xd,atan2:Ga,hypot:wl,floor:r6}=Math,o6=Ml*2,Xs=i=>Ah(0,Ch(1,i));function Ye(i,t,e){let n=Xs((e-i)/(t-i));return n*n*(3-2*n)}function a6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function vd(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*Xs((i-.296)/2.784):s;return i+a-(e?r*Xs((4.52-i)/1.47):0)}function c6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,vd(a,t,l,c));let h=c&&a>.296&&a<3.08?1+t.rise/2.784:l&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(h!==1){let u=n.getX(r),f=n.getY(r)/h,d=n.getZ(r),p=1/(wl(u,f,d)||1);n.setXYZ(r,u*p,f*p,d*p)}}}function l6(i,t){let e={},n=[];function s(u,f,d,p,g){let x=e[u]=new Wr;x.name=u;let m=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),b=u.startsWith("shin")||u.startsWith("foot");return x.userData.anchor=new at(d,vd(p,t,m,b),g),x.position.copy(x.userData.anchor),f&&x.position.sub(f.userData.anchor),(f||i).add(x),x.userData.index=n.length,n.push(x),x}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),l=s("hem",o,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let u of[-1,1]){let f=u<0?"-":"+",d=s("thigh"+f,r,u*.335,3.08,0),p=s("shin"+f,d,u*.35,1.668,.07);s("foot"+f,p,u*.36,.296,0);let g=s("upper"+f,a,u*.755,4.765,0);s("plate"+f,a,u*.66,4.785,-.014);let x=s("forearm"+f,g,u*.951,3.853,-.06),m=s("hand"+f,x,u*1.035,3.05,.122);s("fingers"+f,m,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let h=new Fo(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function f6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,u,f){a[l]=t[h].userData.index,o[l++]=1-f,f>0&&(a[l]=t[u].userData.index,o[l++]=f)}for(let h=0;h<r;h++){l=h*4;let u=s.getX(h),f=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(f>5.19?"head":Zo(u)>.761&&f>2.43?"arm"+p:f<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",Ye(4.96,5.39,f));break;case"torso":c("hips","chest",Ye(3.19,4.01,f));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,Ye(2.798,2.705,f));break;case"cape":f>4.56?c("chest","cape",Ye(4.88,4.56,f)):f>3.88?c("cape","hem",Ye(4.38,3.88,f)):c("hem","cape"+p,Ye(3.88,3.09,f)*Ye(.04,.53,Zo(u)));break;case"scarf":d>-.93?c("chest","scarf",Ye(-.29,-.93,d)):c("scarf","tip",Ye(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(f>4.35){let m=Ye(.492,.81,Zo(u))*Ye(5.1,4.58,f);c("chest","upper"+x,Ah(m,Ye(4.78,4.4,f)))}else f>3.45?c("upper"+x,"forearm"+x,Ye(4.12,3.59,f)):c("forearm"+x,"hand"+x,Ye(3.19,2.945,f));break}case"leg-":case"leg+":{let x=g[3];f>2.19?c("hips","thigh"+x,Ye(3.154,2.72,f)):f>.82?c("thigh"+x,"shin"+x,Ye(1.95,1.386,f)):c("shin"+x,"foot"+x,Ye(.52,.214,f));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),Ye(3.17,2.55,f));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new fr(a,4)),i.setAttribute("skinWeight",new $t(o,4)),c6(i,e),delete i.userData.bones}var h6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],u6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function d6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Th=new at(1,0,0),Eh=new at(0,0,1),bl=new at,Ha=new ye,_l=new ye;function p6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:wl(t.y,t.z),lowLen:wl(e.y,e.z),highAngle:Ga(t.z,-t.y),lowAngle:Ga(-e.z,-e.y)}}function m6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:l,lowAngle:c}=r,h=i["thigh"+t],u=i["shin"+t],f=i["foot"+t],d=n.pitch*s,p=.291*Di(d)+(d>0?.452:-.184)*Pe(d)+n.lift*s;bl.copy(h.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-bl.x,x=d>0?.452:-.184,m=bl.y-p,b=n.z-bl.z+.291*Pe(d)+x*(1-Di(d)),T=Math.sqrt(g*g+m*m-.025*.025),v=Ch(a+o-2e-4,wl(T,b)),S=Ga(g,m)-Ga(e*.025,T),_=Ga(-b,T),M=_-xd((a*a+v*v-o*o)/(2*a*v))+l,C=_+xd((o*o+v*v-a*a)/(2*o*v))-c;_l.setFromAxisAngle(Eh,S).multiply(Ha.setFromAxisAngle(Th,M)),h.quaternion.copy(i.hips.quaternion).invert().multiply(_l),u.rotation.x=C-M,_l.multiply(u.quaternion),f.rotation.set(d,e*n.yaw,0,"YXZ"),f.quaternion.premultiply(_l.invert())}function g6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new at,o=new at,l=new at(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(Th,-Ml/2).multiply(Ha.setFromAxisAngle(Eh,Ml/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(Th,e?-1.583:-2.684).multiply(Ha.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Ha.setFromUnitVectors(o,a.normalize())),s.premultiply(Ha.copy(n).invert()),r.setFromAxisAngle(Eh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function yd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",l=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,h=new Xt,u=new zo(i,t);h.add(u);let f=a6(e),d=l6(u,f),p=p6(d),g=e.kind==="reach",x=e.kind==="stride";f6(i,d,f),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:m,chest:b,head:T,scarf:v,tip:S,cape:_,hem:M}=d,C={},w=g6(d,n,a),E=h.userData;E.bones=d,E.stepScale=x?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let L=0;E.blink={get value(){return L},set value(H){L=Xs(H),t.userData.lids&&(t.userData.lids.value=L),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=L)}};let W=s%2?1:-1,y=n?0:s*1.413;function I(H,B,U,R=0){let O=B/o6,F=O-r6(O),D=1-U,A=H+y,V=Pe(A*(n?1.78:a?1.926:1.521)),G=Pe(.813*A),X=Ye(.392,.93,G)-Ye(-.25,-.87,G),Y=W*(.61+.21*Di(A*1.183))+.55*Pe(.734*A-.43),$=Pe(B),P=Di(B+(n?1.306:-.18)),N=n?-Di(B-.528):-Pe(B-.127),Q=Di(B*2-(n?.967:.51)),K=n?.228+.146*Q:.17+(a?.067:.095)*Q,q=N*U,tt=D*Y,lt=.052+.008*V+(a?.007:.013)*(1-Ch(1,Zo(Y)));m.position.set((n?.054:a?.079:.105)*q+.113*tt,m.userData.anchor.y-lt*D-K*U*(x?1.24:1),D*(.015*V-.034)+.028*U*Q),m.rotation.set(.011*U*Q,(n?.204:a?.157:.133)*U*P+.127*D*W,-(a?.073:.044)*q-.031*tt,"YXZ");let ot=n?.239:o?.086:a?.011:.043,J=(n?.482:a?.297:.367)*U*Di(B+(n?1.504:-.142)),st=(n?.206:.166)*D*W;b.rotation.set(ot*U+(r?.086:0)+.022*V+.019*U*Pe(2*B-.21)+.067*R,-J-st+D*(.057*Pe(A*.83)+(n?.146:a?.092:-.125)*R),(a?.112:.091)*q-.006*tt,"YXZ"),T.rotation.set(-ot*U*.843-.018*V+.027*Di(A*1.26)+(n?.162:a?.103:.031)*R,J*.594+D*(.192*X+.046*W-(n?.206:a?.142:-.113)*R),-.039*q+.043*D*Pe(A*1.183-.139),"YXZ");let rt=(n?B:H*6)+y;v.rotation.set(.042*Pe(H*2.2+y)+U*(.26+.094*Pe(rt)),.066*Di(H*2.81)+U*.14*$,-.072*Pe(H*2.52)),S.rotation.set(.119*Pe(H*2.6-.82)+U*.226*Pe(rt-.93),.077*Pe(H*2.33-.83)+U*.15*Di(rt),.061*G),_.rotation.set(.041+.058*Pe(A*1.9)+U*(.302+.087*Pe(2*B-.61)),.046*Pe(A*1.691)+.102*U*P,.042*q),M.rotation.set(.086+.087*Pe(A*1.9-.86)+U*(.167+.142*Pe(2*B-1.44)),.078*Pe(A*1.67-.58)+.109*U*$,.054*q);for(let Z of[-1,1]){let j=Z<0?"-":"+";d["cape"+j].rotation.set(.117*Pe(A*1.92-1.31+Z*.83)+U*.174*Pe(2*B-1.923+Z),.108*Pe(A*2.04+Z*1.73)+.095*q,Z*.061*Di(A*1.615));let it=Z<0?F:(F+.5)%1;d6(it,n?u6:h6,C);let ht=Pe(Ml*Xs((it-(n?.157:.555))/(n?.843:.445)));C.lane=l*D+U*(c+ht*(n?.065:a?.044:.079)),C.yaw=(n?.178:.127)*D+U*((n?.025:.08)+ht*.122),C.z=C.z*U*E.stepScale+D*W*Z*(n?.242:a?.212:.097),x&&(C.lift*=1.32),m6(d,j,Z,C,U,p);let dt=d["upper"+j],pt=d["forearm"+j],Ct=d["hand"+j],wt=-Z*U*Di(B+(n?1.468:-.215))*(g?.661:1),It=Z<0?Xs(E.gesture.value/2.5):0,vt=It*(2-It)*(g?.836:1),ut=D*(.168+.081*Z*W+.032*Pe(A*1.42+Z*.51)),Tt=(n?.879:a?.383:o?.566:.494)*wt,Lt=(n?.054:a?.144:o?.13:.091)*U,kt=(n?1.207:a?.318:o?.364:.286)*U,Dt=(n?.233:.045)*Ye(.14,.83,wt),Nt=g?Ah(a?.097:.042,.067+.016*V+.092*U):(n?.089:a?.051:.071)+.024*V+(o?.101:.043)*U;dt.rotation.set((ut+Tt+Lt)*(1-vt)-1.08*vt,-Z*(.038+.141*U+.021*G),Z*(Nt+.148*vt+Dt),"ZXY"),pt.rotation.set(-D*(.238+.075*W*Z)-kt+.214*wt-1.061*vt,Z*(.048*D+.081*U),Z*(.024+.042*vt),"XYZ"),Ct.rotation.set(.069+D*.049+.071*wt+.121*It+.071*D*Pe(A*1.71+Z),-Z*(.108+.143*U+.097*D*Di(A*1.63+Z)),Z*(.021+.163*It*Pe(5.34*H+y))),d["fingers"+j].rotation.z=-Z*(.138+D*(a?.064:n?.172:.12)+.054*V+(n?.91:.211)*U-.108*vt),Z<0&&R>0&&(dt.quaternion.slerp(w.upper,Ye(0,.87,R)),pt.quaternion.slerp(w.elbow,Ye(.22,1,R)),Ct.quaternion.slerp(w.palm,Ye(.31,1,R)),Ct.rotation.x+=(o?.241*Pe(7.22*H):a?.139*Pe(3.223*H):.023)*R,d["fingers-"].rotation.z+=R*(n?1.12:-.223)),d["plate"+j].rotation.set(dt.rotation.x*.381,dt.rotation.y*.15,dt.rotation.z*.55)}}E.move=(H,B,U)=>{u.position.y=0,I(H,B,Xs(U/.48))},E.action=(H,B)=>{u.position.y=0,I(H,0,0,Xs(B))};let k=-1,z=0;return E.tick=(H,B,U=0)=>{u.position.y=B?-.19*Zo(Pe(U)):0,E.blink.value=Ye(.101,.009,Zo((H+y)%4.117-3.672));let R=H-k;k<0||R<0||R>.24?z=B?1:0:z=Xs(z+(B?5.48:-6.4)*R),k=H,I(H,U,Ye(0,1,z))},I(0,0,0),{group:h,legs:[new Xt,new Xt],arms:[new Xt,new Xt]}}function bd(i=!1){return Rh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function Rh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=ld();hd(c,i),cd(c,i);let h=pd(c,i);gd(c,i),ad(c,i);let u=c.finish();if(!t&&o==="gardener"){let p=u.userData.bones,g=u.attributes.position;for(let x=0;x<p.length;x++)p[x]==="head"&&g.setY(x,g.getY(x)-.104)}let f=yd(u,fd(h),i),d=f.group;if(d.userData.trade=o,t){d.scale.set(l?.875:.956,1,l?.961:.99);let p=d.userData.bones.head;p.scale.set((l?.942:.96)/d.scale.x,l?.975:.969,.993),p.position.y-=l?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:l?.982:.961)}return f}var{PI:Yn,cos:Tn,sin:He,abs:Ph,max:L7}=Math,kn=2*Yn,_d="#e69842",Sl="#ffdc89",Tl="#ffefd8",Md="#5de8db",x6="#a4bcff",wd="#fd6040",to=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Wa=(i,t)=>new St(i).multiplyScalar(t);function Sd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",f="head")=>i.part(u,f);function a(u,f,d,p){let g;for(let x=0;x<=f;x++){let m=x/f,b=[];for(let T=0;T<=u;T++){let v=T/u;if(b.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],_=g[T],M=b[T],C=b[T-1];i.quad(S[0],_[0],M[0],C[0],[S[1],_[1],M[1],C[1]])}}g=b}}function o([u,f,d],p,g,x=p,m=p,b=7){a(b,4,(T,v)=>[u+p*He(v*Yn)*He(T*kn),f-x*Tn(v*Yn),d+m*He(v*Yn)*Tn(T*kn)],(T,v)=>Wa(g,.45+.77*v))}function l(u,f,d,p,g){let x=new at(...f).sub(new at(...u)).normalize(),m=new at(0,0,1).cross(x).normalize(),b=x.clone().cross(m);a(6,1,(T,v)=>{let S=new at(...to(u,f,v)),_=d+(p-d)*v;return S.addScaledVector(m,_*Tn(T*kn)).addScaledVector(b,_*He(T*kn)).toArray()},(T,v)=>Wa(g,.74+.35*v))}function c(u,f,d,p,g,x=0){let m=Math.atan2(f[1]-u[1],f[0]-u[0]);a(n?2:4,n?5:8,(b,T)=>{let[v,S,_]=to(u,f,T),M=b*2-1,C=d*M*(.045+He(T*Yn)**.76)+x*He(T*Yn);return[v-C*He(m),S+C*Tn(m),_+.049*He(T*Yn)-.043*Ph(M)]},(b,T)=>new St(p).lerp(new St(g),T*T).multiplyScalar(.72+.37*b+.15*(b===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(f,d)=>{let p=kn*f,g=.491+.02*d;return[h*g*He(p),5.956+.1*Tn(p)+.074*d+.021*He(p)**2,(g+.018+.023*Tn(p))*Tn(p)-.019]},(f,d)=>d===.5?Sl:_d),o([0,6.039,.531],.079,_d,.103,.033),o([0,6.042,.554],.053,e==="gem"?Md:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let f=0;f<3;f++)c([u*.344,5.983,.239],[u*(.809-.095*f),6.287+.171*f,-.029],.071,x6,Tl,u*.033);r("silk","chest");for(let f=0;f<2;f++){let d=f?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*f],m=[u*((f?1.489:1.941)-.826*g+.293*He(Yn*g)),(f?3.551:2.96)+2.227*g,-1.66-.228*g-.158*f];c(x,m,f?.163:.217,f?"#447bb4":"#6296d8",f?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,Sl,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let f of[-1,1]){let d=[f*.263,6.137,-.042],p=[f*.523,6.496,-.128],g=[f*.396,6.875,-.168],x=[f*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,x,.058,.016,"#995439"),l(p,[f*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,b]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*He(2.6*m+s);c(b,[b[0]+f*.261*Tn(v),b[1]+.239*He(v),b[2]+T*.099],.093,"#19604c",u,.039*f)}(m===1||m===2)&&(r("metal"),l(b,[b[0],b[1]-.14,b[2]],.009,.008,Sl),o([b[0],b[1]-.168,b[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let f=Ph(u),d=.138-.014*f,p=[u*.129,5.994,.107-.063*f],g=[u*.308,6.971-.173*f,.163-.134*f],x=m=>{let b=to(p,g,.675);return[b[0]+d*Tn(kn*m/6),b[1]-u*.021*Tn(kn*m/6),b[2]+d*He(kn*m/6)]};for(let m=0;m<6;m++){let b=f===1?["#2574a0",Md,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=_=>to(_,p,.968);i.quad(S(T),S(v),v,T,[b[0],b[0],b[m%2+1],b[1]]),i.tri(T,v,g,[b[1],b[(m+1)%3],b[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",f=(g,x,m)=>[x*He(g),m+.039*He(4*g)*x+.097*x*He(g),.929*x*Tn(g)-.054],d=(g,x)=>{let m=Yn*x*.5;return f(kn*g,.904*He(m),6.058+.531*Tn(m)+.088*He(Yn*x))},p=n?24:38;a(p,8,d,(g,x)=>Wa(u,.789+.32*Tn(x*Yn)+.069*Tn(9*kn*g))),a(p*2,3,(g,x)=>f(kn*g,.902-.569*x,6.058+.022*He(x*Yn)+.061*x),(g,x)=>Wa(Tl,.61+.173*Tn(p*kn*g)-.22*x)),a(p,2,(g,x)=>f(kn*g,.901+.013*He(x*Yn),6.056+.052*x),()=>Tl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),b=.066+.021*Tn(g*5);a(8,1,(T,v)=>{let[S,_,M]=d(x+v*.19*b*He(T*kn),m+v*.888*b*Tn(T*kn));return[S*1.008,_+.021-.009*v,M*1.008]},()=>Tl)}}if(e==="reef"){let u=(f,d,p,g)=>to(to(f,d,g),to(d,p,g),g);for(let f of[-1,1]){let d=(p,g)=>u([f*.361,5.498+.251*p,.024],[f*(.669+.174*p),5.337+.517*p,.057],[f*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Ph(He(4*Yn*p)))),(p,g)=>new St(t.skin).lerp(new St(wd),g).multiplyScalar(.88+.18*Tn(8*Yn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Sl)}r();for(let f=0;f<5;f++)c([0,6.03,.34-f*.161],[0,6.563+.18*He(f*.879),.137-f*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(f,d)=>{let p=.207-.147*d;return[p*Tn(kn*f),3.144+.19*d+.161*He(d*Yn)+p*He(kn*f),-.166-1.164*d]},(f,d)=>Wa(t.skin,.8+.21*He(kn*f))),r("silk","hips");for(let f of[-1,1])c([0,3.35,-1.266],[f*.592,3.64,-1.714],.176,t.skin,wd,-.156*f)}}var{sin:xr,cos:Xa,PI:Lh}=Math,Ih=2*Lh;function Td(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#49242c",c="#935129",h="#edb75d",u="#cc7837",f="#1a6868";i.part("leather","chest");let d=(g,x,m,b,T,v,S)=>[g+b*xr(S),x+T,m+v*Xa(S)],p=(g,x,m,b)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let _=x(S/g*Ih),M=m(S/g*Ih);i.quad(T,v,M,_,typeof b=="function"?b(S):b),T=_,v=M}};if(r){let g=(m,b=0)=>T=>d(0,3.32,-.599,.371+.122*m+b,m*.912,.242+.061*m+b,T);i.part("suede","chest");let x=t.plain?6:13;for(let m=0;m<x;m++)p(20,g(m/x),g((m+1)/x),b=>(m+b)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?l:h);p(20,g(.995),g(1,-.029),u),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let b=m*2.4,T=-.647+.176*xr(b),v=.346*Xa(b),S=(M,C)=>[v*(.74+M*M*.92)+C*.078*xr(M*Lh),4.18+(.355+.151*xr(7*m))*M,T-.223*M*M+.074*Math.abs(C)*xr(M*Lh)],_=["#3a7b43","#66a13b","#85a04e"][m%3];for(let M=0;M<4;M++)for(let C of[-1,1])i.quad(S(M/4,C),S(M/4,0),S((M+1)/4,0),S((M+1)/4,C),C>0?_:new St(_).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,C,w]=S(1,0);for(let E=0;E<5;E++){let L=E*Ih/5,W=(y,I)=>[M+y*.087*xr(L+I),C+y*.087*Xa(L+I),w-y*.041];i.quad(W(0,0),W(.73,-.71),W(1,0),W(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(x,m,b,T,v,S)=>{let _=(M,C,w)=>[M*m,T+C*x,v+w*b];for(let M of[-1,1])i.quad(_(M,-1,-1),_(M,-1,1),_(M,1,1),_(M,1,-1),S),i.quad(_(-1,M,-1),_(-1,M,1),_(1,M,1),_(1,M,-1),S),i.quad(_(-1,-1,M),_(-1,1,M),_(1,1,M),_(1,-1,M),S)};g(.452,.45,.225,3.833,-.592,o?f:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,b=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Xa(v),-.547-x*m*1.51+m*xr(v)];p(12,b(-.531),b(.531),o?"#ffdba0":f);for(let T of[-1,1])p(12,b(T*.531),v=>b(T*.534)(0),h),p(12,b(T*.296),v=>{let[S,_,M]=b(.36*T)(v);return[S,_+.014*Xa(v),M+.014*xr(v)]},l)}}}var v6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Ed(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,u="",f=(m,b="")=>{h=Math.max(0,v6.indexOf(m)),u=b};function d(m,b){let T=b;T.isColor||(l.has(T)||l.set(T,new St(T)),T=l.get(T));let v=m[0],S=m[1],_=m[2],M=m[3]??0,C=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(_*1e5),83492791),E=c.get(w)??-1;for(let W=E;W>=0;W=o[W]){let y=W*3;if(r[W]===h&&a[W]===u&&t[y]===T.r&&t[y+1]===T.g&&t[y+2]===T.b&&s[W*2]===M&&s[W*2+1]===C&&Math.abs(v-i[y])+Math.abs(S-i[y+1])+Math.abs(_-i[y+2])<1e-5)return W}let L=i.length/3;return c.set(w,L),o.push(E),i.push(v,S,_),t.push(T.r,T.g,T.b),s.push(M,C),r.push(h),a.push(u),L}let p=(m,b,T,v)=>{let[S,_,M]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(b,_),d(T,M))},g=(m,b,T,v,S)=>{Array.isArray(S)?(p(m,b,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,b,T,S),p(m,T,v,S))};function x(){let m=new Ce;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let b=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,_=0,M=0,C=0;for(let E=T;E>=0;E=o[E]){let L=3*E;a[v]!==a[E]||Math.abs(i[S]-i[L])+Math.abs(i[S+1]-i[L+1])+Math.abs(i[S+2]-i[L+2])>2e-5||b[S]*b[L]+b[S+1]*b[L+1]+b[S+2]*b[L+2]<.48||(_+=b[L],M+=b[L+1],C+=b[L+2])}let w=1/(Math.hypot(_,M,C)||1);e[S]=_*w,e[S+1]=M*w,e[S+2]=C*w}return b.set(e),m.userData.bones=a,m}return{part:f,tri:p,quad:g,finish:x}}function Ad(i){let t=new Os({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:ii,cos:En,sin:ze,min:eo,max:qa,abs:El}=Math,fn=2*ii,Dh=new Map;function se(i,t=1){return typeof i=="string"&&(Dh.has(i)||Dh.set(i,new St(i)),i=Dh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Hi=(i,t,e)=>i+(t-i)*e,y6=(i,t,e)=>i.map((n,s)=>Hi(n,t[s],e)),b6="#fff1d5",Ne="#f5ad4d",Jo="#ffea92",bs="#612d28",$o="#b35a32",Uh="#17152c",Qo="#d3203d",vr="#121a36",Al="#194479",yr="#188691",Cd="#61e2d2",_6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Rd(i,t){let{hero:e,east:n,job:s,rank:r,female:a,seed:o=0,skin:l,plain:c}=t,h=r>=2,u=s==="gardener"||s==="artisan",f=s==="sailor",d=n||t.draped,p=s==="watch",g=t.rugged,x=d&&s==="trader",m=x&&t.b.culture==="roma",[b,T,v,S]=e?[Al,vr,yr,b6]:m?["#117e8b","#16244f","#ecb551","#fff6d6"]:_6[n&&s==="trader"?0:n&&s==="gardener"?1:(o*5+(t.b?.id||0)*3+t.i)%6],_=t.guest?.coat||b,M=p?"#25314c":T,C=e?bs:d?M:"#4f2c29",w=g?"#e8cab0":h?Ne:S,E=e?32:c?12:20,L=e?18:c?8:12,W=e||!c,y=(N="cloth",Q="torso")=>i.part(N,Q);function I(N,Q,K=0,q=!1){let tt=(ot,J,st=0)=>{let[rt,Z,j,it,,ht=0,dt=0,pt=0]=ot,Ct=st+dt*(.74*En(K*J+1.7*rt)+.32*En(3*J-4*rt)+.18*ze(5*J+.9*rt)),wt=q&&rt<2.87&&ht*ze(J)<0?.88:1;return[ht+(Z+Ct)*ze(J)*wt,rt+pt*En(J),it+(j+Ct)*En(J)]},lt;for(let ot=0;ot<N.length;ot++){let J=N[ot],st=N[ot-1],rt=Array.from({length:Q},(Z,j)=>{let it=fn*j/Q,ht=En(K*it+1.7*J[0]);return{p:tt(J,it),v:1+.067*En(it-.45)+eo(.24,El(J[6]||0)*7)*ht}});if(lt&&st[4])for(let Z=0;Z<Q;Z++){let j=(Z+1)%Q,it=lt[Z],ht=lt[j],dt=rt[j],pt=rt[Z],Ct=st[4];i.quad(it.p,ht.p,dt.p,pt.p,[se(Ct,.978*it.v),se(Ct,.978*ht.v),se(Ct,dt.v),se(Ct,pt.v)])}lt=rt}return(ot,J,st=0)=>{let rt=1;for(;rt<N.length-1&&N[rt][0]<J;)rt++;let Z=N[rt-1],j=N[rt],it=qa(0,eo(1,(J-Z[0])/(j[0]-Z[0]||1)));return y6(tt(Z,ot,st),tt(j,ot,st),it)}}function k([N,Q,K],q,tt,lt,ot,J=8,st=4){let rt=(Z,j)=>[N+q*En(j)*ze(Z),Q+tt*ze(j),K+lt*En(j)*En(Z)];for(let Z=0;Z<st;Z++){let j=ii*(Z/st-.5),it=j+ii/st,ht=se(ot,.67+.54*Z/st);for(let dt=0;dt<J;dt++){let pt=fn*dt/J,Ct=pt+fn/J;Z&&i.tri(rt(pt,j),rt(Ct,j),rt(Ct,it),ht),Z<st-1&&i.tri(rt(Ct,it),rt(pt,it),rt(pt,j),ht)}}}function z(N,Q,K){let q=N(0,0),tt=N(0,1);for(let lt=1;lt<=Q;lt++){let ot=N(lt/Q,0),J=N(lt/Q,1);i.quad(q,ot,J,tt,typeof K=="function"?K((lt-.5)/Q):K),q=ot,tt=J}}function H(N,Q,K=8){let q=(tt,lt)=>N(Q*lt*ze(tt),Q*lt*En(tt));for(let tt=0;tt<K;tt++){let lt=fn*tt/K,ot=q(lt,tt%2?.67:1);i.tri(q(lt-ii/K,.298),q(lt,0),ot,Jo),i.tri(ot,q(lt,0),q(lt+ii/K,.298),Ne)}}function B(N,Q,K){if(m){i.quad(N(-Q,0),N(0,Q),N(Q,0),N(0,-Q),[Ne,S,Ne,v]);return}for(let q=0;q<5;q++){let tt=fn*q/5,lt=(ot,J)=>N(Q*J*ze(tt+ot),Q*J*En(tt+ot));i.quad(lt(-.43,.63),lt(0,0),lt(.43,.63),lt(.08,1),[K,v,K,K])}}y("skin","neck");let U=a?1.04:1.27;I([[4.82,.34,.267,0,se(l,.66)],[5.01,.197*U,.188*U,-.012,se(l,.84)],[5.225,.176*U,.17*U,-.017,se(l,.59)],[5.49,.204*U,.182*U,-.018,se(l,.67)],[5.59,.153*U,.148*U,-.013]],L),y();let R=a?.64:.693,O=a?.432:.494,F=p?.732:.697,D=e?Al:_,A=I([[2.864,.263,.167,0,e?"#282549":M],[2.995,.472,.318,-.02,e?"#282549":M],[3.16,.499,.306,-.019,_,0,.008],[3.329,.512,.322,-.016,se(D,.71),0,.011],[3.516,O+.048,.323,-.01,D,0,.009],[3.72,O,.313,-.009,se(D,.8),0,.011],[3.82,O+.038,.342,0,D,0,.016],[3.891,O+.032,.339,.002,se(D,.71),0,.008],[4.085,R-.105,.355,.022,D,0,.014],[4.316,R-.037,.415,.052,D,0,.011],[4.501,R,.44,.05,se(D,1.07),0,.009],[4.708,F,.396,.019,D,0,.008],[4.865,F-.009,.303,-.011,D,0,.003],[4.932,.56,.267,-.01,D],[5.032,.245,.217,-.01,D],[5.066,.16,.15,-.01]],E,7),V=e?3.95:d?4.075:4.253,G=(N,Q)=>.053+(N-V)*.56+.026*ze(5*N)+Q,X=(N,Q,K=.023)=>A(N,Q,K);if(y("silk"),!u){let N=(Q,K)=>{let q=Hi(V,e?4.774:4.889,Q);return X((2*K-1)*G(q,0),q)};for(let Q=0;Q<6;Q++)z((K,q)=>N(K,(Q+q)/6),10,e?S:se(S,.87));for(let Q of[-1,1]){let K=(q,tt)=>{let lt=Hi(V-.094,e?4.728:4.866,q);return X(Q*G(lt,tt*(.26+.14*ze(ii*q))),lt,.041+.018*ze(ii*tt))};for(let[q,tt,lt]of[[0,.18,e?Jo:w],[.18,.76,e?yr:M],[.76,1,e?Ne:v]])z((ot,J)=>K(ot,Hi(q,tt,J)),12,lt);if(e||h){y("metal");for(let q=0;q<4;q++){let tt=3.871+q*.196;k(X(Q*(.455+.145*q),tt,.045),.039,.043,.031,Ne,6,3)}y("silk")}}}y("silk");let Y=e?Qo:d?v:M,$=I([[3.134,.646,.469,-.006,se(Y,.62),0,.004,-.028],[3.245,.649,.451,-.006,Y,0,.015,-.061],[3.346,.599,.422,-.009,se(Y,.72),0,.013,-.027],[3.391,.59,.397,-.013,Y,0,.013,.022],[3.515,O+.087,.381,-.012,se(Y,.73),0,.009,.024],[3.576,O+.078,.372,-.012,Y,0,.016,.017],[3.683,O+.04,.355,-.015,se(Y,.86),0,.009,.008],[3.699,O-.005,.311,-.018]],E,8);y(d&&!e?"silk":"leather"),z((N,Q)=>$(fn*N,3.39+.169*Q-.082*ze(fn*N),.016),E,C);for(let N of[3.383,3.548])z((Q,K)=>$(fn*Q,N+.019*K-.082*ze(fn*Q),.028),E,e?$o:Ne);y("metal");let P=(N,Q)=>$(N+.127,3.455+Q-.082*ze(N+.127),.047);for(let N of[-1,1])z((Q,K)=>P(-.243+.486*Q,N*(.083+.037*K)),4,Ne),z((Q,K)=>P(N*(.19+.053*K),-.118+.236*Q),3,Jo);if((d||e)&&k(P(0,0),.067,.078,.04,e?Cd:Qo),d&&!e&&!u){y("silk");let N=(Q,K)=>X(Hi(-.715,.717,Q)+.231*K,4.859-1.188*Q,.081);for(let[Q,K,q]of[[0,.22,S],[.22,.88,M],[.88,1,v]])z((tt,lt)=>N(tt,Hi(Q,K,lt)),15,q);if(x){for(let Q of[-1,1]){let K=(q,tt)=>[Q*(.049+q*.478),3.469+.145*q+tt*(.088+.094*q),-.491-.14*ze(q*ii)+.06*tt*tt];for(let q=-3;q<3;q++)z((tt,lt)=>K(tt,(q+lt)/3),5,q===2?Ne:v);z((q,tt)=>[Q*(.235*q+.18*tt),3.45-q*.58,-.525-.11*q+.047*tt],5,v)}k([0,3.455,-.543],.173,.154,.143,_)}}if(u){y("suede");let N=(Q,K)=>X(K*(.556+.43*Q**2),4.523-.846*Q,.033);for(let Q=-5;Q<5;Q++)z((K,q)=>N(K,(Q+q)/5),10,Q===-5||Q===4?v:S);for(let Q of[-1,1])z((q,tt)=>X(Q*(.334+.345*q+.178*tt),4.499+.405*q,.029),5,se(S,.8)),k(N(.069,.733*Q),.044,.045,.033,bs,6,3);B((Q,K)=>X(Q/.383,4.106+K,.054),.143,_)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(s))for(let N of[-1,1]){let Q=(ot,J)=>X(N*(.334+.345*J+.178*ot),4.499+.405*J,.029),K=s==="artisan"?.252:.516,q=ot=>[Q(ot,1),[N*(.403+.081*ot),4.957,.171-.041*ot],[N*(.405+.081*ot),4.992,.084-.026*ot],[N*(.409+.081*ot),5.006,-.031],[N*(.411+.081*ot),4.973,-.133],[N*(.416+.077*ot),4.904,-.232],[N*(.388+.071*ot),4.709,-.365],[N*(.363+.071*ot),4.482,-(K-.085)],[N*(.349+.071*ot),4.138,-K]],tt=q(0),lt=q(1);if(!u){let ot=(J,st)=>X(N*(.399+.28*J+.178*st),4.534+.37*J,.044);z(ot,8,bs),k(ot(.02,.5),.049,.048,.028,Ne,6,4)}for(let ot=1;ot<tt.length;ot++)i.quad(tt[ot-1],tt[ot],lt[ot],lt[ot-1],u?se(S,.8):bs)}if(e){y("leather");let N=(tt,lt,ot=0)=>X(Hi(-1.204,.916,tt)+.18*lt,4.79-1.181*tt+.068*lt,.114+ot);for(let[tt,lt,ot]of[[-1,-.812,$o],[-.812,.81,bs],[.81,1,$o]])z((J,st)=>N(J,Hi(tt,lt,st)),22,ot);y("metal");for(let tt of[-1,1])z((lt,ot)=>N(.397+.149*lt,tt*(.93+.272*ot),.022),4,Ne),z((lt,ot)=>N(.471+.073*tt+.024*ot,-1.15+2.3*lt,.024),6,Jo);for(let tt of[.285,.612,.683,.754])k(N(tt,0,.015),.029,.028,.027,Ne,6,3);y("silk");let Q=(tt,lt,ot=0)=>[(tt-.5)*(1.28+.18*lt)+.081*lt,4.878-lt*(1.442-.35*En(fn*tt))-.116*En(fn*tt),-.313-.319*lt-.082*ze(lt*ii)-.081*En(tt*ii*6)*lt+.098*(tt-.5)**2-ot];for(let tt=0;tt<18;tt++){let lt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let ot=1;ot<lt.length;ot++){let J=tt===0||tt===17?Ne:[vr,Al,Al,yr,vr,Ne,yr,vr][ot-1],st=(rt,Z)=>Q((tt+rt)/18,lt[ot-1+Z]);i.quad(st(0,0),st(1,0),st(1,1),st(0,1),J)}}y("metal");let K=(tt,lt,ot=.039)=>Q(.5+tt/1.37,.454-lt/1.61,ot);z((tt,lt)=>K((.36+.019*lt)*ze(tt*fn),(.36+.019*lt)*En(tt*fn)),32,Ne),H(K,.463),k(K(0,0,.059),.079,.076,.051,Cd),y("silk","chest");let q=I([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,Qo,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,Qo,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,Qo,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],E,6);for(let tt of[4.819,4.978])z((lt,ot)=>q(fn*lt,tt+.029*ot+.052*ze(fn*lt),.017),E,"#fa5251");k([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),y("metal"),k([.314,4.837,.451],.163,.16,.08,Ne,12,5),k([.314,4.837,.5],.129,.127,.063,vr,12,5),H((tt,lt)=>[.314+tt,4.837+lt,.569],.104),y("silk","scarf");for(let tt=0;tt<2;tt++){let lt=(ot,J)=>[-.366-ot*(tt?.773:1.364)+.127*ze(ot*8)+J*ze(3*ot)*.063,4.929-ot*(tt?1.15:.63)+ze(ot*8+tt*.51)*.169+J*(.114+.068*ot)-.087*ot**8*(1-El(J)),-.339-ot*(tt?1.543:1.92)+.041*J*J];for(let ot=-3;ot<3;ot++)z((J,st)=>lt(J,(ot+st)/3),26,J=>J>.88&&J<.921?Ne:ot===2?"#ff5961":tt?"#9d1733":Qo)}}else{y("silk");let N=g?w:d?M:v;I([[4.787,.311,.272,.018,N,0,.003,-.059],[4.84,.376,.459,.029,N,0,.009,-.039],[4.918,.425,.402,0,w,0,.007,-.022],[4.972,.39,.343,0,N,0,.005,-.029],[5.065,.284,.267,0,M],[5.084,.146,.138,0]],L,5)}for(let N of[-1,1]){let Q=N>0?"+":"-",K="leg"+Q,q="arm"+Q,tt="hand"+Q;y("cloth",K);let lt=d&&!e||f||s==="porter",ot=e?"#282549":d?M:se(M,1.34),J=x?.318:lt?.261:.211,st=x?.34:lt?.289:.236,rt=I([[.908,.153,.144,.004,Uh,.36*N],[1.117,.162,.181,.009,ot,.36*N,.014],[1.301,.171,.185,.03,se(ot,.61),.351*N,.006],[1.363,.198,.242,.051,ot,.354*N,.021,.021],[1.436,.181,.202,.065,se(ot,.76),.351*N,.013,-.013],[1.53,J*.95,st,.057,ot,.35*N,.019],[1.637,J,st,.07,se(ot,1.2),.35*N,.018,.022],[1.812,J,st,.055,ot,.35*N,.009],[2.096,J+.027,st+.051,.027,se(ot,1.17),.354*N,.013],[2.356,J+.046,st+.068,-.009,ot,.35*N,.017],[2.71,lt?.316:.282,lt?.339:.295,-.012,se(ot,.78),.334*N,.021],[2.917,.264,.307,-.012,se(ot,.62),.299*N,.013],[3.055,.23,.283,-.011,ot,.293*N,.007],[3.184,.234,.296,-.009,ot,.265*N],[3.259,.13,.179,0,null,.225*N]],L,7,lt);if(x&&W)for(let bt=0;bt<4;bt++){let Pt=N*(.43+bt*.591);z((ft,At)=>rt(Pt+N*(.047*At+.052*ft),1.56+ft*1.18,.011),7,se(v,.64))}y(e?"suede":"cloth",K);let Z=e?.093:-.899,j=e?2.47:m?1.946:x?2.26:u?2.43:h?2.22:2.74,it=(bt,Pt,ft=0)=>{let At=Hi(Z+(e?.39:.11)*Pt**2,3.988-.147*Pt,bt),et=Hi(3.291,j+.109*En(3.63*bt+.64*N)-(e?.438:.098)*bt,Pt),ct=rt(N*At,et,.067+ft+.036*eo(1,qa(0,(et-2.45)/.25))),mt=eo(1,qa(0,(et-3.136)/.155)),yt=N*(.005+(.624-.094*mt)*ze(bt*ii)),Et=(.421-.089*mt)*En(bt*ii),Ft=qa(0,eo(1,(et-2.825)*2.22)),Gt=eo(1,El(.5-bt)*2)**3,Ut=Ft+(1-Ft)*Gt*qa(0,eo(1,(et-2.641)*3.01));return[Hi(ct[0],yt,Ut),et,Hi(ct[2],Et+Math.sign(Et)*ft,Ut)]},ht=e?19:c?9:14,dt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let bt=0;bt<ht;bt++)for(let Pt=1;Pt<dt.length;Pt++){let ft=(et,ct)=>it((bt+et)/ht,dt[Pt-1+ct]),At=e?bt===0||Pt===7?Ne:Pt===8?yr:vr:u&&bt<ht*.36?Pt===7?_:S:Pt===7?v:Pt===8?M:_;i.quad(ft(0,0),ft(0,1),ft(1,1),ft(1,0),[se(At,.78),At,At,se(At,.809)])}if(x&&W)for(let bt=0;bt<4;bt++){let Pt=.086+.097*bt,ft=.59-.207*ze(bt*1.955);B((At,et)=>it(Pt+At*.062,ft-et*.113,.027),bt===0?1.06:.72,S)}if(e)for(let bt=0;bt<6;bt++){let Pt=(2+bt*2)/ht;i.tri(it(Pt-.04,.854,.028),it(Pt,.681,.028),it(Pt+.04,.854,.028),bt%2?yr:Ne)}y("leather",K);let pt=e?"#6a3026":p?"#402635":d?"#3c2530":"#63372c",Ct=e?$o:d?se(S,.69):v,wt=N*.36,It=I([[.005,.162,.318,.134,Uh,wt+N*.011],[.051,.177,.343,.143,Uh,wt+N*.012],[.088,.179,.349,.15,se(pt,1.35),wt+N*.011],[.117,.175,.345,.146,pt,wt+N*.011],[.173,.17,.332,.138,pt,wt+N*.017],[.225,.161,.28,.097,pt,wt+N*.013],[.252,.16,.241,.062,se(pt,.81),wt+N*.006],[.339,.151,.181,.002,pt,wt,.007,.015],[.411,.176,.194,.006,se(pt,.68),wt,.016,.018],[.487,.154,.166,-.013,pt,wt,.008,.008],[.622,.16,.162,-.026,pt,wt],[.907,.199,.207,-.021,pt,wt],[1.08,.212,.219,-.009,se(pt,.82),wt],[1.182,.218,.228,.007,pt,wt],[1.239,.148,.157,.019,null,wt]],L,5);if(e||h||x){let bt=I([[1.041,.213,.225,-.008,bs,wt,.003,.044],[1.076,.243,.259,-.014,Ne,wt,.002,.043],[1.107,.247,.26,-.013,pt,wt,.004,.046],[1.25,.232,.249,.009,$o,wt,.004,.042],[1.282,.223,.232,.022,bs,wt,.004,.038],[1.28,.148,.147,.018,null,wt]],L,5);z((Pt,ft)=>bt(fn*Pt,1.184+.026*ft,.009),L,$o)}if(u||e||p||f)for(let bt of[-1,1])z((Pt,ft)=>It(fn*Pt*2,.53+Pt*.49+.052*ft+bt*.072*ze(4*ii*Pt),bt<0?.012:.024),L*2,Ct);e&&(y("metal",K),k(It(N*1.29,.413,.016),.026,.067,.065,Ne),k(It(N*1.29,.413,.041),.018,.035,.036,vr),H((bt,Pt)=>It(N*(1.52+bt/.185),.885+Pt,.038),.093)),y("cloth",q);let vt=e?S:d?_:M,ut=x?.296:u?.188:.213,Tt=I(u?[[3.798,.176,.176,-.052,l,N*.966],[3.94,.175,.18,-.053,l,N*.942],[4.029,.18,.188,-.042,se(l,.75),N*.93],[4.067,.191,.196,-.041,M,N*.918,.003],[4.085,.23,.213,-.039,se(S,.86),N*.918,.007,.012],[4.14,.235,.222,-.039,S,N*.912,.012,.022],[4.204,.218,.214,-.039,se(v,.81),N*.902,.009,.013],[4.239,.222,.219,-.037,v,N*.891,.011,-.006],[4.275,.216,.214,-.03,se(_,.71),N*.884,.008],[4.372,.225,.229,-.024,_,N*.857,.012],[4.571,.222,.221,-.021,_,N*.817,.009],[4.709,.237,.253,-.017,_,N*.766,.008],[4.804,.202,.21,-.017,_,N*.71,.007],[4.864,.112,.149,-.019,_,N*.652],[4.895,0,0,-.014,null,N*.611]]:[[3.798,.176,.176,-.052,M,N*.966],[3.83,.192,.194,-.061,M,N*.956],[3.886,ut,.211,-.071,d?v:M,N*.95,.012,.035],[3.955,ut+.015,.231,-.068,se(vt,.66),N*.943,.021,.049],[4.036,ut+.062,.261,-.057,vt,N*.934,.026,.058],[4.122,ut+.028,.243,-.05,se(vt,.87),N*.909,.022,.061],[4.269,ut+.049,.247,-.041,vt,N*.881,.02,.027],[4.499,.261,.253,-.028,vt,N*.832,.018,.013],[4.683,.271,.274,-.019,se(vt,.86),N*.782,.011],[4.812,.222,.202,-.019,vt,N*.755,.006],[4.89,.135,.12,-.019,vt,N*.649],[4.91,0,0,-.019,null,N*.583]],L,6);if(!u)for(let bt of[4.535,4.606])z((Pt,ft)=>Tt(fn*Pt,bt+.047*ft+.053*ze(fn*Pt*N),.009),L,e?Ne:v);if(e||p){y("leather",q);let bt=e?vr:"#344362",Pt=I([[4.521,.265,.256,-.016,bt,N*.835,.001,.023],[4.618,.326,.316,-.018,Ne,N*.805,.002,.031],[4.652,.342,.329,-.019,bt,N*.803,.003,.042],[4.744,.332,.298,-.023,yr,N*.783,.003,.052],[4.834,.307,.262,-.031,bt,N*.726,.002,.043],[4.936,.217,.151,-.023,bt,N*.623,.001,.035],[4.963,.023,.043,-.004,null,N*.547]],L,3);y("metal",q),z((ft,At)=>Pt(ft*fn,4.775+.029*At,.011),L,Ne);for(let ft=0;ft<9;ft++){let At=N*(.152+.355*ft);z((ct,mt)=>{let yt=At+N*(.3*mt+.028*ze(ct*8)),Et=.324+(ft%2?.026:.044)*ze(ii*ct*.8);return[N*(.8+.032*ct)+ze(yt)*Et,4.652-ct*(.082+.155*ze(ft*.366))-.046*ze(ii*mt)*ct,-.019+Et*En(yt)]},3,ft%2?Ne:Jo)}}if(x&&W){y("silk",q);for(let bt=0;bt<4;bt++)B((Pt,ft)=>Tt(N*(.146+.395*bt+Pt*.295),4.251+.096*En(bt*1.83)+ft*.079,.028),bt===1?1.23:.79,S)}let Lt=u||f?l:e?yr:M;y(u||f?"skin":e?"leather":"cloth",q);let kt=I([[2.991,.111,.136,.124,M,N*1.039],[3.051,.129,.149,.119,e?Ne:v,N*1.035],[3.112,.129,.147,.106,Lt,N*1.034],[3.346,.141,.16,.069,Lt,N*1.018],[3.56,.173,.184,.003,se(Lt,.88),N*.997],[3.642,.181,.191,-.027,se(Lt,.93),N*.982],[3.71,.171,.183,-.04,se(Lt,.97),N*.972],[3.798,.176,.176,-.052,null,N*.966]],L);if((e||h)&&(y("metal",q),z((bt,Pt)=>kt(fn*bt,3.597+.067*Pt,.01),L,Ne),z((bt,Pt)=>kt(fn*bt,3.523+.023*Pt,.01),L,Ne),z((bt,Pt)=>kt(N*(.96+.135*Pt),3.117+.481*bt,.012),6,Ne),e))for(let bt=0;bt<3;bt++)k(kt(N*1.55,3.223+bt*.113,.006),.022,.039,.039,Jo,6,3);let Dt=e||p,Nt=Dt?bs:l;y(Dt?"leather":"skin",tt),I([[2.704,.071,.127,.16,Nt,N*1.035],[2.779,.096,.17,.158,Nt,N*1.055],[2.904,.099,.167,.147,Nt,N*1.055],[2.999,.1,.133,.13,Nt,N*1.041],[3.073,.099,.123,.121,null,N*1.035]],e?10:7),e&&k([N*1.138,2.869,.134],.022,.066,.073,Ne,8,3),p||y("skin",tt);for(let bt=0;bt<4;bt++){let Pt=.274-.079*bt,ft=2.473+.029*El(bt-1)+.023*(bt===3),At=p?bs:l;I([[ft,.007,.008,Pt+.014,At,N*.928],[ft+.031,.029,.03,Pt+.014,At,N*.946],[ft+.101,.032,.034,Pt+.014,se(At,.87),N*1.009],[2.717,.04,.04,Pt,Dt?bs:At,N*1.048],[2.812,.037,.038,Pt-.005,null,N*1.049]],e?7:5)}I([[2.636,.01,.012,.309,Nt,N*.922],[2.729,.045,.043,.322,Nt,N*.935],[2.824,.057,.051,.302,Nt,N*.973],[2.936,.051,.065,.231,null,N*1.033]],e?8:6)}}var{sin:ja,cos:Ko,PI:Cl,exp:M6,abs:kh,min:V7,max:w6,sqrt:H7}=Math;function br(i,t,e){return new St(i).lerp(new St(t),e)}function S6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:l}=i,c=s&&!t&&(i.job==="trader"||l%3===0),h=document.createElement("canvas"),u=t?768:i.plain?160:320;h.width=u,h.height=u*2;let f=h.getContext("2d"),d=(M,C,w)=>"#"+br(M,C,w).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),x=d(n,"#210f1e",r?.58:.68),m=(M,C)=>"#"+new St(M).multiplyScalar(C).getHexString(),b=(M,C)=>{f.fillStyle=M,f.fill(new Path2D(C))};function T(M,C,w,E,L,W=1){f.save(),f.translate(C,w),f.scale(E,L);let y=f.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,M),y.addColorStop(1,M+"00"),f.globalAlpha=W,f.fillStyle=y,f.fillRect(-1,-1,2,2),f.restore()}let v=(M,C,...w)=>{let E=f.createLinearGradient(0,M,0,C);return w.forEach((L,W)=>E.addColorStop(W/(w.length-1),L)),E};function S(M,C,w,E,L){f.beginPath(),f.ellipse(C,w,E,L,0,0,Cl*2),f.fillStyle=M,f.fill()}for(let M=0;M<2;M++){f.setTransform(u/1e3,0,0,u/1080,u/2,M*u),f.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),f.fillRect(-500,0,1e3,1080),T(m(e,1.35),0,665,370,440,.69),T(m(e,.66),0,883,186,85,.39);for(let w of[-1,1]){if(f.save(),f.scale(w,1),T("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&w>0&&S("#623038",249,655,5,5),T("#ffd59a",185,627,112,37,.16),T("#ffbe95",226,640,71,12,.27),t||!c&&l%4===0)for(let L=0;L<19;L++){let W=92+194*kh(ja(712*L+w*18)),y=655+38*Ko(69*L+w*19)+11*ja(L*4);S(p+"8a",W,y,1.8+L%3,2.5+L%2)}T("#672036",155,514,182,132,.34),T(p,160,527,113,74,.49),T("#fdb078",175,593,115,25,.44),f.translate((c?175:163)+(l%4-2)*3,558+(r?5:c?19:0)),f.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),f.rotate((t?-.023:c?-.115:(l%7-3)*.033)+(r?.09:0));let E="#291525";if(M)b(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),b(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let L="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";f.save(),f.clip(new Path2D(L)),f.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),f.fillRect(-130,-80,260,160),f.translate(-4,t?-1:c?2:6),S("#211325",0,0,49,53);let W=t?"#177780":o;S(v(-43,46,"#171023","#201629",W,d(W,"#ffdd69",.6)),0,0,43,48);for(let y=0;y<15;y++){let I=.32+y*.17;S("#ffe8a049",35*Ko(I),39*ja(I),1.6,3)}S("#180f22",0,-4,26,32),T("#fcffe7",-13*w,-15,21,19,.55),S("#fff8e5",-15*w,-15,c?6:9,c?6:9),S("#fff3d4",23*w,17,4,4),f.restore(),b(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),b("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),b(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}f.restore(),f.save(),f.scale(w,1),f.translate(171,444+(w>0&&t?-14:0)+7*ja(l+3*w)),f.rotate(c?.18:t?.036:r?.12:.055*Ko(l)),f.scale(c?.842:.99,c?.74:s?.89:1.53),b(x,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(b(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),b(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),f.restore()}if(T("#c3342d",0,709,86,49,.35),T("#ffebbe",-8,696,28,15,.63),b(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),T("#712234",0,749,43,21,.22),f.save(),f.translate(1,838+l%3*5),f.scale(s?.96:1.13,1),f.rotate(t?-.061:l%2?.038:-.022),c&&(f.rotate(-.064),f.scale(.91,1.21)),t||!c&&l%3===1?(b(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),b("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),b("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(b(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),b(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),b("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),T("#ffdeab",6,21,43,7,.53),T(p,-114,-20,14,15,.46),T(p,112,-24,14,15,.45),f.restore(),!s&&!a&&(r||i.job==="gardener"||l%3===2)){let w=d(n,"#2a1320",.46);if(b(w+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let E of[-1,1])f.save(),f.scale(E,1),b(w,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),f.restore()}}let _=new Li(h);return _.colorSpace=In,_.anisotropy=4,_}function Pd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),l=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,h=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,f=([d,p,g,x],m)=>{let b=2*Cl*(m/u-.5),T=Math.sign(b)*Cl*(kh(b)/Cl)**1.34,v=l*p*ja(T),S=6.28-.001*d+(o?265e-6*w6(0,d-854):0),_=(C,w,E,L)=>M6(-(((kh(v)-C)/E)**2+((d-w)/L)**2)),M=(g+x)*.5+(g-x)*.5*Ko(T);return Ko(T)>0&&(M+=(o?.04:.02)*_(.205,647,.121,87)-.014*_(.161,551,.09,63)+.012*_(.127,468,.116,50)+.018*_(0,832,.117,55),M+=(o?.049:e?.064:.078)*_(0,696,.061,54)+.047*_(0,604,.043,126)+.018*_(.047,713,.021,25),M-=.008*_(0,903,.088,23)),[v,S,M,.5+(Ko(T)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<h.length;d++)for(let p=0;p<u;p++){let g=(x,m)=>f(h[x],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return S6(t)}var{PI:Nn,sin:Kt,cos:Me,abs:Rl,sqrt:q7,max:Id,min:j7,pow:Pl}=Math,Ge=2*Nn,qs="#d88937",_r="#ffe09a";var no="#ae1636",zh="#152547",Nh="#0c8289";function as(i,t){return new St(i).multiplyScalar(t)}function Ld(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Dd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:l,job:c,east:h}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),f=!e&&r&&(c==="trader"||o%3===0),d=(f?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=br(s,"#190f22",.31),g=br(s,a?"#fff4e0":"#f09a63",e?.16:.083),x=!u&&(c==="gardener"||c==="sailor"&&h),m=!x&&!u&&r&&!e&&(h||o%2===1),b=e||o%2?1:-1,T=y=>i.part(y,"head");function v(y,I,k,z){let H;for(let B=0;B<=I;B++){let U=B/I,R=[];for(let O=0;O<=y;O++){let F=O/y;if(R.push([k(F,U),z(F,U)]),H&&O){let D=[H[O-1],H[O],R[O],R[O-1]];i.quad(...D.map(A=>A[0]),D.map(A=>A[1]))}}H=R}}let S=(y,I,k,z,H,B,U,R=12,O=7)=>v(R,O,(F,D)=>[y+z*Kt(Nn*D)*Kt(Ge*F),I-H*Me(Nn*D),k+B*Kt(Nn*D)*Me(Ge*F)],(F,D)=>as(U,.55+.65*D));function _(y,I,k,z=10,H=5){let B,U;for(let R=0;R<=z;R++){let O=R/z,F=new at(...y(O)),D=typeof I=="function"?I(O):I,A=new at(...y(O+1e-4)).sub(new at(...y(O-1e-4))).normalize();U||(U=Rl(A.y)<.93?new at(0,1,0):new at(1,0,0));let V=A.clone().cross(U).normalize();U=V.clone().cross(A).normalize();let G=Array.from({length:H},(X,Y)=>F.clone().addScaledVector(V,D*Me(Y*Ge/H)).addScaledVector(U,D*Kt(Y*Ge/H)).toArray());if(B)for(let X=0;X<H;X++){let Y=(X+1)%H;i.quad(B[X],G[X],G[Y],B[Y],k)}B=G}}function M(y,I,k,z,H,B,U=p,R=.54,O=0){let F=G=>Ld(y,I,k,z,G),D=e?10:6,A=e?12:t.plain?5:7,V=[];for(let G=0;G<=A;G++){let X=G/A,Y=new at(...F(X+1e-4)).sub(new at(...F(X-1e-4))).normalize(),$=new at(...B).cross(Y).normalize().applyAxisAngle(Y,O*(X-.3)),P=Y.clone().cross($).normalize(),N=H*(.71+.33*Kt(Nn*X))*Pl(1-X**2,.87);V.push([new at(...F(X)),$,P,N])}v(D,A,(G,X)=>{let[Y,$,P,N]=V[Math.round(X*A)];return Y.clone().addScaledVector($,N*Kt(Ge*G)).addScaledVector(P,N*R*Me(Ge*G)).toArray()},(G,X)=>{let Y=Id(0,Me(Ge*(G-.033))),$=Pl(Id(0,Me((X-.414-.095*Kt(Ge*G))*7)),12);return as(br(U,g,Y*(.088+.44*$+.17*Pl(Kt(3*Nn*G),6))),(.72+.46*Y)*(.66+.4*Kt(X*Nn)))})}for(let y of[-1,1]){T("skin");let I=y*.392*d;if(S(I,5.61,.012,.077,.126,.091,n,9,6),S(I+y*.036,5.614,.058,.037,.087,.053,br(n,"#9c3938",.41),8,5),e||r||c==="sailor"){T("metal");let k=I+y*.048;S(k,5.518,.076,.037,.039,.043,_r,8,4),_(z=>[k+.053*Me(z*Ge),5.445+.082*Kt(z*Ge),.085+.025*Me(z*Ge)],.01,qs,12,4),S(k,5.345,.082,.032,.058,.032,e?Nh:no,7,4)}}T("hair"),v(e?40:24,10,(y,I)=>{let k=y*Ge,z=Me(k),H=1.77-.79*z+.14*Kt(3*k),B=.015+I*H;return[.477*d*Kt(k)*Kt(B),5.756+.581*Me(B),-.044+.55*Me(k)*Kt(B)]},(y,I)=>as(p,.7+.46*Kt(I*Nn)+.15*Kt(28*Ge*y+4*I)));let w=e||r&&!m&&!x&&!u,E=e?17:t.plain?7:11;for(let y=0;y<E;y++){let I=1.266+(Ge-2.532)*y/(E-1),k=Kt(I),z=Me(I),H=Kt(4.24*y+o),B=w?.46+.113*H+.055*Me(I*3):m?.033:r?.094:-.176+.076*H,U=[.269*k,6.127,.263*z-.056],R=(r?.533:.48)*d;M(U,[R*k,5.765,.61*z-.036],[R*k+.042*H,5.47-B*.63,.556*z-.113],[(.371+B*.24*H)*k+.19*H*B,5.442-B,.53*z-.14-.216*B+.053*H],(e?.135:.154)*d,[k,0,z],y%4===1?s:p,.61,.41*H)}for(let y of[-1,1]){let I=w?.173+y*.093:r?.12:0;M([y*.293,6.117,.209],[y*.47,5.91,.225],[y*.344,5.63,.238],[y*(.342+.034*b),5.567-I,.298],r?.096:.074,[y*.75,0,.68],s,.59,y*.59),r&&M([y*.398,5.937,.209],[y*.451,5.767,.143],[y*.394,5.59,.168],[y*.493,5.51-I,.265],.037,[y*.8,0,.6],p,.58,y*.7)}if(e){for(let y of[-1,1])for(let I=0;I<5;I++){let k=y*(.365+.014*I),z=.056-.083*I;M([k,5.983,z],[k+y*.101,5.718,z-.031],[k+y*.025,5.263,z-.032],[k+y*(.13+.051*I),5.195+.053*Kt(I*2.51),z-.171],.067,[y,.06,.46],I===2?g:s,.67,y*.964)}for(let y=0;y<8;y++){T(y===6?"metal":"hair");let I=5.741-y*.082,k=-.41-.028*Kt(y*.8);S(k,I,.247,.043,.065,.043,y===6?_r:y%2?p:s,8,5)}T("metal"),S(-.394,5.084,.254,.035,.083,.031,Nh,9,5),T("hair")}let L=y=>[y[0]*b,y[1],y[2]];function W(y,I,k,z,H,B=p){M(...[y,I,k,z].map(L),H,[0,.18,1],B,.52,-.33*b)}if(f)for(let y=-5;y<=5;y++){let I=y*.207,k=Kt(I),z=Me(I),H=Kt(y*1.63);y===-3||y===2||M([.126*k,6.232,.127*z],[.43*k-.065,6.183,.522*z],[.482*k+.023,5.992,.48*z],[.449*k-.041,5.927-.09*k*k+.045*H,.435*z],y===3||y===-2?.135:.098,[k,.119,z],y%3?p:s,.618,.267*H)}else{let y=e?.005:x?.03:0;W([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+y,.259],.136,s),W([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+y,.336],.098),W([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+y,.18],.121,s),x||(W([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),W([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){S(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let y=0;y<7;y++){let I=y*Ge/7,k=Kt(I),z=Me(I);M([0,6.19,-.32],[.45*k,6.26,.45*z-.32],[.383*k,6.688,.383*z-.32],[0,6.592,-.29],.159,[k,0,z],y%2?s:p,.53,1.35)}T("silk"),S(-.006,6.204,-.314,.351,.086,.355,no,18,6),T("metal"),_(y=>[-.61+y*1.16,6.37-y*.244,-.29],.018,qs,2);for(let y=0;y<3;y++){let I=-.445+y*.06,k=6.143;_(z=>[I,k-z*(.284+.1*Kt(y*4)),.101],.006,_r,2,4),S(I,k-.29-.1*Kt(y*4),.101,.023,.048,.023,qs,6,4)}for(let y=0;y<3;y++){let I=-.355-.126*y,k=6.084+.142*y,z=.156-.123*y;T("silk");for(let H=0;H<5;H++){let B=H*Ge/5+y;S(I+.074*Me(B),k+.084*Kt(B),z,.069,.071,.042,y===1?"#ffcfb8":"#e13745",7,4)}T("metal"),S(I,k,z+.039,.046,.044,.045,_r,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){T("hair");let y=br(s,"#361926",.62);for(let I=-4;I<=4;I++){let k=I*.21,z=Kt(k),H=Me(k);M([.295*z,5.39,.355*H],[.31*z,5.34,.383*H],[.195*z,5.24,.347*H],[.21*z,5.181+.111*z*z+.012*Me(I*2),.218*H],.061,[z,0,H],y,.59,.21*I)}for(let I of[-1,1])M([I*.012,5.491,.407],[I*.051,5.505,.449],[I*.131,5.468,.413],[I*.165,5.427,.379],.034,[0,0,1],y,.56,.119*I)}if(x){T("suede");let y=(I,k)=>{let z=Ge*I,H=.012+.96*k;return[H*Kt(z),6.646-.68*k+.081*Me(z)*k+.012*Me(z*11)*k,H*Me(z)]};v(44,9,y,(I,k)=>as(k<.16?qs:"#e6b358",.891+.135*Kt(18*Nn*I)+.21*Me(9*Nn*k)));for(let[I,k,z]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,no,.024]])_(H=>y(H,I),z,k,38,5)}if(!e&&!u&&!x&&!m&&(t.draped||l||c==="watch"||c==="sailor")){T("silk");let y=c==="watch"?zh:l?"#803941":c==="sailor"?no:"#c3965c";v(24,9,(I,k)=>{let z=Ge*I,H=.513+.049*Kt(k*Nn)+.018*Me(22*k+z*2)-.479*k**5;return[Kt(z)*H,5.946+.524*k+.046*Kt(z*2)*(1-k),Me(z)*H*1.094-.036]},(I,k)=>as(y,.765+.375*Kt(22*Ge*I/12+22*k)+.26*k)),T("metal"),S(0,6.031,.516,.094,.102,.036,qs,9,5),S(0,6.034,.543,.056,.076,.021,c==="watch"?no:Nh,8,4)}e&&T6(i,T,v,_,S)}function T6(i,t,e,n,s){let r=(h,u,f)=>[h,u-.104*h+.036*f,f],a=(h,u)=>{let f=Ge*h,d=.546+.029*Kt(u*Nn)-.074*u-.442*u**11;return r(d*Kt(f),6.008+.535*u,d*1.082*Me(f)-.046)};t("suede"),e(54,11,a,(h,u)=>as(zh,.57+.63*u+.135*Kt(6*Ge*h))),t("silk"),e(54,5,(h,u)=>{let f=h*Ge,d=.558+.027*Kt(u*Nn);return r(d*Kt(f),5.983+.216*u+.02*Kt(f*3+2*u),1.109*d*Me(f)-.038)},(h,u)=>as(no,.55+.39*u+.24*Kt(10*u+Kt(h*Ge*3))));let o=(h,u,f=0)=>{let d=h*Ge,p=.5+.5*Me(3*d),g=Me(d),x=(1-p)**1.22,m=.23+.54*x,b=.135+.375*x,T=.507+m*Kt(u*1.72)+.091*Kt(Nn*u),v=.541+b*Kt(u*1.76)+.088*Kt(Nn*u),S=.48+.201*g+.07*Kt(3*d);return r((T+f)*Kt(d),6.036-.164*Kt(u*Nn)+u*u*(p*S-.044)+f*.4,(v+f)*g-.048)};t("leather"),e(84,10,o,(h,u)=>as(u<.24?"#481e2d":zh,.58+.54*u+.24*Me(3*Ge*h))),t("metal");for(let[h,u,f]of[[1,.029,_r],[.945,.012,qs],[.91,.008,qs]])n(d=>o(d,h,.009),u,f,100,6);for(let h=0;h<68;h++){let u=h/68;if(Me(Ge*3*u)<-.45||Rl(Kt(Ge*u))<.19)continue;let f=o(u,.864,.012);s(...f,.012,.016,.012,_r,5,3)}function l(h,u,f,d){t("metal"),s(h,u,f,.203*d,.212*d,.058*d,qs,22,8),s(h,u,f+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*Nn/4-.086,x=p%2?.131:.239,m=[h+d*x*Kt(g),u+d*x*Me(g),f+.083*d],b=[h,u,f+.124*d];for(let T of[-1,1]){let v=g+T*.671;i.tri(m,b,[h+d*.063*Kt(v),u+d*.063*Me(v),f+.078*d],T>0?_r:qs)}}s(h,u,f+.132*d,.049*d,.049*d,.031*d,no,10,7)}l(0,6.343,.67,.936);function c(h,u,f,d,p,g,x,m){let b=v=>Ld(h,u,f,d,v),T=(v,S)=>{let[_,M,C]=b(v),w=p*(.025+Rl(Kt(Nn*v))**.62)*S;return[_+w*Me(m),M+w*Kt(m)+.04*S*S,C-.062*S*S+.027*Kt(8*v)]};t("silk");for(let v of[-1,1])for(let S=0;S<31;S++){let _=S/31,M=(S+1)/31,C=.998-.54*Pl(Rl(Me(S*2.1+v)),9),w=(L,W)=>T(L*(1-.106*W),v*W),E=br(g,x,_**1.3);i.quad(w(_,0),w(M,0),w(M,1),w(_,C),[as(E,1.25),E,as(E,.74),as(E,S%3?.89:.58)])}t("metal"),n(v=>{let S=T(v,0);return S[2]+=.01,S},v=>.018*(1-v)+.002,_r,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:E6,sin:si,cos:js,abs:Dl,max:Fh,min:Nd,acos:Ud,atan2:Ul,hypot:Ya,floor:A6}=Math,C6=E6*2,ta=i=>Fh(0,Nd(1,i));function ri(i,t,e){let n=ta((e-i)/(t-i));return n*n*(3-2*n)}var zd=.754,kd=zd*(3.08-.296),Fd=1.341,Od=(i,t,e,n)=>t==="stride"?i+(n?kd*ta((i-.296)/2.784):kd):t==="reach"&&e?i-Fd*ta((4.52-i)/1.47):i;function R6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,Od(a,t,l,c));let h=t==="stride"&&c&&a>.296&&a<3.08?1+zd:t==="reach"&&l&&a>3.05&&a<4.52?1+Fd/1.47:1;if(h!==1){let u=n.getX(r),f=n.getY(r)/h,d=n.getZ(r),p=1/(Ya(u,f,d)||1);n.setXYZ(r,u*p,f*p,d*p)}}}function P6(i,t){let e={},n=[];function s(c,h,u,f,d){let p=e[c]=new Wr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),x=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new at(u,Od(f,t,g,x),d),p.position.copy(p.userData.anchor),h&&p.position.sub(h.userData.anchor),(h||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let h=c<0?"-":"+",u=s("thigh"+h,r,c*.335,3.08,0),f=s("shin"+h,u,c*.35,1.668,.07);s("foot"+h,f,c*.36,.296,0);let d=s("upper"+h,a,c*.755,4.765,0),p=s("forearm"+h,d,c*.951,3.853,-.06);s("hand"+h,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Fo(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function I6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,u,f){a[l]=t[h].userData.index,o[l++]=1-f,f>0&&(a[l]=t[u].userData.index,o[l++]=f)}for(let h=0;h<r;h++){l=h*4;let u=s.getX(h),f=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(f>5.19?"head":Dl(u)>.761&&f>2.43?"arm"+p:f<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",ri(4.96,5.39,f));break;case"torso":c("hips","chest",ri(3.19,4.01,f));break;case"scarf":d>-.93?c("chest","scarf",ri(-.29,-.93,d)):c("scarf","tip",ri(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(f>4.35){let m=ri(.492,.81,Dl(u))*ri(5.1,4.58,f);c("chest","upper"+x,Fh(m,ri(4.78,4.4,f)))}else f>3.45?c("upper"+x,"forearm"+x,ri(4.12,3.59,f)):c("forearm"+x,"hand"+x,ri(3.19,2.945,f));break}case"leg-":case"leg+":{let x=g[3];f>2.19?c("hips","thigh"+x,ri(3.25,2.72,f)):f>.82?c("thigh"+x,"shin"+x,ri(1.95,1.386,f)):c("shin"+x,"foot"+x,ri(.52,.214,f));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),ri(3.17,2.55,f));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new fr(a,4)),i.setAttribute("skinWeight",new $t(o,4)),R6(i,e),delete i.userData.bones}var L6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],D6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function U6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var k6=new at(1,0,0),N6=new at(0,0,1),Il=new at,z6=new ye,Ll=new ye;function F6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Ya(t.y,t.z),lowLen:Ya(e.y,e.z),highAngle:Ul(t.z,-t.y),lowAngle:Ul(-e.z,-e.y)}}function O6(i,t,e,n,s,r,a){let{upLen:o,lowLen:l,highAngle:c,lowAngle:h}=a,u=i["thigh"+t],f=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*js(p)+(p>0?.452:-.184)*si(p)+n.lift*s;Il.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let x=e*(.36-r*s)-Il.x-.025*e,m=p>0?.452:-.184,b=Il.y-g,T=n.z*s-Il.z+.292*si(p)+m*(1-js(p)),v=Nd(o+l-2e-4,Ya(x,b,T)),S=Ul(x,b),_=Ul(-T,Ya(x,b)),M=_-Ud((o*o+v*v-l*l)/(2*o*v))+c,C=_+Ud((l*l+v*v-o*o)/(2*l*v))-h;Ll.setFromAxisAngle(N6,S).multiply(z6.setFromAxisAngle(k6,M)),u.quaternion.copy(i.hips.quaternion).invert().multiply(Ll),f.rotation.x=C-M,Ll.multiply(f.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(Ll.invert())}function Bd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new Xt,l=new zo(i,t);o.add(l);let c=P6(l,e.kind),h=F6(c),u=e.kind==="reach",f=e.kind==="stride";I6(i,c,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:x,tip:m}=c,b={},T=o.userData;T.bones=c,T.stepScale=f?1.42:1,T.ground=0,T.trade=e.job,T.stride={value:0},T.gesture={value:0};let v=0;T.blink={get value(){return v},set value(C){v=ta(C),t.userData.lids&&(t.userData.lids.value=v),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=v)}};let S=s%2?1:-1,_=n?0:s*1.413;function M(C,w,E){let L=w/C6,W=L-A6(L),y=1-E,I=si(C*2.43+_),k=si(C*.97+_),z=js(w+(n?1.354:-.068)),H=si(w),B=E*si(w+(n?1.14:.055)),U=n?.275+.125*js(w*2-.926):.171+.091*js(w*2-.511);d.position.set(.054*B+.037*y*S,d.userData.anchor.y-.024*y-U*E*(f?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*z,.038*B+.019*y*S,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*I,-(n?.393:.318)*E*z+y*(.092*S+.031*k),-.072*B-.024*y*S,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*I+.023*js(C*1.27+_),(n?.174:.156)*E*z+y*(.121*k-.052*S),.032*B+.025*y*si(C*1.6+_),"YXZ");let R=(n?w:C*6)+_;x.rotation.set(.047*si(C*2.2+_)+E*(.224+.068*si(R)),.066*js(C*2.81)+E*.14*H,-.072*si(C*2.52)),m.rotation.set(.119*si(C*2.6-.82)+E*.226*si(R-.93),.077*si(C*2.33-.83)+E*.15*js(R),.061*k);for(let O of[-1,1]){let F=O<0?"-":"+";U6(O<0?W:(W+.5)%1,n?D6:L6,b),f&&(b.z*=T.stepScale,b.lift*=1.32),O6(c,F,O,b,E,a,h);let D=-O*E*js(w+(n?1.476:-.153))*(u?.672:1),A=O<0?ta(T.gesture.value/2.5):0,V=A*(2-A)*(u?.836:1),G=n?.955:.278,X=(n?.817:.518)*D+(n?.346:.119)*E+.049*y,Y=n?.156*ri(.19,.84,D):0,$=u?Fh(e.job==="trader"?.061:.014,.021+.015*I+.03*E):.042+.031*I+.061*E;c["upper"+F].rotation.set(X*(1-V)-1.13*V,-O*(.06+.134*E),O*($+.146*V+Y),"ZXY"),c["forearm"+F].rotation.set(-.047*y-G*E+.182*D-1.018*V,O*.04*y,O*(.016+.04*V),"XYZ"),c["hand"+F].rotation.set(.084+.052*D+.121*A,-O*.138,O*(.046*y+.139*A*si(5.34*C+_)))}}return T.move=(C,w,E)=>{l.position.y=0,M(C,w,ta(E/.48))},T.tick=(C,w,E=0)=>{l.position.y=w?-.19*Dl(si(E)):0,T.blink.value=ri(.101,.009,Dl((C+_)%4.117-3.672)),M(C,E,w?1:0)},M(0,0,0),{group:o,legs:[new Xt,new Xt],arms:[new Xt,new Xt]}}function Vd(){return Oh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra"})}function Oh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=Ed();Rd(c,i),Td(c,i);let h=Pd(c,i);Dd(c,i),Sd(c,i);let u=c.finish(),f=Bd(u,Ad(h),i),d=f.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return f}var Hd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],Gd=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],Wd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Bh(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],l=r[e[a+1]],c=r[e[a+2]];i.tri(o,l,c,s(o,l,c))}}function Xd(i,t,e,n,s,r){Bh(i,Hd,(a,o,l)=>[t*(a-.169)*1.99,-1.76+o*3.08,l*2.25],(a,o,l)=>{let c=(a[1]+o[1]+l[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function qd(i,t,e,n,s,r){let a;for(let[o,l,c,h,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let f=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;f.push([t+l*Math.cos(p),o,e+(h+c+(h-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],f[d],f[p],u),i.tri(a[d],f[p],a[p],u)):i.tri(f[d],f[p],[t,o,e],n)}a=f}}function kl(i,t,e,n,s,r,a){Bh(i,Gd,(o,l,c)=>[e+(c-2.25)*s*.78,n+(l-3.94)*s,t*(.035-o)*s],(o,l,c)=>o[1]+l[1]+c[1]>3*n+2.45*s?a:r)}function Nl(i,t,e,n,s,r,a){Bh(i,Wd,(o,l,c)=>{let h=-o-.39;return s?[t*(.63+h*1.68),3.62+(l-4.07)*3.2+h,2.64+(c-3.91)*1.49-h*3.46]:[e+(c-3.91)*.91-h*.62,n+(l-4.07)*1.84+h*h*.54,t*(.39+h*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var io={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in io)io[i]=io[i].map(t=>new St(t));function jd(i,t,e,n,s,r,a){let[o,l,c,h]=io[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(h,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function Yd(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:io[t][2]},s.uniforms.skyEdge={value:io[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function Zd(i,t,e,n,s){let[,,r,a]=io[t.alien],o=5+t.id%6,l=(c,h)=>{let u=e+h*Math.cos(c),f=n+h*Math.sin(c);return[u,s(u,f)+.16,f]};for(let c=0;c<o*8;c++){let h=Math.PI*2*c/(o*8),u=Math.PI*2*(c+1)/(o*8),f=(d,p,g)=>{i.tri(l(h,d),l(u,d),l(h,d+p),g),i.tri(l(u,d),l(u,d+p),l(h,d+p),g)};f(4.24,.046,r),f(4.55,.033,a),c%4===0&&i.tri(l(h,4.1),l(u,4.1),l((h+u)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{sin:We,cos:sn,PI:Vh}=Math,Gi=2*Vh,_s="#161431",ea="#334563",cs="#fff1c1",Wi="#edac39",Ms="#ffe890",oi="#4feafe",zl="#fe4654";var Xi=[-1,1];function Jd(i,t,e,n="balanced"){let s=new i,r=new Xt,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,h=t*2.4,u=[];function f(y=0,I=0,k=0){for(;u.length<s.p.length;)u.push(y,I,k)}let d=(y,I,k,z,H,B=H,U=H)=>s.part("ball",y,I,k,z,H,B,U),p=(y,I,k,z,H,B=H,U=H)=>s.part(o?"ball":"round",y,I,k,z,H,B,U);function g(y,I,k,z,H=z,B=c){let U=new at(...I),R=new at(...k).sub(U).normalize(),O=new at().crossVectors(R,Math.abs(R.y)>.88?new at(1,0,0):new at(0,1,0)).normalize(),F=new at().crossVectors(R,O),D=(G,X,Y)=>G.map(($,P)=>$+Y*(O.getComponent(P)*sn(X)+F.getComponent(P)*We(X))),A=D(I,0,z),V=D(k,0,H);for(let G=1;G<=B;G++){let X=D(I,G*Gi/B,z),Y=D(k,G*Gi/B,H);s.tri(A,V,X,y),s.tri(V,Y,X,y),A=X,V=Y}}function x(y,I,k,z=k,H=4){for(let B=1;B<I.length;B++){let U=(z-k)/(I.length-1);g(y,I[B-1],I[B],k+(B-1)*U,k+B*U,H)}}function m(y,I,k=.04,z=o?14:24){for(let H=0;H<z;H++){let B=H*Gi/z,U=(H+1)*Gi/z;s.tri(I(B,-k),I(B,k),I(U,k),y),s.tri(I(B,-k),I(U,k),I(U,-k),y)}}function b(y,I,k,z){d(_s,y,I,k,z,z*1.26,z),d("#ffb243",y*1.055,I,k+z*.36,z*.82,z*.94,z*.84),d(_s,y*1.09,I,k+z,.38*z,.81*z,.36*z),d(cs,y*1.11,I+.39*z,k+1.19*z,.24*z),f(3,I,.18)}let T=[];function v(y,I,k=c+2,z=!1){let H,B=new at(1,0,0),U=I.map(([R,O,F])=>new at(R,O,F));for(let R=0;R<I.length;R++){let[O,F,D,A,V=A,G=y]=I[R],X=z?new at(0,1,0):U[Math.min(I.length-1,R+1)].clone().sub(U[Math.max(0,R-1)]).normalize();B.addScaledVector(X,-B.dot(X)),B.lengthSq()<.001&&B.set(0,0,1).cross(X),B.normalize();let Y=new at().crossVectors(X,B),$=I[Math.max(0,R-1)],P=I[Math.min(I.length-1,R+1)],N=U[Math.max(0,R-1)].distanceTo(U[Math.min(I.length-1,R+1)])||1,Q=(P[3]-$[3])/N,K=[];for(let q=0;q<k;q++){let tt=Gi*q/k,lt=sn(tt),ot=We(tt),J=U[R].clone().addScaledVector(B,lt*A).addScaledVector(Y,ot*V),st=B.clone().multiplyScalar(lt).addScaledVector(Y,ot*A/Math.max(V,.001)).addScaledVector(X,-Q).normalize();K.push({p:J.toArray(),normal:st})}if(H){let lt=function(ot,J,st){s.tri(ot.p,J.p,st.p,G);for(let{normal:rt}of[ot,J,st])tt.push(rt.x,rt.y,rt.z)},q=s.p.length,tt=[];for(let ot=0;ot<k;ot++){let J=(ot+1)%k;I[R-1][3]&&lt(H[ot],H[J],K[ot]),A&&lt(H[J],K[J],K[ot])}T.push([q,tt])}H=K}}function S(y,I,k,z,H,B=0,U=Wi){let R=(A,V)=>I.map((G,X)=>G+(k[X]-G)*A+(X===1?H*4*A*(1-A):0)+(X===B?V*z:0)),O=I,F=I,D=I;for(let A=1;A<=4;A++){let V=A/4,G=We(V*Vh),X=R(V,G),Y=R(V,0),$=R(V,-G);Y[2]+=.042*G,A>1&&(s.tri(O,F,Y,y),s.tri(F,D,Y,U)),A<4&&(s.tri(O,Y,X,y),s.tri(Y,D,$,U)),O=X,F=Y,D=$}}let _=0;if(a==="velshari"||a==="skaari"){let y=a==="velshari",I=y?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],k=y?"#301559":"#151222",z=y?"#b495fc":"#c68644",H=["#f4432f","#fc5b1a","#b92443"][t%3],B=o?7:l?14:10;v(I,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],B);let U=y?2.08:2.29;v(y?I:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,U-.21,.292],[0,5.7,U,.34]],B);for(let R=0;R<7;R++){let O=3.55+R*.286,F=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][R];v(y?Wi:z,[[0,O+.01,F-.18,.213,.14],[0,O,F,.187,.081],[0,O+.076,F+.045,.133,.046],[0,O+.14,F+.037,0]],5)}v(I,[[0,5.65,U-.58,0],[0,5.73,U-.34,.37,.34],[0,5.76,U,.473,.44],[0,5.72,U+.36,.38,.34],[0,5.61,U+.63,.18,.21],[0,5.58,U+.72,0]],B),v("#b58253",[[0,5.71,U+.29,.36,.23],[0,5.64,U+.63,.31,.212],[0,5.54,U+1.02,.221,.153],[0,5.45,U+1.34,.112,.103],[0,5.35,U+1.41,.068,.096,k],[0,5.14,U+1.45,0,0,k]],8),v(y?k:"#502526",[[0,5.51,U+.28,.32,.16],[0,5.42,U+.65,.3,.105],[0,5.365,U+1.08,.218,.085],[0,5.39,U+1.39,0]],6);for(let R=0;R<6;R++){let O=(y?-.52:.09)+R*(y?.255:.184),F=[(R%2-.5)*.54,5.82+1.73*We(O),U-.24-1.92*sn(O)];S(H,[0,5.81,U-.23],F,.125,.066,1,y?Wi:"#8c2617"),S(Wi,[0,5.91,U-.23],F,.095,.04,0,H)}if(y)d(Wi,0,3.08,1.6,.3,.41,.17),f(),d(oi,0,3.08,1.69,.23,.321,.16),f(0,0,1.25);else{v(I,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let R=0;R<13;R++){let O=1.01-R*.39,F=1.15-R*.053;S(z,[0,3.28,O],[0,3.41+F,O-.45],.128,.09,1,k),R>3&&g(k,[0,3.02+R*.018,O],[0,3.03+R*.018,O-.084],.585-(R-4)*.051)}}f();for(let R of Xi){b(R*.414,5.86,U+.12,.142);for(let F=0;F<4;F++)S(y?"#3264aa":k,[R*.48,5.85,U],[R*.54,5.9-F*.214,U-.87+.097*F],.066,.02,1,y?oi:z);for(let F=0;F<(y?7:17);F++){let D=F/(y?7:17),A=1.34-D*(y?1.6:4.3),V=y?4.37-.85*D:5.73-3.4*D;S(y?"#9e2642":F%2?"#5b3b37":"#cc9063",[R*(.19+.29*D),3.28,A],[R*(.41+.27*D),V,A-1.26],.161,.23,1,F%2?k:z),y||(S(ea,[R*.45,3.43,A],[R*(.98-.46*D),V-.8,A-1.68],.214,.213,1,F%3?k:"#b88057"),S("#4279a7",[R*.65,3.32,A],[R*(1.16-.51*D),V-1.42,A-2.11],.198,.12,1,F%2?k:"#75423a"))}if(y&&p("#5f317b",R*.58,3.46,1.14,.281,.283,.324),x(k,[[R*.44,5.99,U-.08],[R*.51,6.04,U+.23],[R*.46,5.98,U+.42]],.056,.025),!y){for(let F=0;F<4;F++)g(cs,[R*(.32-.023*F),5.49,U+.45+.126*F],[R*(.31-.023*F),5.32,U+.5+.126*F],.061,0,3);p(ea,R*.67,3.37,.67,.34,.46,.46),d("#778bb4",R*.81,3.48,.64,.25,.37,.38),x(k,[[R*.14,3.51,-.51],[R*.77,3.22,-.51],[R*.7,2.73,-.51],[R*.23,2.39,-.51]],.09);for(let F=0;F<3;F++)m(Wi,(D,A)=>[R*.784,3.13+(.094+A)*We(D),-.74-F*.245+(.094+A)*sn(D)],.033,10)}if(x(y?Wi:k,[[0,3,1.58],[R*.58,3.55,1],[R*.68,3.35,.55],[R*.77,3.01,.44],[R*.6,2.61,.6],[0,2.41,.84]],y?.046:.093),f(),y)for(let F=0;F<(o?8:19);F++)d([oi,"#f682ce",Ms][F%3],R*(.764-.016*(F%7-2)**2),3+.24*We(F*7),.54-F%7*.286,.051+.025*We(F+1));f(0,0,.73);for(let F of y?[-1,1]:[-1]){let D=y?F*1.12:-.27,A=[R*.66,.148,D-.14];v(I,[[R*.48,2.96,D,y?.292:.428],[R*.58,2.63,D+.064,y?.339:.485],[R*.62,2.24,D+.29,y?.22:.364],[R*.67,1.81,D+.36,y?.158:.216],[R*.69,1.39,D+.11,.142,.14,k],[R*.7,1.02,D-.21,.1],[R*.69,.79,D-.29,.108],[...A,.095]],c+1);for(let V=0;V<5;V++){let G=V*.139;S(y?"#50357d":"#275983",[R*(y?.819:.93),2.948-G,D+G*.4],[R*(y?.85:1.04),2.681-G,D-.722+G*.557],.119,.082,1,V%2?k:z)}d(k,...A,.131,.135,.218);for(let V=-1;V<=1;V++)v(y?k:cs,[[...A,.094],[A[0]+V*.16,.133,D+.105,.068],[A[0]+V*.293,.051,D+.39,0]],4);y||v(_s,[[...A,.083],[R*.49,.32,D-.04,.131],[R*.48,.49,D+.124,.09],[R*.5,.41,D+.31,0]],5),f(R*F,2.66)}let O=[R*1.09,2.62+R*(y?.1:.266),2.53];v(I,[[R*.45,3.38,1.31,.251],[R*.72,3.11,1.61,.169],[R*1.04,2.98,1.78,.19],[...O,.082]],6);for(let F=0;F<5;F++){let D=F*.185;S(y?"#345594":"#30638c",[R*1.166,2.96-.236*D,1.79+D],[R*1.309,2.79-.323*D,.946+D*1.64],.146,.069,1,F%2?k:z)}for(let F=-1;F<=1;F++){let D=O[0]+F*.164,A=O[1]+F*.128;v("#29172a",[[...O,.084],[D,A-.15,2.69,.081],[D,A-.43,2.76,.06],[D,A-.6,2.66,.046],[D,A-.54,2.42,0]],5)}f(y?R*2:0,3.6)}for(let R=-2;R<=2;R++){let O=[0,2.97,y?-1.54:-4.21],F=[R*.472,y?1.38+.48*R:1.81+R*.234,(y?-4.73:-5.85)+R*R*.194],D=y?["#382746","#a03959","#504688","#447dbc","#214b72"][R+2]:k;if(S(D,O,F,y?.158:.074,y?.469:.06,1,y?k:"#ab7252"),S(D,O,F,y?.19:.113,y?.469:.06,0,y?k:"#ab7252"),y){d(Wi,...F,.071,.098,.064);for(let A of Xi)d("#16b7b4",F[0]+A*.074,F[1],F[2],.063,.071,.067)}}f(7)}else if(a==="lumen"||a==="myco"){let y=a==="lumen",I=y?5:5.8,k=y?2.01:2.86,z=y?1.55:1.05,H=y?"#ffab2d":"#ff84b2",B=y?"#508ee1":"#7245ee",U=y?"#142e64":"#481267",R=y?"#6dbaff":"#ef72f8",O=(A,V,G)=>[V*sn(A),G,V*We(A)],F=o?12:l?24:18;_=y?.22:0;let D=[[0,I+z,R],[.31,I+.96*z,B],[.59,I+.81*z,B],[.83,I+.56*z,U],[.97,I+.27*z,U],[1,I,U],[.99,I-.064,R],[.76,I-.19,B],[.44,I-.45,H],[.21,I-.55,cs],[0,I-.63,H]];v(U,D.reverse().map(([A,V,G])=>[0,V,0,A*k,A*k,G]),F,!0),f(0,0,.28),m(R,(A,V)=>O(A,k+.018,I+V),.038,32),p(H,0,I-.51,0,.577,.36,.577),f(0,0,.92),y&&(v(H,[[0,I-.97,0,0],[0,I-.799,0,.565,.565,cs],[0,I-.599,0,1.083],[0,I-.326,0,1.552],[0,I-.14,0,1.764]],F,!0),f(0,0,1.04));for(let A=0;A<F;A++){let V=Gi*A/F,G=Gi/F;if(y){let Y=($,P)=>O(V+P*G,1.037*k*We(.265+$*.412),I+1.036*z*sn(.265+$*.412));for(let $=0;$<3;$++){let P=.5*($%2);x("#c38b60",[Y($,P),Y($+.34,P),Y($+1,P+.5)],.018,.017,3),g("#c38b60",Y($+.34,P),Y($+1,P-.5),.017,.017,3)}f(0,0,.31)}let X=O(V,k*.59,I-(y?.61:.44));if(x(y?"#704023":"#271032",[[0,I-(y?.96:.71),0],O(V,.49,I-(y?.846:.68)),X,O(V-.134,k,I-.04)],.092,.022,4),g(U,X,O(V+.134,k,I-.04),.041,.026,4),f(),d(y?Ms:oi,...O(V,k*.85,I-.26),.069),d(cs,...X,.061),f(0,0,1.12),y){let Y=A%2===0,$=o?8:14,P=N=>O(V+(Y?1:-1)*N*.39,1.45-N/$*.98+.22*We(N*.79),I-.22-N/$*(3.5+.65*sn(4*V)));if(o&&!Y)continue;for(let N=0;N<$;N++)g(Y?Wi:Ms,P(N),P(N+1),.022,.018,3),N%4===1&&d(Ms,...P(N),.047);d(cs,...P($),.074),f(6,V,.63)}else{let Y=[O(V,1.69,.045),O(V,.81,.59),O(V+.31,.42,1.26),O(V+.7,.37,2.49),O(V+.71,.55,3.89),X];v(A%3?U:"#752b72",Y.map(($,P)=>[...$,[.04,.24,.19,.15,.114,.064][P]]),4),x("#391548",[Y[4],O(V+.53,1.15,4.41),O(V+.44,2.29,5.63)],.085,.023,3),f();for(let $=0;$<4;$++)d($%2?oi:R,...O(V+.37,.45+.26*sn($*2),1.91+$*.92+We(V*3)),.058);f(0,0,.87)}}if(y){for(let A=0;A<3;A++)m(A===0?Ms:Wi,(V,G)=>O(V,1.14-A*.24+G,4.54-A*.24),.044);g(Ms,[0,4.52,0],[0,1.35,0],.046,.013);for(let A=0;A<5;A++)d(cs,0,4.19-A*.66,0,.126,.174,.126);f(0,0,.74)}else{v(U,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let A=0;A<6;A++){let V=A*Gi/6,G=1.11*sn(V),X=1.11*We(V),Y=.53+.7*(A%2);v(U,[[G,.03,X,.134],[G,Y,X,.058],[G,Y+.12,X,.54,.54,B],[G,Y+.25,X,.396],[G,Y+.354,X,0]],7)}f(),m(R,(A,V)=>O(A,3.09+V,6.13+.39*sn(A)),.022,36),f(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let U=function(F,D,A,V,G,X,Y){let $=(K,q,tt)=>[F+K*G*sn(V)+q*X*We(V),D-K*G*We(V)+q*X*sn(V),A+tt*Y],P=$(0,.48,-1.1),N=$(0,.63,-.18),Q=$(0,0,1);for(let K of Xi){let q=$(K,.09,.33),tt=$(K*.92,.28,-.42),lt=$(K*.9,-.11,-.43);s.tri(Q,q,N,K===1?k:I),s.tri(q,tt,N,K===1?k:z),s.tri(N,tt,P,k),s.tri(q,tt,lt,I),s.tri(tt,lt,P,_s)}},y=a==="stone",I=y?"#403736":"#171529",k=y?"#846957":"#464456",z=y?"#c69866":"#838999",H=y?oi:zl,B=y?2.08:3.92,R=y?1.51:1.14,O=y?1.04:.65;v(I,[[0,B,-2.15,0],[0,B,-1.39,R*.81,O*.68],[0,B,0,R,O],[0,B,1.04,R*.88,O*.85],[0,B,1.66,R*.48,O*.61],[0,B,1.82,0]],10);for(let F=-3;F<=3;F++){let D=F*.52,A=1-.047*F*F;for(let V=-4;V<=4;V++){if(!y&&V%2)continue;let G=V*.35+.106*(F%2);U(We(G)*R*A,B+sn(G)*A*O,F*.52,G,.36,.37,.54)}if(y){let V=B+O*A;g(k,[0,V,D],[0,V+.91-F*F*.053,D-.62],.26,0,5);for(let G of Xi)g(H,[G*.33,V,D],[G*.42,V+.41,D-.32],.096,0,4)}}f();for(let F of Xi)for(let D=-1;D<=1;D++){let A=[F*(y?1.59:2.84-.64*D*D),.075,D*(y?1.94:2.66)],V=[F*(y?1.44:1.98-.42*D*D),y?1.14:3.02,D*(y?1.45:1.96)],G=[F*.71,B-.27,D*.74],X=[F*(y?1.37:1.49-.46*D*D),y?1.77:2.22,D*(y?1.32:1.58)],Y=[F*(y?1.53:2.44-.55*D*D),y?.47:1.78,D*(y?1.64:2.31)];if(y){v(I,[[...G,.43],[...X,.51],[...V,.352],[...Y,.284],[...A,.338]],7);for(let[$,P,N]of[X,V,Y])U($+F*.29,P,N,F*1.22,.464,.346,.454);for(let $=-1;$<=1;$++)g(k,[A[0]+$*.178,.19,A[2]],[A[0]+$*.25,.046,A[2]+.53],.148,0,5)}else{g(I,G,X,.233,.141),g(k,X,V,.172,.119),v(ea,[[...V,.1],[...V.map(($,P)=>$*.75+Y[P]*.25),.224],[...Y,.12],[...A,0]],6);for(let $ of[X,V,Y])d(I,...$,.18);for(let $ of[X,V])d(zl,$[0]+F*.156,$[1],$[2],.058,.08,.08)}f(F*(D?1:-1),y?1.98:2.28)}if(y){v(I,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let F=0;F<4;F++)U(0,2.84-F*.24,1.46+F*.437,0,.49-F*.074,.39,.44),g(k,[0,2.84-F*.24,1.46+F*.437],[0,3.56-F*.37,1.05+F*.43],.184,0);for(let F of Xi){v(I,[[F*.29,2,1.86,.319],[F*.41,1.67,2.42,.201],[F*.36,1.19,2.75,.114],[F*.31,.89,2.74,0]],6);for(let D=0;D<3;D++)U(F*(.69-.087*D),2.43-D*.137,1.54+D*.309,F,.26,.31,.343);d(_s,F*.486,2.07,2.39,.141,.126,.243),f(),d(oi,F*.564,2.117,2.47,.081,.068,.124),f(0,0,.87)}}else{x(ea,[[0,B+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let F of Xi)for(let D=0;D<3;D++){let A=F*(.784+D*.125),V=1.08-.51*D;d(ea,A,B,V,.294),d(zl,A+F*.16,B,V+.138,.131)}g(ea,[0,B,1.18],[0,B,1.87],.634,.53,12),g(_s,[0,B,1.85],[0,B,1.89],.48,.48,12),m(z,(F,D)=>[(.486+D)*sn(F),B+(.486+D)*We(F),1.89],.03),p("#680620",0,B,1.79,.491,.491,.261),f(),p(zl,0,B,1.98,.31,.31,.169),d(cs,0,B,2.13,.109),f(0,0,1.3)}}else if(a==="thal"){_=.16;let y=["#26285b","#343269","#263969"][t%3],I="#6c8ac9";v(y,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let k of Xi){for(let z=0;z<4;z++){let H=.179+z*.182;x(I,[[k*H,4.63-.378*H,1.13],[k*(H+.13),5.21-.543*H,.068],[k*(H+.24),5.58-.565*H,-.916],[k*(H+.059),5.22-.47*H,-1.84]],.041,.023,3),d(z%2?oi:"#f26eff",k*(H+.24),5.58-.565*H,-.916,.068)}f(0,0,.34),b(k*.549,4.03,1.207,.184),x(I,[[k*.18,3.95,1.539],[k*.664,4.19,1.23],[k*.945,4.26,.736]],.084,.044),f()}for(let k=0;k<8;k++){let z=k*Gi/8+.34,H=1.83-1.41*We(z),B=2.76+.54*sn(z*2),U=(D,A,V=0)=>[D*sn(z+V),A,D*We(z+V)],R=[[0,3.69,0],U(.86,3.44),U(1.63,3.05,.132),U(B,2.01+.71*H,.21),U(B+.69,H+.62,.33),U(B+.77,H+.22,.47),U(B+.48,H,.59),U(B+.05,H+.21,.71),U(B-.16,H+.52,.74)],O=R.map((D,A)=>[...D,[.46,.42,.349,.248,.172,.125,.096,.058,0][A]]),F=[O[0],O[1]];for(let D=1;D<O.length-1;D++)for(let A of[.23,.77])F.push(O[D].map((V,G)=>V*(1-A)+O[D+1][G]*A));F.push(O.at(-1)),v(y,F,c+1);for(let D=1;D<7;D++){let[A,V,G]=R[D],X=.387-.048*D;d("#d58668",A,V-X,G,X*.54,X*.27,X*.56),d(D%2?Ms:oi,A+X*.78*sn(z+.75),V+X*.61,G+X*.78*We(z+.75),.081-.007*D)}f(6,z,.23)}}else if(a==="arb"||a==="arch"){let y=a==="arb",I=y?"#878696":"#437abb",k=y?"#191933":"#275193",z=y?"#cb9754":"#8cefff",H=y?"#505775":"#508dd8";_=y?0:.147;let B=o?8:12;if(v(k,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],B,!0),v(y?_s:I,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(I,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],B,!0),v(y?H:z,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),y){v(k,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],B,!0);for(let U=0;U<12;U++){let R=U*Gi/12;g(U%3===0?z:H,[1.049*sn(R),.124,.774*We(R)],[.553*sn(R),2.76,.425*We(R)],.034,.02,4)}}f(0,0,y?0:.33);for(let U of Xi){for(let F=0;F<5;F++){let D=4.35-.294*F;x(z,[[0,D-.24,.568-F*.036],[U*(.469-.056*F),D,.459-F*.032],[U*(.812-.09*F),D+.064,.104]],.029,.018,3)}if(x(y?Wi:oi,[[U*.627,4.47,.36],[U*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),y){for(let F=0;F<3;F++){let D=4.55-F*.306;v(F%2?_s:H,[[U*.392,D-.093,0,.26,.35],[U*.773,D,0,.274,.51],[U*1.052,D+.06,0,.178,.374],[U*1.31,D+.41,.06,0]],7),x(z,[[U*.391,D-.118,.26],[U*.76,D+.053,.51],[U*1.31,D+.41,.06]],.047,.012)}v(_s,[[U*.29,4.47,-.072,.332,.37],[U*.443,4.996,-.172,.151,.373],[U*.55,5.36,-.327,0]],6),x(z,[[U*.185,4.31,.471],[U*.405,4.88,.221],[U*.55,5.36,-.327]],.043,.024),x(z,[[U*.129,5.51,.53],[U*.398,5.77,.432],[U*.617,6.04,-.237]],.02,.063,4),d(H,U*.444,6.019,.058,.114,.262,.304),d("#131322",U*.236,5.892,.568,.207,.163,.121)}f(0,0,y?0:.71),d(y?Ms:cs,U*.241,5.911,.671,y?.061:.101,.054,.041),f(3,5.911,1.23);let R=y?[U*1.546,2.798+.31*U,.751]:[U*1.996,2.671,.56],O=[U*1.224,3.269,.123];v(k,[[U*.738,4.31,0,.229],[U*.976,4.166,0,.298],[...O,.169],[...R.map((F,D)=>.58*F+.42*O[D]),y?.297:.207],[...R,.142]],7),y&&v(k,[[R[0],1.338,.619,.302,.155],[R[0],R[1],.734,.225]],7),x(z,[[U*.966,4.274,.237],[U*1.28,3.26,.303],[R[0],R[1],.93]],.028,.016),d(I,...R,.173,.234,.16);for(let F=-1;F<=2;F++){let[D,A,V]=R;v(I,[[D+.066*F,A-.061,V+.081,.045],[D+.093*F,A-.249,V+.15,.039],[D+.117*F,A-.33,V+.201,.021]],4)}if(f(0,0,y?0:.531),y){if(U===1){g(_s,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let F of Xi)v(z,[[1.55,4.666,.77,.061],[1.55+F*.319,5.066,.77,.083],[1.55+F*.217,5.466,.77,.067],[1.55+F*.386,5.917,.77,0]],5);f(),d(oi,1.55,5.218,.77,.136,.286,.136)}}else{v(k,[[U*.246,2.62,0,.271],[U*.334,2.18,0,.28],[U*.398,1.541,.12,.17],[U*.444,1.139,0,.204],[U*.516,.318,0,.111]],7),d(I,U*.514,.28,.114,.137,.127,.29),x(oi,[[U*.124,2.479,.221],[U*.51,1.51,.186],[U*.507,.379,.113]],.029,.016,3),f(U,2.59,.69);let F=(D,A)=>[(3.2+A)*sn(D),4.08+U*.946*sn(D)+.43*We(D),(2.95+A)*We(D)];m(Wi,F,.107,40),m("#74523e",(D,A)=>{let V=F(D,.104);return V[1]+=A,V},.096,40);for(let D=0;D<24;D++){let A=D*Gi/24;d(oi,...F(A,.134),.052),D%2===0&&g(z,F(A,.106),F(A,-.274),.028,.018,3)}f(U*5,4.08,.29)}}for(let U=0;U<4;U++)d(oi,0,4.143-U*.458,.556-.032*U,.087,.172,.067);f(0,0,.92)}else if(a==="choir"){_=.224;for(let y of Xi){let I=(k,z)=>{let H=4.98*k+(y<0?Vh:0);return[(3.48*k+z)*sn(H),3.79+(3.48*k+z)*We(H)*.79,.51*We(H*2)+.33]};for(let k=0;k<54;k++){let z=k/54,H=(k+1)/54,B=.225*(1-z*.83);s.tri(I(z,B),I(z,-B),I(H,B),"#ff8d2c"),s.tri(I(z,-B),I(H,-B),I(H,B),"#ffdf67")}}f(4,3.79,1.4),p(Ms,0,3.79,0,.48),p(cs,0,3.79,.242,.313),f(0,0,1.73);for(let y of Xi){let I=o?8:l?18:14,k=o?30:48;for(let z=0;z<I;z++){let H=z%4===0?Ms:y===1?oi:z%3===0?"#bc59fe":"#387cdf",B=(U,R)=>{let O=Gi*z/I+U*(y===1?4.03:-2.94),F=.141+U*3.38+R;return[F*sn(O),3.79+F*We(O)*.864,F*.37*We(2*O+U*4)]};for(let U=0;U<k;U++){let R=U/k,O=(U+1)/k,F=(z%4===0?.072:.034)*(1-.68*R);s.tri(B(R,F),B(R,-F),B(O,F),H),s.tri(B(O,F),B(R,-F),B(O,-F),H),U%9===0&&d(H,...B(R,.04),.044)}}f(y*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);f();let M=s.finish(),C=M.material.clone();C.flatShading=!1;for(let[y,I]of T)M.geometry.attributes.normal.array.set(I,y);let w={value:0},E={value:0},L={value:0},W={value:0};return M.geometry.setAttribute("motion",new $t(u,3)),C.onBeforeCompile=y=>{Object.assign(y.uniforms,{stride:w,blink:E,gesture:L,clock:W,drift:{value:_},offset:{value:h}}),y.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+y.vertexShader.replace("#include <begin_vertex>",`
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
  `),y.fragmentShader=`varying float radiance;
`+y.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},M.material=C,M.castShadow=!1,r.add(M),r.userData={stride:w,gesture:L,clock:W,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var na=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new St(t),fog:new St(e),sky:new St(n),glow:new St(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),Za=na[0],$d=["104","405","210","540","012","074","620","746","081","502","018","041"],B6={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Hh=new Map;function V6(i,t,e){if(e===0||i===t)return na[i];if(e===512)return na[t];let n=(i*10+t)*513+e;if(Hh.has(n))return Hh.get(n);let s=e/512,r=s*s*(3-2*s),a=na[i],o=na[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return Hh.set(n,l),l}function Qd(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=B6[i.id]||$d[(i.id*7+Math.floor(i.id/5))%$d.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function qi(i,t,e){if(!i?.culture)return Za;let{u:n,v:s,order:r}=i.zones??=Qd(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return V6(r[1],r[c>0?0:2],h)}function Kd(i){if(!i.culture)return"";let{order:t}=i.zones??=Qd(i);return t.map(e=>na[e].name).join(" \xB7 ")}var ae=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Gh={value:1},yi={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Fl=10,Mr=512;function e2(i,t){if(!ae)return{value:null};let e=new Uint8Array(Mr*Mr*4*Fl);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new Uo(e,Mr,Mr,Fl);n.wrapS=n.wrapT=Oi,n.magFilter=gi,n.minFilter=Ri,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=Mr,r.height=Mr*Fl;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,Mr,Mr*Fl).data),n.needsUpdate=!0},s.src=i,{value:n}}var Wh=e2("textures/surface.jpg",[128,128,128,255]),Xh=e2("textures/normal.jpg",[128,128,255,255]),ia=`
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
`,Ja=i=>{i.uniforms.surfaces=Wh,i.uniforms.reliefs=Xh},t2={};function n2(i){if(i.mat!==void 0)return i.mat;i.getHSL(t2);let{h:t,s:e,l:n}=t2,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=yi.wood:t>.19&&t<.47&&e>.25&&n<.62?s=yi.leaf:e<.22&&n<.6?s=yi.rock:s=yi.sand,i.mat=s}var i2=i=>["loft","guild"].includes(i)?yi.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?yi.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?yi.wood:yi.sand;function H6(){let i=mi.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var G6=`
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
}`;function s2(i,t,e,n,s,r){H6(),i.info.autoReset=!1;let a=new ur(1,1,ns),o=new Ii(1,1,{depthTexture:a}),l=new dr,c=new hr,h=new ne,u=new ce(new vs(2,2),new Ln({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r,cost:Gh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:G6,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,l.add(u),()=>{let{width:f,height:d}=i.domElement;!f||!d||((o.width!==f||o.height!==d)&&(o.setSize(f,d),h.set(1/f,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}var{PI:bi,sin:me,cos:ge,floor:W6,abs:qh}=Math,Zn=bi*2,X6={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},r2=Object.fromEntries(Object.entries(X6).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),q6=Object.fromEntries(Object.entries(r2).map(([i,t])=>[i,new St(t[4]).multiplyScalar(2.2)])),$a=i=>r2[i];function j6(i,t,e,n,s,r){let a=ge(s),o=me(s),l=(v,S,_)=>[t+r*(a*v+o*_),e+r*S,n+r*(a*_-o*v)],c=(v,S,_,M,C,w,E,L,W=0)=>i.part(v,S,...l(_,M,C),r*w,r*E,r*L,s+W),h=(...v)=>c("box",...v);function u(v,S,_,M,C,w=C,E=C){if(C>.74)return c("ball",v,S,_,M,C,w,E);let L=[S,_+w,M],W=[S-C,_-w*.51,M+E],y=[S+C,_-w*.51,M+E],I=[S,_-w*.51,M-E];d(v,L,W,y),d(v,L,y,I),d(v,L,I,W),d(v,I,y,W)}let f=(v,S,_,M,C,w)=>c("cylinder",v,S,_,M,C,w,C),d=(v,S,_,M)=>i.tri(l(...S),l(..._),l(...M),v),p=(v,S,_,M,C)=>{d(v,S,_,M),d(v,S,M,C)};function g(v,[S,_,M],[C,w,E],L){let W=Math.abs(_-w)>Math.abs(S-C),y=(I,k,z,H)=>[I+(W?H:0),k+(W?0:H),z];p(v,y(S,_,M,-L),y(S,_,M,L),y(C,w,E,L),y(C,w,E,-L)),Math.abs(E-M)>Math.abs(w-_)+Math.abs(C-S)?p(v,[S-L,_,M],[S+L,_,M],[C+L,w,E],[C-L,w,E]):p(v,[S,_,M-L],[S,_,M+L],[C,w,E+L],[C,w,E-L])}function x(v,S,_,M,C,w,E,L=0,W=0,y=Zn,I=20){let k=(z,H)=>{let B=(C+H)*ge(z),U=(w+H)*me(z);return[S+B*ge(L)+U*me(W)*me(L),_+U*ge(W),M-B*me(L)+U*me(W)*ge(L)]};for(let z=0;z<I;z++){let H=z*y/I,B=H+y/I;p(v,k(H,E),k(H,-E),k(B,-E),k(B,E))}}function m(v,S,_,M=10,C=0){let w;for(let[E,L,W,y=0,I=0,k=1]of _){let z=[];for(let H=0;H<M;H++){let B=Zn*H/M,U=L*(1+C*(me(3*B+E*.13)+.5*ge(5*B-E*.1)));z.push([v+y+U*me(B),E,S+I+k*U*ge(B)])}if(w)for(let H=0;H<M;H++){let B=(H+1)%M;L?p(W,w[H],w[B],z[B],z[H]):d(W,w[H],w[B],z[H])}w=z}}function b(v,S,_,M,C,w,E,L,W,y,I=0,k=!1){let z=(H,B,U=1)=>{let R=C+(w-C)*B/y,O=E+(L-E)*H/W,F=S*U*ge(R)*me(O),D=S*U*me(R);return[F*ge(I)-D*me(I),v+F*me(I)+D*ge(I),S*U*ge(R)*ge(O)]};for(let H=0;H<y;H++)for(let B=0;B<W;B++){let U=k?.04:0;p((B+3*H)%5?_:M,z(B,H),z(B+1-U,H),z(B+1-U,H+1-U),z(B,H+1-U)),k&&(B*7+H*3)%4===0&&p(k,z(B+.14,H+.24,1.01),z(B+.33,H+.24,1.01),z(B+.33,H+.35,1.01),z(B+.14,H+.35,1.01))}}function T(v,S,_,M,C,w,E){p(w,[v-M,S,_],[v+M,S,_],[v+M,S+C,_],[v-M,S+C,_]);for(let L=0;L<6;L++){let W=y=>[v+M*ge(y),S+C+M*me(y),_];d(w,[v,S+C,_],W(L*bi/6),W((L+1)*bi/6))}E&&x(E,v,S+C,_+.03,M,M,M*.13,0,0,bi,8)}return{part:c,box:h,post:f,orb:u,tri:d,panel:p,spar:g,halo:x,loft:m,shell:b,arch:T}}function jh(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.alien,[u,f,d,p,g]=$a(h),x=q6[h],{part:m,box:b,post:T,orb:v,tri:S,panel:_,spar:M,halo:C,loft:w,shell:E,arch:L}=j6(i,e,n,s,r,a),W=c==="heart",y=c==="shed",I=W6(qh(me(e*.131+s*.817))*4),k=W?17:y?7:l?14:8+I*1.41,z=W?24:o?10:7,H=[-1,1],B="#fffce4",U="#ffbd55",R=new St("#ffdb82").multiplyScalar(2.1),O=(A,V,G=0)=>{for(let X=0;X<A;X++){let Y=X*Zn/A+G;V(me(Y),ge(Y),X,Y)}};if(t.wet||h==="thal"){T(f,0,.12,0,8.3,1.07);for(let A of H)for(let V of H)b(f,5*A,-2,5*V,1.65,5,1.65)}else T(f,0,-1.25,0,8,3.7);function F(A,V=y?3:1.72){if(o){b(f,0,2.05,A-1.78,V*2,3.6,3.51);for(let G=0;G<6;G++){let X=(Y,$)=>[V*ge(Y*bi/6),3.86+V*me(Y*bi/6),A-$];_(d,X(G,0),X(G+1,0),X(G+1,3.47),X(G,3.47))}L(0,.42,A,V,3.44,f,p);for(let G of H)M(p,[G*V,.36,A+.08],[G*V,3.94,A+.08],.22),M(x,[G*.31,1.9,A+.07],[G*.31,3,A+.07],.072);b(u,0,.31,A+.47,V*2+.9,.59,1.66)}}function D(A=5.65){w(0,0,[[.4,A+1.4],[1,A+.5,d],[5.2,A*.81,f],[6.12,A+.4,p],[6.51,A+.4,g],[7,0,d]],z),F(A+.5)}switch(h){case"velshari":{let G=function(Y,$,P,N){return[Y*P,A+$*P*.2+N,$*P]};D();let A=W?15:k+1,V=W?9:8.25;w(0,0,[[6,4],[7,2,u],[A,1.24,d]],z),m(o?"round":"ball","#198eaa",0,A,0,4,4,4),O(W?37:o?9:4,(Y,$,P)=>{let N=1.03*me(P*2.46),Q=ge(N),K=Y*Q,q=$*Q,tt=4.73+1.64*qh(ge(P*1.9));o&&v(P%2?"#64a978":"#acce86",3.65*K,A+3.65*me(N),3.65*q,.88,.82,.89),M(P%3?U:x,[3.54*K,A+3.54*me(N),3.54*q],[tt*K,A+tt*me(N),tt*q],.18)});let X=W?64:o?24:16;O(X,(Y,$,P,N)=>{let Q=me(N+Zn/X),K=ge(N+Zn/X),q=(lt,ot)=>G(Y,$,lt,ot),tt=(lt,ot)=>G(Q,K,lt,ot);if(_("#6984a9",q(V,-.65),q(V,.65),tt(V,.65),tt(V,-.65)),_("#c2d4ff",q(V,.65),q(V-1,.65),tt(V-1,.65),tt(V,.65)),_(f,q(V,-.65),q(V-1,-.65),tt(V-1,-.65),tt(V,-.65)),o){let lt=ot=>G(me(N+Zn/X*.68),ge(N+Zn/X*.68),V+.07,ot);_(R,q(V+.07,-.4),q(V+.07,.27),lt(.27),lt(-.4))}P%(X/8)||M("#b4ceff",q(3.7,0),q(V,0),.107)});for(let Y of H)(W||l)&&w(Y*5.37,-3,[[.45,2],[A*.59,1.2,d],[A+.4,.71,p],[A+1,.91,x],[A+5.4,0,p]],6);if(W)for(let Y of H){C("#a2d2ff",Y*8,14+Y*7,2,3.47,3.47,.051,.24,.35),b(p,Y*8,14+Y*7,2,2,.8,.89);for(let $ of H)M(u,[Y*8,14+Y*7,2],[Y*8+3.33*$,14+Y*7,2-.8*$],.035)}break}case"lumen":{let A=W?18:k+2,V=W?12:8.78;(W||l)&&(E(A-1,V*.73,"#384796","#c080da",.16,1.56,0,Zn,W?28:12,W?6:3,0,x),C(R,0,A+.44,0,V*.75,V*.75,.131,0,1.54,Zn,36)),w(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[A-3,1.35,u],[A,4,B]],z),F(4.3),m(o?"round":"ball",R,0,A,0,3.6,2.32,3.6);let G=W?36:o?11:5;O(G,(X,Y,$,P)=>{let N=A-4.7+1.85*ge(P*3+I),Q=.7+.3*me(P*7),K=[0,A+1,0];for(let tt=1;tt<=4;tt++){let lt=P+tt*.135,ot=[V*tt*.25*me(lt),A+1+1.9*me(bi*tt*.25)+(N-A-1)*tt*tt/16,V*tt*.25*ge(lt)];if(M(B,K,ot,.053),o&&tt<4&&(W||tt===2)&&v([u,d,x][(tt+$)%3],...ot,.67*Q,.95*Q,.67*Q),W||tt===4){let J=2*bi/G;M("#ffc3c9",ot,[V*tt*.25*me(lt+J),ot[1]+1.85*(ge((P+J)*3+I)-ge(P*3+I))*tt*tt/16,V*tt*.25*ge(lt+J)],.031)}K=ot}let q=Math.max(1,N-1.8-qh(ge($*4))*6);M(p,K,[K[0]*.97,q,K[2]*.97],.049),o&&v(R,K[0]*.97,q,K[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let A=h==="stone",V=W?4:l?3:k>10?2:1,G=5.25,X=1+V*G,Y=A?8.23:7.9,$=5.79;for(let P=0;P<V;P++){let N=1+G*P,Q=Y-P*(A?.14:.71),K=$-P*.47;if(w(0,0,[[N-.6,Q,f,0,-1,.68],[N+2.48,Q-.24,P%2?f:d,0,-1,.68],[N+2.82,Q-.09,u,0,-1,.68],[N+G-.57,Q-.6,P%2?d:f,0,-1,.68],[N+G-.55,0,u,0,-1]],8,.042),b(f,0,N+2.17,K-.97,Q*1.52,4.97,2.94),b(u,0,N,K+.38,Q*1.74,.52,2.96),A)for(let q of H){let tt=q*3.52;if(L(tt,N+.32,K+.58,2.26,1.44,"#ff9639","#6e3823"),o){L(tt,N+.32,K+.65,1.65,1,R);for(let lt=-1;lt<=1;lt++)M(f,[tt+lt*1.45,N+.3,K+.71],[tt+lt*1.45,N+3.1,K+.71],.107);M(f,[tt-2.22,N+1.71,K+.74],[tt+2.22,N+1.71,K+.74],.109)}}else{for(let q=-2;q<=2;q++){let tt=Q*.274*q;L(tt,N+.32,K+.58,Q*.105,2.42,q%2?R:"#ff9039")}if(o||l){let q=Q*.61;M(f,[q,N,K+1.65],[q,N+6.74,K+1.65],.105),S(p,[q,N+6.73,K+1.65],[q+2.9,N+5.64,K+1],[q,N+4.76,K+1.65])}}}if(A){for(let N of H)M(f,[N*1,1,7.45],[N*1,X+4,5.5],.16),M(p,[N*3,X,1],[-N*.88,X+5,1],.24);b(p,0,X+5,1,3,.67,1.23);let P=X*.69+1.3;b(f,0,P,6.49,1.78,3.22,1.39),b(R,0,P,7.21,1.34,1.26,.14)}else w(0,0,[[X-.69,Y-V*.73],[X+1,4.39,d,-1,-1],[X+3+I,0,u,-2,-2]],7,.1);F(7.41,A?1.22:1.39);break}case"myco":{let V=function(G,X,Y,$,P){let N=P?z:8;w(G,X,[[.32,$*.72],[Y*.27,$*.39,f],[Y*.61,$*.2,d,.4],[Y*.83,$*.43,u],[Y*.92,$*.84,d],[Y,$,f],[Y+.31,$,x],[Y+$*.24,$*.66,"#873ed9"],[Y+$*.34,0,f]],N,.073),P&&o&&O(W?24:9,(Q,K,q,tt)=>{let lt=[Q*1.92,Y*.58,K*1.92],ot=[Q*4.26,Y*.84,K*4.26],J=[Q*8.04,Y+.09,K*8.04];M(q%2?p:f,lt,ot,.179),M(f,ot,J,.18);let st=q%2?x:"#36e6ff";if(M(st,ot,[me(tt+.28)*7.76,Y,ge(tt+.28)*7.76],.064),v(st,Q*5.92,Y*.9,K*5.92,.21,.45,.21),W){let rt=tt+1.43;M(p,[Q*2,Y*.32,K*2],[me(rt)*2.58,Y*.73,ge(rt)*2.58],.123),M("#8dfdff",[Q*6.55,1,K*6.55],[Q*2.4,Y*.5,K*2.4],.054)}})},A=1.32*k;V(0,0,A,7.8,!0),O(W?6:o?3:2,(G,X,Y)=>{let $=A*(.3+.13*(Y%3)),P=W?8:5.38;if(V(G*P,X*P,$,W?4:2.85,!1),W){let N=(Y+.5)*bi/3+1,Q=[me(N)*7,$*.86,ge(N)*7];M(x,[G*P,$,X*P],Q,.068),M(x,Q,[me(N+.524)*P,A*(.3+.13*((Y+1)%3)),ge(N+.524)*P],.068)}},1),F(5.83);break}case"thal":{let V=function(G,X,Y,$,P){if(w(G,X,[[0,$],[1,$,"#fa6232"],[2,$*.95,f],[Y*.47,$*.66,"#173a51"],[Y*.59,$*.57,f],[Y*.61,$*.61,u],[Y*.86,$*.33,f],[Y,$*.22,d],[Y+.5,0,p]],P,.106),o&&P>8)for(let N=1;N<=3;N++)O(W?9:3,(Q,K,q)=>{let tt=Y*.23*N,lt=$*(1-.19*N),ot=q%2?x:R;v("#2181c5",Q*lt,tt,K*lt,lt*.56,lt*.43,lt*.56),v(ot,Q*lt*1.47,tt+.11,K*lt*1.47,.34,.33,.34)},N*1.1)},A=k*1.42;V(0,-1,A,5.43,z);for(let G of H)V(G*5.34,-2,A*(.6+.19*G),2.93,7);if(o&&O(W?30:14,(G,X,Y,$)=>{if(X>.93)return;let P=G*7.26,N=X*7.26,Q=2.45+1.84*me(Y*1.74);M("#f2d9bb",[P,0,N],[P+.39,Q,N],.08),M("#f2d9bb",[P+.39,Q,N],[P+.18,Q+.58,N+.2],.08),v("#ff455d",P+.18,Q+.57,N+.2,.28,.54,.28)}),F(5.12),W)for(let G=0;G<3;G++)C(x,0,A+G*1.35,0,3+G*1.5,3+G*1.5,.067,0,1.43);break}case"arb":{let A=k+4;w(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[A*.8,1.76,f],[A,0,u]],z);let V=W?18:o?9:5;O(V,(G,X,Y)=>{let $=A*(Y%2?.92:1.4),P=[6.92*G,1,6.92*X],N=[4.81*G,$*.63,4.81*X],Q=[6.09*G,$,6.09*X],K=[N[0]-X*1.11,N[1],N[2]+G*1.11],q=[N[0]+X*1.11,N[1],N[2]-G*1.11];S("#29334b",P,K,q),S("#596889",K,q,Q),M(p,P,N,.104),M(p,N,Q,.095),o&&(M("#59cfff",[P[0],2,P[2]],K,.06),v(R,...N,.28,.57,.28))},bi/V),F(7.17),m(o?"round":"ball",x,0,A,0,3.96,3.96,3.96);for(let G of H)E(A,5.11+G*.55,"#15283a",f,-.18,.18,.21,Zn-.4,W?30:14,2,.65*G,o?x:!1);W&&O(6,(G,X,Y)=>{w(8.19*G,8.19*X,[[1,1.4],[11,.78,f],[12,1.1,p],[12.4,.93,x],[18,0,"#354466"]],6)},bi/6);break}case"rem":{let A=k*.78;w(0,0,[[.5,6],[A*.49,7.47,"#363645",-.3,0,.86],[A*.78,7.26,u,.55,0,.9],[A*1.19,6.38,d,-.87],[A*1.49,4.58,"#484253",.46],[A*1.62,0,f,2]],z,.143),o&&O(W?18:9,(G,X,Y,$)=>{let P=[G*7.66,1,X*7.66],N=[G*8.2,A*.68,X*8.2],Q=[G*5.3+.3,A*1.44,X*5.3];M(p,P,N,.046),M(p,N,Q,.054),M(p,N,[me($+Zn/(W?18:9))*8.2,A*.68,ge($+Zn/(W?18:9))*8.2],.057),v(x,...N,.176,.19,.176),v(f,6*G,A*(.69+.38*me(Y*5)),6*X,1.23,1.76,1.47)});let V=A*1.05+1.33;if(v(f,0,V,6.31,3.01,3.05,1.42),v("#e71c1b",0,V,7.28,2.26,2.24,.93),v(x,0,V,7.94,1.4,1.33,.53),C(p,0,V,7.42,2.66,2.66,.19),F(7.84),W)for(let G=0;G<9;G++)for(let X=0;X<3;X++){let Y=G*1.26,$=X*1.65,P=22+G*.72+X*1.21;v(f,Y,P,$,.76,.5,.62),v(x,Y,P,$+.52,.19);for(let N of H)M(u,[Y,P,$],[Y-.48,P-.58,$+N*.91],.063)}break}case"choir":{let A=k*.47;w(0,0,[[.5,7.56],[A,7.91,d],[A+2,7.26,u],[A+4.34,5.25,"#639dff"],[A+5.56,0,g]],z),F(8);let V=W?9:o?5:3;for(let G=0;G<V;G++){let X=G*bi/V,Y=k*(.73+.32*ge(G*2.44+I)),$=6.93,P=.39*me(G*1.65+I),N=(q,tt)=>[$*ge(q)*ge(X)+tt*me(X),A+Y*me(q),-$*ge(q)*me(X)+tt*ge(X)],Q=W?32:o?12:8,K;for(let q=0;q<=Q;q++){let tt=q*bi/Q,lt=Y*me(tt)*P,ot=N(tt,lt);q&&M(G%2?x:R,K,ot,W?.21:.11),o&&q%3===0&&v(x,...ot,.19),q&&o&&M("#69beff",N(tt-bi/Q,lt-.45*ge(tt*11)),N(tt,lt+.45*ge(tt*11)),.06),K=ot}}if(W){m("round",R,0,A+6,0,1.84,1.94,1.84);for(let G=0;G<7;G++){let X;for(let Y=0;Y<29;Y++){let $=Y*.39,P=Y*.19+G*Zn/7,N=[$*me(P),A+6+$*ge(P),2*me(Y*.41)];Y&&M(G%2?x:R,X,N,.081),X=N}}}break}case"arch":{D(5.03);let A=k+2,V=7.51;W&&(C(R,0,8,0,4,4,.21,0,1.54),O(7,(X,Y)=>M("#83b7ff",[X*4,8,Y*4],[X*1.6,A-6,Y*1.6],.067))),m(o?"round":"ball",R,0,A,0,3.78,3.78,3.78);let G=W?36:o?12:8;for(let X=0;X<(o?2:1);X++){let Y=V-1.77*X,$=X?"#ba4327":"#631f23",P=.81-X*.39,N=X?.61:.32;E(A,Y,$,X?"#ea7632":"#461629",-1.52,1.52,P,Zn-P,G,W?12:o?7:4,N,o?R:!1);for(let Q of H)E(A,Y,$,p,Q*P*.85,Q*1.52,-P,P,W?9:4,W?4:2,N)}C(p,0,A,0,8.92,8.92,.18,.18,1.33),o&&C("#80deff",0,A,0,8.47,8.47,.074,.18,1.33),W&&(C(f,0,A+5,0,11,11,.61,0,1.48,Zn,48),C(R,0,A+5,0,11,11,.12,0,1.45,Zn,48),O(16,(X,Y)=>M(p,[X*7,A+1,Y*7],[X*11,A+5,Y*11],.079)));break}}}function o2(i,t,e,n,s){i.blocks.push([e,s,23]),jh(i,t,e,n,s,0,2.6,!0,!0,"heart")}var Y6={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ls(i){if(i.alien)return $a(i.alien);if(!i.paint){let t=Y6[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ai(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return jh(i,t,e,n,s,r,a,o,l,c);let h=t.culture,u=qi(t,e,s),[f,d,p,g,x]=ls(t).map((P,N)=>{let Q=new St(P);return N===4?Q.lerp(u.glow,u.power*.88):Q.lerp(u.stone,u.power*(N===1?.14:.42)).multiplyScalar(1-u.dark*.68)});ae&&(f.mat=i2(h),d.mat=yi.wood,p.mat=yi.tile);let m="#28253a",b=new St("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),T=(...P)=>P.includes(h),{sin:v,cos:S,PI:_}=Math,M=S(r),C=v(r),w=t.wet||T("malay"),E=T("arctic","ger"),L=w?2.35:t.cold?.75:.28,W=(P,N,Q)=>[e+a*(P*M+Q*C),n+a*(N+L),s+a*(Q*M-P*C)],y=(P,N,Q,K,q,tt,lt,ot)=>i.part(P,N,...W(Q,K,q),a*tt,a*lt,a*ot,r),I=(...P)=>y("box",...P),k=(P,N,Q,K,q,tt)=>y("cylinder",P,N,Q,K,q,tt,q),z=(P,N,Q,K)=>i.bar(P,W(...N),W(...Q),a*K),H=(P,N,Q,K)=>i.tri(W(...N),W(...Q),W(...K),P),B=(P,N,Q,K,q)=>{H(P,N,Q,K),H(P,Q,K,q)},U=c==="shed"?1:h==="loft"?l?6:3+t.id%2:T("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||T("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,R=U*8+1,O=(P,N,Q)=>y("roof",Q,0,P+N*.32,0,N*1.38,N*.64,N*1.32),F=(P,N,Q,K=9,q=9)=>{for(let tt of[-1,1])H(f,[-7,P,7*tt],[7,P,7*tt],[0,P+N,7*tt]),B(Q,[K*tt,P,-q],[K*tt,P,q],[0,P+N,-q],[0,P+N,q]),o&&z(d,[K*tt,P,q],[0,P+N,q],.39);I(d,0,P+N,0,.75,.75,q*2+.4)},D=u.dark,A=u.magic,V=u.play,G=.5+.5*v(e*31+s*.37);if(o&&D>.08)for(let P of[-1,1]){let N=6.6*P,Q=Math.min(13,R),K=T("longhouse","arctic","hale")?10.2:8.1,q=D*(4+G*7);z(d,[N,0,K],[N+P*D,Q*.64,K+.35],.36),z(d,[N+P*D,Q*.64,K+.35],[N-.9*P,Q,K],.32),z(d,[N-.9*P,Q,K],[N+2*P*D,Q+q,K+.6],.26),H(d,[N,Q+q*.4,K],[N+P*D,Q+q*.62,K],[N-P*3*D,Q+q*1.13,K]),D>.35&&(z(d,[N,Q,K],[N-P*1.8,Q-2,K+.43],.12),y("ball",b,N-P*1.8,Q-2.5,K+.43,.52*D,1.14*D,.52*D))}if(o&&A>.07){let P=T("longhouse","arctic","hale")?10.45:8.35;for(let N of[-1,1]){let Q=6.4+A*(2+G*4);z(x,[N*3.5,.2,P],[N*3.5,6.4,P],.18),z(x,[N*3.5,6.4,P],[0,Q,P],.19),V>.18&&y("ball",N===1?b:g,N*3.5,7,P,1.16*V,1.48*V,1.16*V)}y("ball",b,0,6.4+A*(2+G*4),P,.85*A,1.65*A,.85*A)}if(w){I(d,0,-.32,0,16,.72,15);for(let P of[-6,0,6])for(let N of[-6,6])I(d,P,-3,N,1,6,1);if(o)for(let P=0;P<4;P++)I(d,0,-.55*P-.32,7.7+P*.78,4.6,.62,.95)}else I(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let P of[-1,1])y("ball",f,5*P,3,0,4,7,8);y("ball",p,0,9,-1,11,5,10),I(m,0,4,-4,11,8,4),o&&(H(g,[-6,0,7],[0,9,4],[1,0,8]),z(d,[6,0,8],[0,10,4],.43),z(d,[-6,0,8],[0,10,4],.43),y("cone",b,3,1.1,6,1.2,2.6,1.2));return}if(E){if(h==="ger"){k(f,0,3.6,0,8,7.2),y("cone",p,0,10,0,8.6,6.5,8.6),k(d,0,13,0,1.9,1.1);for(let P of[1,6.4,7.1])k(P===6.4?g:d,0,P,0,8.15,.45);if(o)for(let P=0;P<12;P++)z(d,[7.9*v(P*_/6),7,7.9*S(P*_/6)],[0,13,0],.1)}else{if(y("round",p,0,.25,0,9.3,10,9.3),o)for(let P=1;P<5;P++)k(f,0,P*1.75,0,9.15*Math.sqrt(1-(P*.17)**2),.31);I(f,0,2.3,7,6.4,4.6,6),y("round",p,0,4,7,3.35,2.1,3.6)}I(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),I(h==="ger"?x:m,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){I(f,0,3,0,12,6,20);for(let P=0;P<8;P++){let N=(Q,K)=>[6.3*S(Q*_/8),6+6*v(Q*_/8),K];B(P%2?f:p,N(P,-10),N(P,10),N(P+1,-10),N(P+1,10));for(let Q of[-1,1])H(f,N(P,Q*10),N(P+1,Q*10),[0,6,Q*10]);if(o)for(let Q=-10;Q<=10;Q+=5)z(d,N(P,Q),N(P+1,Q),.18)}I(m,0,3,10,4,6,.5);return}if(h==="hale"){I("#494944",0,-.25,0,16,.84,15);for(let P of[-1,1])for(let N of[-6,0,6])k(d,6*P,4,N,.45,8);if(I(f,0,3,-6,13,6,1),F(6,10,p,10,10),o)for(let P=-9;P<=9;P+=2)for(let N of[-1,1])z(x,[0,16,P],[N*10,5.4,P],.16);return}I(f,0,R/2,0,15,R,14);let X=t.wet?10.3:9;if(o){I(d,0,.72,0,15.45,1.44,14.44),I(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),I(d,0,R-.33,0,15.93,.49,14.83);for(let P=0;P<U;P++){let N=P*8+4;P&&I(d,0,N-4,0,15.4,.55,14.4);for(let Q of[-1,1]){let K=T("loft","white")?4.35:T("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;I(d,Q*4.65,N,7.11,K+.6,4.45,.33),I(u.power>.35?b:t.dry?m:(P+t.id)%2?b:"#6fb5cf",Q*4.65,N,7.34,K,3.9,.19);let q=(J,st,rt)=>[Q*J,N+st,rt],tt=(J,st,rt,Z,j,it)=>B(it,q(J,Z,st),q(J,j,st),q(J,Z,rt),q(J,j,rt)),lt=K*.56;I(d,Q*7.6,N,0,.4,4.5,K+.5);let ot=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(tt(7.83,-lt,lt,-1.94,1.94,m),tt(7.85,-lt+.15,lt-.15,-1.45,1.81,ot),H(t.dry?"#825943":"#b4d9e2",q(7.88,1.8,-lt+.16),q(7.88,.16,-lt+.16),q(7.88,1.8,lt-.16)),tt(7.91,-.093,.093,-1.93,1.92,d),tt(7.91,-lt,lt,.45,.66,d),K>2&&(I(t.cold?"#f2f4ff":x,Q*7.84,N-2.15,0,1.21,.28,K+1.31),I(d,Q*7.81,N+2.28,0,.96,.43,K+1.1)),P===0&&!t.cold&&!t.dry&&T("edo","han","guild","tudor","paraty","salon","colonial","roma")){I(d,Q*8,N-2.51,0,1.26,.76,K+.53);for(let J=0;J<6;J++){let st=(J-2.5)*.56,rt=-1.97+v(e+J)*.24;H(J%2?"#418457":"#65ad42",q(8.2,-2.12,st-.42),q(8.2,-2.15,st+.41),q(8.65,rt+.59,st)),H(J%3?"#ff6277":"#ffc358",q(8.73,rt,st-.29),q(8.73,rt+.37,st+.24),q(8.73,rt-.24,st+.17))}}I(d,Q*4,N,-7.15,K,4,.45),K>2&&I(d,Q*4.65,N,7.5,.25,4,.2),T("tudor","guild","edo","han","loft","rus","colonial","salon")&&I(d,Q*7.2,N,7.12,.55,9,.62)}}I(d,0,3.1,7.12,4.7,6.4,.64),I(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&I(p,0,7.35,8.4,13,.45,3.3),t.cold&&(I(x,0,3,8.2,5,6.5,2.4),I(d,0,2.7,9.53,3.6,5.7,.3))}let Y=(P,N=p,Q=16)=>I(N,0,P,0,Q,.91,Q-.5),$=(P,N,Q)=>{for(let K=0;K<N;K++){let q=16-K*12/N;I(K%2?Q:f,0,P+2+K*4,0,q,4,q),Y(P+4+K*4,K%2?x:d,q+.7)}};switch(h){case"nile":Y(R,g),Y(R+1,x,17);for(let P of[-1,1]){let N=P*6;I(f,N,R*.52,7.7,4,R+3,3),I(d,N,R+2,7.7,4.5,.7,3.5),l&&(k(x,N,R+6,7.7,.76,9),y("cone",x,N,R+11,7.7,1,2,1))}I(g,0,7,8,9,1,1),y("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if($(R,l?5:2,p),o)for(let P=-2;P<=2;P++)I(d,P*3,R-1,7.6,1,.9,1.45);break;case"babel":Y(R,x),Y(R-2,g),Y(1,x);for(let P=-3;P<=3;P++)I(P%2?p:g,P*2,R+1,6,1.3,2,2);for(let P of[-1,1]){I(p,P*6,R/2+2,7.7,3,R+5,3);for(let N=3;N<R+4;N+=4)y("ball",x,P*6,N,9.24,1,.72,.24)}l&&$(R+2,3,g);break;case"hellas":case"roma":case"salon":Y(R,x,18);for(let P of[-7,-3,3,7])k(x,P,R/2,9,.53,R),I(x,P,R-.65,9,1.65,1,1.65),k(x,P,.5,9,.89,.85);if(I(x,0,R,8,18,1.4,5),h==="hellas")F(R+1,4.2,p,9.6,10.4),H(x,[-9,R+1,10.3],[9,R+1,10.3],[0,R+5,10.3]),H(g,[-6,R+1.55,10.4],[6,R+1.55,10.4],[0,R+4.3,10.4]);else if(h==="roma"){if(O(R+1,10,p),o)for(let P of[-5,0,5])y("round",d,P,R-2.6,7.8,2,2.35,.52),y("round",x,P,R-2.9,8,1.53,2,.55);l&&y("round","#28857e",0,R+5,0,6,8,6)}else{I(p,0,R+2,0,14,4,13),O(R+4,8,p);for(let P of[-4,0,4])I(x,P,R+2,6.7,2.3,3,1);l&&y("round",g,0,R+8,0,4,5,4)}break;case"pueblo":Y(R,f),I(f,-2,R+3,-2,10,7,10),I(d,-2,R+3,3.2,2.2,3.4,.3);for(let P=-3;P<=3;P++)k(p,P*2,R,7,.38,1.5);if(o){for(let P of[3,5])z(d,[P,0,10],[P,R+3,6.5],.23);for(let P=1;P<10;P++)I(d,4,P,10-P*.29,2.4,.25,.4)}break;case"sahel":Y(R,f);for(let P of[-6,-2.5,2.5,6]){I(p,P,R/2,7.3,1.2,R+3,1.8),y("cone",f,P,R+2,7.3,1.15,3,1.15);for(let N=2;N<R;N+=3)I(d,P,N,8.5,.48,.46,2.4)}l&&y("cliff",p,0,R+6,0,4,13,4);break;case"swahili":case"stone":case"wind":Y(R,f);for(let P of[-1,1])I(d,P*2.4,3.6,7.7,.7,7.3,.82);if(I(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let P of[-1,1])for(let N=1;N<=5;N++)y("ball",x,P*1.25,N,7.88,.14,.14,.17);I(d,0,R,8,16,.8,4);for(let P=-7;P<=7;P++)I(d,P,R+1,9.8,.28,2,.31)}else if(h==="wind"){I(f,3,R+6,0,6,13,5);for(let P=-1;P<=1;P++)I(m,3+1.6*P,R+8,2.6,.98,6,.32);I(d,3,R+12,0,7,1,6),y("round",p,-3,R,0,4,4,4)}else if(y("round",p,0,R,0,7,4.3,6),o)for(let P=1;P<R;P+=1.4)I("#c5ab87",0,P,0,15.08,.14,14.05);break;case"white":for(let P=0;P<=U;P++)I(f,0,P*8+.3,1,16,1,18),y("cylinder",f,5,P*8+.3,7,3.1,1,3.1),P<U&&I("#274b61",0,P*8+5,7.6,14,1.9,.3);I(f,-3,R+1,0,6,3,9);break;case"loft":if(Y(R,d),Y(R+.8,p,17),o)for(let P=0;P<U;P++){I(d,0,P*8+1,8.4,6,.36,2);for(let N of[-2.6,2.6])z(d,[N,P*8+1,9],[N,(P+1)*8+1,9],.17);z(d,[-2.6,P*8+1,9],[2.6,(P+1)*8+1,9],.25)}if(l||e%3>1){for(let P of[-1,1])for(let N of[-1,1])I(d,2.5*P,R+3,2.5*N,.6,6,.6);k("#995136",0,R+8,0,4,7);for(let P of[5,10])k(d,0,R+P,0,4.2,.44);y("cone",p,0,R+13,0,4.5,3,4.5)}else k(f,4,R+7,-4,1.4,16);break;case"han":case"edo":for(let P=0;P<(h==="han"?2:1)+(l?1:0);P++){let N=R+P*5,Q=X-P*1.4;P&&I(f,0,N-2,0,1.46*Q,5,1.4*Q),I(d,0,N,0,2*Q,1,2*Q),O(N+.4,Q,p);for(let K of[-1,1])for(let q of[-1,1])H(p,[K*Q,N,q*4],[K*4,N,q*Q],[K*(Q+1),N+(h==="han"?4:2),q*(Q+1)]),o&&I(g,K*.8*Q,N-.65,q*.8*Q,2,1.3,2)}if(o){for(let P of[-1,1])if(y("round",g,P*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let N=0;N<5;N++)I(d,P*(3.2+N*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":$(R,l?5:2,h==="khmer"?p:g);for(let P=-2;P<=2;P++)P&&I(d,P*3.2,R/2,7.6,1,R,1.3),o&&y("ball",x,P*2,R+2,7.3,.95,1.21,.82);y("round",x,0,R+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":F(R,h==="ranch"?4:6,p,9.5,X),I(p,0,7.5,8.7,17,.68,4.7);for(let P of[-7,-3,3,7])I(h==="paraty"?d:x,P,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(I(d,5,R+3,-3,2.2,9,2.2),o)for(let P=1;P<9;P++)I(x,0,P,-7.05,15,.12,.14)}else if(h==="paraty"){for(let P of[-1,1])for(let N of[-1,1])I(g,4.65*P+N*1.98,4,7.54,1.1,4.2,.48);Y(R,d)}else I(x,-5,R+3,-3,2.4,11,2.4);break;case"andean":F(R,9,p,9.3,X);for(let P=1;P<9;P+=1.8)I(d,0,P,0,15.2,.14,14.15);for(let P of[-1,1])z(d,[2.35*P,0,8.15],[1.58*P,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":F(R,h==="oar"?5:10,p,10,10);for(let P of[-1,1])z(d,[P*9,R,10],[-P*2,R+(h==="oar"?7:13),10],.44),h==="fjord"&&y("cylinder",g,P*4,5,8,1.8,.6,1.8),h==="oar"&&z(x,[P*7,1,8],[P*4,R+4,9],.32),h==="malay"&&H(g,[P*8,R,10],[0,R+10,10],[P*5,R+9,10]);break;case"rus":if(F(R,10,p),o)for(let P=1;P<R;P+=1.3)I(d,0,P,0,15.5,.38,14.2);l&&(k(x,0,R+10,0,3.4,8),y("round",g,0,R+15,0,5,5,5),y("cone",g,0,R+20,0,4,8,4),k(x,0,R+24,0,.26,5));break;case"tudor":case"guild":F(R,11,p);for(let P of[-1,1])z(d,[7*P,R,7.5],[0,R+9,7.5],.35);if(h==="tudor"){for(let P=-2;P<=2;P++)I(d,2.1*P,R+2,7.4,.55,5,.61);for(let P of[-1,1])z(d,[7*P,8,7.8],[2*P,R,7.8],.34)}else l&&(k(d,0,R+10,0,3,9),y("cone",p,0,R+21,0,4,14,4));break}}var{cos:Be,sin:_e,PI:rn,hypot:Px}=Math,Ys="#67412e",mn="#fff0bd",zn="#efb64d",fs="#292336",Ol=["#f04b31","#ffba25","#92bf43","#9e5585"],Bl=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Ui(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function c2(i,t,e,n,s,r){let[,a,o,l]=ls(t),h=qi(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*10.7,p=n+f*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let x=(S,_,M)=>[d+u*S,g+_,p+M],m=(S,_,M,C,w,...E)=>i.part(S,_,...x(M,C,w),...E),b=(S,..._)=>m("box",S,..._);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let S=-1;S<=1;S++){let _=S?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",S?o:h,0,_,S*1.45,.78,S?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let T=(t.id+3*u+f+8)%5,v=u===f?l:Bl[T];if(r&&u!==f){for(let S of[-1,1]){m("cliff",a,0,1,S*1.34,1,2.5,1);for(let _ of[.35,1.73])m("cylinder",fs,0,_,S*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let S of[-1,1])i.bar(a,x(-2,0,S*3.6),x(-2,5.8,S*3.6),.15),i.bar(a,x(2,0,S*3.6),x(2,7.3,S*3.6),.17),i.bar(Ys,x(-2,5.8,S*3.6),x(2,7.3,S*3.6),.15);for(let S=0;S<8;S++){let _=S-4,M=S%2?mn:v;Ui(i,x(-2.4,5.7,_),x(2.45,7.51,_),x(2.45,7.51,_+1),x(-2.4,5.7,_+1),M),i.tri(x(-2.4,5.7,_),x(-2.4,5.7,_+1),x(-2.4,5,_+.5),M)}b(a,-.9,.92,0,2.3,2,7);for(let S of[.32,1.91])b(zn,-2.11,S,0,.15,.12,7.1);for(let S=-1;S<=1;S++){b("#b07642",-1,2.1,S*2.23,2,.42,2.11);let _=Ol[(T+S+1)%4];for(let M=0;M<5;M++)m("ball",_,-1+.49*Be(M*1.57),M===4?2.99:2.53,S*2.23+.5*_e(M*1.57),.41,.39,.4)}m("ball",h,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*11.5,p=n+f*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",zn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",h,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let x=0;x<9;x++){let m=x*2.4,b=d+Be(m)*1.38,T=p+_e(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",b,g+2.4,T,.89,.78,.89),i.part("ball",x%2?mn:Ol[t.id%4],b,g+3.15,T,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function l2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Bl[(t.id+n+1)%5],o=(c,h,u)=>[c+s,h,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(u,f,d)=>{let[p,g,x]=l[u];return o(g*f*(.73+.27*d),-1.3+d*(x+1.3),p)};for(let u of[-1,1]){for(let f=0;f<4;f++)Ui(i,h(c,u,f/4),h(c-1,u,f/4),h(c-1,u,(f+1)/4),h(c,u,(f+1)/4),[Ys,a,mn,a][f]);i.bar(zn,h(c,u,1),h(c-1,u,1),.14)}Ui(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(Ys,o(0,1,0),o(0,19,0),.26),i.bar(Ys,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(fs,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let u=(f,d)=>o(n*_e(f*rn/6)*1.14,4+f*2.08,c*(.3+d*(6-f)));Ui(i,u(h,0),u(h,1),u(h+1,1),u(h+1,0),h===3||c<0&&h===1?a:mn)}i.bar(Ys,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var a2={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},Z6={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function wr(i){return i.alien?i.culture:Object.keys(a2).find(t=>a2[t].includes(i.id))||"human"}function f2(i){return i.alien?i.tradition:Z6[wr(i)]||""}var J6=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],Yh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function sa(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=Yh[r?.kind]||Yh.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],h=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",f=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[b,T,v,S,_]=ls(e),M=a==="ultra",C=a==="lite",w=n==="centaur",E=n==="reef",L=n==="dwarf",W=n==="giant",y=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,I=J6[y][(t+e.id)%6],k=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),z=Bl[(t+e.id)%5],H=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!w){let et=i.paintedPeople?Oh:Rh,ct=s?!!(s.style%2):(t+e.id)%2===0,mt=h?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return et({hero:!1,i:t,seed:o,job:c,elder:h,youth:u,kind:n,guest:s,rank:f,east:d,draped:p,tailored:g,rain:x,rugged:m,rich:M,plain:C,b:e,base:b,leather:T,tile:v,local:S,edge:_,skin:I,hair:mt,coat:z,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:ct,quality:a}).group}let B=new Xt,U=new i,R=n==="broad"?1.62:n==="slender"?.68:L?1.25:w||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],O=n==="stride"?4.9:L?1.29:w?2.65:1.8,F=O-1.8+(w?.65:0),D=n==="reach"?2.98:1.4,A=(et,ct,mt,yt,Et,Ft,Gt,Ut)=>{if(et==="ball"&&Et>.5&&Ft<.34&&Ut<.17){let qt=Wt=>[mt+Ft*Be(Wt),yt+F+Gt*_e(Wt),Et];for(let Wt=0;Wt<6;Wt++)U.tri([mt,yt+F,Et+Ut],qt(Wt*rn/3),qt((Wt+1)*rn/3),ct)}else U.part(et,ct,mt,yt+F,Et,Ft,Gt,Ut)},V=(et,ct,mt,yt,Et=yt)=>{let Ft=[ct[0]+yt,ct[1],ct[2]],Gt=[mt[0]+Et,mt[1],mt[2]];for(let Ut=1;Ut<=6;Ut++){let qt=yt*Be(Ut*rn/3),Wt=yt*_e(Ut*rn/3),fe=[ct[0]+qt,ct[1],ct[2]+Wt],ti=[mt[0]+qt*Et/yt,mt[1],mt[2]+Wt*Et/yt];U.tri(Ft,fe,Gt,et),U.tri(Gt,fe,ti,et),Ft=fe,Gt=ti}},G=s?.coat||(c==="watch"?v:c==="envoy"?S:[S,Bl[o%5],v,b,"#287780","#754875","#ca4149"][(o+3*t)%7]),X=c==="porter"?T:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],Y=E?"#205167":k,$=f>=2?_:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],P=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",N=(et,ct=8)=>{for(let mt=1;mt<et.length;mt++){let yt=([qt,Wt,fe,,ti=0],ei)=>[Wt*_e(ei),qt+F,ti+fe*Be(ei)],Et=et[mt-1],Ft=et[mt],Gt=yt(Et,0),Ut=yt(Ft,0);for(let qt=1;qt<=ct;qt++){let Wt=2*rn*qt/ct,fe=yt(Et,Wt),ti=yt(Ft,Wt);U.tri(Gt,fe,Ut,Et[3]),U.tri(fe,ti,Ut,Et[3]),Gt=fe,Ut=ti}}},Q=(et,ct,mt,yt)=>U.tri([ct[0],ct[1]+F,ct[2]],[mt[0],mt[1]+F,mt[2]],[yt[0],yt[1]+F,yt[2]],et),K=!L&&!w&&!W&&n!=="moss",q=u?.715:K?.596:w?.69:L?.87:.74,tt=n==="stride"?1.11:K?1.55:w?1:L?1.08:1.32,lt=K?u?.75:.81:w?.92:.96,ot=et=>et<O?et*tt:O*tt+(et-O),J=s?s.style%7:(o+3*t)%7,st=!L&&!w&&!u&&(p||f===3||J===1||J===5||m&&t%2),rt=w?2.1:L?1.65:st?.66:e.cold?1.29:1.5,Z=R*(st?1.21:t%3===1?1.09:.94);N([[rt,Z,.79*R,X],[rt+.11,Z,.8*R,$],[rt+.19,.98*Z,.79*R,G],[2.05,.85*R,.67*R,G],[2.22,.75*R,.59*R,X],[2.5,.71*R,.57*R,G],[2.74,.7*R,.56*R,G],[3.23,.93*R,.71*R,G],[3.58,.74*R,.5*R,mn],[3.84,.26,.27]]),n==="broad"&&A("round",G,0,2.88,0,1.54,.91,1.2),A("ball",zn,0,2.36,.69*R,.21,.17,.12);for(let et=0;et<8;et++){let ct=(mt,yt,Et)=>[Z*Et*_e(rn*mt/4),rt+yt,.83*R*Et*Be(rn*mt/4)];Q(et%2?$:mn,ct(et,.18,1.01),ct(et+1,.18,1.01),ct(et+.5,st?.51:.31,.946))}if(J===3||st||d)for(let et of[-1,1])Q(X,[et*.62*R,3.57,.57*R],[et*.26*R,3.44,.75*R],[-et*.48*R,2.29,.66*R]),Q($,[et*.77*R,2.51,.09*R],[et*.73*R,2.21,.31*R],[0,2.35,.81*R]);A("ball",e.cold?mn:X,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let et of[-1,1])Q($,[et*.87*R,3.58,.4],[et*.44*R,3.67,.72],[0,3.13,.78*R]),Q(mn,[et*.44*R,3.67,.72],[0,3.55,.79],[0,3.13,.78*R]),Q($,[0,3.22,.79*R],[et*.25,2.77,.77*R],[et*.07,2.87,.8*R]);if(A("ball",zn,0,3.2,.84*R,.17,.17,.12),s||x||f>=2||J===4)for(let et of[-1,1]){let ct=(mt,yt)=>[et*(.045+mt*(.86+yt*.44))*R,3.52+F-yt*(s?2.28:1.81)+mt*yt*.32,(-.69-.55*yt+.44*mt*mt+.08*Be(mt*12))*R];for(let mt=0;mt<6;mt++){let yt=mt/6,Et=(mt+1)/6;Ui(U,ct(yt,0),ct(Et,0),ct(Et,.9),ct(yt,.9),mt%3?G:X),Ui(U,ct(yt,.9),ct(Et,.9),ct(Et,1),ct(yt,1),$),U.tri(ct(yt,.91),ct(Et,.91),ct((yt+Et)/2,.74),zn)}}if(c==="artisan"||c==="gardener"){let et=c==="gardener"?"#fff1bd":T;for(let ct of[-1,1]){let mt=(yt,Et,Ft)=>[ct*yt*R,Et+F,Ft*R];Ui(U,mt(0,2.29,.81),mt(.51,2.29,.64),mt(.73,rt+.08,.71),mt(0,rt+.08,.95),et),Ui(U,mt(0,2.96,.81),mt(.3,3.06,.78),mt(.45,2.45,.64),mt(0,2.45,.82),et),U.tri(mt(0,2.09,.89),mt(.5,2.08,.79),mt(.25,1.79,.88),X)}}else if(f>=2)for(let et of[-1,1]){A("ball",c==="watch"?"#465677":$,et*.89*R,3.48,0,.56,.34,.57);for(let ct=-2;ct<=2;ct++){let mt=(yt,Et)=>[et*(.88*R+.58*Be(yt)),Et,.62*_e(yt)];Q(zn,mt(ct*.49-.26,3.53),mt(ct*.49+.26,3.53),mt(ct*.49,3.05+.08*Be(ct*3)))}}else if(!s){let et=c==="porter",ct=R*(x?1.21:.92);A("box",T,0,2.76,-ct,et?1.47:1.16,et?1.56:.83,.67),A("box",$,0,2.96,-ct-.34,et?1.48:1.19,.19,.065),A("ball",zn,0,2.93,-ct-.41,.14,.16,.072),et&&U.bar(mn,[-.89,3.61+F,-ct],[.89,3.61+F,-ct],.22)}if(d||p||f===3){let et=.84*R;for(let ct of[-1,1]){let mt=(yt,Et)=>[ct*et*(.24+.24*yt+.29*Et),2.48+F-Et*(st?1.65:1.12),R*(.76+.19*Et-.11*yt)];Ui(U,mt(0,0),mt(1,0),mt(1,.87),mt(0,.97),X),Ui(U,mt(0,.97),mt(1,.87),mt(1,.91),mt(0,1),$)}}if(M||f===3)for(let et=0;et<7;et++){let ct=(et-3)*.34;A("ball",et%2?_:zn,.91*R*_e(ct),3.26-.17*Be(ct),.83*R*Be(ct),.068,.097,.068)}N([[3.55,.33,.31,I],[4.04,.29,.29,I]]);let j=U.p.length,it=h?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];N([[3.77,.08,.21,I,.43],[3.94,.49,.54,I,.27],[4.18,.76,.78,I,.126],[4.4,.91,.86,I,.096],[4.74,1,.94,I,.045],[5.16,.94,.88,I],[5.6,.28,.22]],16),N([[3.92,.55,.28,Y,-.52],[4.71,1.08,.84,Y,-.32],[5.32,1.15,1.07,Y,-.13],[5.81,.82,.76,Y,-.13],[6.03,0,0,Y,-.13]],10);let ht=(et,ct,mt,yt,Et,Ft,Gt)=>{let Ut=[et-Gt,ct,mt],qt=[et+Gt,ct,mt],Wt=[et+.31*yt,ct+Et*.34,mt+Ft*.34+(mt>0?.15:-.15)],fe=[et+yt,ct+Et,mt+Ft];Q(Y,Ut,Wt,fe),Q(Y,qt,fe,Wt),Q(Y,Ut,qt,Wt),Q(it,Ut,[Wt[0],Wt[1]+.09,Wt[2]],Wt)};for(let et=-3;et<=3;et++){let ct=.295*et,mt=-1.22+ct*ct*.6;ht(ct,5.29,mt,J===2?.43:.2*_e(et),J===2?-1.94+.6*Math.abs(ct):-1.03+.18*_e(t+et),-.16,.26)}if(J===1||J===4)for(let et of J===1?[1,-1]:[1]){A("ball",Y,et*.93,5.26,-.66,.51,.56,.52),A("ball",$,et*.96,4.99,-.76,.46,.19,.45);for(let ct=-1;ct<=1;ct++)ht(et*.99+ct*.19,4.99,-.82,et*(.38+ct*.16),-1.71+.35*ct,-.38,.33)}let dt=u?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],pt=u||o%3===1,Ct=U.p.length;for(let et of[-1,1]){let ct=(yt,Et,Ft=0)=>[et*yt,4.53+(Et-4.53)*(pt?1.18:h?.68:.91)+F,1.004-.5*yt*yt+Ft],mt=c==="watch"?.088:(J%3-1)*.065;for(let yt=0;yt<6;yt++){let Et=(Gt,Ut)=>ct(.115+Gt*.092,4.53+mt*Gt/6+Ut*.159*_e(rn*Gt/6),.019);Ui(U,Et(yt,-1),Et(yt+1,-1),Et(yt+1,1),Et(yt,1),"#fff9ed");let Ft=Gt=>ct(.115+Gt*.092,4.558+mt*Gt/6+.19*_e(rn*Gt/6),.049);Ui(U,Ft(yt),Ft(yt+1),Et(yt+1,1),Et(yt,1),fs)}U.tri(ct(.54,4.66,.06),ct(.75,4.639+mt,.04),ct(.65,4.52+mt,.04),fs);for(let[yt,Et,Ft,Gt,Ut]of[[fs,4.53,.148,.178,.059],[P,4.51,.122,.139,.083],[fs,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let qt=yt==="#ffffff"?.36-et*.052:.36,Wt=fe=>ct(qt+Ft*Be(fe*rn/4),Et+Gt*_e(fe*rn/4),Ut);for(let fe=0;fe<8;fe++)U.tri(ct(qt,Et,Ut+.008),Wt(fe),Wt(fe+1),yt)}}let wt=U.p.length;Q(I,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),Q("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let et of[-1,1])if(Q("#762e46",[et*.216,4.105+dt,.928],[0,4.11,.945],[0,4.092-.33*dt,.947]),h){Q("#824545",[et*.6,4.38,.827],[et*.81,4.42,.659],[et*.57,4.347,.842]);for(let ct=0;ct<3;ct++)ht(et*(.19+.152*ct),4.098,.924-ct*.085,et*.12,-.64+ct*.14,-.16,.201)}else if(pt)for(let ct=0;ct<3;ct++)A("ball","#ba604b",et*(.32+ct*.083),4.31+.027*_e(ct*2),.934-.037*ct,.029,.024,.018);if(J===5||J===6||J===3)for(let et=-4;et<=4;et++){let ct=et*.348,mt=et%2?.3:-.28,yt=(Et,Ft)=>[_e(ct+Et)*(1.13+.19*Ft)+.31*_e(Ft*4+mt)*Ft,5.41-Ft*(J===3?2.47:3.37)+Ft*mt,-Be(ct+Et)*(1.17+.87*Ft)-.3*Ft];for(let Et=0;Et<4;Et++){let Ft=Et*.25,Gt=Ft+.25;for(let Ut of[-1,1])Ui(U,yt(0,Ft),yt(Ut*.24*(1-Ft*Ft),Ft),yt(Ut*.24*(1-Gt*Gt),Gt),yt(0,Gt),Ut===1&&Et===1?it:Y)}}for(let et of[-1,1]){if(A("ball",I,et*.96,4.44,0,.17,.26,.16),J%2===0&&A("ball",zn,et*.995,4.24,.12,.083,.16,.092),Q(Y,[et*.14,4.87,.994],[et*.6,4.98-.055*(J%3),.835],[et*.32,4.955,.967]),A("ball",y===1?"#9d5257":"#e98c82",et*.61,4.275,.73,.132,.064,.053),Q(Y,[et*.66,5.36,.65],[et*1.063,5.12,.27],[et*.865,4.24,.59]),Q(Y,[et*.66,5.36,.65],[et*.865,4.24,.59],[et*.73,4.81,.76]),E){for(let ct=0;ct<3;ct++){let mt=4.23+F+ct*.26;U.tri([et*.69,mt,.17],[et*1.64,mt+.29+ct*.21,-.36],[et*.71,mt+.39,0],"#ff945b"),A("ball",mn,et*.57,4.36+ct*.12,.64,.057,.042,.047)}A("ball",zn,et*.84,4.09,0,.13,.23,.13),U.tri([0,2+F,-2.1],[et*1.05,2.4+F,-3.18],[0,2.06+F,-2.93],I)}(W||L||w)&&A("ball",zn,et*.89,3.55,0,.42,.29,.51)}if(!L&&!W){dt>.08&&Q("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let et=-2;et<=2;et++){let ct=et*.345;ht(ct,5.46,1.017-ct*ct*.57,J===2?.255:-.16+.04*et,-.53+.14*Be(et+J),.066,.29)}}if(n==="plume"){for(let et of[-1,1])for(let ct=0;ct<5;ct++){let mt=et*(1.4+ct*.35),yt=4.6-ct*.44;U.bar(ct%2?mn:"#8acce9",[et*.44,3.21,-.63],[mt,yt,-1.73],.26),U.tri([et*.44,3.21,-.63],[mt,yt,-1.73],[mt+et*.23,yt+.79,-1.98],mn)}A("cylinder",zn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let et of[-1,1]){U.bar(Ys,[et*.49,5,0],[et*.91,6.92,-.14],.14),U.bar(Ys,[et*.75,6.09,0],[et*1.54,6.45,0],.11);for(let[ct,mt]of[[.91,6.92],[1.54,6.45],[.48,5.93]])A("round",e.cold?mn:"#80bf53",et*ct,mt,0,.43,.34,.41);A("ball","#fec451",et*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let et=-2;et<=2;et++)A("cone",et%2?"#55f1ed":"#c38bff",et*.38,5.86-.17*Math.abs(et),0,.34,2.1-.3*Math.abs(et),.34);for(let et of[-1,1])A("cliff","#6386b6",et*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){A("round",mn,0,5.38,0,1.77,.31,1.61),A("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let et=0;et<8;et++)A("ball",mn,1.37*_e(et*.785),6.16,1.22*Be(et*.785),.24,.17,.24)}else if(E)A("cone","#ed6345",0,5.65,0,.43,1.37,.65),A("ball",I,0,2.16,-1.38,.49,.51,1.37);else if(W||L)if(A("round",k,0,3.99,.66,.79,.62,.47),A("ball",I,0,4.26,.97,.23,.17,.19),A("cliff",L?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),A("cylinder",zn,0,5.17,0,1.12,.15,1.08),W)for(let et of[-1,1])A("cone",mn,et*.85,5.83,0,.24,1.26,.24);else A("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)A("round",G,0,5.56,-.13,1.14,.72,1.05),A("ball",mn,0,6.22,-.13,.32,.35,.31),A("cylinder",mn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(x||t%2)||c==="gardener")){N([[5.14,1.02,1.01,X],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let et=0;et<12;et++){let ct=et*rn/6;Q(T,[0,6.24,0],[2.03*_e(ct),5.08,2.03*Be(ct)],[2.03*_e(ct+.055),5.08,2.03*Be(ct+.055)])}}else if(!s&&(p||e.dry)){N([[5.08,1.11,1.09,S],[5.26,1.31,1.26,mn],[5.61,1.36,1.29,b],[6.01,1.04,1.05,mn],[6.31,0,0]],10),A("ball",_,0,5.41,1.29,.24,.27,.097);for(let et of[-1,1])Q(b,[et*.71,5.52,-.94],[et*1.27,5.6,-.36],[et*1.41,3.34,-1.64])}else!s&&g?N([[5.19,1.57,1.53,X],[5.34,1.58,1.56,fs],[5.36,1.18,1.16,$],[5.62,1.17,1.16,X],[f>1?6.99:6.22,1.19,1.18,X],[f>1?7:6.23,0,0]],10):!s&&d?(A("round",Y,.03,6.22,-.41,.61,.69,.66),A("cliff",$,0,5.94,-.41,.56,.26,.6),U.bar(zn,[-1.25,5.73+F,-.49],[1.36,6.26+F,-.43],.066),A("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(A("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),A("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),A("cylinder",G,0,5.41,0,1.18,.16,1.18));if(!s&&(f>=2||M)&&!W&&!L){let et=o%2?1:-1;for(let ct=0;ct<3;ct++){let mt=et*(.96+ct*.18),yt=5.36-ct*.25;A("ball",ct===1?zn:$,mt,yt,.77,.21,.21,.19),Q($,[mt-.2,yt,.83],[mt+.19,yt,.82],[mt+et*(.79+.26*ct),yt+1.69-ct*.27,.1])}}if(s){let et=s.style%4;for(let ct=-et-1;ct<=et+1;ct++){let mt=ct*.33,yt=.21,Et=(Gt,Ut)=>[_e(mt+Gt)*(1.15+Ut*.18),5.33+F+Ut,Be(mt+Gt)*(1.14+Ut*.24)],Ft=Et(.18,.68+.28*Be(ct*2)+.14*et);U.tri(Et(-yt,0),Ft,Et(0,.23),zn),U.tri(Et(0,.23),Ft,Et(yt,0),G)}A("round",$,0,5.48,1.25,.14,.21,.085)}let It=U.p.length,vt=It;w&&(U.part("round",H,0,2.78,-1.46,1.06,1.08,2.43),U.part("ball",H,0,2.79,-3,1.04,1.14,1.2),U.part("cliff",z,0,3.25,-1.58,1.16,1,1.18),U.part("cylinder",zn,0,3.49,-1.58,1.17,.12,1.18),U.bar(k,[0,3.06,-3.66],[0,1.23,-4.78],.38));let ut=Array(U.p.length).fill(0);for(let et=Ct;et<wt;et+=3)ut[et]=3,ut[et+1]=4.54+F;function Tt(et,ct,mt){for(;ut.length<U.p.length;)ut.push(et,ct,mt)}for(let et of[-1,1]){for(let Ut of w?[0,-3]:[0]){let qt=et*(w?.64:.4*R),Wt=w?H:fs,fe=[qt,O*.53,Ut+.074];V(Wt,[qt,O,Ut],fe,w?.35:.323,w?.24:.216),V(Wt,fe,[qt,.31,Ut],w?.24:.218,.18),w||(V(Ys,[qt,.2,Ut],[qt,.79,Ut],.21,.266),U.part("ball",$,qt,.79,Ut,.283,.082,.286)),w?U.part("ball",fs,qt,.24,Ut+.1,.36,.28,.52):qd(U,qt,Ut,fs,Ys,$),w&&U.part("ball",mn,qt,.68,Ut,.3,.32,.32),Tt(Ut?-et:et,O,Ut)}let ct=-et*R,mt=3.57+F,yt=D*(K?1.34:1.14),Et=[ct*1.16,mt-yt*.55,-.075],Ft=[ct*1.21,mt-yt,.19];U.part("ball",G,ct*.84,mt-.24,0,.36,.39,.345),V(G,[ct*.82,mt-.16,0],Et,.336,.224),V(X,Et,[ct*1.17,mt-yt*.65,.012],.266,.267),V($,[ct*1.17,mt-yt*.65,.012],[ct*1.177,mt-yt*.7,.04],.27,.274),V(e.cold?G:I,[ct*1.17,mt-yt*.68,.02],Ft,.206,.128);let Gt=e.cold?X:I;if(U.part("round",Gt,...Ft,.165,.209,.19),!C){let[Ut,qt,Wt]=Ft;V($,[Ut,qt+.19,Wt-.036],[Ut,qt+.26,Wt-.061],.17,.18);for(let fe=0;fe<4;fe++){let ti=Wt-.111+.075*fe;V(Gt,[Ut,qt-.09,ti],[Ut+et*.068,qt-.288+.027*Math.abs(fe-1),ti+.027],.056,.04)}}if(U.part("ball",Gt,Ft[0]+et*.112,Ft[1]-.024,.31,.088,.123,.105),!C&&et===1&&!s){let[Ut,qt,Wt]=Ft;if(c==="neighbor")U.part("ball",Ol[(t+e.id)%4],Ut,qt-.18,Wt+.16,.22,.23,.22),U.tri([Ut,qt-.32,Wt+.19],[Ut+.32,qt-.34,Wt+.21],[Ut+.21,qt-.51,Wt+.18],"#8bb649");else if(c==="watch"||c==="scholar")U.bar(T,[Ut,qt-.94,Wt],[Ut,qt+1.42,Wt],.057),U.part("ball",c==="watch"?"#ffcd62":S,Ut,qt+1.54,Wt,.24,.42,.24),U.part("cone",X,Ut,qt+1.98,Wt,.31,.33,.31);else if(c==="gardener"||c==="trader"){U.part("cliff","#b4703d",Ut,qt-.42,Wt+.38,.47,.58,.44);for(let fe=0;fe<3;fe++)U.part("ball",Ol[(fe+t)%4],Ut+Be(fe*2)*.24,qt-.12,Wt+.38+_e(fe*2)*.24,.18,.19,.18)}else c==="artisan"&&U.part("box",fs,Ut,qt-.21,Wt+.27,.26,.26,.63)}Tt(2*et,mt,0)}let Lt=3.77+F;for(let et=0;et<U.p.length;et+=3){let ct=et>=j&&et<It;if(w&&et>=vt&&!ut[et])continue;let mt=ct?q:lt;U.p[et]*=mt,U.p[et+2]*=mt,U.p[et+1]=ct?ot(Lt)+.09+(U.p[et+1]-Lt)*q:ot(U.p[et+1]),ut[et]&&(ut[et+1]=ct?ot(Lt)+.09+(ut[et+1]-Lt)*q:ot(ut[et+1]),ut[et+2]*=mt)}let kt=U.finish(),Dt=kt.material.clone(),Nt={value:0},bt={value:0},Pt={value:0};kt.geometry.setAttribute("hinge",new $t(ut,3));let ft=Dt.onBeforeCompile;Dt.onBeforeCompile=et=>{ft?.call(Dt,et),et.uniforms.stride=Nt,et.uniforms.blink=bt,et.uniforms.wave=Pt,et.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+et.vertexShader.replace("#include <begin_vertex>",`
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
  `)},kt.material=Dt,kt.castShadow=!1,B.add(kt),B.userData.stride=Nt,B.userData.blink=bt,B.userData.trade=c,B.userData.gesture=Pt;let At=s?.88+.048*(t%4):u?.754:h?.89:.927+.038*(o%5);return B.scale.setScalar(At*(W?2.13:L?.69:w?1.18:1)),B}function $6(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(wr(i)==="giant"?.5:1)))}function h2(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,h,u,f=n,d)=>{let p,g=1/0;if(c)for(let _ of c.districts){if(!Yh[_.kind])continue;let M=h-c.x-_.x,C=u-c.y-_.z,w=_.kind==="capital"?255:174,E=(M*M+C*C)/(w*w);if(E>=1)continue;let L=E*(_===r?.81:1);L<g&&(g=L,p=_)}if(!p){for(let _ of s)_.visible=!1;return}if(r!==p||o!==f){for(let _ of s)i.remove(_),_.children[0].geometry.dispose(),_.children[0].material.dispose();r=p,o=f,a=wr(c)==="giant",s=[]}let x=p.kind==="ward",m=p.kind==="farm",b=p.kind==="capital",T=$6(c,p),v=Be(l*rn/180),S=f==="lite"?Math.max(3,Math.ceil(T*.64)):T;for(;s.length<S;){let _=c.alien?Jd(t,s.length,c,f):sa(t,s.length,c,wr(c),null,p,f);c.alien&&Yd(_.children[0],c.alien),s.push(_),i.add(_)}for(let _=0;_<S;_++){let M=s[_],C=M.userData,w=C.trade;if(M.visible=_<2||w==="watch"||v>-.12-.085*((_+c.id)%7),!M.visible)continue;let E=w==="neighbor",L=p.kind==="town"&&_>=2&&(w==="trader"||w==="gardener"||w==="artisan"),W=x?p.end/2-3:E?28:m?44:b?94:L?9+Math.floor(_/2)*1.92:_<2?45:_<6?49:p.kind==="port"?48+_*.72:51+Math.floor(_/2)*1.67,y=!E&&(b?_%3!==0:!m&&!x&&!L&&_%2),I=W*rn/4.1,k=E?8:L?7.5:w==="watch"?1.8:3.7,z=((E?2:_)*2.4+1.02+rn/2)/rn,H=l+z*I+Math.floor(z)*k,B=Math.floor(H/(I+k)),U=H-B*(I+k),R=B*rn-rn/2+Math.min(1,U/I)*rn,O=Math.max(0,Math.min(1,(U-I)*3,(I+k-U)*3)),F=E?(_===2?-1:1)*(a?3.15:2.46):L?(_%2?1:-1)*(5.33+.42*O):(a?3:4)*Be(R),D=W*_e(R);if(p.kind==="town"&&_>0)for(let N=0;N<_;N++){if(!s[N].visible)continue;let Q=s[N].position,K=Q.x-c.x-p.x,q=Q.z-c.y-p.z,tt=D-(y?K:q),lt=F-(y?q:K);if(tt*tt+lt*lt<3.24){let ot=Math.abs(F)>4.5?-Math.sign(F):lt>=0?1:-1;F=Math.max(-5.8,Math.min(5.8,F+ot*(1.8-Math.sqrt(tt*tt+lt*lt))))}}let A=p.x+(y?D:F),V=p.z+(y?F:D);x&&([A,V]=p.point(W+6+D,F)),b&&(y?V+=_%3===1?-24:104:V+=43),m&&(V+=21);let G=c.alien&&_===0&&p.kind==="town";G&&(A=p.x,V=p.z+45);let X=G?0:_e(5.2*l/M.scale.x+_)*(.11+.37*Math.abs(Be(R)))*(1-O),Y=y?Math.atan2(W*Be(R),-4*_e(R)):Math.atan2(-4*_e(R),W*Be(R))+(x?Math.atan2(p.dx,p.dz):0),$=E?-Math.sign(F)*rn/2+(x?Math.atan2(p.dx,p.dz):0):L?Math.sign(F)*rn/2:Y+.83;M.position.set(c.x+A,e(c,A,V)+.14,c.y+V),M.rotation.y=Y+O*Math.atan2(_e($-Y),Be($-Y)),G&&d&&d.copy(M.position),G&&(M.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*_e(.68*l)),M.children[0].position.y=.075*Math.abs(X),C.stride.value=X,C.clock&&(C.clock.value=l);let P=E&&f!=="lite"&&Math.abs(_e((l+3)*rn/180))<.43;C.gesture.value=O*(P?.65+1.98*Math.max(0,_e(2*l+_)):E?.66+.49*_e(4*l+_*3):w==="artisan"?.85+.47*_e(l*7):L?1.04+.26*_e(l*3):.44+.16*_e(l*4)),C.blink.value=Math.max(0,.95-Math.abs((l+_*1.37)%(3.36+.31*(_%5))-2.24)*11),C.move?C.move(l,5.2*l/(M.scale.z*(C.stepScale||1))+_,U>=I?0:.48*Math.hypot(Be(R),(E||L?0:(a?3:4)/W)*_e(R))):M.scale.y=M.scale.x*(1+.012*Be(4*l+_))}}}var{PI:gn,sin:be,cos:Fn}=Math,ws=2*gn,de="#ffbe3f",ji="#fff2a3",On="#121733",_i="#1d4265",Zh="#f32c23",Jn="#6a3026",Sr="#a1502e",ra="#197d85",Q6="#fff1c7";function bn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Vl(i,t,e){for(let n=0;n<8;n++){let s=n*gn/4,r=(a,o)=>t(be(a)*e*o,Fn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),ji),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),de)}}function u2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],u=r[c*3+1],f=r[c*3+2],d=e?-h/6:(-.58-f)/3,p=be(l-6*d)*d;e?s.setXYZ(c,h,u+.24*p,f+.73*p):s.setXYZ(c,h+.38*p,u+.23*p+(o?.7:0)*d,f)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function d2(i,t){if(i.paintedPeople)return Vd();if(i.realPeople)return bd();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,u=new i,f="#ffb888",d="#d36b55",p="#221b38",g="#493254",x="#956080",m="#15244a",b="#147a8c",T="#40dfd3",v="#d51a40",S="#8d183e",_="#ffefd4";function M(U,R,O=10){let F=([D,A,V,G],X)=>[A*be(X*ws/O),D,G+V*Fn(X*ws/O)];for(let D=1;D<R.length;D++)for(let A=0;A<O;A++){let V=R[D-1],G=R[D];bn(U,F(V,A),F(V,A+1),F(G,A+1),F(G,A),V[4])}}function C(U,R,O,F,D){let A=U.finish();return A.position.set(O,F,D),R.add(A),A}M(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,_i],[3.27,.51,.38,0,m],[4.13,.72,.46,0,_i],[4.48,.79,.39,0,m],[4.6,.31,.27,0,f],[5,.26,.26,0]],12);for(let U of[-1,1]){l.tri([0,3.38,.45],[U*.44,4.49,.4],[0,4.5,.5],_),l.tri([0,3.38,.45],[U*.66,4.11,.3],[U*.44,4.49,.4],b),l.bar(de,[0,3.38,.46],[U*.44,4.49,.41],.034),l.part("round",b,U*.74,4.35,0,.36,.23,.38),l.part("ball",de,U*.74,4.45,.02,.35,.15,.39);for(let G=0;G<3;G++)l.part("ball",de,U*(.18+.09*G),3.49+.2*G,.425,.059,.064,.052);for(let G=-3;G<=3;G++){let X=G*.46,Y=($,P)=>[U*(.74+.356*Fn($)),4.4-P,.38*be($)];l.tri(Y(X-.23,0),Y(X+.23,0),Y(X,.34+.04*Fn(G*gn)),G%2?de:ji)}let R=new i,O=new i,F=new i,D=new i;M(R,[[-1.72,.168,.16,.08,On],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,_i],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,On],[.12,.217,.22,0]]),Xd(O,U,On,Sr,Jn,de),M(O,[[-.64,.218,.22,0,Jn],[-.5,.256,.29,-.028,de],[-.455,.27,.3,-.029,Jn],[-.322,.286,.29,-.015,On],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),O.part("box",de,U*.196,-1.251,0,.046,.122,.18);for(let G=0;G<4;G++){let X=-.62-.139*G;O.bar(Sr,[U*.103,X,.19],[-U*.103,X-.117,.196],.026)}let A=C(R,e,U*.285,3.38,0);A.rotation.z=U*.034,s.push(A),a.push(C(O,A,0,-1.61,.065)),M(F,[[-1.14,.16,.181,0,_i],[-1.025,.193,.194,0,On],[-.94,.196,.208,0,_i],[-.89,.23,.23,0,m],[-.54,.211,.216,0,_i],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),M(D,[[-1.063,.127,.16,0,Jn],[-.824,.123,.153,0,de],[-.793,.14,.165,0,ra],[-.439,.211,.203,0,de],[-.398,.22,.209,0,Jn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,_i],[.097,.183,.172,0]]);for(let G=0;G<3;G++)D.part("ball",ji,U*.18,-.467-.11*G,.042,.04,.046,.045);D.part("round",Jn,0,-1.01,0,.146,.203,.194),D.part("ball",de,U*.138,-.989,0,.042,.103,.104);for(let G=0;G<4;G++){let X=.13-.083*G;D.bar(f,[0,-1.102,X],[-U*.056,-1.303+.024*Math.abs(G-1),X+.024],.044)}D.bar(f,[-U*.076,-.953,.126],[-U*.123,-1.114,.191],.069);let V=C(F,n,U*.763,4.332,0);V.rotation.z=U*.113,r.push(V),o.push(C(D,V,0,-1.012,0))}M(l,[[2.79,.65,.48,0,S],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Jn],[3.38,.6,.46,0,de],[3.42,.56,.44,0]]),l.part("box",de,.05,3.265,.5,.48,.27,.084),l.part("box",Jn,.05,3.265,.56,.31,.132,.06),l.bar(Jn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Jn,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Sr,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",de,.61,3.06,-.61,.076,.08,.053),M(l,[[4.27,.49,.51,0,S],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,S],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),Vl(l,(U,R)=>[U-.26,R+4.48,.74],.225);let w=U=>[-.87+.96*U,2.68+1.096*U,-.565-.057*U];for(let[U,R,O,F]of[[0,1,.169,Jn],[0,.1,.192,de],[.8,.85,.19,de],[.92,1,.192,de],[1,1.11,.131,_],[1.11,1.16,.132,ji]])l.bar(F,w(U),w(R),O);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let U=0;U<16;U++){let R=U/15;l.part("ball",U%2?de:ji,.16+.51*R,3.211-.142*be(gn*R)+.322*R,.51-.263*R*R,.043,.038,.05)}l.part("round",T,.396,3.106,.48,.061,.116,.065);let E=C(l,n,0,0,0);M(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,f],[.41,.638,.568,.16,f],[.8,.765,.702,.07,f],[1.19,.739,.72,.02,f],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let L=(U,R,O=0)=>[U,R,.783-.58*U*U+O];for(let U of[-1,1]){let D=function(A,V,G,X,Y,$){let P=N=>O(A+Fn(N)*G,V+be(N)*X,Y);for(let N=0;N<14;N++)h.tri(O(A,V,Y+.012),P(N*ws/14),P((N+1)*ws/14),$)};c.part("ball",f,U*.716,.61,.047,.15,.215,.15),c.part("ball",de,U*.79,.437,.12,.088,.096,.086),c.part("cliff",T,U*.79,.28,.12,.065,.21,.072);let R=(A,V,G=0)=>L(U*A,V,G),O=(A,V,G=0)=>R(A,V,G+.021),F=(A,V,G=0)=>O(.108+.417*A,.066*A-.035+(V?.145:-.117)*be(gn*A)**.68,G);for(let A=0;A<10;A++){let V=A/10,G=(A+1)/10;bn(h,F(V,0),F(G,0),F(G,1),F(V,1),"#fff9eb");let X=Y=>{let $=F(Y,1,.083);return $[1]+=.022+.038*Y,$};bn(h,F(V,1,.082),F(G,1,.082),X(G),X(V),On)}D(.301,.005,.131,.15,.016,On),D(.301,-.009,.111,.117,.032,"#007483"),D(.301,-.051,.097,.067,.048,T),D(.301,.034,.062,.094,.061,On),D(.3-U*.061,.07,.041,.045,.097,"#fffff5"),D(.348,-.063,.021,.02,.087,ji),h.tri(O(.399,.13,.082),O(.472,.067,.08),O(.599,.142,.051),On),h.tri(O(.429,.119,.083),O(.508,.059,.081),O(.557,.179,.049),On),c.tri(R(.101,.969,.014),R(.432,1.065,.013),R(.285,.969,.025),p),c.tri(R(.285,.969,.025),R(.432,1.065,.013),R(.592,1.02,.003),p);for(let A=0;A<3;A++){let V=.38+A*.056;c.tri(R(V,.569,.01),R(V+.029,.616,.011),R(V+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let U=0;U<8;U++){let R=(A,V)=>L(.357*A-.174,.365+.063*(2*A-1)**2+.023*A-(1-A)*A*V,-.024),O=U/8,F=(U+1)/8;bn(c,R(O,0),R(F,0),R(F,.302),R(O,.302),"#7f283d");let D=A=>{let V=R(A,.138);return V[2]+=.014,V};c.tri(R(O,0),R(F,0),D((O+F)/2),_)}function W(U,R,O,F,D,A){let[V,G,X]=U,Y=[V+(R[0]-V)*.39+F,G+(R[1]-G)*.42,X+(R[2]-X)*.39+D],$=q=>[Y[0]+q*O*D/.22,Y[1],Y[2]-q*O*F/.22],P=$(-1),N=$(1),Q=[Y[0]+F*.43,Y[1],Y[2]+D*.43];c.tri(U,P,Q,A),c.tri(U,Q,N,p),c.tri(P,R,Q,p),c.tri(Q,R,N,A),c.tri(P,U,N,p),c.tri(P,N,R,p);let K=q=>Q.map((tt,lt)=>tt+(R[lt]-tt)*q+(lt===0?F:lt===2?D:0)*.046);c.tri(P,K(.06),K(.19),x)}for(let U=-5;U<=5;U++){let R=gn+U*.324;W([.68*be(R),1.42,.67*Fn(R)-.13],[1.02*be(R+.19),.13+.23*Fn(U*2),1.05*Fn(R+.19)-.09],.251,.213*be(R),.213*Fn(R),U%3?g:x)}for(let[U,R,O]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])W([U,1.61,.51],[R,O,.86-.88*R*R],.191,.05,.226,g);M(c,[[1.37,.92,.85,0,S],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,On],[2.16,.04,.04,0]],14);let y=(U,R,O=0)=>{let F=.5+.5*Fn(3*U),D=.73+R*(.94-.47*F);return[D*be(U),1.371+O+.585*R*R*F+.117*be(U),D*Fn(U)]};for(let U=0;U<30;U++){let R=ws*U/30,O=ws*(U+1)/30;for(let F of[.5,1])bn(c,y(R,F-.5),y(O,F-.5),y(O,F),y(R,F),F<1?_i:On);bn(c,y(R,1),y(O,1),y(O,1,.08),y(R,1,.08),de)}for(let U of[-1,1]){let R=U<0?-1.018:1.209;c.part("round",b,0,1.864,R,.369,.345,.112),Vl(c,(O,F)=>[O,1.864+F,R+U*.128],.348)}for(let U=0;U<30;U++){let R=U*ws/30,O=(U+1)*ws/30;bn(c,y(R,.851,.028),y(O,.851,.028),y(O,.906,.028),y(R,.906,.028),v),U%2===0&&c.tri(y(R,.85,.031),y(O,.85,.031),y((R+O)/2,.72,.031),de)}let I=(U,R)=>[-.69-1.89*U+.206*be(U*gn)+R,1.626+3.19*U-1.97*U*U+R*.887,-.476+.273*be(U*gn)];for(let U=0;U<16;U++){let R=U/16,O=(U+1)/16;c.bar(ji,I(R,0),I(O,0),.025);for(let F of[-1,1]){let D=.393*F*be(R*gn),A=.393*F*be(O*gn);bn(c,I(R,0),I(O,0),I(O,A),I(R,U%3?D:D*.39),U>12?_:F<0?b:T),c.tri(I(R,.16*D),I(O,A),I(O,.71*A),F<0?T:_)}}for(let U=0;U<10;U++){let R=(D,A)=>[-.89-1.47*D+.28*be(gn*D)+A*.4,1.72+.52*D+.44*be(gn*D)+A,-.66-.39*D],O=U/10,F=(U+1)/10;bn(c,R(O,0),R(F,0),R(F,.22*be(gn*F)),R(O,.22*be(gn*O)),U>7?ji:v),c.tri(R(O,0),R(F,0),R(F,-.14*be(gn*F)),de)}for(let U of[-1,1])for(let R=0;R<4;R++){let O=R*.091;W([U*(.578+O),1.369,.463-O],[U*(.622+O),.496-R*.136,.521-O],.136,U*.064,.12,g)}let k=C(c,E,0,4.718,0),z=C(h,k,0,.768,0);k.scale.set(.717,.722,.721);for(let U of[-1,1]){let R=(F,D)=>[U*(.057+F*(.581+.58*D)+D*.17),2.965-D*(1.59-.36*F),-.59-.54*D+F*F*.616];for(let F=0;F<6;F++){let D=F/6,A=(F+1)/6;for(let[V,G,X]of[[0,.69,m],[.69,.889,b],[.889,.942,de],[.942,1,On]])bn(u,R(D,V),R(A,V),R(A,G),R(D,G),X);u.tri(R(D,.69),R(A,.69),R((D+A)/2,.852),T)}let O=(F,D)=>[.46+F*(U===1?2.44:.85),4.558-.82*F+.16*be(F*7)+D*(1-F*.36)-(U<0?.47*F:0),-.59-F*(U===1?2.4:2.93)];for(let F=0;F<14;F++){let D=F/14,A=(F+1)/14;bn(u,O(D,-.26),O(D,.26),O(A,.26),O(A,-.26),F===12?de:U===1?v:S),bn(u,O(D,.26),O(D,.31),O(A,.31),O(A,.26),F===12?_:"#ff7151")}}let H=(U,R,O=0)=>[-.655+U*.934-R*(1.32-.61*U)+.13*be(R*gn),4.547-R*(2.77-.63*U+.162*Fn(U*6*gn))-.145*U,-.633-R*(1.61+.22*be(U*gn))+.094*Fn(U*6*gn)*R-O];for(let U=0;U<18;U++){let R=U/18,O=(U+1)/18,F=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let D=1;D<F.length;D++){let A=F[D-1],V=F[D],G=[m,_i,b][U%3];bn(u,H(R,A),H(O,A),H(O,V),H(R,V),U===0||U===17?de:D<5?G:D===5?ra:D===6?T:D===7?de:On)}U%3===0&&u.tri(H(R,.865,.018),H(O,.865,.018),H((R+O)/2,.574,.018),ji)}Vl(u,(U,R)=>H(.49+.71*U,.424-.37*R,.088),.44),u2(n,u,!1);let B=n.userData.tick;return e.userData.tick=(U,R,O)=>{if(!e.visible)return;B(U,R),z.scale.y=1-.972*Math.max(0,1-Math.abs(U%4.38-3.91)*12),k.rotation.y=(R?.036:.164)*be(U*1.42),k.rotation.z=.039*be(U*1.32)+(R?.045*s[0].rotation.x:0),k.rotation.x=R?.038*be(U*9):.047*be(U*1.84),E.position.y=.029*be(U*2.55);let F=R?O===void 0?s[0].rotation.x/.69:be(O):0,D=.69*Math.abs(F),A=Math.min(1,Math.max(0,(D-.28)/.22)),V=1.61*(1-Fn(D))+1.67*(1-Fn(.31*D))+.046*D+.19*Math.abs(F)*A;n.position.y=.54-V;for(let G=0;G<2;G++){let X=.69*(G?-F:F);s[G].position.y=3.38-V,a[G].rotation.x=X<0?-X*.69:X*.36,o[G].rotation.x=-.186-(R?.31*Math.max(0,-r[G].rotation.x):.032*be(U*1.93+G))}},{group:e,legs:s,arms:r}}function Hl(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,u,f)=>{let[d,p,g]=s[h];return[u*p*(.62+f*.38),-1.3+f*(g+1.3),d]},a=[Jn,Sr,Jn,Sr,de,_i,_i,de];for(let h=0;h<s.length;h++){for(let u of[-1,1])if(h){for(let d=0;d<8;d++)bn(n,r(h-1,u,d/8),r(h,u,d/8),r(h,u,(d+1)/8),r(h-1,u,(d+1)/8),a[d]);let f=(d,p)=>{let g=r(d,u,1);return g[1]+=p,g};n.bar(_i,f(h-1,0),f(h-1,1.02),.127),n.bar(Sr,f(h-1,1),f(h,1),.145),n.bar(de,f(h-1,.5),f(h,.5),.053)}if(h)bn(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)bn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),a[u])}n.part("box",_i,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",de,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",ra,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let u of[.88,1.71])n.part("box",ji,h*u,4.04,-8.59,.67,1.21,.12),n.part("box",de,h*u,4.03,-8.68,.78,.093,.08),n.part("box",ji,h*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",de,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Jn,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",On,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(de,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[f,d,p]=r(u,h,.75);n.part("round",de,f,d,p,.16,.29,.29),n.part("round",On,f+h*.09,d,p,.14,.2,.2)}}n.part("round",ra,0,2.36,-8.77,.96,.98,.15),Vl(n,(h,u)=>[h,2.36+u,-8.97],.95),n.bar(Sr,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",de,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",On,h*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([h*.41,5.5,10.31],[h*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[h*.48,4.79,10.45-u*.4],u%2?de:ji)}n.part("cylinder",Jn,0,9.62,0,.25,16.8,.25),n.bar(Sr,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(Jn,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(de,[h*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let f=u/8,d=(u+1)/8,p=m=>[h*3.37*m,15.75-m*13.35,4.86*m],g=p(f),x=p(d);n.bar(On,g,x,.061),n.tri(g,x,[g[0]+h*.44,g[1]-.9,g[2]-.99],u%2?de:Zh)}}let o=(h,u,f=0)=>[h,u,.36+2.34*be((u-5.44)*gn/9)-f];for(let h=0;h<18;h++){let u=5.44+.5*h;for(let[f,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=h===1||h===16?de:h===0||h===17||f!==-4.21?ra:Q6;bn(n,o(f,u),o(d,u),o(d,u+.5),o(f,u+.5),p)}}let l=(h,u)=>o(u*be(h),9.95+Fn(h)*u,.112);for(let h=0;h<32;h++){let u=ws*h/32,f=ws*(h+1)/32;bn(n,l(u,2.09),l(f,2.09),l(f,2.44),l(u,2.44),Zh)}for(let h=0;h<8;h++){let u=h*gn/4;for(let f of[-1,1]){let d=(x,m)=>o(x*be(u)+m*Fn(u),9.95+x*Fn(u)-m*be(u),.26),p=h%2?1.99:3.31,g=f<0?_i:ra;n.tri(d(0,0),d(.79,f*.49),d(.79,0),g),bn(n,d(.79,0),d(.79,f*.49),d(.5*p+.395,f*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,f*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",de,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let u=h/10,f=u+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*be(5*p),0];bn(c,d(u,-1),d(f,-1),d(f,1),d(u,1),h===2?de:Zh)}return u2(e,c,!0),e}var{sin:we,cos:Yi,PI:Mi,abs:Gl,max:hs,min:Jh,hypot:Fx}=Math,Ss=Mi*2,$h={chest:"box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24",crate:"box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1",barrel:"cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7",bell:"cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27",beacon:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8",lit:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5",stone:"cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16",lamp:"cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72",strand:"cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12",buoy:"cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55",door:"cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2",sign:"cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06",flower:"cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24",book:"box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92",egg:"round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1",cage:"cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;"+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*we(i*Ss/8)).toFixed(2)} 1.9 ${(1.35*Yi(i*Ss/8)).toFixed(2)} .08 3.4 .08`).join(";"),lever:"box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3",flag:"cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06",mirror:"cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3",net:"box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08",kite:"cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17",drum:"cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28",statue:"box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5",clock:"box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1",jar:"round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48",mushroom:"cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13",feather:"box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04",fish:"round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08",shell:"cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3",key:"cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1",letter:"box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17",mask:"round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1",anchor:"cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12",gem:"ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25",fire:"cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42",cart:"box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1",boat:"box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7",wreck:"box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25",raft:"cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06",crown:"cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12",lyre:"cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03",pod:"round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2",gear:"cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35",grave:"box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05",table:"box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4",seed:"round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14",bones:"cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6",rope:"cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8",tomb:"box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3",shard:"cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35",post:"cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36",knot:"round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5",bridge:"box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15",ball:"round #22242e 0 0 0 .7 .7 .7",bolt:"cone T 0 0 0 .22 1.2 .22",spit:"ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28",crateSea:"box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1",bottle:"cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2",spire:"cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7",berg:"cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3",mine:"round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3"},Qh={hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:["#4f5566","#2d3140","#e8d36b"]},boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:["#6d4331","#3c2622","#ffd9a0"]},cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:["#c9823a","#5d3520","#9df08a"]},bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:["#5a3f3a","#2b2024","#ff9a4a"]},stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:["#9a6b45","#5a3a26","#e9f6ff"]},rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:["#6c6470","#3c3742","#ff8f7a"]},lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:["#4f8a5c","#2c4f45","#ffd34a"]},crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:["#d4573c","#8f2f2c","#fff0c0"]},spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:["#3b3344","#221c2c","#ff5964"]},beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:["#2f6a78","#173842","#b8ff8a"]},crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:["#2a2b3c","#15161f","#ffcf5a"]},moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:["#cdb7e6","#8169a8","#fff"]},bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:["#4a3550","#2b2033","#ff7a6a"]},wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:["#f2b632","#3a2a1c","#ff6a4a"]},ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:["#3f77a8","#22456b","#c6fbff"]},jelly:{bell:1,fly:3.4,c:["#8fe3ff","#d98cff","#fff"]},wisp:{orb:1,fly:3,c:["#ffe9a0","#ffb14a","#fff"]},slack:{ghost:1,c:["#cfd8dd","#8b98a6","#10151f"]},drowned:{ghost:1,c:["#7fa79c","#3f5f60","#ffeea0"]},shade:{ghost:1,c:["#2a2440","#15112a","#ff5a6a"]},bride:{ghost:1,veil:1,c:["#efe9f7","#b9add0","#4a2f66"]},golem:{golem:1,c:["#85808c","#5b5765","#ffb14a"]},brass:{golem:1,c:["#c08c3c","#7a5526","#8af0ff"]},ice:{golem:1,c:["#a9def2","#6da9c9","#ffffff"]},scarecrow:{golem:1,thin:1,hat:1,c:["#b9975a","#6b4a2c","#ff8a3a"]},puppet:{golem:1,thin:1,c:["#d9b48a","#8a3f4a","#222"]},mossman:{golem:1,c:["#5f8f4a","#3b5a35","#ffe27a"]},snake:{coils:9,c:["#5e9a4a","#2f5a34","#ffd34a"]},eel:{coils:9,c:["#3f5f86","#1f3353","#d7ff8a"]},worm:{coils:8,c:["#c98f6a","#8a5a44","#ffe0c0"]},slime:{blob:1,c:["#7fcf7a","#4f9a5c","#103018"]},cap:{blob:1,cap:1,c:["#f4e6cc","#c0425c","#2a1a20"]},urchin:{blob:1,spikes:1,c:["#5c3f78","#2f2142","#ffb0d0"]},fin:{fin:1,c:["#4a6378","#2b3d50","#fff"]},serpent:{hump:6,c:["#2f8a78","#17504e","#ffe06a"]},leviathan:{hump:5,big:1,c:["#4a4668","#282543","#ff7a5a"]},arms:{arms:7,c:["#a8455c","#6b2440","#ffe0b0"]},whale:{whale:1,c:["#4d6d8c","#c9dbe6","#111"]},maw:{maw:1,c:["#0f3c52","#0a2536","#c8fbff"]}},K6=[...Object.keys($h),...Object.keys(Qh)];function p2(i,t,e,n,s,r){let a=(G,X)=>new Bi({color:G,transparent:!0,opacity:X,depthWrite:!1,blending:Vc,side:en,fog:!1}),o=(...G)=>new at(...G),l=new Map,c=new Xt;i.add(c);function h(G,X="#ffd257",Y="#ff7a4a"){let $=new e;for(let N of $h[G].split(";")){let[Q,K,...q]=N.trim().split(/\s+/),tt=q.map(Number);$.part(Q,K==="T"?X:K==="U"?Y:K.length===4?"#"+[...K.slice(1)].map(lt=>lt+lt).join(""):K,tt[0],tt[1],tt[2],tt[3],tt[4],tt[5],tt[6]||0)}let P=new Xt;return P.add($.finish()),{group:P}}function u(G,X,Y,$){let P=Qh[G],N=X||P.c[0],Q=Y||P.c[1],K=$||P.c[2],q=new Xt,tt=new t,lt=[],ot=(J,st,rt,Z)=>{let j=new t;Z(j);let it=j.finish();return it.position.set(J,st,rt),q.add(it),lt.push(it),it};if(P.legs){let[J,st,rt]=P.body,Z=P.h;if(tt.part("round",N,0,Z,0,J,st,rt),tt.part("round",Q,0,Z+st*.35,-rt*.1,J*.8,st*.75,rt*.86),P.legs>4&&tt.part("round",Q,0,Z+st*.2,0,J*1.04,st*.6,rt*1.04),P.head){let it=rt+P.head*.5,ht=Z+st*.45;tt.part("round",N,0,ht,it,P.head,P.head*.95,P.head),P.snout&&tt.part("round",Q,0,ht-.18*P.head,it+P.head*.9*P.snout,P.head*.5,P.head*.4,P.head*.8*P.snout);for(let dt of[-1,1])if(tt.part("ball",K,dt*P.head*.45,ht+P.head*.25,it+P.head*.75,P.head*.2,P.head*.2,P.head*.16),P.ears&&tt.part("cone",Q,dt*P.head*.55,ht+P.head*1.05,it-.1,P.head*.28,P.head*.8,P.head*.18),P.tusks&&tt.part("cone","#fff2d6",dt*P.head*.5,ht-.1,it+P.head*.95,.12,.7,.12),P.horns&&(tt.bar("#efe2c4",[dt*P.head*.5,ht+P.head*.6,it],[dt*P.head*1.5,ht+P.head*(P.horns>1?2.6:1.3),it+(P.horns>1?-.5:.5)],.13*P.head+.03),P.horns>1))for(let pt of[.45,.75])tt.bar("#efe2c4",[dt*P.head*(.5+pt),ht+P.head*(.6+2*pt),it-.4*pt],[dt*P.head*(1.1+pt),ht+P.head*(1.6+2*pt),it+.4],.08)}if(P.stalks)for(let it of[-1,1])tt.bar(N,[it*.5,Z+st*.6,rt*.8],[it*.6,Z+st+.7,rt],.1),tt.part("ball",K,it*.6,Z+st+.8,rt,.22,.22,.22);if(P.fins)for(let it=0;it<5;it++)tt.part("cone",K,0,Z+st,rt*.7-it*.75,.12,.6,.35);if(P.tail){let it=[0,Z,-rt*.8];for(let ht=1;ht<4;ht++){let dt=[0,Z+(P.tail===1?.35*ht:-.12*ht),-rt*.8-ht*.45*P.tail];tt.bar(Q,it,dt,.2-.04*ht),it=dt}}let j=P.legs/2;for(let it of[-1,1])for(let ht=0;ht<j;ht++){let dt=j===1?0:rt*.72*(1-2*ht/(j-1));P.legs>4?ot(it*J*.8,Z,dt,pt=>{pt.bar(Q,[0,0,0],[it*J*.8,.5,(ht-j/2)*-.2],.14),pt.bar(Q,[it*J*.8,.5,0],[it*J*1.35,-Z,0],.1)}):ot(it*J*.62,Z-st*.2,dt,pt=>{pt.bar(Q,[0,.1,0],[0,-(Z-st*.2)+.1,0],.2*hs(.6,st)),pt.part("ball",Q,0,-(Z-st*.2)+.14,.12,.26*hs(.6,st),.18,.34*hs(.6,st))})}if(P.claws)for(let it of[-1,1])ot(it*J*.9,Z,rt*.8,ht=>{ht.bar(N,[0,0,0],[it*.7,.2,.9],.2),ht.part("round",N,it*.75,.35,1.5,.5,.42,.75),ht.part("cone","#fff0d8",it*.55,.4,2.3,.18,.7,.18)})}else if(P.wings){let[J,st,rt]=P.body;tt.part("round",N,0,0,0,J,st,rt),tt.part("round",Q,0,-.1,-.2,J*.85,st*.7,rt*.9),tt.part("round",N,0,.15,rt+.1,P.head,P.head,P.head),P.snout&&tt.part("cone","#f0b040",0,.05,rt+.1+P.head*1.2,.14,.5,.14);for(let Z of[-1,1])tt.part("ball",K,Z*P.head*.6,.3,rt+.1+P.head*.6,.13,.13,.12),P.ears&&tt.part("cone",Q,Z*.24,.62,rt+.1,.12,.5,.1),P.stalks&&tt.bar(Q,[Z*.1,.3,rt+.2],[Z*.5,.9,rt+.7],.04),ot(Z*J*.6,.1,0,j=>{j.tri([0,0,rt*.8],[Z*P.wings,.2,.2],[0,0,-rt*.7],N),j.tri([Z*P.wings,.2,.2],[Z*P.wings*.75,.05,-rt*1.3],[0,0,-rt*.7],Q),G==="moth"&&j.part("ball",K,Z*P.wings*.55,.12,0,.25,.05,.25)});P.tail&&tt.bar(Q,[0,0,-rt],[0,-.1,-rt-1.1*P.tail],.07),q.userData.fly=P.fly}else if(P.ghost){for(let J=0;J<7;J++){let st=.7+J*.62,rt=.9-.09*J+.12*we(J*2);tt.part("round",J%2?N:Q,.12*we(J*1.7),st,.1*Yi(J*2.1),rt,.5,rt*.8)}tt.part("round",N,0,5.2,.05,.62,.78,.62),tt.part("ball",K,0,5.1,.5,.4,.5,.2),P.veil&&(tt.part("cone",N,0,5.4,-.1,1.1,2,1.1),tt.part("cone",N,0,2,0,2,4,2));for(let J of[-1,1])ot(J*.8,4.1,0,st=>{let rt=[0,0,0];for(let Z=1;Z<6;Z++){let j=[J*.1*Z,-.6*Z,.28*Z];st.bar(Z%2?N:Q,rt,j,.17-.02*Z),rt=j}});for(let J=0;J<6;J++)ot(we(J*Ss/6)*.7,.9,Yi(J*Ss/6)*.5,st=>{st.bar(Q,[0,.4,0],[we(J*Ss/6)*.4,-.9,Yi(J*Ss/6)*.4],.09)});q.userData.drift=1}else if(P.golem){let J=P.thin?.62:1.15;tt.part("cliff",N,0,3.1,0,J*1.1,2.2,J*.8),tt.part("box",Q,0,1.95,0,J*1.5,.5,J*1.1),tt.part(P.thin?"round":"box",N,0,4.75,.1,P.thin?.6:1.15,P.thin?.7:1,P.thin?.6:1);for(let st of[-1,1])tt.part("ball",K,st*.27,4.85,P.thin?.6:.62,.15,.17,.1),ot(st*J*1.15,3.9,0,rt=>{rt.bar(Q,[0,0,0],[st*.25,-1.4,.1],.3*J),rt.part(P.thin?"ball":"round",N,st*.3,-1.9,.2,.5*J,.55*J,.5*J)}),ot(st*J*.55,1.8,0,rt=>{rt.bar(Q,[0,0,0],[0,-1.4,0],.32*J),rt.part("box",N,0,-1.6,.15,.75*J,.4,1*J)});P.hat&&(tt.part("cylinder",Q,0,5.35,.1,1.2,.12,1.2),tt.part("cone",Q,0,5.9,.1,.65,1.2,.65))}else if(P.coils){for(let J=0;J<P.coils;J++){let st=.62-.05*J;ot(0,.6,-J*.8,rt=>{if(rt.part("round",J%2?N:Q,0,0,0,st,st*.9,.62),!J){rt.part("round",N,0,.35,.6,.6,.5,.75);for(let Z of[-1,1])rt.part("ball",K,Z*.35,.6,1,.15,.15,.12);rt.part("cone","#fff",0,.05,1.2,.08,.4,.08)}})}q.userData.coil=1}else if(P.blob){if(tt.part("round",N,0,1,0,1.15,1,1.15),P.cap){tt.part("cone",Q,0,2.2,0,1.8,1.4,1.8);for(let J=0;J<5;J++)tt.part("ball","#fff4dc",we(J*1.26)*1,2.2,Yi(J*1.26)*1,.2,.14,.2)}if(P.spikes)for(let J=0;J<18;J++){let st=J*2.4,rt=1-J/10,Z=Math.sqrt(hs(0,1-rt*rt));tt.bar(Q,[Z*Yi(st),1+rt,Z*we(st)],[2*Z*Yi(st),1+2*rt,2*Z*we(st)],.08)}for(let J of[-1,1])tt.part("ball",K,J*.4,1.25,.95,.17,.24,.14);q.userData.hop=1}else if(P.bell){tt.part("round",N,0,.5,0,1.3,.9,1.3),tt.part("round",Q,0,.2,0,1.05,.5,1.05);for(let J=0;J<7;J++)ot(we(J*.9)*.8,0,Yi(J*.9)*.8,st=>st.bar(J%2?N:Q,[0,0,0],[0,-2.2,0],.07));q.userData.fly=P.fly}else if(P.orb){let J=new ce(new mr(.62,1),new Bi({color:N}));q.add(J);let st=new ce(new mr(1.25,1),a(Q,.35));q.add(st),q.userData.fly=P.fly}else if(P.fin){tt.tri([0,0,2],[0,5,-1],[0,0,-2],N),tt.tri([.4,0,0],[0,5,-1],[0,0,-2],Q),tt.part("round",N,0,-1.4,0,1.7,1.6,5),tt.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],Q);for(let J of[-1,1])tt.part("ball",P.c[2],J*1,-.5,3.7,.2,.2,.2)}else if(P.hump){let J=P.big?2:1;for(let st=0;st<P.hump;st++)ot(0,0,-st*7*J,rt=>{let Z=(2.4-.25*st)*J;rt.part("round",st%2?N:Q,0,0,0,Z,Z*1.5,Z*1.6),rt.part("cone",K,0,Z*1.6,0,.3*J,1.8*J,.9*J)});ot(0,0,6*J,st=>{st.bar(N,[0,-3,-3],[0,7*J,0],1.5*J),st.part("round",N,0,8.5*J,1.4*J,2*J,1.7*J,3*J),st.part("round",Q,0,7.4*J,2.4*J,1.6*J,.7*J,2.6*J);for(let rt of[-1,1]){st.part("ball",K,rt*1.5*J,9.3*J,2.6*J,.5*J,.5*J,.4*J),st.part("cone",K,rt*1.2*J,10.8*J,0,.4*J,2.4*J,.4*J);for(let Z=0;Z<4;Z++)st.part("cone","#fff6e2",rt*(1.2-.15*Z)*J,7.7*J,(2.2+.7*Z)*J,.17*J,.9*J,.17*J)}})}else if(P.arms){for(let J=0;J<P.arms;J++)ot(we(J*Ss/P.arms)*8,0,Yi(J*Ss/P.arms)*8,st=>{let rt=[0,-3,0];for(let Z=1;Z<8;Z++){let j=[1.6*we(Z*.7+J),Z*2.3-3,1.6*Yi(Z*.7+J)*.6];st.bar(Z%2?N:Q,rt,j,1.15-.12*Z),st.part("ball",K,j[0]+.6,j[1],j[2],.3,.3,.3),rt=j}});tt.part("round",N,0,-1,0,5,4,5);for(let J of[-1,1])tt.part("ball",K,J*2.4,2,3.4,.9,1.1,.6)}else if(P.whale){tt.part("round",N,0,0,0,5,3.6,13),tt.part("round",Q,0,-1.4,2,4.4,2.6,10),ot(0,.4,-12,J=>{J.tri([0,0,0],[-6,1.4,-5],[0,.6,-3],N),J.tri([0,0,0],[6,1.4,-5],[0,.6,-3],N)});for(let J of[-1,1])tt.part("ball","#111",J*4.4,.4,8,.35,.35,.35)}else if(P.maw){for(let st=0;st<5;st++){let rt=26-st*5,Z=new ce(new Yr(rt-2.6,rt,40,1,0,Ss*.82),a(st%2?K:"#6fd6ea",.35));Z.rotation.x=-Mi/2,Z.position.y=.5-.1*st,q.add(Z),lt.push(Z)}let J=new ce(new Oo(8,30),new Bi({color:Q}));J.rotation.x=-Mi/2,J.position.y=.35,q.add(J),q.userData.spin=1}if(tt.p.length){let J=tt.finish();q.add(J),q.userData.body=J}return{group:q,moving:lt,o:P}}class f extends e{part(X,Y,...$){super.part(X,f.map(Y),...$)}tri(X,Y,$,P){super.tri(X,Y,$,typeof P=="string"?f.map(P):P)}}let d={company:{"#fff1c7":"#e9eef0","#f32c23":"#5a7f86","#1d4265":"#dfe5e4","#197d85":"#8fa9ab","#a1502e":"#c9cfcc","#6a3026":"#7d8f92","#ffbe3f":"#c7d2d2","#fff2a3":"#fbffff"},raider:{"#fff1c7":"#3a2f3c","#f32c23":"#e0752c","#1d4265":"#5b2733","#197d85":"#7a3340","#a1502e":"#4a3229","#ffbe3f":"#d8b06a"},ghost:{"#fff1c7":"#8fb7b2","#f32c23":"#3f6a6c","#1d4265":"#38545a","#197d85":"#5d8a88","#a1502e":"#4c6462","#6a3026":"#33474a","#ffbe3f":"#a5d8c8","#ce8044":"#5b7a76","#b96935":"#4c6865"},trader:{"#fff1c7":"#f6d79a","#f32c23":"#2f8a5a","#1d4265":"#8a4a2c","#197d85":"#c98a3a"},crown:{"#fff1c7":"#7a2036","#f32c23":"#ffd257","#1d4265":"#2a1d3a","#197d85":"#a83246"}};function p(G){return f.map=X=>d[G]?.[X]||X,{group:Hl(f,{Group:Xt}),ship:!0}}let g=(()=>{let G=new e;return G.part("box","#dfe9f2",0,0,1.7,.09,.34,3),G.part("cone","#dfe9f2",0,.1,3.3,.05,.7,.17),G.part("box","#ffc64f",0,0,.15,.6,.5,.14),G.part("cylinder","#6a3026",0,0,-.3,.12,.12,.8),G})(),x=()=>{let G=g.finish();return G.castShadow=!1,G};function m(G){let X=G.look||{},Y=X.home||{id:3,culture:"colonial",tradition:"",biome:""},$=X.seed??7,P;try{P=sa(t,$,Y,X.body||"human",X.coat?{coat:X.coat,hair:X.hair||"#33262c",style:X.style??$}:null,X.job?{kind:X.job,x:$*3,z:$}:{kind:"town",x:$*3,z:$},"balanced")}catch(Q){console.warn("person",Q),P=sa(t,1,Y,"human",null,{kind:"town",x:0,z:0},"lite")}let N=new Xt;if(N.add(P),X.armed){let Q=x();Q.position.set(1.15,2.9,.4),Q.rotation.x=-.5,N.add(Q),N.userData.sword=Q}return{group:N,person:P}}function b(G){if(G.kind==="person")return m(G);if(G.kind==="ship")return p(G.tint);if(G.kind==="beam"){let X=new ce(new Vi(1.5,2.2,90,14,1,!0),a(G.tint||"#ffe08a",.3));X.position.y=45;let Y=new ce(new Yr(3.2,4,30),a(G.tint||"#ffe08a",.8));Y.rotation.x=-Mi/2,Y.position.y=.35;let $=new Xt;return $.add(X,Y),{group:$,beam:X,ring:Y}}if(G.kind==="mark"){let X=new ce(new Yr(.86,1,34),new Bi({color:G.tint||"#ff4a30",transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:en,fog:!1})),Y=new ce(new Oo(1,34),new Bi({color:G.tint||"#ff4a30",transparent:!0,opacity:.26,depthWrite:!1,depthTest:!1,side:en,fog:!1}));X.rotation.x=Y.rotation.x=-Mi/2,X.position.y=Y.position.y=.4;let $=new Xt;return $.add(X,Y),$.renderOrder=3,X.renderOrder=Y.renderOrder=3,{group:$,mark:Y}}if(G.kind==="cone"){let X=new ce(new Oo(1,20,Mi/2-(G.arc||.5),(G.arc||.5)*2),new Bi({color:G.tint||"#ffd24a",transparent:!0,opacity:.28,depthWrite:!1,side:en,fog:!1}));X.rotation.x=-Mi/2,X.rotation.z=Mi,X.position.y=.5;let Y=new Xt,$=new Xt;return X.scale.y=-1,$.add(X),Y.add($),{group:Y}}if(G.kind==="line"){let X=new ce(new Vi(.2,.2,1,6),new Bi({color:G.tint||"#ffe08a"})),Y=new Xt;return Y.add(X),{group:Y,line:X}}return $h[G.kind]?h(G.kind,G.tint,G.tint2):Qh[G.kind]?u(G.kind,G.tint,G.tint2,G.eye):(console.warn("Unknown actor",G.kind),h("crate"))}function T(G){c.remove(G.group),G.group.traverse(X=>{X.isMesh&&X.geometry.dispose()})}let v=(G,X)=>n(s(G,X),G,X),S=null;function _(G,X,Y){let $=new Set;for(let P of G){$.add(P.id);let N=l.get(P.id),Q=P.kind+(P.tint||"")+(P.look?.seed??"")+(P.look?.coat||"");N&&N.key!==Q&&(T(N),l.delete(P.id),N=null),N||(N=b(P),N.key=Q,l.set(P.id,N),c.add(N.group),N.seen=X);let K=N.group,q=(P.size||1)*(P.grow??1),tt=P.wind||0,lt=P.move||0,J=(P.y!=null?P.y:S?0:hs(0,(Y||v)(P.x,P.z)))+(P.lift||0),st=X+(P.id.length*1.7+P.x*.01);if(N.ship&&(J+=.4*we(st*1.4)),N.group.userData.fly&&(J+=N.group.userData.fly*q+.5*we(st*2.2)-tt*1.4*q),K.userData.drift&&(J+=.25+.2*we(st*1.7)),K.userData.hop&&(J+=lt*Gl(we(st*6))*1.2*q),P.sink&&(J-=P.sink),K.position.set(P.x,J,P.z),K.rotation.set(P.tilt||0,P.rot||0,N.ship?.05*we(st):P.roll||0,"YXZ"),K.scale.set(q*(1+.25*(P.hurt||0)),q*(1-.22*(P.hurt||0)+tt*.1),q*(1+.25*(P.hurt||0))),K.visible=!P.hidden,N.person){let Z=N.person.userData;Z.move&&Z.move(st,st*8,lt*.48),Z.gesture&&(Z.gesture.value=tt?1.6+tt:P.talk?.7+.5*we(X*4):.3),Z.blink&&(Z.blink.value=hs(0,.95-Gl(st%4-2)*11));let j=K.userData.sword;j&&(j.rotation.x=-.5-tt*1.5+(P.swing||0)*2.1,j.rotation.y=(P.swing||0)*.8)}if(N.beam&&(N.beam.material.opacity=.2+.1*we(X*3),N.ring.scale.setScalar(1+.2*we(X*3)),N.beam.visible=!S),N.mark&&(K.scale.set(P.size,1,P.size),N.mark.scale.setScalar(hs(.02,P.fill||0))),P.kind==="cone"&&K.scale.set(P.size,1,P.size),N.line){let Z=o(P.x,J,P.z),j=o(P.x2,(P.y2??hs(0,v(P.x2,P.z2)))+(P.lift||0),P.z2),it=j.clone().sub(Z),ht=it.length();K.rotation.set(0,0,0),K.scale.set(1,1,1),N.line.position.copy(it).multiplyScalar(.5),N.line.scale.set(P.size||1,ht,P.size||1),N.line.quaternion.setFromUnitVectors(o(0,1,0),it.normalize())}let rt=N.moving;if(rt){let Z=K.userData;Z.coil?rt.forEach((j,it)=>{j.position.x=.55*we(st*5-it*.9)*(.3+lt),j.position.y=.6+(it===0?tt*1.8:it===1?tt*1:0)}):N.o.hump?rt.forEach((j,it)=>{it<rt.length-1?j.position.y=(N.o.big?1.4:.7)*(1.4*we(st*2-it*1.1)-1.2):(j.position.y=-1+1.2*we(st*1.6)+tt*3,j.rotation.x=tt*.5)}):N.o.arms?rt.forEach((j,it)=>{j.rotation.x=.25*we(st*1.5+it)+tt*.3,j.rotation.z=.25*Yi(st*1.3+it*2)}):Z.spin?rt.forEach((j,it)=>{j.rotation.z=-X*(1+.5*it)}):N.o.wings?rt.forEach((j,it)=>{j.rotation.z=(it%2?1:-1)*(.2+.65*we(st*(N.o.wings>2.5?7:13))-tt*.4)}):N.o.golem?rt.forEach((j,it)=>{let ht=it%2===0,dt=it<2?1:-1;j.rotation.x=ht?-tt*2.4+lt*.6*we(st*6)*dt:lt*.7*we(st*6)*-dt}):N.o.whale?rt.forEach(j=>{j.rotation.x=.3*we(st*1.4)}):N.o.ghost?rt.forEach((j,it)=>{j.rotation.x=it<2?-.35-tt*1.5+.2*we(st*2+it):.3*we(st*2.6+it)}):N.o.bell?rt.forEach((j,it)=>{j.rotation.x=.3*we(st*2+it)}):rt.forEach((j,it)=>{j.rotation.x=lt*.75*we(st*9+it*Mi*(it%2?1:.5)+(it>=rt.length/2?Mi:0))-(N.o.claws&&it>=rt.length-2?tt*.9:0)})}P.fade!=null&&P.fade<1&&(K.visible=K.visible&&P.fade>.05),P.dead&&(K.rotation.z=Jh(1.5,P.dead*3))}for(let[P,N]of l)$.has(P)||(T(N),l.delete(P))}let M=260,C=new Float32Array(M*3),w=new Float32Array(M*3),E=[];for(let G=0;G<M;G++)C[G*3+1]=-9999,E.push({life:0,v:o()});let L=new Ce;L.setAttribute("position",new Ke(C,3)),L.setAttribute("color",new Ke(w,3));let W=new jr(L,new pr({size:.8,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1}));W.frustumCulled=!1,i.add(W);let y=0,I=0,k=new St;function z(G,X,Y,$,P,N=9,Q=8,K=.7){k.set(P);for(let q=0;q<$;q++){let tt=y=(y+1)%M,lt=E[tt],ot=Math.random()*Ss,J=N*(.3+Math.random()*.8);lt.life=K*(.6+Math.random()*.6),lt.v.set(Yi(ot)*J,Q*(.3+Math.random()),we(ot)*J),C[tt*3]=G,C[tt*3+1]=X,C[tt*3+2]=Y,w[tt*3]=k.r,w[tt*3+1]=k.g,w[tt*3+2]=k.b}}let H=[];function B(G,X,Y,$="#eaffff",P=1,N=3){let Q=new ce(new Yr(3.4*P,6.4*P,22,1,Mi/2-1.05,2.1),a($,.75));Q.rotation.set(-Mi/2,0,0);let K=new Xt;Q.scale.y=-1,Q.rotation.z=Mi,K.add(Q),K.rotation.set(.12,Y,.25*(Math.random()-.5),"YXZ"),K.position.set(G,(S?0:v(G,X))+N,X),c.add(K),H.push({g:K,m:Q,t:.2})}let U=x();U.visible=!1,U.scale.setScalar(1.05);let R=r.userData.bones;(R?.["hand+"]||r).add(U),R?.["hand+"]&&U.position.set(.03,-.2,.1);function O(G,X){if(U.visible=G,!G)return;let Y=hs(0,Jh(1,X)),$=we(Y*Mi);R?.["hand+"]?(U.rotation.set(Y?-.1:.75,0,0),Y&&(R["upper+"].rotation.set(-1.5-.5*$,.9-2.3*Y,.25,"YXZ"),R["forearm+"].rotation.set(-.25*(1-Y),0,0),R.chest.rotation.y+=.5-Y)):(U.position.set(1.05-1.7*Y,2.95+.6*$,.45+.9*$),U.rotation.set(Y?.1:-.62,Y?1.5-3*Y:.12,0,"YXZ"))}function F(G){let X=Jh(.05,hs(0,G-I));I=G;for(let Y=0;Y<M;Y++){let $=E[Y];if(!($.life<=0)){if($.life-=X,$.life<=0){C[Y*3+1]=-9999;continue}$.v.y-=22*X,C[Y*3]+=$.v.x*X,C[Y*3+1]+=$.v.y*X,C[Y*3+2]+=$.v.z*X}}L.attributes.position.needsUpdate=!0,L.attributes.color.needsUpdate=!0;for(let Y=H.length;Y--;){let $=H[Y];$.t-=X,$.m.material.opacity=hs(0,$.t*3.6),$.t<=0&&(c.remove($.g),$.m.geometry.dispose(),$.m.material.dispose(),H.splice(Y,1))}}let D={cave:["#4b4a58","#6a6474","#3a3947","#ffb35c"],mine:["#5b4a40","#7a5f4a","#3f342f","#ffc26a"],crypt:["#57586a","#72748a","#3c3d4e","#8fc7ff"],hold:["#5b3b28","#7d5233","#3c281e","#ffcf86"],temple:["#8a744e","#b0925c","#5e4f38","#ffe08a"],ice:["#7fb4cf","#c1e6f3","#5d8fae","#dffaff"],root:["#4a5a3a","#6d7a45","#33412c","#c9ff8a"],lava:["#4a3034","#6a3d38","#2d1f26","#ff7a3a"],library:["#6a4530","#8d5f3d","#45302a","#ffd9a0"],reef:["#3b6f7c","#5fa3a0","#28505e","#8affea"],slack:["#8d949c","#b4bbc1","#6c737c","#e8f4ff"],dream:["#6a4f8c","#9a74bd","#46356b","#ffc0f5"]};function A(G,X,Y){V();let[$,P,N,Q]=D[X]||D.cave,K=new e,q=new Xt,tt=(ot,J)=>(G[J]?.[ot]??"#")==="#";for(let ot=-1;ot<=G.length;ot++)for(let J=-1;J<=G[0].length;J++){let st=J*Y,rt=ot*Y;if(tt(J,ot)){let Z=!1;for(let it=-1;it<2;it++)for(let ht=-1;ht<2;ht++)tt(J+it,ot+ht)||(Z=!0);if(!Z)continue;let j=X==="hold"||X==="library"||X==="temple"?7:6+2.6*Gl(we(J*3.1+ot*5.7));if(K.part("box",(J+ot)%2?$:P,st,j/2,rt,Y,j,Y),X!=="hold"&&X!=="library"&&X!=="temple"&&K.part("cliff",(J*3+ot)%2?P:$,st,j*.45,rt,Y*.68,j*.95,Y*.68,J+ot),X==="library")for(let it=0;it<3;it++)K.part("box",["#b0413e","#3d6d8c","#d9a441","#4f8a5c"][Gl(J+ot+it)%4],st,1.4+it*2.1,rt,Y*1.02,1.5,Y*1.02)}else K.part("box",(J+ot)%2?N:$,st,-.5,rt,Y,1,Y),(J*7+ot*13)%5===0&&X!=="hold"&&X!=="library"&&K.part("cone",P,st+Y*.3,.8,rt+Y*.3,.8,1.8,.8)}q.add(K.finish());let lt=[];for(let ot=0;ot<G.length;ot++)for(let J=0;J<G[0].length;J++)if(G[ot][J]==="*"){let st=h("lamp",Q).group;if(st.position.set(J*Y,0,ot*Y),q.add(st),lt.length<5){let rt=new Vo(Q,420,70,1.6);rt.position.set(J*Y,5.6,ot*Y),q.add(rt),lt.push(rt)}}i.add(q),S={g:q,lamps:lt,theme:X,color:new St(D[X]?.[2]||"#22222c").multiplyScalar(.35),lampc:Q}}function V(){S&&(i.remove(S.g),S.g.traverse(G=>{G.isMesh&&G.geometry.dispose()}),S=null)}return{sync:_,tick:F,burst:z,slash:B,sword:O,enter:A,leave:V,height:v,get below(){return S},group:c,points:W,kinds:K6}}var{sin:ie,cos:De,PI:so,hypot:t8,min:e8,max:Hx}=Math,wi=so*2,n8={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function m2(i,t,e){let n,s,r=-20,a=0,o=(l,c,h,u)=>{let f=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=f?t8(h-c.x-f.x,u-c.y-f.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=i8(t,c.alien),s.root.position.set(c.x+f.x,e(c,f.x,f.z),c.y+f.z),i.add(s.root)),a=l;let p=l-r,g=p>=0&&p<6,x=g?p/6:l%18/18;return s.tick(x,l,g?ie(so*x):0),d<94?n8[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function i8(i,t){let e=new Xt,n=new i,s=new i,r=new i,[a,o,l,c,h]=$a(t),u=new St(h).multiplyScalar(2.8),f=new St("#ffbb48").multiplyScalar(2.5),d=new St("#48ebff").multiplyScalar(2.6),p=(C,w,E,L,W,y,I=y,k=y)=>C.part("round",w,E,L,W,y,I,k),g=(C,w,E,L,W,y,I,k,z=0)=>C.part("box",w,E,L,W,y,I,k,z);function x(C,w,E,L,W=40){for(let y=0;y<W;y++){let I=wi*y/W,k=wi*(y+1)/W;C.tri(E(I,-L),E(I,L),E(k,L),w),C.tri(E(I,-L),E(k,L),E(k,-L),w)}}let m=(C,w,E,L,W=E)=>x(C,w,(y,I)=>[(E+I)*De(y),L+(W+I)*ie(y),0],.31),b=(C,w,E,L)=>x(C,w,(W,y)=>[(E+y)*De(W),L,(E+y)*ie(W)],.48),T=C=>{let w=C.finish();return w.castShadow=!1,e.add(w),w},v=(C,w,E,L,W=1)=>{C.position.set(w,E,L),C.scale.setScalar(W)},S;for(let C of[-1,1])for(let w of[-16,18]){let E=C*17;n.part("cylinder",o,E,1,w,3,4,3);for(let L=0;L<6;L++){let W=wi*L/6,y=De(W),I=ie(W);n.bar(a,[E+3.2*y,.25,w+3.2*I],[E+1.48*y,4.4,w+1.48*I],.29),n.bar(c,[E+1.48*y,4.4,w+1.48*I],[E+.43*y,6.2,w+.43*I],.11)}n.part("cylinder",c,E,3,w,3.3,.7,3.3),p(n,u,E,4.2,w,1.25,1.8,1.25)}switch(t){case"velshari":for(let C of[18.7,19.4,19.7])x(s,C>19?d:c,(w,E)=>[(C+E)*De(w),(C+E)*ie(w)*.68,.38*ie(6*w)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let C=0;C<12;C++){let w=C*wi/12;s.bar(c,[0,0,5],[19*De(w),11*ie(w),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let C=-2;C<=2;C++)g(s,l,2*C,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),S=(C,w,E,L,W)=>{v(C,6*ie(E*wi),22+3*ie(L),-2,1+.25*W),C.rotation.y=.63*ie(E*wi),v(w,0,9,13,1+.5*W),w.rotation.y=L};break;case"lumen":for(let C=0;C<16;C++){let w=C*wi/16;s.bar(c,[0,0,0],[10*De(w),4,10*ie(w)],.059),s.bar(a,[0,7,0],[10*De(w),4,10*ie(w)],.079)}for(let C=-5;C<=5;C++){let w=(E,L)=>[E*2,L+E*E*.15,De(E*.3)*3];s.tri(w(C,0),w(C+1,0),[0,9,0],C%2?a:"#fffce9"),p(r,C%2?f:u,2*C,1.7*De(C),0,1.15),C<5&&r.bar(c,[2*C,1.7*De(C),0],[2*C+2,1.7*De(C+1),0],.2)}for(let C of[-1,1])p(s,c,4*C,-1,0,1.9,2.6,1.9);S=(C,w,E,L,W)=>{v(C,0,14+23*E*E,-3,1-.64*E**8),C.rotation.z=.16*ie(L),v(w,0,8,3,1+.2*W),w.rotation.y=.22*ie(L)};break;case"stone":for(let C of[-1,1]){for(let w=0;w<10;w++){let E=-15+w*3,L=6+(E+16)*24/29;n.bar(l,[E,0,C*2],[E,L,C*2],.31),n.bar(c,[E,L-1,C*2],[E+3,0,C*2],.13)}n.bar(o,[-16,6,C*2],[13,30,C*2],1);for(let w=0;w<12;w++)p(n,d,-16+2.6*w,6.8+2.15*w,C*2,.57);n.bar(c,[C*13,0,0],[C*13,18+C*10.76,0],1.1)}p(s,f,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let C=0;C<6;C++)r.part("cone",d,De(C)*3,1,ie(C)*3,1.7,6+C%3,1.7);S=(C,w,E,L,W)=>{let y=E*E;v(C,-16+50*y,7+41.38*y,0,1-y**6),C.rotation.z=.692,v(w,12,6,11,1+.23*W),w.rotation.y=L*.4};break;case"myco":for(let C=0;C<12;C++){let w=14*De(C*2.4),E=10*ie(C*2.4);for(let L=0;L<5;L++){let W=y=>[w*y/5,.45+.23*ie(y*1.7+C),E*y/5+ie(y*1.6+C)];s.bar(c,W(L),W(L+1),.12),s.bar(u,W(L),[W(L)[0]+ie(L),.4,W(L)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[w,1,E],.28),s.bar(a,[w,0,E],[w,5+C%4,E],.5),p(s,C%2?l:u,w,5+C%4,E,2.2,1.2,2.2),r.part("ball",u,.6*w,C,.6*E,.42,.6,.42)}for(let C of[-1,1])p(n,c,C*3,4,0,3,4,5);S=(C,w,E,L,W)=>{v(C,0,.4,0,.2+.85*ie(so*E)),v(w,0,6+E*17,0,1+.3*W),w.rotation.y=L};break;case"thal":for(let C=0;C<3;C++){let w=C*wi/3;n.bar(l,[De(w)*7,0,ie(w)*7],[De(w)*4,11,ie(w)*4],.9)}for(let C=0;C<8;C++)x(n,C%2?d:c,(w,E)=>[(5.4+E)*De(w)*De(C*.39),12+(5.4+E)*ie(w),(5.4+E)*De(w)*ie(C*.39)],.063);p(n,l,0,12,0,5),m(n,u,5.6,12);for(let C of[s,r])m(C,d,14,0),b(C,u,14,0);S=(C,w,E,L,W)=>{for(let[y,I]of[[C,0],[w,.5]]){let k=(3*E+I)%1;v(y,0,12,3+15*k,.19+k),y.rotation.y=.36*ie(L)}};break;case"skaari":for(let C of[-1,1]){for(let w=-5;w<=5;w++){let E=3.16-.043*w*w;g(s,w===-2?"#be3737":"#8a99ba",w*1.9,0,E*C,1.76,2.52,.52),g(s,d,w*1.9,.55,(E+.3)*C,.72,.21,.16)}for(let w=0;w<4;w++)s.part("cone",w%2?f:"#d05531",-11-w,0,C*2,1-.21*w,1.2,1-.21*w)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let C of[-1,1])s.tri([7,0,0],[-11,0,10*C],[-6,0,0],a),p(s,f,-11,0,C*2,3,1,1);p(r,d,0,0,0,5,.47,.47),S=(C,w,E,L,W)=>{let y=50*E-25;v(C,y,22+2*ie(L),0),C.rotation.x=.3*ie(L),v(w,y+14+33*E,24+2*ie(L),2,E<.6?1:.04)};break;case"arb":for(let C=0;C<8;C++)x(r,C%2?f:c,(w,E)=>[(5.35+C*.43+E)*De(w),.16*ie(4*w+C),(5.35+C*.43+E)*ie(w)],.114,68);m(n,f,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let C=0;C<6;C++){let w=C*wi/6;g(s,o,13*De(w),13*ie(w),0,3.6,3.6,3.6),g(s,u,13*De(w),13*ie(w),1.9,2,.61,.34)}m(s,u,13,0),b(r,f,8,0),b(r,u,6.2,0),S=(C,w,E,L,W)=>{v(C,0,18,0,1-.27*W),C.rotation.z=E*wi,v(w,0,18,0),w.rotation.set(.32,0,L*.46)};break;case"rem":for(let C=0;C<18;C++){let w=C*wi/18;g(s,o,4*De(w),2*ie(w*3),4*ie(w),2,3,2,w),p(r,u,8*De(w),3*ie(w*3),8*ie(w),.55)}for(let C of[-1,1])for(let w=-1;w<=1;w++)s.bar(a,[3*C,0,w*2],[C*8,-4,w*6],.48),s.bar(o,[C*8,-4,w*6],[C*9,-9,w*7],.39);for(let C=-4;C<=4;C++)for(let w=-2;w<=2;w++)C*C+w*w<18&&g(s,(C+w)%4?"#576477":u,C*.93,w*.97,4.4-.088*C*C,.81,.86,.62);p(s,u,0,1,5,1.4),S=(C,w,E,L,W)=>{v(C,0,10+E**4*24,0,e8(1,.12+2*E)),v(w,0,12,0,1.7-E),w.rotation.y=L*2,C.rotation.y=.41*ie(L)};break;case"choir":for(let C=0;C<9;C++)x(s,C%3?"#ff721c":f,(w,E)=>[(8+C*.67+E)*De(w),(7+.58*C+E)*ie(w)+.5*ie(6*w+C*.41),ie(w*2+C*.53)*5],.12,72);p(n,f,0,16,0,6.8);for(let C=-4;C<=4;C++)g(n,l,4*C,29-C*C*.28,-3,3.1,4,1,.15*C);for(let C of[-1,1])x(s,f,(w,E)=>[12*De(w)+E,8*ie(w)+2*ie(6*w+C)+E,2*De(6*w+C)],.45,84);p(r,d,0,0,0,1.7),S=(C,w,E,L,W)=>{v(C,0,18,0,1+.41*W),C.rotation.z=L*.34,v(w,12*De(E*wi),18+9*ie(E*wi),3)};break;case"arch":for(let C=0;C<6;C++){let w=E=>[De(E*so/3)*4,0,ie(E*so/3)*4];s.tri(w(C),w(C+1),[0,8,0],C%2?c:f),s.tri(w(C+1),w(C),[0,-8,0],C%2?"#dc8030":f),p(r,C%2?h:d,12*De(C*so/3),12*ie(C*so/3),0,1.3)}for(let C=0;C<3;C++){let w=C*1.047;x(r,f,(E,L)=>[(13+L)*De(E),(13+L)*ie(E)*De(w),(13+L)*ie(E)*ie(w)],.097,64)}m(r,u,12,0),b(r,c,15,0),S=(C,w,E,L,W)=>{v(C,0,17+2*ie(L),0,1+.28*W),C.rotation.y=L,v(w,0,17,0),w.rotation.set(.3,E*wi,L*.27)};break}T(n);let _=T(s),M=T(r);return{root:e,tick:(C,w,E)=>S(_,M,C,w,E)}}var{sin:Zi,cos:Tr,PI:Wl,hypot:Qa,atan2:Kh}=Math,s8=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],r8=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],o8=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),g2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},x2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function v2(i,t,e,n){let s=s8.map(([S,_,M,C,w,E],L)=>{let W=n[S],y=n[o8.get(S)];return{...g2(W),name:_,role:M,coat:"#"+C,hair:"#"+w,kind:E,style:L,line:r8[L],trip:y&&{away:g2(y),a:x2(W),b:x2(y)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let S of s)S.boat||(o.set(S.id,S),S.trip&&(o.set(S.trip.away.id,S),l.push(S)));function c(S,_){if(S.boat){let k=_*.084;return{x:S.x+66*Tr(k),z:S.z+36*Zi(k),yaw:Kh(-66*Zi(k),36*Tr(k)),sailing:!0,to:7}}let M=S,C=(_+S.style*37)%360;if(S.trip){let{away:k,a:z,b:H}=S.trip;if(C>=90&&C<180||C>=270){let B=C<180,U=C%90/90,R=B?U:1-U;return{x:z.x+(H.x-z.x)*R,z:z.z+(H.z-z.z)*R,yaw:Kh(H.x-z.x,H.z-z.z)+(B?0:Wl),sailing:!0,to:B?k.id:S.id}}C>=180&&(M=k)}let w=34+S.style%7*4,E=(_+S.style*7)%w,L=E<5,W=Math.max(0,E-5)/(w-5)*Wl*2+S.style,y=1.1+S.style%4*.4,I=16+S.style%6*2;return{x:M.x+y*Tr(W),z:M.z+I*Zi(W),yaw:Kh(-y*Zi(W),I*Tr(W)),id:M.id,rest:L}}function h(S,_){let M=c(S,b(S,_));return(M.sailing?S.boat?"Off ":"Sailing to ":"")+n[M.to??M.id].name}let u,f,d,p,g,x,m;function b(S,_){if(S!==g||_<x||_>=x+21)return _;let M=_-x;if(M<7)return x;let C=(M-7)/14;return _-7*(1-C)*(1-C)*(1+2*C)}function T(S,_,M=!1){let C=c(S,_),{x:w,z:E,yaw:L,sailing:W}=C,y=W?56:S.kind==="giant"?18:10;return M&&(g=S,x=_),{x:w+(W?33:0),y:E+(W?y:Math.sign(Tr(L)||1)*y),yaw:W?-.53:Tr(L)>=0?0:Wl,pitch:W?.29:S.kind==="dwarf"?.59:S.kind==="giant"?.2:.47}}function v(S,_,M,C,w){u&&(u.visible=!1);let E,L;if(_){if(E=o.get(_.id),!E||typeof Play<"u"&&Play.on&&Play.hides(E.name)||(L=c(E,b(E,S)),L.id!==_.id||Qa(M-L.x,C-L.z)>173))return""}else{let y=520;for(let I of l){let k=c(I,b(I,S));if(!k.sailing)continue;let z=Qa(M-k.x,C-k.z);z<y&&(y=z,L=k,E=I)}if(!E)return""}let W=!!L.sailing;if((f!==E||W!==d||m!==w)&&(u&&(i.remove(u),u.traverse(y=>{y.isMesh&&y.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:sa(t,12+E.style,n[E.id],E.kind,E,null,w),u=W?a8(t,E.coat):p,W&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),f=E,d=W,m=w),u.visible=!0,u.rotation.y=L.yaw,W?(u.position.set(L.x,.35*Zi(1.55*S),L.z),u.rotation.z=.045*Zi(S*1.2)):u.position.set(L.x,e(_,L.x-_.x,L.z-_.y)+.12,L.z),p){let y=E===g&&S>=x&&S<x+7;p.userData.gesture.value=y?1.6+.46*Zi(S*6):L.rest?.47+.27*Zi(S*3+E.style):0,p.userData.stride.value=W||L.rest||y?0:.36*Zi(4.4*S)*Qa(.14*Zi(L.yaw),Tr(L.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((S+E.style)%4.4-1.21)*13),p.userData.move?.(S,4.4*S,W||L.rest||y?0:.36*Qa(.14*Zi(L.yaw),Tr(L.yaw)))}return Qa(M-L.x,C-L.z)<(W?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:T,route:c,where:h,get current(){return f}}}function a8(i,t="#eb5943"){let e=new Xt,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(f,d)=>[a*(.32+d*(10-7*f)),6+18*f,3-7*f+4*Zi(f*Wl)*d],c=o/8,h=c+.125,u=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(h,1),u),n.tri(l(h,1),l(h,0),l(c,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function y2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(a,o=0)=>"rgb("+a+","+(a-o)+","+(a-o*.75)+")";function s(a,o,l,c,h,u,f=!1){t.save(),t.translate(a,o),t.rotate(l);let d=(e()-.5)*h*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*.73,-c*.36,-h*(f?.68:.36),-c*.86,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.32,-c*.51,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u+22,f?5:0),t.fill(),t.restore()}function r(a,o,l,c,h){t.strokeStyle=n(78,14),t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512,Math.floor(a/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),a===3){r(256,512,256,10,7);for(let h of[-1,1])for(let u=0;u<38;u++){let f=(u+e()*.48)/39,d=256,p=494-f*455,g=(46+166*Math.sin(f*3.14)**.7)*(1-.19*e()),x=(1.05-f)*-43-50*f-e()*39,m=d+g*h;t.beginPath(),t.moveTo(d,p+7),t.quadraticCurveTo(d+g*.57*h,p+x*.43,m,p+x),t.quadraticCurveTo(d+g*.56*h,p+x*.45-16,d,p-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let o=[],l=a===2,c=a===1;if(l){let h=256,u=510;for(let f=0;f<12;f++){let d=f/12,p=258+13*Math.sin(d*5),g=466-36*f;r(h,u,p,g,10-7*d),h=p,u=g;for(let x of[-1,1]){let m=194*(.7+.29*e())*(1-d**2.3),b=62*(.62+.58*e()),T=p,v=g;for(let S=1;S<=6;S++){let _=S/6,M=p+x*m*_,C=g-b*(_*.63+_*_*.37)+9*Math.sin(_*3+f);r(T,v,M,C,5-_*3);let w=Math.atan2(M-T,v-C);for(let E=0;E<12;E++){let L=e();o.push([T+(M-T)*L,v+(C-v)*L,w+(E%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}T=M,v=C}}}}else{let h=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let u=1;u<h.length;u++)r(...h[u-1],...h[u],7-u);for(let u=0;u<10;u++){let[f,d]=h[1+Math.floor(u/2)],p=(u%2?1:-1)*(1.34-.085*u+.27*(e()-.5)),g=(125+e()*91)*(u>=8?.32:1);u>7&&(d+=60);for(let x=0;x<4;x++){let m=f+Math.sin(p+x*.12)*g/4,b=d-Math.cos(p+x*.12)*g/4;r(f,d,m,b,4-x*.8);let T=p+(x%2?1:-1)*(.35+.73*e()),v=27+53*e(),S=m+Math.sin(T)*v,_=b-Math.cos(T)*v;r(m,b,S,_,2.3);for(let M=0;M<5;M++){let C=.15+M*.21;o.push([m+(S-m)*C,b+(_-b)*C,T+(M%2?1:-1)*(M===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}f=m,d=b}}}o.sort((h,u)=>u[1]-h[1]);for(let[h,u,f,d,p]of o){let g=139+82*e()+26*(1-u/512);if(c&&e()<.59){let x=13+12*e();for(let m=0;m<5;m++)s(h,u,f+m*1.257,x,x*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(h,u,3,0,6.29),t.fill()}else s(h,u,f,d,p,c?g-41:g)}t.restore()}return i}function oa(i,t,e,n,s,r=[0,0,0],a=1,o=0,l=null,c=!1){let{sin:h,cos:u,PI:f}=Math,d=rand(5384+n*751+o*173),p=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",x=e==="cypress",m=e==="marsh",b=e==="savanna",T=e==="forest"||e==="cloudwood",v=e==="palm"||e==="canal"||e==="desert",S=e==="thorn",_=t(p?"#542c38":v?"#996344":S?"#402f4d":"#593b34"),C=(l||(v?["#134139","#25743e","#7bbf35","#d3e44d"]:p?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||x?["#103941","#175c50","#3c9167","#94c968"]:b?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),w=A=>(A=Math.min(2.999,Math.max(0,A)),C[A|0].clone().lerp(C[(A|0)+1],A%1)),E=(A,V,G,X)=>[A[0]+u(V)*G,A[1]+X,A[2]+h(V)*G],L=(A,V,G)=>A.map((X,Y)=>X+(V[Y]-X)*G);function W(A,V){i.push(r[0]+a*A[0],r[1]+a*A[1],r[2]+a*A[2],V)}function y(A,V,G=5){let X=N=>{let Q=Math.hypot(...N)||1;return N.map(K=>K/Q)},Y=([N,Q,K],[q,tt,lt])=>[Q*lt-K*tt,K*q-N*lt,N*tt-Q*q];if(s&&G>=5&&A.length>=5){let N=[],Q=[];for(let K=1;K<A.length;K++){let q=A[K-1],tt=A[K],lt=A[Math.max(0,K-2)],ot=A[Math.min(A.length-1,K+1)];N.push(q,q.map((J,st)=>(9*(J+tt[st])-lt[st]-ot[st])/16)),Q.push(V[K-1],.47*V[K-1]+.53*V[K])}A=N.concat([A.at(-1)]),V=Q.concat(V.at(-1))}let $,P=[0,0,1];for(let N=0;N<A.length;N++){let Q=A[N],K=A[Math.max(0,N-1)],q=A[Math.min(N+1,A.length-1)],tt=X(q.map((J,st)=>J-K[st]));Math.abs(tt[2])>.94&&!N&&(P=[1,0,0]);let lt=X(Y(tt,P));P=X(Y(lt,tt));let ot=[];for(let J=0;J<G;J++){let st=J*2*f/G+.039*N,rt=V[N]*(1+.103*h(J*13.1+N*.31)),Z=Q.map((it,ht)=>it+rt*(lt[ht]*u(st)+P[ht]*h(st))),j=_.clone().multiplyScalar(.95+.37*u(st+.5)+.32*h(15*J)+.18*N/A.length);ot.push([Z,j])}if($)for(let J=0;J<G;J++){let st=(J+1)%G;for(let rt of[$[J],ot[J],ot[st],$[J],ot[st],$[st]])W(...rt)}$=ot}}function I(A,V,G,X,Y,$,P,N,Q=0,K=s?2:1){let q=Q%2*.5,tt=Q>1?0:.5,lt;for(let ot=0;ot<=K;ot++){let J=ot/K,st=X*J+P*4*J*(1-J),rt=E(A,V,G*J,st),Z=[-1,1].map(j=>{let it=$+(J-.4)*.83*h(V*7),ht=Y*(Q<2?.68+.43*h(f*J):1);return[E(rt,V+f/2,j*ht*.5*u(it),j*ht*.5*h(it)),w(N+.96*J+.13*j+.18*h(J*f)),q+(j>0?.5:Q===2?.019:0),tt+J*.5]});if(lt){let j=i.p.length/3,it=[];for(let[ht,dt,pt,Ct]of[lt[0],Z[0],lt[1],lt[1],Z[0],Z[1]])W(ht,dt),it.push(pt,Ct);(i.sprays??=[]).push([j,null,it])}lt=Z}}if(c){for(let A=0;A<9;A++){let V=o+A*2.4,G=7+2*h(A*13+o),X=3+4*u(V*5),Y=E([0,0,0],V+.31,G*.52,X*.42),$=E([0,0,0],V,G,X);y([[0,0,0],Y,$],[.92,.51,.065],4);for(let P=0;P<7;P++)I(P%2?Y:$,V+2.4*P,5.7,2.2+3*h(P+A),6.6,.7*u(P+A),.88,.8+.59*h(V*6+P),p?1:0)}return}let k=[0,-2,0],z=[0,.25,0];function H(A){if(s)for(let V=0;V<5;V++){let G=V*2.4+n+.52*d(),X=A*(1.48+d()*1.25);y([[0,A*(1.88+d()),0],E(z,G,A*.79,.45*A),E(z,G+.17,X*.73,-.34*A),E(z,G+.29,X,-1.3*A)],[A*.52,A*.59,A*.41,.19],5)}}if(v){let A=[2.8,15,.36];y([k,z,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],A],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let V=0;V<15;V++){let G=V*2.4,X=10.8-3.6*(V/15)**2+h(V)*1.3;I(A,G,X,-6.4+V*.96,4.7+d(),h(V)*.42,3.1+d()*1.35,.58+V*.087,3,s?6:3)}for(let V=0;V<3;V++)i.part("ball","#986329",r[0]+(2.8+u(V*2)*.57)*a,r[1]+14.5*a,r[2]+(.36+h(V*2)*.57)*a,.54*a,.75*a,.54*a);return}if(e==="bamboo"){for(let A=0;A<5;A++){let V=A*2.4,G=E(k,V,2.1,0),X=17+h(A*7)*5,Y=E(G,V,2,X+2),$=[G,L(G,Y,.42),L(G,Y,.76),Y];if(s)for(let P=1;P<4;P++)i.bar("#609348",...$.slice(P-1,P+1),.26);else i.bar("#609348",G,Y,.26);for(let P=0;P<(s?10:4);P++)I(L(G,Y,.61+.37*P/(s?10:4)),V+P*2.4,4.3,1,2.7,h(P),.66,1.2,2)}return}if(g||x){let A=x?26:28;y([k,z,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,A,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),H(.93);let V=x?36:42;for(let G=0;G<V;G++){let X=(G+.4*h(G*17))/V,Y=G*2.4+n+.38*h(G*15),$=[h(X*5)*.15,(x?3.3:6.1)+X*(A-(x?4.3:7.1)),.08],P=(x?2.85*(.8+.22*h(X*4)):7.44)*(1-.88*X**(x?4:1))*(.91+.13*h(G*17)),N=x?6.5*(1-X**4):-.41*P+2.13+.66*h(G*9),Q=(e==="snow"?1.12:.37)+.85*X+.22*h(Y),K=x?.84:1;s&&G<33&&y([$,E($,Y,P*.51,N*.52-.45),E($,Y,P*.91,N*.88)],[.23*(1-X),.13*(1-X),.035],3);for(let q of[-1,1])I($,Y+q*.19,P*1.19,N,P*(x?1.13:.77)+1,q*K*.59,-.38,Q,2);if(s)for(let q of[-1,1])I(E($,Y,P*.43,N*.42-.39),Y+q*.65,P*.57,1+N*.58,P*.46+.63,q*.41,.33,Q+.42,2)}return}let B=T?24:m?13:b?15:p?13:16,U=b?1.32:m?.87:1,R=n*1.34+o*.816,O=T?1.78:1.23,F=[k,z,E(z,R,.57,B*.19),E(z,R+.26,1.32,B*.37),E(z,R+1.04,1.24,B*.51),E(z,R+2.06,1.64,B*.68),E(z,R+2.35,2.25,B*.86),E(z,R+2,2.8,B)];y(F,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(A=>A*O),s?13:4),H(O);let D=9;for(let A=0;A<D;A++){let V=A*2.4+R+.44*h(A*81+o),G=A/D,X=2.32+G*4.66,Y=L(F[X|0],F[(X|0)+1],X%1),$=U*(7.8-4*G*G+2.53*h(A*3.7+R)),P=B*(b?.97:.67+.47*G)+1.29*h(A*5.4+R),N=E(Y,V-.36*u(A),$*.14,(P-Y[1])*.33),Q=E(Y,V-.28*h(A*4+1),$*.39,(P-Y[1])*(.51+.11*h(A*4+1))),K=E(Y,V+.118*u(A*7),$*.71,(P-Y[1])*.78),q=E(Y,V,$,P-Y[1]),tt=O*(.47-.28*G);if(y(s?[Y,N,Q,K,q]:[Y,K,q],s?[tt*1.07,tt*.78,tt*.51,tt*.31,.045]:[tt,tt*.5,.08],s?5:3),m&&A<4){let lt=L(F[2],F[3],.17+.21*A),ot=E(z,V+.35,3.4+.84*u(A*3),-1.45),J=E(lt,V-.21,2.9+.44*h(A*3),.26),st=rt=>L(L(lt,J,rt),L(J,ot,rt),rt);y([lt,st(.28),st(.54),st(.79),ot],[.64,.47,.35,.27,.15],s?5:3)}for(let lt=-1;lt<=1;lt++){if(S&&!s&&lt!==0)continue;let ot=lt===0?q:lt<0?Q:K,J=V+lt*(.84+.37*h(A*4.1))+.18*h(A),st=(lt===0?1.57:3.31)+.69*u(10*A+lt),rt=E(ot,J,st,(lt===0?1.22:P-ot[1])+.75*h(V+lt)),Z=E(L(ot,rt,.52),J+1.57,.26,.22);if((s||S)&&y([ot,Z,rt],[tt*.33,tt*.16,.012],3),S){for(let dt of[-1,1])y([Z,E(rt,J+dt,1.45,2.25)],[.14,.02],3);s&&A%2===0&&i.part("ball","#ff994f",...rt,.36,.75,.36);continue}let j=.46+.81*G+.26*u(J)+.13*h(A*5)+ +p*.23,it=(b?1.23:T?1.19:1)*(.95+.16*h(A*9+lt)),ht=s?6:2;for(let dt=0;dt<ht;dt++){let pt=J+dt*2.4,Ct=h(A*1.72+lt*2.36+dt*6.91),wt=dt%3===1,It=it*(wt?2.67:3.65)*(s?1:1.38),vt=(wt?2.78:.98)+Ct*1.39;I(s?dt%2?rt:Z:L(ot,rt,.44),pt,It,vt*(b?.48:1),it*(s?4.35:7.2),.78*u(pt*3+A),.76+.26*Ct,j+(wt?.34:0),p?1:0)}if(s&&!b){let dt=E(rt,J+.87,1.82,1.83+h(V));y([Z,dt],[.118,.012],3),I(dt,J+.93,2.56,.37+h(A),3.02,.81,.31,j+.5,p?1:0)}if(s&&(m||p||e==="cloudwood")&&lt!==0){let dt=m?3.3:2.2,pt=E(rt,J,1.44,-.34),Ct=E(pt,J+.26,.75,-dt*.63);y([rt,pt,Ct],[.067,.036,.01],3);for(let wt=0;wt<2;wt++){let It=L(pt,Ct,wt*.88),vt=J+(wt-.5)*1.6;I(It,vt,1.36,-dt*(.53+.29*u(A+wt)),1.84,.5*h(wt),.19,j-.07,p?1:0)}}}}}var tu=new WeakMap,c8;function l8(){if(!ae)return new Li(y2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,a,o,l,c,h){t.save(),t.translate(r,a),t.rotate(o),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.quadraticCurveTo(-c*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let l=(e()-.5)*2.9,c=52+e()*52,h=128+Math.sin(l)*c,u=160-Math.cos(l)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,h,u),t.stroke();for(let f=0;f<44;f++){let d=.25+e()*.85,p=(e()-.5)*34;a.push([128+Math.sin(l)*c*d+p*Math.cos(l),165-Math.cos(l)*c*d+p*Math.sin(l)+(e()-.5)*16,l])}}a.forEach(([o,l,c],h)=>{let u=95+Math.floor(150*h/a.length*(.55+.45*e()));if(r===1){for(let f=0;f<5;f++)n(o,l,h+f*1.257,7+e()*2,6,u+20);t.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",t.beginPath(),t.arc(o,l,1.4,0,6.29),t.fill()}else n(o,l,c+(e()-.5)*2.6,10+e()*8,5+e()*3,u)}),t.restore()}}return s(),new Li(i)}function eu(i){if(!tu.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(ae?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=c8??=l8(),t.alphaTest=.39,tu.set(i,t)}return tu.get(i)}function b2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function f8(){let i=mi.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=oe.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var h8=`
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
}`;function _2(i,t,e,n,s,r){f8(),i.info.autoReset=!1;let a=new ur(1,1,ns),o=new Ii(1,1,{depthTexture:a}),l=new dr,c=new hr,h=new ne,u=new Ln({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:h8,depthWrite:!1,depthTest:!1}),f=new ce(new vs(2,2),u);return f.frustumCulled=!1,l.add(f),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),h.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function M2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let f=0;f<18;f++){let d=i()*2-1,p=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+u*d,213-p,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+u*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,h,u,f){s.fillStyle=f;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,u,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,u]of r)a(l+1,c-2,h+1,u+1,"#ffff00");for(let[l,c,h,u]of r)a(l,c,h,u,"#ff0000");for(let[l,c,h,u]of r)a(l-4,c+6,h*.96,u*.91,"#db0000");for(let[l,c,h,u]of r)a(l-8,c+15,h*.94,u*.86,"#9b0000");for(let[l,c,h,u]of r)a(l-9,c+21,h*.88,u*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Li(t);return o.wrapS=Oi,{value:o}}function w2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>h=>{h.uniforms.guard=i,h.uniforms.focus=t,h.uniforms.brushMap=n,h.uniforms.clock=e,Ja(h),h.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),h.fragmentShader="const bool SOLID="+c+`;
`+ia+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{Ja(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=ia+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){Ja(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ne},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=ia+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>h=>{Ja(h),h.uniforms.breeze=e,h.uniforms.washMap=n,h.uniforms.guard=i,h.uniforms.focus=t,h.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),c&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),h.fragmentShader=ia+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var S2=i=>i+`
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
}`,T2=i=>i+ia+`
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
}`;var{sin:xn,cos:E2,PI:Zs}=Math,Ie=(i,t,e,n=0)=>[i[0]+e*E2(t),i[1]+n,i[2]+e*xn(t)],A2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),aa=(i,t=1)=>new St(i).multiplyScalar(t);function Xl(i,t,e,n,s){function r(c,h,u,f,d=13,p=null){let g=new at().subVectors(new at(...h),new at(...c)).cross(new at(...u).sub(new at(...c))).normalize(),x=0;for(let m of[c,h,u])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[x++]):n.push(0,0),e.push(f.r,f.g,f.b),s.push(d)}function a(c,h,u,f=9,d=0){let p;c.forEach(([g,x,m,b,T=1],v)=>{let S=Array.from({length:h},(_,M)=>Ie([g,x,m],M*2*Zs/h,b*(1+(M%2?d:0))));if(v)for(let _=0;_<h;_++){let M=(_+1)%h,C=aa(u,T*(.91+.09*E2(_*2.4)));r(p[_],S[_],p[M],C,f),r(p[M],S[_],S[M],C,f)}p=S})}function o(c,h,u,f,d,p){let g=A2(c,h,.44);g[1]+=d;let x=Ie(g,u,f),m=Ie(g,u,-f),b=c[1]>4?13.1:13;r(c,x,h,p,b,[[0,0],[-1,.44],[0,1]]),r(c,h,m,p.clone().multiplyScalar(.78),b,[[0,0],[0,1],[1,.44]])}function l(c,h,u,f,d,p){let g=(x,m)=>Ie(Ie(c,h,x*u,f*x+.54*xn(Zs*x)),h+Zs/2,d*m*xn(Zs*x),-.14*Math.abs(m)*xn(Zs*x));for(let x of[-1,1]){let m=g(.38,x),b=g(.76,x),T=g(.62,0),v=g(1,0),S=[x,.38],_=[x,.76],M=[0,.62];r(c,m,T,p,13.25,[[0,0],S,M]),r(T,m,b,p,13.25,[M,S,_]),r(T,b,v,p,13.25,[M,_,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:l}}function ql(i,t,e,n){let s=[],r=[],a=[],o=[],l=[],{tri:c,stem:h,blade:u}=Xl(s,r,a,o,l),f=t*.37;if(i==="palm"){let p=2.8+1.6*xn(f),g=[0,-2,0],x=[p,19,1],m=v=>[p*v*v-.72*xn(Zs*v),19*v,v],b=[[...g,1.68]],T=e?16:4;for(let v=0;v<=T;v++){let S=v/T,_=.99-.45*S+.66*Math.exp(-14*S);e&&v&&b.push([...m(S-.012),_*1.13,.76]),b.push([...m(S),_,1+.16*xn(23*S)])}h(b,e?8:5,"#937252");for(let v=0;v<14;v++){let S=f+v*2.4,_=13.7-v*.52+xn(v*19),M=3+v*.65,C=aa(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*xn(v)),w=L=>Ie(x,S+L*.14,_*L,M*L+14*L*(1-L)-9*L*L),E=e?10:4;for(let L=0;L<E;L++){let W=L/E,y=w(W),I=w((L+1)/E);for(let k of[-1,1]){let z=k*(.35+1.7*xn((W+.07)*Zs))*(1-.25*W),H=(R,O)=>Ie(w(R),S+Zs/2,O,-Math.abs(O)*.29),B=H(W,z*.64),U=H((L+1)/E,L===E-1?0:z*.64);if(c(y,B,I,C),c(B,U,I,C),e){let R=H(Math.min(1,W+.16),z*1.38);R[1]-=.6+.42*xn(v*7+L),c(y,I,R,C.clone().multiplyScalar(.83+.22*xn(L*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[S,_,M]=Ie(x,v*2.4,.84,-1.5+.39*xn(v));h([[S,_-.72,M,.12],[S,_,M,.61],[S,_+.82,M,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=f+p*2.4,x=19+5*xn(p*7+f),m=T=>Ie([0,T*x,0],g,2.2+T*T*(1.6+xn(p))),b=[[...m(-.1),.38]];for(let T=1;T<=10;T++){let v=T*.1,S=.36-.2*v;e&&b.push([...m(v-.009),S*1.28,1.58]),(e||T===5||T===10)&&b.push([...m(v),S,.82])}h(b,e?6:4,p%2?"#83924a":"#566e34",13);for(let T=0;T<(e?9:6);T++){let v=1-T*.067,S=g+2.4*T,_=m(v),M=Ie(_,S,3.7+xn(T),1.72);c(Ie(_,S+1.57,.14),_,M,aa("#606b30"));for(let C=0;C<(e?10:4);C++){let w=S+(C%2?1:-1)*(.53+xn(C)*.33),E=A2(_,M,.21+.077*C);u(E,Ie(E,w,2.4+xn(C+T),.35+xn(C*5)),w+1.57,e?.22:.41,.53,aa(C%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let x=f+g*2.4,m=g?7+g*1.9:16,b=g?.83:1.38,[T,,v]=Ie([0,0,0],x,g?3.8:0),S=g?[[0,m-6,0,.48],[T*.85,m-5,v*.85,b]]:[[0,-2,0,b]];if(S.push([T,m-3.6,v,b],[T,m,v,b*.91],[T,m+.74*b,v,.56*b],[T,m+b,v,.01]),h(S,e?20:8,p,13,.18),e)for(let _=0;_<6;_++)u([T,m+b,v],Ie([T,m+b,v],_,.55,.4),_+1.57,.23,.12,aa("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let x=g?.19+.08*xn(g):1,[m,,b]=Ie([0,0,0],f+g*2.4,g?5:0),T=([v,S,_])=>[m+x*.92*xn(v*.16),x*v,b,x*S,_];if(h([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(T),e?10:6,"#dbc49c",13),h([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(T),e?20:9,"#e5c79e",13),h([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(T),e?20:9,p,13),e)for(let v=0;v<36;v++){let S=v*Zs/18;c(Ie(T([12.77]),S,8*x),Ie(T([11.4]),S,1.6*x),Ie(T([12.77]),S+.06,8*x),aa("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new Ce;for(let[p,g,x]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new $t(g,x));return d.userData.solidPlant=!0,d}var Ka=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var ca=class{constructor(t=new at,e=new ln,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var tc={Single:"single",Double:"double"},la={Deciduous:"deciduous",Evergreen:"evergreen"};var ec=class{constructor(){this.seed=0,this.type=la.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:tc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var jl=class extends Xt{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new Zr({color:t.color,roughness:.8}),this.hCylinderGeo=new Vi(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Vi(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new ce(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new ce(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(l,Math.min(c,t.y)),f=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,f)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new at(h,d,r),m=new at(g,u,r),b=t.distanceTo(x),T=t.distanceTo(m);return b<T?x:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Yl=class i extends Xt{rng;options;branchQueue=[];constructor(t=new ec){super(),this.name="Tree",this.branchesMesh=new ce,this.leavesMesh=new ce,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:tc.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new Kc,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new ce,c=new ce),l.geometry=this.#t(o.branches),l.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let u of[l,c])u.castShadow=!0,u.receiveShadow=!0;let h=new Xt;h.add(l,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new Ka(this.options.seed),this.branchQueue.push(new ca(new at,new ln,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===la.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===la.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new at(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let c=new ye().setFromEuler(e),h=new ye().setFromAxisAngle(new at(0,1,0),this.options.branch.twist[t.level]);c.multiply(h);let u=new at(0,1,0).applyQuaternion(c),f=new at().copy(this.options.branch.force.direction).normalize(),d=new at().crossVectors(u,f),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,u.dot(f)),x=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,x));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let x=new ye().setFromUnitVectors(new at(0,1,0),g.direction);c.rotateTowards(x,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new ca(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let l=0;l<t;l++){let c=r+(l+this.rng.random())*a,h=Math.floor(c*(n.length-1)),u,f;u=n[h],h===n.length-1?f=u:f=n[h+1];let d=(c-h/(n.length-1))/(1/(n.length-1)),p=new at().lerpVectors(u.origin,f.origin,d),g=this.options.branch.radius[e]*((1-d)*u.radius+d*f.radius),x=new ye().setFromEuler(u.orientation),m=new ye().setFromEuler(f.orientation),b=new ln().setFromQuaternion(m.slerp(x,d)),T=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+T)/t),S=new ye().setFromAxisAngle(new at(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),_=new ye().setFromAxisAngle(new at(0,1,0),v),M=new ye().setFromEuler(b),C=new ln().setFromQuaternion(M.multiply(_.multiply(S))),w=this.options.branch.length[e]*(this.options.type===la.Evergreen?1-c:1);this.branchQueue.push(new ca(p,C,w,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(t.length-1)),h,u;h=t[c],c===t.length-1?u=h:u=t[c+1];let f=(l-c/(t.length-1))/(1/(t.length-1)),d=new at().lerpVectors(h.origin,u.origin,f),p=new ye().setFromEuler(h.orientation),g=new ye().setFromEuler(u.orientation),x=new ln().setFromQuaternion(g.slerp(p,f)),m=this.rng.random(.5,-.5),b=2*Math.PI*(e+(a[o]+m)/n),T=new ye().setFromAxisAngle(new at(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new at(0,1,0),b),S=new ye().setFromEuler(x),_=new ln().setFromQuaternion(S.multiply(v.multiply(T)));this.#s(d,_)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,l=e.size*n,c=l,h=l,u=f=>{let d=[new at(-c/2,h,0),new at(-c/2,0,0),new at(c/2,0,0),new at(c/2,h,0)].map(v=>v.applyEuler(new ln(0,f,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new at(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,x=g?new at().copy(p).add(d[0]).sub(a).normalize():p,m=g?new at().copy(p).add(d[1]).sub(a).normalize():p,b=g?new at().copy(p).add(d[2]).sub(a).normalize():p,T=g?new at().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(x.x,x.y,x.z,m.x,m.y,m.z,b.x,b.y,b.z,T.x,T.y,T.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===tc.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let m=0;m<r.length;m+=n)h.push(r[m]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<h.length;m++){let b=h[m],T;for(let v=0;v<l;v++){let S=2*Math.PI*v/l,_=new at(Math.cos(S),0,Math.sin(S)).multiplyScalar(b.radius).applyEuler(b.orientation).add(b.origin),M=new at(Math.cos(S),0,Math.sin(S)).applyEuler(b.orientation).normalize(),C=new ne(v/l*c,m%2===0?0:1);t.verts.push(...Object.values(_)),t.normals.push(...Object.values(M)),t.uvs.push(...Object.values(C)),v===0&&(T={vertex:_,normal:M,uv:C})}t.verts.push(...Object.values(T.vertex)),t.normals.push(...Object.values(T.normal)),t.uvs.push(c,T.uv.y)}let f,d,p,g,x=l+1;for(let m=0;m<h.length-1;m++)for(let b=0;b<l;b++)f=u+m*x+b,d=u+m*x+(b+1),p=f+x,g=d+x,t.indices.push(f,p,d,d,p,g)}#t(t){let e=new Ce;return e.setAttribute("position",new Ke(new Float32Array(t.verts),3)),e.setAttribute("normal",new Ke(new Float32Array(t.normals),3)),e.setAttribute("uv",new Ke(new Float32Array(t.uvs),2)),e.setIndex(new Ke(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new Zr({name:"branches",flatShading:this.options.bark.flatShading,color:new St(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Oi,r.wrapT=Oi,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new Zr({name:"leaves",map:this.options.leaves.map??null,color:new St(this.options.leaves.tint),side:en,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new at(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new jl(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(l,Math.min(c,t.y)),f=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,f)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new at(h,d,r),m=new at(g,u,r),b=t.distanceTo(x),T=t.distanceTo(m);return b<T?x:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new at().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/e;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:$l,cos:fa,PI:Jl}=Math,C2=(()=>{if(!ae)return null;let i=new qn;i.colorSpace=In,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Ri;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),u8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Zl=.004,nu=(i,t,e)=>{let[n,s]=u8[i];return[(n+Zl+t*(1-2*Zl))/3,(s+Zl+e*(1-2*Zl))/2]},d8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function p8(i,t){let e=d8[i],n=new Yl,s=n.options,r=e.kids.length,a=(o,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function ci(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:l=!1}={}){let[c,h]=p8(i,t),u=c.skeleton.branches,f=u.slice();e?c.skeleton.branches=u.filter(E=>E.baseRadius>.09):c.skeleton.branches=u.filter((E,L)=>L===0||!h.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=f;let g=[],x=[],m=[],b=[],T=[],v=Array.isArray(n)?new St().setRGB(...n):new St(n),S=h.h*.5,_=E=>o&&E>S?S+(E-S)*o:E,M=E=>o&&E>S?.86:1,C=new St(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),w=(E,L)=>{let W=E.attributes.position,y=E.attributes.normal,I=E.attributes.uv,k=E.index;for(let z=0;z<k.count;z++){let H=k.getX(z),B=W.getY(H);if(g.push(W.getX(H)*s*M(B),_(B)*s-1.2,W.getZ(H)*s*M(B)),T.push(y.getX(H),y.getY(H),y.getZ(H)),L){let U=(Math.imul(H>>2,2654435761)>>>0)/4294967296,R=(.81+.36*U)*(.78+.27*Math.min(1,B/h.h))*(.9+.2*I.getY(H));x.push(v.r*R,v.g*R*(r?1:.96+.08*U),v.b*R),m.push(...nu(h.cell,I.getX(H),I.getY(H))),b.push((r?11:10)+(a?.3:0))}else x.push(C.r,C.g,C.b),m.push(0,0),b.push(yi.bark)}};if(w(d,!1),h.cell&&w(p,!0),e){let{stem:E}=Xl(g,T,x,m,b);for(let L=0;L<7;L++){let W=t+L*2.4,y=h.r*s,I=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*y,-1,.07],[1.67*y,.22,.34*y],[.62*y,1.06*y,.51*y],[.12*y,2.7*y,.33*y]];E(I.map(([k,z,H])=>[...Ie([0,z,0],W,k),H]),5,C)}}return iu(g,T,x,m,b)}function iu(i,t,e,n,s){let r=new Ce;for(let[a,o,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new $t(o,l));return r.userData.photo=!0,r}function Ql(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],l=[],c=[],h=[],u=Array.isArray(t)?new St().setRGB(...t):new St(t),f=(b,T,v,S,_,M,C,w=0,E=0)=>{let L=fa(v)*S/2,W=$l(v)*S/2,y=[b-L,E,T-W],I=[b+L,E,T+W],k=[b-L+w,E+_,T-W],z=[b+L+w,E+_,T+W];for(let[H,B,U]of[[y,0,0],[I,1,0],[k,0,1],[k,0,1],[I,1,0],[z,1,1]])a.push(...H),o.push(0,1,0),l.push(C.r,C.g,C.b),c.push(...nu(M,B,U)),h.push(s?12.3:12)};for(let b=0;b<6;b++){let T=(i()-.5)*7,v=(i()-.5)*7,S=(1.16+i()*1.14)*e,_=i()*Jl,M=.8+i()*.4,C=u.clone().multiplyScalar(M);f(T,v,_,2.5*e+i(),S,"grass",C,(i()-.5)*.4,-.39),f(T,v,_+1.3,2.3*e+i(),S*.92,"grass",C,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=Xl(a,o,l,c,h),x=new St("#658442"),m=new St("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let b=r==="frost",T=r==="bog";for(let v=0;v<5;v++){let S=v*2.4,_=Ie([0,-.25,0],S,i()*1.8),M=(1.8+i()*1.68)*(b?.38:1),C=Ie(_,S,.36,M),w=T?.095:.055,E=T?x:m;p(_,C,S+1.57,.055,.12,E),p(_,Ie(_,S,1.04,M*.55),S+1.57,.13,.4,E);let L=Ie(C,S,-.09,-M*.24);p(L,C,S+1.57,w,.01,T?new St("#814726"):new St("#edd397"))}}else if(r==="scrub"||r==="palm"){let b=r==="scrub";for(let T=0;T<9;T++){let v=T*2.4,S=[0,-.17,0],_=.54+1.2*(T/9);g(S,v,1.76-.11*T,_,b?.17:.32,new St(b?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let b=0;b<4;b++){let T=b*2.4,v=1.13+i()*1.15,S=_=>Ie([0,-.18+v*_*(2.76-2.03*_),0],T,_*v);for(let _=0;_<7;_++){let M=_/7,C=S(M),w=S(M+1/7);d(C,w,Ie(C,T+1.57,.035),x);for(let E of[-1,1]){let L=Ie(S(M+.115),T+E*1.13,.39-.046*_,-.09);d(C,S(M+.081),L,new St(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let b=0;b<9;b++){let T=b*2.4;f(1.12*fa(T),1.12*$l(T),T+1.57,2.8,1.84+i()*1.12,b%2?"oak":"ash",new St("#b7cb97"),.4*fa(T),-.32)}if(n)for(let b=0;b<2;b++){let T=(i()-.5)*4,v=(i()-.5)*4,S=1.42+i()*.76,_=.16+i()*.107,M=new St(n),C=new St("#e2ae32"),w=[T,S,v];p([T-.21,-.14,v],w,b,.044,0,x),p([T-.13,S*.48,v],Ie(w,b,.54,-.4),b+1.57,.15,.18,x);for(let E=0;E<6;E++){let L=E*Jl/3+b,W=Ie(w,L,_*.24,.05);d(w,W,Ie(w,L+Jl/3,_*.24,.05),C);let y=(B,U)=>Ie(Ie(w,L,_*B,_*B*(.4+.52*fa(L+b))),L+1.57,_*U),I=y(.72,-.31),k=y(.72,.31),z=y(1,.15),H=y(1,-.15);d(W,I,k,M.clone().multiplyScalar(.8)),d(I,H,z,M),d(I,z,k,M)}}return iu(a,o,l,c,h)}function R2(i,t,e){let n=[],s=[],r=[],a=[],o=[],l=new St(e),c=t?210:70,h=new ye,u=new ln;for(let f=0;f<c;f++){let d=(f+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),x=f*2.39996,m=.62+.38*(f*7%10)/10,b=[fa(x)*g*21*m,p*19*m,$l(x)*g*21*m],T=(t?9.5:16)*(.8+.4*(f*13%7)/7),v=new at(fa(x)*(g+.35),p*.8+.35,$l(x)*(g+.35)).normalize();h.setFromUnitVectors(new at(0,1,0),v);let S=.7+.5*(f*11%9)/9;for(let _=0;_<2;_++){u.set(0,x+_*Jl/2,0);let M=new at(1,0,0).applyEuler(u).applyQuaternion(h).multiplyScalar(T/2),C=v.clone().multiplyScalar(T),w=(E,L)=>[b[0]+M.x*E+C.x*L,b[1]+M.y*E+C.y*L,b[2]+M.z*E+C.z*L];for(let[E,L]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...w(E,L)),s.push(v.x,v.y,v.z),r.push(l.r*S,l.g*S,l.b*S),a.push(...nu(i,E*.5+.5,L)),o.push(10)}}return iu(n,s,r,a,o)}var{sin:on,cos:li,PI:m8,hypot:g8}=Math,x8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function P2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*m8/n;switch(i){case"rise":return[s*19+on(r)*6,25+14*on(r),7*li(r)];case"pair":return[26*on(r),21+5*li(r),12*li(r)];case"glide":return[22*on(r*.56),23+4*on(r),9*li(r*.56)];case"chase":return[36*on(t*.7-e*.53),23+8*on(t*1.4-e*1.06),13*li(t*.7-e*.53)];case"ring":return[25*li(r),30+17*on(r),5*on(2*r)];case"spiral":return[24*li(r),29+6*s+5*on(r),11*on(r)];case"sweep":return[32*on(t*.53)+s*11,14+15*li(t*.53)**2+3*s,s*8+8*li(t*.53)];case"sway":return[14*on(r),20+7*li(2*r),8*li(r)];case"coil":return[21*li(r),25+13*on(2*r),12*on(r)];case"march":return[s*15+14*on(t*.4),18+2*on(r*2),s*4+6*li(t*.4)]}}function v8(i,t){let e=new Xt,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),f=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...S)=>n.part("round",v,...S),g=(v,...S)=>n.bar(v,...S),x=v=>{let S=v.finish();S.castShadow=!1,e.add(S)},m=u?1.6:f?.85:0,b=u?3:f?2.8:1.8;if(p(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||f)&&g(h,[1,0,0],[b,m,0],.68),p(h,b,m,0,f?.92:1.27,f?.93:1.23,f?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,b+1,m-.34,0,.77,.51,.66),f&&g(a,[b+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let S=[v*.67,-.68,0],_=[v*.75-1,-3-on(v),on(v)],M=[v*.86,-6-1.6*li(v),on(v)];g(r,S,_,.1),g(a,_,M,.09),p(a,...M,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let S=(11-v)*.09;p(v%3?h:a,-2-v*.84,on(v*.68),0,.86,S,S)}for(let v of[-1,1]){let S=v*(f?.74:1.09);if(p(o,b+.51,m+.23,S,.28,.31,.21),p(r,b+.62,m+.32,S*1.11,.085,.09,.09),u){n.part("cone",h,b,m+1,v*.8,.46,1.75,.5);for(let _ of[-1,1])g(T(),[_*1.45,-.53,v*.65],[_*2.92,-1.94,v*.68],.32);t==="stag"&&kl(n,v,b,m+.73,2.61,a,r)}t==="frog"&&p(h,-1.42,.08,1.71*v,1.2,.95,1.05),d&&g(a,[b,.75,v*.54],[b+1.73,2.33,v*1.55],.09),(s("carp","whale")||f)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function T(){return t==="wolf"?o:h}x(n);for(let v of[-1,1]){let S=new i,_=s("ray","bat","moth")?8:d||f?6.7:4;for(let M=0;M<4;M++){let C=1.85-M*1.18,w=_*(1-M*.12),E=t==="bat"?o:d?r:h,L=[C,.33,.47*v],W=[C-1.65,.2,.43*v],y=[C-(t==="dragonfly"?M:1.7),.53,w*v],I=[C-2.9,.12,(w-1.46)*v];S.tri(L,W,y,E),S.tri(W,I,y,M%2?a:r),S.bar(M%2?r:a,L,y,.075)}x(S)}return e}function I2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),u=h?.site;if(!u||g8(l-o.x-u.x,c-o.y-u.z)>385){n&&r();return}let f=x8[h.formation];if(n!==h){r(),n=h;let d=v8(t,h.animal);for(let p=0;p<f;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(f===1?1.85:f===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,x,m]=P2(h.formation,a,d,f),[b,,T]=P2(h.formation,a+.08,d,f),v=u.x+g,S=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,S)+x,o.y+S),p.rotation.set(.15*on(a+d),Math.atan2(m-T,b-g),.09*li(a+d),"YXZ");let _=.23+.44*on(a*(h.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=_,p.children[2].rotation.x=-_}}}var y8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},$e="#201d32",an="#fff1cb",Er="#ffb436",{sin:Te,cos:An,hypot:nc,PI:us}=Math;function Bn(i,t,e,n,s,r){let a;for(let[o,l,c,h,u,f]of e){let d=[];for(let p=0;p<n;p++){let g=2*us*p/n,x=h*An(g),m=u*Te(g);d.push(t==="x"?[o,l+m,c+x]:t==="y"?[o+x,l,c+m]:[o+x,l+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,x=r&&Te((p+.5)*2*us/n)<-.66?r:f||s;i.tri(a[p],d[p],d[g],x),i.tri(a[p],d[g],a[g],x)}a=d}}function su(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var b8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function _8(i,t,e){let n=new Xt,s=new i,r=[new i,new i],a=n.name=su(t),[o,l,c]=b8[a],h=a==="Frost owl",u=a==="Petal fox",f=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",m=e==="lite",b=(C,w,E,L,W,y,I)=>s.part("ball",C,w,E,L,W,y,I),T=(C,w,E,L)=>{for(let W=1;W<w.length;W++){let[y,I]=w[W-1],[k,z]=w[W];C.tri(y,I,k,E),C.tri(I,k,z,L)}},v=h||g?.78:1,S=d?.46:g?.73:1;Bn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*S],[-.45*v,.09,0,.66,.63*S],[.36,.09,0,.69,.71*S],[.97,.07,0,.49,.54*S],[1.28,.03,0,.06,.08]],m?6:10,o,c);let _=h?.69:1,M=d?.09:h?.62:.4;if((h||u||f)&&(b(o,_,M,0,.76,.71,.74),b(h?Er:c,_+.61,M-.18,0,.36,.22,.32),h||b($e,_+.93,M-.11,0,.09,.08,.13)),g){b(Er,.03,1.25,0,.57,.57,.57),b(c,.04,1.25,0,.49,.46,.59);for(let C=0;C<10;C++){let w=(L,W)=>[.03+W*An(L),1.25+W*Te(L),0],E=C*.2*us;s.tri(w(E-.17,.49),w(E+.17,.49),w(E,.84),Er)}}(d||f)&&T(s,Array.from({length:7},(C,w)=>{let E=-1-w*.61,L=.48*Te(w*.84),W=.21-.028*w;return[[E,L-W,0],[E,L+W,0]]}),o,l);for(let C of[-1,1]){let w=r[+(C>0)],E=C*(h||u||f?.48:.43),L=_+(h?.42:u||f?.38:-.12),W=h?.27:g?.13:.2;if(b(c,L,M,E,W*1.4,W*1.42,W),b($e,L+.06,M,E+C*.081,W,W*1.16,W*.81),b("#ffffff",L+.12,M+.073,E+C*(W*.66+.083),.062,.068,.059),u||h||f){let H=[_-(f?.93:.38),M+(u?1.24:.86),C*.76],B=[_+.32,M+.39,C*.18],U=[_+.24,M+.22,C*.69];s.tri(B,U,H,o),s.tri(U,H,[_-.61,M+.19,C*.16],l),s.tri([_+.32,M+.42,C*.29],[_+.27,M+.33,C*.59],[H[0]+.19,H[1]-.33,C*.63],c)}if(p||u){let H=Array.from({length:7},(B,U)=>{let R=Te(U*.61)*.74+U*.09,O=-.93-U*.38,F=C*(.16+U*.23),D=.07+Te(U*us/6)*(u?.47:.68);return[[O,R+D,F],[O,R-D,F]]});T(s,H.slice(0,5),o,l),T(s,H.slice(4),c,l)}if(p||f||d)for(let H=0;H<(m?2:5);H++)b(H%2?Er:c,.45-H*.29,.24,C*(.66-H*.04),.083,.113,.091);if(u)for(let H of[-.67,.51])b(o,H,-.41,C*.29,.22,.31,.21),b(an,H+.19,-.57,C*.29,.27,.16,.2);if(g)for(let H=0;H<3;H++){let B=.54-H*.46;s.tri([B,.1,C*.31],[B-.16,-.28,C*1.01],[B-.33,-.68,C*.68],Er)}let y=d?3.65:p?1.89:u?1.92:2.78,I=g?.6:h?.88:p?.59:.78,k=m?5:x?13:8,z=(H,B)=>{let U=I*(.55+.68*Te(H*us))*(1-H*H);return[(f?.84*Te(H*us)-H:d?.55*Te(H*us)-H*.49:u?-.74*H:-.41*H*H)+B*U,.13+.48*Te(H*us)+.12*B+H*H*(d?.72:.16),C*(.29+y*H)]};for(let H=0;H<k;H++){let B=H/k,U=(H+1)/k,R=z(B,1),O=z(U,1),F=z(B,-1),D=z(U,-1),A=f?o:d||u||g?l:c;w.tri(R,O,F,A),w.tri(O,F,D,l);let V=z((U+B)/2,-1);V[0]-=(h?.78:d?.19:.58)*(.58+Te(us*B)),V[2]+=C*(h?.57:.21),w.tri(F,D,V,f?o:H%2?c:l),m||w.tri(R,O,z(U,.78),c),(x||H===3)&&w.tri(z(B,.32),z(U,.09),z(B,-.41),Er)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:g?11:u?6:d?1.9:f?2.7:4},n}function L2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),l=new Xt,c=new i,h=[new i,new i],u=(m,...b)=>c.part("ball",m,...b),f=(m,...b)=>c.part(n==="lite"?"ball":"round",m,...b),d=(...m)=>c.bar(...m);if(l.name=s,e){let m=o("ibis","crane","heron"),b=o("hornbill","macaw","puffin"),T=m?1.8:.69,v=o("glowmoth"),S=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?an:$e;Bn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[T,.31,0,.17,.17]],10,a,an),f(a,T,.31,0,.39,.36,.35),v||u(b?Er:m?"#e34928":$e,T+.44,.26,0,m||b?.57:.27,b?.29:.11,.15),u(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let _ of[-1,1]){v&&d($e,[T,.48,0],[1.17,.97,.42*_],.027),u(an,T+.12,.39,.28*_,.21,.17,.09),u($e,T+.14,.39,.34*_,.106,.124,.083),u("#ffffff",T+.18,.43,.41*_,.039,.039,.03),m&&d($e,[-.44,0,.12*_],[-2.1,-.13,.13*_],.045);let M=h[+(_>0)],C=[.46,0,0],w=[-.75,0,0],E=[.25,.25,1.45*_],L=[-.94,.18,1.52*_],W=[-.5,.04,2.65*_];if(v){for(let y of[-1,1])M.part("round",S,y*.67,.05,_*1.16,.89,.13,y>0?1.39:1.07),M.part("ball","#155c80",y*.77,.07,_*1.58,.57,.16,.62),M.part("ball",an,y*.75,.08,_*1.55,.34,.18,.38);continue}M.tri(C,w,E,a),M.tri(w,L,E,o("macaw")?Er:a),M.tri(E,L,W,S);for(let y=0;y<6;y++){let I=[-.16-y*.13,.21,_*1.38],k=[-.48-y*.24,.02,_*(2.84-y*.23)],z=[k[0]+.08,.12,k[2]-_*.32];M.tri(I,[I[0]+.29,.24,_*1.53],z,S),M.tri(I,z,k,y%2?S:a),M.tri(I,k,[z[0]-.31,.09,z[2]],S)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),b=o("shellback","pangolin","monitor","tortoise","gecko"),T=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),S=b?.42:v?1.93:1.29,_=S+(v?1.33:b?.14:.56),M=v?1.38:1.14,C=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(C);let w=o("panda","fox","raccoon","horse","yak")?$e:a,E=o("deer","gazelle","elk","fox","cat","coyote"),L=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),W=b?.76:1,y=b?.45:m||T?1.03:E?.66:.83,I=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),k=E?.635:.79;Bn(c,"x",[[-1.48,S,0,.01,.02],[-1.32,S+.02,0,k*.64,y*.68],[-.99,S+.05,0,k*.94,y],[-.61,S+.05,0,k*.98,y*.9],[-.28,S+.06,0,k*.91,y*.82],[.26,S-.02,0,k,y*.98],[.73,S,0,k,y*1.05],[1.13,S,0,k*.76,y*.78],[1.37,S,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,I?an:null),b||Bn(c,"y",[[.69,S-y*.38,0,.58,k*.79],[.77,S+.22,0,.66,k*.91],[M-.39,S+(_-S)*.49,0,v?.51:.52,.43],[M-.22,_-.12,0,.4,.4],[M,_+.21,0,.29,.3]],10,a);let z=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),H=L?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Bn(c,"x",[[M-.63,_,0,.025,.025],[M-.48,_+.03,0,.44,.47*W],[M-.22,_+.04,0,.62,.63*W],[M+.13,_+.02,0,.67,.68*W],[M+.37,_-.01,0,.61,.58*W],[M+.54,_-.11,0,.5,.43*W],[M+.72,_-H+.015,0,.35,.27],[M+.92,_-H,0,.26,.19,I?an:a],[M+1,_-H,0,.02,.02,I?an:a]],n==="lite"?8:n==="ultra"?16:12,a,I?an:null),m||f($e,M+.94,_-H+.085,0,.095,.103,.19);for(let B of[-1,1]){for(let O of[-1,1]){let F=h[+(B*O>0)],D=O*(b?1.02:.82),A=B*(b?.66:.39),V=b?.15:m?.32:v?.13:.2,G=m||b?.22:1,X=($,P,N,Q)=>[D+$*G,S*P,A,N*V,N*V*.87,Q],Y=L&&!b?an:w;Bn(F,"y",[X(0,1.19,1.06),X(O<0?-.06:0,.98,v?2.6:1.65),X(O<0?.08:-.08,.74,v?2.08:1.48),X(O<0?.12:-.06,.62,1.5),X(O<0?-.18:.03,.44,1.02),X(O<0?-.16:.02,.37,1.14,w),X(-.06,.21,.77,Y),X(-.06,.14,.9,Y),[D+.04,.16,A,m?.34:.19,m?.34:.15,$e],[D+.06,.02,A,m?.35:.22,m?.34:.17,$e],[D+.06,.015,A,.01,.01,$e]],7,a)}o("raccoon","panda","badger")&&u($e,M+.27,_+.09,B*.49,.31,.26,.18);let U=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",R=z?1.31:L?.82:1;if(f($e,M+.43,_+.11,B*.52,.181*R,.223*R,.148),c.tri([M+.57,_+.23,B*.56],[M+.39,_+.31,B*.601],[M+.13,_+.39,B*.665],$e),c.tri([M+.31,_+.16,B*.651],[M+.41,_+.32,B*.598],[M+.13,_+.39,B*.665],$e),f(U,M+.49,_+.08,B*.599,.143*R,.168*R,.094),u($e,M+.51,_+.12,B*.633,.095*R,.12*R,.083),u("#ffffff",M+.568,_+.183,B*.698,.062,.062,.046),u("#fff4bd",M+.45,_-.003,B*.688,.037,.035,.024),z&&(u("#ed9e83",M+.21,_-.132,B*.639,.13,.068,.049),c.tri([M+.64,_-.25,B*.46],[M+.85,_-.25,B*.33],[M+.6,_-.186,B*.48],$e)),L&&!b){let O=[M-.37,_-.01,B*.54];for(let F=0;F<(n==="ultra"?7:4);F++){let D=O[0]-.15*F,A=_-F*(_-S)*.19;c.tri([D,A+.21,B*.22],[D+.12,A-.26,B*.27],[D-.46,A-.36,B*.22],o("horse","donkey")?$e:a)}}if(!b&&!m&&(u(an,M+.39,_-.112,B*.504,.224,.115,.122),c.tri([M+.65,_-.095,B*.525],[M+.12,_-.01,B*.627],[M+.26,_-.21,B*.638],an)),m)u(a,.78,_,B*.62,.52,.75,.34),d(an,[1.48,_-.28,B*.41],[2.38,_-.64,B*.52],.12),d(an,[2.38,_-.64,B*.52],[2.67,_-.36,B*.56],.08);else if(!b)if(o("panda","redpanda","bear"))f(w,M-.17,_+.55,B*.48,.243,.294,.255),u("#945453",M-.01,_+.59,B*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let O=[M-.49,_+.84,B*1.05],F=[M-.19,_+.36,B*.29],D=[M-.15,_+.38,B*.88],A=[M-.26,_+.77,B*.63],V=[M-.54,_+.54,B*.66];c.tri(F,D,A,a),c.tri(D,A,O,a),c.tri(V,O,D,a),c.tri(V,A,O,a),c.tri([M-.14,_+.44,B*.53],[M-.15,_+.45,B*.79],[M-.38,_+.762,B*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let O=o("hare")?1.25:o("donkey")?.86:.62,F=[M-.19,_+.38+O*.89,B*.56],D=[M+.1,_+.46,B*.18],A=[M+.05,_+.37,B*.61],V=[M-.38,_+.36,B*.37];c.tri(D,A,F,a),c.tri(A,V,F,w),c.tri(V,D,F,a),c.tri([M+.11,_+.52,B*.27],[M+.09,_+.47,B*.54],[M-.098,_+.38+O*.69,B*.515],"#ee927e")}else u(w,M-.23,_+.48,B*.42,.24,.25,.23);if(o("deer","elk")?kl(c,B,M,_+.4,o("elk")?1.3:1,"#92613b",an):o("longhorn","yak","muskox","bison")?Nl(c,B,M,_+.28,!1,an,$e):o("goat","ibex","gazelle")&&d(an,[M,_+.26,B*.36],[M-.38,_+1.38,B*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let O=0;O<9;O++){let F=O%2?.43:.19;u(an,O*.205-1.02,S+y*F,B*k*(.966-.43*F*F),.115,.079,.05)}}if(m&&(d(a,[1.7,_,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Bn(c,"x",[[-1.08,S+.34,0,.19,.22],[-1.49,S+.16,0,.24,.18],[-1.66,S-.21,0,.01,.01]],8,a,an),o("sunhare","snowhare")){for(let B of[-1,1])u(a,M-.13,_+.97,B*.38,.25,.86,.24),u("#fba083",M+.02,_+1,B*.38,.14,.69,.15);u(an,-1.39,S+.27,0,.49,.51,.49)}if(o("pangolin")){for(let B=-3;B<=3;B++)for(let U of[-1,0,1])c.part("cone",B%2?"#945939":"#d89349",B*.38,S+.77-U*U*.28,U*.51,.42,.82,.46);d(a,[-1,S,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let B of[-1,1])u("#30cfbe",.22,.39,B*.87,.93,.19,.89),u("#fff68c",.28,.53,B*1.09,.34,.1,.35),d($e,[.83,.53,0],[1.44,1.13,.45*B],.05);if(o("redpanda")){for(let B of[-1,1])u(an,M+.21,_+.28,B*.54,.27,.18,.16);for(let B=0;B<7;B++)u(B%2?an:a,-1.34-B*.27,S+.13*B,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,S+.39,0,1.29,.91,.89);for(let B=-1;B<=1;B++)c.part("cone","#ffb47d",B*.5,S+1.29,0,.23,.81,.27)}if(T)for(let B=-1;B<=1;B++)u(a,B*.69,S+.43,0,.74,.76,.91);if(o("panda")){for(let B of[-1,1])for(let U of[-1,1])u($e,.78*U,S*.73,B*.47,.39,.51,.36);Bn(c,"x",[[.34,S,0,.823,.86],[.63,S,0,.84,.93],[.94,S,0,.8,.85]],10,$e)}if(o("camel","bison","yak","muskox")&&u(a,o("camel")?-.2:.58,S+.59,0,.82,.83,.74),o("lion")){f("#84391f",.72,_,0,.51,.99,.99);for(let B=0;B<12;B++){let U=B*us/6;c.tri([1,_+.61*An(U-.42),.61*Te(U-.42)],[1,_+.61*An(U+.42),.61*Te(U+.42)],[.48,_+1.28*An(U),1.28*Te(U)],B%2?"#c25a24":"#89341e")}}if(o("tortoise")){f("#754123",-.17,S+.18,0,1.28,.73,.99);for(let B of[-1,1])for(let U=-1;U<=1;U++)u("#cc943d",U*.61-.19,S+.67-.15*U*U,B*.46,.36,.18,.32)}if(o("horse","donkey")&&d($e,[.24,S+.55,0],[1,_+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let B=b?.22:o("horse","donkey")?.54:S+1.02,U=[];for(let R=0;R<8;R++){let O=o("raccoon")&&R%2?$e:o("fox")&&R>3?an:o("horse","donkey")?w:a,F=o("fox","raccoon")?.21+.21*Te(R*.6):.19,D=R===7?.012:R===6?.12:F;U.push([-1.18-R*.23,S+(B-S)*R/7-.31*Te(R*.5),.17*Te(R*.7),D,D,O])}Bn(c,"x",U,8,a)}}l.add(c.finish(),h[0].finish(),h[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let b=m*.41;g.tri([b-.13,.12,0],[b+.13,.12,0],[b-.35,.48+.17*An(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",b-.35,.5+.17*An(m*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(x),l.userData.base=l.scale.x,l}function D2(i,t,e,n){let s,r=[],a,o=[],l,c,h;function u(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?y8[g.fauna||g.culture].split(" ").map((x,m)=>L2(i,x,m===2,h)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let b=L2(i,x,x.startsWith("glowmoth"),h);b.userData.base*=m,r.push(b)}}g&&r.push(_8(i,g,h));for(let x of r)x.visible=!1,t.add(x)}function f(g,x,m){l=x,c=m;let b=Math.round(x/384)*384,T=Math.round(m/384)*384,v=155,S=!1;for(let w of g.districts){let E=nc(x-w.x,m-w.z);E<v&&(b=w.x,T=w.z,v=E,S=w.kind==="town")}if(!S&&v===155&&(nc(b-x,T-m)>155||g.sites.some(w=>nc(b-w.x,T-w.z)<305))){a="empty",o=[];return}let _=b+","+T;if(_===a)return;a=_,o=[];let M=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[E,L]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let W=b+E*w,y=T+L;if(coastDistance(g,W,y)<10||M.some(([k,z,H])=>(k-W)**2+(z-y)**2<(H+5.5)**2))continue;let I=e(g,W,y);if(!(Math.abs(I-e(g,W+3,y+3))>1.7||Math.abs(I-e(g,W-3,y-3))>1.7)){o[+(w>0)]=[W,y];break}}o[2]=[b,T,S];let C=g.name.endsWith(" Ring");o[5]=C?[4,g.name==="Heron Ring"?-112:112]:[b,T+(S?31:0)];for(let[w,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let L=b+w,W=T+E;if(!(coastDistance(g,L,W)<17||M.some(([y,I,k])=>nc(y-L,I-W)<k+10))&&!(Math.abs(e(g,L+5,W)-e(g,L-5,W))>3)){o[3]=[L,W],o[4]=[L+4,W+2];break}}}let d=0,p;return(g,x,m,b,T=Za,v="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*T.speed,p=g;let S=d,_=x?.culture?x:null;if((_!==s||v!==h)&&(h=v,u(_)),!_)return;let M=m-_.x,C=b-_.y;(!a||nc(l-M,c-C)>12)&&f(_,M,C);for(let w=0;w<r.length;w++){let E=r[w],L=o[w];if(E.visible=!!L,!L)continue;let[W,y]=L,[I,k,z,H]=E.children;if(w===5){let A=S*.55,V=W+2.6*An(A),G=y+8*Te(A),X=Te(E.userData.beat*S),Y=e(_,V,G)+7.65+1.09*Te(2*A)+.16*X;E.position.set(_.x+V,Y,_.y+G),E.rotation.set(.19*An(A),Math.atan2(-8*An(A),-2.6*Te(A)),-.095*Te(2*A),"YXZ");let $=X*(.31+.24*An(1.6*S))-.18;k.rotation.x=$,z.rotation.x=-$,E.scale.setScalar(E.userData.base*(1+.1*T.play));continue}let{dark:B,magic:U,play:R,power:O}=T,F=.5+.5*Te(2*S+w),D=I.material;if(D.color.setRGB(1,1,1).lerp(T.stone,O*.61),D.emissive&&D.emissive.copy(T.glow).multiplyScalar((.018+.058*F)*O),H.visible=O>.07,H.scale.setScalar(O*(.86+.17*F)),H.material.emissive&&H.material.emissive.copy(T.glow).multiplyScalar(.46+.54*F),E.scale.set(1+R*.21,1+B*.41+R*.12*Te(S*6),1+R*.21).multiplyScalar(E.userData.base),w===2||E.name==="glowmoth"){let A=S*.38+_.id+w,V=w>2?4:L[2]?6:22,G=W+V*Te(A),X=y+(w>2?4:22)*An(A);E.position.set(_.x+G,e(_,G,X)+(w>2?4:L[2]?10:32)+2*Te(2*A),_.y+X),E.rotation.set(.16,Math.atan2(22*Te(A),V*An(A)),.04*An(A),"YXZ"),k.rotation.x=Te(7*S)*(.44+.29*An(A*3)),z.rotation.x=-k.rotation.x}else{let A=S*(w?.53:.42)+(w>2?w*.3:w*us)+_.id*.5,V=W+1.84*Te(A),G=y+2.53*An(A),X=Te(S*(w?6:5)+w);E.position.set(_.x+V,e(_,V,G),_.y+G),E.rotation.y=Math.atan2(2.53*Te(A),1.84*An(A)),E.position.y+=U*(.46+.42*Te(S*3+w))+R*Math.abs(X)*.74,I.position.y=.056*X*X,I.rotation.z=.047*Te(2*A),k.position.x=.18*X,z.position.x=-k.position.x,k.position.y=.13*Math.max(0,An(S*(w?6:5)+w)),z.position.y=.13*Math.max(0,-An(S*(w?6:5)+w))}}}}var{sin:xe,cos:Ts,PI:k2,hypot:ha,atan2:ru}=Math,tn="#ffbd35",$n="#fff5cb",fi="#132039",ro="#83ffed",U2="#a52e46",ou={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Kl(i){return Object.keys(ou).find(t=>ou[t].includes(i.id))}var M8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function w8(i,t){let e=[];for(let[n,s]of Object.entries(M8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],u=ha(c,h),f=n==="mermaid"?195:390,d=a.x+c*(1+f/u),p=a.y+h*(1+f/u);if(!(t(d,p).offshore<f*.81||e.some(g=>ha(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function ds(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function S8(i,t,e){let n=new Xt,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let f=0;f<5;f++)r(o,1.12+f*.33,5.28-f*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",tn,0,6.63,0,1.28,.22,1.2);for(let f of[-1,1])r(fi,f*.44,5.97,1.21,.16,.232,.093),r($n,f*.42,6.07,1.28,.061,.061,.05),s.part("cone",tn,f*.73,7.2,.57,.21,1.13,.23),s.bar(c,[f*.78,4.7,0],[f*1.43,3.42,.21],.31),s.bar(l,[f*1.43,3.42,.21],[f*1.56,2,.74],.24),r(ro,f*.99,5.54,.9,.13,.3,.13);for(let f=-2;f<=2;f++)r(tn,f*.35,4.21+.11*Math.abs(f),.84,.14,.14,.14);s.part("ball",ro,0,7.34,.84,.35,.79,.26);for(let f=0;f<7;f++)r(f%2?c:"#36bfc7",-.32*f,2.26-.22*f,.64+f*.68,1.21-f*.12,.81-f*.06,1.04);let h=new i;for(let f of[-1,1])h.tri([-.46,0,0],[f*2.21,1,2.25],[.53,0,.33],ro);let u=ds(n,h);u.position.set(-1.94,1,4.6),a.push(f=>u.rotation.x=xe(f*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(tn,o*4,7.7,8.64,2.35,2.57,1.33),r(fi,o*4,7.7,9.81,.83,1.93,.61),r($n,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",U2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*k2/4,h=[0,-4,0];for(let f=1;f<=10;f++){let d=[0,-4+f*2.6,10*xe(f*.33)];l.bar(f%2?U2:"#882957",h,d,3.4-.3*f),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*f,1.45-.103*f,1.3-.08*f,.55),h=d}let u=ds(n,l);u.position.set(xe(c)*12,-2,Ts(c)*12),a.push(f=>u.rotation.set(.23*xe(.71*f+o),c,.32*Ts(.88*f+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",ro,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",tn,0,c+.9,0,c*.4,4,c*.35);let h=ds(n,l);a.push(u=>h.position.set(4*xe(u+o*.5),13*Math.exp(-o*.3)+4.5*xe(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar($n,[o*3,3,-1],[o*6,11,-7],1.12),r(tn,o*4.1,2.24,4.48,1.7,1.4,1.2),r(fi,o*4.2,2.2,5.47,.56,1,.53),r($n,o*4.23,2.56,5.96,.26,.32,.19),s.bar(tn,[o*3,-1,9],[o*12,-3,14],.39),s.bar(tn,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?ro:"#0897a5");for(let l=0;l<4;l++)s.part("cone",$n,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(tn,6*o,4,34,1.55,1.68,1.25),r(fi,6.5*o,4,34.4,1.03,1.39,1.12),r($n,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=xe(o*3)*11,c=Ts(o*1.4)*11,h=22+xe(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let u=0;u<8;u++)s.tri([l+2,h,c],[l+2+7*Ts(u*.79),h-1,c+7*xe(u*.79)],[l+2+3*Ts(u*.79+.5),h+2,c+3*xe(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let f of[-1,1]){if(s.tri([f*2,0,3],[f*(o?9:6),-.95,-4],[f*2,-1,-3],l),r(o?ro:tn,2.27*f,.23,6.39,.49,.55,.55),r(fi,2.4*f,.26,6.47,.41,.45,.46),r($n,2.66*f,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*xe(d*1.35),x=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",f*x,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[f*6,0,-3]:[0,f*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(fi,[f*3.09,.77,d*.6+1],[f*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",f*.025*d*d,1.3*d-.087*d*d,xe(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=ds(n,c);if(u.position.z=-12,a.push(f=>{o?u.rotation.x=.5*xe(f):u.rotation.y=.74*xe(f*2.53)}),o){let f=ds(n,h);f.position.set(0,2.55,3),a.push(d=>f.scale.setScalar(Math.max(.001,1.74*xe(d*.79)-.72))),n.scale.setScalar(2.17)}}return ds(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function T8(i,t){let e=new Xt,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?tn:$n,c=(p,...g)=>n.part("round",p,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Bn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Bn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Bn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?$n:o),r&&(n.part("ball",tn,0,2.57,4.61,.89,.7,1.17),n.part("cone",tn,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?$n:g%4===2?"#e68532":tn])}Bn(n,"y",p,8,tn);for(let g of[-1,1])for(let x=0;x<6;x++){let m=3.88-x*.44,b=2.5-x*.364,T=g*(.66-.035*x);Bn(n,"z",[[0,m-.23,b+.43,.45,.38],[T,m,b,.54,.51],[T*1.36,m-.15,b-.55,.51,.45],[T*1.25,m-.57,b-1.05,.42,.34],[T*.91,m-1.06,b-1.33,.26,.26],[T*.89,m-1.4,b-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,x=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?tn:$n;for(let b of[-1,1]){let T=[0,g,x],v=[b*.9,g-.42,x-.12],S=[b*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(T,v,S,m),n.tri(v,S,[b*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(c(fi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":tn,p*1.03,3.04,3.93,.194,.272,.211),c(fi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],fi),!r){c(fi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?tn:ro,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){Nl(n,p,0,0,!0,$n,tn);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?tn:"#e55736")}Bn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?$n:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?fi:"#ef9a90");for(let g=0;g<2;g++){let x=new i,m=s?fi:tn;Bn(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let b=ds(e,x);b.position.set(p*.84,-.4,g?1.94:-1.96),u.push(T=>b.rotation.x=a?p*(g?1:-1)*.36*xe(T*3):.91+.12*xe(T*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let b=M=>[p*(4+7*xe(M*.26)),1.52*xe(M*.48),3-M*.95],T=M=>[0,0,1.6-.42*M],v=b(m),S=b(m+1);g.tri(T(m),v,T(m+1),o),g.tri(T(m+1),v,S,s?"#da5242":"#90432c"),g.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],S,r?$n:tn);let _=[p*3.96,.49,1.17];if(r){let M=[v[0]+p*.91,v[1]-.02,v[2]-.74];g.tri(_,v,M,"#e59a46"),g.tri(_,M,S,m%2?$n:"#ffd99a")}else g.tri(T(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],T(m+1),"#ee6d35");m%2===0&&g.bar(s?fi:tn,T(m),v,.094)}let x=ds(e,g);x.position.y=.84,u.push(m=>x.rotation.z=p*(.22+.6*xe(m*(s?1.8:2.7))))}}let f=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Bn(f,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);f.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&f.part("cone",tn,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=ds(e,f);return d.position.z=-2.46,ds(e,n),e.userData.tick=p=>{d.rotation.y=.36*xe(p*1.86);for(let g of u)g(p)},e}function E8(i,t){let e=[];for(let s=0;s<14;s++){let r=new Xt;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?fi:$n),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],fi),ds(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,u=xe(c*517+n)*k2,f=Ts(u),d=xe(u),p=7+Math.floor(8*(.5+.499*xe(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<p&&h<.39,!x.visible)continue;let m=(h-.19)*1570-6*g,b=(g%2?1:-1)*(3+g*3)+xe(c+n)*60;x.position.set(r+f*m-d*b,a+36+xe(g*4.2)*6+1.37*xe(s+g),o+d*m+f*b),x.rotation.y=ru(f,d),x.children[0].rotation.z=.66*xe(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function N2(i,t,e,n,s){let r=w8(n,s),a=E8(i,t),o=new Map;function l(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in ou?T8(t,d):S8(t,d,p);i.add(m),o.set(g,m)}let x=o.get(g);return x.visible=!0,x}let c,h;function u(d,p){let g=Math.floor(d/1500),x=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(x,19349663);if(m!==c){c=m,h=null;let b=Math.abs(Math.sin(m*1e-4)*12345)%1,T=g*1500+750,v=x*1500+750;b<.36&&s(T,v).offshore>480&&!r.some(S=>ha(T-S.x,v-S.z)<1100)&&(h={kind:b<.16?"shark":b<.26?"whale":b<.3?"kraken":b<.34?"serpent":"isleback",x:T,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(b=>ha(b.x-d,b.z-p)<580)||h}function f(d,p,g,x,m){a(d,g,x,m);for(let C of o.values())C.visible=!1;if(p?.culture){let C=Kl(p);if(!C)return;let w=p.sites.find(U=>U.kind==="town"&&ha(U.x+p.x-g,U.z+p.y-m)<252);if(!w)return;let E=l(C),L=C==="unicorn",W=C==="dragon",y=d*(L?.39:W?.18:.26)+(L?-.71:p.id*.07),I=L?3.2:W?64:52,k=L?9:38,z=w.x+I*xe(y),H=w.z+(L?20:-22)+k*Ts(y),B=L?1.04:W?2.37:1.74;E.scale.setScalar(B),E.position.set(p.x+z,e(p,z,H)+(L?3.87:W?58+6*xe(y*2):49+4*xe(y*2)),p.y+H),E.rotation.set(0,ru(I*Ts(y),-k*xe(y)),L?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let b=u(g,m);if(!b)return;let T=ha(b.x-g,b.z-m);if(T>560)return;let{kind:v,size:S}=b,_=l(v,b.id),M=d*(v==="shark"?.34:.13);if(v==="mermaid")_.position.set(b.x,.19*xe(d*1.72),b.z),_.rotation.y=.25*xe(d*.71);else{let C=v==="shark"||v==="whale"||v==="serpent";_.scale.setScalar(S*(v==="whale"?2.17:1));let w=C?31*xe(M):0,E=C?12*Ts(M):0;_.position.set(b.x+w,(v==="shark"?-1.45:0)+S*.92*xe(d*1.14)-Math.max(0,T-410)*.35,b.z+E),_.rotation.y=C?ru(31*Ts(M),-12*xe(M)):.29*xe(d*.44)}_.userData.tick(d)}return f.sites=r,f}var{sin:ki,cos:ps,hypot:A8,PI:z2}=Math;function F2(i,t,e){function n(b){let T=new t,v=b?"#172238":"#407599",S="#e1fdff";T.part("round",v,0,0,0,1.12,1,3),T.part("round",S,0,-.41,.55,.92,.67,2.43),b||T.part("ball",v,0,-.17,2.99,.49,.29,.86),T.part("ball",v,0,0,-2.47,.59,.48,1.85),T.tri([0,.9,.55],[0,b?3:1.87,-1.14],[0,.71,-1.28],v);for(let _ of[-1,1])T.tri([0,0,-3],[_*1.74,0,-4.3],[0,0,-4.14],v),T.tri([_*.8,0,1.1],[_*2,-.65,-.67],[_*.9,-.47,-.47],v),T.part("ball",b?S:"#142336",_*.87,.16,1.77,.105,b?.27:.09,b?.53:.13);return T.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let b of[-1,1])r.tri([0,0,.45],[b*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,b*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let b of[-1,1]){for(let T=-1;T<=1;T++)l.bar("#cd361c",[b*.42,.34,T*.24],[b*1.22,0,T*.53],.094);l.part("ball","#ff7431",b*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",b*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(b){let T=new Xt,v=["#ff9930","#66edf7","#36253c"][b];for(let S of[-1,1]){let _=new t,M=[.66,.98,1.67][b];_.tri([0,0,.34],[S*M,0,.64],[S*M*.7,0,-.22],v),_.tri([0,0,.36],[S*M*.71,0,-.22],[0,0,-.62],v),_.tri([0,0,.34],[S*M,0,.64],[S*M*.92,0,.83],b===1?"#dafefe":"#372036"),_.part("ball","#272535",0,0,0,.08,.09,b===1?.81:.44),T.add(_.finish())}return T}let u=[h(0),h(1),h(2)],f=[...s,...o,c,...u];for(let b of f)i.add(b),b.visible=!1;let d,p,g,x,m;return(b,T,v,S,_,M,C)=>{for(let B of f)B.visible=!1;if(T?.type==="ridge")return;let w=A8(v-d,S-p);if((T!==g||d===void 0||w>(T?48:168))&&(m=b,d=v,p=S,g=T,x=M),!T){if(C<220)return;let B=7*Math.max(0,1-(b-m)*2,((w||0)-96)/60),U=ps(d*8e-4+p*4e-4)>.32;for(let[R,O]of o.entries()){let F=(b+d*.003+p*.005+100)%8.3-R*.107;if(F>1.28||F<0)continue;let D=23+9*F+R*.8,A=9+6*ki(R*2.3),V=9.6*F*(1.28-F)-.37-B;O.visible=V>-.64,O.position.set(d+D*ps(x)-A*ki(x),V,p+D*ki(x)+A*ps(x)),O.rotation.set(-Math.atan2(9.6*(1.28-2*F),9),z2/2-x,0,"YXZ")}for(let R=0;R<3;R++){if(R===2?!U:R<2&&U)continue;let O=s[R],F=b*(R===2?.64:1.34)+R*.49,D=34+25*ki(F*.51)+R*5,A=18*ps(F*.51)-R*7,V=ki(F)*(R===2?2.7:3.64)-B;V<-.95||(O.position.set(d+D*ps(x)-A*ki(x),V,p+D*ki(x)+A*ps(x)),O.rotation.set(-.55*ps(F),z2/2-x+Math.atan2(18*ki(F*.51),25*ps(F*.51)),0,"YXZ"),O.visible=!0)}return}let E=d-T.x,L=p-T.y;if(coastDistance(T,E,L)<36){let B=E+5*ps(b*.81),U=L+5*ki(b*.63);coastDistance(T,B,U)>2&&!quay(T,B,U)&&!T.cold&&(c.visible=!0,c.position.set(T.x+B,e(T,B,U),T.y+U));return}if(T.cold)return;let y=_>.47?2:T.wet?1:0,I=b*(y===2?1.28:.71),k=u[y],z=E+10*ki(I),H=L+7*ps(I*.71);k.position.set(T.x+z,e(T,z,H)+(y===2?11:2.5)+ki(I*2),T.y+H),k.visible=!0,k.rotation.y=Math.atan2(10*ps(I),-4.97*ki(I*.71)),k.children[0].rotation.z=.83*ki(b*(y===1?36:13)),k.children[1].rotation.z=-k.children[0].rotation.z}}function O2(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),f=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,x,m,b]=ls(t),T="#ffbd40",v="#774434",S="#384157",_=(k,z)=>n(l+k,c+z),M=(k,z,H,B,U,R,O)=>i.part("box",k,l+z,H,c+B,U,R,O),C=(k,z,H)=>i.blocks.push([l+k,c+z,H]),w=(k,z,H,B,U,R)=>i.part("cylinder",k,l+z,H,c+B,U,R,U);function E(k,z,H){w(v,k,z+5,H,.28,12),i.tri([l+k,z+11,c+H],[l+k+11,z+9,c+H+2],[l+k,z+5,c+H],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let k=e.shore-c,z=e.sign;M(v,0,1.85,k+26*z,14,1,100);for(let H=-24;H<76;H+=2){let B=k+z*H;if(r&&M(H%4?"#ba814c":"#cf9359",0,2.39,B+1*z,14,.12,1.92),H%12===0)for(let U of[-1,1])w(v,6.8*U,0,B,.73,8),r&&w("#f7d392",6.8*U,3.4,B,.81,.72)}for(let H of[-1,1]){let B=H*24,U=z*86,R=_(B,U);ai(i,t,l+B,R,c+U,-H*Math.PI/2,1.08,r,!1,"shed"),C(B,U,12);for(let O=0;O<4;O++){let F=H*(12+5*(O%2)),D=(101+5*Math.floor(O/2))*z;M("#ce8842",F,_(F,D)+1.8,D,4,4,4),M(v,F,_(F,D)+2,D,4.2,.5,4.2)}E(H*6,4,k+z*72)}return}if(e.kind==="farm"){let k=_(0,-45);if(ai(i,t,l,k,c-45,0,1.36,r,!1,"shed"),C(0,-45,17),t.alien){for(let z of[-39,39])for(let H of[-9,26])ai(i,t,l+z,_(z,H),c+H,-Math.sign(z)*Math.PI/2,.92,r,!1,"shed"),C(z,H,11);return}for(let z of[-1,1]){for(let H=0;H<5;H++){let B=z*(17+H*13);M(u?"#935933":"#ae733f",B,_(B,23)+.08,23,11,.3,96);for(let U=0;U<7;U++){let R=U*14-20,O=_(B,R);if(w(v,B,O+3,R,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",l+B,O+8,c+R,5,u?17:5,5),r&&!u)for(let F=-1;F<=1;F++)i.part("ball","#ff7531",l+B+F*2,O+7,c+R+4,.88,.88,.88)}}for(let H of[1,3])M(v,z*44,_(0,75)+H,75,68,.5,.7);for(let H=0;H<=6;H++)M(v,z*(10+H*11),_(0,75)+1.9,75,1,4,1)}return}let L=_(0,0);function W(k,z,H,B){let U=_(k,z);if(w(p,k,U+H/2-2,z,B,H+5),C(k,z,B+.7),w(g,k,U+H,z,B*1.1,3),i.part(d?"round":f?"roof":"cone",x,l+k,U+H+(d?2:B),c+z,B*1.29,B*(d?1.22:2.3),B*1.29),r)for(let R=0;R<8;R++){let O=R*Math.PI/4;i.part("box",S,l+k+Math.sin(O)*B,U+H-7,c+z+Math.cos(O)*B,1.7,6,.75,O)}E(k,U+H+B*(d?1.18:1.88),z)}let y=h?-104:-30,I=h?2.5:1.82;if(ai(i,t,l,_(0,y),c+y,0,I,r,!0),C(0,y,I*10.5),h){for(let k of[-1,1])W(k*43,y,46,11);for(let k of[-1,1]){for(let z of[-24,104]){let H=k*98;a(i,t,l+H,c+z,n,s,r),r&&o(i,l+H,c+z,n,t)}M(p,k*187,L+12,0,8,25,374),M(p,k*100,L+12,187,174,25,8),M(p,k*94,L+12,-187,188,25,8);for(let z=-180;z<=180;z+=8)if(C(k*187,z,6),C(z,-187,6),Math.abs(z)>13&&C(z,187,6),M(g,k*187,L+26,z,9,5,4),k>0)for(let H of[-187,187])M(g,z,L+26,H,4,5,9);for(let z of[-187,187])W(k*187,z,42,13);W(k*22,187,39,12)}if(r)for(let k of[-1,1]){for(let z of[4,21,23])M(g,k*105,L+z,191.1,153,z===21?.64:1.31,.94),M(g,k*191.1,L+z,0,.94,z===21?.64:1.31,362);for(let z=0;z<4;z++){let H=k*(48+z*36);M(g,H,L+10,191,4.7,26,3.5),M(x,H,L+22,191,6,1.38,4.52),M(m,H,L+16,192.95,2.76,9,.46),i.tri([l+H-1.38,L+11.5,c+193.2],[l+H,L+8.44,c+193.2],[l+H+1.38,L+11.5,c+193.2],m);for(let B of[-1,1])i.tri([l+H,L+18,c+193.4],[l+H+B,L+15,c+193.4],[l+H,L+12,c+193.4],B>0?T:b)}}M(m,0,L+24,187,33,14,10),M(T,0,L+25,192,6,7,1)}else for(let k of[-1,1])for(let z=0;z<6;z++){let H=k*26,B=z*12+6;M("#316538",H,_(H,B)+1.6,B,6,3.5,12),i.part("ball","#639642",l+H,_(H,B)+4,c+B,3,4,3)}}function t1(i,t,e,n,s,r,a){let[o,l,c,h,u]=ls(t),f=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let b of[-1,1])for(let T of[-1,1])d.push([b*24,T*24,T>0?Math.PI:0]),(!f||b===T)&&d.push([b*51,T*(22+4*r()),T>0?Math.PI:0]),!f&&r()>.28&&d.push([b*(22+4*r()),T*51,-b*Math.PI/2]);let p=t.sites.find(b=>b.x===e&&b.z===n&&["port","town"].includes(b.kind)),g=B2(t);if(p)C8(i,t,e,n,s,a,p);else if(g>.42)for(let b of[-1,1])for(let T of[-1,1]){let v=e+b*50,S=n+T*49;(g>.79||b===T)&&roadDistance(t,v,S)>16&&coastDistance(t,v,S)>30&&d.push([b*50,T*49,T>0?Math.PI:0])}let x=(t.style+Math.floor(r()*d.length))%d.length;for(let[b,[T,v,S]]of d.entries()){let _=e+T,M=n+v,C=b===x?1.05:.87+.13*r();ai(i,t,_,s(_,M),M,S,C,a,b===x),i.blocks.push([_,M,C*10.6+.6])}if(!a)return;let m=wr(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&Zd(i,t,e,n+45,s),p&&c2(i,t,e,n,s,f);for(let b of[-1,1]){let T=n+b*35,v=s(e,T);for(let _ of[-1,1]){let M=e+13*_,C=s(M,T);i.part("cylinder",l,M,C+7+m/2,T,.45,16+m,.45),i.part("ball",u,M,C+15+m,T,.9,1.41,.9),i.part("roof",c,M,C+16.5+m,T,1.72,1.5,1.72),i.blocks.push([M,T,1.25])}if(f||t.alien)continue;let S=(_,M=0)=>[e-13+_*26,v+14+m-7*_*(1-_)-M,T+.18*M];for(let _=0;_<10;_++)i.bar(l,S(_/10),S((_+1)/10),.1),i.tri(S((_+.1)/10),S((_+.9)/10),S((_+.5)/10,2.7),[h,o,u][_%3])}}function B2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function C8(i,t,e,n,s,r,a){let o=a.kind==="town",l=B2(t),c=Math.round((o?32:17)*l),h=[];for(let p of[1,-1])for(let g of[-1,1])h.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let x of[0,1])for(let m of[-1,1])for(let b of[-1,1])!o&&x===1||h.push(x?[b*24,m*g,b*-Math.PI/2]:[m*g,b*24,b>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])h.push([g*p,x*51,x>0?Math.PI:0],[x*51,g*p,-x*Math.PI/2]);let u=0,f=[0,0,0,0],d=new Map;for(let[p,g,x]of h){if(u>=c)break;let m=e+p,b=n+g;if(coastDistance(t,m,b)<32||roadDistance(t,m,b)<17||t.sites.some(M=>M!==a&&Math.hypot(m-M.x,b-M.z)<(M.kind==="capital"?294:180)))continue;let T=s(m,b);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([M,C])=>Math.abs(T-s(m+M,b+C))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+b));ai(i,t,m,T,b,x,v,r),i.blocks.push([m,b,10.6*v+.6]),u++;let S=Math.abs(p)>Math.abs(g)?p:g,_=(S===p?0:2)+(S>0?1:0);if(f[_]=Math.max(f[_],Math.abs(S)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let M=Math.abs(p)>=Math.abs(g)?0:1,C=M+","+Math.sign(p)+","+Math.sign(g),w=M?g:p;d.set(C,{axis:M,along:w,side:Math.sign(M?p:g)})}}for(let{axis:p,along:g,side:x}of d.values()){let m=(b,T)=>{let v=Math.sign(g)*b,S=x*37.5+T,_=e+(p?S:v),M=n+(p?v:S);return[_,s(_,M)+.17,M]};for(let b=5;b<Math.abs(g);b+=4){let T=m(b,-1.8),v=m(b,1.8),S=m(b+4,1.8),_=m(b+4,-1.8);i.tri(T,v,S,"#ab885f"),i.tri(T,S,_,"#ab885f")}}r&&f.forEach((p,g)=>{let x=(m,b)=>{let T=g%2?m:-m,v=e+(g<2?T:b),S=n+(g<2?b:T);return[v,s(v,S)+.14,S]};for(let m=65;m<p;m+=4){let b=x(m,-5),T=x(m,5),v=x(m+4,5),S=x(m+4,-5),_=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(b,T,v,_),i.tri(v,S,b,_)}})}function V2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=ls(t);for(let u=0;u<e.n;u++)for(let f of[-1,1]){let[d,p]=e.point(36+u*e.step,f*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ai(i,t,d,n(d,p),p,r-f*Math.PI/2,g,s,u===e.n-1&&f===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let x=36+u*e.step,m=(_,M)=>{let[C,w]=e.point(x+_,f*M);return[C,n(C,w)+.13,w]},b=m(-2,4),T=m(2,4),v=m(2,16),S=m(-2,16);if(i.tri(b,T,v,"#b79064"),i.tri(b,v,S,"#b79064"),u===0||u===e.n-1){let[_,M,C]=m(-7,8);i.part("cylinder",o,_,M+3,C,.22,6,.22),i.part("ball",h,_,M+6,C,.81,1,.81),i.part("roof",l,_,M+7,C,1,.7,1)}}}function H2(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:u,min:f}=Math,d=2*h,p=s(e,n),g="#f4b23c",x="#ffe985",m="#a05b33",b="#ffeecc",T="#233856",v="#1e8a97",[S,_,M]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[T,v,"#f97889"],C=(R,O,F)=>[e+R,p+O,n+F],w=(R,O,F,D,A,V,G,X,Y=0)=>i.part(R,O,...C(F,D,A),V,G,X,Y),E=(R,O,F)=>i.blocks.push([e+R,n+O,F]),L=(R,O)=>s(e+R,n+O)-p,W=(R,O,F,D,A,V=A,G=A)=>w(a?"round":"ball",R,O,F,D,A,V,G),y=(R,O,F,D=3)=>w("cylinder",R,0,O,0,F,D,F),I=(R,O,F,D,A,V,G,X=0)=>w("box",R,O,F,D,A,V,G,X),k=(R,O,F,D)=>i.bar(R,C(...O),C(...F),D),z=(R,O,F,D)=>i.tri(C(...O),C(...F),C(...D),R);function H(R,O,F,D,A){let V=f(L(O,F)-6,D-3);w("cliff",R,O,(D+V)/2,F,A,D-V,A),E(O,F,A+.9)}function B(R,O,F,D,A=0,V=0,G=0,X=d){let Y=a?32:12,$=a?6:3;function P(N,Q){let K=G+(X-G)*N/Y,q=d*Q/$,tt=F+D*c(q),lt=c(K)*tt,ot=l(K)*tt,J=l(q)*D,st=ot*c(V)-J*l(V),rt=ot*l(V)+J*c(V);return[lt*c(A)-rt*l(A),O+st,lt*l(A)+rt*c(A)]}for(let N=0;N<Y;N++)for(let Q=0;Q<$;Q++){let K=P(N,Q),q=P(N+1,Q+1);z(R,K,P(N,Q+1),q),z(R,K,q,P(N+1,Q))}}function U(R,O,F,D,A,V,G){z(V,R,O,A),z(V,O,D,A),z(G,R,A,F),z(G,A,D,F)}switch(o){case"orrery":{H(S,0,0,25,19),y(g,24,20),y(v,29,14,7),W(x,0,82,0,18);for(let R=0;R<3;R++){let O=30+11*R,F=.5*R+.07*t.style,D=R===1?-.8:.39+R*.42;if(B(R===1?_:g,82,O,1.8,F,D),W(R===2?M:_,O*c(F),82,O*l(F),5+R),a){W(b,-O*c(F),82,-O*l(F),3);for(let A=0;A<12;A++){let V=A*d/12;w("ball",R===0?x:g,c(V)*O*c(F)-l(V)*O*l(D)*l(F),82+l(V)*O*c(D),c(V)*O*l(F)+l(V)*O*l(D)*c(F),2,2,2)}}}if(a)for(let R=0;R<8;R++){let O=c(R*h/4)*46,F=l(R*h/4)*46;H(S,O,F,18,4),w("cone",g,O,24,F,5,14,5),W(x,O,32,F,1.8)}break}case"fossil":{for(let R=0;R<8;R++){let O=-49+13*R,F=l(R*.65)*7,D=.68+.44*l(R*.45),A=L(F,O);W(b,F,A+36*D,O,5*D,5*D,10);for(let V of[-1,1]){let G=F+22*V*D,X=L(G,O);E(G,O,3.1);let Y=[G,X-3,O],$=[F+V*28*D,A+21*D,O],P=[F,A+36*D,O];a?(k("#e9cd9d",Y,$,2.65*D),k(b,$,P,3.3*D),w("ball",b,...$,4*D,4*D,4*D),w("cone",b,F+4*V,A+42*D,O,3,15*D,3)):(z(b,Y,$,[G-5*V,A+19*D,O+3]),z(b,$,P,[G-5*V,A+19*D,O+3]))}}W(b,-5,25,52,20,19,17),W("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let R of[-1,1])if(W(T,-5+R*10,26,64,6,7,6),k(b,[-5+11*R,35,49],[-5+19*R,62,29],4.5),a)for(let O=0;O<5;O++)w("cone",b,-5+9*R,10,52+O*4,2,9,2);break}case"falls":{let R=["#445c74","#617f83","#526573"];for(let O=-3;O<=3;O++){let F=O*17,D=-30+O*O*3,A=108-O*O*8+l(O*4)*10;if(H(R[(O+3)%3],F,D,A,19),w("cliff","#69af47",F,A,D,16,5,15),a)for(let V=0;V<7;V++){let G=V*d/7,X=F+12*c(G),Y=D+12*l(G);w("ball",V%2?"#408146":"#91c940",X,A+3,Y,6,6,6),O&&k("#377c4a",[X,A,Y],[X+2,A-23*r(),Y+5],1)}}for(let[O,F,D]of[[109,-14,8],[69,-1,15],[34,10,20]]){let A=O>90?68:O>40?33:2;if(A>2&&(I("#416273",0,A/2,F-4,D*2+11,A,28),E(0,F,15)),I("#4bbad8",0,(O+A)/2,F,D*2,O-A,6),a)for(let V=-5;V<=5;V++){let G=V*D*.2;I(V%2?"#85ecfa":"#b9fbff",G,(O+A)/2,F+3.2,.5+r(),O-A,.8),w("ball","#e4ffff",G,A+1,F+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let R of[-1,1])if(H(S,18*R,0,28,11),k(g,[R*18,21,0],[R*48,81,0],6),k(x,[R*48,81,0],[R*30,108,0],5),W(_,R*30,108,0,8),a)for(let O=1;O<7;O++){let F=35+O*7,D=R*(25+O*3.5);U([D,F,0],[D+10*R,F+14,1],[D+7*R,F,0],[D+18*R,F+20,0],[D+9*R,F+6,3],b,M)}if(I(m,0,86,0,88,5,6),I(g,0,22,0,47,10,11),a)for(let R=-8;R<=8;R++){let O=R*4;k(x,[O,22+u(0,Math.abs(O)-17)*2,0],[O,89,0],.44),w("ball",_,O,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let R=o==="icegate",O=R?"#70bfdc":"#cea279",F=R?"#d5ffff":"#f9dca1";B(O,40,39,7,0,0,0,h),B(F,40,45,2,0,0,0,h);for(let D of[-1,1])if(H(O,39*D,0,43,10),I(F,39*D,40,0,22,5,23),H(O,58*D,-14,60,8),w("cone",F,58*D,77,-14,9,35,9),a)for(let A=0;A<7;A++){let V=D*(24+A*5),G=15+A*3,X=L(V,G)+8+r()*37;H(O,V,G,X,4),w(R?"cone":"box",F,V,X+2,G,7,R?25:5,7),R||w("ball","#699755",V,X+6,G,5,2,5)}if(R){B("#affaff",49,16,1.6);for(let D=0;D<6;D++)k(b,[0,49,0],[c(D*h/3)*19,49+l(D*h/3)*19,0],1.4)}else if(W(x,0,80,0,10),B(g,80,15,2),a)for(let D=0;D<11;D++){let A=D*h/10;k(g,[c(A)*16,80+l(A)*16,0],[c(A)*28,80+l(A)*28,0],1.6)}break}case"orchid":case"lotus":{let R=o==="orchid",O=R?88:24;H("#317953",0,0,O,R?7:13);for(let F=0;F<18;F++){let D=F*2.4,A=F%3,V=63-A*15,G=O-16+A*9,X=(Y,$,P)=>[Y*c(D+P),$,Y*l(D+P)];if(U([0,G,0],X(V*.66,G+10,-.48),X(V*.66,G+10,.48),X(V,G+18+A*11,0),X(V*.64,G+3,0),A===0?"#429b69":M,A===0?"#207052":A===1?"#d24b86":b),a&&A!==0){let Y=X(12+r()*9,O+20+r()*14,0);k(g,[0,O,0],Y,.82),W(x,...Y,2.6)}if(R&&A===0){let Y=X(45,G+10,0),$=X(45,G-23,0);k("#68a558",Y,$,.9),W(_,...$,4,8,4)}}W(g,0,O+5,0,15,12,15),W(x,0,O+23,0,9,14,9);break}case"windmill":{H(b,0,0,72,21),y(S,71,21),w("cone",_,0,84,0,22,28,22),y(g,46,23,4),W(g,0,99,0,3),W(m,0,62,22,6);let R=i.rotor=new i.constructor;for(let O=0;O<4;O++){let F=O*h/2+.4+t.style*.22,D=(A,V)=>[A*c(F)-V*l(F),A*l(F)+V*c(F),0];R.bar(m,D(1,0),D(52,0),1.6);for(let A=0;A<6;A++){let V=10+7*A,G=A===4?M:b;R.tri(D(V,0),D(V+7,0),D(V,12),G),R.tri(D(V+7,0),D(V+7,12),D(V,12),G),a&&R.bar(g,D(V,0),D(V,12),.4)}}if(a)for(let O=0;O<16;O++){let F=O*h/8;I(S,l(F)*18,56,c(F)*18,4,7,1,F),I(x,l(F)*18.6,56,c(F)*18.6,2,5,1,F),w("cylinder",m,l(F)*22,49,c(F)*22,.52,6,.52)}break}case"forge":{H("#582c3a",0,0,32,28),y("#fa5825",32,29),I(T,0,42,0,61,18,29),I("#713944",0,51,0,65,3,32);for(let R of[-1,1])z(T,[30*R,35,15],[30*R,52,15],[54*R,52,0]),z(T,[30*R,35,-15],[30*R,52,-15],[54*R,52,0]),z("#fb8447",[30*R,52,15],[30*R,52,-15],[54*R,52,0]),H("#532b3e",R*43,-22,68,11),w("cone","#ff6c24",43*R,83,-22,8,38,8);if(I("#441c36",0,71,0,26,28,27),I(g,0,72,0,28,9,29),k(m,[0,77,0],[45,119,0],5),W(g,45,119,0,7),a)for(let R=0;R<42;R++){let O=r()*d,F=23+r()*32;w("ball",R%2?x:"#ff6827",c(O)*F,30+r()*47,l(O)*F,1.5,2.4,1.5)}break}case"nautilus":{H("#ed8564",0,0,27,21);let R=a?56:19;for(let O=0;O<R;O++){let F=O/R,D=-F*2.22*d,A=6+42*F*F,V=6+19*F,G=c(D)*A,X=54+l(D)*A;W(O%2?b:M,G,X,0,V,V,V*1.19),a&&O%4===0&&k(g,[G,X,0],[G+c(D)*V*1.4,X+l(D)*V*1.4,0],2)}if(W("#dcffff",0,54,14,10),a)for(let O=0;O<14;O++){let F=O*d/14,D=c(F)*43,A=l(F)*31;W(O%2?_:"#ffa080",D,L(D,A)+1,A,6,6+r()*11,5)}break}case"kites":{for(let R=-1;R<=1;R++){let O=R*19,F=R*33,D=115-R*R*37+R*7,A=R===0?M:R===1?_:v;H(m,O-21,F,D,2.6),W(g,O-21,D,F,4),W(A,O+9,D-8,F,24,11,10);for(let V of[-1,1])if(z(A,[O+20,D-8,F],[O+49,D-8+V*18,F],[O+39,D-8,F+3]),z(g,[O+6,D-8,F+V*7],[O+18,D-11,F+V*6],[O+24,D-16,F+V*18]),W(b,O-4,D-6,F+V*8,4),W(T,O-5,D-6,F+V*10,2.5),a)for(let G=0;G<5;G++)k(G%2?b:g,[O+7+G*4,D-2,F+V*6],[O+4+G*4,D-9,F+V*9],1);a&&k(g,[O-21,D,F],[O-14,D-8,F],.7)}break}case"hourglass":{H(S,0,0,12,33),y(g,13,36),y(S,100,36,7),y(g,96,36);let R=a?30:10;for(let O=0;O<R;O++){let F=O*d/R,D=(O+1)*d/R;z(O%2?"#ffbe53":x,[0,51,0],[c(F)*26,94,l(F)*26],[c(D)*26,94,l(D)*26]),a&&w("ball",g,c(F)*32,104,l(F)*32,2,4,2)}w("cone",g,0,27,0,27,30,27),k(x,[0,37,0],[0,56,0],1.5);for(let O=0;O<6;O++){let F=O*d/6;k(m,[c(F)*31,12,l(F)*31],[c(F)*31,102,l(F)*31],3.5),W(_,c(F)*31,108,l(F)*31,5)}w("cone",S,0,110,0,25,15,25),W(x,0,120,0,5);break}case"moth":{H(S,0,0,44,9),W(T,0,62,0,7,29,7),W(g,0,87,0,9);for(let R of[-1,1]){k(g,[0,85,0],[R*16,109,0],1.3),W(x,R*16,109,0,3);for(let O of[-1,1]){let F=(A,V,G)=>[R*A,66+O*V,G],D=51+17*O;if(U(F(0,0,0),F(25,55,-5),F(D,6,-7),F(D,49,-15),F(D*.66,20,9),S,_),U(F(8,5,2),F(27,43,1),F(D-8,10,0),F(D-3,41,-10),F(D*.66,20,11),M,g),W(S,...F(D*.66,20,12),9,10,4),W(_,...F(D*.66,20,15),6,7,3),a)for(let A=0;A<6;A++)w("ball",x,...F(D*A/8,7*A,-1),2,2,2)}}break}}}var{sin:Rt,cos:Vt,sqrt:du,hypot:As,atan2:f9,pow:G2,abs:ee,max:cn,min:Ti,PI:Qn}=Math,Vn=2*Qn,Pr=(...i)=>new at(...i),Es=i=>new St(i),R8={box:new Gr,ball:new mr(1,0),round:new mr(1,1),cylinder:new Vi(1,1,1,10),cone:new Na(1,1,9),roof:new Na(1,1,4,1,!1,Qn/4),cliff:new Vi(.79,1,1,8)},xa=new Os({vertexColors:!0,flatShading:!0,side:en}),da=xa.clone();da.flatShading=!1;var ga={value:0},pa={value:Pr(0,-1e4,0)},Rr=xa.clone(),rc={value:Pr()};Rr.onBeforeCompile=i=>{i.uniforms.guard=pa,i.uniforms.focus=rc,i.uniforms.brushMap=va,i.uniforms.clock=ga,i.vertexShader=`varying vec3 surface;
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
 `)};function P8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,u=r*c/256,f=Math.floor(h),d=Math.floor(u),p=(T,v)=>n[(T+c)%c+(v+c)%c*256+l*64],g=h-f,x=u-d,m=g*g*(3-2*g),b=x*x*(3-2*x);t[o+l]=255*((1-b)*((1-m)*p(f,d)+m*p(f+1,d))+b*((1-m)*p(f,d+1)+m*p(f+1,d+1)))}}let s=new Xr(t,256,256);return s.magFilter=gi,s.minFilter=Ri,s.wrapS=s.wrapT=Oi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var va=P8(),pu=xa.clone();pu.onBeforeCompile=i=>{Rr.onBeforeCompile(i),i.uniforms.grain=va,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var mu=new Xr(new Uint8Array(4),1,1);mu.needsUpdate=!0;da.onBeforeCompile=function(i){i.uniforms.grain=va,i.uniforms.routes={value:this.userData.routes||mu},i.uniforms.cell={value:this.userData.cell||new ne},i.uniforms.clock=ga,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var ma=ae?w2({watch:pa,focus:rc,wind:ga,grain:va,blankRoad:mu}):null;ae&&(Rr.onBeforeCompile=ma.built(),pu.onBeforeCompile=ma.cliffs,da.onBeforeCompile=ma.land);var Cn=new hn,I8=Pr(0,1,0),e1=Pr(),au=new Map;function _n(i){return i.isColor?i:(au.has(i)||au.set(i,Es(i)),au.get(i))}var Kn=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),ae&&this.m.push(s.mat??n2(s))}tri(t,e,n,s){let r=_n(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=R8[t],u=h.index,f=h.attributes.position,d=_n(e);Cn.position.set(n,s,r),Cn.scale.set(a,o,l),typeof c=="number"?Cn.rotation.set(0,c,0):Cn.quaternion.copy(c),Cn.updateMatrix();let p=u?u.count:f.count;for(let g=0;g<p;g++)e1.fromBufferAttribute(f,u?u.getX(g):g).applyMatrix4(Cn.matrix),this.push(e1.x,e1.y,e1.z,d)}bar(t,e,n,s){let r=Pr(...n).sub(Pr(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(I8,r.normalize()))}finish(t=xa){let e=new Ce;e.setAttribute("position",new $t(this.p,3)),e.setAttribute("color",new $t(this.c,3)),ae&&e.setAttribute("mat",new $t(this.m,1)),this.sprays&&(e.setAttribute("uv",new Ke(b2(this),2)),t=eu(t)),e.computeVertexNormals();let n=new ce(e,t);return n.castShadow=n.receiveShadow=!0,n}},hu=class extends Os{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},j2=new hu({vertexColors:!0,side:en}),Si=class extends Kn{static paintedPeople=!ae;static realPeople=ae;finish(t=j2){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=h=>Math.imul(Math.round(s[h]*5e3),73856093)^Math.imul(Math.round(s[h+1]*5e3),19349663)^Math.imul(Math.round(s[h+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,c=r.slice();for(let h=0;h<s.length;h+=3){let u=a(h);o[h/3]=l.get(u)??-1,l.set(u,h)}for(let h=0;h<r.length;h+=3){let u=0,f=0,d=0;for(let g=l.get(a(h));g>=0;g=o[g/3])ee(s[h]-s[g])+ee(s[h+1]-s[g+1])+ee(s[h+2]-s[g+2])>5e-4||c[h]*c[g]+c[h+1]*c[g+1]+c[h+2]*c[g+2]<.54||(u+=c[g],f+=c[g+1],d+=c[g+2]);let p=1/(du(u*u+f*f+d*d)||1);r[h]=u*p,r[h+1]=f*p,r[h+2]=d*p}return e}},le=i=>(i=cn(0,Ti(1,i)),i*i*(3-2*i)),n1=384,Ji=12;function cu(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=Rt(1.4*s+Rt(r*1.7))*Vt(r-.7*Rt(s)),o=Rt(s*.47+r*.51)+Vt(r*.68-s*.22)+a*.7,l=Rt(.014*t+n)*Vt(e*.012)+.5*Vt(t*.022-e*.018),c=Rt(.008*t+.003*e+n)+Rt(e*.009+n),h=le((o+.3)*.49),u=le((As(t,e)-120)/410),f;switch(i.relief){case"grassland":f=27+20*Rt(s*.69)+14*Vt(r*.98)+9*a;break;case"estuary":f=8+11*h+4*c;break;case"badlands":f=164*le((o-.3)*2.2)+57*le((o-1.1)*3)+34*a;break;case"glacier":f=64*h+93*le((ee(Rt(s*.54+r*.26))-.5)*3);break;case"ravine":f=142*le(ee(Rt(.55*s+.25*Rt(r)))*1.5)+26*a;break;case"kopjes":f=21*h+144*le((o-1.32)*2.7);break;case"cordillera":f=64*h+45*(le(o+1.2)+le(o+.2)+le(o-.8))+86*ee(c);break;case"limestone":f=90*h+40*le((c-.4)*1.7);break;case"alpine":f=(i.type==="ridge"?640:360)*h*h+68*ee(c);break;case"karst":f=240*le((o-.94)*1.9)+60*h+46*a;break;case"table":f=125*le((o+.58)*2.1)+98*le((o-1.12)*1.6);break;case"crater":f=260*G2(cn(0,1-ee(As(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":f=43*(le(o*2+2.3)+le(o*2+.3)+le(o*2-1.7))+21*a;break;case"lagoon":f=30*h+80*le(o-1.12);break;case"dunes":f=31*(1+Rt(r*2.8+Rt(2*s)))+86*h;break;default:f=130*h+42*a}let d=qi(i,t,e),p=ee(Rt(s*1.63+a+.4*c));return f+=d.dark*(58*p*p-17+14*l)+d.red*92*G2(p,6)+d.magic*(32+29*a+18*c),i.alien&&(f*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+cn(0,f+12)*u+5*l+(i.type==="sky"?i.alien?190:305:0)}function gu(i,t,e,n){if(n<0)return cn(-6,n*.16);let s=Ti(i.type==="sky"?535:305,Ti(i.w,i.h)*.59),r=cu(i,t,e),a=0,o=0;for(let c of i.districts){if(ee(c.x-t)>324||ee(c.z-e)>324)continue;if(c.kind==="ward"){let f=t-c.x,d=e-c.z,p=Math.max(Math.abs(f*c.dz-d*c.dx),Math.abs(f*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=cu(i,c.x,c.z);let g=le((145-p)/86);a*=le((p-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?cn(ee(c.x-t),ee(c.z-e)):As(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Ti(5,n*.1)+r*le((h-130)/194)*le((n-42)/305);r*=le((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=cu(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(le((e-c.z-32)/10)-le((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let f=ee(t-c.x),d=ee(e-c.z),p=c.kind==="center",g=Ti(i.w,i.h)<900,x=p?cn(f-(i.type==="canal"?185:160),d-191):c.kind==="farm"?cn(f,d)-96:cn(cn(f,d)-(g?76:150),Ti(f,d)-73),m=le(1-x/(g?44:87))*le((n-8)/62);m>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let f=cn(ee(t-c.x)-73,ee(e-c.z-54)-127),d=le(1-f/92)*le((n-8)/94);d>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+u-r)*le((324-h)/(c.kind==="capital"?110:155))}let l=r*le((n-42)/s);return Ti(5,n*.126)+l+(o-l)*a}function Rn(i,t,e,n){let s=Math.floor(t/Ji)*Ji,r=Math.floor(e/Ji)*Ji,a=(t-s)/Ji,o=(e-r)/Ji,l=(f,d)=>gu(i,f,d,coastDistance(i,f,d)),c=l(s,r),h=l(s+Ji,r+Ji),u=a>o?l(s+Ji,r):l(s,r+Ji);return n&&(n[0]=(a>o?u-c:h-u)/Ji,n[1]=(a>o?h-u:u-c)/Ji),cn(.08,c*(1-cn(a,o))+h*Ti(a,o)+ee(a-o)*u)}function ua(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Rn(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of L8)s!==i&&ee(t-s.x)<1.25*s.w&&ee(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=cn(n,Rn(s,t-s.x,e-s.y)));return n}var L8=worlds.filter(i=>i.type==="ridge"),D8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function U8(i,t,e,n){let s=n?32:8,r=s+1,a=n1/s,o=t*n1,l=e*n1,c=[],h=[],u=[],f=[],[d,p,g]=D8[i.biome].map(_n),x=_n(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new St,b=-10;for(let _=0;_<=s;_++)for(let M=0;M<=s;M++){let C=o+M*a,w=l+_*a,E=coastDistance(i,C,w),L=gu(i,C,w,E);b=cn(b,L);let W=.5+.27*Rt(C*.013+i.id)*Vt(w*.011)+.19*Rt(C*.024-w*.018);m.copy(d).lerp(p,W).lerp(g,le((L-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(_n("#e8faff"),le((L-322)/84));let y=qi(i,C,w);if(m.lerp(y.stone,y.power*(.24+.23*W)).multiplyScalar(1-.67*y.dark),y.red>.01&&m.lerp(y.glow,.3*y.red*le((Rt(C*.031+Rt(.019*w)+w*.023)-.88)*9)),m.lerp(x,1-le((E-32)/41)),c.push(C,L,w),h.push(m.r,m.g,m.b),u.push(E,i.paving+(ae?s1(i)?8:xu(i)?16:0:0)),M&&_){let I=M+_*r;f.push(I-r-1,I-1,I,I,I-r,I-r-1)}}if(b<=0)return null;for(let _=0;_<s;_++)for(let[M,C]of[[_,1],[_*r,r],[s*r+_,1],[_*r+s,r]]){let w=c.length/3;for(let E of[M,M+C])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),h.push(...h.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);f.push(M,M+C,w,w,w+1,M+C)}let T=new Ce;for(let[_,M,C]of[["position",c,3],["color",h,3],["uv",u,2]])T.setAttribute(_,new $t(M,C));T.setIndex(f),T.computeVertexNormals();let v=da;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let _=document.createElement("canvas");_.width=_.height=n?384:96;let M=_.getContext("2d");M.scale(_.width/384,_.width/384),M.translate(-o,-l),M.lineWidth=11,M.strokeStyle="white",drawRoutes(M,i),v=da.clone(),v.onBeforeCompile=da.onBeforeCompile;let C=new Li(_);C.flipY=!1,v.userData={routes:C,cell:new ne(o,l)}}let S=new ce(T,v);return S.receiveShadow=n,S}function k8(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;if(ae)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);else{oa(i,_n,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let l=0;l<10;l++)r();return}for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,u=(l%2?1:3.6)*s,f=[a+Vt(c)*h*.54,o+u,n+Rt(c)*h*.54],d=[a+Vt(c)*h,o+u-3.8*s,n+Rt(c)*h];for(let p of[-1,1]){let g=[f[0]-Rt(c)*p*1.7*s,f[1]-1.3*s,f[2]+Vt(c)*p*1.7*s],x=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],f,g,x),i.tri(g,f,d,x);for(let m=1;m<8;m++){let b=m/8,T=p*s*(1.2+1.45*Rt(b*Qn)),v=(S,_,M)=>[a+Vt(c)*S*h-Rt(c)*_,o+u*Rt(S*Qn)-M*s+S*(u-3.8*s),n+Rt(c)*S*h+Vt(c)*_];i.tri(v(b-.09,0,0),v(b+.09,0,0),v(b+.16,T,2+Rt(m)*.5),x)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+Vt(l*2)*s,o-s,n+Rt(l*2)*s,s,s,s)}function lu(i,t,e,n,s,r){let[a,,o,l]=ls(t);i.blocks.push([e,s,7*r+1]);let c=(h,u,f,d,p,g,x,m)=>i.part(h,u,e+f*r,n+d*r,s+p*r,g*r,x*r,m*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<Vn;h+=Qn/4)c("cylinder","#283549",4*Vt(h),39,4*Rt(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function N8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":lu(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Vn;c+=Qn/4)i.bar("#51cfee",[e+Vt(c)*o,l+11,s+Rt(c)*o],[e+Vt(c)*(o+6),l-2,s+Rt(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Vn;l+=Qn/16){let c=e+Rt(l+.1)*o,h=s+Vt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=Qn/8;a<Vn;a+=Qn/4){let o=e+Rt(a)*51,l=s+Vt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}lu(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*Vn/36+.039*Rt(c+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Vt(h*7)+.076*Rt(h*5+o*.61));l.push([e+Rt(h)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Vt(h)*u])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],u=a[o-1][c],f=a[o][c],d=a[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,u,d,p),o<6&&i.tri(u,f,d,p),o<5&&l%9===3){let g=(x,m,b)=>[x[0]+(m[0]-x[0])*b,x[1]+.85,x[2]+(m[2]-x[2])*b];i.bar("#fc531f",g(h,u,.5),g(d,f,.5),.92),i.bar("#ffb938",g(h,u,.5),g(d,f,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+Rt(o)*7,8+o,10+o,9+o);break}case"pine":lu(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?Vt(o*2)*48:0),c=s+(o?Rt(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&ai(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(a?"aspen":l?"blossom":o?"pine":"oak"),a?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],f=(m,b,T,v,S)=>ae?(i.photo??=[]).push([u[0],...m,[b/25,T/19,v/25],S,u[1]]):X8(i,h,...m,b,T,v,S,!0,l),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let b=m*2.4+t.id,T=Vt(b),v=Rt(b),S=o?35-m*2:32+6*Rt(m*7),_=a?48+Rt(m)*15:o?44+m*6:55+m*3,M=[e+T*13,n+6,s+v*13],C=[e+T*S*.64,n+_-15,s+v*S*.64],w=[e+T*S,n+_,s+v*S];if(i.bar(c,[e,n+19,s],M,4),i.bar(c,M,[e+T*30,n-6,s+v*30],2.5),i.bar(c,m<4?p:g,C,3.7),i.bar(c,C,w,2.4),f(w,25,o?10:16,23,b),a||!o&&m%2===0){let E=[w[0]+v*9,w[1]-22-m,w[2]-T*9];i.bar(c,w,E,.44),i.part("round",a?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let x=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,x,4),f(x,o?15:32,19,28,t.id);break}default:ai(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function z8(i,t,e,n,s,r,a){if(ae){for(let o=0;o<253;o++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(Rt(t*3.1+n))),t*1.7+n]);return}oa(i,_n,"sakura",0,a,[t,e,n],s*.88,Math.floor(100*r()));for(let o=1;o<253;o++)r()}function F8(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function O8(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function uu(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function Y2(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+Vt(l)*4*s,h=n+Rt(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function W2(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Vt(a),e+16.6*s,n+5*s*Rt(a),1.2*s,s,1.2*s)}function B8(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ai(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):O8(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])F8(i,l,Rn(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,u=8*Rt(.04*h)+l*(10+r()*3),f=Rn(t,u,h);i.part("box","#654353",u,f+2,h,.75,6,.75),i.part("box","#ffad46",u,f+5,h,1.7,2,1.7),i.part("roof","#224055",u,f+6.6,h,2.1,1.4,2.1),c%3===0&&z8(i,u+17*l,f,h,1.12,r,!0)}}else if(o==="sky"){ai(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Vn/16,h=e+Vt(c)*29,u=s+Rt(c)*29,f=l%4?24:37;i.part("cylinder","#fff1cb",h,n+f/2-4,u,2.6,f+8,2.6),i.part("cylinder","#d79842",h,n+f,u,3.4,3,3.4),i.part("cone","#158b9b",h,n+f+8,u,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){W2(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)W2(i,e+Vt(l)*40,n,s+Rt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Vn/8,h=e+Vt(c)*32,u=s+Rt(c)*32;Y2(i,h,n,u,2.1,r),i.part("cylinder","#e6c087",h,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+Rt(l*2.4)*l*4,h=s+Vt(l*2.4)*l*4,u=100-l*6;uu(i,c,n-3,h,u,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,u*.18])}else return!1;return!0}var Ir=xa.clone();Ir.onBeforeCompile=i=>{i.uniforms.breeze=ga,i.uniforms.washMap=va,i.uniforms.guard=pa,i.uniforms.focus=rc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};ae&&(Ir.onBeforeCompile=ma.greens());var Cr=Ir.clone();ae&&(Cr.onBeforeCompile=ma.greens(!0),Cr.customProgramCacheKey=()=>"photo-sprigs",Cr.map=C2,Cr.alphaTest=.42);var s1=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",xu=i=>!s1(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),sc=ae?Cr.clone():null;ae&&(sc.alphaTest=0,sc.onBeforeCompile=Cr.onBeforeCompile,sc.customProgramCacheKey=()=>"solid-plant");var V8=[.62,.58,.2],H8=[.36,.6,.56];function G8(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return ql("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return ql(i,s,e,t);if(i==="sakura")return ci("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return ci("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return ci("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return ci("spread",s,e,{size:.92,tint:V8,dye:!0,flat:.36});if(i==="marsh")return ci("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return ci("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return ci("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return ci(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function Z2(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;Ar.has(a)||Ar.set(a,s==="coconut"?ql("palm",34,e):s==="rush"?Ql(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?Ql(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?R2(s.slice(6),e,r[0][6]):ci(s,21,e,{tint:"#fff2f5"}));let o=new ka(Ar.get(a),s==="coconut"?sc:Cr,r.length);r.forEach(([,l,c,h,u,f],d)=>{Cn.position.set(l,c,h),Cn.rotation.set(0,f,0),Array.isArray(u)?Cn.scale.set(...u):Cn.scale.setScalar(u),Cn.updateMatrix(),o.setMatrixAt(d,Cn.matrix)}),o.instanceColor=new qr(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function W8(i,t){let e=s1(i),n=xu(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return Ql(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var Ar=new Map;function X8(i,t,e,n,s,r,a,o,l,c,h=!1){oa(i,_n,h?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(l*51),t,!0)}function q8(i,t,e,n,s=0){let r=new Kn,a=i==="spore",o=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let l=i==="tundra";for(let c=0;c<4;c++){let h=(l?4:18)*(1-c*.19);r.part("cliff",l?"#71b4db":"#b74629",c*2,h*.39,Rt(c)*3,3,h,3,c),r.part("cliff",l?"#effbff":"#f78d51",c*2,h*.89,Rt(c)*3,2.56,h*.18,2.6,c)}}else if(i==="prairie")for(let l=0;l<9;l++){let c=Vt(l*2.4)*2,h=Rt(l*2.4)*2,u=1+e()*3;r.tri([c-.25,-1,h],[c+.25,-1,h+.3],[c+1,u,h],"#bb8c29"),r.part("ball","#ffda78",c+1,u,h,.25,.96,.29)}else if(o){let l=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",l,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Vt(c)*5,1,Rt(c)*5,2,4*e(),3)}else if(i==="crystal"){if(uu(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let l=0;l<5;l++)uu(r,Vt(l)*4,-2,Rt(l)*4,7+e()*9,l%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let l of[-1,1])r.bar("#379851",[0,4+l,0],[4*l,6+l,0],1),r.bar("#61b356",[4*l,6+l,0],[4*l,11+l,0],1),r.part("round","#fd5866",4*l,11+l,0,1.1,.92,1.25)}else if(i==="coral"&&n)Y2(r,0,0,0,1.5,e);else if(a){let l=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",l,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let h=c*2.4,u=2+e()*5;r.part("ball","#ffedc3",Vt(h)*u,14+4.85*du(1-u*u/64),Rt(h)*u,1,.45,1)}}}else oa(r,_n,i,t,n,[0,0,0],1,s);return r.finish(Ir).geometry}function j8(i,t){let e=new Kn,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,u,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,u=1.32-t()*.64,f=Rt(c);for(let d=0;d<5;d++){let p=d*Vn/5;e.tri([h,u,f],[h+Vt(p)*.48,u+.35,f+Rt(p)*.48],[h+Vt(p+1)*.5,u+.22,f+Rt(p+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,u+.12,f],[h+.17,u+.12,f+.08],[h,u+.37,f+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,u=t()*Vn,f=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,f,f*.61,f*.81,u);else{let d=Vt(u)*f,p=Rt(u)*f,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-p],[c+p*.5,.12,h-d*.5],[c+d,.06,h+p],g),e.tri([c-d,.06,h-p],[c-p*.5,.07,h+d*.5],[c+d,.06,h+p],g)}}return e.finish(Ir).geometry}function Y8(i,t){let e=new Kn;return oa(e,_n,i,0,t),e.finish(Ir).geometry}function X2(i,t,e,n){let s=n===3,r=s?48:144,a=ae&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],h=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),f=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let _=0;_<f;_++){let M=(t+l())*r,C=(e+l())*r,w=.65+l()*.86,E=l()*Vn,L=Rt(M*.015+i.id)*Vt(C*.012)+.41*Rt(C*.027+M*.023);if(L<-.53||coastDistance(i,M,C)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&ee(M)>26&&ee(M)<171&&ee(C)<181||roadDistance(i,M,C)<(s?5.5:15)||i.districts.some(z=>{let H=M-z.x,B=C-z.z;if(z.kind==="ward")return ee(H*z.dz-B*z.dx)<40&&ee(H*z.dx+B*z.dz)<z.end/2+23;if(!s&&z.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&ee(M)<183&&ee(C)<189)return!0;if(z.kind==="capital")return ee(H)<212&&ee(B)<212||ee(H)<46&&B>0&&B<320;if(z.kind==="town"||z.kind==="port"){let U=z.kind==="town"?148:122;if(ee(H)<U&&ee(B)<70||ee(B)<U&&ee(H)<70)return!0}return["port","manor","farm"].includes(z.kind)?ee(H)<94&&ee(B)<106:s?z.kind==="town"&&ee(H)<69&&ee(B)<69:H*H+B*B<(z.kind==="town"?100:120)**2||ee(H)<34&&B>0&&B<211}))continue;let y=n===0?gu(i,M,C,coastDistance(i,M,C)):Rn(i,M,C,a);Cn.position.set(M,y,C),Cn.rotation.set(0,E,0);let I=w*(s?.91:1.02+.42*L);Cn.scale.set(I,I*(s?1:1.1+.25*Rt(M)),I);let k=qi(i,M,C);if(h.push(k.dark,k.magic,k.play),Cn.scale.y*=1+.32*k.magic+.29*k.dark,Cn.updateMatrix(),a){let z=Cn.matrix.elements;z[1]=z[0]*a[0]+z[2]*a[1],z[9]=z[8]*a[0]+z[10]*a[1]}c.push(...Cn.matrix.elements)}if(!c.length)return null;let d=qi(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",x=ae&&s1(i),m=ae&&xu(i),b=ae||s||p||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,T=a?i.biome+":"+i.style+":under"+o+":"+x+":"+m:p?g+n+(x?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+b+(x?"ice":m?"dry":"");if(ae&&!Ar.has(T)){let _=n===2,M=p&&x&&g!=="thorn"?ci("pine",61,_,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?ci("bare",91,_,{size:.95}):g==="candy"?ci("blossom",37,_,{size:1.05}):m?ci("spread",53,_,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):ci("ash",53,_,{size:.95,tint:H8,dye:!0}):s?W8(i,o):G8(i.biome,i.style,_,x);M&&Ar.set(T,M)}Ar.has(T)||Ar.set(T,p?Y8(g,n===2):s?j8(i,rand(571)):q8(i.biome,i.style,rand(159+i.style),n===2,b));let v=Ar.get(T),S=new ka(v,v.userData.solidPlant?sc:v.userData.photo?Cr:v.attributes.uv?eu(Ir):Ir,c.length/16);return S.instanceMatrix.array.set(c),S.instanceColor=new qr(new Float32Array(h),3),S.castShadow=n===2,S.receiveShadow=n>=2,S}function Z8(i){let t=[],e=new Kn,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let u=h*2.4+i.id*.37,f=.21+n()*.61,d=Vt(u)*i.w*f,p=Rt(u)*i.h*f;h||(d=-Ti(451,i.w*.23),p=-Ti(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(L=>As(d-L.x,p-L.z)<450)||roadDistance(i,d,p)<360)continue;let x=Ti(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],b=s||i.biome==="tundra"||m==="horn"&&x>470&&i.relief==="cordillera",T=Ti(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(L=>(As(d-L.x,p-L.z)-(L.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*Vn,S=n()*.44-.22,_=n()*Vn,M=Rn(i,d,p)+x*.9,C={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],w=[],E=18;t.push([d,p,T*(m==="spine"?.36:.68)+2]);for(let L=0;L<C.length;L++){let W=[],y=[0,.15,.36,.56,.75,.9,.97,1][L];for(let I=0;I<E;I++){let k=I*Vn/E,z=.14*Rt(5*k+v+y)+.095*Vt(8*k-2*y)+.11*Rt(3*k+v),H=C[L]*(.94+z+.05*n()),B=T*(H*Vt(k)+y*S),U=T*H*Rt(k)*(m==="spine"?.5:.87),R=d+B*Vt(_)-U*Rt(_),O=p+U*Vt(_)+B*Rt(_),F=M-x*(1-y)*.93;L?L<7&&(F+=x*((n()-.5)*.072+.09*z+.038*Rt(4*k+v))):F=Math.min(F,Rn(i,R,O))-32,m==="caldera"&&L>5&&(F-=x*(L===6?.17:.26)),W.push([R,F,O])}if(L===1)for(let[I,,k]of W)t.push([d+.89*(I-d),p+.89*(k-p),T*.25+2]);w.push(W)}for(let L=1;L<w.length;L++)for(let W=0;W<E;W++){let y=(W+1)%E,I=w[L-1][W],k=w[L-1][y],z=w[L][y],H=w[L][W],B=L/7,U=.5+.5*Vt(5*W+v),R=_n(r).clone().lerp(_n(a),.24+.46*B+.25*U);m==="mesa"&&R.multiplyScalar(L%2?.97:.71),b?R.lerp(_n("#f1f9ff"),le((B-.53+.23*Vt(3*W+v))*3.8)):m==="caldera"&&L>5?R.lerp(_n("#ff6225"),L===7?.94:.35):m!=="horn"&&m!=="spine"&&R.lerp(_n(o),le((B-.72)*3.9)*.84),e.tri(I,H,k,R),L<7&&e.tri(k,H,z,R)}}if(!e.p.length)return null;let c=e.finish(pu);return c.userData.blocks=t,c.castShadow=!1,c}function fu(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,u=l?2:s.paving===0?1:6,f=12/u;for(let d=0;d<2;d++){let p=(g,x)=>{let m=t+(d?g:x),b=e+(d?x:g);return[m,n(m,b)+.105,b]};for(let g=-c/2;g<c/2;g++){let x=g*h;if(!(d&&ee(x+h/2)<5))for(let m=0;m<u;m++){let b=m*f-6,T=u>2&&(m===0||m===u-1)?o:(m+g)%3?r:a,v=x+h-(l?.15:.04),S=p(x,b),_=p(v,b),M=p(v,b+f-.04),C=p(x,b+f-.04);i.tri(S,_,M,T),i.tri(M,C,S,T)}}}}function J8(i,t,e,n){let s=new Kn,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>Rn(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(i.alien?o2(s,i,l,h,c):B8(s,i,l,h,c,r,n)||N8(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ai(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let f of[-1,1])for(let d=0;d<u;d++){let p=f*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(t1(s,i,p,g,a,rand(32191+i.id*179+d*691+f),n),n&&fu(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let f=37-36*u;for(let d=-10;d<10;d++){let p=d*2,g=h+22+.032*p*p;if(s.bar("#623944",[p,g,f],[p+2,h+22+.032*(p+2)**2,f],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,f,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",p,g-1.3+x,f,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,f,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?O2(s,i,t,a,r,n,t1,fu):t.kind==="ward"?V2(s,i,t,a,n):t.kind==="town"?(t1(s,i,t.x,t.z,a,r,n),n&&fu(s,t.x,t.z,a,i)):H2(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Rr);if(o.userData.blocks=s.blocks,ae&&Z2(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new Kn;if(!l2(c,i,t,l))continue;let h=c.finish(Rr);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(Rr);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function $8(i,t,e){let n=new Kn,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,u=(e+s())*144,f=coastDistance(i,h,u);if(f<1||f>68||i.port&&ee(h-i.port.x)<26&&ee(u-i.port.shore)<130||roadDistance(i,h,u)<14)continue;let d=Rn(i,h,u),p=qi(i,h,u),g=Rt(h*.044+i.id)+Vt(u*.059);if(g>.73||r&&s()<.37){let x=.45+s()*1.34;for(let m=0;m<5;m++){let b=h+Rt(m*2.4)*m*x,T=u+Vt(m*2.4)*m*x,v=Rn(i,b,T),S=(2.1-.39*m)*x;n.part("ball",m%2?"#807976":o,b,v-.16,T,S,.58*S,.74*S,m),r&&n.part("ball","#e5faff",b,v+.19*S,T,S*.95,.46*S,.72*S,m)}}else if(f>27&&!r&&!a){if(f>42&&s()<.15&&["palm","coral"].includes(i.biome))if(ae){(n.photo??=[]).push(["coconut",h,d,u,.56,g*4]);for(let m=0;m<10;m++)s()}else k8(n,h,d,u,.72,s);ae&&(n.photo??=[]).push([i.wet?"rush":"dune",h,d,u,.82+g*.09,h+u]);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let b=m*2.4,T=h+2.8*Rt(b)*s(),v=u+2.8*Vt(b)*s(),S=d+1+s()*2.2;ae||n.tri([T-.26,d-.52,v],[T+.21,d-.5,v+.15],[T+2*Rt(b),S,v+Vt(b)],m%4?x:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,h+Rt(m*3)*2,d+2.16,u+Vt(m*3)*2,.46,.44,.42)}else if(f>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,u-1],[h+3,d+.19,u+1],.43),n.bar("#bb9465",[h,d+.21,u],[h-1,d+.54,u+2],.25);else if(f<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let b=m*Vn/5;n.tri([h-.19*Vt(b),d+.1,u+.19*Rt(b)],[h+.19*Vt(b),d+.12,u-.19*Rt(b)],[h+Rt(b)*.85,d+.11,u+Vt(b)*.85],x)}n.part("ball",x,h,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(Rr);return ae&&Z2(l,n,!1),l.castShadow=!1,l}function Q8(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&As(n-o,s-l)<20)){n=o,s=l;for(let h of worlds){let m=function(_,M){if(!g.has(_)){let C=M();g.set(_,C),C&&(C.position.set(h.x,0,h.y),i.add(C))}return x.add(_),g.get(_)},T=function(_,M,C){let w=Math.floor((u-M)/_),E=Math.floor((u+M)/_),L=Math.floor((f-M)/_),W=Math.floor((f+M)/_);for(let y=w;y<=E;y++)for(let I=L;I<=W;I++){let k=(y+.5)*_,z=(I+.5)*_,H=As(k-u,z-f);H>M||ee(k)>1.25*h.w+_||ee(z)>1.25*h.h+_||C(y,I,H)}},u=o-h.x,f=l-h.y,d=e.get(h);if(ee(u)>1.25*h.w+2900||ee(f)>1.25*h.h+2900){if(d){for(let _ of d.parts.values())r(_);e.delete(h)}continue}planRoads(h);let p=d||{parts:new Map,blocks:[]},g=p.parts,x=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(h,p);let b=m("p",()=>Z8(h));if(b)for(let _ of b.userData.blocks)ee(u-_[0])<510&&ee(f-_[1])<510&&p.blocks.push(_);for(let _=0;_<h.districts.length;_++){let M=h.districts[_],C=As(u-M.x,f-M.z);if(C>(M.kind==="ward"?1320:2300))continue;let w=C<(M.kind==="capital"?525:390),E=m("s"+_+":"+w,()=>J8(h,M,_,w));w&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}T(n1,2620,(_,M,C)=>{let w=C<645;m("g"+_+":"+M+":"+w,()=>U8(h,_,M,w))});let v=t.mode==="lite",S=t.mode==="ultra";T(144,v?650:S?1030:870,(_,M,C)=>{let w=C<(v?105:S?225:160)?2:0;m("t"+_+":"+M+":"+w,()=>X2(h,_,M,w))}),ee(coastDistance(h,u,f))<510&&T(144,335,(_,M)=>m("beach"+_+":"+M,()=>$8(h,_,M))),T(48,v?74:S?142:113,(_,M)=>m("f"+_+":"+M,()=>X2(h,_,M,3)));for(let[_,M]of g)x.has(_)||(r(M),g.delete(_))}}}return{nearby:e,stream:a}}var K8=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function t7(i){let t=new Xt,e=[],n=new Si;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let S=new Si;S.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),S.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),S.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let M=0;M<5;M++)S.part("ball","#ffe69e",(3+2*M)*v,.11*M,-2+.5*M,.63,.26,1.2);let _=S.finish();_.position.x=1.4*v,t.add(_),e.push(_)}t.add(n.finish()),i.add(t);let s=new Xt,r=new Si,a=new Si;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let S of[-1,1])r.part("cliff","#318579",4*v,3,2.35*S,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=j2.clone();for(let v of[s,t])v.traverse(S=>{S.isMesh&&(S.material=l)});let c=rand(4841),h=430,u=new Ce,f=new Ke(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",f);let p=new jr(u,new pr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(v,S)=>v-S*Math.floor(v/S)-S*.5,m=-9999,b=0,T=!1;return(v,S,_,M,C,w,E)=>{let L=w.power*E;l.color.setRGB(1,1,1).lerp(w.stone,.73*L),l.emissive.copy(w.glow).multiplyScalar(.057*L);let W=S?.type;if(s.visible=["pine","forest","spore","cactus"].includes(W),s.visible){let R=v*.21,O=22+4*Vt(R),F=103+4*Rt(R);s.position.set(S.x+O,Rn(S,O,F),S.y+F),s.rotation.y=.28+.15*Rt(R),o.rotation.z=.24+.36*Rt(v*.8),o.rotation.x=.17*Vt(R)}As(_-m,C-b)>330&&(m=_,b=C,T=!S);let y=v*.19,I=m+Rt(y)*84,k=b-(T?142:34)-Vt(y)*56,z=islandAt(I,k),H=1-le((As(I-_,k-C)-58)/48),B=T?4+8*Rt(2*y)+H*(M+52):M+55+13*Rt(y);if(t.position.set(I,cn(B,z?Rn(z,I-z.x,k-z.y)+35:0),k),t.rotation.set(.09*Vt(2*y),-Qn/2-y,.17*Rt(y),"YXZ"),e[0].rotation.z=Rt(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[W]||L>.015,!p.visible)return;p.material.opacity=g[W]?.84:L*.83,p.material.size=.33+.24*w.magic*E,p.material.color.setHex(g[W]||16772524).lerp(w.glow,L);let U=["snow","sakura","sky","crystal"].includes(W);for(let R=0;R<h;R++){let[O,F,D]=d[R],A=1.2+L*3.4;f.setXYZ(R,_+x(O-_+Rt(v+R)*A+v*2,86),M+14+x(F-M+v*(U?-3:2)+L*Rt(v*.81+R)*3,48),C+x(D-C+Vt(v+R)*A,86))}f.needsUpdate=!0}}var i1=`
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
`,e7=i1+`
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
}`,q2=ae?{sky:S2(i1),sea:T2(i1)}:null,n7=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,i7=i1+`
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
}`,ic={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function s7(i){let t=new Ce,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new $t(e,3));let s={clock:{value:0},force:{value:0}},r=new nl(t,new Ln({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new $c({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ae?rh:cl;let e=new dr,n=new Wn(61,1,.34,6500);e.fog=new Qc(13494772,57e-5);let s=new al(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new rl(16776703,10205642,1.85),a=new Vo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=t7(e),h={value:0},u=(ae?s2:_2)(t,e,n,o,l,h),f=Es(ae?12833757:13494772),d=Es(ae?14722434:16755322),p=Es(ae?2503247:3690377),g=new St,x=Es(16772816),m=Es(9555967),b=Es(16750417),T=s7(e),v={grain:va,surfaces:Wh,reliefs:Xh,cloudRoll:M2(rand(819)),solar:{value:Pr()},luna:{value:Pr()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Es(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Es(16777215)},zenith:{value:Es(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:ic.clear[4]}},S=new ce(new il(5260,42,24),new Ln({side:Xn,vertexShader:K8,fragmentShader:ae?q2.sky:e7,uniforms:v,depthWrite:!1})),_=new ce(new vs(2,2,96,96),new Ln({vertexShader:n7,fragmentShader:ae?q2.sea:i7,uniforms:v}));_.frustumCulled=!1,_.rotation.x=-Qn/2,e.add(S,_);let M=rand(905),C=new Ce,w=[];for(let J=0;J<120;J++)w.push((M()<.5?1:-1)*(1+M()*2),M(),M());C.setAttribute("position",new $t(w,3));let E=new jr(C,new pr({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let L=d2(Si,{Group:Xt}),W=Hl(Kn,{Group:Xt});e.add(L.group,W),ae&&W.traverse(J=>{J.isMesh&&J.geometry.attributes.mat&&(J.material=xa.clone(),J.material.onBeforeCompile=ma.built(!0),J.material.customProgramCacheKey=()=>"real-boat")});let y=new Kn;for(let J=0;J<4;J++){let st=J*1.53+.32,rt=Rt(st)*781,Z=Vt(st)*781,j=125+J*20;y.part("ball","#776355",rt,j,Z,58,32,49),y.part("cylinder","#88bd4a",rt,j+20,Z,44,7,44);for(let it=0;it<7;it++)y.part("round","#fffdfa",rt+Vt(it)*31,j-9,Z+Rt(it)*31,26,12,24),y.part("cone","#317b4c",rt+Vt(it)*26,j+33,Z+Rt(it)*26,8,26,8);y.part("cylinder","#ffdf9d",rt,j+38,Z,10,31,10),y.part("cone","#198287",rt,j+66,Z,13,29,13)}let I=y.finish();e.add(I);let k=new Kn;for(let J=0;J<45;J++){let st=J*2.4,rt=69+M()*270,Z=38+M()*117,j=Rt(st)*rt,it=Vt(st)*rt;k.part("round",J%3?"#ff6b32":"#ffb44e",j,Z,it,1.65,2.7,1.65),k.part("cylinder","#77333d",j,Z-2,it,1.27,.42,1.27),k.part("ball","#fff3ad",j,Z-2.3,it,.74,.85,.74),k.part("box","#e34530",j,Z-3.61,it,.25,2,.13)}let z=k.finish(Rr);z.castShadow=!1,e.add(z);let H=[];for(let J=0;J<9;J++){let st=new Xt;for(let rt of[-1,1]){let Z=new Kn;Z.tri([0,0,0],[rt*2,.5,0],[0,0,1.1],"#fffefa"),Z.tri([rt*2,.5,0],[rt*3.4,.22,.6],[0,0,1.1],"#fffbec"),st.add(Z.finish())}H.push(st),e.add(st)}let B={mode:"balanced"},{nearby:U,stream:R}=Q8(e,B),O=m2(e,Kn,Rn),F=I2(e,Si,Rn),D=N2(e,Si,Rn,worlds,climateAt),A=v2(e,Si,Rn,worlds),V=h2(e,Si,Rn),G=F2(e,Si,Rn),X=D2(Si,e,Rn,U),Y=p2(e,Si,Kn,ua,islandAt,L.group),$=null;function P(J,st,rt,Z){let j=J/1e3,it=Play.cave,ht=it.x,dt=it.z,pt=Y.below;if(!$){$=e.children.filter(vt=>vt.visible&&!vt.isLight&&vt!==Y.group&&vt!==Y.points&&vt!==pt.g&&vt!==L.group&&vt!==s.target);for(let vt of $)vt.visible=!1}e.background=pt.color,e.fog.color.copy(pt.color),e.fog.density=.0085,s.intensity=.35,s.color.copy(m),s.position.set(ht+40,90,dt+60),s.target.position.set(ht,0,dt),r.intensity=it.dark?.28:.85,r.color.set(pt.lampc),a.color.set(16767392),a.position.set(ht,6.5,dt),a.intensity=it.dark?70:120,L.group.userData.tick(j,walking,gait),(walking||Play.facing>Play.time)&&(N=Qn/2-dir);let Ct=jumpHeight();L.group.visible=!Z,W.visible=!1,E.visible=!1,L.group.position.set(ht,Ct+(walking?.19*ee(Rt(gait)):0),dt),L.group.rotation.y=N,Play.pose(j,Y);let wt=cn(.82,Ti(1.3,rt+.75)),It=36/zoom;Z?(n.position.set(ht,5.5+Ct,dt),n.lookAt(ht+Rt(st),5.5+Ct+Math.tan(.28-rt),dt-Vt(st))):(n.position.set(ht-Rt(st)*It*Vt(wt),3+Rt(wt)*It,dt+Vt(st)*It*Vt(wt)),n.lookAt(ht+Rt(st)*3,2.5,dt-Vt(st)*3)),pa.value.y=-1e4,rc.value.set(ht,3,dt),o.value=0,l.value=.4,ga.value=j,u()}ot.stage=Y,ot.folk=wr;let N=Qn,Q=1,K=0,q=0,tt=0;function lt(){let J=B.mode==="lite",st=B.mode==="ultra",rt=J?82e4:st?4e6:185e4;Q=Math.min(st?cn(1.35,devicePixelRatio||1):devicePixelRatio||1,J?.87:st?2.35:1.55,du(rt/(innerWidth*innerHeight))),t.setPixelRatio(Q),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}lt(),addEventListener("resize",lt);function ot(J,st,rt,Z,j){let it=typeof Play<"u"&&Play.on;if(it&&Play.cave&&Y.below)return P(J,rt,Z,j);if($){for(let Ee of $)Ee.visible=!0;$=null,e.background=null,a.color.set(16762497)}let ht=player.x,dt=player.y,pt=J/1e3,Ct=ua(st,ht,dt),{weather:wt,strength:It,offshore:vt,coast:ut}=st?{weather:st.weather,strength:1}:climateAt(ht,dt),[Tt,Lt,kt,Dt,Nt]=ic[wt]||ic.clear,bt=Dt*It,Pt=wt==="aurora"?It:0,ft=Vt(pt*Vn/360),At=l.value=le((.08-ft)*2.3),et=o.value=le(1-ee(ft-.08)*2.1),ct=pt*Vn/360,mt=v.solar.value.set(.47-.38*Rt(ct),.41*ft+.044,-.88).normalize(),yt=v.luna.value.set(-.36+.4*Rt(ct),-.42*ft+.03,-.9).normalize();s.intensity=(2.32-At*1.16)*(1-bt*.61),s.color.copy(x).lerp(b,et).lerp(m,At),r.intensity=1.91-.97*At-.31*et,r.color.setHex(16776703).lerp(m,At).lerp(_n(Tt),It*.25),e.fog.color.copy(f).lerp(_n(Tt),It).lerp(d,et*.91).lerp(p,At*.94),e.fog.density=ic.clear[4]+(Nt-ic.clear[4])*It;let Et=st||ut,Ft=Et?qi(Et,ht-Et.x,dt-Et.y):Za,Gt=st?1:1-le(vt/650),Ut=Ft.dark*Gt,qt=Ft.magic*Gt,Wt=Ft.power*Gt;a.position.set(ht,Ct+6,dt),a.intensity=(3+41*At)*Ut,c(pt,st,ht,Ct,dt,Ft,Gt),v.gloom.value=Ut,v.spell.value=qt,v.joy.value=Ft.play*Gt,v.ember.value=Ft.red*Gt,v.realmSky.value.copy(Ft.sky).lerp(_n(9413557),ae?.45:0).multiplyScalar(1-.83*At).convertLinearToSRGB(),(ae?e.fog.color.lerp(g.copy(Ft.fog).lerp(_n(11451590),.5),Wt*.72):e.fog.color.lerp(Ft.fog,Wt*.89)).multiplyScalar(1-Wt*.66*At),e.fog.density+=Ft.mist*Gt,s.intensity*=1-.63*Ut+.17*qt,s.color.lerp(Ft.glow,Wt*.31),r.color.lerp(Ft.fog,Wt*.48),r.intensity*=1-.41*Ut+.15*qt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(_n(Lt)).multiplyScalar(1-At*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=It*kt,v.storm.value=bt,v.t.value=pt,v.curtain.value=Pt*(.56+.44*At),v.bow.value=(1-Ut)*(wt==="bloom"||wt==="rain"?It:0)*(1-At),h.value=Et?.alien?Gt:0,h.value&&(jd(Et.alien,Gt,e,r,s,v,At),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),T(pt,bt),R(ht,dt),pa.value.y=-1e4,V(pt,st,ht,dt,B.mode,pa.value),ot.visitor=A.update(pt,st,ht,dt,B.mode),D(pt,st,ht,Ct,dt),F(pt,st,ht,dt),ot.action=O(pt,st,ht,dt);for(let Ee of U.values())Ee.fleet.forEach((Fe,hi)=>Fe.position.y=.26*Rt(pt*1.6+hi*2));X(pt,st,ht,dt,Ft,B.mode),G(pt,st,ht,dt,At,dir,vt);for(let Ee of U.values())for(let Fe of Ee.rotors)Fe.rotation.z=pt*.44;_.position.set(ht,0,dt),S.position.set(ht,Ct,dt),I.position.set(ht,cn(Ct+40,st?.type==="sky"?525:154)+Rt(pt*.3)*6,dt),z.visible=!!st&&["spore","sakura","town"].includes(st.type),z.visible&&z.position.set(st.x+Rt(pt*.13)*21,23+Rt(pt*.31)*7,st.y+Vt(pt*.11)*19),I.visible=st?.type==="sky"||wt==="bloom"&&It>.45,s.target.position.set(ht,Ct,dt),s.position.copy(mt).lerp(yt,At),s.position.y=cn(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ee=0;Ee<H.length;Ee++){let Fe=H[Ee],hi=pt*.11+Ee*.74;Fe.position.set(ht+Rt(hi)*(90+12*Ee),38+Ct+Rt(Ee*5)*12,dt+Vt(hi)*131),Fe.rotation.y=hi,Fe.children[0].rotation.z=Rt(pt*4+Ee)*.4,Fe.children[1].rotation.z=-Fe.children[0].rotation.z}if(ga.value=pt,L.group.userData.tick(pt,walking,gait),W.userData.tick(pt,walking),(walking||dir===-Qn/2||it&&Play.facing>Play.time)&&(N=Qn/2-dir),!walking&&L.group.userData.bones){let Ee=cn(0,Vt(N+rt));L.group.userData.bones.head.rotation.x-=Ee*Ti(.21,cn(0,Z-.11)*.54)}L.group.visible=!!st&&!j,W.visible=!st&&!j;let fe=st&&typeof jumpHeight=="function"?jumpHeight():0;L.group.position.set(ht,Ct+fe+(walking?.19*ee(Rt(gait)):0),dt),L.group.rotation.y=N;for(let Ee=0;Ee<2;Ee++){let Fe=walking?Rt(gait+Ee*Qn):0;L.legs[Ee].rotation.x=Fe*.69+fe*(Ee?.15:-.2),L.arms[Ee].rotation.x=-Fe*.52-fe*.26}let ti=Rt(ht*.086+dt*.044+pt*1.45)+.57*Vt(ht*.14-dt*.094-pt*1.93);W.position.set(ht,.16+ti*(.26+.23*bt),dt),W.rotation.set(.03*Rt(pt),N,.055*Rt(1.5*pt),"YXZ");let ei=(st?25:42)/zoom,Js=st?5.5+fe*(j?1:.32):9;if(E.visible=walking&&!st,E.visible){E.position.set(ht,0,dt),E.rotation.y=N;let Ee=C.attributes.position;for(let Fe=0;Fe<120;Fe++){let hi=(w[Fe*3+2]+pt*1.3)%1;Ee.setXYZ(Fe,w[Fe*3]*(1+hi*1.9),.15+w[Fe*3+1]*(1-hi),-3-23*hi)}Ee.needsUpdate=!0}if(it&&Play.pose(pt,Y,{fog:e.fog,light:s,ambient:r,lantern:a,boat:W}),j)n.position.set(ht,Ct+Js,dt),n.lookAt(ht+Rt(rt),Ct+Js+Math.tan(.28-Z),dt-Vt(rt));else{let Ee=ht-Rt(rt)*ei*Vt(Z),Fe=dt+Vt(rt)*ei*Vt(Z),hi=islandAt(Ee,Fe);n.position.set(Ee,cn(Ct+Js+Rt(Z)*ei,2+ua(hi,Ee,Fe)),Fe),n.lookAt(ht,Ct+Js+ei*.173,dt)}it&&Play.shake>0&&(n.position.x+=(Math.random()-.5)*Play.shake,n.position.y+=(Math.random()-.5)*Play.shake),rc.value.set(ht,Ct+3,dt),u();let oo=J-K;K=J,oo>0&&oo<2e3&&(tt+=oo,++q===25&&(B.mode!=="ultra"&&tt/25>32&&Q>.77&&(Q*=.83,t.setPixelRatio(Q)),tt=q=0))}return ot.grade=(J,st,rt,Z,j)=>Math.abs(ua(J,st+Z*10,rt+j*10)-ua(J,st,rt))*.1,ot.landAt=J=>{let st=islandAt(J.x,J.y);if(!st)return;R(J.x,J.y,!0);let rt=U.get(st).blocks.slice();if(st.type==="ridge"){for(let[j,it]of U)if(j!==st&&j.type==="ridge")for(let[ht,dt,pt]of it.blocks)rt.push([ht+j.x-st.x,dt+j.y-st.y,pt])}let Z=(j,it)=>!rt.some(([ht,dt,pt])=>(j-st.x-ht)**2+(it-st.y-dt)**2<pt*pt);if(!Z(J.x,J.y))for(let j=3;j<cn(st.w,st.h);j+=3)for(let it=0;it<36;it++){let ht=J.x+Rt(it*Vn/36)*j,dt=J.y+Vt(it*Vn/36)*j;if(Z(ht,dt)&&islandAt(ht,dt)===st){J.x=ht,J.y=dt;return}}},ot.blocked=(J,st)=>{let rt=islandAt(J,st),Z=U.get(rt);if(!Z)return!1;function j(it,ht){return ht.blocks.some(([dt,pt,Ct])=>{let wt=it.x+dt,It=it.y+pt,vt=(J-wt)**2+(st-It)**2;return vt<Ct*Ct&&vt<(player.x-wt)**2+(player.y-It)**2})}if(j(rt,Z))return!0;if(rt.type==="ridge"){for(let[it,ht]of U)if(it!==rt&&it.type==="ridge"&&j(it,ht))return!0}return!1},ot.free=(J,st)=>{let rt=islandAt(J,st),Z=U.get(rt);return!!Z&&!Z.blocks.some(([j,it,ht])=>(J-rt.x-j)**2+(st-rt.y-it)**2<(ht+1.5)**2)},ot.height=(J,st)=>ua(islandAt(J,st),J,st),ot.legend=Kl,ot.sightings=D.sites,ot.quality=J=>{if(!["lite","balanced","ultra"].includes(J)||J===B.mode)return;B.mode=J,tt=q=0,Gh.value=J==="lite"?0:1;let st=J==="ultra"?2048:J==="lite"?512:1024;s.shadow.mapSize.set(st,st),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=J!=="lite",lt(),R(player.x,player.y,!0)},ot.operate=O.activate,ot.skySpecies=su,ot.visitors=A,ot.population=J=>[f2(J),Kl(J)].filter(Boolean).join(" \xB7 "),ot.realm=qi,ot.routeNames=Kd,ot};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
